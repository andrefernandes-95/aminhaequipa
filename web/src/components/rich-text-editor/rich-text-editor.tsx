import StarterKit from '@tiptap/starter-kit';
import { useEffect, useRef, useState } from 'react';
import {
  RichTextEditor as MuiRichTextEditor,
  MenuButtonBold,
  MenuButtonItalic,
  MenuControlsContainer,
  MenuDivider,
  MenuSelectHeading,
  type RichTextEditorRef,
  MenuButton,
} from 'mui-tiptap';
import Image from '@tiptap/extension-image';
import { api } from '../../data/api';
import ImageUploads from '../image-uploads/image-uploads';

interface Props {
  defaultValue: string;
  onChange: (value: string) => void;
}

async function uploadImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);

  const res = await api.post('/uploads/editor-image', formData);

  const data = await res.data;
  return data.url;
}

export default function MyRichTextEditor({ defaultValue, onChange }: Props) {
  const rteRef = useRef<RichTextEditorRef>(null);

  useEffect(() => {
    const editor = rteRef.current?.editor;
    if (!editor) return;

    editor.commands.setContent(defaultValue); // false = do not add to history
  }, [defaultValue]);

  const [imageUploadsOpen, setImageUploadsOpen] = useState(false);

  return (
    <MuiRichTextEditor
      ref={rteRef}
      extensions={[
        StarterKit,
        Image.configure({
          inline: false,
          allowBase64: false,
        }),
      ]}
      editorDependencies={[defaultValue]}
      onUpdate={(props) => onChange(props.editor.getHTML())}
      renderControls={() => (
        <MenuControlsContainer>
          <ImageUploads
            open={imageUploadsOpen}
            onClose={() => setImageUploadsOpen(false)}
            onImageSelected={function (url: string): void {
              rteRef.current?.editor?.chain().focus().setImage({ src: url }).run();
            }}
          />

          <MenuSelectHeading />
          <MenuDivider />
          <MenuButtonBold />
          <MenuButtonItalic />
          <MenuButton
            onClick={() => {
              setImageUploadsOpen(true);
            }}
            tooltipLabel={''}
          >
            Image
          </MenuButton>

          {/* Add more controls here: underline, strike, bullet list, etc. */}
        </MenuControlsContainer>
      )}
    />
  );
}
