import { scene, escapeXML, seasons, pets, crops } from "./art.js";
export const day = 86400000;
export const dateKey = (t) => new Date(t).toISOString().slice(0, 10);
export function repoPath(s) {
  const path = String(s)
    .trim()
    .replace(/^https:\/\/github\.com\//i, "")
    .replace(/\/$/, "")
    .replace(/\.git$/, "");
  if (
    !/^[a-z0-9][a-z0-9-]{0,38}\/[a-z0-9_.-]{1,100}$/i.test(path) ||
    /\/\.{1,2}$/.test(path)
  )
    throw Error("owner/repo");
  return path;
}
export function validate(f) {
  if (
    !f ||
    (f.privateId !== undefined && !/^[A-F0-9]{12}$/.test(f.privateId)) ||
    repoPath(f.repo) !== f.repo ||
    typeof f.name !== "string" ||
    !f.name.trim() ||
    f.name.length > 32 ||
    /[\x00-\x1f]/.test(f.name) ||
    !pets.includes(f.pet) ||
    !crops.includes(f.crop) ||
    ![...seasons, "auto"].includes(f.season)
  )
    throw Error("Invalid farm settings");
  return f;
}
export async function load(
  repo,
  token = "",
  now = Date.now(),
  request = fetch,
) {
  const date = dateKey(now),
    start = Date.parse(date) - 27 * day,
    days = Array(28).fill(0);
  const base = "https://api.github.com/repos/" + repoPath(repo);
  const headers = { Accept: "application/vnd.github+json" };
  if (token) headers.Authorization = "Bearer " + token;
  async function get(url) {
    const res = await request(url, {
      headers,
      redirect: "error",
      signal: AbortSignal.timeout(20000),
    });
    if (res.status === 409 && url !== base) return [];
    if (!res.ok) throw Error("GitHub HTTP " + res.status);
    return res.json();
  }
  const meta = await get(base);
  const seen = new Set(),
    rows = [];
  for (let page = 1; ; page++) {
    const list = await get(
      base +
        "/commits?per_page=100&since=" +
        new Date(start).toISOString() +
        "&until=" +
        new Date(now).toISOString() +
        "&page=" +
        page,
    );
    for (const c of list) {
      const i = Math.floor((Date.parse(c.commit.committer.date) - start) / day);
      if (i >= 0 && i < 28 && !seen.has(c.sha)) {
        days[i]++;
        seen.add(c.sha);
        rows.push([c.sha, i]);
      }
    }
    if (list.length < 100) break;
    if (page === 50) throw Error("5000+ commits / 28 days");
  }
  return {
    date,
    days,
    private:
      meta.private === true ||
      ["private", "internal"].includes(meta.visibility),
    rows,
    stars: meta.stargazers_count,
    branch: meta.default_branch,
  };
}
export const total = (d) => d.days.reduce((a, b) => a + b, 0);
export const active = (d) => d.days.filter(Boolean).length;
export function card(f, d) {
  if (f.localId || f.privateId || d.private) {
    const safe = { ...f, name: "Hidden Meadow", repo: "Private farm" };
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" width="1152" height="456" viewBox="0 0 1152 456"><title>GitValley · Hidden Meadow</title>' +
      scene(safe, d) +
      "</svg>"
    );
  }
  const label = escapeXML(f.name),
    repo = escapeXML(f.repo);
  const title =
    Array.from(f.name).length > 16
      ? escapeXML(Array.from(f.name).slice(0, 15).join("") + "…")
      : label;
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="1152" height="552" viewBox="0 0 1152 552"><title>' +
    label +
    " · " +
    repo +
    '</title><rect width="1152" height="552" fill="#fff5d7"/>' +
    scene(f, d) +
    '<g font-family="monospace" fill="#4a332a"><text x="26" y="497" font-size="26" font-weight="bold">' +
    title +
    '</text><text x="26" y="530" font-size="19">' +
    repo.slice(0, 37) +
    '</text><text x="1125" y="497" text-anchor="end" font-size="22" font-weight="bold">' +
    total(d) +
    " commits · " +
    active(d) +
    "/28 days · " +
    d.stars +
    ' stars</text><text x="1125" y="530" text-anchor="end" font-size="18">GitValley · ' +
    (d.demo ? "DEMO · " : "") +
    d.date +
    " UTC</text></g></svg>"
  );
}
export function filename(f) {
  if (f.localId) return "local-meadow.svg";
  if (f.privateId) return "meadow-" + publicConfig(f).privateId + ".svg";
  return f.repo.replace("/", "--").toLowerCase() + ".svg";
}
export const markdown = (farms) =>
  farms
    .filter((f) => !f.localId)
    .map((f) =>
      f.privateId
        ? "![GitValley · Hidden Meadow](./git-farm/" + filename(f) + ")"
        : "[![GitValley · " +
          f.repo +
          "](./git-farm/" +
          filename(f) +
          ")](https://github.com/" +
          f.repo +
          ")",
    )
    .join("\n\n");

// Only these fields can leave the editor. Private farm IDs are random, never derived from a repository name.
export function publicConfig(f) {
  if (f.localId) throw Error("Local checkouts cannot be exported to Actions");
  const { pet, crop, season } = f;
  const placed = ["flowers", "flags", "duck", "picnic", "rainbow"].filter(
    (id) => f.game?.placed?.includes(id),
  );
  const built = ["mill", "pier", "hive"].filter((x) =>
    f.game?.farm?.built?.includes(x),
  );
  const art =
    placed.length || built.length
      ? { game: { placed, ...(built.length ? { farm: { built } } : {}) } }
      : {};
  if (f.privateId) {
    if (!/^[A-F0-9]{12}$/.test(f.privateId))
      throw Error("Invalid private farm ID");
    return { privateId: f.privateId, pet, crop, season, ...art };
  }
  if (f.data?.private) throw Error("Private farm needs a secret ID");
  return { name: f.name, repo: f.repo, pet, crop, season, ...art };
}
export function secretKeys(f) {
  const id = publicConfig(f).privateId;
  if (!id) throw Error("Missing private farm ID");
  return ["FARM_REPO_" + id, "FARM_TOKEN_" + id];
}
export function workflowFor(template, farms) {
  const bindings = farms.filter((f) => f.privateId).flatMap(secretKeys);
  return template.replace(
    "# PRIVATE_BINDINGS",
    bindings
      .map((key) => key + ": ${{ secrets." + key + " }}")
      .join("\n          ") || "# Public farms only",
  );
}
export function resolveConfig(config, env) {
  if (!config.privateId)
    return { farm: validate(config), token: env.GITHUB_TOKEN };
  const [repoKey, tokenKey] = secretKeys(config);
  if (!env[repoKey] || !env[tokenKey])
    throw Error("Set both " + repoKey + " and " + tokenKey);
  return {
    farm: validate({
      ...publicConfig(config),
      repo: repoPath(env[repoKey]),
      name: "Hidden Meadow",
    }),
    token: env[tokenKey],
  };
}
