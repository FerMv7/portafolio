registrarTema(
  {
    id: "arquitectura-de-datos",
    nombre: "Arquitectura de Datos",
    icono: "database"
  },
  {
    id: "bases-de-datos",
    nombre: "Bases de Datos"
  },
  {
    id: "tipos-de-datos",
    titulo: "Tipos de datos",
    orden: 10,
    descripcion: "Elegir bien el tipo de dato define integridad, espacio en disco y precisión en cálculos antes de escribir una sola consulta.",
    codigo: [
      {
        lenguaje: "sql",
        contenido: `CREATE TABLE cuentas_movimiento (
  id_movimiento BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  codigo_referencia VARCHAR(40) NOT NULL,
  monto_neto DECIMAL(14, 2) NOT NULL,
  fecha_contable DATE NOT NULL,
  creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Ejemplo de conversión explícita al normalizar entradas de texto o reportes
SELECT
  codigo_referencia,
  CAST(monto_neto AS DECIMAL(14, 2)) AS monto_validado,
  DATE_FORMAT(fecha_contable, '%Y-%m') AS periodo
FROM cuentas_movimiento
WHERE fecha_contable >= '2026-01-01';`
      }
    ],
    contenidoExtendido: "Usar DECIMAL para montos evita errores de redondeo propios de tipos flotantes aproximados; separar DATE de DATETIME evita sorpresas con zonas horarias o cortes diarios.",
    secciones: [
      {
        titulo: "Reglas prácticas que sigo",
        puntos: [
          "Enteros (INT / BIGINT) para llaves y conteos; DECIMAL(p, s) para importes y porcentajes exactos.",
          "VARCHAR acotado para claves o códigos de longitud variable; CHAR solo cuando el largo es fijo.",
          "DATE para fechas de negocio sin hora y DATETIME/TIMESTAMP cuando importa el instante exacto."
        ]
      }
    ]
  }
);
