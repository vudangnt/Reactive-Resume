import { zodResolver } from "@hookform/resolvers/zod";
import { t } from "@lingui/macro";
import { SignInIcon } from "@phosphor-icons/react";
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
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { z } from "zod";

import { useDigiPoolLogin, isDigiPoolLoggedIn } from "@/client/services/digipool/auth";

const formSchema = z.object({
  email: z.string().email(t`Please enter a valid email address`),
  password: z.string().min(1, t`Password is required`),
});

type FormValues = z.infer<typeof formSchema>;

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
};

export const DigiPoolLoginDialog = ({ isOpen, onClose, onSuccess }: Props) => {
  const navigate = useNavigate();
  const { mutate: login, isPending: loading, error } = useDigiPoolLogin();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: "", password: "" },
  });

  useEffect(() => {
    if (isOpen) {
      form.reset({ email: "", password: "" });
    }
  }, [isOpen, form]);

  const onSubmit = async (values: FormValues) => {
    login(values, {
      onSuccess: (data) => {
        if (data.success) {
          onClose();
          if (onSuccess) {
            onSuccess();
          } else {
            // Default behavior: redirect to resumes page
            navigate("/dashboard/resumes");
          }
        }
      },
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <Form {...form}>
          <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
            <DialogHeader>
              <DialogTitle>
                <div className="flex items-center space-x-2.5">
                  <SignInIcon />
                  <h2>{t`Login with DigiPool`}</h2>
                </div>
              </DialogTitle>
              <DialogDescription>
                {t`Please enter your DigiPool credentials to access resume features.`}
              </DialogDescription>
            </DialogHeader>

            {error && (
              <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
                {error.response?.data?.error || error.message || t`Login failed`}
              </div>
            )}

            <FormField
              name="email"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t`Email`}</FormLabel>
                  <FormControl>
                    <Input 
                      {...field} 
                      type="email" 
                      placeholder="your@email.com"
                      disabled={loading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="password"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t`Password`}</FormLabel>
                  <FormControl>
                    <Input 
                      {...field} 
                      type="password" 
                      placeholder="••••••••"
                      disabled={loading}
                    />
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
                {loading ? t`Logging in...` : t`Login`}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
