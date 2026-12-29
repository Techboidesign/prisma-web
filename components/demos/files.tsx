import { Files } from "@/components/ui/files";

export default function FilesDemo() {
  return (
    <div className="example__wide">
      <Files
        entries={[
          { name: "prisma", icon: "folder-open" },
          { name: "schema.prisma", icon: "file-code", depth: 1 },
          { name: "migrations", icon: "folder", depth: 1 },
          { name: "index.ts", icon: "file-ts" },
        ]}
      />
    </div>
  );
}
