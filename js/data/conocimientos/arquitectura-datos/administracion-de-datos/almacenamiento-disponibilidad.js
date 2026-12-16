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
    id: "almacenamiento-disponibilidad",
    titulo: "Almacenamiento, estimación de espacio y alta disponibilidad",
    orden: 20,
    descripcion: "Cómo se organizan los datos por dentro (estructuras lógicas y físicas), cómo calcular cuánto espacio va a necesitar una base de datos y cómo diseñar el sistema para que siga funcionando aunque algo falle: automatización, alta disponibilidad, clustering y failover.",
    secciones: [
      {
        subtitulo: "1. Estructuras lógicas de almacenamiento",
        descripcion: "Las estructuras lógicas son la forma en que el usuario y el DBA organizan los datos, sin importar en qué archivos estén. Cada motor usa nombres propios, pero la jerarquía es parecida: una instancia contiene bases de datos, estas contienen esquemas, y los esquemas contienen objetos como tablas, índices y vistas. Además, existen los tablespaces, que enlazan lo lógico con lo físico: indican en qué ubicación del disco se guardan los objetos.",
        tablas: [
          {
            encabezados: ["Nivel", "PostgreSQL", "Oracle", "Descripción"],
            filas: [
              ["Contenedor mayor", "Clúster", "Instancia / base de datos", "Conjunto administrado por un mismo servicio."],
              ["Base de datos", "Database", "Database (PDB en multitenant)", "Agrupa esquemas y objetos relacionados."],
              ["Esquema", "Schema", "Schema (un usuario = un esquema)", "Espacio de nombres que agrupa objetos."],
              ["Tablespace", "Tablespace", "Tablespace", "Unidad lógica que apunta a ubicaciones físicas."],
              ["Segmento / objeto", "Tabla, índice (relación)", "Segmento (tabla, índice)", "Objeto que ocupa espacio."],
              ["Extensión", "—", "Extent", "Grupo de bloques contiguos asignados a un segmento."],
              ["Bloque / página", "Página de 8 KB", "Bloque (por defecto 8 KB)", "Unidad mínima de lectura y escritura."]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "text",
            contenido: `Oracle:      Tablespace → Segmento → Extensión → Bloque
PostgreSQL:  Clúster → Base de datos → Esquema → Tabla → Páginas (8 KB)`
          }
        ]
      },
      {
        subtitulo: "2. Estructuras físicas de almacenamiento",
        descripcion: "Son los archivos y dispositivos reales donde terminan los datos. Aquí se decide el rendimiento y la resistencia a fallas: en qué discos va cada cosa, cómo se protegen y cuánto espacio se reserva.",
        tablas: [
          {
            encabezados: ["Estructura física", "Contenido", "Recomendación"],
            filas: [
              ["Archivos de datos", "Tablas e índices.", "En discos rápidos (SSD/NVMe) y con espacio para crecer."],
              ["Archivos de log de transacciones (WAL / redo)", "Registro de cambios para recuperación.", "En un disco separado de los datos: escritura secuencial constante."],
              ["Archivos de log archivados", "Copias de logs antiguos para recuperación a un punto en el tiempo.", "En otro volumen o ubicación, con política de retención."],
              ["Archivos temporales", "Ordenamientos y operaciones que no caben en memoria.", "Ubicación con espacio y buen rendimiento."],
              ["Archivos de control y configuración", "Estructura de la base y parámetros.", "Con copias de respaldo; en Oracle se multiplexan."],
              ["Discos y arreglos", "Medio físico (RAID, SAN, almacenamiento en la nube).", "Redundancia (RAID) y monitoreo del estado de los discos."]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- PostgreSQL: un tablespace en otro disco y una tabla que lo usa
CREATE TABLESPACE disco_rapido LOCATION '/mnt/nvme/pgdata';

CREATE TABLE pedidos_historicos (
  id_pedido INT PRIMARY KEY,
  total     NUMERIC(10, 2)
) TABLESPACE disco_rapido;`
          }
        ],
        contenidoExtendido: "<p><strong>Dato útil:</strong> los valores muy grandes (textos largos, binarios) normalmente se guardan aparte de la fila principal (en PostgreSQL, mediante TOAST) para no ensanchar las páginas de la tabla.</p>"
      },
      {
        subtitulo: "3. Fragmentación de bases de datos",
        descripcion: "El término se usa en dos sentidos que conviene distinguir. El primero es la fragmentación interna del almacenamiento: con el tiempo, UPDATE y DELETE dejan espacio muerto en las páginas (en PostgreSQL se llama bloat) y los índices quedan desordenados, lo que ocupa más disco y hace más lentas las consultas. El segundo es la fragmentación como técnica de diseño: dividir una tabla grande en partes (particiones o fragmentos) para administrarla y consultarla mejor, tema que se amplía en bases de datos distribuidas.",
        tablas: [
          {
            encabezados: ["Sentido", "Problema o técnica", "Solución / herramienta"],
            filas: [
              ["Fragmentación interna (bloat)", "Espacio muerto por filas actualizadas o borradas.", "VACUUM y autovacuum; VACUUM FULL (bloquea la tabla); REINDEX; en SQL Server, reorganizar o reconstruir índices"],
              ["Fragmentación externa", "Archivos dispersos en el disco.", "Menos relevante en SSD; reservar espacio y evitar crecimientos pequeños frecuentes"],
              ["Particionamiento", "Tabla enorme difícil de mantener y consultar.", "Particionar por rango, lista o hash; se pueden archivar o borrar particiones completas"]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- Mantenimiento
VACUUM (ANALYZE) pedidos;
REINDEX TABLE pedidos;

-- Particionamiento por rango de fechas (PostgreSQL)
CREATE TABLE ventas (
  id_venta   BIGINT,
  fecha      DATE NOT NULL,
  total      NUMERIC(10, 2)
) PARTITION BY RANGE (fecha);

CREATE TABLE ventas_2026 PARTITION OF ventas
  FOR VALUES FROM ('2026-01-01') TO ('2027-01-01');`
          }
        ]
      },
      {
        subtitulo: "4. Estimación de espacio de la base de datos",
        descripcion: "Estimar el espacio sirve para comprar o contratar discos con suficiente capacidad y evitar que una base se quede sin espacio, lo que detiene el servicio. El método consiste en calcular el tamaño de los datos, sumar el de los índices y los gastos adicionales, proyectar el crecimiento y dejar un margen de seguridad.",
        tablas: [
          {
            encabezados: ["Paso", "Cálculo", "Ejemplo (tabla de pedidos)"],
            filas: [
              ["1. Tamaño promedio de fila", "Suma del tamaño de cada columna + encabezado de la fila.", "120 bytes"],
              ["2. Número de filas", "Estimado actual y esperado.", "10,000,000 filas"],
              ["3. Datos base", "Filas × tamaño de fila.", "1.2 GB"],
              ["4. Overhead de páginas", "Espacio libre y encabezados (aprox. 20 % como supuesto).", "+ 0.24 GB"],
              ["5. Índices", "Según cuántos haya (aprox. 50 % de los datos como supuesto).", "+ 0.6 GB"],
              ["6. Total inicial", "Suma de lo anterior.", "2.04 GB"],
              ["7. Crecimiento", "Tasa mensual compuesta (5 % mensual durante 24 meses).", "2.04 × 1.05^24 ≈ 6.6 GB"],
              ["8. Margen de seguridad", "+ 30 % para picos, temporales y mantenimiento.", "≈ 8.6 GB"]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- Medir el tamaño real en PostgreSQL (mejor que solo estimar)
SELECT pg_size_pretty(pg_database_size('ventas'))         AS base_completa;
SELECT pg_size_pretty(pg_table_size('pedidos'))           AS solo_tabla,
       pg_size_pretty(pg_indexes_size('pedidos'))         AS solo_indices,
       pg_size_pretty(pg_total_relation_size('pedidos'))  AS total;`
          }
        ],
        contenidoExtendido: "<p><strong>No olvides:</strong> también ocupan espacio el log de transacciones, los archivos temporales, los logs archivados y, sobre todo, <em>los respaldos</em>, que pueden multiplicar varias veces el espacio necesario. Los porcentajes de la tabla son supuestos para practicar; en un proyecto real se calibran midiendo tus propios datos.</p>"
      },
      {
        subtitulo: "5. Aseguramiento de la disponibilidad y alta disponibilidad",
        descripcion: "La disponibilidad es el porcentaje del tiempo en que el sistema está operativo y accesible. Se suele expresar en «nueves». La alta disponibilidad (HA) es el conjunto de técnicas para minimizar las interrupciones, y se basa en un principio: eliminar los puntos únicos de falla mediante redundancia.",
        tablas: [
          {
            encabezados: ["Disponibilidad", "Tiempo máximo de caída por año"],
            filas: [
              ["99 %", "≈ 3.65 días"],
              ["99.9 % (tres nueves)", "≈ 8.76 horas"],
              ["99.99 % (cuatro nueves)", "≈ 52.6 minutos"],
              ["99.999 % (cinco nueves)", "≈ 5.3 minutos"]
            ]
          },
          {
            encabezados: ["Característica de alta disponibilidad", "Descripción"],
            filas: [
              ["Redundancia", "Componentes duplicados: servidores, discos, fuentes de poder, redes."],
              ["Replicación de datos", "Una o más copias actualizadas en otros nodos."],
              ["Detección de fallas", "Monitoreo constante que identifica cuando un nodo deja de responder."],
              ["Conmutación automática (failover)", "Otro nodo toma el servicio sin intervención manual."],
              ["Balanceo de carga", "Reparto de las conexiones entre varios nodos."],
              ["Mantenimiento sin paradas", "Actualizar o reiniciar nodos uno por uno sin dejar el servicio caído."],
              ["Distribución geográfica", "Nodos en distintos centros de datos para soportar fallas del sitio."]
            ]
          }
        ],
        contenidoExtendido: "<p><strong>Costo vs beneficio:</strong> cada «nueve» adicional cuesta mucho más que el anterior. Se define con el negocio cuánta caída es tolerable (RTO) y cuánta pérdida de datos es aceptable (RPO), conceptos que se ven en el plan de recuperación de desastres.</p>"
      },
      {
        subtitulo: "6. Automatización de tareas del DBA",
        descripcion: "Muchas tareas del DBA se repiten todos los días y son propensas a error humano: respaldos, mantenimiento, limpieza, monitoreo. Automatizarlas aumenta la disponibilidad porque se ejecutan siempre, a tiempo y de la misma forma, y libera tiempo para trabajo de mayor valor.",
        tablas: [
          {
            encabezados: ["Tarea típica", "Frecuencia", "Ejemplo"],
            filas: [
              ["Respaldos", "Diaria / semanal / continua", "pg_dump o RMAN programado"],
              ["Mantenimiento de estadísticas y espacio", "Diaria o semanal", "VACUUM ANALYZE, actualizar estadísticas, reconstruir índices"],
              ["Rotación y limpieza de logs", "Diaria", "logrotate, borrar logs archivados ya respaldados"],
              ["Monitoreo y alertas", "Continua", "Alertas por espacio, conexiones, retraso de réplicas"],
              ["Validación de respaldos", "Semanal / mensual", "Restaurar en un entorno de prueba y verificar"],
              ["Altas y bajas de usuarios", "Según demanda", "Scripts o infraestructura como código (Ansible, Terraform)"]
            ]
          },
          {
            encabezados: ["Herramienta", "Motor / entorno"],
            filas: [
              ["cron / systemd timers", "Linux (cualquier motor)"],
              ["pg_cron, pgAgent", "PostgreSQL"],
              ["SQL Server Agent", "SQL Server"],
              ["DBMS_SCHEDULER", "Oracle"],
              ["Event Scheduler", "MySQL"]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "bash",
            contenido: `# crontab -e : respaldo lógico todos los días a las 2:00 a. m.
0 2 * * * pg_dump -Fc ventas -f /respaldos/ventas_$(date +\\%F).dump`
          },
          {
            lenguaje: "sql",
            contenido: `-- Con la extensión pg_cron: mantenimiento nocturno
SELECT cron.schedule('mantenimiento-nocturno', '0 3 * * *', 'VACUUM ANALYZE');`
          }
        ]
      },
      {
        subtitulo: "7. Clustering",
        descripcion: "Un clúster de bases de datos es un grupo de servidores (nodos) que trabajan coordinados para ofrecer un servicio más disponible, más escalable o ambos. No hay una sola definición: según el motor, un clúster puede ser desde un primario con réplicas hasta nodos que escriben todos al mismo tiempo.",
        tablas: [
          {
            encabezados: ["Modelo", "Cómo funciona", "Ventaja", "Desventaja"],
            filas: [
              ["Activo–pasivo", "Un nodo atiende y otro espera para tomar el control si el primero falla.", "Simple y robusto.", "El nodo pasivo no se aprovecha para escrituras."],
              ["Activo–activo", "Varios nodos atienden a la vez.", "Mejor uso de recursos y escalabilidad.", "Más complejo; hay que resolver conflictos y coordinar bloqueos."],
              ["Disco compartido (shared-disk)", "Todos los nodos acceden al mismo almacenamiento.", "Cualquier nodo ve todos los datos.", "El almacenamiento es un punto único de falla si no es redundante."],
              ["Nada compartido (shared-nothing)", "Cada nodo tiene sus propios datos y se replican entre sí.", "Escala bien y no depende de un disco común.", "Requiere replicación y manejo de consistencia."]
            ]
          },
          {
            encabezados: ["Solución", "Motor", "Tipo"],
            filas: [
              ["Patroni + etcd", "PostgreSQL", "Primario con réplicas y conmutación automática"],
              ["Oracle RAC", "Oracle", "Activo–activo con disco compartido"],
              ["Always On (grupos de disponibilidad / instancias de clúster)", "SQL Server", "Réplicas sincronizadas o clúster de conmutación"],
              ["InnoDB Cluster / Group Replication", "MySQL", "Réplicas con consenso entre nodos"]
            ]
          }
        ]
      },
      {
        subtitulo: "8. Failover",
        descripcion: "El failover es el proceso de pasar el servicio de un nodo caído a otro que lo reemplaza. Puede ser automático (un componente de monitoreo decide y ejecuta) o manual (lo hace una persona). Cuando se trata de un cambio planeado, por ejemplo para mantenimiento, se llama switchover. Volver al nodo original después de repararlo es el failback.",
        tablas: [
          {
            encabezados: ["Concepto", "Qué significa"],
            filas: [
              ["Detección de falla", "Latidos (heartbeats) entre nodos y verificaciones de salud para decidir que un nodo está caído."],
              ["Elección de nuevo primario", "Se promueve la réplica más actualizada; suele decidirse por quórum (mayoría de nodos)."],
              ["Split-brain", "Dos nodos creen ser el primario a la vez y aceptan escrituras distintas; es la peor situación, se previene con quórum y fencing."],
              ["Fencing", "Aislar o apagar al nodo viejo para que no siga escribiendo."],
              ["Redirección de clientes", "IP virtual, balanceador o proxy (HAProxy, PgBouncer) para que las aplicaciones encuentren al nuevo primario."],
              ["Pérdida de datos posible", "Con replicación asíncrona, el nuevo primario puede no tener las últimas transacciones."]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "text",
            contenido: `ANTES                              FALLA                          DESPUÉS
Aplicación → Primario (A)    →   A deja de responder   →   Aplicación → Nuevo primario (B)
             Réplica (B)         Monitoreo detecta           Réplica (C) sigue a B
             Réplica (C)         B es promovido              A repara y vuelve como réplica`
          }
        ]
      }
    ]
  }
);
