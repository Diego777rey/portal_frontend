import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-cliente',
  templateUrl: './cliente.component.html',
  styleUrls: ['./cliente.component.scss']
})
export class ClienteComponent implements OnInit {

  invoiceForm!: FormGroup;
  isLoading = false;

  constructor(private fb: FormBuilder) {}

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

    // Simula envío de datos
    setTimeout(() => {
      console.log('Formulario enviado', this.invoiceForm.value);
      this.isLoading = false;
      // Aquí podrías redirigir al dashboard o a otra ruta
    }, 1500);
  }
}
