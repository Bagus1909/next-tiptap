"use client";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { NextPage } from "next";

interface Props {}

const Tiptap: NextPage<Props> = ({}) => {
  const editor = useEditor({
    extensions: [StarterKit],
    content: "Exploring Tiptap",
    immediatelyRender: false,
  });
  return <EditorContent editor={editor} />;
};

export default Tiptap;
