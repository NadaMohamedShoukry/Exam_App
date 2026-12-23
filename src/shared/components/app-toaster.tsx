"use client";

import { Toaster } from "react-hot-toast";
function AppToaster() {
  return (
    <Toaster
      gutter={12}
      position="bottom-right"
      containerStyle={{ margin: "8px" }}
      toastOptions={{
        success: {
          duration: 2000,
          iconTheme: {
            primary: "#1A1A1A",
            secondary: "#22c55e  ",
          },
        },
        error: {
          duration: 3000,
        },

        style: {
          fontSize: "14px",
          maxHeight: "47px",
          maxWidth: "400px",
          borderRadius: "1px",
          padding: "16px ",
          backgroundColor: "#1A1A1A",
          color: "white",
        },
      }}
    />
  );
}

export default AppToaster;
