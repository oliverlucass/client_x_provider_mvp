import { MobileNavbar } from "@/components/layout/mobile-navbar";
import { SiteHeader } from "@/components/layout/site-header";

interface AppShellProps {
  children: React.ReactNode;
  hideHeader?: boolean;
}

export function AppShell({ children, hideHeader = false }: AppShellProps) {
  return (
    <div className="flex min-h-screen flex-col">
      {!hideHeader && <SiteHeader />}
      <main className="flex-1 pb-20 md:pb-0">{children}</main>
      <MobileNavbar />
    </div>
  );
}
