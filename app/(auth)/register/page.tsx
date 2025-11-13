"use client";

import Link from "next/link";
import React from "react";

const RegisterPage = () => {
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <form
      method="post"
      onSubmit={onSubmit}
      className={"bg-white p-6 rounded shadow-md"}
    >
      <div>
        <h2 className={"text-2xl mb-4"}>Register</h2>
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
      <div className="pb-4">
        <label htmlFor="confirm-password">Confirm Password:</label>
        <input
          type="password"
          id="confirm-password"
          name="confirm-password"
          required
        />
      </div>

      <div className="pb-4">
        <label htmlFor="first-name">First Name:</label>
        <input type="text" id="first-name" name="first-name" required />
      </div>

      <div className="pb-4">
        <label htmlFor="last-name">Last Name:</label>
        <input type="text" id="last-name" name="last-name" required />
      </div>

      <div className="mt-1">
        <button className="btn-primary" type="submit">
          Register
        </button>
      </div>
      <div className="pt-4 flex flex-col mt-2 space-y-1">
        <div className="text-end">
          <Link href="/login" className="text-gray-500 hover:underline">
            Already have an account? Login
          </Link>
        </div>
        <div className="text-end">
          <Link
            href="/forgot-password"
            className="text-gray-500 hover:underline"
          >
            Forgot a password?
          </Link>
        </div>
      </div>
    </form>
  );
};

export default RegisterPage;
