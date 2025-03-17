import ProtectedLayout from "@/components/protected-layout";

export default function ArticleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedLayout>
      <div>{children}</div>
    </ProtectedLayout>
  );
}
