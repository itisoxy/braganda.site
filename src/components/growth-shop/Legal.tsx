export default function Legal({ title, updated, sections }: { title: string; updated: string; sections: { h: string; p: string[] }[] }) {
  return (
    <section className="pt-28 md:pt-36 pb-24 px-6 bg-white">
      <div className="max-w-[760px] mx-auto">
        <h1 className="font-heading font-bold text-[clamp(40px,9vw,72px)] leading-[0.98] tracking-[-0.04em] text-[#1B1B1B]">{title}</h1>
        <p className="font-body text-base text-[#5E5E5E] mt-6">Last updated: {updated}</p>
        {sections.map((s) => (
          <div key={s.h} className="mt-12">
            <h2 className="font-heading font-bold text-2xl text-[#1B1B1B] mb-4">{s.h}</h2>
            {s.p.map((x) => <p key={x} className="font-body text-base text-[#3D3D3D] leading-relaxed mb-4">{x}</p>)}
          </div>
        ))}
      </div>
    </section>
  );
}
