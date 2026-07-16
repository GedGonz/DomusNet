import { NavItem } from './nav-items';

/**
 * Mapeo API backend (context-path /api) ↔ ruta Angular.
 * | API              | Ruta front        |
 * |------------------|-------------------|
 * | GET /residence   | /residences       |
 * | GET /typeHome    | /type-homes       |
 * | GET /home        | /homes            |
 * | GET /person      | /persons          |
 * | GET /parameter   | /parameters       |
 * | GET /voucher     | /vouchers         |
 * | GET /accountReceivable | /accounts-receivable |
 *
 * Project: entidad sin controller REST — sin entrada de menú.
 */
export const MAIN_NAV_ITEMS: NavItem[] = [
  {
    icon: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.47 3.841a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.061l-9.25-9.25a.75.75 0 00-1.06 0l-9.25 9.25a.75.75 0 101.06 1.061l8.69-8.69zM12 5.511l7.47 7.47a.75.75 0 11-1.06 1.06L12 7.611l-6.47 6.47a.75.75 0 01-1.06-1.06L12 5.51z" fill="currentColor"/><path d="M5.25 20.25h13.5a.75.75 0 010 1.5H5.25a.75.75 0 010-1.5z" fill="currentColor"/></svg>`,
    nameKey: 'nav.residences',
    path: '/residences',
  },
  {
    icon: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.5 2.25a.75.75 0 01.75-.75h13.5a.75.75 0 01.75.75v19.5a.75.75 0 01-.75.75H5.25a.75.75 0 01-.75-.75V2.25zm1.5-.25v19h12V2H6z" fill="currentColor"/><path d="M8.25 6.75h7.5v1.5h-7.5v-1.5zm0 4.5h7.5v1.5h-7.5v-1.5zm0 4.5h4.5v1.5h-4.5v-1.5z" fill="currentColor"/></svg>`,
    nameKey: 'nav.typeHomes',
    path: '/type-homes',
  },
  {
    icon: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.5 9.75a.75.75 0 01.75-.75h13.5a.75.75 0 01.75.75v10.5a.75.75 0 01-.75.75H5.25a.75.75 0 01-.75-.75V9.75zm1.5-.25v9.75h12V9.5H6z" fill="currentColor"/><path d="M3 8.25a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 8.25zm3-3a.75.75 0 01.75-.75h10.5a.75.75 0 010 1.5H6.75A.75.75 0 016 5.25z" fill="currentColor"/></svg>`,
    nameKey: 'nav.homes',
    path: '/homes',
  },
  {
    icon: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M8.25 6.75a3.75 3.75 0 117.5 0 3.75 3.75 0 01-7.5 0zM12 3.75a2.25 2.25 0 100 4.5 2.25 2.25 0 000-4.5z" fill="currentColor"/><path d="M5.25 19.125a6.75 6.75 0 0113.5 0v.375a.75.75 0 01-.75.75h-12a.75.75 0 01-.75-.75v-.375z" fill="currentColor"/></svg>`,
    nameKey: 'nav.persons',
    path: '/persons',
  },
  {
    icon: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M5.5 3.25C4.25736 3.25 3.25 4.25736 3.25 5.5V18.5C3.25 19.7426 4.25736 20.75 5.5 20.75H18.5001C19.7427 20.75 20.7501 19.7426 20.7501 18.5V5.5C20.7501 4.25736 19.7427 3.25 18.5001 3.25H5.5ZM4.75 5.5C4.75 5.08579 5.08579 4.75 5.5 4.75H18.5001C18.9143 4.75 19.2501 5.08579 19.2501 5.5V18.5C19.2501 18.9142 18.9143 19.25 18.5001 19.25H5.5C5.08579 19.25 4.75 18.9142 4.75 18.5V5.5ZM6.25005 9.7143C6.25005 9.30008 6.58583 8.9643 7.00005 8.9643L17 8.96429C17.4143 8.96429 17.75 9.30008 17.75 9.71429C17.75 10.1285 17.4143 10.4643 17 10.4643L7.00005 10.4643C6.58583 10.4643 6.25005 10.1285 6.25005 9.7143ZM6.25005 14.2857C6.25005 13.8715 6.58583 13.5357 7.00005 13.5357H17C17.4143 13.5357 17.75 13.8715 17.75 14.2857C17.75 14.6999 17.4143 15.0357 17 15.0357H7.00005C6.58583 15.0357 6.25005 14.6999 6.25005 14.2857Z" fill="currentColor"></path></svg>`,
    nameKey: 'nav.parameters',
    path: '/parameters',
  },
  {
    icon: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M5.25 3.75A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25zM4.5 6a.75.75 0 01.75-.75h13.5a.75.75 0 01.75.75v12a.75.75 0 01-.75.75H5.25a.75.75 0 01-.75-.75V6z" fill="currentColor"/><path d="M7.5 8.25h9v1.5h-9v-1.5zm0 3h9v1.5h-9v-1.5zm0 3h6v1.5h-6v-1.5z" fill="currentColor"/></svg>`,
    nameKey: 'nav.vouchers',
    path: '/vouchers',
  },
  {
    icon: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M3 6a3 3 0 013-3h12a3 3 0 013 3v12a3 3 0 01-3 3H6a3 3 0 01-3-3V6zm3-1.5A1.5 1.5 0 004.5 6v12A1.5 1.5 0 006 19.5h12a1.5 1.5 0 001.5-1.5V6A1.5 1.5 0 0018 4.5H6z" fill="currentColor"/><path d="M7.5 9.75h9v1.5h-9v-1.5zm0 3h6v1.5h-6v-1.5z" fill="currentColor"/></svg>`,
    nameKey: 'nav.accountsReceivable',
    path: '/accounts-receivable',
  },
];
