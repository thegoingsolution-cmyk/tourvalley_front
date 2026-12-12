'use client';

/** SpeedTop 우측 닫기 */
export default function SpeedTopClose() {
  return (
    <a
      className="close"
      href="#"
      onClick={(e) => {
        e.preventDefault();
        window.close();
      }}
      style={{ top: 8 }}
    >
      닫기
    </a>
  );
}
