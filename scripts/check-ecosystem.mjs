#!/usr/bin/env node
// Repo-lineage gate: docs/ecosystem/lineage.yaml (+ optional private
// lineage.private.yaml overlay, resolved by lib/workspace.mjs: the private repo
// ChanMeng666-private at the same relative path).
//
//   node scripts/check-ecosystem.mjs           offline structural checks
//   node scripts/check-ecosystem.mjs --live    also compare against GitHub (needs `gh`; REST only)
//
// Offline mode never requires the private overlay (CI has none); when it is
// present it is merged in and checked too. This is topology only: it is not
// loaded by load-profile and holds no career copy.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import yaml from "js-yaml";
import { loadProfile } from "./lib/load-profile.mjs";
import { hasMusicVideoMedia } from "./lib/films.mjs";
import { privatePath } from "./lib/workspace.mjs";

const root = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const dir = path.join(root, "docs", "ecosystem");
const live = process.argv.includes("--live");
const errors = [];
const err = (m) => errors.push(m);

const pub = yaml.load(fs.readFileSync(path.join(dir, "lineage.yaml"), "utf8"));
const privPath = privatePath("docs/ecosystem/lineage.private.yaml");
const priv = fs.existsSync(privPath) ? yaml.load(fs.readFileSync(privPath, "utf8")) : null;

const pubRepos = pub.repos ?? [];
const privRepos = priv?.repos ?? [];
const allRepos = [...pubRepos, ...privRepos];
const repoKeys = new Set();
const pubKeys = new Set(pubRepos.map((r) => r.repo));
for (const r of allRepos) {
  if (!/^[\w.-]+\/[\w.-]+$/.test(r.repo ?? "")) err(`repo key not owner/name: ${r.repo}`);
  if (repoKeys.has(r.repo)) err(`duplicate repo across public+private: ${r.repo}`);
  repoKeys.add(r.repo);
}

const entities = new Map([...(pub.entities ?? []), ...(priv?.entities ?? [])].map((e) => [e.id, e]));
const families = new Map([...(pub.families ?? []), ...(priv?.families ?? [])].map((f) => [f.id, f]));
const pubEntityIds = new Set((pub.entities ?? []).map((e) => e.id));
const pubFamilyIds = new Set((pub.families ?? []).map((f) => f.id));

// ---- public file must be self-contained and carry nothing sensitive
for (const r of pubRepos) if (r.sensitive) err(`public file contains sensitive repo: ${r.repo}`);
for (const r of pubRepos) {
  if (!pubFamilyIds.has(r.family)) err(`public repo ${r.repo}: family "${r.family}" not defined in the public file`);
  if (!pubEntityIds.has(r.entity)) err(`public repo ${r.repo}: entity "${r.entity}" not defined in the public file`);
}
for (const f of pub.families ?? []) {
  if (!pubEntityIds.has(f.entity)) err(`public family ${f.id}: entity "${f.entity}" not in the public file`);
}
if (priv) {
  const sensKeys = privRepos.map((r) => r.repo.split("/")[1]);
  const pubText = fs.readFileSync(path.join(dir, "lineage.yaml"), "utf8");
  for (const n of sensKeys) if (pubText.includes(n)) err(`public file mentions private-overlay repo name "${n}"`);
}

// ---- resolution
for (const r of allRepos) {
  if (!families.has(r.family)) err(`repo ${r.repo}: unknown family "${r.family}"`);
  if (!entities.has(r.entity)) err(`repo ${r.repo}: unknown entity "${r.entity}"`);
}
for (const f of families.values()) if (!entities.has(f.entity)) err(`family ${f.id}: unknown entity "${f.entity}"`);
for (const f of families.values())
  for (const t of f.timeline ?? [])
    for (const x of t.repos ?? []) if (!repoKeys.has(x)) err(`family ${f.id} timeline: unknown repo ${x}`);
for (const t of priv?.timelineAdditions ?? []) {
  if (!families.has(t.family)) err(`timelineAdditions: unknown family ${t.family}`);
  for (const x of t.repos ?? []) if (!repoKeys.has(x)) err(`timelineAdditions: unknown repo ${x}`);
}
for (const f of pub.families ?? []) if (f.detail && !fs.existsSync(path.join(root, f.detail))) err(`family ${f.id}: detail file missing ${f.detail}`);

// ---- relations
const vocab = new Set(Object.keys(pub.relationTypes ?? {}));
const assetIds = new Set((pub.nonGitAssets ?? []).map((a) => a.id));
function checkEndpoint(rel, which, v, scopeKeys, scopeLabel) {
  if (typeof v !== "string") return err(`relation ${rel.from} ${rel.type}: ${which} missing`);
  const m = v.match(/^(external|url|entity|asset):(.+)$/);
  if (!m) {
    if (!repoKeys.has(v)) err(`relation ${rel.from} ${rel.type} ${v}: ${which} is not a known repo`);
    else if (!scopeKeys.has(v)) err(`relation ${rel.from} ${rel.type} ${v}: ${which} is not in the ${scopeLabel} file`);
    return;
  }
  const [, kind, val] = m;
  if (kind === "entity" && !entities.has(val)) err(`relation ${rel.from}: unknown entity ref ${v}`);
  if (kind === "asset" && !assetIds.has(val)) err(`relation ${rel.from}: unknown asset ref ${v}`);
  if (kind === "url" && !/^https?:\/\//.test(val)) err(`relation ${rel.from}: url ref must be http(s): ${v}`);
}
const privKeys = new Set(privRepos.map((r) => r.repo));
const bothKeys = new Set([...pubKeys, ...privKeys]);
function checkRelations(rels, scopeKeys, label) {
  for (const rel of rels ?? []) {
    if (!vocab.has(rel.type)) err(`relation ${rel.from} -> ${rel.to}: type "${rel.type}" not in relationTypes`);
    if (/^(external|url|entity|asset):/.test(rel.from ?? "") || !repoKeys.has(rel.from))
      err(`relation "from" must be a known repo: ${rel.from}`);
    else if (!scopeKeys.has(rel.from)) err(`relation from ${rel.from} is not in the ${label} file`);
    checkEndpoint(rel, "to", rel.to, scopeKeys, label);
    if (["fork-of", "mirror-of"].includes(rel.type) && !/^external:[\w.-]+\/[\w.-]+$/.test(rel.to) && !repoKeys.has(rel.to))
      err(`relation ${rel.from} ${rel.type}: upstream must be external:owner/name or a repo, got ${rel.to}`);
  }
}
checkRelations(pub.relations, pubKeys, "public");
checkRelations(priv?.relations, bothKeys, "overlay (public+private)");
// public relations must not touch private repos (also guaranteed by scope check above)

// ---- topicHomes (rendered into archlang-context.md): each home names a public-catalog repo and a path
const topics = new Set();
for (const t of pub.topicHomes ?? []) {
  if (typeof t.topic !== "string" || !t.topic) { err("topicHomes: row without a topic"); continue; }
  if (topics.has(t.topic)) err(`topicHomes: duplicate topic "${t.topic}"`);
  topics.add(t.topic);
  if (!Array.isArray(t.homes) || !t.homes.length) err(`topicHomes "${t.topic}": no homes`);
  for (const h of t.homes ?? []) {
    if (!pubKeys.has(h.repo)) err(`topicHomes "${t.topic}": repo not in the public catalog: ${h.repo}`);
    if (typeof h.path !== "string" || !h.path || /^[A-Za-z]:|^\/|\.\./.test(h.path)) err(`topicHomes "${t.topic}": path must be repo-relative: ${h.path}`);
  }
}

// ---- career-DB cross-references
const profile = loadProfile();
const projectIds = new Set((profile.projects ?? []).map((p) => p.id));
const orgIds = new Set((profile.organizations ?? []).map((o) => o.id));
const collabIds = new Set((profile.collaborators ?? []).map((c) => c.id));
const workIds = new Set([...(profile.work ?? []), ...(profile.volunteer ?? [])].map((w) => w.id));
for (const r of allRepos) if (r.catalogId && !projectIds.has(r.catalogId)) err(`repo ${r.repo}: catalogId "${r.catalogId}" not in data/profile projects`);
for (const e of entities.values()) {
  if (e.orgId && !orgIds.has(e.orgId) && !collabIds.has(e.orgId)) err(`entity ${e.id}: orgId "${e.orgId}" not in organizations/collaborators`);
  if (e.workId && !workIds.has(e.workId)) err(`entity ${e.id}: workId "${e.workId}" not in work/volunteer`);
}
// forks and listing submissions of other people's repos are never Chan's own project
for (const r of allRepos)
  if (["fork", "listing-submission"].includes(r.role) && r.entity === "external-upstreams" && r.ownProject !== false)
    err(`repo ${r.repo}: role ${r.role} under external-upstreams must carry ownProject: false`);
for (const r of allRepos) if (r.role === "listing-submission" && r.ownProject !== false) err(`repo ${r.repo}: listing-submission must carry ownProject: false`);
// Chan's per-repo judgement (2026-10-06): optional, but closed vocabularies when present.
const STAGES = ["building", "maintained", "paused", "done", "handed-over"];
const SHOWCASE = ["flagship", "featured", "listed", "hidden"];
for (const r of allRepos) {
  if (r.stage !== undefined && !STAGES.includes(r.stage)) err(`repo ${r.repo}: stage "${r.stage}" not one of ${STAGES.join(" | ")}`);
  if (r.showcase !== undefined && !SHOWCASE.includes(r.showcase)) err(`repo ${r.repo}: showcase "${r.showcase}" not one of ${SHOWCASE.join(" | ")}`);
  if (r.positioning !== undefined && (typeof r.positioning !== "string" || !r.positioning.trim())) err(`repo ${r.repo}: positioning must be a non-empty string`);
  // a repo that maps to a career project may not contradict that project's tier
  if (r.showcase === "flagship" && r.catalogId && (profile.projects ?? []).find((p) => p.id === r.catalogId)?.tier !== "flagship")
    err(`repo ${r.repo}: showcase flagship but data/profile project "${r.catalogId}" is not tier flagship (the shard is the authority: change it there first)`);
}
// product-film register (data/profile/45-showcase.yaml `productFilms`): one film on show per product
const repoByKey = new Map(allRepos.map((r) => [r.repo, r]));
const showcaseIds = new Set((profile.showcase ?? []).map((s) => s.id));
const filmRole = (key, where) => {
  const r = repoByKey.get(key);
  if (!r) return err(`productFilms ${where}: ${key} is not in the lineage catalog`);
  if (!["promo-film", "demo"].includes(r.role)) err(`productFilms ${where}: ${key} has role ${r.role}, expected promo-film or demo`);
};
const shownPerProduct = new Map();
for (const f of profile.productFilms ?? []) {
  const where = `"${f.title}"`;
  if (f.projectId && !projectIds.has(f.projectId)) err(`productFilms ${where}: projectId "${f.projectId}" not in data/profile projects`);
  if (f.showcaseId && !showcaseIds.has(f.showcaseId)) err(`productFilms ${where}: showcaseId "${f.showcaseId}" not in showcase`);
  filmRole(f.filmRepo, where);
  for (const n of f.notDisplayed ?? []) {
    filmRole(n.filmRepo, where);
    if (n.filmRepo === f.filmRepo) err(`productFilms ${where}: ${n.filmRepo} is both displayed and notDisplayed`);
  }
  if (f.kind === "product") {
    if (!f.projectId) err(`productFilms ${where}: kind product needs a projectId`);
    else if (shownPerProduct.has(f.projectId)) err(`productFilms: project "${f.projectId}" shows two product films (${shownPerProduct.get(f.projectId)} and ${where}); the rule is one per product`);
    else shownPerProduct.set(f.projectId, where);
  }
}
// Filmography: independent editions have no project or repo. All films on
// /films need first-party playback. A product shows only its primary film.
{
  const FILM_ROLES = ["promo-film", "demo", "music-video", "explainer"];
  const filmRepo = (key, where) => {
    const r = repoByKey.get(key);
    if (!r) return err(`films ${where}: ${key} is not in the lineage catalog`);
    if (!FILM_ROLES.includes(r.role)) err(`films ${where}: ${key} has role ${r.role}, expected ${FILM_ROLES.join(" | ")}`);
  };
  // repoPublic says whether the film's repo may be linked; it must match the repo's visibility in the catalog.
  const repoPublic = (row, where) => {
    const r = repoByKey.get(row.repo);
    if (!r) return;
    if (row.repoPublic !== (r.visibility === "public"))
      err(`films ${where}: repoPublic is ${row.repoPublic}, but ${row.repo} is ${r.visibility} in the lineage catalog`);
  };
  const channel = yaml.load(fs.readFileSync(path.join(root, "youtube/channel.yaml"), "utf8"));
  const captures = yaml.load(fs.readFileSync(path.join(root, "youtube/videos.yaml"), "utf8"));
  const editionCollections = new Set();
  const collectionIds = new Set();
  for (const c of profile.filmCollections ?? []) {
    if (collectionIds.has(c.id)) err(`filmCollections: duplicate id "${c.id}"`);
    collectionIds.add(c.id);
    if (c.kind === "editions") {
      editionCollections.add(c.id);
      if (!profile.films?.some((f) => f.collection === c.id))
        err(`filmCollections "${c.id}": missing independent editions`);
    } else {
      filmRepo(c.repo, `collection "${c.id}"`);
      repoPublic(c, `collection "${c.id}"`);
    }
    if (c.projectId && !projectIds.has(c.projectId)) err(`filmCollections "${c.id}": projectId "${c.projectId}" not in data/profile projects`);
  }
  const filmIds = new Set();
  const primaryRepo = new Map();
  for (const f of profile.films ?? []) {
    const where = `"${f.id}"`;
    if (filmIds.has(f.id)) err(`films: duplicate id ${where}`);
    filmIds.add(f.id);
    const independent = f.source === "independent";
    if (independent !== editionCollections.has(f.collection))
      err(`films ${where}: source must match its collection`);
    if (independent) {
      const id = f.youtubeId;
      const curated = channel.videos.filter((v) => v.id === id);
      const captured = captures.videos.filter((v) => v.id === id);
      if (!id || curated.length !== 1 || curated[0].kind !== "music-video" ||
          captured.length !== 1 || captured[0].tab !== "videos" ||
          captured[0].title !== curated[0].title || captured[0].uploadedUtc !== f.date ||
          Math.round(captured[0].seconds) !== f.seconds)
        err(`films ${where}: expected one matching public music video in both YouTube registers`);
      if (profile.films.some((other) => other !== f && (other.youtubeId === id || other.shortYoutubeId === id)))
        err(`films ${where}: duplicate YouTube id`);
    } else {
      filmRepo(f.repo, where);
      repoPublic(f, where);
    }
    if (f.onFilmsPage && !(f.media?.mp4 || f.media?.hls)) err(`films ${where}: onFilmsPage needs media.mp4 or media.hls`);
    if (f.onFilmsPage && f.kind === "music-video" && !hasMusicVideoMedia(f))
      err(`films ${where}: expected a first-party HLS master and matching poster under /media/mv/${f.collection}/`);
    if (f.projectId && !projectIds.has(f.projectId)) err(`films ${where}: projectId "${f.projectId}" not in data/profile projects`);
    if (f.showcaseId && !showcaseIds.has(f.showcaseId)) err(`films ${where}: showcaseId "${f.showcaseId}" not in showcase`);
    if (f.collection && !collectionIds.has(f.collection)) err(`films ${where}: collection "${f.collection}" not in filmCollections`);
    if (f.kind === "music-video" && !f.collection) err(`films ${where}: a music video needs a collection`);
    if (f.kind === "explainer" && !f.collection) err(`films ${where}: an explainer film needs a collection`);
    if (!f.onFilmsPage && !f.notShownReason) err(`films ${where}: a film kept off /films needs notShownReason`);
    if (f.primary) {
      if (f.kind !== "product-film" || !f.projectId) err(`films ${where}: primary is for a product-film with a projectId`);
      else if (primaryRepo.has(f.projectId)) err(`films: project "${f.projectId}" has two primary films`);
      else primaryRepo.set(f.projectId, f.repo);
    }
  }
  if (profile.films)
    for (const p of profile.productFilms ?? []) {
      if (p.kind !== "product") continue;
      const repo = primaryRepo.get(p.projectId);
      if (!repo) err(`films: productFilms shows "${p.title}" but no film of "${p.projectId}" is marked primary`);
      else if (repo !== p.filmRepo) err(`films: the primary film of "${p.projectId}" is from ${repo}, productFilms shows ${p.filmRepo}`);
    }
}
// agent skills (data/profile/47-agent-skills.yaml): every live skill repo is listed, and a released skill carries Chan's id
{
  const rows = profile.agentSkills ?? [];
  const listed = new Set(rows.map((r) => r.repo));
  for (const r of allRepos)
    if (r.role === "skill" && !r.archived && r.repo.startsWith("ChanMeng666/") && !listed.has(r.repo) && r.ownProject !== false)
      err(`agent skills: ${r.repo} has role skill in the catalog but no row in 47-agent-skills.yaml`);
  for (const r of rows) {
    if (r.scope === "released") {
      if (!r.id.startsWith("chanmeng-") || r.repo !== `ChanMeng666/${r.id}`) err(`agent skills: released row "${r.id}" must be named chanmeng-* and match its repo`);
      for (const s of r.skills) if (!s.startsWith("chanmeng-")) err(`agent skills: "${r.id}" holds a skill without the prefix: ${s}`);
    }
    if (r.scope === "product" && !r.namingException) err(`agent skills: product row "${r.id}" needs namingException`);
    if (r.projectId && !projectIds.has(r.projectId)) err(`agent skills: "${r.id}" projectId "${r.projectId}" not in data/profile projects`);
  }
}

// film repos carry their kind in their name (Chan, 2026-10-31); an org's repo is not hers to name
for (const r of allRepos) {
  if (!r.repo.startsWith("ChanMeng666/") || r.archived === undefined) continue;
  const name = r.repo.split("/")[1];
  if (["promo-film", "music-video", "explainer"].includes(r.role) && !/^(film|mv|explainer)-/.test(name)) err(`repo ${r.repo}: a film repo is named film-*, mv-* or explainer-*`);
}

// open questions
for (const q of [...(pub.openQuestions ?? []), ...(priv?.openQuestions ?? [])])
  for (const x of q.affects ?? []) if (!repoKeys.has(x)) err(`openQuestion ${q.id}: affects unknown repo ${x}`);

// ---- live drift
// REST only (`gh api`): GraphQL is blocked in some cloud sessions.
function gh(args) {
  return JSON.parse(execFileSync("gh", args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }));
}
if (live) {
  const owner = pub.scope.personalAccount;
  // /user/repos lists private repos too; it must run as the owner's own login.
  let login = null;
  try { login = gh(["api", "user"]).login; } catch { /* an app or CI token has no user */ }
  if (login?.toLowerCase() !== owner.toLowerCase()) {
    console.error(`check-ecosystem --live: gh must be authenticated as ${owner} (got ${login ?? "no user"}); private repos are invisible otherwise`);
    process.exit(1);
  }
  const pages = gh(["api", "--paginate", "--slurp", "user/repos?affiliation=owner&per_page=100"]);
  const list = pages.flat().filter((r) => r.owner?.login?.toLowerCase() === owner.toLowerCase());
  const liveMap = new Map(list.map((r) => [`${owner}/${r.name}`, { isArchived: r.archived, isPrivate: r.private }]));
  for (const key of pub.scope.orgRepoAllowlist) {
    // Still Chan's work, but her access ended with the engagement: nothing to compare.
    if (allRepos.find((r) => r.repo === key)?.accessRevoked) continue;
    try {
      const j = gh(["api", `repos/${key}`]);
      liveMap.set(key, { isArchived: j.archived, isPrivate: j.private });
    } catch {
      err(`live: allowlisted org repo ${key} cannot be viewed (renamed, deleted or no access)`);
    }
  }
  for (const k of liveMap.keys()) if (!repoKeys.has(k)) err(`live: ${k} exists on GitHub but is not in the catalog`);
  for (const r of allRepos) {
    const l = liveMap.get(r.repo);
    if (!l) {
      if (!pub.scope.orgRepoAllowlist.includes(r.repo) && r.repo.startsWith(owner + "/")) err(`live: ${r.repo} is in the catalog but not on GitHub`);
      continue;
    }
    if (!!l.isArchived !== !!r.archived) err(`live: ${r.repo} archived=${l.isArchived} on GitHub, catalog says ${r.archived}`);
    const vis = l.isPrivate ? "private" : "public";
    if (vis !== r.visibility) err(`live: ${r.repo} is ${vis} on GitHub, catalog says ${r.visibility}`);
  }
  for (const key of pub.scope.orgRepoAllowlist) if (!repoKeys.has(key)) err(`allowlisted org repo ${key} missing from catalog`);
}

const mode = live ? "live" : "offline";
const overlay = priv ? "with private overlay" : "no private overlay";
if (errors.length) {
  console.error(`check-ecosystem (${mode}, ${overlay}): ${errors.length} problem(s)`);
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}
console.log(`check-ecosystem OK (${mode}, ${overlay}): ${pubRepos.length} public + ${privRepos.length} private repos, ${families.size} families, ${entities.size} entities`);
