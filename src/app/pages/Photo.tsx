import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import {
  Home,
  GraduationCap,
  Calendar,
  BookOpen,
  Bell,
  User,
  Settings,
  Globe,
  HelpCircle,
  LogOut,
  ChevronRight
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";

const subjects = [
  {
    cronograma: "ODON/OQSF",
    codigo: "21400",
    claves: "1ª oportunid",
    semestre: "2º Semestre",
    ects: "4",
    profesor: "Dra. María García López",
    acceso: "2ª Convocatoria"
  },
  {
    cronograma: "ODON/OQSF",
    codigo: "65794",
    claves: "1ª oportunid",
    semestre: "2º Semestre",
    ects: "6",
    profesor: "Dr. Juan Martínez",
    acceso: "1ª Convocatoria"
  },
  {
    cronograma: "ODON/OQSF",
    codigo: "98234",
    claves: "1ª oportunid",
    semestre: "2º Semestre",
    ects: "5",
    profesor: "Dra. Ana Rodríguez",
    acceso: "1ª Convocatoria"
  }
];

export function Photo() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("inicio");

  return (
    <div
      className="min-h-screen flex bg-gray-50"
      style={{
        backgroundImage: 'url(/src/imports/1000258428.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="min-h-screen flex w-full bg-white/98">
        <aside className="w-64 bg-blue-900 text-white flex flex-col">
          <div className="p-6 border-b border-blue-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-8 h-8">
                  <circle cx="50" cy="50" r="48" fill="none" stroke="#0066CC" strokeWidth="4"/>
                  <rect x="22" y="22" width="24" height="24" fill="#0066CC"/>
                  <rect x="54" y="22" width="24" height="24" fill="#0066CC"/>
                  <rect x="22" y="54" width="24" height="24" fill="#0066CC"/>
                  <rect x="54" y="54" width="24" height="24" fill="#0066CC"/>
                  <rect x="46" y="22" width="8" height="56" fill="white"/>
                  <rect x="22" y="46" width="56" height="8" fill="white"/>
                </svg>
              </div>
              <div>
                <div className="text-sm opacity-80">CEU</div>
                <div className="text-xs opacity-60">Campus Virtual</div>
              </div>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-1">
            <button
              onClick={() => setActiveSection("inicio")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded hover:bg-blue-800 transition-colors ${activeSection === "inicio" ? "bg-blue-800" : ""}`}
            >
              <Home className="w-5 h-5" />
              <span>Inicio</span>
            </button>
            <button
              onClick={() => setActiveSection("asignaturas")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded hover:bg-blue-800 transition-colors ${activeSection === "asignaturas" ? "bg-blue-800" : ""}`}
            >
              <GraduationCap className="w-5 h-5" />
              <span>Mis asignaturas</span>
            </button>
            <button
              onClick={() => setActiveSection("calendario")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded hover:bg-blue-800 transition-colors ${activeSection === "calendario" ? "bg-blue-800" : ""}`}
            >
              <Calendar className="w-5 h-5" />
              <span>Calendario</span>
            </button>
            <button
              onClick={() => setActiveSection("evaluacion")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded hover:bg-blue-800 transition-colors ${activeSection === "evaluacion" ? "bg-blue-800" : ""}`}
            >
              <BookOpen className="w-5 h-5" />
              <span>Evaluación</span>
            </button>
            <button
              onClick={() => setActiveSection("biblioteca")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded hover:bg-blue-800 transition-colors ${activeSection === "biblioteca" ? "bg-blue-800" : ""}`}
            >
              <BookOpen className="w-5 h-5" />
              <span>Biblioteca</span>
            </button>
            <button
              onClick={() => setActiveSection("servicios")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded hover:bg-blue-800 transition-colors ${activeSection === "servicios" ? "bg-blue-800" : ""}`}
            >
              <Settings className="w-5 h-5" />
              <span>Servicios</span>
            </button>
            <button
              onClick={() => setActiveSection("ayuda")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded hover:bg-blue-800 transition-colors ${activeSection === "ayuda" ? "bg-blue-800" : ""}`}
            >
              <HelpCircle className="w-5 h-5" />
              <span>Ayuda</span>
            </button>
          </nav>

          <div className="p-4 border-t border-blue-800">
            <button
              onClick={() => navigate("/")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded hover:bg-blue-800 transition-colors text-red-300"
            >
              <LogOut className="w-5 h-5" />
              <span>Cerrar sesión</span>
            </button>
          </div>
        </aside>

        <main className="flex-1 flex flex-col">
          <header className="bg-white border-b px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Bell className="w-5 h-5 text-gray-600 cursor-pointer hover:text-blue-600" />
              <Globe className="w-5 h-5 text-gray-600 cursor-pointer hover:text-blue-600" />
              <span className="text-sm text-gray-600">Notificaciones</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-700">Elena OGrody Rueda</span>
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
            </div>
          </header>

          <div className="flex-1 overflow-auto p-8">
            <div className="mb-8">
              <h1 className="text-3xl mb-2">Bienvenida, Elena OGrody Rueda</h1>
              <p className="text-gray-600">Estudiante de Grado en Odontología - 4º Curso</p>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-8 flex items-start gap-3">
              <div className="flex-shrink-0 mt-1">
                <Bell className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm mb-1">Información académica</h3>
                <p className="text-sm text-gray-700">Plan de estudios: Grado en Odontología 2025-2026</p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="ghost" className="text-blue-600">
                  Documentación académica
                </Button>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  Ver calendario
                </Button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl flex items-center gap-2">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                  Mis asignaturas matriculadas
                </h2>
                <a href="#" className="text-blue-600 text-sm hover:underline flex items-center gap-1">
                  Ver asignaturas
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded p-3 mb-4 text-sm text-blue-800">
                A continuación se muestran tus asignaturas en las que estás matriculado durante el curso académico 2025-2026.
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>CRONOGRAMA</TableHead>
                    <TableHead>CÓDIGO</TableHead>
                    <TableHead>CLAVES</TableHead>
                    <TableHead>SEMESTRE</TableHead>
                    <TableHead>ECTS</TableHead>
                    <TableHead>PROFESOR</TableHead>
                    <TableHead>ACCESO</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {subjects.map((subject, index) => (
                    <TableRow key={index}>
                      <TableCell>{subject.cronograma}</TableCell>
                      <TableCell>{subject.codigo}</TableCell>
                      <TableCell>{subject.claves}</TableCell>
                      <TableCell>{subject.semestre}</TableCell>
                      <TableCell>{subject.ects}</TableCell>
                      <TableCell>{subject.profesor}</TableCell>
                      <TableCell>
                        <Button size="sm" variant="outline" className="text-xs">
                          Acceder
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-8">
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <Calendar className="w-8 h-8 text-blue-600 mb-3" />
                <h3 className="text-lg mb-2">Próximos eventos</h3>
                <p className="text-sm text-gray-600 mb-4">Mantente al día con tus actividades académicas</p>
                <Button variant="outline" size="sm" className="w-full">
                  Ver calendario
                </Button>
              </div>

              <div className="bg-white rounded-lg shadow-sm border p-6">
                <BookOpen className="w-8 h-8 text-blue-600 mb-3" />
                <h3 className="text-lg mb-2">Biblioteca digital</h3>
                <p className="text-sm text-gray-600 mb-4">Accede a recursos bibliográficos</p>
                <Button variant="outline" size="sm" className="w-full">
                  Explorar recursos
                </Button>
              </div>

              <div className="bg-white rounded-lg shadow-sm border p-6">
                <GraduationCap className="w-8 h-8 text-blue-600 mb-3" />
                <h3 className="text-lg mb-2">Mi progreso</h3>
                <p className="text-sm text-gray-600 mb-4">Consulta tus calificaciones y evaluaciones</p>
                <Button variant="outline" size="sm" className="w-full">
                  Ver progreso
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
