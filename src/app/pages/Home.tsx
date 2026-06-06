import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Info } from "lucide-react";

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-8" style={{ background: 'linear-gradient(180deg, #1e40af 0%, #1e3a8a 100%)' }}>
      <div className="flex flex-col items-center justify-center max-w-2xl w-full space-y-12 text-center">
        {/* Logo CEU */}
        <div className="flex items-center justify-center gap-4">
          <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center p-1">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle cx="50" cy="50" r="46" fill="none" stroke="#1e40af" strokeWidth="6"/>
              <rect x="24" y="24" width="20" height="20" fill="#1e40af"/>
              <rect x="56" y="24" width="20" height="20" fill="#1e40af"/>
              <rect x="24" y="56" width="20" height="20" fill="#1e40af"/>
              <rect x="56" y="56" width="20" height="20" fill="#1e40af"/>
              <rect x="44" y="24" width="12" height="52" fill="white"/>
              <rect x="24" y="44" width="52" height="12" fill="white"/>
            </svg>
          </div>
          <h1 className="text-white text-8xl tracking-wide" style={{ fontFamily: 'sans-serif' }}>CEU</h1>
        </div>

        {/* Texto principal */}
        <p className="text-white text-3xl leading-relaxed max-w-xl">
          Construir una sociedad más sólida formando personas de valor.
        </p>

        {/* Botón Acceder */}
        <div className="w-full max-w-md">
          <Button
            onClick={() => navigate("/login")}
            className="w-full bg-white hover:bg-gray-100 text-gray-800 py-7 text-xl rounded shadow-xl flex items-center justify-center gap-4"
          >
            <svg viewBox="0 0 24 24" className="w-8 h-8">
              <rect x="2" y="2" width="9" height="9" fill="#D14836" rx="1"/>
              <rect x="13" y="2" width="9" height="9" fill="#D14836" rx="1"/>
              <rect x="2" y="13" width="9" height="9" fill="#D14836" rx="1"/>
              <rect x="13" y="13" width="9" height="9" fill="#D14836" rx="1"/>
            </svg>
            <span>Acceder</span>
          </Button>
        </div>

        {/* Link de ayuda */}
        <button
          className="text-white text-lg flex items-center gap-2 hover:underline mt-6"
          onClick={() => navigate("/login")}
        >
          ¿Necesitas ayuda para acceder?
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
            <Info className="w-5 h-5 text-blue-700" />
          </div>
        </button>
      </div>
    </div>
  );
}
