import { Routes } from '@angular/router';

export const CommonLayout_ROUTES: Routes = [
    {
        path: 'dashboard',
        loadChildren: () => import('../../dashboard/dashboard.module').then(m => m.DashboardModule),
    },
    {
        path: 'supervisor',
        loadChildren: () => import('../../enroller/enroller.module').then(m => m.EnrollerModule),
    },
    {
        path: 'data-operator',
        loadChildren: () => import('../../data-operator/data-operator.module').then(m => m.DataOperatorModule),
    },
    {
        path: 'accounts',
        loadChildren: () => import('../../accounting/accounting.module').then(m => m.AccountingModule),
    },
    {
        path: 'payment',
        loadChildren: () => import('../../payment/payment.module').then(m => m.PaymentModule),
    },
    {
        path: 'fund-flow',
        loadChildren: () => import('../../fund-flow/fund-flow.module').then(m => m.FundFlowModule),
    }
];