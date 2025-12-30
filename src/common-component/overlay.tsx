// LeftOverlay.tsx
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type Props = {
  targetRef: React.RefObject<HTMLElement>;
  isOpen: boolean;
  children: React.ReactNode;

  onOverlayClick: () => void;
};

export default function LeftOverlay({
  targetRef,
  isOpen,
  children,
  onOverlayClick,
}: Props) {
  const [style, setStyle] = useState<React.CSSProperties>({});

  useEffect(() => {
    if (!isOpen || !targetRef.current) return;

    const rect = targetRef.current.getBoundingClientRect();

    setStyle({
      position: "fixed",
      top: rect.top + window.scrollY,
      left: rect.left + window.scrollX + 30, // overlay width
      width: 200,
      background: "#fff",
      boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
      borderRadius: "8px",
      padding: "12px",
      zIndex: 1000,
    });
  }, [isOpen, targetRef]);

  if (!isOpen) return null;

  return createPortal(
    <div
      style={{background:"yellow",position:'fixed', width: "100vw",  height: "100vh" }}
      onClick={() => {
        onOverlayClick();
      }}
    >
      <div style={style}>{children}</div>
    </div>,
    document.body
  );
}
