type ErrorProps = {
  message: string | undefined;
};
function Error({ message }: ErrorProps) {
  return <p className="text-sm text-red-800 font-medium">{message}</p>;
}

export default Error;
