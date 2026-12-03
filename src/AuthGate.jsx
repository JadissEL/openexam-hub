import React, { useEffect, useState } from 'react';
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  getAdditionalUserInfo,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup
} from 'firebase/auth';
import { examLabel, parsePlannerQuery, parsePlannerVariant, isPlannerDeepLink } from '../lib/exams.js';
import { trackAuth, track, count } from './analytics.js';
import PlanPreview from './PlanPreview.jsx';
import { authFormError } from './authForm.js';
import { PlannerExplainer } from './app/PublicPlanner.jsx';

// Sign-up / log-in page shown on /app to anyone who is not signed in with a real account.
// The dashboard (tabs, plans, ads, data fetches) is never rendered behind it. The URL (including
// ?exam=&level=) is left untouched, so once the user signs in the planner opens with that exam.

const WHY = 'A free account saves your plan and progress across devices and keeps the AI free for everyone by preventing repeated requests.';

function previewSearch(on, href) {
  const url = new URL(href || (typeof window !== 'undefined' ? window.location.href : 'https://openexamhub.org/app'));
  if (on) url.searchParams.set('preview', '1');
  else url.searchParams.delete('preview');
  return `${url.pathname}${url.search}${url.hash}`;
}


function friendlyAuthError(err) {
  const code = (err && err.code) || '';
  if (code.includes('invalid-credential') || code.includes('wrong-password') || code.includes('user-not-found'))
    return 'That email and password don’t match. Try again or reset your password.';
  if (code.includes('email-already-in-use')) return 'There is already an account with this email. Log in instead.';
  if (code.includes('weak-password')) return 'Please use a password with at least 6 characters.';
  if (code.includes('invalid-email')) return 'Please enter a valid email address.';
  if (code.includes('too-many-requests')) return 'Too many attempts. Please wait a minute and try again.';
  if (code.includes('popup-closed') || code.includes('cancelled-popup')) return 'The Google window was closed before signing in.';
  if (code.includes('popup-blocked')) return 'Your browser blocked the Google window. Allow pop-ups and try again.';
  if (code.includes('network')) return 'No connection. Check your internet and try again.';
  return 'Something went wrong. Please try again.';
}

/**
 * Name of the social app whose in-app browser this is, or null. Google refuses OAuth inside embedded
 * webviews ("disallowed_useragent"), so learners arriving from these apps must use email or open the
 * page in their real browser. X and Reddit on iOS open links in Safari's view controller (plain
 * Safari user agent), which Google allows, so those are not matched.
 */
export function inAppBrowser(ua) {
  const s = String(ua || '');
  if (/FBAN|FBAV|FB_IAB|FBIOS/.test(s)) return 'Facebook';
  if (/Instagram/.test(s)) return 'Instagram';
  if (/LinkedInApp/.test(s)) return 'LinkedIn';
  if (/TwitterAndroid|Twitter for/.test(s)) return 'X';
  if (/Reddit\//.test(s)) return 'Reddit';
  if (/TikTok|musical_ly|BytedanceWebview/.test(s)) return 'TikTok';
  if (/Snapchat/.test(s)) return 'Snapchat';
  if (/MicroMessenger/.test(s)) return 'WeChat';
  if (/ Line\//.test(s)) return 'LINE';
  if (/\bGSA\/|\bGmail\//i.test(s)) return 'Gmail';
  if (/Android[^)]*; wv\)/.test(s)) return 'this app';
  return null;
}

function InAppNotice({ app }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      /* ignore */
    }
  };
  return (
    <div role="note" data-testid="in-app-notice" className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-[#713F12]">
      You’re in {app === 'this app' ? 'an app’s' : `the ${app} app’s`} built-in browser, where Google blocks its sign-in window.
      Sign up with email below, or open this page in Chrome or Safari.{' '}
      <button type="button" onClick={copy} className="font-semibold underline underline-offset-4">
        {copied ? 'Link copied' : 'Copy link'}
      </button>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="w-5 h-5">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function SamplePlan({ roadmap, onBack }) {
  if (!roadmap) return null;
  return (
    <div className="mt-6" data-testid="sample-plan">
      <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">Sample · read only</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight">
        {examLabel(roadmap.exam)} · {roadmap.level} · {roadmap.days} days
      </h2>
      <p className="mt-3 text-[15px] leading-relaxed text-[#5C554C]">{roadmap.summary}</p>
      <ol className="mt-5 space-y-4">
        {(roadmap.phases || []).map((ph) => (
          <li key={ph.phaseTitle} className="rounded-2xl border border-black/5 bg-white p-4">
            <h3 className="font-semibold text-[15px]">{ph.phaseTitle}</h3>
            {ph.focus && <p className="mt-1 text-sm text-[#5C554C]">{ph.focus}</p>}
            <ul className="mt-2 list-disc pl-5 space-y-1 text-sm text-[#3B352F]">
              {(ph.tasks || []).slice(0, 4).map((t) => (
                <li key={typeof t === 'string' ? t : t.title}>{typeof t === 'string' ? t : t.title}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={onBack}
        className="mt-6 w-full min-h-[48px] rounded-full bg-[#1A1714] text-white font-semibold"
      >
        Create your free account to build your own plan
      </button>
    </div>
  );
}

export default function AuthGate({ auth, sampleRoadmap }) {
  const [accountDeleted] = useState(() => {
    try {
      return sessionStorage.getItem('oe-account-deleted') === '1';
    } catch {
      return false;
    }
  });
  useEffect(() => {
    try {
      sessionStorage.removeItem('oe-account-deleted');
    } catch {
      /* ignore */
    }
  }, []);
  const [mode, setMode] = useState('signup'); // signup | login | reset
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [errorField, setErrorField] = useState(null);
  const [notice, setNotice] = useState(null);
  const [showSample, setShowSample] = useState(false);
  // A full deep link (/app?exam=..&level=..&days=..) or ?preview=1 opens the no-account preview.
  const [deepLink] = useState(() => {
    if (typeof window === 'undefined') return false;
    const p = new URLSearchParams(window.location.search);
    return !accountDeleted && p.get('mode') !== 'login' && isPlannerDeepLink(window.location.search);
  });
  const [showPreview, setShowPreview] = useState(() => {
    if (typeof window === 'undefined') return false;
    const p = new URLSearchParams(window.location.search);
    const deep = !accountDeleted && p.get('mode') !== 'login' && isPlannerDeepLink(window.location.search);
    return deep || p.get('preview') === '1';
  });
  useEffect(() => {
    if (!deepLink) return;
    track('plan_preview_open', { auto: true });
    count('preview_opened');
  }, [deepLink]);
  // Push a history entry when the preview opens so the browser Back button returns to the sign-up form.
  useEffect(() => {
    if (!showPreview || typeof window === 'undefined') return;
    const p = new URLSearchParams(window.location.search);
    if (p.get('preview') === '1') {
      if (window.history.state?.oehPreview === 1) return;
      window.history.replaceState({ oehPreview: 0 }, '', previewSearch(false));
      window.history.pushState({ oehPreview: 1 }, '', previewSearch(true));
      return;
    }
    window.history.pushState({ oehPreview: 1 }, '', previewSearch(true));
  }, [showPreview]);
  useEffect(() => {
    const onPop = () => {
      const p = new URLSearchParams(window.location.search);
      setShowPreview(p.get('preview') === '1');
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  const closePreview = (choice) => {
    setShowPreview(false);
    switchMode('signup');
    if (choice) {
      setNotice(`Create your free account to save your ${choice.variant === 'canada' ? 'TCF Canada' : examLabel(choice.exam)} ${choice.level} · ${choice.days}-day plan. The planner opens with it selected.`);
    }
    window.scrollTo?.(0, 0);
    const p = new URLSearchParams(window.location.search);
    if (p.get('preview') === '1') {
      if (window.history.state?.oehPreview === 1) window.history.back();
      else window.history.replaceState(window.history.state, '', previewSearch(false));
    }
  };
  const [inApp] = useState(() => (typeof navigator !== 'undefined' ? inAppBrowser(navigator.userAgent) : null));
  const [bannerUp, setBannerUp] = useState(() => (typeof document !== 'undefined' && !!document.getElementById('oeh-consent')));

  const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const wantedQuery = params ? parsePlannerQuery(window.location.search) : {};
  const wantedVariant = params ? parsePlannerVariant(window.location.search) : null;
  const wantedExam = wantedQuery.exam ? (wantedVariant === 'canada' ? 'TCF Canada' : examLabel(wantedQuery.exam)) : null;

  useEffect(() => {
    document.title = mode === 'login' ? 'Log in · OpenExam Hub' : 'Create your free account · OpenExam Hub';
  }, [mode]);

  // The consent banner is a sibling on <body>. When it is visible the gate already has
  // padding-top for --oeh-consent-space; tighten the remaining vertical rhythm so the
  // sign-up CTA stays in the viewport without scrolling.
  useEffect(() => {
    const sync = () => setBannerUp(!!document.getElementById('oeh-consent'));
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(document.body, { childList: true });
    window.addEventListener('oeh:consent', sync);
    return () => {
      mo.disconnect();
      window.removeEventListener('oeh:consent', sync);
    };
  }, []);

  const switchMode = (m) => {
    setMode(m);
    setError(null);
    setErrorField(null);
    setNotice(null);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!auth || busy) return;
    setError(null);
    setErrorField(null);
    setNotice(null);
    const issue = authFormError({ email, password, mode });
    if (issue) {
      setError(issue.message);
      setErrorField(issue.field);
      return;
    }
    const em = email.trim();
    setBusy(true);
    try {
      if (mode === 'reset') {
        await sendPasswordResetEmail(auth, em);
        setNotice('If an account exists for this email, a reset link is on its way. Check your inbox.');
      } else if (mode === 'signup') {
        count('signup_started');
        await createUserWithEmailAndPassword(auth, em, password);
        trackAuth('email', true);
      } else {
        await signInWithEmailAndPassword(auth, em, password);
        trackAuth('email', false);
      }
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const google = async () => {
    if (!auth || busy) return;
    setBusy(true);
    setError(null);
    setErrorField(null);
    if (mode === 'signup') count('signup_started');
    try {
      const cred = await signInWithPopup(auth, new GoogleAuthProvider());
      trackAuth('google', !!getAdditionalUserInfo(cred)?.isNewUser);
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const tab = (m, label) => (
    <button
      type="button"
      role="tab"
      aria-selected={mode === m}
      onClick={() => switchMode(m)}
      className={`flex-1 min-h-[44px] rounded-full text-sm font-semibold transition ${
        mode === m ? 'bg-white text-[#1A1714] shadow-sm' : 'text-[#6B635A]'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div
      className="min-h-screen bg-[#F7F5F0] text-[#1A1714] antialiased"
      style={{ fontFamily: "'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif", paddingTop: 'var(--oeh-consent-space, 0px)' }}
      data-testid="auth-gate"
    >
      <main className={`mx-auto w-full max-w-md px-5 ${bannerUp ? 'pt-3 pb-8' : 'pt-8 pb-16 sm:pt-16'}`}>
        <a href="/" className="inline-flex items-center gap-2.5 font-semibold tracking-tight">
          <img src="/brand/mark.svg" alt="" width="34" height="34" className="w-[34px] h-[34px]" />
          <span className="text-[18px]">OpenExam <span className="text-[#BC3D0B]">Hub</span></span>
        </a>

        {accountDeleted && (
          <p role="status" data-testid="account-deleted" className="mt-6 rounded-2xl border border-green-200 bg-green-50 p-3.5 text-sm text-[#14532D]">
            Your account and all its data have been deleted.
          </p>
        )}

        {showSample ? (
          <SamplePlan roadmap={sampleRoadmap} onBack={() => { setShowSample(false); switchMode('signup'); }} />
        ) : showPreview ? (
          <PlanPreview
            autoRun={deepLink}
            onSample={sampleRoadmap ? () => { setShowPreview(false); setShowSample(true); } : null}
            onSignUp={closePreview}
          />
        ) : (
          <>
            <h1 className={`${bannerUp ? 'mt-3' : 'mt-8'} text-[28px] sm:text-3xl font-semibold tracking-tight leading-tight`}>
              {mode === 'login' ? 'Welcome back' : mode === 'reset' ? 'Reset your password' : 'Create your free account'}
            </h1>
            <p className={`${bannerUp ? 'mt-2' : 'mt-3'} text-[15px] leading-relaxed text-[#5C554C]`}>
              {wantedExam && mode !== 'reset' ? `Then we’ll open the planner for ${wantedExam}. ` : ''}
              {WHY}
            </p>

            {mode === 'signup' && (
              <ul className={`${bannerUp ? 'mt-2' : 'mt-4'} space-y-1 text-sm text-[#3B352F]`} aria-label="What you get">
                <li>✓ A day-by-day plan built only from official, free pages</li>
                <li>✓ Every link checked automatically</li>
                <li>✓ Free forever. No payment details, no paid tier</li>
              </ul>
            )}
            {mode === 'signup' && (
              <p className={`${bannerUp ? 'mt-2' : 'mt-4'} text-sm`}>
                <button
                  type="button"
                  data-testid="open-plan-preview"
                  onClick={() => { setShowPreview(true); setShowSample(false); track('plan_preview_open'); count('preview_opened'); }}
                  className="font-semibold text-[#C2410C] underline underline-offset-4"
                >
                  Not ready? Preview a plan first, no account needed →
                </button>
              </p>
            )}

            {mode !== 'reset' && (
              <div role="tablist" aria-label="Account" className={`${bannerUp ? 'mt-3' : 'mt-6'} flex gap-1 rounded-full bg-[#ECE7DF] p-1`}>
                {tab('signup', 'Create account')}
                {tab('login', 'Log in')}
              </div>
            )}

            {mode !== 'reset' && inApp && <InAppNotice app={inApp} />}
            {mode !== 'reset' && (
              <>
                <button
                  type="button"
                  onClick={google}
                  disabled={busy}
                  className={`${bannerUp ? 'mt-3' : 'mt-5'} w-full min-h-[48px] rounded-full border border-black/10 bg-white font-semibold text-[15px] inline-flex items-center justify-center gap-2.5 disabled:opacity-60`}
                >
                  <GoogleIcon />
                  Continue with Google
                </button>
                <div className={`${bannerUp ? 'my-3' : 'my-5'} flex items-center gap-3 text-xs text-[#6B635A]`}>
                  <span className="h-px flex-1 bg-black/10" />
                  or with email
                  <span className="h-px flex-1 bg-black/10" />
                </div>
              </>
            )}

            {/* noValidate: native bubbles would hide the friendly JS hints below. type/required/minLength still document the rules. */}
            <form onSubmit={submit} className={`space-y-3 ${mode === 'reset' ? 'mt-6' : ''}`} noValidate>
              <label className="block">
                <span className="text-sm font-medium">Email</span>
                <input
                  id="auth-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full min-h-[48px] rounded-xl border border-black/15 bg-white px-4 text-[16px] focus:outline-none focus:ring-2 focus:ring-[#C2410C]"
                  required
                  aria-invalid={errorField === 'email' ? true : undefined}
                  aria-describedby={error ? 'auth-form-error' : undefined}
                />
              </label>
              {mode !== 'reset' && (
                <label className="block">
                  <span className="text-sm font-medium">Password</span>
                  <input
                    id="auth-password"
                    type="password"
                    name="password"
                    autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={6}
                    className="mt-1 w-full min-h-[48px] rounded-xl border border-black/15 bg-white px-4 text-[16px] focus:outline-none focus:ring-2 focus:ring-[#C2410C]"
                    required
                    aria-invalid={errorField === 'password' ? true : undefined}
                    aria-describedby={[mode === 'signup' ? 'auth-password-hint' : null, error ? 'auth-form-error' : null].filter(Boolean).join(' ') || undefined}
                  />
                  {mode === 'signup' && <span id="auth-password-hint" className="mt-1 block text-xs text-[#6B635A]">At least 6 characters.</span>}
                </label>
              )}

              {error && (
                <p id="auth-form-error" role="alert" className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-sm text-rose-800">
                  {error}
                </p>
              )}
              {notice && (
                <p role="status" className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-sm text-emerald-800">
                  {notice}
                </p>
              )}

              <button
                type="submit"
                disabled={busy}
                className="w-full min-h-[48px] rounded-full bg-[#1A1714] text-white font-semibold text-[15px] disabled:opacity-60"
              >
                {busy ? 'Please wait…' : mode === 'login' ? 'Log in' : mode === 'reset' ? 'Send reset link' : 'Create free account'}
              </button>
            </form>

            <div className="mt-4 text-sm text-center text-[#5C554C] space-y-2">
              {mode === 'login' && (
                <button type="button" onClick={() => switchMode('reset')} className="underline underline-offset-4">
                  Forgot your password?
                </button>
              )}
              {mode === 'reset' && (
                <button type="button" onClick={() => switchMode('login')} className="underline underline-offset-4">
                  Back to log in
                </button>
              )}
            </div>

            {sampleRoadmap && (
              <p className="mt-10 text-center text-sm">
                <button
                  type="button"
                  onClick={() => setShowSample(true)}
                  className="text-[#C2410C] underline underline-offset-4"
                >
                  See a sample TEF Canada plan
                </button>
              </p>
            )}
            <p className="mt-6 text-center text-xs text-[#6B635A]">
              Free, no payment details. <a href="/privacy" className="underline">Privacy</a> · <a href="/terms" className="underline">Terms</a> ·{' '}
              <button type="button" data-oe-consent-open className="underline">Cookie settings</button>
            </p>
            <PlannerExplainer />
          </>
        )}
      </main>
    </div>
  );
}
