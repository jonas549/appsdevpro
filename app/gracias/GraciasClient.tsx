'use client'
/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'

const VIDEO_URL = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4'

export default function GraciasClient() {
  const router = useRouter()
  const [firstName, setFirstName] = useState<string | null>(null)

  useEffect(() => {
    const stored = sessionStorage.getItem('gracias_name')
    if (!stored) {
      router.replace('/')
      return
    }
    sessionStorage.removeItem('gracias_name')
    setFirstName(stored.trim().split(' ')[0])
  }, [router])

  if (!firstName) return null

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#07090F]">
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-30" src={VIDEO_URL} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(7,9,15,0.6) 0%, rgba(7,9,15,0.85) 100%)' }} />

      <div className="relative z-10 text-center max-w-xl mx-auto px-6">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.1 }}
          className="mx-auto mb-8 w-20 h-20 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(67,97,238,0.15)', border: '2px solid rgba(67,97,238,0.4)' }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="material-symbols-outlined text-[#4361EE]"
            style={{ fontSize: 40 }}
          >
            check_circle
          </motion.span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <p className="text-[13px] font-semibold tracking-[0.2em] uppercase text-[#4361EE] mb-3">
            Solicitud recibida
          </p>
          <h1 className="text-[36px] sm:text-[48px] font-bold leading-tight text-[#EDF0FF] mb-4">
            ¡Gracias, {firstName}!
          </h1>
          <p className="text-[16px] text-[#7B8DB0] leading-relaxed mb-8">
            Recibimos tu mensaje. Nuestro equipo lo revisará y te contactará con una propuesta técnica personalizada en menos de 48 horas.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => router.push('/')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-[14px] font-semibold text-[#EDF0FF] border border-white/10 hover:bg-white/5 transition-all active:scale-[0.98]"
            >
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_back</span>
              Volver al inicio
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
