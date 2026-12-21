import { homeMetadata, RootShell } from "@/components/RootShell";

export const metadata = homeMetadata("es");

export default function SpanishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell locale="es">{children}</RootShell>;
}
