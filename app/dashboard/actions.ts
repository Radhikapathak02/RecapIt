'use server'

import { prisma } from '@/lib/prisma'
import { type RevisionFrequency } from '@prisma/client'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { revalidatePath } from 'next/cache'
import { randomBytes } from 'crypto'

interface FormActionState {
  message: string | null;
  error: string | null;
}

export async function updateLeetCodeUsername(
  previousState: FormActionState,
  formData: FormData
): Promise<FormActionState> {
  
  const session = await getServerSession(authOptions)
  if (!session || !session.user?.id) {
    return { message: null, error: 'You are not logged in.' }
  }

  try {
    const username = formData.get('username') as string
    
    if (!username || username.trim().length === 0) {
      return { message: null, error: 'Username cannot be empty.' }
    }

    await prisma.user.update({
      where: {
        id: session.user.id,
      },
      data: {
        leetcodeUsername: username.trim(),
      },
    })

    console.log(`User ${session.user.id} updated username to ${username}.`);
    revalidatePath('/dashboard')
    return { message: `Username successfully updated to ${username}!`, error: null }

  } catch (error) {
    console.error(error)
    return { message: null, error: 'Failed to update username. It may already be in use.' }
  }
}

function generateToken() {
  return randomBytes(3).toString('hex')
}

interface TokenActionState {
  token: string | null;
  error: string | null;
}

export async function generateTelegramConnectToken(
  previousState: TokenActionState,
  formData: FormData
): Promise<TokenActionState> {
  
  const session = await getServerSession(authOptions)
  if (!session || !session.user?.id) {
    return { token: null, error: 'You are not logged in.' }
  }

  try {
    const token = generateToken()

    await prisma.user.update({
      where: {
        id: session.user.id,
      },
      data: {
        telegramConnectToken: token,
        telegramChatId: null,
      },
    })

    console.log(`Generated new Telegram connect token for user ${session.user.id}: ${token}`)
    return { token: token, error: null }

  } catch (error) {
    console.error(error)
    return { token: null, error: 'Failed to generate token.' }
  }
}

export async function updateUserFrequency(
  previousState: FormActionState,
  formData: FormData
): Promise<FormActionState> {
  
  const session = await getServerSession(authOptions)
  if (!session || !session.user?.id) {
    return { message: null, error: 'You are not logged in.' }
  }

  try {
    const frequency = formData.get('frequency') as string

    if (!['DAILY', 'WEEKLY', 'NEVER'].includes(frequency)) {
      return { message: null, error: 'Invalid frequency value.' }
    }

    await prisma.user.update({
      where: {
        id: session.user.id,
      },
      data: {
        revisionFrequency: frequency as RevisionFrequency, 
      },
    })

    console.log(`User ${session.user.id} set revision frequency to ${frequency}.`);
    revalidatePath('/dashboard')
    return { message: `Frequency successfully updated to ${frequency}!`, error: null }

  } catch (error) {
    console.error(error)
    return { message: null, error: 'Failed to update frequency.' }
  }
}
