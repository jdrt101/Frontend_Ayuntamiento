import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProveedoresService } from '../../services/proveedores';

@Component({
  selector: 'app-proveedor-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './proveedor-edit.html',
  styleUrls: ['./proveedor-edit.css']
})
export class ProveedorEditComponent implements OnInit {

  cif!: string;
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private proveedoresService: ProveedoresService,
    private router: Router
  ) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      actividad: ['', Validators.required],
      direccion: ['', Validators.required],
      localidad: ['', Validators.required],
      codigoPostal: ['', Validators.required],
      telefono: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.cif = this.route.snapshot.paramMap.get('cif')!;
    this.loadProveedor();
  }

  loadProveedor(): void {
    this.proveedoresService.getProveedor(this.cif).subscribe({
      next: (data) => this.form.patchValue(data),
      error: () => alert('Error al cargar proveedor')
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    this.proveedoresService.updateProveedor(
      this.cif,
      this.form.value as any // ver siguiente punto
    ).subscribe({
      next: () => this.router.navigate(['/proveedores']),
      error: () => alert('Error al actualizar proveedor')
    });
  }
}
