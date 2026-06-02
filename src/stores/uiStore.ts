import { create } from 'zustand';

interface UIState {
  activeModal: string | null;
  selectedCaseId: string | null;
  alertFilters: { search: string; severity: string; status: string; source: string; analyst: string };
  setModal: (modal: string | null) => void;
  setSelectedCase: (id: string | null) => void;
  setAlertFilter: (key: string, value: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  activeModal: null,
  selectedCaseId: 'CASE-2041',
  alertFilters: { search: '', severity: '', status: '', source: '', analyst: '' },
  setModal: (modal) => set({ activeModal: modal }),
  setSelectedCase: (id) => set({ selectedCaseId: id }),
  setAlertFilter: (key, value) =>
    set((state) => ({ alertFilters: { ...state.alertFilters, [key]: value } })),
}));
