import { Input } from "@/components/ui/input";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
//React.ComponentProps<typeof Input> : This is a TypeScript utility type that extracts all the props accepted by the Input component.
//Omit: is a built-in TypeScript utility type that creates a new type without a specific property.
//  Remove the type prop and Use the remaining props as PasswordInputProps.
type PasswordInputProps = Omit<React.ComponentProps<typeof Input>, "type">;

function PasswordInput({ className, ...props }: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative w-full">
      <Input
        {...props}
        // Control input type internaly
        type={showPassword ? "text" : "password"}
        className={`pr-11 ${className ?? ""}`}
      />

      <button
        type="button"
        onClick={() => setShowPassword((previous) => !previous)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
        aria-label={showPassword ? "Hide password" : "Show password"}
      >
        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}

export default PasswordInput;
