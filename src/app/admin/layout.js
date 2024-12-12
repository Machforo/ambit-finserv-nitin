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
  const [users, setUsers] = useState({});

  useEffect(() => {
    const getItems = localStorage.getItem("user");
    if (getItems) {
      try {
        const parsedItems = JSON.parse(getItems);
        setUsers(parsedItems);
      } catch (error) {
        console.error("Failed to parse JSON", error);
      }
    }
  }, []);

  console.log(users, "HJHJH*(*(())U");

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
      if (users?.role === "eauction_user") {
        router.push("/admin/e-auction");
      } else if (users?.role === "mandate_user") {
        router.push("/admin/LoanDetails");
      } else if (users?.role === "career_user") {
        router.push("/admin/resume");
      } else if (users?.role === "qr_code_access") {
        router.push("/admin/qrCodes");
      } else if (users?.role === "loan_application_access") {
        router.push("/admin/LoanApplication");
      } else {
        router.push("/admin/DashboardAmeneties");
      }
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
