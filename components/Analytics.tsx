'use client'

import { useSyncExternalStore } from 'react'
import Script from 'next/script'
import { GoogleAnalytics } from '@next/third-parties/google'

export const CONSENT_COOKIE = 'tikkun_cookie_consent'
export const CONSENT_EVENT = 'tikkun:consent-changed'

function readConsentCookie(): string {
  if (typeof document === 'undefined') return ''
  const match = document.cookie.match(new RegExp(`(^| )${CONSENT_COOKIE}=([^;]+)`))
  return match ? decodeURIComponent(match[2]) : ''
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onStoreChange)
  return () => window.removeEventListener(CONSENT_EVENT, onStoreChange)
}

const getServerSnapshot = () => ''

/**
 * Loads GA4/Ads only after the visitor accepts cookies.
 * The consent banner dispatches CONSENT_EVENT, so the tag appears
 * without a page reload and never loads while consent is pending or
 * rejected.
 */
export default function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID
  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID
  const consent = useSyncExternalStore(subscribe, readConsentCookie, getServerSnapshot)

  if (consent !== 'accepted') return null

  return (
    <>
      {gaId && <GoogleAnalytics gaId={gaId} />}
      {adsId && (
        <Script id="google-ads-config" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('config', '${adsId}');
        `}</Script>
      )}
    </>
  )
}
