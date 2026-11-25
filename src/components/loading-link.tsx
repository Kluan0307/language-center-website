"use client";
import Link,{useLinkStatus} from "next/link";
import type {ComponentProps} from "react";
function Pending(){const {pending}=useLinkStatus();return pending?<span role="status" className="navigationPending">Đang tải thông tin…</span>:null;}
export default function LoadingLink({children,...props}:ComponentProps<typeof Link>){return <Link {...props} prefetch={false}>{children}<Pending/></Link>;}
