"use client";
import Link from "@/components/loading-link";
export default function ErrorPage({reset}:{reset:()=>void}){return <section className="shell pageHero" role="alert"><p className="eyebrow">KẾT NỐI TẠM THỜI GIÁN ĐOẠN</p><h1>Chưa tải được thông tin.</h1><p>Vui lòng thử lại sau hoặc liên hệ trung tâm để được hỗ trợ.</p><div className="pagination"><button className="button" onClick={()=>reset()}>Thử lại</button><Link className="button light" href="/">Về trang chủ</Link></div></section>;}
