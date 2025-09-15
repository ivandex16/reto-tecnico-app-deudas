export interface SidebarProps {
  open: boolean;
  onToggle: () => void;
}

import type { ReactNode } from "react";

export interface SidebarMenuItem {
  text: string;
  icon: ReactNode;
  path: string;
  onClick?: () => void;
}

export interface DrawerHeaderProps {
  theme: any; // Reemplazar 'any' con el tipo correcto de theme de MUI
}
