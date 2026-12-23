import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { BRAND } from '../../config/brand';
import { useApp } from '../../context/AppContext';
import { submitContactInquiry } from '../../services/dataService';

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const { language, t } = useApp();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) next.fullName = t('contact.errName');
    if (!EMAIL_REGEX.test(email.trim())) next.email = t('contact.errEmail');
    if (subject.trim().length < 2) next.subject = t('contact.errSubject');
    if (message.trim().length < 10) next.message = t('contact.errMessage');
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await submitContactInquiry({
        fullName,
        email,
        organization,
        subject,
        message,
      });
      setSubmitted(true);
      setFullName('');
      setEmail('');
      setOrganization('');
      setSubject('');
      setMessage('');
    } catch {
      setSubmitError(t('contact.errGeneral'));
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    'w-full rounded-lg px-3.5 py-2.5 text-sm bg-[#FCFBF6] dark:bg-[#041330] text-[#061A40] dark:text-[#F7F4E8] border border-[#061A40]/20 dark:border-[#C9CCD0]/22 placeholder:text-[#536480] dark:placeholder:text-[#98A9C4] focus:border-[#0874D5] focus:outline-none transition-corporate';

  return (
    <section
      id="contacto"
      aria-labelledby="heading-contacto"
      className="py-16 lg:py-24 section-veil"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8A5510] dark:text-[#FFD86A]">
              {t('contact.kicker')}
            </p>
            <h2
              id="heading-contacto"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#061A40] dark:text-[#F7F4E8]"
            >
              {t('contact.title')}
            </h2>
            <p className="text-base text-[#2B3D5E] dark:text-[#C9CCD0] leading-relaxed">
              {t('contact.subtitle')}
            </p>

            <figure className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#D99A24]/40 bg-[#041330]">
              {!imgFailed ? (
                <img
                  src={BRAND.media.heroArchitecture}
                  alt={`${BRAND.institutionalName} — ${BRAND.corporation}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#061A40] via-[#06489A]/45 to-[#041330]" />
              )}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#030E24]/88 via-[#030E24]/25 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <figcaption className="absolute bottom-0 inset-x-0 p-4 space-y-0.5">
                <p className="font-display text-sm font-semibold text-[#F7F4E8]">
                  {BRAND.institutionalName}
                </p>
                <p className="text-[11px] text-[#FFD86A] italic">
                  {BRAND.corporateMotto[language]}
                </p>
              </figcaption>
            </figure>

            <address className="not-italic pt-4 border-t border-[#061A40]/12 dark:border-[#C9CCD0]/14 space-y-2 text-sm">
              <p className="font-display font-semibold text-[#061A40] dark:text-[#F7F4E8]">
                {BRAND.institutionalName}
              </p>
              <p className="text-xs tracking-[0.14em] text-[#536480] dark:text-[#C9CCD0]">
                {BRAND.corporation}
              </p>
              <p className="pt-1">
                <a
                  href={BRAND.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-tabular text-xs font-medium text-[#06489A] dark:text-[#FFD86A] hover:underline"
                >
                  {BRAND.officialDomain}
                </a>
              </p>
              <p className="text-xs italic text-[#8A5510] dark:text-[#FFD86A]">
                {BRAND.corporateMotto[language]}
              </p>
              <p className="text-xs text-[#2B3D5E] dark:text-[#C9CCD0]">
                {BRAND.purposeTagline[language]}
              </p>
            </address>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl p-6 sm:p-8 surface-card-gold">
              {submitted ? (
                <div className="py-6 space-y-4">
                  <CheckCircle2
                    className="w-8 h-8 text-[#487A35] dark:text-[#86C46D]"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-xl font-semibold text-[#061A40] dark:text-[#F7F4E8]">
                    {t('contact.successTitle')}
                  </h3>
                  <p className="text-sm text-[#2B3D5E] dark:text-[#C9CCD0] leading-relaxed">
                    {t('contact.successBody')}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2.5 rounded-lg border border-[#D99A24]/50 text-sm font-medium text-[#061A40] dark:text-[#FFD86A] hover:bg-[#D99A24]/10 transition-corporate cursor-pointer"
                  >
                    {t('contact.sendAnother')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-fullName"
                        className="block text-xs font-medium text-[#061A40] dark:text-[#F7F4E8] mb-1.5"
                      >
                        {t('contact.fullName')} *
                      </label>
                      <input
                        id="contact-fullName"
                        type="text"
                        required
                        maxLength={120}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                        className={inputBase}
                      />
                      {errors.fullName && (
                        <p
                          id="err-fullName"
                          role="alert"
                          className="mt-1.5 text-xs text-red-700 dark:text-red-300"
                        >
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#061A40] dark:text-[#F7F4E8] mb-1.5"
                      >
                        {t('contact.email')} *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        maxLength={200}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        className={inputBase}
                      />
                      {errors.email && (
                        <p
                          id="err-email"
                          role="alert"
                          className="mt-1.5 text-xs text-red-700 dark:text-red-300"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-xs font-medium text-[#061A40] dark:text-[#F7F4E8] mb-1.5"
                      >
                        {t('contact.organization')}
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        maxLength={140}
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        className={inputBase}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-medium text-[#061A40] dark:text-[#F7F4E8] mb-1.5"
                      >
                        {t('contact.subject')} *
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        required
                        maxLength={160}
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? 'err-subject' : undefined}
                        className={inputBase}
                      />
                      {errors.subject && (
                        <p
                          id="err-subject"
                          role="alert"
                          className="mt-1.5 text-xs text-red-700 dark:text-red-300"
                        >
                          {errors.subject}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#061A40] dark:text-[#F7F4E8] mb-1.5"
                    >
                      {t('contact.message')} *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      maxLength={2000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'err-message' : undefined}
                      className={inputBase}
                    />
                    {errors.message && (
                      <p
                        id="err-message"
                        role="alert"
                        className="mt-1.5 text-xs text-red-700 dark:text-red-300"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <p
                      role="alert"
                      className="text-sm text-red-700 dark:text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-2.5"
                    >
                      {submitError}
                    </p>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-[#06489A] hover:bg-[#0874D5] disabled:opacity-60 text-[#F7F4E8] text-sm font-medium border border-[#D99A24]/60 transition-corporate cursor-pointer"
                    >
                      <Send className="w-4 h-4 text-[#FFD86A]" aria-hidden="true" />
                      <span>{submitting ? t('contact.submitting') : t('contact.submit')}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
