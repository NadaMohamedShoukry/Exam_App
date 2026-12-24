function ResultsChart({ correct, wrong }: { correct: number; wrong: number }) {
  const total = correct + wrong;
  const wrongPercent = total ? (wrong / total) * 100 : 0;

  return (
    <aside className="flex h-128.5 flex-col items-center justify-center border border-blue-200 bg-blue-50">
      <div
        className="grid size-50.75 place-items-center rounded-full"
        style={{
          background: `conic-gradient(from 83deg, var(--color-red-500) ${wrongPercent}%, var(--color-emerald-500) 0)`,
        }}
      >
        <div className="size-31.75 rounded-full bg-blue-50" />
      </div>

      <ul className="mt-9 space-y-2  text-sm">
        <li className="flex items-center gap-2.5">
          <span className="size-4 bg-emerald-500" /> Correct: {correct}
        </li>
        <li className="flex items-center gap-2.5">
          <span className="size-4 bg-red-500" /> Incorrect: {wrong}
        </li>
      </ul>
    </aside>
  );
}
export default ResultsChart;
