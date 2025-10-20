import { zodResolver } from "@hookform/resolvers/zod";
import { t } from "@lingui/macro";
import { PlusIcon } from "@phosphor-icons/react";
import { createResumeSchema } from "@reactive-resume/dto";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
} from "@reactive-resume/ui";
import { generateRandomName } from "@reactive-resume/utils";
import slugify from "@sindresorhus/slugify";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { z } from "zod";

import { useCreateResumeWithDigiPool } from "@/client/services/resume/create-with-digipool";

const formSchema = createResumeSchema.extend({ slug: z.string() });
type FormValues = z.infer<typeof formSchema>;

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export const CreateWithDigiPoolDialog = ({ isOpen, onClose }: Props) => {
  const navigate = useNavigate();
  const { mutate: createResume, isPending: loading } = useCreateResumeWithDigiPool();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { title: "", slug: "", visibility: "private" },
  });

  useEffect(() => {
    if (isOpen) onReset();
  }, [isOpen]);

  useEffect(() => {
    const slug = slugify(form.watch("title"));
    form.setValue("slug", slug);
  }, [form.watch("title")]);

  const onSubmit = async (values: FormValues) => {
    createResume({
      title: values.title,
      slug: values.slug,
      visibility: "private",
    }, {
      onSuccess: (newResume) => {
        onClose();
        navigate(`/builder/${newResume.id}`);
      },
      onError: (error) => {
        console.error("Failed to create resume with DigiPool:", error);
      }
    });
  };

  const onReset = () => {
    form.reset({ title: generateRandomName(), slug: "", visibility: "private" });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <Form {...form}>
          <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
            <DialogHeader>
              <DialogTitle>
                <div className="flex items-center space-x-2.5">
                  <PlusIcon />
                  <h2>{t`Create a new resume`}</h2>
                </div>
              </DialogTitle>
              <DialogDescription>
                {t`Start building your resume by giving it a name.`}
              </DialogDescription>
            </DialogHeader>

            <FormField
              name="title"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t`Title`}</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
                {t`Cancel`}
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? t`Creating...` : t`Create Resume`}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
