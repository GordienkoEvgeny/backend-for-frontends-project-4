import Listr from "listr";
import { downloadResources } from "./download-resources.js";

export async function downloadWithProgress(resources, resourcesDirPath) {
  if (resources.length === 0) return;

  const tasks = new Listr(
    resources.map((resource) => ({
      title: resource.url,
      task: () => downloadResources([resource], resourcesDirPath),
    })),
    {
      concurrent: true,
      exitOnError: false,
    },
  );

  try {
    await tasks.run();
  } catch (err) {
    if (!err.errors?.length) throw err;

    const message = err.errors.map((e) => e.message).join("\n");
    throw err.errors.length === 1 ? err.errors[0] : new AggregateError(err.errors, message);
  }
}
