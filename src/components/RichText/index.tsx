import { RichText as RichTextConverter } from "@payloadcms/richtext-lexical/react";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { jsxConverter } from "./converters";
import type { IRichText } from "@api/types";


type Props = {
  data: SerializedEditorState | IRichText | string;
} & React.HTMLAttributes<HTMLDivElement>;

function buildEditorStateFromString(text: string): SerializedEditorState {
  return {
    root: {
      type: "root",
      direction: "ltr",
      format: "",
      indent: 0,
      version: 1,
      children: [
        {
          type: "paragraph",
          direction: "ltr",
          format: "",
          indent: 0,
          version: 1,
          children: [
            { type: "text", text, detail: 0, format: 0, mode: "normal", style: "" },
          ],
        },
      ],
    },
  } as unknown as SerializedEditorState;
}

export function RichText(props: Props) {
  const { className, data, ...rest } = props;

  const editorState: SerializedEditorState =
    typeof data === "string" ? buildEditorStateFromString(data) : (data as SerializedEditorState);

  return (
    <RichTextConverter
      {...rest}
      data={editorState}
      className={className}
      converters={jsxConverter}
    />
  );
}
