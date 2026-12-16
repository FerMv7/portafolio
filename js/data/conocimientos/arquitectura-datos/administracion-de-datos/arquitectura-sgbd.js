registrarTema(
  {
    id: "arquitectura-datos",
    nombre: "Arquitectura de Datos",
    icono: "database"
  },
  {
    id: "administracion-bd",
    nombre: "Administracion de base de datos"
  },
  {
    id: "arquitectura-sgbd",
    titulo: "Arquitectura de un sistema manejador de bases de datos",
    orden: 10,
    descripcion: "Un SGBD no es solo «donde se guardan los datos»: es un conjunto de procesos, memoria y archivos que trabajan juntos. Aquí se ve cómo está construido por dentro (memoria, almacenamiento y diccionario de datos), qué hay que considerar para instalarlo y cómo se crea una base de datos y se inicia o detiene el servicio.",
    secciones: [
      {
        subtitulo: "1. Visión general: instancia y base de datos",
        descripcion: "Conviene distinguir dos cosas que a menudo se confunden. La base de datos son los archivos en disco donde viven los datos. La instancia es el conjunto de procesos y memoria que el SGBD levanta para atender a los usuarios y trabajar con esos archivos. Sin instancia no se puede acceder a la base, y la instancia sin archivos no tiene qué administrar. Cada motor usa nombres distintos, pero la estructura es parecida.",
        tablas: [
          {
            encabezados: ["Componente", "Qué es", "Ejemplo"],
            filas: [
              ["Procesos", "Programas del SGBD que reciben conexiones, ejecutan consultas y hacen tareas de fondo.", "Procesos servidor, escritor de logs, checkpoint"],
              ["Memoria", "Áreas de RAM compartidas y privadas para acelerar el acceso a los datos.", "Buffer de datos, buffer de log, memoria de ordenamiento"],
              ["Archivos (almacenamiento)", "Datos, índices, logs de transacciones, configuración y bitácoras en disco.", "Archivos de datos, WAL / redo log"],
              ["Diccionario de datos", "Metadatos que describen todos los objetos de la base.", "pg_catalog, information_schema"]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "text",
            contenido: `Clientes / aplicaciones
        │  (conexiones por red, puerto 5432 en PostgreSQL)
        ▼
┌──────────────────────── INSTANCIA ────────────────────────┐
│  Procesos de usuario (uno por conexión)                   │
│  Procesos de fondo (escritor, checkpoint, autovacuum...)  │
│  Memoria compartida: buffers de datos, buffer de log      │
└───────────────────────────┬───────────────────────────────┘
                            ▼
┌──────────────────── BASE DE DATOS (disco) ────────────────┐
│  Archivos de datos │ Logs de transacciones │ Configuración│
└───────────────────────────────────────────────────────────┘`
          }
        ]
      },
      {
        subtitulo: "2. Estructuras de memoria",
        descripcion: "Leer del disco es muchísimo más lento que leer de la RAM, así que el SGBD reserva memoria para mantener cerca lo que más usa. Hay áreas compartidas por todas las conexiones y áreas privadas de cada sesión. Ajustar su tamaño es una de las tareas más importantes de un DBA.",
        tablas: [
          {
            encabezados: ["Estructura", "Función", "PostgreSQL", "Oracle", "MySQL (InnoDB)"],
            filas: [
              ["Caché de datos", "Guarda páginas de tablas e índices leídas del disco.", "shared_buffers", "Database Buffer Cache (SGA)", "innodb_buffer_pool_size"],
              ["Buffer de log", "Retiene los cambios antes de escribirlos al log de transacciones.", "wal_buffers", "Redo Log Buffer (SGA)", "innodb_log_buffer_size"],
              ["Caché de SQL y metadatos", "Reutiliza planes de ejecución y definiciones del diccionario.", "Cachés internas por sesión", "Shared Pool (SGA)", "Caché de tablas y diccionario"],
              ["Memoria por sesión", "Ordenamientos, joins y hash de cada consulta.", "work_mem", "PGA", "sort_buffer_size, join_buffer_size"]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- PostgreSQL: consultar la configuración de memoria
SHOW shared_buffers;
SHOW work_mem;
SHOW maintenance_work_mem;   -- para VACUUM, CREATE INDEX, etc.`
          }
        ],
        contenidoExtendido: "<p><strong>Ojo:</strong> <code>work_mem</code> se aplica por operación y por sesión; si es muy alto y hay muchas conexiones concurrentes, el servidor puede quedarse sin RAM. En Oracle, la SGA (System Global Area) es la memoria compartida y la PGA (Program Global Area) la privada de cada proceso.</p>"
      },
      {
        subtitulo: "3. Procesos del SGBD",
        descripcion: "Los procesos de usuario atienden a cada cliente; los de fondo se encargan de mantener la base sana y rápida. Entender cuál hace qué ayuda a diagnosticar problemas de rendimiento y de recuperación.",
        tablas: [
          {
            encabezados: ["Función", "PostgreSQL", "Oracle", "Qué hace"],
            filas: [
              ["Escucha y atiende conexiones", "postmaster + un proceso backend por conexión", "Listener + procesos servidor", "Recibe la conexión y ejecuta las consultas del cliente."],
              ["Escribe datos modificados al disco", "background writer, checkpointer", "DBWR (Database Writer)", "Baja las páginas «sucias» del buffer a los archivos de datos."],
              ["Escribe el log de transacciones", "WAL writer", "LGWR (Log Writer)", "Garantiza que los cambios confirmados queden en el log."],
              ["Marca puntos de control", "checkpointer", "CKPT", "Sincroniza memoria y disco para acortar la recuperación tras una falla."],
              ["Limpieza y mantenimiento", "autovacuum", "SMON, PMON", "Libera espacio, recupera instancias y limpia procesos fallidos."]
            ]
          }
        ]
      },
      {
        subtitulo: "4. Estructuras de almacenamiento",
        descripcion: "Los datos se guardan en archivos organizados en bloques o páginas de tamaño fijo (por ejemplo 8 KB en PostgreSQL), que son la unidad mínima que el motor lee o escribe. Además de los archivos de datos, un SGBD mantiene archivos de log de transacciones, configuración y bitácoras. El log de transacciones aplica la técnica Write-Ahead Logging (WAL): primero se registra el cambio en el log y después se escribe en los archivos de datos, lo que permite recuperar la base tras una caída y cumplir la durabilidad de ACID.",
        tablas: [
          {
            encabezados: ["Archivo o estructura", "Contenido", "En PostgreSQL"],
            filas: [
              ["Archivos de datos", "Tablas e índices, divididos en páginas.", "Carpeta base/ dentro del directorio de datos"],
              ["Log de transacciones", "Registro secuencial de los cambios (WAL / redo).", "Carpeta pg_wal/"],
              ["Configuración", "Parámetros del servidor y reglas de acceso.", "postgresql.conf, pg_hba.conf"],
              ["Bitácoras", "Errores, consultas lentas, conexiones.", "Carpeta log/ o la salida del servicio"],
              ["Estado global", "Catálogos compartidos entre bases.", "Carpeta global/"]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `SHOW data_directory;                           -- dónde viven los archivos
SHOW block_size;                               -- tamaño de página (8192 bytes)
SELECT pg_relation_filepath('clientes');       -- archivo físico de una tabla
SELECT pg_size_pretty(pg_database_size('ventas'));`
          }
        ]
      },
      {
        subtitulo: "5. Diccionario de datos",
        descripcion: "El diccionario de datos (o catálogo del sistema) es el conjunto de tablas y vistas internas donde el SGBD guarda los metadatos: qué bases, tablas, columnas, índices, usuarios y privilegios existen. Lo consulta constantemente el propio motor (para validar una consulta, planear su ejecución y revisar permisos) y también se puede consultar con SQL. Se actualiza solo cuando ejecutas DDL.",
        tablas: [
          {
            encabezados: ["Motor", "Dónde está el diccionario"],
            filas: [
              ["PostgreSQL", "Esquema pg_catalog (pg_tables, pg_class, pg_roles...) e information_schema"],
              ["MySQL", "Base de datos information_schema (y mysql para usuarios)"],
              ["Oracle", "Vistas USER_, ALL_ y DBA_ (por ejemplo DBA_TABLES)"],
              ["SQL Server", "Vistas de catálogo sys.* e INFORMATION_SCHEMA"]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- Tablas del esquema public
SELECT tablename, tableowner FROM pg_tables WHERE schemaname = 'public';

-- Columnas de una tabla (estándar SQL)
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'clientes';`
          }
        ]
      },
      {
        subtitulo: "6. Instalación y dependencia con el sistema operativo",
        descripcion: "Un SGBD es software de sistema: depende del sistema operativo para el manejo de archivos, memoria, red y procesos. Antes de instalarlo hay que revisar qué sistemas operativos y versiones soporta, la arquitectura (normalmente 64 bits), el sistema de archivos y los límites del SO, como el número de archivos abiertos o la memoria compartida permitida.",
        tablas: [
          {
            encabezados: ["Aspecto", "Qué considerar"],
            filas: [
              ["Sistema operativo soportado", "Cada motor y versión tiene una lista oficial (Linux, Windows, macOS). Oracle y SQL Server son más restrictivos que PostgreSQL o MySQL."],
              ["Servicio del SO", "Se ejecuta como servicio: systemd en Linux, Servicios en Windows."],
              ["Usuario del SO", "Conviene un usuario dedicado sin privilegios (por ejemplo postgres) para no correr el motor como administrador."],
              ["Puertos y firewall", "PostgreSQL 5432, MySQL 3306, SQL Server 1433, Oracle 1521; deben abrirse solo a quien corresponda."],
              ["Sistema de archivos y discos", "Rendimiento y fiabilidad del sistema de archivos; separar datos y logs en discos distintos mejora el rendimiento."],
              ["Idioma, codificación y zona horaria", "Se definen al crear el clúster (UTF-8 recomendado) y son difíciles de cambiar después."],
              ["Contenedores", "Docker simplifica instalar versiones concretas, pero los datos deben ir en volúmenes persistentes."]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "bash",
            contenido: `# Linux (Debian/Ubuntu)
sudo apt install postgresql
sudo systemctl status postgresql

# Docker (el volumen conserva los datos aunque se borre el contenedor)
docker run --name pg -e POSTGRES_PASSWORD=cambia_esto -p 5432:5432 \\
  -v pgdata:/var/lib/postgresql/data -d postgres:16`
          }
        ]
      },
      {
        subtitulo: "7. Licencias y requerimientos de hardware",
        descripcion: "La licencia define cuánto cuesta y qué se puede hacer con el software; el hardware determina cuánto rendimiento se obtiene. Ambos deben estimarse antes de elegir el motor.",
        tablas: [
          {
            encabezados: ["Modelo de licencia", "Descripción", "Ejemplos"],
            filas: [
              ["Código abierto", "Uso gratuito; se paga, si se quiere, por soporte.", "PostgreSQL (licencia permisiva propia), MariaDB, MySQL Community (GPL)"],
              ["Comercial por capacidad", "Se paga por procesadores o núcleos.", "Oracle (por procesador o usuario nombrado), SQL Server (por núcleo)"],
              ["Comercial por usuarios", "Se paga por servidor más licencias de acceso de clientes.", "SQL Server (servidor + CAL)"],
              ["Ediciones gratuitas limitadas", "Versiones con tope de memoria, tamaño de base o funciones.", "SQL Server Express y Developer, Oracle Database Free"],
              ["Nube (DBaaS)", "Pago por uso; el proveedor administra el servidor.", "Amazon RDS, Azure SQL, Cloud SQL"]
            ]
          },
          {
            encabezados: ["Recurso", "Para qué importa", "Criterio general"],
            filas: [
              ["CPU", "Atender consultas concurrentes y paralelas", "Más núcleos para muchas conexiones; frecuencia alta para consultas pesadas"],
              ["Memoria RAM", "Caché de datos y ordenamientos", "Idealmente que el conjunto de datos más usado quepa en memoria"],
              ["Disco", "Capacidad e IOPS (operaciones por segundo)", "SSD/NVMe para cargas transaccionales; separar datos, logs y respaldos"],
              ["Red", "Latencia y ancho de banda", "Crítica en replicación, respaldos remotos y bases distribuidas"],
              ["Redundancia", "Evitar puntos únicos de falla", "Fuentes y discos redundantes (RAID), conexiones de red duplicadas"]
            ]
          }
        ],
        contenidoExtendido: "<p><strong>Importante:</strong> los términos de licencia cambian con el tiempo y según el contrato; verifica siempre en la documentación oficial vigente antes de decidir.</p>"
      },
      {
        subtitulo: "8. Crear una base de datos, iniciar y detener el servicio",
        descripcion: "Primero se inicializa el almacenamiento del servidor (en PostgreSQL, el clúster con initdb), después se inicia el servicio y por último se crean las bases de datos dentro de él. Al detener el servicio es importante elegir el modo de apagado: uno ordenado evita tener que recuperar la base al volver a iniciar.",
        codigo: [
          {
            lenguaje: "bash",
            contenido: `# PostgreSQL: inicializar, iniciar y detener
initdb -D /var/lib/postgresql/data              # crea el clúster (una sola vez)
pg_ctl -D /var/lib/postgresql/data start
pg_ctl -D /var/lib/postgresql/data stop -m fast # cierra sesiones y apaga ordenadamente
# Con systemd (lo habitual en Linux):
sudo systemctl start postgresql
sudo systemctl stop postgresql
sudo systemctl restart postgresql`
          },
          {
            lenguaje: "sql",
            contenido: `-- Crear y eliminar una base de datos (PostgreSQL)
CREATE DATABASE ventas
  WITH OWNER = analista
       ENCODING = 'UTF8'
       TEMPLATE = template0;

DROP DATABASE ventas;`
          }
        ],
        tablas: [
          {
            encabezados: ["Motor", "Iniciar / apagar", "Modos de apagado"],
            filas: [
              ["PostgreSQL", "pg_ctl start / stop o systemctl", "smart (espera a que terminen las sesiones), fast (cierra sesiones y apaga limpio), immediate (apagado abrupto; requiere recuperación al reiniciar)"],
              ["Oracle", "STARTUP / SHUTDOWN desde SQL*Plus", "NORMAL, TRANSACTIONAL, IMMEDIATE, ABORT"],
              ["MySQL", "systemctl start/stop mysql", "Apagado ordenado con el servicio; evitar matar el proceso"],
              ["SQL Server", "Servicio de Windows o systemctl mssql-server", "SHUTDOWN y SHUTDOWN WITH NOWAIT"]
            ]
          },
          {
            encabezados: ["Fase de arranque en Oracle", "Qué ocurre"],
            filas: [
              ["NOMOUNT", "Se crea la instancia (memoria y procesos); la base aún no está asociada."],
              ["MOUNT", "Se leen los archivos de control; la base queda asociada pero cerrada."],
              ["OPEN", "Se abren los archivos de datos y los usuarios pueden conectarse."]
            ]
          }
        ]
      }
    ]
  }
);