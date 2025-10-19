// src/components/Loading.jsx
import React from "react";

const Loading = () => {
  return (
    <div className="flex justify-center items-center h-full py-10">
      <div className="w-16 h-16 border-4 border-blue-700 border-t-transparent border-solid rounded-full animate-spin"></div>
    </div>
  );
};

export default Loading;
