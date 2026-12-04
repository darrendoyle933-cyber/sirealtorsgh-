"use client";
import { useState, type FormEvent } from "react";
import type { Listing } from "@/app/lib/data";
import { phonePrimary, whatsapp } from "@/app/lib/data";
import { newId, type Enquiry } from "@/app/lib/store";
import { useDemoState } from "@/app/lib/useDemoState";

export function EnquiryForm({ listing, compact=false }: {listing?:Listing;compact?:boolean}) {
  const [state, update] = useDemoState();
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const form=new FormData(event.currentTarget);
    const enquiry: Enquiry = { id:newId("enquiry"), name:String(form.get("name")||""), phone:String(form.get("phone")||""), email:String(form.get("email")||""), propertyId:listing?.id, propertyName:listing?.title, message:String(form.get("message")||""), createdAt:new Date().toISOString(), status:"unread" };
    update(s=>({...s,enquiries:[enquiry,...s.enquiries]})); event.currentTarget.reset(); setSent(true);
  }
  const message=listing?`Hello SI Realtors, I am interested in ${listing.title} in ${listing.location}. Please contact me.`:"Hello SI Realtors, I would like to enquire about your property services.";
  return <div className={compact?"enquiry-wrap compact":"enquiry-wrap"}><form onSubmit={submit} className="enquiry-form"><h3>{sent?"Thank you — your enquiry is saved.":listing?"Ask us about this property":"Tell us what you are looking for"}</h3><label>Your name<input name="name" autoComplete="name" required maxLength={80}/></label><label>Phone number<input name="phone" type="tel" autoComplete="tel" required maxLength={30}/></label>{!compact&&<label>Email address <span>(optional)</span><input name="email" type="email" autoComplete="email" maxLength={120}/></label>}<label>Message<textarea name="message" rows={compact?2:4} required defaultValue={listing?`Please share more information about ${listing.title}.`:""}/></label><button className="button button-gold" type="submit">Send enquiry <span>→</span></button><small>This preview stores the enquiry in the demo inbox on this device.</small></form><div className="enquiry-direct"><a href={whatsapp(message)} target="_blank" rel="noreferrer">WhatsApp {phonePrimary}</a><a href="tel:+233242124051">Call our team</a></div></div>;
}
