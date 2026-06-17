export interface CyberpunkTimelineItem {
  title: string;
  subtitle?: string;
  meta?: string;
  body?: string;
  details?: string[];
}

export default function CyberpunkTimeline({ items }: { items: CyberpunkTimelineItem[] }) {
  return (
    <ol className="c-timeline">
      {items.map((item) => (
        <li key={`${item.title}-${item.meta ?? item.subtitle ?? ""}`} className="c-timeline__item">
          <div className="c-timeline__marker" aria-hidden="true">
            <span className="c-timeline__dot" />
            <span className="c-timeline__line" />
          </div>
          <article className="c-timeline__panel">
            <div className="c-timeline__header">
              <div>
                <h3 className="c-timeline__title">{item.title}</h3>
                {item.subtitle ? <p className="c-timeline__subtitle">{item.subtitle}</p> : null}
              </div>
              {item.meta ? <span className="c-timeline__meta">{item.meta}</span> : null}
            </div>
            {item.body ? <p className="c-timeline__body">{item.body}</p> : null}
            {item.details?.length ? (
              <ul className="c-timeline__list">
                {item.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            ) : null}
          </article>
        </li>
      ))}
    </ol>
  );
}
