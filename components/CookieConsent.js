'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const STORAGE_KEY = 'navor-cookie-consent';
const POLICY_VERSION = '1';

export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [hasChoice, setHasChoice] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        setOpen(true);
        return;
      }
      const parsed = JSON.parse(stored);
      if (parsed.version !== POLICY_VERSION) {
        setOpen(true);
      } else {
        setHasChoice(true);
      }
    } catch {
      setOpen(true);
    }
  }, []);

  const save = (choice) => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          version: POLICY_VERSION,
          choice,
          timestamp: new Date().toISOString(),
        })
      );
    } catch {
      // localStorage may be blocked (private mode / cookies disabled). Banner still dismisses.
    }
    setOpen(false);
    setHasChoice(true);
  };

  return (
    <>
      {open && (
        <div
          className="cookie-banner"
          role="dialog"
          aria-labelledby="cookie-banner-title"
          aria-describedby="cookie-banner-desc"
        >
          <div className="cookie-banner-inner">
            <div className="cookie-banner-text">
              <strong id="cookie-banner-title">Cookies neste site</strong>
              <p id="cookie-banner-desc">
                Usamos cookies necessários ao funcionamento do site e, mediante seu consentimento,
                cookies analíticos para melhorar a experiência. Você pode aceitar todos ou recusar
                os não essenciais a qualquer momento. Detalhes na{' '}
                <Link href="/politica-de-cookies">Política de Cookies</Link>.
              </p>
            </div>
            <div className="cookie-banner-actions">
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => save('rejected')}
              >
                Recusar não essenciais
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => save('accepted')}
              >
                Aceitar todos
              </button>
            </div>
          </div>
        </div>
      )}

      {hasChoice && !open && (
        <button
          type="button"
          className="cookie-fab"
          aria-label="Gerenciar preferências de cookies"
          onClick={() => setOpen(true)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path
              d="M12 2a10 10 0 1 0 10 10c-2 0-4-1-4-3 0-2-2-3-3-2-2 1-4-1-3-3 0-2-1-2 0-2z"
              strokeLinejoin="round"
            />
            <circle cx="9" cy="11" r="1" fill="currentColor" />
            <circle cx="13.5" cy="15" r="1" fill="currentColor" />
            <circle cx="15.5" cy="9" r="1" fill="currentColor" />
          </svg>
        </button>
      )}
    </>
  );
}
