"use client";

import { useEffect } from "react";

const LogoutPage = () => {
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/logout`, {
      method: "POST",
      credentials: "include",
    }).then(() => {
      window.location.href = "/";
    });
  }, []);

  return <div>Logging out...</div>;
};

export default LogoutPage;
