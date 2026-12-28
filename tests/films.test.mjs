import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import Ajv from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { loadProfile } from "../scripts/lib/load-profile.mjs";
import { hasMusicVideoMedia, isProjectMusicVideo } from "../scripts/lib/films.mjs";

const read = (file) => JSON.parse(fs.readFileSync(new URL(file, import.meta.url), "utf8"));
const profile = loadProfile();
const group = profile.filmCollections.find((c) => c.id === "rising-tide");
const editions = profile.films.filter((f) => f.collection === group.id);

test("Rising Tide keeps both first-party streams paired with their own public uploads", () => {
  const [published] = read("../dist/films.json").musicVideos;
  assert.equal(published.id, group.id);
  assert.equal(group.kind, "editions");
  assert.equal(published.kind, group.kind);
  assert.equal(published.films.length, 2);
  for (const [i, slug, folder, youtubeId] of [
    [0, "sound-design", "01-sound-design-v1", "wRLjzl73Yq0"],
    [1, "music-only", "02-music-only-v1", "deKJTVJBx_I"],
  ]) {
    const film = published.films[i];
    const base = `/media/mv/rising-tide/${folder}`;
    assert.equal(film.id, `rising-tide-${slug}`);
    assert.equal(film.seconds, 233);
    assert.equal(film.youtube, `https://youtu.be/${youtubeId}`);
    assert.deepEqual(film.media, { poster: `${base}/poster.jpg`, hls: `${base}/master.m3u8` });
    assert.equal(isProjectMusicVideo(editions[i]), false);
  }
  const earlier = profile.films.find((f) => f.id === "a-drizzle-in-october");
  assert.ok(isProjectMusicVideo(earlier));
  assert.ok(profile.films.filter((f) => f.onFilmsPage && f.kind === "music-video").every(hasMusicVideoMedia));
});

test("independent editions require local, matching playback files and cannot claim a project", () => {
  const ajv = addFormats(new Ajv({ strict: false }));
  const schema = read("../schema/profile.schema.json");
  ajv.addSchema(schema);
  const valid = ajv.getSchema(schema.$id + "#/properties/films/items");
  const validGroup = ajv.getSchema(schema.$id + "#/properties/filmCollections/items");
  const [film, other] = editions;
  assert.ok(valid(film) && validGroup(group));
  for (const field of ["repo", "repoPublic", "projectId"]) {
    const project = profile.filmCollections.find((c) => c.projectId);
    assert.ok(!validGroup({ ...group, [field]: project[field] }));
    assert.ok(!valid({ ...film, [field]: project[field] }));
  }
  assert.ok(!valid({ ...film, youtubeId: undefined }));
  assert.ok(!valid({ ...film, source: undefined }));
  for (const media of [
    { poster: film.media.poster },
    { hls: film.media.hls },
    { ...film.media, hls: "https://example.org/master.m3u8" },
    { ...film.media, poster: "//example.org/poster.jpg" },
    { ...film.media, hls: "/media/mv/rising-tide/../master.m3u8" },
  ]) {
    assert.ok(!valid({ ...film, media }));
    assert.ok(!hasMusicVideoMedia({ ...film, media }));
  }
  assert.ok(!hasMusicVideoMedia({ ...film, media: { ...film.media, poster: other.media.poster } }));
});
