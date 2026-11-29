import { describe, it, expect, beforeEach, afterEach, beforeAll, afterAll } from "vitest";
import nock from "nock";
import fsp from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import output from "../src/index.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const fixturesDir = path.join(__dirname, "..", "__fixtures__");

describe("Интеграционный тест с фикстурой", () => {
  let tempDir;

  beforeAll(() => {
    nock.disableNetConnect();
  });

  afterAll(() => {
    nock.enableNetConnect();
  });

  beforeEach(async () => {
    nock.cleanAll();
    tempDir = await fsp.mkdtemp(path.join(os.tmpdir(), "page-loader-"));
  });

  afterEach(async () => {
    await fsp.rm(tempDir, { recursive: true, force: true });
    nock.cleanAll();
  });

  it("скачивает локальные ресурсы и не трогает внешние", async () => {
    const htmlFixture = await fsp.readFile(path.join(fixturesDir, "hexlet.html"), "utf-8");
    const imageFixture = await fsp.readFile(path.join(fixturesDir, "nodejs.png"));
    const pageUrl = "https://hexlet.io";

    nock("https://hexlet.io").get("/").reply(200, htmlFixture);
    nock("https://hexlet.io").get("/courses").reply(200, htmlFixture);
    nock("https://hexlet.io").get("/assets/application.css").reply(200, "css content");
    nock("https://hexlet.io").get("/assets/professions/nodejs.png").reply(200, imageFixture);

    await output(pageUrl, tempDir);

    const savedHtml = await fsp.readFile(path.join(tempDir, "hexlet-io.html"), "utf-8");

    expect(savedHtml).toContain('href="hexlet-io_files/hexlet-io-assets-application.css"');
    expect(savedHtml).toContain('href="hexlet-io_files/hexlet-io-courses.html"');
    expect(savedHtml).toContain('src="hexlet-io_files/hexlet-io-assets-professions-nodejs.png"');

    expect(savedHtml).toContain('href="https://cdn2.hexlet.io/assets/menu.css"');
    expect(savedHtml).toContain('src="https://js.stripe.com/v3/"');
    expect(savedHtml).toContain('src="https://ru.hexlet.io/packs/js/runtime.js"');

    const files = await fsp.readdir(path.join(tempDir, "hexlet-io_files"));
    expect(files).toHaveLength(3);

    const savedImage = await fsp.readFile(
      path.join(tempDir, "hexlet-io_files", "hexlet-io-assets-professions-nodejs.png"),
    );
    expect(savedImage).toEqual(imageFixture);
  });
});
