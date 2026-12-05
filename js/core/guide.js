// Explicación de cada ejercicio (cómo se hace, fallos típicos, seguridad), por libraryId.
// De momento cubre los ejercicios de las rutinas por defecto. Las variantes no van aquí: salen de la
// biblioteca, que es donde el usuario las edita.
// perSide: las repeticiones o segundos se cuentan por lado. progression: cómo progresar cuando el
// ejercicio no tiene variantes (los de peso).

const GUIDE={
  'flexiones':{
    muscles:'Pecho, tríceps, parte delantera del hombro y abdomen',
    steps:[
      'Manos en el suelo algo más abiertas que los hombros, a la altura del pecho.',
      'Cuerpo recto de los talones a la cabeza: aprieta glúteos y abdomen.',
      'Baja en 2-3 segundos hasta que el pecho casi toque el suelo, con los codos a unos 45° del cuerpo (forman una flecha, no una T).',
      'Empuja el suelo hasta estirar los brazos y repite.',
    ],
    faults:['Cadera hundida o en pico.','Codos abiertos en T: cargan el hombro.','Bajar solo la mitad del recorrido.'],
  },
  'flexiones-pica':{
    muscles:'Hombros, tríceps y parte alta de la espalda',
    steps:[
      'Empieza en posición de flexión y camina con los pies hacia las manos hasta que la cadera quede alta: tu cuerpo forma una V invertida.',
      'Piernas lo más estiradas que puedas, peso sobre las manos.',
      'Dobla los codos y baja la cabeza hacia el suelo, un poco por delante de las manos (cabeza y manos forman un triángulo).',
      'Empuja hasta volver arriba.',
    ],
    faults:['Bajar el pecho en vez de la cabeza: se convierte en una flexión normal.','Codos muy abiertos hacia los lados.'],
  },
  'fondos-silla':{
    muscles:'Tríceps y pecho bajo',
    steps:[
      'Usa una silla estable, sin ruedas y apoyada contra la pared.',
      'Siéntate en el borde con las manos junto a la cadera y los dedos hacia delante.',
      'Desliza el culo fuera de la silla, con los brazos estirados.',
      'Baja doblando los codos hacia atrás (no hacia los lados) hasta unos 90° y sube.',
    ],
    faults:['Bajar demasiado: el hombro se va hacia delante y suele molestar.','Encoger los hombros hacia las orejas.'],
    safety:'Si notas molestia en la parte delantera del hombro, quita este ejercicio y haz una serie más de flexiones cerradas.',
  },
  'remo-mancuerna':{
    muscles:'Dorsales, espalda media, parte trasera del hombro y bíceps',
    perSide:true,
    steps:[
      'Apoya la rodilla y la mano del mismo lado en una silla estable o en el sofá. El otro pie va en el suelo, un poco separado.',
      'Espalda recta y casi paralela al suelo. La mancuerna cuelga bajo el hombro con el brazo estirado.',
      'Tira llevando el codo hacia la cadera (no hacia arriba), pegado al cuerpo, hasta que la mancuerna llegue a las costillas. Junta el omóplato hacia la columna.',
      'Baja en 2-3 segundos hasta estirar el brazo del todo. Haz todas las repeticiones de un lado y cambia: los dos brazos son una serie.',
    ],
    faults:['Girar el tronco para subir el peso.','Llevar la mancuerna hacia el pecho tirando con el bíceps, en vez de llevar el codo a la cadera.','Encoger el hombro hacia la oreja.','Redondear la espalda.'],
    safety:'Antes de empezar, comprueba que los discos y los cierres de la mancuerna están bien apretados.',
    progression:['Empieza con un peso con el que hagas 8 repeticiones limpias.','Mantén ese peso y ve sumando repeticiones hasta llegar a 12.','Cuando hagas todas las series a 12 dos sesiones seguidas con el mismo peso, sube el peso y vuelve a 8.'],
  },
  'plancha':{
    muscles:'Abdomen y musculatura profunda del tronco',
    steps:[
      'Apoya los antebrazos con los codos justo debajo de los hombros.',
      'Estira las piernas y apóyate en las puntas de los pies.',
      'Cuerpo en línea recta: aprieta glúteos y abdomen como si fueran a darte un golpe en la tripa.',
      'Mira al suelo y respira con normalidad.',
    ],
    faults:['Cadera muy alta o hundida.','Aguantar la respiración.'],
  },
  'sentadilla-libre':{
    muscles:'Cuádriceps, glúteos y aductores',
    steps:[
      'Pies a la anchura de los hombros, puntas un poco hacia fuera.',
      'Brazos al frente para equilibrarte.',
      'Baja en 3 segundos como si te sentaras en una silla que está detrás de ti, con las rodillas en la dirección de los pies.',
      'Baja hasta que los muslos queden paralelos al suelo (o más) sin levantar los talones, y sube empujando el suelo.',
    ],
    faults:['Rodillas que se van hacia dentro.','Talones que se levantan.','Espalda redondeada al bajar.'],
  },
  'zancada-atras':{
    muscles:'Cuádriceps y glúteos, con mucho trabajo de equilibrio',
    perSide:true,
    steps:[
      'De pie, da un paso largo hacia atrás con una pierna.',
      'Baja hasta que la rodilla de atrás casi toque el suelo: las dos rodillas quedan a unos 90°.',
      'Tronco erguido y peso en la pierna de delante.',
      'Empuja con el talón de delante para volver y cambia de pierna.',
    ],
    faults:['Paso demasiado corto: la rodilla delantera se adelanta mucho.','Rodilla delantera que se va hacia dentro.'],
  },
  'puente-gluteo':{
    muscles:'Glúteos e isquiotibiales (parte trasera del muslo)',
    steps:[
      'Túmbate boca arriba con las rodillas dobladas y los pies cerca del culo.',
      'En las variantes a una pierna, estira la otra hacia el techo o hacia delante.',
      'Empuja con los talones y sube la cadera hasta que rodillas, cadera y hombros queden en línea.',
      'Aprieta el glúteo 1 segundo arriba y baja despacio.',
    ],
    faults:['Arquear la zona lumbar en vez de apretar el glúteo.','A una pierna: la cadera se inclina hacia el lado de la pierna levantada.'],
  },
  'gemelos':{
    muscles:'Gemelos y sóleo',
    steps:[
      'Pon la punta del pie (o de los dos) en el borde de un escalón, con el talón en el aire.',
      'Apoya una mano en la pared, solo para el equilibrio.',
      'Baja el talón todo lo que puedas hasta notar el estiramiento.',
      'Sube lo más alto posible, aguanta 1 segundo y vuelve a bajar despacio.',
    ],
    faults:['Rebotar abajo.','Recorrido corto: es lo que más resta en este ejercicio.'],
  },
  'dead-bug':{
    muscles:'Abdomen y control de la zona lumbar',
    perSide:true,
    steps:[
      'Túmbate boca arriba con los brazos estirados hacia el techo y las rodillas dobladas a 90° encima de la cadera.',
      'Pega la zona lumbar al suelo y mantenla así todo el ejercicio.',
      'A la vez, lleva el brazo derecho hacia atrás y estira la pierna izquierda hacia delante, casi rozando el suelo.',
      'Vuelve despacio y repite con el brazo y la pierna contrarios.',
    ],
    faults:['Que la lumbar se despegue del suelo: si pasa, no estires tanto.','Hacerlo rápido.'],
  },
  'flexiones-cerradas':{
    muscles:'Tríceps y pecho',
    steps:[
      'Como una flexión normal, pero con las manos a la anchura de los hombros o un poco menos.',
      'Al bajar, los codos van pegados al cuerpo, rozando las costillas.',
      'Baja hasta casi tocar el suelo y empuja hasta estirar los brazos.',
    ],
    faults:['Abrir los codos (se vuelve una flexión normal).','Juntar demasiado las manos y cargar las muñecas.'],
  },
  'ytw':{
    muscles:'Parte alta de la espalda, trapecio medio e inferior y hombros',
    steps:[
      'Túmbate boca abajo, con la frente apoyada en una toalla doblada.',
      'Y: brazos estirados en diagonal por encima de la cabeza con los pulgares hacia arriba. Levántalos del suelo apretando la parte alta de la espalda y aguanta 2 s.',
      'T: igual, con los brazos en cruz.',
      'W: codos doblados y pegados al cuerpo; junta los omóplatos.',
      'Una repetición es una Y, una T y una W.',
    ],
    faults:['Levantar el pecho tirando de la zona lumbar.','Encoger los hombros hacia las orejas.'],
  },
  'face-pull-toalla':{
    muscles:'Parte alta de la espalda, trapecio medio y parte trasera del hombro',
    steps:[
      'Pasa una toalla por el pomo de una puerta (o átala) y cierra la puerta tirando hacia ti para que no se abra.',
      'Coge un extremo con cada mano, con las palmas hacia abajo, y échate hacia atrás con los brazos estirados a la altura de la cara.',
      'Tira de la toalla hacia la frente separando las manos y abriendo los codos hacia fuera, a la altura de los hombros.',
      'Junta los omóplatos 1 segundo y vuelve despacio hasta estirar los brazos.',
      'Cuanto más adelantes los pies, más inclinado y más duro.',
    ],
    faults:['Bajar los codos hacia las costillas (se vuelve un remo normal).','Encoger los hombros hacia las orejas.','Dejar caer la cadera: el cuerpo va recto como en una plancha.'],
  },
  'remo-codo-abierto':{
    muscles:'Parte alta de la espalda, trapecio medio y parte trasera del hombro',
    perSide:true,
    steps:[
      'Misma postura que el remo con mancuerna: rodilla y mano del mismo lado en la silla o el sofá, espalda recta y casi paralela al suelo.',
      'Deja colgar la mancuerna bajo el hombro con la palma mirando hacia tus pies (no hacia el cuerpo).',
      'Tira abriendo el codo hacia fuera, separado del cuerpo, hasta que el brazo quede en línea con el hombro. La mancuerna sube hacia el pecho, no hacia la cadera.',
      'Junta el omóplato hacia la columna 1 segundo arriba y baja en 2-3 segundos. Todas las repeticiones de un lado y cambia: los dos brazos son una serie.',
    ],
    faults:['Pegar el codo al cuerpo (se vuelve el remo normal).','Subir el codo por encima de la línea del hombro.','Girar el tronco o dar tirón para subir el peso.','Encoger el hombro hacia la oreja.'],
    safety:'Antes de empezar, comprueba que los discos y los cierres de la mancuerna están bien apretados.',
    progression:['Usa el mismo peso que en el remo con mancuerna para no cambiar discos.','Si con ese peso no llegas a 10 limpias, haz menos repeticiones con pausa arriba y ve sumando.','Cuando hagas todas las series a 15 dos sesiones seguidas, haz la bajada en 4 segundos.'],
  },
  'hollow':{
    muscles:'Abdomen, sobre todo la parte baja',
    steps:[
      'Túmbate boca arriba y pega la zona lumbar al suelo.',
      'Despega los hombros y las piernas del suelo a la vez.',
      'El cuerpo queda en forma de banana; solo apoya la zona lumbar.',
      'Aguanta respirando. Si la lumbar se despega, dobla las rodillas.',
    ],
    faults:['Lumbar despegada del suelo.','Tirar del cuello con la barbilla.'],
  },
  'bulgara':{
    muscles:'Cuádriceps y glúteos. Es el ejercicio clave de pierna sin peso',
    perSide:true,
    steps:[
      'Ponte de espaldas al sofá o a una silla, a un paso largo.',
      'Apoya el empeine del pie de atrás en el sofá.',
      'Baja recto, doblando la rodilla de delante, hasta que el muslo quede casi paralelo al suelo.',
      'Sube empujando con el talón de la pierna de delante, que carga casi todo el peso.',
    ],
    faults:['Pie delantero demasiado cerca del sofá: busca la distancia en las primeras repeticiones.','Empujar con la pierna de atrás.','Perder el equilibrio: al principio apoya una mano en la pared.'],
  },
  'curl-toalla':{
    muscles:'Isquiotibiales (parte trasera del muslo) y glúteos',
    steps:[
      'Necesitas un suelo liso (parqué, baldosa) y calcetines o una toalla bajo los talones.',
      'Túmbate boca arriba con las rodillas dobladas y sube la cadera, como en el puente.',
      'Sin bajar la cadera, desliza los talones hacia delante hasta casi estirar las piernas.',
      'Vuelve a traerlos hacia el culo tirando con la parte trasera de los muslos.',
    ],
    faults:['Dejar caer la cadera al estirar las piernas.','Hacerlo en alfombra: no desliza.'],
  },
  'hip-thrust-sofa':{
    muscles:'Glúteos',
    steps:[
      'Apoya la parte alta de la espalda (justo debajo de los omóplatos) en el borde del sofá.',
      'Pies en el suelo a la anchura de la cadera, rodillas dobladas.',
      'Baja la cadera hacia el suelo y súbela empujando con los talones hasta que el cuerpo quede como una mesa.',
      'Barbilla hacia el pecho; aprieta los glúteos 1-2 s arriba.',
    ],
    faults:['Arquear la lumbar arriba en vez de apretar el glúteo.','Pies muy lejos (trabajan más los isquios) o muy cerca (más cuádriceps).'],
  },
  'puente-mancuerna':{
    muscles:'Glúteos e isquiotibiales (parte trasera del muslo)',
    steps:[
      'Túmbate boca arriba con las rodillas dobladas, los pies a la anchura de la cadera y cerca del culo.',
      'Coloca la mancuerna en horizontal sobre el hueso de la cadera (no sobre la tripa) y sujétala con las dos manos. Una toalla doblada debajo evita que se clave.',
      'Empuja con los talones y sube la cadera hasta que rodillas, cadera y hombros queden en línea.',
      'Aprieta el glúteo 1-2 segundos arriba y baja en 2-3 segundos hasta rozar el suelo.',
    ],
    faults:['Arquear la zona lumbar en vez de apretar el glúteo.','Dejar que la mancuerna ruede hacia la tripa.','Empujar con las puntas de los pies: el peso va en los talones.'],
    safety:'Antes de empezar, comprueba que los discos y los cierres de la mancuerna están bien apretados.',
    progression:['Empieza con más peso que en el remo: el glúteo aguanta bastante.','Cuando hagas todas las series a 15 dos sesiones seguidas, sube el peso.','Con la mancuerna al máximo, añade una pausa de 3 s arriba o hazlo a una pierna.'],
  },
  'wall-sit':{
    muscles:'Cuádriceps',
    steps:[
      'Espalda pegada a la pared, pies un paso por delante.',
      'Desliza la espalda hacia abajo hasta que los muslos queden paralelos al suelo, con las rodillas encima de los tobillos.',
      'Brazos sueltos o cruzados, sin apoyarlos en las piernas.',
      'Aguanta respirando.',
    ],
    faults:['Apoyar las manos en los muslos.','Rodillas por delante de las puntas.'],
  },
  'plancha-lateral':{
    muscles:'Oblicuos y glúteo medio',
    perSide:true,
    steps:[
      'Túmbate de lado con el antebrazo apoyado justo debajo del hombro.',
      'Piernas estiradas, una encima de la otra.',
      'Levanta la cadera hasta que cabeza, cadera y pies formen una línea recta.',
      'Aguanta y cambia de lado.',
    ],
    faults:['La cadera se hunde o se va hacia atrás.','El hombro se encoge hacia la oreja.'],
  },
};

function guideFor(libraryId){return libraryId!=null&&GUIDE[libraryId]||null;}

export {GUIDE,guideFor};
