// Only the earlier project music videos belong on the README wall and in
// the Suno song lookup. Playback and YouTube availability do not decide this.
export function isProjectMusicVideo(film) {
  return film.kind === "music-video" && film.source !== "independent";
}

export function hasMusicVideoMedia({ collection, media }) {
  const stream = /^\/media\/mv\/([a-z0-9-]+)\/([a-z0-9-]+)\/master\.m3u8$/.exec(media?.hls);
  return !!stream && stream[1] === collection &&
    media.poster === `/media/mv/${collection}/${stream[2]}/poster.jpg`;
}
