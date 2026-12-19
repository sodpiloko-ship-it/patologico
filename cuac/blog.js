// Medición sólo en producción (misma propiedad GA4 de patologicos.com).
if (/(^|\.)patologicos\.com$/.test(location.hostname)) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("js", new Date()); gtag("config", "G-XESKPMDFSR");
  const s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=G-XESKPMDFSR"; document.head.append(s);
  document.addEventListener("click", (e) => { if (e.target.closest("[data-producto]")) gtag("event", "blog_a_producto", { producto: "cuac" }); });
}
