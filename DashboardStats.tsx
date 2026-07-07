/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Ticket } from '../types';
import { AlertCircle, CheckCircle2, Clock, Hammer, ShieldAlert, Layers } from 'lucide-react';
import { motion } from 'motion/react';

interface DashboardStatsProps {
  tickets: Ticket[];
  onSelectCategoryFilter: (category: string | null) => void;
  selectedCategory: string | null;
}

export default function DashboardStats({ tickets, onSelectCategoryFilter, selectedCategory }: DashboardStatsProps) {
  // Compute counts
  const total = tickets.length;
  const pending = tickets.filter(t => t.status === 'Pendiente').length;
  const inProgress = tickets.filter(t => t.status === 'En Proceso' || t.status === 'Diagnostico').length;
  const waitingParts = tickets.filter(t => t.status === 'Esperando Repuesto').length;
  const resolved = tickets.filter(t => t.status === 'Resuelto').length;
  const critical = tickets.filter(t => t.priority === 'Critica' || t.priority === 'Alta').length;

  // Category distribution
  const categories: Record<string, number> = {
    'Hardware': 0,
    'Software': 0,
    'Garantia': 0,
    'Ensamblado': 0,
    'Soporte General': 0,
  };

  tickets.forEach(t => {
    if (categories[t.category] !== undefined) {
      categories[t.category]++;
    }
  });

  const maxCategoryCount = Math.max(...Object.values(categories), 1);

  return (
    <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4 mb-8">
      {/* 1. Stat Card: Pendientes */}
      <motion.div
        whileHover={{ y: -3, transition: { duration: 0.1 } }}
        className="relative overflow-hidden rounded-none border-2 border-slate-900 bg-white p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black tracking-wider text-slate-500 uppercase">TICKETS PENDIENTES</p>
            <h3 className="text-4xl font-black tracking-tight text-slate-900 mt-1">{pending}</h3>
          </div>
          <div className="bg-amber-150 p-3 text-amber-600 border-2 border-amber-500">
            <Clock className="h-6 w-6 stroke-[2.5]" />
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-600 font-medium">
          <span className="text-amber-600 font-black">Próximos a SLA</span> • Requieren asignación técnica.
        </p>
        <div className="absolute bottom-0 left-0 h-1.5 bg-amber-500 w-full" style={{ width: `${(pending / (total || 1)) * 100}%` }} />
      </motion.div>

      {/* 2. Stat Card: En Proceso / Diagnóstico */}
      <motion.div
        whileHover={{ y: -3, transition: { duration: 0.1 } }}
        className="relative overflow-hidden rounded-none border-2 border-slate-900 bg-white p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black tracking-wider text-slate-500 uppercase">EN TALLER / LAB</p>
            <h3 className="text-4xl font-black tracking-tight text-slate-900 mt-1">{inProgress}</h3>
          </div>
          <div className="bg-blue-50 p-3 text-blue-600 border-2 border-blue-600">
            <Hammer className="h-6 w-6 stroke-[2.5]" />
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-600 font-medium">
          <span className="text-blue-600 font-black">{waitingParts} en espera de repuestos</span> • Activos.
        </p>
        <div className="absolute bottom-0 left-0 h-1.5 bg-blue-600 w-full" style={{ width: `${(inProgress / (total || 1)) * 100}%` }} />
      </motion.div>

      {/* 3. Stat Card: Resueltos */}
      <motion.div
        whileHover={{ y: -3, transition: { duration: 0.1 } }}
        className="relative overflow-hidden rounded-none border-2 border-slate-900 bg-white p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black tracking-wider text-slate-500 uppercase">SOPORTE RESOLVIDO</p>
            <h3 className="text-4xl font-black tracking-tight text-slate-900 mt-1">{resolved}</h3>
          </div>
          <div className="bg-emerald-50 p-3 text-emerald-600 border-2 border-emerald-600">
            <CheckCircle2 className="h-6 w-6 stroke-[2.5]" />
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-600 font-medium">
          <span className="text-emerald-600 font-black">
            {total > 0 ? Math.round((resolved / total) * 100) : 0}% de efectividad
          </span> • Entregados.
        </p>
        <div className="absolute bottom-0 left-0 h-1.5 bg-emerald-600 w-full" style={{ width: `${(resolved / (total || 1)) * 100}%` }} />
      </motion.div>

      {/* 4. Stat Card: Críticos / Alta prioridad */}
      <motion.div
        whileHover={{ y: -3, transition: { duration: 0.1 } }}
        className="relative overflow-hidden rounded-none border-2 border-slate-900 bg-white p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black tracking-wider text-slate-500 uppercase">CRÍTICOS / URGENTES</p>
            <h3 className="text-4xl font-black tracking-tight text-slate-900 mt-1">{critical}</h3>
          </div>
          <div className="bg-rose-50 p-3 text-rose-600 border-2 border-rose-500">
            <ShieldAlert className="h-6 w-6 stroke-[2.5]" />
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-600 font-medium">
          <span className="text-rose-600 font-black">Garantía / Prioridad Alta</span> • SLA Crítico.
        </p>
        <div className="absolute bottom-0 left-0 h-1.5 bg-rose-500 w-full" style={{ width: `${(critical / (total || 1)) * 100}%` }} />
      </motion.div>

      {/* Category Charts Widget - Occupies full-width or side column */}
      <div className="md:col-span-3 lg:col-span-4 rounded-none border-2 border-slate-900 bg-white p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5 pb-4 border-b-2 border-slate-100">
          <div>
            <h4 className="font-sans font-black text-sm text-slate-900 flex items-center gap-2 uppercase tracking-wider">
              <Layers className="h-4 w-4 text-blue-600" />
              DISTRIBUCIÓN POR CATEGORÍAS DE HARDWARE & SOPORTE
            </h4>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">Filtre los tickets haciendo clic directo en cualquier categoría del laboratorio</p>
          </div>
          
          {selectedCategory && (
            <button
              onClick={() => onSelectCategoryFilter(null)}
              className="text-xs font-black uppercase tracking-wider text-blue-600 hover:text-slate-900 flex items-center gap-1 transition-all self-start md:self-auto"
            >
              • Quitar filtro categoría ({selectedCategory})
            </button>
          )}
        </div>

        {/* Visual category progress bars with hover and filters */}
        <div className="grid gap-4 sm:grid-cols-5">
          {Object.entries(categories).map(([categoryName, count]) => {
            const pct = (count / maxCategoryCount) * 100;
            const isSelected = selectedCategory === categoryName;
            
            return (
              <div
                key={categoryName}
                onClick={() => onSelectCategoryFilter(isSelected ? null : categoryName)}
                className={`group cursor-pointer rounded-none p-4 border-2 transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-blue-50 border-blue-600 shadow-[3px_3px_0px_0px_rgba(37,99,235,1)]'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-900 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-black uppercase tracking-tight truncate ${isSelected ? 'text-blue-600' : 'text-slate-700'}`}>
                    {categoryName}
                  </span>
                  <span className="text-xs font-black text-slate-800 bg-white px-2 py-0.5 border border-slate-300">
                    {count}
                  </span>
                </div>
                {/* Custom Bar Chart */}
                <div className="h-3 w-full bg-slate-200 rounded-none overflow-hidden border border-slate-300">
                  <div
                    className={`h-full transition-all duration-500 ${
                      isSelected ? 'bg-blue-600' : 'bg-slate-600 group-hover:bg-slate-800'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
