/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Ticket, TicketCategory, TicketPriority } from '../types';
import { X, Save, ClipboardList, Info, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface TicketFormProps {
  onSubmit: (ticketData: Omit<Ticket, 'id' | 'createdAt' | 'timeline' | 'technicalNotes' | 'assignedTechnician'>) => void;
  onClose: () => void;
}

const COMMON_PRODUCTS = [
  'NVIDIA RTX 4070 Ti Super MSI Ventus 3X',
  'AMD Ryzen 7 7800X3D (AM5 / 4.2GHz)',
  'Motherboard ASUS ROG Strix B650-A Gaming WiFi',
  'Corsair Vengeance RGB DDR5 32GB (2x16GB) 6000MHz',
  'SSD M.2 Kingston KC3000 1TB NVMe PCIe 4.0',
  'Laptop ASUS ROG Zephyrus G16 (Core Ultra 9 / RTX 4080)',
  'Fuente de Poder EVGA 850W G6 Gold Certificada',
  'Refrigeración Líquida Lian Li Galahad II Trinity 360'
];

export default function TicketForm({ onSubmit, onClose }: TicketFormProps) {
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    invoiceNumber: '',
    productName: '',
    category: 'Hardware' as TicketCategory,
    priority: 'Media' as TicketPriority,
    description: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const selectSuggestedProduct = (product: string) => {
    setFormData(prev => ({ ...prev, productName: product }));
    if (errors.productName) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy.productName;
        return copy;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.customerName.trim()) newErrors.customerName = 'Nombre es requerido';
    
    // Email regex
    if (!formData.customerEmail.trim()) {
      newErrors.customerEmail = 'Email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.customerEmail)) {
      newErrors.customerEmail = 'Email inválido';
    }

    if (!formData.customerPhone.trim()) {
      newErrors.customerPhone = 'Celular/Teléfono es requerido';
    }

    // Receipt or Invoice: e.g. B003-12345 or F001-98765
    if (!formData.invoiceNumber.trim()) {
      newErrors.invoiceNumber = 'Nro de Boleta o Factura es requerido';
    } else if (!/^[BF][0-9a-zA-Z]{3}-[0-9]+$/.test(formData.invoiceNumber.trim())) {
      newErrors.invoiceNumber = 'Formato inválido. Debe ser como B003-010452 o F001-023910';
    }

    if (!formData.productName.trim()) newErrors.productName = 'Producto es requerido';
    if (!formData.description.trim()) newErrors.description = 'Descripción del problema es requerida';
    else if (formData.description.length < 15) newErrors.description = 'Detalle el problema con al menos 15 caracteres';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <div id="ticket-form-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="w-full max-w-2xl overflow-hidden rounded-none border-4 border-slate-900 bg-white shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] text-slate-900"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b-4 border-slate-900 bg-[#0A0E17] text-white px-6 py-4">
          <div className="flex items-center gap-3">
            <ClipboardList className="h-5 w-5 text-blue-500" />
            <div>
              <h3 className="font-sans font-black text-white text-base uppercase tracking-wider">Registrar Nuevo Ticket de Soporte</h3>
              <p className="text-[10px] text-slate-400 font-mono font-black uppercase tracking-wider">Memory Kings Miraflores / Compuplaza / Web</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-none p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer border border-transparent hover:border-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[80vh] space-y-6 bg-[#F0F2F5]">
          {/* Section: Customer Info */}
          <div className="bg-white p-5 border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-4">
            <h4 className="text-xs font-black tracking-widest text-blue-600 uppercase pb-2 border-b-2 border-slate-100 flex items-center gap-1.5">
              <span>01.</span> INFORMACIÓN DEL CLIENTE
            </h4>
            
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-700 mb-1">Nombre Completo</label>
                <input
                  type="text"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  placeholder="ej. Renzo Gamarra"
                  className="w-full rounded-none border-2 border-slate-900 bg-white px-3 py-2 text-sm text-slate-950 font-bold placeholder-slate-400 focus:outline-none focus:bg-slate-50 focus:shadow-[2px_2px_0px_0px_rgba(37,99,235,1)] transition-all"
                />
                {errors.customerName && <p className="mt-1 text-xs text-rose-600 font-black uppercase tracking-wide">{errors.customerName}</p>}
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-700 mb-1">Correo Electrónico</label>
                <input
                  type="email"
                  name="customerEmail"
                  value={formData.customerEmail}
                  onChange={handleChange}
                  placeholder="ej. correo@cliente.com"
                  className="w-full rounded-none border-2 border-slate-900 bg-white px-3 py-2 text-sm text-slate-950 font-bold placeholder-slate-400 focus:outline-none focus:bg-slate-50 focus:shadow-[2px_2px_0px_0px_rgba(37,99,235,1)] transition-all"
                />
                {errors.customerEmail && <p className="mt-1 text-xs text-rose-600 font-black uppercase tracking-wide">{errors.customerEmail}</p>}
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-700 mb-1">Teléfono / Celular</label>
                <input
                  type="text"
                  name="customerPhone"
                  value={formData.customerPhone}
                  onChange={handleChange}
                  placeholder="ej. +51 987 654 321"
                  className="w-full rounded-none border-2 border-slate-900 bg-white px-3 py-2 text-sm text-slate-950 font-bold placeholder-slate-400 focus:outline-none focus:bg-slate-50 focus:shadow-[2px_2px_0px_0px_rgba(37,99,235,1)] transition-all"
                />
                {errors.customerPhone && <p className="mt-1 text-xs text-rose-600 font-black uppercase tracking-wide">{errors.customerPhone}</p>}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-700">Boleta o Factura</label>
                  <span className="text-[9px] font-mono font-black text-slate-400">Ej: B003-010452</span>
                </div>
                <input
                  type="text"
                  name="invoiceNumber"
                  value={formData.invoiceNumber}
                  onChange={handleChange}
                  placeholder="ej. B003-010452 o F001-002930"
                  className="w-full rounded-none border-2 border-slate-900 bg-white px-3 py-2 text-sm text-slate-950 font-bold placeholder-slate-400 focus:outline-none focus:bg-slate-50 focus:shadow-[2px_2px_0px_0px_rgba(37,99,235,1)] transition-all uppercase"
                />
                {errors.invoiceNumber && <p className="mt-1 text-xs text-rose-600 font-black uppercase tracking-wide">{errors.invoiceNumber}</p>}
              </div>
            </div>
          </div>

          {/* Section: Product Info */}
          <div className="bg-white p-5 border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-4">
            <h4 className="text-xs font-black tracking-widest text-slate-900 uppercase pb-2 border-b-2 border-slate-100 flex items-center gap-1.5">
              <span>02.</span> DETALLES DEL HARDWARE O COMPONENTE
            </h4>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-700 mb-1">Nombre del Producto / Componente</label>
                <input
                  type="text"
                  name="productName"
                  value={formData.productName}
                  onChange={handleChange}
                  placeholder="ej. Tarjeta de Video NVIDIA RTX 4070 ASUS TUF"
                  className="w-full rounded-none border-2 border-slate-900 bg-white px-3 py-2 text-sm text-slate-950 font-bold placeholder-slate-400 focus:outline-none focus:bg-slate-50 focus:shadow-[2px_2px_0px_0px_rgba(37,99,235,1)] transition-all"
                />
                {errors.productName && <p className="mt-1 text-xs text-rose-600 font-black uppercase tracking-wide">{errors.productName}</p>}
              </div>

              {/* Quick Suggestion Chips */}
              <div>
                <p className="text-[9px] text-slate-500 mb-2 font-black uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="h-3 w-3 text-blue-600" /> PLANTILLAS DE PRODUCTOS EN VENTA:
                </p>
                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto p-2 bg-slate-50 border-2 border-slate-900 rounded-none">
                  {COMMON_PRODUCTS.map((prod, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => selectSuggestedProduct(prod)}
                      className="text-[9px] text-left px-2.5 py-1 rounded-none bg-white border border-slate-400 text-slate-700 hover:text-slate-950 hover:border-slate-900 font-bold transition-all cursor-pointer"
                    >
                      {prod.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-700 mb-1">Categoría del Incidente</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full rounded-none border-2 border-slate-900 bg-white px-3 py-2 text-sm text-slate-950 font-bold focus:outline-none focus:shadow-[2px_2px_0px_0px_rgba(37,99,235,1)] transition-all cursor-pointer"
                  >
                    <option value="Hardware">Falla de Hardware</option>
                    <option value="Software">Software / Controladores</option>
                    <option value="Garantia">Trámite de Garantía de Tienda</option>
                    <option value="Ensamblado">Garantía de Computadora Ensamblada</option>
                    <option value="Soporte General">Soporte Técnico General</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-700 mb-1">Prioridad Técnico-Comercial</label>
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className="w-full rounded-none border-2 border-slate-900 bg-white px-3 py-2 text-sm text-slate-950 font-bold focus:outline-none focus:shadow-[2px_2px_0px_0px_rgba(37,99,235,1)] transition-all cursor-pointer"
                  >
                    <option value="Baja">Baja (Mantenimiento preventivo, consultas)</option>
                    <option value="Media">Media (Fallas no críticas de rendimiento)</option>
                    <option value="Alta">Alta (Computadora inoperativa de trabajo/oficina)</option>
                    <option value="Critica">Crítica (Fallas graves en componentes de alto valor)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Section: Issue Details */}
          <div className="bg-white p-5 border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-4">
            <h4 className="text-xs font-black tracking-widest text-slate-900 uppercase pb-2 border-b-2 border-slate-100 flex items-center gap-1.5">
              <span>03.</span> REPORTE TÉCNICO DEL PROBLEMA
            </h4>

            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-700 mb-1">Descripción Detallada del Incidente</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                placeholder="Escriba detalladamente los síntomas. Ej: El equipo se apaga a los 10 minutos de juego, ventilador emite ruido agudo, pantalla azul con código WHEA_UNCORRECTABLE_ERROR..."
                className="w-full rounded-none border-2 border-slate-900 bg-white px-3 py-2 text-sm text-slate-950 font-bold placeholder-slate-400 focus:outline-none focus:bg-slate-50 focus:shadow-[2px_2px_0px_0px_rgba(37,99,235,1)] transition-all"
              />
              {errors.description && <p className="mt-1 text-xs text-rose-600 font-black uppercase tracking-wide">{errors.description}</p>}
            </div>
          </div>

          {/* SLA Notification Bar (Aesthetic info) */}
          <div className="rounded-none border-2 border-slate-900 bg-blue-50 p-4 flex gap-3 items-start shadow-[3px_3px_0px_0px_rgba(37,99,235,1)]">
            <Info className="h-4 w-4 text-blue-600 mt-0.5 shrink-0" />
            <p className="text-[11px] text-blue-900 leading-relaxed font-bold font-sans">
              <strong>Compromiso Memory Kings:</strong> Los tickets creados entran al flujo de cola automatizado. El diagnóstico inicial se entrega en un plazo estimado de 24 a 48 horas útiles.
            </p>
          </div>

          {/* Form Actions */}
          <div className="pt-4 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-none px-4 py-2 text-sm font-black uppercase tracking-wider text-slate-600 hover:text-slate-900 cursor-pointer border-2 border-transparent hover:border-slate-900"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-none bg-blue-600 hover:bg-slate-900 text-white border-2 border-slate-900 px-5 py-2.5 text-sm font-black uppercase tracking-widest flex items-center gap-2 transition-all shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
            >
              <Save className="h-4 w-4" />
              Guardar e Ingresar Ticket
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
