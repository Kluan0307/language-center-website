import {getCatalog} from "@/lib/catalog";
export async function GET(request:Request){
 const u=new URL(request.url),kind=u.searchParams.get("kind");if(kind!=="COURSE"&&kind!=="CLASS")return Response.json({message:"Lựa chọn không hợp lệ"},{status:400});
 const params:Record<string,string|number>={size:100};
 for(const key of ["program","branch","course"]){const value=u.searchParams.get(key);if(value){if(value.length>120||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value))return Response.json({message:"Lựa chọn không hợp lệ"},{status:400});params[key]=value;}}
 const page=Number(u.searchParams.get("page")||0);if(!Number.isInteger(page)||page<0||page>10000)return Response.json({message:"Trang không hợp lệ"},{status:400});params.page=page;
 try{return Response.json(await getCatalog(kind,params),{headers:{"Cache-Control":"no-store"}});}catch{return Response.json({message:"Chưa tải được danh sách. Vui lòng thử lại."},{status:503});}
}
