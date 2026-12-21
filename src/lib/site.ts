// Datos personales y de contacto, en un solo lugar.
// Todo el sitio (nav, hero, contacto, footer, metadata) lee de acá.
export const SITE = {
  name: "Lujan Moyano",
  role: "Full-Stack Developer",
  location: "Tucumán, Argentina",
  email: "lujimoyano15@gmail.com",
  phone: {
    display: "+54 9 381 562-9292",
    e164: "+5493815629292",
  },
  github: {
    user: "lujan55",
    url: "https://github.com/lujan55",
  },
  // Completar cuando el perfil esté listo; mientras esté vacío no se muestra.
  linkedin: "",
  // CV descargable: subir los PDF a /public/cv/ y poner acá su ruta
  // (por ejemplo "/cv/lujan-moyano-cv.pdf"). Mientras esté vacío, el botón no aparece.
  cv: { es: "", en: "" },
} as const;

export const whatsappUrl = `https://wa.me/${SITE.phone.e164.replace("+", "")}`;
