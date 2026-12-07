import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.email("Please enter a valid email address"),
  budget: z.string().optional(),
  message: z.string().min(20, "Tell me a little more — at least 20 characters"),
  phone: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export type ContactErrorMessages = {
  nameMin: string;
  emailInvalid: string;
  messageMin: string;
};

export function getContactSchema(messages: ContactErrorMessages) {
  return z.object({
    name: z.string().min(2, messages.nameMin),
    email: z.email(messages.emailInvalid),
    budget: z.string().optional(),
    message: z.string().min(20, messages.messageMin),
    phone: z.string().optional(),
  });
}
