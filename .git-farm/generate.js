import { readFile, mkdir, writeFile } from "node:fs/promises";
import { load, card, filename, resolveConfig, markdown } from "./farm.js";
const config = new URL("./farms.json", import.meta.url);
const farms = JSON.parse(
  await readFile(config, "utf8").catch(async (error) => {
    if (error.code !== "ENOENT") throw error;
    return readFile(new URL("./farms.example.json", import.meta.url), "utf8");
  }),
);
if (!Array.isArray(farms) || !farms.length)
  throw Error("Add at least one farm");
const outputs = new Map();
for (const config of farms) {
  const { farm: f, token } = resolveConfig(config, process.env);
  const path = filename(f);
  if (outputs.has(path)) throw Error("Duplicate output " + path);
  let data;
  try {
    data = await load(f.repo, token);
  } catch (error) {
    if (f.privateId)
      throw Error(
        "Cannot read private farm " +
          f.privateId +
          ". Check Actions secrets and Contents read access.",
      );
    throw error;
  }
  if (data.private && !f.privateId)
    throw Error("Reconnect this repository in private mode before exporting.");
  outputs.set(path, card(f, data));
}
await mkdir("git-farm", { recursive: true });
for (const [file, svg] of outputs) await writeFile("git-farm/" + file, svg);
console.log(markdown(farms));
