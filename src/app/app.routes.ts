import { Routes } from '@angular/router';
import { FeedPage } from './pages/feed/feed';
import { LoginPage } from './pages/login/login';
import { RegisterPage } from './pages/register/register';
import { ProfilePage } from './pages/profile/profile';
import { authGuard } from './guards/auth-guard';
import { guestGuard } from './guards/guest-guard';

export const routes: Routes = [
    {
        path: '',
        component: FeedPage,
        canActivate: [authGuard]
    },
    {
        path: 'register',
        component: RegisterPage,
        canActivate: [guestGuard]
    },
    {
        path: 'login',
        component: LoginPage,
        canActivate: [guestGuard]
    },
    {
        path: 'profile/:username',
        component: ProfilePage,
    },
    {
        path: '**',
        redirectTo: ''
    },
];
