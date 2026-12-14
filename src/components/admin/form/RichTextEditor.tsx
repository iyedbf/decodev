"use client";

import { useId, useState } from "react";
import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import ImageExtension from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import {
  Bold,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Loader2,
  Minus,
  Pilcrow,
  Quote,
  Redo2,
  Strikethrough,
  Underline,
  Undo2,
  Unlink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ACCEPTED_IMAGES, uploadImages } from "./upload";

export function RichTextEditor({
  name,
  label,
  defaultValue = "",
  placeholder = "Rédigez votre contenu…",
  error,
  hint,
}: {
  name: string;
  label: string;
  defaultValue?: string;
  placeholder?: string;
  error?: string;
  hint?: string;
}) {
  const [html, setHtml] = useState(defaultValue);
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: { openOnClick: false, autolink: true, defaultProtocol: "https" },
      }),
      ImageExtension.configure({ inline: false }),
      Placeholder.configure({ placeholder }),
    ],
    content: defaultValue,
    editorProps: {
      attributes: { "aria-label": label, role: "textbox", "aria-multiline": "true" },
    },
    onUpdate: ({ editor }) => setHtml(editor.isEmpty ? "" : editor.getHTML()),
  });

  return (
    <div>
      <p className="admin-label">{label}</p>
      <input type="hidden" name={name} value={html} />
      <div
        className={cn(
          "admin-editor overflow-hidden rounded-sm border bg-white focus-within:border-espresso",
          error ? "border-danger" : "border-espresso/15",
        )}
      >
        {editor ? <Toolbar editor={editor} /> : <div className="h-[45px] border-b border-espresso/10 bg-linen/50" />}
        <EditorContent editor={editor} />
      </div>
      {error ? <p className="field-error">{error}</p> : hint ? <p className="admin-hint">{hint}</p> : null}
    </div>
  );
}

function Toolbar({ editor }: { editor: Editor }) {
  const fileInputId = useId();
  const [uploading, setUploading] = useState(false);
  const s = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      paragraph: e.isActive("paragraph"),
      h2: e.isActive("heading", { level: 2 }),
      h3: e.isActive("heading", { level: 3 }),
      bold: e.isActive("bold"),
      italic: e.isActive("italic"),
      underline: e.isActive("underline"),
      strike: e.isActive("strike"),
      bullet: e.isActive("bulletList"),
      ordered: e.isActive("orderedList"),
      quote: e.isActive("blockquote"),
      link: e.isActive("link"),
      canUndo: e.can().undo(),
      canRedo: e.can().redo(),
    }),
  });

  const setLink = () => {
    const previous = (editor.getAttributes("link").href as string) || "";
    const url = window.prompt("Adresse du lien (https://… ou /page) :", previous);
    if (url === null) return;
    if (url.trim() === "") return editor.chain().focus().extendMarkRange("link").unsetLink().run();
    editor.chain().focus().extendMarkRange("link").setLink({ href: url.trim() }).run();
  };

  const insertImage = async (input: HTMLInputElement) => {
    const files = input.files;
    if (!files?.length) return;
    setUploading(true);
    try {
      const [src] = await uploadImages([files[0]]);
      const alt = window.prompt("Description de l'image (texte alternatif) :", "") ?? "";
      editor.chain().focus().setImage({ src, alt }).run();
    } catch (e) {
      window.alert((e as Error).message);
    } finally {
      setUploading(false);
      input.value = "";
    }
  };

  const groups: { label: string; icon: typeof Bold; active?: boolean; disabled?: boolean; run: () => void }[][] = [
    [
      { label: "Paragraphe", icon: Pilcrow, active: s.paragraph, run: () => editor.chain().focus().setParagraph().run() },
      { label: "Titre de section", icon: Heading2, active: s.h2, run: () => editor.chain().focus().toggleHeading({ level: 2 }).run() },
      { label: "Sous-titre", icon: Heading3, active: s.h3, run: () => editor.chain().focus().toggleHeading({ level: 3 }).run() },
    ],
    [
      { label: "Gras", icon: Bold, active: s.bold, run: () => editor.chain().focus().toggleBold().run() },
      { label: "Italique", icon: Italic, active: s.italic, run: () => editor.chain().focus().toggleItalic().run() },
      { label: "Souligné", icon: Underline, active: s.underline, run: () => editor.chain().focus().toggleUnderline().run() },
      { label: "Barré", icon: Strikethrough, active: s.strike, run: () => editor.chain().focus().toggleStrike().run() },
    ],
    [
      { label: "Liste à puces", icon: List, active: s.bullet, run: () => editor.chain().focus().toggleBulletList().run() },
      { label: "Liste numérotée", icon: ListOrdered, active: s.ordered, run: () => editor.chain().focus().toggleOrderedList().run() },
      { label: "Citation", icon: Quote, active: s.quote, run: () => editor.chain().focus().toggleBlockquote().run() },
      { label: "Séparateur", icon: Minus, run: () => editor.chain().focus().setHorizontalRule().run() },
    ],
    [
      { label: s.link ? "Modifier le lien" : "Ajouter un lien", icon: Link2, active: s.link, run: setLink },
      { label: "Retirer le lien", icon: Unlink, disabled: !s.link, run: () => editor.chain().focus().unsetLink().run() },
      { label: "Insérer une image", icon: uploading ? Loader2 : ImagePlus, disabled: uploading, run: () => document.getElementById(fileInputId)?.click() },
    ],
    [
      { label: "Annuler", icon: Undo2, disabled: !s.canUndo, run: () => editor.chain().focus().undo().run() },
      { label: "Rétablir", icon: Redo2, disabled: !s.canRedo, run: () => editor.chain().focus().redo().run() },
    ],
  ];

  return (
    <div role="toolbar" aria-label="Mise en forme" className="sticky top-0 z-10 flex flex-wrap items-center gap-1 border-b border-espresso/10 bg-linen/70 px-2 py-1.5 backdrop-blur">
      {groups.map((group, gi) => (
        <div key={gi} className="flex items-center gap-0.5 border-espresso/10 pr-1 not-last:border-r">
          {group.map(({ label, icon: Icon, active, disabled, run }) => (
            <button
              key={label}
              type="button"
              title={label}
              aria-label={label}
              aria-pressed={active}
              disabled={disabled}
              onMouseDown={(e) => e.preventDefault()}
              onClick={run}
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-sm text-ink/70 transition-colors hover:bg-white hover:text-espresso disabled:opacity-30",
                active && "bg-espresso text-ivory hover:bg-espresso hover:text-ivory",
              )}
            >
              <Icon className={cn("h-4 w-4", Icon === Loader2 && "animate-spin")} strokeWidth={1.8} />
            </button>
          ))}
        </div>
      ))}
      <input id={fileInputId} type="file" accept={ACCEPTED_IMAGES} className="sr-only" tabIndex={-1} onChange={(e) => insertImage(e.currentTarget)} />
    </div>
  );
}
