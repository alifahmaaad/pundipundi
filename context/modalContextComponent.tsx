import React, {
  createContext,
  ReactNode,
  useContext,
  useMemo,
  useState,
} from "react";

type ModalContextType = {
  openModal: () => void;
  closeModal: () => void;
  visible: boolean;
};

const ModalContext = createContext<ModalContextType | null>(null);

export const useGlobalModal = () => {
  const context = useContext(ModalContext);
  if (!context)
    throw new Error("useGlobalModal must be used within GlobalModalProvider");
  return context;
};

const ModalContextComponent = ({ children }: { children: ReactNode }) => {
  const [visible, setVisible] = useState(false);

  const openModal = () => setVisible(true);
  const closeModal = () => setVisible(false);

  const modalValue = useMemo(
    () => ({ openModal, closeModal, visible }),
    [visible]
  );
  return (
    <ModalContext.Provider value={modalValue}>{children}</ModalContext.Provider>
  );
};

export default ModalContextComponent;
