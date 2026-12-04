import Link from "next/link";
import { SiteHeader, Footer } from "@/app/components/SiteChrome";
export default function NotFound(){return <><SiteHeader/><main className="section"><div className="section-inner empty-state"><p className="eyebrow">SI Realtors Ghana</p><h1>We couldn't find that page.</h1><p>Return to the property selection to continue exploring.</p><Link className="button button-dark" href="/#properties">Browse properties</Link></div></main><Footer/></>;}
