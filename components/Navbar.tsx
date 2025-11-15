'use client'

import Link from 'next/link'
import Image from 'next/image'
import LoginButton from './LoginButton'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const pathname = usePathname()

  if (pathname === '/login') {
    return null
  }

  return (
    <nav className="sticky top-0 z-50 w-full bg-slate-950 text-white shadow-md">
      <div className="container mx-auto flex max-w-6xl items-center justify-between px-4 py-3">

        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <Image
            src="/image.svg"
            alt="RecapIt Logo"
            width={110}
            height={110}
          />
        </Link>

        <div className="flex items-center gap-6">
          {pathname === '/' && (
            <Link
              href="/#how-it-works"
              className="text-gray-300 hover:text-white"
            >
              Features
            </Link>
          )}

          <LoginButton />
        </div>
      </div>
    </nav>
  )
}

  

