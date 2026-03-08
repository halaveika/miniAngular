import { promises as fs } from "fs";
import path from "path";

export interface CreateOptions {
  dryRun?: boolean;
  /**
   * Base directory where the project folder will be created. Defaults to process.cwd().
   */
  target?: string;
}

const NAME_RE = /^[a-zA-Z][a-zA-Z0-9-_]*$/;
const RESERVED_NAMES = ["node_modules", "favicon.ico"];

export function validateProjectName(name: string): void {
  if (!name || name.trim().length === 0) {
    throw new Error("Project name cannot be empty.");
  }

  // must be a single path segment
  if (name !== path.basename(name)) {
    throw new Error("Project name must not contain path separators.");
  }

  if (RESERVED_NAMES.includes(name.toLowerCase())) {
    throw new Error(`\"${name}\" is a reserved name and cannot be used.`);
  }

  if (!NAME_RE.test(name)) {
    throw new Error(
      "Invalid project name. Use letters, numbers, hyphens or underscores, and start with a letter."
    );
  }
}

function renderPackageJson(name: string) {
  return JSON.stringify(
    {
      name,
      version: "0.0.0",
      private: true,
      scripts: {
        build: "tsc -b",
        typecheck: "tsc --noEmit",
      },
    },
    null,
    2
  );
}

function renderTsConfig() {
  return JSON.stringify(
    {
      compilerOptions: {
        target: "es2020",
        module: "commonjs",
        strict: true,
        declaration: true,
        outDir: "dist",
      },
      include: ["src/**/*"],
    },
    null,
    2
  );
}

function renderIndexTs() {
  return `// miniAngular starter app

console.log('hello from miniAngular');
`;
}

interface FileEntry {
  relativePath: string;
  content: string;
}

function prepareFiles(name: string): FileEntry[] {
  return [
    { relativePath: "package.json", content: renderPackageJson(name) },
    { relativePath: "tsconfig.json", content: renderTsConfig() },
    { relativePath: path.join("src", "index.ts"), content: renderIndexTs() },
  ];
}

export async function createProject(
  name: string,
  options: CreateOptions = {}
): Promise<void> {
  validateProjectName(name);
  const base = options.target ? path.resolve(options.target) : process.cwd();
  const root = path.resolve(base, name);

  // ensure target doesn't already exist
  try {
    const stat = await fs.stat(root);
    if (stat.isDirectory() || stat.isFile()) {
      throw new Error(`Directory \"${name}\" already exists.`);
    }
  } catch (e: unknown) {
    const error = e as NodeJS.ErrnoException;
    if (error.code === "ENOENT") {
      // ENOENT means it doesn't exist which is what we want
    } else {
      // some other error accessing the path - rethrow
      throw e;
    }
  }

  const files = prepareFiles(name);

  if (options.dryRun) {
    console.log(`\n[dry-run] would create project at ${root}
`);
    for (const f of files) {
      console.log(` - ${f.relativePath}`);
    }
    return;
  }

  // perform actual creation
  try {
    // create root and all directories
    await fs.mkdir(root, { recursive: true });
    for (const f of files) {
      const absPath = path.join(root, f.relativePath);
      await fs.mkdir(path.dirname(absPath), { recursive: true });
      await fs.writeFile(absPath, f.content, "utf-8");
    }
    console.log(`Created project ${name} at ${root}`);
    console.log(`
Next steps:
  cd ${name}
  npm install
  npm run build
`);
  } catch (err: unknown) {
    // attempt cleanup
    try {
      await fs.rm(root, { recursive: true, force: true });
    } catch {
      // ignore cleanup errors
    }
    throw err;
  }
}
