import { Container } from "@/components/layout/container";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Container className="flex-1 py-12">{children}</Container>;
}
