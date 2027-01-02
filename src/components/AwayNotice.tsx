import { useEffect, useRef } from "react";
import { dateKo } from "../domain";

/** 휴가를 내려는 날에 이미 휴가자가 있을 때 띄우는 알림. 상의한 뒤에는 그대로 넣을 수 있다. */
export default function AwayNotice({ list, onNo, onYes }: { list: { day: string; who: string }[]; onNo: () => void; onYes: () => void }) {
  const box = useRef<HTMLElement>(null), no = useRef<HTMLButtonElement>(null), close = useRef(onNo);
  close.current = onNo;
  useEffect(() => {
    const from = document.activeElement as HTMLElement | null;
    no.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { close.current(); return; }
      if (e.key !== "Tab") return;
      // 알림이 떠 있는 동안 Tab 은 두 단추 사이만 오간다.
      const b = [...box.current!.querySelectorAll("button")], i = b.indexOf(document.activeElement as HTMLButtonElement);
      e.preventDefault(); b[(i + (e.shiftKey ? b.length - 1 : 1)) % b.length].focus();
    };
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("keydown", key); if (from?.isConnected) from.focus(); };
  }, []);
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[rgb(16_38_58/0.35)] p-4 print:hidden">
      <section ref={box} role="alertdialog" aria-modal="true" aria-labelledby="away-title" className="w-[min(28rem,100%)] rounded-xl border-t-4 border-[#D9362F] bg-white p-5 shadow-[0_12px_40px_rgb(16_38_58/0.32)]">
        <h2 id="away-title" className="text-[19px] font-bold leading-snug [word-break:keep-all]">해당날짜에 휴가자가 있습니다.<br />먼저 팀장과 상의하세요</h2>
        <ul className="mt-3 grid max-h-52 gap-1 overflow-y-auto rounded-md bg-[#FFF7E3] px-3 py-2 text-[15px] text-[#6B4A00]">
          {list.map(x => <li key={x.day} className="flex gap-2"><span className="shrink-0 tabular-nums">{dateKo(x.day)}</span><b className="font-semibold">{x.who}</b></li>)}
        </ul>
        <div className="mt-4 flex justify-end gap-2">
          <button type="button" onClick={onYes} className="rounded-md border border-[#C9D6DE] bg-white px-4 py-2 text-[15px] hover:border-[#0E6B78]">상의했어요, 넣기</button>
          <button ref={no} type="button" onClick={onNo} className="rounded-md bg-[#0E6B78] px-6 py-2 text-[15px] font-semibold text-white hover:bg-[#0B5862]">확인</button>
        </div>
      </section>
    </div>
  );
}
