"use client";
import React, { createContext, useEffect, useState } from "react";
import { ACCESS_TOKEN } from "@/src/constants/storageConstants";
import { ChakraProvider } from "@chakra-ui/react";
import theme from "@/src/theme/theme";
import { Provider } from "react-redux";
import { store } from "@/src/redux/store";

export const LoginContext = createContext();

const DashboardLayout = ({ children }) => {
  const [loginState, setLoginState] = useState({ isLogin: false, token: "" });

  useEffect(() => {
    const token = JSON.parse(localStorage.getItem(ACCESS_TOKEN));
    if (token) {
      setLoginState({
        isLogin: true,
        token,
      });
    }
  }, []);

  useEffect(() => {
    const handleWheel = (e) => {
      if (
        document.activeElement.type === "number" &&
        document.activeElement === e.target
      ) {
        e.preventDefault();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, []);

  // useEffect(() => {
  //   // Disable right-click context menu
  //   const handleContextMenu = (e) => {
  //     e.preventDefault();
  //     return false;
  //   };

  //   // Disable F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
  //   const handleKeyDown = (e) => {
  //     if (
  //       e.key === "F12" ||
  //       (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "J")) ||
  //       (e.ctrlKey && e.key === "U")
  //     ) {
  //       e.preventDefault();
  //       return false;
  //     }
  //   };

  //   // Disable text selection
  //   const handleSelectStart = (e) => {
  //     e.preventDefault();
  //     return false;
  //   };

  //   // Add event listeners
  //   document.addEventListener("contextmenu", handleContextMenu);
  //   document.addEventListener("keydown", handleKeyDown);
  //   document.addEventListener("selectstart", handleSelectStart);

  //   // Cleanup event listeners on unmount
  //   return () => {
  //     document.removeEventListener("contextmenu", handleContextMenu);
  //     document.removeEventListener("keydown", handleKeyDown);
  //     document.removeEventListener("selectstart", handleSelectStart);
  //   };
  // }, []);

  return (
    <ChakraProvider theme={theme}>
      <Provider store={store}>
        <LoginContext.Provider value={{ loginState, setLoginState }}>
          {children}
        </LoginContext.Provider>
      </Provider>
    </ChakraProvider>
  );
};

export default DashboardLayout;
