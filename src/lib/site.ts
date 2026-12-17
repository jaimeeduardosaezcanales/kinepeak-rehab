export const SITE = {
  name: "KinePeak",
  slug: "kinepeak",
  vertical: "clinic",
  tagline: "Rehabilitación deportiva 1 a 1 con evaluación biomecánica y retorno seguro al deporte.",
  description: "Demo Salud de Studio Onyx impulsada por Clinyx: centro de kinesiología deportiva y rehabilitación traumatológica en Valdivia.",
  url: "https://kinepeak.cl",
  lang: "es",
  locale: "es_CL",
  email: "agenda@kinepeak-demo.cl",
  phone: "56912345678",
  phoneDisplay: "+56 9 1234 5678",
  city: "Valdivia",
  whatsappHref(message = "Hola, me gustaría recibir más información.") {
    const clean = this.phone.replace(/\D/g, "");
    return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
  },
} as const;
