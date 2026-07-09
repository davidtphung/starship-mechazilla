"use client";

import { clsx } from "clsx";

type Props = {
  active?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  muted?: boolean;
};

export function Chip({ active, children, onClick, muted }: Props) {
  return (
    <button type="button" className={clsx("chip", active && "active", muted && "muted")} onClick={onClick}>
      {children}
    </button>
  );
}
