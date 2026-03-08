#!/usr/bin/env node

import { createProject } from "./generator";

export function cliVersion() {
  return "miniangular-cli@0.0.0";
}

export async function main(argv: string[]) {
  const args = argv;
  if (args.length === 0) {
    printUsage();
    return;
  }

  const cmd = args[0];
  if (cmd === "new") {
    const name = args[1];
    const dry = args.includes("--dry-run");
    if (!name) {
      console.error("Error: project name is required");
      printUsage();
      throw new Error("missing name");
    }
    await createProject(name, { dryRun: dry });
    return;
  }

  console.error(`Unknown command: ${cmd}`);
  printUsage();
  throw new Error(`unknown command ${cmd}`);
}

function printUsage() {
  console.log(`mini-ng CLI

Usage:
  mini-ng new <name> [--dry-run]
`);
}

// only execute if invoked directly (not imported in tests)
if (require.main === module) {
  main(process.argv.slice(2)).catch((e) => {
    const msg = e?.message || String(e);
    console.error("\nError:", msg);
    process.exit(1);
  });
}
