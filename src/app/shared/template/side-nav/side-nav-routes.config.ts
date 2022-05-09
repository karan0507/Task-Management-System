import { SideNavInterface } from "../../interfaces/side-nav.type";
export const ROUTES: SideNavInterface[] = [
  {
    path: "",
    title: "Dashboard",
    iconType: "nzIcon",
    iconTheme: "outline",
    icon: "dashboard",
    submenu: [],
  },
  {
    path: "enroller",
    title: "Enroller List",
    iconType: "nzIcon",
    iconTheme: "outline",
    icon: "user",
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
    icon: "",
    submenu: [],
  },
  {
    path: "accounts",
    title: "Accounts",
    iconType: "nzIcon",
    iconTheme: "outline",
    icon: "",
    submenu: [
      {
        path: "accounts/votes",
        title: "Enroller Votes Payment",
        iconType: "nzIcon",
        iconTheme: "outline",
        icon: "",
        submenu: [],
      },
      {
        path: "accounts/vouchers",
        title: "Vouchers",
        iconType: "nzIcon",
        iconTheme: "outline",
        icon: "",
        submenu: [],
      },
    ],
  },
  {
    path: "payment",
    title: "Payment",
    iconType: "nzIcon",
    iconTheme: "outline",
    icon: "dashboard",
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
