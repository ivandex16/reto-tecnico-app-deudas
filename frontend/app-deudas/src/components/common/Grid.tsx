import { Grid as MuiGrid } from "@mui/material";
import type { GridProps as MuiGridProps } from "@mui/material";
import React from "react";

export interface GridProps extends MuiGridProps {
  item?: boolean;
  container?: boolean;
  xs?: number | boolean;
  sm?: number | boolean;
  md?: number | boolean;
  lg?: number | boolean;
  xl?: number | boolean;
}

/**
 * A wrapper for MUI Grid to make it work with item prop.
 * This is needed because in MUI v5, Grid components handle props differently.
 */
export const Grid: React.FC<GridProps> = (props) => {
  return <MuiGrid {...props} />;
};
