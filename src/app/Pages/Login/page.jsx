"use client";
import React, { useState } from "react";
import { IoEyeOffOutline } from "react-icons/io5";
import { IoEyeOutline } from "react-icons/io5";

const page = () => {
  const [show, setShow] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.email.value;
    const pass = form.password.value;

    console.log(name, pass);
  };
  return (
    <div>
      <form
        onSubmit={handleLogin}
        className="flex h-svh flex-col items-center justify-center max-w-md mx-auto p-5"
      >
        <div className="relative w-full mb-5">
          <input
            type="email"
            name="email"
            id="email"
            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            placeholder=" "
            required
          />
          <label
        </div>
      </form>
    </div>
  );
};
export default page;