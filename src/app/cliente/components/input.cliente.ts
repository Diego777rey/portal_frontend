export class InputCliente {
    id?: number;
    nombre: string = '';
    apellido: string = '';
    direccion: string='';
    telefono: string='';
    email: string = '';
    documento: string='';
    constructor(init?: Partial<InputCliente>) {
      Object.assign(this, init);
    }
  }