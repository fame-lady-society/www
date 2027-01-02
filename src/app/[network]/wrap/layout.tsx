import type { ReactNode } from "react";
import { legacyWrapMetadata } from "@/features/wrap/components/LegacyWrapPage";

export const metadata = legacyWrapMetadata;

export default function LegacyNetworkWrapLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
