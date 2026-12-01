import InfoPage from "@/components/InfoPage";
export const metadata = { title: "Privacy Policy | Sexkúl MR" };

export default function PrivacyPage() {
  return <InfoPage eyebrow="Tu confianza importa" title="Política de privacidad">
    <p className="!text-sm !text-[#86708e]">Última actualización: 23 de octubre de 2026</p>
    <p>Esta política describe cómo Sexkúl MR utiliza la información de este sitio. Para consultas sobre privacidad, escribe a <a href="mailto:sexed.mitchell@gmail.com">sexed.mitchell@gmail.com</a>.</p>
    <h2>Información que compartes</h2>
    <p>Cuando creas una cuenta, compras o utilizas un formulario, podemos recibir tu nombre, correo electrónico, teléfono, dirección de envío, información del pedido y el contenido de tu mensaje. El formulario de soporte también permite indicar la página, el navegador y los pasos relacionados con un problema. No incluyas contraseñas, datos de tarjetas ni información íntima en tus mensajes.</p>
    <h2>Para qué la utilizamos</h2>
    <p>Utilizamos estos datos para gestionar tu cuenta, procesar y entregar pedidos, enviar confirmaciones y facturas, responder consultas y resolver problemas técnicos. No es necesario crear una cuenta para comprar. Una consulta o compra no constituye una suscripción a comunicaciones promocionales.</p>
    <h2>Proveedores del servicio</h2>
    <p>Stripe procesa los pagos y los datos necesarios para calcular impuestos y generar facturas. Si PayPal está disponible y lo eliges, también se aplican sus prácticas de privacidad. Supabase proporciona autenticación, base de datos y almacenamiento; Resend entrega los correos del sitio. Sus servicios pueden procesar información fuera de Puerto Rico. El sitio no solicita ni almacena el número completo de tu tarjeta.</p>
    <h2>Cookies y almacenamiento local</h2>
    <p>Usamos cookies de sesión para autenticación y una cookie temporal para verificar el regreso del pago. La canasta se conserva en el almacenamiento local de tu navegador. Estas funciones permiten mantener tu sesión y completar tu compra. Puedes borrar estos datos desde la configuración de tu navegador; al hacerlo, algunas funciones pueden dejar de estar disponibles.</p>
    <h2>Conservación y solicitudes</h2>
    <p>Conservamos la información según sea necesaria para prestar el servicio, resolver consultas y cumplir obligaciones contables o legales. Puedes solicitar acceso, corrección o eliminación escribiéndonos desde el correo asociado. Verificaremos la solicitud y te indicaremos si existe información que deba conservarse por una obligación aplicable.</p>
    <h2>Seguridad y enlaces externos</h2>
    <p>Aplicamos controles de acceso y utilizamos los mecanismos de seguridad de nuestros proveedores. Ningún sistema garantiza seguridad absoluta. Los enlaces a Instagram y otros sitios tienen sus propias políticas. Si detectas un problema, utiliza <a href="/support">soporte técnico</a>.</p>
    <h2>Personas menores de edad</h2>
    <p>El contenido educativo puede consultarse sin crear una cuenta. No pedimos experiencias íntimas para usar los recursos. Las compras deben realizarlas personas con capacidad legal para contratar o con la participación de su madre, padre o tutor.</p>
    <h2>Cambios</h2>
    <p>Publicaremos las actualizaciones en esta página con su fecha de revisión.</p>
  </InfoPage>;
}
