import ToolsLayoutWrapper from "@/components/layout/ToolsLayoutWrapper";

export default function ToolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <ToolsLayoutWrapper>{children}</ToolsLayoutWrapper>
    </div>
  );
}

