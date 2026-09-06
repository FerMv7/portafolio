registrarTema(
{
  "id": "ciencia-de-datos",
  "nombre": "Ciencia de Datos",
  "icono": "chart"
},
{
  "id": "estadistica",
  "nombre": "Estadística"
},
{
  "id": "medidas-tendencia-central",
  "titulo": "Medidas de tendencia central",
  "orden": 10,
  "descripcion": "Son parámetros estadísticos que representan los centros de un conjunto de datos: sirven para resumir la información y conocer el valor típico o representativo de un grupo. Las tres más conocidas son media, moda y mediana.",
  "secciones": [
    {
      "subtitulo": "Media",
      "descripcion": "El promedio aritmético: la suma de todos los valores dividida entre el número de datos.",
      "codigo": [
        {
          "lenguaje": "python",
          "contenido": "import statistics\n\nnumeros = [10, 20, 30, 40, 50]\nmedia = sum(numeros) / len(numeros)\nprint(media)  # 30.0"
        }
      ]
    },
    {
      "subtitulo": "Moda",
      "descripcion": "El valor que más se repite en el conjunto de datos.",
      "codigo": [
        {
          "lenguaje": "python",
          "contenido": "moda = statistics.mode(numeros)\nprint(moda)"
        }
      ]
    },
    {
      "subtitulo": "Mediana",
      "descripcion": "El valor que queda justo en medio cuando los datos están ordenados.",
      "codigo": [
        {
          "lenguaje": "python",
          "contenido": "mediana = statistics.median(numeros)\nprint(mediana)"
        }
      ]
    }
  ],
  "notebooks": [
    {
      "titulo": "Notebook de práctica",
      "url": "#"
    }
  ]
}
);
