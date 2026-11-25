import Image from "next/image";
export function PublicImage({src,alt,className=""}:{src:string|null;alt:string;className?:string}){if(!src||!/^https:\/\//.test(src))return null;return <div className={"publicImage "+className}><Image src={src} alt={alt} fill unoptimized sizes="(max-width:700px) 100vw, 50vw" referrerPolicy="no-referrer"/></div>;}
