registrarTema(
  {
    id: "arquitectura-datos",
    nombre: "Arquitectura de Datos",
    icono: "database"
  },
  {
    id: "bases-de-datos-distribuidas",
    nombre: "Bases de Datos Distribuidas"
  },
  {
    id: "transacciones-consultas-distribuidas",
    titulo: "Transacciones y consultas distribuidas",
    orden: 20,
    descripcion: "Cómo se mantiene la consistencia cuando una misma transacción toca datos en varios nodos (protocolos de compromiso, control de concurrencia) y cómo se ejecutan y optimizan las consultas que necesitan información de varios sitios.",
    secciones: [
      {
        subtitulo: "1. Modelos de transacciones distribuidas",
        descripcion: "Una transacción distribuida es una unidad de trabajo que lee o modifica datos en dos o más nodos, y que debe seguir cumpliendo las propiedades ACID (atomicidad, consistencia, aislamiento y durabilidad) como si fuera una sola. Para lograrlo, se organiza con un coordinador (el nodo que inició la transacción y decide su resultado) y varios participantes (los nodos que ejecutan sus partes).",
        tablas: [
          {
            encabezados: ["Modelo", "Descripción"],
            filas: [
              ["Coordinador–participantes", "Un nodo coordina; los demás ejecutan sus subtransacciones y obedecen la decisión final de confirmar o deshacer."],
              ["Transacción plana", "Todas las operaciones forman una sola unidad: o se confirma todo o se deshace todo."],
              ["Transacción anidada", "Se divide en subtransacciones; cada una puede confirmarse o fallar por separado sin tumbar necesariamente a la transacción padre."],
              ["Modelo X/Open DTP", "Estándar con tres roles: programa de aplicación (AP), administrador de recursos (RM, por ejemplo una base de datos) y administrador de transacciones (TM) que coordina el compromiso entre varios RM."]
            ]
          }
        ]
      },
      {
        subtitulo: "2. Control de transacciones: locales, remotas y distribuidas",
        descripcion: "Se clasifican según los sitios que toca la transacción, porque eso determina qué tan complejo es confirmarla.",
        tablas: [
          {
            encabezados: ["Tipo", "Qué toca", "Cómo se confirma"],
            filas: [
              ["Transacción local", "Solo datos del nodo donde se ejecuta.", "Compromiso normal del motor, con su propio registro de transacciones (log)."],
              ["Transacción remota", "Datos de un solo nodo remoto (todas las sentencias apuntan al mismo sitio).", "El nodo remoto la gestiona como local; no requiere coordinación entre varios sitios."],
              ["Transacción distribuida", "Datos de dos o más nodos.", "Requiere un protocolo de compromiso (2PC o 3PC) para que todos confirmen o todos deshagan."]
            ]
          }
        ],
        contenidoExtendido: "<p><strong>Nota:</strong> esta clasificación (local, remota, distribuida) es la que usan manuales como el de Oracle; otros autores llaman «remota» a toda transacción que involucra otros sitios. Confirma cuál usa tu material.</p>"
      },
      {
        subtitulo: "3. Protocolos de compromiso: dos fases (2PC)",
        descripcion: "El compromiso en dos fases (Two-Phase Commit, C2F) garantiza que todos los nodos tomen la misma decisión. Fase 1 (votación): el coordinador pregunta a cada participante si puede confirmar (PREPARE); cada uno guarda su estado en el log y responde sí o no. Fase 2 (decisión): si todos votaron sí, el coordinador ordena COMMIT; si alguno votó no o no respondió, ordena ROLLBACK. Su debilidad es el bloqueo: si el coordinador falla después de la votación, los participantes que votaron sí quedan en espera reteniendo bloqueos hasta que se recupere.",
        codigo: [
          {
            lenguaje: "text",
            contenido: `Coordinador            Participante A         Participante B
    |--- PREPARE ------->|                      |       FASE 1: votación
    |--- PREPARE ------------------------------>|
    |<-- VOTO: SÍ -------|                      |
    |<-- VOTO: SÍ ------------------------------|
    |  (todos dijeron sí → decide COMMIT)
    |--- COMMIT -------->|                      |       FASE 2: decisión
    |--- COMMIT ------------------------------->|
    |<-- ACK ------------|                      |
    |<-- ACK -------------------------------------|

Si cualquiera vota NO (o no responde) → el coordinador envía ROLLBACK a todos.`
          },
          {
            lenguaje: "sql",
            contenido: `-- PostgreSQL permite ver el 2PC a mano (requiere max_prepared_transactions > 0)
BEGIN;
  UPDATE cuentas SET saldo = saldo - 500 WHERE id = 1;
PREPARE TRANSACTION 'tx_transferencia_001';   -- fase 1: queda "preparada"

COMMIT PREPARED 'tx_transferencia_001';       -- fase 2 (o ROLLBACK PREPARED ...)`
          }
        ]
      },
      {
        subtitulo: "3.1 Dos fases frente a tres fases (3PC)",
        descripcion: "El compromiso en tres fases (C3F) añade una fase intermedia de pre-commit entre la votación y el compromiso final: CanCommit (¿puedes?), PreCommit (prepárate, todos dijeron sí) y DoCommit (confirma). Con ello, los participantes saben que todos ya están listos antes de confirmar, y si el coordinador cae pueden decidir entre ellos sin quedar bloqueados. A cambio, requiere más mensajes y más latencia, y no resuelve del todo las particiones de red, por eso en la práctica casi siempre se usa 2PC.",
        tablas: [
          {
            encabezados: ["Aspecto", "2PC", "3PC"],
            filas: [
              ["Fases", "2: votación y decisión", "3: consulta, pre-compromiso y compromiso"],
              ["Mensajes", "Menos", "Más"],
              ["Bloqueo si cae el coordinador", "Sí, los participantes preparados quedan en espera", "Se reduce: pueden terminar la transacción sin esperar"],
              ["Particiones de red", "Puede bloquear", "Puede llegar a decisiones inconsistentes"],
              ["Uso real", "Muy extendido (XA, bases de datos comerciales)", "Poco usado; más académico"]
            ]
          }
        ]
      },
      {
        subtitulo: "4. Las sentencias SQL en una base de datos distribuida",
        descripcion: "Las mismas categorías de SQL aplican, con particularidades cuando hay varios nodos.",
        tablas: [
          {
            encabezados: ["Tipo", "Sentencias", "Particularidad en BDD"],
            filas: [
              ["DDL", "CREATE, ALTER, DROP", "Cambian la estructura, por lo que deben reflejarse en el catálogo (local y global) y, si hay fragmentos o réplicas, aplicarse en cada nodo. Muchos motores confirman automáticamente el DDL, así que no siempre es transaccional."],
              ["DML", "INSERT, UPDATE, DELETE, SELECT", "Pueden acceder a objetos remotos (tabla@enlace) y mezclar datos de varios nodos en una misma sentencia o transacción. El D-DBMS decide a qué fragmento o réplica dirigirlas."],
              ["DTL", "COMMIT, ROLLBACK, SAVEPOINT", "Data Transaction Language (llamado TCL en otros textos). En una transacción distribuida, el COMMIT dispara el protocolo de compromiso (2PC) entre todos los nodos."]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- Oracle: una transacción distribuida con enlaces a dos nodos
INSERT INTO pedidos@nodo_norte  (id_pedido, id_cliente, total) VALUES (501, 7, 1200);
UPDATE inventario@nodo_sur      SET existencias = existencias - 1 WHERE id_producto = 33;

COMMIT;   -- el motor coordina el 2PC entre ambos nodos automáticamente`
          }
        ]
      },
      {
        subtitulo: "5. Control de concurrencia y propagación de una transacción",
        descripcion: "Cuando varias transacciones corren a la vez en varios nodos, hay que evitar que se interfieran. El objetivo es la serializabilidad global: el resultado debe ser equivalente a ejecutarlas una por una. La transacción se propaga así: el coordinador envía cada operación al nodo que tiene el dato, cada participante aplica su control de concurrencia local, y al final el protocolo de compromiso decide el resultado para todos.",
        tablas: [
          {
            encabezados: ["Técnica", "Idea", "Observaciones"],
            filas: [
              ["Bloqueo en dos fases distribuido (2PL)", "Se piden bloqueos antes de operar y se liberan al final; pueden administrarse en un gestor central, en la copia primaria o de forma distribuida.", "Lo más usado; puede causar bloqueos mutuos (deadlocks)."],
              ["Marcas de tiempo (timestamps)", "Cada transacción recibe una marca y las operaciones se ordenan por ella.", "Sin bloqueos, pero requiere relojes bien sincronizados y puede abortar muchas transacciones."],
              ["MVCC (multiversión)", "Se guardan varias versiones del dato; los lectores no bloquean a los escritores.", "Usado en PostgreSQL, Oracle y otros."],
              ["Concurrencia optimista", "Se ejecuta sin bloquear y se valida al final si hubo conflicto.", "Conviene cuando los conflictos son raros."]
            ]
          }
        ],
        contenidoExtendido: "<p><strong>Deadlock distribuido:</strong> puede ocurrir un ciclo de espera entre transacciones de distintos nodos que ningún nodo ve por sí solo. Se detecta construyendo un grafo de espera global, o se evita con tiempos máximos de espera (timeouts).</p>"
      },
      {
        subtitulo: "6. Procesamiento distribuido de consultas",
        descripcion: "Procesar una consulta distribuida consiste en transformar una sentencia SQL en un plan que se ejecuta en varios nodos y luego se combina. En una red, el costo dominante suele ser el de comunicación (transferir datos), más que el de CPU o de disco.",
        tablas: [
          {
            encabezados: ["Etapa", "Qué ocurre"],
            filas: [
              ["1. Análisis y descomposición", "Se valida la consulta y se traduce a álgebra relacional."],
              ["2. Localización de datos", "Con el catálogo, se reemplazan las tablas globales por sus fragmentos y se descartan los fragmentos que no hacen falta (por ejemplo, si piden region = 'Norte', solo se usa el nodo Norte)."],
              ["3. Optimización global", "Se elige el orden de operaciones y en qué sitio se ejecuta cada una, minimizando el costo total."],
              ["4. Ejecución local", "Cada nodo ejecuta su parte con su propio optimizador."],
              ["5. Ensamblado", "Se envían los resultados parciales al nodo que los combina y entrega el resultado final."]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "text",
            contenido: `Consulta global:  SELECT nombre FROM clientes WHERE region = 'Norte';

Tras localizar fragmentos (clientes = clientes_norte ∪ clientes_sur):
  → clientes_sur NO puede contener region = 'Norte'   (se descarta)
  → solo se ejecuta en el nodo Norte:  SELECT nombre FROM clientes_norte;`
          }
        ]
      },
      {
        subtitulo: "7. Optimización de consultas distribuidas",
        descripcion: "El optimizador compara planes posibles estimando su costo con estadísticas de los datos (tamaño de tablas, selectividad, velocidad de la red). La meta es mover la menor cantidad de datos posible entre nodos.",
        tablas: [
          {
            encabezados: ["Estrategia", "Descripción"],
            filas: [
              ["Empujar filtros y proyecciones al nodo remoto", "Filtrar y elegir columnas allá, antes de transferir, para enviar menos datos."],
              ["Mover la tabla pequeña", "En un join entre una tabla grande y una pequeña de sitios distintos, se envía la pequeña."],
              ["Semijoin", "Se envían solo las llaves de un lado para filtrar el otro y transferir únicamente las filas que sí coinciden."],
              ["Leer de la réplica más cercana", "Si hay copias, se elige la que reduce el costo de comunicación."],
              ["Paralelismo entre nodos", "Cada nodo procesa su fragmento a la vez y se combinan los resultados."],
              ["Estadísticas actualizadas", "Sin ellas, el optimizador estima mal y elige planes pobres (ANALYZE en PostgreSQL)."]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- PostgreSQL con tabla foránea (postgres_fdw): ver qué parte se envía al nodo remoto
EXPLAIN VERBOSE
SELECT nombre FROM clientes_norte_remota WHERE region = 'Norte' AND activo = TRUE;
-- En el plan aparece "Remote SQL: SELECT ... WHERE ..." → el filtro viajó al remoto

-- Idea de un semijoin: primero enviar solo las llaves
SELECT p.*
FROM pedidos p
WHERE p.id_cliente IN (SELECT id_cliente FROM clientes_remotos WHERE ciudad = 'Querétaro');`
          }
        ],
        contenidoExtendido: "<p><strong>Para recordar:</strong> en una base de datos local se optimiza sobre todo el acceso a disco; en una distribuida, sobre todo la cantidad de datos que viajan por la red.</p>"
      }
    ]
  }
);