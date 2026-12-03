import { Image } from "lucide-react";
import Reveal from "@/components/Reveal";

const gallerySlots = ["01", "02", "03", "04"];

const EventGallery = () => {
  return (
    <section className="relative overflow-hidden border-t border-border/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mb-10 space-y-3 text-center md:mb-14">
          <p className="eyebrow">Behind the moments</p>
          <h2 className="font-display text-4xl text-foreground md:text-6xl">
            Our event <span className="italic text-primary text-glow">gallery</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          {gallerySlots.map((number) => (
            <div
              key={number}
              aria-label={`Event photo ${number}, awaiting upload`}
              className="grid aspect-[4/3] place-content-center gap-3 border border-border/60 bg-card/50 text-center text-muted-foreground"
            >
              <Image aria-hidden="true" className="mx-auto h-6 w-6 text-primary/70" strokeWidth={1.4} />
              <span className="text-xs uppercase tracking-[0.2em]">Event photo {number}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventGallery;