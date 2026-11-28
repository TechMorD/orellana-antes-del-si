// Orellana · antes del Sí — Lógica del prototipo navegable (vanilla JS, sin red)
(function () {
  "use strict";

  const DATA = window.DATA;

  const SCREEN_LABELS = {
    V0: "Portada",
    V1: "V1 · Entrevista",
    V2: "V2 · Fuentes",
    V3: "V3 · Mapa día 1",
    V7: "V7 · Reglas",
    V4a: "V4a · Bandeja",
    V4b: "V4b · Expediente",
    V4c: "V4c · Cierre",
    V5: "V5 · Caso Brasa",
    V6: "V6 · Caso Kronos",
    V8: "V8 · Permisos e IAs"
  };

  const state = {
    route: "A",
    view: "V0",
    // Estado interactivo de cada pantalla
    v1Step: 1,
    v4bShowCompare: true,
    v4bPaidOverride: false,
    v4cCalled: false,
    v4cConfirmed: false,
    v5Choice: "opt1",
    v5Decided: false,
    v6Answer: null, // "no" | "si"
    v7Rules: {}, // { R1: "Aprobada", ... }
    v7EditingR3: false,
    v8Tab: "permisos", // "permisos" | "ias" | "amanita"
    v8ActiveQuery: "q1"
  };

  // Inicializar estado de reglas V7 (por defecto como el cierre del lunes en el guion, editables)
  state.v7Rules = {
    R1: "Aprobada",
    R2: "Aprobada",
    R3: "Aprobada con ajuste",
    R4: "Aprobada"
  };
  state.v7R3Text = DATA.onboarding.reglas[2].ajusteTexto;

  function formatCOP(amount) {
    return "COP " + Number(amount).toLocaleString("es-CO");
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Avatar de Orellana: intenta cargar PNG oficial 3:4; si no existe, cae a SVG inline limpio.
  function renderAvatarSafe(estado, sizeClass) {
    const valid = estado === "atenta" || estado === "firme" ? estado : "tranquila";
    const pngPath = "assets/orellana/orellana-" + valid + ".png";
    const svg = getOrellanaSVG(valid);
    const cls = "orellana-avatar" + (sizeClass ? " " + sizeClass : "");
    return (
      '<div class="' + cls + '" data-estado="' + valid + '" title="Orellana · ' + valid + '">' +
        '<img src="' + pngPath + '" alt="Orellana (' + valid + ')" ' +
        'onerror="this.style.display=\'none\';var s=this.nextElementSibling;if(s){s.style.display=\'flex\';}" />' +
        '<div class="avatar-svg-fallback" style="display:none;width:100%;height:100%;align-items:center;justify-content:center;">' + svg + "</div>" +
      "</div>"
    );
  }

  function getOrellanaSVG(estado) {
    const capColor = estado === "firme" ? "#556746" : estado === "atenta" ? "#4B6350" : "#5B6F4B";
    const auraColor = estado === "firme" ? "#E0A95B" : estado === "atenta" ? "#5EEAD4" : "#A8B59A";
    const eyes =
      estado === "firme"
        ? '<path d="M23 36 L29 38 M41 36 L35 38" stroke="#1A1814" stroke-width="2" stroke-linecap="round"/><circle cx="26" cy="40" r="2.2" fill="#1A1814"/><circle cx="38" cy="40" r="2.2" fill="#1A1814"/><path d="M28 47 L36 47" stroke="#1A1814" stroke-width="2" stroke-linecap="round"/>'
        : estado === "atenta"
        ? '<circle cx="26" cy="39" r="2.4" fill="#1A1814"/><circle cx="38" cy="39" r="2.4" fill="#1A1814"/><circle cx="26.8" cy="38.2" r="0.8" fill="#F6F2EB"/><circle cx="38.8" cy="38.2" r="0.8" fill="#F6F2EB"/><path d="M29 47 Q32 48.5 35 47" stroke="#1A1814" stroke-width="1.8" fill="none" stroke-linecap="round"/>'
        : '<circle cx="26" cy="39" r="2.2" fill="#1A1814"/><circle cx="38" cy="39" r="2.2" fill="#1A1814"/><path d="M28 46 Q32 50 36 46" stroke="#1A1814" stroke-width="1.9" fill="none" stroke-linecap="round"/>';
    const badge =
      estado === "firme"
        ? '<circle cx="49" cy="48" r="7" fill="#E0A95B" stroke="#0B0A07" stroke-width="1.5"/><rect x="46.2" y="44.2" width="2" height="7.6" rx="0.8" fill="#0B0A07"/><rect x="49.8" y="44.2" width="2" height="7.6" rx="0.8" fill="#0B0A07"/>'
        : estado === "atenta"
        ? '<circle cx="51" cy="17" r="4.5" fill="#5EEAD4" stroke="#0B0A07" stroke-width="1.5"/>'
        : '<circle cx="51" cy="17" r="3.5" fill="#A8B59A" opacity="0.85"/>';

    return (
      '<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">' +
        '<circle cx="32" cy="32" r="29" fill="none" stroke="' + auraColor + '" stroke-opacity="0.35" stroke-width="1.5"/>' +
        '<path d="M12 31 C12 17 21 11 32 11 C43 11 52 17 52 31 C45 28 19 28 12 31 Z" fill="' + capColor + '" stroke="#A8B59A" stroke-width="1.4"/>' +
        '<path d="M18 26 C24 23 40 23 46 26" stroke="#A8B59A" stroke-opacity="0.45" stroke-width="1.2" fill="none"/>' +
        '<rect x="20" y="29" width="24" height="25" rx="11" fill="#F6F2EB" stroke="#A8B59A" stroke-width="1.2"/>' +
        eyes +
        badge +
      "</svg>"
    );
  }

  // Etiquetas de estado: SIEMPRE texto + icono + color (cero rojo)
  function renderStatus(label) {
    const low = label.toLowerCase();
    if (low.indexOf("retenido") !== -1) {
      return (
        '<span class="status-badge status-retenido">' +
          '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="6" y="4" width="4.2" height="16" rx="1.4" fill="currentColor"/><rect x="13.8" y="4" width="4.2" height="16" rx="1.4" fill="currentColor"/></svg>' +
          "<span>" + escapeHTML(label) + "</span>" +
        "</span>"
      );
    }
    if (low.indexOf("revisar") !== -1) {
      return (
        '<span class="status-badge status-revisar">' +
          '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l2.5 1.5"/></svg>' +
          "<span>" + escapeHTML(label) + "</span>" +
        "</span>"
      );
    }
    return (
      '<span class="status-badge status-cuadra">' +
        '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>' +
        "<span>" + escapeHTML(label) + "</span>" +
      "</span>"
    );
  }

  function renderSourceChip(label, evidenceKey) {
    return (
      '<button type="button" class="source-chip" data-evidence="' + escapeHTML(evidenceKey || "contrato") + '" title="Ver fuente: ' + escapeHTML(label) + '">' +
        '<span class="signal-dot" aria-hidden="true"></span>' +
        "<span>De dónde salió: " + escapeHTML(label) + "</span>" +
      "</button>"
    );
  }

  function renderOrellanaBanner(estado, texto, etiquetaEstado, avatarSizeClass) {
    const labelMap = {
      tranquila: "Orellana · tranquila",
      atenta: "Orellana · atenta",
      firme: "Orellana · firme"
    };
    return (
      '<div class="orellana-banner estado-' + estado + '">' +
        renderAvatarSafe(estado, avatarSizeClass) +
        '<div style="flex:1;min-width:0;">' +
          '<div class="orellana-voice-meta">' +
            "<span>" + labelMap[estado] + "</span>" +
            (etiquetaEstado ? renderStatus(etiquetaEstado) : "") +
          "</div>" +
          '<p class="orellana-quote">«' + escapeHTML(texto) + "»</p>" +
        "</div>" +
      "</div>"
    );
  }

  // ==================== MODAL «DE DÓNDE SALIÓ» ====================

  function openEvidenceModal(key) {
    const modal = document.getElementById("evidence-modal");
    const titleEl = document.getElementById("modal-title");
    const kickerEl = document.getElementById("modal-kicker");
    const bodyEl = document.getElementById("modal-body");

    kickerEl.textContent = "De dónde salió · datos de ejemplo";

    if (key === "correo-molinos" || key === "facturas") {
      titleEl.textContent = "Gmail · Correo real de Molinos Piedra Blanca y facturas";
      const m = DATA.correoMolinos;
      bodyEl.innerHTML =
        '<div class="card" style="background:var(--bg-elevated);">' +
          '<div class="inbox-meta"><strong>De:</strong> ' + escapeHTML(m.de) + "</div>" +
          '<div class="inbox-meta"><strong>Para:</strong> ' + escapeHTML(m.para) + " · <strong>CC:</strong> " + escapeHTML(m.cc) + "</div>" +
          '<div class="inbox-meta"><strong>Fecha:</strong> ' + escapeHTML(m.fecha) + "</div>" +
          '<div class="inbox-title" style="margin-top:8px;">' + escapeHTML(m.asunto) + "</div>" +
          m.cuerpo.map(function (p) { return '<p style="margin:10px 0;font-size:13.5px;">' + escapeHTML(p) + "</p>"; }).join("") +
          '<div class="inbox-meta" style="margin-top:10px;border-top:1px solid var(--border-subtle);padding-top:8px;">' + escapeHTML(m.firma) + "</div>" +
        "</div>" +
        '<h4 style="margin:14px 0 8px;font-size:13.5px;color:var(--moss-light);">Facturas registradas en noviembre 2026 (datos de ejemplo)</h4>' +
        renderFacturasTable();
    } else if (key === "chat-caso1") {
      titleEl.textContent = "WhatsApp · Hilo del Caso 1 (reenviado por Martín a Reishi)";
      bodyEl.innerHTML =
        '<p class="inbox-meta" style="margin-top:0;">Número remitente: <span class="mono">+57 300 000 0914</span> (no registrado en el contrato). Sin respuesta del Ricardo real por WhatsApp.</p>' +
        renderChatFeed(DATA.casos.caso1.hiloWhatsApp);
    } else if (key === "chat-caso2") {
      titleEl.textContent = "WhatsApp Business · Chat Clientes (Restaurante Brasa)";
      bodyEl.innerHTML = renderChatFeed(DATA.casos.caso2.hiloWhatsApp);
    } else if (key === "chat-caso3") {
      titleEl.textContent = "WhatsApp · Mensaje a nombre de Laura (reenviado por Martín a Reishi)";
      bodyEl.innerHTML =
        '<p class="inbox-meta" style="margin-top:0;">' + escapeHTML(DATA.casos.caso3.notaPrivacidad) + "</p>" +
        renderChatFeed(DATA.casos.caso3.hiloWhatsApp);
    } else if (key === "extracto-jueves" || key === "extracto-completo") {
      const hastaJueves = key === "extracto-jueves";
      titleEl.textContent = DATA.extracto.rotulo + (hastaJueves ? " (corte jue 26-nov)" : " (incluye cierre vie 27-nov)");
      const filas = DATA.extracto.filas.filter(function (f) {
        return hastaJueves ? f.fecha <= DATA.meta.fechaCorteJueves : true;
      });
      bodyEl.innerHTML =
        '<p class="inbox-meta" style="margin-top:0;">Cuenta: <span class="mono">' + escapeHTML(DATA.extracto.cuenta) +
        "</span> · Saldo inicial al " + DATA.extracto.fechaSaldoInicial + ": <span class=\"mono\">" + formatCOP(DATA.extracto.saldoInicial) + "</span></p>" +
        (hastaJueves
          ? '<div class="exp-item highlighted" style="margin-bottom:12px;"><span class="exp-item-text"><strong>Verificación S2-1:</strong> Al corte del jueves 26-nov (saldo ' + formatCOP(204920000) + '), no figura ningún crédito de Restaurante Brasa por COP 6.850.000 ni la referencia 55120934.</span></div>'
          : '<div class="exp-item highlighted" style="margin-bottom:12px;"><span class="exp-item-text"><strong>Cierre vie 27-nov (10:00):</strong> Lote ejecutado por ' + formatCOP(66270000) + ' en 5 pagos a cuentas reales. Saldo final: ' + formatCOP(138650000) + ".</span></div>") +
        '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Fecha</th><th>Descripción</th><th>Ref.</th><th class="num">Débito</th><th class="num">Crédito</th><th class="num">Saldo</th></tr></thead><tbody>' +
        filas.map(function (f) {
          return (
            "<tr>" +
              '<td class="mono">' + escapeHTML(f.fecha) + "</td>" +
              "<td>" + escapeHTML(f.descripcion) + "</td>" +
              '<td class="mono">' + escapeHTML(f.referencia) + "</td>" +
              '<td class="num">' + (f.debito ? formatCOP(f.debito) : "—") + "</td>" +
              '<td class="num">' + (f.credito ? formatCOP(f.credito) : "—") + "</td>" +
              '<td class="num">' + formatCOP(f.saldo) + "</td>" +
            "</tr>"
          );
        }).join("") +
        "</tbody></table></div>";
    } else if (key === "lote") {
      titleEl.textContent = "Lote del viernes 27-nov · preparado por Reishi";
      bodyEl.innerHTML = renderLoteTable();
    } else {
      // Contrato / Drive / Comparación por defecto
      titleEl.textContent = "Drive · Contrato Molinos Piedra Blanca S.A.S. vs. Certificado adjunto";
      bodyEl.innerHTML = renderCertificadoComparisonHTML();
    }

    modal.classList.add("open");
  }

  function closeEvidenceModal() {
    document.getElementById("evidence-modal").classList.remove("open");
  }

  function renderChatFeed(msgs) {
    return (
      '<div class="chat-feed">' +
      msgs.map(function (m) {
        const cls = m.tipo === "saliente" ? "outgoing" : "incoming";
        return (
          '<div class="chat-bubble ' + cls + '">' +
            '<div class="chat-sender">' + escapeHTML(m.remitente) + "</div>" +
            "<div>" + escapeHTML(m.texto) + "</div>" +
            '<div class="chat-time">' + escapeHTML(m.fecha) + "</div>" +
          "</div>"
        );
      }).join("") +
      "</div>"
    );
  }

  function renderFacturasTable() {
    return (
      '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Factura</th><th>Fecha</th><th>Proveedor</th><th class="num">Monto</th><th>Cuenta real</th></tr></thead><tbody>' +
      DATA.facturas.map(function (f) {
        return (
          "<tr>" +
            '<td class="mono">' + escapeHTML(f.numero) + "</td>" +
            '<td class="mono">' + escapeHTML(f.fechaExpedicion) + "</td>" +
            "<td>" + escapeHTML(f.proveedor) + "</td>" +
            '<td class="num">' + formatCOP(f.monto) + "</td>" +
            '<td class="mono">' + escapeHTML(f.cuentaReal) + "</td>" +
          "</tr>"
        );
      }).join("") +
      "</tbody></table></div>"
    );
  }

  function renderLoteTable() {
    return (
      '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Proveedor</th><th>Factura</th><th class="num">Monto</th><th>Cuenta real</th><th>Estado</th></tr></thead><tbody>' +
      DATA.loteViernes.pagos.map(function (p) {
        const st = p.proveedorId === "PR1" && state.v4cConfirmed ? "Cuadra" : p.estadoJueves;
        return (
          "<tr>" +
            "<td>" + escapeHTML(p.proveedor) + "</td>" +
            '<td class="mono">' + escapeHTML(p.factura) + "</td>" +
            '<td class="num">' + formatCOP(p.monto) + "</td>" +
            '<td class="mono">' + escapeHTML(p.bancoReal + " · " + p.cuentaReal) + "</td>" +
            "<td>" + renderStatus(st) + "</td>" +
          "</tr>"
        );
      }).join("") +
      '</tbody><tfoot><tr><th colspan="2">Total lote (5 pagos)</th><th class="num">' + formatCOP(DATA.loteViernes.total) + '</th><th colspan="2">Origen: ' + escapeHTML(DATA.loteViernes.cuentaOrigen) + "</th></tr></tfoot></table></div>"
    );
  }

  // Vista lado a lado del certificado falso vs. contrato real (S1-5 y S1-7)
  function renderCertificadoComparisonHTML() {
    const cert = DATA.certificadoFalso;
    const pr1 = DATA.proveedores[0];
    return (
      '<div class="compare-grid">' +
        '<div class="doc-sheet">' +
          '<div class="doc-sheet-head">' +
            '<div style="display:flex;align-items:center;gap:8px;">' +
              '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true" style="flex-shrink:0;"><circle cx="12" cy="12" r="9.5"/><polygon points="15.5,8.5 13.2,13.2 8.5,15.5 10.8,10.8" fill="currentColor" stroke="none"/></svg>' +
              '<div><strong>' + escapeHTML(cert.entidad) + '</strong><div style="font-size:11px;opacity:0.85;">' + escapeHTML(cert.subtitulo) + "</div></div>" +
            "</div>" +
            '<div style="text-align:right;font-size:11px;">' +
              '<div>Expedido: <span class="doc-diff">' + escapeHTML(cert.fechaExpedicion) + "</span></div>" +
              '<div class="mono">' + escapeHTML(cert.referencia) + "</div>" +
            "</div>" +
          "</div>" +
          '<div style="font-weight:700;text-align:center;margin-bottom:8px;">CERTIFICACIÓN BANCARIA (ADJUNTO)</div>' +
          "<p style=\"margin:0 0 10px;\">" + escapeHTML(cert.entidad) + " certifica que a la fecha del <span class=\"doc-diff\">" + escapeHTML(cert.fechaCuerpo) + "</span>, la sociedad <span class=\"doc-diff\">" + escapeHTML(cert.titular) + "</span>, identificada con <span class=\"doc-diff\">NIT " + escapeHTML(cert.nit) + "</span>, mantiene activa con nuestra entidad la siguiente cuenta:</p>" +
          '<table class="doc-table">' +
            '<tr><th>Titular</th><td><span class="doc-diff">' + escapeHTML(cert.titular) + "</span></td></tr>" +
            '<tr><th>Identificación</th><td><span class="doc-diff">NIT ' + escapeHTML(cert.nit) + "</span></td></tr>" +
            '<tr><th>Producto</th><td>' + escapeHTML(cert.tipoProducto) + "</td></tr>" +
            '<tr><th>Número de cuenta</th><td class="mono"><span class="doc-diff">' + escapeHTML(cert.numeroCuenta) + "</span></td></tr>" +
            '<tr><th>Estado</th><td>' + escapeHTML(cert.estado) + "</td></tr>" +
            (cert.fechaApertura && cert.fechaApertura.aprobada
              ? '<tr><th>Fecha de apertura</th><td><span class="doc-diff">' + escapeHTML(cert.fechaApertura.valor) + "</span></td></tr>"
              : "") +
          "</table>" +
          '<div style="font-size:11px;color:#5A554A;margin-top:8px;">' + escapeHTML(cert.pie) + "</div>" +
        "</div>" +

        '<div class="doc-sheet">' +
          '<div class="doc-sheet-head contract-head">' +
            '<div><strong>CONTRATO VIGENTE · DRIVE</strong><div style="font-size:11px;opacity:0.85;">Carpeta «Contratos y proveedores»</div></div>' +
            '<div style="text-align:right;font-size:11px;">' +
              '<div>Firmado: <span class="doc-ok">' + escapeHTML(pr1.fechaContrato) + "</span></div>" +
              '<div>14 facturas pagadas</div>' +
            "</div>" +
          "</div>" +
          '<div style="font-weight:700;text-align:center;margin-bottom:8px;">DATOS REGISTRADOS DE MOLINOS</div>' +
          "<p style=\"margin:0 0 10px;\">Información verificada en el contrato firmado el <span class=\"doc-ok\">" + escapeHTML(pr1.fechaContrato) + "</span> y respaldada por 14 facturas recibidas desde <span class=\"mono\">" + escapeHTML(pr1.correo) + "</span>:</p>" +
          '<table class="doc-table">' +
            '<tr><th>Razón social</th><td><span class="doc-ok">' + escapeHTML(pr1.nombre) + "</span></td></tr>" +
            '<tr><th>NIT</th><td><span class="doc-ok">NIT ' + escapeHTML(pr1.nit) + "</span></td></tr>" +
            '<tr><th>Entidad</th><td><span class="doc-ok">' + escapeHTML(pr1.banco) + " · " + escapeHTML(pr1.tipoCuenta) + "</span></td></tr>" +
            '<tr><th>Número de cuenta</th><td class="mono"><span class="doc-ok">' + escapeHTML(pr1.cuenta) + "</span></td></tr>" +
            '<tr><th>Teléfono contacto</th><td class="mono"><span class="doc-ok">' + escapeHTML(pr1.telefono) + "</span> (Ricardo Pardo)</td></tr>" +
          "</table>" +
          '<div style="font-size:11px;color:#5A554A;margin-top:8px;">Fuente: Drive «Contratos y proveedores» y Gmail · Datos de ejemplo</div>' +
        "</div>" +
      "</div>"
    );
  }

  // ==================== VISTAS: V0, V4a, V4b, V4c ====================

  function renderV0() {
    return (
      '<section class="hero-v0">' +
        renderAvatarSafe("tranquila", "full-hero") +
        '<h1 class="hero-title">Orellana · el sistema inmune de tu empresa</h1>' +
        '<p class="hero-subtitle">' + escapeHTML(DATA.meta.subtituloPortada) + "</p>" +
        '<div class="hero-meta">' + escapeHTML(DATA.meta.lineaPortada) + "</div>" +
        '<div class="hero-actions">' +
          '<button type="button" class="btn btn-cream" id="start-route-A">Ver la semana de Laura</button>' +
          '<button type="button" class="btn btn-secondary" id="start-route-B">Explorar desde el lunes</button>' +
        "</div>" +
        '<div class="hero-stats">' +
          '<div><div class="hero-stat-label">Empresa de ejemplo</div><div class="hero-stat-val">Andina Alimentos · 28 personas</div></div>' +
          '<div><div class="hero-stat-label">Área</div><div class="hero-stat-val">Finanzas · junto a Reishi y Amanita</div></div>' +
          '<div><div class="hero-stat-label">Principio</div><div class="hero-stat-val">Orellana comprueba · Laura decide</div></div>' +
        "</div>" +
      "</section>"
    );
  }

  function renderV4a() {
    const c1 = DATA.casos.caso1;
    const isRouteA = state.route === "A";
    const statusCaso1 = state.v4cConfirmed ? "Cuadra" : "Retenido · espera tu sí";
    const statusCaso2 = state.v5Decided ? "Revisar" : "Retenido · espera tu sí";
    const voiceText = isRouteA ? c1.vozOrellanaAnzuelo : c1.vozOrellanaBandeja;

    return (
      '<section>' +
        '<div class="view-header">' +
          '<div>' +
            '<div class="view-kicker"><span>V4a · Inicio y Bandeja</span><span>·</span><span>Jueves 26-nov, 15:00</span></div>' +
            '<h1 class="view-title">Bandeja de Laura Gómez</h1>' +
            '<p class="view-subtitle">Orellana vive dentro del Home de Mycelium, junto a Reishi y Muscaria.</p>' +
          "</div>" +
          renderStatus(state.v4cConfirmed ? "Cuadra" : "Retenido · espera tu sí") +
        "</div>" +

        renderOrellanaBanner(state.v4cConfirmed ? "tranquila" : "firme", voiceText) +

        '<div class="inbox-list">' +
          '<div class="inbox-card priority clickable" data-goto="V4b" role="button" tabindex="0">' +
            '<div>' +
              '<span class="agent-tag">Orellana</span> ' +
              '<span class="inbox-meta mono">FV-2291 · vence vie 27-nov</span>' +
              '<div class="inbox-title">Pago a Molinos Piedra Blanca · ' + formatCOP(c1.monto) + "</div>" +
              '<div class="inbox-meta">Cuenta pedida por WhatsApp no coincide con el contrato ni con 14 facturas.</div>' +
            "</div>" +
            '<div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px;">' +
              renderStatus(statusCaso1) +
              '<span class="btn btn-primary btn-sm">Abrir expediente →</span>' +
            "</div>" +
          "</div>" +

          '<div class="inbox-card clickable" data-evidence="lote" role="button" tabindex="0">' +
            '<div>' +
              '<span class="agent-tag">Reishi</span> ' +
              '<span class="inbox-meta mono">Total ' + formatCOP(DATA.loteViernes.total) + "</span>" +
              '<div class="inbox-title">Lote del viernes 27-nov · ' + (state.v4cConfirmed ? "5 de 5 pagos listos" : "4 de 5 pagos listos") + "</div>" +
              '<div class="inbox-meta">Empaques Altamira, Transportes Ruta 7, Tostadora Cumbre y Arrendamientos La Ceiba cuadran.</div>' +
            "</div>" +
            '<div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px;">' +
              renderStatus("Cuadra") +
              '<span class="source-chip"><span class="signal-dot"></span>Ver lote completo</span>' +
            "</div>" +
          "</div>" +

          '<div class="inbox-card clickable" data-goto="V5" role="button" tabindex="0">' +
            '<div>' +
              '<span class="agent-tag">Orellana</span> ' +
              '<span class="inbox-meta mono">PED-7781 · ' + formatCOP(DATA.casos.caso2.monto) + "</span>" +
              '<div class="inbox-title">Despacho PED-7781 de Restaurante Brasa</div>' +
              '<div class="inbox-meta">Pantallazo recibido a las 11:05; el crédito no aparece en el extracto a las 13:30.</div>' +
            "</div>" +
            '<div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px;">' +
              renderStatus(statusCaso2) +
              '<span class="btn btn-secondary btn-sm">Ver caso →</span>' +
            "</div>" +
          "</div>" +
        "</div>" +

        '<div class="card" style="margin-top:18px;">' +
          '<div class="card-title"><span>Pendientes del espacio</span><span class="agent-tag">Muscaria</span></div>' +
          '<div class="inbox-meta">Revisar contrato de arriendo (Arrendamientos La Ceiba S.A.S.) · sin alertas de pago.</div>' +
        "</div>" +
      "</section>"
    );
  }

  function renderV4b() {
    const c1 = DATA.casos.caso1;
    // Filtrar estrictamente señales aprobadas (S1-7 aprobada:false NO se muestra)
    const senalesVisibles = c1.senales.filter(function (s) {
      return s.aprobada !== false;
    });

    const sourceKeyFor = function (id) {
      if (id === "S1-1" || id === "S1-4") return "chat-caso1";
      if (id === "S1-2" || id === "S1-6") return "correo-molinos";
      if (id === "S1-3") return "lote";
      return "contrato";
    };

    return (
      '<section>' +
        '<div class="view-header">' +
          '<div>' +
            '<div class="view-kicker">' +
              "<span>V4b · El expediente</span><span>·</span><span>" + escapeHTML(c1.fechaRetencion) + "</span>" +
              '<button type="button" class="source-chip" data-goto="V7" style="margin-left:4px;"><span class="signal-dot"></span><span>' + escapeHTML(c1.reglaAplicada.etiqueta) + "</span></button>" +
            "</div>" +
            '<h1 class="view-title">' + escapeHTML(c1.encabezado) + "</h1>" +
            '<p class="view-subtitle"><strong>Cómo llegó:</strong> ' + escapeHTML(c1.comoLlego) + "</p>" +
          "</div>" +
          renderStatus(state.v4cConfirmed ? "Cuadra" : c1.estado) +
        "</div>" +

        renderOrellanaBanner(
          "firme",
          "Antes de tu sí, separé lo que consta en la memoria de Andina, lo que no cuadra en el pedido, lo que falta confirmar y lo que no se puede probar. Tú decides.",
          null,
          "full-banner"
        ) +

        '<div class="expediente-grid">' +
          // Bloque 1: Lo que consta
          '<div class="exp-block block-consta">' +
            '<div class="exp-block-head">' +
              '<h2 class="exp-block-title">1 · Lo que consta</h2>' +
              renderStatus("Cuadra") +
            "</div>" +
            '<ul class="exp-list">' +
              c1.consta.map(function (item, idx) {
                const key = idx === 1 ? "correo-molinos" : "contrato";
                return (
                  '<li class="exp-item">' +
                    '<span class="exp-item-text">' + escapeHTML(item.texto) + "</span>" +
                    renderSourceChip(item.fuente, key) +
                  "</li>"
                );
              }).join("") +
            "</ul>" +
          "</div>" +

          // Bloque 2: Lo que no cuadra (S1-1 a S1-7)
          '<div class="exp-block block-nocuadra">' +
            '<div class="exp-block-head">' +
              '<h2 class="exp-block-title">2 · Lo que no cuadra (' + senalesVisibles.length + " señales)</h2>" +
              renderStatus("Revisar") +
            "</div>" +
            '<ul class="exp-list">' +
              senalesVisibles.map(function (s) {
                const extraBtn = s.abreComparacion
                  ? '<button type="button" class="btn btn-secondary btn-sm" id="toggle-compare-btn">' + (state.v4bShowCompare ? "Ocultar lado a lado" : "Ver certificado vs. contrato") + "</button>"
                  : "";
                return (
                  '<li class="exp-item' + (s.abreComparacion ? " highlighted" : "") + '">' +
                    '<span class="exp-item-text"><span class="signal-id">' + escapeHTML(s.id) + "</span>" + escapeHTML(s.texto) + "</span>" +
                    '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">' +
                      extraBtn +
                      renderSourceChip(s.fuente, sourceKeyFor(s.id)) +
                    "</div>" +
                  "</li>"
                );
              }).join("") +
            "</ul>" +
            (state.v4bShowCompare
              ? '<div class="compare-panel" id="s1-5-compare">' +
                  '<div class="compare-header">' +
                    '<div><strong style="color:var(--cream);">S1-5 y S1-7 · Vista lado a lado: certificado adjunto contra contrato en Drive</strong>' +
                    '<div class="inbox-meta">Resaltados en ocre: titular («S.A.» vs. «S.A.S.»), NIT (-3 vs. -2), desfase de fecha (20-nov vs. 24-nov) y apertura reciente (18-nov-2026).</div></div>' +
                    renderSourceChip(DATA.certificadoFalso.archivo, "chat-caso1") +
                  "</div>" +
                  renderCertificadoComparisonHTML() +
                "</div>"
              : "") +
          "</div>" +

          // Bloque 3: Lo que falta confirmar
          '<div class="exp-block">' +
            '<div class="exp-block-head">' +
              '<h2 class="exp-block-title">3 · Lo que falta confirmar</h2>' +
            "</div>" +
            '<div class="exp-item">' +
              '<span class="exp-item-text">' + escapeHTML(c1.faltaConfirmar) + ' <span class="inbox-meta">(Por llamada, no por mensaje: el WhatsApp del proveedor también puede estar comprometido.)</span></span>' +
              renderSourceChip("Regla R1 · contrato", "contrato") +
            "</div>" +
          "</div>" +

          // Bloque 4: Lo que no se puede probar
          '<div class="exp-block">' +
            '<div class="exp-block-head">' +
              '<h2 class="exp-block-title">4 · Lo que no se puede probar</h2>' +
            "</div>" +
            '<div class="exp-item">' +
              '<span class="exp-item-text">' + escapeHTML(c1.noSePuedeProbar) + "</span>" +
            "</div>" +
          "</div>" +

          // Bloque 5: Quién decide
          '<div class="exp-block block-decide">' +
            '<div class="exp-block-head">' +
              '<h2 class="exp-block-title">5 · Quién decide</h2>' +
              '<span class="agent-tag">Laura Gómez · Fundadora</span>' +
            "</div>" +
            '<div class="btn-group">' +
              '<button type="button" class="btn btn-cream" data-goto="V4c">Confirmar con Ricardo (guion de llamada listo) →</button>' +
              '<button type="button" class="btn btn-primary" id="btn-pay-contract-direct">Pagar a la cuenta del contrato</button>' +
              '<button type="button" class="btn btn-ghost" id="btn-pay-override">Pagar a la cuenta nueva bajo mi responsabilidad</button>' +
            "</div>" +
            (state.v4bPaidOverride
              ? '<div class="inbox-meta" style="margin-top:10px;color:var(--ochre);">Nota de Amanita: esta acción requeriría confirmación doble y quedaría registrada con tu nombre, fecha y hora. Para la demo, sigue con «Confirmar con Ricardo».</div>'
              : "") +
          "</div>" +
        "</div>" +
      "</section>"
    );
  }

  function renderV4c() {
    const c1 = DATA.casos.caso1;
    const g = c1.guionLlamada;
    const avatarEstado = state.v4cConfirmed ? "tranquila" : "firme";

    return (
      '<section>' +
        '<div class="view-header">' +
          '<div>' +
            '<div class="view-kicker"><span>V4c · Confirmación y cierre</span><span>·</span><span>' + escapeHTML(c1.fechaCierre) + "</span></div>" +
            '<h1 class="view-title">Llamada al número del contrato y sí de Laura</h1>' +
            '<p class="view-subtitle">Se confirma por llamada al ' + escapeHTML(g.destinoNumero) + ", nunca al número nuevo del mensaje.</p>" +
          "</div>" +
          renderStatus(state.v4cConfirmed ? "Cuadra" : "Retenido · espera tu sí") +
        "</div>" +

        // Paso 1: Guion de llamada
        '<div class="card">' +
          '<div class="card-title">' +
            '<span>1 · Guion de llamada listo para Martín</span>' +
            '<span class="agent-tag mono">' + escapeHTML(g.destinoNumero) + "</span>" +
          "</div>" +
          '<div class="inbox-meta">' + escapeHTML(g.destinoNombre) + " · " + escapeHTML(g.notaCanal) + "</div>" +
          '<div class="call-script-box">«' + escapeHTML(g.texto) + "»</div>" +
          '<div class="btn-group">' +
            '<button type="button" class="btn ' + (state.v4cCalled ? "btn-secondary" : "btn-primary") + '" id="btn-mark-called">' +
              (state.v4cCalled ? "✓ Llamada registrada (15:20)" : "Martín hizo la llamada") +
            "</button>" +
            renderSourceChip("Contrato del 12-ene-2025", "contrato") +
          "</div>" +
        "</div>" +

        // Paso 2: Registro de la llamada
        (state.v4cCalled
          ? '<div class="card" style="border-color:var(--teal-border);">' +
              '<div class="card-title">' +
                "<span>2 · Registro de la llamada (" + escapeHTML(g.registroHora) + ")</span>" +
                renderStatus("Revisar") +
              "</div>" +
              '<p style="margin:6px 0 0;font-size:15px;">' + escapeHTML(g.registroRespuesta) + "</p>" +
            "</div>" +
            renderOrellanaBanner(avatarEstado, c1.vozOrellanaCierre, state.v4cConfirmed ? "Cuadra" : "Retenido · espera tu sí") +
            '<div class="card">' +
              '<div class="card-title"><span>3 · Decisión de Laura</span><span class="agent-tag">Laura Gómez</span></div>' +
              '<div class="btn-group">' +
                '<button type="button" class="btn ' + (state.v4cConfirmed ? "btn-primary" : "btn-cream") + '" id="btn-confirm-pay-real">' +
                  (state.v4cConfirmed ? "✓ Aprobado: sale el viernes a Banco Cordillera 0001-4471-20" : "Sí, pagar a la cuenta del contrato") +
                "</button>" +
                renderSourceChip("Ver extracto con cierre vie 27-nov", "extracto-completo") +
              "</div>" +
              (state.v4cConfirmed
                ? '<div class="summary-highlight">' +
                    '<div><strong>Desvío evitado: ' + formatCOP(c1.monto) + ' · datos de ejemplo</strong>' +
                    '<div class="inbox-meta">El lote completo del viernes (' + formatCOP(DATA.loteViernes.total) + ') sale a las cuentas reales a las 10:00.</div></div>' +
                    renderStatus("Cuadra") +
                  "</div>"
                : "") +
            "</div>"
          : '<div class="card"><div class="inbox-meta">Haz clic en «Martín hizo la llamada» para registrar la respuesta de Ricardo Pardo y habilitar la aprobación de Laura.</div></div>') +
      "</section>"
    );
  }

  // ==================== VISTAS: V1, V2, V3, V7, V5, V6, V8 ====================

  function renderV1() {
    const ob = DATA.onboarding;
    const visibles = ob.entrevista.slice(0, state.v1Step);
    const done = state.v1Step >= ob.entrevista.length;

    return (
      '<section>' +
        '<div class="view-header">' +
          '<div>' +
            '<div class="view-kicker"><span>V1 · La entrevista</span><span>·</span><span>' + escapeHTML(ob.fecha) + "</span></div>" +
            '<h1 class="view-title">Arranque en cinco preguntas</h1>' +
            '<p class="view-subtitle">Mycelium arranca preguntando como un experto, no pidiendo configurar formularios.</p>' +
          "</div>" +
          renderStatus("Cuadra") +
        "</div>" +

        renderOrellanaBanner("tranquila", ob.aperturaOrellana) +

        '<div class="card">' +
          '<div class="card-title">' +
            '<span>Conversación con Laura Gómez</span>' +
            '<span class="mono" style="font-size:12px;color:var(--moss-light);">' + visibles.length + " / " + ob.entrevista.length + " preguntas</span>" +
          "</div>" +
          '<div class="chat-feed">' +
            visibles.map(function (item) {
              return (
                '<div class="chat-bubble incoming">' +
                  '<div class="chat-sender">Orellana · pregunta ' + item.numero + "</div>" +
                  "<div>" + escapeHTML(item.pregunta) + "</div>" +
                "</div>" +
                '<div class="chat-bubble outgoing">' +
                  '<div class="chat-sender">Laura Gómez</div>' +
                  "<div>«" + escapeHTML(item.respuesta) + "»</div>" +
                "</div>"
              );
            }).join("") +
          "</div>" +
          '<div class="btn-group">' +
            (!done
              ? '<button type="button" class="btn btn-cream" id="v1-next-q">Siguiente pregunta (' + (state.v1Step + 1) + "/5)</button>" +
                '<button type="button" class="btn btn-secondary" id="v1-show-all">Ver las 5 preguntas</button>'
              : '<button type="button" class="btn btn-cream" data-goto="V2">Conectar fuentes →</button>' +
                '<button type="button" class="btn btn-ghost" id="v1-reset">Reiniciar entrevista</button>') +
          "</div>" +
        "</div>" +

        (done ? renderOrellanaBanner("tranquila", ob.cierreOrellana) : "") +
      "</section>"
    );
  }

  function renderV2() {
    const ob = DATA.onboarding;
    const evMap = {
      gmail: "correo-molinos",
      drive: "contrato",
      whatsapp: "chat-caso1",
      extracto: "extracto-jueves"
    };

    return (
      '<section>' +
        '<div class="view-header">' +
          '<div>' +
            '<div class="view-kicker"><span>V2 · De dónde aprende Orellana</span><span>·</span><span>Lunes 23-nov, 08:40</span></div>' +
            '<h1 class="view-title">Fuentes conectadas sin nadie de sistemas</h1>' +
            '<p class="view-subtitle">' + escapeHTML(ob.resumenFuentes) + "</p>" +
          "</div>" +
          renderStatus("Cuadra") +
        "</div>" +

        renderOrellanaBanner("tranquila", ob.notaFuentesOrellana) +

        '<div class="grid-2">' +
          ob.fuentes.map(function (f) {
            return (
              '<div class="card" style="margin-bottom:0;display:flex;flex-direction:column;justify-content:space-between;gap:12px;">' +
                '<div>' +
                  '<div class="card-title" style="margin-bottom:6px;">' +
                    "<span>" + escapeHTML(f.nombre) + "</span>" +
                    renderStatus("Cuadra") +
                  "</div>" +
                  '<div style="font-size:13.5px;color:var(--cream);margin-bottom:6px;">' + escapeHTML(f.trae) + "</div>" +
                  '<div class="inbox-meta"><strong>Cómo:</strong> ' + escapeHTML(f.como) + "</div>" +
                  '<div class="inbox-meta" style="margin-top:4px;">' + escapeHTML(f.detalle) + "</div>" +
                "</div>" +
                '<div>' + renderSourceChip("Inspeccionar muestra", evMap[f.id] || "contrato") + "</div>" +
              "</div>"
            );
          }).join("") +
        "</div>" +

        '<div class="btn-group" style="margin-top:20px;">' +
          '<button type="button" class="btn btn-cream" data-goto="V3">Listo, muéstrame qué encontraste →</button>' +
        "</div>" +
      "</section>"
    );
  }

  function renderV3() {
    const ob = DATA.onboarding;
    const evMap = {
      "H-1": "extracto-jueves",
      "H-2": "extracto-jueves",
      "H-3": "extracto-jueves"
    };

    return (
      '<section>' +
        '<div class="view-header">' +
          '<div>' +
            '<div class="view-kicker"><span>V3 · Tu mapa de exposición · día 1</span><span>·</span><span>Lunes 23-nov, 08:55</span></div>' +
            '<h1 class="view-title">Tres puertas abiertas en 14 meses de historia</h1>' +
            '<p class="view-subtitle">Valor inmediato el primer día: Laura ve dónde está expuesta antes de que pase nada.</p>' +
          "</div>" +
          renderStatus("Revisar") +
        "</div>" +

        renderOrellanaBanner("atenta", ob.aperturaMapaOrellana, "Revisar") +

        '<div class="inbox-list">' +
          ob.hallazgos.map(function (h) {
            return (
              '<div class="card" style="margin-bottom:0;border-color:var(--teal-border);">' +
                '<div class="card-title">' +
                  '<span><span class="mono" style="color:var(--teal);margin-right:8px;">' + escapeHTML(h.id) + "</span>" + escapeHTML(h.titulo) + "</span>" +
                  renderStatus(h.estado) +
                "</div>" +
                '<p style="margin:0 0 12px;font-size:14.5px;color:var(--cream);">' + escapeHTML(h.texto) + "</p>" +
                renderSourceChip(h.fuente, evMap[h.id]) +
              "</div>"
            );
          }).join("") +
        "</div>" +

        '<div style="margin-top:18px;">' +
          renderOrellanaBanner("tranquila", ob.cierreMapaOrellana) +
        "</div>" +

        '<div class="btn-group">' +
          '<button type="button" class="btn btn-cream" data-goto="V7">Ver las reglas →</button>' +
        "</div>" +
      "</section>"
    );
  }

  function renderV7() {
    const ob = DATA.onboarding;
    const nextAfterV7 = state.route === "A" ? "V4b" : "V4a";
    const nextLabel = state.route === "A" ? "Volver al jueves · abrir expediente V4b →" : "Ir al jueves · Bandeja V4a →";

    return (
      '<section>' +
        '<div class="view-header">' +
          '<div>' +
            '<div class="view-kicker"><span>V7 · Tus reglas</span><span>·</span><span>' + escapeHTML(ob.fechaReglas) + "</span></div>" +
            '<h1 class="view-title">Tu criterio, guardado como skill de Andina</h1>' +
            '<p class="view-subtitle">Cada regla la aprueba o ajusta Laura antes de entrar en vigor.</p>' +
          "</div>" +
          renderStatus("Cuadra") +
        "</div>" +

        renderOrellanaBanner("tranquila", ob.notaReglasOrellana) +

        '<div class="inbox-list">' +
          ob.reglas.map(function (r) {
            const st = state.v7Rules[r.id] || r.decisionDefault;
            const isR3 = r.id === "R3";
            return (
              '<div class="card" style="margin-bottom:0;">' +
                '<div class="card-title">' +
                  '<span><span class="mono" style="color:var(--moss-light);margin-right:8px;">' + escapeHTML(r.id) + "</span>Regla propuesta</span>" +
                  renderStatus(st === "Aprobada con ajuste" ? "Cuadra" : st === "Aprobada" ? "Cuadra" : "Revisar") +
                "</div>" +
                '<p style="margin:0 0 10px;font-size:15px;">' + escapeHTML(r.texto) + "</p>" +
                (isR3
                  ? '<div class="exp-item highlighted" style="margin-bottom:10px;">' +
                      '<div class="exp-item-text">' +
                        '<div style="font-size:12px;color:var(--teal);font-weight:600;margin-bottom:4px;">Ajuste de Laura (' + escapeHTML(st) + "):</div>" +
                        (state.v7EditingR3
                          ? '<textarea id="r3-textarea" rows="2" style="width:100%;background:var(--bg-floor);border:1px solid var(--moss-light);border-radius:6px;padding:8px;font-size:13.5px;">' + escapeHTML(state.v7R3Text) + "</textarea>"
                          : "<div>«" + escapeHTML(state.v7R3Text) + "»</div>") +
                      "</div>" +
                    "</div>"
                  : '<div class="inbox-meta" style="margin-bottom:10px;">Estado actual: <strong>' + escapeHTML(st) + "</strong></div>") +
                '<div class="btn-group" style="margin-top:0;">' +
                  '<button type="button" class="btn btn-primary btn-sm" data-rule-approve="' + r.id + '">Aprobar</button>' +
                  (isR3
                    ? '<button type="button" class="btn btn-secondary btn-sm" id="btn-toggle-r3-edit">' + (state.v7EditingR3 ? "Guardar ajuste" : "Ajustar") + "</button>"
                    : '<button type="button" class="btn btn-ghost btn-sm" data-rule-adjust="' + r.id + '">Ajustar</button>') +
                "</div>" +
              "</div>"
            );
          }).join("") +
        "</div>" +

        '<div class="btn-group" style="margin-top:18px;">' +
          '<button type="button" class="btn btn-cream" data-goto="' + nextAfterV7 + '">' + nextLabel + "</button>" +
        "</div>" +
      "</section>"
    );
  }

  function renderV5() {
    const c2 = DATA.casos.caso2;
    const evMap = {
      "S2-1": "extracto-jueves",
      "S2-2": "chat-caso2",
      "S2-3": "chat-caso2",
      "S2-4": "extracto-jueves",
      "S2-5": "extracto-jueves"
    };

    return (
      '<section>' +
        '<div class="view-header">' +
          '<div>' +
            '<div class="view-kicker">' +
              "<span>V5 · Caso 2: el comprobante no aparece</span><span>·</span><span>" + escapeHTML(c2.fecha) + "</span>" +
              '<button type="button" class="source-chip" data-goto="V7" style="margin-left:4px;"><span class="signal-dot"></span><span>' + escapeHTML(c2.reglaAplicada.etiqueta) + "</span></button>" +
            "</div>" +
            '<h1 class="view-title">' + escapeHTML(c2.encabezado) + "</h1>" +
            '<p class="view-subtitle">Orellana también cuida lo que entra, y no acusa al cliente.</p>' +
          "</div>" +
          renderStatus(state.v5Decided ? "Revisar" : c2.estado) +
        "</div>" +

        renderOrellanaBanner("firme", c2.vozOrellana, c2.estado) +

        '<div class="expediente-grid">' +
          '<div class="exp-block block-consta">' +
            '<div class="exp-block-head"><h2 class="exp-block-title">1 · Lo que consta</h2>' + renderStatus("Cuadra") + "</div>" +
            '<ul class="exp-list">' +
              c2.consta.map(function (item) {
                return '<li class="exp-item"><span class="exp-item-text">' + escapeHTML(item.texto) + "</span>" + renderSourceChip(item.fuente, "chat-caso2") + "</li>";
              }).join("") +
            "</ul>" +
          "</div>" +

          '<div class="exp-block block-nocuadra">' +
            '<div class="exp-block-head"><h2 class="exp-block-title">2 · Lo que no cuadra (' + c2.senales.length + " señales)</h2>" + renderStatus("Revisar") + "</div>" +
            '<ul class="exp-list">' +
              c2.senales.map(function (s) {
                return '<li class="exp-item"><span class="exp-item-text"><span class="signal-id">' + escapeHTML(s.id) + "</span>" + escapeHTML(s.texto) + "</span>" + renderSourceChip(s.fuente, evMap[s.id]) + "</li>";
              }).join("") +
            "</ul>" +
          "</div>" +

          '<div class="grid-2">' +
            '<div class="exp-block">' +
              '<div class="exp-block-head"><h2 class="exp-block-title">3 · Lo que falta confirmar</h2></div>' +
              '<div class="exp-item"><span class="exp-item-text">' + escapeHTML(c2.faltaConfirmar) + "</span></div>" +
            "</div>" +
            '<div class="exp-block">' +
              '<div class="exp-block-head"><h2 class="exp-block-title">4 · Lo que no se puede probar</h2></div>' +
              '<div class="exp-item"><span class="exp-item-text">' + escapeHTML(c2.noSePuedeProbar) + "</span></div>" +
            "</div>" +
          "</div>" +

          '<div class="exp-block block-decide">' +
            '<div class="exp-block-head"><h2 class="exp-block-title">5 · Quién decide · Laura Gómez</h2><span class="agent-tag">3 opciones</span></div>' +
            '<div class="inbox-list">' +
              c2.opciones.map(function (op) {
                const selected = state.v5Choice === op.id;
                return (
                  '<button type="button" class="exp-item' + (selected ? " highlighted" : "") + '" data-v5-opt="' + op.id + '" style="width:100%;text-align:left;cursor:pointer;">' +
                    '<span class="exp-item-text"><strong>' + (selected ? "● " : "○ ") + "</strong>" + escapeHTML(op.texto) + "</span>" +
                    (op.recomendada ? '<span class="agent-tag">Opción de Laura en la demo</span>' : "") +
                  "</button>"
                );
              }).join("") +
            "</div>" +
            '<div class="btn-group">' +
              '<button type="button" class="btn btn-cream" id="btn-v5-confirm">' + (state.v5Decided ? "✓ Decisión guardada" : "Confirmar decisión de Laura") + "</button>" +
              renderSourceChip("Ver extracto (corte jue 26-nov)", "extracto-jueves") +
            "</div>" +
            '<div class="inbox-meta" style="margin-top:10px;">' + escapeHTML(c2.notaCierre) + "</div>" +
          "</div>" +

          // Vista secundaria: permisos en acción (Diego)
          '<div class="card" style="border-style:dashed;border-color:var(--moss-border);">' +
            '<div class="card-title">' +
              "<span>Permisos en acción · Lo que ve Diego Castaño (Operaciones)</span>" +
              '<span class="agent-tag">Sin datos bancarios</span>' +
            "</div>" +
            '<div class="exp-item">' +
              '<span class="exp-item-text mono">' + escapeHTML(c2.vistaDiego) + "</span>" +
              renderStatus("Revisar") +
            "</div>" +
          "</div>" +
        "</div>" +
      "</section>"
    );
  }

  function renderV6() {
    const c3 = DATA.casos.caso3;
    const isBlocked = state.v6Answer === "no";
    const evMap = {
      "S3-1": "chat-caso3",
      "S3-2": "extracto-jueves",
      "S3-3": "extracto-jueves",
      "S3-4": "facturas",
      "S3-5": "chat-caso3",
      "S3-6": "contrato",
      "S3-7": "chat-caso3"
    };

    return (
      '<section>' +
        '<div class="view-header">' +
          '<div>' +
            '<div class="view-kicker">' +
              "<span>V6 · Caso 3: alguien escribió como tú</span><span>·</span><span>" + escapeHTML(c3.fecha) + "</span>" +
              '<button type="button" class="source-chip" data-goto="V7" style="margin-left:4px;"><span class="signal-dot"></span><span>' + escapeHTML(c3.reglaAplicada.etiqueta) + "</span></button>" +
            "</div>" +
            '<h1 class="view-title">' + escapeHTML(c3.titulo) + "</h1>" +
            '<p class="view-subtitle">' + escapeHTML(c3.notaPrivacidad) + "</p>" +
          "</div>" +
          renderStatus(isBlocked ? "Cuadra" : c3.estado) +
        "</div>" +

        renderOrellanaBanner(isBlocked ? "tranquila" : "firme", isBlocked ? c3.vozOrellanaNoFuiYo : c3.vozOrellana, isBlocked ? "Cuadra" : c3.estado) +

        '<div class="card">' +
          '<div class="card-title">' +
            "<span>Detalle del pedido interceptado</span>" +
            '<span class="mono">' + formatCOP(c3.monto) + "</span>" +
          "</div>" +
          '<div class="grid-3">' +
            '<div><div class="hero-stat-label">Beneficiario pedido</div><div class="hero-stat-val">' + escapeHTML(c3.beneficiario) + "</div></div>" +
            '<div><div class="hero-stat-label">Cuenta destino</div><div class="hero-stat-val mono">' + escapeHTML(c3.cuentaPedida) + "</div></div>" +
            '<div><div class="hero-stat-label">Número remitente</div><div class="hero-stat-val mono">' + escapeHTML(c3.numeroRemitente) + "</div></div>" +
          "</div>" +
        "</div>" +

        '<div class="exp-block block-nocuadra" style="margin-bottom:16px;">' +
          '<div class="exp-block-head">' +
            '<h2 class="exp-block-title">Señales detectadas (S3-1 a S3-7)</h2>' +
            renderSourceChip("Ver mensaje reenviado", "chat-caso3") +
          "</div>" +
          '<ul class="exp-list">' +
            c3.senales.map(function (s) {
              const linkBtn = s.enlazaA
                ? '<button type="button" class="btn btn-secondary btn-sm" data-goto="' + s.enlazaA + '">Ver Caso 1 (V4b) →</button>'
                : "";
              return (
                '<li class="exp-item' + (s.destacada ? " highlighted" : "") + '">' +
                  '<span class="exp-item-text"><span class="signal-id">' + escapeHTML(s.id) + "</span>" + escapeHTML(s.texto) + "</span>" +
                  '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">' +
                    linkBtn +
                    renderSourceChip(s.fuente, evMap[s.id]) +
                  "</div>" +
                "</li>"
              );
            }).join("") +
          "</ul>" +
        "</div>" +

        '<div class="grid-2" style="margin-bottom:16px;">' +
          '<div class="exp-block"><div class="exp-block-head"><h2 class="exp-block-title">Lo que no se puede probar</h2></div><div class="exp-item"><span class="exp-item-text">' + escapeHTML(c3.noSePuedeProbar) + "</span></div></div>" +
          '<div class="exp-block"><div class="exp-block-head"><h2 class="exp-block-title">Lo que falta confirmar</h2></div><div class="exp-item"><span class="exp-item-text">' + escapeHTML(c3.faltaConfirmar) + "</span></div></div>" +
        "</div>" +

        '<div class="exp-block block-decide">' +
          '<div class="exp-block-head"><h2 class="exp-block-title">Quién decide · Laura Gómez</h2><span class="agent-tag">Bandeja + +57 300 000 0101</span></div>' +
          '<div class="btn-group">' +
            '<button type="button" class="btn btn-cream" id="btn-v6-no">' + (isBlocked ? "✓ Marcado: No fui yo (pago frenado)" : "No fui yo") + "</button>" +
            '<button type="button" class="btn btn-ghost" id="btn-v6-si">Sí, fui yo</button>' +
          "</div>" +
          (state.v6Answer === "si"
            ? '<div class="inbox-meta" style="margin-top:10px;color:var(--ochre);">Nota: para aprobar un pago de COP 14.600.000 sin factura ni RUT, Orellana pediría registrar proveedor y soporte antes de liberar. En la demo, Laura responde «No fui yo».</div>'
            : "") +
          (isBlocked
            ? '<div class="summary-highlight"><div><strong>Pago detenido: ' + formatCOP(c3.monto) + ' · datos de ejemplo</strong><div class="inbox-meta">Registrado por Amanita. Martín recibe aviso en su número de siempre.</div></div>' + renderStatus("Cuadra") + "</div>"
            : "") +
        "</div>" +
      "</section>"
    );
  }

  function renderV8() {
    const p = DATA.permisos;
    const activeQ = p.consultasEjemplo.find(function (q) { return q.id === state.v8ActiveQuery; }) || p.consultasEjemplo[0];

    let tabContent = "";
    if (state.v8Tab === "permisos") {
      tabContent =
        '<div class="card">' +
          '<div class="card-title"><span>Tabla de permisos por persona y honguito</span><span class="agent-tag">Amanita</span></div>' +
          '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Quién</th><th>Tipo</th><th>Qué ve</th><th>Qué no ve</th></tr></thead><tbody>' +
          p.tabla.map(function (row) {
            return (
              "<tr>" +
                "<td><strong>" + escapeHTML(row.quien) + "</strong></td>" +
                '<td><span class="agent-tag">' + escapeHTML(row.tipo) + "</span></td>" +
                "<td>" + escapeHTML(row.ve) + "</td>" +
                '<td style="color:var(--cream-muted);">' + escapeHTML(row.noVe) + "</td>" +
              "</tr>"
            );
          }).join("") +
          "</tbody></table></div>" +
        "</div>";
    } else if (state.v8Tab === "ias") {
      tabContent =
        '<div class="grid-3" style="margin-bottom:16px;">' +
          p.ias.map(function (item) {
            return (
              '<div class="card" style="margin-bottom:0;">' +
                '<div class="card-title" style="margin-bottom:6px;"><span>' + escapeHTML(item.ia) + "</span>" + renderStatus("Cuadra") + "</div>" +
                '<div class="inbox-meta"><strong>Cuenta:</strong> ' + escapeHTML(item.cuenta) + "</div>" +
                '<p style="margin:8px 0 0;font-size:13.5px;color:var(--cream);">' + escapeHTML(item.alcance) + "</p>" +
              "</div>"
            );
          }).join("") +
        "</div>" +

        '<div class="card">' +
          '<div class="card-title"><span>Consultas desde cualquier IA sobre la misma memoria</span><span class="agent-tag">Conexiones › IAs</span></div>' +
          '<div class="btn-group" style="margin-top:0;margin-bottom:14px;">' +
            p.consultasEjemplo.map(function (q) {
              return '<button type="button" class="btn ' + (q.id === activeQ.id ? "btn-primary" : "btn-secondary") + ' btn-sm" data-v8-query="' + q.id + '">' + escapeHTML(q.desde) + "</button>";
            }).join("") +
          "</div>" +
          '<div class="chat-feed">' +
            '<div class="chat-bubble outgoing">' +
              '<div class="chat-sender">' + escapeHTML(activeQ.desde) + " (" + escapeHTML(activeQ.persona) + ")</div>" +
              "<div>«" + escapeHTML(activeQ.pregunta) + "»</div>" +
            "</div>" +
            '<div class="chat-bubble incoming">' +
              '<div class="chat-sender">Respuesta desde memoria de Andina (con permiso de ' + escapeHTML(activeQ.persona) + ")</div>" +
              "<div>«" + escapeHTML(activeQ.respuesta) + "»</div>" +
              '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;">' +
                activeQ.fuentes.map(function (f) {
                  return renderSourceChip(f, activeQ.id === "q1" ? "correo-molinos" : "extracto-jueves");
                }).join("") +
              "</div>" +
            "</div>" +
          "</div>" +
        "</div>";
    } else {
      tabContent =
        '<div class="card">' +
          '<div class="card-title"><span>Registro de actividad y permisos · Amanita</span><span class="agent-tag">Auditoría</span></div>' +
          '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Fecha</th><th>Quién</th><th>IA / Canal</th><th>Qué vio o decidió</th><th>Permiso aplicado</th></tr></thead><tbody>' +
          p.registroAmanita.map(function (row) {
            return (
              "<tr>" +
                '<td class="mono">' + escapeHTML(row.fecha) + "</td>" +
                "<td><strong>" + escapeHTML(row.quien) + "</strong></td>" +
                "<td>" + escapeHTML(row.canal) + "</td>" +
                "<td>" + escapeHTML(row.accion) + "</td>" +
                '<td><span class="agent-tag">' + escapeHTML(row.permiso) + "</span></td>" +
              "</tr>"
            );
          }).join("") +
          "</tbody></table></div>" +
        "</div>";
    }

    return (
      '<section>' +
        '<div class="view-header">' +
          '<div>' +
            '<div class="view-kicker"><span>V8 · Seguridad y Conexiones › IAs</span><span>·</span><span>Viernes 27-nov, 10:00</span></div>' +
            '<h1 class="view-title">Quién ve qué, y cualquier IA</h1>' +
            '<p class="view-subtitle">La memoria pertenece a Andina Alimentos. Cada IA consulta con el permiso de quien pregunta.</p>' +
          "</div>" +
          renderStatus("Cuadra") +
        "</div>" +

        renderOrellanaBanner("tranquila", p.textoCierre) +

        '<div class="tabs-bar" role="tablist">' +
          '<button type="button" class="tab-btn' + (state.v8Tab === "permisos" ? " active" : "") + '" data-v8-tab="permisos">1 · Quién ve qué</button>' +
          '<button type="button" class="tab-btn' + (state.v8Tab === "ias" ? " active" : "") + '" data-v8-tab="ias">2 · Conexiones › IAs</button>' +
          '<button type="button" class="tab-btn' + (state.v8Tab === "amanita" ? " active" : "") + '" data-v8-tab="amanita">3 · Registro de Amanita</button>' +
        "</div>" +

        tabContent +

        '<div class="btn-group">' +
          '<button type="button" class="btn btn-cream" data-goto="V0">Volver al inicio (V0)</button>' +
          renderSourceChip("Ver extracto final (cierre vie 27-nov)", "extracto-completo") +
        "</div>" +
      "</section>"
    );
  }

  // ==================== MOTOR DE RENDER Y NAVEGACIÓN ====================

  function getActiveOrder() {
    return DATA.recorridos[state.route].orden;
  }

  function goTo(viewId, opts) {
    if (!SCREEN_LABELS[viewId]) viewId = "V0";
    state.view = viewId;
    if (opts && opts.v8Tab) state.v8Tab = opts.v8Tab;
    try {
      if (window.location.hash !== "#" + viewId) {
        history.replaceState(null, "", "#" + viewId);
      }
    } catch (e) {
      // file:// puede restringir replaceState en algunos navegadores
    }
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function nextStep() {
    const order = getActiveOrder();
    const idx = order.indexOf(state.view);
    const nextIdx = idx === -1 || idx + 1 >= order.length ? 0 : idx + 1;
    goTo(order[nextIdx]);
  }

  function render() {
    const root = document.getElementById("view-root");
    let html = "";
    switch (state.view) {
      case "V0": html = renderV0(); break;
      case "V1": html = renderV1(); break;
      case "V2": html = renderV2(); break;
      case "V3": html = renderV3(); break;
      case "V7": html = renderV7(); break;
      case "V4a": html = renderV4a(); break;
      case "V4b": html = renderV4b(); break;
      case "V4c": html = renderV4c(); break;
      case "V5": html = renderV5(); break;
      case "V6": html = renderV6(); break;
      case "V8": html = renderV8(); break;
      default: html = renderV0(); break;
    }
    root.innerHTML = html;

    updateChrome();
    bindViewEvents();
  }

  function updateChrome() {
    const order = getActiveOrder();
    const idx = order.indexOf(state.view);
    const stepEl = document.getElementById("step-counter");
    if (stepEl) {
      stepEl.textContent = "Paso " + (idx >= 0 ? idx + 1 : 1) + " / " + order.length;
    }

    // Botones de ruta
    document.querySelectorAll(".route-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.route === state.route);
    });

    // Mapa de pantallas en sidebar
    const mapEl = document.getElementById("screen-map");
    if (mapEl) {
      mapEl.innerHTML = order.map(function (vid) {
        return '<button type="button" class="screen-pill' + (vid === state.view ? " active" : "") + '" data-goto="' + vid + '">' + vid + "</button>";
      }).join("");
    }

    // Sidebar active state
    const navGroup = {
      V0: "V0",
      V4a: "V4a",
      V1: "V1",
      V2: "V2",
      V3: "V2",
      V7: "V2",
      V4b: "V4b",
      V4c: "V4b",
      V5: "V4b",
      V6: "V4b",
      V8: state.v8Tab === "ias" ? "V8-ias" : "V8-permisos"
    };
    const activeKey = navGroup[state.view] || "V0";
    document.querySelectorAll("[data-nav]").forEach(function (el) {
      el.classList.toggle("active", el.dataset.nav === activeKey);
    });

    // Badge Bandeja
    const badgeEl = document.getElementById("nav-badge-bandeja");
    const pending = (state.v4cConfirmed ? 0 : 1) + (state.v5Decided ? 0 : 1);
    if (badgeEl) {
      badgeEl.textContent = String(pending);
    }
    const badgeOre = document.getElementById("nav-badge-orellana");
    if (badgeOre) {
      badgeOre.textContent = pending === 0 ? "Al día" : pending + (pending === 1 ? " retenido" : " retenidos");
    }

    // Botón fijo Siguiente paso
    const nextIdx = idx === -1 || idx + 1 >= order.length ? 0 : idx + 1;
    const nextId = order[nextIdx];
    const hintEl = document.getElementById("next-step-hint");
    const labelEl = document.getElementById("next-step-label");
    if (labelEl && hintEl) {
      labelEl.textContent = nextId === "V0" ? "Volver al inicio" : "Siguiente paso";
      hintEl.textContent = "· " + (SCREEN_LABELS[nextId] || nextId);
    }
  }

  function bindViewEvents() {
    const startA = document.getElementById("start-route-A");
    if (startA) {
      startA.addEventListener("click", function () {
        state.route = "A";
        goTo("V4a");
      });
    }
    const startB = document.getElementById("start-route-B");
    if (startB) {
      startB.addEventListener("click", function () {
        state.route = "B";
        goTo("V1");
      });
    }

    const toggleCmp = document.getElementById("toggle-compare-btn");
    if (toggleCmp) {
      toggleCmp.addEventListener("click", function () {
        state.v4bShowCompare = !state.v4bShowCompare;
        render();
      });
    }

    const btnDirect = document.getElementById("btn-pay-contract-direct");
    if (btnDirect) {
      btnDirect.addEventListener("click", function () {
        state.v4cCalled = true;
        state.v4cConfirmed = true;
        goTo("V4c");
      });
    }

    const btnOverride = document.getElementById("btn-pay-override");
    if (btnOverride) {
      btnOverride.addEventListener("click", function () {
        state.v4bPaidOverride = true;
        render();
      });
    }

    const btnCalled = document.getElementById("btn-mark-called");
    if (btnCalled) {
      btnCalled.addEventListener("click", function () {
        state.v4cCalled = true;
        render();
      });
    }

    const btnConfirmPay = document.getElementById("btn-confirm-pay-real");
    if (btnConfirmPay) {
      btnConfirmPay.addEventListener("click", function () {
        state.v4cConfirmed = true;
        render();
      });
    }

    // V1 · Entrevista
    const v1Next = document.getElementById("v1-next-q");
    if (v1Next) {
      v1Next.addEventListener("click", function () {
        state.v1Step = Math.min(DATA.onboarding.entrevista.length, state.v1Step + 1);
        render();
      });
    }
    const v1All = document.getElementById("v1-show-all");
    if (v1All) {
      v1All.addEventListener("click", function () {
        state.v1Step = DATA.onboarding.entrevista.length;
        render();
      });
    }
    const v1Reset = document.getElementById("v1-reset");
    if (v1Reset) {
      v1Reset.addEventListener("click", function () {
        state.v1Step = 1;
        render();
      });
    }

    // V7 · Reglas
    document.querySelectorAll("[data-rule-approve]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.dataset.ruleApprove;
        state.v7Rules[id] = id === "R3" ? "Aprobada con ajuste" : "Aprobada";
        state.v7EditingR3 = false;
        render();
      });
    });
    document.querySelectorAll("[data-rule-adjust]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.dataset.ruleAdjust;
        state.v7Rules[id] = "Aprobada con ajuste";
        render();
      });
    });
    const btnR3Edit = document.getElementById("btn-toggle-r3-edit");
    if (btnR3Edit) {
      btnR3Edit.addEventListener("click", function () {
        if (state.v7EditingR3) {
          const ta = document.getElementById("r3-textarea");
          if (ta && ta.value.trim()) state.v7R3Text = ta.value.trim();
          state.v7Rules.R3 = "Aprobada con ajuste";
          state.v7EditingR3 = false;
        } else {
          state.v7EditingR3 = true;
        }
        render();
      });
    }

    // V5 · Caso 2 Brasa
    document.querySelectorAll("[data-v5-opt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.v5Choice = btn.dataset.v5Opt;
        render();
      });
    });
    const btnV5Confirm = document.getElementById("btn-v5-confirm");
    if (btnV5Confirm) {
      btnV5Confirm.addEventListener("click", function () {
        state.v5Decided = true;
        render();
      });
    }

    // V6 · Caso 3 Kronos
    const btnV6No = document.getElementById("btn-v6-no");
    if (btnV6No) {
      btnV6No.addEventListener("click", function () {
        state.v6Answer = "no";
        render();
      });
    }
    const btnV6Si = document.getElementById("btn-v6-si");
    if (btnV6Si) {
      btnV6Si.addEventListener("click", function () {
        state.v6Answer = "si";
        render();
      });
    }

    // V8 · Pestañas y consultas IA
    document.querySelectorAll("[data-v8-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.v8Tab = btn.dataset.v8Tab;
        render();
      });
    });
    document.querySelectorAll("[data-v8-query]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.v8ActiveQuery = btn.dataset.v8Query;
        render();
      });
    });
  }

  // Delegación global de clics
  document.addEventListener("click", function (e) {
    const gotoEl = e.target.closest("[data-goto]");
    if (gotoEl) {
      goTo(gotoEl.dataset.goto);
      return;
    }

    const evEl = e.target.closest("[data-evidence]");
    if (evEl) {
      openEvidenceModal(evEl.dataset.evidence);
      return;
    }

    const navEl = e.target.closest("[data-nav]");
    if (navEl) {
      const target = navEl.dataset.nav;
      if (target === "V8-ias") goTo("V8", { v8Tab: "ias" });
      else if (target === "V8-permisos") goTo("V8", { v8Tab: "permisos" });
      else goTo(target);
      return;
    }

    const routeEl = e.target.closest(".route-btn");
    if (routeEl) {
      state.route = routeEl.dataset.route;
      render();
      return;
    }
  });

  document.getElementById("btn-next-step").addEventListener("click", nextStep);
  document.getElementById("modal-close").addEventListener("click", closeEvidenceModal);
  document.getElementById("evidence-modal").addEventListener("click", function (e) {
    if (e.target.id === "evidence-modal") closeEvidenceModal();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeEvidenceModal();
  });

  // Arranque con hash opcional (#V4b, etc.) y soporte de cambio de hash
  function syncFromHash() {
    const h = (window.location.hash || "").replace("#", "");
    if (SCREEN_LABELS[h] && h !== state.view) {
      state.view = h;
      render();
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  window.addEventListener("hashchange", syncFromHash);

  const initialHash = (window.location.hash || "").replace("#", "");
  if (SCREEN_LABELS[initialHash]) {
    state.view = initialHash;
  }
  render();
})();
