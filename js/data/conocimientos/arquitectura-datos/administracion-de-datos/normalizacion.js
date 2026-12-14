registrarTema(
{
  "id": "arquitectura-datos",
  "nombre": "Arquitectura de Datos",
  "icono": "database"
},
{
  "id": "bases-de-datos-distribuidas",
  "nombre": "Bases de datos distribuidas"
},
{
  "id": "normalizacion",
  "titulo": "Normalización",
  "orden": 30,
  "descripcion": "Formas normales (1FN, 2FN, 3FN) aplicadas para reducir redundancia y garantizar integridad en las bases de datos transaccionales.",
  "codigo": [
    {
      "lenguaje": "sql",
      "contenido": "-- Ejemplo de normalización 3FN\nCREATE TABLE clientes (\n  id SERIAL PRIMARY KEY,\n  nombre VARCHAR(120) NOT NULL,\n  ciudad_id INT REFERENCES ciudades(id)\n);"
    }
  ]
}
);
