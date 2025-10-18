"use client";
import Link from "next/link";
import theme from "../theme.module.css";

export default function Nav() {
  return (
    <>
      <Link className={theme.navLink} href="/">Home</Link>
      <Link className={theme.navLink} href="/gallery">Gallery</Link>
      <Link className={theme.navLink} href="/about">About</Link>
    </>
  );
}
