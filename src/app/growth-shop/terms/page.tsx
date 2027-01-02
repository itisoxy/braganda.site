import type { Metadata } from "next";
import Legal from "@/components/growth-shop/Legal";
import { SITE_URL } from "@/lib/growth-shop/catalog";

export const metadata: Metadata = {
  title: "Growth Shop Terms and Refunds | Braganda",
  description: "How ordering, delivery, revisions, payment and refunds work for Braganda Growth Shop services.",
  alternates: { canonical: `${SITE_URL}/growth-shop/terms` },
};

// Update the trader name, address and VAT line if Braganda becomes a limited company or registers for VAT.
const sections = [
  { h: "Who we are", p: ["The Growth Shop is run by Oksana Senior, a sole trader trading as Braganda. Our business address is Unit A, 82 James Carter Road, Mildenhall, Bury St Edmunds, IP28 7DE. You can contact us at hello@braganda.co.uk.", "Growth Shop services are for businesses, including sole traders. By ordering, you confirm that you are buying for your business."] },
  { h: "What you are buying", p: ["Each service page lists what is included, what isn't and the price. That page, as it was when you ordered, is the scope of your order.", "Anything outside the scope is quoted separately, and we only start it once you agree."] },
  { h: "Payment", p: ["Prices are in pounds sterling. Braganda is not VAT registered, so no VAT is charged. Payments are processed by Stripe. We never see or store your full card details.", "Services priced at £250 and bundles are paid in full when you order. For the Business Website Launch, you pay £500 when you order and we invoice £500 when the website is complete. The website goes live, and ownership passes to you, once the final invoice is paid."] },
  { h: "Delivery", p: ["Delivery times are in working days (Monday to Friday, excluding public holidays in England). They start when we have your completed questionnaire and any files or website access we asked for.", "If we are waiting for something from you, the delivery time pauses until we have it."] },
  { h: "Your part", p: ["Please give accurate information and make sure you have the right to use any text, logos and images you send. You are responsible for checking the finished work before it is published.", "Never send us passwords. We will explain how to invite us to your website or accounts."] },
  { h: "Advertising services", p: ["Our price for an ads launch is a setup fee. It doesn't include your advertising budget, which you pay directly to Google or Meta, or ongoing management.", "The ad account belongs to you. You are responsible for its budget and for making sure your claims are accurate. Google and Meta decide whether to approve ads, and their review time isn't part of our delivery time."] },
  { h: "Your customers' data", p: ["Some services involve personal data about your customers or enquirers. You are the controller of that data and we are your processor. We use it only to deliver your order, on your instructions, and for no longer than the order needs.", "We keep it confidential and secure, tell you without undue delay about any breach, help you respond to people's requests about their data and show you how we meet these duties if you ask. We only use other processors you have agreed to, such as your own email tool, under equivalent terms. When the order ends, we stop using our access and delete any copies.", "You confirm that you are allowed to contact the people we email for you."] },
  { h: "Revisions", p: ["Where a service includes one revision, you send one list of changes within the original scope and we make them. Further changes are quoted separately."] },
  { h: "Results", p: ["We do the work described with reasonable care and skill. We can't guarantee search rankings, mentions by AI assistants, traffic, enquiries or sales, because these depend on things outside our control."] },
  { h: "Cancellations and refunds", p: ["If you cancel before we start work, we refund you in full. We start work after we receive your questionnaire.", "If you cancel after we have started, we refund the part of the work we haven't done.", "If we don't deliver what the service page describes, tell us and we will put it right. If we can't, we refund you for that part. Email hello@braganda.co.uk to cancel or ask for a refund."] },
  { h: "Liability", p: ["Nothing in these terms limits liability that can't be limited by law, or affects any rights you have by law. Otherwise, our total liability for an order is limited to the price you paid for it, and we are not responsible for lost profits or indirect losses."] },
  { h: "Law", p: ["These terms are governed by the law of England and Wales."] },
];

export default function TermsPage() {
  return <Legal title="Terms and refunds" updated="January 2027" sections={sections} />;
}
