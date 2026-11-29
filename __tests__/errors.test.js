import { describe, it, expect, beforeEach, afterEach } from "vitest";
import nock from "nock";
import fsp from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import output from "../src/index.js";

describe("Ошибочные ситуации", () => {
  let tempDir;

  beforeEach(async () => {
    nock.cleanAll();
    tempDir = await fsp.mkdtemp(path.join(os.tmpdir(), "page-loader-err-"));
  });

  afterEach(async () => {
    await fsp.rm(tempDir, { recursive: true, force: true });
    nock.cleanAll();
  });

  it("должна выбрасывать ошибку при 404 ответе", async () => {
    const url = "https://ru.hexlet.io/404";
    nock("https://ru.hexlet.io").get("/404").reply(404);
    await expect(output(url, tempDir)).rejects.toThrow(/404/);
  });

  it("должна выбрасывать ошибку, если ресурс не скачался", async () => {
    const url = "https://ru.hexlet.io/courses-error"; // Уникальный URL
    const html = '<html><img src="/assets/broken.png"></html>';
    nock("https://ru.hexlet.io").get("/courses-error").reply(200, html);
    nock("https://ru.hexlet.io").get("/assets/broken.png").reply(500);
    await expect(output(url, tempDir)).rejects.toThrow(/500/);
  });

  it("должна выбрасывать ошибку при отсутствии доступа к директории", async () => {
    const url = "https://ru.hexlet.io/courses-error-2";
    const html = "<html></html>";
    nock("https://ru.hexlet.io").get("/courses-error-2").reply(200, html);
    const badPath = "/root/forbidden-folder";
    await expect(output(url, badPath)).rejects.toThrow();
  });
});
