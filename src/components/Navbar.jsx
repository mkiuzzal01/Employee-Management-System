import Link from "next/link";
import React from "react";

const Navbar = () => {
  const navLinks = (
    <>
      <li>
        <Link href="/">Home</Link>
      </li>
      <li>
        <Link href="/Pages/Projects">Projects</Link>
      </li>
      <li>
        <Link href="/Pages/Delivered_Projects">Delivered Projects</Link>
      </li>
      <li>
        <Link href="/Pages/Add_Employee">Add Employee</Link>
      </li>
      <li>
        <Link href="/Pages/Total_Employee">Total Employee</Link>
      </li>
    </>
  return <div className="navbar"></div>;
};
export default Navbar;