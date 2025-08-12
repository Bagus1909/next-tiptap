import { useEffect, useState } from "react";

export const ImageResizeToolbar = ({ editor }: { editor: any }) => {
  const [show, setShow] = useState(false);
  const [width, setWidth] = useState("300");

  useEffect(() => {
    if (!editor) return;
    editor.on("selectionUpdate", () => {
      const isImage = editor.isActive("image");
      setShow(isImage);
      if (isImage) {
        const attrs = editor.getAttributes("image");
        setWidth(parseInt(attrs.width || "300", 10).toString());
      }
    });
  }, [editor]);

  if (!show) return null;

  return (
    <div className="absolute bg-white shadow p-2 rounded border z-50">
      <input
        type="range"
        min="50"
        max="800"
        value={width}
        onChange={(e) => {
          setWidth(e.target.value);
          editor
            .chain()
            .updateAttributes("image", { width: `${e.target.value}px` })
            .run();
        }}
      />
      <span>{width}px</span>
    </div>
  );
};
