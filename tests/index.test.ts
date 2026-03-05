import { describe, it, expect } from "vitest";
import {
  capitalize, toCamelCase, toKebabCase, toSnakeCase,
  truncate, slugify, countOccurrences, isEmail, reverseString
} from "../src/strings/index.js";
import {
  unique, chunk, flatten, intersection, difference,
  groupBy, sum, minMax, range
} from "../src/arrays/index.js";
import {
  deepClone, deepMerge, pick, omit, flattenObject,
  isPlainObject, isEmpty, invertObject, getByPath
} from "../src/objects/index.js";
import {
  formatDate, addToDate, diffDates, isBetween,
  isSameDay, timeAgo, startOf, isValidDate
} from "../src/dates/index.js";

// ─── Strings ─────────────────────────────────────────────────────────────────
describe("strings", () => {
  it("capitalize", () => {
    expect(capitalize("hello world")).toBe("Hello world");
    expect(capitalize("")).toBe("");
  });

  it("toCamelCase", () => {
    expect(toCamelCase("hello-world")).toBe("helloWorld");
    expect(toCamelCase("foo_bar_baz")).toBe("fooBarBaz");
    expect(toCamelCase("hello world")).toBe("helloWorld");
  });

  it("toKebabCase", () => {
    expect(toKebabCase("helloWorld")).toBe("hello-world");
    expect(toKebabCase("foo_bar")).toBe("foo-bar");
  });

  it("toSnakeCase", () => {
    expect(toSnakeCase("helloWorld")).toBe("hello_world");
    expect(toSnakeCase("hello-world")).toBe("hello_world");
  });

  it("truncate", () => {
    expect(truncate("Hello, world!", 8)).toBe("Hello...");
    expect(truncate("Hi", 8)).toBe("Hi");
  });

  it("slugify", () => {
    expect(slugify("Hello World!")).toBe("hello-world");
    expect(slugify("  Foo  Bar  ")).toBe("foo-bar");
  });

  it("countOccurrences", () => {
    expect(countOccurrences("banana", "an")).toBe(2);
    expect(countOccurrences("hello", "")).toBe(0);
  });

  it("isEmail", () => {
    expect(isEmail("test@example.com")).toBe(true);
    expect(isEmail("not-an-email")).toBe(false);
  });

  it("reverseString", () => {
    expect(reverseString("hello")).toBe("olleh");
    expect(reverseString("")).toBe("");
  });
});

// ─── Arrays ──────────────────────────────────────────────────────────────────
describe("arrays", () => {
  it("unique", () => {
    expect(unique([1, 2, 2, 3, 3])).toEqual([1, 2, 3]);
  });

  it("chunk", () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    expect(() => chunk([], 0)).toThrow();
  });

  it("flatten", () => {
    expect(flatten([[1, 2], [3, [4]]])).toEqual([1, 2, 3, [4]]);
    expect(flatten([[1, 2], [3, [4]]], true)).toEqual([1, 2, 3, 4]);
  });

  it("intersection", () => {
    expect(intersection([1, 2, 3], [2, 3, 4])).toEqual([2, 3]);
  });

  it("difference", () => {
    expect(difference([1, 2, 3], [2, 3, 4])).toEqual([1]);
  });

  it("groupBy", () => {
    const result = groupBy(
      [{ type: "a" }, { type: "b" }, { type: "a" }],
      (x) => x.type
    );
    expect(result["a"]).toHaveLength(2);
    expect(result["b"]).toHaveLength(1);
  });

  it("sum", () => {
    expect(sum([1, 2, 3, 4])).toBe(10);
    expect(sum([])).toBe(0);
  });

  it("minMax", () => {
    expect(minMax([3, 1, 4, 1, 5, 9])).toEqual({ min: 1, max: 9 });
    expect(() => minMax([])).toThrow();
  });

  it("range", () => {
    expect(range(1, 5)).toEqual([1, 2, 3, 4, 5]);
    expect(range(0, 10, 2)).toEqual([0, 2, 4, 6, 8, 10]);
  });
});

// ─── Objects ─────────────────────────────────────────────────────────────────
describe("objects", () => {
  it("deepClone", () => {
    const obj = { a: { b: 1 } };
    const clone = deepClone(obj);
    clone.a.b = 99;
    expect(obj.a.b).toBe(1);
  });

  it("deepMerge", () => {
    const a = { x: 1, y: { z: 2 } };
    const b = { y: { z: 99 } };
    expect(deepMerge(a, b)).toEqual({ x: 1, y: { z: 99 } });
  });

  it("pick", () => {
    expect(pick({ a: 1, b: 2, c: 3 }, ["a", "c"])).toEqual({ a: 1, c: 3 });
  });

  it("omit", () => {
    expect(omit({ a: 1, b: 2, c: 3 }, ["b"])).toEqual({ a: 1, c: 3 });
  });

  it("flattenObject", () => {
    expect(flattenObject({ a: { b: { c: 1 } } })).toEqual({ "a.b.c": 1 });
  });

  it("isPlainObject", () => {
    expect(isPlainObject({})).toBe(true);
    expect(isPlainObject([])).toBe(false);
    expect(isPlainObject(null)).toBe(false);
  });

  it("isEmpty", () => {
    expect(isEmpty({})).toBe(true);
    expect(isEmpty({ a: 1 })).toBe(false);
  });

  it("invertObject", () => {
    expect(invertObject({ a: "1", b: "2" })).toEqual({ "1": "a", "2": "b" });
  });

  it("getByPath", () => {
    expect(getByPath({ a: { b: 42 } }, "a.b")).toBe(42);
    expect(getByPath({ a: {} }, "a.b.c")).toBeUndefined();
  });
});

// ─── Dates ───────────────────────────────────────────────────────────────────
describe("dates", () => {
  const d = new Date("2024-03-15T12:00:00Z");

  it("formatDate", () => {
    expect(formatDate(d, "YYYY-MM-DD")).toBe("2024-03-15");
  });

  it("addToDate", () => {
    expect(addToDate(d, 5, "days").getDate()).toBe(20);
    expect(addToDate(d, 1, "months").getMonth()).toBe(3);
    expect(addToDate(d, 1, "years").getFullYear()).toBe(2025);
  });

  it("diffDates", () => {
    const a = new Date("2024-01-01");
    const b = new Date("2024-01-11");
    expect(diffDates(a, b, "days")).toBe(10);
    expect(diffDates(a, b, "hours")).toBe(240);
  });

  it("isBetween", () => {
    const start = new Date("2024-01-01");
    const end = new Date("2024-12-31");
    expect(isBetween(d, start, end)).toBe(true);
    expect(isBetween(new Date("2023-01-01"), start, end)).toBe(false);
  });

  it("isSameDay", () => {
    expect(isSameDay(new Date("2024-03-15"), new Date("2024-03-15"))).toBe(true);
    expect(isSameDay(new Date("2024-03-15"), new Date("2024-03-16"))).toBe(false);
  });

  it("timeAgo", () => {
    const now = new Date("2024-03-15T12:00:00Z");
    const past = new Date("2024-03-14T12:00:00Z");
    expect(timeAgo(past, now)).toBe("1 day ago");
  });

  it("startOf", () => {
    const result = startOf(d, "month");
    expect(result.getDate()).toBe(1);
    expect(result.getHours()).toBe(0);
  });

  it("isValidDate", () => {
    expect(isValidDate(new Date())).toBe(true);
    expect(isValidDate(new Date("invalid"))).toBe(false);
    expect(isValidDate("2024-01-01")).toBe(false);
  });
});
