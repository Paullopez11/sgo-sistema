// src/logic/busqueda.ts
import type { Proveedor } from '../types/proveedor';

export const filtrarProveedores = (lista: Proveedor[], termino: string): Proveedor | undefined => {
  const busquedaLimpia = termino.toUpperCase().trim();
  
  return lista.find(p => 
    p.rfc.toUpperCase() === busquedaLimpia || 
    p.nombre.toUpperCase().includes(busquedaLimpia)
  );
};