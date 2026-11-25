import Link from "@/components/loading-link";
import { audienceOptions } from "@/lib/catalog";

export async function AudienceBrowse({ programs }: { programs: { slug: string; code: string; name: string }[] }) {
  let groups: Awaited<ReturnType<typeof audienceOptions>>;
  try { groups = await audienceOptions(); } catch { return null; }
  if (!groups.length) return null;
  return (
    <section className="shell audienceBrowse">
      <p className="eyebrow">CHỌN HƯỚNG HỌC PHÙ HỢP</p>
      <h2>Tiếng Anh cho từng chặng đường.</h2>
      <div className="audienceLinks">
        {groups.map(a => <Link key={a.code} href={"/khoa-hoc?audience=" + a.code}>{a.name}</Link>)}
        {programs.filter(p => ["IELTS", "TOEIC"].includes(p.code)).map(p => <Link key={p.slug} href={"/khoa-hoc?program=" + p.slug}>{p.name}</Link>)}
      </div>
      <p className="formHint">Có thể kết hợp đối tượng và chương trình khi tìm khóa học.</p>
    </section>
  );
}
