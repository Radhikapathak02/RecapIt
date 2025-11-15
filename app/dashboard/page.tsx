import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { UsernameForm } from '@/components/UsernameForm'
import { FrequencySelector } from '@/components/FrequencySelector'
import { TelegramConnect } from '@/components/TelegramConnect'

export default async function Dashboard() {
  const session = await getServerSession(authOptions)
  if (!session || !session.user?.id) {
    redirect('/login')
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
  })

  if (!user) {
    redirect('/login')
  }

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
          backgroundSize: '100% 100%',
        }}
      />

      <div className="relative z-10 mx-auto max-w-xl p-4 py-16">
        
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-white">
            Welcome back, {user.name}!
          </h1>
          <p className="mt-2 text-lg text-gray-400">
            Manage your RecapIt settings
          </p>
        </div>

        <div className="space-y-8">
          
          <div className="rounded-lg border border-slate-800 bg-slate-900 p-6 shadow-lg">
            <UsernameForm currentUsername={user.leetcodeUsername} />
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-900 p-6 shadow-lg">
            <FrequencySelector currentFrequency={user.revisionFrequency} />
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-900 p-6 shadow-lg">
            <TelegramConnect 
              isConnected={user.telegramChatId ? true : false} 
            />
          </div>

        </div>
      </div>
    </main>
  )
}
