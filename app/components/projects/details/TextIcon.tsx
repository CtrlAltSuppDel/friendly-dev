import type { ReactNode } from "react";

const TextIcon = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex gap-2 justify-center items-center text-lg">
      {children}
    </div>
  );
};

export default TextIcon;
