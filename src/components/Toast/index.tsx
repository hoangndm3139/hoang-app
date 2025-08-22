import React, { createContext, ReactNode, useContext } from 'react';
import { useToast } from 'react-native-toast-notifications';

interface ShowToast {
  success: (message: string) => void;
  error: (message: string) => void;
  info: (message: string) => void;
}

const ToastContext = createContext<ShowToast | null>(null);

export const CustomToastProvider = ({ children }: { children: ReactNode }) => {
  const toast = useToast();

  const showToast: ShowToast = {
    success: (message: string) => {
      if (toast) {
        toast.show(message, { type: 'success', duration: 2000 });
      }
    },
    error: (message: string) => {
      if (toast) {
        toast.show(message, { type: 'danger', duration: 2000 });
      }
    },
    info: (message: string) => {
      if (toast) {
        toast.show(message, { type: 'info', duration: 2000 });
      }
    },
  };

  return (
    <ToastContext.Provider value={showToast}>{children}</ToastContext.Provider>
  );
};

export const useCommonToast = () => useContext(ToastContext)!;
