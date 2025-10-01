// app/auth/confirm/route.ts
import { createServerClient } from '@supabase/ssr'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const token_hash = searchParams.get('token_hash')
  const type = searchParams.get('type')
  const next = searchParams.get('next') ?? '/dashboard'

  if (token_hash && type) {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return request.cookies.get(name)?.value
          },
          set(name: string, value: string, options) {
            // Se manejará en la respuesta
          },
          remove(name: string, options) {
            // Se manejará en la respuesta
          },
        },
      }
    )

    const { error } = await supabase.auth.verifyOtp({
      type: type as any,
      token_hash,
    })

    if (!error) {
      // Usuario verificado exitosamente, redirigir al dashboard
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }
  }

  // Si hay error, redirigir a la página principal con error
  return NextResponse.redirect(new URL('/?error=verification_failed', request.url))
}