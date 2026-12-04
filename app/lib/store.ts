import { initialListings, initialTestimonials, type Listing, type Testimonial } from "./data";

export type Enquiry = { id: string; name: string; phone: string; email?: string; propertyId?: string; propertyName?: string; message: string; createdAt: string; status: "unread" | "replied" };
export type Viewing = { id: string; reference: string; name: string; phone: string; propertyId: string; propertyName: string; date: string; time: string; createdAt: string };
export type SearchRecord = { id: string; label: string; filters: { term?: string; location?: string; type?: string; category?: string; maxPrice?: number; beds?: number | null }; createdAt: string };
export type DemoState = { listings: Listing[]; testimonials: Testimonial[]; saved: string[]; enquiries: Enquiry[]; viewings: Viewing[]; name: string; phone: string; searches: SearchRecord[]; partners: string[]; articles: string[] };
const KEY = "si-realtors-preview-v1";
const CHANNEL = "si-realtors-preview-change";

export function freshState(): DemoState {
  return { listings: initialListings.map(x => ({...x, highlights:[...x.highlights], amenities:[...x.amenities]})), testimonials: initialTestimonials.map(x => ({...x})), saved: [], enquiries: [], viewings: [], name: "", phone: "", searches: [], partners: ["NOVA YR Group","BBB","Sanctuary","Atlas Meridian","Harmattan"], articles: ["How to Prepare a Ghana Property for Sale or Rent in 2026","How to Buy Property Safely in Ghana: A 12-Step Checklist","Title Verification Is Becoming a Market Standard"] };
}
export function readState(): DemoState {
  if (typeof window === "undefined") return freshState();
  try {
    const parsed = JSON.parse(window.localStorage.getItem(KEY) || "null") as Partial<DemoState> | null;
    if (!parsed) return freshState();
    const base = freshState();
    return { ...base, ...parsed, listings: Array.isArray(parsed.listings) ? parsed.listings : base.listings, testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : base.testimonials, saved: Array.isArray(parsed.saved) ? parsed.saved : [], enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [], viewings: Array.isArray(parsed.viewings) ? parsed.viewings : [], searches: Array.isArray(parsed.searches) ? parsed.searches : [], partners: Array.isArray(parsed.partners) ? parsed.partners : base.partners, articles: Array.isArray(parsed.articles) ? parsed.articles : base.articles };
  } catch { return freshState(); }
}
export function writeState(state: DemoState) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(state));
  window.dispatchEvent(new Event(CHANNEL));
}
export function subscribeState(callback: () => void) {
  window.addEventListener(CHANNEL, callback);
  window.addEventListener("storage", callback);
  return () => { window.removeEventListener(CHANNEL, callback); window.removeEventListener("storage", callback); };
}
export function newId(prefix = "item") { return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,7)}`; }
export function createBookingReference() { return `SI-${new Date().getFullYear()}-${Math.random().toString(36).slice(2,8).toUpperCase()}`; }
