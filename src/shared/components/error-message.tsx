import { CircleXIcon } from "lucide-react";

type ErrorProps = {
  message: string | undefined;
};
function ErrorMessage({ message }: ErrorProps) {
  return (
    <div className="relative border border-red-600 bg-red-50 p-2.5 mt-6">
      <CircleXIcon className=" absolute right-1/2 -top-1/4 size-4.5 text-red-600 bg-red-50" />
      <p className="text-sm text-red-600 font-normal text-center">{message}</p>
    </div>
  );
}

export default ErrorMessage;
