import type { Metadata } from "next";
import { initialListings } from "@/app/lib/data";
import { pageMetadata } from "@/app/lib/seo";
import PropertyDetail from "@/app/pages/PropertyDetail";

type Props={params:Promise<{id:string}>};
export function generateStaticParams(){return initialListings.map(item=>({id:item.id}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {id}=await params;const item=initialListings.find(x=>x.id===id);if(!item)return {...pageMetadata("Property details | SI Realtors Ghana","Property details for the SI Realtors Ghana preview.",`/properties/${id}`),robots:{index:false,follow:false}};return {...pageMetadata(`${item.title} in ${item.location} | SI Realtors Ghana`,`${item.type} listing in ${item.location}, Ghana. ${item.bedrooms===null?"Property facts shown as provided in the source.":`${item.bedrooms} bedrooms.`}`,`/properties/${id}`),...(item.sample?{robots:{index:false,follow:false}}:{})};}
export default async function Page({params}:Props){const {id}=await params;return <PropertyDetail id={id}/>;}
