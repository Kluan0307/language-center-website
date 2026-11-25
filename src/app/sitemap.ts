import type { MetadataRoute } from "next";
import { teachers } from "@/lib/teachers";
import { getCatalog } from "@/lib/catalog";
import { siteUrl } from "@/lib/site";
import { getPrograms } from "@/lib/programs";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
 const programs=[];
 // Never publish stale or draft URLs. Fail with 5xx if the source is unavailable.
 for(let page=0;;page++){const data=await getPrograms(page,100);programs.push(...data.items);if(!data.hasNext)break;}
  const courses=[];
  for(let page=0;;page++){const data=await getCatalog("COURSE",{page,size:100});courses.push(...data.items);if(!data.hasNext)break;}
  const branches=[];for(let page=0;;page++){const data=await getCatalog("BRANCH",{page,size:100});branches.push(...data.items);if(!data.hasNext)break;}
  const profiles=[];for(let page=0;;page++){const data=await teachers(page);profiles.push(...data.items);if(!data.hasNext)break;}
  return [
    "/",
    "/chuong-trinh",
    "/gioi-thieu",
    "/chi-nhanh",
    "/khoa-hoc",
    "/giao-vien",
    ...branches.map(branch=>"/chi-nhanh/"+branch.slug),
    ...profiles.map(profile=>"/giao-vien/"+profile.slug),
    ...courses.map(course=>"/khoa-hoc/"+course.slug),
    ...programs.map((program) => "/chuong-trinh/" + program.slug),
  ].map((route) => ({ url: new URL(route, siteUrl()).toString() }));
}
