// 프로그램 파일의 내용으로 만든 버전 표식. 켤 때 한 번 만들어 화면(VITE_PT_VERSION)과 서버(APP_VERSION)에 같이 준다.
// 같은 파일로 껐다 켜면 표식이 같아서 안내가 나오지 않고, 덮어쓴 새 버전이면 달라져서 열려 있던 화면에 안내가 나온다.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { root } from "./pc.mjs";

const FROM = ["src", "worker", "public", "index.html", "schema.sql", "package-lock.json", "vite.config.ts"];
export function appVersion() {
  try {
    const hash = createHash("sha256"), files = FROM.flatMap(top => (top.includes(".") ? [top] : readdirSync(join(root, top), { recursive: true, withFileTypes: true }).filter(f => f.isFile()).map(f => join(f.parentPath, f.name).slice(root.length + 1).replaceAll("\\", "/")))).sort();
    for (const f of files) hash.update(`${f}\0`).update(readFileSync(join(root, f))).update("\0");
    return hash.digest("hex").slice(0, 16);
  } catch (e) { console.error(`버전 표식을 만들지 못했어요 (${e.message}). 업데이트 안내만 나오지 않아요.`); return ""; }
}
