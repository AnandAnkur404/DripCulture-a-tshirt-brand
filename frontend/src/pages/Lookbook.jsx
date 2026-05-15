const shots = [
  { url: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1200&q=85", span: "col-span-2 row-span-2", label: "01 / STREET" },
  { url: "https://images.unsplash.com/photo-1721637635502-b0abaaa75edb?w=900&q=85", span: "col-span-1 row-span-1", label: "02" },
  { url: "https://images.unsplash.com/photo-1590330297626-d7aff25a0431?w=900&q=85", span: "col-span-1 row-span-1", label: "03" },
  { url: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=900&q=85", span: "col-span-1 row-span-2", label: "04" },
  { url: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=900&q=85", span: "col-span-2 row-span-1", label: "05 / EDITORIAL" },
  { url: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=900&q=85", span: "col-span-1 row-span-1", label: "06" },
  { url: "https://images.unsplash.com/photo-1622445275576-721325763afe?w=900&q=85", span: "col-span-2 row-span-1", label: "07 / NIGHT" },
  { url: "https://images.unsplash.com/photo-1554568218-0f1715e72254?w=900&q=85", span: "col-span-1 row-span-1", label: "08" },
];

export default function Lookbook() {
  return (
    <div data-testid="lookbook-page">
      <section className="border-b border-white/15">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#FF2A00] mb-4">⬤ LOOKBOOK / DROP 01</p>
          <h1 className="font-display text-7xl sm:text-8xl lg:text-9xl leading-[0.85]">SHOT ON<br/>THE STREETS.</h1>
          <p className="text-white/60 mt-8 max-w-xl leading-relaxed">
            Photographed in Tokyo, Berlin and Mumbai. Worn by the kids who don't ask for permission.
          </p>
        </div>
      </section>

      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-10">
        <div className="grid grid-cols-3 gap-3 lg:gap-4 auto-rows-[26vh]">
          {shots.map((s, i) => (
            <div key={i} className={`${s.span} relative overflow-hidden border border-white/10 group`} data-testid={`lookbook-shot-${i}`}>
              <img src={s.url} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105 grayscale group-hover:grayscale-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent" />
              <p className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-widest text-white/80">{s.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
