"use client";

import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const LoginPage = () => {
  const router = useRouter();
  const { setUser } = useAuth();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: formData.get("email"),
        password: formData.get("password"),
      }),
    })
      .then(async (response) => {
        if (response.ok) {
          //          const data = await response.json();
          const data = await response.json().catch(() => null);

          setUser(data?.data?.user);
          router.push("/dashboard");
        } else {
          // Handle login error
          console.log("Login failed");
        }
      })
      .catch((error) => {
        console.error("Error during login:", error);
      });

    // Handle login logic here
    console.log("Form submitted");

    // // You can access form values like this:
    // const formData = new FormData(e.currentTarget);
    // const username = formData.get("username");
    // const password = formData.get("password");
    // console.log("Username:", username);
    // console.log("Password:", password);
  };

  return (
    <form
      method="post"
      onSubmit={onSubmit}
      className={"bg-white p-6 rounded shadow-md"}
    >
      <div>
        <h2 className={"text-2xl mb-4"}>Login</h2>
      </div>
      <div className="pb-4">
        <div>
          <label htmlFor="email">Email:</label>
        </div>
        <div>
          <input type="email" id="email" name="email" required />
        </div>
      </div>
      <div className="pb-4">
        <label htmlFor="password">Password:</label>
        <input type="password" id="password" name="password" required />
      </div>
      <div className="mt-1">
        <button className="btn-primary" type="submit">
          Login
        </button>
      </div>
      <div className="pt-4 flex flex-col mt-2 space-y-1">
        <div className="text-end">
          <Link href="/register" className="text-gray-500 hover:underline">
            A new user? Register
          </Link>
        </div>
        <div className="text-end">
          <Link
            href="/auth/forgot-password"
            className="text-gray-500 hover:underline"
          >
            Forgot a password?
          </Link>
        </div>
      </div>
    </form>
  );
};

export default LoginPage;
