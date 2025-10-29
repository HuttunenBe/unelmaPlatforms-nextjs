"use client"

interface LoadingSpinnerProps{
  color?: string;
  size?: "small" | "medium" | "large";
}


export default function LoadingSpinner({ color = "#3b82f6", size = "medium" }: LoadingSpinnerProps) {
  return (
  <div className={`loading-spinner loading-spinner--${size}`}
   style={{ borderTopColor: color }} 
   />
  );
}