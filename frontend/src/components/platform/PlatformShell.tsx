import type { ReactNode } from "react";
import PlatformNav from "@/components/platform/PlatformNav";
import PlatformFooter from "@/components/platform/PlatformFooter";

export default function PlatformShell({ children }: { children: ReactNode }) {
  return (
    <div className="platform-app">
      <a className="skip-link" href="#main-content">Aller au contenu</a>
      <PlatformNav />
      <main id="main-content">{children}</main>
      <PlatformFooter />
    </div>
  );
}
