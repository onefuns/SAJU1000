import type { Request, Response } from "express";

// Step-by-step import test to find which module crashes
let importError: string | null = null;
let importLog: string[] = [];

async function tryImports() {
  try {
    importLog.push("importing express...");
    await import("express");
    importLog.push("express OK");

    importLog.push("importing drizzle-orm/node-postgres...");
    await import("drizzle-orm/node-postgres");
    importLog.push("drizzle OK");

    importLog.push("importing pg...");
    await import("pg");
    importLog.push("pg OK");

    importLog.push("importing shared/schema...");
    await import("../shared/schema.js");
    importLog.push("schema OK");

    importLog.push("importing server/db...");
    await import("../server/db.js");
    importLog.push("db OK");

    importLog.push("importing server/storage...");
    await import("../server/storage.js");
    importLog.push("storage OK");

    importLog.push("importing server/saju-calculator...");
    await import("../server/saju-calculator.js");
    importLog.push("saju-calculator OK");

    importLog.push("importing server/routes...");
    await import("../server/routes.js");
    importLog.push("routes OK");

  } catch (e: any) {
    importError = e?.message ?? String(e);
    importLog.push("CRASHED: " + importError);
  }
}

const initPromise = tryImports();

export default async function handler(_req: Request, res: Response) {
  await initPromise;
  res.status(importError ? 500 : 200).json({
    ok: !importError,
    log: importLog,
    error: importError,
  });
}
