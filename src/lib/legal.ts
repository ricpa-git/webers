/**
 * Datos del titular de la web para el aviso legal y la política de privacidad.
 * Sustituye todo lo que va entre corchetes. Es lo único que hay que tocar.
 */
export const legal = {
  /** Nombre y apellidos (autónomo o varios socios) o razón social (p. ej. «Webers Studio, S.L.») */
  titular: "Jose Manuel Llera y Ricardo Pérez Aragoneses",
  /**
   * Si Webers lo forman varias personas sin sociedad (comunidad de bienes, sociedad civil o socios
   * autónomos), indícalas aquí. Pon `null` si no aplica.
   */
  miembros: "Jose Manuel Llera y Ricardo Pérez Aragoneses" as string | null,
  /** NIF o CIF */
  nif: "[NIF / CIF]",
  /** Domicilio completo (calle, número, código postal, ciudad) */
  domicilio: "Comunidad de Madrid, España",
  email: "webersdevia@gmail.com",
  telefono: "[+34 600 000 000]",
  /** Solo para sociedades: datos del Registro Mercantil. Pon `null` si no aplica. */
  registro: "[Registro Mercantil de Madrid, tomo X, folio X, hoja M-XXXXXX]" as string | null,
  /** Empresa que aloja la web (p. ej. «Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, EE. UU.») */
  hosting: "[Proveedor de alojamiento y su dirección]",
  /** Proveedor del correo en el que se reciben los mensajes */
  correoProveedor: "Google Ireland Limited (Gmail)",
  dominio: "[webers.es]",
  actualizado: "2 de diciembre de 2026",
};
