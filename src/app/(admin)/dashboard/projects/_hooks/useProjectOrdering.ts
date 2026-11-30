"use client";

import { Dispatch, SetStateAction, useState } from "react";
import { saveDashboardProjectOrder } from "../_services/projectApi";
import type { DashboardProject } from "../_types";

type UseProjectOrderingProps = {
  projects: DashboardProject[];
  setProjects: Dispatch<SetStateAction<DashboardProject[]>>;
  setMessage: Dispatch<SetStateAction<string>>;
};

export function useProjectOrdering({
  projects,
  setProjects,
  setMessage,
}: UseProjectOrderingProps) {
  const [savingOrder, setSavingOrder] = useState(false);
  const [draggedId, setDraggedId] = useState<string | null>(null);

  function reorderProjects(fromIndex: number, toIndex: number) {
    if (
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= projects.length ||
      toIndex >= projects.length ||
      fromIndex === toIndex
    ) {
      return;
    }

    const nextProjects = [...projects];
    const [movedProject] = nextProjects.splice(fromIndex, 1);
    nextProjects.splice(toIndex, 0, movedProject);
    setProjects(nextProjects.map((project, order) => ({ ...project, order })));
  }

  function moveProject(index: number, direction: -1 | 1) {
    reorderProjects(index, index + direction);
  }

  function dropProject(targetId: string) {
    if (!draggedId || draggedId === targetId) return;
    const fromIndex = projects.findIndex(
      (project) => project._id === draggedId,
    );
    const toIndex = projects.findIndex((project) => project._id === targetId);
    reorderProjects(fromIndex, toIndex);
    setDraggedId(null);
  }

  async function saveOrder() {
    const ids = projects
      .map((project) => project._id)
      .filter((id): id is string => Boolean(id));
    if (ids.length !== projects.length) {
      setMessage("Save each new project before changing its order.");
      return;
    }

    setSavingOrder(true);
    setMessage("");
    try {
      await saveDashboardProjectOrder(ids);
      setMessage("Project order saved to MongoDB.");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to save project order.",
      );
    } finally {
      setSavingOrder(false);
    }
  }

  return {
    savingOrder,
    setDraggedId,
    moveProject,
    dropProject,
    saveOrder,
  };
}
