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
    id: "heterogeneas-federadas-interoperabilidad",
    titulo: "Bases de datos heterogéneas, federadas e interoperabilidad",
    orden: 30,
    descripcion: "En la vida real los datos viven en sistemas distintos: Oracle, SQL Server, PostgreSQL, MongoDB, archivos... Aquí se ve cómo se combinan sistemas diferentes en una vista común (bases heterogéneas y federadas) y qué herramientas lo hacen posible: gateways, ODBC y plugins o extensiones.",
    secciones: [
      {
        subtitulo: "1. Bases de datos homogéneas y heterogéneas",
        descripcion: "En un sistema homogéneo todos los nodos usan el mismo DBMS, esquema y modelo de datos, por lo que integrarlos es relativamente sencillo. En uno heterogéneo, los nodos difieren en algo: el motor, el modelo de datos, el dialecto SQL, el esquema o el significado de los datos. La regla 12 de Date (independencia del DBMS) apunta a este escenario.",
        tablas: [
          {
            encabezados: ["Tipo de heterogeneidad", "Ejemplo"],
            filas: [
              ["De sistema (DBMS)", "Un nodo en Oracle y otro en PostgreSQL."],
              ["De modelo de datos", "Una base relacional frente a una de documentos (MongoDB) o a archivos CSV."],
              ["De lenguaje y tipos", "Distintos dialectos SQL y tipos de datos equivalentes pero no idénticos (NUMBER vs DECIMAL)."],
              ["De esquema", "Una base guarda el nombre en una columna y otra en dos (nombre y apellido)."],
              ["Semántica", "El mismo nombre significa cosas distintas: «venta» con o sin IVA."]
            ]
          }
        ],
        contenidoExtendido: "<p><strong>La parte difícil</strong> suele ser la heterogeneidad semántica: ninguna herramienta técnica decide por sí sola que dos campos significan lo mismo; eso requiere acuerdos y un diccionario de datos compartido.</p>"
      },
      {
        subtitulo: "2. Bases de datos federadas",
        descripcion: "Un sistema de bases de datos federado integra varias bases autónomas, posiblemente heterogéneas, bajo un esquema común, sin copiar los datos a un lugar central: cada base conserva su autonomía y sigue funcionando por su cuenta. El usuario consulta una vista unificada y el sistema traduce y reparte la consulta a cada fuente. Una arquitectura clásica (Sheth y Larson) lo describe en capas: esquemas locales, esquemas de componente (traducidos a un modelo común), esquemas de exportación (lo que cada base decide compartir), esquema federado (la integración) y esquemas externos (lo que ve cada usuario).",
        tablas: [
          {
            encabezados: ["Concepto", "Descripción"],
            filas: [
              ["Autonomía", "Cada base conserva su control: diseño, operación y decisión de qué comparte."],
              ["Esquema federado", "Vista integrada que combina los datos compartidos por todas las bases."],
              ["Wrapper (adaptador)", "Componente que traduce entre el modelo y lenguaje de una fuente y el modelo común."],
              ["Mediador", "Recibe la consulta federada, la descompone y reparte a los wrappers, y combina los resultados."],
              ["Acoplamiento fuerte", "Existe un esquema federado global y administrado centralmente."],
              ["Acoplamiento débil", "Cada usuario define cómo combinar las fuentes que necesita (multibase de datos)."]
            ]
          },
          {
            encabezados: ["", "Distribuida (clásica)", "Federada"],
            filas: [
              ["Origen", "Se diseña como un solo sistema repartido en nodos", "Se integra a partir de bases que ya existían"],
              ["Autonomía local", "Limitada", "Alta"],
              ["Heterogeneidad", "Normalmente homogénea", "Frecuentemente heterogénea"],
              ["Datos", "Repartidos o replicados por diseño", "Se quedan en su fuente; se consultan en el momento"]
            ]
          }
        ],
        contenidoExtendido: "<p><strong>Hoy:</strong> la idea de federar vive en las herramientas de <em>virtualización de datos</em> y motores de consulta federada como Trino o Presto, que consultan muchas fuentes con SQL sin moverlas. La alternativa es el enfoque de <em>ETL</em>, que copia los datos a un almacén central (bodega de datos).</p>"
      },
      {
        subtitulo: "3. Interoperabilidad",
        descripcion: "La interoperabilidad es la capacidad de que sistemas distintos intercambien datos y los entiendan sin necesidad de reescribirlos. Para bases de datos se resuelve con capas de software intermedias que ocultan las diferencias de protocolo, de lenguaje y de formato. Los tres mecanismos más comunes son los gateways, ODBC (y sus equivalentes) y los plugins o extensiones.",
        tablas: [
          {
            encabezados: ["Mecanismo", "Qué es", "Dónde encaja"],
            filas: [
              ["Gateway", "Servidor intermedio que traduce protocolos y SQL entre dos sistemas.", "Conectar un motor con otro desde el propio servidor de base de datos."],
              ["ODBC / JDBC", "API estándar para que una aplicación hable con cualquier base mediante un controlador (driver).", "Conectar aplicaciones, herramientas de BI y lenguajes con distintas bases."],
              ["Plugin / extensión", "Módulo que agrega al motor la capacidad de leer fuentes externas como si fueran tablas.", "Hacer consultas federadas dentro del mismo motor."]
            ]
          }
        ]
      },
      {
        subtitulo: "3.1 Gateways",
        descripcion: "Un gateway (pasarela) es un software que se coloca entre un DBMS y otro sistema, traduciendo las consultas del dialecto de uno al del otro y convirtiendo los tipos de datos y los resultados. Así un usuario de Oracle puede consultar una base de SQL Server como si fuera un objeto remoto más. Ejemplos son los Oracle Database Gateways y los servidores de federación de IBM. Ventaja: transparencia para el usuario; desventaja: suele ser un producto específico, con costo de licencia y con limitaciones de rendimiento y de funciones soportadas.",
        codigo: [
          {
            lenguaje: "text",
            contenido: `Usuario / aplicación
        │  SQL del motor A (por ejemplo Oracle)
        ▼
   [ Motor A ] ──► [ GATEWAY ] ──► traduce SQL, tipos y protocolo ──► [ Motor B (SQL Server) ]
        ▲                                                                   │
        └────────────── resultados convertidos al formato de A ◄────────────┘`
          }
        ]
      },
      {
        subtitulo: "3.2 ODBC",
        descripcion: "ODBC (Open Database Connectivity) es una API estándar, introducida a principios de los años noventa, que permite que una aplicación acceda a cualquier base de datos que tenga un controlador ODBC, sin conocer los detalles de cada motor. La aplicación habla con el Administrador de controladores (Driver Manager), que carga el controlador (driver) adecuado, y este se comunica con el DBMS. La fuente de datos se configura con un DSN (Data Source Name). Su equivalente en Java es JDBC, y existen otros como OLE DB y ADO.NET.",
        codigo: [
          {
            lenguaje: "text",
            contenido: `Aplicación ──► Administrador de controladores ODBC ──► Driver (SQL Server / PostgreSQL / Oracle ...) ──► Base de datos`
          },
          {
            lenguaje: "python",
            contenido: `import pyodbc

# Se conecta por un DSN ya configurado (o con una cadena de conexión completa)
conexion = pyodbc.connect("DSN=ventas_sqlserver;UID=analista;PWD=********")
cursor = conexion.cursor()

cursor.execute("SELECT TOP 5 nombre, ciudad FROM clientes")
for fila in cursor.fetchall():
    print(fila.nombre, fila.ciudad)

conexion.close()`
          }
        ],
        contenidoExtendido: "<p><strong>Ventaja:</strong> el mismo código funciona con distintas bases cambiando solo el controlador y la cadena de conexión. <strong>Límite:</strong> ODBC estandariza el acceso, pero no elimina las diferencias de dialecto SQL entre motores.</p>"
      },
      {
        subtitulo: "3.3 Plugins y extensiones",
        descripcion: "Muchos motores permiten agregar módulos que los conectan con fuentes externas y las exponen como tablas. En PostgreSQL el mecanismo es el de los Foreign Data Wrappers (FDW), basado en el estándar SQL/MED: existen wrappers para PostgreSQL (postgres_fdw), MySQL, Oracle, MongoDB, archivos CSV (file_fdw) y más. SQL Server ofrece servidores vinculados y PolyBase, y MySQL el motor FEDERATED (desactivado por defecto), mientras que motores como Trino usan conectores por fuente.",
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- PostgreSQL: consultar una base remota como si fuera local
CREATE EXTENSION postgres_fdw;

CREATE SERVER nodo_norte
  FOREIGN DATA WRAPPER postgres_fdw
  OPTIONS (host 'norte.ejemplo.com', dbname 'ventas', port '5432');

CREATE USER MAPPING FOR CURRENT_USER
  SERVER nodo_norte
  OPTIONS (user 'lectura', password '********');

IMPORT FOREIGN SCHEMA public LIMIT TO (clientes)
  FROM SERVER nodo_norte INTO public;

SELECT * FROM clientes WHERE ciudad = 'Monterrey';   -- los datos están en otro servidor`
          }
        ],
        contenidoExtendido: "<p><strong>Siguiente paso:</strong> este mecanismo se conecta directamente con tu tema de PostgreSQL, donde puedes mostrar tus propias extensiones y pruebas.</p>"
      },
      {
        subtitulo: "4. Comparativa y cuándo usar cada enfoque",
        tablas: [
          {
            encabezados: ["Enfoque", "Fortaleza", "Limitación", "Ejemplo de uso"],
            filas: [
              ["Gateway", "Transparente para el usuario del motor", "Específico del producto, puede tener costo", "Oracle consulta una base de SQL Server"],
              ["ODBC / JDBC", "Estándar universal para aplicaciones", "No unifica dialectos ni integra por sí solo varias bases", "Excel o Power BI conectándose a una base"],
              ["Plugin / FDW", "Consultas SQL entre fuentes dentro del mismo motor", "Rendimiento depende de qué tanto se envíe al remoto", "PostgreSQL leyendo MySQL y CSV"],
              ["ETL / bodega de datos", "Rendimiento y control del dato, ideal para analítica", "Datos copiados; hay desfase y se gestiona el proceso", "Cargar todas las fuentes a un almacén central"],
              ["Virtualización / motor federado", "Consulta muchas fuentes sin moverlas", "Latencia en consultas pesadas", "Trino sobre varias bases y un data lake"]
            ]
          }
        ],
        contenidoExtendido: "<p><strong>Criterio práctico:</strong> para consultas ocasionales o exploración, federación; para análisis recurrente y pesado, conviene consolidar los datos con ETL o ELT en una bodega de datos.</p>"
      }
    ]
  }
);