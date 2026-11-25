import type {Classification} from "@/lib/catalog";
export function CourseClassification({value}:{value?:Classification|null}){if(!value)return null;return <div className="courseClassification">{value.programName&&<p><strong>Chương trình:</strong> {value.programName}</p>}{value.audiences.length>0&&<p><strong>Đối tượng phù hợp:</strong> {value.audiences.map(a=>a.name).join(", ")}</p>}</div>;}
