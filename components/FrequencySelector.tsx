'use client'

import { updateUserFrequency } from '@/app/dashboard/actions'
import { useActionState, useRef } from 'react'

const initialState = {
  message: null,
  error: null,
}

interface Props {
  currentFrequency: 'DAILY' | 'WEEKLY' | 'NEVER'
}

export function FrequencySelector({ currentFrequency }: Props) {
  const [state, formAction] = useActionState(updateUserFrequency, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  const handleFormChange = () => {
    setTimeout(() => {
      formRef.current?.requestSubmit()
    }, 100)
  }

  return (
    <form 
      action={formAction}
      ref={formRef}
      onChange={handleFormChange}
    >
      <fieldset>
        <legend className="text-lg font-semibold text-white">
          Revision Frequency
        </legend>

        <div className="mt-4 flex items-center gap-6">
          <div className="flex items-center">
            <input
              id="daily"
              name="frequency"
              type="radio"
              value="DAILY"
              defaultChecked={currentFrequency === 'DAILY'}
              className="h-4 w-4 border-gray-500 text-[#28A8F2] focus:ring-[#28A8F2] focus:ring-offset-slate-900"
            />
            <label htmlFor="daily" className="ml-2 block text-sm font-medium leading-6 text-gray-300">
              Daily
            </label>
          </div>

          <div className="flex items-center">
            <input
              id="weekly"
              name="frequency"
              type="radio"
              value="WEEKLY"
              defaultChecked={currentFrequency === 'WEEKLY'}
              className="h-4 w-4 border-gray-500 text-[#28A8F2] focus:ring-[#28A8F2] focus:ring-offset-slate-900"
            />
            <label htmlFor="weekly" className="ml-2 block text-sm font-medium leading-6 text-gray-300">
              Weekly
            </label>
          </div>

          <div className="flex items-center">
            <input
              id="never"
              name="frequency"
              type="radio"
              value="NEVER"
              defaultChecked={currentFrequency === 'NEVER'}
              className="h-4 w-4 border-gray-500 text-[#28A8F2] focus:ring-[#28A8F2] focus:ring-offset-slate-900"
            />
            <label htmlFor="never" className="ml-2 block text-sm font-medium leading-6 text-gray-300">
              Never
            </label>
          </div>
        </div>
      </fieldset>

      <div className="mt-4 h-5">
        {state.error && (
          <p className="text-sm text-red-500">{state.error}</p>
        )}
        {state.message && (
          <p className="text-sm text-green-500">{state.message}</p>
        )}
      </div>
    </form>
  )
}
