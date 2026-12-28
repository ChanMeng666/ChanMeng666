// Read what the YouTube channel publicly shows and write youtube/videos.yaml.
//
// youtube/channel.yaml is the curated register (kind, project, playlists, the
// decisions). This file is the other half: the title and the full description
// of every PUBLIC video and Short, exactly as a signed-out visitor gets them,
// so a description can be read, diffed and rewritten without opening Studio.
// Unlisted and private videos are invisible to it by construction.
//
//   node scripts/capture-youtube.mjs
//   node scripts/capture-youtube.mjs --import-public  (JSON on stdin, see youtube/README.md)
//
// Needs yt-dlp (on PATH, or YT_DLP=<path>, or D:\yt-dlp\yt-dlp.exe) and the
// network, so it is not part of `npm run build` or `npm run check`. It ends by
// listing ids that are public on YouTube but missing from channel.yaml, and
// the other way round. Views keep their historical maximum.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import yaml from "js-yaml";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(repoRoot, "youtube", "videos.yaml");
const REGISTER = path.join(repoRoot, "youtube", "channel.yaml");
const CHANNEL = "https://www.youtube.com/@ChanMeng666";

const bin = process.env.YT_DLP
  ?? (fs.existsSync("D:/yt-dlp/yt-dlp.exe") ? "D:/yt-dlp/yt-dlp.exe" : "yt-dlp");
const ytdlp = (args) =>
  execFileSync(bin, ["--no-warnings", "--encoding", "utf-8", ...args], { encoding: "utf8", maxBuffer: 1 << 28 });

const idsOf = (tab) =>
  ytdlp(["--flat-playlist", "--print", "%(id)s", `${CHANNEL}/${tab}`]).split(/\r?\n/).filter(Boolean);

const previous = fs.existsSync(OUT) ? yaml.load(fs.readFileSync(OUT, "utf8")) : null;
const register = yaml.load(fs.readFileSync(REGISTER, "utf8"));
const oldViews = new Map((previous?.videos ?? []).map((v) => [v.id, v.views]));

function record({ id, tab, title, uploadedUtc, seconds, description, views }) {
  const readings = [oldViews.get(id), views].filter(Number.isFinite);
  return {
    id, tab, title, uploadedUtc, seconds,
    ...(readings.length && { views: Math.max(...readings) }),
    links: [...new Set(description.match(/https?:\/\/[^\s)]+/g) ?? [])],
    description: description.replace(/\r\n/g, "\n").trim(),
  };
}

function capture() {
  const videos = [];
  for (const tab of ["videos", "shorts"]) {
    for (const id of idsOf(tab)) {
      const j = JSON.parse(ytdlp([
        "--skip-download", "--ignore-no-formats-error",
        "--print", "%(.{id,title,description,duration,upload_date,view_count})j",
        `https://www.youtube.com/watch?v=${id}`,
      ]));
      const d = j.upload_date;
      videos.push(record({
        id, tab, title: j.title, description: j.description ?? "", seconds: j.duration, views: j.view_count,
        uploadedUtc: d ? `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}` : null,
      }));
    }
  }
  return { asOf: new Date().toISOString().slice(0, 10), videos };
}

// Accept only new regular uploads already curated in the public register.
function importPublic() {
  const { asOf, videos } = JSON.parse(fs.readFileSync(0, "utf8"));
  const date = /^\d{4}-\d{2}-\d{2}$/;
  if (!previous || !date.test(asOf) || asOf < previous.asOf || !Array.isArray(videos) || !videos.length)
    throw new Error("Expected dated public additions to an existing capture");
  const seen = new Set(oldViews.keys());
  const added = videos.map(({ id, visibility, title, uploadedUtc, seconds, description, views }) => {
    const row = register.videos.find((v) => v.id === id);
    if (visibility !== "Public" || !/^[\w-]{11}$/.test(id) || seen.has(id) || !row ||
        row.kind === "short" || row.title !== title || !date.test(uploadedUtc) || uploadedUtc > asOf ||
        !Number.isInteger(seconds) || seconds <= 0 || typeof description !== "string" || !description.trim())
      throw new Error("Expected a new public video matching channel.yaml");
    if (views !== undefined && (!Number.isSafeInteger(views) || views < 0))
      throw new Error("Expected views to be a non-negative safe integer when supplied");
    seen.add(id);
    return record({ id, tab: "videos", title, uploadedUtc, seconds, description, views });
  });
  if (seen.size !== register.counts.public || seen.size !== register.videos.length ||
      register.videos.some((v) => !seen.has(v.id)))
    throw new Error("Check public IDs and counts in channel.yaml before importing");
  return {
    asOf,
    lastFullCapture: previous.lastFullCapture ?? previous.asOf,
    additions: [...(previous.additions ?? []), { asOf, ids: added.map((v) => v.id) }],
    videos: [...added, ...previous.videos],
  };
}

const { videos, ...scope } = process.argv.includes("--import-public") ? importPublic() : capture();
const counts = {
  videos: videos.filter((v) => v.tab === "videos").length,
  shorts: videos.filter((v) => v.tab === "shorts").length,
};

const header = `# =============================================================================
# YouTube public videos — @ChanMeng666 — titles and descriptions as published
# =============================================================================
# GENERATED by \`npm run capture:youtube\` (scripts/capture-youtube.mjs) from the
# public pages or verified public Studio additions. Do not hand-edit. To change a title or a description,
# change it in YouTube Studio (youtube/README.md says how), then capture again.
# The curated half (kind, project, playlists, decisions) is channel.yaml.
# Public videos and Shorts only. \`uploadedUtc\` is YouTube's UTC date, which can
# be one day behind the Auckland date in channel.yaml. \`views\` is a historical
# maximum, omitted when unknown. Additions list targeted updates since the
# last full capture. Other rows retain their original readings.
# =============================================================================

`;
const body = yaml.dump(
  { ...scope, counts, videos },
  { lineWidth: -1, noRefs: true },
);
fs.writeFileSync(OUT, header + body);
console.log(`capture-youtube: ${videos.length} public videos → youtube/videos.yaml`);

const registered = new Set((register.videos ?? []).map((v) => v.id));
const live = new Set(videos.map((v) => v.id));
const unregistered = [...live].filter((id) => !registered.has(id));
const gone = [...registered].filter((id) => !live.has(id));
if (unregistered.length) console.log(`  public but not in channel.yaml: ${unregistered.join(", ")}`);
if (gone.length) console.log(`  in channel.yaml but no longer public: ${gone.join(", ")}`);
const bare = videos.filter((v) => !v.links.length).map((v) => v.id);
if (bare.length) console.log(`  descriptions with no link: ${bare.join(", ")}`);
if (unregistered.length || gone.length) process.exitCode = 1;
