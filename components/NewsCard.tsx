import type { NewsItem } from "@/content/news";

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function NewsCard({ item, compact = false }: { item: NewsItem; compact?: boolean }) {
  const images = item.images ?? [];
  const cover = images.find((image) => image.src === item.coverSrc) ?? images[0];
  const galleryLayout =
    images.length === 3 && images[0].height > images[0].width
      ? " portrait-first"
      : images.length === 2 && images[1].height > images[1].width
        ? " portrait-last"
        : "";
  const hasImages = images.length > 0;

  return (
    <article className={`news-card${compact ? " is-compact" : ""}${hasImages ? " has-image" : ""}`}>
      {!compact && hasImages ? (
        <div className="news-card-cover" aria-hidden="true">
          <img
            src={cover.src}
            alt=""
            width={cover.width}
            height={cover.height}
          />
        </div>
      ) : null}
      <div className="news-meta">
        <span className="news-type">{item.type}</span>
        <time dateTime={item.date}>{dateFormatter.format(new Date(`${item.date}T00:00:00Z`))}</time>
      </div>
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      {item.highlights && (
        <>
          <p style={{ marginTop: "1em" }}>{item.intro}</p>
          <ul style={{ paddingLeft: "1.25rem", color: "var(--muted)" }}>
            {item.highlights.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </>
      )}
      {item.closing && <p style={{ marginTop: "1em" }}>{item.closing}</p>}
      {item.links.length === 1 && item.links[0].href === "/#join" ? (
        <p style={{ marginTop: "1em" }}>Head over to our <a href={item.links[0].href}><strong><u>{item.links[0].label}</u></strong></a> section for application details.</p>
      ) : item.links.length > 0 ? (
        <div className="inline-links">
          {item.links.map((link) => (
            <a key={link.href} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noreferrer" : undefined}>
              {link.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      ) : null}
      {compact && hasImages ? (
        <div className={`news-gallery${galleryLayout}`} role="group" aria-label={`Photographs from ${item.title}`}>
          {images.map((image) => (
            <figure key={image.src}>
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
              />
              {image.caption ? <figcaption>{image.caption}</figcaption> : null}
            </figure>
          ))}
        </div>
      ) : null}
    </article>
  );
}
