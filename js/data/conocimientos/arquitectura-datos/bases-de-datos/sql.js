registrarTema(
  {
    id: "arquitectura-datos",
    nombre: "Arquitectura de Datos",
    icono: "database"
  },
  {
    id: "bases-de-datos",
    nombre: "Bases de Datos"
  },
  {
    id: "introduccion-sql",
    titulo: "Bases de datos y SQL",
    orden: 5,
    descripcion: "Qué es una base de datos, los conceptos que hay detrás (dato, registro, información, sistema de información) y los problemas que resuelve un sistema gestor frente a los archivos tradicionales: redundancia, consistencia, concurrencia, integridad, seguridad e independencia de los datos.",
    secciones: [
      {
        subtitulo: "1. Definiciones y conceptos básicos",
        descripcion: "Antes de hablar de SQL conviene dejar claro el vocabulario. Estos conceptos van de lo más pequeño (un dato suelto) a lo más grande (un sistema completo).",
        tablas: [
          {
            encabezados: ["Concepto", "Definición", "Ejemplo"],
            filas: [
              ["Dato", "Valor o hecho en bruto, sin contexto ni interpretación.", "'25', 'Ana', '2026-12-12'"],
              ["Información", "Datos procesados y puestos en contexto que sirven para tomar decisiones.", "'Ana tiene 25 años y su pedido se entregó el 12 de diciembre'"],
              ["Campo", "Unidad mínima con nombre dentro de un registro; guarda un tipo específico de dato (columna en una tabla).", "nombre, edad, fecha_pedido"],
              ["Registro", "Conjunto de campos relacionados que describen una sola entidad u ocurrencia (fila en una tabla).", "Ana | 25 | 2026-12-12"],
              ["Archivo", "Conjunto de registros del mismo tipo almacenados juntos (en una BD relacional equivale a una tabla).", "El archivo de clientes"],
              ["Banco de datos", "Repositorio general de datos almacenados y organizados que pueden ser consultados por varios usuarios o aplicaciones; puede contener varias bases de datos. El término varía según el autor y a veces se usa como sinónimo de base de datos.", "El almacén central de datos de una empresa"],
              ["Base de datos", "Colección organizada de datos relacionados entre sí, almacenados de forma estructurada para ser consultados, actualizados y administrados de manera eficiente.", "La base de datos de ventas"],
              ["SGBD (DBMS)", "Software que crea, administra y controla el acceso a las bases de datos. Es el intermediario entre los usuarios/aplicaciones y los datos.", "MySQL, PostgreSQL, SQL Server, Oracle"],
              ["Sistema de información", "Conjunto de elementos que trabajan juntos para captar, almacenar, procesar y distribuir información: datos, personas, procesos, software y hardware.", "Un sistema de facturación o un ERP"]
            ]
          }
        ],
        contenidoExtendido: "<p><strong>Idea clave:</strong> los <em>datos</em> son la materia prima; la <em>información</em> es lo que obtienes al procesarlos; la <em>base de datos</em> es donde viven; el <em>SGBD</em> es quien los administra; y el <em>sistema de información</em> es todo el conjunto puesto a trabajar para una organización.</p>"
      },
      {
        subtitulo: "De datos a información: la jerarquía",
        descripcion: "Los conceptos anteriores se anidan unos dentro de otros. Esta es la jerarquía vista como una tabla de clientes.",
        codigo: [
          {
            lenguaje: "text",
            contenido: `Base de datos: ventas
 └── Archivo (tabla): clientes
      ├── Registro (fila): 1 | Ana López   | 25 | ana@correo.com
      ├── Registro (fila): 2 | Luis Pérez  | 31 | luis@correo.com
      └── Campos (columnas): id_cliente | nombre | edad | correo
                              └── Dato: "Ana López" (valor de un campo)`
          }
        ]
      },
      {
        subtitulo: "2. ¿Por qué una base de datos y no archivos sueltos?",
        descripcion: "Antes de las bases de datos, cada aplicación guardaba sus propios archivos (hojas de cálculo, archivos de texto, etc.). Eso generaba una serie de problemas. Un SGBD existe para resolverlos, y las siguientes siete secciones son las características que lo definen."
      },
      {
        subtitulo: "2.1 Redundancia",
        descripcion: "Es la repetición innecesaria del mismo dato en varios lugares. Genera desperdicio de espacio y, sobre todo, anomalías: si el dato cambia, hay que actualizarlo en todas las copias. Una base de datos bien diseñada la minimiza (con normalización) o la controla de forma deliberada (por ejemplo, tablas de reportes o cachés).",
        codigo: [
          {
            lenguaje: "text",
            contenido: `-- CON redundancia (el nombre y teléfono del cliente se repiten)
pedido | cliente | telefono   | producto
101    | Ana     | 442-111-11 | Laptop
102    | Ana     | 442-111-11 | Mouse

-- SIN redundancia (el cliente se guarda una sola vez y se referencia)
clientes: id=1 | Ana | 442-111-11
pedidos:  101 | id_cliente=1 | Laptop
          102 | id_cliente=1 | Mouse`
          }
        ]
      },
      {
        subtitulo: "2.2 Consistencia",
        descripcion: "Garantiza que los datos sean coherentes entre sí y que no se contradigan. Es consecuencia directa de controlar la redundancia: si Ana tiene dos teléfonos distintos en dos tablas, la base es inconsistente. Un SGBD ayuda con reglas, restricciones y transacciones que llevan la base de un estado válido a otro estado válido."
      },
      {
        subtitulo: "2.3 Concurrencia",
        descripcion: "Es la capacidad de que varios usuarios o procesos accedan y modifiquen los datos al mismo tiempo sin interferirse. Sin control, podrían ocurrir problemas como dos personas comprando el último boleto a la vez. El SGBD lo maneja con transacciones, bloqueos (locks) y niveles de aislamiento, apoyándose en las propiedades ACID: Atomicidad, Consistencia, Aislamiento (Isolation) y Durabilidad.",
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- Transferencia: o se hacen las dos operaciones o no se hace ninguna
BEGIN;
  UPDATE cuentas SET saldo = saldo - 500 WHERE id = 1;
  UPDATE cuentas SET saldo = saldo + 500 WHERE id = 2;
COMMIT;   -- si algo falla: ROLLBACK;`
          }
        ]
      },
      {
        subtitulo: "2.4 Integridad",
        descripcion: "Asegura que los datos sean correctos, válidos y completos según reglas definidas. Se implementa con restricciones (constraints) declaradas en la propia base, de modo que no dependan de que cada aplicación las valide.",
        tablas: [
          {
            encabezados: ["Tipo de integridad", "Qué garantiza", "Cómo se implementa"],
            filas: [
              ["De dominio", "El valor es válido para su columna", "Tipo de dato, NOT NULL, CHECK, DEFAULT"],
              ["De entidad", "Cada registro es único e identificable", "PRIMARY KEY, UNIQUE"],
              ["Referencial", "Las relaciones entre tablas son válidas (no hay pedidos de clientes inexistentes)", "FOREIGN KEY"]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `CREATE TABLE pedidos (
  id_pedido  INT PRIMARY KEY,
  id_cliente INT NOT NULL,
  total      DECIMAL(10, 2) CHECK (total >= 0),
  FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente)
);`
          }
        ]
      },
      {
        subtitulo: "2.5 Seguridad",
        descripcion: "Protege los datos contra accesos no autorizados, modificaciones indebidas y pérdida. Incluye autenticación (quién eres), autorización (qué puedes hacer), cifrado, auditoría y respaldos. En SQL, los permisos se administran con GRANT y REVOKE.",
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- El analista solo puede leer la tabla de ventas
GRANT SELECT ON ventas TO analista;

-- Se le quita el permiso
REVOKE SELECT ON ventas FROM analista;`
          }
        ]
      },
      {
        subtitulo: "2.6 Independencia lógica de los datos",
        descripcion: "Es la capacidad de modificar el esquema lógico (agregar una columna, crear una tabla nueva, cambiar relaciones) sin tener que reescribir las aplicaciones que usan la base. Se apoya en mecanismos como las vistas, que ofrecen a cada usuario o aplicación la porción de datos que necesita, aunque la estructura subyacente cambie.",
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- Las aplicaciones consultan la vista, no la tabla real
CREATE VIEW v_clientes_activos AS
SELECT id_cliente, nombre, correo
FROM clientes
WHERE activo = TRUE;`
          }
        ]
      },
      {
        subtitulo: "2.7 Independencia física de los datos",
        descripcion: "Es la capacidad de cambiar cómo y dónde se almacenan físicamente los datos (discos, archivos, índices, particiones, formato de almacenamiento) sin afectar el esquema lógico ni las aplicaciones. Por ejemplo, crear un índice o mover una tabla a otro disco no obliga a modificar ninguna consulta.",
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- Mejora el rendimiento sin cambiar ninguna consulta existente
CREATE INDEX idx_pedidos_cliente ON pedidos (id_cliente);`
          }
        ]
      },
      {
        subtitulo: "Resumen de las características",
        tablas: [
          {
            encabezados: ["Característica", "Problema que resuelve", "Mecanismo típico"],
            filas: [
              ["Redundancia", "Datos repetidos y desperdicio de espacio", "Normalización, llaves foráneas"],
              ["Consistencia", "Datos contradictorios", "Restricciones, transacciones"],
              ["Concurrencia", "Conflictos entre usuarios simultáneos", "Transacciones, locks, ACID"],
              ["Integridad", "Datos inválidos o huérfanos", "PK, FK, CHECK, NOT NULL"],
              ["Seguridad", "Accesos y cambios no autorizados", "Roles, GRANT/REVOKE, cifrado, respaldos"],
              ["Independencia lógica", "Cambios de esquema que rompen aplicaciones", "Vistas, capas de abstracción"],
              ["Independencia física", "Cambios de almacenamiento que rompen aplicaciones", "Índices, particiones, tablespaces"]
            ]
          }
        ]
      },
      {
        subtitulo: "3. ¿Y dónde entra SQL?",
        descripcion: "SQL (Structured Query Language) es el lenguaje estándar para comunicarse con bases de datos relacionales: sirve para definir su estructura, insertar y consultar datos, controlar permisos y manejar transacciones. Se suele dividir en sublenguajes según su función.",
        tablas: [
          {
            encabezados: ["Sublenguaje", "Significado", "Para qué sirve", "Comandos"],
            filas: [
              ["DDL", "Data Definition Language", "Definir la estructura", "CREATE, ALTER, DROP, TRUNCATE"],
              ["DML", "Data Manipulation Language", "Modificar los datos", "INSERT, UPDATE, DELETE"],
              ["DQL", "Data Query Language", "Consultar los datos", "SELECT"],
              ["DCL", "Data Control Language", "Controlar permisos", "GRANT, REVOKE"],
              ["TCL", "Transaction Control Language", "Controlar transacciones", "COMMIT, ROLLBACK, SAVEPOINT"]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `CREATE TABLE clientes (id_cliente INT PRIMARY KEY, nombre VARCHAR(100));  -- DDL
INSERT INTO clientes VALUES (1, 'Ana López');                              -- DML
SELECT nombre FROM clientes WHERE id_cliente = 1;                          -- DQL`
          }
        ]
      }
    ]
  }
);