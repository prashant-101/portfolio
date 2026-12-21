"use client";

import { useRouter } from "next/navigation";

interface BackButtonProps {
  label?: string;
  fallback?: string;
  className?: string;
}

export default function BackButton({
  label = "← Go Back",
  fallback = "/",
  className = "",
}: BackButtonProps) {
  const router = useRouter();

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push(fallback);
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className={className}
    >
      {label}
    </button>
  );
}