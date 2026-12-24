function Answers({
  answer,
  correct,
  selected,
}: {
  answer: string;
  correct: boolean;
  selected: boolean;
}) {
  return (
    <div
      className={`flex min-h-12.5 items-center gap-2.5 px-4 text-sm ${correct ? "bg-emerald-50" : "bg-red-50"}`}
    >
      <span
        className={`grid size-4 shrink-0 place-items-center rounded-full border ${correct ? "border-emerald-600" : "border-red-600"}`}
      >
        {selected && (
          <span
            className={`size-2.5 rounded-full ${correct ? "bg-emerald-600" : "bg-red-600"}`}
          />
        )}
      </span>
      {answer}
      {/* <span className="sr-only">
        {selected ? "(your answer)" : ""}{" "}
        {correct ? "(correct)" : "(incorrect)"}
      </span> */}
    </div>
  );
}
export default Answers;
