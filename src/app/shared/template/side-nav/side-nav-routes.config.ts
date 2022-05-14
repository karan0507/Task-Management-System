import { SideNavInterface } from "../../interfaces/side-nav.type";
export const ROUTES: SideNavInterface[] = [
  {
    path: "/dashboard/home",
    title: "Dashboard",
    iconType: "nzIcon",
    iconTheme: "outline",
    icon: "dashboard",
    permission:'view_dashboard',
    submenu: [],
  },
  {
    path: "data-operator/supervisor",
    title: "Supervisor Dashboard",
    iconType: "nzIcon",
    iconTheme: "outline",
    icon: "user",
    permission:'view_enroller',
    submenu: [],
  },
  // {
  //   path: "data-operator",
  //   title: "Data Operator",
  //   iconType: "nzIcon",
  //   iconTheme: "outline",
  //   icon: "",
  //   submenu: [],
  // },
  {
    path: "data-operator/home",
    title: "Data Operator Home page",
    iconType: "nzIcon",
    iconTheme: "outline",
    icon: "fund-view",
    permission:'view_supervisor_dashboard',
    submenu: [],
  },
  {
    path: "accounts",
    title: "Accounts",
    iconType: "nzIcon",
    iconTheme: "outline",
    icon: "audit",
    permission:['view_accounts'],
    submenu: [
      {
        path: "accounts/votes",
        title: "Enroller Votes Payment",
        iconType: "nzIcon",
        iconTheme: "outline",
        icon: "idcard",
        permission:'view_accounts',
        submenu: [],
      },
      {
        path: "accounts/vouchers",
        title: "Vouchers",
        iconType: "nzIcon",
        iconTheme: "outline",
        icon: "wallet",
        permission:'view_accounts',
        submenu: [],
      },
    ],
  },
  {
    path: "payment",
    title: "Payment",
    iconType: "nzIcon",
    iconTheme: "outline",
    icon: "bank",
    permission:'view_payment',
    submenu: [],
  },
  // {
  //   path: "fund-flow",
  //   title: "Fund Flow",
  //   iconType: "nzIcon",
  //   iconTheme: "outline",
  //   icon: "",
  //   submenu: [],
  // },
  // {
  //     path: '',
  //     title: 'Multi Level Menu',
  //     iconType: 'nzIcon',
  //     iconTheme: 'outline',
  //     icon: 'appstore',
  //     submenu: [
  //         {
  //             path: '',
  //             title: 'Level 1',
  //             iconType: '',
  //             icon: '',
  //             iconTheme: '',
  //             submenu: [
  //                 {
  //                     path: '',
  //                     title: 'Level 2',
  //                     iconType: 'nzIcon',
  //                     iconTheme: 'outline',
  //                     icon: '',
  //                     submenu: []
  //                 }
  //             ]
  //         }
  //     ]
  // }
];
