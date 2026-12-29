import { Frame, Lines, Live, Token } from "@/components/illustrations/frame";

/** A schema with two new fields, as they look in a review. */
export function SchemaChange() {
  const lines = [
    <>
      <Token>model</Token> Post {"{"}
    </>,
    <>
      {"  id         Int       "}
      <Token kind="fn">@id @default(autoincrement())</Token>
    </>,
    <>
      {"  published  Boolean   "}
      <Token kind="fn">@default(false)</Token>
    </>,
    <>
      {"  createdAt  DateTime  "}
      <Token kind="fn">@default(now())</Token>
    </>,
    <Token kind="ok">{"+ title      String"}</Token>,
    <Token kind="ok">{"+ body       String"}</Token>,
    <>
      {"  author     User?     "}
      <Token kind="fn">@relation(fields: [authorId])</Token>
    </>,
    "}",
  ];
  return (
    <Live>
      <Frame title="schema.prisma" icon="file-code" meta="2 changes">
        <Lines lines={lines} />
      </Frame>
    </Live>
  );
}
