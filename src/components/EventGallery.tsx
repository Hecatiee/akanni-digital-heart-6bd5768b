import { useState } from "react";
import { ImagePlus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Reveal from "@/components/Reveal";
import prajaktaPhoto1 from "@/assets/prajakta-01.webp.asset.json";
import prajaktaPhoto2 from "@/assets/prajakta-02.webp.asset.json";
import prajaktaPhoto3 from "@/assets/prajakta-03.webp.asset.json";
import networkingPhoto1 from "@/assets/bombay-networking-01.webp.asset.json";
import networkingPhoto2 from "@/assets/bombay-networking-02.webp.asset.json";
import networkingPhoto3 from "@/assets/bombay-networking-03.webp.asset.json";
import networkingPhoto4 from "@/assets/bombay-networking-04.webp.asset.json";
import womensDayPhoto1 from "@/assets/womens-day-01.webp.asset.json";
import womensDayPhoto2 from "@/assets/womens-day-02.webp.asset.json";
import womensDayPhoto3 from "@/assets/womens-day-03.webp.asset.json";

type FeaturedPhoto = {
  src: string;
  alt: string;
};

type FeaturedStoryData = {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  photos?: FeaturedPhoto[];
};

const stories: FeaturedStoryData[] = [
  {
    id: "prajakta-koli",
    category: "A moment to remember",
    title: "A Dream Come True! Meeting My Inspiration 📖",
    excerpt:
      "A surreal moment at Prajakta Koli’s book signing in Pune, meeting an idol and bringing home a signed copy.",
    paragraphs: [
      "As an entrepreneur, I meet many incredible people, but this time, it was truly special! I recently had the unforgettable opportunity to meet Prajakta Koli, my favorite person, my idol, my inspiration. 💫",
      "From being a content creator to an actor and now an author, she continues to inspire with her journey. Meeting her at her book signing ceremony in Pune was a surreal moment, getting to greet her, have a conversation, and even get my copy signed!",
      "Some moments stay with you forever, and this was one of them. Grateful for the experience and the inspiration she brings to so many! ❤️",
    ],
    photos: [
      { src: prajaktaPhoto1.url, alt: "A book signing in Pune with Prajakta Koli" },
      { src: prajaktaPhoto2.url, alt: "A conversation with Prajakta Koli at the book signing" },
      { src: prajaktaPhoto3.url, alt: "A signed copy of Prajakta Koli’s book" },
    ],
  },
  {
    id: "bombay-networking-circle",
    category: "Networking and personal growth",
    title: "Where Real Growth Begins",
    excerpt:
      "A learning-rich gathering with Bombay Networking Circle and Beep App, full of thoughtful conversations about personal branding and growth.",
    paragraphs: [
      "Friends, do you know where real growth actually begins?",
      "Recently, I got the opportunity to be a part of an insightful event hosted by Bombay Networking Circle, in collaboration with Beep App hq as the event sponsor, and it truly turned out to be a learning-rich experience.",
      "The event featured four powerful speakers, each sharing life-changing perspectives on working through challenges, overcoming objectives, and understanding why personal branding is not optional but essential in today’s world, not just for individuals, but for brands as well. Also, special thanks to my problem solver Ritika Saraswat Maam. I’m so following the solution I got after meeting you.",
      "Being a part of DreamSVin Consultancy, Your Partners in Execution, and under the mentorship of Isha Ostwal Maam, I had the chance to actively participate and present my thought process in front of experienced mentors. Moments like these help sharpen clarity, confidence, and vision.",
      "As a Founder and director representing Akanni, this experience reinforced why events, conversations, and human connections matter, not only for learning but also for building communities and meaningful collaborations.",
      "Looking forward to many more such events, engagements, and opportunities to contribute, learn, and grow. 🌱",
      "If you’re planning impactful events or meaningful collaborations, this is exactly the space where Àkanní thrives.",
    ],
    photos: [
      { src: networkingPhoto1.url, alt: "Meeting a fellow attendee at the networking event" },
      { src: networkingPhoto2.url, alt: "Speakers and guests sharing ideas at the event" },
      { src: networkingPhoto3.url, alt: "A group photo with event speakers and attendees" },
      { src: networkingPhoto4.url, alt: "Bombay Networking Circle’s Own Your Path India Tour in Pune" },
    ],
  },
  {
    id: "womens-day-at-greens",
    category: "Community and celebration",
    title: "A Meaningful Women’s Day at Greens",
    excerpt:
      "A reflection on the people, planning, and shared celebration behind a special International Women’s Day gathering.",
    paragraphs: [
      "Not every day looks the same when you're building something.",
      "Some days you're meeting new people. Some days you're at a different venue. Some days you're planning something completely new.",
      "From the outside, it might look simple, just another meeting, another event, another post.",
      "But from the management perspective, every day brings different responsibilities. Different people. Different conversations. Different expectations. And every experience adds something new.",
      "Recently, even though we’re now moving past International Women’s Day, I wanted to reflect on a special moment we had at Greens.",
      "We worked closely with our client, a passionate marathon runner who has been consistently participating for the last couple of years, to design something meaningful for 8th March.",
      "The idea was simple: create a space where corporate women and women from different communities could come together and celebrate themselves.",
      "The event became more than just a celebration. It reminded us that Women's Day isn't just about one event or one day. It's about recognizing effort, resilience, and the journeys women carry every single day.",
      "For me, being part of this moment was not just about management or execution. It was about witnessing what celebration actually means. And sometimes, that's the most valuable takeaway.",
    ],
    photos: [
      { src: womensDayPhoto1.url, alt: "A moment with a guest at the Greens celebration" },
      { src: womensDayPhoto2.url, alt: "Behind the scenes at the Greens event" },
      { src: womensDayPhoto3.url, alt: "A woman receiving recognition at the event" },
    ],
  },
  {
    id: "growing-together",
    category: "Community and connection",
    title: "Growing Together, One Connection at a Time! 🌟",
    excerpt:
      "A reflection on the relationships, unexpected opportunities, and people shaping the journey at Àkanní.",
    paragraphs: [
      "Every day brings new lessons, and one that has stood out in my journey is this: Networking is not just about work; it’s about relationships. Staying connected, even without an immediate agenda, can open doors you never imagined.",
      "At Akanni, we're not just growing as a company, we're also building sustainable futures and brewing something exciting with our new project. But what makes this journey truly special are the incredible people we meet along the way.",
      "I feel beyond lucky to have crossed paths with the inspiring TEDx speaker, Environmentalist, and also Working for community upliftment, Ms. Nupur Risbood who is now our valued client! 🎤✨ It’s moments like these that remind me how powerful authentic connections can be.",
      "Here’s to growing, learning, and building meaningful relationships that create unexpected opportunities! 🚀",
    ],
  },
];

const FeaturedStory = ({ story }: { story: FeaturedStoryData }) => (
  <Dialog>
    <DialogTrigger asChild>
      <button
        type="button"
        className="group flex h-full w-full flex-col border border-border/60 bg-card/45 text-left transition-colors hover:border-primary/50 hover:bg-card/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {story.photos?.length ? (
          <div className="grid w-full grid-cols-3 gap-px bg-border/50">
            {story.photos.slice(0, 3).map((photo) => (
              <div key={photo.src} className="aspect-[4/3] overflow-hidden bg-muted/50">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 border-b border-border/50 bg-gradient-to-br from-primary/10 via-card to-accent/10 text-center">
            <ImagePlus aria-hidden="true" className="h-7 w-7 text-primary/80" strokeWidth={1.2} />
            <span className="eyebrow">A story in progress</span>
          </div>
        )}

        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <p className="eyebrow">{story.category}</p>
          <h3 className="mt-2 font-display text-2xl leading-tight text-foreground sm:text-3xl">
            {story.title}
          </h3>
          <p className="mt-3 line-clamp-3 flex-1 font-body text-sm leading-relaxed text-muted-foreground">
            {story.excerpt}
          </p>
          <span className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-primary">
            Open story <span aria-hidden="true">↗</span>
          </span>
        </div>
      </button>
    </DialogTrigger>

    <DialogContent className="max-h-[90vh] max-w-5xl overflow-y-auto rounded-none border-border/70 bg-background p-4 sm:p-7">
      <DialogHeader className="pr-8 text-left">
        <p className="eyebrow">{story.category}</p>
        <DialogTitle className="font-display text-3xl leading-tight sm:text-5xl">
          {story.title}
        </DialogTitle>
        <DialogDescription className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {story.excerpt}
        </DialogDescription>
      </DialogHeader>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-8">
        <div className="space-y-4 font-body text-sm leading-relaxed text-foreground/85 sm:text-base">
          {story.paragraphs.map((paragraph, index) => (
            <p key={`${story.id}-paragraph-${index}`}>{paragraph}</p>
          ))}
        </div>

        {story.photos?.length ? (
          <div className="grid grid-cols-2 gap-2 self-start sm:gap-3">
            {story.photos.map((photo) => (
              <figure key={photo.src} className="overflow-hidden border border-border/50 bg-card/50">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="max-h-[55vh] w-full object-contain"
                />
                <figcaption className="border-t border-border/50 px-3 py-2 text-xs leading-relaxed text-muted-foreground">
                  {photo.alt}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="flex min-h-40 items-center justify-center border border-border/50 bg-card/40 px-6 text-center">
            <p className="max-w-xs font-display text-2xl italic text-muted-foreground">
              Photos for this story will be added soon.
            </p>
          </div>
        )}
      </div>
    </DialogContent>
  </Dialog>
);

const EventGallery = () => (
  <section id="featured" className="relative overflow-hidden border-t border-border/40 py-16 sm:py-20 md:py-28">
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <Reveal className="mb-8 space-y-3 text-center sm:mb-10 md:mb-14">
        <p className="eyebrow">The moments we hold close</p>
        <h2 className="font-display text-4xl text-foreground sm:text-5xl md:text-6xl">
          Featured <span className="italic text-primary text-glow">stories</span>
        </h2>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        {stories.map((story) => (
          <FeaturedStory key={story.id} story={story} />
        ))}
      </div>
    </div>
  </section>
);

export default EventGallery;