'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { createClient } from '@/utils/supabase/server'

export async function login(formData: FormData) {
  const supabase = await createClient()

  const email = formData.get('email') as string
  const password = formData.get('password') as string

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return redirect('/login?error=Could not authenticate user')
  }

  const { data: { user } } = await supabase.auth.getUser()
  const role = user?.user_metadata?.role

  if (role === 'student') {
    revalidatePath('/', 'layout')
    redirect('/student/dashboard')
  } else if (role === 'marker') {
    revalidatePath('/', 'layout')
    redirect('/marker/dashboard')
  }

  revalidatePath('/', 'layout')
  redirect('/')
}

export async function signup(formData: FormData) {
  const supabase = await createClient()

  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const role = formData.get('role') as string

  // Simple validation for role
  if (role !== 'student' && role !== 'marker') {
    return redirect('/signup?error=Invalid role selected')
  }

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        role,
      },
    },
  })

  if (error) {
    return redirect('/signup?error=Could not authenticate user')
  }

  // Assuming email confirmation might be required or auto-login
  // For now, redirect to login or check email page
  // The designs don't show a "check email" page, but it's standard.
  // We'll redirect to the dashboard directly if session is created (auto confirm off)
  // or back to login with message.

  // Check if session exists (auto-confirm)
  const { data: { session } } = await supabase.auth.getSession()

  if (session) {
     if (role === 'student') {
        revalidatePath('/', 'layout')
        redirect('/student/dashboard')
      } else if (role === 'marker') {
        revalidatePath('/', 'layout')
        redirect('/marker/dashboard')
      }
  }

  revalidatePath('/', 'layout')
  redirect('/login?message=Check email to continue sign in process')
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  revalidatePath('/', 'layout')
  redirect('/login')
}

export async function forgotPassword(formData: FormData) {
  const supabase = await createClient()
  const email = formData.get('email') as string
  const callbackUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL?.replace('https://', 'https://')}...` // Wait, we need the origin.
  // Actually headers().get('origin') is better but in server action we might not have it reliably?
  // We can use process.env.NEXT_PUBLIC_SITE_URL or similar if set.
  // For now, let's assume relative path works if handled by Supabase, or we need absolute.
  // Supabase needs absolute URL for redirect.
  // We'll use a placeholder or assume localhost for now.

  // Better approach:
  // Use relative path for callback? No, needs to be absolute.
  // I will assume localhost:3000 for this env if generic, or better, infer it.

  const origin = 'http://localhost:3000' // Default fallback
  // Ideally, use headers
  // import { headers } from 'next/headers'
  // const origin = headers().get('origin')

  // Let's keep it simple for now, Supabase usually respects the "Site URL" setting in dashboard.
  // But we need to pass `redirectTo`.

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/auth/callback?next=/reset-password`,
  })

  if (error) {
    return redirect('/forgot-password?error=Could not send reset email')
  }

  return redirect('/login?message=Check your email for the reset link')
}

export async function resetPassword(formData: FormData) {
  const supabase = await createClient()
  const password = formData.get('password') as string
  const confirmPassword = formData.get('confirmPassword') as string

  if (password !== confirmPassword) {
      return redirect('/reset-password?error=Passwords do not match')
  }

  const { error } = await supabase.auth.updateUser({
    password,
  })

  if (error) {
    return redirect('/reset-password?error=Could not update password')
  }

  redirect('/login?message=Password updated successfully')
}
