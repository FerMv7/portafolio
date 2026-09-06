registrarTema(
{
  "id": "ciencia-de-datos",
  "nombre": "Ciencia de Datos",
  "icono": "chart"
},
{
  "id": "simulacion-estocastica",
  "nombre": "Simulación Estocástica"
},
{
  "id": "monte-carlo",
  "titulo": "Simulación Monte Carlo",
  "orden": 20,
  "descripcion": "Técnica de simulación basada en muestreo aleatorio repetido para estimar resultados de procesos con incertidumbre.",
  "codigo": [
    {
      "lenguaje": "python",
      "contenido": "import numpy as np\n\nnp.random.seed(0)\nsimulaciones = np.random.normal(0, 1, size=10000)\nprint(simulaciones.mean())"
    }
  ]
}
);
