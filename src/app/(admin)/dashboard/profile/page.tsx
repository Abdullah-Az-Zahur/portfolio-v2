"use client";

import AboutCategoryEditor from "./_components/AboutCategoryEditor";
import AboutCategoryTabs from "./_components/AboutCategoryTabs";
import AboutItemForm from "./_components/AboutItemForm";
import { useAboutProfile } from "./_hooks/useAboutProfile";
import { FiPlus } from "react-icons/fi";

export default function DashboardProfilePage() {
  const profile = useAboutProfile();

  return (
    <section aria-labelledby="profile-content-heading" className="space-y-6">
      <header className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/80">
              About CMS
            </p>
            <h1
              id="profile-content-heading"
              className="mt-2 text-2xl font-semibold text-white"
            >
              Edit About page content
            </h1>
          </div>
          <button
            type="button"
            onClick={profile.toggleNewItemForm}
            aria-expanded={profile.showNewItem}
            aria-controls={
              profile.showNewItem ? "create-about-item-form" : undefined
            }
            disabled={profile.isLoading || profile.categories.length === 0}
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-medium text-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {!profile.showNewItem ? <FiPlus aria-hidden="true" /> : null}
            {profile.showNewItem ? "Close item form" : "Add item"}
          </button>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">
          The three root categories stay fixed. Items can be created with
          controlled icons, colors, ordering, and certificate links.
        </p>
      </header>

      {profile.message ? (
        <p
          role="status"
          aria-live="polite"
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-cyan-200"
        >
          {profile.message}
        </p>
      ) : null}

      {profile.showNewItem ? (
        <AboutItemForm
          categories={profile.categories}
          selectedCategory={profile.selectedCategory}
          item={profile.newItem}
          isSaving={profile.savingKey === "new"}
          onSubmit={profile.createEntry}
          onChange={profile.updateNewItem}
        />
      ) : null}

      {profile.isLoading ? (
        <p role="status" className="text-sm text-slate-400">
          Loading About content...
        </p>
      ) : profile.categories.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-white/15 p-8 text-center text-sm text-slate-400">
          No About content is available to edit.
        </p>
      ) : (
        <>
          <AboutCategoryTabs
            categories={profile.categories}
            activeCategory={profile.activeCategory}
            onSelect={profile.setActiveCategory}
          />
          {profile.activeCategoryData ? (
            <AboutCategoryEditor
              category={profile.activeCategoryData}
              savingKey={profile.savingKey}
              onUpdateEntry={profile.updateEntry}
              onSaveEntry={(entry) => void profile.saveEntry(entry)}
              onDeleteEntry={(key) => void profile.deleteEntry(key)}
            />
          ) : null}
        </>
      )}
    </section>
  );
}
