import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const css = readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), "theme.css"), "utf8");

describe("theme stylesheet", () => {
  const light = block(":root");
  const dark = block("\\.dark");

  it("defines the same semantic variables in light and dark", () => {
    expect([...light.keys()].sort()).toEqual([...dark.keys()].sort());
    expect(light.size).toBeGreaterThan(10);
  });

  it("gives the dark palette different colors and a dark color scheme", () => {
    for (const [name, value] of light) {
      expect(dark.get(name), name).not.toBe(value);
    }
    expect(css).toMatch(/:root\s*\{[^}]*color-scheme:\s*light/);
    expect(css).toMatch(/\.dark\s*\{[^}]*color-scheme:\s*dark/);
  });

  it("points the Tailwind theme at the runtime variables", () => {
    expect(css).toContain("--color-primary: var(--ob-primary)");
    expect(css).toContain("--color-surface: var(--ob-surface)");
    expect(css).toContain("--color-danger: var(--ob-danger)");
  });
});

function block(selector: string) {
  const body = css.match(new RegExp(`${selector}\\s*\\{([^}]*)\\}`))?.[1];
  if (!body) throw new Error(selector);
  const values = new Map<string, string>();
  for (const line of body.split(";")) {
    const [name, value] = line.split(":");
    if (!name?.trim().startsWith("--") || !value) continue;
    values.set(name.trim(), value.trim());
  }
  return values;
}
