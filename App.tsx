/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import DashboardStats from './components/DashboardStats';
import TicketList from './components/TicketList';
import TicketDetail from './components/TicketDetail';
import TicketForm from './components/TicketForm';
import { Ticket, TicketStatus, TimelineEvent } from './types';
import { INITIAL_TICKETS } from './mockData';
import { PlusCircle, Cpu, ShieldCheck, ListFilter, RotateCcw } from 'lucide-react';
import { AnimatePresence } from 'motion/react';

const LOCAL_STORAGE_KEY = 'mk_support_tickets_v1';

export default function App() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // 1. Load tickets from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        setTickets(JSON.parse(saved));
      } catch (e) {
        console.error('Error parsing tickets from localStorage', e);
        setTickets(INITIAL_TICKETS);
      }
    } else {
      setTickets(INITIAL_TICKETS);
    }
  }, []);

  // 2. Sync tickets to localStorage
  useEffect(() => {
    if (tickets.length > 0) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(tickets));
    }
  }, [tickets]);

  // Find currently selected ticket
  const selectedTicket = tickets.find(t => t.id === selectedTicketId) || null;

  // Handler: Add a new ticket
  const handleCreateTicket = (newTicketData: Omit<Ticket, 'id' | 'createdAt' | 'timeline' | 'technicalNotes' | 'assignedTechnician'>) => {
    // Generate next sequential ID based on existing ones
    let nextId = 'MK-2026-1007';
    if (tickets.length > 0) {
      const ids = tickets
        .map(t => {
          const match = t.id.match(/MK-2026-(\d+)/);
          return match ? parseInt(match[1], 10) : 1000;
        })
        .filter(num => !isNaN(num));
      
      if (ids.length > 0) {
        const maxId = Math.max(...ids);
        nextId = `MK-2026-${maxId + 1}`;
      }
    }

    const firstEvent: TimelineEvent = {
      id: `ev-init-${Date.now()}`,
      status: 'Pendiente',
      title: 'Ticket Registrado',
      description: `Ticket ingresado correctamente en el sistema para ${newTicketData.productName}.`,
      timestamp: new Date().toISOString(),
      author: 'Sistema de Recepción'
    };

    const newTicket: Ticket = {
      ...newTicketData,
      id: nextId,
      createdAt: new Date().toISOString(),
      assignedTechnician: 'Sin Asignar',
      technicalNotes: '',
      timeline: [firstEvent]
    };

    setTickets(prev => [newTicket, ...prev]);
    setIsFormOpen(false);
  };

  // Handler: Update an existing ticket (for logs, diagnostics, status, technical assignments)
  const handleUpdateTicket = (updatedTicket: Ticket) => {
    setTickets(prev => prev.map(t => t.id === updatedTicket.id ? updatedTicket : t));
  };

  // Handler: Quick status changes directly from list board cards
  const handleQuickStatusUpdate = (ticketId: string, newStatus: TicketStatus) => {
    const target = tickets.find(t => t.id === ticketId);
    if (!target) return;

    const newEvent: TimelineEvent = {
      id: `ev-quick-${Date.now()}`,
      status: newStatus,
      title: `Tránsito Rápido: ${newStatus}`,
      description: `Se movió el ticket a la fase de '${newStatus}' desde el tablero de control.`,
      timestamp: new Date().toISOString(),
      author: 'Supervisor de Mesa'
    };

    const updated: Ticket = {
      ...target,
      status: newStatus,
      timeline: [newEvent, ...target.timeline]
    };

    handleUpdateTicket(updated);
  };

  // Reset to default data (Immersive testing utility)
  const handleResetData = () => {
    if (confirm('¿Está seguro de restaurar los tickets de demostración originales de Memory Kings? Se perderán los cambios locales.')) {
      setTickets(INITIAL_TICKETS);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(INITIAL_TICKETS));
      setSelectedTicketId(null);
      setSelectedCategoryFilter(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5] text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      {/* Top navigation header */}
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        
        {/* Welcome Dashboard Banner with Bold Typography style */}
        <div id="mk-banner" className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b-2 border-slate-300">
          <div className="space-y-3 relative z-10">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 bg-blue-600"></span>
              <span className="text-xs font-black uppercase tracking-widest text-blue-600">CENTRO DE OPERACIONES</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-none text-slate-900 uppercase">
              CENTRAL DE<br/>
              <span className="text-blue-600">SOPORTE.</span>
            </h1>
            <p className="text-sm font-medium text-slate-500 max-w-2xl leading-relaxed">
              Mesa de control de garantías y soporte técnico en tiempo real para Memory Kings Perú. Gestione incidentes de hardware, verifique boletas de venta y asigne técnicos especialistas.
            </p>
          </div>

          <div className="flex items-center gap-4 relative z-10">
            {/* Reset to demo data */}
            <button
              onClick={handleResetData}
              title="Restaurar datos predeterminados"
              className="border-2 border-slate-900 bg-white hover:bg-slate-100 p-3.5 transition-all flex items-center justify-center cursor-pointer shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] active:translate-x-0.5 active:translate-y-0.5"
            >
              <RotateCcw className="h-4 w-4 text-slate-900" />
            </button>

            {/* Create ticket trigger - Neo-brutalist blocky button */}
            <button
              onClick={() => setIsFormOpen(true)}
              className="bg-slate-900 text-white px-8 py-4 font-black rounded-none hover:bg-blue-600 transition-colors uppercase tracking-widest text-xs shadow-[6px_6px_0px_0px_rgba(37,99,235,0.4)] cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
            >
              Nuevo Ticket +
            </button>
          </div>
        </div>

        {/* Dashboard statistics panel and interactive SVG charts */}
        <DashboardStats
          tickets={tickets}
          selectedCategory={selectedCategoryFilter}
          onSelectCategoryFilter={setSelectedCategoryFilter}
        />

        {/* Support Ticket Workspace (List, Kanban, Searching, Filters) */}
        <div className="space-y-5">
          <div className="flex items-center justify-between pb-2 border-b border-slate-350">
            <h3 className="font-sans font-black text-xs uppercase tracking-widest text-slate-900 flex items-center gap-2">
              <ListFilter className="h-4 w-4 text-blue-600" />
              FLUJO DE TRABAJO Y COLA DE TALLER
            </h3>
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 bg-slate-200 px-2.5 py-1 rounded-none border border-slate-300">
              Mostrando {tickets.filter(t => !selectedCategoryFilter || t.category === selectedCategoryFilter).length} tickets
            </span>
          </div>

          <TicketList
            tickets={tickets}
            onSelectTicket={(ticket) => setSelectedTicketId(ticket.id)}
            onUpdateTicketStatus={handleQuickStatusUpdate}
            selectedCategory={selectedCategoryFilter}
            onClearCategoryFilter={() => setSelectedCategoryFilter(null)}
          />
        </div>
      </main>

      {/* Ticket Details side panel drawer */}
      <AnimatePresence>
        {selectedTicket && (
          <TicketDetail
            ticket={selectedTicket}
            onClose={() => setSelectedTicketId(null)}
            onUpdateTicket={handleUpdateTicket}
          />
        )}
      </AnimatePresence>

      {/* New Ticket creation form modal */}
      <AnimatePresence>
        {isFormOpen && (
          <TicketForm
            onSubmit={handleCreateTicket}
            onClose={() => setIsFormOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
