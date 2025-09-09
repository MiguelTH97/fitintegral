import { mapToCanActivate, Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { InicioComponent } from './inicio/inicio.component';
import { EjerciciosComponent } from './ejercicios/ejercicios.component';
import { DetallesComponent } from './detalles-component/detalles-component.component'; // Asegúrate de importar DetallesComponent
import { TiposEjerciciosComponent } from './tipos-ejercicios/tipos-ejercicios.component';
import { AerobicosComponent } from './aerobicos/aerobicos.component';
import { AnaerobicosComponent } from './anaerobicos/anaerobicos.component';
import { UsuariosComponent } from './pages/usuarios.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { DetallesAerobicosComponent } from './detallesAerobicos/detalles-aerobicos.component';
import { DetallesAnaerobicosComponent } from './detallesAnaerobicos/detalles-anaerobicos.component';
import { AccessDeniedComponent } from './acceso/acceso.component';
import { FlexibilidadComponent } from './flexibilidad/flexibilidad.component'
import { DetallesflexibilidadComponent } from './detallesflexibilidad/detallesflexibilidad.component'
import { PerfilComponent } from './perfil/perfil.component'
import { AlimentacionComponent } from './alimentacion/alimentacion.component'
import { CaloriasComponent } from './alimentacion/calorias/calorias.component'
import { ConsejosComponent } from './alimentacion/consejos/consejos.component'
import { TiposcuerposPage } from './tiposCuerpos/tiposcuerpos.page'
import { EjercasaPage } from './tipos-ejercicios/ejercasa/ejercasa.page'
import { EjergymPage } from './tipos-ejercicios/ejergym/ejergym.page'
import { RecetasPage } from './recetas/recetas.page'


export const routes: Routes = [
  { path: '', component: InicioComponent },
  { path: 'ejercicios-fuerza', component: EjerciciosComponent },
  { path: 'detalles-fuerza/:id', component: DetallesComponent, canActivate: [authGuard] },  // Ruta para los detalles del ejercicio
  { path: 'tipos-ejercicios', component: TiposEjerciciosComponent },
  { path: 'aerobicos', component: AerobicosComponent},
  { path: 'anaerobicos', component: AnaerobicosComponent},
  { path: 'usuarios', component: UsuariosComponent },
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegisterComponent },
  { path: 'aerobicos/detalle/:id', component: DetallesAerobicosComponent, canActivate: [authGuard] },
  { path: 'anaerobicos/detalle/:id', component: DetallesAnaerobicosComponent, canActivate: [authGuard] },
  { path: 'acceso-denegado', component: AccessDeniedComponent },
  { path: 'flexibilidad', component: FlexibilidadComponent },
  { path: 'flexibilidad/detalle/:id', component: DetallesflexibilidadComponent },
  { path: 'perfil', component: PerfilComponent, canActivate: [authGuard] }, 
  { path: 'alimentacion', component: AlimentacionComponent },
  { path: 'calorias', component: CaloriasComponent },
  { path: 'consealimetacionjos', component: ConsejosComponent, canActivate: [authGuard] },
  { path: 'tipos-cuerpos', component: TiposcuerposPage, canActivate: [authGuard] },
  { path: 'rutinas-casa', component: EjercasaPage, canActivate: [authGuard] },
  { path: 'rutinas-gimnasio', component: EjergymPage, canActivate: [authGuard] },
  { path: 'recetas', component: RecetasPage, canActivate: [authGuard] },


  
];


