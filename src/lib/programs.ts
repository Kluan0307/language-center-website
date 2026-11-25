import {getCatalog,getCatalogItem,type CatalogItem} from "./catalog";
export type Program = {
 slug:string;code:string;number:string;tag:string;name:string;lead:string;
 description:string;audience:string;topics:string[];approach:string;tone:string;imageUrl:string|null;
};
function program(item:CatalogItem,index=0):Program{return {
 imageUrl:item.imageUrl,slug:item.slug,code:item.code,number:String(index+1).padStart(2,"0"),
 tag:item.code,name:item.name,lead:item.name,description:item.summary,
 audience:item.audience||"Liên hệ trung tâm để được tư vấn đối tượng và trình độ phù hợp.",
 topics:item.topics,approach:item.outcomes||"Trung tâm tư vấn lộ trình theo kết quả đánh giá đầu vào.",
 tone:["mint","blue","peach","lavender"][index%4],
};}
export async function getPrograms(page=0,size=24){const result=await getCatalog("PROGRAM",{page,size});return {...result,items:result.items.map(program)};}
export async function findProgram(slug:string){const item=await getCatalogItem("PROGRAM",slug);return item?program(item):undefined;}
