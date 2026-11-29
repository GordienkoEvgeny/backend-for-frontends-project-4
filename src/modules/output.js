import axios from "axios";
import path from "node:path";
import { getFileName } from "./get-file-name.js";
import { saveFile } from "./save-file.js";
import { createDirectory } from "./create-directory.js";
import { processResources } from "./process-resources.js";
import { downloadWithProgress } from "./download-progress.js";
import { downloadResources } from "./download-resources.js";
import { log } from "./logger.js";
import { normalizeUrl } from "./normalize-url.js";

export function output(saveDirPath = process.cwd(), link, useProgress) {
  const baseUrl = "http://localhost";
  const normalizedLink = normalizeUrl(link, baseUrl);
  const fileName = getFileName(normalizedLink, ".html");
  const dirName = getFileName(normalizedLink, "_files");
  const fullFilesPath = path.join(saveDirPath, dirName);

  log(`ℹ️ Cтарт загрузки страницы ${normalizedLink}`);

  return axios
    .get(normalizedLink)
    .then((response) => {
      log(`✅ Страница успешно загружена. Размер: ${response.data.length} байт`);

      const { modifiedHtml, resourceUrls } = processResources(
        response.data,
        normalizedLink,
        dirName,
      );

      log("ℹ️ Сохранение страницы");
      return saveFile(saveDirPath, fileName, modifiedHtml).then(() => resourceUrls);
    })

    .then((resourceUrls) => {
      log("ℹ️ Cтарт создания директории");
      return createDirectory(fullFilesPath).then(() => resourceUrls);
    })

    .then((resourceUrls) => {
      log("ℹ️ Cтарт загрузки ресурсов");
      return useProgress
        ? downloadWithProgress(resourceUrls, fullFilesPath)
        : downloadResources(resourceUrls, fullFilesPath);
    });
}
