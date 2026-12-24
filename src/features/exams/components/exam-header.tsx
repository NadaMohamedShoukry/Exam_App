// components/quiz-header.tsx
type ExamHeaderProps = {
  title: string;
  current: number;
  total: number;
  seconds?: number;
  duration?: number;
};

function ExamHeader({
  title,
  current,
  total,
  seconds,
  duration,
}: ExamHeaderProps) {
  const hasTimer = seconds !== undefined && duration !== undefined;
  // padStart(2, "0") turns 5 into 05, so you see 05:13.
  const time = hasTimer
    ? `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`
    : "";
  const timeLeft = hasTimer ? (seconds / duration) * 100 : 0;

  return (
    <header className="flex items-center gap-6">
      {/* flex-1: lets the title and bar take all the remaining width. */}
      <div className="flex-1 space-y-1.5">
        <div className="flex justify-between font-mono font-normal">
          <span
            className={`${hasTimer ? "text-gray-800 text-[16px]" : "text-gray-500 text-sm"}`}
          >
            {title}
          </span>
          <span className="text-sm text-gray-500">
            Question <b className="text-blue-600">{current}</b> of {total}
          </span>
        </div>
        {/* Progress Bar */}
        <div className="h-4 bg-blue-50">
          <div
            className="h-full bg-blue-600"
            style={{ width: `${(current / total) * 100}%` }}
          />
        </div>
      </div>
      {hasTimer && (
        <div className="border-l pl-6">
          {/* Outer (65px): conic-gradient paints clockwise from 12 o'clock. 
        It's blue-600 up to left%, then blue-100 for the rest. 
        The 0 means "start where the previous color ended".
         */}
          <div
            className="grid size-16.25 place-items-center rounded-full"
            style={{
              background: `conic-gradient(var(--color-blue-600) ${timeLeft}%, var(--color-blue-100) 0)`,
            }}
          >
            {/*  Inner (45px): a white circle in the center hides the middle, leaving a 10px ring. */}
            {/* grid place-items-center: centers the inner circle and the time. */}
            <span className="grid size-11.25 place-items-center rounded-full bg-white text-xs font-normal">
              {time}
            </span>
          </div>
        </div>
      )}
    </header>
  );
}

export default ExamHeader;
