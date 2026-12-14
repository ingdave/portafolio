import { getTechnology, type SkillCategory, type TechId } from '../../content/skills.ts';

interface SkillPanelProps {
  category: SkillCategory;
  /** Posición de la columna, para su número («01», «02»…). */
  index: number;
  onSelect: (id: TechId) => void;
}

/**
 * Una columna de la sección Habilidades: número, título y las tecnologías por grupos. Cada tecnología es un
 * botón que abre su modal, donde está la descripción. Los marcadores `data-skill-*` los usa `useSkillPanels`.
 */
export function SkillPanel({ category, index, onSelect }: SkillPanelProps) {
  const { title, groups } = category;

  return (
    <article data-skill-panel data-reveal className="skill-panel">
      <p className="skill-number type-label" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </p>
      <h3 className="skill-title type-heading">{title}</h3>
      <div data-skill-body className="skill-body">
        {groups.map((group) => (
          <div key={group.title} className="skill-group">
            <h4 className="type-label">{group.title}</h4>
            <ul className="skill-list">
              {group.techs.map((id) => {
                const tech = getTechnology(id);
                return (
                  <li key={id}>
                    <button
                      type="button"
                      className="tech-row"
                      aria-label={`Más sobre ${tech.modalTitle ?? tech.name}`}
                      onClick={() => onSelect(id)}
                    >
                      <img src={tech.icon} alt="" width={40} height={40} loading="lazy" data-mono={tech.mono} />
                      <span className="tech-name">{tech.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </article>
  );
}
