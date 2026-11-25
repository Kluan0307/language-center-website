import type {NextConfig} from "next";
const nextConfig:NextConfig={output:"standalone",distDir:process.env.WEBSITE_BUILD_DIR || ".next",poweredByHeader:false,allowedDevOrigins:["127.0.0.1"],
 async headers(){return [{source:"/:path*",headers:[
 {key:"X-Content-Type-Options",value:"nosniff"},
 {key:"X-Frame-Options",value:"DENY"},
 {key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},
 {key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=()"}
 ]}];}
};export default nextConfig;
