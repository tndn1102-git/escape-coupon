// 2026 수능 이벤트(인스타그램) 당첨자 쿠폰 — 키링 1종 무료 교환권.
// 이 캠페인만 예외로 ① 추가 발행분도 유효기간 없음(무기한) ② 전용 문자 문구를 쓴다.
// 캠페인은 관리자 화면에서 만들었고, 고객 화면 제목·안내는 /api/campaign-text로 채웠다.

export const SUNEUNG_CAMPAIGN_ID = "cmwsw9uz00000jp0760qvld56";

export function isSuneungCampaign(id: string | null | undefined) {
  return id === SUNEUNG_CAMPAIGN_ID;
}

export function buildSuneungMessage(name: string | null | undefined, links: string[]) {
  const who = name ? `${name}님` : "고객님";
  return (
    `${who}, 인스타그램 수능 이벤트에 참여해 주셔서 감사합니다!\n` +
    `당첨 선물로 키링 1종 무료 교환권을 보내드려요. (락다운 시티·시간의 영속성 중 택1)\n\n` +
    `${links.join("\n")}\n\n` +
    `※ 사용기한은 따로 없어요. 편하신 때 FANTASTRICK TGC점에 오셔서 직원에게 이 쿠폰 화면을 보여주시면 받으실 수 있습니다.`
  );
}
