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
    id: "respaldo-recuperacion-drp",
    titulo: "Plan de recuperación de desastres, respaldo y recuperación",
    orden: 40,
    descripcion: "Qué hacer cuando todo falla: cómo se planea la recuperación de desastres (DRP), qué técnicas de respaldo existen y cómo elegirlas, cómo se restaura una base de datos completa o un solo objeto, y qué alternativas, como las bases en espera (standby), complementan a los respaldos.",
    secciones: [
      {
        subtitulo: "1. Plan de recuperación de desastres (DRP): requerimientos",
        descripcion: "Un DRP es el conjunto documentado de políticas y procedimientos para restablecer los sistemas críticos tras un evento grave: falla del centro de datos, ataque, error humano masivo o desastre natural. Se construye a partir de requerimientos del negocio, no solo técnicos. Dos números lo definen todo: el RTO (Recovery Time Objective), cuánto tiempo máximo puede estar caído el sistema, y el RPO (Recovery Point Objective), cuántos datos como máximo se pueden perder, medidos en tiempo.",
        tablas: [
          {
            encabezados: ["Requerimiento", "Descripción"],
            filas: [
              ["Análisis de impacto al negocio (BIA)", "Identificar qué sistemas son críticos y cuánto cuesta cada hora de caída."],
              ["Análisis de riesgos", "Qué puede fallar, con qué probabilidad y con qué impacto."],
              ["Objetivos RTO y RPO", "Definidos por sistema; un RPO de 15 minutos exige mucho más que uno de 24 horas."],
              ["Inventario de recursos", "Servidores, bases de datos, dependencias, licencias, credenciales y contactos."],
              ["Roles y responsabilidades", "Quién declara el desastre, quién ejecuta cada paso y quién comunica."],
              ["Presupuesto", "El costo de la solución debe ser proporcional al costo de la caída."],
              ["Cumplimiento normativo", "Retención de datos y requisitos legales o contractuales."]
            ]
          }
        ],
        contenidoExtendido: "<p><strong>Ejemplo:</strong> si una tienda en línea pierde 10,000 pesos por hora de caída y puede soportar como máximo 2 horas sin servicio, su RTO es de 2 horas. Si tolera perder a lo mucho 15 minutos de pedidos, su RPO es de 15 minutos.</p>"
      },
      {
        subtitulo: "2. DRP: implementación",
        descripcion: "Con los requerimientos claros se implementa la infraestructura y los procedimientos para cumplirlos. Una regla muy usada para los respaldos es la 3-2-1: tres copias de los datos, en dos tipos de medio distintos, con una copia fuera del sitio principal.",
        tablas: [
          {
            encabezados: ["Elemento", "Descripción"],
            filas: [
              ["Sitio alterno", "Frío: espacio sin equipos, tarda días en levantarse. Tibio: equipos instalados pero con datos desactualizados, tarda horas. Caliente: réplica en funcionamiento, conmutación en minutos."],
              ["Respaldos fuera del sitio", "Copias en otra ubicación o en la nube, idealmente inmutables para resistir ransomware."],
              ["Replicación", "Réplicas locales o remotas según el RPO exigido."],
              ["Runbooks (procedimientos)", "Guías paso a paso para restaurar, escritas para que cualquiera del equipo pueda seguirlas bajo presión."],
              ["Automatización", "Scripts o herramientas que reducen errores y acortan el RTO."],
              ["Capacitación y contactos", "El equipo debe conocer su rol y tener a mano los datos de contacto de proveedores y responsables."]
            ]
          }
        ]
      },
      {
        subtitulo: "3. DRP: pruebas",
        descripcion: "Un plan que nunca se probó es una suposición. Las pruebas confirman que los respaldos se pueden restaurar, que los procedimientos están completos y que los tiempos reales cumplen el RTO y el RPO. Se repiten periódicamente y cada vez que cambia la infraestructura.",
        tablas: [
          {
            encabezados: ["Tipo de prueba", "Qué se hace", "Costo / riesgo"],
            filas: [
              ["Revisión documental", "Se lee el plan buscando huecos y datos desactualizados.", "Muy bajo"],
              ["Simulacro de escritorio (tabletop)", "El equipo recorre un escenario de desastre hablando, sin ejecutar nada.", "Bajo"],
              ["Prueba de restauración", "Se restaura un respaldo en un entorno aparte y se valida la información.", "Medio"],
              ["Prueba de failover", "Se conmuta el servicio al sitio alterno en condiciones controladas.", "Medio–alto"],
              ["Simulacro completo", "Se simula la pérdida del sitio principal y se opera desde el alterno.", "Alto"]
            ]
          }
        ],
        contenidoExtendido: "<p><strong>Regla clave:</strong> un respaldo que no se ha probado restaurar no se puede considerar un respaldo. Registra cuánto tardó cada prueba y qué falló para mejorar el plan.</p>"
      },
      {
        subtitulo: "4. Técnicas de respaldo: lógicos, físicos, en frío y en caliente",
        descripcion: "Hay dos clasificaciones que se cruzan. Según qué se copia, el respaldo puede ser lógico (se exportan los objetos y datos como sentencias SQL u otro formato) o físico (se copian los archivos de la base tal como están en disco). Según el estado del servicio, puede ser en frío (con la base detenida) o en caliente (con la base en operación).",
        tablas: [
          {
            encabezados: ["Tipo", "Descripción", "Ventajas", "Desventajas"],
            filas: [
              ["Lógico", "Exporta estructura y datos (pg_dump, mysqldump, Data Pump de Oracle).", "Portable entre versiones y motores; permite restaurar objetos individuales.", "Lento en bases grandes; la restauración reconstruye índices."],
              ["Físico", "Copia de archivos de datos y logs (pg_basebackup, RMAN, copia de volumen).", "Rápido en bases grandes; permite recuperación a un punto en el tiempo.", "Atado a la misma versión y arquitectura; restaura todo el clúster."],
              ["En frío (offline)", "Se detiene el servicio y se copian los archivos.", "Simple y consistente por naturaleza.", "Requiere parar el servicio; inviable en operación continua."],
              ["En caliente (online)", "Se respalda con el servicio en funcionamiento.", "Sin interrupción; necesario en sistemas 7×24.", "Requiere mecanismos de consistencia (logs archivados, snapshots)."]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "bash",
            contenido: `# PostgreSQL
pg_dump -Fc ventas -f ventas.dump                    # lógico (formato personalizado)
pg_basebackup -D /respaldos/base -Ft -z -P           # físico en caliente

# MySQL (InnoDB): lógico consistente sin bloquear
mysqldump --single-transaction --routines ventas > ventas.sql`
          },
          {
            lenguaje: "sql",
            contenido: `-- SQL Server
BACKUP DATABASE ventas TO DISK = 'D:\\respaldos\\ventas_full.bak' WITH CHECKSUM;
BACKUP DATABASE ventas TO DISK = 'D:\\respaldos\\ventas_dif.bak' WITH DIFFERENTIAL;
BACKUP LOG ventas TO DISK = 'D:\\respaldos\\ventas_log.trn';`
          }
        ]
      },
      {
        subtitulo: "5. Factores al elegir la estrategia de respaldo",
        descripcion: "No existe una estrategia única: depende de cómo opera la base y de cuánto se puede perder. Estos son los factores que se evalúan.",
        tablas: [
          {
            encabezados: ["Factor", "Qué implica"],
            filas: [
              ["Tipo de operación (7×24)", "Si la base nunca se detiene, solo sirven respaldos en caliente. Si hay ventanas de mantenimiento, se pueden usar respaldos en frío."],
              ["Consistencia de datos (sin pérdidas)", "Si no se puede perder ni una transacción, se necesita archivar los logs de forma continua y, a veces, replicación síncrona."],
              ["Respaldo total e incremental", "Total (completo): copia todo. Diferencial: lo que cambió desde el último total. Incremental: lo que cambió desde el último respaldo de cualquier tipo. Los incrementales son más pequeños y rápidos, pero la restauración requiere más piezas."],
              ["Sesiones concurrentes", "Mientras se respalda hay usuarios modificando datos; el método debe tomar una vista consistente (por ejemplo, con una instantánea de la transacción) sin bloquear a todos."],
              ["Consistencia del respaldo", "El respaldo debe representar un único punto en el tiempo y poder restaurarse. Se valida con checksums y restauraciones de prueba."],
              ["Log archive (archivado de logs)", "Guardar de forma continua los logs de transacciones permite recuperar hasta un instante exacto; es la base de la recuperación a un punto en el tiempo."],
              ["Calendarización", "Cuándo y con qué frecuencia respaldar, en horarios de baja carga, y por cuánto tiempo conservar cada copia (retención)."]
            ]
          },
          {
            encabezados: ["Ejemplo de calendario", "Frecuencia"],
            filas: [
              ["Respaldo total", "Domingo, 2:00 a. m."],
              ["Respaldo diferencial o incremental", "Lunes a sábado, 2:00 a. m."],
              ["Archivado de logs de transacciones", "Continuo (o cada pocos minutos)"],
              ["Prueba de restauración", "Mensual"],
              ["Retención", "7 diarios, 4 semanales, 12 mensuales (esquema abuelo–padre–hijo)"]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "text",
            contenido: `# postgresql.conf — archivado continuo de WAL (base de la recuperación a un punto en el tiempo)
archive_mode = on
archive_command = 'cp %p /archivo_wal/%f'`
          }
        ]
      },
      {
        subtitulo: "6. Técnicas de recuperación: total y parcial",
        descripcion: "Recuperar es llevar la base a un estado válido a partir de los respaldos. Puede ser total, cuando se restaura toda la base o el clúster, o parcial, cuando solo se restauran ciertos objetos o archivos. Además, la recuperación puede llegar hasta el último momento posible o detenerse en un instante concreto.",
        tablas: [
          {
            encabezados: ["Opción", "Cuándo se usa", "Resultado"],
            filas: [
              ["Recuperación total", "Pérdida del servidor, disco o base completa.", "Se restaura el respaldo completo y se aplican los logs."],
              ["Recuperación parcial", "Se perdió o dañó un objeto, un tablespace o un archivo de datos.", "Se restaura solo esa parte, sin afectar al resto."],
              ["Hasta el último instante (roll forward completo)", "Falla física con logs íntegros.", "Sin pérdida de transacciones confirmadas."],
              ["A un punto en el tiempo (PITR)", "Error lógico, como un borrado accidental a las 14:30.", "Se recupera hasta un momento antes del error."]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "bash",
            contenido: `# PostgreSQL — recuperación a un punto en el tiempo (PITR)
# 1) Restaurar la copia base en el directorio de datos
# 2) En postgresql.conf:
#      restore_command      = 'cp /archivo_wal/%f %p'
#      recovery_target_time = '2026-12-10 14:29:00'
# 3) Crear el archivo señal y arrancar el servicio
touch /var/lib/postgresql/data/recovery.signal
sudo systemctl start postgresql`
          }
        ]
      },
      {
        subtitulo: "7. Procedimiento para recuperar objetos de la base de datos",
        descripcion: "Cuando solo se perdió una tabla, no tiene sentido restaurar toda la base encima de producción. Lo habitual es restaurar el respaldo en una base temporal, comprobar los datos y copiar de allí el objeto que se necesita.",
        tablas: [
          {
            encabezados: ["Paso", "Acción"],
            filas: [
              ["1", "Detener o limitar los cambios sobre el objeto afectado y anotar la hora del incidente."],
              ["2", "Identificar el respaldo más reciente anterior al incidente."],
              ["3", "Restaurarlo en una base o servidor temporal, nunca sobre producción."],
              ["4", "Verificar que el objeto y sus datos estén correctos."],
              ["5", "Copiar el objeto a producción (exportar/importar o INSERT ... SELECT) y recrear índices, permisos y dependencias."],
              ["6", "Validar con la aplicación y documentar la causa para prevenir que se repita."]
            ]
          }
        ],
        codigo: [
          {
            lenguaje: "bash",
            contenido: `# Restaurar una sola tabla desde un respaldo lógico (PostgreSQL)
createdb ventas_temp
pg_restore -d ventas_temp -t pedidos ventas.dump

# Luego, pasar solo la tabla a producción
pg_dump -t pedidos ventas_temp | psql ventas`
          }
        ],
        contenidoExtendido: "<p><strong>Atajos según el motor:</strong> Oracle ofrece Flashback para recuperar tablas borradas o consultar datos como estaban en el pasado, y SQL Server permite restaurar a un punto en el tiempo con el respaldo de logs. Disponibilidad y límites dependen de la versión y la edición.</p>"
      },
      {
        subtitulo: "8. Alternativas y complementos al respaldo: standby, replicación y arreglos de disco",
        descripcion: "Los respaldos tardan en restaurarse. Para reducir el RTO se mantiene una copia casi al día lista para usarse. Una base standby (en espera) es una copia que recibe continuamente los logs de la base principal; si esta falla, se promueve a primaria. Puede ser caliente (acepta consultas de solo lectura) o tibia/fría (solo espera). Estas técnicas complementan a los respaldos, no los reemplazan.",
        tablas: [
          {
            encabezados: ["Alternativa", "Cómo funciona", "Ejemplos", "Limitación"],
            filas: [
              ["Base standby física", "Réplica binaria que aplica los logs del primario.", "Streaming replication de PostgreSQL, Oracle Data Guard, SQL Server Always On", "Replica también los errores lógicos (un DROP TABLE)."],
              ["Standby con retraso", "Réplica que aplica los cambios con una demora planeada (por ejemplo, 1 hora).", "recovery_min_apply_delay en PostgreSQL", "Da margen para recuperar errores humanos recientes."],
              ["Log shipping", "Se envían y aplican los logs periódicamente en otro servidor.", "SQL Server log shipping", "RPO igual al intervalo de envío."],
              ["Replicación lógica", "Replica tablas o filas concretas.", "Publicaciones y suscripciones", "No sustituye un respaldo completo."],
              ["Arreglos de disco (RAID)", "Combinan varios discos para tolerar la falla de alguno.", "RAID 1, 5, 6, 10", "Protegen contra fallas de disco, no contra borrados, corrupción lógica ni ransomware."]
            ]
          },
          {
            encabezados: ["Nivel RAID", "Esquema", "Tolera la falla de"],
            filas: [
              ["RAID 0", "Reparto de datos entre discos (striping), sin redundancia.", "Ningún disco (más rápido, pero más riesgoso)"],
              ["RAID 1", "Espejo: cada dato se guarda en dos discos.", "1 disco"],
              ["RAID 5", "Reparto con paridad distribuida (mínimo 3 discos).", "1 disco"],
              ["RAID 6", "Doble paridad (mínimo 4 discos).", "2 discos"],
              ["RAID 10", "Espejos combinados con reparto (mínimo 4 discos).", "1 disco por cada espejo"]
            ]
          }
        ],
        contenidoExtendido: "<p><strong>Resumen:</strong> el RAID protege contra fallas de hardware; las réplicas y standby, contra la caída de un servidor o sitio; y los respaldos, contra errores humanos, corrupción y ataques. Un diseño sólido combina las tres capas.</p>"
      }
    ]
  }
);
