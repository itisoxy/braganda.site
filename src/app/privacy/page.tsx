import type { Metadata } from "next";
import Legal from "@/components/growth-shop/Legal";
import { SITE_URL } from "@/lib/growth-shop/catalog";

export const metadata: Metadata = {
  title: "Privacy Policy | Braganda",
  description: "What personal information Braganda collects, why we use it, who processes it and your rights.",
  alternates: { canonical: `${SITE_URL}/privacy` },
};

// Keep this in step with the tools actually in use, and update the trader details if they change.
const sections = [
  { h: "Who is responsible for your data", p: ["Oksana Senior, a sole trader trading as Braganda, of Unit A, 82 James Carter Road, Mildenhall, Bury St Edmunds, IP28 7DE, is the controller of the personal information you give us through this website. Contact hello@braganda.co.uk with any question about it."] },
  { h: "What we collect", p: ["Enquiries: your name, email address, company and what you tell us in a form or email.", "Orders: your name, email address, phone number, business name, website, what you bought, how much you paid and your questionnaire answers.", "Payments: Stripe processes your card. We receive confirmation of payment, never your full card number.", "Website use: we use Google Tag Manager and Google Analytics to understand how the site is used and which campaigns bring visitors."] },
  { h: "Why we use it", p: ["To answer enquiries and carry out your order (contract, or steps before a contract).", "To keep financial records (legal obligation).", "To keep the website secure and run our business (legitimate interests).", "To measure website use (consent, where the law requires it)."] },
  { h: "Who processes it for us", p: ["Stripe (payments), Supabase (order records), Google (enquiry records and analytics), Resend (email) and Vercel (website hosting). We may also use our own automation software to manage orders.", "Some of these companies process data outside the UK, using safeguards recognised by UK law. We don't sell your personal information."] },
  { h: "How long we keep it", p: ["We keep order and payment records for six years for tax purposes. We keep enquiries only as long as we need them to respond and follow up."] },
  { h: "Your rights", p: ["You can ask to see, correct or delete your information, or object to how we use it. Email hello@braganda.co.uk.", "If you are unhappy with our response, you can complain to the Information Commissioner's Office at ico.org.uk."] },
];

export default function PrivacyPage() {
  return <Legal title="Privacy policy" updated="January 2027" sections={sections} />;
}
