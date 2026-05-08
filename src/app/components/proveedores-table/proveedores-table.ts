import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProveedoresService } from '../../services/proveedores';
import { Proveedor } from '../../models/proveedor.model';

@Component({
  selector: 'app-proveedores-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './proveedores-table.html',
  styleUrls: ['./proveedores-table.css']
})
export class ProveedoresTableComponent implements OnInit {
  proveedores: Proveedor[] = [];
  loading = false;
  error: string | null = null;

  constructor(
    private proveedoresService: ProveedoresService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProveedores();
  }

  loadProveedores(): void {
    this.loading = true;
    this.proveedoresService.getProveedores().subscribe({
      next: (data) => {
        this.proveedores = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Error al cargar proveedores';
        this.loading = false;
      }
    });
  }

  onCreate(): void {
    this.router.navigate(['/proveedores/crear']);
  }

  onEdit(cif: string): void {
    this.router.navigate(['/proveedores/editar', cif]);
  }

  onDelete(cif: string): void {
    if (!confirm('¿Seguro que quieres eliminar este proveedor?')) return;

    this.proveedoresService.deleteProveedor(cif).subscribe({
      next: () => {
        this.proveedores = this.proveedores.filter(p => p.cif !== cif);
      },
      error: () => {
        this.error = 'Error al eliminar proveedor';
      }
    });
  }
}

