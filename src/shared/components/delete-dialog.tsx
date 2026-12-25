import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import useDeleteAccount from "../../features/user-account/lib/api/mutations/useDeleteAccount";
import { TriangleAlert } from "lucide-react";
type DeleteAccountDialogProps = {
  onClose: () => void;
  title: string;
  description: string;
  onConfirm: () => void;
  pending: boolean;
  success: boolean;
};
function DeleteDialog({
  onClose,
  title,
  description,
  onConfirm,
  pending,
  success,
}: DeleteAccountDialogProps) {
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-sm lg:max-w-144.75 sm:h-sm lg:h-103 rounded-none ">
        <div className="p-9">
          <DialogHeader>
            <div className="mx-auto grid size-27.5 place-items-center rounded-full bg-red-50">
              <div className="grid size-20 place-items-center rounded-full bg-red-100">
                <TriangleAlert
                  className="size-12 text-red-600"
                  strokeWidth={1.5}
                />
              </div>
            </div>
          </DialogHeader>
          <DialogTitle className="mt-7 font-mono text-center text-lg font-medium text-red-600">
            {title}
          </DialogTitle>
          <DialogDescription className="mt-2.5 font-mono text-center text-sm font-normal  text-gray-500">
            {description}
          </DialogDescription>
        </div>
        <DialogFooter className="grid grid-cols-2 gap-2.5 py-6 px-9 items-center">
          <Button
            type="button"
            onClick={onClose}
            disabled={pending || success}
            className="h-11.5 rounded-none font-mono font-medium bg-gray-200 text-sm text-gray-800 hover:bg-gray-300"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={() => onConfirm()}
            disabled={pending || success}
            className="h-11.5 font-mono font-medium rounded-none bg-red-600 text-sm text-white hover:bg-red-500"
          >
            {pending || success ? "Deleting..." : "Yes, delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default DeleteDialog;
