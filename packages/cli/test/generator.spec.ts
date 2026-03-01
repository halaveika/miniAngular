import { describe, it, expect, beforeEach, afterEach } from "vitest";
import * as fs from "fs/promises";
import * as path from "path";
import os from "os";

import { createProject, validateProjectName } from "../src/generator";
import { main } from "../src/index";

let tmpDir: string;

describe("project generator", () => {
  beforeEach(async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "mini-ng-test-"));
  });

  afterEach(async () => {
    await fs.rm(tmpDir, { recursive: true, force: true });
  });

  it("validates good and bad names", () => {
    expect(() => validateProjectName("app1")).not.toThrow();
    expect(() => validateProjectName("my-app")).not.toThrow();
    expect(() => validateProjectName("_bad")).toThrow();
    expect(() => validateProjectName("bad/name")).toThrow();
    expect(() => validateProjectName("")).toThrow();
    expect(() => validateProjectName("node_modules")).toThrow();
  });

  it("creates scaffold successfully", async () => {
    const name = "testapp";
    await createProject(name, { target: tmpDir });

    const projectPath = path.join(tmpDir, name);
    const stats = await fs.stat(projectPath);
    expect(stats.isDirectory()).toBe(true);

    const pkg = JSON.parse(
      await fs.readFile(path.join(projectPath, "package.json"), "utf-8")
    );
    expect(pkg.name).toBe(name);

    const tsconfig = JSON.parse(
      await fs.readFile(path.join(projectPath, "tsconfig.json"), "utf-8")
    );
    expect(tsconfig.compilerOptions).toBeDefined();

    const index = await fs.readFile(
      path.join(projectPath, "src/index.ts"),
      "utf-8"
    );
    expect(index).toContain("miniAngular starter app");
  });

  it("does not actually write anything in dry-run mode", async () => {
    const name = "dryapp";
    await createProject(name, { target: tmpDir, dryRun: true });
    // directory should not exist
    await expect(fs.stat(path.join(tmpDir, name))).rejects.toHaveProperty(
      "code",
      "ENOENT"
    );
  });

  it("throws when directory already exists", async () => {
    const name = "existing";
    const existingPath = path.join(tmpDir, name);
    await fs.mkdir(existingPath);

    await expect(createProject(name, { target: tmpDir })).rejects.toThrow(
      /already exists/
    );
  });

  describe("CLI entrypoint", () => {
    it("prints usage when no args", async () => {
      const log = vi.spyOn(console, "log").mockImplementation(() => {});
      await main([] as string[]);
      expect(log).toHaveBeenCalledWith(expect.stringContaining("Usage:"));
      log.mockRestore();
    });

    it("errors on missing name", async () => {
      const err = vi.spyOn(console, "error").mockImplementation(() => {});
      await expect(main(["new"] as string[])).rejects.toThrow("missing name");
      expect(err).toHaveBeenCalledWith("Error: project name is required");
      err.mockRestore();
    });

    it("calls project creation via CLI", async () => {
      const spy = vi.spyOn(console, "log").mockImplementation(() => {});
      await main(["new", "cliapp", "--dry-run"] as string[]);
      expect(spy).toHaveBeenCalledWith(expect.stringContaining("[dry-run]"));
      spy.mockRestore();
    });
  });
});
