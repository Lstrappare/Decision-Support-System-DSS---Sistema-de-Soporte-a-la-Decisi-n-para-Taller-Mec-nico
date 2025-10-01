// app/page.tsx
"use client";
import { Lato } from "next/font/google";
const lato = Lato({ subsets: ["latin"], weight: ["400", "700"] });

import { useState, useEffect } from "react";
import Orb from "@/components/Orb";
import Registro from "@/components/Registro/Registro";
import Login from "@/components/Login/Login";

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  // Nuevo estado para saber si el registro está permitido
  const [canRegister, setCanRegister] = useState(false);
  
  useEffect(() => {
    // Verificar si hay error de verificación en la URL
    const urlParams = new URLSearchParams(window.location.search);
    
    const checkUser = async () => {
      try {
        // Añadimos la opción { cache: 'no-store' }
        const response = await fetch("/api/check-user-exists", {
          cache: "no-store",
        });
        if (!response.ok) {
          throw new Error("La respuesta de la red no fue exitosa");
        }
        const data = await response.json();
        setCanRegister(!data.userExists);
      } catch (error) {
        console.error("No se pudo verificar la existencia de usuarios:", error);
        setCanRegister(false);
      } finally {
        setLoading(false);
      }
    };

    checkUser();
  }, []);

  // Muestra un estado de carga mientras hacemos la verificación
  if (loading) {
    return (
      <main className="min-h-screen w-full flex flex-col items-center justify-center">
        <h1 className="text-xl">Cargando...</h1>
      </main>
    );
  }

  // Renderizado final: Muestra Registro si se puede, si no, muestra Login.
  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center relative">
      <div
        style={{ width: "100%", height: "600px", position: "relative" }}
        className="absolute top-0 left-0 z-10"
      >
        <Orb />
      </div>
      <div className="z-10 text-center absolute w-full">
        {canRegister ? <Registro /> : <Login />}
      </div>
    </main>
  );
}
