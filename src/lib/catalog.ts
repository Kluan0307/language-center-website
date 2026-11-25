import "server-only";
export type Classification={programCode:string|null;programName:string|null;audiences:{code:string;name:string}[];complete:boolean};
export type Kind = "PROGRAM" | "COURSE" | "BRANCH" | "CLASS";
export type CatalogItem = {
 classification?:Classification|null; slug:string; code:string; name:string; summary:string; audience:string|null;
 outcomes:string|null; topics:string[]; imageUrl:string|null; address:string|null;
 phone:string|null; openingHours:string|null; mapUrl:string|null;
 programSlug:string|null; courseSlug:string|null; branchSlug:string|null;
 entryRequirement:string|null; expectedMinutes:number|null; tuitionFee:number|null;
 startDate:string|null; endDate:string|null; updatedAt:string; branchName:string|null; meetings:{dayOfWeek:string;startTime:string;endTime:string}[];
};
export type CatalogPage = {items:CatalogItem[];page:number;size:number;hasNext:boolean};
export class CatalogUnavailable extends Error { constructor(){super("Thông tin hiện chưa tải được. Vui lòng thử lại sau.");} }
const base=()=> {
 const url=new URL(process.env.WEBSITE_API_URL || "http://localhost:8080/api/v1/academic/public/catalog/");
 if(!["http:","https:"].includes(url.protocol)||url.username||url.password||url.search||url.hash)throw new CatalogUnavailable();
 return url.href.endsWith("/")?url.href:url.href+"/";
};
async function request<T>(path:string):Promise<T|null>{
 try {
  const response=await fetch(base()+path,{cache:"no-store",signal:AbortSignal.timeout(5000)});
  if(response.status===404)return null;
  if(!response.ok)throw new CatalogUnavailable();
  return await response.json() as T;
 }catch {throw new CatalogUnavailable();}
}
export async function getCatalog(kind:Kind,params:Record<string,string|number>={}):Promise<CatalogPage>{
 const query=new URLSearchParams(Object.entries(params).map(([k,v])=>[k,String(v)]));
 const data=await request<CatalogPage>(kind+"?"+query);
 if(!data||!Array.isArray(data.items)||typeof data.hasNext!=="boolean")throw new CatalogUnavailable();
 return data;
}
export async function getCatalogItem(kind:Kind,slug:string){
 if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)||slug.length>120)return null;
 return request<CatalogItem>(kind+"/"+encodeURIComponent(slug));
}
export function money(value:number){return new Intl.NumberFormat("vi-VN",{style:"currency",currency:"VND"}).format(value);}
export function date(value:string){return new Intl.DateTimeFormat("vi-VN",{timeZone:"Asia/Ho_Chi_Minh"}).format(new Date(value+"T00:00:00+07:00"));}

export async function catalogOptions(kind:"PROGRAM"|"BRANCH"){
 const items:CatalogItem[]=[];
 for(let page=0;page<=10000;page++){const data=await getCatalog(kind,{page,size:100});items.push(...data.items);if(!data.hasNext)return items;}
 throw new CatalogUnavailable();
}

export async function audienceOptions(){
 const base=new URL(process.env.WEBSITE_API_URL||"http://localhost:8080/api/v1/academic/public/catalog/");if(!base.pathname.endsWith("/"))base.pathname+="/";
 try{const r=await fetch(new URL("../audiences",base),{cache:"no-store",signal:AbortSignal.timeout(5000)});if(!r.ok)throw new CatalogUnavailable();const data=await r.json();return Array.isArray(data)?data as {code:string;name:string}[]:[];}catch{throw new CatalogUnavailable();}
}
