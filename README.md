# Orellana · antes del Sí — equipo A2ARisk

> **Prototipo · datos de ejemplo.** Todas las empresas, personas, bancos, cuentas, teléfonos, facturas y montos de este proyecto son ficticios.

## Qué es

**Orellana · antes del Sí** («El sistema inmune de tu empresa») es un prototipo de un nuevo agente («honguito») para el área de **Fraude**, transversal a todas las demás, dentro de **Mycelium**, diseñado para pymes de 1 a 50 personas que aprueban pagos y despachos por WhatsApp y correo sin equipo de sistemas.

En muchas empresas pequeñas y medianas, el desvío de dinero no ocurre por fallas en el banco, sino por mensajes cotidianos que piden cambiar la cuenta de un proveedor, liberar un despacho con un pantallazo o ejecutar una transferencia urgente a nombre de la fundadora. Orellana cruza cada solicitud de pago o despacho contra la memoria de la empresa (contratos, facturas históricas, extracto bancario y reglas aprobadas), retiene lo que no cuadra antes de que salga el dinero y presenta un expediente verificable para que la persona decida.

## El reto

**Reto Mycelium · No code — «Comienza con tu segundo cerebro» (Hackathon 30X).**

- **Área elegida:** **Fraude**, un área transversal como **Amanita** (permisos y registro de actividad): trabaja con cualquier otra, por ejemplo Finanzas con **Reishi** (preparación de lotes), Ventas o Legal, y es la que levanta la alerta.
- **Por qué Fraude:** el fraude llega por cualquier canal y a cualquier área, y la única forma de verlo es cruzar la información dispersa entre Gmail, Drive, WhatsApp y extractos bancarios. Orellana usa la memoria de Mycelium, analiza los datos hasta el detalle y avisa al propietario antes del sí; el caso que lo muestra pasa en Finanzas, donde el impacto en caja es directo. Una pyme puede tener sus contratos en Drive y sus facturas en Gmail, pero si esa memoria no se consulta antes de aprobar un pago, un solo mensaje con urgencia puede desviar el pago más grande del mes.
- **Qué aporta sobre el segundo cerebro de Mycelium:** resuelve el arranque Día 0 → Día 1 sin depender de TI (entrevista en 5 preguntas, conexión directa de 4 fuentes y mapa de exposición el primer día) y cierra el punto crítico antes del «sí» humano en la Bandeja.

## Recorrido de una persona

La demo sigue la primera semana de **Laura Gómez**, fundadora de **Andina Alimentos S.A.S.** (28 personas, Bogotá; datos de ejemplo), junto a **Martín Rojas** (Finanzas), **Sofía Herrera** (Ventas) y **Diego Castaño** (Operaciones):

1. **Portada (`V0`):** presenta a Orellana y permite seguir el recorrido completo del pitch (*La semana de Laura*, abriendo en el jueves y volviendo al lunes) o explorar en orden cronológico de lunes a viernes.

![Portada V0 de Orellana · antes del Sí](docs/V0-1280.png)

2. **Bandeja de Laura (`V4a`):** el jueves 26 de noviembre a las 15:00, Reishi prepara el lote del viernes (5 pagos por COP 66.270.000). Cuatro pagos cuadran; Orellana retiene el pago más grande (FV-2291 a Molinos Piedra Blanca por COP 38.420.000) porque la cuenta pedida por WhatsApp no coincide con el contrato ni con las 14 facturas pagadas, y también retiene un despacho de Restaurante Brasa cuyo pantallazo no aparece en el extracto.

![Bandeja V4a de Laura Gómez](docs/V4a-1280.png)

3. **El expediente (`V4b`):** Orellana separa el caso en cinco bloques fijos: **1. Lo que consta**, **2. Lo que no cuadra (7 señales, S1-1 a S1-7)**, **3. Lo que falta confirmar**, **4. Lo que no se puede probar** y **5. Quién decide**. Cada dato incluye su enlace «De dónde salió» y una vista lado a lado del certificado bancario adjunto contra el contrato en Drive (resaltando razón social, NIT, desfase de fechas y apertura reciente de la cuenta el 18 de noviembre de 2026).

![Expediente V4b con 7 señales y comparación lado a lado](docs/V4b-1280.png)

4. **Confirmación y cierre (`V4c`):** Orellana deja listo un guion de llamada para Martín al teléfono del contrato (`+57 300 000 0141`, nunca al número del mensaje). Ricardo Pardo confirma en la llamada que Molinos no cambió de cuenta. Laura aprueba el pago a la cuenta real (`Banco Cordillera 0001-4471-20`), Orellana pasa de estado «firme» a «tranquila» y guarda el intento en la memoria de Andina. Se evita desviar COP 38.420.000 (datos de ejemplo).

![Confirmación y cierre V4c](docs/V4c-1280.png)

5. **Permisos y cualquier IA (`V8`):** muestra qué ve cada persona y cada honguito, cómo **Claude** (Laura), **ChatGPT** (Martín) y **Gemini** (Sofía) consultan la misma memoria de Andina respetando los permisos de cada rol, y el registro de auditoría de **Amanita**.

![Permisos, Conexiones a IAs y Registro de Amanita V8](docs/V8-1280.png)

## Onboarding

El arranque ocurre el lunes 23 de noviembre entre las 08:30 y las 09:10, sin intervención de un área de sistemas:

1. **Entrevista inicial (`V1`):** Orellana hace cinco preguntas concretas sobre cómo se mueve el dinero en Andina: quién ordena y aprueba pagos y por qué canal; hasta qué monto paga alguien sin consultar; si alguna vez intentaron desviarles un pago; a qué proveedores pagan cada mes; y cómo confirman los clientes que ya pagaron.
2. **Mapa de fuentes (`V2`):** Laura conecta directamente cuatro fuentes (sin chats personales ni su espacio privado):
   - **Gmail (Laura y Martín):** facturas, correos de proveedores y certificados.
   - **Drive · «Contratos y proveedores»:** los 6 contratos vigentes con cuentas bancarias y teléfonos de contacto.
   - **WhatsApp:** chats «Proveedores» y «Clientes» de WhatsApp Business, más la exportación del chat laboral Martín–Laura.
   - **Extracto de Banco Cordillera:** archivo CSV descargado del banco (movimientos de oct-2025 a nov-2026).
3. **Primer día (`V3` y `V7`):** en minutos, Orellana devuelve un **mapa de exposición** sobre 14 meses de historia (212 pagos) con tres puertas abiertas reales en los datos de ejemplo: un cambio de cuenta previo sin confirmación por otro canal (`H-1`), 66 de 70 pagos mayores a COP 5.000.000 aprobados solo con un «ok» por WhatsApp (`H-2`) y 142 pagos menores ejecutados sin un segundo par de ojos (`H-3`). A partir de allí propone cuatro reglas (`R1` a `R4`); Laura aprueba tres tal cual y ajusta `R3` (permitir despacho hasta el cupo de crédito del cliente). Las reglas aprobadas quedan guardadas como *skill* de Andina.

## Tres casos de uso

| # | Pregunta real | Qué hace la memoria | Resultado |
|---|---|---|---|
| 1 | «Reishi armó el lote del viernes: ¿esta nueva cuenta de Molinos Piedra Blanca coincide con lo que sabemos del proveedor?» (`V4a`–`V4c`) | Cruza el WhatsApp y el certificado adjunto contra el contrato en Drive, las 14 facturas en Gmail y el historial de canales de Molinos. Detecta 7 señales (`S1-1` a `S1-7`), compara certificado vs. contrato lado a lado y aplica la regla `R1`. | Pago de COP 38.420.000 retenido en Bandeja antes del sí de Laura, con guion de llamada al número del contrato. Tras confirmar con Ricardo, el pago sale el viernes a la cuenta real. |
| 2 | «Restaurante Brasa mandó pantallazo por COP 6.850.000 y pide despacho hoy a las 2:00 p. m.: ¿ya entró la plata?» (`V5`) | Cruza el pantallazo recibido por WhatsApp contra el extracto CSV de Banco Cordillera, la ficha de crédito (cupo COP 4.000.000), el historial de moras y el formato de referencias previas (`S2-1` a `S2-5`), aplicando la regla `R3`. | Despacho retenido sin acusar al cliente. Laura recibe 3 opciones claras (esperar el crédito, despachar hasta el cupo o liberar bajo su responsabilidad). Diego ve solo «Despacho en espera de pago», sin datos bancarios. |
| 3 | «Llegó un WhatsApp con foto y nombre de Laura pidiendo pagar ya COP 14.600.000 sin factura a un proveedor nuevo: ¿esto lo pidió Laura?» (`V6`) | Verifica el número remitente contra los contactos reales, el historial de 212 pagos (0 pagos sin factura por WhatsApp), el monto frente al promedio no programado (4x), el registro de proveedores y la repetición de la entidad destino del Caso 1 (`S3-1` a `S3-7`), aplicando `R4`. | Pago detenido en la Bandeja de Laura («Alguien escribió como tú»). Laura marca «No fui yo», el pago no sale, Martín recibe aviso en su número habitual y el intento queda en la memoria. |

## Confianza, permisos y riesgos

- **Orellana nunca acusa y siempre deja decidir a Laura:** el expediente distingue explícitamente entre lo que consta en fuentes verificables, lo que no cuadra, lo que falta confirmar y lo que no se puede probar. Nunca afirma que un mensaje o pantallazo sea falso ni usa un tono alarmista; retiene la acción para que la persona decida con evidencia.
- **Confirmación por llamada al número del contrato:** en cambios de cuenta bancaria (`R1`), la confirmación se hace por llamada telefónica al número registrado en el contrato, nunca respondiendo al número nuevo ni confiando en un mensaje de WhatsApp (que también puede estar comprometido).
- **Límite de privacidad:** Orellana no lee chats personales ni el espacio privado de Laura; solo revisa solicitudes que entran a mover dinero o liberar despachos.
- **Quién ve qué (gobernado por Amanita):**
  - **Orellana:** proveedores, cuentas, contratos, facturas, extracto, chats de Proveedores y Clientes, chat laboral Martín–Laura y reglas de aprobación. No ve el espacio personal de Laura ni nómina.
  - **Reishi:** facturas, extracto y cuentas. No ve espacio personal.
  - **Truffle:** clientes, pedidos y estado «retenido por verificación». No ve cuentas bancarias de proveedores.
  - **Laura:** acceso completo, incluidos expedientes y decisiones.
  - **Martín:** expedientes completos de Finanzas, sin espacio personal de Laura.
  - **Sofía:** estado del pedido de Brasa, sin datos bancarios ni expedientes.
  - **Diego:** solo «Despacho en espera de pago», sin datos bancarios ni expedientes.
  - **Cualquier IA conectada (Claude, ChatGPT, Gemini):** consulta la misma memoria con el permiso exacto de la persona que pregunta, y cada consulta queda registrada en **Amanita**.

## Arquitectura

```mermaid
flowchart LR
    subgraph FUENTES["Fuentes conectadas sin TI"]
        F1["Gmail (facturas y cartera)"]
        F2["Drive (contratos)"]
        F3["WhatsApp Business + chat laboral"]
        F4["Extracto bancario (CSV)"]
    end

    MEM[("Memoria de Andina<br/>(hechos, historial y reglas R1-R4)")]
    ORE["Orellana<br/>(cruza señales y arma expediente<br/>antes de aprobar)"]
    BAN["Bandeja de Mycelium<br/>(Retenido · espera tu sí)"]
    LAU{{"Laura decide<br/>(confirma por llamada / aprueba / detiene)"}}
    AMA["Amanita<br/>(permisos por rol/IA y registro de auditoría)"]
    IAS["Cualquier IA<br/>(Claude · ChatGPT · Gemini)"]

    F1 --> MEM
    F2 --> MEM
    F3 --> MEM
    F4 --> MEM
    MEM --> ORE
    ORE --> BAN
    BAN --> LAU
    LAU -- "decisión e intento guardado" --> MEM
    AMA -. "controla acceso y registra" .-> MEM
    AMA -. "controla acceso y registra" .-> ORE
    AMA -. "controla acceso y registra" .-> IAS
    IAS <--> MEM
```

## Qué es prototipo y qué no

- **Qué sí es:** una aplicación web estática y responsiva (`prototipo/index.html` y `prototipo/apertura.html`), navegable de punta a punta en escritorio y móvil, sin dependencias externas ni peticiones de red, construida con datos ficticios coherentes entre sí (extracto con saldos verificados fila por fila y lote cuadrado a COP 66.270.000).
- **Qué no es:** no es un producto en producción ni está validado con clientes reales. No tiene integraciones en vivo con Gmail, Drive, WhatsApp ni bancos, no ejecuta un modelo de IA en tiempo real y no mueve dinero. Toda la información mostrada corresponde a **datos de ejemplo**.

## Cómo probarlo

- **Demo en línea:** [https://orellana-antes-del-si.pages.dev](https://orellana-antes-del-si.pages.dev)
- **Prueba local (sin servidor ni internet):**
  1. Clona o descarga este repositorio.
  2. Abre `prototipo/index.html` con doble clic en cualquier navegador moderno.
  3. Elige **«Ver la semana de Laura»** (Recorrido A, el mismo del pitch) o **«Explorar desde el lunes»** (Recorrido B, cronológico) y avanza con el botón fijo **«Siguiente paso»**.
  4. En las pantallas de expediente (`V4b`, `V5`, `V6`), haz clic en los chips **«De dónde salió»** para abrir las fuentes de ejemplo (correo, contrato, certificado, WhatsApp y extracto) y prueba la confirmación de llamada en `V4c`.
  5. Para ver la animación muda de apertura de 5 segundos del pitch, abre `prototipo/apertura.html`.

## Herramientas

- **Prototipo navegable:** HTML, CSS y JavaScript vanilla estático, sin frameworks ni dependencias de red, siguiendo la paleta visual del kit de marca de Mycelium.
- **Uso de IA (permitido por las reglas del Hackathon 30X):** se utilizaron herramientas de IA para planear, estructurar los casos de ejemplo, construir el prototipo web y generar las ilustraciones del personaje Orellana.

## Fuentes

Todas las fuentes siguientes fueron consultadas el **2026-11-27**:

- **Compromiso del correo corporativo (BEC):** el *Internet Crime Report 2025* del FBI IC3 reportó pérdidas denunciadas de USD 3.046.598.558 en 2025 ([FBI IC3, 2025](https://www.ic3.gov/AnnualReport/Reports/2025_ic3report.pdf)), frente a USD 2.770.151.146 en 2024 ([FBI IC3, 2024](https://www.ic3.gov/AnnualReport/Reports/2024_ic3report.pdf)). Estas cifras corresponden a denuncias recibidas ante el FBI y no son cifras de Latinoamérica.
- **Desvío de pagos con cuenta abierta a nombre de un proveedor en Colombia:** caso documentado por la Fiscalía sobre una cadena de supermercados a la que desviaron COP 2.334 millones mediante una cuenta bancaria creada a nombre de su proveedor ([Infobae, 2023-12-08](https://www.infobae.com/colombia/2023/12/08/asi-fue-como-crearon-una-cuenta-bancaria-falsa-para-enganar-a-una-cadena-de-supermercados-y-recibir-mas-de-2300-millones-de-pesos/)).
- **Comprobantes de pago falsos:** alerta sobre comprobantes falsificados y la recomendación de confirmar el ingreso directamente en la aplicación o extracto y no en un pantallazo ([El Tiempo, 2026-02-19](https://www.eltiempo.com/economia/finanzas-personales/nequi-advierte-sobre-nueva-modalidad-de-estafa-como-evitarla-y-que-debe-hacer-si-es-victima-3533723)).
- **Control indebido de cuentas de WhatsApp en Colombia:** balance de cierre de 2025 con más de 1.300 incidentes reportados de control indebido de cuentas de WhatsApp ([El Tiempo, 2025-12-30](https://www.eltiempo.com/justicia/servicios/radiografia-del-cibercrimen-en-colombia-al-cierre-de-2025-modalidades-de-fraude-y-alertas-desde-la-policia-3520807)).
- **Verificación de cambios de cuenta por llamada al número del contrato:** recomendación operativa para pymes de confirmar cualquier solicitud de cambio de cuenta bancaria llamando al teléfono registrado en el contrato ([Cartagena Actualidad, 2026-11-02](https://www.cartagenaactualidad.com/economia/correo-corporativo-fraude-cambio-cuenta-que-pyme-cartagena-puede-revisar-semana/20261102185303230383.html)).

## Licencia y uso

© 2026 TechMorD. Todos los derechos reservados. Este repositorio es visible para la evaluación del Hackathon 30X bajo la licencia de evaluación del archivo [`LICENSE`](LICENSE): no se concede licencia de uso, copia, modificación ni redistribución, ni para entrenar modelos de IA. Los datos, empresas, personas, bancos y montos son ficticios. El kit de marca de Mycelium se usó con la autorización del hackathon; este proyecto no está afiliado a Mycelium.

**Huella de material privado de diseño** (catálogo de patrones, versión 1, no publicado), SHA-256, calculada el 28 de noviembre de 2026:

`618fb0c461c680147709ae898e4397d2a634357a9f96eb7f90fc6ceebf78d4e4`
