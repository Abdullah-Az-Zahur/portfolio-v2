"use client";

import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  fetchPublicProjects,
  resetFilters,
  selectFilteredProjects,
} from "@/store/features/projects/projectsSlice";
import ProjectCard from "./ProjectCard/ProjectCard";

const ProjectClient = () => {
  const dispatch = useAppDispatch();
  const { allProjects, selectedSkills, status, error } = useAppSelector(
    (state) => state.projects,
  );
  const filteredProjects = useAppSelector((state) =>
    selectFilteredProjects(state.projects),
  );
  const [hasCachedProjects] = useState(() => status === "succeeded");
  const [visibleCount, setVisibleCount] = useState(() =>
    hasCachedProjects ? allProjects.length : 1,
  );
  const projectsToRender = filteredProjects;

  useEffect(() => {
    if (hasCachedProjects) {
      dispatch(resetFilters());
    } else if (status === "idle") {
      dispatch(fetchPublicProjects());
    }
  }, [dispatch, hasCachedProjects, status]);

  useEffect(() => {
    if (
      hasCachedProjects ||
      status !== "succeeded" ||
      allProjects.length <= 1
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setVisibleCount((count) =>
        count < allProjects.length ? count + 1 : count,
      );
    }, 350);

    return () => window.clearInterval(timer);
  }, [allProjects.length, hasCachedProjects, status]);

  return (
    <section
      aria-labelledby="projects-heading"
      aria-label="Projects List"
      className="w-full min-h-[calc(100dvh-56px-48px)] p-6 sm:p-10 md:p-16 lg:p-20"
    >
      <header className="sr-only">
        <h1 id="projects-heading" className="">
          Projects
        </h1>
        <p>
          Explore web applications and software projects built with modern
          frontend, backend, database, and machine learning technologies. Select
          a technology from the sidebar to view matching projects.
        </p>
      </header>
      {status === "loading" ? (
        <p
          role="status"
          className="py-12 text-center text-[#607b96] light:text-[#475569]"
        >
          Loading projects...
        </p>
      ) : status === "failed" ? (
        <div role="alert" className="py-12 text-center">
          <p className="text-[#fca5a5]">{error}</p>
          <button
            type="button"
            onClick={() => dispatch(fetchPublicProjects())}
            className="mt-4 rounded-lg border border-(--app-border-color) px-4 py-2 text-sm text-[#e5e9f0] hover:bg-white/5 light:border-[#7a8fa5] light:text-[#172337]"
          >
            Try again
          </button>
        </div>
      ) : projectsToRender.length === 0 ? (
        <div
          role="status"
          className="flex min-h-[40vh] w-full flex-col items-center justify-center rounded-lg border border-(--app-border-color) p-8 text-center light:border-[#cbd6e3]"
        >
          <p className="text-lg font-medium text-[#e5e9f0] light:text-[#172337]">
            No projects found matching the selected criteria.
          </p>
          <p className="mt-1 text-sm text-[#607b96] light:text-[#475569]">
            Try adjusting your tech stack filters.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3 lg:gap-10">
          {(selectedSkills.length > 0
            ? projectsToRender
            : projectsToRender.slice(0, visibleCount)
          ).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
      {status === "succeeded" &&
      selectedSkills.length === 0 &&
      visibleCount < projectsToRender.length ? (
        <p
          role="status"
          aria-live="polite"
          className="mt-6 text-center text-sm text-[#607b96] light:text-[#475569]"
        >
          Loading more projects...
        </p>
      ) : null}
    </section>
  );
};

export default ProjectClient;
