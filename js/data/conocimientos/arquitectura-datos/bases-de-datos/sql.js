registrarTema(
{
  "id": "arquitectura-datos",
  "nombre": "Arquitectura de Datos",
  "icono": "database"
},
{
  "id": "bases-de-datos",
  "nombre": "Bases de Datos"
},
{
  "id": "sql",
  "titulo": "SQL",
  "orden": 10,
  "descripcion": "Lenguaje estándar para consultar y manipular datos relacionales: SELECT, JOIN, agregaciones y subconsultas.",
  "codigo": [
    {
      "lenguaje": "sql",
      "contenido": "SELECT c.nombre, COUNT(p.id) AS pedidos\nFROM clientes c\nJOIN pedidos p ON p.cliente_id = c.id\nGROUP BY c.nombre\nORDER BY pedidos DESC;"
    }
  ]
}
);
