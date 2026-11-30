import { describe, expect, it } from "vitest";
import { compareValues, initialsFrom, nextEnabledIndex, paginate, sortRows, tabKeyDelta, toggleSort } from "./behavior";

describe("tokens behavior", () => {
  it("sorts text with pt-BR numeric collation and paginates", () => {
    const rows = [
      { name: "Gale", progress: 33 },
      { name: "Atlas", progress: 82 },
      { name: "Bruma", progress: 2 },
    ];
    const sorted = sortRows(rows, toggleSort(null, "name"));
    expect(sorted.map((row) => row.name)).toEqual(["Atlas", "Bruma", "Gale"]);
    expect(toggleSort({ key: "name", direction: "asc" }, "name").direction).toBe("desc");
    const page = paginate(sorted, 2, 2);
    expect(page.rows.map((row) => row.name)).toEqual(["Gale"]);
    expect(page.from).toBe(3);
    expect(page.pageCount).toBe(2);
    expect(compareValues(10, 2)).toBeGreaterThan(0);
  });

  it("skips disabled menu items and reads tab keys", () => {
    const items = [{ disabled: true }, {}, { disabled: true }, {}];
    expect(nextEnabledIndex(items, 1, "ArrowDown")).toBe(3);
    expect(nextEnabledIndex(items, 0, "Home")).toBe(1);
    expect(nextEnabledIndex(items, 0, "End")).toBe(3);
    expect(tabKeyDelta("ArrowLeft")).toBe(-1);
    expect(tabKeyDelta("End")).toBe("end");
    expect(tabKeyDelta("Enter")).toBeNull();
  });

  it("builds initials from a name", () => {
    expect(initialsFrom("Gustavo Godoy")).toBe("GG");
    expect(initialsFrom("Orbe")).toBe("OR");
    expect(initialsFrom("   ")).toBe("?");
  });
});
