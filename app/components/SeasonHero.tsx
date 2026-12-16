type SeasonHeroProps = {
  eyebrow: string;
  title: string;
  status?: string;
};

const SeasonHero = ({ eyebrow, title, status }: SeasonHeroProps) => {
  return (
    <section className="w-full bg-(image:--sb-grad-header) px-6 py-10 text-center">
      <p className="font-display text-sm font-black uppercase italic tracking-wider text-sb-yellow">
        {eyebrow}
      </p>
      <h1 className="font-display text-4xl font-black uppercase italic text-white md:text-5xl">
        {title}
      </h1>
      {status && (
        <p className="mt-3 inline-block rounded-sb-pill bg-white/15 px-3.5 py-1.5 text-[13px] font-medium text-white">
          {status}
        </p>
      )}
    </section>
  );
};

export default SeasonHero;
