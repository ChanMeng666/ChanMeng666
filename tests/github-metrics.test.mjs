import test from "node:test";
import assert from "node:assert/strict";
import { parseRepoSlug, findGithubSlug, ghApi } from "../scripts/lib/github-metrics.mjs";

const canonical = "https://github.com/example-org/package.name_2";
const slug = { owner: "example-org", repo: "package.name_2" };

test("canonical repositories and clone URLs resolve to the same slug", () => {
  assert.deepEqual(parseRepoSlug(canonical), slug);
  assert.deepEqual(parseRepoSlug(canonical + ".git"), slug);
  assert.deepEqual(findGithubSlug({ repoUrl: canonical, url: "https://github.com/other/repo" }), slug);
  assert.deepEqual(findGithubSlug({ url: "https://example.org", extraLinks: [{ url: canonical }] }), slug);
});

test("reject noncanonical links and invalid slug components", () => {
  for (const url of [
    null, 1, "", "http://github.com/example/repo", "https://example.org/example/repo",
    "https://user@github.com/example/repo", "https://github.com:443/example/repo",
    "https://github.com/example/..git", "https://github.com/example/...git",
    "https://github.com/example--org/repo", "https://github.com/other/../example/repo",
    ...["/", "/tree/main", "?a=b", "#heading", "%2Fextra", " space", ";", "\n"].map(s => canonical + s),
  ]) assert.equal(parseRepoSlug(url), null, String(url));
});

test("gh receives one endpoint argument without a shell and JSON errors propagate", () => {
  const endpoint = "repos/example-org/package.name_2";
  const result = ghApi(endpoint, (file, args, options) => {
    assert.equal(file, "gh");
    assert.deepEqual(args, ["api", endpoint]);
    assert.ok(!options.shell);
    return '{"stargazers_count":7}';
  });
  assert.equal(result.stargazers_count, 7);
  assert.throws(() => ghApi(endpoint, () => "invalid"), SyntaxError);
});
