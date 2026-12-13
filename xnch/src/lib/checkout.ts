// Checkout links live in env vars, not in code.
// Fill these in Vercel as the payment providers go live (see AUDIT OFFER on /services/audit).
// Using NEXT_PUBLIC_ because these are checkout links, never secrets.
// Razorpay: the audit payment link is set server-side as RAZORPAY_AUDIT_PAYMENT_LINK and
// exposed through /api/checkout-links (the audit amount is public, the key id is not the secret).
export const CHECKOUT_LINKS = {
  auditDeposit: process.env.NEXT_PUBLIC_RAZORPAY_AUDIT_DEPOSIT_URL ?? '',
  auditFull: process.env.NEXT_PUBLIC_RAZORPAY_AUDIT_FULL_URL ?? '',
  courseSeat: process.env.NEXT_PUBLIC_STRIPE_COURSE_SEAT_URL ?? '',
} as const

export function checkoutHref(link: string, fallback = '/contact'): string {
  return link || fallback
}
