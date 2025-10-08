import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InputCliente } from '../../components/input.cliente';
import { ClienteService } from '../../components/cliente.service';

@Component({
  selector: 'app-cliente',
  templateUrl: './cliente.component.html',
  styleUrls: ['./cliente.component.scss']
})
export class ClienteComponent implements OnInit {

  invoiceForm!: FormGroup;
  isLoading = false;

  constructor(private fb: FormBuilder, private clienteService: ClienteService) {}

  ngOnInit(): void {
    this.invoiceForm = this.fb.group({
      nombres: ['', Validators.required],
      apellidos: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      celular: ['', Validators.required],
      documento: ['', Validators.required],
      direccion: ['', Validators.required],
      aceptaTerminos: [false, Validators.requiredTrue]
    });
  }

  onSubmit(): void {
    if (this.invoiceForm.invalid) {
      this.invoiceForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;

    // Mapear los datos del formulario a InputCliente
    const nuevoCliente: InputCliente = {
      nombre: this.invoiceForm.value.nombres,
      apellido: this.invoiceForm.value.apellidos,
      email: this.invoiceForm.value.correo,
      telefono: this.invoiceForm.value.celular,
      documento: this.invoiceForm.value.documento,
      direccion: this.invoiceForm.value.direccion
    };

    this.clienteService.create(nuevoCliente).subscribe({
      next: (res) => {
        console.log('Cliente creado', res);
        this.isLoading = false;
        this.invoiceForm.reset();
      },
      error: (err) => {
        console.error('Error al crear cliente', err);
        this.isLoading = false;
      }
    });
  }

  nuevo(): void {
    this.invoiceForm.reset();
    this.invoiceForm.patchValue({
      aceptaTerminos: false
    });
  }

  cancelar(): void {
    this.nuevo();
  }
}
