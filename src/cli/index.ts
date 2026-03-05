#!/usr/bin/env node
import { capitalize, slugify, toCamelCase, toKebabCase } from "../strings/index.js";
import { chunk, unique, range } from "../arrays/index.js";
import { formatDate, timeAgo } from "../dates/index.js";

const [, , command, ...args] = process.argv;

const HELP = `
corekit — general-purpose utility CLI

Usage:
  corekit <command> [args]

String commands:
  capitalize  <text>           Capitalize first letter
  slugify     <text>           Convert to URL slug
  camel       <text>           Convert to camelCase
  kebab       <text>           Convert to kebab-case

Array commands:
  chunk       <size> <items>   Chunk space-separated items
  unique      <items>          Remove duplicates
  range       <start> <end>    Generate number range

Date commands:
  format      <date> <fmt>     Format a date (e.g. YYYY-MM-DD)
  timeago     <date>           Get relative time string

Examples:
  corekit slugify "Hello World!"
  corekit chunk 3 a b c d e f
  corekit range 1 10
  corekit timeago 2024-01-01
`;

function run() {
  if (!command || command === "--help" || command === "-h") {
    console.log(HELP);
    process.exit(0);
  }

  switch (command) {
    // --- Strings ---
    case "capitalize":
      console.log(capitalize(args.join(" ")));
      break;
    case "slugify":
      console.log(slugify(args.join(" ")));
      break;
    case "camel":
      console.log(toCamelCase(args.join(" ")));
      break;
    case "kebab":
      console.log(toKebabCase(args.join(" ")));
      break;

    // --- Arrays ---
    case "chunk": {
      const size = parseInt(args[0] ?? "2", 10);
      const items = args.slice(1);
      console.log(JSON.stringify(chunk(items, size)));
      break;
    }
    case "unique": {
      console.log(JSON.stringify(unique(args)));
      break;
    }
    case "range": {
      const start = parseInt(args[0] ?? "0", 10);
      const end = parseInt(args[1] ?? "10", 10);
      const step = parseInt(args[2] ?? "1", 10);
      console.log(JSON.stringify(range(start, end, step)));
      break;
    }

    // --- Dates ---
    case "format": {
      const d = new Date(args[0] ?? "");
      const fmt = args[1] ?? "YYYY-MM-DD";
      if (isNaN(d.getTime())) {
        console.error("Invalid date. Try: corekit format 2024-03-15 YYYY/MM/DD");
        process.exit(1);
      }
      console.log(formatDate(d, fmt));
      break;
    }
    case "timeago": {
      const d = new Date(args[0] ?? "");
      if (isNaN(d.getTime())) {
        console.error("Invalid date. Try: corekit timeago 2024-01-01");
        process.exit(1);
      }
      console.log(timeAgo(d));
      break;
    }

    default:
      console.error(`Unknown command: "${command}"\nRun corekit --help for usage.`);
      process.exit(1);
  }
}

run();
