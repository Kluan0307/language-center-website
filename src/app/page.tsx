import Image from "next/image";
import Link from "@/components/loading-link";
import { ProgramCard } from "@/components/program-card";
import { AudienceBrowse } from "@/components/audience-browse";
import { Cta } from "@/components/cta";
import { getPrograms } from "@/lib/programs";
import { CatalogNotice } from "@/components/catalog-notice";
import styles from "./page.module.css";
export const dynamic = "force-dynamic";
export default async function Home() {
 let programs: Awaited<ReturnType<typeof getPrograms>>["items"] = [];
 let unavailable=false;
 try {programs=(await getPrograms(0,8)).items;}catch{unavailable=true;}
  return (
    <>
      <section className={"shell " + styles.hero}>
        <div className={styles.heroCopy}>
          <p className="eyebrow">
            <span className="liveDot" /> MỘT NGÔN NGỮ. NHIỀU CƠ HỘI.
          </p>
          <h1>Tiếng Anh vững vàng. <em>Tương lai rộng mở.</em></h1>
          <p className={styles.heroDescription}>
            Từ câu chào đầu tiên đến những mục tiêu lớn hơn. Khám phá cách học
            tiếng Anh phù hợp với chính bạn.
          </p>
          <div className={styles.heroActions}>
            <Link href="/chuong-trinh" className="button">
              Khám phá chương trình
            </Link>
            <Link href="/tu-van" className="textLink">
              Đăng ký tư vấn
            </Link>
          </div>
          <p className={styles.heroNote}>
            Nền tảng vững chắc <span>•</span> Mục tiêu rõ ràng <span>•</span>{" "}
            Học tập chủ động
          </p>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.imageFrame}>
            <Image
              src="/images/study-group.jpg"
              alt="Nhóm sinh viên trao đổi và học tập cùng nhau — ảnh minh họa"
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
              priority
            />
            <span className={styles.photoCredit}>Ảnh minh họa</span>
          </div>
        </div>
      </section>
      <AudienceBrowse programs={programs}/>
      <section className="shell journeyStrip" aria-label="Lộ trình đăng ký"><div><span>01</span><p><strong>Chọn mục tiêu</strong>Khám phá chương trình phù hợp.</p></div><div><span>02</span><p><strong>Trao đổi nhu cầu</strong>Tư vấn trình độ và nơi học.</p></div><div><span>03</span><p><strong>Bắt đầu đúng lớp</strong>Xác nhận lịch và điều kiện ghi danh.</p></div></section>
      <section
        className={"shell " + styles.finder}
        aria-label="Tìm chương trình phù hợp"
      >
        <div>
          <p className="eyebrow">BẠN MUỐN BẮT ĐẦU TỪ ĐÂU?</p>
          <h2>Tìm chương trình phù hợp với bạn</h2>
        </div>
        <form action="/chuong-trinh" method="get">
          <label htmlFor="learning-goal">Tôi muốn học để</label>
          <select id="learning-goal" name="muc-tieu" defaultValue="">
            <option value="">Khám phá tất cả chương trình</option>
            {programs.map((p) => (
              <option value={p.slug} key={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
          <button className="button" type="submit">
            Tìm chương trình
          </button>
        </form>
      </section>
      <section className="shell section">
        <div className="sectionHeading">
          <div>
            <p className="eyebrow">CHƯƠNG TRÌNH HỌC</p>
            <h2>Chương trình cho từng mục tiêu</h2>
          </div>
          <p>
            Học để giao tiếp, để học tập hay cho bước tiến trong công việc — mỗi
            mục tiêu đều có một điểm bắt đầu.
          </p>
        </div>
        {programs.length===0 && <CatalogNotice unavailable={unavailable} />}
        <div className="programGrid">
          {programs.map((p) => (
            <ProgramCard key={p.slug} program={p} />
          ))}
        </div>
      </section>
      <section className={styles.approach} id="cach-hoc">
        <div className={"shell " + styles.approachInner}>
          <div>
            <p className="eyebrow">KHÔNG CHỈ LÀ MỘT KHÓA HỌC</p>
            <h2>
              Hiểu mình đang ở đâu.
              <br />
              <em>Biết mình sẽ đi đâu.</em>
            </h2>
            <p>
              Việc học bắt đầu từ mục tiêu của bạn, được tiếp nối bằng một lộ
              trình và sự chủ động trong từng buổi học.
            </p>
            <Link href="/gioi-thieu#cach-hoc" className="textLink">
              Cách chúng tôi đồng hành
            </Link>
          </div>
          <div className={styles.steps}>
            {[
              [
                "01",
                "Đúng điểm xuất phát",
                "Đánh giá trình độ đầu vào để lựa chọn nội dung và lớp học phù hợp.",
              ],
              [
                "02",
                "Rõ từng chặng đường",
                "Theo dõi lịch học, chuyên cần và kết quả đã công bố trong quá trình học.",
              ],
              [
                "03",
                "Chủ động mỗi ngày",
                "Kết nối việc học trên lớp với tài liệu, thông báo và ứng dụng dành cho học viên.",
              ],
            ].map(([n, title, description]) => (
              <article key={n}>
                <span>{n}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className={"shell section " + styles.branchTeaser}>
        <div>
          <p className="eyebrow">GẦN BẠN HƠN</p>
          <h2>
            Tìm nơi bắt đầu
            <br />
            hành trình của bạn.
          </h2>
        </div>
        <div>
          <p>
            Tìm hiểu thông tin chi nhánh và lựa chọn nơi học phù hợp với việc đi
            lại, học tập của bạn.
          </p>
          <Link href="/chi-nhanh" className="textLink">
            Khám phá chi nhánh
          </Link>
        </div>
      </section>
      <Cta />
    </>
  );
}
