import { Routes } from '@angular/router';
import { ProveedoresTableComponent } from './components/proveedores-table/proveedores-table';
import { ProveedorCreateComponent } from './components/proveedor-create/proveedor-create';
import { ProveedorEditComponent } from './components/proveedor-edit/proveedor-edit';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'proveedores',
    pathMatch: 'full'
  },
  {
    path: 'proveedores',
    component: ProveedoresTableComponent
  },
  {
    path: 'proveedores/crear',
    component: ProveedorCreateComponent
  },
  {
    path: 'proveedores/editar/:cif',
    component: ProveedorEditComponent
  },
  {
    path: '**',
    redirectTo: 'proveedores'
  }
];
