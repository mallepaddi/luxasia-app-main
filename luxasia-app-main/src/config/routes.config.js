export default [
  {
    label: 'Home',
    path: '/',
    component: 'Home',
    exact: true
  },
  {
    label: 'Login',
    path: '/login',
    component: 'Login'
  },
  {
    label: 'My Account',
    path: '/my-account',
    component: 'MyAccount',
    isPrivate: true
  },
  {
    label: 'Warranty Registration',
    path: '/product-warranty-registration',
    component: 'WarrantyRegistration'
    // isPrivate: true
  },
  {
    label: 'Warranty Status',
    path: '/check-product-warranty-status',
    component: 'WarrantyStatus'
    // isPrivate: true
  },
  {
    label: 'FAQ',
    path: '/faq',
    component: 'FAQ'
    // isPrivate: true
  },
  {
    label: 'Check ProductWarranty',
    path: '/check-product-warranty-info',
    component: 'CheckProductWarranty'
    // isPrivate: true
  },
  {
    label: 'Registration ProductWarranty',
    path: '/registration-product-warranty-info',
    component: 'RegistrationProductWarranty'
    // isPrivate: true
  }
];
