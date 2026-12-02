import type { Metadata } from "next";
import LegalPage, { DataList, LegalSection } from "@/components/LegalPage";
import { legal } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Aviso legal — Webers",
  description: "Datos identificativos del titular y condiciones de uso de la web de Webers.",
};

export default function AvisoLegal() {
  const datos: [string, string][] = [
    ["Titular", legal.titular],
    ...(legal.miembros ? [["Integrantes", legal.miembros] as [string, string]] : []),
    ["NIF / CIF", legal.nif],
    ["Domicilio", legal.domicilio],
    ["Correo", legal.email],
    ["Teléfono", legal.telefono],
    ...(legal.registro ? [["Registro", legal.registro] as [string, string]] : []),
  ];

  return (
    <LegalPage title="Aviso legal">
      <LegalSection title="Datos identificativos">
        <p>
          En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la
          Información y de Comercio Electrónico (LSSI-CE), te informamos de los datos del titular de este sitio web (
          {legal.dominio}):
        </p>
        <DataList items={datos} />
      </LegalSection>

      <LegalSection title="Objeto">
        <p>
          Esta web presenta los servicios de diseño y desarrollo web de Webers y una selección de trabajos realizados,
          y ofrece una vía de contacto para solicitar información o presupuesto. El acceso es gratuito y no requiere
          registro.
        </p>
      </LegalSection>

      <LegalSection title="Condiciones de uso">
        <p>
          Al navegar por esta web aceptas este aviso legal. Te comprometes a hacer un uso adecuado de los contenidos,
          conforme a la ley, la buena fe y el orden público, y a no emplearlos para actividades ilícitas ni para dañar
          la web, sus sistemas o a terceros.
        </p>
        <p>
          Podemos modificar en cualquier momento los contenidos, el diseño y estas condiciones. La versión vigente es
          la publicada en esta página.
        </p>
      </LegalSection>

      <LegalSection title="Propiedad intelectual e industrial">
        <p>
          Los textos, el diseño, el código, los logotipos y demás elementos de esta web son propiedad de{" "}
          {legal.titular} o se usan con licencia, y están protegidos por la normativa de propiedad intelectual e
          industrial. No está permitida su reproducción, distribución, comunicación pública o transformación sin
          autorización expresa, salvo para uso personal y privado.
        </p>
        <p>
          Las marcas, nombres e imágenes de los proyectos mostrados en «Trabajos» pertenecen a sus respectivos
          titulares y se muestran con su permiso como muestra de nuestro trabajo.
        </p>
      </LegalSection>

      <LegalSection title="Enlaces a otras webs">
        <p>
          Esta web incluye enlaces a sitios de terceros, como los proyectos de nuestro portfolio. No controlamos su
          contenido ni respondemos de él. Si tienes conocimiento de que alguno de ellos es ilícito, escríbenos y lo
          retiraremos.
        </p>
      </LegalSection>

      <LegalSection title="Responsabilidad">
        <p>
          Procuramos que la información de esta web sea correcta y esté actualizada, pero no garantizamos la ausencia
          de errores ni la disponibilidad continua del sitio. No somos responsables de los daños derivados de
          interrupciones, virus o fallos técnicos ajenos a nuestro control, ni del uso que se haga de la información
          publicada. Los presupuestos y condiciones de cada encargo se acuerdan por escrito con cada cliente.
        </p>
      </LegalSection>

      <LegalSection title="Protección de datos">
        <p>
          El tratamiento de los datos personales que nos facilites se explica en la{" "}
          <a href="/privacidad">política de privacidad</a>.
        </p>
      </LegalSection>

      <LegalSection title="Legislación aplicable y jurisdicción">
        <p>
          Este aviso legal se rige por la legislación española. Para cualquier controversia, las partes se someten a
          los juzgados y tribunales de Madrid, salvo que la ley establezca otro fuero. Si actúas como consumidor, será
          competente el juzgado de tu domicilio.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
