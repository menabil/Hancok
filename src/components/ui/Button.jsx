import React from "react";
import { cn } from "@/lib/utils";

export const Button = ({children, className = "", onClick, type = "button", ...props}) => {
  return (
    <button type={type} onClick={onClick} className={cn(
        "inline-flex items-center justify-center bg-brand px-[30px] py-[14px] font-oswald text-[16px] uppercase text-white transition duration-300 hover:bg-white hover:text-ink-950 active:scale-95",
        className
      )}
      {...props}>
      {children}
    </button>
  );
};