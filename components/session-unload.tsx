'use client'

import { useEffect } from 'react'

export function SessionUnload() {
  useEffect(() => {
    function clearSession() {
      if (window.location.pathname === '/login') {
        return
      }

      if (!navigator.sendBeacon('/api/logout')) {
        void fetch('/api/logout', {
          method: 'POST',
          keepalive: true,
        })
      }
    }

    window.addEventListener('pagehide', clearSession)
    return () => window.removeEventListener('pagehide', clearSession)
  }, [])

  return null
}
