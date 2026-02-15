import { RbProvider } from "@/app/providers";
import RbLayoutClient from "./RbLayoutClient";

export default function RbLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RbProvider>
      <RbLayoutClient>{children}</RbLayoutClient>
    </RbProvider>
  );
}
