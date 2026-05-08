import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Senha muito curta"),
});

export const passwordChangeSchema = z
  .object({
    currentPassword: z.string().min(1, "Informe a senha atual"),
    newPassword: z.string().min(6, "Nova senha precisa ter pelo menos 6 caracteres"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: "Senhas não coincidem",
    path: ["confirmPassword"],
  });

export const serviceSchema = z.object({
  title: z.string().min(2, "Título muito curto").max(100),
  description: z.string().min(10, "Descrição muito curta").max(500),
  icon: z.string().min(1, "Selecione um ícone"),
  order: z.coerce.number().int().min(0).default(0),
  active: z.boolean().default(true),
});

export const testimonialSchema = z.object({
  name: z.string().min(2, "Nome muito curto").max(80),
  content: z.string().min(10, "Conte um pouco mais sobre sua experiência").max(800),
  rating: z.coerce.number().int().min(1).max(5).default(5),
});

export const testimonialUpdateSchema = testimonialSchema.partial().extend({
  approved: z.boolean().optional(),
});

export const appointmentSchema = z.object({
  name: z.string().min(2, "Nome muito curto").max(80),
  email: z.string().email("Email inválido"),
  phone: z.string().min(10, "Telefone inválido").max(20),
  preferredDate: z.coerce.date({ errorMap: () => ({ message: "Data inválida" }) }),
  message: z.string().max(800).optional().nullable(),
});

export const appointmentStatuses = [
  "PENDING",
  "CONFIRMED",
  "CANCELLED",
  "COMPLETED",
] as const;

export const appointmentUpdateSchema = z.object({
  status: z.enum(appointmentStatuses).optional(),
  adminNotes: z.string().max(1000).optional().nullable(),
});

export const contentUpdateSchema = z.record(z.string(), z.string());

export type AppointmentStatus = (typeof appointmentStatuses)[number];
