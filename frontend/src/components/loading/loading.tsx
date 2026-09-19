import React from "react";

const Loading = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <div className="w-20 h-20 border-4 border-transparent border-t-blue-400 rounded-full animate-spin"></div>
    </div>
  );
};

export default Loading;
