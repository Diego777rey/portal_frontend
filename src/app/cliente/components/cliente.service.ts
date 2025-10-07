import { Injectable } from "@angular/core";
import { map, Observable } from "rxjs";
import { Apollo } from "apollo-angular";
import { SAVE_CLIENTE, DELETE_CLIENTE, GET_CLIENTE_BY_ID, GET_CLIENTES, GET_CLIENTES_PAGINADOS, UPDATE_CLIENTE } from "src/app/graphql/cliente.graphql";
import { InputCliente } from "./input.cliente";

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  constructor(private apollo: Apollo) {}
  
  // --- Obtener todos los usuarios ---
  getAll(): Observable<InputCliente[]> {
    return this.apollo.watchQuery<{ findAllUsuarios: InputCliente[] }>({
      query: GET_CLIENTES
    }).valueChanges.pipe(map(result => result.data.findAllUsuarios));
  }

  // --- Obtener usuario por ID ---
  getById(id: number): Observable<InputCliente> {
    return this.apollo.watchQuery<{ findUsuarioById: InputCliente }>({
      query: GET_CLIENTE_BY_ID,
      variables: { id }
    }).valueChanges.pipe(map(result => result.data.findUsuarioById));
  }

  // --- Crear usuario ---
  create(usuario: InputCliente): Observable<any> {
    return this.apollo.mutate({
      mutation: SAVE_CLIENTE,
      variables: { input: usuario }
    });
  }

  // --- Actualizar usuario ---
  update(id: number, usuario: InputCliente): Observable<any> {
    return this.apollo.mutate({
      mutation: UPDATE_CLIENTE,
      variables: { id, input: usuario }
    });
  }

  // --- Eliminar usuario ---
  delete(id: number): Observable<any> {
    return this.apollo.mutate({
      mutation: DELETE_CLIENTE,
      variables: { id }
    });
  }

  // --- Obtener usuarios paginados ---
  getPaginated(page: number, size: number, search: string = ''): Observable<any> {
    return this.apollo.watchQuery({
      query: GET_CLIENTES_PAGINADOS,
      variables: { page, size, search },
      fetchPolicy: 'cache-and-network'
    }).valueChanges.pipe(
      map((result: any) => result.data?.findUsuariosPaginated || { items: [], totalItems: 0, totalPages: 0, currentPage: 0 })
    );
  }
}