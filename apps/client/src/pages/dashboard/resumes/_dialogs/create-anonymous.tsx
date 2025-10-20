import { zodResolver } from "@hookform/resolvers/zod";
import { t } from "@lingui/macro";
import { PlusIcon } from "@phosphor-icons/react";
import { createResumeSchema } from "@reactive-resume/dto";
import { idSchema } from "@reactive-resume/schema";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
} from "@reactive-resume/ui";
import { cn } from "@reactive-resume/utils";
import slugify from "@sindresorhus/slugify";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { z } from "zod";

import { useCreateAnonymousResume } from "@/client/services/resume/create-anonymous";
import { useToast } from "@/client/hooks/use-toast";

const formSchema = createResumeSchema.extend({ id: idSchema.optional(), slug: z.string() });

type FormValues = z.infer<typeof formSchema>;

type CreateAnonymousDialogProps = {
  isOpen: boolean;
  onClose: () => void;
};

export const CreateAnonymousDialog = ({ isOpen, onClose }: CreateAnonymousDialogProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { createResume, loading } = useCreateAnonymousResume();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { title: "", slug: "" },
  });

  useEffect(() => {
    if (isOpen) {
      form.reset({ title: "", slug: "" });
    }
  }, [isOpen, form]);

  useEffect(() => {
    const slug = slugify(form.watch("title"));
    form.setValue("slug", slug);
  }, [form.watch("title")]);

  const onSubmit = async (values: FormValues) => {
    try {
      const resume = await createResume({ 
        slug: values.slug, 
        title: values.title, 
        visibility: "private" 
      });
      
      toast({
        variant: "success",
        title: t`Resume created successfully`,
        description: t`Your resume has been created and you can start editing it.`,
      });

      onClose();
      
      // Navigate to the builder page
      navigate(`/builder/${resume.id}`);
    } catch (error) {
      console.error("Failed to create resume:", error);
      toast({
        variant: "error",
        title: t`Failed to create resume`,
        description: error instanceof Error ? error.message : t`Something went wrong. Please try again.`,
      });
    }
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
                {t`Start building your resume by giving it a name. You can edit it later.`}
              </DialogDescription>
            </DialogHeader>

            <FormField
              name="title"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t`Title`}</FormLabel>
                  <FormControl>
                    <Input
                      placeholder={t`e.g. Software Engineer Resume`}
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    {t`This will be the name of your resume.`}
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="slug"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t`Slug`}</FormLabel>
                  <FormControl>
                    <Input
                      placeholder={t`e.g. software-engineer-resume`}
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    {t`This will be used in the URL of your resume.`}
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                {t`Cancel`}
              </button>
              <button
                type="submit"
                disabled={loading}
                className={cn(
                  "px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                )}
              >
                {loading ? t`Creating...` : t`Create Resume`}
              </button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
