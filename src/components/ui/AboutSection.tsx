import { PROFILE } from '../../data/profile';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full border-t border-white/[0.07] bg-[#0a0a0b]/85 px-6 py-24 sm:px-8"
    >
      <div className="mx-auto grid w-full max-w-5xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-sm font-medium text-zinc-400">About</h2>
        </div>

        <div className="lg:col-span-8">
          <div className="space-y-4 text-[15px] leading-relaxed text-zinc-300 sm:text-base">
            {PROFILE.aboutParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-12 grid gap-8 border-t border-white/[0.08] pt-8 sm:grid-cols-3">
            {PROFILE.pillars.map((pillar) => (
              <div key={pillar.index}>
                <h3 className="text-sm font-medium text-zinc-100">{pillar.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
