
import { getTimelineEvent } from "@/lib/DATA/getPortfolioData";
import { notFound } from "next/navigation";
import "./timeline-detail.scss";
import TimelineDocumentation from "@/components/documentation/TimelineDocumentation";
import BackButton from "@/components/BackButton";
interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function TimelineDetailPage({
  params,
}: PageProps) {
  const { slug } = await params;

  const event = await getTimelineEvent(slug);

  if (!event) {
    notFound();
  }

  return (
    <main className="timeline-detail">
      <div className="timeline-detail__container">

        <BackButton
  label="← Back to Timeline"
  fallback="/"
  className="timeline-detail__back"
/>

        <header className="timeline-detail__header">
          <span className="timeline-detail__category">
            {event.category}
          </span>

          <h1>{event.title}</h1>

          {event.subtitle && <h2>{event.subtitle}</h2>}

          <div className="timeline-detail__meta">
            <span>{event.year}</span>
            {event.date && <span>{event.date}</span>}
          </div>
        </header>

        {event.coverImage && (
          <div className="timeline-detail__cover">
            <img src={event.coverImage} alt={event.title} />
          </div>
        )}

        <section className="timeline-detail__description">
          <span>THE EXPERIENCE</span>
          <p>{event.shortDescription}</p>
        </section>

        {event.gallery?.length > 0 && (
          <section className="timeline-detail__gallery">
            <h2>Gallery</h2>

            <div className="timeline-detail__gallery-grid">
              {event.gallery.map((image: string, index: number) => (
                <div
                  className="timeline-detail__gallery-item"
                  key={`${image}-${index}`}
                >
                  <img
                    src={image}
                    alt={`${event.title} - Image ${index + 1}`}
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Documentation OUTSIDE the gallery */}
        {event.docxUrl && (
          <TimelineDocumentation docxUrl={event.docxUrl} />
        )}

      </div>
    </main>
  );
}
