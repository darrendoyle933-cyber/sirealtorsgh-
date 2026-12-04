"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { address, email, phonePrimary, phoneSecondary } from "@/app/lib/data";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const links = [["Properties","#properties"],["Services","#services"],["Our approach","#approach"],["Contact","#contact"]];
  return <header className="site-header"><Link href="/" className="brand" aria-label="SI Realtors Ghana home"><Image src="/images/si-logo-270.png" alt="SI Realtors Ghana logo" width={50} height={50} priority/><span><strong>SI REALTORS</strong><small>GHANA · REAL ESTATE</small></span></Link><button className="menu-toggle" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?"×":"☰"}</button><nav className={open?"main-nav open":"main-nav"}>{links.map(([label,href])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<a className="nav-cta" href="#contact" onClick={()=>setOpen(false)}>Speak with our team <span>↗</span></a></nav></header>;
}

export function Footer() {
  return <footer className="site-footer"><div className="footer-main"><Link href="/" className="brand footer-brand"><Image src="/images/si-logo-270.png" alt="SI Realtors Ghana logo" width={55} height={55}/><span><strong>SI REALTORS</strong><small>GHANA · REAL ESTATE</small></span></Link><p>Bringing Dreams to Life.<br/><span>Your Premier Real Estate Plug In Ghana</span></p><div><b>Get in touch</b><a href="tel:+233242124051">{phonePrimary}</a><a href="tel:+233209268092">{phoneSecondary}</a><a href="mailto:Info@sirealtors.com">{email}</a></div><div><b>Visit us</b><span>{address}</span></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} SI Realtors Ghana</span><span>Trust · Diligence · Transparency · Consistency</span></div></footer>;
}

export function Eyebrow({children}:{children:React.ReactNode}) { return <p className="eyebrow"><span/> {children}</p>; }
