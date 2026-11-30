import type { ProjectSkillOption } from "../../_types";

type ProjectSkillSelectorProps = {
  selectedSkills: string[];
  skills: ProjectSkillOption[];
  onToggle: (skill: string) => void;
};

export default function ProjectSkillSelector({
  selectedSkills,
  skills,
  onToggle,
}: ProjectSkillSelectorProps) {
  return (
    <fieldset className="space-y-2 text-sm text-slate-300">
      <legend>Skills</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {skills.map((skill) => {
          const SkillIcon = skill.icon;
          return (
            <label
              key={skill.value}
              className="flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-[#0b1728] px-3 py-2 hover:border-cyan-400/40"
            >
              <input
                type="checkbox"
                checked={selectedSkills.includes(skill.value)}
                onChange={() => onToggle(skill.value)}
              />
              <SkillIcon className={skill.color} aria-hidden="true" />
              <span>{skill.label}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
