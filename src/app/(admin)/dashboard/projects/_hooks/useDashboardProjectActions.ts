"use client";

import type { Dispatch, FormEvent, SetStateAction } from "react";
import { useState } from "react";
import {
  deleteDashboardProject,
  saveDashboardProject,
  uploadDashboardProjectImage,
} from "../_services/projectApi";
import { DashboardProject, emptyProject, ProjectField } from "../_types";

type UseDashboardProjectActionsProps = {
  projects: DashboardProject[];
  selected: DashboardProject;
  setProjects: Dispatch<SetStateAction<DashboardProject[]>>;
  setSelected: Dispatch<SetStateAction<DashboardProject>>;
  setMessage: Dispatch<SetStateAction<string>>;
};

export function useDashboardProjectActions({
  projects,
  selected,
  setProjects,
  setSelected,
  setMessage,
}: UseDashboardProjectActionsProps) {
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  function changeField(field: ProjectField, value: string) {
    setSelected((current) => ({
      ...current,
      [field]: field === "order" ? Number(value) : value,
    }));
  }

  function toggleSkill(skill: string) {
    setSelected((current) => ({
      ...current,
      skills: current.skills.includes(skill)
        ? current.skills.filter((item) => item !== skill)
        : [...current.skills, skill],
    }));
  }

  async function saveProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    const editingId = selected._id;

    try {
      const saved = await saveDashboardProject(
        {
          name: selected.name,
          description: selected.description,
          liveLink: selected.liveLink,
          repoLink: selected.repoLink,
          image: selected.image,
          skills: selected.skills,
          order: selected.order ?? projects.length,
        },
        editingId,
      );

      setProjects((current) =>
        editingId
          ? current.map((project) =>
              project._id === saved._id ? saved : project,
            )
          : [...current, saved],
      );
      setSelected(saved);
      setMessage("Project saved to MongoDB.");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to reach the projects API.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function deleteProject() {
    if (!selected._id || !window.confirm(`Delete ${selected.name}?`)) return;
    setMessage("");

    try {
      await deleteDashboardProject(selected._id);
      const remaining = projects.filter(
        (project) => project._id !== selected._id,
      );
      setProjects(remaining);
      setSelected(remaining[0] ?? emptyProject);
      setMessage("Project deleted.");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to delete this project.",
      );
    }
  }

  async function uploadImage(file: File) {
    setUploading(true);
    setMessage("");

    try {
      const imageUrl = await uploadDashboardProjectImage(file);
      setSelected((current) => ({ ...current, image: imageUrl }));
      setMessage("Image uploaded. Save the project to keep it.");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to reach the image upload service.",
      );
    } finally {
      setUploading(false);
    }
  }

  return {
    saving,
    uploading,
    changeField,
    toggleSkill,
    saveProject,
    deleteProject,
    uploadImage,
  };
}
