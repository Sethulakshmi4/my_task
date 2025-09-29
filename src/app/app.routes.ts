import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';


export const routes: Routes = [


    { path: '', redirectTo: 'login', pathMatch: 'full' },

    {
        path: 'login',
        loadComponent: () =>
            import('./login-component/login-component').then(m => m.LoginComponent),
    },
    {
        path: 'register',
        loadComponent: () =>
            import('./register-component/register-component').then(m => m.RegisterComponent),
    },

    {
        path: 'admin',
        loadComponent: () => import('./admin/admin-layout/admin-layout').then(m => m.AdminLayout),
        canActivate: [authGuard],
        data: { role: 'Admin' },

        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            {
                path: 'dashboard',
                loadComponent: () => import('./admin/pages/admin-dashboard/admin-dashboard').then(m => m.AdminDashboard)
            },
            {
                path: 'projects',
                loadComponent: () => import('./admin/pages/admin-projects/admin-projects').then(m => m.AdminProjects)
            },
            {
                path: 'tasks',
                loadComponent: () => import('./admin/pages/admin-tasks/admin-tasks').then(m => m.AdminTasks)
            },
            {
                path: 'task-logs/:taskId',
                loadComponent: () => import('./admin/pages/admin-log/admin-log').then(m => m.AdminLog)
            },
            {
                path: 'users',
                loadComponent: () => import('./admin/pages/admin-users/admin-users').then(m => m.AdminUsers)
            },
            {
                path: 'requests',
                loadComponent: () => import('./admin/pages/admin-requests/admin-requests').then(m => m.AdminRequests)
            }

        ]
    },

    {
        path: 'user',
        loadComponent: () => import('./user/user-layout/user-layout').then(m => m.UserLayout),
        canActivate: [authGuard],
        data: { role: 'User' },

        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            {
                path: 'dashboard',
                loadComponent: () => import('./user/pages/user-dashboard/user-dashboard').then(m => m.UserDashboard)
            },
            {
                path: 'user-tasks',
                loadComponent: () => import('./user/pages/user-tasks/user-tasks').then(m => m.UserTasks)
            },
            {
                path: 'task-detail/:id',
                loadComponent: () => import('./user/pages/user-tasks-details/user-tasks-details').then(m => m.UserTasksDetails)
            }
        ]
    },


    { path: '**', redirectTo: 'login' }
];
