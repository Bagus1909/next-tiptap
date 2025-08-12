"use client";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { NextPage } from "next";
import { MenuBar } from "./MenuBar";
import TextAlign from "@tiptap/extension-text-align";
import Highlight from "@tiptap/extension-highlight";
import FileHandler from "@tiptap/extension-file-handler";
import { ResizableImage } from "@/extension/ResizeableImageBootmRight";
import { useEffect } from "react";

const Tiptap: NextPage = () => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        bulletList: { HTMLAttributes: { class: "list-disc ml-3" } },
        orderedList: { HTMLAttributes: { class: "list-decimal ml-3" } },
      }),
      TextAlign.configure({
        types: ["heading", "paragraph", "resizableImage"],
      }),
      Highlight,
      ResizableImage.configure({ inline: false }),
      FileHandler.configure({
        allowedMimeTypes: [
          "image/png",
          "image/jpeg",
          "image/gif",
          "image/webp",
        ],
        onDrop: (currentEditor, files, pos) => {
          files.forEach((file) => {
            const reader = new FileReader();
            reader.onload = () => {
              currentEditor
                .chain()
                .insertContentAt(pos, {
                  type: "resizableImage",
                  attrs: { src: reader.result },
                })
                .focus()
                .run();
            };
            reader.readAsDataURL(file);
          });
        },
        onPaste: (currentEditor, files) => {
          files.forEach((file) => {
            const reader = new FileReader();
            reader.onload = () => {
              currentEditor
                .chain()
                .focus()
                .insertContent({
                  type: "resizableImage",
                  attrs: { src: reader.result },
                })
                .run();
            };
            reader.readAsDataURL(file);
          });
        },
      }),
    ],
    content: "",
    onUpdate: ({ editor }) => {
      if (typeof window !== "undefined") {
        localStorage.setItem("draftContent", editor.getHTML());
      }
    },
    immediatelyRender: false,
    editorProps: {
      attributes: { class: "p-2 min-h-[200px] rounded-md border" },
    },
  });

  useEffect(() => {
    if (!editor) return;
    const saved = localStorage.getItem("draftContent");
    if (saved) {
      editor.commands.setContent(saved);
    } else {
      editor.commands.setContent("Hello");
    }
  }, [editor]);

  if (!editor) return null;

  return (
    <div>
      <MenuBar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
};

export default Tiptap;
