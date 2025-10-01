// app/forgot-password/page.tsx
"use client";
import { useState } from "react";
import { createClient } from "@/utils/supabase/client";
import InputField from "@/components/InputField"; // Reutiliza tu componente!

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setError("");
    const supabase = createClient();

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`, // Página a la que se redirigirá desde el email
    });

    if (error) {
      setError(error.message);
    } else {
      setMessage(
        "Si existe una cuenta con este correo, recibirás un enlace para restablecer tu contraseña."
      );
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8 max-w-md mx-auto">
        <h1 className="text-2xl font-bold mb-4">Recuperar Contraseña</h1>
        <form onSubmit={handlePasswordReset}>
          <p className="mb-4 text-gray-300">
            Ingresa tu correo electrónico y te enviaremos un enlace para
            restablecer tu contraseña.
          </p>
          <InputField
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@correo.com"
          />
          <button
            type="submit"
            className="w-full mt-4 px-4 py-2 rounded-full bg-cyan-600 text-white font-bold"
          >
            Enviar enlace
          </button>
          {message && <p className="text-green-500 mt-4">{message}</p>}
          {error && <p className="text-red-500 mt-4">{error}</p>}
        </form>
      </div>
    </div>
  );
}
