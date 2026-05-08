import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { ProveedoresService } from '../../services/proveedores';

@Component({
  selector: 'app-proveedor-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './proveedor-create.html',
  styleUrls: ['./proveedor-create.css']
})
export class ProveedorCreateComponent {

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private proveedoresService: ProveedoresService,
    private router: Router
  ) {
    // ✔️ Inicializamos el formulario aquí (fb ya existe)
    this.form = this.fb.group({
      cif: ['', Validators.required],
      nombre: ['', Validators.required],
      actividad: ['', Validators.required],
      direccion: ['', Validators.required],
      localidad: ['', Validators.required],
      codigoPostal: ['', Validators.required],
      telefono: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    this.proveedoresService.createProveedor(
      this.form.value as any   // ✔️ Evita errores de tipo
    ).subscribe({
      next: () => this.router.navigate(['/proveedores']),
      error: () => alert('Error al crear proveedor')
    });
  }
}
