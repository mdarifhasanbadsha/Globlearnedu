"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpDown, BookOpen, CheckCircle2, ChevronDown, ChevronLeft,
  ChevronRight, ExternalLink, GraduationCap, MapPin, Search, SlidersHorizontal,
  Sparkles, X
} from "lucide-react";
import { MASTERS_DATA_GZIP_BASE64 } from "./masters-data";

type University = {
  code: string;
  name: string;
  province: string;
  city: string;
  badges: string[];
  status: string;
  groups: Record<string, string[]>;
};

const PAGE_SIZE = 30;
const OFFICIAL_CSC = "https://www.campuschina.org/";
const OFFICIAL_APPLICATION = "https://studyinchina.csc.edu.cn/#/login";
const OFFICIAL_GUIDE = "https://www.moe.gov.cn/cooperation_exchanges/201506/t20150626_191373.html";

async function loadUniversities(): Promise<University[]> {
  const binary = atob(MASTERS_DATA_GZIP_BASE64);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
  return (await new Response(stream).json()) as University[];
}

function normalise(value: string) {
  return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[’']/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim();
}

const aliasGroups = [
  ["ai", "artificial intelligence", "machine learning", "intelligent science", "deep learning"],
  ["cs", "cse", "computer science", "computer technology", "computer software"],
  ["it", "information technology"], ["ece", "electronic engineering", "communication engineering", "electronics"],
  ["eee", "electrical engineering", "electric power"], ["cybersecurity", "cyber security", "information security", "cyberspace security"],
  ["data analytics", "data science", "big data"], ["robotics", "robot engineering", "intelligent robot"],
  ["mba", "business administration"], ["finance", "financial"], ["economics", "economic"],
  ["medicine", "medical"], ["public health", "epidemiology"], ["agriculture", "agronomy", "agricultural"],
  ["pharmacy", "pharmaceutical"], ["law", "legal"], ["aeronautical", "aerospace", "aviation"],
  ["civil engineering", "structural engineering"], ["mechanical engineering", "mechanical design"],
  ["architecture", "architectural"], ["environmental", "environment"], ["chemistry", "chemical"],
  ["mathematics", "maths", "math"], ["language", "linguistics"], ["international relations", "international politics"],
  ["education", "teaching"], ["management", "administration"], ["nuist", "nanjing university of information science and technology"],
  ["pku", "peking university"], ["thu", "tsinghua university"], ["ustc", "university of science and technology of china"],
  ["hit", "harbin institute of technology"], ["sjtu", "shanghai jiao tong university"],
];

function closeWord(a: string, b: string) {
  if (a.length < 4 || Math.abs(a.length - b.length) > 2) return false;
  const limit = a.length >= 8 ? 2 : 1;
  let previousPrevious: number[] | null = null;
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    let minimum = i;
    for (let j = 1; j <= b.length; j++) {
      let value = Math.min(row[j - 1] + 1, previous[j] + 1, previous[j - 1] + (a[i - 1] !== b[j - 1] ? 1 : 0));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] && previousPrevious) {
        value = Math.min(value, previousPrevious[j - 2] + 1);
      }
      row[j] = value;
      minimum = Math.min(minimum, value);
    }
    if (minimum > limit) return false;
    previousPrevious = previous;
    previous = row;
  }
  return previous[b.length] <= limit;
}

function searchEngine(raw: string) {
  const q = normalise(raw);
  const words = q.split(" ").filter((word) => !["and", "of", "the", "in", "at", "for"].includes(word));
  const related = aliasGroups.filter((group) => group.includes(q)).flat().filter((alias) => alias !== q && alias.length > 3);
  function has(value: string, word: string) {
    return word.length <= 2 ? value.split(" ").includes(word) : value.includes(word);
  }
  function score(value: string) {
    const s = normalise(value);
    if (!q || !s) return 0;
    if (s === q) return 100;
    if (has(s, q)) return s.startsWith(q) ? 90 : 80;
    if (related.some((alias) => has(s, alias))) return 69;
    if (words.length && words.every((word) => has(s, word))) return 62;
    if (words.length && words.every((word) => has(s, word) || s.split(" ").some((token) => closeWord(word, token)))) return 42;
    return 0;
  }
  return { q, words, has, score };
}

const tiers = ["C9", "985", "211", "Double First-Class"];

export default function ScholarshipDirectory() {
  const [universities, setUniversities] = useState<University[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [level, setLevel] = useState<"masters" | "bachelor" | "phd">("masters");
  const [showCscDetails, setShowCscDetails] = useState(false);
  const [query, setQuery] = useState("");
  const [province, setProvince] = useState("");
  const [city, setCity] = useState("");
  const [discipline, setDiscipline] = useState("");
  const [status, setStatus] = useState("");
  const [selectedTiers, setSelectedTiers] = useState<string[]>([]);
  const [sort, setSort] = useState("az");
  const [page, setPage] = useState(1);
  const [expanded, setExpanded] = useState<string[]>([]);

  useEffect(() => {
    let active = true;
    loadUniversities()
      .then((items) => { if (active) setUniversities(items); })
      .catch(() => { if (active) setLoadError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const provinces = useMemo(
    () => [...new Set(universities.map((u) => u.province))].sort(),
    [universities]
  );
  const cities = useMemo(
    () => [...new Set(universities.filter((u) => !province || u.province === province).map((u) => u.city))].sort(),
    [universities, province]
  );
  const disciplines = useMemo(
    () => [...new Set(universities.flatMap((u) => Object.keys(u.groups)))].sort(),
    [universities]
  );
  const searchTerms = useMemo(
    () => [...new Set([
      ...universities.map((u) => u.name),
      ...universities.flatMap((u) => Object.keys(u.groups)),
      ...universities.flatMap((u) => Object.values(u.groups).flat()),
    ])].sort(),
    [universities]
  );
  const searchSuggestions = useMemo(() => {
    if (!normalise(query)) return [];
    const engine = searchEngine(query);
    return searchTerms.map((label) => ({ label, score: engine.score(label) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score || a.label.length - b.label.length || a.label.localeCompare(b.label))
      .slice(0, 7);
  }, [searchTerms, query]);

  const filtered = useMemo(() => {
    const engine = searchEngine(query);
    const { q, words, has, score } = engine;
    const items = universities.flatMap((u) => {
      if (province && u.province !== province) return [];
      if (city && u.city !== city) return [];
      if (status && u.status !== status) return [];
      if (selectedTiers.length && !selectedTiers.some((tier) => u.badges.includes(tier))) return [];

      const locationText = normalise([u.province, u.city, u.code].join(" "));
      const matchesUniversity = !q || score(u.name) > 0 || score(locationText) > 0;
      const visibleGroups = Object.entries(u.groups)
        .filter(([name]) => !discipline || name === discipline)
        .map(([name, majors]) => {
          const matchingDiscipline = !q || score(name) > 0;
          const matches = majors.filter((major) => {
            if (!q || matchesUniversity || matchingDiscipline || score(major) > 0) return true;
            const fields = [normalise(u.name), locationText, normalise(name), normalise(major)];
            return words.length > 0 && words.every((word) =>
              fields.some((field) => has(field, word) || field.split(" ").some((token) => closeWord(word, token)))
            );
          });
          return [name, matches] as [string, string[]];
        })
        .filter(([, majors]) => majors.length > 0);
      const hasPrograms = visibleGroups.some(([, majors]) => majors.length > 0);
      const statusOnly = u.status !== "Found" && !discipline && (!q || matchesUniversity);
      if (hasPrograms || statusOnly) {
        return [{ ...u, visibleGroups, majorCount: visibleGroups.reduce((sum, [, majors]) => sum + majors.length, 0) }];
      }
      return [];
    });
    items.sort((a, b) => sort === "za" ? b.name.localeCompare(a.name) :
      sort === "programs" ? b.majorCount - a.majorCount : a.name.localeCompare(b.name));
    return items;
  }, [universities, query, province, city, discipline, status, selectedTiers, sort]);

  useEffect(() => { setPage(1); setExpanded([]); }, [query, province, city, discipline, status, selectedTiers, sort, level]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const majorTotal = filtered.reduce((sum, u) => sum + u.majorCount, 0);
  const clearFilters = () => {
    setQuery(""); setProvince(""); setCity(""); setDiscipline(""); setStatus("");
    setSelectedTiers([]); setSort("az");
  };
  const toggleTier = (tier: string) => setSelectedTiers((current) =>
    current.includes(tier) ? current.filter((item) => item !== tier) : [...current, tier]
  );
  const toggleExpanded = (code: string) => setExpanded((current) =>
    current.includes(code) ? current.filter((item) => item !== code) : [...current, code]
  );

  return (
    <main className="min-h-screen bg-slate-50 text-[#0A1628]">
      <section className="relative overflow-hidden bg-[#1B3A6B] px-4 py-16 text-white md:py-20">
        <div className="absolute inset-0 opacity-20" aria-hidden="true"
          style={{ backgroundImage: "linear-gradient(rgba(41,171,226,.22) 1px,transparent 1px),linear-gradient(90deg,rgba(41,171,226,.22) 1px,transparent 1px)", backgroundSize: "46px 46px" }} />
        <div className="relative mx-auto max-w-6xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-[#8BD9F5]">
            <Sparkles className="h-4 w-4" /> Chinese Government Scholarship
          </div>
          <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_.8fr]">
            <div>
              <h1 className="max-w-3xl text-4xl font-black leading-tight md:text-6xl">
                Explore the <span className="text-[#29ABE2]">Chinese Government</span> Scholarship
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
                Understand CSC scholarship routes and explore university programme listings across Bachelor’s, Master’s and PhD levels.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#university-directory" className="rounded-xl bg-[#C8102E] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#A50D25]">
                  Explore universities
                </a>
                <button type="button" aria-expanded={showCscDetails} aria-controls="all-about-csc"
                  onClick={() => setShowCscDetails((open) => !open)}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/15">
                  All About CSC <ChevronDown className={`h-4 w-4 transition ${showCscDetails ? "rotate-180" : ""}`} />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur">
                <GraduationCap className="mb-3 h-6 w-6 text-[#29ABE2]" />
                <div className="text-3xl font-black">{loading ? "—" : universities.length}</div>
                <div className="mt-1 text-xs text-white/65">Universities in supplied dataset</div>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur">
                <BookOpen className="mb-3 h-6 w-6 text-[#29ABE2]" />
                <div className="text-3xl font-black">{loading ? "—" : universities.reduce((n, u) => n + Object.values(u.groups).reduce((a, b) => a + b.length, 0), 0).toLocaleString()}</div>
                <div className="mt-1 text-xs text-white/65">Master’s major listings</div>
              </div>
            </div>
          </div>
          <div id="all-about-csc" hidden={!showCscDetails}
            className="mt-8 overflow-hidden rounded-2xl border border-white/15 bg-white text-slate-700 shadow-2xl">
            <div className="grid gap-0 lg:grid-cols-[1.15fr_.85fr]">
              <div className="p-6 md:p-8">
                <p className="text-xs font-black uppercase tracking-[.16em] text-[#C8102E]">All About CSC</p>
                <h2 className="mt-2 text-2xl font-black text-[#1B3A6B] md:text-3xl">What is the Chinese Government Scholarship?</h2>
                <p className="mt-4 text-sm leading-7 text-slate-600 md:text-base">
                  The Chinese Government Scholarship (CGS) is a scholarship programme established by the Government of the People’s Republic of China to support international students, teachers and scholars undertaking study or research at designated Chinese higher-education institutions. The Ministry of Education entrusts the China Scholarship Council (CSC) with the administration of the programme, including international student recruitment and scholarship management.
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-600 md:text-base">
                  Depending on the specific scholarship scheme and award, support may be full or partial. A full award commonly includes tuition, university accommodation or an accommodation subsidy, a monthly living allowance and comprehensive medical insurance. Eligibility, degree levels, language requirements, benefits and deadlines vary by programme, country and host university.
                </p>
                <div className="mt-5 flex flex-wrap gap-4">
                  <a href={OFFICIAL_CSC} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-[#1B3A6B] hover:text-[#C8102E]">Official CSC / Campus China <ExternalLink className="h-4 w-4" /></a>
                  <a href={OFFICIAL_GUIDE} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-[#1B3A6B] hover:text-[#C8102E]">Ministry of Education overview <ExternalLink className="h-4 w-4" /></a>
                </div>
              </div>
              <aside className="border-t border-slate-200 bg-[#EAF7FD] p-6 md:p-8 lg:border-l lg:border-t-0">
                <h3 className="flex items-center gap-2 font-black text-[#1B3A6B]"><CheckCircle2 className="h-5 w-5 text-[#16845B]" /> Important to know</h3>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                  <li>• This is an information and programme-search directory, not an official CSC application portal.</li>
                  <li>• A university or major appearing here does not guarantee that it is open for CSC funding in the current intake.</li>
                  <li>• Confirm the scholarship category, agency number, major and deadline with the official university or dispatching authority.</li>
                  <li>• Scholarship decisions are made by the relevant scholarship authorities, not by Globlearn Education.</li>
                </ul>
              </aside>
            </div>
            <div className="border-t border-slate-200 bg-[#0A1628] p-6 text-white md:p-8">
              <p className="text-xs font-black uppercase tracking-[.18em] text-[#29ABE2]">Application roadmap</p>
              <h3 className="mt-2 text-xl font-black md:text-2xl">How the CSC application process generally works</h3>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-white/65">The exact route depends on the scholarship category and receiving authority. Follow the current instructions issued for your country and chosen university.</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["01", "Choose your programme", "Check the designated university, eligible degree level, major, teaching language and current intake."],
                  ["02", "Confirm the application route", "Type A applications generally go through the relevant dispatching authority; Type B applications are submitted to participating universities."],
                  ["03", "Prepare and submit documents", "Follow the receiving authority’s checklist and complete the CSC online application when instructed."],
                  ["04", "Selection and follow-up", "Monitor official email and portal updates. The relevant authorities and university conduct the review and admission process."],
                ].map(([number, title, description]) => (
                  <div key={number} className="rounded-xl border border-white/10 bg-white/[.06] p-4">
                    <div className="text-sm font-black text-[#29ABE2]">{number}</div>
                    <h4 className="mt-2 text-sm font-extrabold">{title}</h4>
                    <p className="mt-2 text-xs leading-5 text-white/60">{description}</p>
                  </div>
                ))}
              </div>
              <a href={OFFICIAL_APPLICATION} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#C8102E] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#A50D25]">CSC online application system <ExternalLink className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
      </section>
        <div className="grid gap-6 lg:grid-cols-[1.3fr_.7fr]">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <div className="mb-3 flex items-center gap-2 text-xs font-black uppercase tracking-[.16em] text-[#C8102E]">
              <span className="h-2 w-2 rounded-full bg-[#C8102E]" /> About the CSC Scholarship
            </div>
            <h2 className="text-2xl font-black text-[#1B3A6B] md:text-3xl">What is the Chinese Government Scholarship?</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 md:text-base">
              The Chinese Government Scholarship (CGS) is a scholarship programme established by the Government of the People’s Republic of China to support international students, teachers and scholars undertaking study or research at designated Chinese higher-education institutions. The Ministry of Education entrusts the China Scholarship Council (CSC) with the administration of the programme, including international student recruitment and scholarship management.
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600 md:text-base">
              Depending on the specific scholarship scheme and award, support may be full or partial. A full award commonly includes tuition, university accommodation or an accommodation subsidy, a monthly living allowance and comprehensive medical insurance. Eligibility, degree levels, language requirements, benefits and deadlines vary by programme, country and host university.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={OFFICIAL_CSC} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-[#1B3A6B] hover:text-[#C8102E]">
                Official CSC / Campus China <ExternalLink className="h-4 w-4" />
              </a>
              <a href={OFFICIAL_GUIDE} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-[#1B3A6B] hover:text-[#C8102E]">
                Ministry of Education overview <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </article>
          <aside className="rounded-2xl border border-[#29ABE2]/25 bg-[#EAF7FD] p-6 md:p-7">
            <div className="flex items-center gap-2 text-sm font-black text-[#1B3A6B]">
              <CheckCircle2 className="h-5 w-5 text-[#16845B]" /> Important to know
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
              <li>• This page is an information and programme-search directory, not an official CSC application portal.</li>
              <li>• A university or major appearing here does not guarantee that it is open for CSC funding in the current intake.</li>
              <li>• Always confirm the current scholarship category, agency number, major and deadline with the official university or dispatching authority.</li>
              <li>• CSC decisions are made by the relevant scholarship authorities, not by Globlearn Education.</li>
            </ul>
          </aside>
        </div>

        <div id="how-to-apply" className="mt-10 scroll-mt-24 rounded-2xl bg-[#0A1628] p-6 text-white md:p-8">
          <div className="max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[.18em] text-[#29ABE2]">Application roadmap</p>
            <h2 className="mt-2 text-2xl font-black md:text-3xl">How the CSC application process generally works</h2>
            <p className="mt-3 text-sm leading-7 text-white/65">The exact route depends on the scholarship category and the receiving authority. Follow the current instructions issued for your country and chosen university.</p>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Choose your programme", "Check the designated university, eligible degree level, major, teaching language and current intake."],
              ["02", "Confirm the application route", "Type A applications generally go through the relevant dispatching authority; Type B applications are submitted to participating universities."],
              ["03", "Prepare and submit documents", "Follow the receiving authority’s checklist and complete the CSC online application when instructed."],
              ["04", "Selection and follow-up", "Monitor official email and portal updates. The relevant authorities and university conduct the review and admission process."],
            ].map(([number, title, description]) => (
              <div key={number} className="rounded-xl border border-white/10 bg-white/[.06] p-5">
                <div className="text-sm font-black text-[#29ABE2]">{number}</div>
                <h3 className="mt-3 font-extrabold">{title}</h3>
                <p className="mt-2 text-xs leading-6 text-white/60">{description}</p>
              </div>
            ))}
          </div>
          <a href={OFFICIAL_APPLICATION} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#C8102E] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#A50D25]">
            CSC online application system <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </section>

      <section id="university-directory" className="scroll-mt-20 border-y border-slate-200 bg-white px-4 py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[.18em] text-[#C8102E]">University & major finder</p>
              <h2 className="mt-2 text-3xl font-black text-[#1B3A6B] md:text-4xl">Search CSC university options</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">Search by university, major, discipline, province, city or agency code. The supplied file currently contains Master’s major listings only.</p>
            </div>
            <div className="flex items-center gap-2 self-start rounded-xl bg-[#EEF4FF] px-4 py-3 text-xs font-bold text-[#1B3A6B] md:self-auto">
              <BookOpen className="h-4 w-4" /> {level === "masters" ? "Master’s data available" : "Programme data coming soon"}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Study level">
            {[
              ["masters", "Master’s"],
              ["bachelor", "Bachelor’s"],
              ["phd", "PhD"],
            ].map(([key, label]) => (
              <button key={key} type="button" role="tab" aria-selected={level === key}
                onClick={() => setLevel(key as "masters" | "bachelor" | "phd")}
                className={`rounded-xl px-5 py-3 text-sm font-extrabold transition ${level === key ? "bg-[#1B3A6B] text-white shadow-md" : "border border-slate-200 bg-white text-slate-600 hover:border-[#29ABE2] hover:text-[#1B3A6B]"}`}>
                {label}
              </button>
            ))}
          </div>

          {level !== "masters" ? (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
              <GraduationCap className="mx-auto h-10 w-10 text-slate-300" />
              <h3 className="mt-4 text-xl font-black text-[#1B3A6B]">{level === "bachelor" ? "Bachelor’s directory coming soon" : "PhD directory coming soon"}</h3>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-500">This section is intentionally empty for now. University and programme information will be added when the verified dataset is ready.</p>
            </div>
          ) : (
            <>
              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 md:p-5">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                  <input list="csc-directory-suggestions" value={query} onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search university, major, discipline, city or agency code..."
                    className="w-full rounded-xl border border-slate-200 bg-white py-4 pl-12 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#29ABE2] focus:ring-4 focus:ring-[#29ABE2]/10" />
                  <datalist id="csc-directory-suggestions">
                    {searchSuggestions.map((item) => <option key={item.label} value={item.label} />)}
                  </datalist>
                  {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X className="h-4 w-4" /></button>}
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <label className="text-xs font-bold text-slate-600">Province
                    <select value={province} onChange={(e) => { setProvince(e.target.value); setCity(""); }} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-medium text-slate-700 outline-none focus:border-[#29ABE2]">
                      <option value="">All provinces</option>{provinces.map((v) => <option key={v}>{v}</option>)}
                    </select>
                  </label>
                  <label className="text-xs font-bold text-slate-600">City
                    <select value={city} onChange={(e) => setCity(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-medium text-slate-700 outline-none focus:border-[#29ABE2]">
                      <option value="">All cities</option>{cities.map((v) => <option key={v}>{v}</option>)}
                    </select>
                  </label>
                  <label className="text-xs font-bold text-slate-600">Academic discipline
                    <select value={discipline} onChange={(e) => setDiscipline(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-medium text-slate-700 outline-none focus:border-[#29ABE2]">
                      <option value="">All disciplines</option>{disciplines.map((v) => <option key={v}>{v}</option>)}
                    </select>
                  </label>
                  <label className="text-xs font-bold text-slate-600">Directory status
                    <select value={status} onChange={(e) => setStatus(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-medium text-slate-700 outline-none focus:border-[#29ABE2]">
                      <option value="">All statuses</option>
                      {[...new Set(universities.map((u) => u.status))].sort().map((v) => <option key={v}>{v}</option>)}
                    </select>
                  </label>
                </div>
                <div className="mt-4 flex flex-col gap-3 border-t border-slate-200 pt-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span className="text-xs font-bold text-slate-500">University classification</span>
                    {tiers.map((tier) => (
                      <label key={tier} className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-600">
                        <input type="checkbox" checked={selectedTiers.includes(tier)} onChange={() => toggleTier(tier)} className="h-4 w-4 accent-[#C8102E]" />{tier}
                      </label>
                    ))}
                  </div>
                  <label className="flex items-center gap-2 text-xs font-bold text-slate-500">
                    <ArrowUpDown className="h-4 w-4" /> Sort
                    <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
                      <option value="az">A–Z</option><option value="za">Z–A</option><option value="programs">Most major listings</option>
                    </select>
                  </label>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-semibold text-slate-500">{loading ? "Loading university directory…" : `${filtered.length.toLocaleString()} universities · ${majorTotal.toLocaleString()} matching major listings`}</p>
                  <button type="button" onClick={clearFilters} className="inline-flex items-center gap-2 text-xs font-bold text-[#C8102E] hover:underline">
                    <SlidersHorizontal className="h-4 w-4" /> Reset filters
                  </button>
                </div>
              </div>

              {loadError ? (
                <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">The university directory could not be loaded. Please refresh the page.</div>
              ) : loading ? (
                <div className="mt-6 space-y-3">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-24 animate-pulse rounded-2xl bg-slate-100" />)}</div>
              ) : (
                <>
                  <div className="mt-5 space-y-3">
                    {visible.map((u) => {
                      const isOpen = expanded.includes(u.code);
                      return (
                        <article key={u.code} className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-[#29ABE2]/60 hover:shadow-md">
                          <button type="button" onClick={() => toggleExpanded(u.code)} aria-expanded={isOpen}
                            className="flex w-full flex-col gap-3 p-4 text-left sm:flex-row sm:items-center sm:p-5">
                            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#EEF4FF] text-[#1B3A6B]"><GraduationCap className="h-6 w-6" /></div>
                            <div className="min-w-0 flex-1">
                              <h3 className="font-extrabold text-[#1B3A6B]">{u.name}</h3>
                              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                                <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{u.city}, {u.province}</span>
                                <span>Agency code: {u.code}</span>
                              </div>
                              <div className="mt-2 flex flex-wrap gap-1.5">
                                {u.badges.map((badge) => <span key={badge} className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600">{badge}</span>)}
                                <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${u.status === "Found" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{u.status}</span>
                              </div>
                            </div>
                            <div className="flex items-center justify-between gap-3 sm:justify-end">
                              <span className="text-xs font-bold text-slate-500">{u.majorCount ? `${u.majorCount} major listings` : "No major listings"}</span>
                              <ChevronDown className={`h-5 w-5 text-slate-400 transition ${isOpen ? "rotate-180" : ""}`} />
                            </div>
                          </button>
                          {isOpen && (
                            <div className="border-t border-slate-100 bg-slate-50 px-4 py-5 sm:px-6">
                              {u.visibleGroups.length ? (
                                <div className="grid gap-5 md:grid-cols-2">
                                  {u.visibleGroups.map(([group, majors]) => (
                                    <div key={group}>
                                      <h4 className="mb-2 text-xs font-black uppercase tracking-[.12em] text-[#C8102E]">{group} <span className="text-slate-400">({majors.length})</span></h4>
                                      <ul className="grid gap-2 sm:grid-cols-2">
                                        {majors.map((major) => <li key={major} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs leading-5 text-slate-600">{major}</li>)}
                                      </ul>
                                    </div>
                                  ))}
                                </div>
                              ) : <p className="text-sm text-slate-500">The supplied dataset does not contain major listings for this university.</p>}
                              <p className="mt-4 text-[11px] leading-5 text-slate-400">Listings reproduced from the supplied directory file. Confirm the current CSC availability, major title and agency details with the university before applying.</p>
                            </div>
                          )}
                        </article>
                      );
                    })}
                    {!visible.length && <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center"><Search className="mx-auto h-9 w-9 text-slate-300" /><h3 className="mt-3 font-black text-[#1B3A6B]">No matching universities found</h3><p className="mt-1 text-sm text-slate-500">Try another keyword or clear one or more filters.</p><button onClick={clearFilters} className="mt-4 rounded-lg bg-[#1B3A6B] px-4 py-2 text-xs font-bold text-white">Clear all filters</button></div>}
                  </div>
                  {filtered.length > PAGE_SIZE && (
                    <div className="mt-7 flex items-center justify-center gap-4">
                      <button type="button" disabled={page === 1} onClick={() => { setPage((p) => Math.max(1, p - 1)); document.getElementById("university-directory")?.scrollIntoView({ behavior: "smooth" }); }}
                        className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-extrabold text-slate-700 shadow-sm transition hover:border-[#29ABE2] hover:text-[#1B3A6B] disabled:cursor-not-allowed disabled:opacity-40"><ChevronLeft className="h-4 w-4" /> Previous</button>
                      <span className="rounded-xl bg-[#EEF4FF] px-5 py-3.5 text-sm font-black text-[#1B3A6B]">Page {page} of {totalPages}</span>
                      <button type="button" disabled={page === totalPages} onClick={() => { setPage((p) => Math.min(totalPages, p + 1)); document.getElementById("university-directory")?.scrollIntoView({ behavior: "smooth" }); }}
                        className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-extrabold text-slate-700 shadow-sm transition hover:border-[#29ABE2] hover:text-[#1B3A6B] disabled:cursor-not-allowed disabled:opacity-40">Next <ChevronRight className="h-4 w-4" /></button>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </section>

      <section className="bg-slate-50 px-4 py-12">
        <div className="mx-auto max-w-6xl rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
          <h2 className="text-xl font-black text-[#1B3A6B]">Sources & verification</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">For official scholarship rules, application notices and current university eligibility, use the primary sources below. The university-major directory on this page is based on the file supplied for this project and should be treated as a research starting point, not an official CSC award list.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Study in China — CSC official portal", OFFICIAL_CSC],
              ["CSC online application system", OFFICIAL_APPLICATION],
              ["Ministry of Education — CSC programme overview", OFFICIAL_GUIDE],
              ["National university roster — Ministry of Education", "https://www.moe.gov.cn/jyb_xxgk/s5743/s5744/A03/202606/t20260618_1441074.html"],
              ["Project 985 — Ministry of Education", "https://www.moe.gov.cn/srcsite/A22/s7065/200612/t20061206_128833.html"],
              ["Project 211 — Ministry of Education", "https://www.moe.gov.cn/srcsite/A22/s7065/200512/t20051223_82762.html"],
              ["Double First-Class — Ministry of Education", "https://www.moe.gov.cn/srcsite/A22/s7065/202202/t20220211_598710.html"],
              ["C9 League — Nanjing University reference", "https://www.nju.edu.cn/info/1055/480851.htm"],
              ["University roster cross-reference", "https://github.com/roy-tian/cn-universities"],
            ].map(([label, href]) => <a key={label} href={href} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-[#1B3A6B] transition hover:border-[#29ABE2] hover:bg-sky-50">{label}<ExternalLink className="h-4 w-4 shrink-0 text-[#C8102E]" /></a>)}
          </div>
          <p className="mt-5 text-[11px] leading-5 text-slate-400">University classifications such as C9, Project 985, Project 211 and Double First-Class are descriptive labels from the supplied dataset. They do not indicate scholarship approval or guarantee admission.</p>
        </div>
      </section>

      <section className="bg-[#0A1628] px-4 py-14 text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div><p className="text-xs font-black uppercase tracking-[.18em] text-[#29ABE2]">Need application guidance?</p><h2 className="mt-2 text-2xl font-black md:text-3xl">Plan your China scholarship application with GL Education</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-white/60">Get help understanding university requirements, document preparation and application steps.</p></div>
          <a href="https://wa.me/8801901923239?text=Hello%20GL%20Education%2C%20I%20would%20like%20guidance%20about%20the%20CSC%20scholarship." target="_blank" rel="noreferrer" className="shrink-0 rounded-xl bg-[#C8102E] px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#A50D25]">Talk to GL Education</a>
        </div>
      </section>
    </main>
  );
}
