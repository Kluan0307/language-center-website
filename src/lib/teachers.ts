import "server-only";
import {publicApi} from "./public-api";
import {CatalogUnavailable} from "./catalog";
export type Teacher={slug:string;name:string;specialization:string|null;biography:string;teachingFocus:string|null;qualification:string|null;imageUrl:string|null};
export async function teachers(page=0,branch=""){
 const url=publicApi("teachers");url.searchParams.set("page",String(page));if(branch)url.searchParams.set("branch",branch);
 try{const r=await fetch(url,{cache:"no-store",signal:AbortSignal.timeout(5000)});if(!r.ok)throw Error();return await r.json() as {items:Teacher[];page:number;size:number;hasNext:boolean};}catch{throw new CatalogUnavailable();}
}
export async function teacher(slug:string){
 if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)||slug.length>120)return null;
 try{const r=await fetch(publicApi("teachers/"+slug),{cache:"no-store",signal:AbortSignal.timeout(5000)});if(r.status===404)return null;if(!r.ok)throw Error();return await r.json() as Teacher;}catch{throw new CatalogUnavailable();}
}
