import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { finalize } from 'rxjs';
import { AuthApiService } from '@core/auth/auth-api.service';
import { AuthService } from '@core/auth/auth.service';
import { CheckboxComponent } from '../../form/input/checkbox.component';
import { InputFieldComponent } from '../../form/input/input-field.component';
import { LabelComponent } from '../../form/label/label.component';
import { ButtonComponent } from '../../ui/button/button.component';

@Component({
  selector: 'app-signin-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule,
    LabelComponent,
    CheckboxComponent,
    ButtonComponent,
    InputFieldComponent,
    RouterModule,
    TranslateModule,

  ],
  templateUrl: './signin-form.component.html',
  styles: ``
})
export class SigninFormComponent implements OnInit {
  protected readonly form: FormGroup;
  protected readonly authService = inject(AuthService);
  protected readonly authApi = inject(AuthApiService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  showPassword = false;
  loading = false;
  errorMessage = '';

  constructor() {
    this.form = this.fb.group({
      username: ['', [Validators.required, Validators.maxLength(50)]],
      password: ['', [Validators.required, Validators.maxLength(100)]],
      rememberMe: [false],
    });
  }

  ngOnInit(): void {
    const { remember, username } = this.authService.getRememberPreferences();
    if (remember) {
      this.form.patchValue({ rememberMe: true, username: username ?? '' });
    }
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    if (this.loading) {
      return;
    }

    if (this.form.invalid) {
      Object.values(this.form.controls).forEach((control) => {
        control.markAsTouched();
      });
      return;
    }

    const { username, password, rememberMe } = this.form.value;
    if (!username || !password) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.authApi
      .login({ username, password })
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (response) => {
          this.authService.setRememberPreferences(rememberMe ? username : null, !!rememberMe);
          this.authService.setSession(response, !!rememberMe);
          this.router.navigate(['/parameters']);
        },
        error: (error) => {
          const backendMessage = error?.error?.message ?? 'Error de autenticación';
          this.errorMessage = backendMessage;
        },
      });
  }
}
