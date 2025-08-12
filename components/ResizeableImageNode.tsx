import React, { useRef, useState } from "react";
import { NodeViewWrapper, NodeViewProps } from "@tiptap/react";

export default function ResizableImageNode({
  node,
  updateAttributes,
  selected,
}: NodeViewProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [isResizing, setIsResizing] = useState(false);

  const startResize = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);

    const startX = e.clientX;
    const startWidth = imgRef.current?.offsetWidth || 0;

    const onMouseMove = (moveEvent: MouseEvent) => {
      const newWidth = Math.max(50, startWidth + (moveEvent.clientX - startX)); // minimal 50px
      updateAttributes({ width: `${newWidth}px` });
    };

    const onMouseUp = () => {
      setIsResizing(false);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  };

  return (
    <NodeViewWrapper
      as="div"
      style={{ textAlign: node.attrs.textAlign || "center" }} // align ikut atribut
      className="relative inline-block group"
    >
      <img
        ref={imgRef}
        src={node.attrs.src}
        width={node.attrs.width || "auto"}
        className="inline-block max-w-full"
        alt=""
      />
      {selected && (
        <span
          onMouseDown={startResize}
          className="absolute bottom-0 right-0 w-3 h-3 bg-blue-500 cursor-se-resize rounded-full hidden group-hover:block"
        ></span>
      )}
    </NodeViewWrapper>
  );
}
