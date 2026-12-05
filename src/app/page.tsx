"use client";

import {
  useEffect,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import Link from "next/link";

type StudyStatus = "Needs dictation" | "Draft saved";
type StatusFilter = "all" | StudyStatus;
type ViewTab = "worklist" | "create";
type Theme = "light" | "dark";

type Study = {
  id: string;
  patientId: string;
  accession: string;
  exam: string;
  modality: string;
  updatedAt: string;
  status: StudyStatus;
  draft: string;
  savedDraft: string;
};

const initialStudies: Study[] = [
  {
    id: "demo-1048",
    patientId: "SYN-1048",
    accession: "ACC-260412-0841",
    exam: "CT chest without contrast",
    modality: "CT",
    updatedAt: "12 min ago",
    status: "Needs dictation",
    draft: "",
    savedDraft: "",
  },
  {
    id: "demo-1052",
    patientId: "SYN-1052",
    accession: "ACC-260412-0836",
    exam: "MR brain with and without contrast",
    modality: "MR",
    updatedAt: "24 min ago",
    status: "Draft saved",
    draft: "No acute intracranial finding in this synthetic demonstration draft.",
    savedDraft: "No acute intracranial finding in this synthetic demonstration draft.",
  },
  {
    id: "demo-1061",
    patientId: "SYN-1061",
    accession: "ACC-260412-0829",
    exam: "XR chest, 2 views",
    modality: "XR",
    updatedAt: "38 min ago",
    status: "Needs dictation",
    draft: "",
    savedDraft: "",
  },
  {
    id: "demo-1067",
    patientId: "SYN-1067",
    accession: "ACC-260412-0815",
    exam: "CT abdomen and pelvis with contrast",
    modality: "CT",
    updatedAt: "51 min ago",
    status: "Needs dictation",
    draft: "",
    savedDraft: "",
  },
];

const tabs: ViewTab[] = ["worklist", "create"];
const focusClasses =
  "focus-visible:outline-3 focus-visible:outline-focus focus-visible:outline-offset-3";

function BrandMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className="h-[30px] w-[30px] rounded-[7px] bg-blue fill-blue-foreground p-[3px] max-[400px]:h-[27px] max-[400px]:w-[27px]"
    >
      <path d="M7 5h9a11 11 0 0 1 0 22H7V5Zm5 5v12h4a6 6 0 0 0 0-12h-4Z" />
      <circle cx="25.3" cy="25.3" r="1.7" />
    </svg>
  );
}

function StatusMark({ status }: { status: StudyStatus }) {
  const saved = status === "Draft saved";

  return (
    <span
      className={`inline-flex items-center gap-[5px] whitespace-nowrap text-[10px] font-semibold max-[700px]:text-[9px] max-[400px]:whitespace-normal max-[400px]:text-right ${
        saved ? "text-green" : "text-amber"
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-[6px] w-[6px] shrink-0 rounded-full ${
          saved ? "bg-green" : "bg-amber"
        }`}
      />
      {status}
    </span>
  );
}

export default function Home() {
  const [theme, setTheme] = useState<Theme>("light");
  const [activeTab, setActiveTab] = useState<ViewTab>("worklist");
  const [studies, setStudies] = useState(initialStudies);
  const [selectedStudyId, setSelectedStudyId] = useState(initialStudies[0].id);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [patientId, setPatientId] = useState("");
  const [accession, setAccession] = useState("");
  const [createError, setCreateError] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    return () => {
      delete document.documentElement.dataset.theme;
    };
  }, [theme]);

  const selectedStudy = studies.find((study) => study.id === selectedStudyId);
  const query = search.trim().toLowerCase();
  const visibleStudies = studies.filter((study) => {
    const matchesStatus =
      statusFilter === "all" || study.status === statusFilter;
    const matchesSearch =
      !query ||
      study.patientId.toLowerCase().includes(query) ||
      study.accession.toLowerCase().includes(query) ||
      study.exam.toLowerCase().includes(query);

    return matchesStatus && matchesSearch;
  });
  const needsDictationCount = studies.filter(
    (study) => study.status === "Needs dictation",
  ).length;

  function handleTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (
      event.key !== "ArrowLeft" &&
      event.key !== "ArrowRight" &&
      event.key !== "Home" &&
      event.key !== "End"
    ) {
      return;
    }

    event.preventDefault();
    const currentIndex = tabs.indexOf(activeTab);
    const nextIndex =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? tabs.length - 1
          : (currentIndex +
              (event.key === "ArrowRight" ? 1 : -1) +
              tabs.length) %
            tabs.length;
    const nextTab = tabs[nextIndex];

    setActiveTab(nextTab);
    event.currentTarget
      .querySelector<HTMLButtonElement>(`[data-tab="${nextTab}"]`)
      ?.focus();
  }

  function handleCreateStudy(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanPatientId = patientId.trim();
    const cleanAccession = accession.trim();

    if (!cleanPatientId || !cleanAccession) {
      setCreateError("Enter both a patient ID and accession number.");
      return;
    }

    const accessionExists = studies.some(
      (study) => study.accession.toLowerCase() === cleanAccession.toLowerCase(),
    );

    if (accessionExists) {
      setCreateError("That accession number is already on this worklist.");
      return;
    }

    const nextStudy: Study = {
      id: globalThis.crypto?.randomUUID?.() ?? `study-${Date.now()}`,
      patientId: cleanPatientId,
      accession: cleanAccession,
      exam: "Study details pending",
      modality: "—",
      updatedAt: "Just now",
      status: "Needs dictation",
      draft: "",
      savedDraft: "",
    };

    setStudies((currentStudies) => [nextStudy, ...currentStudies]);
    setSelectedStudyId(nextStudy.id);
    setPatientId("");
    setAccession("");
    setCreateError("");
    setSearch("");
    setStatusFilter("all");
    setActiveTab("worklist");
  }

  function updateDraft(studyId: string, draft: string) {
    setStudies((currentStudies) =>
      currentStudies.map((study) =>
        study.id === studyId ? { ...study, draft } : study,
      ),
    );
  }

  function saveDraft(studyId: string) {
    setStudies((currentStudies) =>
      currentStudies.map((study) =>
        study.id === studyId
          ? {
              ...study,
              savedDraft: study.draft.trim(),
              status: "Draft saved",
              updatedAt: "Just now",
            }
          : study,
      ),
    );
  }

  const designContract =
    "<!-- THESIS: An accession ledger puts the next study in reach and refuses the generic card dashboard. OWN-WORLD: Cool white paper, graphite rules, cobalt tabs, and clinical status inks; a ruled register with a precise two-pane workspace. STORY: Find a study, review its identifiers, and draft or save dictation; create a study with patient ID and accession. FIRST VIEWPORT: Wordmark and safety note above a large Reading room title; Worklist and Create study tabs lead into a split queue and draft surface. FORM: Split-pane accession ledger, candidate 4 of 7, staged as a focused workbench; seed ef986126. -->";

  return (
    <div className="min-h-screen bg-paper font-sans text-ink antialiased">
      <span
        className="hidden"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: designContract }}
      />
      <header className="h-[66px] border-b border-rule bg-sheet max-[700px]:h-[58px]">
        <div className="mx-auto flex h-full w-[calc(100%-64px)] max-w-[1320px] items-center justify-between max-[700px]:w-[calc(100%-32px)] max-[400px]:w-[calc(100%-24px)]">
          <Link
            className={`inline-flex items-center gap-[10px] text-[20px] font-bold tracking-[-0.055em] text-ink no-underline max-[400px]:text-[18px] ${focusClasses}`}
            href="/"
            aria-label="Dictum home"
          >
            <BrandMark />
            <span>dictum</span>
          </Link>
          <div className="flex items-center gap-4 text-muted max-[700px]:gap-[10px]">
            <span className="text-[10px] font-bold tracking-[0.095em] text-quiet max-[700px]:hidden">
              RADIOLOGY
            </span>
            <span
              className="h-[18px] w-px bg-rule max-[700px]:hidden"
              aria-hidden="true"
            />
            <span className="inline-flex items-center gap-2 text-[12px]">
              <span
                className="h-[7px] w-[7px] rounded-full bg-green"
                aria-hidden="true"
              />
              Local prototype
            </span>
            <button
              type="button"
              className={`inline-flex min-h-[34px] items-center gap-[7px] border border-rule bg-sheet px-[9px] text-[11px] font-semibold text-muted hover:border-rule-strong hover:text-ink aria-pressed:border-blue-wash aria-pressed:bg-blue-wash aria-pressed:text-blue-deep ${focusClasses} max-[400px]:w-[34px] max-[400px]:justify-center max-[400px]:px-0`}
              aria-label="Dark mode"
              aria-pressed={theme === "dark"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              onClick={() =>
                setTheme((currentTheme) =>
                  currentTheme === "light" ? "dark" : "light",
                )
              }
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                className="h-[15px] w-[15px] shrink-0 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.5]"
              >
                {theme === "dark" ? (
                  <>
                    <circle cx="10" cy="10" r="3.3" />
                    <path d="M10 1.8v2M10 16.2v2M18.2 10h-2M3.8 10h-2m14-5.8-1.4 1.4M5.6 14.4l-1.4 1.4m11.6 0-1.4-1.4M5.6 5.6 4.2 4.2" />
                  </>
                ) : (
                  <path d="M16.8 12.7A7.2 7.2 0 0 1 7.3 3.2a7.3 7.3 0 1 0 9.5 9.5Z" />
                )}
              </svg>
              <span className="max-[400px]:hidden">Dark mode</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-[calc(100%-64px)] max-w-[1320px] pt-6 pb-[30px] max-[700px]:w-[calc(100%-32px)] max-[700px]:pt-4 max-[400px]:w-[calc(100%-24px)]">
        <div
          className="flex min-h-[42px] items-center gap-[11px] border border-rule-strong bg-amber-wash px-3 py-2 text-amber max-[700px]:items-start max-[700px]:gap-[9px]"
          role="note"
        >
          <span
            className="grid h-[19px] w-[19px] shrink-0 place-items-center rounded-full border border-amber text-[12px] font-extrabold"
            aria-hidden="true"
          >
            !
          </span>
          <p className="m-0 text-[12px]">
            <strong>Prototype only.</strong> Example studies are synthetic. Do
            not enter real patient information.
          </p>
          <span className="ml-auto whitespace-nowrap text-[10px] font-bold tracking-[0.025em] max-[700px]:hidden">
            Nothing is saved after this session
          </span>
        </div>

        <section
          className="flex items-end justify-between gap-6 py-[33px] pb-[26px] max-[700px]:items-start max-[700px]:gap-2 max-[700px]:py-[26px] max-[700px]:pb-5"
          aria-labelledby="page-title"
        >
          <div>
            <h1
              id="page-title"
              className="m-0 text-[clamp(32px,4vw,42px)] leading-[1.1] font-bold tracking-[-0.055em] max-[700px]:text-[34px] max-[400px]:text-[30px]"
            >
              Reading room
            </h1>
            <p className="mt-2 mb-0 text-[15px] text-muted max-[700px]:max-w-[220px] max-[700px]:text-[13px]">
              Review studies and prepare dictations.
            </p>
          </div>
          <div
            className="flex items-center gap-3 pb-[3px] max-[700px]:gap-2 max-[700px]:pt-[5px] max-[400px]:gap-[6px]"
            aria-live="polite"
          >
            <span className="text-[29px] leading-none font-bold tracking-[-0.055em] text-blue max-[700px]:text-[25px] max-[400px]:text-[22px]">
              {studies.length}
            </span>
            <span className="grid gap-px text-[12px] max-[700px]:text-[10px]">
              <strong className="font-semibold">in worklist</strong>
              <small className="text-[11px] text-muted max-[700px]:max-w-[92px] max-[700px]:text-[9px]">
                {needsDictationCount} need dictation
              </small>
            </span>
          </div>
        </section>

        <div className="border border-rule-strong bg-sheet">
          <div
            className="flex h-[57px] items-stretch gap-[30px] border-b border-rule px-[25px] max-[700px]:h-[53px] max-[700px]:gap-[22px] max-[700px]:px-4"
            role="tablist"
            aria-label="Reading room views"
            onKeyDown={handleTabKeyDown}
          >
            <button
              id="worklist-tab"
              type="button"
              role="tab"
              aria-selected={activeTab === "worklist"}
              aria-controls="worklist-panel"
              tabIndex={activeTab === "worklist" ? 0 : -1}
              data-tab="worklist"
              className={`relative inline-flex items-center gap-[9px] border-0 border-b-[3px] border-solid px-[2px] pt-px text-[13px] font-semibold transition-colors hover:text-ink ${activeTab === "worklist" ? "border-blue text-blue-deep" : "border-transparent text-muted"} ${focusClasses}`}
              onClick={() => setActiveTab("worklist")}
            >
              Worklist
              <span className="inline-grid h-5 min-w-[22px] place-items-center bg-blue-wash px-[5px] text-[10px] font-bold text-blue-deep">
                {studies.length}
              </span>
            </button>
            <button
              id="create-tab"
              type="button"
              role="tab"
              aria-selected={activeTab === "create"}
              aria-controls="create-panel"
              tabIndex={activeTab === "create" ? 0 : -1}
              data-tab="create"
              className={`relative inline-flex items-center gap-[9px] border-0 border-b-[3px] border-solid px-[2px] pt-px text-[13px] font-semibold transition-colors hover:text-ink ${activeTab === "create" ? "border-blue text-blue-deep" : "border-transparent text-muted"} ${focusClasses}`}
              onClick={() => {
                setCreateError("");
                setActiveTab("create");
              }}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="h-[14px] w-[14px] fill-none stroke-current [stroke-linecap:round] [stroke-width:1.6]"
              >
                <path d="M8 2.5v11M2.5 8h11" />
              </svg>
              Create study
            </button>
          </div>

          {activeTab === "worklist" ? (
            <section
              className="grid min-h-[620px] grid-cols-[minmax(330px,0.84fr)_minmax(0,1.16fr)] max-[900px]:grid-cols-[minmax(290px,0.9fr)_minmax(0,1.1fr)] max-[700px]:flex max-[700px]:min-h-0 max-[700px]:flex-col"
              id="worklist-panel"
              role="tabpanel"
              aria-labelledby="worklist-tab"
              tabIndex={0}
            >
              <div className="min-w-0 border-r border-rule px-[23px] pt-6 pb-4 max-[900px]:px-4 max-[700px]:border-r-0 max-[700px]:px-[14px] max-[700px]:pt-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="m-0 text-[18px] font-semibold tracking-[-0.035em]">
                      Studies
                    </h2>
                    <p className="mt-[3px] mb-0 text-[12px] text-muted">
                      Choose a study to prepare its dictation.
                    </p>
                  </div>
                  <span className="whitespace-nowrap pt-[5px] text-[11px] text-quiet">
                    {visibleStudies.length} shown
                  </span>
                </div>

                <label className="mt-5 flex h-10 items-center gap-[9px] border border-rule bg-paper px-[11px] focus-within:border-blue">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    className="h-[17px] w-[17px] shrink-0 fill-none stroke-muted [stroke-linecap:round] [stroke-width:1.5]"
                  >
                    <circle cx="8.8" cy="8.8" r="5.8" />
                    <path d="m13.2 13.2 4.1 4.1" />
                  </svg>
                  <span className="sr-only">Search studies</span>
                  <input
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search patient ID or accession"
                    className="h-full min-w-0 w-full border-0 bg-transparent p-0 text-[12px] text-ink outline-none placeholder:text-muted focus-visible:outline-none"
                  />
                  {search && (
                    <button
                      type="button"
                      className={`h-6 w-6 shrink-0 border-0 bg-transparent p-0 text-[19px] leading-none text-muted ${focusClasses}`}
                      onClick={() => setSearch("")}
                      aria-label="Clear search"
                    >
                      ×
                    </button>
                  )}
                </label>

                <div
                  className="mt-[14px] mb-3 flex flex-wrap gap-[7px]"
                  aria-label="Filter by status"
                >
                  {(
                    ["all", "Needs dictation", "Draft saved"] as StatusFilter[]
                  ).map((filter) => {
                    const active = statusFilter === filter;

                    return (
                      <button
                        key={filter}
                        type="button"
                        className={`min-h-[29px] border px-[9px] py-1 text-[10px] font-semibold transition-colors ${
                          active
                            ? "border-blue bg-blue text-blue-foreground hover:border-blue-deep hover:bg-blue-deep"
                            : "border-rule bg-sheet text-muted hover:border-rule-strong hover:text-blue-deep"
                        } ${focusClasses}`}
                        aria-pressed={active}
                        onClick={() => setStatusFilter(filter)}
                      >
                        {filter === "all" ? "All" : filter}
                      </button>
                    );
                  })}
                </div>

                <div className="border-t border-rule" aria-label="Studies">
                  {visibleStudies.length > 0 ? (
                    visibleStudies.map((study) => {
                      const selected = selectedStudyId === study.id;

                      return (
                        <button
                          key={study.id}
                          type="button"
                          className={`flex min-h-[92px] w-full items-start justify-between gap-3 border-0 border-b border-rule px-[11px] pt-[14px] pb-3 text-left transition-colors max-[900px]:px-2 max-[700px]:min-h-[88px] max-[700px]:px-2 max-[700px]:pt-[13px] max-[700px]:pb-[11px] max-[400px]:gap-[7px] ${
                            selected
                              ? "bg-blue-wash shadow-[inset_0_0_0_1px_var(--rule-strong)] hover:bg-blue-wash"
                              : "bg-sheet hover:bg-paper"
                          } ${focusClasses}`}
                          aria-current={selected ? "true" : undefined}
                          onClick={() => setSelectedStudyId(study.id)}
                        >
                          <span className="grid min-w-0 gap-1">
                            <span className="flex items-center gap-2">
                              <strong className="text-[12px] font-semibold tracking-[0.01em]">
                                {study.patientId}
                              </strong>
                              <span className="inline-grid h-[18px] min-w-[26px] place-items-center bg-paper px-1 text-[9px] font-extrabold tracking-[0.06em] text-muted">
                                {study.modality}
                              </span>
                            </span>
                            <span className="overflow-hidden text-ellipsis whitespace-nowrap text-[11px] text-ink">
                              {study.exam}
                            </span>
                            <span className="font-mono text-[10px] tracking-[-0.015em] text-muted max-[400px]:text-[9px]">
                              {study.accession}
                            </span>
                          </span>
                          <span className="grid shrink-0 justify-items-end gap-[7px] pt-px max-[400px]:max-w-[112px]">
                            <StatusMark status={study.status} />
                            <span className="whitespace-nowrap text-[10px] text-quiet max-[700px]:text-[9px]">
                              {study.updatedAt}
                            </span>
                          </span>
                        </button>
                      );
                    })
                  ) : (
                    <div className="grid justify-items-center px-3 pt-10 pb-[46px] text-center">
                      <span
                        className="text-[25px] leading-none text-quiet"
                        aria-hidden="true"
                      >
                        —
                      </span>
                      <p className="mt-2.5 mb-2.5 text-[12px] text-muted">
                        No studies match this view.
                      </p>
                      <button
                        type="button"
                        className={`p-[3px] text-[11px] font-semibold text-blue-deep underline underline-offset-[3px] ${focusClasses}`}
                        onClick={() => {
                          setSearch("");
                          setStatusFilter("all");
                        }}
                      >
                        Clear filters
                      </button>
                    </div>
                  )}
                </div>
                <p className="mt-3 mb-0 text-[10px] text-muted">
                  Demonstration worklist · synthetic records
                </p>
              </div>

              {selectedStudy ? (
                <div className="min-w-0 bg-paper px-7 pt-6 pb-5 max-[900px]:px-[19px] max-[700px]:border-t max-[700px]:border-rule-strong max-[700px]:px-4 max-[700px]:pt-[22px] max-[700px]:pb-[18px]">
                  <div className="flex items-center justify-between gap-3 text-[10px] font-bold tracking-[0.08em] text-muted">
                    <span>STUDY DETAILS</span>
                    <span className="whitespace-nowrap text-[10px] font-medium tracking-normal text-quiet">
                      {selectedStudy.updatedAt}
                    </span>
                  </div>
                  <div className="flex items-end justify-between gap-[14px] border-b border-rule py-5 pb-[18px]">
                    <div>
                      <span className="mb-[6px] block text-[9px] font-bold tracking-[0.105em] text-muted">
                        PATIENT ID
                      </span>
                      <h2 className="m-0 text-[22px] leading-[1.2] font-semibold tracking-[-0.04em]">
                        {selectedStudy.patientId}
                      </h2>
                    </div>
                    <StatusMark status={selectedStudy.status} />
                  </div>
                  <div className="grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-x-[22px] gap-y-[18px] py-[18px] pb-[22px]">
                    <div className="col-span-full min-w-0">
                      <span className="mb-[6px] block text-[9px] font-bold tracking-[0.105em] text-muted">
                        ACCESSION NUMBER
                      </span>
                      <strong className="block wrap-anywhere font-mono text-[11px] font-semibold leading-[1.45] text-ink">
                        {selectedStudy.accession}
                      </strong>
                    </div>
                    <div className="min-w-0">
                      <span className="mb-[6px] block text-[9px] font-bold tracking-[0.105em] text-muted">
                        EXAM
                      </span>
                      <strong className="block wrap-anywhere text-[12px] leading-[1.45] font-semibold text-ink">
                        {selectedStudy.exam}
                      </strong>
                    </div>
                    <div className="min-w-0">
                      <span className="mb-[6px] block text-[9px] font-bold tracking-[0.105em] text-muted">
                        MODALITY
                      </span>
                      <strong className="block wrap-anywhere text-[12px] leading-[1.45] font-semibold text-ink">
                        {selectedStudy.modality}
                      </strong>
                    </div>
                  </div>

                  <div className="mb-2.5 flex items-end justify-between gap-4">
                    <div>
                      <h3 className="m-0 text-[15px] font-semibold tracking-[-0.025em]">
                        Dictation draft
                      </h3>
                      <p className="mt-[3px] mb-0 text-[10px] text-muted">
                        Text entry only · no audio capture or transcription
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-[6px] text-[10px] text-muted">
                      <span
                        className={`h-[6px] w-[6px] rounded-full ${
                          selectedStudy.savedDraft ? "bg-green" : "bg-quiet"
                        }`}
                        aria-hidden="true"
                      />
                      {selectedStudy.savedDraft ? "Draft on file" : "No draft"}
                    </span>
                  </div>
                  <label className="sr-only" htmlFor="dictation-draft">
                    Dictation draft for {selectedStudy.accession}
                  </label>
                  <textarea
                    id="dictation-draft"
                    value={selectedStudy.draft}
                    onChange={(event) =>
                      updateDraft(selectedStudy.id, event.target.value)
                    }
                    placeholder="Enter a dictation draft for this study…"
                    rows={8}
                    className={`block min-h-[174px] w-full resize-y border border-rule-strong bg-sheet p-[14px] text-[12px] leading-[1.65] text-ink placeholder:text-muted focus:border-blue focus:outline-none focus-visible:ring-3 focus-visible:ring-blue-wash ${focusClasses}`}
                  />
                  <div className="flex items-center justify-between gap-4 pt-3 max-[400px]:flex-col max-[400px]:items-start">
                    <p className="m-0 max-w-[250px] text-[10px] text-muted">
                      Draft stays in this page session and is not transmitted.
                    </p>
                    <button
                      type="button"
                      className={`inline-flex min-h-[42px] items-center justify-center gap-[9px] border px-4 text-[12px] font-semibold transition-colors ${focusClasses} ${
                        !selectedStudy.draft.trim() ||
                        selectedStudy.draft.trim() === selectedStudy.savedDraft
                          ? "cursor-not-allowed border-rule bg-paper text-muted"
                          : "cursor-pointer border-blue bg-blue text-blue-foreground hover:border-blue-deep hover:bg-blue-deep"
                      }`}
                      onClick={() => saveDraft(selectedStudy.id)}
                      disabled={
                        !selectedStudy.draft.trim() ||
                        selectedStudy.draft.trim() === selectedStudy.savedDraft
                      }
                    >
                      Save draft
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        className="h-[14px] w-[14px] fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.6]"
                      >
                        <path d="M3 8.2 6.2 11.5 13 4.8" />
                      </svg>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid place-items-center bg-paper px-7 py-6 text-[13px] text-muted max-[700px]:border-t max-[700px]:border-rule-strong">
                  <p className="m-0">Select a study from the worklist.</p>
                </div>
              )}
            </section>
          ) : (
            <section
              className="min-h-[570px] px-[clamp(24px,6vw,78px)] pt-[38px] pb-7 max-[700px]:min-h-[520px] max-[700px]:px-[18px] max-[700px]:pt-[26px] max-[700px]:pb-6"
              id="create-panel"
              role="tabpanel"
              aria-labelledby="create-tab"
              tabIndex={0}
            >
              <div className="flex max-w-[700px] items-start gap-4 border-b border-rule pb-[26px]">
                <span
                  className="grid h-[38px] w-[38px] shrink-0 place-items-center bg-blue text-[24px] leading-none font-light text-blue-foreground"
                  aria-hidden="true"
                >
                  +
                </span>
                <div>
                  <h2 className="m-0 text-[22px] font-bold tracking-[-0.045em]">
                    Create a study
                  </h2>
                  <p className="mt-[5px] mb-0 text-[13px] text-muted">
                    Add identifiers to the local worklist to begin a dictation
                    draft.
                  </p>
                </div>
              </div>

              <form
                className="max-w-[700px] pt-[27px]"
                onSubmit={handleCreateStudy}
              >
                <div className="grid grid-cols-2 gap-[22px] max-[700px]:grid-cols-1 max-[700px]:gap-5">
                  <label className="grid gap-2 text-[12px] font-semibold text-ink">
                    <span>
                      Patient ID <span className="text-danger" aria-hidden="true">*</span>
                    </span>
                    <input
                      autoComplete="off"
                      maxLength={64}
                      name="patientId"
                      required
                      spellCheck={false}
                      value={patientId}
                      onChange={(event) => {
                        setPatientId(event.target.value);
                        setCreateError("");
                      }}
                      placeholder="Enter patient ID"
                      className={`h-[47px] w-full border border-rule-strong bg-sheet px-3 text-[13px] font-normal text-ink placeholder:text-muted focus:border-blue focus:outline-none focus:ring-3 focus:ring-blue-wash ${focusClasses}`}
                    />
                    <small className="text-[10px] font-normal text-muted">
                      Required
                    </small>
                  </label>
                  <label className="grid gap-2 text-[12px] font-semibold text-ink">
                    <span>
                      Accession number{" "}
                      <span className="text-danger" aria-hidden="true">*</span>
                    </span>
                    <input
                      autoComplete="off"
                      maxLength={64}
                      name="accession"
                      required
                      spellCheck={false}
                      value={accession}
                      onChange={(event) => {
                        setAccession(event.target.value);
                        setCreateError("");
                      }}
                      placeholder="Enter accession number"
                      className={`h-[47px] w-full border border-rule-strong bg-sheet px-3 text-[13px] font-normal text-ink placeholder:text-muted focus:border-blue focus:outline-none focus:ring-3 focus:ring-blue-wash ${focusClasses}`}
                    />
                    <small className="text-[10px] font-normal text-muted">
                      Must be unique in this worklist
                    </small>
                  </label>
                </div>
                {createError && (
                  <p
                    className="mt-[17px] mb-0 flex items-center gap-2 text-[12px] text-danger"
                    role="alert"
                  >
                    <span
                      className="grid h-[17px] w-[17px] place-items-center rounded-full border border-danger text-[11px] font-bold"
                      aria-hidden="true"
                    >
                      !
                    </span>
                    {createError}
                  </p>
                )}
                <div className="mt-7 flex items-center justify-between gap-5 border-t border-rule pt-[18px] max-[700px]:flex-col max-[700px]:items-start">
                  <p className="m-0 max-w-[385px] text-[11px] text-muted max-[700px]:max-w-none">
                    Study details can be added later. This prototype keeps
                    entries only until the page is closed or refreshed.
                  </p>
                  <button
                    type="submit"
                    className={`inline-flex min-h-[42px] items-center justify-center gap-[9px] border border-blue bg-blue px-4 text-[12px] font-semibold text-blue-foreground transition-colors hover:border-blue-deep hover:bg-blue-deep ${focusClasses}`}
                  >
                    Add to worklist
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      className="h-[14px] w-[14px] fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.6]"
                    >
                      <path d="M3 8h10M8.5 3.5 13 8l-4.5 4.5" />
                    </svg>
                  </button>
                </div>
              </form>

              <div className="mt-[45px] flex max-w-[700px] items-center gap-3 border-t border-rule pt-4 max-[700px]:mt-[30px]">
                <span
                  className="h-[2px] w-[23px] shrink-0 bg-blue"
                  aria-hidden="true"
                />
                <p className="m-0 text-[10px] text-muted">
                  Local prototype only. No PACS connection, backend, or browser
                  storage.
                </p>
              </div>
            </section>
          )}
        </div>

        <footer className="flex justify-between gap-3 pt-4 text-[10px] text-muted">
          <span>Dictum reading room</span>
          <span>Session-only prototype</span>
        </footer>
      </main>
    </div>
  );
}
