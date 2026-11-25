export const site = {
  name: "Language Center",
  description:
    "Khám phá chương trình tiếng Anh nền tảng, giao tiếp, IELTS và TOEIC. Bắt đầu hành trình học từ mục tiêu của chính bạn.",
  hotline: process.env.NEXT_PUBLIC_CENTER_PHONE?.trim() || "",
  email: process.env.NEXT_PUBLIC_CENTER_EMAIL?.trim() || "",
};
export function siteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const url = new URL(raw);
  if (
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    url.pathname !== "/"
  )
    throw Error("SITE_URL must be an origin without credentials or path");
  if (
    url.protocol !== "https:" &&
    !(
      url.protocol === "http:" &&
      ["localhost", "127.0.0.1"].includes(url.hostname)
    )
  )
    throw Error("Public SITE_URL must use HTTPS");
  return url;
}
export const indexable =
  process.env.WEBSITE_INDEXABLE === "true" &&
  !!process.env.NEXT_PUBLIC_SITE_URL &&
  siteUrl().protocol === "https:" &&
  !["localhost","127.0.0.1"].includes(siteUrl().hostname);
