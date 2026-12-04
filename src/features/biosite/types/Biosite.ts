import type { UUID } from "../../auth/types/authTypes.ts";

export interface BiositeColors {
  primary: string;
  secondary: string;
  accent?: string;
  background?: string;
  text?: string;
  profileBackground?: string;
  // Color del borde de los links rectangulares y la VCard.
  // Fallback a 'transparent' para no afectar biosites ya configurados.
  border?: string;
  // Color exclusivo del texto de los links (independiente de `text`).
  // Fallback a `text` para no afectar biosites ya configurados.
  accentText?: string;
}

export interface BiositeThemeConfig {
  colors: BiositeColors;
  fonts: {
    primary: string;
    secondary?: string;
    third?: string;
    fourth?: string;
    fifth?: string;
    sixth?: string;
  };
  isDark: boolean;
  isAnimated: boolean;
}

export interface BiositeTheme {
  name: string;
  config: BiositeThemeConfig;
}

export interface BiositeOwner {
  id: string;
  email: string;
  cedula?: string;
  name?: string;
  description?: string;
  avatarUrl?: string;
  site?: string;
  phone?: string;
  isActive?: boolean;
  role?: string;
  parentId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface BiositeLink {
  id: string;
  biositeId: string;
  label: string;
  url: string;
  icon?: string;
  color?: string;
  isActive: boolean;
  isSelected: boolean;
  orderIndex: number;
  createdAt: string;
  updatedAt: string;
  link_type?: string;
  image: string;
  onClick?: () => void;
  tag?: string;
}

export interface BiositeFull {
  id: string;
  ownerId: UUID;
  title: string;
  slug: string;
  themeId: string;
  /** Plantilla de cabecera; null = la de por defecto. */
  plantillaId?: string | null;
  /** Plantilla de los links; null = la de por defecto. */
  linksPlantillaId?: string | null;
  /** Plantillas de links de las secciones Contáctame y Link de mi App. */
  contactPlantillaId?: string | null;
  appPlantillaId?: string | null;
  /** En el biosite de un admin: si sus usuarios hijos muestran sus colores (por defecto sí). */
  shareColors?: boolean;
  theme?: BiositeTheme;
  colors: string | BiositeColors;
  fonts?: string;
  avatarImage?: string;
  backgroundImage?: string;
  videoUrl?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  links?: BiositeLink[];
  owner?: BiositeOwner;
  parent?: BiositeFull; // Campo para el biosite padre
}

export interface BiositeUpdateDto {
  ownerId: string;
  title: string;
  slug: string;
  themeId: string;
  plantillaId?: string | null;
  linksPlantillaId?: string | null;
  contactPlantillaId?: string | null;
  appPlantillaId?: string | null;
  shareColors?: boolean;
  colors: string | BiositeColors;
  fonts: string;
  avatarImage?: string;
  backgroundImage: string;
  isActive: boolean;
}

export interface CreateBiositeDto {
  ownerId: UUID;
  title: string;
  slug: string;
  password?: string;
}
