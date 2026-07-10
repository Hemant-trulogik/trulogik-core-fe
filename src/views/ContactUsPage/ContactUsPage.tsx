'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Image from 'next/image';
import { useFullPageScroll } from '@/hooks/useFullPageScroll';
import type { FormEvent, ChangeEvent } from 'react';
import { motion } from 'framer-motion';
import { pageMetadataContent } from '@/content/metadata';
import { siteContent } from '@/content/site';
import cityscapeVector from '@/assets/images/cityscape-vector.svg';
import {
  validateEmail,
  validateName,
  validateMessage,
} from '@/utils/validation';
import { sanitizeInput } from '@/utils/sanitization';
import { preloadEmailJs, sendContactEmail } from '@/services/emailApi';
import type { FormErrors } from '@/types/form';

const ContactUsPage: React.FC = () => {
  const { ref } = useFullPageScroll(1);

  const seededRandom = (seed: number) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  };

  const round = (n: number) => Math.round(n * 100) / 100;

  const floatingBg = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => ({
        id: i,
        size: round(80 + seededRandom(i * 1.5) * 180),
        left: round(seededRandom(i * 2.7) * 100),
        top: round(seededRandom(i * 3.9) * 100),
        duration: round(12 + seededRandom(i * 4.3) * 8),
        delay: round(seededRandom(i * 5.1) * 4),
      })),
    []
  );
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle');

  useEffect(() => {
    void preloadEmailJs();
  }, []);

  const handleFormWarmEmailJs = useCallback(() => {
    void preloadEmailJs();
  }, []);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    const nameValidation = validateName(formData.name);
    if (!nameValidation.isValid) {
      newErrors.name = nameValidation.error;
    }

    const emailValidation = validateEmail(formData.email);
    if (!emailValidation.isValid) {
      newErrors.email = emailValidation.error;
    }

    const messageValidation = validateMessage(formData.message);
    if (!messageValidation.isValid) {
      newErrors.message = messageValidation.error;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const result = await sendContactEmail({
        name: sanitizeInput(formData.name),
        email: sanitizeInput(formData.email),
        message: sanitizeInput(formData.message),
      });

      if (result.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setErrors({});
        setTimeout(() => setSubmitStatus('idle'), 5000);
      } else {
        setSubmitStatus('error');
        setTimeout(() => setSubmitStatus('idle'), 5000);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main
      ref={ref(0)}
      className="snap-section relative bg-gradient-to-br from-[#F0F6FE] via-white to-[#F0F6FE]"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] md:w-[120px] md:h-[120px] rounded-full z-0"
          style={{
            left: '-40px',
            top: '-40px',
            background:
              'radial-gradient(circle, rgba(126,159,255,0.8) 0%, rgba(126,159,255,0.4) 100%)',
            boxShadow: '0 0 60px rgba(126,159,255,0.6)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.6, 0.9, 0.6],
            boxShadow: [
              '0 0 60px rgba(126,159,255,0.6)',
              '0 0 80px rgba(126,159,255,0.8)',
              '0 0 60px rgba(126,159,255,0.6)',
            ],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        {floatingBg.map((elem) => (
          <motion.div
            key={elem.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: elem.size,
              height: elem.size,
              left: `${elem.left}%`,
              top: `${elem.top}%`,
              background:
                elem.id % 3 === 0
                  ? 'radial-gradient(circle, rgba(30,54,125,0.06) 0%, transparent 70%)'
                  : elem.id % 3 === 1
                    ? 'radial-gradient(circle, rgba(54,98,227,0.05) 0%, transparent 70%)'
                    : 'radial-gradient(circle, rgba(21,90,209,0.04) 0%, transparent 70%)',
              filter: 'blur(40px)',
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, 25, 0],
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: elem.duration,
              repeat: Infinity,
              delay: elem.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16 pt-10 sm:pt-12 md:pt-14 lg:pt-16 pb-20 sm:pb-24 md:pb-32 lg:pb-36">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 xl:gap-16 items-center">
          <motion.header
            className="flex flex-col text-left items-start"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <motion.h1
              className="font-orelega font-normal text-[#111827] leading-[1.05]"
              style={{ fontSize: 'clamp(44px, 5.5vw, 80px)' }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
            >
              Connect with <br />
              <span className="text-[#155AD1]">Trulogik</span>
            </motion.h1>
            <motion.p
              className="font-orelega font-normal text-[#111827] leading-[1.25] pt-4"
              style={{ fontSize: 'clamp(20px, 2vw, 30px)' }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.48, ease: 'easeOut' }}
            >
              Smarter healthcare starts with the right conversation
            </motion.p>

            <motion.p
              className="mt-4 font-poppins font-normal text-[#374151] leading-[1.75] max-w-[520px]"
              style={{ fontSize: 'clamp(15px, 1.4vw, 20px)' }}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.58, ease: 'easeOut' }}
            >
              Share your goals, challenges, or questions, and we&apos;ll help
              you find the best path forward.
            </motion.p>
          </motion.header>
          <motion.section
            className=""
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          >
            <div className="bg-white border-2 border-[#E5E7EB] rounded-[20px] sm:rounded-[24px] p-5 sm:p-6 md:p-8 lg:p-9 shadow-2xl relative z-10 overflow-hidden">
              <motion.div
                className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1E367D] via-[#3662E3] to-[#155AD1]"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
              <motion.div
                className="absolute top-0 right-0 w-32 h-32 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(54,98,227,0.12) 0%, transparent 70%)',
                  filter: 'blur(30px)',
                }}
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />

              <motion.h2
                className="text-lg md:text-xl font-semibold mb-4 sm:mb-5 text-[#1E367D] font-poppins text-left relative z-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                {pageMetadataContent.pages.contactUs.form.title}
              </motion.h2>
              <form
                onSubmit={handleSubmit}
                onFocusCapture={handleFormWarmEmailJs}
                onPointerDownCapture={handleFormWarmEmailJs}
                className="space-y-4 sm:space-y-5 relative z-10"
                noValidate
              >
                {submitStatus === 'success' && (
                  <motion.div
                    role="status"
                    aria-live="polite"
                    className="bg-green-50 border-2 border-green-200 text-green-700 px-4 py-3 rounded-xl font-poppins flex items-center gap-2 shadow-lg"
                    initial={{ opacity: 0, scale: 0.9, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      type: 'spring',
                      stiffness: 200,
                    }}
                  >
                    <motion.svg
                      className="w-5 h-5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.5, delay: 0.1, type: 'spring' }}
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </motion.svg>
                    <span>{pageMetadataContent.pages.contactUs.form.messages.success}</span>
                  </motion.div>
                )}
                {submitStatus === 'error' && (
                  <motion.div
                    role="alert"
                    aria-live="assertive"
                    className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-xl font-poppins flex items-start gap-2 shadow-lg"
                    initial={{ opacity: 0, scale: 0.9, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      type: 'spring',
                      stiffness: 200,
                    }}
                  >
                    <motion.svg
                      className="w-5 h-5 flex-shrink-0 mt-0.5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      initial={{ scale: 0, rotate: 180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.5, delay: 0.1, type: 'spring' }}
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                        clipRule="evenodd"
                      />
                    </motion.svg>
                    <div>
                      <p className="font-medium mb-1">
                        {pageMetadataContent.pages.contactUs.form.messages.errorTitle}
                      </p>
                      <p className="text-sm">
                        {pageMetadataContent.pages.contactUs.form.messages.errorDescription}{' '}
                        <a
                          href={`mailto:${siteContent.footer.contact.email}`}
                          className="underline hover:text-red-800 font-medium"
                        >
                          {siteContent.footer.contact.email}
                        </a>
                        .
                      </p>
                    </div>
                  </motion.div>
                )}

                <fieldset className="space-y-4 sm:space-y-5">
                  <legend className="sr-only">Contact Form</legend>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  >
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold mb-1.5 text-[#1E367D] font-poppins"
                    >
                      {pageMetadataContent.pages.contactUs.form.name}
                      <span className="text-red-500 ml-1">*</span>
                    </label>
                    <motion.input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={
                        pageMetadataContent.pages.contactUs.form.placeholders.name
                      }
                      className={`w-full bg-white border-2 rounded-xl px-4 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-base text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#3662E3] focus:border-[#3662E3] font-poppins transition-all ${errors.name
                          ? 'border-red-500 focus:ring-red-500'
                          : 'border-[#E5E7EB]'
                        }`}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      required
                      whileFocus={{
                        scale: 1.01,
                        boxShadow: '0 4px 12px rgba(54,98,227,0.15)',
                      }}
                      transition={{ duration: 0.2 }}
                    />
                    {errors.name && (
                      <motion.p
                        id="name-error"
                        className="mt-1.5 text-sm text-red-600 font-poppins flex items-center gap-1"
                        role="alert"
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <svg
                          className="w-4 h-4 flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {errors.name}
                      </motion.p>
                    )}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold mb-1.5 text-[#1E367D] font-poppins"
                    >
                      {pageMetadataContent.pages.contactUs.form.email}
                      <span className="text-red-500 ml-1">*</span>
                    </label>
                    <motion.input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={
                        pageMetadataContent.pages.contactUs.form.placeholders.email
                      }
                      className={`w-full bg-white border-2 rounded-xl px-4 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-base text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#3662E3] focus:border-[#3662E3] font-poppins transition-all ${errors.email
                          ? 'border-red-500 focus:ring-red-500'
                          : 'border-[#E5E7EB]'
                        }`}
                      aria-invalid={!!errors.email}
                      aria-describedby={
                        errors.email ? 'email-error' : undefined
                      }
                      required
                      whileFocus={{
                        scale: 1.01,
                        boxShadow: '0 4px 12px rgba(54,98,227,0.15)',
                      }}
                      transition={{ duration: 0.2 }}
                    />
                    {errors.email && (
                      <motion.p
                        id="email-error"
                        className="mt-1.5 text-sm text-red-600 font-poppins flex items-center gap-1"
                        role="alert"
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <svg
                          className="w-4 h-4 flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {errors.email}
                      </motion.p>
                    )}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold mb-1.5 text-[#1E367D] font-poppins"
                    >
                      {pageMetadataContent.pages.contactUs.form.message}
                      <span className="text-red-500 ml-1">*</span>
                    </label>
                    <motion.textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder={
                        pageMetadataContent.pages.contactUs.form.placeholders.message
                      }
                      className={`w-full bg-white border-2 rounded-xl px-4 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-base text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#3662E3] focus:border-[#3662E3] font-poppins resize-none transition-all ${errors.message
                          ? 'border-red-500 focus:ring-red-500'
                          : 'border-[#E5E7EB]'
                        }`}
                      aria-invalid={!!errors.message}
                      aria-describedby={
                        errors.message ? 'message-error' : undefined
                      }
                      required
                      whileFocus={{
                        scale: 1.01,
                        boxShadow: '0 4px 12px rgba(54,98,227,0.15)',
                      }}
                      transition={{ duration: 0.2 }}
                    />
                    {errors.message && (
                      <motion.p
                        id="message-error"
                        className="mt-1.5 text-sm text-red-600 font-poppins flex items-center gap-1"
                        role="alert"
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <svg
                          className="w-4 h-4 flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {errors.message}
                      </motion.p>
                    )}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                  >
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full cursor-pointer bg-gradient-to-r from-[#3662E3] to-[#155AD1] hover:from-[#2f54c5] hover:to-[#1248b8] disabled:bg-[#9CA3AF] disabled:cursor-not-allowed text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-semibold transition-all font-poppins text-base sm:text-lg shadow-xl relative overflow-hidden"
                      whileHover={
                        !isSubmitting
                          ? {
                            scale: 1.02,
                            boxShadow: '0 10px 30px rgba(54,98,227,0.4)',
                          }
                          : {}
                      }
                      whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                      transition={{ duration: 0.2 }}
                    >
                      {!isSubmitting && (
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
                          initial={{ x: '-100%' }}
                          whileHover={{ x: '100%' }}
                          transition={{ duration: 0.6 }}
                        />
                      )}
                      {isSubmitting ? (
                        <span className="flex items-center justify-center gap-2 relative z-10">
                          <motion.svg
                            className="h-5 w-5"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              ease: 'linear',
                            }}
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </motion.svg>
                          {pageMetadataContent.pages.contactUs.form.submitting}
                        </span>
                      ) : (
                        <span className="relative z-10">
                          {pageMetadataContent.pages.contactUs.form.submit}
                        </span>
                      )}
                    </motion.button>
                  </motion.div>
                </fieldset>
              </form>
            </div>
          </motion.section>
        </div>
      </div>

      <motion.div
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-0 flex h-[115px] items-end justify-center sm:h-[135px] md:h-[155px] lg:h-[160px] xl:h-[185px]"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 0.3, y: 0 }}
        transition={{ duration: 1, delay: 0.8, ease: 'easeOut' }}
      >
        <Image
          src={cityscapeVector}
          alt="Cityscape graphic"
          fill
          className="object-contain object-bottom sm:object-cover sm:object-center"
        />
      </motion.div>
    </main>
  );
};

export default ContactUsPage;
