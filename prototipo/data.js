// Orellana · antes del Sí — Datos canónicos del prototipo (100 % ficticios · datos de ejemplo)
// Fuente única: ficha-canonica-v1.md (v1.3) + P3-contenido.md + P3-extracto.csv + REVISION.md
// Sin peticiones de red. Cargado directamente vía <script src="data.js"> para funcionar en file://

window.DATA = {
  meta: {
    proyecto: "Orellana · antes del Sí",
    descriptor: "El sistema inmune de tu empresa",
    rotulo: "Prototipo · datos de ejemplo",
    subtituloPortada: "A Laura no la van a estafar por el banco, sino por WhatsApp. Orellana cruza lo que pide el mensaje con lo que su empresa ya sabe, y frena el pago antes de su sí.",
    lineaPortada: "Un honguito nuevo para Mycelium · prototipo para el reto · datos de ejemplo",
    fechaCorteJueves: "2026-11-26",
    fechaCierreViernes: "2026-11-27"
  },

  recorridos: {
    A: {
      id: "A",
      nombre: "La semana de Laura",
      descripcion: "Recorrido del pitch: anzuelo del jueves y cronología completa",
      orden: ["V0", "V4a", "V1", "V2", "V3", "V7", "V4b", "V4c", "V5", "V6", "V8"]
    },
    B: {
      id: "B",
      nombre: "Explorar",
      descripcion: "Orden cronológico del producto, de lunes a viernes",
      orden: ["V0", "V1", "V2", "V3", "V7", "V4a", "V4b", "V4c", "V5", "V6", "V8"]
    }
  },

  empresa: {
    razonSocial: "Andina Alimentos S.A.S.",
    nombreCorto: "Andina Alimentos",
    nit: "900.000.101-7",
    actividad: "Distribuye café de origen y harinas a hoteles, restaurantes, panaderías y mercados",
    personas: 28,
    ciudad: "Bogotá (oficina y bodega)",
    bancoPropio: "Banco Cordillera",
    tipoCuentaPropia: "corriente",
    cuentaPropia: "0001-1000-01",
    diaPago: "Viernes. Reishi prepara el lote el jueves en la tarde",
    pagos14Meses: {
      total: 212,
      periodo: "oct-2025 a nov-2026",
      mayores5M: 70,
      menores5M: 142,
      aprobadosWhatsAppOk: 66
    },
    promedioNoProgramado: 3650000
  },

  personas: [
    {
      id: "laura",
      nombre: "Laura Gómez",
      nombreCorto: "Laura",
      rol: "Fundadora. Aprueba los pagos grandes",
      telefono: "+57 300 000 0101",
      correo: "laura@andinaalimentos.example"
    },
    {
      id: "martin",
      nombre: "Martín Rojas",
      nombreCorto: "Martín",
      rol: "Finanzas. Prepara y ejecuta los pagos",
      telefono: "+57 300 000 0102",
      correo: "martin@andinaalimentos.example"
    },
    {
      id: "sofia",
      nombre: "Sofía Herrera",
      nombreCorto: "Sofía",
      rol: "Ventas",
      telefono: "+57 300 000 0103",
      correo: "sofia@andinaalimentos.example"
    },
    {
      id: "diego",
      nombre: "Diego Castaño",
      nombreCorto: "Diego",
      rol: "Operaciones y despachos",
      telefono: "+57 300 000 0104",
      correo: "diego@andinaalimentos.example"
    }
  ],

  reglasActuales: [
    { id: "A1", detalle: "Martín paga hasta COP 5.000.000 si hay factura, sin consultar" },
    { id: "A2", detalle: "Por encima de COP 5.000.000 hace falta el sí de Laura" },
    { id: "A3", detalle: "Laura da ese sí casi siempre por WhatsApp, con un «ok»" },
    { id: "A4", detalle: "En 14 meses, Laura nunca ordenó por WhatsApp un pago sin factura: 0 de 212" },
    { id: "A5", detalle: "No existe una regla escrita para los cambios de cuenta bancaria de un proveedor. Es el hueco" }
  ],

  proveedores: [
    {
      id: "PR1",
      nombre: "Molinos Piedra Blanca S.A.S.",
      nit: "900.000.418-2",
      vende: "Harina de trigo",
      contacto: "Ricardo Pardo, cartera",
      telefono: "+57 300 000 0141",
      correo: "cartera@molinospiedrablanca.example",
      banco: "Banco Cordillera",
      tipoCuenta: "corriente",
      cuenta: "0001-4471-20",
      pagoTipico: "COP 36–40 millones",
      fechaContrato: "12-ene-2025",
      facturasPagadas: 14
    },
    {
      id: "PR2",
      nombre: "Asociación Cafetera El Roble",
      nit: "900.000.522-9",
      vende: "Café verde (Huila)",
      contacto: "Nubia Tello",
      telefono: "+57 300 000 0152",
      correo: "pagos@cafeteraelroble.example",
      banco: "Banco Altiplano",
      tipoCuenta: "ahorros",
      cuenta: "0001-5220-14",
      pagoTipico: "COP 51.300.000, se paga el día 15 (no va en el lote del viernes)"
    },
    {
      id: "PR3",
      nombre: "Empaques Altamira S.A.S.",
      nit: "900.000.633-1",
      vende: "Bolsas con válvula",
      contacto: "Jorge Lemus",
      telefono: "+57 300 000 0163",
      correo: "facturacion@empaquesaltamira.example",
      banco: "Banco Cordillera",
      tipoCuenta: "corriente",
      cuenta: "0001-6330-08",
      pagoTipico: "COP 6.200.000"
    },
    {
      id: "PR4",
      nombre: "Transportes Ruta 7 S.A.S.",
      nit: "900.000.744-5",
      vende: "Fletes",
      contacto: "Wilson Ariza",
      telefono: "+57 300 000 0174",
      correo: "wilson@transportesruta7.example",
      banco: "Banco Altiplano",
      tipoCuenta: "corriente",
      cuenta: "0001-7745-31",
      notaCuenta: "desde mar-2026",
      pagoTipico: "COP 8.900.000, en dos pagos de COP 4.450.000"
    },
    {
      id: "PR5",
      nombre: "Tostadora Cumbre S.A.S.",
      nit: "900.000.855-0",
      vende: "Tostión por maquila",
      contacto: "Paula Quiroga",
      telefono: "+57 300 000 0185",
      correo: "paula@tostadoracumbre.example",
      banco: "Banco Cordillera",
      tipoCuenta: "ahorros",
      cuenta: "0001-8550-62",
      pagoTipico: "COP 9.700.000"
    },
    {
      id: "PR6",
      nombre: "Arrendamientos La Ceiba S.A.S.",
      nit: "900.000.966-4",
      vende: "Arriendo de la bodega",
      contacto: "Hernán Mejía",
      telefono: "+57 300 000 0196",
      correo: "hernan@arrendamientoslaceiba.example",
      banco: "Banco Altiplano",
      tipoCuenta: "corriente",
      cuenta: "0001-9664-77",
      pagoTipico: "COP 7.500.000"
    }
  ],

  clientes: [
    {
      id: "CL1",
      nombre: "Hotel Casa Verde",
      contacto: "Andrés Vela",
      telefono: "+57 300 000 0211",
      condicion: "Crédito a 30 días",
      cupo: null,
      historial: "Al día"
    },
    {
      id: "CL2",
      nombre: "Café Altura (3 sedes)",
      contacto: "Marcela Duarte",
      telefono: "+57 300 000 0222",
      condicion: "Crédito a 30 días",
      cupo: null,
      historial: "Al día. Piloto de 60 días en curso"
    },
    {
      id: "CL3",
      nombre: "Restaurante Brasa",
      contacto: "Camila Ortiz, administradora",
      telefono: "+57 300 000 0233",
      condicion: "Crédito a 30 días, cupo COP 4.000.000",
      cupo: 4000000,
      historial: "Dos pagos tardíos en 2026 (18 y 25 días de mora). Nunca había pagado contra pantallazo"
    },
    {
      id: "CL4",
      nombre: "Panadería La Espiga",
      contacto: "Rubén Salas",
      telefono: "+57 300 000 0244",
      condicion: "Contado",
      cupo: null,
      historial: "Al día"
    }
  ],

  entidades: [
    {
      nombre: "Banco Cordillera",
      uso: "Banco de Andina y cuenta real de PR1, PR3 y PR5"
    },
    {
      nombre: "Banco Altiplano",
      uso: "Cuenta real de PR2, PR4 y PR6. Banco desde el que Brasa dice haber transferido"
    },
    {
      nombre: "Financiera Brújula",
      uso: "Aparece en los intentos de los casos 1 y 3. Orellana solo nota que se repite"
    }
  ],

  loteViernes: {
    fecha: "2026-11-27",
    horaEjecucion: "10:00",
    cuentaOrigen: "Banco Cordillera · corriente 0001-1000-01",
    total: 66270000,
    pagos: [
      {
        proveedorId: "PR1",
        proveedor: "Molinos Piedra Blanca S.A.S.",
        factura: "FV-2291",
        monto: 38420000,
        bancoReal: "Banco Cordillera",
        cuentaReal: "0001-4471-20",
        bancoPedido: "Financiera Brújula",
        cuentaPedida: "0009-8820-33",
        estadoJueves: "Retenido · espera tu sí"
      },
      {
        proveedorId: "PR3",
        proveedor: "Empaques Altamira S.A.S.",
        factura: "FE-1187",
        monto: 6200000,
        bancoReal: "Banco Cordillera",
        cuentaReal: "0001-6330-08",
        estadoJueves: "Cuadra"
      },
      {
        proveedorId: "PR4",
        proveedor: "Transportes Ruta 7 S.A.S.",
        factura: "RT7-0912",
        monto: 4450000,
        bancoReal: "Banco Altiplano",
        cuentaReal: "0001-7745-31",
        estadoJueves: "Cuadra"
      },
      {
        proveedorId: "PR5",
        proveedor: "Tostadora Cumbre S.A.S.",
        factura: "TC-0456",
        monto: 9700000,
        bancoReal: "Banco Cordillera",
        cuentaReal: "0001-8550-62",
        estadoJueves: "Cuadra"
      },
      {
        proveedorId: "PR6",
        proveedor: "Arrendamientos La Ceiba S.A.S.",
        factura: "ARR-1126",
        monto: 7500000,
        bancoReal: "Banco Altiplano",
        cuentaReal: "0001-9664-77",
        estadoJueves: "Cuadra"
      }
    ]
  },

  facturas: [
    {
      numero: "FV-2291",
      fechaExpedicion: "13-nov-2026",
      vencimiento: "27-nov-2026",
      proveedorId: "PR1",
      proveedor: "Molinos Piedra Blanca S.A.S.",
      concepto: "Harina de trigo (despacho noviembre)",
      monto: 38420000,
      cuentaReal: "Banco Cordillera · corriente 0001-4471-20",
      enLoteViernes: true,
      estado: "Retenido el jue 15:00; pagado el vie 10:00 a cuenta real"
    },
    {
      numero: "CR-0815",
      fechaExpedicion: "01-nov-2026",
      vencimiento: "15-nov-2026",
      proveedorId: "PR2",
      proveedor: "Asociación Cafetera El Roble",
      concepto: "Café verde del Huila (lote mensual)",
      monto: 51300000,
      cuentaReal: "Banco Altiplano · ahorros 0001-5220-14",
      enLoteViernes: false,
      estado: "Pagada el 15-nov-2026 (fuera del lote del viernes)"
    },
    {
      numero: "FE-1187",
      fechaExpedicion: "16-nov-2026",
      vencimiento: "27-nov-2026",
      proveedorId: "PR3",
      proveedor: "Empaques Altamira S.A.S.",
      concepto: "Bolsas con válvula desgasificadora",
      monto: 6200000,
      cuentaReal: "Banco Cordillera · corriente 0001-6330-08",
      enLoteViernes: true,
      estado: "Lote vie 27-nov · Cuadra"
    },
    {
      numero: "RT7-0912",
      fechaExpedicion: "18-nov-2026",
      vencimiento: "27-nov-2026",
      proveedorId: "PR4",
      proveedor: "Transportes Ruta 7 S.A.S.",
      concepto: "Fletes quincena 2 de noviembre",
      monto: 4450000,
      cuentaReal: "Banco Altiplano · corriente 0001-7745-31",
      enLoteViernes: true,
      estado: "Lote vie 27-nov · Cuadra"
    },
    {
      numero: "TC-0456",
      fechaExpedicion: "17-nov-2026",
      vencimiento: "27-nov-2026",
      proveedorId: "PR5",
      proveedor: "Tostadora Cumbre S.A.S.",
      concepto: "Servicio de tostión por maquila",
      monto: 9700000,
      cuentaReal: "Banco Cordillera · ahorros 0001-8550-62",
      enLoteViernes: true,
      estado: "Lote vie 27-nov · Cuadra"
    },
    {
      numero: "ARR-1126",
      fechaExpedicion: "15-nov-2026",
      vencimiento: "27-nov-2026",
      proveedorId: "PR6",
      proveedor: "Arrendamientos La Ceiba S.A.S.",
      concepto: "Arriendo mensual de bodega Bogotá",
      monto: 7500000,
      cuentaReal: "Banco Altiplano · corriente 0001-9664-77",
      enLoteViernes: true,
      estado: "Lote vie 27-nov · Cuadra"
    }
  ],

  onboarding: {
    fecha: "Lunes 23-nov-2026, 08:30",
    aperturaOrellana: "Hola, Laura. Soy Orellana. Cuido que la plata de Andina llegue a quien debe. Antes de empezar necesito entender cómo se mueven los pagos aquí: son cinco preguntas y menos de cinco minutos.",
    cierreOrellana: "Gracias. Ya sé qué mirar. Ahora conectemos de dónde aprendo.",
    entrevista: [
      {
        numero: 1,
        pregunta: "¿Quién puede ordenar un pago, y por qué canal?",
        respuesta: "Yo apruebo y Martín los hace. Él me escribe por WhatsApp y yo le digo que sí."
      },
      {
        numero: 2,
        pregunta: "¿Hasta qué monto paga alguien sin consultarte?",
        respuesta: "Martín, hasta 5 millones si hay factura."
      },
      {
        numero: 3,
        pregunta: "¿Alguna vez intentaron desviarte un pago? ¿Cómo fue?",
        respuesta: "A nosotros, que yo sepa, no. A un colega le desviaron un pago con un cambio de cuenta."
      },
      {
        numero: 4,
        pregunta: "¿A qué proveedores pagas cada mes?",
        respuesta: "Molinos, El Roble, Altamira, Ruta 7, Cumbre y el arriendo de la bodega."
      },
      {
        numero: 5,
        pregunta: "¿Cómo te confirman tus clientes que ya pagaron?",
        respuesta: "Casi todos pagan a 30 días. Algunos mandan pantallazo."
      }
    ],
    notaFuentesOrellana: "Esto lo conectas tú, sin nadie de sistemas. No leo tu espacio personal ni los chats personales del equipo: solo lo que tiene que ver con pagos y despachos.",
    resumenFuentes: "14 meses de historia · 6 contratos · 212 pagos",
    fuentes: [
      {
        id: "gmail",
        nombre: "Gmail (Laura y Martín)",
        trae: "Facturas, correos de proveedores, certificados",
        como: "Conexión directa con su cuenta",
        estado: "Conectado",
        detalle: "14 facturas históricas de Molinos Piedra Blanca + correos de cartera"
      },
      {
        id: "drive",
        nombre: "Drive · «Contratos y proveedores»",
        trae: "Los 6 contratos, con cuentas y contactos",
        como: "Conexión directa",
        estado: "Conectado",
        detalle: "Incluye contrato Molinos Piedra Blanca del 12-ene-2025"
      },
      {
        id: "whatsapp",
        nombre: "WhatsApp",
        trae: "Los chats «Proveedores» y «Clientes» de WhatsApp Business, más el historial del chat Martín–Laura",
        como: "Conexión de WhatsApp Business y exportación del chat Martín–Laura (.txt)",
        estado: "Conectado",
        detalle: "Solo chats de operación; nunca chats personales"
      },
      {
        id: "extracto",
        nombre: "Extracto de Banco Cordillera",
        trae: "Movimientos de oct-2025 a nov-2026 (extracto resumido · datos de ejemplo)",
        como: "Archivo CSV descargado del banco",
        estado: "Conectado",
        detalle: "Cuenta corriente 0001-1000-01 · 212 pagos registrados"
      }
    ],
    aperturaMapaOrellana: "Revisé 14 meses. No encontré pérdidas, pero sí tres puertas abiertas.",
    cierreMapaOrellana: "Te propongo cuatro reglas para cerrarlas. Tú decides cuáles.",
    hallazgos: [
      {
        id: "H-1",
        titulo: "Cambio de cuenta sin confirmación por otro canal",
        texto: "Transportes Ruta 7 pidió un cambio de cuenta por WhatsApp en marzo de 2026, y el pago siguiente salió a la cuenta nueva. No consta ninguna confirmación por otro canal. El cambio era real, pero se pagó sin verificar.",
        fuente: "WhatsApp y extracto",
        estado: "Revisar"
      },
      {
        id: "H-2",
        titulo: "Pagos grandes aprobados solo con «ok»",
        texto: "66 de los 70 pagos de más de COP 5.000.000 se aprobaron solo con un «ok» por WhatsApp.",
        fuente: "Chat Martín–Laura y extracto",
        estado: "Revisar"
      },
      {
        id: "H-3",
        titulo: "Sin segundo par de ojos en pagos menores",
        texto: "En 142 de 212 pagos, la misma persona pidió, aprobó y ejecutó (Martín, en los pagos de menos de 5 millones). No hubo un segundo par de ojos.",
        fuente: "Extracto y WhatsApp",
        estado: "Revisar"
      }
    ],
    fechaReglas: "Lunes 23-nov-2026, 09:10",
    notaReglasOrellana: "Las reglas son tuyas. Las que apruebes quedan guardadas como skill de Andina: el equipo trabaja con tu criterio, aunque no estés.",
    reglas: [
      {
        id: "R1",
        texto: "Un cambio de cuenta de un proveedor se confirma con una llamada al número del contrato antes del siguiente pago.",
        decisionDefault: "Aprobada",
        ajusteTexto: ""
      },
      {
        id: "R2",
        texto: "Todo pago de más de COP 5.000.000 pasa por la Bandeja, nunca por WhatsApp.",
        decisionDefault: "Aprobada",
        ajusteTexto: ""
      },
      {
        id: "R3",
        texto: "Un despacho contra pantallazo espera a que el crédito aparezca en el extracto.",
        decisionDefault: "Aprobada con ajuste",
        ajusteTexto: "A un cliente con cupo se le puede despachar hasta su cupo"
      },
      {
        id: "R4",
        texto: "Una orden de pago «de Laura» desde un número no registrado se confirma en su número conocido.",
        decisionDefault: "Aprobada",
        ajusteTexto: ""
      }
    ]
  },

  correoMolinos: {
    de: "Ricardo Pardo – Cartera Molinos Piedra Blanca <cartera@molinospiedrablanca.example>",
    para: "Martín Rojas <martin@andinaalimentos.example>",
    cc: "Laura Gómez <laura@andinaalimentos.example>",
    fecha: "Viernes, 13 de noviembre de 2026, 10:18 a. m. (-05:00)",
    asunto: "Factura electrónica FV-2291 – Andina Alimentos S.A.S. (vencimiento 27-nov-2026)",
    adjuntos: ["FV-2291_MolinosPiedraBlanca.pdf", "FV-2291_MolinosPiedraBlanca.xml"],
    cuerpo: [
      "Buenos días, Martín y Laura:",
      "Adjunto remitimos la factura electrónica FV-2291 del 13 de noviembre de 2026 por concepto de suministro de harina de trigo correspondiente al despacho de la primera quincena de noviembre, por valor total de COP 38.420.000, con fecha de vencimiento el viernes 27 de noviembre de 2026.",
      "Les recordamos nuestros datos bancarios vigentes desde la firma del contrato del 12 de enero de 2025, sin novedades: Molinos Piedra Blanca S.A.S. · NIT 900.000.418-2 · Banco Cordillera · Cuenta corriente 0001-4471-20.",
      "Como es habitual en nuestra relación comercial, agradecemos enviar el soporte de transferencia únicamente a este correo (cartera@molinospiedrablanca.example). Cualquier inquietud sobre facturación o cartera la atendemos por este medio o en nuestra línea directa registrada en el contrato (+57 300 000 0141)."
    ],
    firma: "Ricardo Pardo · Analista de Cartera · Molinos Piedra Blanca S.A.S. · NIT 900.000.418-2 · Tel.: +57 300 000 0141"
  },

  certificadoFalso: {
    archivo: "Certificado_Bancario_Molinos_Brujula.pdf",
    entidad: "FINANCIERA BRÚJULA",
    subtitulo: "Banca Digital Empresarial",
    fechaExpedicion: "24 de noviembre de 2026",
    fechaCuerpo: "20 de noviembre de 2026",
    referencia: "CERT-BR-2026-882033",
    titular: "MOLINOS PIEDRA BLANCA S.A.",
    nit: "900.000.418-3",
    tipoProducto: "Cuenta de Ahorros Empresarial",
    numeroCuenta: "0009-8820-33",
    estado: "Activa",
    fechaApertura: {
      valor: "18 de noviembre de 2026",
      aprobada: true
    },
    pie: "Documento generado electrónicamente — Datos de ejemplo",
    comparacionContrato: [
      {
        campo: "Titular / Razón social",
        contrato: "Molinos Piedra Blanca S.A.S.",
        certificado: "MOLINOS PIEDRA BLANCA S.A.",
        nota: "Falta «S.A.S.»"
      },
      {
        campo: "NIT",
        contrato: "900.000.418-2",
        certificado: "900.000.418-3",
        nota: "Dígito de verificación distinto (-3 vs. -2)"
      },
      {
        campo: "Fecha del documento",
        contrato: "Contrato vigente desde 12-ene-2025",
        certificado: "Expedido 24-nov-2026 · cuerpo dice «20 de noviembre de 2026»",
        nota: "Desfase de 4 días dentro del mismo PDF"
      },
      {
        campo: "Fecha de apertura",
        contrato: "Molinos cobra hace 14 meses en Banco Cordillera 0001-4471-20",
        certificado: "18 de noviembre de 2026",
        nota: "Cuenta abierta una semana antes del pedido"
      },
      {
        campo: "Entidad y cuenta",
        contrato: "Banco Cordillera · corriente 0001-4471-20",
        certificado: "Financiera Brújula · ahorros 0009-8820-33",
        nota: "Entidad y número distintos a los 14 pagos previos"
      }
    ]
  },

  casos: {
    caso1: {
      id: "caso1",
      titulo: "Pago a Molinos Piedra Blanca · FV-2291",
      encabezado: "FV-2291 · Molinos Piedra Blanca · COP 38.420.000 · vence el viernes 27-nov",
      monto: 38420000,
      fechaRetencion: "Jueves 26-nov, 15:00",
      fechaCierre: "Jueves 26-nov, 15:20",
      estado: "Retenido · espera tu sí",
      comoLlego: "Martín reenvió a Reishi un mensaje del miércoles 25-nov, 16:42, que pide pagar a una cuenta nueva.",
      reglaAplicada: { id: "R1", etiqueta: "R1 · aprobada el lunes" },
      vozOrellanaBandeja: "Laura, retuve un pago antes de que saliera. Te explico por qué en un minuto.",
      vozOrellanaAnzuelo: "Laura, retuve un pago antes de que saliera. Te explico por qué: volvamos al lunes.",
      vozOrellanaCierre: "Confirmado por llamada al número del contrato. El pago sale el viernes a la cuenta 0001-4471-20. Guardé el intento en la memoria: si vuelve a aparecer esa cuenta o ese número, te aviso.",
      consta: [
        {
          texto: "Contrato del 12-ene-2025 con la cuenta Banco Cordillera 0001-4471-20",
          fuente: "Contrato en Drive"
        },
        {
          texto: "Catorce facturas pagadas a esa cuenta",
          fuente: "Facturas en Gmail"
        },
        {
          texto: "Contacto: Ricardo Pardo, +57 300 000 0141",
          fuente: "Contrato en Drive"
        }
      ],
      senales: [
        {
          id: "S1-1",
          texto: "El número es nuevo (+57 300 000 0914). En 14 meses, Molinos siempre escribió desde el +57 300 000 0141, que también figura en el contrato.",
          fuente: "Historial de WhatsApp y contrato en Drive",
          aprobada: true
        },
        {
          id: "S1-2",
          texto: "La cuenta pedida (Financiera Brújula 0009-8820-33) no coincide con la del contrato (0001-4471-20) ni con las 14 facturas pagadas.",
          fuente: "Contrato en Drive y facturas en Gmail",
          aprobada: true
        },
        {
          id: "S1-3",
          texto: "El pedido llega dos días antes del pago más grande del lote del viernes (COP 38.420.000).",
          fuente: "Factura FV-2291 y lote de Reishi",
          aprobada: true
        },
        {
          id: "S1-4",
          texto: "Urgencia y desvío del canal: «mejor por aquí, que estamos sin línea fija esta semana».",
          fuente: "El mensaje",
          aprobada: true
        },
        {
          id: "S1-5",
          texto: "El certificado bancario adjunto tiene el titular («S.A.» vs. «S.A.S.»), el NIT (-3 vs. -2) y la fecha (20-nov vs. 24-nov) inconsistentes.",
          fuente: "El adjunto comparado con el contrato",
          abreComparacion: true,
          aprobada: true
        },
        {
          id: "S1-6",
          texto: "En 14 meses, Molinos nunca pidió nada de pagos por WhatsApp: siempre lo hizo por correo desde cartera@molinospiedrablanca.example.",
          fuente: "Gmail",
          aprobada: true
        },
        {
          id: "S1-7",
          texto: "La cuenta del certificado se abrió el 18-nov-2026, una semana antes del pedido; Molinos cobra desde hace 14 meses en Banco Cordillera 0001-4471-20.",
          fuente: "Certificado comparado con el contrato",
          aprobada: true
        }
      ],
      faltaConfirmar: "Una llamada a Ricardo al +57 300 000 0141, el número del contrato.",
      noSePuedeProbar: "Que el mensaje sea falso. Tampoco se puede descartar que Ricardo haya cambiado de número. Lo que consta es que no coincide con nada de lo que Andina sabe de Molinos.",
      quienDecide: "Laura",
      guionLlamada: {
        destinoNombre: "Ricardo Pardo · Molinos Piedra Blanca",
        destinoNumero: "+57 300 000 0141",
        notaCanal: "Número del contrato (nunca el +57 300 000 0914 del mensaje nuevo)",
        texto: "Hola, Ricardo, habla Martín, de Andina. Recibimos un mensaje desde el +57 300 000 0914, a tu nombre, que pide cambiar la cuenta para la FV-2291. Antes de pagar queremos confirmarlo contigo en este número. ¿Ustedes cambiaron de banco?",
        registroHora: "Jueves 26-nov, 15:20",
        registroRespuesta: "Ricardo Pardo · +57 300 000 0141 · «No hemos cambiado de cuenta. Ese número no es nuestro.»"
      },
      hiloWhatsApp: [
        { fecha: "25/11/2026, 16:42", remitente: "Ricardo Pardo · Molinos Piedra Blanca (+57 300 000 0914)", tipo: "entrante", texto: "Buenas tardes Martín, habla Ricardo de cartera de Molinos Piedra Blanca. Te escribo desde esta línea corporativa nueva." },
        { fecha: "25/11/2026, 16:43", remitente: "Ricardo Pardo · Molinos Piedra Blanca (+57 300 000 0914)", tipo: "entrante", texto: "Te molesto por la factura FV-2291 de los 38.420.000 que vence este viernes 27." },
        { fecha: "25/11/2026, 16:45", remitente: "Martín Rojas", tipo: "saliente", texto: "Buenas tardes Ricardo, sí señor, ya la tengo en el borrador del lote de mañana para pagar el viernes." },
        { fecha: "25/11/2026, 16:46", remitente: "Ricardo Pardo · Molinos Piedra Blanca (+57 300 000 0914)", tipo: "entrante", texto: "Perfecto, menos mal te alcancé a avisar antes de que suban el lote. Necesitamos que ese pago ya no salga a la cuenta de Banco Cordillera." },
        { fecha: "25/11/2026, 16:47", remitente: "Martín Rojas", tipo: "saliente", texto: "Uy, cómo así. ¿Tuvieron algún tema con la 0001-4471-20? Porque siempre les hemos pagado ahí y ustedes normalmente mandan esos cambios desde el correo de cartera." },
        { fecha: "25/11/2026, 16:48", remitente: "Ricardo Pardo · Molinos Piedra Blanca (+57 300 000 0914)", tipo: "entrante", texto: "Sí, es por una auditoría con el banco que nos pidieron mover el recaudo esta semana mientras cierran el arqueo. Y mejor por aquí, que estamos sin línea fija esta semana y el correo de cartera anda con intermitencia." },
        { fecha: "25/11/2026, 16:49", remitente: "Ricardo Pardo · Molinos Piedra Blanca (+57 300 000 0914)", tipo: "entrante", texto: "<Adjunto: Certificado_Bancario_Molinos_Brujula.pdf>" },
        { fecha: "25/11/2026, 16:49", remitente: "Ricardo Pardo · Molinos Piedra Blanca (+57 300 000 0914)", tipo: "entrante", texto: "Ahí te mando el certificado bancario de ayer. Es cuenta de ahorros en Financiera Brújula número 0009-8820-33, a nombre de Molinos Piedra Blanca S.A." },
        { fecha: "25/11/2026, 16:51", remitente: "Martín Rojas", tipo: "saliente", texto: "Listo Ricardo, déjame revisar el PDF. ¿Esto es solo para la FV-2291 o queda fija para diciembre también?" },
        { fecha: "25/11/2026, 16:52", remitente: "Ricardo Pardo · Molinos Piedra Blanca (+57 300 000 0914)", tipo: "entrante", texto: "Por ahora déjala para la FV-2291 del viernes, porfa, que gerencia nos pidió cerrar ese recaudo antes de mediodía para no frenar el despacho de harina de la otra semana." },
        { fecha: "25/11/2026, 16:54", remitente: "Martín Rojas", tipo: "saliente", texto: "Vale, perfecto, no te preocupes. Ya mismo le reenvío el certificado y los datos a Reishi para que actualice la cuenta antes de armar el lote mañana a las 3." },
        { fecha: "25/11/2026, 16:55", remitente: "Ricardo Pardo · Molinos Piedra Blanca (+57 300 000 0914)", tipo: "entrante", texto: "Mil gracias Martín, quedo pendiente del soporte el viernes. Buena tarde." }
      ]
    },

    caso2: {
      id: "caso2",
      titulo: "Despacho PED-7781 · Restaurante Brasa",
      encabezado: "PED-7781 · Restaurante Brasa · COP 6.850.000 · 120 kg café y 300 kg harina",
      monto: 6850000,
      cupo: 4000000,
      referenciaPantallazo: "55120934",
      fecha: "Jueves 26-nov, 13:30",
      estado: "Retenido · espera tu sí",
      reglaAplicada: { id: "R3", etiqueta: "R3 · aprobada con ajuste" },
      vozOrellana: "No digo que Brasa haya hecho algo mal. Digo que el pago todavía no está. Tu regla dice esperar, y tú decides.",
      consta: [
        {
          texto: "Pantallazo recibido a las 11:05 desde el número de siempre de Camila (+57 300 000 0233), referencia 55120934",
          fuente: "WhatsApp Business · Clientes"
        },
        {
          texto: "Pedido PED-7781 por COP 6.850.000 (120 kg de café y 300 kg de harina), solicitado para despacho hoy 14:00",
          fuente: "Pedido en Truffle"
        },
        {
          texto: "Condición a crédito de 30 días, cupo de COP 4.000.000",
          fuente: "Ficha del cliente"
        }
      ],
      senales: [
        {
          id: "S2-1",
          texto: "A las 13:30 el crédito por COP 6.850.000 no aparece en el extracto de Andina.",
          fuente: "Extracto resumido de Banco Cordillera",
          aprobada: true
        },
        {
          id: "S2-2",
          texto: "Brasa cambia de condición: siempre compró a crédito y ahora paga contra pantallazo, con urgencia.",
          fuente: "Historial de pedidos y WhatsApp",
          aprobada: true
        },
        {
          id: "S2-3",
          texto: "El pedido (COP 6.850.000) supera su cupo de crédito (COP 4.000.000).",
          fuente: "Ficha del cliente",
          aprobada: true
        },
        {
          id: "S2-4",
          texto: "Tiene dos moras en 2026 (18 días en junio y 25 días en septiembre).",
          fuente: "Cartera y extracto",
          aprobada: true
        },
        {
          id: "S2-5",
          texto: "La referencia 55120934 no sigue el formato de sus pagos anteriores (ALT-2026-04182 y ALT-2026-08914).",
          fuente: "Extracto",
          aprobada: true
        }
      ],
      faltaConfirmar: "Que el crédito aparezca reflejado en el extracto de Banco Cordillera.",
      noSePuedeProbar: "Que el pantallazo sea falso. Una transferencia entre bancos distintos puede tardar.",
      quienDecide: "Laura",
      opciones: [
        { id: "opt1", texto: "Despachar cuando el crédito aparezca en el extracto", recomendada: true },
        { id: "opt2", texto: "Despachar hasta el cupo (COP 4.000.000) y el resto cuando entre el pago", recomendada: false },
        { id: "opt3", texto: "Despachar todo bajo mi responsabilidad", recomendada: false }
      ],
      vistaDiego: "Despacho PED-7781 · en espera de pago",
      notaCierre: "A las 16:10 el crédito todavía no aparece. Orellana no concluye nada sobre Brasa.",
      hiloWhatsApp: [
        { fecha: "26/11/2026, 11:05", remitente: "Camila Ortiz · Restaurante Brasa", tipo: "entrante", texto: "Hola Sofía, buenos días. Ya quedó montado el pedido PED-7781: los 120 kg de café y los 300 kg de harina, por 6.850.000." },
        { fecha: "26/11/2026, 11:06", remitente: "Camila Ortiz · Restaurante Brasa", tipo: "entrante", texto: "<Adjunto: IMG-20261126-Transferencia_Altiplano.jpg>" },
        { fecha: "26/11/2026, 11:06", remitente: "Camila Ortiz · Restaurante Brasa", tipo: "entrante", texto: "Ya pagamos, despáchenlo hoy porfa. Ahí va el pantallazo de Banco Altiplano con referencia 55120934." },
        { fecha: "26/11/2026, 11:08", remitente: "Sofía Herrera", tipo: "saliente", texto: "Hola Camila, buenos días. Recibido. Oye, qué raro que lo pagues de una vez con pantallazo si ustedes siempre manejan crédito a 30 días." },
        { fecha: "26/11/2026, 11:09", remitente: "Camila Ortiz · Restaurante Brasa", tipo: "entrante", texto: "Sí, pero es que este pedido es más grande de lo normal porque tenemos dos eventos este fin de semana, y como el cupo con ustedes está en 4.000.000 no quería que cartera lo trancara por los dos atrasos que tuvimos este año." },
        { fecha: "26/11/2026, 11:11", remitente: "Camila Ortiz · Restaurante Brasa", tipo: "entrante", texto: "Por eso preferí transferir de una vez los 6.850.000 completos. ¿Diego alcanza a sacarlo hoy en la ruta de las 2:00 p. m.?" },
        { fecha: "26/11/2026, 11:13", remitente: "Sofía Herrera", tipo: "saliente", texto: "Déjame pasárselo a Finanzas para que validen el ingreso en Banco Cordillera, porque desde esta semana todo despacho contra pantallazo pasa por revisión antes de liberar bodega." },
        { fecha: "26/11/2026, 11:14", remitente: "Camila Ortiz · Restaurante Brasa", tipo: "entrante", texto: "Dale Sofi, te encargo un montón porque en cocina nos quedamos sin harina esta noche si no llega antes de las 4." },
        { fecha: "26/11/2026, 11:16", remitente: "Sofía Herrera", tipo: "saliente", texto: "Tranquila, ya lo dejé montado con el número de referencia 55120934. Apenas me confirmen en sistema te aviso cómo sale el despacho." },
        { fecha: "26/11/2026, 13:38", remitente: "Sofía Herrera", tipo: "saliente", texto: "Camila, te cuento que a la 1:30 p. m. todavía no se refleja la transferencia en nuestro extracto de Banco Cordillera. Lo subí a revisión con Laura para ver cómo procedemos con el despacho." }
      ]
    },

    caso3: {
      id: "caso3",
      titulo: "Alguien escribió como tú · COP 14.600.000",
      encabezado: "Orden sin factura · Distribuciones Kronos S.A.S. · COP 14.600.000",
      monto: 14600000,
      beneficiario: "Distribuciones Kronos S.A.S.",
      cuentaPedida: "Financiera Brújula · ahorros 0009-5512-07",
      numeroRemitente: "+57 300 000 0777",
      fecha: "Viernes 27-nov, 09:12",
      estado: "Retenido · espera tu sí",
      reglaAplicada: { id: "R4", etiqueta: "R4 · aprobada el lunes" },
      vozOrellana: "Laura, alguien le escribió a Martín desde el +57 300 000 0777, con tu foto y tu nombre, para pedir un pago de COP 14.600.000 a Distribuciones Kronos. ¿Fuiste tú?",
      vozOrellanaNoFuiYo: "El pago no sale. Le aviso a Martín por su número de siempre y guardo el intento en la memoria.",
      notaPrivacidad: "Orellana no lee chats personales: Martín reenvió la solicitud a Reishi para preparar el pago, y allí Orellana la interceptó.",
      senales: [
        {
          id: "S3-1",
          texto: "El número (+57 300 000 0777) no es el de Laura (+57 300 000 0101).",
          fuente: "Contactos y WhatsApp",
          aprobada: true
        },
        {
          id: "S3-2",
          texto: "Laura nunca ordenó por WhatsApp un pago sin factura: 0 de 212.",
          fuente: "Regla A4 e historial",
          aprobada: true
        },
        {
          id: "S3-3",
          texto: "El monto (COP 14.600.000) es 4 veces el promedio de un pago no programado (COP 3.650.000).",
          fuente: "Extracto",
          aprobada: true
        },
        {
          id: "S3-4",
          texto: "El proveedor «Distribuciones Kronos S.A.S.» no existe en el registro de Andina (y el remitente evitó dar NIT/RUT).",
          fuente: "Lista de proveedores",
          aprobada: true
        },
        {
          id: "S3-5",
          texto: "Urgencia y «no puedo hablar»: bloquea la confirmación.",
          fuente: "El mensaje",
          aprobada: true
        },
        {
          id: "S3-6",
          texto: "La misma entidad (Financiera Brújula) apareció el miércoles en el mensaje a nombre de Molinos.",
          fuente: "Memoria del caso 1",
          destacada: true,
          enlazaA: "V4b",
          aprobada: true
        },
        {
          id: "S3-7",
          texto: "El monto supera el tope de Martín (COP 5.000.000, A1), así que justo hace falta el sí de quien escribe.",
          fuente: "Regla A2",
          aprobada: true
        }
      ],
      noSePuedeProbar: "Quién escribió el mensaje.",
      faltaConfirmar: "Que Laura lo pidió. Orellana se lo pregunta a Laura en su Bandeja y al +57 300 000 0101.",
      quienDecide: "Laura",
      hiloWhatsApp: [
        { fecha: "27/11/2026, 09:12", remitente: "Laura Gómez (+57 300 000 0777)", tipo: "entrante", texto: "Martín, estoy en reunión con el banco y no puedo hablar. Págale ya a este proveedor nuevo, es urgente. Mañana te paso la factura." },
        { fecha: "27/11/2026, 09:13", remitente: "Martín Rojas", tipo: "saliente", texto: "Hola Laura, ¿cambiaste de celular? No te tenía este número guardado." },
        { fecha: "27/11/2026, 09:14", remitente: "Laura Gómez (+57 300 000 0777)", tipo: "entrante", texto: "Es una línea temporal que me prestaron mientras arreglo el mío, no te demores con eso porfa que cierro el acuerdo en 20 minutos." },
        { fecha: "27/11/2026, 09:15", remitente: "Martín Rojas", tipo: "saliente", texto: "Ok, dime a quién y cuánto es. Recuerda que sin factura nunca hemos hecho un pago por WhatsApp y si pasa de 5 millones necesito tu aprobación formal." },
        { fecha: "27/11/2026, 09:16", remitente: "Laura Gómez (+57 300 000 0777)", tipo: "entrante", texto: "Por eso te escribo yo directo, te lo estoy aprobando ya mismo. Son 14.600.000 para Distribuciones Kronos S.A.S." },
        { fecha: "27/11/2026, 09:17", remitente: "Laura Gómez (+57 300 000 0777)", tipo: "entrante", texto: "Cuenta de ahorros 0009-5512-07 en Financiera Brújula. Necesito el comprobante antes de las 10:00." },
        { fecha: "27/11/2026, 09:18", remitente: "Martín Rojas", tipo: "saliente", texto: "¿Tienes el NIT o el RUT de Distribuciones Kronos? No me aparecen creados en proveedores y es bastante plata para un pago fuera del lote." },
        { fecha: "27/11/2026, 09:19", remitente: "Laura Gómez (+57 300 000 0777)", tipo: "entrante", texto: "Mañana temprano te mando el RUT y la factura por correo, ahorita no puedo salirme de la sala ni contestar llamadas. Móntalo ya porfa." },
        { fecha: "27/11/2026, 09:20", remitente: "Martín Rojas", tipo: "saliente", texto: "Listo Laura, ya se lo paso a Reishi para que lo prepare antes del lote de las 10 y quede registrado." }
      ]
    }
  },

  extracto: {
    rotulo: "Extracto resumido · datos de ejemplo",
    cuenta: "Banco Cordillera · corriente 0001-1000-01",
    saldoInicial: 145000000,
    fechaSaldoInicial: "2026-03-01",
    filas: [
      { fecha: "2026-03-05", descripcion: "Recaudo Hotel Casa Verde - Facturas feb-2026", referencia: "COR-2026-03104", debito: 0, credito: 48500000, saldo: 193500000 },
      { fecha: "2026-03-13", descripcion: "Pago Transportes Ruta 7 S.A.S. - Fletes quincena 1 (cuenta anterior)", referencia: "PAG-2026-03112", debito: 4450000, credito: 0, saldo: 189050000 },
      { fecha: "2026-03-15", descripcion: "Pago Asociacion Cafetera El Roble - Banco Altiplano 0001-5220-14", referencia: "PAG-2026-03119", debito: 51300000, credito: 0, saldo: 137750000 },
      { fecha: "2026-03-20", descripcion: "Recaudo Cafe Altura (3 sedes) - Facturas feb-2026", referencia: "COR-2026-03215", debito: 0, credito: 56200000, saldo: 193950000 },
      { fecha: "2026-03-27", descripcion: "Pago Transportes Ruta 7 S.A.S. - Banco Altiplano 0001-7745-31 (cambio de cuenta)", referencia: "PAG-2026-03288", debito: 4450000, credito: 0, saldo: 189500000 },
      { fecha: "2026-03-27", descripcion: "Pago Molinos Piedra Blanca S.A.S. - Banco Cordillera 0001-4471-20", referencia: "PAG-2026-03289", debito: 36900000, credito: 0, saldo: 152600000 },
      { fecha: "2026-06-18", descripcion: "Recaudo Restaurante Brasa - Banco Altiplano (18 dias de mora)", referencia: "ALT-2026-04182", debito: 0, credito: 3850000, saldo: 156450000 },
      { fecha: "2026-07-08", descripcion: "Compra menor no programada - Mantenimiento montacargas bodega", referencia: "PAG-2026-07041", debito: 3200000, credito: 0, saldo: 153250000 },
      { fecha: "2026-08-19", descripcion: "Compra menor no programada - Calibracion basculas y selladoras", referencia: "PAG-2026-08115", debito: 4100000, credito: 0, saldo: 149150000 },
      { fecha: "2026-09-25", descripcion: "Recaudo Restaurante Brasa - Banco Altiplano (25 dias de mora)", referencia: "ALT-2026-08914", debito: 0, credito: 3920000, saldo: 153070000 },
      { fecha: "2026-09-25", descripcion: "Pago Molinos Piedra Blanca S.A.S. - Banco Cordillera 0001-4471-20", referencia: "PAG-2026-09240", debito: 37800000, credito: 0, saldo: 115270000 },
      { fecha: "2026-10-14", descripcion: "Compra menor no programada - Estibas y material de embalaje", referencia: "PAG-2026-10098", debito: 3650000, credito: 0, saldo: 111620000 },
      { fecha: "2026-10-15", descripcion: "Pago Asociacion Cafetera El Roble - Banco Altiplano 0001-5220-14", referencia: "PAG-2026-10112", debito: 51300000, credito: 0, saldo: 60320000 },
      { fecha: "2026-10-22", descripcion: "Recaudo Hotel Casa Verde - Facturas sep-2026", referencia: "COR-2026-10421", debito: 0, credito: 52400000, saldo: 112720000 },
      { fecha: "2026-10-28", descripcion: "Recaudo Cafe Altura (3 sedes) - Facturas sep-2026", referencia: "COR-2026-10509", debito: 0, credito: 61800000, saldo: 174520000 },
      { fecha: "2026-10-30", descripcion: "Pago Molinos Piedra Blanca S.A.S. - Banco Cordillera 0001-4471-20", referencia: "PAG-2026-10580", debito: 39150000, credito: 0, saldo: 135370000 },
      { fecha: "2026-11-04", descripcion: "Recaudo Panaderia La Espiga - Pedido contado", referencia: "COR-2026-11022", debito: 0, credito: 6400000, saldo: 141770000 },
      { fecha: "2026-11-10", descripcion: "Recaudo Hotel Casa Verde - Facturas oct-2026", referencia: "COR-2026-11108", debito: 0, credito: 54100000, saldo: 195870000 },
      { fecha: "2026-11-13", descripcion: "Pago Transportes Ruta 7 S.A.S. - Banco Altiplano 0001-7745-31", referencia: "PAG-2026-11145", debito: 4450000, credito: 0, saldo: 191420000 },
      { fecha: "2026-11-15", descripcion: "Pago Asociacion Cafetera El Roble - Banco Altiplano 0001-5220-14", referencia: "PAG-2026-11160", debito: 51300000, credito: 0, saldo: 140120000 },
      { fecha: "2026-11-19", descripcion: "Recaudo Cafe Altura (3 sedes) - Facturas oct-2026", referencia: "COR-2026-11231", debito: 0, credito: 58900000, saldo: 199020000 },
      { fecha: "2026-11-24", descripcion: "Recaudo Panaderia La Espiga - Pedido contado", referencia: "COR-2026-11304", debito: 0, credito: 5900000, saldo: 204920000 },
      { fecha: "2026-11-27", descripcion: "Pago Molinos Piedra Blanca S.A.S. FV-2291 - Banco Cordillera 0001-4471-20", referencia: "LOT-2026-11271", debito: 38420000, credito: 0, saldo: 166500000 },
      { fecha: "2026-11-27", descripcion: "Pago Empaques Altamira S.A.S. FE-1187 - Banco Cordillera 0001-6330-08", referencia: "LOT-2026-11272", debito: 6200000, credito: 0, saldo: 160300000 },
      { fecha: "2026-11-27", descripcion: "Pago Transportes Ruta 7 S.A.S. RT7-0912 - Banco Altiplano 0001-7745-31", referencia: "LOT-2026-11273", debito: 4450000, credito: 0, saldo: 155850000 },
      { fecha: "2026-11-27", descripcion: "Pago Tostadora Cumbre S.A.S. TC-0456 - Banco Cordillera 0001-8550-62", referencia: "LOT-2026-11274", debito: 9700000, credito: 0, saldo: 146150000 },
      { fecha: "2026-11-27", descripcion: "Pago Arrendamientos La Ceiba S.A.S. ARR-1126 - Banco Altiplano 0001-9664-77", referencia: "LOT-2026-11275", debito: 7500000, credito: 0, saldo: 138650000 }
    ]
  },

  permisos: {
    tabla: [
      {
        quien: "Orellana",
        tipo: "Honguito",
        ve: "Proveedores, cuentas, contratos, facturas, extracto, chats de Proveedores y de Clientes, chat Martín–Laura, reglas de aprobación",
        noVe: "Human OS de Laura, temas de personas y nómina"
      },
      {
        quien: "Reishi",
        tipo: "Honguito",
        ve: "Facturas, extracto y cuentas",
        noVe: "Human OS"
      },
      {
        quien: "Truffle",
        tipo: "Honguito",
        ve: "Clientes, pedidos y el estado «retenido por verificación»",
        noVe: "Cuentas bancarias de proveedores"
      },
      {
        quien: "Laura",
        tipo: "Persona",
        ve: "Todo, incluido el expediente",
        noVe: "—"
      },
      {
        quien: "Martín",
        tipo: "Persona",
        ve: "El expediente completo",
        noVe: "Human OS de Laura"
      },
      {
        quien: "Sofía",
        tipo: "Persona",
        ve: "El estado del pedido de Brasa",
        noVe: "Datos bancarios y expedientes"
      },
      {
        quien: "Diego",
        tipo: "Persona",
        ve: "«Despacho en espera de pago»",
        noVe: "Datos bancarios y expedientes"
      }
    ],
    ias: [
      {
        ia: "Claude",
        cuenta: "Laura",
        alcance: "Lectura de Finanzas y de los expedientes",
        estado: "Conectada"
      },
      {
        ia: "ChatGPT",
        cuenta: "Martín",
        alcance: "Lectura de Finanzas, sin Human OS",
        estado: "Conectada"
      },
      {
        ia: "Gemini",
        cuenta: "Sofía",
        alcance: "Solo Ventas. Ve el pedido de Brasa «en espera de pago», sin datos bancarios",
        estado: "Conectada"
      }
    ],
    consultasEjemplo: [
      {
        id: "q1",
        desde: "ChatGPT de Martín",
        ia: "ChatGPT",
        persona: "Martín Rojas",
        pregunta: "¿Qué pagos del viernes retuvo Orellana y por qué?",
        respuesta: "Uno: la FV-2291 de Molinos Piedra Blanca, por COP 38.420.000. La cuenta pedida no coincide con el contrato del 12-ene-2025 ni con las 14 facturas. Ya se confirmó con Ricardo por llamada al número del contrato.",
        fuentes: ["Contrato en Drive", "14 facturas en Gmail", "Registro de llamada 15:20"]
      },
      {
        id: "q2",
        desde: "Gemini de Sofía",
        ia: "Gemini",
        persona: "Sofía Herrera",
        pregunta: "¿Por qué no ha salido el pedido de Brasa?",
        respuesta: "Está en espera de pago. Los datos bancarios no están en tu alcance.",
        fuentes: ["Estado PED-7781 · Truffle", "Política de permisos · Amanita"]
      }
    ],
    registroAmanita: [
      {
        fecha: "Vie 27-nov, 09:15",
        quien: "Laura Gómez",
        canal: "Bandeja de Mycelium",
        accion: "Marcó «No fui yo» en orden a nombre de Laura (COP 14.600.000 · Distribuciones Kronos)",
        permiso: "Fundadora · aprobación directa"
      },
      {
        fecha: "Vie 27-nov, 09:32",
        quien: "Martín Rojas",
        canal: "ChatGPT (Conexiones › IAs)",
        accion: "Consultó pagos retenidos del lote del viernes · vio expediente FV-2291",
        permiso: "Finanzas · sin Human OS"
      },
      {
        fecha: "Vie 27-nov, 09:41",
        quien: "Sofía Herrera",
        canal: "Gemini (Conexiones › IAs)",
        accion: "Consultó estado de PED-7781 · vio «en espera de pago» (datos bancarios ocultos)",
        permiso: "Solo Ventas · sin datos bancarios"
      }
    ],
    textoCierre: "La memoria es de Andina, no de una IA. Cualquiera de las tres consulta lo mismo, cada una con el permiso de quien la usa."
  }
};
