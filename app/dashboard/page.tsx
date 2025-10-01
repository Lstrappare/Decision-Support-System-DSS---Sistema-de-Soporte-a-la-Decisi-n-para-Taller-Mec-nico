// app/dashboard/page.tsx
"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client"; // Asegúrate que la ruta es correcta

export default function DashboardPage() {
  const router = useRouter();
  // Creamos el cliente de Supabase dentro del componente
  const supabase = createClient();

  const handleLogout = async () => {
    // 1. Llama a la función para cerrar la sesión en Supabase
    await supabase.auth.signOut();
    
    // 2. Redirige explícitamente al usuario a la página de inicio
    router.push('/');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="p-8 bg-gray-800 rounded-lg shadow-lg text-center">
        <h1 className="text-3xl font-bold mb-4 text-white">
          Bienvenido al Dashboard
        </h1>
        <p className="text-gray-300 mb-6">
          Esta es una ruta protegida. ¡Felicidades!
        </p>
        <button
          onClick={handleLogout}
          className="px-6 py-2 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition-colors"
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}