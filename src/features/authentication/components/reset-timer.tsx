"use-client";
import { useEffect, useState } from "react";

type ResetTimerProps = {
  onResend: () => void;
  time: number; // passed in seconds
  message: string;
};
function ResetTimer({ onResend, time, message }: ResetTimerProps) {
  const [seconds, setSeconds] = useState(time);
  useEffect(() => {
    if (seconds === 0) return;
    const id = setTimeout(() => {
      setSeconds((s) => s - 1);
    }, 1000);
    return () => clearTimeout(id);
  }, [seconds]);
  if (seconds > 0)
    return (
      <p className="text-sm text-gray-500 font-medium text-center">
        {message} : {seconds} s
      </p>
    );
  return (
    <button
      type="button"
      className="mx-auto block text-sm text-blue-600 hover:underline"
      onClick={() => {
        onResend();
        setSeconds(time);
      }}
    >
      Resend code
    </button>
  );
}

export default ResetTimer;
