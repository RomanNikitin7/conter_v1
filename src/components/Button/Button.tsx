import type { ButtonHTMLAttributes, ReactNode } from "react";
import s from "./Button.module.css";

type ButtonType = "metal" | "default";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  buttonType?: ButtonType;
};

export default function Button({
  children,
  className,
  buttonType = "default",
  ...rest
}: Props) {
  const finalClass = `${s[buttonType]} ${className || ""}`;
  return (
    <button className={finalClass} {...rest}>
      {children}
    </button>
  );
}
