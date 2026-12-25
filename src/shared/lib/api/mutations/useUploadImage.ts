import { useMutation } from "@tanstack/react-query";
import { sendImage } from "../upload-image.query";

function useUploadImage() {
  return useMutation({ mutationFn: sendImage });
}
export default useUploadImage;
