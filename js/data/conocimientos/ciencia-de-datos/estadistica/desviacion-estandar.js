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
  "id": "medidas-dispersion",
  "titulo": "Medidas de dispersión",
  "orden": 20,
  "descripcion": "Son medidas estadísticas que describen qué tan dispersos o separados están los datos respecto a un valor central. Permiten conocer la variabilidad de un conjunto de datos. Entre las principales se encuentran el rango, la varianza, la desviación estándar y la covarianza.",
  "secciones": [
    {
      "subtitulo": "Rango",
      "descripcion": "Es la diferencia entre el valor máximo y el valor mínimo de un conjunto de datos. Representa la amplitud total de los datos.",
      "codigo": [
        {
          "lenguaje": "python",
          "contenido": "numeros = [10, 20, 30, 40, 50]\n\nrango = max(numeros) - min(numeros)\nprint(rango)  # 40"
        }
      ]
    },
    {
      "subtitulo": "Varianza",
      "descripcion": "Mide la dispersión de los datos respecto a la media, calculando el promedio de las desviaciones al cuadrado. Para una población se divide entre N y para una muestra entre n - 1.",
      "codigo": [
        {
          "lenguaje": "python",
          "contenido": "import statistics\n\nnumeros = [10, 20, 30, 40, 50]\n\nvarianza_poblacional = statistics.pvariance(numeros)\nvarianza_muestral = statistics.variance(numeros)\n\nprint(varianza_poblacional)  # 200.0\nprint(varianza_muestral)     # 250.0"
        }
      ]
    },
    {
      "subtitulo": "Desviación estándar",
      "descripcion": "Es la raíz cuadrada de la varianza. Indica qué tan dispersos están los datos respecto a la media y se expresa en las mismas unidades que los datos originales.",
      "codigo": [
        {
          "lenguaje": "python",
          "contenido": "import statistics\n\nnumeros = [10, 20, 30, 40, 50]\n\ndesviacion_poblacional = statistics.pstdev(numeros)\ndesviacion_muestral = statistics.stdev(numeros)\n\nprint(round(desviacion_poblacional, 2))  # 14.14\nprint(round(desviacion_muestral, 2))      # 15.81"
        }
      ]
    },
  ],
  "notebooks": [
    {
      "titulo": "Notebook de práctica",
      "url": "#"
    }
  ]
}
);