import { ChevronDown, GraduationCap, MapPin } from 'lucide-react';

export default function Timeline({ experience, education }) {
  return (
    <div className="timeline">
      <ol className="route" aria-label="Employment history, most recent first">
        {experience.map(({ organization, role, dates, place, detail }, index) => (
          <li className="route-stop" data-appear="stop" key={organization}>
            <div className="entry-meta">
              <span className="entry-dates">{dates}</span>
              <span className="entry-place"><MapPin size={14} aria-hidden="true" />{place}</span>
            </div>
            <span className="route-marker" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <details open={index === 0 || undefined}>
              <summary>
                <span className="entry-title"><strong>{organization}</strong><span>{role}</span></span>
                <ChevronDown className="entry-chevron" size={19} aria-hidden="true" />
              </summary>
              <div className="entry-detail"><p>{detail}</p></div>
            </details>
          </li>
        ))}
      </ol>
      <div id="education" className="route-education" data-appear>
        <h3>Education</h3>
        {education.map(({ organization, role, dates, detail }) => (
          <article className="education" key={role}>
            <GraduationCap size={24} aria-hidden="true" />
            <div><strong>{organization}</strong><p>{role} · {detail}</p></div>
            <span>{dates}</span>
          </article>
        ))}
      </div>
    </div>
  );
}
