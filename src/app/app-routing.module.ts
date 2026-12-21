import { NgModule } from '@angular/core';
import { APP_BASE_HREF } from '@angular/common';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { RouterModule, Routes, provideRouter } from '@angular/router';
import { getSingleSpaExtraProviders } from 'single-spa-angular';
import { EmptyRouteComponent } from './empty-route/empty-route.component';
import { ListadoIniciativasComponent } from './pages/listado-iniciativas/listado-iniciativas.component';
import { SubmoduloIniciativaComponent } from './pages/submodulo-iniciativa/submodulo-iniciativa.component';
import { VistaIniciativaComponent } from './pages/vista-iniciativa/vista-iniciativa.component';

const routes: Routes = [
  { path: '', component: ListadoIniciativasComponent },
  { path: ':id', component: VistaIniciativaComponent },
  { path: ':id/submodulo/:clave', component: SubmoduloIniciativaComponent },
  { path: '**', component: EmptyRouteComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
  providers: [
    provideRouter(routes),
    { provide: APP_BASE_HREF, useValue: '/iniciativas/' },
    getSingleSpaExtraProviders(),
    provideHttpClient(withFetch()),
  ],
})
export class AppRoutingModule {}
