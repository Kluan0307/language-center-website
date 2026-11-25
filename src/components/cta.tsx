import Link from "@/components/loading-link";
export function Cta() {
  return (
    <section className="shell cta">
      <div>
        <p className="eyebrow">BƯỚC ĐẦU TIÊN, DÀNH CHO BẠN</p>
        <h2>
          Mỗi hành trình tốt
          <br />
          bắt đầu từ một cuộc trò chuyện.
        </h2>
        <p>Cùng tìm hiểu trình độ, mục tiêu và chương trình phù hợp.</p>
      </div>
      <Link href="/tu-van" className="button light">
        Tìm lộ trình của bạn
      </Link>
    </section>
  );
}
