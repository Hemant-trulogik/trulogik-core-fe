import { env } from '@/config/env';
import type { ContactFormData, EmailApiResponse } from '@/types/form';

type EmailJSClient = (typeof import('@emailjs/browser'))['default'];

let emailJsReady: Promise<EmailJSClient> | null = null;

export function ensureEmailJsReady(): Promise<EmailJSClient> {
  if (!emailJsReady) {
    emailJsReady = import('@emailjs/browser').then((mod) => {
      const client = mod.default;
      const publicKey = env.EMAILJS_PUBLIC_KEY || '';
      if (publicKey) {
        client.init(publicKey);
      }
      return client;
    });
  }
  return emailJsReady;
}

export const preloadEmailJs = ensureEmailJsReady;

export const sendContactEmail = async (
  formData: ContactFormData
): Promise<EmailApiResponse> => {
  try {
    const serviceId = env.EMAILJS_SERVICE_ID || '';
    const templateId = env.EMAILJS_TEMPLATE_ID || '';
    const publicKey = env.EMAILJS_PUBLIC_KEY || '';

    if (!serviceId || !templateId || !publicKey) {
      throw new Error(
        'EmailJS configuration is missing. Please check your environment variables.'
      );
    }

    const emailjs = await ensureEmailJsReady();

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
      reply_to: formData.email,
    };

    const response = await emailjs.send(
      serviceId,
      templateId,
      templateParams,
      publicKey
    );

    if (response.status === 200) {
      return {
        success: true,
        message: 'Email sent successfully!',
      };
    } else {
      throw new Error(`EmailJS returned status: ${response.status}`);
    }
  } catch (error) {
    console.error('Error sending email:', error);

    let errorMessage = 'Failed to send email. Please try again later.';

    if (error instanceof Error) {
      if (error.message.includes('configuration')) {
        errorMessage =
          'Email service is not configured. Please contact support.';
      } else if (error.message.includes('Invalid template')) {
        errorMessage = 'Email template error. Please contact support.';
      } else {
        errorMessage = error.message;
      }
    }

    return {
      success: false,
      error: errorMessage,
    };
  }
};
