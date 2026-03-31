import { Injectable } from '@angular/core';
import { Database, ref, set, push, onValue, remove, update } from '@angular/fire/database';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {

  constructor(private db: Database) { }

  // Crear o Guardar un producto en una familia específica (ej: 'bebidasfrias')
  agregarProducto(familia: string, producto: any) {
    const dbRef = ref(this.db, `menu/${familia}`);
    const nuevoProductoRef = push(dbRef);
    return set(nuevoProductoRef, {
      ...producto,
      id: nuevoProductoRef.key // Usamos el ID único de Firebase
    });
  }

  // Obtener productos de una familia en tiempo real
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
}