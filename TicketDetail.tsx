/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Ticket, TicketStatus, TicketPriority, TimelineEvent, HardwareDiagnostic } from '../types';
import { TECHNICIANS } from '../mockData';
import {
  X,
  User,
  Mail,
  Phone,
  FileText,
  UserCog,
  Calendar,
  AlertTriangle,
  Clock,
  Plus,
  Save,
  CheckCircle,
  FileEdit,
  History
} from 'lucide-react';
import { motion } from 'motion/react';
import HardwareDiagnostics from './HardwareDiagnostics';

interface TicketDetailProps {
  ticket: Ticket;
  onClose: () => void;
  onUpdateTicket: (updatedTicket: Ticket) => void;
}

export default function TicketDetail({ ticket, onClose, onUpdateTicket }: TicketDetailProps) {
  const [techNotes, setTechNotes] = useState(ticket.technicalNotes || '');
  const [assignedTech, setAssignedTech] = useState(ticket.assignedTechnician || 'Sin Asignar');
  const [newLogTitle, setNewLogTitle] = useState('');
  const [newLogDesc, setNewLogDesc] = useState('');

  // Dropdown states for interactive changes
  const statuses: TicketStatus[] = ['Pendiente', 'En Proceso', 'Diagnostico', 'Esperando Repuesto', 'Resuelto'];

  const getPriorityLabel = (prio: TicketPriority) => {
    switch (prio) {
      case 'Critica': return 'CRÍTICA';
      case 'Alta': return 'ALTA';
      case 'Media': return 'MEDIA';
      case 'Baja': return 'BAJA';
    }
  };

  const handleStatusChange = (newStatus: TicketStatus) => {
    if (newStatus === ticket.status) return;

    const newEvent: TimelineEvent = {
      id: `ev-status-${Date.now()}`,
      status: newStatus,
      title: `Estado Actualizado: ${newStatus}`,
      description: `Se actualizó el estado del ticket de '${ticket.status}' a '${newStatus}'.`,
      timestamp: new Date().toISOString(),
      author: 'Supervisor de Mesa'
    };

    const updated: Ticket = {
      ...ticket,
      status: newStatus,
      timeline: [newEvent, ...ticket.timeline]
    };
    onUpdateTicket(updated);
  };

  const handleTechnicianChange = (newTech: string) => {
    if (newTech === ticket.assignedTechnician) return;

    setAssignedTech(newTech);
    
    const newEvent: TimelineEvent = {
      id: `ev-tech-${Date.now()}`,
      status: ticket.status,
      title: 'Técnico Reasignado',
      description: `Ticket asignado al especialista: ${newTech}.`,
      timestamp: new Date().toISOString(),
      author: 'Supervisor de Mesa'
    };

    const updated: Ticket = {
      ...ticket,
      assignedTechnician: newTech,
      // If was unassigned, maybe progress status to En Proceso
      status: ticket.status === 'Pendiente' && newTech !== 'Sin Asignar' ? 'En Proceso' : ticket.status,
      timeline: [newEvent, ...ticket.timeline]
    };
    onUpdateTicket(updated);
  };

  const handleSaveNotes = () => {
    const newEvent: TimelineEvent = {
      id: `ev-notes-${Date.now()}`,
      status: ticket.status,
      title: 'Notas Técnicas Actualizadas',
      description: 'Se agregaron apuntes técnicos sobre el estado físico del componente.',
      timestamp: new Date().toISOString(),
      author: assignedTech !== 'Sin Asignar' ? assignedTech.split(' ')[0] : 'Supervisor'
    };

    const updated: Ticket = {
      ...ticket,
      technicalNotes: techNotes,
      timeline: [newEvent, ...ticket.timeline]
    };
    onUpdateTicket(updated);
    alert('Notas técnicas guardadas y sincronizadas.');
  };

  const handleAddTimelineLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLogTitle.trim() || !newLogDesc.trim()) return;

    const newEvent: TimelineEvent = {
      id: `ev-custom-${Date.now()}`,
      status: ticket.status,
      title: newLogTitle.trim(),
      description: newLogDesc.trim(),
      timestamp: new Date().toISOString(),
      author: assignedTech !== 'Sin Asignar' ? assignedTech.split(' ')[0] : 'Soporte Especializado'
    };

    const updated: Ticket = {
      ...ticket,
      timeline: [newEvent, ...ticket.timeline]
    };
    onUpdateTicket(updated);
    setNewLogTitle('');
    setNewLogDesc('');
  };

  const handleDiagnosticComplete = (diag: HardwareDiagnostic) => {
    const newEvent: TimelineEvent = {
      id: `ev-diag-${Date.now()}`,
      status: 'Diagnostico',
      title: 'Análisis de Banco Completado',
      description: `Verificación automática completada. Notas: ${diag.notes}`,
      timestamp: new Date().toISOString(),
      author: assignedTech !== 'Sin Asignar' ? assignedTech.split(' ')[0] : 'Banco Rig-3'
    };

    const updated: Ticket = {
      ...ticket,
      status: 'Diagnostico',
      diagnostic: diag,
      timeline: [newEvent, ...ticket.timeline]
    };
    onUpdateTicket(updated);
  };

  return (
    <div id="ticket-detail-overlay" className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-sm">
      {/* Click outside to close */}
      <div className="absolute inset-0" onClick={onClose} />

      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative z-10 h-full w-full max-w-2xl border-l-4 border-slate-900 bg-white shadow-2xl flex flex-col text-slate-900"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b-4 border-slate-900 bg-[#0A0E17] text-white px-6 py-4 shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-black bg-blue-600 border-2 border-white text-white px-2.5 py-1 rounded-none shadow-[2px_2px_0px_0px_rgba(255,255,255,0.4)]">
              {ticket.id}
            </span>
            <div>
              <h3 className="font-sans font-black text-white text-sm uppercase tracking-wider">Detalle del Ticket de Soporte</h3>
              <p className="text-[10px] text-slate-400 font-mono font-black uppercase tracking-wider">Última actualización: {new Date(ticket.timeline[0]?.timestamp || ticket.createdAt).toLocaleTimeString('es-PE', {hour: '2-digit', minute:'2-digit'})}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-none p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer border border-transparent hover:border-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-[#F0F2F5]">
          
          {/* Quick status controls */}
          <div className="rounded-none bg-white p-5 border-2 border-slate-900 space-y-4 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">ESTADO OPERATIVO</span>
                <div className="flex items-center gap-1.5">
                  <span className={`h-3 w-3 border border-slate-900 ${
                    ticket.status === 'Pendiente' ? 'bg-amber-400' :
                    ticket.status === 'En Proceso' ? 'bg-blue-500' :
                    ticket.status === 'Diagnostico' ? 'bg-indigo-500' :
                    ticket.status === 'Esperando Repuesto' ? 'bg-purple-500' : 'bg-emerald-500'
                  }`} />
                  <span className="font-sans font-black text-xs uppercase tracking-widest text-slate-900">{ticket.status}</span>
                </div>
              </div>

              {/* Status selectors */}
              <div className="flex flex-wrap gap-1.5">
                {statuses.map(st => (
                  <button
                    key={st}
                    onClick={() => handleStatusChange(st)}
                    className={`px-3 py-1.5 border-2 border-slate-900 text-[10px] font-black uppercase tracking-widest transition-all rounded-none cursor-pointer ${
                      ticket.status === st
                        ? 'bg-blue-600 text-white shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                        : 'bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {st === 'Diagnostico' ? 'Diagnóstico' : st}
                  </button>
                ))}
              </div>
            </div>

            {/* Technician assignment */}
            <div className="pt-4 border-t-2 border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-slate-900">
                <UserCog className="h-4 w-4 text-blue-600" />
                <span className="text-xs font-black uppercase tracking-wider">Técnico Asignado:</span>
              </div>
              <select
                value={assignedTech}
                onChange={e => handleTechnicianChange(e.target.value)}
                className="rounded-none border-2 border-slate-900 bg-white px-3 py-2 text-xs font-black uppercase tracking-wider text-slate-950 focus:outline-none max-w-xs w-full sm:w-auto cursor-pointer"
              >
                {TECHNICIANS.map(tech => (
                  <option key={tech} value={tech}>
                    {tech.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Section: Customer & Product Meta */}
          <div className="grid gap-6 sm:grid-cols-2">
            {/* Customer Box */}
            <div className="space-y-4 bg-white p-5 rounded-none border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
              <h4 className="text-xs font-black tracking-widest text-blue-600 uppercase flex items-center gap-1.5 pb-2 border-b-2 border-slate-100">
                <User className="h-4 w-4" /> DATOS DE CONTACTO
              </h4>
              <div className="space-y-3 text-xs">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-wider text-slate-400">Nombre del Cliente</p>
                  <p className="font-black text-slate-900 uppercase tracking-tight text-sm">{ticket.customerName}</p>
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase tracking-wider text-slate-400">Correo Electrónico</p>
                  <a href={`mailto:${ticket.customerEmail}`} className="text-blue-600 hover:underline font-bold flex items-center gap-1 mt-0.5">
                    <Mail className="h-3.5 w-3.5 shrink-0" /> {ticket.customerEmail}
                  </a>
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase tracking-wider text-slate-400">Número de Teléfono</p>
                  <a href={`tel:${ticket.customerPhone}`} className="text-blue-600 hover:underline font-bold flex items-center gap-1 mt-0.5">
                    <Phone className="h-3.5 w-3.5 shrink-0" /> {ticket.customerPhone}
                  </a>
                </div>
              </div>
            </div>

            {/* Product Box */}
            <div className="space-y-4 bg-white p-5 rounded-none border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
              <h4 className="text-xs font-black tracking-widest text-slate-900 uppercase flex items-center gap-1.5 pb-2 border-b-2 border-slate-100">
                <FileText className="h-4 w-4 text-blue-600" /> COMPROBANTE Y PRODUCTO
              </h4>
              <div className="space-y-3 text-xs">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-wider text-slate-400">Nro de Boleta / Factura</p>
                  <p className="font-mono text-slate-900 font-black text-sm">{ticket.invoiceNumber}</p>
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase tracking-wider text-slate-400">Componente / Computadora</p>
                  <p className="font-black text-slate-800 uppercase line-clamp-2 leading-snug">{ticket.productName}</p>
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase tracking-wider text-slate-400">Categoría Técnica</p>
                  <span className="inline-block mt-1 px-2.5 py-0.5 text-[9px] font-black uppercase rounded-none bg-slate-100 border border-slate-300 text-slate-700">
                    {ticket.category}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Issue Description */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-500">SINTOMAS O FALLA REPORTADA</h4>
            <div className="rounded-none bg-white p-5 border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
              <p className="text-xs text-slate-800 leading-relaxed font-bold whitespace-pre-wrap">{ticket.description}</p>
              <div className="flex justify-between items-center mt-4 pt-4 border-t-2 border-slate-100 text-[10px] text-slate-500 font-black uppercase tracking-wider">
                <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5 text-blue-600" /> FCH. INGRESO: {new Date(ticket.createdAt).toLocaleDateString('es-PE')}</span>
                <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-blue-600" /> HORA: {new Date(ticket.createdAt).toLocaleTimeString('es-PE', {hour: '2-digit', minute:'2-digit'})}</span>
              </div>
            </div>
          </div>

          {/* Interactive Hardware Diagnostics station */}
          <HardwareDiagnostics
            productName={ticket.productName}
            diagnostic={ticket.diagnostic}
            onDiagnosticComplete={handleDiagnosticComplete}
          />

          {/* Technical internal notes */}
          <div className="space-y-3 border-t-2 border-slate-300 pt-6">
            <h4 className="text-xs font-black uppercase tracking-widest text-blue-600 flex items-center gap-1.5">
              <FileEdit className="h-4 w-4" /> BITÁCORA TÉCNICA INTERNA
            </h4>
            <div className="space-y-3">
              <textarea
                value={techNotes}
                onChange={e => setTechNotes(e.target.value)}
                placeholder="Escriba aquí los apuntes del diagnóstico del laboratorio técnico..."
                rows={3}
                className="w-full rounded-none border-2 border-slate-900 bg-white px-4 py-3 text-xs text-slate-950 font-bold placeholder-slate-400 focus:outline-none focus:bg-slate-50 focus:shadow-[2px_2px_0px_0px_rgba(37,99,235,1)] transition-all"
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleSaveNotes}
                  className="rounded-none bg-slate-900 hover:bg-blue-600 text-white border-2 border-slate-900 text-xs font-black uppercase tracking-widest px-4 py-2.5 flex items-center gap-1.5 transition-all shadow-[3px_3px_0px_0px_rgba(37,99,235,0.4)] cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
                >
                  <Save className="h-4 w-4" />
                  Guardar Bitácora
                </button>
              </div>
            </div>
          </div>

          {/* Chronological activity logs (Timeline) */}
          <div className="space-y-5 border-t-2 border-slate-300 pt-6">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
                <History className="h-4 w-4 text-slate-400" /> HISTORIAL DE ACTIVIDAD (TIMELINE)
              </h4>
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 bg-slate-200 px-2.5 py-0.5 border border-slate-300">{ticket.timeline.length} logs</span>
            </div>

            {/* Log Add form */}
            <form onSubmit={handleAddTimelineLog} className="bg-white p-4 rounded-none border-2 border-slate-900 space-y-4 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
              <p className="text-[10px] font-black text-slate-700 uppercase tracking-wider">Agregar registro manual al historial:</p>
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  placeholder="Título (ej. Reemplazo de cooler)"
                  value={newLogTitle}
                  onChange={e => setNewLogTitle(e.target.value)}
                  className="sm:col-span-1 rounded-none border-2 border-slate-900 bg-white px-3 py-2.5 text-xs text-slate-950 font-bold placeholder-slate-400 focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Detalles (ej. Se desensambló y colocó pasta térmica)"
                  value={newLogDesc}
                  onChange={e => setNewLogDesc(e.target.value)}
                  className="sm:col-span-2 rounded-none border-2 border-slate-900 bg-white px-3 py-2.5 text-xs text-slate-950 font-bold placeholder-slate-400 focus:outline-none"
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="rounded-none bg-blue-600 hover:bg-slate-900 text-white border-2 border-slate-900 text-[10px] font-black uppercase tracking-widest px-4 py-2 flex items-center gap-1.5 transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                >
                  <Plus className="h-3.5 w-3.5" /> Registrar Evento
                </button>
              </div>
            </form>

            {/* Timeline graphics */}
            <div className="relative border-l-4 border-slate-900 pl-5 ml-3 space-y-6">
              {ticket.timeline.map((event, idx) => (
                <div key={event.id || idx} className="relative">
                  {/* Timeline bullet */}
                  <span className={`absolute -left-[27px] top-1.5 flex h-3 w-3 border-2 border-slate-900 ${
                    event.status === 'Resuelto' ? 'bg-emerald-400' :
                    event.status === 'Pendiente' ? 'bg-amber-400' :
                    event.status === 'En Proceso' ? 'bg-blue-500' :
                    event.status === 'Diagnostico' ? 'bg-indigo-400' : 'bg-purple-400'
                  }`} />
                  
                  <div className="space-y-1 bg-white p-4 border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                    <div className="flex items-center justify-between text-[11px] pb-1 border-b border-slate-100">
                      <span className="font-black text-slate-900 uppercase tracking-wide">{event.title}</span>
                      <span className="text-[9px] font-mono font-black text-slate-400 uppercase">
                        {new Date(event.timestamp).toLocaleDateString('es-PE')} {new Date(event.timestamp).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 font-medium leading-relaxed">{event.description}</p>
                    <div className="text-[9px] font-mono font-black text-slate-400 uppercase pt-1">Registrado por: {event.author.toUpperCase()}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
