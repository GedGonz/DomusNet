export interface NavItem {
  icon: string;
  /** Clave i18n (p. ej. nav.residences) */
  nameKey: string;
  path?: string;
  new?: boolean;
  subItems?: SubNavItem[];
}

export interface SubNavItem {
  nameKey: string;
  path: string;
  pro?: boolean;
  new?: boolean;
}
