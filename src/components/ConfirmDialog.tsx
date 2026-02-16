import React from "react";

interface Props {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmDialog: React.FC<Props> = ({ open, onConfirm, onCancel }) => {
  if (!open) return null;

  return (
    <div style={overlayStyle}>
      <div style={boxStyle}>
        <p>Are you sure you want to delete?</p>
        <button onClick={onConfirm}>Yes</button>
        <button onClick={onCancel}>No</button>
      </div>
    </div>
  );
};

const overlayStyle = {
  position: "fixed" as const,
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const boxStyle = {
  background: "#fff",
  padding: "20px",
  borderRadius: "8px",
};

export default ConfirmDialog;