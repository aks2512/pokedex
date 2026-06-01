import { create } from 'zustand';
import { IModalProps } from '@/components/Modals/Modal/Modal';

interface IModalStore {
  modalProps: IModalProps | undefined;
  openModal: (props: IModalProps) => void;
  closeModal: () => void;
}

export const useModalStore = create<IModalStore>(set => ({
  modalProps: undefined,
  openModal: props => set({ modalProps: props }),
  closeModal: () => set({ modalProps: undefined }),
}));
