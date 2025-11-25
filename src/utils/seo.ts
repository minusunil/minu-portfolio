// src/utils/seo.ts
export type SEO = {
    title: string;
    description: string;
    canonical?: string;
  };
  
  const BASE_TITLE = "Minu Nediyapalackal Sunil";
  
  export const buildTitle = (pageTitle?: string) =>
    pageTitle ? `${pageTitle} · ${BASE_TITLE}` : BASE_TITLE;
  