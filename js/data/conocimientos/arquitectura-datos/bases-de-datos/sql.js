registrarTema(
  {
    id: "arquitectura-datos",
    nombre: "Arquitectura de Datos",
    icono: "database"
  },
  {
    id: "bases-de-datos",
    nombre: "Bases de Datos"
  },
  {
    id: "sql",
    titulo: "SQL",
    orden: 10,
    descripcion: "Lenguaje declarativo estándar para definir, consultar y manipular datos en modelos relacionales sin especificar el algoritmo físico de ejecución.",
    codigo: [
      {
        lenguaje: "sql",
        contenido: `SELECT c.nombre, COUNT(p.id) AS pedidos
FROM clientes c
JOIN pedidos p ON p.cliente_id = c.id
GROUP BY c.nombre
ORDER BY pedidos DESC;`
      }
    ],
    contenidoExtendido: "SQL (Structured Query Language) separa la intención de negocio de la ejecución: tú indicas qué conjuntos relacionar, filtrar y agrupar, y el motor decide cómo resolverlo. Cada sistema gestor añade extensiones y dialectos, pero el núcleo relacional y las cláusulas principales se mantienen.",
    secciones: [
      {
        titulo: "Qué abarca el lenguaje",
        puntos: [
          "Consulta y manipulación (DML): SELECT, INSERT, UPDATE y DELETE para leer o cambiar registros.",
          "Definición de estructura (DDL): CREATE, ALTER y DROP para tablas, llaves y restricciones.",
          "Control de acceso y transacciones (DCL / TCL): permisos y confirmaciones o reversiones (COMMIT / ROLLBACK)."
        ]
      },
      {
        titulo: "Idea clave al leer consultas",
        puntos: [
          "Se escribe en un orden (SELECT, FROM, WHERE...) pero conceptualmente se evalúa desde el origen de datos (FROM/JOIN), filtros y agrupaciones antes de proyectar columnas y ordenar."
        ]
      }
    ]
  }
);