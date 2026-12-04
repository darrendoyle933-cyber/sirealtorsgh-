"use client";
import Image from "next/image";
import Link from "next/link";
import type { Listing } from "@/app/lib/data";
import { formatGhs, whatsapp } from "@/app/lib/data";
import { useDemoState } from "@/app/lib/useDemoState";

export function PropertyCard({ listing }: { listing: Listing }) {
  const [state, update] = useDemoState();
  const saved = state.saved.includes(listing.id);
  const facts = [listing.bedrooms === null ? (listing.category === "Land" || listing.category === "Warehouse" ? "N/A beds" : "Beds not stated") : `${listing.bedrooms} beds`, listing.bathrooms === null ? (listing.category === "Land" || listing.category === "Warehouse" ? "N/A baths" : "Baths not stated") : `${listing.bathrooms} baths`, listing.size];
  return <article className="property-card"><div className="property-photo"><Link href={`/properties/${listing.id}`} aria-label={`View ${listing.title} details`}><Image src={listing.image} alt={`Illustrative property photograph for ${listing.title}`} fill sizes="(max-width: 720px) 90vw, (max-width: 1200px) 45vw, 32vw"/></Link><span className="property-type">{listing.type}</span>{listing.sample&&<span className="sample-chip">Sample</span>}<button className={`save-button ${saved?"is-saved":""}`} aria-label={saved?"Remove saved property":"Save property"} onClick={()=>update(s=>({...s,saved:saved?s.saved.filter(id=>id!==listing.id):[...s.saved,listing.id]}))}>{saved?"♥":"♡"}</button></div><div className="property-card-body"><div className="property-price">{formatGhs(listing.priceGhs,listing.period)}{listing.originalUsd&&<small>${new Intl.NumberFormat("en-US").format(listing.originalUsd)}{listing.period==="month"?" / mo":listing.period==="plot"?" / plot":""}</small>}</div><h3><Link href={`/properties/${listing.id}`}>{listing.title}</Link></h3><p className="property-location">⌖ {listing.location}</p><div className="property-facts">{facts.map((fact,i)=><span key={i}>{fact}</span>)}</div><div className="property-actions"><a className="button button-dark" href={whatsapp(`Hello SI Realtors, I am interested in ${listing.title} (${listing.location}). Please share more information.`)} target="_blank" rel="noreferrer">Enquire ↗</a><Link className="text-link" href={`/properties/${listing.id}`}>View details <span>→</span></Link></div></div></article>;
}
