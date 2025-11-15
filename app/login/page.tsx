'use client'

import { signIn } from 'next-auth/react'
import Link from 'next/link'
import { GoogleIcon } from '@/components/GoogleIcon'
import Image from 'next/image'

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-slate-950 p-4 text-gray-200">
      
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 50%, 
              rgba(203, 213, 225, 0.12) 0%, 
              rgba(203, 213, 225, 0.07) 25%, 
              rgba(203, 213, 225, 0.03) 35%, 
              transparent 50%
            )
          `,
          backgroundSize: "100% 100%",
        }}
      />

      <div className="relative z-10 flex w-full max-w-sm flex-col items-center rounded-lg bg-slate-900 p-8 text-center shadow-2xl">
        
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <Image
            src="/image.svg"
            alt="RecapIt Logo"
            width={110}
            height={110}
          />
        </Link>

        <p className="mt-4 text-gray-400">
          Welcome! Sign in to continue.
        </p>

        <button
          onClick={() => signIn('google', { callbackUrl: '/dashboard' })} 
          className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-lg px-6 py-3 text-lg font-semibold text-white shadow-lg transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-[#28A8F2]"
          style={{ 
            backgroundColor: '#28A8F2', 
            color: '#ffffff',
            borderColor: '#28A8F2',
          }}
        >
          <GoogleIcon />
          <span>Sign in with Google</span>
        </button>

        <Link href="/" className="mt-6 text-sm text-gray-500 hover:text-gray-300">
          &larr; Back to Home
        </Link>
      </div>

    </main>
  )
}
