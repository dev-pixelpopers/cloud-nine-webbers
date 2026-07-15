import { z } from 'zod';

const optionalUrl = z
  .union([
    z.literal(''),
    z
      .string()
      .trim()
      .regex(/^(https?:\/\/)?[\w-]+(\.[\w-]+)+\S*$/, 'Please enter a valid URL'),
  ])
  .optional();

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  email: z.string().trim().email('Please enter a valid email address'),
  company: z.string().trim().max(200, 'Company name is too long').optional().or(z.literal('')),
  message: z.string().trim().min(10, 'Please tell us a bit more about your project (at least 10 characters)'),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const careerApplicationSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name'),
  email: z.string().trim().email('Please enter a valid email address'),
  phone: z
    .union([z.literal(''), z.string().trim().regex(/^[+\d][\d\s()-]{6,20}$/, 'Please enter a valid phone number')])
    .optional(),
  linkedin: optionalUrl,
  portfolio: optionalUrl,
  coverLetter: z.string().trim().min(10, 'Please tell us why you would be a great fit (at least 10 characters)'),
  position: z.string().trim().optional(),
});

export type CareerApplicationValues = z.infer<typeof careerApplicationSchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address'),
});

export type NewsletterValues = z.infer<typeof newsletterSchema>;

export const RESUME_MAX_SIZE_BYTES = 4 * 1024 * 1024; // 4MB
export const RESUME_ALLOWED_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
