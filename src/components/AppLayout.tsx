import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export function AppLayout({ children }: Props) {
  return <div className="app_container">{children}</div>;
}
