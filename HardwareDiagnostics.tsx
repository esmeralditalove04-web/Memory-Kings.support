/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { HardwareDiagnostic } from '../types';
import { Play, ShieldCheck, Thermometer, ShieldAlert, Cpu, CheckCircle, Flame, Server } from 'lucide-react';
import { motion } from 'motion/react';

interface HardwareDiagnosticsProps {
  productName: string;
  diagnostic?: HardwareDiagnostic;
  onDiagnosticComplete: (diag: HardwareDiagnostic) => void;
}

export default function HardwareDiagnostics({ productName, diagnostic, onDiagnosticComplete }: HardwareDiagnosticsProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scanStep, setScanStep] = useState('');
  const [liveTemp, setLiveTemp] = useState({ cpu: 32, gpu: 28 });

  const steps = [
    'Estableciendo enlace de telemetría por bus PCIe...',
    'Inicializando sondas térmicas de zócalo y disipador...',
    'Iniciando prueba de esfuerzo sintético Prime95 (CPU)...',
    'Iniciando renderizado pesado FurMark 4K (GPU)...',
    'Midiendo caída de carril de 12V en fuente de poder...',
    'Analizando bloques dañados en clúster SSD NVMe...',
    'Generando reporte final de resistencia...'
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    let tempInterval: NodeJS.Timeout;

    if (isRunning) {
      // Temperature jitter during run to feel very real
      tempInterval = setInterval(() => {
        setLiveTemp(prev => ({
          cpu: Math.min(99, prev.cpu + Math.floor(Math.random() * 8) + 2),
          gpu: Math.min(85, prev.gpu + Math.floor(Math.random() * 7) + 2)
        }));
      }, 300);

      const totalDuration = 4000; // 4 seconds scan
      const stepDuration = totalDuration / steps.length;
      let currentStepIdx = 0;

      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            clearInterval(tempInterval);
            finishScan();
            return 100;
          }
          
          const nextProg = prev + 2.5;
          const stepIndex = Math.floor((nextProg / 100) * steps.length);
          if (stepIndex < steps.length && stepIndex !== currentStepIdx) {
            currentStepIdx = stepIndex;
            setScanStep(steps[stepIndex]);
          }
          return nextProg;
        });
      }, 100);
    }

    return () => {
      clearInterval(interval);
      clearInterval(tempInterval);
    };
  }, [isRunning]);

  const startScan = () => {
    setIsRunning(true);
    setProgress(0);
    setLiveTemp({ cpu: 40, gpu: 38 });
    setScanStep(steps[0]);
  };

  const finishScan = () => {
    setIsRunning(false);
    
    // Custom diagnostic based on product name keywords
    const pLower = productName.toLowerCase();
    let cpuStatus: 'Ok' | 'Warning' | 'Fail' | 'N/A' = 'Ok';
    let gpuStatus: 'Ok' | 'Warning' | 'Fail' | 'N/A' = 'Ok';
    let ramStatus: 'Ok' | 'Warning' | 'Fail' | 'N/A' = 'Ok';
    let storageStatus: 'Ok' | 'Warning' | 'Fail' | 'N/A' = 'Ok';
    let finalNotes = '';

    if (pLower.includes('rtx') || pLower.includes('tarjeta de video') || pLower.includes('gpu')) {
      gpuStatus = 'Fail';
      finalNotes = 'La GPU falló bajo carga por inestabilidad de voltaje VRAM. Artifacts visuales de color rosa detectados en el búfer de cuadros.';
    } else if (pLower.includes('refrigeracion') || pLower.includes('liquid') || pLower.includes('i9') || pLower.includes('cooler')) {
      cpuStatus = 'Fail';
      finalNotes = 'Aceleración térmica (Thermal Throttling) severa en el procesador. Temperatura excedió los 98°C en 3 segundos.';
    } else if (pLower.includes('ram') || pLower.includes('ddr')) {
      ramStatus = 'Fail';
      finalNotes = 'Módulo RAM en ranura B2 falló pruebas de redundancia cíclica. Frecuencia XMP inestable.';
    } else if (pLower.includes('ssd') || pLower.includes('kingston') || pLower.includes('nvme')) {
      storageStatus = 'Fail';
      finalNotes = 'Fallo en lecturas SMART. El controlador del dispositivo reportó error crítico de hardware PCIe.';
    } else {
      gpuStatus = 'Warning';
      finalNotes = 'Diagnóstico general completado con alertas. Temperaturas estables pero ventilador emite sonidos inusuales.';
    }

    const diag: HardwareDiagnostic = {
      cpuStatus,
      gpuStatus,
      ramStatus,
      storageStatus,
      temperatures: {
        cpu: liveTemp.cpu,
        gpu: liveTemp.gpu
      },
      notes: finalNotes
    };

    onDiagnosticComplete(diag);
  };

  const getStatusBadge = (status: 'Ok' | 'Warning' | 'Fail' | 'N/A') => {
    switch (status) {
      case 'Ok':
        return <span className="flex items-center gap-1 text-[9px] font-mono font-black text-emerald-800 bg-emerald-100 border-2 border-emerald-800 px-2 py-0.5 rounded-none"><ShieldCheck className="h-3.5 w-3.5" /> FUNCIONAL</span>;
      case 'Warning':
        return <span className="flex items-center gap-1 text-[9px] font-mono font-black text-amber-800 bg-amber-100 border-2 border-amber-800 px-2 py-0.5 rounded-none"><ShieldAlert className="h-3.5 w-3.5" /> ATENCIÓN</span>;
      case 'Fail':
        return <span className="flex items-center gap-1 text-[9px] font-mono font-black text-rose-800 bg-rose-100 border-2 border-rose-800 px-2 py-0.5 rounded-none"><ShieldAlert className="h-3.5 w-3.5" /> FALLA CRÍTICA</span>;
      case 'N/A':
        return <span className="flex items-center gap-1 text-[9px] font-mono font-black text-slate-500 bg-slate-100 border-2 border-slate-400 px-2 py-0.5 rounded-none">NO PROBADO</span>;
    }
  };

  return (
    <div id="hardware-diagnostics-module" className="rounded-none border-2 border-slate-900 bg-white p-5 mt-4 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] text-slate-900">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-slate-100">
        <div className="flex items-center gap-2">
          <Server className="h-4 w-4 text-blue-600" />
          <h4 className="font-sans font-black text-xs text-slate-900 uppercase tracking-widest">Módulo de Telemetría y Diagnóstico Rig #3</h4>
        </div>
        {diagnostic && !isRunning && (
          <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 flex items-center gap-1">
            <CheckCircle className="h-3.5 w-3.5" /> Analizado en Banco
          </span>
        )}
      </div>

      {/* 1. Inactive State -> Run scan */}
      {!diagnostic && !isRunning && (
        <div className="text-center py-6 px-4 bg-slate-50 rounded-none border-2 border-dashed border-slate-300">
          <Cpu className="h-8 w-8 text-slate-400 mx-auto mb-3" />
          <h5 className="text-xs font-black text-slate-800 uppercase tracking-wider">Banco de Pruebas de Diagnóstico Vacío</h5>
          <p className="text-[10px] text-slate-500 mt-1.5 max-w-sm mx-auto font-medium">
            Conecte el componente del cliente al banco de pruebas digitalizado para medir parámetros de energía, buses de datos y temperatura de trabajo.
          </p>
          <button
            onClick={startScan}
            className="mt-4 inline-flex items-center gap-2 rounded-none bg-blue-600 hover:bg-slate-900 text-white border-2 border-slate-900 px-5 py-2.5 text-xs font-black uppercase tracking-widest shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] transition-all cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Iniciar Análisis de Hardware
          </button>
        </div>
      )}

      {/* 2. Scanning simulation */}
      {isRunning && (
        <div className="space-y-4 py-1">
          <div className="flex justify-between text-xs">
            <span className="text-blue-600 font-black uppercase tracking-widest flex items-center gap-1.5">
              <Flame className="h-3.5 w-3.5 animate-bounce text-orange-500" />
              BENCHMARK ACTIVO...
            </span>
            <span className="text-slate-900 font-black">{Math.round(progress)}%</span>
          </div>

          {/* Progress bar */}
          <div className="h-3.5 w-full bg-slate-100 rounded-none overflow-hidden border-2 border-slate-900">
            <div className="h-full bg-blue-600 transition-all duration-100" style={{ width: `${progress}%` }} />
          </div>

          <p className="text-[10px] font-mono font-bold text-slate-800 italic bg-slate-50 px-3 py-2 rounded-none border-2 border-slate-900">
            &gt; {scanStep.toUpperCase()}
          </p>

          {/* Real-time telemetry indicators */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="rounded-none bg-white p-2.5 border-2 border-slate-900 flex items-center justify-between shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              <div className="flex items-center gap-1.5">
                <Thermometer className="h-4 w-4 text-orange-500" />
                <span className="text-[10px] text-slate-500 font-black uppercase tracking-wider">Temp CPU</span>
              </div>
              <span className={`text-xs font-mono font-black ${liveTemp.cpu > 80 ? 'text-rose-600 animate-pulse' : 'text-slate-800'}`}>
                {liveTemp.cpu}°C
              </span>
            </div>
            <div className="rounded-none bg-white p-2.5 border-2 border-slate-900 flex items-center justify-between shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              <div className="flex items-center gap-1.5">
                <Thermometer className="h-4 w-4 text-orange-500" />
                <span className="text-[10px] text-slate-500 font-black uppercase tracking-wider">Temp GPU</span>
              </div>
              <span className={`text-xs font-mono font-black ${liveTemp.gpu > 75 ? 'text-rose-600 animate-pulse' : 'text-slate-800'}`}>
                {liveTemp.gpu}°C
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 3. Diagnostic Completed */}
      {diagnostic && !isRunning && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-none bg-slate-50 p-3 border-2 border-slate-900 text-center shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-wider mb-2">Procesador</p>
              <div className="mt-1 flex justify-center">{getStatusBadge(diagnostic.cpuStatus)}</div>
            </div>
            <div className="rounded-none bg-slate-50 p-3 border-2 border-slate-900 text-center shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-wider mb-2">Vídeo / GPU</p>
              <div className="mt-1 flex justify-center">{getStatusBadge(diagnostic.gpuStatus)}</div>
            </div>
            <div className="rounded-none bg-slate-50 p-3 border-2 border-slate-900 text-center shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-wider mb-2">Memoria RAM</p>
              <div className="mt-1 flex justify-center">{getStatusBadge(diagnostic.ramStatus)}</div>
            </div>
            <div className="rounded-none bg-slate-50 p-3 border-2 border-slate-900 text-center shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-wider mb-2">Almacenamiento</p>
              <div className="mt-1 flex justify-center">{getStatusBadge(diagnostic.storageStatus)}</div>
            </div>
          </div>

          {/* Temperatures info */}
          <div className="flex items-center gap-4 bg-blue-50 p-3 rounded-none border-2 border-slate-900 text-xs font-black uppercase tracking-wider text-blue-900 shadow-[3px_3px_0px_0px_rgba(37,99,235,1)]">
            <Thermometer className="h-4 w-4 text-orange-500 shrink-0" />
            <div className="flex flex-wrap gap-x-6 gap-y-1">
              <span>Máx Temp CPU: <strong className={diagnostic.temperatures.cpu > 85 ? 'text-rose-600 font-black' : 'text-slate-800 font-black'}>{diagnostic.temperatures.cpu}°C</strong></span>
              <span>Máx Temp GPU: <strong className={diagnostic.temperatures.gpu > 78 ? 'text-rose-600 font-black' : 'text-slate-800 font-black'}>{diagnostic.temperatures.gpu}°C</strong></span>
            </div>
          </div>

          {/* Diagnostic Notes */}
          <div className="bg-slate-50 border-2 border-slate-900 rounded-none p-4 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
            <p className="text-[10px] font-mono text-blue-600 uppercase font-black tracking-wider mb-1">Informe del Analizador Técnico:</p>
            <p className="text-xs text-slate-800 leading-relaxed font-bold font-sans">{diagnostic.notes}</p>
          </div>

          {/* Button to redo scan */}
          <div className="flex justify-end pt-1">
            <button
              onClick={startScan}
              className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-blue-600 hover:underline flex items-center gap-1 transition-colors cursor-pointer"
            >
              • Volver a pasar por banco de pruebas
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
