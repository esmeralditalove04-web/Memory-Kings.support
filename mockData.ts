/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Ticket } from './types';

export const TECHNICIANS = [
  'Carlos Mendoza (Especialista en GPUs)',
  'Lorena Rivas (Soporte de Laptops & All-in-One)',
  'Andrés Torres (Laboratorio de Placas y BIOS)',
  'Miguel Falconi (Control de Calidad y Ensamblados)',
  'Sin Asignar'
];

export const INITIAL_TICKETS: Ticket[] = [
  {
    id: 'MK-2026-1001',
    customerName: 'Renzo Gamarra Prado',
    customerEmail: 'renzo.gamarra@gmail.com',
    customerPhone: '+51 987 654 321',
    invoiceNumber: 'B003-010452',
    productName: 'NVIDIA RTX 4080 Super ASUS ROG Strix 16GB',
    category: 'Garantia',
    priority: 'Critica',
    status: 'Diagnostico',
    description: 'La tarjeta de video presenta parpadeos de pantalla de color negro recurrentes y artifacts verdes cuando se somete a carga pesada en juegos como Cyberpunk 2077. Probado con varios cables DisplayPort y el problema persiste. El cliente solicita diagnóstico para proceder con cambio por garantía.',
    createdAt: '2026-07-05T09:30:00-05:00',
    assignedTechnician: 'Carlos Mendoza (Especialista en GPUs)',
    technicalNotes: 'Ingresado al banco de pruebas con fuente certificada de 1000W. Se observó artifacts visuales inmediatamente al superar los 72°C en FurMark. Sospecha de sobrecalentamiento en módulos VRAM o defecto físico de soldadura.',
    diagnostic: {
      cpuStatus: 'Ok',
      gpuStatus: 'Fail',
      ramStatus: 'Ok',
      storageStatus: 'N/A',
      temperatures: {
        cpu: 45,
        gpu: 82
      },
      notes: 'La temperatura del Hotspot GPU llegó a 105°C en menos de 2 minutos. Pasta térmica de fábrica degradada o defecto de presión del heatsink. Se gestionará reemplazo.'
    },
    timeline: [
      {
        id: 'ev-1',
        status: 'Pendiente',
        title: 'Ticket Creado',
        description: 'Ticket generado automáticamente tras recepción del cliente en módulo de soporte de Miraflores.',
        timestamp: '2026-07-05T09:30:00-05:00',
        author: 'Sistema de Recepción'
      },
      {
        id: 'ev-2',
        status: 'En Proceso',
        title: 'Asignado a Técnico',
        description: 'Se derivó el ticket al especialista en tarjetas gráficas para pruebas en banco de diagnóstico.',
        timestamp: '2026-07-05T11:15:00-05:00',
        author: 'Supervisor de Soporte'
      },
      {
        id: 'ev-3',
        status: 'Diagnostico',
        title: 'Inicio de Pruebas de Estrés',
        description: 'La tarjeta fue montada en la estación de pruebas #3. Se están ejecutando benchmarks de FurMark y 3DMark TimeSpy.',
        timestamp: '2026-07-05T14:40:00-05:00',
        author: 'Carlos Mendoza'
      }
    ]
  },
  {
    id: 'MK-2026-1002',
    customerName: 'Vanessa Castro Solís',
    customerEmail: 'vane.castro@outlook.com',
    customerPhone: '+51 945 112 003',
    invoiceNumber: 'F002-005912',
    productName: 'PC Gamer Custom (Ryzen 7 7800X3D / Corsair DDR5 32GB)',
    category: 'Ensamblado',
    priority: 'Alta',
    status: 'Pendiente',
    description: 'La computadora armada por el área técnica de Memory Kings hace 1 semana no enciende intermitentemente. Al presionar el botón de encendido, las luces RGB de la placa madre parpadean de color rojo (indicador de DRAM en la placa madre MSI) y no muestra señal de video. Al reinsertar los módulos de memoria a veces funciona.',
    createdAt: '2026-07-06T10:15:00-05:00',
    assignedTechnician: 'Sin Asignar',
    technicalNotes: '',
    timeline: [
      {
        id: 'ev-4',
        status: 'Pendiente',
        title: 'Ingreso a Taller',
        description: 'Cliente entrega la torre completa con empaques y boleta de compra.',
        timestamp: '2026-07-06T10:15:00-05:00',
        author: 'Mesa de Partes'
      }
    ]
  },
  {
    id: 'MK-2026-1003',
    customerName: 'Jorge Luis Bazán',
    customerEmail: 'jlbazan_ing@yahoo.com',
    customerPhone: '+51 912 345 678',
    invoiceNumber: 'B003-011200',
    productName: 'Refrigeración Líquida MSI MAG Coreliquid C360',
    category: 'Hardware',
    priority: 'Media',
    status: 'En Proceso',
    description: 'El procesador Core i9-14900K que tiene instalado este cooler llega a 100°C instantáneamente en tareas de renderizado en Premiere. Se escucha un sonido de burbujeo extraño proveniente de la bomba. Creemos que la bomba de agua está defectuosa o tiene aire atrapado.',
    createdAt: '2026-07-04T12:00:00-05:00',
    assignedTechnician: 'Miguel Falconi (Control de Calidad y Ensamblados)',
    technicalNotes: 'Bomba conectada al cabezal AIO_PUMP. Lectura de RPM en BIOS es 0. Se confirma falla total de la bomba de refrigeración. Se requiere cambio físico del producto.',
    diagnostic: {
      cpuStatus: 'Fail',
      gpuStatus: 'Ok',
      ramStatus: 'Ok',
      storageStatus: 'Ok',
      temperatures: {
        cpu: 99,
        gpu: 35
      },
      notes: 'La bomba de agua no reporta rotación alguna. Se procedió a desmontar el bloque de agua. El cooler se enviará a la marca para trámite de garantía inmediata.'
    },
    timeline: [
      {
        id: 'ev-5',
        status: 'Pendiente',
        title: 'Ticket Creado',
        description: 'Ingresado por sobrecalentamiento del CPU.',
        timestamp: '2026-07-04T12:00:00-05:00',
        author: 'Soporte Web'
      },
      {
        id: 'ev-6',
        status: 'En Proceso',
        title: 'Evaluación de Bomba',
        description: 'Técnico inicia verificación del cooler en placa de pruebas.',
        timestamp: '2026-07-04T16:20:00-05:00',
        author: 'Miguel Falconi'
      }
    ]
  },
  {
    id: 'MK-2026-1004',
    customerName: 'Empresa TeknoSoluciones S.A.C.',
    customerEmail: 'soporte@teknosoluciones.pe',
    customerPhone: '+51 1 421 9090',
    invoiceNumber: 'F001-023910',
    productName: 'SSD M.2 NVMe Kingston KC3000 2TB',
    category: 'Garantia',
    priority: 'Alta',
    status: 'Esperando Repuesto',
    description: 'El SSD de alto rendimiento Kingston KC3000 dejó de ser reconocido por la placa madre. Contiene datos de servidores de prueba de la empresa. Se probó en otra máquina con adaptador USB y tampoco da signos de vida. Solicitamos reposición inmediata por garantía de tienda.',
    createdAt: '2026-07-03T08:00:00-05:00',
    assignedTechnician: 'Andrés Torres (Laboratorio de Placas y BIOS)',
    technicalNotes: 'Diagnóstico completado: Chip de control de energía del SSD quemado por posible pico de tensión. Aprobado para cambio físico. En espera de ingreso de stock del nuevo lote de almacén central de Lima Cargo City.',
    diagnostic: {
      cpuStatus: 'N/A',
      gpuStatus: 'N/A',
      ramStatus: 'N/A',
      storageStatus: 'Fail',
      temperatures: {
        cpu: 0,
        gpu: 0
      },
      notes: 'Fallo catastrófico del controlador. No es posible recuperar datos localmente.'
    },
    timeline: [
      {
        id: 'ev-7',
        status: 'Pendiente',
        title: 'Recepción de Unidad',
        description: 'SSD ingresa para trámite de garantía con boleta de compra vigente.',
        timestamp: '2026-07-03T08:00:00-05:00',
        author: 'Soporte Miraflores'
      },
      {
        id: 'ev-8',
        status: 'En Proceso',
        title: 'Prueba en Tester PCIe',
        description: 'Se probó en placa de laboratorio. Cero respuesta en bus PCIe. Se procede a tramitar la garantía ante el mayorista autorizado.',
        timestamp: '2026-07-03T11:40:00-05:00',
        author: 'Andrés Torres'
      },
      {
        id: 'ev-9',
        status: 'Esperando Repuesto',
        title: 'Aprobación de Reemplazo',
        description: 'Garantía declarada Procedente. Pendiente de reposición de stock físico de almacén central.',
        timestamp: '2026-07-04T10:00:00-05:00',
        author: 'Jefe de Garantías'
      }
    ]
  },
  {
    id: 'MK-2026-1005',
    customerName: 'Arturo Benavides Cáceres',
    customerEmail: 'abenavides88@gmail.com',
    customerPhone: '+51 981 223 445',
    invoiceNumber: 'B003-010098',
    productName: 'Laptop Gamer ASUS ROG Zephyrus G16 (2025)',
    category: 'Software',
    priority: 'Baja',
    status: 'Resuelto',
    description: 'Cliente reporta problemas de caídas drásticas de FPS en juegos al desconectar y volver a conectar el cargador original de la laptop. Sospecha que la laptop se queda trabada en el modo de ahorro de energía integrada "Eco Mode" de Armoury Crate y no reactiva la GPU dedicada NVIDIA RTX 4070.',
    createdAt: '2026-07-02T11:00:00-05:00',
    assignedTechnician: 'Lorena Rivas (Soporte de Laptops & All-in-One)',
    technicalNotes: 'Falla típica de conflicto de perfiles en el software ASUS Armoury Crate. Se desinstaló la utilidad obsoleta y se reemplazó por la herramienta optimizada y ligera G-Helper. Pruebas de juego y benchmarks de carga demostraron una conmutación perfecta entre modo Silent y Turbo sin caídas de framerate.',
    diagnostic: {
      cpuStatus: 'Ok',
      gpuStatus: 'Ok',
      ramStatus: 'Ok',
      storageStatus: 'Ok',
      temperatures: {
        cpu: 78,
        gpu: 71
      },
      notes: 'Limpieza de ventiladores realizada por cortesía. Temperaturas óptimas tras reconfiguración.'
    },
    timeline: [
      {
        id: 'ev-10',
        status: 'Pendiente',
        title: 'Ingreso Laptop',
        description: 'Cliente reporta parpadeos y bajo rendimiento gráfico posterior a actualización de Windows 11.',
        timestamp: '2026-07-02T11:00:00-05:00',
        author: 'Mesa de Soporte'
      },
      {
        id: 'ev-11',
        status: 'En Proceso',
        title: 'Actualización y Limpieza de Drivers',
        description: 'Ejecución de Display Driver Uninstaller (DDU) en Modo Seguro y reinstalación limpia de drivers NVIDIA Studio.',
        timestamp: '2026-07-02T15:30:00-05:00',
        author: 'Lorena Rivas'
      },
      {
        id: 'ev-12',
        status: 'Resuelto',
        title: 'Equipo Listo para Entrega',
        description: 'La laptop funciona perfectamente en todas las pruebas. Se entrega al cliente mostrando la correcta conmutación gráfica.',
        timestamp: '2026-07-03T17:00:00-05:00',
        author: 'Lorena Rivas'
      }
    ]
  },
  {
    id: 'MK-2026-1006',
    customerName: 'Claudia Meza Ruiz',
    customerEmail: 'claudia.meza@live.com',
    customerPhone: '+51 922 404 505',
    invoiceNumber: 'B003-010890',
    productName: 'Monitor Gamer Gigabyte M27Q 27" IPS 170Hz',
    category: 'Garantia',
    priority: 'Media',
    status: 'Pendiente',
    description: 'El monitor presenta una franja vertical delgada de color púrpura en el costado izquierdo de la pantalla. El problema persiste desde el arranque (aparece el logo de Gigabyte y ya se ve la línea púrpura). Probado con consola de juegos y PC, descartado problema de cableado.',
    createdAt: '2026-07-07T09:15:00-05:00',
    assignedTechnician: 'Sin Asignar',
    technicalNotes: '',
    timeline: [
      {
        id: 'ev-13',
        status: 'Pendiente',
        title: 'Creación de Ficha Técnica',
        description: 'Cliente reporta línea vertical de pixeles dañados. Evidencia física corroborada visualmente en ventanilla.',
        timestamp: '2026-07-07T09:15:00-05:00',
        author: 'Mesa de Partes Miraflores'
      }
    ]
  }
];
