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
      </form>
    </div>
  );
};
export default page;