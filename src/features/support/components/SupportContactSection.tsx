import React, { useState } from 'react';
import { M3RevealSection } from '../../../shared/motion/M3Motion';
import { isValidIranPhone } from '../../../shared/utils/phoneValidation';
import { SUPPORT_FORM_CONTENT } from '../support.content';

interface SupportContactSectionProps {
  onNotify: (message: string) => void;
}

export function SupportContactSection({ onNotify }: SupportContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [province, setProvince] = useState('');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setFormError(SUPPORT_FORM_CONTENT.nameRequiredError);
      return;
    }
    if (!isValidIranPhone(phone)) {
      setFormError(SUPPORT_FORM_CONTENT.phoneInvalidError);
      return;
    }

    setFormError('');
    setName('');
    setPhone('');
    setProvince('');
    setNote('');
    onNotify(SUPPORT_FORM_CONTENT.successMessage);
  };

  return (
    <M3RevealSection
      id={SUPPORT_FORM_CONTENT.sectionId}
      aria-label={SUPPORT_FORM_CONTENT.ariaLabel}
      className="scroll-mt-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div className="lg:col-span-7 rounded-[28px] bg-[var(--md-sys-color-surface-container-low)] p-7 sm:p-9">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--md-sys-color-on-surface)]">
            {SUPPORT_FORM_CONTENT.heading}
          </h2>
          <p className="text-sm text-[var(--md-sys-color-on-surface-variant)] mt-2 mb-6 leading-relaxed">
            {SUPPORT_FORM_CONTENT.lead}
          </p>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder={SUPPORT_FORM_CONTENT.namePlaceholder}
                className="w-full rounded-2xl px-4 py-3.5 text-sm bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] placeholder:text-[var(--md-sys-color-on-surface-variant)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
              />
              <input
                type="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder={SUPPORT_FORM_CONTENT.phonePlaceholder}
                className="w-full rounded-2xl px-4 py-3.5 text-sm text-right tabular-nums bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] placeholder:text-[var(--md-sys-color-on-surface-variant)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
              />
            </div>

            <input
              type="text"
              value={province}
              onChange={(e) => setProvince(e.target.value)}
              placeholder={SUPPORT_FORM_CONTENT.provincePlaceholder}
              className="w-full rounded-2xl px-4 py-3.5 text-sm bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] placeholder:text-[var(--md-sys-color-on-surface-variant)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
            />

            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={SUPPORT_FORM_CONTENT.notePlaceholder}
              className="w-full rounded-2xl px-4 py-3.5 text-sm resize-none bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] placeholder:text-[var(--md-sys-color-on-surface-variant)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
            />

            {formError && (
              <p className="text-xs font-semibold text-[var(--md-sys-color-error)]">
                {formError}
              </p>
            )}

            <div className="pt-1 flex items-center gap-3">
              <md-filled-button type="submit" className="hero-primary-btn">
                <md-icon slot="icon">send</md-icon>
                {SUPPORT_FORM_CONTENT.submitLabel}
              </md-filled-button>
            </div>
          </form>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-2.5">
          {SUPPORT_FORM_CONTENT.sideGoals.map((goal, idx) => (
            <div
              key={goal.id}
              className={`rounded-[28px] p-7 flex-1 flex flex-col justify-between ${
                idx === 0
                  ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                  : 'bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 rounded-xl bg-[var(--md-sys-color-surface-container-lowest)] text-[var(--md-sys-color-on-surface)] grid place-items-center">
                  <md-icon className="text-[20px]">{goal.icon}</md-icon>
                </span>
                <span className="tabular-nums text-2xl font-extrabold">{goal.kpiValue}</span>
              </div>
              <div className="mt-4 text-right">
                <h3 className="text-base font-bold">{goal.title}</h3>
                <p className="text-xs sm:text-sm opacity-85 mt-1 leading-relaxed">
                  {goal.shortDesc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </M3RevealSection>
  );
}
