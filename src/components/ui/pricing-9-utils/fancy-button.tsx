import * as React from "react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface FancyButtonProps extends ButtonProps {}

export const FancyButton = React.forwardRef<HTMLButtonElement, FancyButtonProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <Button
        ref={ref}
        className={cn(
          "relative inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FE5000] to-[#FF7A00] font-semibold text-white shadow-lg shadow-[#FE5000]/25 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-[#FE5000]/40 active:scale-[0.98] cursor-pointer border border-white/10",
          className
        )}
        {...props}
      >
        {children}
      </Button>
    );
  }
);

FancyButton.displayName = "FancyButton";
