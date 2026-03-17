/**
 * modules.js
 * Solo agrega el nombre del modulo al array y aparece en el dashboard.
 */
var MODULE_NAMES = [
    "Inteligencia de Negocio",
    "Clientes Interno",
    "Carrier Performance",
    "Usuarios Web",
    "Operaciones UIO",
    "Operaciones Destino",
    "Busqueda de Leads",
    "Servicio al Cliente",
    "Informacion de Mercado",
    "Busqueda de Consignatarios",
    "Gerencial",
    "KG Nuevos",
    "Informacion MIA",
    "Importaciones Comercial",
    "Informacion de Mercado Colombia",
    "Busqueda de Leads Colombia",
    "Resumen",
    "Reporte Esprit",
    "Comercial",
    "KPI Inventario",
    "KPI Recepcion",
    "KPI Loading",
    "Reclamos",
    "KPI Despacho",
    "Usuarios Sistema",
    "Resumen del Año",
    "Carrier Performance Destino",
    "Clientes Sucursal",
    "Dashboard Prueba",
    "Dashboard Prueba 2",
    "Gerencial 2",
    "Pzas No Escaneadas",
    "DSH Pruebas",
    "Pzas Recibidas - Bodega",
    "Usuarios Sistema 2 ODS",
    "Tabla Guia Ecuapass",
    "Test2 Reservas Historico",
    "Prueba Reservas",
    "Cumplimiento Aerolineas",
    "Ecuapass",
    "Capacitacion",
    "Pricing",
    "KPI IN",
    "Prueba AMS"
];

/**
 * Mapa de palabras clave a iconos FontAwesome.
 * Si el nombre del modulo contiene la palabra clave, se usa ese icono.
 * Si no coincide ninguna, se usa el icono por defecto.
 */
var ICON_MAP = {
    "inteligencia":  "fa-chart-line",
    "cliente":       "fa-users",
    "carrier":       "fa-plane",
    "usuario":       "fa-user-cog",
    "operacion":     "fa-cogs",
    "destino":       "fa-map-marker-alt",
    "lead":          "fa-search",
    "servicio":      "fa-headset",
    "mercado":       "fa-chart-bar",
    "consignatario": "fa-address-book",
    "gerencial":     "fa-briefcase",
    "kg":            "fa-weight-hanging",
    "mia":           "fa-info-circle",
    "importacion":   "fa-ship",
    "resumen":       "fa-file-alt",
    "reporte":       "fa-file-invoice",
    "comercial":     "fa-handshake",
    "inventario":    "fa-boxes",
    "recepcion":     "fa-dolly",
    "loading":       "fa-truck-loading",
    "reclamo":       "fa-exclamation-triangle",
    "despacho":      "fa-shipping-fast",
    "dashboard":     "fa-tachometer-alt",
    "dsh":           "fa-tachometer-alt",
    "pza":           "fa-barcode",
    "prueba":        "fa-flask",
    "bodega":        "fa-warehouse",
    "guia":          "fa-table",
    "reserva":       "fa-bookmark",
    "historico":     "fa-history",
    "cumplimiento":  "fa-check-circle",
    "ecuapass":      "fa-passport",
    "capacitacion":  "fa-graduation-cap",
    "pricing":       "fa-dollar-sign",
    "kpi":           "fa-chart-pie",
    "ams":           "fa-vial"
};

var DEFAULT_ICON = "fa-th-large";

/**
 * Retorna el icono correspondiente al nombre del modulo.
 */
function getModuleIcon(name) {
    var lower = name.toLowerCase();
    var keys = Object.keys(ICON_MAP);
    for (var i = 0; i < keys.length; i++) {
        if (lower.indexOf(keys[i]) !== -1) {
            return ICON_MAP[keys[i]];
        }
    }
    return DEFAULT_ICON;
}
