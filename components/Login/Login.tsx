// components/Login/Login.tsx
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import InputField from "@/components/InputField";
import { Lato } from "next/font/google";
const lato = Lato({ subsets: ["latin"], weight: ["400", "700"] });

import { createClient } from '@/utils/supabase/client';

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) {
      setError("Correo o contraseña incorrectos.");
      return;
    }

    // Usamos router.refresh() para que el middleware nos redirija
    router.refresh();
  };
  return (
<div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8 max-w-md mx-auto mt-10 border border-white/10">
      <h1 className={`${lato.className} font-bold text-2xl mb-2 flex flex-col`}>
        Sistema de Soporte de Decisiones
        <span className="text-sm font-semibold">
          (Taller mecánico - developer versión 0.1.0)
        </span>
      </h1>
      <h2 className={`${lato.className} font-bold text-2xl mb-4`}>
        Iniciar sesión
      </h2>
      <form onSubmit={handleLogin} className="space-y-4">
        <label className="block mt-1" htmlFor="login-email">
          Correo electrónico:
          <InputField
            id="login-email"
            name="login-email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Tu correo"
            autoComplete="email"
            type="email"
          />
        </label>
        <label className="block" htmlFor="login-password">
          Contraseña:
          <InputField
            id="login-password"
            name="login-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Tu contraseña"
            autoComplete="current-password"
            type="password"
          />
        </label>
        <a
          href="/forgot-password"
          className="text-sm text-cyan-400 hover:underline"
        >
          ¿Olvidaste tu contraseña?
        </a>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button
          type="submit"
          className="w-full mt-4 px-4 py-2 rounded-full bg-green-600 text-white font-bold hover:bg-green-700 transition"
        >
          Iniciar sesión
        </button>
      </form>
    </div>
  );
}
