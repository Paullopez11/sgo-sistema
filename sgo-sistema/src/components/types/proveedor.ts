// src/types/proveedor.ts

export interface Proveedor {
    id: number;
    nombre: string;
    rfc: string;
    mes: string;
    estatus:'Pagado' | 'Pendiente'; // Aquí limitamos las opciones para evitar errores
  detallesPersonales?: string;    // El signo '?' significa que es opcional
}
