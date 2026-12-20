
"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./timelineGallery.scss";

gsap.registerPlugin(ScrollTrigger);

interface TimelineEvent {
  id: string;
  slug?: string;
  year: string;
  title: string;
  description: string;
  image: string;
  category?: string;
  order?: number;
}

export default function TimelineGallery() {
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [active, setActive] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  // Fetch timeline events from MongoDB through API
  useEffect(() => {
    const controller = new AbortController();

    async function fetchTimeline() {
      try {
        const response = await fetch("/api/timeline", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch timeline events");
        }

        const data = await response.json();

        setEvents(data.timeline ?? []);
      } catch (err) {
        if (
          err instanceof Error &&
          err.name !== "AbortError"
        ) {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchTimeline();

    return () => controller.abort();
  }, []);

  // Reset active slide when events are loaded
  useEffect(() => {
    setActive(0);
  }, [events.length]);

  // Scroll-based timeline progression
  useEffect(() => {
    const section = sectionRef.current;

    if (!section || events.length <= 1) return;

    const ctx = gsap.context(() => {
      if (window.innerWidth <= 768) return;

      triggerRef.current = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${window.innerHeight * (events.length - 1)}`,
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,

        snap: {
          snapTo: 1 / (events.length - 1),
          duration: 0.35,
          ease: "power1.inOut",
        },

        onUpdate: (self) => {
          const index = Math.round(
            self.progress * (events.length - 1)
          );

          setActive((previous) =>
            previous !== index ? index : previous
          );
        },
      });
    }, section);

    return () => {
      triggerRef.current = null;
      ctx.revert();
    };
  }, [events.length]);

  // Clicking a timeline point
  const handleTimelineClick = (index: number) => {
    const trigger = triggerRef.current;

    if (trigger && window.innerWidth > 768) {
      const progress =
        events.length > 1
          ? index / (events.length - 1)
          : 0;

      const target =
        trigger.start +
        progress * (trigger.end - trigger.start);

      window.scrollTo({
        top: target,
        behavior: "smooth",
      });
    } else {
      setActive(index);
    }
  };

  // Loading state
  if (loading) {
    return (
      <section className="timeline-gallery">
        Loading timeline...
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className="timeline-gallery">
        Error: {error}
      </section>
    );
  }

  if (!events.length) {
    return (
      <section className="timeline-gallery">
        No timeline events available.
      </section>
    );
  }

  const current = events[active];

  return (
    <section
    id="timeline"
      className="timeline-gallery"
      ref={sectionRef}
    >{/* Timeline Heading */}
    <div className="timeline-gallery__heading">
      <h2>My Journey</h2>
    </div>
      <div className="timeline-gallery__outer">
        <div className="timeline-gallery__inner">

          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={active}
              className="timeline-gallery__content"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <motion.div
                className="timeline-gallery__image"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.9,
                  ease: "easeIn",
                }}
              >
               <Link
  href={`/timeline/${current.slug}`}
  className="timeline-gallery__image-link"
>
  <img src={current.image} alt={current.title} />
</Link>
              </motion.div>

              <motion.div
                className="timeline-gallery__info"
                initial={{ opacity: 0, x: 35 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.15,
                }}
              >
                <h2>{current.title}</h2>
                <p>{current.description}</p>
              </motion.div>
            </motion.div>
          </AnimatePresence>

        </div>
      </div>

      {/* Timeline navigation */}
      <div className="timeline-gallery__track">
        <div className="timeline-gallery__line">
          <motion.div
            className="timeline-gallery__progress"
            animate={{
              width: `${
                events.length > 1
                  ? (active / (events.length - 1)) * 100
                  : 0
              }%`,
            }}
            transition={{ duration: 0.45 }}
          />
        </div>

        {events.map((event, index) => (
          <button
            key={event.id || event.slug || index}
            className={`timeline-gallery__point ${
              active === index ? "active" : ""
            }`}
            onClick={() => handleTimelineClick(index)}
            aria-label={`Show ${event.title}, ${event.year}`}
            aria-current={
              active === index ? "step" : undefined
            }
          >
            <span className="timeline-gallery__dot" />

            <span className="timeline-gallery__label">
              {event.year}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
