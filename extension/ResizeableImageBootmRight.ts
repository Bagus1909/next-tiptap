import ResizableImageNode from "@/components/ResizeableImageNode";
import Image, { ImageOptions } from "@tiptap/extension-image";
import { ReactNodeViewRenderer } from "@tiptap/react";

export const ResizableImage = Image.extend<ImageOptions>({
  name: "resizableImage",

  group: "block",
  draggable: true,

  addAttributes() {
    return {
      ...Image.config.addAttributes?.call(this),
      width: {
        default: "auto",
        parseHTML: (element: HTMLElement) =>
          element.getAttribute("width") || "auto",
        renderHTML: (attributes) => {
          if (attributes.width === "auto") return {};
          return { width: attributes.width };
        },
      },
      textAlign: {
        default: "center",
        parseHTML: (element: HTMLElement) =>
          element.style.textAlign || "center",
        renderHTML: (attributes) => ({
          style: `text-align: ${attributes.textAlign}`,
        }),
      },
    };
  },

  addNodeView() {
    return ReactNodeViewRenderer(ResizableImageNode);
  },
});
