import {getCatalog} from "@/lib/catalog";
export const dynamic="force-dynamic";
export async function GET(request:Request){
 const headers={"Cache-Control":"no-store"};
 if(new URL(request.url).searchParams.get("check")==="ready"){
  if((process.env.WEBSITE_FORM_SECRET||"").length<32)return Response.json({status:"DOWN"},{status:503,headers});
  try{await getCatalog("BRANCH",{size:1});return Response.json({status:"UP"},{headers});}catch{return Response.json({status:"DOWN"},{status:503,headers});}
 }
 return Response.json({status:"UP"},{headers});
}
