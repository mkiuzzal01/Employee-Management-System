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

  return <div></div>;
};
export default page;