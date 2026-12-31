import { useState } from "react";
import { useStale, useUpdateCheck } from "../lib/update";

const reload = () => location.reload();
/** 메인 PC 의 프로그램이 새 버전으로 바뀌면 어느 화면에서나(로그인 전에도) 크게 알린다. 저절로 새로고침하지 않는다. 「나중에」를 누르면 아래쪽 띠로 남는다. */
export default function UpdateNews() {
  useUpdateCheck();
  const stale = useStale(), [later, setLater] = useState(false);
  if (!stale) return null;
  if (later) return (
    <div role="status" data-xl="skip" className="fixed inset-x-0 bottom-4 z-[60] mx-auto flex w-fit max-w-[calc(100vw-2rem)] items-center gap-4 rounded-full bg-[#C2410C] py-2 pl-6 pr-2 text-[16px] font-bold text-white shadow-[0_8px_28px_rgb(16_38_58/0.4)] print:hidden">
      <span className="[word-break:keep-all]">프로그램이 업데이트 되었습니다</span>
      <button type="button" onClick={reload} className="shrink-0 rounded-full bg-white px-4 py-1.5 text-[15px] font-bold text-[#9A3412] hover:bg-[#FFEDD5]">다시 불러오기</button>
    </div>
  );
  return (
    <section role="alert" aria-label="업데이트 안내" data-xl="skip" className="fixed inset-x-4 top-[22vh] z-[60] mx-auto w-[min(40rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border-4 border-[#EA580C] bg-white text-center text-[#10263A] shadow-[0_0_0_100vmax_rgb(16_38_58/0.35),0_18px_60px_rgb(16_38_58/0.5)] print:hidden">
      <p className="bg-[#EA580C] px-6 py-4 text-[26px] font-extrabold leading-snug tracking-[-0.02em] text-white [word-break:keep-all] max-sm:text-[21px]">프로그램이 업데이트 되었습니다.</p>
      <div className="grid gap-5 px-6 py-6">
        <p className="text-[21px] font-bold leading-snug [word-break:keep-all] max-sm:text-[18px]">다시 불러오거나, 재접속해주세요</p>
        <p className="text-[15px] text-[#5B7180] [word-break:keep-all]">적던 내용이 있으면 「나중에」를 누르고 먼저 저장해 주세요.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reload} className="rounded-lg bg-[#EA580C] px-8 py-3 text-[18px] font-bold text-white hover:bg-[#C2410C]">다시 불러오기</button>
          <button type="button" onClick={() => setLater(true)} className="rounded-lg border border-[#C9D6DE] bg-white px-6 py-3 text-[17px] font-semibold hover:bg-[#EEF3F6]">나중에</button>
        </div>
      </div>
    </section>
  );
}
