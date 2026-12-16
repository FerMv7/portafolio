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
    id: "fundamentos-fragmentacion-replicacion",
    titulo: "Fundamentos, fragmentación y replicación",
    orden: 10,
    descripcion: "Una base de datos distribuida reparte sus datos entre varios sitios conectados por una red, pero ante el usuario se comporta como una sola. Aquí se ven los objetivos que debe cumplir (las 12 reglas de Date), las dos técnicas para repartir los datos (fragmentación y replicación) y cómo el diccionario de datos sabe dónde está cada cosa.",
    secciones: [
      {
        subtitulo: "1. ¿Qué es una base de datos distribuida?",
        descripcion: "Una base de datos distribuida (BDD) es una colección de datos lógicamente relacionados que físicamente están repartidos en varios nodos o sitios conectados por una red. El sistema que la administra, el D-DBMS (Distributed DBMS), hace que esa distribución sea transparente para el usuario. No es lo mismo que una base centralizada a la que se accede desde lejos, ni que varias bases independientes sin relación entre sí.",
        tablas: [
          {
            encabezados: ["Característica", "Centralizada", "Distribuida"],
            filas: [
              ["Ubicación de los datos", "Un solo sitio", "Varios sitios conectados por red"],
              ["Disponibilidad", "Si cae el servidor, cae todo", "Puede seguir operando si cae un nodo"],
              ["Rendimiento", "Todos acceden al mismo servidor", "Los datos pueden estar cerca de quien los usa"],
              ["Complejidad", "Menor", "Mayor: red, consistencia, transacciones, consultas"],
              ["Escalabilidad", "Principalmente vertical (máquina más grande)", "Principalmente horizontal (más nodos)"]
            ]
          }
        ],
        contenidoExtendido: "<p><strong>Motivos para distribuir:</strong> organizaciones con varias sedes, necesidad de alta disponibilidad, volumen de datos que excede un solo servidor y cercanía de los datos a los usuarios para reducir latencia.</p>"
      },
      {
        subtitulo: "2. Las 12 reglas de Chris J. Date para un D-DBMS",
        descripcion: "Chris J. Date, colaborador de Codd, propuso en 1987 doce objetivos que debería cumplir un sistema distribuido ideal, además de un principio fundamental (regla 0): para el usuario, un sistema distribuido debe parecer exactamente un sistema no distribuido. Como en las reglas de Codd, ningún producto las cumple todas al cien por ciento; sirven como guía de diseño.",
        tablas: [
          {
            encabezados: ["N.º", "Regla", "Idea"],
            filas: [
              ["0", "Principio fundamental", "Para el usuario, el sistema distribuido debe verse como uno no distribuido."],
              ["1", "Autonomía local", "Cada sitio administra sus propios datos y puede operar de manera independiente."],
              ["2", "Sin dependencia de un sitio central", "Ningún nodo es indispensable; no hay un único punto de falla."],
              ["3", "Operación continua", "Agregar o quitar nodos, o hacer mantenimiento, no debería detener el sistema."],
              ["4", "Independencia de ubicación", "El usuario no necesita saber en qué sitio está físicamente el dato."],
              ["5", "Independencia de fragmentación", "Los datos pueden dividirse en fragmentos sin que el usuario lo note."],
              ["6", "Independencia de replicación", "Los datos pueden tener copias en varios sitios de forma transparente."],
              ["7", "Procesamiento distribuido de consultas", "El sistema optimiza consultas que involucran varios sitios."],
              ["8", "Administración de transacciones distribuidas", "Las transacciones que tocan varios nodos conservan sus propiedades ACID."],
              ["9", "Independencia del hardware", "Funciona sobre equipos de distintos fabricantes."],
              ["10", "Independencia del sistema operativo", "Funciona sobre distintos sistemas operativos."],
              ["11", "Independencia de la red", "Funciona sobre diferentes redes y protocolos."],
              ["12", "Independencia del DBMS", "Los nodos pueden usar distintos gestores de bases de datos (base de lo heterogéneo)."]
            ]
          }
        ],
        contenidoExtendido: "<p><strong>Tip para repasar:</strong> las reglas 1 a 3 hablan de <em>autonomía y continuidad</em>; las 4 a 6, de <em>transparencia</em>; la 7 y la 8, de <em>consultas y transacciones</em>; y de la 9 a la 12, de <em>independencia de la plataforma</em>.</p>"
      },
      {
        subtitulo: "3. Fragmentación: idea general",
        descripcion: "Fragmentar es dividir una relación (tabla) en partes llamadas fragmentos, que se guardan en distintos sitios. El objetivo es que cada nodo conserve los datos que más usa, mejorando el rendimiento y el paralelismo. Para que la fragmentación sea correcta debe cumplir tres reglas.",
        tablas: [
          {
            encabezados: ["Regla de corrección", "Significado"],
            filas: [
              ["Completitud", "Todo dato de la tabla original debe estar en al menos un fragmento; no se pierde información."],
              ["Reconstrucción", "Debe poder reconstruirse la tabla original a partir de los fragmentos (con UNION o JOIN)."],
              ["Disjunción", "Un dato no debe estar en más de un fragmento (salvo las llaves en la fragmentación vertical, necesarias para reconstruir)."]
            ]
          }
        ],
        contenidoExtendido: "<p><strong>No confundir:</strong> la <em>fragmentación</em> es el concepto lógico de dividir los datos entre sitios; el <em>particionamiento</em> de un motor como PostgreSQL suele dividir una tabla dentro de un mismo servidor; y el <em>sharding</em> es la fragmentación horizontal aplicada entre servidores, muy común en sistemas NoSQL y de gran escala.</p>"
      },
      {
        subtitulo: "3.1 Fragmentación horizontal",
        descripcion: "Divide la tabla por filas: cada fragmento contiene un subconjunto de tuplas con todas las columnas. Se define con una selección (σ) sobre una condición, por ejemplo la región o el rango de fechas, y la tabla se reconstruye con una unión (UNION) de los fragmentos.",
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- Tabla original: clientes(id_cliente, nombre, correo, region)

-- Nodo Norte: clientes_norte  = σ region = 'Norte' (clientes)
CREATE TABLE clientes_norte AS SELECT * FROM clientes WHERE region = 'Norte';

-- Nodo Sur:   clientes_sur    = σ region = 'Sur' (clientes)
CREATE TABLE clientes_sur   AS SELECT * FROM clientes WHERE region = 'Sur';

-- Reconstrucción: unión de los fragmentos
CREATE VIEW clientes AS
  SELECT * FROM clientes_norte
  UNION ALL
  SELECT * FROM clientes_sur;`
          }
        ]
      },
      {
        subtitulo: "3.2 Fragmentación vertical",
        descripcion: "Divide la tabla por columnas: cada fragmento contiene solo algunos atributos, pero todas las filas. Se define con una proyección (π) y todos los fragmentos deben incluir la llave primaria para poder reconstruir la tabla con un JOIN. Es útil cuando distintas áreas usan columnas distintas, o para aislar columnas sensibles o muy pesadas.",
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- Tabla original: empleados(id_empleado, nombre, puesto, salario, foto)

-- Fragmento para Recursos Humanos: π id_empleado, nombre, puesto, salario
CREATE TABLE empleados_rh (
  id_empleado INT PRIMARY KEY, nombre VARCHAR(100), puesto VARCHAR(60), salario DECIMAL(10,2)
);

-- Fragmento para el sitio web: π id_empleado, foto
CREATE TABLE empleados_web (
  id_empleado INT PRIMARY KEY, foto BYTEA
);

-- Reconstrucción: JOIN por la llave primaria
SELECT r.*, w.foto
FROM empleados_rh r
JOIN empleados_web w USING (id_empleado);`
          }
        ]
      },
      {
        subtitulo: "3.3 Fragmentación mixta",
        descripcion: "Combina las dos anteriores: primero se divide por columnas y luego por filas, o al revés. Es la opción más flexible, pero también la más compleja de diseñar y de reconstruir. Se reconstruye aplicando, en orden inverso, los JOIN y UNION correspondientes.",
        tablas: [
          {
            encabezados: ["Tipo", "Divide por", "Operador de definición", "Reconstrucción", "Cuándo conviene"],
            filas: [
              ["Horizontal", "Filas", "Selección (σ)", "UNION", "Los usuarios de cada sede consultan sobre todo sus propios datos."],
              ["Vertical", "Columnas", "Proyección (π)", "JOIN por la llave primaria", "Cada área usa conjuntos distintos de atributos."],
              ["Mixta", "Filas y columnas", "σ y π combinadas", "UNION y JOIN", "Se necesitan ambas separaciones a la vez."]
            ]
          }
        ]
      },
      {
        subtitulo: "4. Replicación",
        descripcion: "Replicar es mantener copias idénticas del mismo dato (o fragmento) en varios sitios. Mientras la fragmentación reparte, la replicación duplica. Puede replicarse toda la base (replicación total), solo algunas tablas o fragmentos (replicación parcial) o nada (sin replicación).",
        tablas: [
          {
            encabezados: ["Uso", "Beneficio"],
            filas: [
              ["Disponibilidad y tolerancia a fallos", "Si un nodo cae, otro con una copia puede atender."],
              ["Mejor rendimiento de lectura", "Las consultas se atienden desde la copia más cercana o menos saturada."],
              ["Escalabilidad de lecturas", "Se reparte la carga de lectura entre varias réplicas."],
              ["Recuperación ante desastres", "Copia en otra ubicación geográfica."],
              ["Analítica y reportes", "Se consulta una réplica para no afectar al sistema transaccional."],
              ["Menor latencia", "Los usuarios leen datos ubicados en su región."]
            ]
          }
        ],
        contenidoExtendido: "<p><strong>El costo:</strong> cada escritura debe propagarse a todas las copias, lo que añade tráfico de red y el riesgo de que las copias queden momentáneamente distintas.</p>"
      },
      {
        subtitulo: "4.1 Tipos de replicación",
        descripcion: "Las estrategias se clasifican según cuándo se propagan los cambios, quién puede escribir y qué se copia.",
        tablas: [
          {
            encabezados: ["Criterio", "Tipo", "Descripción", "Ventaja / riesgo"],
            filas: [
              ["Cuándo", "Síncrona", "La escritura se confirma solo cuando todas las copias la aplicaron.", "Consistencia fuerte, pero más latencia y menos disponibilidad."],
              ["Cuándo", "Asíncrona", "Se confirma en el nodo origen y los cambios se envían después.", "Rápida, pero las réplicas pueden ir con retraso (consistencia eventual)."],
              ["Quién escribe", "Maestro–esclavo (primario–réplica)", "Un solo nodo acepta escrituras; los demás solo leen.", "Simple y sin conflictos; el primario es un cuello de botella."],
              ["Quién escribe", "Multimaestro (peer-to-peer)", "Varios nodos aceptan escrituras y se sincronizan entre sí.", "Alta disponibilidad de escritura, pero exige resolver conflictos."],
              ["Qué se copia", "Instantánea (snapshot)", "Copia completa periódica del dato.", "Sencilla; los datos pueden estar desactualizados entre copias."],
              ["Qué se copia", "Transaccional / por log", "Se envían los cambios continuamente a partir del registro de transacciones.", "Casi en tiempo real, con menor volumen que copiar todo."],
              ["Qué se copia", "Física vs lógica", "Física: copia de bloques o del log tal cual. Lógica: se replican filas o tablas específicas.", "La lógica permite replicar solo parte y entre versiones o motores distintos."]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- PostgreSQL: replicación lógica (publicador → suscriptor)
-- En el nodo origen:
CREATE PUBLICATION pub_clientes FOR TABLE clientes;

-- En el nodo destino:
CREATE SUBSCRIPTION sub_clientes
  CONNECTION 'host=nodo-origen dbname=ventas user=replicador password=********'
  PUBLICATION pub_clientes;`
          }
        ],
        contenidoExtendido: "<p><strong>Relación con el teorema CAP:</strong> ante una partición de red hay que elegir entre consistencia y disponibilidad. La replicación síncrona prioriza la consistencia; la asíncrona, la disponibilidad.</p>"
      },
      {
        subtitulo: "5. Diccionario de datos de una base de datos distribuida",
        descripcion: "En una BDD el diccionario (catálogo) debe guardar, además de las tablas y columnas, información de distribución: en qué nodos están los fragmentos, dónde hay réplicas y cómo se reconstruye cada tabla. Esto permite al D-DBMS resolver las consultas sin que el usuario indique la ubicación. Puede organizarse de varias formas: centralizado en un sitio (simple, pero punto único de falla), replicado completo en todos los nodos (rápido de consultar, costoso de mantener), o dividido en catálogos locales más uno global.",
        tablas: [
          {
            encabezados: ["Objeto", "Definición", "Cómo se accede"],
            filas: [
              ["Objeto local", "Tabla, vista, índice o procedimiento que reside en el sitio donde está conectado el usuario.", "Por su nombre directo: SELECT * FROM clientes"],
              ["Objeto remoto", "Objeto que reside en otro nodo de la red.", "Con un enlace o nombre calificado: SELECT * FROM clientes@nodo_norte"]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- Oracle: enlace a la base remota (database link)
CREATE DATABASE LINK nodo_norte
  CONNECT TO usuario_remoto IDENTIFIED BY ********
  USING 'norte_tns';

SELECT * FROM clientes@nodo_norte;               -- objeto remoto

-- Transparencia de ubicación: un sinónimo oculta el enlace
CREATE SYNONYM clientes_norte FOR clientes@nodo_norte;
SELECT * FROM clientes_norte;                    -- el usuario no ve dónde está

-- SQL Server: servidor vinculado (linked server)
SELECT * FROM SERVIDOR_NORTE.ventas.dbo.clientes;`
          }
        ],
        contenidoExtendido: "<p><strong>Idea clave:</strong> cuanta más información de ubicación se guarde en el catálogo, más transparencia tiene el sistema (reglas 4, 5 y 6 de Date). Si el usuario debe escribir el nombre del nodo en cada consulta, la transparencia es menor.</p>"
      }
    ]
  }
);