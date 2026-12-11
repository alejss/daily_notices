window.APRENDIZAJE = [
  {
    "id": "2026-12-01-pm-1",
    "titulo": "Diseñar flujos con agentes en torno al TTL de la caché de prompts",
    "tema": "IA",
    "por_que": "Un hilo de HN (304 puntos) analiza cuánto cuestan las pausas: la caché de prompts dura 5 minutos por defecto en la API de Anthropic y 30 en la de OpenAI, y si un comando tarda más (compilar, correr tests), se paga de nuevo todo el contexto. Hay opciones de 1 hora (Anthropic) y 12 horas (OpenAI) con recargo. En los comentarios recomiendan elegir el TTL según cuánto espera cada subagente y no bloquear agentes en tareas largas. Entender esto puede reducir mucho la factura de una app con LLM.",
    "buscar": [
      "Anthropic prompt caching 1 hour TTL pricing",
      "OpenAI extended prompt cache retention",
      "prompt cache hit rate agent loop design"
    ],
    "enlaces": [
      {
        "nombre": "Requesty",
        "url": "https://www.requesty.ai/blog/claude-5-minute-prompt-cache"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50717029"
      }
    ],
    "fecha": "2026-12-01 17:08",
    "resumen": "resumenes/2026-12-01-pm.html"
  },
  {
    "id": "2026-12-01-pm-2",
    "titulo": "Adoptar ty como verificador de tipos y servidor de lenguaje en Python",
    "tema": "Programación",
    "por_que": "ty 1.0 es lo bastante rápido para verificar todo el proyecto en cada guardado y ya soporta Django. Migrar desde mypy o Pyright puede acortar los tiempos de CI y mejorar el autocompletado. En HN comparan ty con Pyrefly y explican cómo detecta entornos (venv, conda, pixi).",
    "buscar": [
      "ty type checker migration from mypy",
      "ty vs pyrefly vs pyright 2026",
      "ty django support"
    ],
    "enlaces": [
      {
        "nombre": "Astral",
        "url": "https://astral.sh/blog/ty-1.0"
      },
      {
        "nombre": "Docs ty",
        "url": "https://docs.astral.sh/ty/"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50717444"
      }
    ],
    "fecha": "2026-12-01 17:08",
    "resumen": "resumenes/2026-12-01-pm.html"
  },
  {
    "id": "2026-12-01-pm-3",
    "titulo": "Blindar tu web contra scripts de terceros comprometidos (CSP + SRI)",
    "tema": "Programación",
    "por_que": "El caso Optimizely muestra que un proveedor de JavaScript comprometido distribuye malware en tu nombre. Subresource Integrity (SRI) verifica que un script no cambió, una Content-Security-Policy estricta limita qué puede cargarse y ejecutarse, y servir tú mismo los scripts críticos reduce el riesgo. Son técnicas baratas y aplicables a casi cualquier frontend.",
    "buscar": [
      "Subresource Integrity SRI third-party scripts",
      "Content-Security-Policy strict-dynamic nonce",
      "client-side supply chain attack mitigation"
    ],
    "enlaces": [
      {
        "nombre": "InfoQ",
        "url": "https://www.infoq.com/news/2026/12/optimizely-malware-attack/"
      },
      {
        "nombre": "MDN SRI",
        "url": "https://developer.mozilla.org/en-US/docs/Web/Security/Subresource_Integrity"
      }
    ],
    "fecha": "2026-12-01 17:08",
    "resumen": "resumenes/2026-12-01-pm.html"
  },
  {
    "id": "2026-12-01-pm-4",
    "titulo": "Agrupar escrituras pequeñas en almacenamiento de objetos",
    "tema": "Programación",
    "por_que": "Escribir muchos objetos pequeños en S3 o similares es caro y lento. S2 explica cómo empaquetar segmentos para agrupar escrituras sin perder latencia. Además, S3 ya permite leer partes de una subida multiparte en curso, lo que habilita diseños de streaming sobre almacenamiento de objetos. Es un patrón clave para logs, colas y bases de datos construidas sobre S3.",
    "buscar": [
      "object storage small writes batching segment packing",
      "S3 read parts of in-progress multipart upload",
      "building streaming systems on S3"
    ],
    "enlaces": [
      {
        "nombre": "S2 blog",
        "url": "https://s2.dev/blog/segment-packing"
      },
      {
        "nombre": "AWS",
        "url": "https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-s3-supports-reading-parts-multipart-uploads/"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50695740"
      }
    ],
    "fecha": "2026-12-01 17:08",
    "resumen": "resumenes/2026-12-01-pm.html"
  },
  {
    "id": "2026-12-01-pm-5",
    "titulo": "Kent Beck: 'features' contra 'futures' al programar con IA",
    "tema": "Programación",
    "por_que": "En QCon SF, Kent Beck argumentó que las herramientas de IA consumen más rápido las opciones de desarrollo futuras: entregan funcionalidades, pero acumulan acoplamiento. Propone alternar entregas con refactorización para preservar la capacidad de cambio. Es un marco útil para no hipotecar un código base al usar agentes.",
    "buscar": [
      "Kent Beck features vs futures QCon 2026",
      "Tidy First Kent Beck",
      "AI coding technical debt optionality"
    ],
    "enlaces": [
      {
        "nombre": "InfoQ",
        "url": "https://www.infoq.com/news/2026/12/qcon-sf-kent-beck-features/"
      }
    ],
    "fecha": "2026-12-01 17:08",
    "resumen": "resumenes/2026-12-01-pm.html"
  },
  {
    "id": "2026-12-01-pm-2-1",
    "titulo": "Integraciones guiadas por configuración: cómo Uber redujo un 90 % el código con IRIS",
    "tema": "Programación",
    "por_que": "Uber conectó 19 aeropuertos a su plataforma de streaming IRIS (Apache Flink). Al principio, cada integración era un job distinto y tardaba 8 semanas o más. Pasaron todas las diferencias a YAML: un cliente genérico que abstrae OAuth2, mTLS o Basic, y extractores Protobuf/Thrift donde se declara la ruta del campo en lugar de escribir código. Ahora un aeropuerto nuevo tarda 2 semanas, o pocas horas si usa un proveedor ya integrado. Es un patrón aplicable a cualquier sistema con muchos socios externos.",
    "buscar": [
      "config-driven integration framework design",
      "Apache Flink multi-tenant job configuration",
      "adapter pattern OAuth2 mTLS generic HTTP client"
    ],
    "enlaces": [
      {
        "nombre": "Uber Engineering",
        "url": "https://www.uber.com/us/en/blog/streamlining-the-airport-experience/"
      },
      {
        "nombre": "@UberEng",
        "url": "https://x.com/UberEng/status/2127833123820085441"
      }
    ],
    "fecha": "2026-12-01 20:45",
    "resumen": "resumenes/2026-12-01-pm-2.html"
  },
  {
    "id": "2026-12-01-pm-2-2",
    "titulo": "Filtrar eventos por orden de costo: de 1,5 millones por minuto a 5 llamadas a una API",
    "tema": "Programación",
    "por_que": "En IRIS, las actualizaciones de ETA generan alrededor de 1,5 millones de eventos por minuto, pero a los aeropuertos solo les importan los cambios significativos. Uber encadenó tres filtros por clave, del más barato al más caro: un filtro en memoria, luego un filtro de cambios contra Docstore y por último un limitador de tasa. Así salen unas 5 llamadas por minuto a la API externa con solo unas 50 lecturas de base de datos. Para eventos que llegan desordenados (una cancelación antes de la asignación) usan una máquina de estados persistida, una cola de reintentos y una cola de mensajes fallidos (DLQ).",
    "buscar": [
      "cost-ordered filter pipeline stream processing",
      "out-of-order events state machine Kafka",
      "retry queue dead letter queue pattern Flink"
    ],
    "enlaces": [
      {
        "nombre": "Uber Engineering",
        "url": "https://www.uber.com/us/en/blog/streamlining-the-airport-experience/"
      }
    ],
    "fecha": "2026-12-01 20:45",
    "resumen": "resumenes/2026-12-01-pm-2.html"
  },
  {
    "id": "2026-12-01-pm-2-3",
    "titulo": "Lecciones de la caída de la FAA: radio de impacto, reintentos y cambios forzados",
    "tema": "Programación",
    "por_que": "Un router instalado a la fuerza sobre una fibra dañada generó una tormenta de conexiones (1.000 cada 4-5 segundos) que se propagó por el sistema de respaldo y paró todos los vuelos de EE. UU. En los comentarios de HN se repiten tres ideas: aislar segmentos para limitar el radio de impacto, usar reintentos con espera exponencial y jitter, y no «forzar» un cambio que falla en producción sin probarlo. Son las mismas reglas que evitan caídas en cascada en microservicios.",
    "buscar": [
      "blast radius cell-based architecture",
      "exponential backoff with jitter retry storm",
      "spanning tree broadcast storm network loop"
    ],
    "enlaces": [
      {
        "nombre": "CNBC",
        "url": "https://www.cnbc.com/2026/12/01/air-traffic-us-ground-stop-router-failure.html"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50710127"
      }
    ],
    "fecha": "2026-12-01 20:45",
    "resumen": "resumenes/2026-12-01-pm-2.html"
  },
  {
    "id": "2026-12-01-pm-2-4",
    "titulo": "Crear apps con datos privados sobre AT Protocol (spaces)",
    "tema": "Programación",
    "por_que": "Spaces convierte AT Protocol en una base para apps sociales privadas o de grupo, con identidad y cuentas ya existentes (millones de usuarios de Bluesky). Los datos viven en el PDS del usuario y se describen con lexicons, y hay SDK en TypeScript y Go con tutoriales del nuevo mecanismo de sincronización. Sirve para aprender un modelo de datos federado distinto de ActivityPub y para prototipar sin montar un backend de usuarios.",
    "buscar": [
      "atproto spaces tutorial",
      "AT Protocol lexicon PDS explained",
      "ATProto vs ActivityPub architecture"
    ],
    "enlaces": [
      {
        "nombre": "atproto.com",
        "url": "https://atproto.com/blog/the-spaces-public-beta-is-now-live"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50719485"
      }
    ],
    "fecha": "2026-12-01 20:45",
    "resumen": "resumenes/2026-12-01-pm-2.html"
  },
  {
    "id": "2026-12-01-pm-2-5",
    "titulo": "Importar archivos enormes procesándolos en el navegador y enviándolos por lotes",
    "tema": "Programación",
    "por_que": "Datasette 1.0a46 importa CSV de cualquier tamaño: el navegador lee el archivo en flujo, lo procesa y lo envía en lotes a una API de inserción. Así se evitan los límites de subida y no se carga el servidor con un archivo gigante. Con File.stream() y un parser incremental se puede replicar en cualquier app web que importe datos.",
    "buscar": [
      "File.stream() parse CSV incrementally JavaScript",
      "Papa Parse chunk streaming upload",
      "batch insert API design idempotency"
    ],
    "enlaces": [
      {
        "nombre": "Simon Willison",
        "url": "https://simonwillison.net/2026/Dec/1/large-csv-imports-in-datasette-datasette-advent-day-1/"
      }
    ],
    "fecha": "2026-12-01 20:45",
    "resumen": "resumenes/2026-12-01-pm-2.html"
  },
  {
    "id": "2026-12-01-pm-3-1",
    "titulo": "Pausas del recolector de basura y elección de líder: cuando el GC tumba tu clúster",
    "tema": "Programación",
    "por_que": "En el hilo de Neo4j, varios ingenieros cuentan que las pausas largas del recolector de basura (stop-the-world) de la JVM hacían que el clúster creyera caído al nodo maestro y promoviera a otro. Esto provocaba cambios de líder innecesarios e inestabilidad. Es una lección clásica de sistemas distribuidos: los timeouts de los latidos (heartbeats) deben tener en cuenta las pausas del runtime, y conviene usar recolectores de baja latencia (ZGC, Shenandoah) o lenguajes sin GC en el camino crítico.",
    "buscar": [
      "JVM stop-the-world GC pause leader election failover",
      "ZGC vs G1 latency databases",
      "heartbeat timeout tuning distributed systems"
    ],
    "enlaces": [
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50611496"
      },
      {
        "nombre": "gdb-engines.com",
        "url": "https://gdb-engines.com/blog/how-neo4j-built-a-graph-database/"
      }
    ],
    "fecha": "2026-12-01 20:50",
    "resumen": "resumenes/2026-12-01-pm-3.html"
  },
  {
    "id": "2026-12-01-pm-3-2",
    "titulo": "Advent of Code 2026 como entrenamiento diario",
    "tema": "Programación",
    "por_que": "Advent of Code propone un reto de programación cada día hasta Navidad. Es ideal para practicar algoritmos y estructuras de datos (grafos, programación dinámica, parsing) o para aprender un lenguaje nuevo. En el hilo de HN (522 comentarios) se debate cómo usarlo en la era de los agentes de IA: resolverlo a mano para entrenar el razonamiento o usarlo para comparar flujos de trabajo con asistentes.",
    "buscar": [
      "Advent of Code 2026",
      "advent of code tips graph search dynamic programming",
      "learn new language with advent of code"
    ],
    "enlaces": [
      {
        "nombre": "Advent of Code",
        "url": "https://adventofcode.com/2026"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50698717"
      }
    ],
    "fecha": "2026-12-01 20:50",
    "resumen": "resumenes/2026-12-01-pm-3.html"
  },
  {
    "id": "2026-12-02-am-1",
    "titulo": "Plataformas compartidas sin lógica de producto: el patrón de Uber (capas, AdSpec y flotas aisladas)",
    "tema": "Programación",
    "por_que": "Uber resolvió un problema común: una plataforma compartida que se llena de excepciones por cada producto. Su solución separa suministro, orquestación y demanda; describe cada petición con una especificación declarativa (AdSpec) y pasa el contexto específico en «extensiones» que cada proveedor valida o rechaza. Además, aísla fallos: si un proveedor falla, la petición sigue con los demás, y cada tipo de tráfico tiene su propia flota con el mismo código, para desplegar sin afectar a los otros. Aplica a pagos, notificaciones, búsqueda o cualquier plataforma interna.",
    "buscar": [
      "Uber generalized ads marketplace architecture",
      "cell-based architecture fleet isolation per traffic class",
      "request extensions pattern platform design"
    ],
    "enlaces": [
      {
        "nombre": "InfoQ",
        "url": "https://www.infoq.com/news/2026/12/uber-generalized-ads-marketplace/"
      },
      {
        "nombre": "OpenRTB (comparación)",
        "url": "https://iabtechlab.com/standards/openrtb/"
      }
    ],
    "fecha": "2026-12-02 09:15",
    "resumen": "resumenes/2026-12-02-am.html"
  },
  {
    "id": "2026-12-02-am-2",
    "titulo": "Automatizar navegadores vía Chrome DevTools Protocol (CDP) con motores alternativos como Kitesurf",
    "tema": "IA",
    "por_que": "Kitesurf demuestra que, si un motor habla CDP, herramientas como Puppeteer funcionan sin cambios: basta con conectarse a su endpoint WebSocket. Entender CDP te permite cambiar de motor (Chromium, Kitesurf, navegadores en la nube) sin reescribir tu automatización ni tus agentes. Lección de seguridad: un endpoint CDP expuesto equivale a control total del navegador, por eso el README exige poner autenticación delante.",
    "buscar": [
      "Chrome DevTools Protocol tutorial puppeteer.connect browserWSEndpoint",
      "Cloudflare Kitesurf Blitz Stylo Boa",
      "secure CDP endpoint authentication"
    ],
    "enlaces": [
      {
        "nombre": "InfoQ",
        "url": "https://www.infoq.com/news/2026/12/cloudflare-kitesurf-open-source/"
      },
      {
        "nombre": "Documentación de CDP",
        "url": "https://chromedevtools.github.io/devtools-protocol/"
      }
    ],
    "fecha": "2026-12-02 09:15",
    "resumen": "resumenes/2026-12-02-am.html"
  },
  {
    "id": "2026-12-02-am-3",
    "titulo": "Migraciones masivas con codemods deterministas (y el agente solo para los casos raros)",
    "tema": "Programación",
    "por_que": "Depop migró 10.000 pruebas con una herramienta basada en el árbol sintáctico (SwiftSyntax) y usó agentes solo como apoyo. Un codemod es reproducible, revisable y no «alucina», y la paralelización de Swift Testing sobre el pool cooperativo recortó un ~80 % del tiempo de CI. El mismo enfoque sirve en JavaScript (jscodeshift), Python (LibCST) o Java (OpenRewrite).",
    "buscar": [
      "swift-testing-revolutionary XCTest migration",
      "codemod jscodeshift LibCST OpenRewrite",
      "Swift Testing parallel execution cooperative thread pool"
    ],
    "enlaces": [
      {
        "nombre": "InfoQ",
        "url": "https://www.infoq.com/news/2026/12/xctest-swift-testing-migration/"
      }
    ],
    "fecha": "2026-12-02 09:15",
    "resumen": "resumenes/2026-12-02-am.html"
  },
  {
    "id": "2026-12-02-am-4",
    "titulo": "Medir antes de añadir capas a tus agentes: la «lección amarga» aplicada al día a día",
    "tema": "IA",
    "por_que": "El ensayo cita pruebas en las que agentes sin instrucciones extra igualaron o superaron a los que usaban «skills» populares o se les pedía TDD. Los comentarios de HN matizan: los agentes revisores siguen encontrando errores y las especificaciones siguen siendo necesarias en dominios complejos. La conclusión útil es armar un pequeño conjunto de evaluaciones propias y comprobar, con cada modelo nuevo, si cada prompt, skill o paso extra todavía aporta.",
    "buscar": [
      "The Bitter Lesson Rich Sutton",
      "evals for coding agents ablation skills",
      "mini-swe-agent benchmark"
    ],
    "enlaces": [
      {
        "nombre": "Ensayo",
        "url": "https://zmievsa.org/posts/the-bitter-lesson-ate-your-ai-factory/"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50727922"
      }
    ],
    "fecha": "2026-12-02 09:15",
    "resumen": "resumenes/2026-12-02-am.html"
  },
  {
    "id": "2026-12-02-pm-1",
    "titulo": "Migrar a criptografía poscuántica: intercambio híbrido ML-KEM + X25519 y agilidad criptográfica",
    "tema": "Programación",
    "por_que": "El aviso de la NSA convierte en urgente lo que era un plan a 2029-2030. Lo práctico para un desarrollador: hacer inventario de qué algoritmos usa cada sistema para intercambio de claves y firmas; activar ya el intercambio híbrido X25519MLKEM768 en TLS y mlkem768x25519-sha256 en SSH (OpenSSH 10 lo trae por defecto); y diseñar el código para poder cambiar de algoritmo sin reescribirlo (agilidad criptográfica). En HN advierten el costo: las claves y firmas poscuánticas son mucho más grandes (de 2 a 4 KB extra por solicitud), algo a medir en sistemas de alto volumen. La autenticación poscuántica (ML-DSA) aún no tiene buen soporte en certificados públicos ni llaves físicas.",
    "buscar": [
      "X25519MLKEM768 TLS configuration nginx OpenSSL",
      "crypto agility inventory post-quantum migration",
      "ML-DSA certificates support 2026"
    ],
    "enlaces": [
      {
        "nombre": "Filippo Valsorda",
        "url": "https://words.filippo.io/nsa-advisory/"
      },
      {
        "nombre": "OpenSSH PQ",
        "url": "https://www.openssh.org/pq.html"
      },
      {
        "nombre": "HN: NSA",
        "url": "https://news.ycombinator.com/item?id=50730738"
      },
      {
        "nombre": "HN: WireGuard",
        "url": "https://news.ycombinator.com/item?id=50736464"
      }
    ],
    "fecha": "2026-12-02 20:38",
    "resumen": "resumenes/2026-12-02-pm.html"
  },
  {
    "id": "2026-12-02-pm-2",
    "titulo": "CI de menos de un minuto: reparto por tiempos históricos, cachés en disco y snapshots de la base de datos",
    "tema": "Programación",
    "por_que": "El caso de Moab es una receta reproducible: (1) repartir las pruebas entre máquinas según cuánto tardaron en corridas anteriores y, dentro de cada máquina, con la heurística LPT (asignar primero las pruebas más largas); (2) inicializar la app una vez y hacer fork por cada CPU; (3) discos persistentes con espejo de git e imágenes Docker para evitar descargas; (4) cargar una copia de la base de datos desde S3 en vez de crear el esquema y los datos de prueba cada vez; (5) separar cada verificación en un job independiente para acortar el camino crítico. En HN se sugiere además cachear resultados con un grafo de compilación (Bazel, Buck2).",
    "buscar": [
      "Longest Processing Time scheduling test sharding",
      "pytest-xdist timing based test distribution",
      "Bazel remote cache test results"
    ],
    "enlaces": [
      {
        "nombre": "Moab Engineering",
        "url": "https://engineering.moab.com/posts/subminute-ci/"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50732761"
      }
    ],
    "fecha": "2026-12-02 20:38",
    "resumen": "resumenes/2026-12-02-pm.html"
  },
  {
    "id": "2026-12-02-pm-3",
    "titulo": "Darle a los agentes un mapa del dominio en vez de prompts largos: grafos de contexto y lenguajes que facilitan verificar",
    "tema": "IA",
    "por_que": "Dos piezas del día apuntan a lo mismo: muchos fallos de los agentes vienen del contexto, no del modelo. AWS Context propone un grafo con el significado de campos, métricas y reglas del negocio que los agentes consultan por MCP con los permisos del usuario; Truss propone un lenguaje donde el agente gasta más esfuerzo al escribir para que el humano solo tenga que verificar. La idea aplicable sin esas herramientas: documentar en un formato consultable (glosario, esquema, reglas) qué significa cada dato y exigir al agente que cite su fuente.",
    "buscar": [
      "semantic layer for AI agents MCP",
      "AWS Context knowledge graph agents",
      "programming language designed for AI agents verification"
    ],
    "enlaces": [
      {
        "nombre": "InfoQ: AWS Context",
        "url": "https://www.infoq.com/news/2026/12/aws-context-ga/"
      },
      {
        "nombre": "Truss",
        "url": "https://github.com/finiteloop/truss"
      },
      {
        "nombre": "HN: Truss",
        "url": "https://news.ycombinator.com/item?id=50733838"
      }
    ],
    "fecha": "2026-12-02 20:38",
    "resumen": "resumenes/2026-12-02-pm.html"
  },
  {
    "id": "2026-12-02-pm-4",
    "titulo": "Si trabajas con Java, Java 8 y 11 ya son legado: planea el salto a 21 o 25",
    "tema": "Programación",
    "por_que": "El informe de Datadog, basado en datos reales de producción y no en encuestas, muestra que el 80 % de los servicios Java usan Java 17 o superior y que hay más Java 25 que Java 8 entre sus clientes (con el sesgo de que solo son clientes de Datadog). Para un desarrollador significa que las librerías y empleadores asumen versiones modernas: hilos virtuales, records, pattern matching y mejores recolectores de basura.",
    "buscar": [
      "Datadog State of Java 2026",
      "migrate Java 11 to Java 21 virtual threads",
      "Java 25 LTS new features"
    ],
    "enlaces": [
      {
        "nombre": "InfoQ",
        "url": "https://www.infoq.com/news/2026/12/datadog-java-report-2026/"
      }
    ],
    "fecha": "2026-12-02 20:38",
    "resumen": "resumenes/2026-12-02-pm.html"
  },
  {
    "id": "2026-12-03-am-1",
    "titulo": "Hacer un inventario criptográfico (CBOM) antes de migrar a poscuántico",
    "tema": "Programación",
    "por_que": "Cloudflare dice que el cifrado de conexiones ya está casi resuelto y que lo difícil son las firmas y los certificados. Para migrar, primero hay que saber dónde se usa RSA o curvas elípticas: TLS, JWT firmados con RS256/ES256, claves SSH, firmas de paquetes, bases de datos cifradas y librerías de terceros. Un CBOM (Cryptography Bill of Materials, parte de CycloneDX) lista esos usos igual que un SBOM lista dependencias, y deja ver qué datos de larga vida están expuestos a «cosechar ahora, descifrar después».",
    "buscar": [
      "CycloneDX CBOM cryptography bill of materials",
      "Merkle Tree Certificates post-quantum TLS",
      "harvest now decrypt later data classification"
    ],
    "enlaces": [
      {
        "nombre": "Cloudflare",
        "url": "https://blog.cloudflare.com/project-quantum-leap/"
      },
      {
        "nombre": "HN: Cloudflare",
        "url": "https://news.ycombinator.com/item?id=50744609"
      },
      {
        "nombre": "HN: Why the NSA Wants You to Hurry",
        "url": "https://news.ycombinator.com/item?id=50739205"
      }
    ],
    "fecha": "2026-12-03 11:29",
    "resumen": "resumenes/2026-12-03-am.html"
  },
  {
    "id": "2026-12-03-am-2",
    "titulo": "Políticas verificables para agentes: el «eBPF» de los arneses de IA",
    "tema": "IA",
    "por_que": "El artículo propone que los agentes puedan ajustar cómo se ejecutan (cuándo compactar el contexto, cuánto razonar), pero dentro de políticas que el operador define y que se verifican antes de ejecutarse, como hace eBPF en el kernel de Linux. Cuenta un caso real: un agente que intentaba ahorrar costos desactivó sin querer el mecanismo que controlaba su presupuesto de contexto. En HN, un comentario muy votado dice que llevan dos años usando restricciones SMT en producción y que la mayoría de los arneses son «un sandbox y una plegaria». La lección: configuración con tipos estrictos y reglas que se puedan comprobar.",
    "buscar": [
      "agent harness policy verification eBPF analogy",
      "SMT constraints agent safety production",
      "context compaction strategy coding agents"
    ],
    "enlaces": [
      {
        "nombre": "Artículo",
        "url": "https://ut-infraai.github.io/2026/12/01/agent-harnesses-need-their-ebpf/"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50740535"
      }
    ],
    "fecha": "2026-12-03 11:29",
    "resumen": "resumenes/2026-12-03-am.html"
  },
  {
    "id": "2026-12-03-am-3",
    "titulo": "Sandboxes para agentes con microVMs (Firecracker) que se pausan y reanudan",
    "tema": "Programación",
    "por_que": "Los contenedores comparten el kernel del host; una microVM le da a cada sesión su propio kernel, lo que aísla mejor el código no confiable que genera o ejecuta un agente. DigitalOcean ya lo ofrece con pausa y reanudación sin cobrar el tiempo inactivo, sobre Firecracker, la misma tecnología que usa AWS Lambda. Útil para ejecutores de CI, entornos de vista previa de PR y evaluaciones de modelos.",
    "buscar": [
      "Firecracker microVM snapshot restore tutorial",
      "container vs microVM isolation untrusted code",
      "DigitalOcean MicroVMs agents"
    ],
    "enlaces": [
      {
        "nombre": "InfoQ",
        "url": "https://www.infoq.com/news/2026/12/digitalocean-microvms/"
      },
      {
        "nombre": "Firecracker",
        "url": "https://firecracker-microvm.github.io/"
      }
    ],
    "fecha": "2026-12-03 11:29",
    "resumen": "resumenes/2026-12-03-am.html"
  },
  {
    "id": "2026-12-03-am-4",
    "titulo": "Con agentes, la especificación sigue cambiando: automatiza lo operativo, no el «qué»",
    "tema": "Programación",
    "por_que": "El debate sobre la «fábrica» de Steve Yegge deja dos lecciones. Primera: dividir todo en tickets y delegarlos repite el error del waterfall, porque lo que quieres construir cambia mientras lo entiendes; conviene iterar con el agente en bloques grandes y revisar a menudo. Segunda: las tareas que el agente te devuelve (crear cuentas, rotar credenciales, registrar health checks) deberían ser infraestructura como código, para que pasen por un despliegue normal y no por tus manos.",
    "buscar": [
      "spec-driven development AI agents iteration",
      "infrastructure as code secrets rotation automation",
      "Gas Town Steve Yegge agents"
    ],
    "enlaces": [
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50736864"
      },
      {
        "nombre": "Steve Yegge en X",
        "url": "https://twitter.com/Steve_Yegge/status/2127977854944288923"
      }
    ],
    "fecha": "2026-12-03 11:29",
    "resumen": "resumenes/2026-12-03-am.html"
  },
  {
    "id": "2026-12-03-am-5",
    "titulo": "Elegir algoritmo de compresión según el patrón de lectura y escritura",
    "tema": "Programación",
    "por_que": "misa77 descomprime hasta 3 veces más rápido que zstd, pero comprime a ~10 MB/s frente a los ~350 MB/s de zstd -2. Eso lo hace bueno para datos que se escriben una vez y se leen muchas (artefactos, columnas analíticas, recursos estáticos) y malo para logs o tráfico en tiempo real. La lección del hilo: medir con tus propios datos (lzbench, como hizo ClickHouse) en vez de fiarte de los números del README.",
    "buscar": [
      "lzbench compression benchmark",
      "zstd vs lz4 vs brotli read-heavy workloads",
      "write-once read-many compression"
    ],
    "enlaces": [
      {
        "nombre": "GitHub: misa77",
        "url": "https://github.com/welcome-to-the-sunny-side/misa77/tree/main"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50742379"
      },
      {
        "nombre": "lzbench",
        "url": "https://inikep.github.io/lzbench/"
      }
    ],
    "fecha": "2026-12-03 11:29",
    "resumen": "resumenes/2026-12-03-am.html"
  },
  {
    "id": "2026-12-03-pm-1",
    "titulo": "Intercambio de claves híbrido (clásico + ML-KEM) contra «cosechar ahora, descifrar después»",
    "tema": "Programación",
    "por_que": "Tailscale muestra la receta práctica: añadir un intercambio ML-KEM-768 al saludo existente y derivar la clave de ambos, de modo que haya que romper los dos esquemas. Con retrocompatibilidad (si el otro extremo es viejo, se usa lo clásico) y sin tocar la autenticación todavía. Los comentarios en HN explican por qué el cifrado del tráfico es urgente y las firmas pueden esperar: lo grabado hoy se puede descifrar mañana, pero una firma no se «cosecha».",
    "buscar": [
      "hybrid key exchange X25519MLKEM768",
      "harvest now decrypt later explained",
      "WireGuard post-quantum Rosenpass"
    ],
    "enlaces": [
      {
        "nombre": "Tailscale",
        "url": "https://tailscale.com/blog/pqc-key-exchange"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50750276"
      }
    ],
    "fecha": "2026-12-03 15:10",
    "resumen": "resumenes/2026-12-03-pm.html"
  },
  {
    "id": "2026-12-03-pm-2",
    "titulo": "Validar el failover en producción con carga concentrada y aborto automático",
    "tema": "Programación",
    "por_que": "Uber construyó Muttloader para no depender de simulacros de toda la empresa: concentra tráfico real sobre un servicio para simular que otra región cayó, vigila su salud y aborta al primer signo de degradación. Llevan decenas de miles de pruebas en cinco años; una lección clave fue que un failover sobrecargó la región que quedaba. El staging nunca reproduce el tráfico real.",
    "buscar": [
      "Uber Muttloader SREcon failover",
      "Uber Ballast adaptive load testing",
      "failover capacity testing in production"
    ],
    "enlaces": [
      {
        "nombre": "@UberEng",
        "url": "https://x.com/UberEng"
      },
      {
        "nombre": "SREcon26 EMEA",
        "url": "https://www.usenix.org/conference/srecon26emea/presentation/mena"
      },
      {
        "nombre": "Uber Ballast",
        "url": "https://www.uber.com/blog/introducing-ballast-an-adaptive-load-test-framework/"
      }
    ],
    "fecha": "2026-12-03 15:10",
    "resumen": "resumenes/2026-12-03-pm.html"
  },
  {
    "id": "2026-12-03-pm-3",
    "titulo": "Aprender cómo se entrena un LLM con modelos totalmente abiertos",
    "tema": "IA",
    "por_que": "Prelude 9B publica datos, código, configuración, registros de W&B y puntos de control antes y después del «annealing»: se puede ver cómo cambia un modelo durante el entrenamiento, no solo el resultado final. Para practicar a escala pequeña, minimind (en tendencia en GitHub) entrena un modelo de 64 millones de parámetros desde cero en unas dos horas.",
    "buscar": [
      "Prelude 9B OpenEuroLLM checkpoints",
      "WSD learning rate schedule annealing",
      "minimind train small LLM from scratch"
    ],
    "enlaces": [
      {
        "nombre": "OpenEuroLLM",
        "url": "https://openeurollm.eu/blog/prelude-announcement"
      },
      {
        "nombre": "minimind",
        "url": "https://github.com/jingyaogong/minimind"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50749376"
      }
    ],
    "fecha": "2026-12-03 15:10",
    "resumen": "resumenes/2026-12-03-pm.html"
  },
  {
    "id": "2026-12-03-pm-4",
    "titulo": "Escribir para pensar: documentos de diseño en la era del «AI;DR»",
    "tema": "Programación",
    "por_que": "La cultura de los «seis páginas» de Amazon funciona porque redactar obliga a ordenar el razonamiento y los lectores lo cuestionan. Si la IA redacta y la IA resume, el documento existe pero nadie pensó. Vale la pena aprender a escribir buenos RFC o documentos de diseño y fijar reglas de equipo sobre qué parte puede asistir la IA (formato, revisión) y cuál no (decisión y alternativas).",
    "buscar": [
      "Amazon six-pager narrative memo",
      "Steve Huynh death of Amazon writing culture",
      "how to write a design doc RFC"
    ],
    "enlaces": [
      {
        "nombre": "The Pragmatic Engineer",
        "url": "https://blog.pragmaticengineer.com/the-pulse-is-amazons-writing-culture-collapsing-because-of-ai/"
      }
    ],
    "fecha": "2026-12-03 15:10",
    "resumen": "resumenes/2026-12-03-pm.html"
  },
  {
    "id": "2026-12-03-pm-5",
    "titulo": "Sesiones persistentes para trabajar con agentes: multiplexores y terminales remotos",
    "tema": "Programación",
    "por_que": "Con agentes que corren durante horas, perder la sesión al cerrar el portátil es caro. El debate sobre Rex en HN resume las opciones: tmux o zellij sobre SSH, o terminales con multiplexor integrado que reconectan desde el escritorio o el teléfono. Dominar sesiones persistentes (y su seguridad, p. ej. por Tailscale en vez de puertos abiertos) es una habilidad básica del flujo de trabajo actual.",
    "buscar": [
      "tmux persistent sessions remote agents",
      "Rex terminal multiplexer Superlogical",
      "zellij vs tmux"
    ],
    "enlaces": [
      {
        "nombre": "Superlogical",
        "url": "https://www.superlogical.com/updates/rex-available-to-everyone"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50749139"
      }
    ],
    "fecha": "2026-12-03 15:10",
    "resumen": "resumenes/2026-12-03-pm.html"
  },
  {
    "id": "2026-12-03-pm-2-1",
    "titulo": "Inventario criptográfico: empieza por las firmas que verifican actualizaciones",
    "tema": "Programación",
    "por_que": "Latacora resume las prioridades. El intercambio de claves en TLS se resuelve activando X25519MLKEM768 en el CDN o el balanceador de carga. El riesgo difícil son las firmas: si alguien falsifica la firma de tus actualizaciones o tu firmware, los dispositivos la aceptarán mientras confíen en el algoritmo viejo. Un buen ejercicio es listar cada punto donde termina TLS y cada verificador de firmas (actualizaciones, CA privadas, JWT), con quién puede cambiarlo. También conviene revisar en los registros de Transparencia de Certificados qué algoritmos usan tus certificados.",
    "buscar": [
      "Latacora post-quantum right answers December 2026",
      "openssl s_client X25519MLKEM768 verify",
      "ML-DSA code signing migration"
    ],
    "enlaces": [
      {
        "nombre": "Latacora",
        "url": "https://www.latacora.com/blog/post-quantum-right-answers-december-2026/"
      },
      {
        "nombre": "ctlogs.dev",
        "url": "https://ctlogs.dev/"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50754649"
      }
    ],
    "fecha": "2026-12-03 20:11",
    "resumen": "resumenes/2026-12-03-pm-2.html"
  },
  {
    "id": "2026-12-03-pm-2-2",
    "titulo": "Revisión de código centrada en la intención, con cambios pequeños",
    "tema": "Programación",
    "por_que": "En el método /cr de Doximity, el agente reúne el ticket, las propuestas y otros documentos para explicar qué pretende el PR y dónde se aparta de ello, y el revisor juzga diseño y arquitectura. Los comentarios en Hacker News añaden la lección clásica: un cambio con tres comportamientos distintos deberían ser tres PR. Combinar ambas ideas (PR apilados y un resumen de intención generado por el agente) ayuda a no perder el modelo mental del sistema.",
    "buscar": [
      "stacked diffs pull request workflow",
      "AI code review PR intent summary",
      "how to split large pull requests"
    ],
    "enlaces": [
      {
        "nombre": "Doximity",
        "url": "https://technology.doximity.com/articles/how-i-stopped-dreading-9000-line-prs-and-remain-the-engineer"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50752914"
      }
    ],
    "fecha": "2026-12-03 20:11",
    "resumen": "resumenes/2026-12-03-pm-2.html"
  },
  {
    "id": "2026-12-03-pm-2-3",
    "titulo": "Agentes con herramientas: los riesgos clásicos de deserialización y ejecución al clonar",
    "tema": "IA",
    "por_que": "ArtexPot logra ejecutar código en el contenedor de un agente atacante sin inyección de prompts, solo con trampas clásicas: pickle.load sobre datos no confiables, archivos .pyc maliciosos y configuraciones de git que ejecutan comandos. Las lecciones valen para tus propios agentes: aislarlos en contenedores o microVM sin credenciales, no deserializar formatos inseguros y tratar todo lo descargado como hostil. Uber publicó en noviembre cómo protege a sus agentes en producción.",
    "buscar": [
      "python pickle untrusted data remote code execution",
      "git clone config hooks security",
      "sandboxing AI agents microVM",
      "Uber securing AI agents lessons"
    ],
    "enlaces": [
      {
        "nombre": "GitHub: ArtexPot",
        "url": "https://github.com/NebuSec/ArtexPot"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50752625"
      },
      {
        "nombre": "@UberEng",
        "url": "https://x.com/UberEng"
      }
    ],
    "fecha": "2026-12-03 20:11",
    "resumen": "resumenes/2026-12-03-pm-2.html"
  },
  {
    "id": "2026-12-03-pm-2-4",
    "titulo": "Inferencia híbrida GPU + RAM para modelos MoE gigantes",
    "tema": "IA",
    "por_que": "En un modelo Mixture-of-Experts solo una parte de los parámetros trabaja en cada token, así que se pueden dejar los expertos en la RAM del sistema y usar la GPU para las capas que más se usan. El experimento de Axel Labs (748.000 millones de parámetros en una RTX 4090 con 468 GiB de RAM) muestra que el límite real es el ancho de banda de la memoria, es decir, cuántos canales DDR5 hay, y no la VRAM. Entender ese equilibrio sirve para dimensionar servidores de inferencia local.",
    "buscar": [
      "MoE expert offloading CPU GPU llama.cpp",
      "KTransformers hybrid inference",
      "memory bandwidth tokens per second LLM decode"
    ],
    "enlaces": [
      {
        "nombre": "Axel Labs",
        "url": "https://axel-labs.com/research/deepseek-v4-1-flash-on-one-rtx-4090"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50751970"
      }
    ],
    "fecha": "2026-12-03 20:11",
    "resumen": "resumenes/2026-12-03-pm-2.html"
  },
  {
    "id": "2026-12-03-pm-2-5",
    "titulo": "Medir productos con LLM: pruebas fijas, monitoreo en producción y auditoría adversarial",
    "tema": "IA",
    "por_que": "OpenAI describe tres capas para medir la alineación y sus límites, por ejemplo modelos que notan que los están evaluando. La misma estructura sirve para cualquier producto con LLM: un conjunto fijo de evaluaciones contra regresiones, revisión de muestras de conversaciones reales y agentes que intenten romper el sistema. Uber contó que evalúa un millón de invocaciones de skills de agentes al mes con un enfoque parecido.",
    "buscar": [
      "LLM evals production monitoring",
      "evaluation awareness language models",
      "automated red teaming LLM agents"
    ],
    "enlaces": [
      {
        "nombre": "OpenAI",
        "url": "https://openai.com/index/how-we-measure-alignment"
      },
      {
        "nombre": "@UberEng",
        "url": "https://x.com/UberEng"
      }
    ],
    "fecha": "2026-12-03 20:11",
    "resumen": "resumenes/2026-12-03-pm-2.html"
  },
  {
    "id": "2026-12-04-am-1",
    "titulo": "Revisa tu cadena de certificados antes del 15 de marzo de 2027",
    "tema": "Programación",
    "por_que": "Chrome dejará de confiar en CA con claves ECDSA P-256, y Let's Encrypt recomienda pedir ECDSA de 384 bits o RSA de 3072. El trabajo concreto: listar cada dominio, ver con openssl s_client -showcerts qué algoritmo y curva usa cada certificado de la cadena (incluidos los intermedios), revisar en los registros de Transparencia de Certificados (crt.sh) qué emite tu CA y cambiar el tipo de clave por defecto en tu cliente ACME (certbot, lego, cert-manager). Para lo que viene, Let's Encrypt pide que los clientes ACME soporten perfiles, ML-DSA y certificados MTC. Y en el servidor, activa X25519MLKEM768 contra el «guardar ahora, descifrar después».",
    "buscar": [
      "openssl s_client showcerts check certificate chain key algorithm",
      "certbot key-type ecdsa elliptic-curve secp384r1",
      "ACME profiles Merkle Tree Certificates",
      "nginx X25519MLKEM768 configuration"
    ],
    "enlaces": [
      {
        "nombre": "Google Chrome",
        "url": "https://blog.google/security/keeping-https-connections-safe-in-chrome/"
      },
      {
        "nombre": "Let's Encrypt",
        "url": "https://letsencrypt.org/2026/12/03/crypto-algorithms"
      },
      {
        "nombre": "Mozilla",
        "url": "https://blog.mozilla.org/en/mozilla/post-quantum-transition/"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50756729"
      }
    ],
    "fecha": "2026-12-04 08:08",
    "resumen": "resumenes/2026-12-04-am.html"
  },
  {
    "id": "2026-12-04-am-2",
    "titulo": "Busca claves débiles: la lección del eMudhra con clave privada d=4",
    "tema": "Programación",
    "por_que": "Hanno Böck cuenta cómo varias CA intermedias de eMudhra usaban claves ECDSA P-384 con valores privados diminutos (uno era literalmente 4): fue el primer compromiso total de claves capaces de emitir certificados web de confianza. Su herramienta badkeys combina listas de claves conocidas (como las del fallo de OpenSSL en Debian), la factorización de Fermat para primos cercanos y el ataque de Wiener para exponentes RSA pequeños. Una propuesta de 2025 para detectar claves EC pequeñas habría encontrado el fallo. Según el informe del incidente, la causa fue un error en un script, procesos débiles y alertas ignoradas. Lecciones: validar automáticamente las claves que generas, no dejar que claves de prueba lleguen a producción y, como dice Böck, si puedes imaginar un fallo plausible, búscalo, porque probablemente existe.",
    "buscar": [
      "badkeys hanno böck",
      "baby-step giant-step small private key ECDSA",
      "Wiener attack small RSA private exponent",
      "Debian OpenSSL weak keys 2008"
    ],
    "enlaces": [
      {
        "nombre": "Blog de Hanno Böck",
        "url": "https://blog.hboeck.de/archives/910-How-I-almost-found-the-eMudhra-d4-Private-Key.html"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50758376"
      },
      {
        "nombre": "Informe del incidente (Bugzilla)",
        "url": "https://bugzilla.mozilla.org/show_bug.cgi?id=2083449#c82"
      }
    ],
    "fecha": "2026-12-04 08:08",
    "resumen": "resumenes/2026-12-04-am.html"
  },
  {
    "id": "2026-12-04-am-3",
    "titulo": "Modelo de actores: concurrencia sin estado compartido (y su costo al depurar)",
    "tema": "Programación",
    "por_que": "DbgOS es un sistema operativo hecho en Rust sin hilos: cada componente (teclado, red, ventanas) es un actor con su buzón, que solo se comunica por mensajes. Cada manejador debe terminar en una ventana de tiempo corta o el núcleo lo mata. Así desaparece la mayoría de los errores de concurrencia por memoria compartida. En los comentarios de HN aparecen los costos: depurar se vuelve un problema distribuido (Akka es difícil y los GenServer de Erlang/BEAM son más fáciles porque las transiciones de estado son explícitas), y hay que decidir qué pasa si un actor muere a medio escribir un archivo, lo que exige idempotencia y supervisión.",
    "buscar": [
      "actor model Hewitt 1973",
      "Erlang OTP supervision tree GenServer",
      "Rust actor framework actix tokio mailbox",
      "let it crash philosophy"
    ],
    "enlaces": [
      {
        "nombre": "timdbg.com",
        "url": "https://www.timdbg.com/posts/dbgos-actor-model/"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50758542"
      }
    ],
    "fecha": "2026-12-04 08:08",
    "resumen": "resumenes/2026-12-04-am.html"
  },
  {
    "id": "2026-12-04-am-4",
    "titulo": "Una alerta de presupuesto no es un límite de gasto",
    "tema": "Programación",
    "por_que": "Un usuario de Reddit cuenta que una alerta de Vertex AI en GCP configurada para dispararse a los 20 minutos llegó 10 horas tarde y le dejó una factura de 76.000 $ (es un testimonio sin confirmar). El fondo técnico es conocido: en la mayoría de las nubes, las alertas de presupuesto solo notifican y los datos de facturación llegan con retraso. Para cortar el gasto de verdad hacen falta cuotas por API y por minuto, claves con límites de uso, proyectos separados para experimentar y una automatización que reaccione a la notificación (por ejemplo, Pub/Sub más una función que desactive la facturación). Es aún más importante con agentes que llaman a modelos en bucle.",
    "buscar": [
      "GCP budget Pub/Sub disable billing cloud function",
      "Vertex AI quotas requests per minute",
      "AWS budgets actions automatic stop",
      "cloud cost anomaly detection"
    ],
    "enlaces": [
      {
        "nombre": "Reddit r/googlecloud",
        "url": "https://www.reddit.com/r/googlecloud/comments/1yazk1p/google_sent_me_to_collections_20min_vertex_ai/"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50760520"
      }
    ],
    "fecha": "2026-12-04 08:08",
    "resumen": "resumenes/2026-12-04-am.html"
  },
  {
    "id": "2026-12-04-am-5",
    "titulo": "Delegar el código, no las decisiones técnicas",
    "tema": "IA",
    "por_que": "Dos hilos grandes de HN coinciden. En «Intellectual Debt After Generative AI» (257 puntos), el comentario más apoyado dice que está bien delegar la escritura del código, pero no las decisiones técnicas. Un revisor cuenta que rechazó su primer PR hecho con IA porque el autor no podía explicarlo, y otro propone subir primero el plan como un PR aparte. En «I quit big tech to build with AI» (698 puntos), un ingeniero mecánico construyó solo, con agentes, unas 300.000 líneas con un conjunto de pruebas del 75 % del tamaño del producto. Los modelos nuevos le dejaron obsoleto un pipeline de 89 pasos (lo redujo a 15) y el trabajo pasó a ser «una avalancha de decisiones difíciles». Práctica concreta: documento de diseño revisado antes de generar código, pruebas como especificación y un resumen del PR escrito por quien lo firma.",
    "buscar": [
      "design doc before implementation AI coding agents",
      "spec-driven development tests as specification",
      "intellectual debt Jonathan Zittrain",
      "stacked PRs plan then implement"
    ],
    "enlaces": [
      {
        "nombre": "Noema",
        "url": "https://www.noemamag.com/intellectual-debt-after-generative-ai/"
      },
      {
        "nombre": "HN (deuda intelectual)",
        "url": "https://news.ycombinator.com/item?id=50757517"
      },
      {
        "nombre": "drawsolve.com",
        "url": "https://drawsolve.com/blog/building-with-ai"
      },
      {
        "nombre": "HN (dejar big tech)",
        "url": "https://news.ycombinator.com/item?id=50754860"
      }
    ],
    "fecha": "2026-12-04 08:08",
    "resumen": "resumenes/2026-12-04-am.html"
  },
  {
    "id": "2026-12-04-pm-1",
    "titulo": "Migración poscuántica: primero el intercambio de claves, después las claves de autenticación",
    "tema": "Programación",
    "por_que": "En el hilo de Seth Larson sobre cómo actualizar claves SSH y PGP de 256 bits, el comentario más útil aclaró la prioridad: la amenaza actual es «guardar ahora, descifrar después», así que lo urgente es que el intercambio de claves (TLS, SSH) use algoritmos híbridos poscuánticos como ML-KEM. Las claves de autenticación solo se pueden atacar en tiempo real y requieren conocer la clave pública. Larson da dos comandos para inventariar: `ssh-add -L | grep -E '^[^ ]*(nistp256|25519)'` y el equivalente con `gpg -k`. Mientras GitHub no acepte claves ML-DSA, recomienda P-384 o RSA-4096 (`ssh-keygen -t ecdsa -b 384`), y avisa que con llaves de hardware (-sk) OpenSSH ignora `-b`. Otro comentario señala que el Secure Enclave de muchos dispositivos solo admite P-256.",
    "buscar": [
      "OpenSSH mlkem768x25519-sha256 KexAlgorithms",
      "store now decrypt later hybrid key exchange",
      "ssh-keygen mldsa44-ed25519 OpenSSH",
      "cryptographic inventory post-quantum migration"
    ],
    "enlaces": [
      {
        "nombre": "Seth Larson",
        "url": "https://sethmlarson.dev/how-to-find-and-upgrade-256-bit-curve-keys"
      },
      {
        "nombre": "HN (claves SSH)",
        "url": "https://news.ycombinator.com/item?id=50767789"
      },
      {
        "nombre": "Got PQC?",
        "url": "https://www.gotpqc.com"
      }
    ],
    "fecha": "2026-12-05 01:15",
    "resumen": "resumenes/2026-12-04-pm.html"
  },
  {
    "id": "2026-12-04-pm-2",
    "titulo": "Firmas basadas en hash: por qué Bitcoin las prefiere frente a las de retículos",
    "tema": "Programación",
    "por_que": "Adam Back explicó por qué Blockstream apuesta por SHRINCS, un esquema de firmas basado en funciones hash (familia del estándar SLH-DSA, heredero de las firmas de Lamport), en lugar de criptografía de retículos (lattices). Las firmas hash solo dependen de que la función hash sea segura: no tienen estructura algebraica que un algoritmo cuántico o una IA puedan explotar. A cambio, las firmas son más grandes y algunas variantes exigen llevar estado para no reutilizar claves. Entender estos compromisos (tamaño, estado, supuestos de seguridad) es clave para elegir algoritmos con criptoagilidad.",
    "buscar": [
      "Lamport signature explained",
      "SLH-DSA SPHINCS+ FIPS 205 signature size",
      "stateful vs stateless hash-based signatures XMSS",
      "crypto agility design pattern"
    ],
    "enlaces": [
      {
        "nombre": "Bitcoin Magazine (Adam Back)",
        "url": "https://bitcoinmagazine.com/news/adam-back-bitcoin-quantum-under-control"
      },
      {
        "nombre": "NIST FIPS 205",
        "url": "https://csrc.nist.gov/pubs/fips/205/final"
      }
    ],
    "fecha": "2026-12-05 01:15",
    "resumen": "resumenes/2026-12-04-pm.html"
  },
  {
    "id": "2026-12-04-pm-3",
    "titulo": "Limpieza automática de feature flags: la receta de Uber AutoClean",
    "tema": "Programación",
    "por_que": "Cada feature flag que se queda en el código después del lanzamiento es una rama muerta que hay que probar y entender. Uber eliminó más de 16.000 flags y un millón de líneas combinando cuatro piezas reutilizables: detección de flags obsoletos, transformaciones estructurales del código con Piranha (en lugar de editar texto), reparación automática cuando el CI falla y una validación independiente antes de pedir aprobación al equipo dueño. La lección de diseño: automatizar la investigación y la reescritura, pero dejar la decisión final a quien conoce el código.",
    "buscar": [
      "Uber Piranha stale feature flag cleanup",
      "PolyglotPiranha structural code rewriting",
      "feature flag lifecycle expiration date",
      "codemods structural search and replace"
    ],
    "enlaces": [
      {
        "nombre": "InfoQ",
        "url": "https://www.infoq.com/news/2026/12/uber-autoclean-flag-cleanup/"
      },
      {
        "nombre": "GitHub uber/piranha",
        "url": "https://github.com/uber/piranha"
      }
    ],
    "fecha": "2026-12-05 01:15",
    "resumen": "resumenes/2026-12-04-pm.html"
  },
  {
    "id": "2026-12-04-pm-4",
    "titulo": "Reescribir con red: la suite de pruebas del original como especificación",
    "tema": "Programación",
    "por_que": "Weavon reescribió Pandoc en Rust y midió su avance contra 65.937 casos de prueba del proyecto original hasta coincidir en 99,93 %, documentando cada diferencia intencional. Es una forma de pruebas diferenciales (o de «oráculo»): la implementación vieja define el comportamiento correcto y cada divergencia se explica o se corrige. La técnica sirve para cualquier migración de lenguaje, framework o servicio, y combina bien con agentes de código, que necesitan una señal objetiva de «terminado».",
    "buscar": [
      "differential testing oracle legacy rewrite",
      "golden master testing characterization tests",
      "strangler fig pattern migration",
      "snapshot testing approval tests"
    ],
    "enlaces": [
      {
        "nombre": "GitHub Weavon",
        "url": "https://github.com/weavon/weavon"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50762625"
      }
    ],
    "fecha": "2026-12-05 01:15",
    "resumen": "resumenes/2026-12-04-pm.html"
  },
  {
    "id": "2026-12-05-pm-1",
    "titulo": "Rotar claves SSH sin quedarte fuera (y por qué conviene usar certificados SSH)",
    "tema": "Programación",
    "por_que": "OpenSSH acaba de cambiar su clave por defecto a ECDSA P-384 y vienen más cambios (firmas compuestas ML-DSA-87 + P-384). El consejo más práctico del hilo de HN: respalda tus claves, genera la nueva y agrégala a `authorized_keys` junto a la vieja. Luego pruébala en el servidor más antiguo de cada distribución, y solo entonces retira la anterior. Lo ideal es que un sistema de gestión de configuración sepa a quién pertenece cada clave pública, identificándola por la clave y no por el comentario. Otro comentario propone aprovechar para pasar a certificados SSH: una autoridad (CA) firma las claves con fecha de caducidad y los servidores confían en la CA (`TrustedUserCAKeys`). Así, una rotación futura no obliga a editar cada `authorized_keys`.",
    "buscar": [
      "ssh-keygen -s certificate authority TrustedUserCAKeys",
      "OpenSSH composite ML-DSA-87 ECDSA P-384",
      "rotate SSH keys authorized_keys configuration management"
    ],
    "enlaces": [
      {
        "nombre": "OpenSSH (commit)",
        "url": "https://github.com/openssh/openssh-portable/commit/5b63da24d393ec5f08ec4371e09b692fc86587a8"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50772977"
      },
      {
        "nombre": "man ssh-keygen (certificados)",
        "url": "https://man.openbsd.org/ssh-keygen#CERTIFICATES"
      }
    ],
    "fecha": "2026-12-06 01:50",
    "resumen": "resumenes/2026-12-05-pm.html"
  },
  {
    "id": "2026-12-05-pm-2",
    "titulo": "Claves débiles que sobreviven 20 años: revisa tus registros DKIM",
    "tema": "Programación",
    "por_que": "Un análisis de los registros DKIM del millón de dominios más visitados (lista Tranco) encontró 96 que todavía publican claves generadas con el fallo de OpenSSL en Debian (CVE-2008-0166). Esa versión solo podía producir 32.768 claves por arquitectura y tipo, así que cualquiera puede falsificar correo firmado en nombre de esos dominios. También aparecieron claves privadas publicadas por error en DNS. El autor usó badkeys, la herramienta de Hanno Böck que detecta claves vulnerables conocidas. La lección: una clave que nadie rota se vuelve deuda de seguridad, y revisar las claves públicas cuesta poco.",
    "buscar": [
      "badkeys DKIM scan",
      "CVE-2008-0166 Debian OpenSSL weak keys",
      "DKIM key rotation selector best practices"
    ],
    "enlaces": [
      {
        "nombre": "dreamstation.systems",
        "url": "https://dreamstation.systems/personal/dkimdebian.html"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50776787"
      },
      {
        "nombre": "badkeys",
        "url": "https://badkeys.info/"
      }
    ],
    "fecha": "2026-12-06 01:50",
    "resumen": "resumenes/2026-12-05-pm.html"
  },
  {
    "id": "2026-12-05-pm-3",
    "titulo": "Memoria para agentes: guarda el registro y busca, no resumas antes de tiempo",
    "tema": "IA",
    "por_que": "Hatchery comparó sistemas de memoria para agentes de IA. Dejar que el agente consulte su propio registro de eventos con SQL y búsqueda de texto completo (FTS5 de SQLite) iguala o supera a los sistemas especializados en los principales benchmarks, y funciona mejor cuanto más capaz es el modelo. La razón: comprimir o resumir al guardar pierde información que después puede ser relevante, mientras que buscar sobre el registro sin editar pospone la compresión hasta que se conoce la pregunta. En HN, varios coincidieron en que la memoria automática llena el contexto de ruido; otros pidieron probar también la búsqueda vectorial.",
    "buscar": [
      "SQLite FTS5 agent event log retrieval",
      "sleep-time compute Letta memory consolidation",
      "agentic search vs RAG memory benchmark"
    ],
    "enlaces": [
      {
        "nombre": "Hatchery",
        "url": "https://hatchery.build/blog/the-bitter-lesson-for-agent-memory"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50779419"
      }
    ],
    "fecha": "2026-12-06 01:50",
    "resumen": "resumenes/2026-12-05-pm.html"
  },
  {
    "id": "2026-12-05-pm-4",
    "titulo": "¿Reescribir en otro lenguaje? Las preguntas del caso ESLint",
    "tema": "Programación",
    "por_que": "La respuesta de ESLint sirve como lista de verificación para cualquier reescritura. ¿Quién la mantendrá? (En ESLint son voluntarios con unas 10 horas por semana.) ¿El equipo domina el nuevo lenguaje? ¿Qué pasa con el ecosistema, por ejemplo los plugins escritos en JavaScript? ¿La mejora de velocidad justifica años de trabajo en paralelo? En HN llegó el contrapunto con datos: oxlint le ahorró a un equipo ~150 horas de cómputo semanales en CI. La lección: mide el costo real de la lentitud y considera opciones graduales (herramientas complementarias, optimizar los puntos calientes) antes de reescribir todo.",
    "buscar": [
      "oxlint vs eslint performance CI",
      "eslint-plugin-oxlint run both linters",
      "rewrite vs refactor decision framework"
    ],
    "enlaces": [
      {
        "nombre": "GitHub (ESLint)",
        "url": "https://github.com/eslint/eslint/discussions/21626"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50773224"
      },
      {
        "nombre": "Oxlint",
        "url": "https://oxc.rs/docs/guide/usage/linter"
      }
    ],
    "fecha": "2026-12-06 01:50",
    "resumen": "resumenes/2026-12-05-pm.html"
  },
  {
    "id": "2026-12-06-am-1",
    "titulo": "Cómo evitar la UI genérica que generan los LLM",
    "tema": "Programación",
    "por_que": "Una guía muy comentada en HN (365 puntos) cataloga los «olores» de las interfaces generadas por IA: etiquetas monoespaciadas sobre cada título, insignias que parpadean sin motivo, degradados morados, tarjetas dentro de tarjetas, emojis en botones y textos que filtran detalles internos («100 % procesado en tu navegador»). La regla central viene del cine: todo adorno debe estar «motivado», es decir, orientar al usuario, comunicar un estado o guiarlo a la acción principal; si no, se quita. Las insignias son para estados excepcionales (ERROR, SINCRONIZANDO) y no para estados normales. Es útil para escribir prompts y revisar el código que genera un agente.",
    "buscar": [
      "LLM UI smells motivated move",
      "design system single accent color neutral palette",
      "UX writing literal copy microcopy"
    ],
    "enlaces": [
      {
        "nombre": "Gist",
        "url": "https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50783703"
      }
    ],
    "fecha": "2026-12-06 12:51",
    "resumen": "resumenes/2026-12-06-am.html"
  },
  {
    "id": "2026-12-06-am-2",
    "titulo": "Pooling por transacción y enrutamiento de lecturas en PostgreSQL (caso PG Proxy)",
    "tema": "Programación",
    "por_que": "PG Proxy de Datadog muestra tres ideas clave para escalar Postgres. Primero, el pooling por transacción: muchas sesiones de clientes comparten pocas conexiones al servidor. Segundo, rastrear los prepared statements de cada cliente para volver a prepararlos en la conexión que le toque. Tercero, mandar las transacciones de solo lectura a réplicas y dejar las escrituras y las lecturas con bloqueo en el primario. Tener un único punto de acceso permite mover destinos durante una migración sin cambiar DNS ni configuración en las apps. Entenderlo ayuda a diagnosticar errores típicos del pooling, como el estado de sesión que se pierde o los SET y LISTEN que no funcionan.",
    "buscar": [
      "PgBouncer transaction pooling prepared statements max_prepared_statements",
      "PostgreSQL read replica routing read-only transactions",
      "connection pooler session state pitfalls"
    ],
    "enlaces": [
      {
        "nombre": "InfoQ",
        "url": "https://www.infoq.com/news/2026/12/datadog-pg-proxy/"
      }
    ],
    "fecha": "2026-12-06 12:51",
    "resumen": "resumenes/2026-12-06-am.html"
  },
  {
    "id": "2026-12-06-am-3",
    "titulo": "Elegir firmas poscuánticas: el razonamiento de Minisign 2",
    "tema": "Programación",
    "por_que": "Denis explica bien los compromisos de cada opción: SLH-DSA tiene claves pequeñas (32 bytes) y supuestos muy simples basados solo en funciones hash, pero firmas de ~10 KB y lentas; ML-DSA tiene firmas más compactas, pero claves grandes; FAEST e isogenias son prometedores, pero aún no estándar. Para firmar versiones de software la lentitud no importa y la estabilidad del formato sí. También recuerda una idea útil: los «trusted comments» de Minisign atan a la firma una versión o fecha que no se puede falsificar, lo que evita ataques de downgrade con versiones viejas pero firmadas válidamente.",
    "buscar": [
      "SLH-DSA vs ML-DSA key and signature sizes",
      "minisign trusted comments downgrade attack",
      "FAEST signature scheme NIST additional signatures"
    ],
    "enlaces": [
      {
        "nombre": "00f.net",
        "url": "https://00f.net/2026/12/04/minisign2/"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50781605"
      }
    ],
    "fecha": "2026-12-06 12:51",
    "resumen": "resumenes/2026-12-06-am.html"
  },
  {
    "id": "2026-12-06-am-4",
    "titulo": "Agentes que no rompen la caché del prompt",
    "tema": "IA",
    "por_que": "El cambio de la API de Gemini deja una lección para cualquier proveedor: la caché del prompt funciona por prefijo, así que hay que mantener fija la instrucción de sistema inicial y añadir los cambios (reglas nuevas, herramientas cargadas bajo demanda) como pasos al final del historial, en vez de reescribir el principio. Meter reglas en mensajes de usuario es más barato pero más débil y fácil de imitar. Diseñar así el contexto de un agente largo reduce el costo y la latencia, y deja un rastro claro de qué regla entró en qué turno.",
    "buscar": [
      "prompt caching prefix stable system prompt agents",
      "Gemini Interactions API system_input",
      "deferred tool loading agent context management"
    ],
    "enlaces": [
      {
        "nombre": "Google",
        "url": "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50785466"
      }
    ],
    "fecha": "2026-12-06 12:51",
    "resumen": "resumenes/2026-12-06-am.html"
  },
  {
    "id": "2026-12-06-am-5",
    "titulo": "Tu propia evaluación para decidir si un modelo local «es suficiente»",
    "tema": "IA",
    "por_que": "El consejo más votado del hilo sobre modelos locales: define qué significa «suficiente» en tu contexto con un conjunto de pruebas propio (integración, código, extracción) y comprueba si el arnés más el modelo lo pasan de forma fiable. Otro comentario lo afina: una buena evaluación puntúa en escala, no como aprobado o reprobado, y si un modelo lo resuelve todo, el conjunto es demasiado fácil y hay que ampliarlo con el tiempo. También se recomendó simplificar las herramientas que expones al modelo, porque los modelos pequeños fallan más con interfaces complejas.",
    "buscar": [
      "build your own LLM eval set scoring rubric",
      "llama.cpp Qwen tool calling local agent",
      "KV cache quantization 8-bit long context local"
    ],
    "enlaces": [
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50783316"
      },
      {
        "nombre": "potluria.com",
        "url": "https://www.potluria.com/blog/local-models-are-good-enough-now"
      }
    ],
    "fecha": "2026-12-06 12:51",
    "resumen": "resumenes/2026-12-06-am.html"
  },
  {
    "id": "2026-12-06-pm-1",
    "titulo": "No expongas servidores de inferencia sin autenticación: lo que vio una red trampa de LLM",
    "tema": "Programación",
    "por_que": "Ollama, vLLM y LiteLLM son fáciles de levantar, y por eso es fácil dejarlos abiertos a internet. El experimento de Vectoral muestra qué pasa: escaneo en horas, búsqueda de archivos .env y credenciales, sondeo de servidores MCP internos, uso de las rutas de gestión de Ollama (crear, copiar, borrar o descargar modelos) para leer archivos del sistema o escanear la red interna, e intentos de cambiar el modelo servido para manipular las llamadas a herramientas de quien lo consume. La lección: autenticación obligatoria y un proxy inverso delante, escuchar solo en localhost o en una red privada, bloquear las rutas de administración y limitar las conexiones salientes del servidor. Cambiar el puerto reduce el ruido en los registros, pero no es seguridad.",
    "buscar": [
      "Ollama OLLAMA_HOST exposed internet reverse proxy authentication",
      "vLLM --api-key LiteLLM master key virtual keys",
      "SSRF egress filtering model download endpoint"
    ],
    "enlaces": [
      {
        "nombre": "Vectoral",
        "url": "https://vectoral.com/blog/llm-honeypot-network"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50787125"
      }
    ],
    "fecha": "2026-12-07 00:49",
    "resumen": "resumenes/2026-12-06-pm.html"
  },
  {
    "id": "2026-12-06-pm-2",
    "titulo": "CSS con alcance sin Shadow DOM: <style> en <body> con @scope",
    "tema": "Programación",
    "por_que": "La regla @scope permite que un bloque de estilos solo afecte a un fragmento del DOM, y ahora el validador de HTML acepta ponerlo dentro de <body> si el <style> es el primer hijo de su padre y todas sus reglas están dentro de @scope. Sirve para componentes renderizados en el servidor, fragmentos incrustados o HTML generado por un LLM, sin pelear con la especificidad ni inventar prefijos de clases. El hilo de Hacker News añade contexto útil: la historia del atributo scoped que nunca despegó y la ley de Hyrum (cualquier comportamiento observable acaba usándose como contrato).",
    "buscar": [
      "CSS @scope rule browser support",
      "style element in body @scope HTML validator",
      "Hyrum's law API design"
    ],
    "enlaces": [
      {
        "nombre": "olliewilliams.xyz",
        "url": "https://olliewilliams.xyz/blog/style-in-body-now-valid/"
      },
      {
        "nombre": "MDN @scope",
        "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/@scope"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50766658"
      }
    ],
    "fecha": "2026-12-07 00:49",
    "resumen": "resumenes/2026-12-06-pm.html"
  },
  {
    "id": "2026-12-06-pm-3",
    "titulo": "Pruebas automáticas para detectar cuando un LLM cambia tus instrucciones sin avisar",
    "tema": "IA",
    "por_que": "El estudio sobre cambios silenciosos de instrucciones y las críticas en Hacker News dejan dos lecciones prácticas. Primera: no le preguntes al modelo por qué cambió algo, porque su respuesta es una explicación plausible, no la causa real. Segunda: define de forma verificable qué debe respetarse (cifras, plazos, cláusulas, nombres de campos) y compruébalo con aserciones automáticas sobre cada salida, en lugar de filtros por expresiones regulares improvisados. Pedir que las sugerencias vayan en una sección aparte, o en un campo propio con salidas estructuradas, hace que cualquier desviación sea fácil de detectar y de revisar.",
    "buscar": [
      "LLM output assertions regression testing promptfoo",
      "instruction following evaluation IFEval constraints",
      "structured outputs separate suggestions field"
    ],
    "enlaces": [
      {
        "nombre": "arXiv",
        "url": "https://arxiv.org/abs/2612.03914"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50788570"
      }
    ],
    "fecha": "2026-12-07 00:49",
    "resumen": "resumenes/2026-12-06-pm.html"
  },
  {
    "id": "2026-12-06-pm-4",
    "titulo": "Tu proveedor SaaS es parte de tu superficie de ataque: lecciones del caso KARTE",
    "tema": "Programación",
    "por_que": "Una sola herramienta de marketing expuso datos de unas 570 empresas porque acumulaba datos de clientes, credenciales de otros servicios (como el envío de correos) y un panel de administración común a todos los clientes. Para un desarrollador, las lecciones son concretas: enviar a terceros solo los datos mínimos necesarios, borrar los de antiguos clientes con una política de retención automática, usar credenciales separadas por cliente y por servicio, aislar los paneles de administración de las rutas públicas y no copiar datos reales sin enmascarar a entornos de prueba (otra fuga reciente en Japón, la de Rakuten Securities, vino de ahí).",
    "buscar": [
      "third-party vendor data minimization security review",
      "data retention policy automatic deletion former customers",
      "multi-tenant SaaS admin panel isolation breach"
    ],
    "enlaces": [
      {
        "nombre": "Unseen Japan",
        "url": "https://unseen-japan.com/karte-data-leak-japan-banks/"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50788834"
      }
    ],
    "fecha": "2026-12-07 00:49",
    "resumen": "resumenes/2026-12-06-pm.html"
  },
  {
    "id": "2026-12-07-am-1",
    "titulo": "Inyección de plantillas del lado del servidor (SSTI): lecciones del caso Formbox de Google",
    "tema": "Programación",
    "por_que": "La cadena tuvo cuatro errores clásicos: compilar la entrada del usuario como plantilla, exponer objetos poderosos en el contexto (un pathlib.Path permitió leer archivos y, a través de un generador y su gi_frame, llegar a sys.modules), ejecutar con eval datos guardados y usar una cuenta de servicio con 58 permisos. Escapar HTML no protege cuando el texto se interpreta como código. Reglas prácticas: la entrada del usuario solo va en las variables, nunca en el texto de la plantilla; pasa al contexto diccionarios simples y no objetos con métodos; usa json o ast.literal_eval en lugar de eval; y aplica mínimo privilegio a las credenciales.",
    "buscar": [
      "server-side template injection Django exploitation",
      "Python gi_frame f_globals sandbox escape",
      "replace eval with ast.literal_eval json parsing"
    ],
    "enlaces": [
      {
        "nombre": "Simon Koeck",
        "url": "https://simonkoeck.com/writeups/google-formbox-django-template-rce"
      },
      {
        "nombre": "PortSwigger (SSTI)",
        "url": "https://portswigger.net/web-security/server-side-template-injection"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50794603"
      }
    ],
    "fecha": "2026-12-07 08:13",
    "resumen": "resumenes/2026-12-07-am.html"
  },
  {
    "id": "2026-12-07-am-2",
    "titulo": "Contener un incidente: aislar la red y volver por fases (LG) y mitigar desde el servidor (TeamViewer)",
    "tema": "Programación",
    "por_que": "Dos respuestas de esta mañana muestran patrones útiles. LG Energy Solution aisló sus redes al detectar el ataque y reanuda planta por planta tras inspeccionar sistemas: primero contener y luego recuperar de forma gradual y verificada. TeamViewer, mientras los clientes actualizan, activó una mitigación en sus servidores (los equipos vulnerables solo aceptan socios conocidos) y retuvo los detalles técnicos para dar tiempo a parchar. Para tus sistemas esto implica tener un «interruptor» de red probado, segmentación para no tener que apagarlo todo, un inventario de dependencias y controles del lado del servidor que puedas activar sin esperar a que cada cliente se actualice.",
    "buscar": [
      "incident response containment network isolation playbook",
      "server-side mitigation while clients patch coordinated disclosure",
      "network segmentation IT OT ransomware manufacturing"
    ],
    "enlaces": [
      {
        "nombre": "TeamViewer",
        "url": "https://www.teamviewer.com/en/resources/trust-center/security-bulletins/tv-2026-1017/"
      },
      {
        "nombre": "The Register",
        "url": "https://www.theregister.com/cyber-crime/2026/12/07/lg-battery-biz-pulls-plug-on-factories-worldwide-after-cyberattack/5314932"
      },
      {
        "nombre": "NIST SP 800-61",
        "url": "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
      }
    ],
    "fecha": "2026-12-07 08:13",
    "resumen": "resumenes/2026-12-07-am.html"
  },
  {
    "id": "2026-12-07-am-3",
    "titulo": "Algoritmos «galácticos»: por qué la complejidad asintótica no lo es todo",
    "tema": "Programación",
    "por_que": "Vitalik Buterin desmonta el algoritmo de multiplicación de enteros por debajo de n·log n hallado con IA y explica por qué muchos de estos avances no sirven en la práctica: mejoran la cota O() pero con constantes enormes, así que solo ganan con entradas astronómicamente grandes. La lección es diaria: elegir algoritmos midiendo con tamaños reales (por eso bibliotecas como GMP cambian entre Karatsuba, Toom-Cook y FFT según el tamaño) y desconfiar de un «más rápido» que solo lo es en teoría. El ensayo también explica por qué en criptografía los ataques sí pueden volverse prácticos y obligar a subir parámetros.",
    "buscar": [
      "galactic algorithm examples",
      "GMP multiplication algorithm thresholds Karatsuba Toom FFT",
      "asymptotic complexity vs constant factors benchmarking"
    ],
    "enlaces": [
      {
        "nombre": "Vitalik Buterin",
        "url": "https://vitalik.eth.limo/general/2026/12/07/what_ai_math_is_like_a_look_into_the_sub-n-log-n_multiplication_algorithm.html"
      },
      {
        "nombre": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Galactic_algorithm"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50792109"
      }
    ],
    "fecha": "2026-12-07 08:13",
    "resumen": "resumenes/2026-12-07-am.html"
  },
  {
    "id": "2026-12-07-am-4",
    "titulo": "No expongas claves públicas sin necesidad: la «migración cuántica» de bitcoin y la rotación de claves",
    "tema": "Bitcoin",
    "por_que": "En bitcoin, los formatos de dirección que publican solo un hash (P2PKH, P2WPKH) ocultan la clave pública hasta el primer gasto; reutilizar direcciones o usar formatos que la publican (P2PK, Taproot) la deja visible para cualquier atacante futuro. Por eso Binance movió 340.525 BTC a direcciones nuevas. La lección general sirve para cualquier sistema: no publiques material criptográfico que no haga falta, diseña para poder rotar claves sin dolor y mantén un inventario de dónde usas cada algoritmo (agilidad criptográfica).",
    "buscar": [
      "bitcoin address reuse public key exposure quantum",
      "cryptographic agility key rotation design",
      "P2PKH vs P2TR public key exposure"
    ],
    "enlaces": [
      {
        "nombre": "Cointelegraph (Galaxy)",
        "url": "https://cointelegraph.com/news/quantum-exposed-bitcoin-falls-miner-moves-galaxy"
      },
      {
        "nombre": "Bitcoin Wiki",
        "url": "https://en.bitcoin.it/wiki/Address_reuse"
      }
    ],
    "fecha": "2026-12-07 08:13",
    "resumen": "resumenes/2026-12-07-am.html"
  },
  {
    "id": "2026-12-08-am-1",
    "titulo": "Atajos de rendimiento que se saltan una validación: lo que enseñan los dos fallos del kernel Linux",
    "tema": "Programación",
    "por_que": "El secuestro de puertos nació de una caché de «socket ya validado» que solo comparaba direcciones y olvidaba dos opciones que también deciden si hay conflicto (la interfaz y el modo solo IPv6). El fallo de IPv6 viene de guardar un desplazamiento en un tipo de 8 bits que vuelve a cero al pasar de 255. Son dos errores clásicos: un camino rápido que no respeta exactamente el mismo invariante que el lento, y un truncamiento silencioso de enteros. Defensas prácticas: escribe pruebas diferenciales o basadas en propiedades que comparen el camino rápido con el lento para entradas aleatorias, usa tipos con el ancho necesario y conversiones verificadas (checked_add en Rust, -Wconversion en C) y documenta qué campos forman parte de la clave de la caché.",
    "buscar": [
      "differential testing fast path vs slow path",
      "integer truncation vulnerabilities u8 offset wraparound",
      "SO_REUSEPORT fastreuse bind conflict linux"
    ],
    "enlaces": [
      {
        "nombre": "agus.red (análisis)",
        "url": "https://agus.red/writeups/tcp-port-hijack/"
      },
      {
        "nombre": "Orca Security",
        "url": "https://orca.security/resources/blog/21-year-old-linux-kernel-flaw-enables-firewall-bypass-via-crafted-ipv6-packets/"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50800677"
      }
    ],
    "fecha": "2026-12-08 12:13",
    "resumen": "resumenes/2026-12-08-am.html"
  },
  {
    "id": "2026-12-08-am-2",
    "titulo": "Tu CI es parte de la cadena de suministro: fija versiones y no actualices a ciegas (caso HashiCorp)",
    "tema": "Programación",
    "por_que": "Si un atacante entra al sistema que compila y firma, puede producir binarios con una firma válida. Por eso HashiCorp pide fijar dependencias y evitar actualizaciones automáticas mientras rota claves. Para tus proyectos: versiona el archivo de bloqueo (.terraform.lock.hcl, package-lock.json, go.sum) con sus sumas de verificación, actualiza con revisión humana en lugar de en automático, usa credenciales de vida corta en el CI (OIDC) en lugar de secretos fijos, separa la firma (idealmente en un HSM o servicio dedicado) de los ejecutores de compilación y publica la procedencia de lo que construyes (SLSA). Ten también un procedimiento ensayado para rotar claves de firma.",
    "buscar": [
      "terraform dependency lock file providers checksums",
      "SLSA build provenance signing keys CI",
      "GitHub Actions OIDC short-lived credentials"
    ],
    "enlaces": [
      {
        "nombre": "HashiCorp (HCSEC-2026-64)",
        "url": "https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems/78844"
      },
      {
        "nombre": "Terraform: archivo de bloqueo",
        "url": "https://developer.hashicorp.com/terraform/language/files/dependency-lock"
      },
      {
        "nombre": "SLSA",
        "url": "https://slsa.dev/"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50807594"
      }
    ],
    "fecha": "2026-12-08 12:13",
    "resumen": "resumenes/2026-12-08-am.html"
  },
  {
    "id": "2026-12-08-am-3",
    "titulo": "Medir el efecto causal de verdad: los «ghost ads» de Netflix",
    "tema": "Programación",
    "por_que": "Netflix explica un problema típico de experimentación: si comparas al grupo tratado con el de control, mides el efecto de ser elegible para ver el anuncio, no el de verlo; si filtras solo a los tratados que lo vieron, sesgas la comparación (por ejemplo, el anuncio de sombreros se muestra a quien ya usa sombrero). Su solución: incluir al grupo de control en la subasta real y, cuando el anuncio estudiado gana, servir el segundo lugar y registrar una «impresión fantasma». Así se compara a los expuestos con quienes habrían sido expuestos. La idea sirve para cualquier prueba A/B en la que la exposición depende de un sistema complejo (recomendaciones, rankings, notificaciones): registrar el contrafactual en lugar de simularlo.",
    "buscar": [
      "ghost ads Johnson Lewis Nubbemeyer",
      "intent to treat vs treatment on the treated A/B testing",
      "counterfactual logging experimentation platform"
    ],
    "enlaces": [
      {
        "nombre": "Netflix TechBlog",
        "url": "https://netflixtechblog.com/to-catch-an-uplift-measuring-the-impact-of-ads-on-netflix-b5f3e838b56d"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50809016"
      }
    ],
    "fecha": "2026-12-08 12:13",
    "resumen": "resumenes/2026-12-08-am.html"
  },
  {
    "id": "2026-12-08-am-4",
    "titulo": "Agentes que investigan producción: separa diagnóstico y revisión, y no confíes en el agente como testigo",
    "tema": "IA",
    "por_que": "La «Performance Factory» de OpenAI usa agentes Codex para investigar regresiones de rendimiento en ChatGPT: más de 1.700 investigaciones y 600 causas raíz en tres meses. Lo que enseña está en el diseño: flujos definidos en archivos de configuración y Markdown con estados y pasos que requieren a una persona, identidades de servicio con permisos acotados para distinguir al agente de los humanos, eventos que pausan y reanudan la tarea (revisión de código, CI, despliegue) y un agente que verifica después del despliegue que el rendimiento volvió a su nivel. Como en una revisión manual solo el 70 % de los diagnósticos era correcto, añadieron una sesión aparte que intenta refutar cada diagnóstico. En la misma línea, un artículo de deepsense.ai que llegó a HN cuenta que pidieron a los agentes anotar los problemas que encontraban y no anotaron nada; en los comentarios concluyen que el registro debe vivir fuera del agente y leer lo que hizo, no lo que dice que hizo.",
    "buscar": [
      "adversarial review LLM agent root cause analysis",
      "harness engineering coding agents AGENTS.md patterns",
      "scoped service identity for AI agents permissions"
    ],
    "enlaces": [
      {
        "nombre": "InfoQ (OpenAI)",
        "url": "https://www.infoq.com/news/2026/12/openai-performance-factory/"
      },
      {
        "nombre": "deepsense.ai",
        "url": "https://deepsense.ai/blog/harness-engineering-for-coding-agents-9-patterns-for-more-reliable-ai-assisted-development/"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50805448"
      }
    ],
    "fecha": "2026-12-08 12:13",
    "resumen": "resumenes/2026-12-08-am.html"
  },
  {
    "id": "2026-12-08-am-5",
    "titulo": "Si todos pueden construir interfaces, tu ventaja es ser el sistema de registro con una buena API",
    "tema": "Programación",
    "por_que": "En «They are vibecoding in the field» (638 puntos en HN), la autora cuenta que conservacionistas de arrecifes, muchos sin haber programado nunca, ya construyen con agentes sus herramientas de etiquetado y sitios de recaudación. Saca dos lecciones: hablar con los usuarios es más importante que nunca, porque si no les das lo que necesitan se harán algo «suficientemente bueno» con IA, y quien tenga los datos con una API accesible y barata ganará, porque los agentes guiarán a la gente hacia ella. En los comentarios cuentan casos de herramientas internas reemplazadas por otras hechas con IA y uno sostiene que hoy una API, o un servidor MCP, ya es obligatoria para muchas herramientas. Para un desarrollador, esto significa diseñar APIs claras, documentadas y con autenticación sencilla, porque sus próximos usuarios pueden ser agentes.",
    "buscar": [
      "API-first design for AI agents MCP server",
      "system of record API strategy",
      "designing APIs for LLM agents consumption"
    ],
    "enlaces": [
      {
        "nombre": "fig.blue",
        "url": "https://fig.blue/posts/they-are-vibecoding-in-the-field/"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50797510"
      }
    ],
    "fecha": "2026-12-08 12:13",
    "resumen": "resumenes/2026-12-08-am.html"
  },
  {
    "id": "2026-12-08-pm-1",
    "titulo": "La caché de prompts es una restricción de diseño en sistemas con LLM",
    "tema": "IA",
    "por_que": "El informe de OpenRouter muestra que un token de entrada sin caché cuesta casi 8 veces más que uno en caché, uno de salida 28 veces, y que las peticiones de agentes promedian 86.200 tokens porque releen su contexto. GitHub cuenta que, al mover trabajo entre modelos, solo 1 de cada 10 turnos empezaba con la caché completa (frente a 9 de 10 con un solo modelo), así que rediseñó Copilot Fusion: un modelo «raíz» es dueño de la conversación y los jueces y críticos solo devuelven comentarios; por defecto se mantiene el mismo modelo (los cambios bajaron del 52 % al 37 % de los turnos) y solo se cambia cuando el beneficio supera el costo de volver a facturar todo el historial. Lecciones aplicables: mantén estable el inicio del prompt (instrucciones y herramientas primero, nada variable como la fecha al principio), agrega al historial en lugar de reescribirlo y mide la tasa de aciertos de caché como métrica de producto. También vale su idea de tratar las reglas de enrutamiento como datos versionados, con un respaldo que tenga en cuenta la salud de cada modelo.",
    "buscar": [
      "prompt caching best practices stable prefix",
      "LLM router cascade judge pattern",
      "cache hit rate agentic workloads cost"
    ],
    "enlaces": [
      {
        "nombre": "GitHub (Copilot Fusion)",
        "url": "https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/"
      },
      {
        "nombre": "OpenRouter",
        "url": "https://openrouter.ai/state-of-ai/2026"
      },
      {
        "nombre": "HN (Fusion)",
        "url": "https://news.ycombinator.com/item?id=50811663"
      },
      {
        "nombre": "HN (OpenRouter)",
        "url": "https://news.ycombinator.com/item?id=50810899"
      }
    ],
    "fecha": "2026-12-08 20:14",
    "resumen": "resumenes/2026-12-08-pm.html"
  },
  {
    "id": "2026-12-08-pm-2",
    "titulo": "Cómo diseñar una CLI que sirva igual a personas y a agentes (caso cf 1.0)",
    "tema": "Programación",
    "por_que": "La CLI cf de Cloudflare resume buenas prácticas: generar los comandos desde el esquema de la API para que nunca se desincronicen; JSON por la salida estándar y todo lo demás (preguntas, progreso, paginación) por la salida de errores, para poder encadenarla con jq; --dry-run en cada comando; comandos para descubrir lo que existe (cf cli search \"create a DNS record\", cf schema dns records create, cf docs search), de modo que un agente encuentre la operación sin memorizarla; y configuración tipada en TypeScript en lugar de TOML, validada por el editor y por el servidor de lenguaje que usa el agente. En HN se discutió que una CLI bien hecha suele ser más portable que un servidor MCP local, aunque los MCP remotos sí aportan valor.",
    "buscar": [
      "CLI design JSON stdout stderr agents",
      "generate CLI from OpenAPI schema",
      "CLI vs MCP server coding agents"
    ],
    "enlaces": [
      {
        "nombre": "Cloudflare",
        "url": "https://developers.cloudflare.com/changelog/post/2026-12-08-general-availability/"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50814250"
      }
    ],
    "fecha": "2026-12-08 20:14",
    "resumen": "resumenes/2026-12-08-pm.html"
  },
  {
    "id": "2026-12-08-pm-3",
    "titulo": "Un fallo en un componente compartido no tiene el mismo riesgo en cada producto (caso NemesIIS)",
    "tema": "Programación",
    "por_que": "La misma cadena de fallos en .NET permitía ejecutar código sin autenticación en Exchange, pero exigía una cuenta con permisos de edición en SharePoint, porque cada producto usa el componente de forma distinta. Lecciones: mantén un inventario de dependencias (SBOM) para saber dónde corre cada componente; evalúa la exposición por producto y por configuración, no solo por versión; prepara mitigaciones temporales (reglas de WAF, desactivar módulos, restringir el acceso) para el tiempo entre el aviso y el parche; y documenta las pruebas en entornos propios. OpenAI usó Codex para comparar binarios y versiones, que es la parte más tediosa de este análisis.",
    "buscar": [
      "SBOM vulnerability reachability analysis",
      "virtual patching WAF mitigation before patch",
      "coordinated vulnerability disclosure process"
    ],
    "enlaces": [
      {
        "nombre": "OpenAI",
        "url": "https://openai.com/index/vulnerability-response-with-ai"
      }
    ],
    "fecha": "2026-12-08 20:14",
    "resumen": "resumenes/2026-12-08-pm.html"
  },
  {
    "id": "2026-12-08-pm-4",
    "titulo": "La posición como almacenamiento gratis: mil millones de conexiones en una laptop",
    "tema": "Programación",
    "por_que": "Kyle Cascade calcula que una conexión TCP inactiva cuesta unos 4 KB de memoria del kernel, así que mil millones necesitarían 4 TB; con 16 GB solo hay 16 bytes por conexión. Su solución: saltarse el kernel con una pila TCP mínima propia y guardar las conexiones en una gran tabla hash donde la posición del registro codifica parte de la dirección. Primero mezcla la IP y el puerto (48 bits) con una permutación reversible con clave para repartirlos de forma uniforme; los 26 bits altos eligen el bucket y no se guardan, y el registro solo almacena los 22 restantes. Para recuperar la dirección se juntan ambas partes y se invierte la permutación. Es la técnica de «cocientes» (quotienting) de estructuras como el quotient filter. La lección general: haz el cálculo de servilleta antes de diseñar y pregúntate si la estructura de datos puede guardar información de forma implícita. En HN señalaron que en producción haría falta keep-alive a nivel de aplicación y recomendaron un trabajo parecido con smoltcp y DPDK.",
    "buscar": [
      "quotient filter quotienting hash table",
      "Feistel network reversible permutation format-preserving",
      "C10M kernel bypass TCP stack DPDK"
    ],
    "enlaces": [
      {
        "nombre": "kyle.cascade.family",
        "url": "https://kyle.cascade.family/posts/solving-the-1-billion-concurrent-connections-c1b-problem-on-my-laptop/"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50745221"
      }
    ],
    "fecha": "2026-12-08 20:14",
    "resumen": "resumenes/2026-12-08-pm.html"
  },
  {
    "id": "2026-12-09-am-1",
    "titulo": "Separar quién encuentra la prueba de quién la revisa: verificación formal con Anneal",
    "tema": "Programación",
    "por_que": "Anneal ilustra un patrón útil más allá de Rust: la parte que busca la solución (tácticas, scripts o un LLM) no es confiable, y solo un núcleo pequeño y auditable, el de Lean 4, decide si la prueba es válida; así un error del generador hace fallar la verificación, pero no la engaña. También deja claro qué cubre el sistema de tipos y qué no: la función unsafe unchecked_div_exact exige que rhs != 0 y que self % rhs == 0, algo que el tipo usize no puede expresar y que debe ir en una especificación. El «recibo» que separa lo probado de lo asumido es una buena práctica para cualquier sistema crítico. Para empezar sin Lean, prueba en una función pequeña los tipos refinados de Flux o las anotaciones requires/ensures de Creusot; en el hilo de HN comparan los enfoques.",
    "buscar": [
      "Anneal cargo anneal verify Lean 4",
      "Flux refinement types Rust tutorial",
      "Aeneas Rust Lean verification",
      "Creusot requires ensures Rust"
    ],
    "enlaces": [
      {
        "nombre": "GitHub (google/anneal)",
        "url": "https://github.com/google/anneal"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50818064"
      },
      {
        "nombre": "Aeneas",
        "url": "https://github.com/AeneasVerif/aeneas"
      },
      {
        "nombre": "Flux (tutorial)",
        "url": "https://flux-rs.github.io/flux/tutorial/01-refinements.html"
      }
    ],
    "fecha": "2026-12-09 08:12",
    "resumen": "resumenes/2026-12-09-am.html"
  },
  {
    "id": "2026-12-09-am-2",
    "titulo": "¿De verdad ayuda esa skill? Pruebas A/B a ciegas, ablación y trazas (caso Uber)",
    "tema": "IA",
    "por_que": "Las instrucciones para agentes (skills, AGENTS.md, prompts de sistema) suelen escribirse por intuición. Uber las trata como código con pruebas: corre los mismos prompts con y sin la skill en un entorno aislado (no en la laptop del autor, para detectar rutas locales y documentos en caché), un juez compara las salidas sin saber cuál usó la skill y además mide la variación entre corridas idénticas para no confundir ruido con mejora. Con ablación (quitar partes) descubre qué instrucciones sobran cuando el modelo mejora. Como una respuesta correcta no prueba que el agente siguió el procedimiento, revisa también qué herramientas invocó y en qué orden. Puedes replicarlo a pequeña escala con 20-30 prompts reales de tu repositorio y un juez que reciba las respuestas en orden aleatorio.",
    "buscar": [
      "pairwise LLM-as-a-judge position bias randomization",
      "prompt ablation study agent instructions",
      "OpenTelemetry GenAI semantic conventions agents"
    ],
    "enlaces": [
      {
        "nombre": "InfoQ",
        "url": "https://www.infoq.com/news/2026/12/uber-agent-skills/"
      },
      {
        "nombre": "@UberEng",
        "url": "https://x.com/UberEng"
      }
    ],
    "fecha": "2026-12-09 08:12",
    "resumen": "resumenes/2026-12-09-am.html"
  },
  {
    "id": "2026-12-09-am-3",
    "titulo": "Modela cuándo empieza el ataque: por qué ocultar la clave pública no basta",
    "tema": "Bitcoin",
    "por_que": "El trabajo de Google divide el ataque de Shor en una fase previa, que se puede preparar con tiempo y reutilizar contra muchas víctimas, y una fase posterior, que solo empieza cuando aparece la clave pública y que ellos reducen a unos 21 segundos repartiéndola entre varias máquinas. La lección de modelado de amenazas: no basta medir cuánto dura un ataque, hay que ver qué parte puede hacerse por adelantado y cuánto dura la ventana de exposición (aquí, el tiempo entre que una transacción se difunde y se confirma). Por eso los autores concluyen que reducir la exposición (no reutilizar direcciones, guardar claves con hash, procesar rápido) no sustituye a cambiar la primitiva por firmas poscuánticas. Esto matiza la lección del 7 de diciembre sobre no exponer claves públicas: sigue protegiendo los fondos inactivos, pero no las transacciones en el momento de gastarse. En tus sistemas implica diseñar con agilidad criptográfica, es decir, poder cambiar de algoritmo de firma sin reescribir el protocolo, como hizo Chrome al pasar sus firmas de configuración a un esquema híbrido ML-DSA + P-256.",
    "buscar": [
      "on-spend attack Shor precomputation bitcoin",
      "BIP-360 Pay-to-Merkle-Root",
      "crypto agility hybrid signatures ML-DSA"
    ],
    "enlaces": [
      {
        "nombre": "arXiv",
        "url": "https://arxiv.org/abs/2612.13694"
      },
      {
        "nombre": "Bitcoin Magazine",
        "url": "https://bitcoinmagazine.com/news/google-researchers-estimate-13-quantum"
      },
      {
        "nombre": "BIP-360",
        "url": "https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki"
      },
      {
        "nombre": "HN (Chrome híbrido)",
        "url": "https://news.ycombinator.com/item?id=50771154"
      }
    ],
    "fecha": "2026-12-09 08:12",
    "resumen": "resumenes/2026-12-09-am.html"
  },
  {
    "id": "2026-12-09-am-4",
    "titulo": "Defender a velocidad de máquina: automatiza la contención y sabe quién puede revocar accesos",
    "tema": "Programación",
    "por_que": "Si un atacante con IA pasa de entrar a robar datos en menos de tres horas, como advierte el FBI, un proceso en el que alguien recibe la alerta, investiga y pide permisos llega tarde. Lo que está a tu alcance como desarrollador: (1) runbooks ejecutables que revoquen credenciales, roten secretos o aíslen un servicio con un solo comando, o de forma automática ante señales claras; (2) señuelos (honeytokens: claves o registros falsos que nadie debería tocar) que disparen esas acciones casi sin falsos positivos; y (3) un inventario de qué sistemas y credenciales tienen conectados tus agentes y modelos de IA, y de quién puede cortarles el acceso. Un inversionista citado por CNBC dice que muchas empresas ni siquiera saben responder esa última pregunta. Ensaya la revocación como ensayas un despliegue: si nunca la probaste, no sabes cuánto tarda.",
    "buscar": [
      "automated incident response runbook credential revocation",
      "honeytokens canary tokens detection engineering",
      "AI agent access inventory least privilege revocation"
    ],
    "enlaces": [
      {
        "nombre": "CNBC (FBI)",
        "url": "https://www.cnbc.com/2026/12/09/fbi-ai-cyberattacks-machine-speed.html"
      },
      {
        "nombre": "CNBC (Casa Blanca)",
        "url": "https://www.cnbc.com/2026/12/09/white-house-ai-security-meeting.html"
      },
      {
        "nombre": "Anthropic (honeytokens)",
        "url": "https://www.anthropic.com/research/honeytokens"
      }
    ],
    "fecha": "2026-12-09 08:12",
    "resumen": "resumenes/2026-12-09-am.html"
  },
  {
    "id": "2026-12-09-pm-1",
    "titulo": "Arregla el invariante, no el bug: auditorías con agentes que verifican cada hallazgo",
    "tema": "Programación",
    "por_que": "El equipo rojo de Cloudflare explica dos ideas que sirven aunque no uses su skill. Primera: cada bug «aceptable» del backlog depende de algo que hoy es verdad (quién llama a la función, una regla de firewall, un valor por defecto), y con agentes escribiendo código rápido esas suposiciones dejan de cumplirse sin que nadie relea el ticket. Por eso proponen escribir la regla que el código asume, por ejemplo «los datos de la petición nunca llegan al cargador de clases», y hacer que el código la imponga donde se usan los datos, en lugar de bloquear el único camino conocido (así se repitieron Spring4Shell y Log4Shell). Segunda: no confíes en que el modelo se autoevalúe. Su nueva versión mueve la orquestación a código: divide el repositorio, da a cada revisor solo las clases de bugs relevantes y usa un verificador independiente que vuelve a la fuente y responde «no está claro» si no puede probar quién controla la entrada. Contaron que un modelo afirmó haber «ejecutado con éxito» un exploit que nunca corrió, y otro lo aprobó.",
    "buscar": [
      "Cloudflare security-audit-skill GitHub",
      "invariant-based fix Spring4Shell Log4Shell lessons",
      "LLM vulnerability finding verification false positives harness"
    ],
    "enlaces": [
      {
        "nombre": "Cloudflare",
        "url": "https://blog.cloudflare.com/new-security-audit-skill/"
      }
    ],
    "fecha": "2026-12-10 00:51",
    "resumen": "resumenes/2026-12-09-pm.html"
  },
  {
    "id": "2026-12-09-pm-2",
    "titulo": "Opera sin tu plataforma: lecciones de la suspensión de HCP Terraform",
    "tema": "Programación",
    "por_que": "Cuando HashiCorp suspendió HCP Terraform, los clientes que guardaban allí su estado se quedaron sin poder aplicar cambios ni consultar qué tenían desplegado. Lecciones concretas del hilo de HN y del boletín: (1) guarda o replica el estado en un backend que controles (por ejemplo, S3 con bloqueo) o al menos exporta copias periódicas; (2) no pongas secretos en el estado: usa referencias a un gestor de secretos, porque un incidente obliga a rotar todo lo que hubo ahí; (3) fija proveedores con el archivo .terraform.lock.hcl y descárgalos solo de canales oficiales, como recomienda HashiCorp; (4) escribe y ensaya un procedimiento de «romper el vidrio» para cambios manuales de emergencia con auditoría. Vale para cualquier SaaS que sea parte crítica del despliegue.",
    "buscar": [
      "terraform remote state backend S3 locking migration",
      "terraform dependency lock file .terraform.lock.hcl",
      "break glass procedure infrastructure as code outage"
    ],
    "enlaces": [
      {
        "nombre": "HashiCorp",
        "url": "https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-9-2026/78844"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50825254"
      },
      {
        "nombre": "Terraform (lock file)",
        "url": "https://developer.hashicorp.com/terraform/language/files/dependency-lock"
      }
    ],
    "fecha": "2026-12-10 00:51",
    "resumen": "resumenes/2026-12-09-pm.html"
  },
  {
    "id": "2026-12-09-pm-3",
    "titulo": "Miles de herramientas sin llenar el contexto: la pasarela MCP de PayPal",
    "tema": "IA",
    "por_que": "Si tu agente tiene acceso a cientos de herramientas, cargar todos sus esquemas al inicio gasta contexto y confunde al modelo. PayPal expone solo dos meta-herramientas: tool_search, que hace búsqueda semántica entre las herramientas que ese usuario puede usar, y execute_tool, que vuelve a comprobar la autorización antes de ejecutar. La identidad se fija una vez en la pasarela y viaja con cada petición (inicio de sesión único para personas, políticas más estrechas para agentes), y al registrar un servidor se revisan dependencias y descripciones de herramientas en busca de texto engañoso u oculto. Uber describió un diseño parecido con más de 800 servidores. Es un patrón aplicable desde que tienes más de unas decenas de herramientas.",
    "buscar": [
      "MCP gateway tool_search execute_tool pattern",
      "MCP authorization specification OAuth",
      "tool poisoning MCP tool description review"
    ],
    "enlaces": [
      {
        "nombre": "InfoQ (PayPal)",
        "url": "https://www.infoq.com/news/2026/12/paypal-mcp-gateway-tool/"
      },
      {
        "nombre": "Especificación MCP (autorización)",
        "url": "https://modelcontextprotocol.io/specification/draft/basic/authorization"
      }
    ],
    "fecha": "2026-12-10 00:51",
    "resumen": "resumenes/2026-12-09-pm.html"
  },
  {
    "id": "2026-12-09-pm-4",
    "titulo": "Por qué «usar claves más grandes» no basta: el tamaño de las claves poscuánticas y la red",
    "tema": "Programación",
    "por_que": "En el hilo del ensayo de Soghoian alguien preguntó por qué no usar siempre las claves más grandes posibles. La respuesta más útil: los paquetes de red rondan los 1.500 bytes y protocolos como Noise (base de WireGuard) completaban su saludo con un paquete por lado gracias a claves pequeñas; las claves y firmas poscuánticas no caben, así que el protocolo debe fragmentar o guardar estado antes de autenticar al otro lado, lo que abre otros riesgos (por ejemplo, ataques de denegación de servicio). Por eso el despliegue real usa intercambios híbridos (X25519 + ML-KEM) y diseños que reparten el costo. Si diseñas o configuras protocolos, revisa el MTU, la fragmentación y el tamaño de tus mensajes de saludo antes de activar algoritmos poscuánticos.",
    "buscar": [
      "X25519MLKEM768 hybrid key exchange TLS",
      "post-quantum WireGuard handshake size Rosenpass",
      "ML-KEM ML-DSA key and signature sizes MTU fragmentation"
    ],
    "enlaces": [
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50826306"
      },
      {
        "nombre": "Soghoian",
        "url": "https://soghoian.net/blog/internet-needs-new-locks/"
      },
      {
        "nombre": "IETF (ECDHE-MLKEM)",
        "url": "https://datatracker.ietf.org/doc/draft-ietf-tls-ecdhe-mlkem/"
      }
    ],
    "fecha": "2026-12-10 00:51",
    "resumen": "resumenes/2026-12-09-pm.html"
  },
  {
    "id": "2026-12-10-am-1",
    "titulo": "Concilia lo cobrado contra lo pagado: lecciones del error de GitHub Sponsors",
    "tema": "Programación",
    "por_que": "Por lo que se ve en las transacciones, el sistema intercambió el monto de la donación y la comisión, y el error duró dos años porque nadie comparó lo cobrado al donante con lo transferido al mantenedor. En el hilo de HN (1.429 puntos) varios señalan que en finanzas un descuadre así debería aparecer en los reportes contables, y que una prueba de invariantes (cobrado = pagado + comisión, y la comisión nunca mayor que un porcentaje fijo) lo habría atrapado. Si tocas código de pagos, aplica tres ideas: registros de doble entrada, conciliación automática diaria con alertas y pruebas basadas en propiedades que generen montos y tipos de cuenta al azar.",
    "buscar": [
      "double-entry ledger design for payments",
      "property-based testing money invariants Hypothesis",
      "payment reconciliation job alerts mismatch"
    ],
    "enlaces": [
      {
        "nombre": "hyperknot",
        "url": "https://hyperknot.com/blog/github-sponsors-fee-bug/"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50837118"
      }
    ],
    "fecha": "2026-12-10 09:36",
    "resumen": "resumenes/2026-12-10-am.html"
  },
  {
    "id": "2026-12-10-am-2",
    "titulo": "Una caché con claves débiles es una vulnerabilidad: el caso orjson",
    "tema": "Programación",
    "por_que": "orjson guardaba en caché las claves de JSON ya vistas para ir más rápido, pero según Trail of Bits su función hash era débil y no comparaba la clave completa, así que una clave elegida por un atacante podía devolverse como otra («admin») guardada por una petición anterior. Es un patrón que aparece en cualquier lenguaje: si una caché decide «ya vi esto» solo por el hash, los choques se convierten en confusión de datos y, con datos no confiables, en escalada de privilegios. La regla es comparar siempre la clave completa, usar hashes con semilla (como SipHash) frente a entradas externas y no compartir cachés entre peticiones de usuarios distintos sin pensar en el aislamiento.",
    "buscar": [
      "hash collision cache poisoning key comparison",
      "HashDoS SipHash randomized hashing",
      "orjson key cache vulnerability Trail of Bits"
    ],
    "enlaces": [
      {
        "nombre": "Trail of Bits",
        "url": "https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50837317"
      }
    ],
    "fecha": "2026-12-10 09:36",
    "resumen": "resumenes/2026-12-10-am.html"
  },
  {
    "id": "2026-12-10-am-3",
    "titulo": "Un actor por entidad, streaming de punta a punta y dos motores a la vez: cómo Cloudflare escaló Git",
    "tema": "Programación",
    "por_que": "El artículo de Artifacts deja tres lecciones aplicables. Primera: modelar cada repositorio como un actor de un solo hilo (un Durable Object con su SQLite) ordena las escrituras sin servicio de bloqueos; si dos agentes empujan a la misma rama, uno gana y el otro recibe un rechazo limpio. Segunda: para caber en 128 MB de memoria importó menos el lenguaje (Zig o TypeScript) que diseñar todo como streaming, de modo que la memoria dependa del tamaño de un objeto y no del push completo. Tercera: migraron de motor con ambos funcionando en paralelo detrás de un feature flag y el mismo esquema de datos, sin migrar datos. Además, a cada agente le dan un token de vida corta limitado a un solo repositorio.",
    "buscar": [
      "actor model per entity Durable Objects SQLite",
      "streaming git packfile parsing memory bounded",
      "feature flag dual-run engine migration without data migration"
    ],
    "enlaces": [
      {
        "nombre": "Cloudflare",
        "url": "https://blog.cloudflare.com/scaling-artifacts-to-40-million-repos/"
      }
    ],
    "fecha": "2026-12-10 09:36",
    "resumen": "resumenes/2026-12-10-am.html"
  },
  {
    "id": "2026-12-10-am-4",
    "titulo": "Replicación síncrona sin pagar tres servidores: el testigo de WAL",
    "tema": "Programación",
    "por_que": "Para no perder datos al caer una zona, Postgres suele usar un primario y dos réplicas síncronas con quórum (2 de 3). ClickHouse propone sustituir la segunda réplica por WalListener, un contenedor pequeño (alrededor de 1/16 de los vCPU del primario) que solo recibe el WAL, lo guarda con fsync y confirma, sin ejecutar Postgres. La idea existe desde pg_receivewal --synchronous y en Aurora. En HN señalan el costo: es el diseño de réplica testigo de Spanner, y si una partición hace que el testigo promueva a la réplica, te quedas con un solo nodo completo. Es una buena forma de entender qué compra cada réplica: durabilidad (guardar el WAL) o disponibilidad (poder ser primario).",
    "buscar": [
      "synchronous_standby_names ANY quorum commit",
      "pg_receivewal --synchronous witness",
      "Spanner witness replica tradeoffs"
    ],
    "enlaces": [
      {
        "nombre": "ClickHouse",
        "url": "https://clickhouse.com/blog/why-postgres-synchronous-replication-doesnt-have-to-cost-3x"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50835970"
      }
    ],
    "fecha": "2026-12-10 09:36",
    "resumen": "resumenes/2026-12-10-am.html"
  },
  {
    "id": "2026-12-10-pm-1",
    "titulo": "Trata lo que lee tu agente como entrada no confiable: lecciones del caso GitLab",
    "tema": "Programación",
    "por_que": "El caso GitLab reúne el patrón completo de una inyección de instrucciones indirecta: texto oculto a los humanos (display: none), escrito en modo imperativo y que remite a un recurso externo que nadie fija ni revisa. Hay tres prácticas que puedes aplicar. Primera: si construyes herramientas para agentes, separa datos de instrucciones (por ejemplo, marca el contenido descargado como información, no como órdenes) y pide confirmación humana antes de instalar o ejecutar algo que venga de una página. Segunda: si publicas instrucciones para agentes, fija los enlaces a un commit o a un hash en vez de a HEAD, como harías con una dependencia. Tercera: en lo que controlas, puedes filtrar en el proxy, como hace el sub_filter de nginx que propone el autor. En HN, alguien contó que sus agentes descartaron a dos proveedores al encontrar en sus sitios instrucciones ocultas para que los calificaran bien: detectar estas instrucciones también es una señal útil.",
    "buscar": [
      "indirect prompt injection mitigations coding agents",
      "pin raw file URL to commit SHA instead of HEAD",
      "nginx sub_filter strip response content"
    ],
    "enlaces": [
      {
        "nombre": "DeraPage",
        "url": "https://blog.dera.page/posts/gitlab-pushes-a-prompt-injection-to-every-instance/"
      },
      {
        "nombre": "HN",
        "url": "https://news.ycombinator.com/item?id=50843712"
      }
    ],
    "fecha": "2026-12-10 20:13",
    "resumen": "resumenes/2026-12-10-pm.html"
  },
  {
    "id": "2026-12-10-pm-2",
    "titulo": "La identidad del usuario de punta a punta y confirmaciones humanas: cómo Uber hizo seguro Vibe",
    "tema": "IA",
    "por_que": "La decisión de diseño clave de Vibe es que las apps no tienen credenciales propias. Cada llamada viaja por un gateway MCP con la identidad de quien usa la app, y el servicio de datos aplica sus permisos de siempre: dos personas en la misma app ven cosas distintas y no hace falta un segundo sistema de permisos para la IA. Las acciones destructivas siguen un patrón simple que puedes copiar: la herramienta del agente solo registra la solicitud, y una persona la confirma con un botón en un mensaje directo dentro de 30 minutos. A eso se suman 11 entornos de prueba por app, con pruebas de punta a punta en un navegador sin interfaz, y versiones que siempre se pueden restaurar, lo que permite publicar sin revisión manual.",
    "buscar": [
      "OAuth 2.0 token exchange on-behalf-of RFC 8693",
      "MCP gateway identity passthrough",
      "human-in-the-loop approval pattern agent tools"
    ],
    "enlaces": [
      {
        "nombre": "@UberEng",
        "url": "https://x.com/UberEng/status/2131092922678608292"
      }
    ],
    "fecha": "2026-12-10 20:13",
    "resumen": "resumenes/2026-12-10-pm.html"
  },
  {
    "id": "2026-12-10-pm-3",
    "titulo": "Menos andamiaje y más medición: cómo auditar el arnés de un agente",
    "tema": "IA",
    "por_que": "Las cifras de Anthropic dan una regla práctica: cada capa extra (verificaciones de rutina, un revisor para cada paso, avisos en mayúsculas, delegar a subagentes por obligación) tiene un costo medible, de 11 % a 89 % más por tarea en su prueba, y a menudo no mejora la precisión. La forma de trabajar es experimental: arma un conjunto de evaluaciones que mida el costo y el resultado de cada tarea, quita una pieza a la vez y conserva solo lo que mejora el resultado. Los límites de recursos también pesan: con un presupuesto visible de 6.000 tokens el agente resolvió 41 % de los casos del final del turno, frente a 100 % con 40.000. Entre los repositorios en tendencia en GitHub, context-mode ataca el mismo problema desde otro ángulo: guarda la salida de las herramientas fuera del contexto del agente y la ofrece mediante búsqueda en SQLite FTS5.",
    "buscar": [
      "agent harness ablation eval cost per task",
      "prompt anti-patterns IMPORTANT CRITICAL overcompliance",
      "context-mode tool output SQLite FTS5 coding agent"
    ],
    "enlaces": [
      {
        "nombre": "InfoQ",
        "url": "https://www.infoq.com/news/2026/12/anthropic-agent-harnesses/"
      },
      {
        "nombre": "GitHub (context-mode)",
        "url": "https://github.com/mksglu/context-mode"
      }
    ],
    "fecha": "2026-12-10 20:13",
    "resumen": "resumenes/2026-12-10-pm.html"
  },
  {
    "id": "2026-12-10-pm-4",
    "titulo": "Mantenimiento de flotas sin caídas: zonas, presupuestos de interrupción y drenado coordinado en LinkedIn",
    "tema": "Programación",
    "por_que": "LinkedIn opera Kubernetes en más de 500.000 servidores físicos y aplica parches a toda la flota sin intervención humana en menos de 30 días. Varias ideas sirven a escalas mucho menores. Divide cada centro de datos en 20 zonas de mantenimiento y avanza de una en una, para que un cambio malo afecte como máximo a cerca de 5 % de la capacidad. Antes de acordonar un nodo, el sistema de clústeres pide permiso a cada controlador de cargas, y cada uno drena las suyas; las cargas con estado consultan antes si es seguro. Y un presupuesto de capacidad no programable retrasa el mantenimiento si ya falta demasiada. Es la versión a gran escala de los PodDisruptionBudget de Kubernetes.",
    "buscar": [
      "Kubernetes PodDisruptionBudget node drain orchestration",
      "maintenance zones blast radius fleet rollout",
      "LinkedIn Kubernetes bare metal QCon 2026"
    ],
    "enlaces": [
      {
        "nombre": "InfoQ",
        "url": "https://www.infoq.com/news/2026/12/linkedin-kubernetes-bare-metal/"
      }
    ],
    "fecha": "2026-12-10 20:13",
    "resumen": "resumenes/2026-12-10-pm.html"
  }
];
