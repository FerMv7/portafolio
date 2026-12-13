registrarTema(
{
  "id": "finanzas",
  "nombre": "Finanzas",
  "icono": "chart"
},
{
  "id": "inversiones",
  "nombre": "Inversiones"
},
{
  "id": "cetes",
  "titulo": "Cetes",
  "orden": 10,
  "descripcion": "Los cetes son invesiones de bajo riesgo",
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
