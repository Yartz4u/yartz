import React, { useState } from 'react';
import { ArrowForwardIcon, CheckIcon, CloseIcon, DownloadDoneIcon, VisibilityIcon } from '../components/Icons';

interface PagesProps {
  onNotify: (msg: string, sub?: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const PagesSection: React.FC<PagesProps> = ({ onNotify, isDark, onToggleTheme }) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('Mariana Rodríguez');
  const [selectedTime, setSelectedTime] = useState('14:30');

  return (
    <div className="space-y-12">
      {/* Section Header */}
      <div className="flex flex-col gap-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-yartz-accent-1/10 text-yartz-accent-1 dark:bg-yartz-accent-3/20 dark:text-yartz-accent-3 w-fit">
          06 · Page Level
        </div>
        <h2 className="text-3xl lg:text-4xl font-display font-bold text-yartz-main-30-1 dark:text-white tracking-tight">
          Complete Page Validation (Light & Dark)
        </h2>
        <p className="text-base text-yartz-neutral-50 dark:text-yartz-neutral-80 max-w-3xl leading-relaxed">
          Página integral armada con organismos y templates del sistema. Valida cómo conviven la tipografía <code className="font-mono text-xs">Roboto/Poppins</code>, los componentes atómicos y la regla 60-30-10 en un caso de uso real de producto.
        </p>
      </div>

      {/* Embedded Live Page Presentation Frame */}
      <div className="rounded-sheet-lg bg-yartz-canvas-light dark:bg-yartz-canvas-dark border border-yartz-neutral-90/80 dark:border-white/10 shadow-2xl overflow-hidden transition-colors duration-300">
        {/* Mock Browser Topbar */}
        <div className="flex items-center justify-between px-6 py-3.5 bg-yartz-neutral-90/50 dark:bg-yartz-neutral-10 border-b border-yartz-neutral-90/80 dark:border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
            <span className="ml-4 font-mono text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
              https://yartz.design/preview/legal-notary
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleTheme}
              className="px-3 py-1 rounded-lg text-xs font-semibold bg-white dark:bg-yartz-neutral-20 text-yartz-main-30-1 dark:text-white shadow-sm emil-press"
            >
              {isDark ? '☀️ Modo Claro' : '🌙 Modo Oscuro'}
            </button>
          </div>
        </div>

        {/* The Live Page */}
        <div className="p-6 lg:p-12 space-y-16">
          {/* Top Navbar */}
          <header className="flex items-center justify-between px-6 py-3.5 rounded-2xl bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-yartz-accent-1 text-white flex items-center justify-center font-display font-bold text-lg shadow-sm">
                Y
              </div>
              <span className="font-display font-bold text-base text-yartz-main-30-1 dark:text-white tracking-tight">
                Notary Services
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-6 text-xs font-semibold text-yartz-neutral-50 dark:text-yartz-neutral-70">
              <span className="text-yartz-accent-1 dark:text-yartz-accent-3">Cómo Funciona</span>
              <span className="hover:text-yartz-main-30-1 dark:hover:text-white transition-colors cursor-pointer">Notarios</span>
              <span className="hover:text-yartz-main-30-1 dark:hover:text-white transition-colors cursor-pointer">Tarifas</span>
              <span className="hover:text-yartz-main-30-1 dark:hover:text-white transition-colors cursor-pointer">Preguntas Frecuentes</span>
            </div>

            <button
              onClick={() => onNotify('Inicio de Registro', 'Paso 1 activado')}
              className="px-4 py-2 rounded-xl bg-yartz-accent-1 hover:bg-yartz-accent-2 text-white font-bold text-xs transition-all emil-press shadow-sm"
            >
              Iniciar Trámite
            </button>
          </header>

          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90 dark:border-white/10 text-yartz-accent-1 dark:text-yartz-accent-3 shadow-pill">
                <CheckIcon size={14} className="text-yartz-success" />
                <span>Trámite 100% Válido y Reconocido por Autoridades</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-bold text-yartz-main-30-1 dark:text-white tracking-tight leading-[1.12]">
                ¿Buscando cambiar legalmente su nombre?
              </h1>

              <p className="text-lg sm:text-xl text-yartz-neutral-50 dark:text-yartz-neutral-70 font-normal leading-relaxed">
                Nuestra plataforma simplifica todo el proceso notarial. Conéctese por videollamada con un notario certificado y reciba su documentación timbrada en su correo electrónico.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => {
                    setStep(2);
                    onNotify('Paso 2 Seleccionado', 'Selección de fecha y hora activada');
                  }}
                  className="h-14 px-8 rounded-2xl bg-yartz-accent-1 hover:bg-yartz-accent-2 text-white font-bold text-base flex items-center gap-3 transition-all emil-press shadow-lg shadow-yartz-accent-1/25"
                >
                  <span>Agendar Reunión Virtual</span>
                  <ArrowForwardIcon size={18} />
                </button>
                <div className="flex items-center gap-2 text-xs font-medium text-yartz-neutral-50 dark:text-yartz-neutral-70">
                  <span className="font-bold text-yartz-main-30-1 dark:text-white">★ 4.9/5</span> de más de 25,000 trámites completados
                </div>
              </div>
            </div>

            {/* Right Interactive Scheduler Widget */}
            <div className="lg:col-span-5 p-6 sm:p-8 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-yartz-neutral-90/60 dark:border-white/10">
                <div>
                  <h3 className="font-display font-bold text-lg text-yartz-main-30-1 dark:text-white">
                    Agendador Express
                  </h3>
                  <span className="text-xs text-yartz-neutral-50">Paso {step} de 3</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${step >= 1 ? 'bg-yartz-accent-1' : 'bg-yartz-neutral-90'}`} />
                  <span className={`w-2.5 h-2.5 rounded-full ${step >= 2 ? 'bg-yartz-accent-1' : 'bg-yartz-neutral-90'}`} />
                  <span className={`w-2.5 h-2.5 rounded-full ${step >= 3 ? 'bg-yartz-accent-1' : 'bg-yartz-neutral-90'}`} />
                </div>
              </div>

              {step === 1 && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-yartz-main-30-1 dark:text-white">
                      Nombre Actual Completo:
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 h-12 rounded-xl bg-yartz-neutral-95 dark:bg-yartz-neutral-20 border border-yartz-neutral-90 dark:border-white/10 text-sm font-semibold text-yartz-main-30-1 dark:text-white focus:outline-none focus:border-yartz-accent-1"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-yartz-main-30-1 dark:text-white">
                      Nuevo Nombre Deseado:
                    </label>
                    <input
                      type="text"
                      defaultValue="Mariana Amaya Fernández"
                      className="w-full px-4 h-12 rounded-xl bg-yartz-neutral-95 dark:bg-yartz-neutral-20 border border-yartz-neutral-90 dark:border-white/10 text-sm font-semibold text-yartz-main-30-1 dark:text-white focus:outline-none focus:border-yartz-accent-1"
                    />
                  </div>
                  <button
                    onClick={() => setStep(2)}
                    className="w-full h-12 rounded-xl bg-yartz-accent-1 text-white font-bold text-sm flex items-center justify-center gap-2 emil-press"
                  >
                    <span>Siguiente: Elegir Fecha</span>
                    <ArrowForwardIcon size={16} />
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <span className="text-xs font-semibold text-yartz-main-30-1 dark:text-white block">
                    Horarios Disponibles para Mañana:
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {['09:00', '11:15', '14:30', '16:00', '17:30', '19:00'].map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`py-2 rounded-lg text-xs font-bold transition-all ${
                          selectedTime === time
                            ? 'bg-yartz-accent-1 text-white shadow-sm'
                            : 'bg-yartz-neutral-95 dark:bg-yartz-neutral-20 text-yartz-main-30-1 dark:text-white hover:bg-yartz-neutral-90'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                  <div className="pt-2 flex gap-2">
                    <button
                      onClick={() => setStep(1)}
                      className="w-1/3 h-12 rounded-xl border border-yartz-neutral-90 text-xs font-semibold text-yartz-main-30-1 dark:text-white emil-press"
                    >
                      Atrás
                    </button>
                    <button
                      onClick={() => {
                        setStep(3);
                        onNotify('Cita Agendada', `Horario confirmado: ${selectedTime}`);
                      }}
                      className="w-2/3 h-12 rounded-xl bg-yartz-accent-1 text-white font-bold text-xs flex items-center justify-center gap-2 emil-press"
                    >
                      <span>Confirmar Cita</span>
                      <CheckIcon size={16} />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4 text-center py-4">
                  <div className="w-12 h-12 rounded-full bg-yartz-success/15 text-yartz-success flex items-center justify-center mx-auto">
                    <DownloadDoneIcon size={24} />
                  </div>
                  <h4 className="font-display font-bold text-lg text-yartz-main-30-1 dark:text-white">
                    ¡Cita Agendada con Éxito!
                  </h4>
                  <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70">
                    Se ha reservado la reunión para las <strong className="text-yartz-main-30-1 dark:text-white">{selectedTime} hrs</strong>. Recibirá el enlace cifrado en su correo.
                  </p>
                  <button
                    onClick={() => setStep(1)}
                    className="px-4 py-2 rounded-xl bg-yartz-neutral-95 dark:bg-yartz-neutral-20 text-xs font-semibold text-yartz-main-30-1 dark:text-white emil-press"
                  >
                    Volver al Inicio
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* 3 Steps Section */}
          <div className="p-8 rounded-sheet bg-white dark:bg-yartz-neutral-10 border border-yartz-neutral-90/80 dark:border-white/10 shadow-sheet space-y-8">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <span className="text-xs font-mono font-bold text-yartz-accent-1 dark:text-yartz-accent-3 uppercase tracking-wider">
                Proceso Simple de 3 Pasos
              </span>
              <h2 className="text-3xl font-display font-bold text-yartz-main-30-1 dark:text-white">
                Cómo Funciona el Trámite
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { num: '01', title: 'Proporcione sus Datos', desc: 'Llene el formulario seguro con su información personal y su nuevo nombre deseado.' },
                { num: '02', title: 'Reunión con el Notario', desc: 'Conéctese mediante videollamada cifrada para validar su identidad oficial en minutos.' },
                { num: '03', title: 'Reciba su Documento', desc: 'Obtenga su certificación oficial timbrada lista para cualquier registro gubernamental.' },
              ].map((st) => (
                <div key={st.num} className="p-6 rounded-2xl bg-yartz-neutral-95/60 dark:bg-yartz-neutral-20/40 border border-yartz-neutral-90/50 space-y-3">
                  <span className="font-display font-bold text-3xl text-yartz-accent-1 dark:text-yartz-accent-3">
                    {st.num}
                  </span>
                  <h3 className="font-display font-bold text-base text-yartz-main-30-1 dark:text-white">
                    {st.title}
                  </h3>
                  <p className="text-xs text-yartz-neutral-50 dark:text-yartz-neutral-70 leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
