import { ArrowUpRight, GraduationCap, MapPin } from 'lucide-react';

export default function Timeline({ experience, education }) {
  const journey = [...experience].sort((left, right) =>
    Number(right.end === null) - Number(left.end === null)
    || (right.end ?? '').localeCompare(left.end ?? '')
    || right.start.localeCompare(left.start),
  );
  return (
    <div className="timeline">
      <ol className="career-journey" aria-label="Career journey, most recent role first">
        {journey.map(({ organization, role, dates, place, detail, start, end }) => {
          const current = end === null;
          return (
            <li className="journey-stop" data-current={current || undefined} data-appear="journey" key={organization} id={current ? 'current-role' : undefined}>
              <span className="journey-marker" aria-hidden="true"><span /></span>
              <div className="journey-waypoint">
                <span>{start.slice(0, 4)}</span>
                <p><MapPin size={14} aria-hidden="true" />{place}</p>
              </div>
              <article className="journey-story">
                <p className="journey-dates">{dates}{current && <span>Current role</span>}</p>
                <h3>{organization}</h3>
                <p className="journey-role">{role}</p>
                <p className="journey-detail">{detail}</p>
                {current && <a href="#now">What I’m working on <ArrowUpRight size={15} aria-hidden="true" /></a>}
              </article>
            </li>
          );
        })}
      </ol>
      <div id="education" className="career-education" data-appear>
        <div><GraduationCap size={22} aria-hidden="true" /><h3>Education</h3></div>
        <ul>{education.map(({ organization, role, dates, detail }) => (
          <li key={role}><div><strong>{role}</strong><p>{organization} · {detail}</p></div><span className="education-dates">{dates}</span></li>
        ))}</ul>
      </div>
    </div>
  );
}
