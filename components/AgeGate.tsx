'use client'

import Link from 'next/link'
import { useEffect, useState, type ReactNode } from 'react'

type Props = {
  heading: string
  text: string
  confirmLabel: string
  leaveLabel: string
  leaveHref?: string
  children: ReactNode
}

const KEY = 'iarm-18plus-confirmed'

/**
 * 18+ notice. The photos (children) are not rendered, and so not downloaded, until the visitor confirms.
 * The confirmation is remembered for the rest of the visit (this browser tab) when storage is available.
 */
export function AgeGate({ heading, text, confirmLabel, leaveLabel, leaveHref = '/', children }: Props) {
  const [ok, setOk] = useState(false)

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(KEY) === '1') setOk(true)
    } catch {}
  }, [])

  const confirm = () => {
    setOk(true)
    try {
      window.sessionStorage.setItem(KEY, '1')
    } catch {}
  }

  const hideAgain = () => {
    setOk(false)
    try {
      window.sessionStorage.removeItem(KEY)
    } catch {}
  }

  if (ok) {
    return (
      <div>
        <div className="mw-gate-bar">
          <button type="button" className="mw-gate-hide" onClick={hideAgain}>Hide photos again</button>
        </div>
        {children}
      </div>
    )
  }

  return (
    <div className="mw-gate" role="region" aria-label="18+ content notice">
      <p className="mw-gate-kicker">18+ only</p>
      <h3>{heading}</h3>
      <p className="mw-gate-text">{text}</p>
      <div className="mw-gate-actions">
        <button type="button" className="btn mw-gate-confirm" onClick={confirm}>{confirmLabel}</button>
        <Link href={leaveHref} className="mw-gate-leave">{leaveLabel}</Link>
      </div>
    </div>
  )
}
