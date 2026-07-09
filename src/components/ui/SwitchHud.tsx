"use client";

import { clsx } from "clsx";

type Props = {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
};

export function SwitchHud({ checked, onChange, label }: Props) {
  return (
    <label className="switch-hud">
      <span>{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        className={clsx("switch-track", checked && "on")}
        onClick={() => onChange(!checked)}
      >
        <span className="switch-thumb" />
      </button>
    </label>
  );
}
