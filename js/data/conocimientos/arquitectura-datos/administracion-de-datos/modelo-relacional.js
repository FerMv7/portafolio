registrarTema(
{
  "id": "arquitectura-datos",
  "nombre": "Arquitectura de Datos",
  "icono": "database"
},
{
  "id": "administracion-de-datos",
  "nombre": "Administración de base de datos"
},
{
  "id": "modelo-relacional",
  "titulo": "Modelo Relacional",
  "orden": 10,
  "descripcion": "Fundamentos del modelo relacional: entidades, relaciones, llaves primarias y foráneas, y cómo se traducen en un esquema físico de base de datos.",
  "imagenes": [
    "assets/img/placeholder-diagrama.svg"
  ],
  "enlaces": [
    {
      "texto": "Documentación PostgreSQL",
      "url": "https://www.postgresql.org/docs/"
    }
  ],
  "tablas": [
    {
      "encabezados": [
        "Concepto",
        "Descripción"
      ],
      "filas": [
        [
          "Entidad",
          "Objeto del mundo real representado en una tabla"
        ],
        [
          "Llave primaria",
          "Identificador único de cada registro"
        ],
        [
          "Llave foránea",
          "Referencia a la llave primaria de otra tabla"
        ]
      ]
    }
  ],
  "secciones": [
    {
      "subtitulo": "Llaves y restricciones",
      "descripcion": "Además de primaria y foránea, existen otras restricciones que garantizan la integridad de los datos.",
      "tablas": [
        {
          "encabezados": [
            "Restricción",
            "Qué garantiza"
          ],
          "filas": [
            [
              "UNIQUE",
              "No hay valores repetidos en la columna"
            ],
            [
              "NOT NULL",
              "La columna siempre debe tener un valor"
            ],
            [
              "CHECK",
              "El valor debe cumplir una condición"
            ]
          ]
        }
      ]
    },
    {
      "subtitulo": "Ejemplo en SQL",
      "descripcion": "Cómo se ve una relación uno-a-muchos con llave foránea en PostgreSQL.",
      "codigo": [
        {
          "lenguaje": "sql",
          "contenido": "CREATE TABLE ciudades (\n  id SERIAL PRIMARY KEY,\n  nombre VARCHAR(100)\n);\n\nCREATE TABLE clientes (\n  id SERIAL PRIMARY KEY,\n  nombre VARCHAR(120) NOT NULL,\n  ciudad_id INT REFERENCES ciudades(id)\n);"
        }
      ]
    }
  ]
}
);
