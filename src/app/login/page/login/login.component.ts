import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../core/guards/auth.service';
import { Apollo } from 'apollo-angular';
import { LOGIN_CLIENTE } from 'src/app/graphql/cliente.graphql';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  usuarioForm = this.fb.group({
    telefono: ['', Validators.required], // string sin pattern numérico
  });

  returnUrl: string = '/dashboard/bienvenido';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private authService: AuthService,
    private apollo: Apollo
  ) {}

  ngOnInit(): void {
    const queryReturnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
    if (queryReturnUrl) {
      this.returnUrl = queryReturnUrl;
    }
  }

  iniciarSesion() {
    if (this.usuarioForm.invalid) {
      this.usuarioForm.markAllAsTouched();
      return;
    }

    const telefono = this.usuarioForm.value.telefono ?? '';

    this.apollo.mutate({
      mutation: LOGIN_CLIENTE,
      variables: { input: { telefono } },
      errorPolicy: 'all'
    }).subscribe({
      next: (result: any) => {
        const loginResult = result.data?.login;

        if (loginResult?.token) {
          // Guardar token y datos del usuario
          this.authService.login(loginResult.token, loginResult.cliente);
          this.router.navigateByUrl(this.returnUrl);
        } else {
          alert(loginResult?.error || 'Número de teléfono no registrado');
        }
      },
      error: (err) => {
        console.error('Error al iniciar sesión', err);
        if (err.graphQLErrors?.length > 0) {
          alert(`Error: ${err.graphQLErrors[0].message}`);
        } else if (err.networkError) {
          alert('Error de conexión. Verifique que el servidor esté ejecutándose.');
        } else {
          alert('Ocurrió un error en el login');
        }
      }
    });
  }

  // Nueva función para navegar a ClienteComponent
  irACliente() {
    this.router.navigate(['/cliente']);
  }
}
