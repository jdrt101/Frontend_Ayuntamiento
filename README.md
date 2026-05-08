# API_ayuntamiento- Frontend 

Aplicación frontend desarrollada con Angular para la gestión de proveedores del Ayuntamiento.
Permite listar, crear, actualizar y eliminar proveedores consumiendo la API REST del backend.

---

## Tecnologías utilizadas

- Angular 
- TypeScript  
- RxJS    
- Angular Router  
- Angular Forms (Reactive Forms) 
- Bootstrap/CSS  
- HTTPClientModule   

## Estructura del proyecto

    Software_Ayuntamiento/

        src/
            app/
                components/
                    proveedores-create/

                    proveedores-edit/
                    
                    proveedores-table/
                
                models/
                    proveedor.model.ts
                
                services/
                    proveedores.ts
                
                app.config.ts
                
                app.css
                
                app.html
                
                app.routes.ts
                
                app.ts
            
            index.html
            
            main.ts
            
            styles.css
        
        .gitignore
        
        angular.json    
        
        package.json
        
        README.md

---

## Instalación

    git clone <url-del-repositorio>
    cd Software_Ayuntamiento
    npm install

## Ejecución

    Modo desarrollo:
        ng serve
    Aplicación disponible en:
        http://localhost:4200

---

## Conexión con el backend

    La URL del backend se define directamente en el servicio Angular:

        @Injectable({
            providedIn: 'root'
        })
        export class ProveedoresService {
            private apiUrl = 'http://localhost:4000/proveedores';

        constructor(private http: HttpClient) {}
        }


---

## Funcionalidades principales

    -Listar proveedores
        componente:proveedores-table
        consume:
        GET http://localhost:4000/proveedores 

    -Crear proveedor
        componente:proveedor-create
        consume:
        POST http://localhost:4000/proveedores

    -Editar proveedor
        componente:proveedor-edit
        consume:
        PUT http://localhost:4000/proveedores
    
    -Eliminar proveedor
        Desde la tabla
        consume:
        DELETE http://localhost:4000/proveedores


## Licencia

Proyecto académico/demostrativo.