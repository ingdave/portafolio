import { useState } from 'react';
import { SkillPanel } from '../skills/SkillPanel.tsx';
import { TechModal } from '../skills/TechModal.tsx';
import { SECTION_ID } from '../../content/navigation.ts';
import { SKILL_CATEGORIES, type TechId } from '../../content/skills.ts';

const TITLE_ID = `${SECTION_ID.skills}-titulo`;

export function SkillsSection() {
  const [selected, setSelected] = useState<TechId | null>(null);

  return (
    <section id={SECTION_ID.skills} aria-labelledby={TITLE_ID} className="section-pad">
      <div className="page-width">
        <h2 id={TITLE_ID} className="section-head type-label" data-reveal>
          Habilidades
        </h2>
        <div className="skill-grid">
          {SKILL_CATEGORIES.map((category, index) => (
            <SkillPanel key={category.id} category={category} index={index} onSelect={setSelected} />
          ))}
        </div>
      </div>

      <TechModal techId={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
