"use client";
import { useState } from "react";
import UserAccountForm from "./account-management/user-account-form";
import ChangeEmailDialog from "./account-management/change-email-dialog";
import VerifyOtpDialog from "./account-management/verify-otp-dialog";

import useDeleteAccount from "../lib/api/mutations/useDeleteAccount";
import DeleteDialog from "../../../shared/components/delete-dialog";

function UserAccountSection() {
  const [step, setStep] = useState<"closed" | "email" | "otp">("closed");
  const [newEmail, setNewEmail] = useState("");
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const deleteMutation = useDeleteAccount();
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
        <DeleteDialog
          open={isDeleteOpen}
          onClose={() => setIsDeleteOpen(false)}
          title="Are you sure you want to delete your account?"
          description="This action is permanent and cannot be undone."
          onConfirm={() => deleteMutation.mutate()}
          pending={deleteMutation.isPending}
          success={deleteMutation.isSuccess}
        />
      )}
    </>
  );
}

export default UserAccountSection;
