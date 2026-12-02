import type { Metadata } from "next";
import LegalPage, { DataList, LegalSection } from "@/components/LegalPage";
import { legal } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Política de privacidad — Webers",
  description: "Cómo trata Webers los datos personales de quienes visitan su web o contactan con el estudio.",
};

export default function Privacidad() {
  return (
    <LegalPage title="Política de privacidad">
      <LegalSection title="Quién es el responsable">
        <p>
          El responsable del tratamiento de tus datos es {legal.titular}, que opera bajo la marca Webers. Esta política
          cumple el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 de Protección de Datos Personales y
          garantía de los derechos digitales (LOPDGDD).
        </p>
        <DataList
          items={[
            ["Responsable", legal.titular],
            ["NIF / CIF", legal.nif],
            ["Domicilio", legal.domicilio],
            ["Correo", <a key="e" href={`mailto:${legal.email}`}>{legal.email}</a>],
          ]}
        />
      </LegalSection>

      <LegalSection title="Qué datos tratamos">
        <ul>
          <li>
            <strong>Cuando nos escribes.</strong> El formulario de contacto no envía ni guarda nada en esta web: abre
            tu programa de correo con el mensaje preparado. Si decides enviarlo, recibimos tu nombre, tu dirección de
            correo y lo que nos cuentes. Lo mismo ocurre si nos escribes o llamas directamente.
          </li>
          <li>
            <strong>Cuando navegas.</strong> El servidor que aloja la web registra datos técnicos de cada visita, como
            la dirección IP, el navegador y la página solicitada, para servir la web y protegerla frente a abusos. No
            usamos herramientas de analítica ni publicidad.
          </li>
        </ul>
        <p>No te pedimos datos especialmente protegidos. Por favor, no los incluyas en tus mensajes.</p>
      </LegalSection>

      <LegalSection title="Para qué y con qué base legal">
        <ul>
          <li>
            <strong>Responder a tu consulta y preparar un presupuesto</strong>: aplicación de medidas precontractuales
            a petición tuya (art. 6.1.b RGPD) y, en lo demás, tu consentimiento al escribirnos (art. 6.1.a RGPD).
          </li>
          <li>
            <strong>Gestionar el proyecto si llegas a ser cliente</strong>: ejecución del contrato (art. 6.1.b RGPD) y
            cumplimiento de obligaciones fiscales y contables (art. 6.1.c RGPD).
          </li>
          <li>
            <strong>Mantener la web segura y en funcionamiento</strong>: nuestro interés legítimo (art. 6.1.f RGPD).
          </li>
        </ul>
        <p>No tomamos decisiones automatizadas ni elaboramos perfiles con tus datos.</p>
      </LegalSection>

      <LegalSection title="Cuánto tiempo los conservamos">
        <p>
          Los mensajes de contacto, mientras dure la conversación y hasta un año después si no llegamos a trabajar
          juntos. Los datos de clientes, mientras dure la relación y, después, durante los plazos legales (en general,
          seis años para la documentación contable y cuatro para la fiscal). Los registros técnicos del servidor, el
          tiempo que fije el proveedor de alojamiento, normalmente unos días o semanas.
        </p>
      </LegalSection>

      <LegalSection title="Con quién los compartimos">
        <p>No vendemos ni cedemos tus datos a terceros, salvo obligación legal. Sí los tratan, por cuenta nuestra:</p>
        <ul>
          <li>
            <strong>{legal.correoProveedor}</strong>, proveedor del correo en el que recibimos los mensajes.
          </li>
          <li>
            <strong>{legal.hosting}</strong>, proveedor de alojamiento de la web.
          </li>
        </ul>
        <p>
          Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo, en particular en
          Estados Unidos. En ese caso, la transferencia se ampara en el Marco de Privacidad de Datos UE-EE. UU. o en
          las cláusulas contractuales tipo aprobadas por la Comisión Europea.
        </p>
      </LegalSection>

      <LegalSection title="Cookies y almacenamiento local">
        <p>
          Esta web no usa cookies. Si eliges manualmente el modo claro u oscuro, tu navegador guarda esa preferencia
          en su almacenamiento local para recordarla en tu próxima visita. Ese dato no te identifica, no sale de tu
          dispositivo y puedes borrarlo desde los ajustes del navegador. Las tipografías se sirven desde nuestro propio
          servidor, sin conexiones a terceros.
        </p>
      </LegalSection>

      <LegalSection title="Tus derechos">
        <p>
          Puedes solicitar el acceso, la rectificación o la supresión de tus datos, la limitación u oposición a su
          tratamiento y su portabilidad, así como retirar tu consentimiento en cualquier momento. Escríbenos a{" "}
          <a href={`mailto:${legal.email}`}>{legal.email}</a> indicando qué derecho quieres ejercer. Si fuera
          necesario para verificar tu identidad, te pediremos un documento que la acredite.
        </p>
        <p>
          Si crees que no hemos tratado tus datos correctamente, puedes reclamar ante la Agencia Española de
          Protección de Datos en{" "}
          <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">
            aepd.es
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="Seguridad">
        <p>
          Aplicamos medidas técnicas y organizativas adecuadas para proteger tus datos frente a pérdida, uso indebido o
          acceso no autorizado. La web se sirve siempre mediante conexión cifrada (HTTPS).
        </p>
      </LegalSection>

      <LegalSection title="Cambios en esta política">
        <p>
          Podemos actualizar esta política para adaptarla a cambios legales o en la web. Publicaremos aquí la versión
          vigente con su fecha de actualización. Consulta también el <a href="/aviso-legal">aviso legal</a>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
