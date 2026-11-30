"use client";

import ProjectEditor from "./_components/ProjectEditor";
import ProjectList from "./_components/ProjectList";
import ProjectsHeader from "./_components/ProjectsHeader";
import { useDashboardProjects } from "./_hooks/useDashboardProjects";
import { emptyProject } from "./_types";

export default function DashboardProjectsPage() {
  const {
    projects,
    selected,
    setSelected,
    message,
    saving,
    savingOrder,
    uploading,
    projectSkills,
    changeField,
    toggleSkill,
    saveProject,
    deleteProject,
    uploadImage,
    moveProject,
    dropProject,
    saveOrder,
    setDraggedId,
  } = useDashboardProjects();

  return (
    <div className="space-y-6">
      <ProjectsHeader
        projectCount={projects.length}
        onCreate={() =>
          setSelected({ ...emptyProject, order: projects.length })
        }
      />
      <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <ProjectList
          projects={projects}
          selectedId={selected._id}
          savingOrder={savingOrder}
          onSelect={setSelected}
          onMove={moveProject}
          onDragStart={setDraggedId}
          onDrop={dropProject}
          onSaveOrder={() => void saveOrder()}
        />
        <ProjectEditor
          selected={selected}
          projectSkills={projectSkills}
          message={message}
          saving={saving}
          uploading={uploading}
          onFieldChange={changeField}
          onSkillToggle={toggleSkill}
          onSave={saveProject}
          onDelete={() => void deleteProject()}
          onUpload={(file) => void uploadImage(file)}
        />
      </div>
    </div>
  );
}
