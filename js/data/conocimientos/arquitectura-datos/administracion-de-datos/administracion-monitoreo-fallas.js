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
    id: "administracion-monitoreo-fallas",
    titulo: "Usuarios, monitoreo y problemas de disponibilidad",
    orden: 30,
    descripcion: "Tareas diarias de la administración: controlar quién puede hacer qué (usuarios, roles y privilegios), vigilar la salud del sistema (monitoreo y bitácoras) y conocer las fallas que pueden dejar una base de datos sin servicio, desde el centro de datos hasta la corrupción de los propios datos.",
    secciones: [
      {
        subtitulo: "1. Usuarios, roles y privilegios",
        descripcion: "Primero se autentica (se comprueba quién eres) y luego se autoriza (se decide qué puedes hacer). Un usuario es una identidad con la que alguien se conecta; un privilegio es un permiso concreto sobre un objeto o una acción; y un rol es un conjunto de privilegios con nombre que se asigna a usuarios, lo que evita dar permisos uno por uno. La regla de oro es el principio de mínimo privilegio: cada cuenta recibe solo lo que necesita.",
        tablas: [
          {
            encabezados: ["Tipo de privilegio", "Ejemplos", "Para qué sirven"],
            filas: [
              ["De objeto", "SELECT, INSERT, UPDATE, DELETE, EXECUTE", "Operar sobre tablas, vistas o procedimientos concretos."],
              ["De esquema o base", "CONNECT, CREATE, USAGE", "Conectarse y crear objetos."],
              ["De sistema o administración", "CREATE ROLE, CREATEDB, SUPERUSER", "Administrar usuarios, bases y el servidor."]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- PostgreSQL
CREATE ROLE solo_lectura;                                   -- rol sin login
GRANT CONNECT ON DATABASE ventas TO solo_lectura;
GRANT USAGE ON SCHEMA public TO solo_lectura;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO solo_lectura;

CREATE ROLE ana LOGIN PASSWORD 'cambia_esta_clave';         -- usuario
GRANT solo_lectura TO ana;                                  -- asignar el rol

REVOKE SELECT ON clientes FROM solo_lectura;                -- quitar un permiso
DROP ROLE ana;                                              -- eliminar

-- MySQL (sintaxis distinta)
CREATE USER 'ana'@'localhost' IDENTIFIED BY 'cambia_esta_clave';
GRANT SELECT ON ventas.* TO 'ana'@'localhost';`
          }
        ],
        contenidoExtendido: "<p><strong>Buenas prácticas:</strong> no uses la cuenta administradora para las aplicaciones; crea una cuenta por aplicación con permisos mínimos, usa contraseñas robustas o autenticación centralizada, revisa periódicamente quién tiene qué y elimina las cuentas que ya no se usan. <code>WITH GRANT OPTION</code> permite que quien recibe el privilegio lo reparta, por lo que debe usarse con cuidado.</p>"
      },
      {
        subtitulo: "2. Monitoreo del DBMS y herramientas",
        descripcion: "Monitorear es observar de forma continua el estado del sistema para detectar problemas antes de que los usuarios los noten. Los motores exponen vistas internas con estadísticas en tiempo real, y existen herramientas externas que las recolectan, grafican y envían alertas.",
        tablas: [
          {
            encabezados: ["Qué vigilar", "Ejemplos de métricas"],
            filas: [
              ["Disponibilidad", "¿Responde el servicio? ¿Acepta conexiones?"],
              ["Recursos del servidor", "CPU, memoria, uso de disco, latencia de E/S, red."],
              ["Actividad de la base", "Conexiones activas, transacciones por segundo, consultas lentas."],
              ["Concurrencia", "Bloqueos esperando, interbloqueos (deadlocks)."],
              ["Espacio", "Crecimiento de tablas, de logs y de archivos temporales."],
              ["Replicación y respaldos", "Retraso de las réplicas, éxito del último respaldo."]
            ]
          },
          {
            encabezados: ["Herramienta", "Tipo", "Uso"],
            filas: [
              ["pg_stat_activity, pg_stat_statements", "Vistas internas de PostgreSQL", "Sesiones activas y consultas más costosas."],
              ["Performance Schema y slow query log", "MySQL", "Rendimiento y consultas lentas."],
              ["Query Store y DMVs (sys.dm_*)", "SQL Server", "Historial de rendimiento y estado."],
              ["AWR y Enterprise Manager", "Oracle (con licencia de paquetes adicionales)", "Reportes de rendimiento y administración."],
              ["Prometheus + Grafana", "Código abierto, multi-motor", "Métricas, tableros y alertas."],
              ["Zabbix, Nagios, Datadog", "Monitoreo general", "Alertas de infraestructura y bases de datos."],
              ["pgAdmin, DBeaver", "Clientes gráficos", "Consulta y revisión manual."]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- PostgreSQL: ¿qué se está ejecutando ahora?
SELECT pid, usename, state, now() - query_start AS duracion, query
FROM pg_stat_activity
WHERE state <> 'idle'
ORDER BY duracion DESC;

-- Bloqueos que están esperando
SELECT pid, locktype, mode FROM pg_locks WHERE NOT granted;

-- Cancelar una consulta o cerrar una sesión
SELECT pg_cancel_backend(12345);
SELECT pg_terminate_backend(12345);`
          }
        ]
      },
      {
        subtitulo: "3. Bitácoras (logs)",
        descripcion: "Las bitácoras son registros de lo que ocurre en el sistema y la primera fuente para investigar una falla. No hay que confundirlas con el log de transacciones (WAL o redo), que sirve para la recuperación y no para que una persona lo lea.",
        tablas: [
          {
            encabezados: ["Bitácora", "Contenido", "Ejemplo"],
            filas: [
              ["De errores del servidor", "Arranques, apagados, errores y advertencias.", "Alert log (Oracle), log del servidor (PostgreSQL), ERRORLOG (SQL Server)"],
              ["De consultas lentas", "Sentencias que superan un tiempo umbral.", "log_min_duration_statement, slow_query_log"],
              ["De conexiones y auditoría", "Quién se conectó, desde dónde y qué hizo.", "log_connections, pgaudit, auditoría de Oracle y SQL Server"],
              ["Del sistema operativo", "Fallas de disco, memoria, red y servicios.", "journalctl, Visor de eventos de Windows"]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "text",
            contenido: `# postgresql.conf — registro útil para diagnóstico
log_min_duration_statement = 500     # registrar consultas que tarden más de 500 ms
log_connections = on
log_disconnections = on
log_line_prefix = '%t [%p] %u@%d '   # fecha, proceso, usuario y base`
          }
        ],
        contenidoExtendido: "<p><strong>Cuida los logs:</strong> configura rotación y retención para que no llenen el disco, y protege su acceso porque pueden contener datos sensibles, por ejemplo valores dentro de consultas.</p>"
      },
      {
        subtitulo: "4. Problemas de disponibilidad: infraestructura",
        descripcion: "La disponibilidad se puede perder por muchas causas en cadena. Las primeras están en la infraestructura que rodea al motor: el centro de datos, la red, el servidor y el sistema operativo.",
        tablas: [
          {
            encabezados: ["Problema", "Ejemplos", "Mitigación"],
            filas: [
              ["Fallas del data center", "Corte de energía, incendio, inundación, falla de enfriamiento.", "UPS y plantas de emergencia, sitio alterno en otra ubicación, plan de recuperación de desastres."],
              ["Problemas de red", "Interrupción total, baja velocidad, intermitencia, saturación.", "Enlaces redundantes, monitoreo de latencia, timeouts y reintentos en las aplicaciones."],
              ["Fallas del servidor", "Disco dañado, memoria defectuosa, fuente de poder, sobrecalentamiento.", "Hardware redundante, RAID, réplicas y failover."],
              ["Errores del sistema operativo", "Falta de espacio en disco, límites de archivos abiertos, parches que rompen algo, kernel panic.", "Monitoreo del SO, pruebas de actualizaciones antes de producción, ventanas de mantenimiento."]
            ]
          }
        ]
      },
      {
        subtitulo: "5. Problemas de disponibilidad: software y datos",
        descripcion: "Con la infraestructura sana, el servicio todavía puede fallar por el propio DBMS, por la aplicación, por ataques o por daños en los datos. Estos últimos son especialmente graves porque pueden replicarse a todas las copias.",
        tablas: [
          {
            encabezados: ["Problema", "Ejemplos", "Mitigación"],
            filas: [
              ["Fallas del DBMS", "Errores del motor, procesos caídos, falta de memoria, versión con un defecto.", "Mantener versiones soportadas, revisar logs, alertas, réplica lista para promoverse."],
              ["Problemas de la aplicación", "Consultas sin índices, fuga de conexiones, transacciones abiertas por horas, picos de carga.", "Pools de conexiones, revisar consultas lentas, límites por usuario, pruebas de carga."],
              ["Problemas de seguridad", "Inyección SQL, credenciales robadas, ransomware, denegación de servicio, permisos excesivos.", "Mínimo privilegio, parametrizar consultas, cifrado, auditoría, respaldos aislados."],
              ["Corrupción de datos", "Fallas de disco, apagados abruptos, errores de software, memoria defectuosa.", "Checksums de páginas, verificaciones periódicas, respaldos probados."],
              ["Pérdida de objetos y datos", "DROP TABLE o DELETE sin WHERE por error, borrado accidental de archivos.", "Permisos restringidos, transacciones y revisión previa, recuperación a un punto en el tiempo, respaldos."]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "sql",
            contenido: `-- Buena costumbre antes de borrar o actualizar: probar dentro de una transacción
BEGIN;
DELETE FROM pedidos WHERE fecha_pedido < '2020-01-01';
-- revisar cuántas filas se afectaron; si no es lo esperado:
ROLLBACK;     -- si todo está bien: COMMIT;`
          },
          {
            lenguaje: "bash",
            contenido: `# PostgreSQL: detectar corrupción (el clúster debe haberse creado con checksums)
initdb --data-checksums -D /var/lib/postgresql/data
pg_checksums --check -D /var/lib/postgresql/data     # con el servicio detenido`
          }
        ],
        contenidoExtendido: "<p><strong>Ojo:</strong> la replicación y la alta disponibilidad no protegen contra errores lógicos. Si alguien borra una tabla, el borrado se replica al instante. Para eso existen los respaldos y la recuperación a un punto en el tiempo.</p>"
      },
      {
        subtitulo: "6. Cómo atender una falla: método de diagnóstico",
        descripcion: "Ante una caída, conviene seguir un orden para no perder tiempo: empezar por lo más externo y avanzar hacia lo más interno.",
        tablas: [
          {
            encabezados: ["Paso", "Pregunta", "Dónde mirar"],
            filas: [
              ["1", "¿Qué se ve afectado y desde cuándo?", "Reportes de usuarios, alertas, hora del primer síntoma"],
              ["2", "¿Hay conectividad?", "Red, firewall, DNS, puerto del servicio"],
              ["3", "¿Está vivo el servidor y el sistema operativo?", "Recursos: CPU, memoria, espacio en disco"],
              ["4", "¿Está corriendo el servicio de base de datos?", "Estado del servicio y bitácora de errores"],
              ["5", "¿La base responde y no está bloqueada?", "Sesiones activas, bloqueos, consultas largas"],
              ["6", "¿Hubo un cambio reciente?", "Despliegues, actualizaciones, cambios de configuración"],
              ["7", "¿Se necesita restaurar?", "Plan de recuperación: failover o restauración desde respaldo"]
            ]
          }
        ]
      }
    ]
  }
);
