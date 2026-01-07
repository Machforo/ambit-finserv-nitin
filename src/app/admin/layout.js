"use client";
import React, { createContext, useEffect, useState } from "react";
import { ChakraProvider } from "@chakra-ui/react";
import theme from "@/src/theme/theme";
import { Provider } from "react-redux";
import { store } from "@/src/redux/store";
import { ACCESS_TOKEN } from "@/src/constants/storageConstants";

export const LoginContext = createContext();

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const DashboardLayout = ({ children }) => {
  const [loginState, setLoginState] = useState({
    isLogin: false,
    token: "",
    user: null,
  });
  const [sessionChecked, setSessionChecked] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const resolveSession = async () => {
      try {
        const response = await fetch("/api/auth/session", {
          method: "GET",
          credentials: "include",
        });

        if (!response.ok) {
          if (isMounted) {
            setLoginState({ isLogin: false, token: "", user: null });
            if (
              typeof window !== "undefined" &&
              window.location.pathname.startsWith("/admin") &&
              window.location.pathname !== "/admin"
            ) {
              window.location.href = "/admin";
            }
          }
          return;
        }

        const data = await response.json();

        if (isMounted && data?.authenticated) {
          setLoginState({
            isLogin: true,
            token: data.token ?? "",
            user: data.user ?? null,
          });

          if (data.token) {
            localStorage.setItem(ACCESS_TOKEN, JSON.stringify(data.token));
          }
          if (data.user) {
            localStorage.setItem("user", JSON.stringify(data.user));
          }
        }
      } catch (error) {
        console.error("Failed to resolve admin session", error);
        if (
          typeof window !== "undefined" &&
          window.location.pathname.startsWith("/admin") &&
          window.location.pathname !== "/admin"
        ) {
          window.location.href = "/admin";
        }
      } finally {
        if (isMounted) {
          setSessionChecked(true);
        }
      }
    };

    resolveSession();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const handleWheel = (e) => {
      if (
        document.activeElement?.type === "number" &&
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

  if (
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/admin") &&
    window.location.pathname !== "/admin" &&
    !sessionChecked
  ) {
    return null;
  }

  return (
    <ChakraProvider theme={theme}>
      <Provider store={store}>
        <LoginContext.Provider value={{ loginState, setLoginState }}>
          {children}
          <ToastContainer />
        </LoginContext.Provider>
      </Provider>
    </ChakraProvider>
  );
};

export default DashboardLayout;
