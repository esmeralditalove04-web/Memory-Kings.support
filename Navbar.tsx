/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Cpu, Server, ShieldCheck, Clock, UserCheck } from 'lucide-react';

export default function Navbar() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header id="mk-header" className="sticky top-0 z-40 w-full border-b-2 border-slate-900 bg-[#0A0E17] text-white">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo and Title */}
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-none bg-blue-600 p-[2px] shadow-[4px_4px_0px_0px_rgba(37,99,235,0.4)]">
            <Cpu className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-sans text-xl font-black tracking-tighter text-white">
                MEMORY<span className="text-blue-500">KINGS</span>
              </span>
              <span className="bg-blue-600/20 px-2 py-0.5 text-[9px] font-black tracking-widest text-blue-400 uppercase border border-blue-500/30">
                TICKETING V2.4
              </span>
            </div>
            <p className="text-[9px] font-black uppercase tracking-wider text-slate-500">Mesa de Soporte y Diagnóstico Especializado</p>
          </div>
        </div>

        {/* System Diagnostics Stats & Time (Aesthetic and Human Labels) */}
        <div className="hidden md:flex items-center gap-6">
          {/* Active Lab Status */}
          <div className="flex items-center gap-2 border-2 border-slate-800 bg-slate-900 px-3 py-1">
            <div className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-500"></span>
            </div>
            <span className="text-xs font-black uppercase tracking-widest text-slate-300">Lab Central: Activo</span>
          </div>

          {/* SLA Standard */}
          <div className="flex items-center gap-2 text-slate-400">
            <ShieldCheck className="h-4 w-4 text-blue-500" />
            <span className="text-xs font-black uppercase tracking-widest">Garantía Directa</span>
          </div>

          {/* Time indicator */}
          <div className="flex items-center gap-2 text-slate-400 border-l-2 border-slate-800 pl-4">
            <Clock className="h-4 w-4 text-blue-500" />
            <span className="text-xs font-mono font-black text-slate-200">
              {time.toLocaleTimeString('es-PE', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </span>
          </div>

          {/* Current Technician Active */}
          <div className="flex items-center gap-2 border-l-2 border-slate-800 pl-4">
            <UserCheck className="h-4 w-4 text-emerald-500" />
            <div className="text-left">
              <p className="text-[9px] leading-none text-slate-500 font-black uppercase tracking-wider">Operador</p>
              <p className="text-xs font-black text-slate-300">SUPERVISOR MESA</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
