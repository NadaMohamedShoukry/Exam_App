"use client";
import { useState } from "react";
import UserAccountForm from "./account-management/user-account-form";
import ChangeEmailDialog from "./account-management/change-email-dialog";
import VerifyOtpDialog from "./account-management/verify-otp-dialog";
import DeleteAccountDialog from "./account-management/delete-account-dialog";

function UserAccountSection() {
  const [step, setStep] = useState<"closed" | "email" | "otp">("closed");
  const [newEmail, setNewEmail] = useState("");
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const close = () => {
    setStep("closed");
    setNewEmail("");
  };

  return (
    <>
      <UserAccountForm
        onChangeEmail={() => setStep("email")}
        onDeleteAccount={() => setIsDeleteOpen(true)}
      />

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

      {isDeleteOpen && (
        <DeleteAccountDialog onClose={() => setIsDeleteOpen(false)} />
      )}
    </>
  );
}

export default UserAccountSection;
