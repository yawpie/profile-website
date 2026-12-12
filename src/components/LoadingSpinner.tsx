import React from "react";

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex justify-center items-center" role="status" aria-label="Loading">
      <div className="w-6 h-6 border-[1.5px] border-[var(--border)] border-t-[var(--accent)] rounded-full animate-spin" />
    </div>
  );
};

export default LoadingSpinner;
