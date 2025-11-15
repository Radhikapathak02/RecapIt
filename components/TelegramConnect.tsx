'use client'

import { generateTelegramConnectToken } from '@/app/dashboard/actions'
import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'

const initialState = {
  token: null,
  error: null,
}

const CheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-8 w-8 text-green-400"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={3}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
)

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-md px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-[#28A8F2] disabled:opacity-50"
      style={{ backgroundColor: '#28A8F2' }}
    >
      {pending ? 'Generating...' : 'Generate Connection Code'}
    </button>
  )
}

export function TelegramConnect({ isConnected }: { isConnected: boolean }) {
  const [state, formAction] = useActionState(generateTelegramConnectToken, initialState)

  return (
    <div>
      <h2 className="text-lg font-semibold text-white">Telegram Connection</h2>

      {isConnected ? (
        <div className="mt-4 flex items-center gap-3 rounded-lg border border-green-700 bg-green-950 p-4">
          <CheckIcon />
          <p className="text-lg font-semibold text-green-300">Successfully Connected!</p>
        </div>
      ) : (
        <form action={formAction} className="mt-4">
          <p className="mb-4 text-sm text-gray-400">
            Connect your Telegram account to receive flashcard alerts.
          </p>

          <SubmitButton />

          {state.error && (
            <p className="mt-2 text-sm text-red-500">{state.error}</p>
          )}

          {state.token && (
            <div className="mt-4 rounded-md bg-slate-800 p-4">
              <p className="text-sm text-gray-300">
                Your connection code is ready. Send this message to the Telegram bot:
              </p>
              <p className="mt-2 select-all rounded-md bg-slate-950 px-3 py-2 font-mono text-lg font-bold text-white">
                /start {state.token}
              </p>
            </div>
          )}
        </form>
      )}
    </div>
  )
}
