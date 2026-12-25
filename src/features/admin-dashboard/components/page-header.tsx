import { ReactNode } from "react";

function PageHeader({ children }: { children: ReactNode }) {
  return (
    <header className="flex min-h-18 items-center gap-3 bg-white px-6 border-t border-t-gray-100">
      {children}
    </header>
  );
}
export default PageHeader;
