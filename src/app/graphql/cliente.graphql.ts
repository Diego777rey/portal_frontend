import { gql } from "apollo-angular";

export const GET_CLIENTES = gql`
  query GetAllClientes {
    findAllClientes {
      id
      nombre
      apellido
      direccion
      telefono
      email
      documento
    }
  }
`;

export const GET_CLIENTE_BY_ID = gql`
  query GetClienteById($id: ID!) {
    findClienteById(id: $id) {
     id
      nombre
      apellido
      direccion
      telefono
      email
      documento
    }
  }
`;

export const CREATE_CLIENTE = gql`
  mutation CreateCliente($input: InputCliente!) {
    createCliente(inputCliente: $input) {
      id
      nombre
      apellido
      direccion
      telefono
      email
      documento
    }
  }
`;

export const UPDATE_CLIENTE = gql`
  mutation UpdateCliente($id: ID!, $input: InputCliente!) {
    updateCliente(id: $id, inputCliente: $input) {
      id
      nombre
      apellido
      direccion
      telefono
      email
      documento
    }
  }
`;

export const DELETE_CLIENTE = gql`
  mutation DeleteCliente($id: ID!) {
    deleteCliente(id: $id) {
      id
    }
  }
`;

export const GET_USUARIOS_PAGINADOS = gql`
  query GetClientesPaginated($page: Int!, $size: Int!, $search: String) {
    findClientesPaginated(page: $page, size: $size, search: $search) {
      items {
       id
      nombre
      apellido
      direccion
      telefono
      email
      documento
      }
      totalItems
      totalPages
      currentPage
    }
  }
`;


export const LOGIN_CLIENTE = gql`
  mutation LoginCliente($input: LoginInput!) {
    login(input: $input) {
      token
      cliente {
      id
      nombre
      apellido
      direccion
      telefono
      email
      documento
      }
    }
  }
`;