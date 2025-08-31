import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

export default function Button({ 
  children, 
  className, 
 
  ...props 
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "text-center text-[10px] md:text-sm xl:text-[14px] 3xl:text-[21px] font-medium transition",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
