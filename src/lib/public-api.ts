import "server-only";
export function publicApi(path:string){
 const base=new URL(process.env.WEBSITE_API_URL||"http://localhost:8080/api/v1/academic/public/catalog/");
 if(!["http:","https:"].includes(base.protocol)||base.username||base.password||base.search||base.hash)throw Error("Invalid website API configuration");
 if(!base.pathname.endsWith("/"))base.pathname+="/";
 return new URL("../"+path,base);
}
