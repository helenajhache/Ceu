import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { KeyRound, Eye, EyeOff } from "lucide-react";

export function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username && password) {
      navigate("/photo");
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col p-8 max-w-4xl">
      {/* Logo CEU */}
      <div className="flex items-center gap-3 mb-16">
        <div className="w-12 h-12 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-12 h-12">
            <circle cx="50" cy="50" r="46" fill="none" stroke="#0066CC" strokeWidth="6"/>
            <rect x="24" y="24" width="20" height="20" fill="#0066CC"/>
            <rect x="56" y="24" width="20" height="20" fill="#0066CC"/>
            <rect x="24" y="56" width="20" height="20" fill="#0066CC"/>
            <rect x="56" y="56" width="20" height="20" fill="#0066CC"/>
            <rect x="44" y="24" width="12" height="52" fill="white"/>
            <rect x="24" y="44" width="52" height="12" fill="white"/>
          </svg>
        </div>
        <span className="text-blue-600 text-4xl">CEU</span>
      </div>

      {/* Título */}
      <h1 className="text-5xl mb-12 text-gray-900">Iniciar sesión</h1>

      {/* Formulario */}
      <form onSubmit={handleLogin} className="space-y-6 max-w-3xl">
        <div>
          <Input
            type="text"
            placeholder="Correo electrónico, teléfono o Skype"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full text-lg py-3 border-b-2 border-t-0 border-x-0 rounded-none focus-visible:ring-0 focus-visible:border-blue-600 px-0 placeholder:text-gray-400"
            required
          />
        </div>

        <div className="relative">
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full text-lg py-3 border-b-2 border-t-0 border-x-0 rounded-none focus-visible:ring-0 focus-visible:border-blue-600 px-0 placeholder:text-gray-400 pr-10"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>

        <a href="#" className="text-blue-600 text-base hover:underline inline-block">
          ¿No puede acceder a su cuenta?
        </a>

        <div className="flex justify-end pt-2">
          <Button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-16 py-6 text-lg"
          >
            Siguiente
          </Button>
        </div>
      </form>

      {/* Sección de ayuda */}
      <div className="mt-16 bg-gray-100 p-6 rounded max-w-3xl">
        <p className="text-blue-600 text-lg">
          ¿Necesitas ayuda para acceder?
        </p>
      </div>

      {/* Opciones de inicio de sesión */}
      <div className="mt-8 pt-8 border-t max-w-3xl">
        <button className="flex items-center gap-3 text-gray-700 hover:bg-gray-50 w-full p-4 border border-gray-300">
          <KeyRound className="w-6 h-6" />
          <span className="text-base">Opciones de inicio de sesión</span>
        </button>
      </div>
    </div>
  );
}
