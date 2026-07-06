import { Container } from "@/components/layout/container";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Container className="flex flex-1 items-center justify-center py-16">
      {children}
    </Container>
  );
}
