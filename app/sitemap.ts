import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://govti.com.br";
  const routes = [
    "",
    "/funcionalidades",
    "/seguranca",
    "/precos",
    "/sobre",
    "/blog",
    "/carreiras",
    "/contato",
    "/documentacao",
    "/central-de-ajuda",
    "/status",
    "/comunidade",
    "/termos",
    "/privacidade",
    "/lgpd",
    "/cookies",
    "/login",
    "/cadastro",
    "/parceiros",
    "/api-docs",
    "/dashboard",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/precos" || route === "/funcionalidades" ? 0.9 : 0.6,
  }));
}
