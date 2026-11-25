import {createHmac} from "node:crypto";
import {publicApi} from "@/lib/public-api";
import {siteUrl} from "@/lib/site";
export const runtime="nodejs";
export async function POST(request:Request){
 const allowed=new Set([new URL(request.url).origin,siteUrl().origin]);
 const origin=request.headers.get("origin")||"";
 let sameHost=false;
 try{const source=new URL(origin);sameHost=["http:","https:"].includes(source.protocol)&&source.host===request.headers.get("host");}catch{}
 // Next's internal request URL can be localhost behind a proxy. Host remains the browser target.
 if(!allowed.has(origin)&&!sameHost)return Response.json({message:"Vui lòng tải lại trang và gửi từ biểu mẫu của trung tâm."},{status:403});
 if(!request.headers.get("content-type")?.startsWith("application/json"))return Response.json({message:"Thông tin gửi không hợp lệ."},{status:415});
 const secret=process.env.WEBSITE_FORM_SECRET||"";
 if(secret.length<32)return Response.json({message:"Đăng ký trực tuyến tạm thời chưa sẵn sàng. Vui lòng liên hệ trung tâm."},{status:503});
 try{
  // Bound the streamed body as well as Content-Length.
  const reader=request.body?.getReader();if(!reader)return Response.json({message:"Thiếu thông tin đăng ký."},{status:400});
  let bytes=0;const chunks:Uint8Array[]=[];while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>8192){await reader.cancel();return Response.json({message:"Thông tin gửi quá dài."},{status:413});}chunks.push(value);}
  const data=JSON.parse(Buffer.concat(chunks).toString("utf8"));
  if(!data||typeof data!=="object"||Array.isArray(data))return Response.json({message:"Thông tin gửi không hợp lệ."},{status:400});
  const headers:Record<string,string>={"Content-Type":"application/json","X-Website-Key":secret};
  // Enable only behind a proxy that REPLACES its incoming client-IP header.
  const trusted=process.env.WEBSITE_CLIENT_IP_HEADER;
  if(trusted){const ip=request.headers.get(trusted)?.split(",")[0].trim();if(ip&&ip.length<=64)headers["X-Website-Client"]=createHmac("sha256",secret).update(ip).digest("hex");}
  const r=await fetch(publicApi("consultations"),{method:"POST",headers,body:JSON.stringify(data),cache:"no-store",signal:AbortSignal.timeout(12000)});
  if(r.status===202)return Response.json({message:"Yêu cầu đã được ghi nhận. Trung tâm sẽ liên hệ qua số điện thoại bạn cung cấp."},{status:202,headers:{"Cache-Control":"no-store"}});
  const message=r.status===429?"Bạn đã gửi nhiều yêu cầu. Vui lòng thử lại sau.":r.status===409?"Nội dung gửi đã thay đổi. Vui lòng thử gửi lại.":r.status===400?"Vui lòng kiểm tra họ tên, số điện thoại và lựa chọn chương trình, khóa học, chi nhánh.":"Chưa thể ghi nhận yêu cầu. Thông tin của bạn vẫn được giữ trên biểu mẫu; vui lòng thử lại hoặc liên hệ trung tâm.";
  return Response.json({message},{status:[400,409,413,429].includes(r.status)?r.status:503,headers:{"Cache-Control":"no-store"}});
 }catch(e){return Response.json({message:e instanceof SyntaxError?"Thông tin gửi không hợp lệ.":"Kết nối bị gián đoạn. Vui lòng gửi lại yêu cầu; hệ thống sẽ kiểm tra để tránh gửi trùng."},{status:e instanceof SyntaxError?400:503});}
}
