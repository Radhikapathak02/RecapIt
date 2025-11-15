import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import Link from 'next/link'

const SyncIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={`h-10 w-10 ${className}`}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m-15.357-2a8.001 8.001 0 0015.357 2m0 0H15"
    />
  </svg>
)

const ConnectIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={`h-10 w-10 ${className}`}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
    />
  </svg>
)

const ReviseIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={`h-10 w-10 ${className}`}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
    />
  </svg>
)

const GoogleIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
)

export default async function Home() {
  const session = await getServerSession(authOptions)

  const ctaLink = session ? '/dashboard' : '/api/auth/signin'
  const ctaText = session ? 'Go to Your Dashboard' : 'Login with Google to Start'

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-slate-950 text-gray-200">
      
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

      <section className="relative z-10 mx-auto max-w-6xl px-4 py-20 text-center md:py-32">
        <div className="flex flex-col items-center">
          <h1 className="text-5xl font-extrabold tracking-tight text-white md:text-6xl">
            STOP FORGETTING.
            <br />
            START MASTERING.
          </h1>
          
          <p className="mt-6 max-w-md text-lg leading-7 text-gray-400">
            Your personal DSA revision bot sends LeetCode questions directly to Telegram.
          </p>

          <Link
            href={ctaLink}
            className="mt-10 inline-flex items-center gap-3 rounded-lg px-6 py-3 text-lg font-semibold text-white shadow-lg transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-[#28A8F2]"
            style={{ 
              backgroundColor: '#28A8F2', 
              color: '#ffffff',
              borderColor: '#28A8F2',
            }}
          >
            <GoogleIcon />
            <span>{ctaText}</span>
          </Link>
        </div>
      </section>

      <section id="how-it-works" className="relative z-10 w-full py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-4xl font-bold text-white">
            How it Works
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="flex flex-col items-center rounded-lg bg-slate-900 p-8 text-center shadow-lg">
              <SyncIcon className="text-[#28A8F2]" />
              <h3 className="mt-4 text-2xl font-semibold text-white">SYNC</h3>
              <p className="mt-2 text-gray-400">
                Sync your LeetCode profile and solved problems
              </p>
            </div>

            <div className="flex flex-col items-center rounded-lg bg-slate-900 p-8 text-center shadow-lg">
              <ConnectIcon className="text-[#28A8F2]" />
              <h3 className="mt-4 text-2xl font-semibold text-white">CONNECT</h3>
              <p className="mt-2 text-gray-400">
                Connect your Telegram account to receive questions
              </p>
            </div>

            <div className="flex flex-col items-center rounded-lg bg-slate-900 p-8 text-center shadow-lg">
              <ReviseIcon className="text-[#28A8F2]" />
              <h3 className="mt-4 text-2xl font-semibold text-white">REVISE</h3>
              <p className="mt-2 text-gray-400">
                Receive and revise questions daily, tailored for you
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-slate-800 py-8">
        <div className="mx-auto max-w-6xl px-4 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} RecapIt. All rights reserved.</p>
        </div>
      </footer>

    </main>
  )
}
