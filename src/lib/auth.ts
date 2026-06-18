import { supabase } from './supabase'

const USERNAME_REGEX = /^[a-zA-Z0-9_]{3,20}$/

export function validateUsername(username: string): string | null {
  const trimmed = username.trim()

  if (!USERNAME_REGEX.test(trimmed)) {
    return 'Username must be 3–20 characters and use only letters, numbers, or underscores'
  }

  return null
}

export function isEmailInput(value: string): boolean {
  return value.includes('@')
}

export async function isUsernameAvailable(username: string): Promise<boolean> {
  if (!supabase) return false

  const { data, error } = await supabase.rpc('is_username_available', {
    desired_username: username.trim(),
  })

  if (error) {
    throw new Error(error.message)
  }

  return Boolean(data)
}

export async function resolveLoginEmail(loginInput: string): Promise<string | null> {
  if (!supabase) return null

  const trimmed = loginInput.trim()

  if (isEmailInput(trimmed)) {
    return trimmed.toLowerCase()
  }

  const { data, error } = await supabase.rpc('get_email_by_username', {
    desired_username: trimmed,
  })

  if (error) {
    throw new Error(error.message)
  }

  return typeof data === 'string' ? data : null
}
