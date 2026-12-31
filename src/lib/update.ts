import { useEffect, useSyncExternalStore } from "react";
import { api } from "./api";

// 메인 PC 의 프로그램이 새 버전으로 바뀌었는지 안다. 표식은 scripts/version.mjs 가 켤 때 만들어 화면과 서버에 같이 준다. 표식이 없으면(인터넷 서버, 개발) 묻지 않는다.
const MINE: string = import.meta.env.VITE_PT_VERSION ?? "";
let stale = false;
const subs = new Set<() => void>();
const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
/** 이 화면이 예전 버전인가 */
export const useStale = () => useSyncExternalStore(subscribe, () => stale);

/** 20초마다, 그리고 이 창으로 돌아올 때 서버의 표식을 확인한다. 달라졌으면 더 묻지 않는다. */
export function useUpdateCheck() {
  const old = useStale();
  useEffect(() => {
    if (!MINE || old) return;
    let live = true, asking = false;
    const check = async () => {
      if (asking || document.hidden) return;
      asking = true;
      try {
        const { version } = await api<{ version?: string }>("/api/health");
        if (live && version && version !== MINE) { stale = true; subs.forEach(f => f()); }
      } catch { /* 껐다 켜는 중. 다음 번에 다시 */ }
      finally { asking = false; }
    };
    check();
    const t = window.setInterval(check, 20_000);
    document.addEventListener("visibilitychange", check); window.addEventListener("focus", check);
    return () => { live = false; window.clearInterval(t); document.removeEventListener("visibilitychange", check); window.removeEventListener("focus", check); };
  }, [old]);
}

// 메인 PC 는 vite 개발 서버로 화면을 보낸다. 그대로 두면 껐다 켤 때 열려 있던 화면이 저절로 새로고침되어 적던 내용이 사라지므로,
// 표식이 있을 때(실행 파일로 켰을 때)는 저절로 바꾸는 일을 끝나지 않는 약속으로 멈춘다. 새로고침은 안내를 보고 사람이 한다.
const hot = import.meta.hot;
if (MINE && hot) for (const e of ["vite:ws:disconnect", "vite:beforeUpdate", "vite:beforeFullReload"] as const) hot.on(e, () => new Promise<void>(() => {}) as unknown as void);
