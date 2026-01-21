import { Routes } from '@angular/router';
import { LayoutComponent } from './widgets/layout/layout.component';
import { HeaderComponent } from './widgets/header/header.component';
import { ProfileComponent } from './widgets/profile/profile.component';
import { HomeComponent } from './widgets/home/home.component';


export const routes: Routes = [
    {
        path: '',
        component: LayoutComponent,
        children: [
            {path: 'home', component: HomeComponent },
            {path: 'profile', component: ProfileComponent },
            {path: '', redirectTo: 'home', pathMatch: 'full' }
        ]
    }
];