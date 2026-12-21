import { homeMetadata, RootShell } from "@/components/RootShell";

export const metadata = homeMetadata("en");

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell locale="en">{children}</RootShell>;
}
