import { Injectable } from '@angular/core';
import { Database, ref, set, push, onValue, remove, update } from '@angular/fire/database';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {

  constructor(private db: Database) { }

  // Crear o Guardar un producto en una familia específica
  agregarProducto(familia: string, producto: any) {
    const dbRef = ref(this.db, `menu/${familia}`);
    const nuevoProductoRef = push(dbRef);
    return set(nuevoProductoRef, {
      ...producto,
      id: nuevoProductoRef.key 
    });
  }

  // Obtener productos de una familia en tiempo real (Para Gestión: muestra todo)
  obtenerProductos(familia: string): Observable<any[]> {
    return new Observable((observer) => {
      const dbRef = ref(this.db, `menu/${familia}`);
      onValue(dbRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const lista = Object.keys(data).map(key => ({
            ...data[key],
            id: key
          }));
          observer.next(lista);
        } else {
          observer.next([]);
        }
      });
    });
  }

  // NUEVA: Obtener solo productos disponibles (Para Pedidos: filtra los 'Agotados')
  obtenerProductosDisponibles(familia: string): Observable<any[]> {
    return new Observable((observer) => {
      const dbRef = ref(this.db, `menu/${familia}`);
      onValue(dbRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const lista = Object.keys(data)
            .map(key => ({ ...data[key], id: key }))
            .filter(p => p.disponible === true); // <--- Filtro clave para el garzón
          observer.next(lista);
        } else {
          observer.next([]);
        }
      });
    });
  }

  // Actualizar un producto
  actualizarProducto(familia: string, id: string, datos: any) {
    const dbRef = ref(this.db, `menu/${familia}/${id}`);
    return update(dbRef, datos);
  }

  // Eliminar un producto
  eliminarProducto(familia: string, id: string) {
    const dbRef = ref(this.db, `menu/${familia}/${id}`);
    return remove(dbRef);
  }

  actualizarMesa(idMesa: string, datos: any) {
    const dbRef = ref(this.db, `mesas/${idMesa}`);
    return update(dbRef, datos);
  }

  // Obtener la info de una mesa específica (para recuperar el pedido)
  obtenerMesa(idMesa: string): Observable<any> {
    return new Observable((observer) => {
      const dbRef = ref(this.db, `mesas/${idMesa}`);
      onValue(dbRef, (snapshot) => {
        observer.next(snapshot.val());
      });
    });
  }
}