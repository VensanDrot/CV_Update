import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Code2, DatabaseBackup, Server, Terminal } from 'lucide-react';

import { sreToolNotes } from '../cv.js';

const routeLabels = { code: 'Code', server: 'Server build', os: 'Linux setup', backup: 'Backup & recovery' };
const icons = { code: Code2, server: Server, os: Terminal, backup: DatabaseBackup };

function useSkillDrag(mapRef) {
  useEffect(() => {
    const map = mapRef.current;
    const tether = map.querySelector('.skill-tether line');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let drag;
    let frame = 0;
    let suppressClick = false;

    function paint({ button, anchor, home }, x, y) {
      const bounds = map.getBoundingClientRect();
      const origin = anchor.getBoundingClientRect();
      button.style.translate = `${x}px ${y}px`;
      tether.setAttribute('x1', origin.left - bounds.left + origin.width / 2);
      tether.setAttribute('y1', origin.top - bounds.top + origin.height / 2);
      tether.setAttribute('x2', home.left - bounds.left + home.width / 2 + x);
      tether.setAttribute('y2', home.top - bounds.top + home.height / 2 + y);
    }

    function clear() {
      cancelAnimationFrame(frame);
      if (drag) {
        drag.button.style.removeProperty('translate');
        drag.button.removeAttribute('data-dragging');
      }
      tether.removeAttribute('data-visible');
      drag = undefined;
    }

    function start(event) {
      const button = event.target.closest('[data-skill-button]');
      if (!button || event.button !== 0 || (drag && !drag.returning)) return;
      clear();
      suppressClick = false;
      drag = {
        button,
        anchor: button.closest('.skill-stage').querySelector('.skill-stage-icon'),
        home: button.getBoundingClientRect(),
        pointer: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        x: 0,
        y: 0,
        moved: false,
      };
      button.setPointerCapture(event.pointerId);
    }

    function move(event) {
      if (drag?.pointer !== event.pointerId || drag.returning) return;
      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;
      if (!drag.moved && Math.hypot(dx, dy) < 6) return;
      const bounds = map.parentElement.getBoundingClientRect();
      drag.moved = true;
      drag.button.dataset.dragging = '';
      tether.dataset.visible = '';
      drag.x = Math.min(bounds.right - drag.home.right - 5, Math.max(bounds.left - drag.home.left + 5, dx));
      drag.y = Math.min(bounds.bottom - drag.home.bottom - 5, Math.max(bounds.top - drag.home.top + 5, dy));
      paint(drag, drag.x, drag.y);
    }

    function end(event) {
      if (drag?.pointer !== event.pointerId || drag.returning) return;
      if (!drag.moved) {
        clear();
        return;
      }
      suppressClick = event.type === 'pointerup';
      if (reduced.matches) {
        clear();
        return;
      }
      drag.returning = true;
      const start = performance.now();
      function returnHome(time) {
        const progress = Math.min(1, (time - start) / 440);
        if (progress === 1) {
          clear();
          return;
        }
        const remaining = (1 - progress) ** 3;
        paint(drag, drag.x * remaining, drag.y * remaining);
        frame = requestAnimationFrame(returnHome);
      }
      frame = requestAnimationFrame(returnHome);
    }

    function preventDragClick(event) {
      if (!suppressClick || event.detail === 0) return;
      suppressClick = false;
      event.stopPropagation();
      event.preventDefault();
    }

    const listeners = [
      ['pointerdown', start], ['pointermove', move], ['pointerup', end],
      ['pointercancel', end], ['lostpointercapture', end],
    ];
    for (const [type, handler] of listeners) map.addEventListener(type, handler);
    map.addEventListener('click', preventDragClick, true);
    map.dataset.draggable = '';
    return () => {
      clear();
      delete map.dataset.draggable;
      for (const [type, handler] of listeners) map.removeEventListener(type, handler);
      map.removeEventListener('click', preventDragClick, true);
    };
  }, [mapRef]);
}

export default function SkillConstellation({ workflow, projects, repositories, githubUrl, currentRole }) {
  const [selected, setSelected] = useState(workflow.find(({ id }) => id === 'os').tools[1]);
  const mapRef = useRef(null);
  useSkillDrag(mapRef);
  const activeStage = workflow.find(({ tools }) => tools.includes(selected));
  const relatedLinks = [
    ...projects.map(({ id, title, stack }) => ({ title, stack, url: `/projects/${id}/` })),
    ...repositories.map(({ name, title, stack }) => ({ title, stack, url: `${githubUrl}/${name}` })),
  ].filter(({ stack }) => stack.includes(selected));

  const ActiveIcon = icons[activeStage.id];

  return (
    <div className="skill-workspace">
      <div className="skill-index">
        <div className="skill-role">
          <span>{currentRole.role}</span>
          <a href="#now">{currentRole.organization} <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
        <div className="skill-route">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M24 22H69Q76 22 76 34V58Q76 70 69 70H24" />
            <path className="skill-route-arrows" d="m48 19 3 3-3 3m25 20 3 4 3-4m-27 22-3 3 3 3" />
          </svg>
          <ol aria-label="Workflow stages">
            {workflow.map(({ id, name, tools, color }) => {
              const Icon = icons[id];
              return (
                <li key={id} data-stop={id} style={{ '--stop-color': color }}>
                  <button type="button" aria-label={name} aria-pressed={id === activeStage.id} aria-controls="skill-stage-panel"
                    onClick={() => {
                      if (id !== activeStage.id) setSelected(tools.find((tool) => sreToolNotes[tool]) ?? tools[0]);
                    }}>
                    <span className="skill-route-icon"><Icon size={23} strokeWidth={1.6} aria-hidden="true" /></span>
                    <span className="skill-route-label">{routeLabels[id]}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
      <div className="skill-stage" id="skill-stage-panel" style={{ '--stage-accent': activeStage.color }}>
        <div className="skill-stage-heading">
          <span className="skill-stage-icon"><ActiveIcon size={24} strokeWidth={1.7} aria-hidden="true" /></span>
          <div>
            <h3>{routeLabels[activeStage.id]}</h3>
            <p>{activeStage.detail}</p>
          </div>
        </div>
        <div className="skill-board" ref={mapRef}>
          <svg className="skill-tether" aria-hidden="true"><line /></svg>
          <ul className="skill-tools" aria-label={activeStage.name + ' tools'}>
            {activeStage.tools.map((skill) => (
              <li key={skill}>
                <button type="button" data-skill-button aria-pressed={selected === skill} onClick={() => setSelected(skill)}>
                  {skill}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <aside className="skill-inspector" aria-label="Selected skill">
          <div aria-live="polite" aria-atomic="true">
            <p className="skill-inspector-label">{activeStage.id === 'code' ? 'Software development' : 'SRE / Linux engineering'}</p>
            <h4>{selected}</h4>
            <p>{relatedLinks.length ? 'Projects and repositories where I’ve used it.' : sreToolNotes[selected] ?? (activeStage.id === 'code' ? 'Part of my application development stack.' : 'Part of my infrastructure toolkit.')}</p>
          </div>
          {relatedLinks.length > 0 && (
            <ul>{relatedLinks.map(({ url, title }) => (
              <li key={url}><a href={url}>{title}<ArrowUpRight size={15} aria-hidden="true" /></a></li>
            ))}</ul>
          )}
        </aside>
      </div>
    </div>
  );
}
