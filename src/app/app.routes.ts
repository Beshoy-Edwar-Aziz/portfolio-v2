import { Routes } from '@angular/router';
import { Home } from './core/components/home/home';
import { Notfound } from './shared/notfound/notfound';
import { MainLayout } from './layout/main-layout/main-layout';
import { ProjectLayout } from './layout/project-layout/project-layout';
import { Quickbuck } from './core/components/quickbuck/quickbuck';
import { Elevatecommerce } from './core/components/elevatecommerce/elevatecommerce';

export const routes: Routes = [
  {path:'',redirectTo:'main',pathMatch:'full'},
  {path:"main",component:MainLayout,children:[
  {path:'',redirectTo:'home',pathMatch:'full'},
  {path:'home',component:Home,title:"Beshoy Edwar Aziz - Portfolio"},
  ]},
  {path:'projects',component:ProjectLayout,children:[
    {path:'quickbuck',component:Quickbuck,title:"QuickBuck"},
    {path:'elevate',component:Elevatecommerce,title:"Elevatecommerce"}
  ]},
  {path:'**',component:Notfound,title:"Page not found"}
];
