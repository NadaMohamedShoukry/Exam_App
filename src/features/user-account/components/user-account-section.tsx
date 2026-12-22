"use client";
import { useState } from "react";
import UserAccountForm from "./account-management/user-account-form";
import ChangeEmailDialog from "./account-management/change-email-dialog";
import VerifyOtpDialog from "./account-management/verify-otp-dialog";

function UserAccountSection() {
  const [step, setStep] = useState<"closed" | "email" | "otp">("closed");
  const [newEmail, setNewEmail] = useState("");

  const close = () => {
    setStep("closed");
    setNewEmail("");
  };

  return (
    <>
      <UserAccountForm onChangeEmail={() => setStep("email")} />

      {step === "email" && (
        <ChangeEmailDialog
          onClose={close}
          onNext={(email) => {
            setNewEmail(email);
            setStep("otp");
          }}
        />
      )}

      {step === "otp" && <VerifyOtpDialog email={newEmail} onClose={close} />}
    </>
  );
}

export default UserAccountSection;
