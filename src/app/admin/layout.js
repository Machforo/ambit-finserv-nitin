"use client";
import React, { createContext, useEffect, useState } from "react";
import { ACCESS_TOKEN } from "@/src/constants/storageConstants";
import { useRouter } from "next/navigation";
import { ChakraProvider } from "@chakra-ui/react";
import theme from "@/src/theme/theme";

export const LoginContext = createContext();

const DashboradLayout = ({ children }) => {
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();
  const [loginState, setLoginState] = useState({ isLogin: false, token: "" });

  useEffect(() => {
    setIsClient(true);
    const token = JSON.parse(localStorage.getItem(ACCESS_TOKEN));
    if (token) {
      setLoginState({
        isLogin: true,
        token: token,
      });
    }
  }, []);

  useEffect(() => {
    if (!loginState.token || !loginState.isLogin) {
      router.push("/admin");
    } else {
      router.push("/admin/DashboardAmeneties");
    }
  }, [loginState, isClient]);

  return (
    <ChakraProvider theme={theme}>
      <LoginContext.Provider value={{ loginState, setLoginState }}>
        {children}
      </LoginContext.Provider>
    </ChakraProvider>
  );
};

export default DashboradLayout;
