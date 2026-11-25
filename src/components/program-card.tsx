import Link from "@/components/loading-link";
import type { Program } from "@/lib/programs";
import { PublicImage } from "./public-image";

export function ProgramCard({ program }: { program: Program }) {
  return (
    <Link href={"/chuong-trinh/" + program.slug} className={"programCard " + program.tone}>
      {program.imageUrl && <PublicImage src={program.imageUrl} alt={program.name} />}
      <div>
        <p className="eyebrow">{program.tag}</p>
        <h3>{program.name}</h3>
        <p>{program.description}</p>
      </div>
      <span className="programLink">Khám phá chương trình</span>
    </Link>
  );
}
