const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

// Habilitar CORS
app.use(cors());

const ejercicios = {
  piernas: [
    { 
      id: 1,
      nombre: 'Sentadillas', 
      tipo: 'Fuerza', 
      imagen: 'https://hips.hearstapps.com/hmg-prod/images/sentadillas-2-1500285620.jpg?crop=1.00xw:0.601xh;0,0.178xh&resize=2048:*',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/sentadilla-completa-con-barra-muscle-9533.png',
      informacion: 'Las sentadillas, o "squats" en inglés, son un ejercicio fundamental en el entrenamiento de fuerza que trabaja los músculos de la parte inferior del cuerpo, incluyendo cuádriceps, glúteos, isquiotibiales y pantorrillas.',
      posicion:'Ajuste la barra a la altura que mejor se adapte a su altura y seleccione la cantidad de discos adecuada para colocarlos en la máquina. Pase debajo de la barra y sostengala con la parte posterior de sus hombros. Asegúrese de que la barra esté en sus músculos y de que no presione sus huesos. Agarre la barra con las manos, las palmas deben mirar hacia adelante. Separe sus pies a la anchura de los hombros y ponga los dedos de los pies ligeramente hacia fuera. Contraiga el suelo pelvico y el core mientras mantiene su pecho levantado.',
      ejecucion:'Doble las rodillas y mueva su trasero hacia atrás, baje las piernas hasta que los muslos queden paralelos al suelo mientras inhala. En un movimiento rápido, regrese a la posición inicial presionando principalmente desde los talones mientras exhala.',
      consejos:'Asegúrese de que tus rodillas estén siempre apuntando hacia las piuntas de los pies. Concéntrese en tener siempre tu peso en toda la planta de los pies. Su cabeza y el pecho siempre debe mirar hacia adelante y también debe mantener la espalda recta.'
    },
    { 
      id: 2,
      nombre: 'Prensa de piernas inclinada', 
      tipo: 'Fuerza',
      imagen: 'https://mundoentrenamiento.com/wp-content/uploads/2022/11/mujer-haciendo-prensa-para-piernas.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/prensa-de-piernas-inclinada-muscle-2078%20.png',
      informacion: 'La prensa de piernas es un ejercicio de fuerza que se realiza en una máquina de gimnasio, donde el usuario empuja una plataforma cargada con pesas con las piernas. Este ejercicio trabaja la parte inferior del cuerpo, incluyendo los cuádriceps, isquiotibiales y glúteos, y es una alternativa popular a las sentadillas.',
      posicion:'Seleccione la cantidad de discos apropiada para ponerlos en la máquina. Siéntese en la máquina y coloque los pies en la plataforma, separados al ancho de los hombros. Agarre las asas laterales de la máquina. Asegúrese de que sus pies estén completamente colocados en la plataforma, desde los talones hasta los dedos de los pies. Contraiga el suelo pelvico y el core mientras mantiene su pecho levantado. Baje las barras de seguridad que sostienen la plataforma en su lugar y presione la plataforma hasta que sus piernas estén completamente extendidas (pero no bloqueadas) delante de usted.',
      ejecucion:'Baje la plataforma con un movimiento suave hasta que sus rodillas formen un ángulo de 90 grados mientras inhala. Aguante 1 seg. Empuje la plataforma desde los talones de sus pies y vuelva a la posición inicial mientras exhala. Repita el movimiento hasta completar todas las repeticiones y luego vuelva a colocar la barra para asegurarse de que los pasadores de seguridad se bloqueen correctamente una vez que haya terminado.',
      consejos:'Compruebe siempre si ha bloqueado correctamente la máquina después de repeticiones. Si usted es un principiante sea conservador con la carga que utiliza.'
     },
    { 
      id: 3,
      nombre: 'Extensión de piernas', 
      tipo: 'Fuerza',
      imagen: 'https://physiotutors.com/wp-content/uploads/2022/01/Seated-Leg-Extension-featured.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/sentadilla-completa-con-barra-muscle-9533.png',
      informacion: 'Las extensiones de pierna, o "leg extensions" en inglés, son un ejercicio de fuerza que utiliza una máquina de gimnasio para aislar y fortalecer los músculos cuádriceps de la parte frontal del muslo. Este ejercicio se realiza generalmente sentado en una máquina con las piernas extendidas, contra la resistencia de un peso.',
      posicion:'Siéntese en la maquina de extensión de piernas. Seleccione el peso apropiado en la máquina. Coloque sus piernas debajo de la almohadilla con sus pies apuntando ligeramente hacia fuera. La almohadilla debe estar delante de sus tobillos, con sus rodillas a 90º, si no lo está, ajuste la máquina para ello. Contraiga el suelo pelvico y el core mientras mantiene su pecho levantado. Agarre las manillas firmemente.',
      ejecucion:'Con sus cuádriceps, extienda completamente sus rodillas mientras exhala. Aguante 1 segundo. Vuelva a la posición inicial con un movimiento suave, evitando que los pesos en movimiento toquen el resto de la placas.',
      consejos:'Trate de no llegar al final de rango de movimiento en cada repetición.' 
    },
    { 
      id: 4,
      nombre: 'Peso muerto',
      tipo: 'Fuerza',
      imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJLpOrTxQaU0j5x5xz2itT-ru2w738RLDsqw&s',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/peso-muerto-con-barra-muscle-1815%20.png',
      informacion: 'El peso muerto es un ejercicio de levantamiento de pesas que implica levantar una barra cargada desde el suelo hasta la cintura, en un movimiento fluido y controlado. Es un ejercicio fundamental para desarrollar la fuerza del tren inferior, la espalda baja y el core.',
      posicion:'Seleccione los discos apropiados para ponerlos en la barra. Agarre la barra con un agarre prono y con las manos al ancho de los hombros. Separe los pies al ancho de las caderas. Sus rodillas deben estar dobladas a 90 grados y su espalda debe estar paralela al piso. Retraiga sus omoplatos. Contraiga el suelo pélvico y el core mientras mantiene su pecho levantado.',
      ejecucion:'A través de los talones, mueva la barra hacia arriba extendiendo sus caderas y rodillas al mismo tiempo mientras exhala. Regrese a la posición inicial bajando la barra al mismo tiempo que mueve su trasero hacia atrás tanto como pueda manteniendo la barra cerca de sus piernas. Asegúrese de no mover la espalda y de hacer el ejercicio con las caderas y las rodillas.',
      consejos:'Puede usar un agarre alterno para levantar cargas pesadas. Céntrese en apretar la columna todo el tiempo usando sus músculos del core.' 
    },
    { 
      id: 5,
      nombre: 'Curl femoral sentado en máquina',
      tipo: 'Fuerza',
      imagen:'https://i.ytimg.com/vi/QV18QIgoO4w/maxresdefault.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/curl-femoral-sentado-en-maquina-muscle-4617.png',
      informacion: 'La extensión de rodilla es un ejercicio que fortalece los músculos cuádriceps, esenciales para caminar, correr y saltar. Se realiza estirando la pierna, manteniendo la rodilla recta, y luego volviendo a la posición inicia.',
      posicion:'Siéntese en la maquina de flexión de piernas. Seleccione el peso apropiado en la máquina. Coloque sus piernas encima de la almohadilla con sus pies al ancho de las caderas. La almohadilla debe estar debajo de sus tobillos, con sus rodillas casi a 180º, si no lo está, ajuste la máquina para ello. Bloquee el cojín de los muslos justo encima de sus rodillas para asegurarse de que los muslos no se muevan durente el ejercicio. Contraiga el suelo pelvico y el core mientras mantiene su pecho levantado. Agarre las manillas firmemente.',
      ejecucion:'Con sus isquiotibiales, doble las rodillas tanto como pueda mientras exhala. Aguante 1 seg. Vuelva a la posición inicial con un movimiento suave, evitando que los pesos en movimiento toquen el resto de la placas.',
      consejos:'Trate de hacer el ejercicio en el mismo rango de movimiento en todas las repeticiones.' 
    },
    { 
      id: 6,
      nombre: 'front squat',
      tipo: 'Fuerza',
      imagen:'https://mundoentrenamiento.com/wp-content/uploads/2021/10/squat-frontal-scaled.jpeg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/sentadilla-frontal-barra-elevacion-talones-muscle-9936.png',
      informacion:'La sentadilla frontal, o "front squat", es una variante de la sentadilla donde la barra se sostiene en la parte delantera de los hombros, sobre los deltoides anteriores, en lugar de en la espalda. Este ejercicio trabaja los cuádriceps, glúteos, isquiotibiales y pantorrillas, similar a la sentadilla trasera, pero con un mayor énfasis en los cuádriceps y la activación del abdomen y la espalda para mantener la estabilidad.',
      posicion:'Seleccione la cantidad de discos apropiada para ponerlos en la barra. Coja la barra con un agarre prono y colóquela justo encima de los hombros, debajo de la barbilla. Sus manos deben estar ligeramente más anchas que el ancho de los hombros. Levante los codos tanto como pueda. De pie, separe sus pies a la anchura de los hombros.',
      ejecucion:'Doble las rodillas y mueva su trasero hacia atrás, baje las piernas hasta que los muslos queden paralelos al suelo mientras inhala. En un movimiento rápido, regrese a la posición inicial presionando principalmente desde los talones mientras exhala.',
      consejos:'Asegúresee de que sus rodillas estén siempre apuntando hacia las piuntas de los pies. Concéntrese en tener siempre tu peso en toda la planta de los pies. Su cabeza y pecho siempre deben mirar hacia adelante.' 
    },
    { 
      id: 7,
      nombre: 'Hip thrust', 
      tipo: 'Fuerza', 
      imagen: 'https://flex-web-media-prod.storage.googleapis.com/2024/08/hip-thust-workout-2.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/puente-de-caderas-en-banco-muscle-2227.png',
      informacion: 'El hip thrust es un ejercicio de fortalecimiento de los glúteos que consiste en elevar la cadera con peso sobre un banco o una superficie elevada. Se enfoca en la extensión de la cadera en posición supina, utilizando un peso sobre la pelvis para mayor resistencia. Este ejercicio es una excelente alternativa para trabajar los glúteos, fortaleciendo tanto los músculos glúteos como los del core.',
      posicion:'Siéntese en el suelo y coloque un banco plano detrás de su espalda. Seleccione la cantidad adecuada de discos para colocarlos en la barra y coloque una almohadilla en el medio de la barra para hacer el ejercicio de una manera más cómoda. Mueva la barra para colocarla justo encima de sus caderas. Los omóplatos deben descansar en el banco y los pies deben estar separados al ancho de los hombros, justo delante de las caderas. Contraiga el suelo pelvico y el core.',
      ejecucion:'Usando sus glúteos, extienda completamente sus caderas hacia el techo mientras exhala. Vuelva a la posición inicial con un suave movimiento mientras inhala.',
      consejos:'La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio con la forma adecuada.' 
    },
    { 
      id: 8,
      nombre: 'Bulgaras', 
      tipo: 'Fuerza',
      imagen: 'https://www.elespectador.com/resizer/v2/6AR6TT3KIFH7BJ65VC2DWJTDEM.png?auth=269dc96bab5dd9a9a5c18fd081d084617cbc524a4987ea2f0b7108e5154aa7b5&width=910&height=606&smart=true&quality=70',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/zancada-con-la-otra-pierna-elevada-muscle-1132%20.png',
      informacion: 'En el gimnasio, "búlgaras" se refiere a las sentadillas búlgaras, un tipo de sentadilla unilateral donde una pierna está elevada, apoyada en una superficie (como un banco), mientras la otra se flexiona en forma de sentadilla. Este ejercicio trabaja principalmente los cuádriceps, glúteos y los músculos estabilizadores.',
      posicion:'Seleccione la cantidad de discos apropiada para ponerlos en la barra. Debe encontrar una caja a la altura de los muslos y colocarla delante de usted. Coloque la barra sobre los trapecios y agárrela firmemente con las manos. De pie, separe sus pies a la anchura de los hombros y ponga los dedos de los pies ligeramente hacia fuera. Contraiga el suelo pelvico y el core mientras mantiene su pecho levantado.',
      ejecucion:'Coloque toda la planta del pie derecho sobre la caja. Presionando principalmente desde el talón derecho, suba sobre la caja en un movimiento rápido. Baje con un movimiento suave y repita el ejercicio con la otra pierna.',
      consejos:'Asegúrese de que sus rodillas estén siempre apuntando hacia las piuntas de los pies. Concéntrese en tener siempre tu peso en toda la planta de los pies. Su cabeza y pecho siempre deben mirar hacia adelante.' 
    },
    { 
      id: 9,
      nombre: 'Sentadillas sumo', 
      tipo: 'Fuerza',
      imagen: 'https://quierocuidarme.dkv.es/sites/default/files/2024-11/sentadilla-sumo-3.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/sentadilla-sumo-solo-cuerpo-muscle-3890%20.png',
      informacion: 'Las sentadillas sumo son una variación de la sentadilla tradicional donde las piernas se separan más de lo normal y los pies se dirigen hacia afuera. Este ejercicio enfatiza el trabajo de los glúteos y los aductores (músculos internos del muslo), haciéndolo efectivo para fortalecer y tonificar esas áreas.',
      posicion:'De pie, coloque sus pies más anchos que el ancho de los hombros y ponga los dedos de los pies hacia afuera. Contraiga el suelo pélvico y el core mientras mantiene su pecho levantado.',
      ejecucion:'Doble las rodillas y mueva su trasero hacia atrás, bajando las piernas hasta que sus muslos queden paralelos al piso mientras inhala. En un movimiento rápido, regrese a la posición inicial presionando principalmente desde los talones mientras exhala. Durante el descenso, mueva sus manos hacia adelante para una posición más estable.',
      consejos:'Asegúrate de que tus rodillas estén siempre apuntando hacia las piuntas de los pies. Concéntrate en tener siempre tu peso en toda la planta de los pies. Tu cabeza y pecho siempre deben mirar hacia adelante.' 
     }
  ],
  pecho: [
    { id: 10, 
      nombre: 'Press de banca',
      tipo: 'Fuerza',
      imagen:'https://www.myprotein.es/images?url=https://blogscdn.thehut.net/app/uploads/sites/450/2016/09/bench-press_1595337964_1595417256.jpg&auto=avif&width=700&fit=crop',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/press-de-banca-en-maquina-smith-muscle-8982.png',
      informacion:'El press de banca es un ejercicio de entrenamiento de fuerza que se realiza con una barra o mancuernas, acostado en un banco, para trabajar los músculos del pecho, hombros y tríceps. Es un ejercicio compuesto que involucra varios grupos musculares simultáneamente.',
      posicion:'Seleccione la cantidad de discos apropiada para ponerlos en la barra. Túmbese boca arriba en un banco plano, sus ojos deben estar debajo de la barra. Sus pies deben tocar el suelo. Agarre la barra con un agarre prono a una anchura ligeramente más ancha de los hombros. Levante la barra un poco y gire las manos para desenganchar la barra.',
      ejecucion:'Descienda suavemente la barra hacia el pecho mientras inhala Después de 1 seg., empuje la barra de vuelta a la posición de inicio mientras exhala. Repita el movimiento hasta que comprete las repeticiones y después ponga la barra en el rack de nuevo.',
      consejos:'Centrese en empujar la barra con los musculos del pecho y apriete los gluteos cuando lo haga Si usted es un principiante, utilice un ayudante. So no hay ninguno, sea conservador con la carga que utiliza.'
    },
    { id: 11, 
      nombre: 'Apertura con mancuernas', 
      tipo: 'Fuerza',
      imagen:'https://www.ictiva.com/blog/wp-content/uploads/2015/09/foto2_ictiva-1-1.png',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/aperturas-pectoral-con-mancuernas-en-banco-plano-muscle-4934.png',
      informacion:'Las aperturas con mancuernas, también conocidas como "dumbbell fly", son un ejercicio de aislamiento para trabajar los músculos pectorales, especialmente la parte inferior y exterior. Se realiza tumbado en un banco y se bajan lentamente las mancuernas hacia los lados, manteniendo los codos ligeramente flexionados, para luego volver a la posición inicial.',
      posicion:'Seleccione el peso adecuado de las mancuernas. Acuéstese en un banco plano. Si no es así, ajuste el banco para conseguirlo. Mueva los brazos para sostener las mancuernas justo por encima de usted con los codos ligeramente flexionados y las palmas mirandose entre sí. Contraiga su suelo pélvico y core. Asegúrese de que sus pies estén apoyados en el suelo (o en el banco) y su cabeza apoyada en el banco.',
      ejecucion:'Comience a bajar los brazos hacia los lados hasta que estén paralelos al suelo, evitando que los codos se doblen. Exhale durante el descenso. Vuelva a la posición inicial con un fuerte movimiento mientras exhala.',
      consejos:'Mientras hace el ejercicio, mueva solo la articulación del hombro, asegúrese de no mover ninguna otra parte de su cuerpo. Durante la bajada, céntrese en un movimiento lento y controlado.' 
    },
    { id: 12, 
      nombre: 'Press inclinado con mancuernas', 
      tipo: 'Fuerza',
      imagen:'https://mundoentrenamiento.com/wp-content/uploads/2021/08/aperturas-con-mancuernas-768x512.jpeg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/aperturas-de-pectoral-con-mancuernas-en-banco-inclinado-muscle-9827%20.png',
      informacion:'La apertura con mancuernas inclinada (o "vuelos con mancuernas en banco inclinado") es un ejercicio de fuerza que se realiza en un banco inclinado, con mancuernas en cada mano. Trabaja principalmente los músculos pectorales, especialmente la parte superior, y también los músculos del hombro y tríceps. ',
      posicion:'Seleccione el peso adecuado de las mancuernas. Acuéstese en un banco con 30º de inclinación. Si no es así, ajuste el banco para conseguirlo. Mueva los brazos para sostener las mancuernas justo por encima de usted con los codos ligeramente flexionados y las palmas mirandose entre sí. Contraiga su suelo pélvico y núcleo. Asegúrese de que sus pies estén apoyados en el suelo y su cabeza apoyada en el banco.',
      ejecucion:'Comience a bajar los brazos hacia los lados hasta que estén paralelos al suelo, evitando que los codos se doblen. Exhale durante el descenso. Vuelva a la posición inicial con un fuerte movimiento mientras exhala.',
      consejos:'Mientras hace el ejercicio, mueva solo la articulación del hombro, asegúrese de no mover ninguna otra parte de su cuerpo. Durante la bajada, céntrese en un movimiento lento y controlado.' 
    },
    { id: 13, 
      nombre: 'fondos', 
      tipo: 'Fuerza',
      imagen:'https://ignittion.es/wp-content/uploads/2022/08/Fondos-rusos.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/flexiones-de-brazos-muscle-1466%20.png',
      informacion:'Los fondos (también conocidos como flexiones o dips) son un ejercicio de fuerza que trabaja principalmente los tríceps, pero también los hombros, los pectorales y la espalda. Hay diferentes tipos de fondos, como los fondos en barras paralelas, los fondos en un banco o los fondos con los pies elevados.',
      posicion:'En primer lugar es necesario encontrar unas barras paralelas. Agarre las barras y sujete su cuerpo con los brazos rectos. Utilice el agarre más ancho para este tipo de fondos. Mantenga los hombros lejos de las orejas retrayendo las escápulas. Contraiga el suelo pelvico y el core.',
      ejecucion:'Comience a inclinarse hacia adelante doblando los codos hasta que su cuerpo esté alrededor de 30º y sienta el estiramiento en sus pectorales. Inhale durante el descenso. Contrayendo sus tríceps y pectorales, presione la parte superior de su cuerpo hacia la posición inicial mientras exhala. Asegúrate de empujar tu cuerpo hacia arriba y separar las orejas de los hombros durante el ascenso.',
      consejos:'La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio con la forma adecuada.' 
    },
    { id: 14, 
      nombre: 'Flexiones', 
      tipo: 'Fuerza',
      imagen:'https://e00-expansion.uecdn.es/assets/multimedia/imagenes/2022/09/12/16629988462329.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/flexiones-de-brazos-muscle-1466%20.png',
      informacion:'Las flexiones, también conocidas como lagartijas o push-ups, son un ejercicio de peso corporal que fortalece el pecho, los hombros, los tríceps y el core. Requieren un mínimo de equipo y pueden ser realizadas en cualquier lugar.',
      posicion:'Túmbese de cara al suelo y coloque sus manos ligeramente más ancho que los hombros mientras aguanta su torso con los brazos extendidos. Aguante su peso con los dedos de los pies y las manos. Mantenga los hombros lejos de las orejas retrayendo las escápulas. Contraiga el suelo pelvico y el core mientras mantiene su cuerpo recto.',
      ejecucion:'Empiece a bajar doblando los codos hasta que su pecho casi toque el suelo mientras inhala. Empuje su torso hacia la posición inicial apretando el resto del cuerpo mientras exhala. Asegúrese de que sus escápulas siempre están retraídas.',
      consejos:'La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio con la forma adecuada.' 
    },
    { id: 15, 
      nombre: 'Press banca con mancuernas agarre neutro', 
      tipo: 'Fuerza',
      imagen:'https://www.elespectador.com/resizer/v2/GVFQ6KFQFRFNVPMCM4B22N7OSM.jpeg?auth=7cd147725236bc74e64e518d9538c927d9023eadd67adadfa99fb1f074727978&width=920&height=613&smart=true&quality=70',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/press-banca-con-mancuernas-agarre-neutro-muscle-4068.png',
      informacion:'El press de banca con mancuernas de agarre neutro es una variación del press de banca donde las palmas de las manos se enfrentan, en lugar de estar en posición prono o supinado. Este agarre ayuda a aliviar la presión en los hombros y codos durante el ejercicio, ofreciendo una alternativa al agarre tradicional. ',
      posicion:'Seleccione el peso adecuado de las mancuernas. Siéntese en un banco plano y agarre las pesas para colocarlas en sus muslos. Acuéstese en el banco moviendo los brazos para sostener las mancuenras con un agarre neutro justo encima de usted con los codos ligeramente doblados. Retraiga sus omoplatos elevando su pecho hacia arriba.',
      ejecucion:'Baje lentamente las pesas a los lados de su pecho hasta que sus codos estén alrededor de 90º mientras inhala. Las mancuernas siempre deben estar paralelas al suelo. Empuje la barra de vuelta a la posición de inicio mientras exhala.',
      consejos:'Centrese en empujar las mancuernas con los musculos del pecho y apriete los gluteos cuando lo haga Si usted es un principiante, utilice un ayudante. So no hay ninguno, sea conservador con la carga que utiliza. Asegúrese de que sus escápulas siempre están retraídas.' 
    },
    { id: 16, 
      nombre: 'Aperturas en máquina contractor', 
      tipo: 'Fuerza',
      imagen:'https://cdn.play.showheroes.com/part/partimage/542808/s_360/30c9d8ecd0.jpg?endpoint=templatedata&zone_id=2831&type=part&id=542808&ref_url=mygreatness.com',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/aperturas-en-maquina-contractor-muscle-2864.png',
      informacion:'Las aperturas en máquina contractor, también conocidas como "pec fly", son un ejercicio de gimnasio que trabaja los músculos pectorales. Se realizan en una máquina que permite estirar y contraer los pectorales de forma controlada. El ejercicio es excelente para fortalecer y desarrollar el pecho. ',
      posicion:'Siéntese en la máquina y coloque los pies planos en el suelo. Seleccione la resistencia apropiada en la máquina. Ajuste la altura del asiento para que los codos queden alineados con los hombros. Agarre las asas y coloque los antebrazos contra las almohadillas de resistencia mientras se asegura de que sus brazos estén doblados con los codos al nivel de la parte inferior del pecho. Presione la cabeza, la parte superior de la espalda y la cadera contra las almohadillas. Contraiga el suelo pelvico y el core.',
      ejecucion:'Empuje las manillas juntos apretando los músculos pectorales mientras exhala. Sostenga 1 seg. Vuelva a la posición inicial con un suave movimiento mientras inhala. Los pesos en movimiento nodeberían tocar el resto de las placas',
      consejos:'La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio con la forma adecuada.' 
    },
    { id: 17, 
      nombre: 'Aperturas de pectoral Trx', 
      tipo: 'Fuerza',
      imagen:'https://i.blogs.es/42cd9a/trx/650_1200.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/aperturas-pectoral-trx-muscle-2350.png',
      informacion:'Las "Aperturas de pectoral TRX" son un ejercicio que se realiza con un TRX, un sistema de entrenamiento en suspensión, y que se enfoca en trabajar los músculos pectorales, así como los deltoides y otros músculos estabilizadores. Este ejercicio es similar a un vuelo con mancuernas o un press de banca, pero con la ventaja de involucrar al core y mejorar la estabilidad.',
      posicion:'Suspenda su TRX a la altura de la rodilla. Agarre las asas con un agarre neutro y coloque sus piernas juntas detrás de usted. Su posición debe verse como una posición de push up. Mantenga su cuerpo en línea recta y sus brazos completamente extendidos retrayendo los omóplatos. Contraiga el suelo pelvico y el core mientras mantiene su cuerpo recto. Sus brazos deben estar perpendiculares al suelo y sus hombros deben estar justo debajo de las cuerdas del trx.',
      ejecucion:'Comience a bajar abriendo las manos hasta que su pecho esté a la altura de sus manos mientras inhala. Empuje su torso hacia la posición inicial apretando el resto del cuerpo mientras exhala. Asegúrese de que sus escápulas siempre están retraídas y de no doblar los codos.',
      consejos:'La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio con la forma adecuada. No deje que las caderas caigan.' 
    },
    { id: 18, 
      nombre: 'Press pectoral con barra banco inclinado', 
      tipo: 'Fuerza',
      imagen:'https://blogscdn.thehut.net/app/uploads/sites/450/2021/07/shutterstock_68880238opt_hero_1625232204_1625830579_1200x672_acf_cropped.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/press-pectoral-con-barra-banco-inclinado-muscle-3936%20.png',
      informacion:'El press inclinado es un ejercicio de musculación que se realiza con la espalda recostada en un banco inclinado (generalmente a un ángulo de 30-45 grados) y que trabaja principalmente la parte superior del pectoral, los hombros (especialmente la zona anterior) y los tríceps.',
      posicion:'Seleccione la cantidad de discos apropiada para ponerlos en la barra. Acuéstese en un banco inclinado de 30º o 45º, sus ojos deben estar debajo de la barra. Sus pies deben tocar el suelo. Agarre la barra con un agarre prono a una anchura ligeramente más ancha de los hombros. Extienda los codos y levante la barra fuera del rack y sostengala encima de usted bloqueando los brazos.',
      ejecucion:'Descienda suavemente la barra hacia el pecho mientras inhala Después de 1 seg., empuje la barra de vuelta a la posición de inicio mientras exhala. Repita el movimiento hasta que comprete las repeticiones y después ponga la barra en el rack de nuevo.',
      consejos:'Centrese en empujar la barra con los musculos del pecho y apriete los gluteos cuando lo haga Si usted es un principiante, utilice un ayudante. So no hay ninguno, sea conservador con la carga que utiliza.' 
    }
  ],
  espalda: [
    { id: 19, 
      nombre: 'Dominadas', 
      tipo: 'Fuerza', 
      imagen:'https://www.calistenia.net/wp-content/uploads/2016/07/Aumentar-Dominadas-504x336.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/dominadas-muscle-2177%20.png',
      informacion:'Las dominadas, también conocidas como "pull-ups", son un ejercicio de fuerza en el que se trabaja la parte superior del cuerpo, principalmente la espalda y los brazos, colgándose de una barra y elevando el cuerpo hasta que la barbilla pasa por encima. ',
      posicion:'Agarre la barra de dominadas con las manos un poco más anchas que el ancho de los hombros y con las palmas hacia adelante. Sus codos deben estar completamente extendidos y sus hombros relajados.',
      ejecucion:'Retraiga sus omoplatos elevando su pecho hacia arriba. Contrayendo los músculos de su espalda, tire de su cuerpo hacia arriba hasta que su barbilla sobrepase la barra mientras exhala. Vuelva a la posición inicial con un suave movimiento mientras inhala.',
      consejos:'La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio con la forma adecuada. Asegúrese de que sus hombros están lejos de sus orejas cuando realice el ascenso a la barra.'
    },
    { id: 20, 
      nombre: 'Remo con barra', 
      tipo: 'Fuerza',
      imagen:'https://fitgeneration.es/wp-content/uploads/2023/08/1109-head-supported-barbell-bentover-row-1024x567.webp',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/remo-con-barra-de-pie-muscle-6421%20.png',
      informacion:'El remo con barra es un ejercicio de fuerza que fortalece la espalda, los hombros y los brazos. Se realiza con una barra de pesas, agarrándola con ambas manos y jalándola hacia el abdomen. Este ejercicio trabaja los músculos de la parte superior de la espalda, los hombros, los brazos y el core. ',
      posicion:'Seleccione la cantidad de discos apropiada para ponerlos en la barra. Sostenga una barra al nivel de la cadera con un agarre prono y con las manos al ancho de los hombros. Separe los pies al ancho de las caderas. Retraiga sus omoplatos. Manteniendo el arco natural de su espalda, inclínese hacia adelante hasta que su torso quede paralelo al suelo. Puede doblar ligeramente las rodillas. Los brazos deben estar perpendiculares al suelo.',
      ejecucion:'Tire de la barra hacia su torso retrayendo las escápulas mientras exhala hasta que toque los abdominales. Vuelva a la posición inicial con un suave movimiento.',
      consejos:'Mientras hace el ejercicio, mueva solo los brazos, asegúrese de no mover ninguna otra parte de su cuerpo. La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio con la forma adecuada.' 
    },
    { id: 21, 
      nombre: 'Remo alto en máquina hammer', 
      tipo: 'Fuerza',
      imagen:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPS9KfUehO6MlvbsrYlt57tOJpySJ5mthNYI2kt9sEMKvJBLUANomeyxovhCD5Jb-yWhk&usqp=CAU',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/remo-alto-maquina-sentado-muscle-7932%20.png',
      informacion:'El Remo Alto en máquina Hammer es un ejercicio de gimnasio que trabaja principalmente los músculos de la espalda alta, incluyendo los deltoides posteriores, los trapecios y los romboides. En este ejercicio, se utilizan manijas separadas en una máquina Hammer Strength, que permiten movimientos divergentes y convergentes independientes para un desarrollo de fuerza más completo.',
      posicion:'Sientese en la máquina hammer. Coloque las rodillas debajo de las almohadillas y desde esta posición debe alcanzar los mangos, si no, ajuste la máquina para poder llegar. Seleccione el peso apropiado en la máquina. Agarre las manillas con un agarre prono, sus brazos deben estar completamente extendidos, si no lo están, ajuste la máquina para que lo estén. Contraiga el suelo pelvico y el core mientras mantiene su pecho levantado.',
      ejecucion:'Tire de las manijas hacia su torso, retrayendo sus omóplatos mientras exhala. Vuelva a la posición inicial con un movimiento suave mientras inhala, evitando que los pesos en movimiento toquen el resto de la placas.',
      consejos:'La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio con la forma adecuada.' 
    },
    { id: 22, 
      nombre: 'Pullover con cable-polea de pie', 
      tipo: 'Fuerza',
      imagen:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6n7z8_ZDdHFINX-YT2duriuDSNKl7nUO6_A&s',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/pullover-con-cable-polea-de-pie--muscle-1601%20.png',
      informacion:'El pullover con cable-polea de pie es un ejercicio de entrenamiento de espalda y pectorales que se realiza de pie, utilizando una polea y un cable para generar la resistencia. Consiste en la extensión y flexión de hombros, trabajando la musculatura dorsal, pectoral y, en menor medida, los tríceps. ',
      posicion:'Seleccione la resistencia apropiada en la máquina. Párese derecho con los pies anchura de los hombros. Debe haber una barra de polea que se adjunta a una polea alta. Agárrela al ancho de los hombros con un agarre pronado y con los codos ligeramente flexionados. Sus manos deben estar ligeramente por encima de la cabeza. Doble ligeramente la cintura manteniendo la curva de la columna vertebral. Dobla ligeramente las rodillas. Contraiga el suelo pelvico y el core.',
      ejecucion:'Retrayendo sus escápulas, tire hacia abajo del cable hasta que la barra toque sus muslos mientras exhala. Asegúrese de que sólo mueve los hombros. Vuelva a la posición inicial con un suave movimiento mientras inhala. Los pesos en movimiento nodeberían tocar el resto de las placas.',
      consejos:'La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio con la forma adecuada.' 
    },
    { id: 23, 
      nombre: 'Remo a una mano', 
      tipo: 'Fuerza',
      imagen:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ9Nb7cYW4ZafHVrnI5sYPw1PMAJu5x-yjzg&s',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/kettlebell-remo-una-mano-muscle-2792.png',
      informacion:'El remo a una mano es un ejercicio que trabaja los músculos de la espalda y el brazo, típicamente realizado con una mancuerna. Es una variación del remo tradicional que se enfoca en un solo brazo a la vez, lo que ayuda a fortalecer y equilibrar la musculatura dorsal.',
      posicion:'Seleccione el peso adecuado de las kettlebell o de una mancuerna. Dé un paso adelante con la pierna izquierda y agarre la kettlebell o la mancuerna con la mano derecha. Su pierna derecha debe estar detrás de usted con la rodilla extendida. Manteniendo el arco natural de su espalda, inclínese hacia adelante hasta que la columna vertebral siga la misma dirección que la pierna posterior. Puede doblar ligeramente la rodilla izquierda. No arquee la columna vertebral..',
      ejecucion:'Retrayendo el omóplato derecho, levante la kettlebell o la mancuerna hacia el lado de su pecho mientras exhala. Vuelva a la posición inicial con un suave movimiento mientras inhala. Repita el movimiento la cantidad especificada de repeticiones y luego cambie de lado y repita con el otro brazo. Mientras hace el ejercicio, mueva sólo el brazo, asegúrese de no mover ninguna otra parte de su cuerpo.',
      consejos:'La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio de la forma adecuada. Asegúrese de hacer todas las repeticiones en todo el rango de movimiento del ejercicio.' 
    },
    { id: 24, 
      nombre: 'Pullover con mancuerna en banco plano', 
      tipo: 'Fuerza',
      imagen:'https://mundoentrenamiento.com/wp-content/uploads/2021/07/pull-over-con-mancuerna.jpeg',
      musculo:'',
      informacion:'El pullover con mancuernas es un ejercicio de levantamiento de pesas que trabaja los pectorales y los dorsales. Se realiza tumbado en un banco plano con una mancuerna, llevando el peso por encima del pecho y luego bajándolo detrás de la cabeza. ',
      posicion:'Seleccione el peso adecuado de la mancuerna. Acuéstese en un banco plano y levante la mancuerna con ambas manos, justo por encima de usted, extendiendo los brazos para que estén perpendiculares al suelo. La mancuerna debe descansar sobre la palma de sus manos y estas deben estar orientadas hacia el techo. Contraiga el suelo pelvico y el core. Coloque los pies planos sobre el banco.',
      ejecucion:'Baje lentamente la mancuerna detrás de la cabeza con los brazos bloqueados mientras inhala. Regrese a la posición inicial en un movimiento fuerte mientras exhala.',
      consejos:'Mientras hace el ejercicio, mueva solo la articulación de los hombros, asegúrese de no mover ninguna otra parte de su cuerpo.' 
    },
    { id: 25, 
      nombre: 'Remo en punta con barra t', 
      tipo: 'Fuerza',
      imagen:'https://www.zonawod.com/wp-content/uploads/remo-en-barra-t.jpeg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/remo-con-agarre-cerrado-sentado-en-maquina-muscle-1034.png',
      informacion:'El Remo en Punta con Barra T es un ejercicio de musculación que trabaja principalmente los músculos de la espalda, especialmente los dorsales y los deltoides posteriores. Es una variación del remo inclinado que se realiza con la barra T apoyada en un extremo, lo que permite un mayor aislamiento de los músculos de la espalda.',
      posicion:'Seleccione la cantidad de discos apropiada para ponerlos en la barra del remo en T. Agarre los mangos de la barra y levantela al nivel de la cadera con un agarre prono y con las manos al ancho de los hombros. Separe los pies al ancho de las caderas. Retraiga sus omoplatos. Manteniendo el arco natural de su espalda, inclínese hacia adelante hasta que su torso quede paralelo al suelo. Los brazos deben estar perpendiculares al suelo.',
      ejecucion:'Tire de las manillas hacia su torso retrayendo las escápulas mientras exhala hasta que toque los abdominales. Vuelva a la posición inicial con un suave movimiento.',
      consejos:'Mientras hace el ejercicio, mueva solo los brazos, asegúrese de no mover ninguna otra parte de su cuerpo. La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio con la forma adecuada.' 
    },
    { id: 26, 
      nombre: 'Remo con agarre cerrado en máquina', 
      tipo: 'Fuerza',
      imagen:'https://fisiosesto.com/wp-content/uploads/2020/02/1826a3_07d418316b4f4bbb8b8fcefc41436b2a-mv2.png',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/remo-con-agarre-cerrado-sentado-en-maquina-muscle-1034.png',
      informacion:'El remo con agarre cerrado en máquina es un ejercicio de espalda que se realiza en una máquina de remo con un agarre cerrado (manos juntas o muy cerca). Este agarre enfatiza el trabajo en los músculos del dorsal de manera global y concentrada.',
      posicion:'Sientese en la máquina de remo. Las manillas deberían estar al nivel de su pecho, si no es así, ajuste la máquina para que lo sea. Seleccione el peso apropiado en la máquina. Agarre las manillas con un agarre prono, sus brazos deben estar completamente extendidos, si no lo están, ajuste la máquina para que lo estén. Contraiga el suelo pelvico y el core mientras mantiene su pecho levantado.',
      ejecucion:'Tire de las manijas hacia su torso, retrayendo sus omóplatos mientras exhala. Vuelva a la posición inicial con un movimiento suave mientras inhala, evitando que los pesos en movimiento toquen el resto de la placas.',
      consejos:'La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio con la forma adecuada.' 
    },
    { id: 27, 
      nombre: 'Dominadas lastradas', 
      tipo: 'Fuerza',
      imagen:'https://cambiandoeljuego.com/wp-content/uploads/2018/09/dominadas-con-lastre.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/dominadas-muscle-2177%20.png',
      informacion:'Las dominadas lastradas, también conocidas como dominadas con peso adicional, son una variación de la dominada estándar que aumenta la resistencia y el desafío al agregar peso a tu cuerpo durante el ejercicio. Esto ayuda a fortalecer los músculos de la espalda, hombros y brazos, así como los músculos del core, que ayudan a estabilizar el cuerpo durante el movimiento. ',
      posicion:'Seleccione el peso apropiado para poner en una cadena y colóquela alrededor de su cintura. Agarre la barra de dominadas con las manos un poco más anchas que el ancho de los hombros y con las palmas hacia adelante. Sus codos deben estar completamente extendidos y sus hombros relajados.',
      ejecucion:'Retraiga sus omoplatos elevando su pecho hacia arriba. Contrayendo los músculos de su espalda, tire de su cuerpo hacia arriba hasta que su barbilla sobrepase la barra mientras exhala. Vuelva a la posición inicial con un suave movimiento mientras inhala.',
      consejos:'La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio con la forma adecuada. Asegúrese de que sus hombros están lejos de sus orejas cuando realice el ascenso a la barra' 
    }
  ],
  hombros: [
    { id: 28, 
      nombre: 'Press militar de hombro sentado con barra', 
      tipo: 'Fuerza',
      imagen:'https://e00-marca.uecdn.es/assets/multimedia/imagenes/2024/06/08/17178706737363.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/press-frontal-de-hombro-sentado-con-barra-muscle-5820%20.png',
      informacion:'El press militar de hombro sentado con barra es una variación del press de hombros donde la barra se empuja hacia arriba desde una posición inicial en el pecho, mientras estás sentado en una silla. Este ejercicio es muy efectivo para fortalecer los músculos del hombro, especialmente los deltoides anterior y medial, así como los tríceps, la parte superior del pecho y los trapecios. ',
      posicion:'Siéntese en un banco plano y coloque los pies planos en el suelo. Seleccione la cantidad de discos apropiada para ponerlos en la barra. Coja la barra con un agarre prono y colóquela justo encima de los hombros, debajo de la barbilla. Sus manos deben estar ligeramente más anchas que el ancho de los hombros. Contraiga el suelo pelvico y el core mientras mantiene su pecho levantado.',
      ejecucion:'Extienda los brazos para empujar la barra hacia arriba hasta que los codos estén extendidos pero no bloqueados. Baje lentamente el peso hasta que sus manos estén justo por encima de los hombros. Asegúrese de no arquear la espalda cuando realice el ejercicio.',
      consejos:'La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio con la forma adecuada.' 
    },
    { id: 29, 
      nombre: 'Press Arnold', 
      tipo: 'Fuerza',
      imagen:'https://vitalitica.com/wp-content/uploads/2024/07/press-arnold-1.png',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/press-arnold-de-pie-muscle-2454.png',
      informacion:'El Press Arnold es un ejercicio de levantamiento de pesas que fortalece los hombros y los brazos. Es una variante del press de hombros que incluye un movimiento de rotación de muñecas que involucra a las tres cabezas del deltoides. El ejercicio fue popularizado por Arnold Schwarzenegger y se conoce por su efectividad para desarrollar fuerza y masa muscular en los hombros. ',
      posicion:'Seleccione el peso adecuado de las mancuernas. Coja las mancuernas a los lados de los hombros mientras mantiene los codos doblados y en línea con su torso. Las manos deben estar ligeramente más separadas que el ancho de los hombros. Presione la cabeza, la parte superior de la espalda y la cadera contra las almohadillas. Contraiga el suelo pelvico y el core mientras mantiene su pecho levantado.',
      ejecucion:'Extienda los brazos para empujar las mancuernas hacia arriba hasta que los codos estén extendidos pero no bloqueados. Utilice un agarre prono. Baje lentamente el peso hasta que sus manos estén justo por encima de los hombros. Mantenga una tensión constante en los hombros. Una vez que las pesas estén al lado de los hombros, muévalas para colocarlas juntas y cambie el agarre de pronadas a supinas. Regrese a la posición inicial y repita el movimiento la cantidad especificada de repeticiones.',
      consejos:'La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio con la forma adecuada.' 
    },
    { id: 30, 
      nombre: 'Elevación frontal de hombros con mancuernas de pie', 
      tipo: 'Fuerza',
      imagen:'https://blogscdn.thehut.net/wp-content/uploads/sites/450/2019/03/05110352/creatina-alcalina_1200x672_acf_cropped.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/elevacion-frontal-de-hombros-con-mancuernas-de-pie-muscle-7890%20.png',
      informacion:'La elevación frontal de hombros con mancuernas de pie es un ejercicio que trabaja principalmente el deltoides anterior (parte frontal del hombro). Se realiza de pie, con las mancuernas sujetas frente a los muslos, y se levantan hacia adelante hasta la altura de los ojos, manteniendo una ligera flexión en los codos. ',
      posicion:'Seleccione el peso adecuado de las mancuernas. Párese derecho con una mancuerna en cada mano delante de cada lado de sus caderas y flexione ligeramente los codos. Deberia utilizar un agarre prono. Contraiga el suelo pelvico y el core mientras mantiene su pecho levantado.',
      ejecucion:'Levante las mancuernas hacia delante hasta que sus brazos estén paralelos al suelo mientras exhala. Vuelva a la posición inicial con un suave movimiento mientras inhala.',
      consejos:'Mientras hace el ejercicio, mueva solo los brazos, asegúrese de no mover ninguna otra parte de su cuerpo. La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio con la forma adecuada.' 
    },
    { id: 31, 
      nombre: 'Aperturas con mancuernas inclinado adelante', 
      tipo: 'Fuerza',
      imagen:'https://mejorconsalud.as.com/wp-content/uploads/2022/07/ejercicio-elevacion-lateral.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/press-arnold-de-pie-muscle-2454.png',
      informacion:'Las elevaciones laterales son un ejercicio clásico de hombros y un movimiento bastante sencillo, según el instructor de Peloton , Rad Lopez . Te colocas de pie con los brazos a los costados y los elevas lateralmente (es decir, hacia los lados) hasta que estén aproximadamente a la altura de los hombros.',
      posicion:'Seleccione el peso adecuado de las mancuernas. Párese derecho con una mancuerna en cada mano a cada lado de sus caderas. Deberia utilizar un agarre neutro Manteniendo el arco natural de su espalda, inclínese hacia adelante hasta que su torso quede paralelo al suelo. Los brazos deben estar perpendiculares al suelo y las palmas de las manos deben estar una frente a la otra. Retraiga sus omoplatos.',
      ejecucion:'Sin mover ninguna otra parte del cuerpo, levante las mancuernas hasta que los brazos estén paralelos al suelo mientras exhala. Vuelva a la posición inicial con un movimiento suave mientras inhala.',
      consejos:'Mientras hace el ejercicio, mueva solo los brazos, asegúrese de no mover ninguna otra parte de su cuerpo. La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio con la forma adecuada.' 
    },
    { id: 32, 
      nombre: 'Elevación lateral con mancuernas sentado en banco', 
      tipo: 'Fuerza',
      imagen:'https://templodelfitness.com/wp-content/uploads/2024/04/ELEVACIONES-LATERALES-SENTADO.jpeg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/press-arnold-de-pie-muscle-2454.png',
      informacion:'La elevación lateral con mancuernas sentado en banco es un ejercicio de aislamiento que trabaja principalmente los deltoides laterales (los músculos de la parte lateral de los hombros). Se realiza sentado en un banco y levantando las mancuernas hacia los lados, manteniendo los brazos ligeramente flexionados. ',
      posicion:'Seleccione el peso adecuado de las mancuernas. Siéntese en un banco con una mancuerna en cada mano a cada lado de sus caderas. Deberia utilizar un agarre neutro. Retraiga sus omoplatos.',
      ejecucion:'Sin doblar los codos, levante las mancuernas hasta que los brazos estén paralelos al suelo mientras exhala. Vuelva a la posición inicial con un movimiento suave mientras inhala. Durante el movimiento, mueva las pesas ligeramente delante de usted.',
      consejos:'Mientras hace el ejercicio, mueva solo los brazos, asegúrese de no mover ninguna otra parte de su cuerpo. La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio con la forma adecuada.' 
    },
    { id: 33, 
      nombre: 'Elevación frontal de hombros con cable-polea', 
      tipo: 'Fuerza',
      imagen:'https://i.ytimg.com/vi/ORWfWQ6U_Yw/maxresdefault.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/press-arnold-de-pie-muscle-2454.png',
      informacion:'La elevación frontal de hombros con cable-polea de pie es un ejercicio efectivo para fortalecer los músculos deltoides anteriores. Para realizarlo, se debe ajustar la polea a una altura adecuada, agarrar el cable con las manos, mantener el torso recto y levantar los brazos hacia adelante, flexionando los codos ligeramente. ',
      posicion:'Colóquese de pie al lado de una polea. Debe haber un cable con un mango que esté enganchado a una polea al nivel más bajo. Agarre el mango con la mano izquierda y con el brazo completamente extendido apuntando la polea. La pila de pesas debe estar a su lado izquierdo. Contraiga el suelo pelvico y el core mientras mantiene su pecho levantado.',
      ejecucion:'En un movimiento fuerte, tire el cable hacia el lado derecho y el techo hasta que el brazo quede paralelo al suelo mientras exhala. Vuelva a la posición inicial con un movimiento suave, evitando que los pesos en movimiento toquen el resto de la placas. Repita el movimiento la cantidad especificada de repeticiones y luego cambie de lado.',
      consejos:'Asegúrese de que sólo mueve los brazos. La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio con la forma adecuada.' 
    },
    { id: 34, 
      nombre: 'Elevación frontal con barra en banco inclinado',
      tipo: 'Fuerza',
      imagen:'https://i.ytimg.com/vi/bmV3ykvdmSg/maxresdefault.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/press-frontal-de-hombro-sentado-con-barra-muscle-5820%20.png',
      informacion:'La elevación frontal con barra en banco inclinado es un ejercicio de entrenamiento de fuerza que trabaja principalmente los músculos del hombro (deltoides anterior) y, en menor medida, los músculos del pecho y el tríceps. Se realiza acostado en un banco inclinado, agarrando una barra y elevándola hacia arriba hasta que los brazos estén perpendiculares al cuerpo, luego se baja la barra de forma controlada. ',
      posicion:'Seleccione la cantidad de discos apropiada para ponerlos en la barra. Acuéstese en un banco inclinado de 30º o 45º. Sus pies deben tocar el suelo. Agarre la barra con un agarre prono a la anchura de los hombros. Extiende los codos y coloca la barra sobre tus muslos.',
      ejecucion:'Levante la barra hasta que los brazos estén perpendiculares al suelo mientras exhala. Vuelva a la posición inicial con un suave movimiento mientras inhala.',
      consejos:'Mientras hace el ejercicio, mueva solo los brazos, asegúrese de no mover ninguna otra parte de su cuerpo. La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio con la forma adecuada.' 
    },
    { id: 35, 
      nombre: 'Elevación lateral en máquina sentado', 
      tipo: 'Fuerza',
      imagen:'https://i.ytimg.com/vi/6lqgKCMNeIg/maxresdefault.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/press-arnold-de-pie-muscle-2454.png',
      informacion:'La elevación lateral en máquina sentado es una forma de ejercicio de aislamiento que trabaja los hombros, específicamente los deltoides laterales, con el objetivo de fortalecer y desarrollar estos músculos. Al realizar este ejercicio sentado, se minimiza el uso de otros músculos para la ejecución, lo que permite un mayor enfoque en los hombros.',
      posicion:'Siéntese en la máquina y coloque los pies planos en el suelo. Seleccione la resistencia apropiada en la máquina. Ajuste la altura del asiento de modo que las manijas estén alineadas con o por encima de la altura de los codos. Agarre las asas de modo que sus codos queden alrededor de 90º. Contraiga el suelo pelvico y el core mientras mantiene tu pecho levantado.',
      ejecucion:'Levante las asas hasta que sus brazos estén paralelos al suelo mientras exhala. Mientras hace el ejercicio, mueva solo los brazos, asegúrese de no mover ninguna otra parte de su cuerpo. Vuelva a la posición inicial con un suave movimiento mientras inhala.',
      consejos:'La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio con la forma adecuada.' 
    },
    { id: 36, 
      nombre: 'Elevacion lateral de hombros con mancuernas', 
      tipo: 'Fuerza',
      imagen:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjZIdpP_iR2eYyrwmj-gsWbGovH2d8XL2huA&s',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/elevacion-lateral-de-hombros-con-mancuernas-muscle-6479%20.png',
      informacion:'Las elevaciones laterales de hombros con mancuernas son un ejercicio de aislamiento que se enfoca en fortalecer el músculo deltoides lateral (la parte lateral de los hombros). Consiste en levantar las mancuernas con los brazos extendidos hacia los lados, desde la altura de las caderas hasta la altura de los hombros, manteniendo la espalda recta y los codos ligeramente flexionados. ',
      posicion:'Seleccione el peso adecuado de las mancuernas. Párese derecho con una mancuerna en cada mano a cada lado de sus caderas y flexione ligeramente los codos. Deberia utilizar un agarre neutro. Contraiga el suelo pelvico y el core mientras mantiene su pecho levantado.',
      ejecucion:'Levante las mancuernas a su lado hasta que sus brazos estén paralelos al suelo mientras exhala. Vuelva a la posición inicial con un suave movimiento mientras inhala. Mientras hace el ejercicio, mueva solo los brazos, asegúrese de no mover ninguna otra parte de su cuerpo.',
      consejos:'La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio con la forma adecuada.' 
    }
    
  ],
  brazos: [
    { id: 37, 
      nombre: 'Extension de triceps a dos manos con mancuerna sentado', 
      tipo: 'Fuerza',
      imagen:'https://i.ytimg.com/vi/cQuRvGCk82Q/maxresdefault.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/extension-excentrica-triceps-con-mancuerna-muscle-6691.png',
      informacion:'La extensión de tríceps a dos manos con mancuerna sentado es un ejercicio que trabaja los músculos tríceps, que se encuentran en la parte posterior del brazo. Al estar sentado, la postura se estabiliza, facilitando la ejecución correcta del movimiento, según Muy Personal. ',
      posicion:'Seleccione el peso adecuado de la mancuerna. Siéntese en un banco con respaldo y levante la mancuerna con ambas manos justo encima de usted extendiendo los brazos. Coloque su espalda contra la almohadilla del banco. La mancuerna debe descansar sobre la palma de sus manos y estas deben estar orientadas hacia el techo. Contraiga el suelo pelvico y el core mientras mantiene su pecho levantado.',
      ejecucion:'Baje lentamente la mancuerna justo detrás de usted doblando su brazos mientras inhala. Regrese a la posición inicial en un movimiento fuerte mientras exhala.',
      consejos:'Mientras hace el ejercicio, mueva solo la articulación del codo, asegúrese de no mover ninguna otra parte de su cuerpo.' 
    },
    { id: 38, 
      nombre: 'Extensión de tríceps excéntrico', 
      tipo: 'Fuerza',
      imagen:'https://i.ytimg.com/vi/qRopIJMHPPM/maxresdefault.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/extension-excentrica-triceps-con-mancuerna-muscle-6691.png',
      informacion:'La extensión de tríceps excéntrico es una variación del ejercicio estándar que se enfoca en la fase de elongación del tríceps, donde el músculo se alarga bajo tensión. Se trata de una técnica para fortalecer los tríceps, especialmente la cabeza larga, mediante un movimiento controlado de bajada de la pesa. ',
      posicion:'Túmbese boca arriba con los pies apoyados en el suelo. Sus rodillas deben estar a 90º Seleccione el peso adecuado de la mancuerna. Agarre la mancuerna con la mano derecha. Ayudado por su mano izquierda, extienda completamente el brazo para que quede perpendicular al piso. Contraiga el suelo pelvico y el core.',
      ejecucion:'Comience a bajar la pesa solo moviendo el antebrazo hasta que la pesa casi toque su oreja derecha. Regrese a la posición inicial en un movimiento suave ayudado por su mano izquierda. Repita el movimiento la cantidad especificada de repeticiones y luego cambie de lado y repita con el otro brazo.',
      consejos:'Mantenga el codo hacia adentro cuando realice el ejercicio. Mientras hace el ejercicio, mueva solo la articulación de los codos, asegúrese de no mover ninguna otra parte de su cuerpo.' 
    },
    { id: 39, 
      nombre: 'Fondos en paralelas', 
      tipo: 'Fuerza',
      imagen:'https://i0.wp.com/streetliftingacademy.com/wp-content/uploads/2023/04/fondos-en-paralelas-para-pecho.jpg?fit=819%2C1024&ssl=1',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/fondos-en-paralelas-muscle-2936.png',
      informacion:'Los "fondos en paralelas" (o "dips") son un ejercicio de fuerza que se realiza con el peso corporal, utilizando barras paralelas. Son un excelente ejercicio para trabajar los músculos del pecho, tríceps y hombros. ',
      posicion:'En primer lugar es necesario encontrar unas barras paralelas. Agarre las barras y sujete su cuerpo con los brazos rectos. Utilice el agarre más ancho para este tipo de fondos. Mantenga los hombros lejos de las orejas retrayendo las escápulas. Contraiga el suelo pelvico y el core.',
      ejecucion:'Comience a inclinarse hacia adelante doblando los codos hasta que su cuerpo esté alrededor de 30º y sienta el estiramiento en sus pectorales. Inhale durante el descenso. Contrayendo sus tríceps y pectorales, presione la parte superior de su cuerpo hacia la posición inicial mientras exhala. Asegúrate de empujar tu cuerpo hacia arriba y separar las orejas de los hombros durante el ascenso.',
      consejos:'La clave del ejercicio es la calidad sobre la cantidad. El truco es realizar el ejercicio con la forma adecuada.' 
    },
    { id: 40, 
      nombre: 'Extensión de triceps con barra z en banco plano', 
      tipo: 'Fuerza',
      imagen:'https://www.blog.kiffemybody.com/wp-content/uploads/2018/08/PRESS-FRANCES-TRICEPS-KIFFEMYBODY.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/extension-triceps-banda-elastica-roller-foam-muscle-3662.png',
      informacion:'La extensión de tríceps con barra Z en banco plano es un ejercicio de aislamiento enfocado en trabajar los tríceps braquiales, especialmente la cabeza larga del tríceps. Se realiza acostado sobre un banco plano, usando una barra Z (o barra EZ), que tiene una forma ondulada que permite un agarre más cómodo para las muñecas en comparación con una barra recta.',
      posicion:'Seleccione el peso adecuado en una barra EZ. Agarre la barra con un agarre prono un poco más estrecho que el ancho de los hombros y acuéstese en un banco plano. Extienda completamente los brazos para que queden perpendiculares al piso. Contraiga el suelo pelvico y el core.',
      ejecucion:'Comience a bajar la barra solo moviendo los antebrazos hasta que la barra casi toque su frente mientras inhala. Regrese a la posición inicial en un movimiento fuerte extendiendo los brazos mientras exhala.',
      consejos:'Mientras hace el ejercicio, mueva solo la articulación de los codos, asegúrese de no mover ninguna otra parte de su cuerpo.' 
    },
    { id: 41, 
      nombre: 'Curl de biceps alterno con mancuernas tipo martillo', 
      tipo: 'Fuerza',
      imagen:'https://i.blogs.es/3efd0f/istock-1083004092/840_560.jpeg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/curl-de-biceps-alterno-con-mancuernas-de-pie-agarre-tipo-martillo-muscle-4358.png',
      informacion:'El curl de bíceps alterno con mancuernas de pie con agarre tipo martillo es un ejercicio muy eficaz para trabajar los bíceps braquiales y, de forma especial, el braquial anterior y el braquiorradial (antebrazo).',
      posicion:'Seleccione el peso adecuado de las mancuernas. Póngase de pie, con la columna vertebral recta. Coja una mancuerna o una mancuerna a cada mano a cada lado de sus caderas si lo encuentra fácil. Utilice un agarre neutro. Mantenga la columna recta.',
      ejecucion:'Contrayendo el bíceps, doble el codo totalmente manteniendo el agarre mientras exhala. Vuelva a la posición inicial con un suave movimiento mientras inhala y alterne con el otro brazo.',
      consejos:'Mientras hace el ejercicio, mueva sólo la articulación del codo, asegúrese de no mover ninguna otra parte de su cuerpo.' 
    },
    { id: 42, 
      nombre: 'Curl de biceps alterno con mancuernas en banco inclinado', 
      tipo: 'Fuerza',
      imagen:'https://i.ytimg.com/vi/0XVZInuV6mY/maxresdefault.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/curl-biceps-alterno-con-mancuernas-banco-inclinado-muscle-6032.png',
      informacion:'El curl de bíceps alterno con mancuernas en banco inclinado es una variante avanzada del curl que pone énfasis adicional en la cabeza larga del bíceps, debido al mayor estiramiento al inicio del movimiento.',
      posicion:'Seleccione el peso adecuado de las mancuernas. Siéntese en un banco inclinado con respaldo con una pesa en cada mano a cada lado de las caderas. Debe utilizar un agarre neutral. Sus brazos deben estar perpendiculares al suelo. Presione la cabeza, la parte superior de la espalda y la cadera contra el banco. Contraiga el suelo pelvico y el core.',
      ejecucion:'Contrayendo los bíceps, doble el codo totalmente supinando la mano mientras exhala. Vuelva a la posición inicial con un suave movimiento mientras inhala y alterne con el otro brazo.',
      consejos:'Mientras hace el ejercicio, mueva solo la articulación del codo, asegúrese de no mover ninguna otra parte de su cuerpo.'
    },
    { id: 43, 
      nombre: 'Curl de biceps excéntrico con mancuerna apoyo en el muslo', 
      tipo: 'Fuerza',
      imagen:'https://bulevip.com/blog/wp-content/uploads/2014/05/curl-concentrado-biceps.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/curl-de-biceps-con-mancuerna-apoyo-en-el-muslo-muscle-7598.png',
      informacion:'El curl de bíceps excéntrico con mancuerna apoyado en el muslo es una variante de aislamiento enfocada principalmente en la fase excéntrica (descenso controlado del peso), lo que genera mayor tensión mecánica y puede favorecer el crecimiento y fortalecimiento muscular.',
      posicion:'Seleccione el peso adecuado de la mancuerna. Siéntese en un banco, agarre la mancuerna con la mano derecha y coloque el codo contra la parte interna de su muslo. Su brazo debe estar recto y perpendicular al suelo.',
      ejecucion:'Doble completamente el codo con la ayuda de su otra mano. Extienda el codo lentamente quitando la mano de ayuda. Repita el movimiento la cantidad especificada de repeticiones y luego cambie de lado y repita con el otro brazo.',
      consejos:'Mientras hace el ejercicio, mueva solo la articulación del codo, asegúrese de no mover ninguna otra parte de su cuerpo.'
    },
    
    { id: 44, 
      nombre: 'Curl de biceps con giro supinación y pronación o Zottman', 
      tipo: 'Fuerza',
      imagen:'https://i.pinimg.com/736x/84/46/a9/8446a9dc0efde034fff7a5257cf8f1d8.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/curl-de-biceps-con-mancuerna-apoyo-en-el-muslo-muscle-7598.png',
      informacion:'Los curls Zottman son una forma efectiva de trabajar ambas cabezas del bíceps, así como los antebrazos y la fuerza de agarre. El uso del agarre en pronación y supinación permite que los antebrazos se expongan a una mayor carga que con cada agarre por separado.',
      posicion:'Seleccione el peso adecuado de las mancuernas. Colóquese de pie con una mancuerna en cada mano a cada lado de sus caderas. Deberia utilizar un agarre neutro Contraiga el suelo pelvico y el core mientras mantiene su pecho levantado.',
      ejecucion:'Contrayendo los bíceps, doble los codos totalmente supinando las manos mientras exhala. Prone sus manos y luego regrese a la posición inicial con un movimiento suave mientras inhala.',
      consejos:'Mientras hace el ejercicio, mueva solo la articulación del codo, asegúrese de no mover ninguna otra parte de su cuerpo.'
    },

    { id: 45, 
      nombre: 'Curl de biceps con giro en maquina', 
      tipo: 'Fuerza',
      imagen:'https://i.ytimg.com/vi/cgyCmCHC2zo/maxresdefault.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/curl-de-biceps-con-giro-en-maquina-muscle-2217.png',
      informacion:'El curl de bíceps con giro en máquina es una variante del curl de bíceps que se realiza utilizando una máquina de entrenamiento específica. En esta variante, el usuario, al realizar la flexión de codo para levantar la pesa, también gira la palma de la mano hacia abajo durante el movimiento. Esto aumenta la tensión sobre el bíceps y puede ayudar a fortalecer aún más el músculo.',
      posicion:'Seleccione el peso apropiado en la máquina curl predicador. Agarre las manijas con un agarre neutral y siéntese en el banco. El pecho y la parte superior de los brazos deben colocarse contra las almohadillas. Sostenga las manijas frente a usted con los codos extendidos. Contraiga el suelo pelvico y el core.',
      ejecucion:'Contrayendo los bíceps, doble sus codos completamente supinando sus manos mientras exhala. Vuelva a la posición inicial con un movimiento suave, evitando que los pesos en movimiento toquen el resto de la placas.',
      consejos:'Mientras hace el ejercicio, mueva solo la articulación del codo, asegúrese de no mover ninguna otra parte de su cuerpo.'
    }
  ],
  abdomen: [
    { id: 46, 
      nombre: 'Hipopresivo bipedestación con rodillas flexionadas', 
      tipo: 'Fuerza',
      imagen:'https://www.dir.cat/blog/wp-content/uploads/2018/04/ejercicios-hipopresivos-flexion-tronco.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/hipopresivo-flexion-tronco-de-pie-muscle-2280.png',
      informacion:'El ejercicio hipopresivo en bipedestación con rodillas flexionadas es un ejercicio que se realiza de pie, con las rodillas ligeramente dobladas y los brazos en diferentes posiciones (por ejemplo, apoyados en las caderas o extendidos hacia delante). Se caracteriza por la combinación de una postura específica con una técnica de respiración y apnea (retención de la respiración) para activar los músculos abdominales y del suelo pélvico. ',
      posicion:'De pie, separe sus pies a la anchura de los hombros. Coloque las manos sobre las rodillas y dóblelas ligeramente.',
      ejecucion:'Exhale por completo, aguante la respiración y luego meta el ombligo. Mantenga la posición durante el tiempo requerido. Instipre y repita el ejercicio la cantidad especificada de repeticiones.',
      consejos:'Su cabeza y pecho siempre deben mirar hacia adelante.' 
    },
    { id: 47, 
      nombre: 'Plancha con apoyo de rodillas', 
      tipo: 'Fuerza',
      imagen:'https://peterball12.wordpress.com/wp-content/uploads/2022/07/wp-1657155328893.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/plancha-con-rodillas-apoyadas-muscle-8339.png',
      informacion:'La plancha con apoyo de rodillas, también conocida como plancha baja, es una variante de la plancha tradicional que se realiza con las rodillas en el suelo. Es una modificación que reduce la dificultad del ejercicio, haciéndolo más accesible para principiantes o personas con ciertas limitaciones físicas. ',
      posicion:'Colóquese boca abajo. Extienda las piernas detrás de usted. Aguante su peso con las rodillas y los antebrazos. Sus antebrazos deben estar en paralelo entre ellos y los dedos de los pies deben estar a la anchura de los hombros. Mantenga la cabeza mierando hacia el suelo. Apriete sus musculos abdominales y oblicuos.',
      ejecucion:'Mantenga la posición durante el tiempo requerido.',
      consejos:'No deje que las caderas caigan.' 
    },
    { id: 48, 
      nombre: 'Plancha inversa', 
      tipo: 'Fuerza',
      imagen:'https://imagenes.eltiempo.com/files/image_1200_600/uploads/2024/11/06/672ba76a1b5a4.png',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/plancha-inversa-muscle-1462.png',
      informacion:'La plancha inversa (o reverse plank) es una variación de la plancha estándar que trabaja los músculos de la zona central del cuerpo de manera diferente. En lugar de apoyarse sobre los antebrazos y los pies como en la plancha tradicional, se apoya sobre las manos y los talones, con el cuerpo en posición invertida.',
      posicion:'Siéntese en una colchoneta y coloque las piernas extendidas frente a usted. Coloque las manos detrás de las caderas en el suelo y debajo de los hombros. Los dedos deben apuntar hacia adelante. Extienda sus caderas hasta que su torso y muslos formen una línea recta. Retraiga sus omoplatos. Mantenga la cabeza mierando hacia el techo. Apriete sus glúteos y músculos de la espalda.',
      ejecucion:'Mantenga la posición durante el tiempo requerido.',
      consejos:'No deje que las caderas caigan.' 
    },
    { id: 49, 
      nombre: 'Encogimientos con manos en lumbar', 
      tipo: 'Fuerza',
      imagen:'https://i.ytimg.com/vi/CljrZVQtZDc/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGGUgXShPMA8=&rs=AOn4CLBEamB7PVFCaNBgJ4N3xsXFNsVuOg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/encogimientos-manos-lumbares-muscle-2592.png',
      informacion:'Los "encogimientos con manos en lumbar" o "encogimientos abdominales modificados" son un ejercicio de rehabilitación o fortalecimiento que implica colocar las manos en la zona lumbar para mantener la neutralidad de la columna mientras se realiza un movimiento de encogimiento abdominal. Este ejercicio puede ser útil para mejorar la flexibilidad y estabilidad lumbar, así como para fortalecer los músculos abdominales. ',
      posicion:'Acuéstese boca arriba con el pie derecho apoyado en el suelo y la pierna izquierda extendida. Coloque las manos entre la espalda baja y el suelo. Contraiga el suelo pelvico y el core.',
      ejecucion:'Empuje su espalda baja hacia abajo en el suelo y use sus músculos abdominales para sacar los omóplatos del suelo mientras exhala. Aguante 1 segundo. Vuelva a la posición inicial con un suave movimiento.',
      consejos:'Céntrese en un movimiento lento y controlado No separe la espalda baja de las manos cuando haga el ejercicio.' 
    },
    { id: 50, 
      nombre: 'Plancha lateral con apoyo rodillas', 
      tipo: 'Fuerza',
      imagen:'https://i.ytimg.com/vi/T5XO-I_BVYM/maxresdefault.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/plancha-lateral-apoyo-rodillas-muscle-8905.png',
      informacion:'La plancha lateral con apoyo en las rodillas es una variante de la plancha lateral, donde se utiliza la rodilla para apoyar el cuerpo en lugar de los pies. Esta posición reduce la dificultad de la plancha lateral original, haciendo que sea más accesible para personas que están comenzando a trabajar su core o que tienen alguna limitación física. ',
      posicion:'Acuéstese de lado y coloque su codo derecho debajo de su hombro. Junte los pies y doble las rodillas unos 90º. Apoye su peso sobre sus rodillas y el codo derecho levantando sus caderas. Puede poner su mano izquierda en el hombro derecho o en su cadera. Apriete sus musculos abdominales y oblicuos.',
      ejecucion:'Mantenga la posición el mayor tiempo posible. Luego cambie el lado y repita el ejercicio.',
      consejos:'No deje que las caderas caigan.' 
    },
    { id: 51, 
      nombre: 'Encogimiento en V', 
      tipo: 'Fuerza',
      imagen:'https://www.entrenamiento.com/wp-content/uploads/2016/04/core.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/encogimiento-en-v-muscle-7281.png',
      informacion:'El "encogimiento en V" se refiere a un ejercicio que trabaja los abdominales y músculos de la espalda baja, fortaleciendo así la zona central del cuerpo. Este ejercicio también puede referirse a la forma en V que se busca desarrollar en la parte superior del cuerpo, con una espalda ancha y hombros desarrollados. ',
      posicion:'Túmbese boca arriba con los pies apoyados en el suelo. Coloque sus manos en el suelo detrás de usted. Contraiga el suelo pelvico y el core.',
      ejecucion:'Empuje la espalda baja hacia el suelo y levante los pies y las manos hacia el techo mientras exhala. Regrese a la posición inicial con un movimiento suave mientras inhala.',
      consejos:'Céntrese en un movimiento lento y controlado. No separe la espalda baja del suelo cuando haga el ejercicio.' 
    },
    { id: 52, 
      nombre: 'Contracción abdominal con botella de agua', 
      tipo: 'Fuerza',
      imagen:'https://i.ytimg.com/vi/HQGFueqsUw0/maxresdefault.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/contraccion-abdominal-con-botella-agua-muscle-9098.png',
      informacion:'La contracción abdominal con una botella de agua es un ejercicio que fortalece los músculos del abdomen y el core. Se puede realizar en diferentes posiciones, como sentados con las piernas elevadas y la botella entre los pies, o con la botella en las manos mientras se hacen giros o movimientos de elevación. ',
      posicion:'Seleccione el peso apropiado de la botella. Siéntese en una esterilla, levante las piernas y mantenga el equilibrio con la botella entre sus pies. Coloque sus manos en el suelo detrás de usted. Contraiga su suelo pélvico y core manteniendo el pecho alto.',
      ejecucion:'Extienda sus rodillas frente a usted e inclínese ligeramente hacia atrás mientras inhala. No deje que los pies toquen el suelo. Mueva su pecho hacia adelante y sus rodillas hacia su cuerpo mientras exhala.',
      consejos:'Centrese en apretar la columna todo el tiempo usando sus musculos del core.' 
    },
    { id: 53, 
      nombre: 'Press Pallof', 
      tipo: 'Fuerza',
      imagen:'https://i.ytimg.com/vi/HeR3zVUC4Hk/maxresdefault.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/press-pallof-muscle-2350.png',
      informacion:'El Press Pallof es un ejercicio de core que fortalece los músculos centrales, especialmente los oblicuos y la espalda baja, mediante una resistencia a la rotación. Se realiza empujando una banda de resistencia o cable hacia delante, manteniendo el cuerpo estable y resistiendo la tracción rotatoria. ',
      posicion:'Seleccione la fuerza adecuada de la banda. Coloque una banda en una espaldera a la altura de su pecho. Agarre la banda con ambas manos. La espaldera debe estar a su lado derecho. De algunos pasos hacia su lado izquierdo para agregar tensión a la banda. Doble ligeramente las rodillas. Contraiga el suelo pelvico y el core.',
      ejecucion:'Contrayendo los músculos abdominales, mueva las manos hacia adelante mientras exhala. Asegúrese de mover solo los brazos. Vuelva a la posición inicial con un movimiento suave mientras inhala. Repita el movimiento la cantidad especificada de repeticiones y luego cambie de lado y repita el movimiento.',
      consejos:'Asegúrese de no mover ninguna otra parte de su cuerpo, prestando especial atención a sus músculos abdominales. Céntrese en un movimiento lento y controlado' 
    },
    { id: 54, 
      nombre: 'Toques de talón', 
      tipo: 'Fuerza',
      imagen:'https://i.ytimg.com/vi/i98DSyHlLQE/maxresdefault.jpg',
      musculo:'https://proet-s3-do.fra1.digitaloceanspaces.com/exercise/plancha-equilibrio-sobre-pelota-pilates-muscle-9625.png',
      informacion:'El "roll out" con fitball, también conocido como "rodillo abdominal con balón de estabilidad", es un ejercicio que trabaja principalmente los músculos del core, especialmente los rectos abdominales, los oblicuos y la zona lumbar. Consiste en rodar un fitball hacia adelante y hacia atrás, manteniendo la espalda recta y el cuerpo estable.',
      posicion:'Colóquese boca abajo. Encuentre un fitball y coloque sus antebrazos sobre él. Extienda las piernas detrás de usted. Aguante su peso con las puntas de los pies y los antebrazos. Sus antebrazos deben estar en paralelo entre ellos y las puntas de los pies deben estar a la anchura de los hombros. Mantenga la cabeza mierando hacia el suelo. Apriete sus musculos abdominales y oblicuos.',
      ejecucion:'Haga rodar el fitball hacia delante con los brazos mientras inhala. Asegúrese de que no arquear la espalda durante el movimiento. Vuelva a la posición inicial con un movimiento fuerte mientras exhala.',
      consejos:'Asegúrese de mover solo los brazos durante el movimiento.' 
    }
  ]
};


const aerobicos = {
  Caminar: [
    {
      id: 1,
      nombre: "Caminar",
      tipo: 'Aeróbicos',
      informacion: "Una forma accesible y sencilla de comenzar con el ejercicio aeróbico, ideal para personas de todas las edades y niveles de condición física. ",
      imagen: "https://hips.hearstapps.com/hmg-prod/images/group-of-sportspeople-walking-royalty-free-image-1702458254.jpg?crop=0.670xw:1.00xh;0.116xw,0&resize=640:*"
    }
  ],
  correr: [
    {
      id: 2,
      nombre: "Correr/Tortar",
      tipo: 'Aeróbicos',
      informacion: "Aumenta la intensidad y el impacto en comparación con caminar, lo que puede mejorar la resistencia cardiovascular y quemar más calorías. ",
      imagen: "https://media.istockphoto.com/id/2153823097/es/foto/alegre-pareja-atl%C3%A9tica-trotando-por-el-parque.jpg?s=612x612&w=0&k=20&c=MIGvttJYetacUWUCK_aV7vKFBCIWKiZBo281kSbG3sw="
    }
  
  ],
  nadar: [
    {
      id: 3,
      nombre: "Nadar",
      tipo: 'Aeróbicos',
      informacion: "Un ejercicio de bajo impacto que trabaja todo el cuerpo, es suave para las articulaciones y puede ser disfrutado por personas de todas las edades. ",
      imagen: "https://images.ecestaticos.com/22yePfHTJGh10Zowp3AqhPeu9MQ=/0x0:2272x1278/1200x900/filters:fill(white):format(jpg)/f.elconfidencial.com%2Foriginal%2F6d1%2F362%2F934%2F6d1362934b5ac7e81d9ced24ccb2106f.jpg"
    }
  
  ],
  bicicleta: [
    {
      id: 4,
      nombre: "Montar en bicicleta",
      tipo: 'Aeróbicos',
      informacion: "Puede ser en interiores (bicicleta estática) o exteriores, ofrece un entrenamiento de resistencia cardiovascular y fortalece las piernas. ",
      imagen: "https://www.fundeu.es/wp-content/uploads/2022/12/montar-bici_Agencia-EFE_Miquel-A.-Borras.png"
    }
  
  ],
  Deportes: [
    {
      id: 5,
      nombre: "Deportes de equipo",
      tipo: 'Aeróbicos',
      informacion: "Actividades como el fútbol, el baloncesto o el voleibol que involucran movimientos continuos y pueden ser una excelente forma de ejercicio aeróbico. ",
      imagen: "https://medicinaesportiva.cat/wp-content/uploads/2024/05/pexels-pixabay-262524-1980x1320.jpg"
    }
  
  ],
  Gimnasia: [
    {
      id: 6,
      nombre: "Gimnasia aeróbica",
      tipo: 'Aeróbicos',
      informacion: "Incluye rutinas de movimientos coordinados y dinámicos, que pueden ser individuales, en pareja o en grupo. ",
      imagen: "https://aerobicbiribildu.wordpress.com/wp-content/uploads/2012/02/aerobic-19.jpg"
    }
  
  ],
  soga: [
    {
      id: 7,
      nombre: "Saltar la soga",
      tipo: 'Aeróbicos',
      informacion: "Un ejercicio aeróbico de alto impacto que mejora la resistencia, la coordinación y la fuerza.",
      imagen: "https://www.boldtribe.com/cdn/shop/articles/cuerda_para_saltar_1280x.jpg?v=1614208088"
    }
  
  ],
  Escalar: [
    {
      id: 8,
      nombre: "Escalar/Esquí a campo traviesa",
      tipo: 'Aeróbicos',
      informacion: "Actividades que involucran movimientos continuos y pueden ser realizadas en interiores o exteriores, mejorando la resistencia cardiovascular. ",
      imagen: "https://ns.clubmed.com/amn/Mexico/cm-homepage/assets/images/GMAC_D218_134.jpg"
    }
  
  ],
  
  Levantamiento: [
    {
      id: 9,
      nombre: "Levantamiento Turco (con Kettlebell)",
      tipo: 'Aeróbicos',
      informacion: "Un ejercicio aeróbico que involucra coordinación y fuerza, mejorando la resistencia cardiovascular. ",
      imagen: "https://paleomoderna.com/wp-content/uploads/2014/06/levantamiento_turco_kettle.jpg"
    }
  
  ],
  
};


const anaerobicos = {
  levantamientor: [
    {
      id: 1,
      nombre: "Levantamiento de pesas",
      tipo: 'Anaeróbicos',
      informacion: "El levantamiento de pesas, también conocido como halterofilia, es un deporte olímpico donde los atletas intentan levantar la mayor cantidad de peso posible en dos movimientos principales: arranque y envión. La técnica, fuerza, potencia y habilidad mental son cruciales para el éxito en esta disciplina.  ",
      imagen: "https://img.olympics.com/images/image/private/t_s_pog_staticContent_hero_xl_2x/f_auto/primary/y2hvyvyyvcagafl9ptkz",
      musculo:"cuádriceps, glúteos, isquiotibiales, zona lumbar,pectorales, tríceps, deltoides anteriores,spalda baja, dorsales, trapecio, antebrazos."
    }
  ],
  sprint: [
    {
      id: 2,
      nombre: "Correr/Tortar",
      tipo: 'Anaeróbico',
      informacion: "Un sprint (o carrera de velocidad) en el ámbito deportivo se refiere a una carrera corta y rápida, donde se intenta alcanzar la máxima velocidad posible en una distancia limitada. Se utiliza en diversas disciplinas, desde el atletismo hasta el ciclismo, y se caracteriza por la intensidad y el esfuerzo físico que requiere. ",
      imagen: "https://hips.hearstapps.com/hmg-prod/images/sportswoman-sprinting-in-the-city-royalty-free-image-1583335896.jpg",
      musculo:"cuádriceps, isquiotibiales, glúteos, gemelos, core."
    }
  
  ],
  saltos: [
    {
      id: 3,
      nombre: "Saltos pliométricos",
      tipo: 'Anaeróbico',
      informacion: "Los saltos pliométricos, o pliometría, son ejercicios que involucran movimientos rápidos y explosivos para mejorar la potencia muscular. Estos saltos se enfocan en la desaceleración y aceleración rápida de los músculos, lo que ayuda a aumentar la velocidad y fuerza muscular. ",
      imagen: "https://ik.imagekit.io/funtastic/wp-content/uploads/2023/12/David-Carne-Castellbisbal-trip1-1024x683.jpg",
      musculo:"glúteos, cuádriceps, pantorrillas, isquiotibiales, core."
    }
  
  ],
  kettlebell: [
    {
      id: 4,
      nombre: "Entrenamiento con kettlebell",
      tipo: 'Anaeróbico',
      informacion: "El entrenamiento con kettlebell es una forma de entrenamiento versátil y efectiva que involucra ejercicios como swings, press, sentadillas y más, trabajando múltiples grupos musculares simultáneamente y mejorando la fuerza, resistencia y potencia.",
      imagen: "https://media.revistagq.com/photos/664f07f9dfc971fd6615a63c/master/w_1600%2Cc_limit/1370782467",
      musculo:"glúteos, isquiotibiales, espalda baja, hombros, core, antebrazos."
    }
  
  ],
  flexiones: [
    {
      id: 5,
      nombre: "Flexiones explosivas",
      tipo: 'Anaeróbico',
      informacion: "Las flexiones explosivas, también conocidas como flexiones pliométricas, son una variante avanzada de las flexiones tradicionales que aumenta la intensidad y el desafío. Se caracterizan por la inclusión de un salto o impulso en la fase ascendente del ejercicio, lo que las convierte en un excelente ejercicio para desarrollar potencia muscular y mejorar la fuerza explosiva. ",
      imagen: "https://i.blogs.es/cf9678/clapping/1366_2000.jpg",
      musculo:"pectorales, tríceps, deltoides, core."
    }
  
  ],
  dominadas: [
    {
      id: 6,
      nombre: "Dominadas",
      tipo: 'Anaeróbico',
      informacion: "Las dominadas, también conocidas como (pull-ups), son un ejercicio de fuerza en el que se trabaja la parte superior del cuerpo, principalmente la espalda y los brazos, colgándose de una barra y elevando el cuerpo hasta que la barbilla pasa por encima",
      imagen: "https://www.calistenia.net/wp-content/uploads/2016/07/Aumentar-Dominadas-504x336.jpg",
      musculo:"dorsales, bíceps, deltoides posteriores, romboides, core."
    }
  
  ],
  bicicleta: [
    {
      id: 7,
      nombre: "Sprint en bicicleta estática",
      tipo: 'Anaeróbico',
      informacion: "Un sprint en bicicleta estática implica un esfuerzo intenso de corta duración, generalmente entre 10 y 30 segundos, donde se busca generar la máxima potencia y velocidad. Es una forma eficaz de entrenamiento que mejora la fuerza explosiva, la coordinación y la técnica, especialmente en entornos de ciclismo indoor como el spinning. ",
      imagen: "https://hips.hearstapps.com/hmg-prod/images/ejercicio-bicicleta-casa-1619770862.jpg",
      musculo:"cuádriceps, glúteos, isquiotibiales, gemelos."
    }
  
  ],
  remo: [
    {
      id: 8,
      nombre: "Remo con barra",
      tipo: 'Anaeróbico',
      informacion: "El remo con barra es un ejercicio de fuerza que fortalece la espalda, los hombros y los brazos. Se realiza con una barra de pesas, agarrándola con ambas manos y jalándola hacia el abdomen. Este ejercicio trabaja los músculos de la parte superior de la espalda, los hombros, los brazos y el core. ",
      imagen: "https://fitgeneration.es/wp-content/uploads/2023/08/1109-head-supported-barbell-bentover-row-1024x567.webp",
      musculo:"dorsales, trapecios, romboides, deltoides posteriores, bíceps, core."
    }
  
  ],
  
  Levantamiento: [
    {
      id: 9,
      nombre: "Lanzamiento de balón medicinal",
      tipo: 'Anaeróbico',
      informacion: "El lanzamiento de balón medicinal es un ejercicio que utiliza un balón con peso (balón medicinal) para mejorar la fuerza explosiva, especialmente en la parte superior del cuerpo, core y piernas. Este ejercicio puede ser utilizado tanto en entrenamiento como en pruebas de evaluación física. ",
      imagen: "https://www.dir.cat/blog/wp-content/uploads/2019/07/ejercicios-balon-medicinal-wall-ball-1024x652.jpg",
      musculo:"core (abdominales y oblicuos), hombros, dorsales, glúteos, piernas dependiendo del tipo de lanzamiento."
    }
  
  ],
  
};


const flexibilidad = {
  isquiotibiales: [
    {
      id: 1,
      nombre: "Estiramiento de isquiotibiales",
      tipo: 'Flexibilidad estática',
      informacion: "El estiramiento de isquiotibiales, también conocido como estiramiento de bíceps femoral, es un ejercicio que tiene como objetivo elongar los músculos situados en la parte posterior del muslo (muslo). Estos músculos son los isquiotibiales, y estirarlos ayuda a mejorar la flexibilidad, la movilidad y a prevenir lesiones.",
      imagen: "https://bulevip.com/blog/wp-content/uploads/2016/10/2-1.jpg",
      musculo:"Trabaja los isquiotibiales, el glúteo mayor y la zona lumbar.",
      posicion: "Sentado en el suelo con las piernas extendidas, inclínate hacia adelante y toca los pies. Este ejercicio ayuda a mejorar la movilidad de la parte posterior del muslo y la zona lumbar"
    }
  ],
  cuadriceps: [
    {
      id: 2,
      nombre: "Estiramiento de cuádriceps",
      tipo: 'Flexibilidad estática',
      informacion: "El estiramiento de cuádriceps, una parte esencial de la rutina de calentamiento y enfriamiento, puede realizarse de varias maneras. Se pueden realizar tanto de pie como acostado, con o sin apoyo.",
      imagen: "https://i.ytimg.com/vi/1XFcTwgtIik/maxresdefault.jpg",
      musculo:"Estira el cuádriceps femoral, el psoas y el recto femoral.",
      posicion: "De pie, lleva un pie hacia los glúteos sujetándolo con la mano. Mantén la espalda recta y evita que la rodilla se desplace hacia adelante"
    }
  
  ],
  espldaHombros: [
    {
      id: 3,
      nombre: "Estiramiento de espalda y hombros",
      tipo: 'Flexibilidad estática',
      informacion: "Los estiramientos de espalda y hombros son ejercicios suaves y mantenidos que mejoran la flexibilidad y reducen la tensión muscular en estas zonas. Ayudan a prevenir lesiones, aumentar el rango de movimiento y aliviar el dolor.",
      imagen: "https://www.hola.com/horizon/original_aspect_ratio/0134ebf91dc8-estirar-espaldacuello-a.jpg",
      musculo:"Activa el trapecio, los dorsales, los deltoides y los romboides.",
      posicion: "Cruza un brazo sobre el pecho y usa la otra mano para presionarlo hacia ti. Este ejercicio reduce la tensión en los hombros y mejora la movilidad de la parte superior del cuerpo."
    }
  
  ],
  aductoresl: [
    {
      id: 4,
      nombre: "Estiramiento de aductores",
      tipo: 'Flexibilidad estática',
      informacion: "El estiramiento de aductores, también conocido como estiramiento de la ingle, es un ejercicio que busca aumentar la flexibilidad y reducir la tensión en los músculos aductores, que se encuentran en la parte interna de los muslos. Estos músculos son cruciales para la movilidad, estabilización de la pelvis y para realizar movimientos como caminar, correr y cambiar de dirección.",
      imagen: "https://www.soycorredor.es/uploads/s1/44/61/13/5c98bc660de694660d34970b-estirar-los-aductores-en-el-correcdor.jpeg",
      musculo:"Trabaja los aductores, el pectíneo y el grácil.",
      posicion: "Sentado con las plantas de los pies juntas, presiona suavemente las rodillas hacia el suelo. Ayuda a mejorar la movilidad de la cadera y prevenir lesiones en la ingle."
    }
  
  ],
  triceps: [
    {
      id: 5,
      nombre: "Estiramiento de tríceps",
      tipo: 'Flexibilidad estática',
      informacion: "Un estiramiento de tríceps es un ejercicio que se centra en estirar los músculos de la parte posterior del brazo, también conocidos como tríceps. Estos estiramientos ayudan a mejorar la flexibilidad, prevenir lesiones y reducir la tensión muscular, especialmente después de entrenamientos o actividades que involucran los brazos.",
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzbVqsk4W6UmFFP9kPeuWfTbUmGDy-9eSqj0HkLBwkFP6P23nRiHIo3FEix7CuV1a43uU&usqp=CAU",
      musculo:"Estira el tríceps braquial, el deltoides posterior y los romboides.",
      posicion: "Levanta un brazo y llévalo detrás de la cabeza, empujando suavemente con la otra mano. Este ejercicio mejora la flexibilidad del brazo y la estabilidad del hombro."
    }
  
  ],
  gemelos: [
    {
      id: 6,
      nombre: "Estiramiento de gemelos",
      tipo: 'Flexibilidad estática',
      informacion: "El estiramiento de gemelos, también conocido como gastrocnemios, es un ejercicio que busca elongar los músculos ubicados en la parte posterior de la pantorrilla. Estos músculos son cruciales para la flexión de la planta del pie y la rodilla, y estirarlos ayuda a prevenir lesiones, mejorar la postura y el equilibrio, y facilitar el retorno venoso.",
      imagen: "https://hips.hearstapps.com/hmg-prod/images/gettyimages-961504432-min-1-1670416614.jpg",
      musculo:"Activa el gastrocnemio, el sóleo y el tendón de Aquiles.",
      posicion: "Apoya las manos en una pared, extiende una pierna hacia atrás y presiona el talón contra el suelo. Es útil para mejorar la movilidad del tobillo y prevenir calambre."
    }
  
  ],
  Balanceo: [
    {
      id: 7,
      nombre: "Balanceo de piernas",
      tipo: 'Flexibilidad dinámica',
      informacion: "El balanceo de piernas es un ejercicio de calentamiento dinámico que consiste en mover una pierna hacia adelante, atrás o de lado, manteniendo el cuerpo estable. Este movimiento ayuda a activar los músculos de la cadera, muslos y glúteos, mejorando la movilidad y flexibilidad.",
      imagen: "https://giansalud.com/wp-content/uploads/2023/12/25.1-buenos-dias-good-morning-isquiotibiales-isquiosurales-espalda-lumbar-powerlifting-gian-salud-gianfranco-slepetis-ezequiel-costa-uguet.webp",
      musculo:"Trabaja los flexores de cadera, los isquiotibiales y los glúteos.",
      posicion: "De pie, mueve una pierna hacia adelante y hacia atrás sin doblar la rodilla. Este ejercicio mejora la movilidad de la cadera y prepara los músculos para movimientos más intensos."
    }
  
  ],
  Circulos: [
    {
      id: 8,
      nombre: "Círculos con los brazos",
      tipo: 'Flexibilidad dinámica',
      informacion: "Los círculos con los brazos son un ejercicio sencillo de estiramiento y calentamiento que consiste en realizar movimientos circulares con los brazos. Son una excelente manera de preparar los hombros y articulaciones para ejercicios más exigentes o de liberar la tensión.",
      imagen: "https://cloudfront-us-east-1.images.arcpublishing.com/metroworldnews/25G6D667ZJAZHFW66GPOWYUAGQ.jpg",
      musculo:"Activa los deltoides, el trapecio y los romboides.",
      posicion: "Gira los brazos en círculos grandes y controlados. Ayuda a calentar los hombros y mejorar la movilidad de la parte superior del cuerpo."
    }
  
  ],
  
  Rotaciones: [
    {
      id: 9,
      nombre: "Rotaciones de tronco",
      tipo: 'Flexibilidad dinámica',
      informacion: "Las rotaciones de tronco, también conocidas como giros de tronco, son movimientos que implican girar el torso hacia un lado u otro, manteniendo la parte inferior del cuerpo relativamente estable. Este movimiento implica la activación de los músculos rotadores de la columna vertebral, como los oblicuos, y los músculos del core. Las rotaciones de tronco se pueden realizar en diferentes posiciones, como sentado, de pie o de rodillas, y pueden ser parte de ejercicios de fitness, rehabilitación o ejercicios para mejorar la movilidad y estabilidad del core.",
      imagen: "https://i.ytimg.com/vi/7R_hb13qAu8/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGD8gTShyMA8=&rs=AOn4CLCtl8fn8IeohxNQA6f1FaoaEhPk6Q",
      musculo:"Estira los oblicuos, el recto abdominal y los músculos estabilizadores de la espalda baja.",
      posicion: "Gira la parte superior del cuerpo de lado a lado con los brazos extendidos. Este ejercicio mejora la movilidad de la columna y fortalece los músculos del core"
    }
  
  ],

  Zancadas: [
    {
      id: 10,
      nombre: "Zancadas con torsión",
      tipo: 'Flexibilidad dinámica',
      informacion: "Las zancadas con torsión, o rotación de estocada, son una variante del ejercicio de zancada que incorpora una rotación del torso. En esencia, al realizar la zancada habitual, se añade una rotación del tronco hacia el lado de la pierna que avanza, trabajando así tanto las piernas como el core. ",
      imagen: "https://fivestarsfitness.com/wp-content/uploads/zancada-con-rotacion.jpg",
      musculo:"Trabaja los cuádriceps, los glúteos, los isquiotibiales y los oblicuos.",
      posicion: "Da una zancada hacia adelante y gira el tronco hacia el lado de la pierna adelantada. Ayuda a mejorar la estabilidad y la movilidad de la cadera."
    }
  
  ],

  Elevacion: [
    {
      id: 11,
      nombre: "Elevación de rodillas",
      tipo: 'Flexibilidad dinámica',
      informacion: "La elevación de rodillas, también conocidas como (high knees) o (rodillas altas), es un ejercicio cardiovascular dinámico donde se elevan las rodillas hacia el pecho, generalmente a gran velocidad y en un movimiento rápido y explosivo. Es un ejercicio común en calentamientos, entrenamientos de alta intensidad (HIIT) y entrenamiento de carrera.",
      imagen: "https://s3assets.skimble.com/assets/3802/skimble-workout-trainer-exercise-high-knee-pulls-3_iphone.jpg",
      musculo:"Activa los flexores de cadera, el recto abdominal y los cuádriceps.",
      posicion: "Levanta las rodillas alternando piernas de manera rítmica. Este ejercicio activa los músculos del core y mejora la movilidad de la cadera."
    }
  
  ],

  Balanceos: [
    {
      id: 12,
      nombre: "Balanceo lateral de piernas",
      tipo: 'Flexibilidad dinámica',
      informacion: "El balanceo lateral de piernas, también conocido como leg swings laterales, es un ejercicio dinámico que implica balancear una pierna de lado a lado mientras se está de pie. Se utiliza como calentamiento o para mejorar la movilidad y flexibilidad de la cadera.",
      imagen: "https://i.ytimg.com/vi/xJF4pRLyujU/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGE0gZSg0MA8=&rs=AOn4CLCqHMyqiIb3Y5qm-OvfMhf7Yv3Edg",
      musculo:"Trabaja los abductores de cadera, el glúteo medio y el tensor de la fascia lata.",
      posicion: "De pie, mueve una pierna de lado a lado sin doblarla. Es útil para mejorar la movilidad de la cadera y fortalecer los músculos estabilizadores"
    }
  
  ],
  
};

// ==============================
// Rutas para ejercicios
// ==============================
app.get('/api/ejercicios', (req, res) => {
  res.json(ejercicios);
});

app.get('/api/ejercicios/:grupo', (req, res) => {
  const grupo = req.params.grupo;
  if (ejercicios[grupo]) {
    res.json(ejercicios[grupo]);
  } else {
    res.status(404).json({ error: 'Grupo no encontrado' });
  }
});

app.get('/api/ejercicios/detalle/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const todos = Object.values(ejercicios).flat();
  const ejercicio = todos.find(e => e.id === id);
  if (ejercicio) {
    res.json(ejercicio);
  } else {
    res.status(404).json({ error: 'Ejercicio no encontrado' });
  }
});

// ==============================
// Rutas para ejercicios aeróbicos
// ==============================

// ✅ Esta ruta ahora devuelve un array plano
app.get('/api/aerobicos', (req, res) => {
  const todos = Object.values(aerobicos).flat();
  res.json(todos);
});

// Para obtener por categoría
app.get('/api/aerobicos/:categoria', (req, res) => {
  const categoria = req.params.categoria;
  if (aerobicos[categoria]) {
    res.json(aerobicos[categoria]);
  } else {
    res.status(404).json({ error: 'Categoría no encontrada' });
  }
});

// Para obtener por ID
app.get('/api/aerobicos/detalle/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const todos = Object.values(aerobicos).flat();
  const ejercicio = todos.find(a => a.id === id);
  if (ejercicio) {
    res.json(ejercicio);
  } else {
    res.status(404).json({ error: 'Ejercicio no encontrado' });
  }
});



// ==============================
// Rutas para ejercicios anaerobicos
// ==============================

// ✅ Esta ruta ahora devuelve un array plano
app.get('/api/anaerobicos', (req, res) => {
  const todos = Object.values(anaerobicos).flat();
  res.json(todos);
});

// Para obtener por categoría
app.get('/api/anaerobicos/:categoria', (req, res) => {
  const categoria = req.params.categoria;
  if (anaerobicos[categoria]) {
    res.json(anaerobicos[categoria]);
  } else {
    res.status(404).json({ error: 'Categoría no encontrada' });
  }
});

// Para obtener por ID
app.get('/api/anaerobicos/detalle/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const todos = Object.values(anaerobicos).flat();
  const ejercicio = todos.find(a => a.id === id);
  if (ejercicio) {
    res.json(ejercicio);
  } else {
    res.status(404).json({ error: 'Ejercicio no encontrado' });
  }
});


// ==============================
// Rutas para ejercicios flexibilidad
// ==============================

// ✅ Esta ruta ahora devuelve un array plano
app.get('/api/flexibilidad', (req, res) => {
  const todos = Object.values(flexibilidad).flat();
  res.json(todos);
});

// Para obtener por categoría
app.get('/api/flexibilidad/:categoria', (req, res) => {
  const categoria = req.params.categoria;
  if (flexibilidad[categoria]) {
    res.json(flexibilidad[categoria]);
  } else {
    res.status(404).json({ error: 'Categoría no encontrada' });
  }
});

// Para obtener por ID
app.get('/api/flexibilidad/detalle/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const todos = Object.values(flexibilidad).flat();
  const ejercicio = todos.find(a => a.id === id);
  if (ejercicio) {
    res.json(ejercicio);
  } else {
    res.status(404).json({ error: 'Ejercicio no encontrado' });
  }
});


// ==============================
// Servidor
// ==============================
app.listen(port, () => {
  console.log(`API escuchando en http://localhost:${port}`);
});