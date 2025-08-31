import { Lock, FileSearch, Shield } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const Title = ({ children }) => (
    <motion.h2
      initial={{ opacity: 0, y: -24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="gold-title text-3xl md:text-4xl font-extrabold mb-8 md:mb-12 text-center tracking-tight px-4"
    >
      {children}
    </motion.h2>
  );

  return (
    <div className="min-h-screen bg-blue-100 text-gray-900">
      {/* Música de fondo */}
      <audio loop autoPlay>
        <source src="/audio/ambient.wav" type="audio/wav" />
      </audio>

      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 bg-white/90 backdrop-blur shadow-md fixed w-full top-0 z-50">
        <h1 className="text-2xl font-extrabold gold-title">AsesorFraude</h1>
        <ul className="hidden md:flex gap-8 text-gray-700 font-semibold">
          <li><a href="#servicios" className="hover:text-blue-700">Servicios</a></li>
          <li><a href="#contexto" className="hover:text-blue-700">Contexto</a></li>
          <li><a href="#diferenciales" className="hover:text-blue-700">¿Por qué elegirnos?</a></li>
          <li><a href="#contacto" className="hover:text-blue-700">Contacto</a></li>
        </ul>
        <a href="#contacto" className="bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl px-4 py-2">Agendar</a>
      </nav>

      {/* Hero */}
      <section className="flex flex-col md:flex-row items-center justify-between pt-32 pb-14 md:pb-20 px-6 max-w-6xl mx-auto">
        <div className="text-center md:text-left max-w-xl">
          <motion.h1
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="gold-title text-4xl md:text-6xl font-extrabold mb-6 leading-tight"
          >
            Te Asesoramos<br/>Defiende tus Derechos ante Fraudes Financieros
          </motion.h1>
          <p className="text-lg md:text-xl mb-6 text-gray-800">
            Más de 14 años de experiencia en fraudes financieros, defendiendo personas y empresas en Colombia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a href="#contacto" className="bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl px-6 py-3 text-center">Solicita tu Asesoría</a>
            <a href="#servicios" className="border-2 border-blue-800 text-blue-800 font-bold rounded-xl px-6 py-3 text-center">Nuestros Servicios</a>
          </div>
        </div>
        <div className="mt-10 md:mt-0 md:ml-12 flex justify-center">
          <img src="/assets/34357b2d-a5f7-484b-918f-6dab5c7e0056.png" alt="Ilustración 3D" className="w-full max-w-md drop-shadow-xl" />
        </div>
      </section>

      {/* Contexto */}
      <section id="contexto" className="py-16 md:py-20 px-6 bg-white">
        <Title>Contexto del Fraude Financiero</Title>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {[
            "Más de 10.500 casos de fraude bancario en 2023.",
            "El 34% de las empresas en Colombia reportaron fraude digital.",
            "El 51% de las pérdidas financieras provienen de canales digitales."
          ].map((t, i) => (
            <div key={i} className="rounded-2xl bg-white border-2 gold-border hover:shadow-xl transition-all duration-300 gold-card">
              <div className="p-5 md:p-6 text-gray-800 font-medium">{t}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="py-16 md:py-20 px-6 bg-blue-50">
        <Title>Nuestros Servicios</Title>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10 max-w-6xl mx-auto">
          {[
            { icon: <Lock className='mx-auto mb-4 text-blue-700' size={48} />, title: 'Revisión Técnica de Casos', desc: 'Estudio detallado con enfoque legal y normativo.' },
            { icon: <FileSearch className='mx-auto mb-4 text-green-700' size={48} />, title: 'Contraargumentos Sólidos', desc: 'Reclamos respaldados en normativa financiera.' },
            { icon: <Shield className='mx-auto mb-4 text-orange-600' size={48} />, title: 'Acompañamiento Integral', desc: 'Defensa ante bancos y la Superfinanciera.' }
          ].map((s, i) => (
            <div key={i} className="rounded-2xl bg-white border-2 gold-border hover:scale-105 transition-transform duration-300 gold-card">
              <div className="p-6 text-center">
                {s.icon}
                <h3 className="text-lg md:text-xl font-bold mb-2 text-blue-900">{s.title}</h3>
                <p className="text-gray-700 text-sm md:text-base">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Diferenciales */}
      <section id="diferenciales" className="py-16 md:py-20 px-6 bg-white">
        <Title>¿Por qué elegirnos?</Title>
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto items-center">
          <ul className="space-y-4 md:space-y-6 text-base md:text-lg">
            <li className="bg-white p-4 md:p-5 rounded-xl shadow-md border-2 gold-border hover:shadow-xl transition-all duration-300">
              ✔ <b>Más de 14 años</b> de experiencia en riesgos financieros y bancarios.
            </li>
            <li className="bg-white p-4 md:p-5 rounded-xl shadow-md border-2 gold-border hover:shadow-xl transition-all duration-300">
              ✔ <b>Dominio del marco regulatorio</b> de la Superintendencia Financiera.
            </li>
            <li className="bg-white p-4 md:p-5 rounded-xl shadow-md border-2 gold-border hover:shadow-xl transition-all duration-300">
              ✔ <b>Especialización</b> en fraudes financieros y riesgos operativos.
            </li>
          </ul>
          <div className="flex justify-center mt-6 md:mt-0">
            <img src="/assets/72449b3b-78fe-41b6-8a2a-24fb845cfd8c.png" alt="Equipo asesor" className="rounded-2xl shadow-xl w-full max-w-xs md:max-w-md border-4 gold-border" />
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="py-16 md:py-20 px-6 text-center bg-gradient-to-r from-blue-900/85 to-blue-800/85 text-white">
        <Title>Contacto</Title>
        <p className="mb-3 md:mb-4 text-base md:text-lg">Teléfonos: <b>300 498 3577 – 350 430 8471</b></p>
        <p className="mb-5 md:mb-6 text-base md:text-lg">Correo: <b>daniel.laboral777@gmail.com</b></p>
        <a href="#contacto" className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl shadow-lg px-8 md:px-10 py-3 md:py-4 text-base md:text-lg">
          Protege tu Dinero Hoy
        </a>
      </section>
    </div>
  );
}