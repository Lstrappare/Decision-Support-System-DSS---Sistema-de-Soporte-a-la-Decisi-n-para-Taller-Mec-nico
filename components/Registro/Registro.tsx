"use client";
import { useState } from "react";
import Stepper, { Step } from "@/components/Stepper";
import InputField from "@/components/InputField";
import { Lato } from "next/font/google";
const lato = Lato({ subsets: ["latin"], weight: ["400", "700"] });

// No es necesario crear el cliente aquí si ya lo haces dentro de cada función
import { createClient } from "@/utils/supabase/client";

export default function Registro() {
  const [name, setName] = useState("");
  const [dni, setDni] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pasoActual, setPasoActual] = useState(1);

  // Nuevo estado para saber cuándo mostrar el mensaje de "Verifica tu correo"
  const [registroEnviado, setRegistroEnviado] = useState(false);
  
  // Estado para el error del correo
  const [emailError, setEmailError] = useState("");

  // Validaciones (tu código aquí es perfecto, no se cambia)
  const nombreValido = (() => {
    const palabras = name.trim().split(/\s+/).filter(Boolean);
    if (palabras.length < 3) return false;
    return palabras.every((p) => /^[A-Za-zÁÉÍÓÚáéíóúÑñ]{2,}$/.test(p));
  })();
  const dniValido = /^[A-Za-z0-9]{8,}$/.test(dni.trim());
  const datosPersonalesValidos = nombreValido && dniValido;
  const correoValido = /^[^@\s]+@[^@\s]+\.(com|org|mx)$/.test(email.trim());
  const passwordValida = password.length >= 6; // Simplificado a la regla de Supabase
  const passwordsCoinciden = password === confirmPassword && password !== "";
  const datosAccesoValidos =
    correoValido &&
    passwordValida &&
    confirmPassword.trim() !== "" &&
    passwordsCoinciden;

  let nextDisabled = false;
  if (pasoActual === 2) nextDisabled = !datosPersonalesValidos;
  if (pasoActual === 3) nextDisabled = !datosAccesoValidos;
  
  const registrarUsuario = async () => {
    const supabase = createClient();
    
    // Primero verificamos si ya existe un usuario registrado
    try {
      const response = await fetch("/api/check-user-exists", {
        cache: "no-store",
      });
      const data = await response.json();
      
      if (data.userExists) {
        setEmailError("Ya existe un usuario registrado en el sistema");
        return;
      }
    } catch (error) {
      console.error("Error verificando usuarios:", error);
    }
    
    const { error } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: {
        data: {
          nombre_completo: name,
          dni: dni,
        },
        emailRedirectTo: `${window.location.origin}/auth/confirm`,
      },
    });

    if (error) {
      if (error.message.includes("User already registered") || error.message.includes("already been registered")) {
        setEmailError("Este correo electrónico ya está en uso");
      } else {
        alert("Error al registrarse: " + error.message);
      }
      return;
    }
    
    // Limpiar error si el registro es exitoso
    setEmailError("");
    // Si el registro es exitoso, actualizamos el estado para mostrar el mensaje
    setRegistroEnviado(true);
  };

  // Si el registro ya se envió, mostramos el mensaje de confirmación.
  if (registroEnviado) {
    return (
      <div className="max-w-md mx-auto bg-black/50 backdrop-blur-xl rounded-4xl p-8 text-center">
        <h2 className={`${lato.className} font-bold text-2xl mb-4`}>
          ¡Casi listo! Revisa tu correo
        </h2>
        <p className="text-gray-300">
          Te hemos enviado un enlace de confirmación a <strong>{email}</strong>.
        </p>
        <p className="text-gray-300 mt-2">
          Por favor, haz clic en él para activar tu cuenta y poder iniciar sesión.
        </p>
      </div>
    );
  }

  // Si no, mostramos el formulario de registro.
  return (
    <Stepper
      initialStep={1}
      onStepChange={setPasoActual}
      // La función se llama al completar el último paso del formulario
      onFinalStepCompleted={registrarUsuario}
      backButtonText="Anterior"
      nextButtonText="Continuar"
      // El botón final dirá "Finalizar Registro"
      className="max-w-md mx-auto bg-black/50 backdrop-blur-xl rounded-4xl"
      nextButtonProps={{ disabled: nextDisabled }}
      disableStepIndicators={true}
    >
      {/* Paso 1: Bienvenida */}
      <Step>
        <h1 className={`${lato.className} font-bold text-2xl mb-2 flex flex-col`}>
          Sistema de Soporte de Decisiones
          <span className="text-sm font-semibold">
            (Taller mecánico - developer versión 0.1.0)
          </span>
        </h1>
        <p className="text-sm text-gray-300">
          Para comenzar con tu registro, da click en continuar.
        </p>
      </Step>
      
      {/* Paso 2: Datos Personales */}
      <Step>
        <h2 className={`${lato.className} font-bold text-xl mb-2`}>
          Comencemos con tus datos personales
        </h2>
        <label className="block mt-5" htmlFor="nombre">
          <h3>Coloca tu nombre completo:</h3>
          <InputField id="nombre" name="nombre" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre completo" />
        </label>
        <label className="block mt-5" htmlFor="dni">
          <h3>Coloca tu DNI o CURP:</h3>
          <InputField id="dni" name="dni" value={dni} onChange={(e) => setDni(e.target.value)} placeholder="DNI o CURP" />
        </label>
      </Step>

      {/* Paso 3: Datos de Acceso */}
      <Step>
        <h2 className={`${lato.className} font-bold text-xl mb-2`}>
          Ahora vamos con tus datos de acceso
        </h2>
        <label className="block mt-5" htmlFor="email">
          <h3>Coloca tu correo electrónico:</h3>
          <InputField id="email" name="email" value={email} onChange={(e) => {
            setEmail(e.target.value);
            // Limpiar error cuando el usuario escriba
            if (emailError) setEmailError("");
          }} placeholder="Correo electrónico" />
        </label>
        {emailError && (
          <p className="text-red-500 text-sm mt-2">
            * {emailError}
          </p>
        )}
        <label className="block mt-5" htmlFor="password">
          <h3>Establece una contraseña (mín. 6 caracteres):</h3>
          <InputField id="password" name="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Contraseña" />
        </label>
        <label className="block mt-5" htmlFor="confirmPassword">
          <h3>Confirma tu contraseña:</h3>
          <InputField id="confirmPassword" name="confirmPassword" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirmar contraseña" />
        </label>
        {!passwordsCoinciden && confirmPassword.trim() !== "" ? (
          <p className="text-red-500 text-sm mt-2">
            * Las contraseñas deben coincidir.
          </p>
        ) : null}
      </Step>
    </Stepper>
  );
}