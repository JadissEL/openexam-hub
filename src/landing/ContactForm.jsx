import React, { useEffect, useId, useRef, useState } from 'react';
import { ink, muted } from './theme.js';
import { TURNSTILE_SITE_KEY } from './turnstileSiteKey.js';
import { validateContact } from '../../worker/contact.js';

const fieldClass = 'mt-2 w-full rounded-xl border border-[#D9D1C5] bg-white px-4 py-3 text-[17px] leading-normal text-[#1A1714] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]';

function FieldError({ id, children }) {
  if (!children) return null;
  return <p id={id} className="mt-2 text-[15px] leading-snug text-[#7F1D1D]">{children}</p>;
}

export default function ContactForm({ page }) {
  const uid = useId();
  const box = useRef(null);
  const statusRef = useRef(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [company, setCompany] = useState('');
  const [token, setToken] = useState('');
  const [fields, setFields] = useState({});
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    let widgetId = null;
    let cancelled = false;
    const render = () => {
      if (cancelled || widgetId || !el || !window.turnstile) return;
      widgetId = window.turnstile.render(el, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: 'light',
        callback: (value) => setToken(value || ''),
        'expired-callback': () => setToken(''),
        'error-callback': () => setToken('')
      });
    };
    const existing = document.getElementById('cf-turnstile-api');
    if (existing) {
      if (window.turnstile) render();
      else existing.addEventListener('load', render, { once: true });
    } else {
      const script = document.createElement('script');
      script.id = 'cf-turnstile-api';
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.addEventListener('load', render, { once: true });
      document.head.appendChild(script);
    }
    return () => {
      cancelled = true;
      if (widgetId != null && window.turnstile) window.turnstile.remove(widgetId);
    };
  }, []);

  useEffect(() => {
    if (status && statusRef.current) statusRef.current.focus();
  }, [status, done]);

  const errorText = {
    name: page.errorName,
    email: page.errorEmail,
    topic: page.errorTopic,
    message: page.errorMessage
  };

  async function onSubmit(event) {
    event.preventDefault();
    if (sending) return;
    setStatus('');
    const checked = validateContact({ name, email, topic, message, company: '', turnstile: token });
    if (!checked.ok) {
      setFields(checked.fields || {});
      setStatus(checked.error === 'turnstile' ? 'turnstile' : 'fields');
      const first = ['name', 'email', 'topic', 'message'].find((key) => checked.fields?.[key]);
      if (first) document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    setFields({});
    setSending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, topic, message, company, turnstile: token })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setDone(true);
        setStatus('success');
        return;
      }
      if (data.error === 'validation' && data.fields) setFields(data.fields);
      setStatus(data.error || 'send');
      if (window.turnstile && box.current) window.turnstile.reset(box.current);
      setToken('');
    } catch {
      setStatus('send');
    } finally {
      setSending(false);
    }
  }

  const statusMessage = {
    success: page.successBody,
    turnstile: page.errorTurnstile,
    rate: page.errorRate,
    send: page.errorSend,
    unavailable: page.errorSend
  }[status];

  if (done) {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] px-5 py-6 outline-none">
        <h2 className={`font-display text-[28px] font-medium tracking-[-0.02em] text-[#14532D]`}>{page.successTitle}</h2>
        <p className="mt-3 text-[17px] leading-[1.7] text-[#14532D]">{page.successBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-describedby={`${uid}-privacy`}>
      <h2 className={`font-display ${ink} text-[34px] leading-[1.08] tracking-[-0.02em] font-medium`}>{page.formTitle}</h2>
      <p className={`mt-4 text-[18px] leading-[1.7] ${muted}`}>{page.formLead}</p>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-company`}>Company</label>
        <input
          id={`${uid}-company`}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className={`block text-[15px] font-semibold ${ink}`}>{page.nameLabel}</label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={80}
            value={name}
            aria-invalid={fields.name ? 'true' : undefined}
            aria-describedby={fields.name ? `${uid}-name-error` : undefined}
            onChange={(e) => setName(e.target.value)}
            className={fieldClass}
          />
          <FieldError id={`${uid}-name-error`}>{fields.name ? errorText.name : ''}</FieldError>
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className={`block text-[15px] font-semibold ${ink}`}>{page.emailLabel}</label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            maxLength={254}
            value={email}
            aria-invalid={fields.email ? 'true' : undefined}
            aria-describedby={fields.email ? `${uid}-email-error` : undefined}
            onChange={(e) => setEmail(e.target.value)}
            className={fieldClass}
          />
          <FieldError id={`${uid}-email-error`}>{fields.email ? errorText.email : ''}</FieldError>
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor={`${uid}-topic`} className={`block text-[15px] font-semibold ${ink}`}>{page.topicLabel}</label>
        <select
          id={`${uid}-topic`}
          name="topic"
          required
          value={topic}
          aria-invalid={fields.topic ? 'true' : undefined}
          aria-describedby={fields.topic ? `${uid}-topic-error` : undefined}
          onChange={(e) => setTopic(e.target.value)}
          className={fieldClass}
        >
          <option value="">{page.topicPlaceholder}</option>
          <option value="general">{page.topicGeneral}</option>
          <option value="support">{page.topicSupport}</option>
          <option value="partnership">{page.topicPartnership}</option>
          <option value="legal">{page.topicLegal}</option>
        </select>
        <FieldError id={`${uid}-topic-error`}>{fields.topic ? errorText.topic : ''}</FieldError>
      </div>
      <div className="mt-5">
        <label htmlFor={`${uid}-message`} className={`block text-[15px] font-semibold ${ink}`}>{page.messageLabel}</label>
        <textarea
          id={`${uid}-message`}
          name="message"
          required
          rows={6}
          maxLength={4000}
          value={message}
          aria-invalid={fields.message ? 'true' : undefined}
          aria-describedby={fields.message ? `${uid}-message-error` : undefined}
          onChange={(e) => setMessage(e.target.value)}
          className={fieldClass}
        />
        <FieldError id={`${uid}-message-error`}>{fields.message ? errorText.message : ''}</FieldError>
      </div>
      <fieldset className="mt-5">
        <legend className={`text-[15px] font-semibold ${ink}`}>{page.humanCheck}</legend>
        <div ref={box} className="mt-2 min-h-[65px]" />
      </fieldset>
      <p id={`${uid}-privacy`} className={`mt-5 text-[15px] leading-relaxed ${muted}`}>{page.privacy}</p>
      <noscript>
        <p className="mt-4 text-[15px] leading-relaxed text-[#7F1D1D]">{page.noscript}</p>
      </noscript>
      {statusMessage && status !== 'success' ? (
        <p ref={statusRef} tabIndex={-1} role="alert" className="mt-4 rounded-xl bg-[#FEF2F2] px-4 py-3 text-[16px] leading-snug text-[#7F1D1D] outline-none">
          {statusMessage}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={sending}
        aria-busy={sending ? 'true' : undefined}
        className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#1A1714] px-6 text-[17px] font-semibold text-white hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412] disabled:opacity-60"
      >
        {sending ? page.sending : page.submit}
      </button>
    </form>
  );
}
