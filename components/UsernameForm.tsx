'use client'

import { updateLeetCodeUsername } from '@/app/dashboard/actions'
import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'

const initialState = {
  message: null,
  error: null,
}

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-md px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-[#28A8F2] disabled:opacity-50"
      style={{ backgroundColor: '#28A8F2' }}
    >
      {pending ? 'Saving...' : 'Save'}
    </button>
  )
}

export function UsernameForm({ currentUsername }: { currentUsername: string | null }) {
  const [state, formAction] = useActionState(updateLeetCodeUsername, initialState)

  return (
    <form action={formAction}>
      <h2 className="text-lg font-semibold text-gray-100">LeetCode Username</h2>

      <div className="mt-4 flex items-center gap-4">
        <input
          type="text"
          name="username"
          id="username"
          className="block w-full flex-grow rounded-md border-0 bg-slate-800 p-2 text-gray-300 shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-[#28A8F2] sm:text-sm"
          defaultValue={currentUsername || ''}
          required
        />
        <SubmitButton />
      </div>

      <div className="mt-2 h-5">
        {state.error && <p className="text-sm text-red-500">{state.error}</p>}
        {state.message && <p className="text-sm text-green-500">{state.message}</p>}
      </div>
    </form>
  )
}
