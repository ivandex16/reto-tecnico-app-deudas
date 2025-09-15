import React, { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

interface PrintModeContextType {
  isPrintMode: boolean;
  togglePrintMode: () => void;
  enablePrintMode: () => void;
  disablePrintMode: () => void;
}

const PrintModeContext = createContext<PrintModeContextType | undefined>(
  undefined
);

export const PrintModeProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [isPrintMode, setIsPrintMode] = useState(false);

  const togglePrintMode = () => {
    setIsPrintMode((prev) => !prev);
  };

  const enablePrintMode = () => {
    setIsPrintMode(true);
  };

  const disablePrintMode = () => {
    setIsPrintMode(false);
  };

  return (
    <PrintModeContext.Provider
      value={{
        isPrintMode,
        togglePrintMode,
        enablePrintMode,
        disablePrintMode,
      }}
    >
      {children}
    </PrintModeContext.Provider>
  );
};

export const usePrintMode = (): PrintModeContextType => {
  const context = useContext(PrintModeContext);

  if (!context) {
    throw new Error("usePrintMode must be used within a PrintModeProvider");
  }

  return context;
};

/**
 * Hook to handle printing with additional setup and cleanup
 */
export const usePrint = () => {
  const { enablePrintMode, disablePrintMode } = usePrintMode();

  const handlePrint = () => {
    // Setup before printing
    enablePrintMode();

    // Small delay to ensure styles are applied
    setTimeout(() => {
      window.print();

      // Cleanup after printing dialog is closed
      // Note: This will run immediately in most browsers, not after the print dialog closes
      // We need to use the afterprint event for proper cleanup
      window.addEventListener(
        "afterprint",
        () => {
          disablePrintMode();
        },
        { once: true }
      );
    }, 100);
  };

  return { handlePrint };
};
