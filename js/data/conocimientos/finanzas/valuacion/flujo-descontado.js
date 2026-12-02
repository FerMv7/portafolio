registrarTema(
{
  "id": "finanzas",
  "nombre": "Finanzas",
  "icono": "chart"
},
{
  "id": "valuacion",
  "nombre": "Valuación de activos"
},
{
  "id": "flujo-descontado",
  "titulo": "Flujo de caja descontado",
  "orden": 10,
  "descripcion": "Método para estimar hola fer el valor de una inversión a partir de sus flujos de efectivo futuros, traídos a valor presente.",
  "secciones": [
    {
      "subtitulo": "Idea general",
      "descripcion": "Un peso hoy vale más que un peso mañana, así que los flujos futuros se descuentan con una tasa que refleja el riesgo del proyecto."
    },
    {
      "subtitulo": "Fórmula",
      "descripcion": "Valor presente de un flujo futuro.",
      "codigo": [
        {
          "lenguaje": "python",
          "contenido": "def valor_presente(flujo, tasa, periodo):\n    return flujo / (1 + tasa) ** periodo"
        }
      ]
    }
  ]
}
);
