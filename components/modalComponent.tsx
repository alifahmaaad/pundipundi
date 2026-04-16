import React, { ReactNode } from "react";
import { Modal, Pressable, StyleSheet, View } from "react-native";

const ModalComponent = ({
  children,
  visible,
  closeModal,
}: {
  children: ReactNode;
  visible: boolean;
  closeModal: () => void;
}) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
        }}
      >
        <Pressable
          onPress={closeModal}
          style={{
            ...StyleSheet.absoluteFillObject,
            backgroundColor: "rgba(0,0,0,0.5)",
          }}
        />
        <View
          style={{
            backgroundColor: "white",
            padding: 20,
            borderRadius: 12,
            width: "80%",
            maxHeight: "80%",
            alignItems: "center",
          }}
        >
          {children}
        </View>
      </View>
    </Modal>
  );
};

export default ModalComponent;
