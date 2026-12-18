import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = join(__dirname, "..", "..");
const TEST_DIR = join(ROOT, "src", "test");

function filesIn(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return filesIn(p);
    return /\.(tsx?|jsx?)$/.test(name) && name !== "routeTree.gen.ts" ? [p] : [];
  });
}

describe("imagens do site", () => {
  it("não usam URL de asset do Lovable, que não resolve na hospedagem estática", () => {
    const offenders = filesIn(join(ROOT, "src"))
      .filter((f) => !f.startsWith(TEST_DIR + "/"))
      .filter((f) => readFileSync(f, "utf8").includes("/__l5e/"))
      .map((f) => f.replace(ROOT + "/", ""));
    expect(offenders).toEqual([]);
  });

  it("servem o logotipo de um arquivo público do projeto", () => {
    expect(existsSync(join(ROOT, "public", "trishop-logo.svg"))).toBe(true);
    expect(readFileSync(join(ROOT, "src", "components", "site", "Logo.tsx"), "utf8")).toContain(
      '`${import.meta.env.BASE_URL}trishop-logo.svg`',
    );
  });
});
