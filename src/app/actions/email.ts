'use server';

import { Resend } from 'resend';
import {
  contactSchema,
  careerApplicationSchema,
  newsletterSchema,
  RESUME_MAX_SIZE_BYTES,
  RESUME_ALLOWED_TYPES,
} from '@/lib/schemas';

const TO_EMAIL = 'dev@pixelpopers.com';
// Sender must be a verified domain in Resend; onboarding@resend.dev works for testing.
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';

export type ActionResult = { success: boolean; error?: string };

const GENERIC_ERROR = 'Something went wrong while sending your message. Please try again.';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderEmail(title: string, rows: Array<{ label: string; value: string }>): string {
  const body = rows
    .filter((row) => row.value)
    .map(
      (row) => `
        <tr>
          <td style="padding: 8px 16px 8px 0; font-family: monospace; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; vertical-align: top; white-space: nowrap;">${escapeHtml(row.label)}</td>
          <td style="padding: 8px 0; font-size: 14px; color: #0f172a; white-space: pre-wrap;">${escapeHtml(row.value)}</td>
        </tr>`,
    )
    .join('');

  return `
    <div style="font-family: -apple-system, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
      <div style="height: 4px; background: linear-gradient(90deg, #00C9B7, #0066B3); border-radius: 2px; margin-bottom: 24px;"></div>
      <h1 style="font-size: 20px; font-weight: 700; color: #0f172a; margin: 0 0 4px;">${escapeHtml(title)}</h1>
      <p style="font-size: 13px; color: #64748b; margin: 0 0 24px;">Submitted via cloud9webbers.com</p>
      <table style="border-collapse: collapse; width: 100%;">${body}</table>
    </div>`;
}

function getResend(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY is not set — cannot send email.');
    return null;
  }
  return new Resend(apiKey);
}

export async function sendContactMessage(input: unknown, source: 'contact-section' | 'cta-popup'): Promise<ActionResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? 'Invalid form data.' };
  }
  const resend = getResend();
  if (!resend) return { success: false, error: GENERIC_ERROR };

  const { name, email, company, message } = parsed.data;
  const sourceLabel = source === 'cta-popup' ? 'Start a Project popup' : 'Contact section';

  try {
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email,
      subject: `New project inquiry from ${name}`,
      html: renderEmail('New Project Inquiry', [
        { label: 'Name', value: name },
        { label: 'Email', value: email },
        { label: 'Company', value: company || '' },
        { label: 'Message', value: message },
        { label: 'Source', value: sourceLabel },
      ]),
    });

    if (error) {
      console.error('Resend error (contact):', error);
      return { success: false, error: GENERIC_ERROR };
    }
    return { success: true };
  } catch (err) {
    console.error('Failed to send contact email:', err);
    return { success: false, error: GENERIC_ERROR };
  }
}

export async function sendCareerApplication(formData: FormData): Promise<ActionResult> {
  const parsed = careerApplicationSchema.safeParse({
    name: formData.get('name') ?? '',
    email: formData.get('email') ?? '',
    phone: formData.get('phone') ?? '',
    linkedin: formData.get('linkedin') ?? '',
    portfolio: formData.get('portfolio') ?? '',
    coverLetter: formData.get('coverLetter') ?? '',
    position: formData.get('position') ?? '',
  });
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? 'Invalid form data.' };
  }

  const resume = formData.get('resume');
  const attachments: Array<{ filename: string; content: Buffer }> = [];
  if (resume instanceof File && resume.size > 0) {
    if (resume.size > RESUME_MAX_SIZE_BYTES) {
      return { success: false, error: 'Resume file is too large (max 4MB).' };
    }
    if (resume.type && !RESUME_ALLOWED_TYPES.includes(resume.type)) {
      return { success: false, error: 'Resume must be a PDF, DOC, or DOCX file.' };
    }
    attachments.push({
      filename: resume.name,
      content: Buffer.from(await resume.arrayBuffer()),
    });
  }

  const resend = getResend();
  if (!resend) return { success: false, error: GENERIC_ERROR };

  const { name, email, phone, linkedin, portfolio, coverLetter, position } = parsed.data;

  try {
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email,
      subject: `New career application from ${name}${position ? ` — ${position}` : ''}`,
      html: renderEmail('New Career Application', [
        { label: 'Position', value: position || 'General application' },
        { label: 'Name', value: name },
        { label: 'Email', value: email },
        { label: 'Phone', value: phone || '' },
        { label: 'LinkedIn', value: linkedin || '' },
        { label: 'Portfolio', value: portfolio || '' },
        { label: 'Cover Letter', value: coverLetter },
        { label: 'Resume', value: attachments.length ? attachments[0].filename : 'Not provided' },
      ]),
      attachments,
    });

    if (error) {
      console.error('Resend error (career):', error);
      return { success: false, error: GENERIC_ERROR };
    }
    return { success: true };
  } catch (err) {
    console.error('Failed to send career application email:', err);
    return { success: false, error: GENERIC_ERROR };
  }
}

export async function subscribeNewsletter(input: unknown): Promise<ActionResult> {
  const parsed = newsletterSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? 'Invalid email address.' };
  }

  const resend = getResend();
  if (!resend) return { success: false, error: GENERIC_ERROR };

  try {
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: parsed.data.email,
      subject: `New newsletter subscription: ${parsed.data.email}`,
      html: renderEmail('New Newsletter Subscription', [{ label: 'Email', value: parsed.data.email }]),
    });

    if (error) {
      console.error('Resend error (newsletter):', error);
      return { success: false, error: GENERIC_ERROR };
    }
    return { success: true };
  } catch (err) {
    console.error('Failed to send newsletter email:', err);
    return { success: false, error: GENERIC_ERROR };
  }
}
