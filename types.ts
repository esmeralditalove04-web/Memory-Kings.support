/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type TicketCategory = 'Hardware' | 'Software' | 'Garantia' | 'Ensamblado' | 'Soporte General';
export type TicketPriority = 'Baja' | 'Media' | 'Alta' | 'Critica';
export type TicketStatus = 'Pendiente' | 'En Proceso' | 'Diagnostico' | 'Esperando Repuesto' | 'Resuelto';

export interface TimelineEvent {
  id: string;
  status: TicketStatus;
  title: string;
  description: string;
  timestamp: string;
  author: string;
}

export interface HardwareDiagnostic {
  cpuStatus: 'Ok' | 'Warning' | 'Fail' | 'N/A';
  gpuStatus: 'Ok' | 'Warning' | 'Fail' | 'N/A';
  ramStatus: 'Ok' | 'Warning' | 'Fail' | 'N/A';
  storageStatus: 'Ok' | 'Warning' | 'Fail' | 'N/A';
  temperatures: {
    cpu: number;
    gpu: number;
  };
  notes: string;
}

export interface Ticket {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  invoiceNumber: string; // Boleta o Factura de Memory Kings
  productName: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  description: string;
  createdAt: string;
  assignedTechnician: string;
  timeline: TimelineEvent[];
  technicalNotes: string;
  diagnostic?: HardwareDiagnostic;
}
