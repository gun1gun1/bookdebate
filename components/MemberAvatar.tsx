// 회원 이름 앞에 붙는 색 동그라미("서재" 디자인). 색은 member_id 로 정해서
// 어느 화면에서나 같은 사람은 같은 색으로 보인다. 글자는 이름 첫 글자 —
// 모임에서 이름을 한 글자로 줄여 부르는 습관(members.aliases)과 잘 맞는다.
const PALETTE = [
  "#C9704F", // 테라코타
  "#4F7A6B", // 이끼
  "#5E6FA8", // 쪽빛
  "#A0628A", // 자두
  "#9A7B3C", // 놋쇠
  "#3F7F94", // 청록
  "#B0574F", // 팥
  "#6C7A3A", // 올리브
];

function colorFor(memberId: string): string {
  let h = 0;
  for (let i = 0; i < memberId.length; i++) h = (h * 31 + memberId.charCodeAt(i)) >>> 0;
  return PALETTE[h % PALETTE.length];
}

export function MemberAvatar({
  memberId,
  name,
  size = 26,
  muted = false,
}: {
  memberId: string;
  name: string;
  size?: number;
  // 아직 쓰지 않은 사람 — 점선 테두리만 그린다.
  muted?: boolean;
}) {
  const initial = name.trim().slice(0, 1) || "?";
  return (
    <span
      aria-hidden="true"
      title={name}
      style={{
        width: size,
        height: size,
        fontSize: Math.round(size * 0.45),
        backgroundColor: muted ? "transparent" : colorFor(memberId),
      }}
      className={`inline-grid shrink-0 place-items-center rounded-full font-bold leading-none ${
        muted ? "border-[1.5px] border-dashed border-gray-300 text-gray-400" : "text-white"
      }`}
    >
      {initial}
    </span>
  );
}

// 아바타 + 이름 한 줄. 카드 머리에 쓴다.
export function MemberLabel({
  memberId,
  name,
  isMe = false,
}: {
  memberId: string;
  name: string;
  isMe?: boolean;
}) {
  return (
    <p className="flex items-center gap-2 text-sm font-semibold text-gray-800">
      <MemberAvatar memberId={memberId} name={name} />
      <span>
        {name}
        {isMe && <span className="ml-1 font-normal text-gray-500">(나)</span>}
      </span>
    </p>
  );
}
