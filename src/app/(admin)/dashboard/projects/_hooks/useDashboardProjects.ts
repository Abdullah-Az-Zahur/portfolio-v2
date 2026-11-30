"use client";

import { useEffect, useMemo, useState } from "react";
import { getProjectSkillOptions } from "@/shared/data/projectSkills";
import { useDashboardProjectActions } from "./useDashboardProjectActions";
import { useProjectOrdering } from "./useProjectOrdering";
import { fetchDashboardProjects } from "../_services/projectApi";
import { DashboardProject, emptyProject } from "../_types";

export function useDashboardProjects() {
  const [projects, setProjects] = useState<DashboardProject[]>([]);
  const [selected, setSelected] = useState<DashboardProject>(emptyProject);
  const [message, setMessage] = useState("");

  const projectActions = useDashboardProjectActions({
    projects,
    selected,
    setProjects,
    setSelected,
    setMessage,
  });
  const { savingOrder, setDraggedId, moveProject, dropProject, saveOrder } =
    useProjectOrdering({ projects, setProjects, setMessage });

  useEffect(() => {
    const controller = new AbortController();

    fetchDashboardProjects(controller.signal)
      .then((loadedProjects) => {
        if (controller.signal.aborted) return;
        setProjects(loadedProjects);
        setSelected(loadedProjects[0] ?? emptyProject);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setMessage(
          error instanceof Error
            ? error.message
            : "Unable to reach the projects API.",
        );
      });

    return () => controller.abort();
  }, []);

  const projectSkills = useMemo(() => {
    const availableSkills = Array.from(
      new Set(projects.flatMap((project) => project.skills)),
    ).sort();
    return getProjectSkillOptions(availableSkills);
  }, [projects]);

  return {
    projects,
    selected,
    setSelected,
    message,
    savingOrder,
    projectSkills,
    ...projectActions,
    moveProject,
    dropProject,
    saveOrder,
    setDraggedId,
  };
}
