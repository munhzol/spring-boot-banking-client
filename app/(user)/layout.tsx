import Navbar from "@/components/Navbar";
import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <Navbar />
      <div className="px-32 py-16 bg-gray-100 min-h-screen p-8">{children}</div>
    </div>
  );
};

export default layout;
