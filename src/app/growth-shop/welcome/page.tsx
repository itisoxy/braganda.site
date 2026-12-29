import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { CONTACT_EMAIL, gbp, getService } from "@/lib/growth-shop/catalog";
import { getDb, getPaidSession, SESSION_COOKIE } from "@/lib/growth-shop/config";
import OnboardingForm from "@/components/growth-shop/OnboardingForm";
import TrackView from "@/components/growth-shop/TrackView";
import { toItem } from "@/components/growth-shop/track";

export const metadata: Metadata = { title: "Your order | Braganda Growth Shop", robots: { index: false, follow: false } };

export default async function WelcomePage() {
  const session = await getPaidSession((await cookies()).get(SESSION_COOKIE)?.value);
  const service = getService(session?.metadata?.service ?? "");
  const h1 = "font-heading font-bold text-[clamp(40px,9vw,72px)] leading-[0.98] tracking-[-0.04em] text-[#1B1B1B] text-balance";

  if (!session || !service) {
    return (
      <section className="pt-36 pb-32 px-6 bg-white">
        <div className="max-w-[760px] mx-auto">
          <h1 className={h1}>We can&apos;t find your order</h1>
          <p className="font-body text-lg text-[#5E5E5E] mt-8 leading-relaxed">
            If you have paid, open the link in your confirmation email. If the email hasn&apos;t arrived,{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#B12500] underline underline-offset-4">email {CONTACT_EMAIL}</a> and we will sort it out.
          </p>
          <Link href="/growth-shop" className="mt-8 inline-block font-heading font-bold text-sm uppercase tracking-[1.4px] text-[#B12500]">Back to the Growth Shop</Link>
        </div>
      </section>
    );
  }

  const { data } = await getDb().from("growth_shop_onboarding").select("stripe_session_id").eq("stripe_session_id", session.id).maybeSingle();
  const paid = (session.amount_total ?? 0) / 100;
  // A stable reference for GA4, which ignores repeats of the same transaction. The session ID itself stays private.
  const transactionId = typeof session.payment_intent === "string" ? session.payment_intent : `gs-${session.created}`;

  return (
    <>
      {/* Only on the first visit, before the questionnaire is sent */}
      {!data && <TrackView event="purchase" data={{ transaction_id: transactionId, value: paid, items: [{ ...toItem(service), price: paid }] }} />}
      <section className="pt-28 md:pt-36 pb-16 px-6 bg-white">
        <div className="max-w-[760px] mx-auto">
          <h1 className={h1}>{data ? "We have your answers." : "Payment received. Now tell us about your business."}</h1>
          <p className="font-body text-lg text-[#5E5E5E] mt-8 leading-relaxed">
            {data
              ? `Your ${service.name} order is with us. We will email you if we need anything else.`
              : `You have ordered the ${service.name} and paid ${gbp(paid)}. These questions take about ten minutes. We have also emailed you a link, in case you want to finish later.`}
          </p>
        </div>
      </section>
      {!data && (
        <section className="pb-24 px-6 bg-white">
          <div className="max-w-[760px] mx-auto border-t-2 border-[#1B1B1B] pt-12">
            <OnboardingForm questions={service.questions} service={service.slug} delivery={`${service.delivery} from when we have everything we need`} />
          </div>
        </section>
      )}
    </>
  );
}
