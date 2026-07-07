/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Ticket, TicketStatus, TicketPriority, TicketCategory } from '../types';
import {
  Search,
  Filter,
  KanbanSquare,
  List,
  User,
  Cpu,
  AlertTriangle,
  ChevronRight,
  RefreshCw,
  FolderOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TicketListProps {
  tickets: Ticket[];
  onSelectTicket: (ticket: Ticket) => void;
  onUpdateTicketStatus: (ticketId: string, newStatus: TicketStatus) => void;
  selectedCategory: string | null;
  onClearCategoryFilter: () => void;
}

const STATUS_COLUMNS: { label: string; value: TicketStatus; color: string; border: string; bg: string; indicator: string }[] = [
  { label: 'Pendiente', value: 'Pendiente', color: 'text-amber-600', border: 'border-amber-600', bg: 'bg-amber-50', indicator: 'bg-amber-500' },
  { label: 'En Proceso', value: 'En Proceso', color: 'text-blue-600', border: 'border-blue-600', bg: 'bg-blue-50', indicator: 'bg-blue-600' },
  { label: 'Diagnóstico', value: 'Diagnostico', color: 'text-indigo-600', border: 'border-indigo-600', bg: 'bg-indigo-50', indicator: 'bg-indigo-600' },
  { label: 'Esperando Repuesto', value: 'Esperando Repuesto', color: 'text-purple-600', border: 'border-purple-600', bg: 'bg-purple-50', indicator: 'bg-purple-600' },
  { label: 'Resuelto', value: 'Resuelto', color: 'text-emerald-600', border: 'border-emerald-600', bg: 'bg-emerald-50', indicator: 'bg-emerald-600' }
];

export default function TicketList({
  tickets,
  onSelectTicket,
  onUpdateTicketStatus,
  selectedCategory,
  onClearCategoryFilter
}: TicketListProps) {
  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('todos');
  const [priorityFilter, setPriorityFilter] = useState<string>('todos');

  // Filter logic
  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch =
      ticket.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.id.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'todos' || ticket.status === statusFilter;
    const matchesPriority = priorityFilter === 'todos' || ticket.priority === priorityFilter;
    const matchesCategory = !selectedCategory || ticket.category === selectedCategory;

    return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
  });

  const getPriorityStyles = (prio: TicketPriority) => {
    switch (prio) {
      case 'Critica':
        return 'bg-rose-100 text-rose-700 border-2 border-rose-600';
      case 'Alta':
        return 'bg-orange-100 text-orange-700 border-2 border-orange-500';
      case 'Media':
        return 'bg-yellow-100 text-yellow-800 border-2 border-yellow-500';
      case 'Baja':
        return 'bg-slate-100 text-slate-700 border-2 border-slate-400';
    }
  };

  const getCategoryIcon = (category: TicketCategory) => {
    return <Cpu className="h-3 w-3 shrink-0" />;
  };

  const getRelativeDateString = (isoString: string) => {
    const d = new Date(isoString);
    return d.toLocaleDateString('es-PE', { day: 'numeric', month: 'short' });
  };

  return (
    <div id="ticket-workspace" className="space-y-6">
      {/* Search and Filters bar */}
      <div className="rounded-none border-2 border-slate-900 bg-white p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col lg:flex-row gap-4 items-center justify-between">
        <div className="w-full lg:w-auto flex flex-wrap gap-4 items-center">
          {/* Search bar */}
          <div className="relative min-w-[280px] w-full sm:w-auto">
            <Search className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Buscar cliente, boleta, GPU, ID..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full rounded-none border-2 border-slate-900 bg-white pl-10 pr-4 py-3 text-xs text-slate-950 font-black uppercase tracking-wider placeholder-slate-400 focus:outline-none focus:bg-slate-50 focus:shadow-[2px_2px_0px_0px_rgba(37,99,235,1)] transition-all"
            />
          </div>

          {/* Priority filter */}
          <div className="flex items-center gap-1.5 w-full sm:w-auto">
            <Filter className="h-4 w-4 text-slate-900 shrink-0" />
            <select
              value={priorityFilter}
              onChange={e => setPriorityFilter(e.target.value)}
              className="w-full sm:w-auto rounded-none border-2 border-slate-900 bg-white px-3 py-3 text-xs text-slate-950 font-black uppercase tracking-wider focus:outline-none"
            >
              <option value="todos">Todas las Prioridades</option>
              <option value="Critica">Crítica</option>
              <option value="Alta">Alta</option>
              <option value="Media">Media</option>
              <option value="Baja">Baja</option>
            </select>
          </div>

          {/* Status Filter (Only in table list mode) */}
          {viewMode === 'list' && (
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="w-full sm:w-auto rounded-none border-2 border-slate-900 bg-white px-3 py-3 text-xs text-slate-950 font-black uppercase tracking-wider focus:outline-none"
            >
              <option value="todos">Todos los Estados</option>
              <option value="Pendiente">Pendiente</option>
              <option value="En Proceso">En Proceso</option>
              <option value="Diagnostico">En Diagnóstico</option>
              <option value="Esperando Repuesto">Esperando Repuesto</option>
              <option value="Resuelto">Resuelto</option>
            </select>
          )}

          {/* Category notification indicator if active */}
          {selectedCategory && (
            <span className="flex items-center gap-1.5 rounded-none bg-blue-50 px-3 py-2 text-xs font-black uppercase text-blue-600 border-2 border-blue-600">
              <FolderOpen className="h-3.5 w-3.5" />
              Categoría: {selectedCategory}
              <button onClick={onClearCategoryFilter} className="hover:text-slate-950 font-extrabold ml-1.5 cursor-pointer">×</button>
            </span>
          )}
        </div>

        {/* View Mode Switcher */}
        <div className="flex rounded-none border-2 border-slate-900 bg-slate-100 p-1.5 shrink-0 self-stretch sm:self-auto justify-center">
          <button
            onClick={() => setViewMode('kanban')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-none text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              viewMode === 'kanban'
                ? 'bg-blue-600 text-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                : 'text-slate-500 hover:text-slate-900 border-2 border-transparent'
            }`}
          >
            <KanbanSquare className="h-3.5 w-3.5" />
            Tablero Kanban
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-none text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              viewMode === 'list'
                ? 'bg-blue-600 text-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                : 'text-slate-500 hover:text-slate-900 border-2 border-transparent'
            }`}
          >
            <List className="h-3.5 w-3.5" />
            Tabla Detallada
          </button>
        </div>
      </div>

      {/* Kanban Board Layout */}
      {viewMode === 'kanban' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5 items-start overflow-x-auto pb-4">
          {STATUS_COLUMNS.map(col => {
            const colTickets = filteredTickets.filter(t => t.status === col.value);
            return (
              <div
                key={col.value}
                className="rounded-none border-2 border-slate-900 bg-white p-4 min-w-[220px] shadow-[4px_4px_0px_0px_rgba(15,23,42,0.05)] transition-all flex flex-col"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between pb-3 border-b-2 border-slate-200 mb-4">
                  <span className={`text-xs font-black uppercase tracking-widest ${col.color}`}>
                    {col.label}
                  </span>
                  <span className="text-[10px] font-black bg-slate-100 border-2 border-slate-900 text-slate-800 px-2 py-0.5 rounded-none">
                    {colTickets.length}
                  </span>
                </div>

                {/* Cards Container */}
                <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
                  {colTickets.length === 0 ? (
                    <div className="h-24 rounded-none border-2 border-dashed border-slate-200 flex items-center justify-center p-3 text-center">
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Sin tickets activos</p>
                    </div>
                  ) : (
                    colTickets.map(ticket => (
                      <motion.div
                        layoutId={`ticket-card-${ticket.id}`}
                        key={ticket.id}
                        whileHover={{ y: -3 }}
                        onClick={() => onSelectTicket(ticket)}
                        className={`group cursor-pointer rounded-none border-2 border-slate-900 bg-white p-4 hover:border-blue-600 transition-all relative overflow-hidden shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:shadow-[4px_4px_0px_0px_rgba(37,99,235,1)]`}
                      >
                        {/* Priority thick indicator strip on the left */}
                        <div className={`absolute top-0 bottom-0 left-0 w-1.5 ${
                          ticket.priority === 'Critica' ? 'bg-rose-500' :
                          ticket.priority === 'Alta' ? 'bg-orange-500' :
                          ticket.priority === 'Media' ? 'bg-yellow-400' : 'bg-slate-500'
                        }`} />

                        {/* ID, Priority, Date */}
                        <div className="flex items-center justify-between gap-1 mb-2.5 pl-1.5">
                          <span className="text-[10px] font-mono font-black text-slate-500 group-hover:text-blue-600 transition-colors">
                            {ticket.id}
                          </span>
                          <span className={`text-[8px] font-black px-1.5 py-0.5 rounded-none uppercase tracking-wide ${getPriorityStyles(ticket.priority)}`}>
                            {ticket.priority}
                          </span>
                        </div>

                        {/* Title (Product Name) */}
                        <h5 className="font-sans font-black text-xs text-slate-900 uppercase line-clamp-2 leading-snug group-hover:text-blue-600 mb-2.5 pl-1.5">
                          {ticket.productName}
                        </h5>

                        {/* Category Badge & Invoice */}
                        <div className="flex flex-wrap gap-1 items-center mb-3 pl-1.5">
                          <span className="bg-slate-100 border border-slate-300 px-1.5 py-0.5 text-[8px] font-black uppercase tracking-tight text-slate-700 flex items-center gap-1">
                            {getCategoryIcon(ticket.category)}
                            {ticket.category}
                          </span>
                          <span className="text-[9px] font-mono font-bold text-slate-500">
                            {ticket.invoiceNumber}
                          </span>
                        </div>

                        {/* Footer: User & Date */}
                        <div className="flex items-center justify-between border-t border-slate-100 pt-2.5 text-[10px] pl-1.5">
                          <div className="flex items-center gap-1 text-slate-600 truncate max-w-[110px] font-medium">
                            <User className="h-3 w-3 text-slate-400 shrink-0" />
                            <span className="truncate">{ticket.customerName.split(' ')[0]}</span>
                          </div>
                          <span className="text-slate-500 shrink-0 font-bold font-mono">
                            {getRelativeDateString(ticket.createdAt)}
                          </span>
                        </div>

                        {/* Action buttons inside columns (e.g. forward button) */}
                        <div className="mt-3 pt-2.5 border-t border-slate-100 flex justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-all">
                          {ticket.status === 'Pendiente' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onUpdateTicketStatus(ticket.id, 'En Proceso');
                              }}
                              className="text-[9px] font-black uppercase tracking-wider bg-blue-600 hover:bg-slate-900 border border-slate-900 text-white px-2 py-1 rounded-none transition-colors cursor-pointer"
                            >
                              Iniciar Trabajo
                            </button>
                          )}
                          {ticket.status === 'En Proceso' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onUpdateTicketStatus(ticket.id, 'Diagnostico');
                              }}
                              className="text-[9px] font-black uppercase tracking-wider bg-indigo-600 hover:bg-slate-900 border border-slate-900 text-white px-2 py-1 rounded-none transition-colors cursor-pointer"
                            >
                              Diagnóstico
                            </button>
                          )}
                          {(ticket.status === 'Diagnostico' || ticket.status === 'Esperando Repuesto') && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onUpdateTicketStatus(ticket.id, 'Resuelto');
                              }}
                              className="text-[9px] font-black uppercase tracking-wider bg-emerald-600 hover:bg-slate-900 border border-slate-900 text-white px-2 py-1 rounded-none transition-colors cursor-pointer"
                            >
                              Resolver
                            </button>
                          )}
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Dense Data Table / List View */
        <div className="overflow-hidden rounded-none border-2 border-slate-900 bg-white shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 border-b-2 border-slate-900 text-[10px] font-black tracking-widest text-slate-100 uppercase">
                  <th className="p-4">ID</th>
                  <th className="p-4">Cliente / Boleta</th>
                  <th className="p-4">Producto / Componente</th>
                  <th className="p-4">Categoría</th>
                  <th className="p-4">Prioridad</th>
                  <th className="p-4">Estado</th>
                  <th className="p-4 text-right">Fch. Ingreso</th>
                  <th className="p-4">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-slate-100">
                {filteredTickets.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-sm text-slate-400 font-black uppercase tracking-wider">
                      No se encontraron tickets con los filtros actuales.
                    </td>
                  </tr>
                ) : (
                  filteredTickets.map(ticket => (
                    <tr
                      key={ticket.id}
                      onClick={() => onSelectTicket(ticket)}
                      className="group cursor-pointer hover:bg-slate-50 transition-all text-xs"
                    >
                      <td className="p-4 font-mono font-black text-blue-600">
                        {ticket.id}
                      </td>
                      <td className="p-4">
                        <div className="font-sans font-black text-slate-900 uppercase tracking-tight">{ticket.customerName}</div>
                        <div className="font-mono text-[10px] text-slate-500 font-semibold">{ticket.invoiceNumber}</div>
                      </td>
                      <td className="p-4">
                        <div className="font-sans font-bold text-slate-800 uppercase line-clamp-1 group-hover:text-blue-600">
                          {ticket.productName}
                        </div>
                        <div className="text-[10px] text-slate-500 font-medium">
                          TÉCNICO: <span className="font-bold">{ticket.assignedTechnician.toUpperCase()}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="bg-slate-100 border border-slate-300 px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-slate-700">
                          {ticket.category}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`text-[9px] font-black uppercase tracking-wide px-2 py-0.5 rounded-none ${getPriorityStyles(ticket.priority)}`}>
                          {ticket.priority}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-slate-800">
                          <span className={`h-2.5 w-2.5 border border-slate-900 ${
                            ticket.status === 'Pendiente' ? 'bg-amber-400' :
                            ticket.status === 'En Proceso' ? 'bg-blue-500' :
                            ticket.status === 'Diagnostico' ? 'bg-indigo-500' :
                            ticket.status === 'Esperando Repuesto' ? 'bg-purple-500' : 'bg-emerald-500'
                          }`} />
                          <span>{ticket.status}</span>
                        </span>
                      </td>
                      <td className="p-4 text-right font-mono font-bold text-slate-500">
                        {new Date(ticket.createdAt).toLocaleDateString('es-PE')}
                      </td>
                      <td className="p-4" onClick={e => e.stopPropagation()}>
                        <button
                          onClick={() => onSelectTicket(ticket)}
                          className="rounded-none font-black uppercase text-[10px] tracking-wider p-1 bg-white border-2 border-slate-900 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all flex items-center gap-1 px-3 py-1.5 cursor-pointer shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                        >
                          Detalles
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
