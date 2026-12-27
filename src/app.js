/* ---------- images ---------- */
const IMG={ceia_iogurte:"__IMG_ceia_iogurte__",ceia_quark:"__IMG_ceia_quark__",ceia_cacau:"__IMG_ceia_cacau__",grao_bowl:"__IMG_grao_bowl__",risotto:"__IMG_risotto__",frango_quinoa:"__IMG_frango_quinoa__",almondegas:"__IMG_almondegas__",vaca_bowl:"__IMG_vaca_bowl__",porco_bdoce:"__IMG_porco_bdoce__",salmao_selv:"__IMG_salmao_selv__",bacalhau_bras:"__IMG_bacalhau_bras__",pescada_cuscuz:"__IMG_pescada_cuscuz__",atum_pesto:"__IMG_atum_pesto__",papas:"__IMG_papas__",tosta_ovo:"__IMG_tosta_ovo__",iog_kiwi:"__IMG_iog_kiwi__",panquecas:"__IMG_panquecas__",pao_queijo:"__IMG_pao_queijo__",batido_morango:"__IMG_batido_morango__",iogurte:"__IMG_iogurte__",tosta:"__IMG_tosta__",salmao:"__IMG_salmao__",frango:"__IMG_frango__",batido:"__IMG_batido__",salmao_frango:"__IMG_salmao_frango__",salmao_tofu:"__IMG_salmao_tofu__",salmao_semabacate:"__IMG_salmao_semabacate__",frango_salmao:"__IMG_frango_salmao__",frango_tofu:"__IMG_frango_tofu__",frango_feijao:"__IMG_frango_feijao__",tosta_tomate:"__IMG_tosta_tomate__",tosta_humus:"__IMG_tosta_humus__",aveia_frutos:"__IMG_aveia_frutos__",grao_abacate:"__IMG_grao_abacate__",grao_semazeitonas:"__IMG_grao_semazeitonas__",tofu_frango:"__IMG_tofu_frango__",tofu_grao:"__IMG_tofu_grao__",salmao_frango_semabacate:"__IMG_salmao_frango_semabacate__",tosta_humus_tomate:"__IMG_tosta_humus_tomate__",tofu_feijao:"__IMG_tofu_feijao__",aveia:"__IMG_aveia__",lentilhas:"__IMG_lentilhas__",grao:"__IMG_grao__",tofu:"__IMG_tofu__"};

/* ---------- icons ---------- */
const I=(p,s=24,w=1.9)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={
  crown:'<path d="M3.5 8.5l4.2 3.6L12 5.5l4.3 6.6 4.2-3.6-1.8 9.5H5.3z" fill="currentColor" stroke-linejoin="round"/><path d="M5.5 20.5h13"/>',
  cart:'<path d="M3 4h2l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6.2"/><circle cx="9.5" cy="20" r="1.3"/><circle cx="17.5" cy="20" r="1.3"/>',
  share:'<path d="M12 15V3M7.5 7.5 12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
  calendar:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  refresh:'<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4"/>',
  clip:'<rect x="8" y="3.5" width="8" height="4" rx="1.2"/><path d="M8 5.5H6.5a2 2 0 0 0-2 2V19a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7.5a2 2 0 0 0-2-2H16"/>',
  heart:'<path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"/>',
  home:'<path d="M3.5 10.5 12 3.5l8.5 7V20a1 1 0 0 1-1 1H15v-6H9v6H4.5a1 1 0 0 1-1-1z"/>',
  dumb:'<path d="M6.5 6.5v11M3.5 9v6M17.5 6.5v11M20.5 9v6M6.5 12h11"/>',
  bowl:'<path d="M3 11.5h18a9 9 0 0 1-18 0z"/><path d="M9 3.5c1.2 1.5 0 3 1.2 4.5M13 3.5c1.2 1.5 0 3 1.2 4.5"/>',
  chart:'<path d="M4 20V11M10 20V5M16 20v-6M2.5 20.5h19"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 21c1.4-3.8 4.2-5.8 7.5-5.8s6.1 2 7.5 5.8"/>',
  check:'<path d="M5 12.5 10 17.5 19 7"/>',
  pencil:'<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"/><path d="m13.5 6.5 4 4"/>',
  chev:'<path d="M9 5l7 7-7 7"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  play:'<path d="M7 4.5v15l13-7.5z" fill="currentColor"/>',
  pause:'<path d="M8 5v14M16 5v14"/>',
  next:'<path d="M5 5l9 7-9 7zM19 5v14"/>',
  prev:'<path d="M19 5l-9 7 9 7zM5 5v14"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  flame:'<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3-1-3 0-6 1-8.5z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  scale:'<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8.5 9.5a5 5 0 0 1 7 0L12 12.5"/>',
  star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8 6.8 19.6l1-5.8L3.5 9.7l5.9-.8z"/>',
  bell:'<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9zM10 20a2 2 0 0 0 4 0"/>',
  leaf:'<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19l7-7"/>'
};

/* ---------- exercise library with animated poses ---------- */
const EX={
 agachamento:{name:"Agachamento",muscles:"Glúteos · Quadríceps",type:"reps",period:1900,cues:["Pés à largura dos ombros, pontas ligeiramente para fora.","Desce como se te fosses sentar, peso nos calcanhares.","Joelhos alinhados com os pés, peito aberto.","Sobe a contrair os glúteos."],
  A:{h:[101,30],n:[100,45],p:[100,90],k:[101,117],f:[101,145],e:[120,46],w:[140,46]},
  B:{h:[95,55],n:[91,70],p:[79,112],k:[106,114],f:[101,145],e:[111,70],w:[131,70]}},
 afundo:{name:"Afundo",muscles:"Glúteos · Pernas",type:"reps",period:2000,cues:["Dá um passo largo à frente.","Desce até os dois joelhos fazerem 90°.","O joelho de trás quase toca no chão.","Empurra com o calcanhar da frente para subir."],
  A:{h:[101,30],n:[100,45],p:[100,90],k:[105,117],f:[108,145],k1:[95,118],f1:[90,145],e:[89,66],w:[98,87]},
  B:{h:[97,52],n:[96,67],p:[96,112],k:[122,116],f:[123,145],k1:[89,139],f1:[64,143],e:[85,89],w:[96,108]}},
 ponte:{name:"Ponte de glúteos",muscles:"Glúteos · Posteriores",type:"reps",period:1900,cues:["Deitada, joelhos fletidos, pés no chão.","Eleva a anca até alinhar joelhos, anca e ombros.","Aperta os glúteos 1 segundo no topo.","Desce devagar sem pousar totalmente."],
  A:{h:[43,133],n:[56,136],p:[100,140],k:[120,118],f:[132,145],e:[76,142],w:[97,144]},
  B:{h:[43,132],n:[57,135],p:[100,113],k:[126,116],f:[132,145],e:[76,142],w:[97,144]}},
 flexao:{name:"Flexão",muscles:"Peito · Tríceps · Core",type:"reps",period:2000,cues:["Mãos por baixo dos ombros.","Corpo em linha reta da cabeça aos pés.","Desce o peito até perto do chão.","Iniciante? Apoia os joelhos no chão."],
  A:{h:[152,95],n:[140,101],p:[95,116],k:[71,129],f:[47,142],e:[140,123],w:[140,145]},
  B:{h:[149,122],n:[136,127],p:[92,134],k:[69,139],f:[47,143],e:[120,136],w:[140,145]}},
 prancha:{name:"Prancha",muscles:"Core · Ombros",type:"time",period:2800,cues:["Antebraços no chão, cotovelos sob os ombros.","Contrai abdominais e glúteos.","Não deixes a anca descer nem subir.","Respira de forma calma e contínua."],
  A:{h:[150,117],n:[138,124],p:[94,128],k:[71,135],f:[47,142],e:[138,145],w:[160,145]},
  B:{h:[150,115],n:[138,122],p:[94,124],k:[71,134],f:[47,142],e:[138,145],w:[160,145]}},
 polichinelos:{name:"Polichinelos",muscles:"Cardio · Corpo inteiro",type:"time",period:900,front:true,cues:["Salta abrindo pernas e braços ao mesmo tempo.","Aterra suave na ponta dos pés.","Mantém um ritmo constante.","Sem saltos? Abre uma perna de cada vez."],
  A:{h:[100,29],n:[100,44],p:[100,89],k:[105,117],f:[107,145],k1:[95,117],f1:[93,145],e:[111,66],w:[113,88],e1:[89,66],w1:[87,88]},
  B:{h:[100,26],n:[100,41],p:[100,86],k:[112,113],f:[122,141],k1:[88,113],f1:[78,141],e:[120,28],w:[113,8],e1:[80,28],w1:[87,8]}},
 elevacao:{name:"Elevação lateral",muscles:"Ombros",type:"reps",period:2100,front:true,weights:true,cues:["Halteres leves ao lado do corpo.","Eleva os braços até à altura dos ombros.","Cotovelos ligeiramente fletidos.","Desce em 2 segundos, com controlo."],
  A:{h:[100,30],n:[100,45],p:[100,90],k:[105,117],f:[106,145],k1:[95,117],f1:[94,145],e:[111,66],w:[113,88],e1:[89,66],w1:[87,88]},
  B:{h:[100,30],n:[100,45],p:[100,90],k:[105,117],f:[106,145],k1:[95,117],f1:[94,145],e:[121,50],w:[142,47],e1:[79,50],w1:[58,47]}},
 escaladores:{name:"Escaladores",muscles:"Core · Cardio",type:"time",period:800,cues:["Começa em prancha alta.","Leva um joelho ao peito, depois o outro.","Anca baixa e estável.","Acelera só se mantiveres a técnica."],
  A:{h:[152,95],n:[140,101],p:[96,114],k:[118,124],f:[104,141],k1:[72,127],f1:[48,141],e:[140,123],w:[140,145]},
  B:{h:[152,95],n:[140,101],p:[96,114],k:[72,127],f:[48,141],k1:[118,124],f1:[104,141],e:[140,123],w:[140,145]}},
 remada:{name:"Remada curvada",muscles:"Costas · Bíceps",type:"reps",period:1900,weights:true,cues:["Inclina o tronco à frente com as costas direitas.","Joelhos ligeiramente fletidos.","Puxa os halteres em direção à anca.","Aperta as omoplatas no topo."],
  A:{h:[140,63],n:[128,71],p:[90,94],k:[100,119],f:[96,145],e:[128,93],w:[128,115]},
  B:{h:[140,63],n:[128,71],p:[90,94],k:[100,119],f:[96,145],e:[110,82],w:[118,101]}},
 coice:{name:"Coice de glúteo",muscles:"Glúteos",type:"reps",period:1700,cues:["De quatro apoios, mãos sob os ombros.","Leva o calcanhar em direção ao teto.","Não arqueies a lombar.","Faz todas as repetições de um lado e troca."],
  A:{h:[148,103],n:[136,110],p:[92,112],k:[92,140],f:[64,143],k1:[90,140],f1:[62,143],e:[136,128],w:[136,145]},
  B:{h:[148,103],n:[136,110],p:[92,112],k:[66,98],f:[54,72],k1:[90,140],f1:[62,143],e:[136,128],w:[136,145]}},
 superman:{name:"Elevação de pernas de bruços",muscles:"Glúteos · Lombar",type:"reps",cues:["Deitada de barriga para baixo, testa apoiada nas mãos.","Contrai os glúteos e eleva as duas pernas esticadas.","Segura 1 segundo em cima.","Desce devagar, sem deixar cair."]},
 lateral:{name:"Elevação lateral da perna",muscles:"Pernas · Anca",type:"reps",cues:["Deitada de lado, cabeça apoiada no braço.","Pernas esticadas, uma sobre a outra.","Eleva a perna de cima até cerca de 45°.","Desce com controlo. Troca de lado no fim da série."]},
 abdominal:{name:"Abdominal",muscles:"Abdominais",type:"reps",period:1700,cues:["Deitada, joelhos fletidos.","Mãos atrás da cabeça, sem puxar o pescoço.","Eleva os ombros do chão a expirar.","Desce devagar."],
  A:{h:[40,134],n:[53,138],p:[96,140],k:[118,118],f:[134,145],e:[56,124],w:[44,128]},
  B:{h:[52,112],n:[61,123],p:[96,140],k:[118,118],f:[134,145],e:[70,108],w:[54,110]}}
};
const MEDIA=(window.NUVIFIT_CFG?window.NUVIFIT_CFG.url+"/storage/v1/object/public/media/v1/":"");
const VID=new Set(["agachamento", "afundo", "afundo_atras", "bulgaro", "sumo", "salto_agach", "ponte", "ponte_1perna", "coice", "lateral", "pm_romeno_h", "step_up", "gemeos", "monster_walk", "flexao", "abdominal", "superman", "prancha", "polichinelos", "escaladores", "elevacao", "remada", "flexao_incl", "remada_1braco", "press_ombros", "elev_frontal", "aberturas_inv", "band_pull", "curl_biceps", "curl_martelo", "dead_bug", "triceps_haltere", "fundos_cadeira", "prancha_lateral", "abd_bicicleta", "abd_invertido", "rotacao_russa", "flutter", "skipping", "calcanhares"]);
/* ---------- yoga e Pilates: exercícios explicativos ---------- */
const FX={
 yoga_montanha:{c:"yoga",n:"Montanha",en:"Mountain",o:"Tadasana",l:1,z:["Postura","Pernas"],zEn:["Posture","Legs"],
  s:["De pé, pés juntos ou à largura das ancas, peso igual nos dois pés.","Estica as pernas sem trancar os joelhos e alonga a coluna.","Ombros para trás e para baixo, braços ao lado do corpo, palmas para a frente."],
  sEn:["Stand with feet together or hip-width apart, weight even on both feet.","Straighten your legs without locking the knees and lengthen your spine.","Shoulders back and down, arms by your sides, palms facing forward."],
  b:["cresce pelo topo da cabeça","solta os ombros"],bEn:["grow through the crown of your head","relax your shoulders"],
  e:["Peso todo nos calcanhares.","Barriga solta e costas arqueadas."],eEn:["All your weight on your heels.","Belly loose and lower back arched."],
  f:"Encosta as costas a uma parede.",fEn:"Stand with your back against a wall.",d:"Fecha os olhos e mantém o equilíbrio.",dEn:"Close your eyes and keep your balance."},
 yoga_cao:{c:"yoga",n:"Cão a olhar para baixo",en:"Downward dog",o:"Adho Mukha Svanasana",l:1,z:["Posterior da coxa","Gémeos","Ombros"],zEn:["Hamstrings","Calves","Shoulders"],
  s:["Começa de gatas, mãos à largura dos ombros e joelhos à largura das ancas.","Encaixa os dedos dos pés e sobe a anca para trás e para cima, em V invertido.","Empurra o chão com as mãos e leva os calcanhares em direção ao chão, sem forçar."],
  sEn:["Start on all fours, hands shoulder-width apart and knees hip-width apart.","Tuck your toes and lift your hips up and back into an inverted V.","Press the floor away and let your heels sink towards the floor, without forcing."],
  b:["alonga a coluna","leva a anca mais para trás"],bEn:["lengthen your spine","send your hips further back"],
  e:["Costas arredondadas: dobra os joelhos para manter a coluna longa.","Ombros colados às orelhas."],eEn:["Rounded back: bend your knees to keep the spine long.","Shoulders hunched up to your ears."],
  f:"Joelhos dobrados e mãos num banco ou sofá.",fEn:"Knees bent and hands on a bench or sofa.",d:"Eleva uma perna de cada vez, alternando.",dEn:"Lift one leg at a time, alternating."},
 yoga_crianca:{c:"yoga",n:"Postura da criança",en:"Child's pose",o:"Balasana",l:1,z:["Lombar","Ancas","Relaxar"],zEn:["Lower back","Hips","Relaxation"],
  s:["Ajoelha-te e senta-te sobre os calcanhares, joelhos ligeiramente afastados.","Inclina o tronco para a frente e estica os braços no tapete.","Pousa a testa no tapete e deixa o peito descer entre as coxas."],
  sEn:["Kneel and sit back on your heels, knees slightly apart.","Fold your torso forward and stretch your arms along the mat.","Rest your forehead on the mat and let your chest sink between your thighs."],
  b:["sente as costas a abrir","solta o peso no tapete"],bEn:["feel your back expand","let your weight sink into the mat"],
  e:["Forçar a anca até aos calcanhares.","Prender a respiração."],eEn:["Forcing your hips down to your heels.","Holding your breath."],
  f:"Põe uma almofada entre as coxas e os calcanhares.",fEn:"Place a cushion between your thighs and heels.",d:"Leva as mãos para um lado e depois para o outro, para alongar a lateral.",dEn:"Walk your hands to one side and then the other to stretch your sides."},
 yoga_cobra:{c:"yoga",n:"Cobra",en:"Cobra",o:"Bhujangasana",l:1,z:["Coluna","Peito","Lombar"],zEn:["Spine","Chest","Lower back"],
  s:["Deita-te de barriga para baixo, mãos ao lado do peito e cotovelos junto ao corpo.","Empurra o chão e levanta a cabeça e o peito, com a anca no tapete.","Ombros longe das orelhas, cotovelos ligeiramente dobrados, olhar em frente."],
  sEn:["Lie face down, hands beside your chest and elbows close to your body.","Press into the floor and lift your head and chest, hips staying on the mat.","Shoulders away from your ears, elbows slightly bent, gaze forward."],
  b:["sobe o peito","desce devagar"],bEn:["lift your chest","lower slowly"],
  e:["Esticar os braços por completo e apertar a lombar.","Atirar a cabeça para trás."],eEn:["Locking your arms straight and pinching the lower back.","Throwing your head back."],
  f:"Apoia os antebraços no chão (esfinge).",fEn:"Rest on your forearms (sphinx).",d:"Levanta as mãos do chão por um instante.",dEn:"Lift your hands off the floor for a moment."},
 yoga_arvore:{c:"yoga",n:"Árvore",en:"Tree",o:"Vrksasana",l:1,two:1,z:["Equilíbrio","Pernas","Ancas"],zEn:["Balance","Legs","Hips"],
  s:["De pé, passa o peso para uma perna.","Apoia a planta do outro pé na barriga da perna ou na coxa, nunca no joelho.","Junta as mãos à frente do peito e, se te sentires estável, leva-as acima da cabeça. Depois troca de perna."],
  sEn:["Standing, shift your weight onto one leg.","Place the sole of the other foot on your calf or thigh, never on the knee.","Bring your hands together at your chest and, if steady, raise them overhead. Then switch legs."],
  b:["cresce para cima","fixa o olhar num ponto"],bEn:["grow taller","fix your gaze on one point"],
  e:["Pé encostado ao joelho.","Anca a cair para o lado."],eEn:["Foot pressing on the knee.","Hip dropping out to the side."],
  f:"Apoia os dedos do pé no chão, junto ao tornozelo.",fEn:"Keep your toes on the floor next to your ankle.",d:"Fecha os olhos por alguns segundos.",dEn:"Close your eyes for a few seconds."},
 yoga_guerreiro1:{c:"yoga",n:"Guerreiro I",en:"Warrior I",o:"Virabhadrasana I",l:2,two:1,z:["Pernas","Glúteos","Ombros"],zEn:["Legs","Glutes","Shoulders"],
  s:["De pé, dá um passo largo atrás e roda o pé de trás cerca de 45°.","Dobra o joelho da frente até ficar por cima do tornozelo; a perna de trás fica esticada.","Peito virado para a frente e braços esticados acima da cabeça. Depois troca de lado."],
  sEn:["From standing, take a big step back and turn the back foot out about 45°.","Bend the front knee over the ankle; keep the back leg straight.","Chest facing forward and arms reaching overhead. Then switch sides."],
  b:["sobe os braços","afunda a anca"],bEn:["reach your arms up","sink your hips"],
  e:["Joelho da frente a passar a ponta do pé.","Lombar muito arqueada."],eEn:["Front knee going past the toes.","Lower back over-arched."],
  f:"Passo mais curto e mãos na anca.",fEn:"Shorter stance and hands on hips.",d:"Desce mais a anca e segura mais tempo.",dEn:"Sink lower and hold for longer."},
 yoga_guerreiro2:{c:"yoga",n:"Guerreiro II",en:"Warrior II",o:"Virabhadrasana II",l:2,two:1,z:["Pernas","Ancas","Braços"],zEn:["Legs","Hips","Arms"],
  s:["Afasta bem as pernas, roda o pé da frente para fora e o de trás ligeiramente para dentro.","Dobra o joelho da frente por cima do tornozelo.","Abre os braços à altura dos ombros e olha por cima da mão da frente. Depois troca de lado."],
  sEn:["Step your feet wide, turn the front foot out and the back foot slightly in.","Bend the front knee over the ankle.","Open your arms at shoulder height and look over your front hand. Then switch sides."],
  b:["alonga os braços","afunda o joelho"],bEn:["reach through your arms","bend deeper into the knee"],
  e:["Tronco inclinado para a frente.","Joelho da frente a cair para dentro."],eEn:["Torso leaning forward.","Front knee collapsing inwards."],
  f:"Dobra menos o joelho da frente.",fEn:"Bend the front knee less.",d:"Desce até a coxa da frente ficar paralela ao chão.",dEn:"Lower until your front thigh is parallel to the floor."},
 yoga_triangulo:{c:"yoga",n:"Triângulo",en:"Triangle",o:"Trikonasana",l:2,two:1,z:["Lateral do tronco","Posterior da coxa","Ancas"],zEn:["Side body","Hamstrings","Hips"],
  s:["Pernas afastadas e esticadas, pé da frente rodado para fora, braços abertos.","Estende o tronco por cima da perna da frente e desce a mão até à canela.","Leva o outro braço ao teto e abre o peito. Depois troca de lado."],
  sEn:["Legs wide and straight, front foot turned out, arms open.","Reach your torso over the front leg and lower your hand to your shin.","Raise the other arm to the ceiling and open your chest. Then switch sides."],
  b:["alonga a lateral","abre o peito"],bEn:["lengthen your side","open your chest"],
  e:["Dobrar o tronco para a frente em vez de para o lado.","Forçar a mão até ao chão."],eEn:["Folding forward instead of to the side.","Forcing your hand to the floor."],
  f:"Apoia a mão num bloco ou numa cadeira.",fEn:"Rest your hand on a block or chair.",d:"Olha para a mão de cima.",dEn:"Look up at your top hand."},
 yoga_cadeira:{c:"yoga",n:"Cadeira",en:"Chair",o:"Utkatasana",l:2,z:["Pernas","Glúteos","Core"],zEn:["Legs","Glutes","Core"],
  s:["De pé, pés juntos.","Dobra os joelhos e leva a anca para trás, como se te fosses sentar.","Sobe os braços acima da cabeça, peso nos calcanhares e costas longas."],
  sEn:["Stand with your feet together.","Bend your knees and push your hips back as if sitting down.","Raise your arms overhead, weight in your heels, back long."],
  b:["sobe os braços","desce a anca"],bEn:["reach your arms up","lower your hips"],
  e:["Joelhos à frente dos dedos dos pés.","Costas muito arqueadas."],eEn:["Knees in front of your toes.","Back over-arched."],
  f:"Desce pouco e põe as mãos nas coxas.",fEn:"Lower only a little with hands on your thighs.",d:"Desce mais e fica em pontas dos pés.",dEn:"Sink lower and rise onto your toes."},
 yoga_ponte:{c:"yoga",n:"Ponte",en:"Bridge",o:"Setu Bandha Sarvangasana",l:1,z:["Glúteos","Lombar","Peito"],zEn:["Glutes","Lower back","Chest"],
  s:["Deitada de costas, joelhos dobrados e pés no chão à largura das ancas.","Empurra com os pés e eleva a anca até joelhos, anca e ombros ficarem em linha.","Mantém os glúteos firmes e desce devagar no fim."],
  sEn:["Lie on your back, knees bent and feet hip-width apart on the floor.","Press through your feet and lift your hips until knees, hips and shoulders line up.","Keep your glutes firm and lower slowly at the end."],
  b:["sobe a anca","desce vértebra a vértebra"],bEn:["lift your hips","lower one vertebra at a time"],
  e:["Joelhos a abrir para fora.","Peso no pescoço."],eEn:["Knees falling outwards.","Weight on your neck."],
  f:"Sobe só um pouco e segura menos tempo.",fEn:"Lift only a little and hold for less time.",d:"Entrelaça as mãos por baixo do corpo.",dEn:"Clasp your hands underneath your body."},
 pil_cem:{c:"pil",n:"O Cem",en:"The Hundred",o:"The Hundred",l:2,z:["Core","Respiração"],zEn:["Core","Breathing"],
  s:["Deitada de costas, leva as pernas a 90°, joelhos dobrados.","Estica os braços ao lado do corpo, a pairar sobre o tapete.","Bate os braços para cima e para baixo em movimentos pequenos: 5 batidas a inspirar e 5 a expirar."],
  sEn:["Lie on your back with your legs lifted to 90°, knees bent.","Reach your arms long by your sides, hovering above the mat.","Pump your arms up and down in small beats: 5 beats breathing in and 5 breathing out."],
  b:["5 batidas","5 batidas"],bEn:["5 beats","5 beats"],
  e:["Lombar a sair do tapete.","Braços a bater com os ombros tensos."],eEn:["Lower back lifting off the mat.","Pumping with tense shoulders."],
  f:"Cabeça pousada e pés no chão.",fEn:"Head down and feet on the floor.",d:"Levanta a cabeça e os ombros e estica as pernas a 45°.",dEn:"Lift your head and shoulders and straighten your legs to 45°."},
 pil_rollup:{c:"pil",n:"Rolamento para cima",en:"Roll up",o:"Roll Up",l:2,z:["Core","Coluna"],zEn:["Core","Spine"],
  s:["Deitada de costas, pernas esticadas e braços acima da cabeça.","Leva os braços ao teto e enrola a coluna até ficares sentada, inclinada sobre as pernas.","Desenrola devagar até voltares a deitar-te."],
  sEn:["Lie on your back, legs straight and arms overhead.","Bring your arms to the ceiling and roll up through your spine until seated, reaching over your legs.","Roll back down slowly to lying."],
  b:["prepara","enrola a coluna"],bEn:["prepare","roll through your spine"],
  e:["Subir de uma vez, com balanço.","Levantar os pés do chão."],eEn:["Jerking up with momentum.","Lifting your feet off the floor."],
  f:"Dobra os joelhos e ajuda com as mãos atrás das coxas.",fEn:"Bend your knees and help with your hands behind your thighs.",d:"Faz o movimento mais lento, com os braços sempre esticados.",dEn:"Move more slowly with your arms always straight."},
 pil_uma_perna:{c:"pil",n:"Alongamento de uma perna",en:"Single leg stretch",o:"Single Leg Stretch",l:1,two:1,z:["Core","Ancas"],zEn:["Core","Hips"],
  s:["Deitada de costas, cabeça e omoplatas levantadas, os dois joelhos ao peito.","Estica uma perna a 45° e puxa o outro joelho ao peito: mão do mesmo lado no tornozelo, a outra no joelho.","Troca de perna e de mãos com ritmo, com a lombar sempre no tapete."],
  sEn:["Lie on your back, head and shoulder blades lifted, both knees to your chest.","Extend one leg to 45° and pull the other knee in: same-side hand on the ankle, the other on the knee.","Switch legs and hands with rhythm, keeping your lower back on the mat."],
  b:["começa a troca","estica a perna"],bEn:["start the switch","extend the leg"],
  e:["Perna esticada demasiado baixa e lombar a arquear.","Puxar o pescoço."],eEn:["Extended leg too low and lower back arching.","Straining your neck."],
  f:"Cabeça pousada no tapete e perna esticada mais alta.",fEn:"Head on the mat and the extended leg higher.",d:"Baixa a perna esticada sem a lombar sair do tapete.",dEn:"Lower the extended leg without your lower back lifting."},
 pil_circulos:{c:"pil",n:"Círculos com uma perna",en:"Single leg circles",o:"Leg Circles",l:1,two:1,z:["Ancas","Core"],zEn:["Hips","Core"],
  s:["Deitada de costas, braços ao lado do corpo, uma perna esticada para o teto.","Desenha círculos pequenos com a perna, a cruzar o corpo e a voltar ao topo.","A anca não se mexe. Faz nos dois sentidos e depois troca de perna."],
  sEn:["Lie on your back, arms by your sides, one leg pointing to the ceiling.","Draw small circles with the leg, crossing your body and returning to the top.","Keep your hips still. Circle both ways, then switch legs."],
  b:["cruza o corpo","volta ao topo"],bEn:["cross your body","return to the top"],
  e:["Círculos grandes demais e a anca a rodar.","Ombros a sair do tapete."],eEn:["Circles too big, hips rolling.","Shoulders lifting off the mat."],
  f:"Dobra a perna que está no chão.",fEn:"Bend the leg on the floor.",d:"Faz círculos maiores, sem mexer a anca.",dEn:"Make bigger circles without moving your hips."},
 pil_bola:{c:"pil",n:"Rolar como uma bola",en:"Rolling like a ball",o:"Rolling Like a Ball",l:2,z:["Core","Coluna","Equilíbrio"],zEn:["Core","Spine","Balance"],
  s:["Sentada, joelhos ao peito e mãos nas canelas, pés levantados.","Arredonda as costas e rola para trás até às omoplatas.","Rola para a frente e para em equilíbrio, sem pousar os pés."],
  sEn:["Seated, knees to your chest and hands on your shins, feet lifted.","Round your back and roll back to your shoulder blades.","Roll forward and balance without touching your feet down."],
  b:["rola para trás","volta ao equilíbrio"],bEn:["roll back","return to balance"],
  e:["Rolar até ao pescoço.","Abrir a forma de bola a meio."],eEn:["Rolling onto your neck.","Opening out of the ball shape mid-roll."],
  f:"Mantém o equilíbrio sem rolar.",fEn:"Hold the balance without rolling.",d:"Aproxima mais os calcanhares dos glúteos.",dEn:"Draw your heels closer to your glutes."},
 pil_ponte_ombros:{c:"pil",n:"Ponte de ombros",en:"Shoulder bridge",o:"Shoulder Bridge",l:2,two:1,z:["Glúteos","Posterior da coxa","Core"],zEn:["Glutes","Hamstrings","Core"],
  s:["Deitada de costas, joelhos dobrados e pés no chão.","Eleva a anca em ponte.","Estica uma perna para o teto e desce-a e sobe-a com a anca firme. Depois troca de perna."],
  sEn:["Lie on your back, knees bent and feet on the floor.","Lift your hips into a bridge.","Extend one leg to the ceiling, lower and lift it with your hips steady. Then switch legs."],
  b:["sobe a perna","desce a perna"],bEn:["lift the leg","lower the leg"],
  e:["Anca a descer quando a perna se mexe.","Peso no pescoço."],eEn:["Hips dropping as the leg moves.","Weight on your neck."],
  f:"Faz a ponte com os dois pés no chão.",fEn:"Do the bridge with both feet down.",d:"Fletes o pé quando a perna desce.",dEn:"Flex your foot as the leg lowers."},
 pil_natacao:{c:"pil",n:"Natação",en:"Swimming",o:"Swimming",l:2,z:["Costas","Glúteos","Ombros"],zEn:["Back","Glutes","Shoulders"],
  s:["Deitada de barriga para baixo, braços esticados à frente e pernas atrás.","Levanta ligeiramente os braços, o peito e as pernas, olhar para o chão.","Bate braço e perna contrários, em movimentos pequenos e rápidos."],
  sEn:["Lie face down, arms reaching forward and legs back.","Lift your arms, chest and legs slightly, gaze down.","Flutter opposite arm and leg in small, quick movements."],
  b:["5 batidas","5 batidas"],bEn:["5 beats","5 beats"],
  e:["Levantar demasiado a cabeça.","Dobrar os joelhos."],eEn:["Lifting your head too high.","Bending your knees."],
  f:"Levanta só um braço e a perna contrária, devagar.",fEn:"Lift just one arm and the opposite leg, slowly.",d:"Acelera o ritmo sem perder a forma.",dEn:"Speed up without losing form."},
 pil_prancha:{c:"pil",n:"Prancha",en:"Plank",o:"Plank",l:1,z:["Core","Ombros"],zEn:["Core","Shoulders"],
  s:["Começa de gatas, mãos debaixo dos ombros.","Estica uma perna e depois a outra até ficares em prancha.","Corpo em linha reta da cabeça aos calcanhares, abdómen firme."],
  sEn:["Start on all fours, hands under your shoulders.","Step one leg back and then the other into a plank.","Body in a straight line from head to heels, abs firm."],
  b:["mantém","firma o abdómen"],bEn:["hold","brace your abs"],
  e:["Anca a descer.","Ombros à frente das mãos."],eEn:["Hips sagging.","Shoulders ahead of your hands."],
  f:"Apoia os joelhos no chão.",fEn:"Rest your knees on the floor.",d:"Levanta um pé de cada vez.",dEn:"Lift one foot at a time."},
 pil_pontape:{c:"pil",n:"Pontapé lateral",en:"Side kick",o:"Side Kick",l:1,two:1,z:["Glúteos","Ancas","Core"],zEn:["Glutes","Hips","Core"],
  s:["Deitada de lado, cabeça apoiada na mão, pernas esticadas um pouco à frente do corpo.","Levanta a perna de cima à altura da anca.","Leva-a à frente com o pé fletido e atrás com o pé esticado. Depois troca de lado."],
  sEn:["Lie on your side, head on your hand, legs straight slightly in front of your body.","Lift the top leg to hip height.","Swing it forward with a flexed foot and back with a pointed foot. Then switch sides."],
  b:["perna à frente","perna atrás"],bEn:["leg forward","leg back"],
  e:["Tronco a balançar com a perna.","Perna demasiado alta."],eEn:["Torso rocking with the leg.","Leg too high."],
  f:"Dobra a perna de baixo.",fEn:"Bend the bottom leg.",d:"Duas batidas à frente antes de levar a perna atrás.",dEn:"Two pulses forward before taking the leg back."},
 pil_serra:{c:"pil",n:"Serra",en:"Saw",o:"Saw",l:1,z:["Coluna","Posterior da coxa","Rotação"],zEn:["Spine","Hamstrings","Rotation"],
  s:["Sentada, pernas esticadas e afastadas, braços abertos à altura dos ombros.","Roda o tronco para um lado e leva a mão contrária em direção ao pé.","Volta ao centro e repete para o outro lado."],
  sEn:["Sit with legs straight and wide, arms open at shoulder height.","Twist to one side and reach your opposite hand towards your foot.","Return to centre and repeat on the other side."],
  b:["cresce e roda","serra em direção ao pé"],bEn:["sit tall and twist","saw towards your foot"],
  e:["Costas arredondadas antes de rodar.","Anca a sair do tapete."],eEn:["Rounding your back before twisting.","Hips lifting off the mat."],
  f:"Senta-te numa almofada e dobra os joelhos.",fEn:"Sit on a cushion and bend your knees.",d:"Vai mais longe com a mão, sem levantar a anca.",dEn:"Reach further without lifting your hips."}
};
const FLOWS=[
 {id:"y_manha",c:"yoga",n:"Yoga para começar o dia",en:"Yoga to start the day",free:1,z:["Coluna","Ombros"],zEn:["Spine","Shoulders"],ex:["yoga_montanha","yoga_cao","yoga_cobra","yoga_crianca","yoga_guerreiro2","yoga_montanha"]},
 {id:"y_forca",c:"yoga",n:"Yoga para força e equilíbrio",en:"Yoga for strength and balance",z:["Pernas","Equilíbrio"],zEn:["Legs","Balance"],ex:["yoga_montanha","yoga_cadeira","yoga_guerreiro1","yoga_guerreiro2","yoga_triangulo","yoga_arvore","yoga_crianca"]},
 {id:"y_relax",c:"yoga",n:"Yoga para relaxar",en:"Yoga to unwind",z:["Relaxar","Lombar"],zEn:["Relaxation","Lower back"],ex:["yoga_crianca","yoga_cobra","yoga_cao","yoga_ponte","yoga_crianca"]},
 {id:"p_core",c:"pil",n:"Pilates para o core",en:"Pilates for your core",free:1,z:["Core","Postura"],zEn:["Core","Posture"],ex:["pil_cem","pil_rollup","pil_uma_perna","pil_bola","pil_prancha","pil_natacao"]},
 {id:"p_total",c:"pil",n:"Pilates para o corpo todo",en:"Full-body Pilates",z:["Glúteos","Core"],zEn:["Glutes","Core"],ex:["pil_rollup","pil_circulos","pil_ponte_ombros","pil_pontape","pil_serra","pil_natacao","pil_prancha"]}
];
const FX_HOLD=40,FX_HOLD2=60,FX_GAP=8;
let FXF="todas";
function fxT(o,k){return S.lang==="en"&&o[k+"En"]!=null?o[k+"En"]:o[k]}
function fxName(id){const x=FX[id];return S.lang==="en"?x.en:x.n}
function fxSecs(id){return FX[id].two?FX_HOLD2:FX_HOLD}
function flowMins(f){const s=f.ex.reduce((a,id)=>a+fxSecs(id),0)+FX_GAP*(f.ex.length-1);return Math.max(1,Math.round(s/60))}
function flowLocked(f){return !premium()&&!f.free}
function media(id,cls=""){if(VID.has(id)){if(cls)return `<span class="gifbox photo ${cls}"><img src="${MEDIA}exv/${id}.jpg" alt="Demonstração: ${EX[id].name}" loading="lazy"></span>`;return `<span class="gifbox vidbox"><video src="${MEDIA}exv/${id}.mp4" poster="${MEDIA}exv/${id}.jpg" autoplay muted loop playsinline preload="auto" aria-label="Demonstração em vídeo: ${EX[id].name}"></video></span>`}if(EX[id]&&EX[id].photo)return `<span class="gifbox photo ${cls}"><img class="p0" src="${MEDIA}ex/${id}-0.webp" alt="Demonstração: ${EX[id].name}" loading="lazy"><img class="p1" src="${MEDIA}ex/${id}-1.webp" alt="" aria-hidden="true" loading="lazy"></span>`;return ""}
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
let playerPaused=false;

/* ---------- recipes ---------- */
/* ingredient option: [texto, chaves de alergénios/alimentos, nome curto usado nos passos, novo nome do prato?] */
const g=(...o)=>({o});const gopt=(...o)=>({o,opt:true});
const RECIPES=[
 {id:"iogurte",tags:[0,1,2],title:"Iogurte com frutos vermelhos e {2t}",name:"Iogurte grego com frutos vermelhos e granola",meal:"Pequeno-almoço",min:5,kcal:340,p:24,c:38,f:9,goals:["definir","perder"],
  ing:[g(["200 g de iogurte grego natural magro",["lactose"],"o iogurte"],["200 g de iogurte de soja natural",["soja"],"o iogurte"],["200 g de iogurte de coco sem açúcar",[],"o iogurte"]),
   g(["80 g de frutos vermelhos (morangos, mirtilos, amoras)",[],"a fruta"]),
   g(["25 g de granola sem açúcar adicionado",["gluten","aveia_c","frutos_secos","amendoa","avela"],"a granola"],["25 g de flocos de aveia sem glúten, tostados",["aveia_c"],"a aveia tostada"],["25 g de sementes de abóbora tostadas",[],"as sementes de abóbora"]),
   gopt(["1 c. chá de mel",[],"o mel"]),gopt(["Folhas de hortelã",[],"a hortelã"])],
  steps:["Coloca {0} numa taça.","Lava a fruta e corta os morangos ao meio.","Junta {1} e {2} por cima.","Termina com {3} e {4}."]},
 {id:"tosta",tags:[0,1,2],title:"Tosta de {1t} com {2t}",name:"Tosta de abacate com ovo escalfado",meal:"Pequeno-almoço",min:10,kcal:360,p:16,c:28,f:20,goals:["perder","definir"],
  ing:[g(["1 fatia grande de pão integral",["gluten","trigo"],"o pão"],["1 fatia de pão sem glúten",[],"o pão"]),
   g(["½ abacate maduro",["abacate"],"o abacate"],["3 c. sopa de húmus",["sesamo","grao"],"o húmus"],["2 c. sopa de queijo fresco batido",["lactose","queijo"],"o queijo fresco"]),
   g(["1 ovo",["ovo"],"o ovo","Tosta de abacate com ovo escalfado","Escalfa o ovo 3 minutos em água a ferver em lume brando, fazendo um remoinho"],["2 fatias de tomate grelhado",[],"o tomate","Tosta com tomate grelhado","Grelha as fatias de tomate 2 minutos de cada lado"],["60 g de tofu esmagado e salteado",["soja","tofu"],"o tofu","Tosta com tofu salteado","Esmaga o tofu e salteia-o 3 minutos com uma pitada de curcuma"]),
   g(["Sumo de ½ limão",[],"o limão"]),g(["Flocos de malagueta, sal e pimenta",[],"a malagueta"]),
   gopt(["Rebentos ou coentros",["coentros"],"os rebentos"],["Rebentos ou cebolinho",[],"os rebentos"])],
  steps:["Torra {0}.","Esmaga {1} com {3}, sal e pimenta.","{2c}.","Barra a tosta, coloca {2} por cima e tempera com {4}.","Decora com {5}."]},
 {id:"salmao",tags:[0,1,2,3,4],title:"Bowl de {0t}, {1t} e {4t}",name:"Bowl de salmão, quinoa e edamame",meal:"Almoço",min:25,kcal:560,p:38,c:42,f:24,goals:["massa","definir"],
  ing:[g(["130 g de lombo de salmão",["peixe","salmao"],"o salmão","Bowl de salmão, quinoa e edamame","4 minutos de cada lado"],["130 g de peito de frango",["frango"],"o frango","Bowl de frango com legumes","6 minutos de cada lado, até não ter partes rosadas"],["150 g de tofu firme",["soja","tofu"],"o tofu","Bowl de tofu com legumes","em cubos, até dourar"]),
   g(["60 g de quinoa (crua)",["quinoa"],"a quinoa"],["60 g de arroz integral (cru)",[],"o arroz"]),
   gopt(["½ abacate",["abacate"],"o abacate"]),g(["½ pepino",[],"o pepino"]),
   g(["60 g de edamame descascado",["soja"],"o edamame"],["60 g de ervilhas",[],"as ervilhas"]),
   g(["1 c. sopa de molho de soja reduzido em sal",["soja","gluten","trigo"],"o molho de soja"],["Sumo de ½ limão e 1 fio de azeite",[],"o limão com azeite"]),
   gopt(["Sementes de sésamo",["sesamo"],"o sésamo"],["Cebolinho picado",[],"o cebolinho"])],
  steps:["Coze {1} conforme a embalagem (cerca de 12 a 15 minutos).","Tempera {0} com sal e pimenta e grelha {0c}.","Coze {4} 3 minutos.","Monta a taça com {1}, {0}, {2}, {3} e {4}.","Rega com {5} e termina com {6}."]},
 {id:"frango",tags:[0,1,2],title:"{0T} grelhado com batata-doce e {2t}",name:"Frango grelhado com batata-doce e brócolos",meal:"Jantar",min:35,kcal:480,p:45,c:45,f:10,goals:["massa","definir","perder"],
  ing:[g(["150 g de peito de frango",["frango"],"o frango","Frango grelhado com batata-doce e brócolos","5 a 6 minutos de cada lado"],["150 g de lombo de salmão",["peixe","salmao"],"o salmão","Salmão grelhado com batata-doce","4 minutos de cada lado"],["150 g de tofu firme",["soja","tofu"],"o tofu","Tofu grelhado com batata-doce","em fatias, até dourar"]),
   g(["200 g de batata-doce",[],"a batata-doce"]),
   g(["150 g de brócolos",["brocolos"],"os brócolos"],["150 g de feijão-verde",[],"o feijão-verde"]),
   g(["1 c. sopa de azeite",[],"o azeite"]),g(["1 dente de alho, paprika e limão",[],"o alho e a paprika"]),g(["Sal e pimenta",[],"sal e pimenta"])],
  steps:["Pré-aquece o forno a 200 °C.","Corta {1} em gomos, tempera com metade do azeite e paprika e assa 25 minutos.","Tempera {0} com {4} e grelha {0c}.","Coze {2} a vapor 5 minutos.","Serve tudo com o resto do azeite."]},
 {id:"batido",tags:[3,1,2,4],title:"Batido verde de {3t}, {1t} e {2t}",name:"Batido verde de espinafres, banana e kiwi",meal:"Lanche",min:5,kcal:250,p:6,c:46,f:6,goals:["perder"],
  ing:[g(["150 ml de bebida de amêndoa sem açúcar",["frutos_secos","amendoa"],"a bebida vegetal"],["150 ml de bebida de arroz",[],"a bebida de arroz"]),
   g(["1 banana",["banana"],"a banana"],["½ manga",[],"a manga"]),
   g(["1 kiwi",["kiwi"],"o kiwi"],["80 g de ananás",[],"o ananás"]),
   g(["1 mão-cheia de espinafres baby",["espinafres"],"os espinafres"],["1 mão-cheia de couve kale",[],"a couve kale"]),
   g(["1 c. sopa de sementes de chia",[],"a chia"]),
   gopt(["Opcional: 1 dose de proteína whey (+20 g de proteína)",["lactose"],"a proteína"],["Opcional: 1 dose de proteína de ervilha (+20 g de proteína)",[],"a proteína"])],
  steps:["Descasca {1} e {2}.","Coloca tudo na liquidificadora com {0} e {3}.","Tritura 40 segundos até ficar cremoso.","Serve logo, com gelo se preferires."]},
 {id:"aveia",tags:[0,2,4,5],title:"Papas de aveia frias com {4t} e {5t}",name:"Papas de aveia frias com manteiga de amendoim e banana",meal:"Pequeno-almoço",min:5,kcal:430,p:22,c:52,f:15,goals:["massa"],
  ing:[g(["50 g de flocos de aveia",["gluten","aveia_c"],"a aveia"],["50 g de flocos de aveia certificados sem glúten",["aveia_c"],"a aveia"],["50 g de flocos de quinoa",["quinoa"],"os flocos de quinoa","Papas frias de flocos de quinoa"]),
   g(["150 ml de leite magro",["lactose"],"o leite"],["150 ml de bebida de arroz",[],"a bebida de arroz"]),
   g(["100 g de iogurte grego natural",["lactose"],"o iogurte"],["100 g de iogurte de soja",["soja"],"o iogurte"],["100 g de iogurte de coco",[],"o iogurte"]),
   g(["1 c. sopa de sementes de chia",[],"a chia"]),
   g(["1 c. sopa de manteiga de amendoim 100%",["amendoim"],"a manteiga de amendoim","Papas de aveia frias com manteiga de amendoim e banana"],["1 c. sopa de manteiga de sementes de girassol",[],"a manteiga de girassol","Papas de aveia frias com fruta"]),
   g(["½ banana às rodelas",["banana"],"a banana"],["80 g de frutos vermelhos",[],"os frutos vermelhos"])],
  steps:["Num frasco, mistura {0}, {1}, {2} e {3}.","Fecha e deixa no frigorífico durante a noite (mínimo 4 horas).","De manhã, mexe e junta um pouco de líquido se estiver espesso.","Cobre com {5} e {4}."]},
 {id:"papas",tags:[0,2],title:"Papas de aveia com banana e canela",name:"Papas de aveia com banana e canela",meal:"Pequeno-almoço",min:10,kcal:365,p:14,c:58,f:7,goals:["massa","definir"],
  ing:[g(["40 g de flocos de aveia",["gluten","aveia_c"],"a aveia"],["40 g de flocos de aveia certificados sem glúten",["aveia_c"],"a aveia"]),
   g(["200 ml de leite meio-gordo",["lactose"],"o leite"]),
   g(["1 banana pequena (cerca de 100 g)",["banana"],"a banana"]),
   gopt(["Canela a gosto",[],"a canela"]),
   g(["1 c. chá de sementes de chia (5 g)",[],"as sementes de chia"])],
  steps:["Coloca {0} e {1} num tacho.","Deixa cozinhar em lume brando durante 5 minutos, mexendo.","Junta {2} cortada às rodelas.","Acrescenta {3} e {4}."]},
 {id:"tosta_ovo",tags:[0,1,2],title:"Tosta integral com abacate e ovo",name:"Tosta integral com abacate e ovo",meal:"Pequeno-almoço",min:10,kcal:270,p:11,c:22,f:14,goals:["perder","definir"],
  ing:[g(["2 fatias de pão integral (cerca de 50 g)",["gluten","trigo"],"o pão"]),
   g(["1 ovo",["ovo"],"o ovo"]),
   g(["¼ de abacate (cerca de 40 g)",["abacate"],"o abacate"]),
   gopt(["Tomate a gosto (cerca de 50 g)",[],"o tomate"]),
   gopt(["Pimenta-preta q.b.",[],"a pimenta-preta"])],
  steps:["Coze {1} durante aproximadamente 8 a 10 minutos.","Torra ligeiramente {0}.","Esmaga {2} com um garfo.","Barra o pão com o abacate.","Coloca o ovo às rodelas e acrescenta {3} e {4}."]},
 {id:"iog_kiwi",tags:[0,1,2],title:"Iogurte natural com fruta e aveia",name:"Iogurte natural com fruta e aveia",meal:"Pequeno-almoço",min:5,kcal:315,p:14,c:35,f:12,goals:["perder","definir"],
  ing:[g(["170 g de iogurte natural sem açúcar",["lactose"],"o iogurte"]),
   g(["30 g de flocos de aveia",["gluten","aveia_c"],"a aveia"],["30 g de flocos de aveia certificados sem glúten",["aveia_c"],"a aveia"]),
   g(["1 kiwi (cerca de 75 g)",["kiwi"],"o kiwi"],["1 maçã pequena (cerca de 75 g)",[],"a maçã"]),
   g(["10 g de nozes",["frutos_secos","noz"],"as nozes"]),
   gopt(["Canela a gosto",[],"a canela"])],
  steps:["Coloca {0} numa taça.","Adiciona {1}.","Corta {2} em pedaços pequenos e junta.","Junta {3} partidas.","Finaliza com um pouco de {4}."]},
 {id:"panquecas",tags:[0,2],title:"Panquecas de banana e aveia",name:"Panquecas de banana e aveia",meal:"Pequeno-almoço",min:15,kcal:350,p:15,c:52,f:9,goals:["massa","definir"],
  ing:[g(["1 banana madura (cerca de 120 g)",["banana"],"a banana"]),
   g(["1 ovo",["ovo"],"o ovo"]),
   g(["40 g de farinha de aveia",["gluten","aveia_c"],"a farinha de aveia"],["40 g de farinha de aveia sem glúten",["aveia_c"],"a farinha de aveia"]),
   g(["2 c. sopa de leite (30 ml)",["lactose"],"o leite"]),
   gopt(["Canela a gosto",[],"a canela"])],
  steps:["Esmaga {0} com um garfo.","Junta {1}, {2}, {3} e {4}.","Mistura até obter uma massa homogénea.","Coloca pequenas porções numa frigideira antiaderente.","Cozinha dos dois lados até ficarem douradas.","Podes acompanhar com fruta fresca e iogurte natural."]},
 {id:"pao_queijo",tags:[0,1,2],title:"Pão de mistura com queijo fresco e tomate",name:"Pão de mistura com queijo fresco e tomate",meal:"Pequeno-almoço",min:5,kcal:315,p:10,c:49,f:8,goals:["perder"],
  ing:[g(["1 pão de mistura (50 g)",["gluten","trigo","centeio"],"o pão"]),
   g(["50 g de queijo fresco",["lactose","queijo"],"o queijo fresco"]),
   g(["1 tomate pequeno (cerca de 80 g)",[],"o tomate"]),
   gopt(["Orégãos a gosto",[],"os orégãos"]),
   g(["1 peça de fruta: maçã ou pera (cerca de 150 g)",[],"a fruta"])],
  steps:["Abre {0} ao meio.","Coloca {1} em fatias.","Acrescenta {2} cortado.","Tempera com {3}.","Acompanha com {4}."]},
 {id:"batido_morango",tags:[1,2],title:"Batido de leite, morango e aveia",name:"Batido de leite, morango e aveia",meal:"Pequeno-almoço",min:5,kcal:320,p:14,c:49,f:7,goals:["massa","perder"],
  ing:[g(["200 ml de leite meio-gordo",["lactose"],"o leite"]),
   g(["100 g de morangos",[],"os morangos"]),
   g(["30 g de flocos de aveia",["gluten","aveia_c"],"a aveia"],["30 g de flocos de aveia certificados sem glúten",["aveia_c"],"a aveia"]),
   g(["½ banana (cerca de 60 g)",["banana"],"a banana"]),
   g(["1 c. chá de sementes de linhaça moídas (5 g)",[],"a linhaça"])],
  steps:["Lava bem {1}.","Coloca todos os ingredientes no liquidificador.","Tritura até obter uma mistura cremosa.","Serve de imediato.","Se precisares de uma refeição mais completa, acompanha com uma fatia de pão integral."]},
 {id:"ceia_iogurte",tags:[0,1],title:"Iogurte grego com nozes e canela",name:"Iogurte grego com nozes e canela",meal:"Ceia",min:3,kcal:220,p:19,c:9,f:13,goals:["massa","definir"],adv:"Proteína de digestão lenta antes de dormir, que ajuda a recuperação muscular durante a noite.",
  ing:[g(["170 g de iogurte grego natural magro (2%)",["lactose"],"o iogurte"],["170 g de iogurte de soja natural",["soja"],"o iogurte"]),
   g(["15 g de nozes",["frutos_secos","noz"],"as nozes"],["1 c. sopa de sementes de abóbora (10 g)",[],"as sementes de abóbora"]),
   gopt(["Canela a gosto",[],"a canela"])],
  steps:["Coloca {0} numa taça.","Parte {1} e junta por cima.","Polvilha com {2} e come devagar, cerca de 30 a 60 minutos antes de dormir."]},
 {id:"ceia_quark",tags:[0,1],title:"Queijo fresco batido com frutos vermelhos",name:"Queijo fresco batido com frutos vermelhos",meal:"Ceia",min:3,kcal:175,p:23,c:19,f:1,goals:["massa","definir","perder"],adv:"Muita proteína e pouca gordura: alimenta os músculos durante a noite sem pesar.",
  ing:[g(["200 g de queijo fresco batido magro",["lactose"],"o queijo fresco batido"],["200 g de iogurte de soja natural",["soja"],"o iogurte de soja"]),
   g(["80 g de frutos vermelhos",[],"os frutos vermelhos"]),
   gopt(["1 c. chá de mel (5 g)",[],"o mel"])],
  steps:["Coloca {0} numa taça e mexe até ficar cremoso.","Junta {1} por cima.","Se quiseres, finaliza com {2}."]},
 {id:"ceia_cacau",tags:[0,1,2],title:"Leite morno com cacau e amêndoas",name:"Leite morno com cacau e amêndoas",meal:"Ceia",min:5,kcal:185,p:11,c:14,f:10,goals:["massa"],adv:"Um copo de leite antes de dormir junta proteína e energia, útil para quem quer ganhar massa muscular.",
  ing:[g(["250 ml de leite meio-gordo",["lactose"],"o leite"],["250 ml de bebida de soja sem açúcar",["soja"],"a bebida de soja"]),
   g(["1 c. chá de cacau puro em pó (5 g)",[],"o cacau"]),
   g(["10 g de amêndoas",["frutos_secos","amendoa"],"as amêndoas"],["10 g de sementes de girassol",[],"as sementes de girassol"])],
  steps:["Aquece {0} sem deixar ferver.","Junta {1} e mexe bem até dissolver.","Serve na caneca e acompanha com {2}."]},
 {id:"frango_quinoa",tags:[0, 1],title:"Frango mediterrânico com quinoa e legumes assados",name:"Frango mediterrânico com quinoa e legumes assados",meal:"Almoço",min:30,kcal:572,p:49,c:48,f:17,goals:["massa", "definir"],adv:"Combinação de proteína magra e hidratos de carbono complexos, interessante para a recuperação muscular e a reposição de energia.",
  ing:[g(["150 g de peito de frango",[],"o frango"]),g(["70 g de quinoa (peso em cru)",["quinoa"],"a quinoa"]),g(["½ curgete (cerca de 100 g)",[],"a curgete"]),g(["½ pimento vermelho (cerca de 75 g)",[],"o pimento"]),g(["1 cenoura (cerca de 80 g)",[],"a cenoura"]),g(["1 colher de sopa de azeite (10 g)",[],"o azeite"]),g(["Limão, alho, orégãos e pimenta",[],"o limão, o alho e os orégãos"])],
  steps:["Tempera {0} com alho, limão e orégãos.", "Grelha o frango numa frigideira antiaderente.", "Coze {1} em água.", "Corta {2}, {3} e {4} e assa-os no forno com um fio de azeite.", "Serve o frango fatiado sobre a quinoa, acompanhado pelos legumes."]},
 {id:"almondegas",tags:[0, 1],title:"Almôndegas de peru com esparguete integral e molho de tomate",name:"Almôndegas de peru com esparguete integral e molho de tomate",meal:"Almoço",min:30,kcal:510,p:47,c:53,f:9,goals:["perder", "definir"],adv:"Fornece proteína de qualidade e hidratos de carbono para suportar o treino e a recuperação.",
  ing:[g(["150 g de carne de peru picada (de peito)",[],"o peru"]),g(["75 g de esparguete integral (peso em cru)",["gluten", "trigo"],"o esparguete"]),g(["150 g de tomate triturado natural",[],"o tomate"]),g(["½ cebola (cerca de 50 g)",[],"a cebola"]),g(["1 dente de alho",[],"o alho"]),g(["Salsa e manjericão",[],"a salsa"]),g(["1 colher de chá de azeite (5 g)",[],"o azeite"]),g(["Sal moderado e pimenta",[],"a pimenta"])],
  steps:["Tempera {0} com {4}, {5} e {7}.", "Forma pequenas almôndegas.", "Coloca-as numa frigideira com {6} e deixa dourar.", "Junta {2} e {3} picada.", "Deixa cozinhar durante 15 minutos.", "Coze {1} e serve com o molho."]},
 {id:"vaca_bowl",tags:[0, 1, 4],title:"Bowl de vaca salteada com arroz basmati e legumes",name:"Bowl de vaca salteada com arroz basmati e legumes",meal:"Almoço",min:20,kcal:531,p:39,c:64,f:11,goals:["massa"],adv:"Fornece ferro, zinco, proteína e hidratos de carbono, nutrientes importantes para quem é fisicamente ativa.",
  ing:[g(["140 g de carne de vaca magra",[],"a carne"]),g(["75 g de arroz basmati (peso em cru)",[],"o arroz"]),g(["½ cenoura (cerca de 40 g)",[],"a cenoura"]),g(["½ pimento (cerca de 75 g)",[],"o pimento"]),g(["100 g de brócolos",["brocolos"],"os brócolos"]),g(["1 colher de chá de azeite (5 g)",[],"o azeite"]),g(["Gengibre e alho",[],"o gengibre e o alho"]),gopt(["Molho de soja com teor reduzido de sal (opcional)",["soja", "gluten", "trigo"],"o molho de soja"])],
  steps:["Coze {1}.", "Corta {0} em tiras finas.", "Salteia a carne com {5} e {6}.", "Adiciona {2}, {3} e {4}, cortados.", "Deixa cozinhar até ficarem tenros, mas ligeiramente crocantes. Se quiseres, junta {7}.", "Serve numa taça com o arroz."]},
 {id:"porco_bdoce",tags:[0, 1],title:"Lombinhos de porco com batata-doce e salada crocante",name:"Lombinhos de porco com batata-doce e salada crocante",meal:"Almoço",min:35,kcal:640,p:38,c:77,f:18,goals:["massa"],adv:"A batata-doce fornece hidratos de carbono e o porco fornece proteína, vitaminas do complexo B e minerais.",
  ing:[g(["150 g de lombinho de porco",[],"o porco"]),g(["250 g de batata-doce",[],"a batata-doce"]),g(["Alface (cerca de 50 g)",[],"a alface"]),g(["Tomate (cerca de 100 g)",[],"o tomate"]),g(["Pepino (cerca de 80 g)",[],"o pepino"]),g(["1 colher de sopa de azeite (10 g)",[],"o azeite"]),g(["Alecrim, alho e limão",[],"o alecrim, o alho e o limão"])],
  steps:["Corta {1} em cubos e leva ao forno com metade do azeite e alecrim.", "Tempera {0} com alho e limão.", "Grelha a carne até estar bem cozinhada.", "Prepara a salada com {2}, {3} e {4}.", "Serve tudo junto."]},
 {id:"salmao_selv",tags:[0, 1, 2],title:"Salmão no forno com arroz selvagem e espargos",name:"Salmão no forno com arroz selvagem e espargos",meal:"Almoço",min:25,kcal:724,p:38,c:52,f:39,goals:["massa", "definir"],adv:"O salmão fornece proteína e ácidos gordos ómega-3, e o arroz ajuda a repor a energia.",
  ing:[g(["150 g de salmão",["peixe", "salmao"],"o salmão"]),g(["70 g de arroz selvagem (peso em cru)",[],"o arroz"]),g(["150 g de espargos",[],"os espargos"]),g(["Limão",[],"o limão"]),g(["Alho",[],"o alho"]),g(["1 colher de chá de azeite (5 g)",[],"o azeite"]),g(["Pimenta e salsa",[],"a pimenta e a salsa"])],
  steps:["Tempera {0} com {3}, {4} e pimenta.", "Leva ao forno a 180 °C durante cerca de 15 a 20 minutos, ajustando ao tamanho da posta.", "Coze {1}.", "Cozinha {2} a vapor ou salteia-os ligeiramente com {5}.", "Serve o salmão com o arroz e os espargos."]},
 {id:"bacalhau_bras",tags:[0, 1],title:"Bacalhau à Brás saudável",name:"Bacalhau à Brás saudável",meal:"Almoço",min:25,kcal:442,p:44,c:40,f:11,goals:["perder", "definir"],adv:"Uma versão mais equilibrada de um prato tradicional português, com proteína de elevada qualidade e hidratos de carbono.",
  ing:[g(["150 g de bacalhau demolhado",["peixe"],"o bacalhau"]),g(["200 g de batata",[],"a batata"]),g(["1 ovo",["ovo"],"o ovo"]),g(["1 clara de ovo",["ovo"],"a clara"]),g(["½ cebola (cerca de 50 g)",[],"a cebola"]),g(["Salsa",[],"a salsa"]),g(["1 colher de chá de azeite (5 g)",[],"o azeite"]),gopt(["Azeitonas (opcional)",["azeitonas"],"as azeitonas"])],
  steps:["Coze {0} e desfia-o, retirando peles e espinhas.", "Corta {1} em palitos finos e leva ao forno ou à air fryer, sem fritar em óleo.", "Refoga ligeiramente {4} com {6}.", "Junta o bacalhau e a batata.", "Acrescenta {2} e {3}, batidos.", "Mexe até ficar cremoso e finaliza com {5} e {7}."]},
 {id:"pescada_cuscuz",tags:[0, 1],title:"Pescada com cuscuz integral e legumes mediterrânicos",name:"Pescada com cuscuz integral e legumes mediterrânicos",meal:"Almoço",min:20,kcal:564,p:43,c:58,f:15,goals:["perder", "definir"],adv:"Refeição de preparação fácil, com proteína magra e hidratos de carbono para fornecer energia.",
  ing:[g(["170 g de pescada",["peixe"],"a pescada"]),g(["75 g de cuscuz integral (peso em cru)",["gluten", "trigo"],"o cuscuz"]),g(["½ curgete (cerca de 100 g)",[],"a curgete"]),g(["100 g de tomate-cereja",[],"o tomate-cereja"]),g(["½ pimento amarelo (cerca de 75 g)",[],"o pimento"]),g(["1 colher de sopa de azeite (10 g)",[],"o azeite"]),gopt(["Limão e coentros",["coentros"],"o limão e os coentros"])],
  steps:["Tempera {0} com {6}.", "Cozinha no forno ou a vapor.", "Prepara {1} com água quente, seguindo as instruções da embalagem.", "Salteia {2}, {3} e {4} com {5}.", "Junta tudo num prato e serve."]},
 {id:"atum_pesto",tags:[0, 1, 3],title:"Atum fresco grelhado com massa integral e pesto de espinafres",name:"Atum fresco grelhado com massa integral e pesto de espinafres",meal:"Almoço",min:25,kcal:596,p:59,c:48,f:16,goals:["massa", "definir"],adv:"Combina proteína de elevado valor biológico, hidratos de carbono e gorduras insaturadas.",
  ing:[g(["150 g de atum fresco",["peixe"],"o atum"]),g(["75 g de massa integral (peso em cru)",["gluten", "trigo"],"a massa"]),g(["30 g de espinafres",["espinafres"],"os espinafres"]),g(["10 g de nozes",["frutos_secos", "noz"],"as nozes"]),g(["1 colher de chá de azeite (5 g)",[],"o azeite"]),g(["Sumo de limão",[],"o limão"]),g(["Alho",[],"o alho"])],
  steps:["Coze {1}.", "Tritura {2} com {3}, {6}, {4} e {5}.", "Grelha {0} até estar bem cozinhado por dentro.", "Envolve a massa no pesto.", "Serve com o atum fatiado."]},
 {id:"grao_bowl",tags:[0, 1, 2],title:"Bowl de grão-de-bico, ovo e batata-doce com molho de iogurte",name:"Bowl de grão-de-bico, ovo e batata-doce com molho de iogurte",meal:"Almoço",min:25,kcal:673,p:30,c:82,f:21,goals:["massa", "definir"],adv:"Fornece proteína, fibra, ferro, hidratos de carbono e vários micronutrientes. É uma excelente alternativa para variar as fontes de proteína.",
  ing:[g(["150 g de grão-de-bico cozido",["grao"],"o grão"]),g(["2 ovos",["ovo"],"os ovos"]),g(["180 g de batata-doce",[],"a batata-doce"]),g(["½ pepino (cerca de 100 g)",[],"o pepino"]),g(["1 tomate (cerca de 120 g)",[],"o tomate"]),g(["50 g de iogurte natural",["lactose"],"o iogurte"]),g(["Limão, hortelã e pimenta",[],"o limão, a hortelã e a pimenta"]),g(["1 colher de chá de azeite (5 g)",[],"o azeite"])],
  steps:["Coze {1} durante 8 a 10 minutos.", "Corta {2} em cubos e assa no forno ou na air fryer.", "Coloca {0} numa frigideira com {7} e especiarias.", "Mistura {5} com {6}.", "Coloca o grão, a batata-doce, {3} e {4} numa taça.", "Junta os ovos cortados ao meio e o molho de iogurte."]},
 {id:"risotto",tags:[1, 2, 3],title:"Risotto de cogumelos, ervilhas e parmesão",name:"Risotto de cogumelos, ervilhas e parmesão",meal:"Almoço",min:30,kcal:555,p:25,c:72,f:16,goals:["massa"],adv:"Fornece hidratos de carbono para energia, fibra e proteína de origem vegetal e láctea. Para mais proteína, acompanha com uma porção de queijo fresco ou skyr natural.",
  ing:[g(["80 g de arroz para risotto (peso em cru)",[],"o arroz"]),g(["100 g de cogumelos frescos",[],"os cogumelos"]),g(["80 g de ervilhas",[],"as ervilhas"]),g(["30 g de parmesão",["lactose", "queijo"],"o parmesão"]),g(["½ cebola (cerca de 50 g)",[],"a cebola"]),g(["1 colher de chá de azeite (5 g)",[],"o azeite"]),g(["400 ml de caldo de legumes com pouco sal",[],"o caldo"]),g(["Salsa e pimenta",[],"a salsa e a pimenta"])],
  steps:["Refoga {4} com {5}.", "Adiciona {1} laminados.", "Junta {0} e envolve.", "Acrescenta {6} aos poucos, mexendo.", "A meio da cozedura, junta {2}.", "Quando o arroz estiver cremoso e cozido, adiciona {3}.", "Finaliza com {7}."]},
 {id:"lentilhas",tags:[0,1,5,6],title:"Sopa de lentilhas vermelhas com especiarias",name:"Sopa de lentilhas vermelhas com iogurte e coentros",meal:"Almoço",min:30,kcal:390,p:21,c:58,f:7,goals:["perder","definir"],
  ing:[g(["80 g de lentilhas vermelhas",["lentilhas"],"as lentilhas"]),g(["1 cebola e 1 cenoura",[],"a cebola e a cenoura"]),g(["1 dente de alho",[],"o alho"]),
   g(["1 c. chá de cominhos e ½ de curcuma",[],"as especiarias"]),g(["700 ml de caldo de legumes caseiro",[],"o caldo"]),
   gopt(["1 c. sopa de iogurte natural",["lactose"],"o iogurte"],["1 c. sopa de iogurte de coco",[],"o iogurte"]),
   gopt(["Coentros frescos e limão",["coentros"],"os coentros"],["Salsa fresca e limão",[],"a salsa"])],
  steps:["Pica {1} e {2} e aloura 5 minutos num fio de azeite.","Junta {3} e mexe 1 minuto.","Adiciona {0} lavadas e {4}, e coze 20 minutos.","Tritura metade da sopa para ficar cremosa.","Serve com {5}.","Termina com {6}."]},
 {id:"grao",tags:[0,1,2,3,4],title:"Salada de grão, {3t} e tomate cherry",name:"Salada de grão, feta e tomate cherry",meal:"Almoço",min:10,kcal:420,p:19,c:38,f:21,goals:["perder","definir"],
  ing:[g(["150 g de grão-de-bico cozido",["grao"],"o grão"]),g(["120 g de tomate cherry",[],"o tomate"]),g(["½ pepino",[],"o pepino"]),
   g(["40 g de queijo feta",["lactose","queijo"],"o feta"],["½ abacate em cubos",["abacate"],"o abacate"],["40 g de tofu fumado em cubos",["soja","tofu"],"o tofu fumado"]),
   gopt(["6 azeitonas",["azeitonas"],"as azeitonas"]),g(["1 c. sopa de azeite, sumo de limão e orégãos",[],"o azeite, o limão e os orégãos"])],
  steps:["Escorre {0} e passa-o por água.","Corta {1} ao meio e {2} em cubos.","Junta tudo numa taça com {3}.","Acrescenta {4}.","Tempera com {5} e pimenta."]},
 {id:"tofu",tags:[0,1,2,3],title:"Salteado de {0t} com legumes e arroz integral",name:"Salteado de tofu com legumes e arroz integral",meal:"Jantar",min:25,kcal:510,p:28,c:56,f:18,goals:["massa","definir"],
  ing:[g(["150 g de tofu firme",["soja","tofu"],"o tofu","Salteado de tofu com legumes e arroz integral"],["150 g de peito de frango em tiras",["frango"],"o frango","Salteado de frango com legumes e arroz integral"],["150 g de grão-de-bico cozido",["grao"],"o grão","Salteado de grão com legumes e arroz integral"]),
   g(["60 g de arroz integral (cru)",[],"o arroz"]),g(["1 pimento vermelho",[],"o pimento"]),
   g(["150 g de brócolos",["brocolos"],"os brócolos"],["150 g de feijão-verde",[],"o feijão-verde"]),
   g(["1 c. sopa de molho de soja e 1 c. chá de gengibre ralado",["soja","gluten","trigo"],"a soja e o gengibre"],["1 c. chá de gengibre ralado e sumo de lima",[],"o gengibre e a lima"]),
   g(["1 c. chá de óleo de sésamo e sementes de sésamo",["sesamo"],"o sésamo"],["1 c. chá de azeite e cebolinho",[],"o cebolinho"])],
  steps:["Coze {1} conforme a embalagem.","Seca {0} com papel, corta em pedaços e doura numa frigideira bem quente até estar cozinhado.","Retira {0} e salteia {2} e {3} 5 minutos.","Volta a juntar {0} com {4} e envolve 1 minuto.","Serve sobre o arroz com {5}."]}
];
const ALLERGENS=[["gluten","Glúten"],["trigo","Trigo"],["centeio","Centeio"],["cevada","Cevada"],["aveia_c","Aveia"],
 ["lactose","Leite / lactose"],["ovo","Ovos"],
 ["peixe","Peixe"],["marisco","Marisco (todo)"],["camarao","Camarão"],["lagosta","Lagosta"],["caranguejo","Caranguejo"],["lagostim","Lagostim"],["ameijoa","Amêijoa"],["mexilhao","Mexilhão"],["polvo","Polvo"],["lula","Lula"],
 ["frutos_secos","Frutos secos (todos)"],["amendoa","Amêndoa"],["avela","Avelã"],["noz","Noz"],["caju","Caju"],["pistacio","Pistácio"],["amendoim","Amendoins"],["sesamo","Sementes de sésamo"],
 ["soja","Soja"],["mostarda","Mostarda"]];
const ALLERGEN_GROUPS=[["Cereais",["gluten","trigo","centeio","cevada","aveia_c"]],["Leite e ovos",["lactose","ovo"]],["Peixe e marisco",["peixe","marisco","camarao","lagosta","caranguejo","lagostim","ameijoa","mexilhao","polvo","lula"]],["Frutos secos e sementes",["frutos_secos","amendoa","avela","noz","caju","pistacio","amendoim","sesamo"]],["Outros",["soja","mostarda"]]];
/* escolher o grupo inclui todos os alimentos desse grupo */
const ALLERGEN_PARENT={trigo:"gluten",centeio:"gluten",cevada:"gluten",camarao:"marisco",lagosta:"marisco",caranguejo:"marisco",lagostim:"marisco",ameijoa:"marisco",mexilhao:"marisco",polvo:"marisco",lula:"marisco",amendoa:"frutos_secos",avela:"frutos_secos",noz:"frutos_secos",caju:"frutos_secos",pistacio:"frutos_secos"};
function exclSet(){const ex=new Set(S.profile.excl||[]);for(const [c,p] of Object.entries(ALLERGEN_PARENT))if(ex.has(p))ex.add(c);return ex}
const DISLIKES=[["abacate","Abacate"],["banana","Banana"],["brocolos","Brócolos"],["coentros","Coentros"],["espinafres","Espinafres"],["kiwi","Kiwi"],["tofu","Tofu"],["frango","Frango"],["salmao","Salmão"],["grao","Grão-de-bico"],["lentilhas","Lentilhas"],["quinoa","Quinoa"],["queijo","Queijo"],["azeitonas","Azeitonas"]];
const EXCL_LABEL=Object.fromEntries([...ALLERGENS,...DISLIKES]);
const ALLERGENS_PT=Object.fromEntries(ALLERGENS),DISLIKES_PT=Object.fromEntries(DISLIKES);
const norm=s=>String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").trim();
/* versões pessoais das receitas: ingredientes → alimentos da tabela (por 100 g: kcal, P, H, G, fibra, grupo) */
const RF={"624":[176,1.1,2.3,17.4,3,"fruta"],"584":[12,0.9,1.5,0,1.1,"legumes"],"250025":[89,0.7,6.6,6.5,0.5,"leite"],"2122000001":[59,3,5.9,2.4,0.9,"leite"],"697":[643,21.6,7.2,56,12,"legum"],"700":[622,27.3,6,51,15,"legum"],"632":[42,0.5,8.6,0,1.1,"fruta"],"402":[347,6.7,78.1,0.4,2.1,"cereais"],"400":[357,7.4,79.6,0.5,2.2,"cereais"],"401":[351,8.6,71.6,2.5,3.8,"cereais"],"811":[138,30.7,0,1.7,0,"peixe"],"395":[899,0,0,99.9,0,"gord"],"703":[164,1.3,0,16.8,4,"fruta"],"804":[80,19,0,0.4,0,"peixe"],"636":[97,1.4,22.1,0,1.1,"fruta"],"585":[90,2.5,19.2,0,1.6,"tuberc"],"593":[123,1,28.3,0,2.7,"tuberc"],"250001":[17,0.4,0.3,1.5,0.1,"bebidas"],"240006":[51,0.2,10.6,0.9,0.3,"bebidas"],"542":[37,3.1,1.3,2.2,0.2,"bebidas"],"550":[32,3.4,1.5,0.8,2.6,"legumes"],"505":[358,19.6,11.1,23.4,12.1,"outros"],"597":[20,0.9,3.1,0.2,1.3,"legumes"],"600":[25,0.6,4.4,0,2.6,"legumes"],"85":[47,11,0,0.3,0,"ovos"],"603":[18,1.8,0.5,0.5,2.3,"legumes"],"621":[19,1.6,2,0.3,1,"legumes"],"573":[68,5.3,7,0.5,7,"legum"],"569":[76,6.4,8.6,0.7,4.7,"legum"],"606":[22,2.1,2.7,0,1.5,"legumes"],"608":[27,2.6,0.8,0.9,2.6,"legumes"],"1900000071":[363,14.5,57,7.3,5.7,"cereais"],"577":[32,1.9,3.8,0.3,3,"legumes"],"444":[366,13.5,61.7,5.8,6.7,"cereais"],"11":[108,24.1,0,1.2,0,"carne"],"536":[119,6.8,15.1,2.1,6.2,"legum"],"2122000015":[56,5.3,3.9,2,0,"leite"],"2122000008":[85,1.4,4.8,6.6,0,"leite"],"76":[54,4.2,5,1.8,0,"leite"],"27":[35,3.4,4.9,0.2,0,"leite"],"25":[47,3.3,4.9,1.6,0,"leite"],"220028":[327,25.7,46.6,0.3,17.4,"legum"],"662":[64,0.2,13.4,0.5,2.1,"fruta"],"670":[59,0.5,11.7,0.3,2.9,"fruta"],"504":[314,0.5,78,0,0,"doces"],"83":[143,12.6,0.5,10.1,0,"ovos"],"2120000007":[89,4.7,17.3,0,0.8,"outros"],"676":[32,0.6,6,0.2,0.6,"fruta"],"708":[699,16.7,3.6,67.5,5.2,"legum"],"430":[272,9,53.8,1.4,4.3,"cereais"],"433":[232,7.6,39.9,3,7.4,"cereais"],"611":[19,1.4,1.7,0.6,0.7,"legumes"],"284":[105,23.4,0,1.3,0,"carne"],"966":[83,17.6,0,1.4,0,"peixe"],"612":[27,1.6,2.7,0.6,2,"legumes"],"153":[131,22.2,0,4.7,0,"carne"],"2122000012":[156,9.2,2.7,11.9,0,"leite"],"51":[406,37.7,0.1,27.8,0,"leite"],"657":[54,0.9,9.5,0.5,2.2,"fruta"],"876":[262,16.2,0,21.9,0,"peixe"],"1900000036":[567,22,10,46.4,10.8,"legum"],"1900000040":[456,14.4,4.6,34.4,35.1,"legum"],"1900000038":[585,22.1,8.3,48.5,13.5,"legum"],"1900000034":[487,25,18.1,31,18,"legum"],"1900000037":[620,22.1,6.4,55,5.5,"legum"],"545":[77,8.5,0.7,4.4,0.3,"legum"],"615":[21,0.8,3.1,0.3,1.5,"legumes"],"616":[21,1,3.2,0.3,0.9,"legumes"],"195":[114,21,0,3.3,0,"carne"],"r_fv":[45,0.8,9.5,0.4,3.5,"fruta"],"r_granola":[450,10,60,18,7,"cereais"],"r_paosg":[250,3,45,6,5,"cereais"],"r_humus":[166,7.9,14.3,9.6,6,"legum"],"r_qfb":[62,10.5,4,0.2,0,"leite"],"r_quinoa":[368,14.1,64.2,6.1,7,"cereais"],"r_edamame":[121,11.9,8.9,5.2,5.2,"legum"],"r_kale":[49,4.3,8.8,0.9,3.6,"legumes"],"r_massaint":[348,13,68,2.5,8,"cereais"],"r_selvagem":[357,14.7,75,1.1,6.2,"cereais"],"r_cuscuz":[360,12,72,2,5,"cereais"],"r_caldo":[6,0.3,1,0.1,0.2,"outros"],"r_feta":[264,14.2,4.1,21.3,0,"leite"],"r_oleosesamo":[884,0,0,100,0,"gord"]};
const RMAP={"200 g de iogurte grego natural magro":[["2122000015",200,"Iogurte grego natural magro"]],"200 g de iogurte de soja natural":[["2122000001",200,"Iogurte de soja natural"]],"200 g de iogurte de coco sem açúcar":[["250025",200,"Iogurte de coco sem açúcar"]],"80 g de frutos vermelhos (morangos, mirtilos, amoras)":[["r_fv",80,"Frutos vermelhos"]],"25 g de granola sem açúcar adicionado":[["r_granola",25,"Granola sem açúcar adicionado"]],"25 g de flocos de aveia sem glúten, tostados":[["444",25,"Flocos de aveia sem glúten"]],"25 g de sementes de abóbora tostadas":[["1900000036",25,"Sementes de abóbora"]],"1 c. chá de mel":[["504",7,"Mel"]],"1 fatia grande de pão integral":[["433",40,"Pão integral"]],"1 fatia de pão sem glúten":[["r_paosg",35,"Pão sem glúten"]],"½ abacate maduro":[["624",70,"Abacate"]],"3 c. sopa de húmus":[["r_humus",45,"Húmus"]],"2 c. sopa de queijo fresco batido":[["r_qfb",30,"Queijo fresco batido magro"]],"1 ovo":[["83",55,"Ovo"]],"2 fatias de tomate grelhado":[["615",40,"Tomate"]],"60 g de tofu esmagado e salteado":[["545",60,"Tofu"]],"130 g de lombo de salmão":[["876",130,"Salmão, lombo"]],"130 g de peito de frango":[["11",130,"Frango, peito sem pele"]],"150 g de tofu firme":[["545",150,"Tofu firme"]],"60 g de quinoa (crua)":[["r_quinoa",60,"Quinoa (crua)"]],"60 g de arroz integral (cru)":[["401",60,"Arroz integral (cru)"]],"½ abacate":[["624",70,"Abacate"]],"½ pepino":[["611",100,"Pepino"]],"60 g de edamame descascado":[["r_edamame",60,"Edamame"]],"60 g de ervilhas":[["569",60,"Ervilhas"]],"1 c. sopa de molho de soja reduzido em sal":[["2120000007",15,"Molho de soja reduzido em sal"]],"Sumo de ½ limão e 1 fio de azeite":[["395",5,"Azeite"]],"Sementes de sésamo":[["1900000037",5,"Sementes de sésamo"]],"150 g de peito de frango":[["11",150,"Frango, peito sem pele"]],"150 g de lombo de salmão":[["876",150,"Salmão, lombo"]],"200 g de batata-doce":[["593",200,"Batata-doce"]],"150 g de brócolos":[["550",150,"Brócolos"]],"150 g de feijão-verde":[["577",150,"Feijão-verde"]],"1 c. sopa de azeite":[["395",10,"Azeite"]],"150 ml de bebida de amêndoa sem açúcar":[["250001",150,"Bebida de amêndoa sem açúcar"]],"150 ml de bebida de arroz":[["240006",150,"Bebida de arroz"]],"1 banana":[["636",120,"Banana"]],"½ manga":[["670",100,"Manga"]],"1 kiwi":[["657",75,"Kiwi"]],"80 g de ananás":[["632",80,"Ananás"]],"1 mão-cheia de espinafres baby":[["608",30,"Espinafres baby"]],"1 mão-cheia de couve kale":[["r_kale",30,"Couve kale"]],"1 c. sopa de sementes de chia":[["1900000040",10,"Sementes de chia"]],"50 g de flocos de aveia":[["444",50,"Flocos de aveia"]],"50 g de flocos de aveia certificados sem glúten":[["444",50,"Flocos de aveia sem glúten"]],"50 g de flocos de quinoa":[["r_quinoa",50,"Flocos de quinoa"]],"150 ml de leite magro":[["27",150,"Leite magro"]],"100 g de iogurte grego natural":[["2122000008",100,"Iogurte grego natural"]],"100 g de iogurte de soja":[["2122000001",100,"Iogurte de soja"]],"100 g de iogurte de coco":[["250025",100,"Iogurte de coco"]],"1 c. sopa de manteiga de amendoim 100%":[["700",15,"Manteiga de amendoim 100%"]],"1 c. sopa de manteiga de sementes de girassol":[["1900000038",15,"Manteiga de sementes de girassol"]],"½ banana às rodelas":[["636",60,"Banana"]],"80 g de frutos vermelhos":[["r_fv",80,"Frutos vermelhos"]],"40 g de flocos de aveia":[["444",40,"Flocos de aveia"]],"40 g de flocos de aveia certificados sem glúten":[["444",40,"Flocos de aveia sem glúten"]],"200 ml de leite meio-gordo":[["25",200,"Leite meio-gordo"]],"1 banana pequena (cerca de 100 g)":[["636",100,"Banana"]],"1 c. chá de sementes de chia (5 g)":[["1900000040",5,"Sementes de chia"]],"2 fatias de pão integral (cerca de 50 g)":[["433",50,"Pão integral"]],"¼ de abacate (cerca de 40 g)":[["624",40,"Abacate"]],"Tomate a gosto (cerca de 50 g)":[["615",50,"Tomate"]],"170 g de iogurte natural sem açúcar":[["76",170,"Iogurte natural sem açúcar"]],"30 g de flocos de aveia":[["444",30,"Flocos de aveia"]],"30 g de flocos de aveia certificados sem glúten":[["444",30,"Flocos de aveia sem glúten"]],"1 kiwi (cerca de 75 g)":[["657",75,"Kiwi"]],"1 maçã pequena (cerca de 75 g)":[["662",75,"Maçã"]],"10 g de nozes":[["708",10,"Nozes"]],"1 banana madura (cerca de 120 g)":[["636",120,"Banana"]],"40 g de farinha de aveia":[["1900000071",40,"Farinha de aveia"]],"40 g de farinha de aveia sem glúten":[["1900000071",40,"Farinha de aveia sem glúten"]],"2 c. sopa de leite (30 ml)":[["25",30,"Leite"]],"1 pão de mistura (50 g)":[["430",50,"Pão de mistura"]],"50 g de queijo fresco":[["2122000012",50,"Queijo fresco"]],"1 tomate pequeno (cerca de 80 g)":[["615",80,"Tomate"]],"1 peça de fruta: maçã ou pera (cerca de 150 g)":[["662",150,"Maçã ou pera"]],"100 g de morangos":[["676",100,"Morangos"]],"½ banana (cerca de 60 g)":[["636",60,"Banana"]],"1 c. chá de sementes de linhaça moídas (5 g)":[["1900000034",5,"Sementes de linhaça moídas"]],"170 g de iogurte grego natural magro (2%)":[["2122000015",170,"Iogurte grego natural magro"]],"170 g de iogurte de soja natural":[["2122000001",170,"Iogurte de soja natural"]],"15 g de nozes":[["708",15,"Nozes"]],"1 c. sopa de sementes de abóbora (10 g)":[["1900000036",10,"Sementes de abóbora"]],"200 g de queijo fresco batido magro":[["r_qfb",200,"Queijo fresco batido magro"]],"1 c. chá de mel (5 g)":[["504",5,"Mel"]],"250 ml de leite meio-gordo":[["25",250,"Leite meio-gordo"]],"250 ml de bebida de soja sem açúcar":[["542",250,"Bebida de soja sem açúcar"]],"1 c. chá de cacau puro em pó (5 g)":[["505",5,"Cacau puro em pó"]],"10 g de amêndoas":[["697",10,"Amêndoas"]],"10 g de sementes de girassol":[["1900000038",10,"Sementes de girassol"]],"70 g de quinoa (peso em cru)":[["r_quinoa",70,"Quinoa (crua)"]],"½ curgete (cerca de 100 g)":[["621",100,"Curgete"]],"½ pimento vermelho (cerca de 75 g)":[["612",75,"Pimento vermelho"]],"1 cenoura (cerca de 80 g)":[["600",80,"Cenoura"]],"1 colher de sopa de azeite (10 g)":[["395",10,"Azeite"]],"150 g de carne de peru picada (de peito)":[["284",150,"Peru, peito picado"]],"75 g de esparguete integral (peso em cru)":[["r_massaint",75,"Esparguete integral (cru)"]],"150 g de tomate triturado natural":[["616",150,"Tomate triturado"]],"½ cebola (cerca de 50 g)":[["597",50,"Cebola"]],"1 colher de chá de azeite (5 g)":[["395",5,"Azeite"]],"140 g de carne de vaca magra":[["195",140,"Vaca, carne magra"]],"75 g de arroz basmati (peso em cru)":[["402",75,"Arroz basmati (cru)"]],"½ cenoura (cerca de 40 g)":[["600",40,"Cenoura"]],"½ pimento (cerca de 75 g)":[["612",75,"Pimento"]],"100 g de brócolos":[["550",100,"Brócolos"]],"150 g de lombinho de porco":[["153",150,"Porco, lombinho"]],"250 g de batata-doce":[["593",250,"Batata-doce"]],"Alface (cerca de 50 g)":[["584",50,"Alface"]],"Tomate (cerca de 100 g)":[["615",100,"Tomate"]],"Pepino (cerca de 80 g)":[["611",80,"Pepino"]],"150 g de salmão":[["876",150,"Salmão"]],"70 g de arroz selvagem (peso em cru)":[["r_selvagem",70,"Arroz selvagem (cru)"]],"150 g de espargos":[["606",150,"Espargos"]],"150 g de bacalhau demolhado":[["804",150,"Bacalhau demolhado"]],"200 g de batata":[["585",200,"Batata"]],"1 clara de ovo":[["85",33,"Clara de ovo"]],"170 g de pescada":[["966",170,"Pescada"]],"75 g de cuscuz integral (peso em cru)":[["r_cuscuz",75,"Cuscuz integral (cru)"]],"100 g de tomate-cereja":[["615",100,"Tomate-cereja"]],"½ pimento amarelo (cerca de 75 g)":[["612",75,"Pimento amarelo"]],"150 g de atum fresco":[["811",150,"Atum fresco"]],"75 g de massa integral (peso em cru)":[["r_massaint",75,"Massa integral (crua)"]],"30 g de espinafres":[["608",30,"Espinafres"]],"150 g de grão-de-bico cozido":[["536",150,"Grão-de-bico cozido"]],"2 ovos":[["83",110,"Ovos"]],"180 g de batata-doce":[["593",180,"Batata-doce"]],"½ pepino (cerca de 100 g)":[["611",100,"Pepino"]],"1 tomate (cerca de 120 g)":[["615",120,"Tomate"]],"50 g de iogurte natural":[["76",50,"Iogurte natural"]],"80 g de arroz para risotto (peso em cru)":[["400",80,"Arroz para risotto (cru)"]],"100 g de cogumelos frescos":[["603",100,"Cogumelos frescos"]],"80 g de ervilhas":[["573",80,"Ervilhas"]],"30 g de parmesão":[["51",30,"Queijo parmesão"]],"400 ml de caldo de legumes com pouco sal":[["r_caldo",400,"Caldo de legumes"]],"80 g de lentilhas vermelhas":[["220028",80,"Lentilhas vermelhas (cruas)"]],"1 cebola e 1 cenoura":[["597",100,"Cebola"],["600",80,"Cenoura"]],"700 ml de caldo de legumes caseiro":[["r_caldo",700,"Caldo de legumes"]],"1 c. sopa de iogurte natural":[["76",15,"Iogurte natural"]],"1 c. sopa de iogurte de coco":[["250025",15,"Iogurte de coco"]],"120 g de tomate cherry":[["615",120,"Tomate cherry"]],"40 g de queijo feta":[["r_feta",40,"Queijo feta"]],"½ abacate em cubos":[["624",70,"Abacate"]],"40 g de tofu fumado em cubos":[["545",40,"Tofu fumado"]],"6 azeitonas":[["703",20,"Azeitonas"]],"1 c. sopa de azeite, sumo de limão e orégãos":[["395",10,"Azeite"]],"150 g de peito de frango em tiras":[["11",150,"Frango, peito em tiras"]],"1 pimento vermelho":[["612",150,"Pimento vermelho"]],"1 c. sopa de molho de soja e 1 c. chá de gengibre ralado":[["2120000007",15,"Molho de soja"]],"1 c. chá de óleo de sésamo e sementes de sésamo":[["r_oleosesamo",5,"Óleo de sésamo"],["1900000037",3,"Sementes de sésamo"]],"1 c. chá de azeite e cebolinho":[["395",5,"Azeite"]]};
function recItems(r){const a=adapt(r);if(a.hidden)return [];const out=[];
  r.ing.forEach((it,i)=>{const j=a.idx[i];if(j==null||j<0)return;(RMAP[it.o[j][0]]||[]).forEach(([c,g,n])=>{const f=RF[c];if(!f)return;const ex=out.find(x=>x.cod===c&&x.n===n);if(ex){ex.g+=g;return}out.push({cod:c,n,gr:f[5],g,k:f[0],p:f[1],c:f[2],f:f[3],fi:f[4]})})});return out}
function rver(r,date){if(!r)return null;const d=date||iso(today);const o=S.recDay&&S.recDay[d]&&S.recDay[d][r.id];if(o)return Object.assign({day:true},o);const v=S.myRec&&S.myRec[r.id];return v?Object.assign({day:false},v):null}
function rnum(r,date){const v=rver(r,date);return v?{kcal:Math.round(v.k),p:Math.round(v.p),c:Math.round(v.c),f:Math.round(v.f),ver:v}:{kcal:r.kcal,p:r.p,c:r.c,f:r.f,ver:null}}
function verBadge(v){return v?`<span class="pill mbadge vbadge">${I(IC.pencil,11,2.4)} ${v.day?"Alterada neste dia":"A tua versão"}</span>`:""}
function adapt(r){
  const ex=exclSet();const other=(S.profile.other||[]).map(norm).filter(Boolean);
  const okText=t=>!other.some(o=>norm(t).includes(o));
  const L=S.lang==="en"?RECIPES_EN[r.id]:null;
  const chosen=[],changes=[],removed=[],idx=[];let name=L?L.name:r.name;
  r.ing.forEach((it,ii)=>{it._i=ii});
  const loc=(it,o)=>{const j=it.o.indexOf(o);if(L){const e=L.ing[it._i][j];return [e[0],o[1],e[1],null,e[2]||""]}return o};
  for(const it of r.ing){
    const pick=it.o.find((o,j)=>!o[1].some(x=>ex.has(x))&&okText(o[0])&&(!L||okText(L.ing[it._i][j][0])));
    const orig=it.o[0];
    if(!pick){if(it.opt){chosen.push(null);idx.push(-1);removed.push(loc(it,orig)[0]);continue}
      const why=[...new Set(orig[1].filter(x=>ex.has(x)).map(x=>(S.profile.excl||[]).includes(x)?x:(ALLERGEN_PARENT[x]||x)))].map(x=>EXCL_LABEL[x]);const oth=other.find(o=>norm(orig[0]).includes(o));return {hidden:true,reason:why.length?why.join(", "):(oth||"um alimento que excluíste")}}
    chosen.push(loc(it,pick));idx.push(it.o.indexOf(pick));if(pick!==orig)changes.push([loc(it,orig)[0],loc(it,pick)[0]]);
  }
  const steps=(L?L.steps:r.steps).map(s=>{let used=0,gone=0;let t=s.replace(/\{(\d)(c?)\}/g,(_,i,c)=>{used++;const ch=chosen[+i];if(!ch){gone++;return "⊘"}return c?(ch[4]||""):ch[2]});
    if(used&&gone===used)return null;
    t=t.replace(/,\s*⊘/g,"").replace(/⊘,\s*/g,"").replace(/\s+e\s+⊘/g,"").replace(/⊘\s+e\s+/g,"").replace(/\s*com\s+⊘/g,"").replace(/\s+and\s+⊘/g,"").replace(/⊘\s+and\s+/g,"").replace(/\s*with\s+⊘/g,"").replace(/⊘/g,"");
    return t.replace(/\s+\./g,".").replace(/\s{2,}/g," ")}).filter(Boolean);
  if(r.title&&(changes.length||removed.length)){const art=s=>s.replace(/^(o|a|os|as|the)\s+/,"");name=(L?L.title:r.title).replace(/\{(\d)([tT])\}/g,(_,i,c)=>{const ch=chosen[+i];const w=ch?art(ch[2]):"";return c==="T"?w.charAt(0).toUpperCase()+w.slice(1):w})}
  const lab=s=>{const w=s.replace(/^(o|a|os|as|the)\s+/,"").replace(/ (e|and) (o|a|os|as|the) /g," $1 ");return w.charAt(0).toUpperCase()+w.slice(1)};
  const tags=(r.tags||[]).map(i=>chosen[i]).filter(Boolean).map(c=>lab(c[2]));
  const ph=photoFor(r,idx);return {hidden:false,name,idx,tags,img:ph.img,approx:ph.approx,ing:chosen.filter(Boolean).map(c=>c[0]),steps,changes,removed,adapted:changes.length+removed.length>0};
}
/* fotos: variantes do mesmo prato com ingredientes trocados ou retirados (ingrediente: opção, -1 = retirado) */
const PHOTOS={
 salmao:{vis:[0,2],v:[["salmao_frango_semabacate",{0:1,2:-1}],["salmao_frango",{0:1}],["salmao_tofu",{0:2}],["salmao_semabacate",{2:-1}]]},
 frango:{vis:[0,2],v:[["frango_salmao",{0:1}],["frango_tofu",{0:2}],["frango_feijao",{2:1}]]},
 tosta:{vis:[1,2],v:[["tosta_humus_tomate",{1:1,2:1}],["tosta_tomate",{2:1}],["tosta_humus",{1:1}]]},
 aveia:{vis:[5],v:[["aveia_frutos",{5:1}]]},
 grao:{vis:[3,4],v:[["grao_abacate",{3:1}],["grao_semazeitonas",{4:-1}]]},
 tofu:{vis:[0,3],v:[["tofu_frango",{0:1}],["tofu_grao",{0:2}],["tofu_feijao",{3:1}]]}
};
function photoFor(r,idx){
  const P=PHOTOS[r.id];if(!P)return {img:IMG[r.id],approx:false};
  let best=null,bn=0;for(const [k,w] of P.v){const ks=Object.keys(w);if(ks.every(i=>idx[i]===w[i])&&ks.length>bn){best=[k,w];bn=ks.length}}
  const cov=best?best[1]:{};const approx=P.vis.some(i=>idx[i]!==0&&!(i in cov));
  return {img:best?IMG[best[0]]:IMG[r.id],approx};
}
const visibleRecipes=()=>RECIPES.map((r,i)=>({r,i,a:adapt(r)})).filter(x=>!x.a.hidden);
function exclChips(){
  const ex=new Set(S.profile.excl||[]);
  const chip=([k,l],kind)=>`<button class="chip press ${ex.has(k)?"sel "+kind:""}" data-a="excl:${k}" aria-pressed="${ex.has(k)}">${ex.has(k)?"✕ ":""}${l}</button>`;
  const AL=Object.fromEntries(ALLERGENS);
  return `<span class="eyebrow">Alergias e intolerâncias</span>${ALLERGEN_GROUPS.map(([gname,keys])=>`<span class="alg-group">${gname}</span><div class="chips">${keys.map(k=>chip([k,AL[k]],"alg")).join("")}</div>`).join("")}
   <span class="eyebrow">Não gosto de</span><div class="chips">${DISLIKES.map(a=>chip(a,"dis")).join("")}</div>
   <span class="eyebrow">Outro alimento</span><div class="row" style="gap:8px"><input id="otherIn" aria-label="Adicionar outro alimento a evitar" placeholder="Ex.: cogumelos" style="flex:1;min-width:0;height:44px;border-radius:14px;border:1px solid var(--stroke);background:rgba(255,255,255,.7);padding:0 14px;font-weight:600"><button class="btn sm press" data-a="addOther">Adicionar</button></div>
   ${(S.profile.other||[]).length?`<div class="chips">${S.profile.other.map((o,i)=>`<button class="chip press sel dis" data-a="rmOther:${i}">✕ ${esc(o)}</button>`).join("")}</div>`:""}`;
}
function exclSummary(){const all=[...(S.profile.excl||[]).map(k=>EXCL_LABEL[k]),...(S.profile.other||[])];return all.length?all.join(", "):"Nenhuma restrição"}


/* ---------- plans ---------- */
const GOALS={
 massa:{label:"Ganhar massa muscular",short:"Massa muscular",grad:"var(--g-massa)",icon:IC.dumb,desc:"Treino de força com carga progressiva",color:"#ff6f91"},
 perder:{label:"Perder peso",short:"Perder peso",grad:"var(--g-perder)",icon:IC.flame,desc:"Circuitos que queimam mais calorias",color:"#ff8a5c"},
 definir:{label:"Ganhar definição",short:"Definição",grad:"var(--g-definir)",icon:IC.bolt,desc:"Tonificar e reduzir gordura",color:"#37b85a"}
};
const LEVELS={ini:"Iniciante",int:"Intermédio",adv:"Avançado"};
const DAYS={
 massa:[["Glúteos & Pernas",["agachamento","afundo","ponte","coice","abdominal","prancha","agachamento","lateral"]],
        ["Parte superior",["flexao","remada","elevacao","prancha","remada","abdominal","flexao","superman"]],
        ["Glúteos & Core",["ponte","superman","coice","afundo","abdominal","prancha","agachamento","lateral"]],
        ["Corpo inteiro",["agachamento","flexao","remada","afundo","elevacao","prancha","ponte","abdominal"]],
        ["Pernas & Ombros",["afundo","agachamento","elevacao","ponte","coice","prancha","remada","lateral"]],
        ["Glúteos em foco",["ponte","coice","agachamento","afundo","lateral","superman","prancha","abdominal"]],
        ["Recuperação ativa",["prancha","abdominal","superman","ponte","lateral","elevacao","remada","coice"]]],
 perder:[["HIIT queima",["polichinelos","agachamento","escaladores","afundo","flexao","prancha","polichinelos","abdominal"]],
        ["Core & Cardio",["escaladores","abdominal","polichinelos","prancha","ponte","escaladores","abdominal","superman"]],
        ["Pernas em circuito",["agachamento","lateral","polichinelos","afundo","ponte","escaladores","coice","prancha"]],
        ["Corpo inteiro",["polichinelos","flexao","agachamento","remada","escaladores","prancha","afundo","abdominal"]],
        ["Cardio leve",["polichinelos","afundo","ponte","abdominal","prancha","escaladores","agachamento","lateral"]],
        ["Cardio em escada",["polichinelos","escaladores","agachamento","lateral","afundo","abdominal","prancha","polichinelos"]],
        ["Recuperação ativa",["ponte","superman","lateral","abdominal","prancha","coice","afundo","elevacao"]]],
 definir:[["Pernas definidas",["agachamento","lateral","afundo","ponte","coice","escaladores","prancha","abdominal"]],
        ["Braços & Costas",["remada","elevacao","flexao","prancha","remada","elevacao","abdominal","superman"]],
        ["Core & Glúteos",["ponte","abdominal","superman","coice","prancha","lateral","escaladores","agachamento"]],
        ["Tonificar corpo inteiro",["agachamento","remada","flexao","afundo","elevacao","escaladores","prancha","ponte"]],
        ["Glúteos & Cardio",["polichinelos","coice","ponte","afundo","escaladores","agachamento","prancha","lateral"]],
        ["Braços & Core",["remada","flexao","elevacao","abdominal","prancha","superman","remada","escaladores"]],
        ["Recuperação ativa",["ponte","lateral","superman","abdominal","prancha","coice","afundo","elevacao"]]]
};
const SCHED={3:[1,3,5],4:[1,2,4,5],5:[1,2,3,5,6],6:[1,2,3,4,5,6],7:[1,2,3,4,5,6,0]};
function presc(goal,level,type){
  const L={ini:0,int:1,adv:2}[level];
  if(type==="time"){const secs=[[30,40,50],[30,40,45],[30,40,50]][{massa:0,perder:1,definir:2}[goal]][L];const sets=goal==="perder"?3:[2,3,3][L];return {sets,secs,rest:goal==="perder"?[20,20,15][L]:[45,40,30][L]};}
  const t={massa:{sets:[3,4,4],reps:[10,10,12],rest:75},perder:{sets:[3,3,4],reps:[12,15,15],rest:25},definir:{sets:[3,3,4],reps:[12,15,15],rest:45}}[goal];
  return {sets:t.sets[L],reps:t.reps[L],rest:t.rest};
}
const ROUTINE={name:"Rotina de chão 20 × 3",ex:[["abdominal","Barriga lisa"],["superman","Glúteos firmes"],["flexao","Peito tonificado"],["coice","Corpo esguio"],["lateral","Pernas definidas"],["ponte","Glúteos & core"]].map(([id,zone])=>({id,zone,sets:3,reps:20,rest:30}))};
function genPlan(pr){
  const n={15:4,20:5,30:6,45:7,60:8}[pr.minutes]||5;
  const by=(typeof S!=="undefined"&&S&&S.useFav!==false&&S.favEx&&S.favEx.length)?favPool(pr):{};
  return Array.from({length:pr.days},(_,i)=>{const [name,list]=DAYS[pr.goal][i];const used=new Set(),cnt={};
    return {name,ex:list.slice(0,n).map(id=>{const g=EX[id].grp,pool=by[g];let use=id;
      if(pool&&pool.length){const c=cnt[g]=(cnt[g]||0);cnt[g]++;const pick=pool[(i+c)%pool.length];if(!used.has(pick))use=pick}
      if(used.has(use)&&!used.has(id))use=id;used.add(use);
      return {id:use,...presc(pr.goal,pr.level,EX[use].type),fav:isFav(use)}})};});
}

/* ---------- English data ---------- */
const RECIPES_EN={
 iogurte:{name:"Greek yoghurt with berries and granola",title:"Yoghurt with berries and {2t}",ing:[[["200 g plain low-fat Greek yoghurt","the yoghurt"],["200 g plain soy yoghurt","the yoghurt"],["200 g unsweetened coconut yoghurt","the yoghurt"]],[["80 g berries (strawberries, blueberries, blackberries)","the fruit"]],[["25 g granola with no added sugar","the granola"],["25 g toasted gluten-free oat flakes","the toasted oats"],["25 g toasted pumpkin seeds","the pumpkin seeds"]],[["1 tsp honey","the honey"]],[["Mint leaves","the mint"]]],
  steps:["Put {0} in a bowl.","Wash the fruit and halve the strawberries.","Add {1} and {2} on top.","Finish with {3} and {4}."]},
 tosta:{name:"Avocado toast with poached egg",title:"{1T} toast with {2t}",ing:[[["1 large slice of wholemeal bread","the bread"],["1 slice of gluten-free bread","the bread"]],[["½ ripe avocado","the avocado"],["3 tbsp hummus","the hummus"],["2 tbsp whipped cottage cheese","the cottage cheese"]],[["1 egg","the egg","Poach the egg for 3 minutes in gently simmering water, stirring a whirlpool"],["2 slices of grilled tomato","the tomato","Grill the tomato slices for 2 minutes on each side"],["60 g crumbled sautéed tofu","the tofu","Crumble the tofu and sauté it for 3 minutes with a pinch of turmeric"]],[["Juice of ½ lemon","the lemon"]],[["Chilli flakes, salt and pepper","the chilli flakes"]],[["Sprouts or coriander","the sprouts"],["Sprouts or chives","the sprouts"]]],
  steps:["Toast {0}.","Mash {1} with {3}, salt and pepper.","{2c}.","Spread the toast, top with {2} and season with {4}.","Garnish with {5}."]},
 salmao:{name:"Salmon, quinoa and edamame bowl",title:"{0T}, {1t} and {4t} bowl",ing:[[["130 g salmon fillet","the salmon","for 4 minutes on each side"],["130 g chicken breast","the chicken","for 6 minutes on each side, until no longer pink"],["150 g firm tofu","the tofu","in cubes, until golden"]],[["60 g quinoa (uncooked)","the quinoa"],["60 g brown rice (uncooked)","the rice"]],[["½ avocado","the avocado"]],[["½ cucumber","the cucumber"]],[["60 g shelled edamame","the edamame"],["60 g peas","the peas"]],[["1 tbsp reduced-salt soy sauce","the soy sauce"],["Juice of ½ lemon and a drizzle of olive oil","the lemon and olive oil"]],[["Sesame seeds","the sesame"],["Chopped chives","the chives"]]],
  steps:["Cook {1} according to the pack (about 12 to 15 minutes).","Season {0} with salt and pepper and grill {0c}.","Boil {4} for 3 minutes.","Build the bowl with {1}, {0}, {2}, {3} and {4}.","Drizzle with {5} and finish with {6}."]},
 frango:{name:"Grilled chicken with sweet potato and broccoli",title:"Grilled {0t} with sweet potato and {2t}",ing:[[["150 g chicken breast","the chicken","for 5 to 6 minutes on each side"],["150 g salmon fillet","the salmon","for 4 minutes on each side"],["150 g firm tofu","the tofu","in slices, until golden"]],[["200 g sweet potato","the sweet potato"]],[["150 g broccoli","the broccoli"],["150 g green beans","the green beans"]],[["1 tbsp olive oil","the olive oil"]],[["1 garlic clove, paprika and lemon","the garlic and paprika"]],[["Salt and pepper","salt and pepper"]]],
  steps:["Preheat the oven to 200 °C.","Cut {1} into wedges, season with half the olive oil and paprika and roast for 25 minutes.","Season {0} with {4} and grill {0c}.","Steam {2} for 5 minutes.","Serve everything with the rest of the olive oil."]},
 batido:{name:"Green smoothie with spinach, banana and kiwi",title:"Green smoothie with {3t}, {1t} and {2t}",ing:[[["150 ml unsweetened almond drink","the plant drink"],["150 ml rice drink","the rice drink"]],[["1 banana","the banana"],["½ mango","the mango"]],[["1 kiwi","the kiwi"],["80 g pineapple","the pineapple"]],[["1 handful of baby spinach","the spinach"],["1 handful of kale","the kale"]],[["1 tbsp chia seeds","the chia"]],[["Optional: 1 scoop of whey protein (+20 g protein)","the protein"],["Optional: 1 scoop of pea protein (+20 g protein)","the protein"]]],
  steps:["Peel {1} and {2}.","Put everything in the blender with {0} and {3}.","Blend for 40 seconds until creamy.","Serve straight away, with ice if you like."]},
 aveia:{name:"Overnight oats with peanut butter and banana",title:"Overnight oats with {4t} and {5t}",ing:[[["50 g rolled oats","the oats"],["50 g certified gluten-free rolled oats","the oats"],["50 g quinoa flakes","the quinoa flakes"]],[["150 ml skimmed milk","the milk"],["150 ml rice drink","the rice drink"]],[["100 g plain Greek yoghurt","the yoghurt"],["100 g soy yoghurt","the yoghurt"],["100 g coconut yoghurt","the yoghurt"]],[["1 tbsp chia seeds","the chia"]],[["1 tbsp 100% peanut butter","the peanut butter"],["1 tbsp sunflower seed butter","the sunflower seed butter"]],[["½ banana, sliced","the banana"],["80 g berries","the berries"]]],
  steps:["In a jar, mix {0}, {1}, {2} and {3}.","Close and leave in the fridge overnight (at least 4 hours).","In the morning, stir and add a little liquid if it is too thick.","Top with {5} and {4}."]},
 papas:{name:"Oat porridge with banana and cinnamon",title:"Oat porridge with banana and cinnamon",ing:[[["40 g rolled oats","the oats"],["40 g certified gluten-free rolled oats","the oats"]],[["200 ml semi-skimmed milk","the milk"]],[["1 small banana (about 100 g)","the banana"]],[["Cinnamon to taste","the cinnamon"]],[["1 tsp chia seeds (5 g)","the chia seeds"]]],
  steps:["Put {0} and {1} in a saucepan.","Cook on a low heat for 5 minutes, stirring.","Add {2}, sliced.","Finish with {3} and {4}."]},
 tosta_ovo:{name:"Wholemeal toast with avocado and egg",title:"Wholemeal toast with avocado and egg",ing:[[["2 slices wholemeal bread (about 50 g)","the bread"]],[["1 egg","the egg"]],[["¼ avocado (about 40 g)","the avocado"]],[["Tomato to taste (about 50 g)","the tomato"]],[["Black pepper to taste","the black pepper"]]],
  steps:["Boil {1} for about 8 to 10 minutes.","Lightly toast {0}.","Mash {2} with a fork.","Spread the avocado on the bread.","Top with the sliced egg, {3} and {4}."]},
 iog_kiwi:{name:"Plain yoghurt with fruit and oats",title:"Plain yoghurt with fruit and oats",ing:[[["170 g plain unsweetened yoghurt","the yoghurt"]],[["30 g rolled oats","the oats"],["30 g certified gluten-free rolled oats","the oats"]],[["1 kiwi (about 75 g)","the kiwi"],["1 small apple (about 75 g)","the apple"]],[["10 g walnuts","the walnuts"]],[["Cinnamon to taste","the cinnamon"]]],
  steps:["Put {0} in a bowl.","Add {1}.","Cut {2} into small pieces and add it.","Add {3}, broken up.","Finish with a little {4}."]},
 panquecas:{name:"Banana and oat pancakes",title:"Banana and oat pancakes",ing:[[["1 ripe banana (about 120 g)","the banana"]],[["1 egg","the egg"]],[["40 g oat flour","the oat flour"],["40 g gluten-free oat flour","the oat flour"]],[["2 tbsp milk (30 ml)","the milk"]],[["Cinnamon to taste","the cinnamon"]]],
  steps:["Mash {0} with a fork.","Add {1}, {2}, {3} and {4}.","Mix into a smooth batter.","Put small portions in a non-stick pan.","Cook on both sides until golden.","Serve with fresh fruit and plain yoghurt if you like."]},
 pao_queijo:{name:"Mixed-grain bread roll with fresh cheese and tomato",title:"Mixed-grain bread roll with fresh cheese and tomato",ing:[[["1 mixed wheat and rye roll (50 g)","the roll"]],[["50 g fresh cheese","the fresh cheese"]],[["1 small tomato (about 80 g)","the tomato"]],[["Oregano to taste","the oregano"]],[["1 piece of fruit: apple or pear (about 150 g)","the fruit"]]],
  steps:["Cut {0} in half.","Add {1}, sliced.","Add {2}, cut up.","Season with {3}.","Serve with {4}."]},
 ceia_iogurte:{name:"Greek yoghurt with walnuts and cinnamon",title:"Greek yoghurt with walnuts and cinnamon",adv:"Slow-digesting protein before bed, which helps muscle recovery overnight.",ing:[[["170 g plain low-fat Greek yoghurt (2%)","the yoghurt"],["170 g plain soya yoghurt","the yoghurt"]],[["15 g walnuts","the walnuts"],["1 tbsp pumpkin seeds (10 g)","the pumpkin seeds"]],[["Cinnamon to taste","the cinnamon"]]],
  steps:["Put {0} in a bowl.","Break up {1} and add on top.","Sprinkle with {2} and eat slowly, about 30 to 60 minutes before bed."]},
 ceia_quark:{name:"Quark with red berries",title:"Quark with red berries",adv:"High in protein and low in fat: feeds your muscles overnight without feeling heavy.",ing:[[["200 g low-fat quark","the quark"],["200 g plain soya yoghurt","the soya yoghurt"]],[["80 g red berries","the red berries"]],[["1 tsp honey (5 g)","the honey"]]],
  steps:["Put {0} in a bowl and stir until creamy.","Add {1} on top.","If you like, finish with {2}."]},
 ceia_cacau:{name:"Warm milk with cocoa and almonds",title:"Warm milk with cocoa and almonds",adv:"A glass of milk before bed adds protein and energy, useful if you want to build muscle.",ing:[[["250 ml semi-skimmed milk","the milk"],["250 ml unsweetened soya drink","the soya drink"]],[["1 tsp pure cocoa powder (5 g)","the cocoa"]],[["10 g almonds","the almonds"],["10 g sunflower seeds","the sunflower seeds"]]],
  steps:["Warm {0} without letting it boil.","Add {1} and stir until dissolved.","Serve in a mug with {2} on the side."]},
 batido_morango:{name:"Milk, strawberry and oat smoothie",title:"Milk, strawberry and oat smoothie",ing:[[["200 ml semi-skimmed milk","the milk"]],[["100 g strawberries","the strawberries"]],[["30 g rolled oats","the oats"],["30 g certified gluten-free rolled oats","the oats"]],[["½ banana (about 60 g)","the banana"]],[["1 tsp ground flaxseed (5 g)","the flaxseed"]]],
  steps:["Wash {1} well.","Put all the ingredients in a blender.","Blend until creamy.","Serve straight away.","For a fuller meal, add a slice of wholemeal bread."]},
 frango_quinoa:{name:"Mediterranean chicken with quinoa and roasted vegetables",title:"Mediterranean chicken with quinoa and roasted vegetables",adv:"Lean protein and complex carbohydrates, good for muscle recovery and refuelling.",ing:[[["150 g chicken breast", "the chicken"]], [["70 g quinoa (uncooked weight)", "the quinoa"]], [["½ courgette (about 100 g)", "the courgette"]], [["½ red pepper (about 75 g)", "the pepper"]], [["1 carrot (about 80 g)", "the carrot"]], [["1 tbsp olive oil (10 g)", "the olive oil"]], [["Lemon, garlic, oregano and pepper", "the lemon, garlic and oregano"]]],
  steps:["Season {0} with garlic, lemon and oregano.", "Grill the chicken in a non-stick pan.", "Cook {1} in water.", "Cut {2}, {3} and {4} and roast them with a drizzle of olive oil.", "Serve the sliced chicken on the quinoa, with the vegetables."]},
 almondegas:{name:"Turkey meatballs with wholemeal spaghetti and tomato sauce",title:"Turkey meatballs with wholemeal spaghetti and tomato sauce",adv:"Quality protein and carbohydrates to support training and recovery.",ing:[[["150 g minced turkey (breast)", "the turkey"]], [["75 g wholemeal spaghetti (uncooked weight)", "the spaghetti"]], [["150 g plain crushed tomatoes", "the tomato"]], [["½ onion (about 50 g)", "the onion"]], [["1 garlic clove", "the garlic"]], [["Parsley and basil", "the parsley"]], [["1 tsp olive oil (5 g)", "the olive oil"]], [["A little salt and pepper", "the pepper"]]],
  steps:["Season {0} with {4}, {5} and {7}.", "Shape into small meatballs.", "Brown them in a pan with {6}.", "Add {2} and the chopped {3}.", "Cook for 15 minutes.", "Cook {1} and serve with the sauce."]},
 vaca_bowl:{name:"Stir-fried beef bowl with basmati rice and vegetables",title:"Stir-fried beef bowl with basmati rice and vegetables",adv:"Provides iron, zinc, protein and carbohydrates, key nutrients for active people.",ing:[[["140 g lean beef", "the beef"]], [["75 g basmati rice (uncooked weight)", "the rice"]], [["½ carrot (about 40 g)", "the carrot"]], [["½ pepper (about 75 g)", "the pepper"]], [["100 g broccoli", "the broccoli"]], [["1 tsp olive oil (5 g)", "the olive oil"]], [["Ginger and garlic", "the ginger and garlic"]], [["Reduced-salt soy sauce (optional)", "the soy sauce"]]],
  steps:["Cook {1}.", "Cut {0} into thin strips.", "Stir-fry the beef with {5} and {6}.", "Add {2}, {3} and {4}, chopped.", "Cook until tender but still slightly crunchy. Add {7} if you like.", "Serve in a bowl with the rice."]},
 porco_bdoce:{name:"Pork tenderloin with sweet potato and a crunchy salad",title:"Pork tenderloin with sweet potato and a crunchy salad",adv:"Sweet potato gives carbohydrates; pork gives protein, B vitamins and minerals.",ing:[[["150 g pork tenderloin", "the pork"]], [["250 g sweet potato", "the sweet potato"]], [["Lettuce (about 50 g)", "the lettuce"]], [["Tomato (about 100 g)", "the tomato"]], [["Cucumber (about 80 g)", "the cucumber"]], [["1 tbsp olive oil (10 g)", "the olive oil"]], [["Rosemary, garlic and lemon", "the rosemary, garlic and lemon"]]],
  steps:["Cube {1} and roast it with half the olive oil and rosemary.", "Season {0} with garlic and lemon.", "Grill the meat until fully cooked.", "Make a salad with {2}, {3} and {4}.", "Serve everything together."]},
 salmao_selv:{name:"Baked salmon with wild rice and asparagus",title:"Baked salmon with wild rice and asparagus",adv:"Salmon gives protein and omega-3 fatty acids; the rice helps restore energy.",ing:[[["150 g salmon", "the salmon"]], [["70 g wild rice (uncooked weight)", "the rice"]], [["150 g asparagus", "the asparagus"]], [["Lemon", "the lemon"]], [["Garlic", "the garlic"]], [["1 tsp olive oil (5 g)", "the olive oil"]], [["Pepper and parsley", "the pepper and parsley"]]],
  steps:["Season {0} with {3}, {4} and pepper.", "Bake at 180 °C for about 15 to 20 minutes, depending on the size of the fillet.", "Cook {1}.", "Steam {2} or sauté them lightly with {5}.", "Serve the salmon with the rice and asparagus."]},
 bacalhau_bras:{name:"Lighter bacalhau à Brás (salt cod with potato and egg)",title:"Lighter bacalhau à Brás (salt cod with potato and egg)",adv:"A lighter take on a Portuguese classic, with high-quality protein and carbohydrates.",ing:[[["150 g soaked salt cod", "the cod"]], [["200 g potatoes", "the potatoes"]], [["1 egg", "the egg"]], [["1 egg white", "the egg white"]], [["½ onion (about 50 g)", "the onion"]], [["Parsley", "the parsley"]], [["1 tsp olive oil (5 g)", "the olive oil"]], [["Olives (optional)", "the olives"]]],
  steps:["Boil {0} and flake it, removing skin and bones.", "Cut {1} into thin sticks and bake or air-fry them, without deep-frying.", "Lightly sauté {4} with {6}.", "Add the cod and the potatoes.", "Add {2} and {3}, beaten.", "Stir until creamy and finish with {5} and {7}."]},
 pescada_cuscuz:{name:"Hake with wholemeal couscous and Mediterranean vegetables",title:"Hake with wholemeal couscous and Mediterranean vegetables",adv:"An easy meal with lean protein and carbohydrates for energy.",ing:[[["170 g hake", "the hake"]], [["75 g wholemeal couscous (uncooked weight)", "the couscous"]], [["½ courgette (about 100 g)", "the courgette"]], [["100 g cherry tomatoes", "the cherry tomatoes"]], [["½ yellow pepper (about 75 g)", "the pepper"]], [["1 tbsp olive oil (10 g)", "the olive oil"]], [["Lemon and coriander", "the lemon and coriander"]]],
  steps:["Season {0} with {6}.", "Bake or steam it.", "Prepare {1} with hot water, following the packet instructions.", "Sauté {2}, {3} and {4} with {5}.", "Put everything on a plate and serve."]},
 atum_pesto:{name:"Grilled fresh tuna with wholemeal pasta and spinach pesto",title:"Grilled fresh tuna with wholemeal pasta and spinach pesto",adv:"Combines high-quality protein, carbohydrates and unsaturated fats.",ing:[[["150 g fresh tuna", "the tuna"]], [["75 g wholemeal pasta (uncooked weight)", "the pasta"]], [["30 g spinach", "the spinach"]], [["10 g walnuts", "the walnuts"]], [["1 tsp olive oil (5 g)", "the olive oil"]], [["Lemon juice", "the lemon"]], [["Garlic", "the garlic"]]],
  steps:["Cook {1}.", "Blend {2} with {3}, {6}, {4} and {5}.", "Grill {0} until cooked through.", "Toss the pasta in the pesto.", "Serve with the sliced tuna."]},
 grao_bowl:{name:"Chickpea, egg and sweet potato bowl with yoghurt dressing",title:"Chickpea, egg and sweet potato bowl with yoghurt dressing",adv:"Provides protein, fibre, iron, carbohydrates and a range of micronutrients. A great way to vary your protein sources.",ing:[[["150 g cooked chickpeas", "the chickpeas"]], [["2 eggs", "the eggs"]], [["180 g sweet potato", "the sweet potato"]], [["½ cucumber (about 100 g)", "the cucumber"]], [["1 tomato (about 120 g)", "the tomato"]], [["50 g plain yoghurt", "the yoghurt"]], [["Lemon, mint and pepper", "the lemon, mint and pepper"]], [["1 tsp olive oil (5 g)", "the olive oil"]]],
  steps:["Boil {1} for 8 to 10 minutes.", "Cube {2} and roast it in the oven or air fryer.", "Warm {0} in a pan with {7} and spices.", "Mix {5} with {6}.", "Put the chickpeas, sweet potato, {3} and {4} in a bowl.", "Add the halved eggs and the yoghurt dressing."]},
 risotto:{name:"Mushroom, pea and parmesan risotto",title:"Mushroom, pea and parmesan risotto",adv:"Carbohydrates for energy, fibre, and plant and dairy protein. For more protein, add a portion of fresh cheese or plain skyr.",ing:[[["80 g risotto rice (uncooked weight)", "the rice"]], [["100 g fresh mushrooms", "the mushrooms"]], [["80 g peas", "the peas"]], [["30 g parmesan", "the parmesan"]], [["½ onion (about 50 g)", "the onion"]], [["1 tsp olive oil (5 g)", "the olive oil"]], [["400 ml low-salt vegetable stock", "the stock"]], [["Parsley and pepper", "the parsley and pepper"]]],
  steps:["Sauté {4} in {5}.", "Add {1}, sliced.", "Stir in {0}.", "Add {6} a little at a time, stirring.", "Halfway through, add {2}.", "When the rice is creamy and cooked, stir in {3}.", "Finish with {7}."]},
 lentilhas:{name:"Red lentil soup with yoghurt and coriander",title:"Spiced red lentil soup",ing:[[["80 g red lentils","the lentils"]],[["1 onion and 1 carrot","the onion and the carrot"]],[["1 garlic clove","the garlic"]],[["1 tsp cumin and ½ tsp turmeric","the spices"]],[["700 ml homemade vegetable stock","the stock"]],[["1 tbsp plain yoghurt","the yoghurt"],["1 tbsp coconut yoghurt","the yoghurt"]],[["Fresh coriander and lemon","the coriander"],["Fresh parsley and lemon","the parsley"]]],
  steps:["Chop {1} and {2} and soften for 5 minutes in a little olive oil.","Add {3} and stir for 1 minute.","Rinse {0}, add them with {4} and simmer for 20 minutes.","Blend half of the soup so it turns creamy.","Serve with {5}.","Finish with {6}."]},
 grao:{name:"Chickpea, feta and cherry tomato salad",title:"Chickpea, {3t} and cherry tomato salad",ing:[[["150 g cooked chickpeas","the chickpeas"]],[["120 g cherry tomatoes","the tomatoes"]],[["½ cucumber","the cucumber"]],[["40 g feta cheese","the feta"],["½ avocado, diced","the avocado"],["40 g smoked tofu, diced","the smoked tofu"]],[["6 olives","the olives"]],[["1 tbsp olive oil, lemon juice and oregano","the olive oil, lemon and oregano"]]],
  steps:["Drain {0} and rinse.","Halve {1} and dice {2}.","Combine everything in a bowl with {3}.","Add {4}.","Dress with {5} and pepper."]},
 tofu:{name:"Tofu stir-fry with vegetables and brown rice",title:"{0T} stir-fry with vegetables and brown rice",ing:[[["150 g firm tofu","the tofu"],["150 g chicken breast strips","the chicken"],["150 g cooked chickpeas","the chickpeas"]],[["60 g brown rice (uncooked)","the rice"]],[["1 red pepper","the pepper"]],[["150 g broccoli","the broccoli"],["150 g green beans","the green beans"]],[["1 tbsp soy sauce and 1 tsp grated ginger","the soy sauce and ginger"],["1 tsp grated ginger and lime juice","the ginger and lime"]],[["1 tsp sesame oil and sesame seeds","the sesame"],["1 tsp olive oil and chives","the chives"]]],
  steps:["Cook {1} according to the pack.","Pat {0} dry, cut into pieces and brown in a very hot pan until cooked.","Remove {0} and stir-fry {2} and {3} for 5 minutes.","Return {0} with {4} and toss for 1 minute.","Serve over the rice with {5}."]}
};
const EX_EN={
 agachamento:{name:"Squat",muscles:"Glutes · Quads",cues:["Feet shoulder-width apart, toes slightly out.","Lower as if sitting on a chair, weight in your heels.","Knees in line with your feet, chest open.","Squeeze your glutes as you stand up."]},
 afundo:{name:"Lunge",muscles:"Glutes · Legs",cues:["Take a long step forward.","Lower until both knees reach 90°.","Your back knee almost touches the floor.","Push through the front heel to stand up."]},
 ponte:{name:"Glute bridge",muscles:"Glutes · Hamstrings",cues:["Lie on your back, knees bent, feet on the floor.","Lift your hips until knees, hips and shoulders line up.","Squeeze your glutes for 1 second at the top.","Lower slowly without fully resting."]},
 flexao:{name:"Push-up",muscles:"Chest · Triceps · Core",cues:["Hands under your shoulders.","Body in a straight line from head to feet.","Lower your chest close to the floor.","Beginner? Keep your knees on the floor."]},
 prancha:{name:"Plank",muscles:"Core · Shoulders",cues:["Forearms on the floor, elbows under shoulders.","Brace your abs and glutes.","Don't let your hips drop or rise.","Breathe calmly and steadily."]},
 polichinelos:{name:"Jumping jacks",muscles:"Cardio · Full body",cues:["Jump while opening your legs and arms at the same time.","Land softly on the balls of your feet.","Keep a steady rhythm.","No jumping? Step one leg out at a time."]},
 elevacao:{name:"Lateral raise",muscles:"Shoulders",cues:["Light dumbbells by your sides.","Raise your arms to shoulder height.","Elbows slightly bent.","Lower over 2 seconds, with control."]},
 escaladores:{name:"Mountain climbers",muscles:"Core · Cardio",cues:["Start in a high plank.","Drive one knee to your chest, then the other.","Keep your hips low and stable.","Speed up only if your form holds."]},
 remada:{name:"Bent-over row",muscles:"Back · Biceps",cues:["Hinge forward with a straight back.","Knees slightly bent.","Pull the dumbbells towards your hips.","Squeeze your shoulder blades at the top."]},
 coice:{name:"Donkey kick",muscles:"Glutes",cues:["On all fours, hands under shoulders.","Drive your heel up towards the ceiling.","Don't arch your lower back.","Do all reps on one side, then switch."]},
 superman:{name:"Prone leg lift",muscles:"Glutes · Lower back",cues:["Lie face down, forehead resting on your hands.","Squeeze your glutes and lift both straight legs.","Hold for 1 second at the top.","Lower slowly, don't drop."]},
 lateral:{name:"Side-lying leg raise",muscles:"Legs · Hips",cues:["Lie on your side, head resting on your arm.","Legs straight, stacked on top of each other.","Lift the top leg to about 45°.","Lower with control. Switch sides after the set."]},
 abdominal:{name:"Crunch",muscles:"Abs",cues:["Lie on your back, knees bent.","Hands behind your head, without pulling your neck.","Lift your shoulders off the floor as you breathe out.","Lower slowly."]}
};
const GOALS_EN={massa:{label:"Build muscle",short:"Muscle gain",desc:"Strength training with progressive load"},perder:{label:"Lose weight",short:"Weight loss",desc:"Circuits that burn more calories"},definir:{label:"Get toned",short:"Toning",desc:"Tone up and reduce body fat"}};
const LEVELS_EN={ini:"Beginner",int:"Intermediate",adv:"Advanced"};
const DAYNAMES_EN={massa:["Glutes & Legs","Upper body","Glutes & Core","Full body","Legs & Shoulders","Glute focus","Active recovery"],perder:["HIIT burn","Core & Cardio","Leg circuit","Full body","Light cardio","Cardio ladder","Active recovery"],definir:["Toned legs","Arms & Back","Core & Glutes","Full-body toning","Glutes & Cardio","Arms & Core","Active recovery"]};
const ZONES_EN=["Flat tummy","Firm glutes","Toned chest","Slim body","Toned legs","Glutes & core"];
const ALLERGENS_EN={gluten:"Gluten",trigo:"Wheat",centeio:"Rye",cevada:"Barley",aveia_c:"Oats",lactose:"Milk / lactose",ovo:"Eggs",peixe:"Fish",marisco:"Shellfish (all)",camarao:"Shrimp",lagosta:"Lobster",caranguejo:"Crab",lagostim:"Crayfish",ameijoa:"Clams",mexilhao:"Mussels",polvo:"Octopus",lula:"Squid",frutos_secos:"Tree nuts (all)",amendoa:"Almond",avela:"Hazelnut",noz:"Walnut",caju:"Cashew",pistacio:"Pistachio",amendoim:"Peanuts",sesamo:"Sesame seeds",soja:"Soy",mostarda:"Mustard"};
const DISLIKES_EN={abacate:"Avocado",banana:"Banana",brocolos:"Broccoli",coentros:"Coriander",espinafres:"Spinach",kiwi:"Kiwi",tofu:"Tofu",frango:"Chicken",salmao:"Salmon",grao:"Chickpeas",lentilhas:"Lentils",quinoa:"Quinoa",queijo:"Cheese",azeitonas:"Olives"};
const CAL_EN={MES:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],DIA:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],DIAL:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]};

/* __DICT__ */
const DICT={
"Para completar o dia":"To round off your day","Para descontrair depois do treino":"To unwind after your workout","Descanso ativo":"Active rest","Yoga e Pilates":"Yoga and Pilates","Todas":"All","Pilates":"Pilates","Yoga":"Yoga","Grátis":"Free","min":"min","s":"s","os dois lados":"both sides","Os dois lados":"Both sides","Segue a modelo ao teu ritmo. Toca num exercício para veres os passos, a respiração e os erros comuns.":"Follow the model at your own pace. Tap an exercise to see the steps, breathing and common mistakes.","Começar":"Start","Se sentires dor, para. Na gravidez, com tensão alta ou lesões, fala primeiro com o teu médico.":"If you feel pain, stop. If you're pregnant or have high blood pressure or an injury, talk to your doctor first.","Se sentires dor, para. Na gravidez, com tensão alta, glaucoma ou lesões, fala primeiro com o teu médico.":"If you feel pain, stop. If you're pregnant or have high blood pressure, glaucoma or an injury, talk to your doctor first.","Nível 1":"Level 1","Nível 2":"Level 2","Como fazer":"How to do it","Respiração":"Breathing","Inspira":"Breathe in","Expira":"Breathe out","Erros comuns":"Common mistakes","Mais fácil":"Easier","Mais difícil":"Harder","Inspira…":"Breathe in…","Expira…":"Breathe out…",

"Apagar a conta":"Delete account","Vais apagar a tua conta e ":"You're about to delete your account and ","todos os dados guardados nela":"all the data saved in it",": perfil, pesos, treinos feitos, refeições, pratos e favoritos, em todos os dispositivos.":": profile, weights, completed workouts, meals, plates and favourites, on every device.","Esta ação não pode ser desfeita. A subscrição, se tiveres uma, é gerida à parte na loja onde a ativaste.":"This can't be undone. Any subscription is managed separately in the store where you started it.","Sim, apagar a conta":"Yes, delete my account","A apagar…":"Deleting…","Voltar":"Back","Vais apagar o teu plano, pesos, treinos, refeições, pratos e favoritos ":"You're about to delete your plan, weights, workouts, meals, plates and favourites ","deste telemóvel":"from this phone"," e voltar ao início.":" and start over.","Não tens conta, por isso estes dados não estão guardados em mais nenhum sítio. Esta ação não pode ser desfeita.":"You don't have an account, so this data isn't saved anywhere else. This can't be undone.","Sim, apagar tudo":"Yes, delete everything","Cancelar":"Cancel","Apagar dados":"Delete data","Escolhe o que queres apagar.":"Choose what to delete.","Apagar só deste telemóvel":"Delete from this phone only","Termina a sessão e limpa os dados aqui. Continuam na tua conta e voltam quando entrares outra vez.":"Signs you out and clears the data here. It stays in your account and comes back when you sign in again.","Apagar a conta e todos os dados":"Delete account and all data","Apaga a conta e tudo o que está guardado nela, em todos os dispositivos. Não pode ser desfeito.":"Deletes the account and everything saved in it, on every device. Can't be undone.","Não foi possível apagar a conta. Verifica a ligação à internet e tenta outra vez.":"Couldn't delete the account. Check your internet connection and try again.",
"-12€":"-€12","Calorias":"Calories","Plano de treino e calorias recalculados":"Workout plan and calories updated","Pesquisar alimento":"Search food","Adicionar outro alimento a evitar":"Add another food to avoid","Registar peso":"Log weight","Agora não":"Not now",
"Exercícios":"Exercises","Os meus exercícios":"My exercises","Toca no coração dos exercícios de que mais gostas: entram nos teus treinos no lugar de outros do mesmo grupo muscular.":"Tap the heart on the exercises you like most: they replace others for the same muscle group in your workouts.","Usar os meus favoritos nos treinos":"Use my favourites in workouts","favorito":"favourite","favoritos":"favourites","exercícios":"exercises","exercícios para casa e ginásio":"exercises for home and gym","Escolhe os exercícios de que mais gostas e eles passam a fazer parte dos teus treinos.":"Pick the exercises you like most and they become part of your workouts.","Ver todos e gerir favoritos":"See all and manage favourites","Escolher favoritos":"Choose favourites","Nos meus favoritos":"In my favourites","Adicionar aos favoritos":"Add to favourites","Remover dos favoritos":"Remove from favourites","Ginásio":"Gym","Em casa":"At home","No ginásio":"At the gym","Pernas e glúteos":"Legs and glutes","Parte superior":"Upper body","Core":"Core","Cardio":"Cardio","Todos":"All",
"Construir prato":"Build a plate","Monta um prato à tua medida, com as calorias e os macros de cada alimento.":"Build a plate your way, with the calories and macros of every food.","O meu prato":"My plate","Quanto tem?":"What's in it?","Por calorias":"By calories","Por proteína":"By protein","Livre":"Free","Total do prato":"Plate total","Meta":"Goal","Na meta":"On target","Faltam":"To go:","Passaste":"Over by","proteína":"protein","O prato está vazio. Junta alimentos e as gramas e vês logo as calorias e os macros.":"Your plate is empty. Add foods and grams to see the calories and macros right away.","Adicionar alimento":"Add food","Ajustar à minha meta":"Fit to my goal","Desfazer":"Undo","Guardar em":"Save to","Limpar prato":"Clear plate","Os meus pratos":"My plates","alimentos":"foods","a mostrar os primeiros 60":"showing the first 60","Nenhum alimento encontrado.":"No food found.","Não foi possível carregar a tabela de alimentos. Verifica a ligação à internet e tenta de novo.":"Couldn't load the food table. Check your internet connection and try again.","Pesquisar alimento (ex.: salmão)":"Search food (e.g. salmão)","Ver o meu prato":"See my plate","do teu dia":"of your day","Fibra":"Fiber","Adicionar ao prato":"Add to plate","Remover do prato":"Remove from plate","Voltar à pesquisa":"Back to search","Valores por 100 g de parte edível.":"Values per 100 g of edible portion.","Todos":"All","Peixe e marisco":"Fish and seafood","Carne":"Meat","Ovos":"Eggs","Lacticínios":"Dairy","Cereais e pão":"Cereals and bread","Batata e tubérculos":"Potatoes and tubers","Legumes":"Vegetables","Fruta":"Fruit","Leguminosas e frutos secos":"Pulses and nuts","Azeite e gorduras":"Oils and fats","Pratos":"Dishes","Bebidas":"Drinks","Doces":"Sweets","Outros":"Other","Aumentámos as quantidades na mesma proporção para chegares à meta.":"We increased all amounts evenly so you reach your goal.","Reduzimos as quantidades na mesma proporção para ficares na meta.":"We reduced all amounts evenly so you stay on target.","Ajustámos as quantidades na mesma proporção para chegares à proteína.":"We adjusted all amounts evenly to reach your protein.","O prato já está na meta.":"Your plate is already on target.","Remover prato":"Remove plate","Gramas":"Grams","Menos 10 g":"10 g less","Mais 10 g":"10 g more",
"(retirado)":"(removed)","+10 s":"+10 s",". O IMC é uma referência geral e não mede músculo nem gordura.":". BMI is a general guide and doesn't measure muscle or fat.","/mês":"/month",
"1 treino e 2 receitas desbloqueados":"1 workout and 2 recipes unlocked","20 x 3":"20 x 3",
"A SEGUIR":"UP NEXT","A ajustar ao teu horário":"Fitting it to your schedule","A analisar as tuas respostas":"Analysing your answers","A criar o teu plano…":"Creating your plan…",
"A foto mostra o prato já com as tuas trocas. Os valores nutricionais são da receita original (aproximados).":"The photo shows the dish with your swaps. Nutrition values are from the original recipe (approximate).",
"A foto mostra uma versão próxima: alguns ingredientes trocados não aparecem na imagem. Os valores nutricionais são da receita original (aproximados).":"The photo shows a close version: some swapped ingredients don't appear in the image. Nutrition values are from the original recipe (approximate).",
"Acesso total a treinos e receitas.":"Full access to workouts and recipes.","Acompanhamento personalizado":"Personalised coaching","Adaptada para ti":"Adapted for you","Adaptada às tuas preferências":"Adapted to your preferences","Adicionar":"Add",
"Alergias e intolerâncias":"Allergies and intolerances","Alergias e preferências":"Allergies and preferences","Almoço":"Lunch","Altura":"Height","Anterior":"Previous","Anual":"Yearly",
"Ao mudar o objetivo, o plano de treino e as calorias são recalculados.":"Changing your goal recalculates your workout plan and calories.","Apagar dados de exemplo":"Delete sample data","Apagar todos os dados":"Delete all data",
"As receitas trocam estes alimentos por alternativas. Se não houver alternativa, a receita deixa de aparecer.":"Recipes swap these foods for alternatives. If there's no alternative, the recipe is hidden.",
"Ativar":"Activate","Atual":"Current","Avançado":"Advanced",
"Bebe um copo de água antes de cada refeição e procura incluir proteína em todas: ajuda a controlar a fome e a recuperar do treino.":"Drink a glass of water before each meal and include protein in every one: it helps control hunger and recover from training.",
"Biblioteca de exercícios":"Exercise library","Calorias por dia":"Calories per day","Cancela quando quiseres antes do fim do teste.":"Cancel anytime before the trial ends.",
"Começa a subscrição anual, se não cancelares.":"Your yearly subscription starts unless you cancel.","Começa a subscrição mensal, se não cancelares.":"Your monthly subscription starts unless you cancel.",
"Começar":"Start","Começar rotina de chão":"Start floor routine","Começar treino":"Start workout","Começas a treinar e desistes sempre?":"Always start working out and then give up?",
"Como fazer":"How to do it","Como te chamas?":"What's your name?","Como é a tua rotina?":"What's your routine like?","Conta":"Account","Continuar":"Continue","Continuar com Apple":"Continue with Apple","Continuar com Google":"Continue with Google","Continuar com a versão gratuita":"Continue with the free version",
"Cria a conta para não perderes o plano, o peso registado e os treinos feitos.":"Create an account so you don't lose your plan, logged weight and completed workouts.",
"Dados de exemplo":"Sample data","Descanso":"Rest","Dias por semana":"Days per week","Dica do dia":"Tip of the day","Duração":"Duration","Editar":"Edit","Em casa":"At home",
"Escolhe o que não pode ou não queres comer. As receitas trocam esses ingredientes por alternativas ou deixam de aparecer.":"Choose what you can't or don't want to eat. Recipes swap those ingredients for alternatives or are hidden.",
"Esta semana":"This week","Estimativa pela fórmula de Mifflin-St Jeor":"Estimate using the Mifflin-St Jeor formula","Estou a começar ou parei há muito tempo":"I'm just starting or stopped a long time ago",
"Evolução semanal do IMC":"Weekly BMI trend","Evolução semanal do peso":"Weekly weight trend","Ex.: cogumelos":"E.g. mushrooms","Experimentar 7 dias grátis":"Try 7 days free",
"Faltam":"To go","Para ganhar":"To gain","Faturado todos os meses":"Billed every month","Fechar":"Close","Feito":"Done","Feito à tua medida":"Made for you","Guarda o teu progresso":"Save your progress","Guardar":"Save",
"Hidratos":"Carbs","Gordura":"Fat","Hoje":"Today","IMC":"BMI","IMC atual":"Current BMI","Idade":"Age","Idioma":"Language","Ingredientes principais":"Main ingredients","Ingredientes · 1 porção":"Ingredients · 1 serving",
"Iniciante":"Beginner","Intermédio":"Intermediate","Início":"Start","Jantar":"Dinner","Ceia":"Late snack","CEIA":"LATE SNACK","Lanche":"Snack","Local":"Location","Mais":"More","Mais 500 g":"Plus 500 g","Menos":"Less","Menos 500 g":"Minus 500 g","Mensal":"Monthly","Meta diária":"Daily target",
"Nenhuma restrição":"No restrictions","Neste prato":"In this dish","Voltar à receita original":"Back to the original recipe","As calorias aqui são calculadas alimento a alimento e podem ser um pouco diferentes das da receita.":"Calories here are worked out food by food and may differ a little from the recipe's.","Editar alimentos":"Edit foods","A tua versão":"Your version","Alterada":"Changed","É assim que esta receita aparece sempre: no plano, nas calorias do dia e na lista de compras.":"This is how the recipe always shows up: in the plan, in your daily calories and on the shopping list.","Voltar ao original":"Back to original","A editar a receita":"Editing the recipe","Guardar a alteração":"Save the change","Sempre que aparecer":"Every time it shows up","Só muda neste dia. Nos outros dias a receita fica como estava.":"Only changes this day. On other days the recipe stays as it was.","A editar o prato do":"Editing the plate for","A editar um dos «Os meus pratos»":"Editing one of «My plates»","registado a":"logged on","Cancelar edição":"Cancel editing","Apagar dos meus pratos":"Delete from my plates","No ginásio":"At the gym","Nome":"Name","Nutrição":"Nutrition","Não gosto de":"I don't like","Não tenho restrições":"I have no restrictions",
"Não és a única. Falta tempo e motivação, e os planos genéricos não ajudam.":"You're not the only one. Time and motivation run short, and generic plans don't help.",
"Nível":"Level","Tenho um código":"I have a code","🎁 Tenho um código":"🎁 I have a code","Editar idade, altura e peso objetivo":"Edit age, height and goal weight","O plano completo para o teu objetivo":"The complete plan for your goal","O teu plano está pronto":"Your plan is ready","O teu plano semanal":"Your weekly plan","Objetivo":"Goal","Onde vais treinar":"Where will you train",
"Outro alimento":"Other food","POUPA 17%":"SAVE 17%","Administração":"Admin","Retomar subscrição":"Resume subscription","Pagamentos e faturas":"Payments and invoices","Pagamentos seguros com Stripe. Podes mudar o cartão e ver as faturas em \"Pagamentos e faturas\".":"Secure payments with Stripe. Change your card and see invoices in \"Payments and invoices\".","Códigos de oferta":"Gift codes","Códigos vitalícios":"Lifetime codes","Oferece Premium para sempre a quem quiseres":"Give Premium forever to anyone you like","Para quem é (opcional, só tu vês)":"Who it's for (optional, only you see this)","Gerar código vitalício":"Generate lifetime code","Códigos criados":"Codes created","A carregar…":"Loading…","Sem nota":"No note","Usado":"Used","Por usar":"Unused","Ainda não criaste nenhum código.":"You haven't created any codes yet.","Novo código vitalício":"New lifetime code","Código criado":"Code created","Código copiado":"Code copied","Não foi possível criar o código":"Couldn't create the code","Premium vitalício":"Lifetime Premium","Para sempre — oferta":"Forever — gift","Premium vitalício ativado. Bons treinos!":"Lifetime Premium activated. Enjoy your workouts!","Não foi possível carregar a lista.":"Couldn't load the list.","Mensagem copiada":"Message copied","Mínimo 8 caracteres":"At least 8 characters","Preço de fundadora":"Founder price","PREÇO DE FUNDADORA":"FOUNDER PRICE","Garantido enquanto mantiveres a subscrição":"Locked in for as long as you stay subscribed","Promoção de Ano Novo":"New Year offer","PROMOÇÃO DE ANO NOVO":"NEW YEAR OFFER","Operação verão":"Summer offer","OPERAÇÃO VERÃO":"SUMMER OFFER","Só no primeiro ano":"First year only","Faturado todos os meses · sem teste grátis":"Billed monthly · no free trial","Treina sem limites":"Train without limits","Cancela quando quiseres.":"Cancel anytime.","Todos os exercícios com demonstração em vídeo":"Every exercise with a video demo","Construtor de pratos com o teu objetivo":"Plate builder for your goal","Experimentar 7 dias grátis":"Try 7 days free","Tens um código de oferta?":"Have a gift code?","Partilhar":"Share","Convida uma amiga":"Invite a friend","As duas ganham 1 mês grátis":"You both get 1 month free","Oferecer nevufit":"Gift nevufit","Cartão-presente de 3 meses ou 1 ano":"3-month or 1-year gift card","A tua subscrição":"Your subscription","Cancelar subscrição":"Cancel subscription","Antes de ires…":"Before you go…","Sabemos que há fases em que é difícil treinar. Em vez de cancelar, podes:":"We know some phases make training hard. Instead of cancelling, you can:","Pausar 1 mês":"Pause for 1 month","3 meses a metade do preço":"3 months at half price","Cancelar mesmo assim":"Cancel anyway","Atenção: se cancelares, perdes o preço de fundadora.":"Note: if you cancel, you lose the founder price.","O teu preço de fundadora fica garantido enquanto mantiveres a subscrição.":"Your founder price is locked in for as long as you stay subscribed.","Subscrição em pausa":"Subscription paused","Retomar":"Resume","Gerir":"Manage","Premium · oferta":"Premium · gift","Treinar juntas é mais fácil":"Training together is easier","Tu e ela ganham 1 mês grátis":"You both get 1 month free","Partilha a tua ligação. Quando a tua amiga começar a subscrição, as duas recebem um mês de Premium.":"Share your link. When your friend subscribes, you both get a month of Premium.","O teu código":"Your code","Partilhar ligação":"Share link","Copiar ligação":"Copy link","Ligação copiada":"Link copied","Cria conta para acompanhares os teus convites.":"Create an account to track your invites.","Cartão-presente":"Gift card","Oferece treinos e receitas":"Give workouts and recipes","Pagas uma vez, também com MB WAY. Recebes um código para dar a quem quiseres.":"Pay once. You get a code to give to anyone you like.","Pagamento único · sem renovação":"One-off payment · no renewal","Comprar cartão-presente":"Buy gift card","Recebeste um código?":"Got a code?","Código de oferta":"Gift code","Ativar":"Activate","Os pagamentos ficam disponíveis em breve":"Payments are coming soon","Código inválido ou já usado":"Invalid or already used code","Este código foi enviado para outro email. Entra com a conta desse email para o ativar.":"This code was sent to a different email. Sign in with that email's account to activate it.","Demasiadas tentativas. Tenta daqui a uma hora.":"Too many attempts. Try again in an hour.","Subscrição cancelada":"Subscription cancelled","Bem-vinda de volta!":"Welcome back!","Feito: 3 meses a metade do preço":"Done: 3 months at half price","Mudaste para o plano anual":"You switched to the annual plan","Premium ativo":"Premium active","Passo":"Step","Paywall":"Paywall","Pequeno-almoço":"Breakfast","Perfil":"Profile","Perguntas":"Questions",
"Pesa-te sempre no mesmo dia da semana, de manhã e em jejum, para comparar melhor.":"Weigh yourself on the same day each week, in the morning before eating, for a fair comparison.",
"Peso":"Weight","Peso atual":"Current weight","Peso em kg":"Weight in kg","Peso objetivo":"Target weight","Peso saudável":"Healthy weight","Abaixo do peso":"Underweight","Excesso de peso":"Overweight","Obesidade":"Obesity",
"Plano":"Plan","Premium · teste grátis":"Premium · free trial","Preparação":"Method","Progresso":"Progress","Proteína":"Protein",
"Protótipo: a conta não é criada, os dados ficam só neste navegador.":"Prototype: no account is created, data stays in this browser only.","Protótipo: nenhum pagamento é processado.":"Prototype: no payment is processed.",
"Qual é a tua experiência com treino?":"How experienced are you with training?","Qual é o teu objetivo?":"What's your goal?",
"Receitas saudáveis com calorias e macros":"Healthy recipes with calories and macros","Refazer as perguntas":"Retake the questions","Regista o peso durante 2 semanas para veres a evolução.":"Log your weight for 2 weeks to see your progress.",
"Registar peso":"Log weight","Registo semanal de peso e IMC":"Weekly weight and BMI tracking","Registos":"Entries","Rotina de chão 20 × 3":"Floor routine 20 × 3","Sair do treino":"Exit workout","Saltar descanso":"Skip rest",
"Seguinte":"Next","Semana a semana":"Week by week","Separadores":"Tabs","Sim, sou eu":"Yes, that's me","Sobre ti":"About you","Sugestão para hoje":"Today's suggestion","Tempo por treino":"Time per workout",
"Tens alergias registadas: confirma sempre os rótulos dos produtos, porque alguns podem conter vestígios. Em caso de alergia grave, segue as indicações do teu médico.":"You have allergies saved: always check product labels, as some may contain traces. If you have a severe allergy, follow your doctor's advice.",
"Todas":"All","Todos os exercícios com demonstração animada":"Every exercise with an animated demo","Treina sem limites durante 7 dias":"Train without limits for 7 days","Treino com regularidade há mais de 1 ano":"I've trained regularly for over a year",
"Treino concluído!":"Workout complete!","Treino às vezes, conheço os exercícios básicos":"I train sometimes and know the basic exercises","Treinos":"Workouts",
"Treinos curtos, ao teu ritmo, que encaixam no teu dia. Com receitas simples para acompanhar.":"Short workouts at your pace that fit your day. With simple recipes to match.","Treinos por semana":"Workouts per week",
"Usamos estes dados para calcular o teu IMC e as calorias do dia.":"We use this to work out your BMI and daily calories.","Usar email":"Use email",
"Valores aproximados por porção. Para um plano alimentar personalizado, fala com uma nutricionista.":"Approximate values per serving. For a personalised meal plan, talk to a dietitian.",
"Vamos resolver isso juntas":"Let's fix that together","Ver o meu plano":"See my plan","Ver todas":"See all","Versão gratuita":"Free version","Voltar":"Back","anos":"yrs",
"kcal (estimativa)":"kcal (estimate)","kg até ao objetivo":"kg to goal","repetições":"reps","segundos":"seconds","treinos esta semana":"workouts this week","· exemplo":"· sample","Índice de massa corporal":"Body mass index",
"Dia de recuperar":"Recovery day","Semana completa. Excelente!":"Week complete. Great job!","Sem receitas nesta categoria.":"No recipes in this category.","Sem receitas compatíveis com as tuas restrições.":"No recipes match your restrictions.",
"Sem nome":"No name","dia":"day","dias":"days","semana":"week","semanas":"weeks","Sem halteres? Usa duas garrafas de água de 1,5 L.":"No dumbbells? Use two 1.5 L water bottles.","até ao objetivo":"to goal","Palavra-passe":"Password","Entrar":"Sign in","A criar conta…":"Creating account…","A entrar…":"Signing in…","nome@email.com":"name@email.com","Email ou palavra-passe incorretos.":"Wrong email or password.","Ainda não confirmaste o teu email. Abre a mensagem que te enviámos.":"You haven't confirmed your email yet. Open the message we sent you.","Já existe uma conta com este email. Entra com ela.":"There's already an account with this email. Sign in with it.","A palavra-passe precisa de pelo menos 6 caracteres.":"Your password needs at least 6 characters.","Demasiadas tentativas. Espera um pouco e tenta de novo.":"Too many attempts. Wait a little and try again.","Não foi possível ligar ao servidor. Verifica a internet e tenta de novo.":"Couldn't reach the server. Check your connection and try again.","Escreve um email válido.":"Enter a valid email.","Podes criar uma conta agora ou mais tarde, se preferires.":"You can create an account now or later, if you prefer.","Com conta, o teu plano, o peso e os treinos ficam guardados.":"With an account, your plan, weight and workouts are saved.","Criar conta":"Create account","Continuar sem conta":"Continue without an account","Já tenho conta? Entrar":"Already have an account? Sign in","Agora não":"Not now","Bem-vinda de volta":"Welcome back","Entra na tua conta para recuperares o teu plano, as tuas escolhas e o teu progresso.":"Sign in to get back your plan, choices and progress.","Entrar com Apple":"Sign in with Apple","Entrar com Google":"Sign in with Google","Entrar com email":"Sign in with email","Protótipo: não há início de sessão real, os dados ficam só neste navegador.":"Prototype: there's no real sign-in, data stays in this browser only.","Ainda não tens conta":"You don't have an account yet","Cria uma conta para guardares o plano, as escolhas e o progresso.":"Create an account to save your plan, choices and progress.","Já tenho conta":"I have an account","As minhas escolhas e preferências":"My choices and preferences","Escolhas e preferências":"Choices and preferences","Treino":"Training","Corpo":"Body","Alimentação":"Food","App":"App","Terminar sessão":"Sign out","Conta":"Account","Aparência":"Appearance","Automático":"Automatic","Claro":"Light","Escuro":"Dark","Cria já a tua conta":"Create your account now","kcal restantes":"kcal left","kcal acima da meta":"kcal over goal","Comido hoje":"Eaten today","Refeição OK":"Meal OK","Refeição OK, marcada":"Meal OK, marked","refeição":"meal","refeições":"meals","Toca em «Refeição OK» numa refeição":"Tap «Meal OK» on a meal","Marcar como comida hoje":"Mark as eaten today","Comida hoje · desfazer":"Eaten today · undo","Estimativa pela fórmula de Mifflin-St Jeor · recomeça todos os dias":"Mifflin-St Jeor estimate · resets every day","Esqueci-me da palavra-passe":"I forgot my password","Já tenho conta? Entrar":"Already have an account? Sign in","Faz Login aqui":"Sign in here","Editar":"Edit","Editar perfil":"Edit profile","O teu nome":"Your name","Convida amigas":"Invite friends","Histórico de refeições, dia a dia e mês a mês":"Meal history, day by day and month by month","Estatísticas":"Statistics","Convite de uma amiga":"Invite from a friend","−22% no primeiro mês do plano mensal":"22% off the first month of the monthly plan","10 amigas a pagar = nevufit para sempre":"10 paying friends = nevufit forever","Desbloqueia quando subscreves o Premium":"Unlocks when you subscribe to Premium","Histórico de refeições":"Meal history","O plano de treino completo para o teu objetivo":"The full training plan for your goal","Todas as receitas, com calorias e macros":"Every recipe, with calories and macros","Plano semanal de refeições à tua medida":"A weekly meal plan made for you","Lista de compras automática, por secções":"An automatic shopping list, by aisle","Partilha a lista com quem vai às compras":"Share the list with whoever does the shopping","Lista de compras":"Shopping list","Plano da semana":"Weekly meal plan","Frutas e legumes":"Fruit and veg","Talho":"Butcher","Peixaria":"Fishmonger","Laticínios e ovos":"Dairy and eggs","Padaria":"Bakery","Mercearia":"Groceries","Outros":"Other","Confirma se tens em casa":"Check if you have at home","No carrinho":"In the basket","Receitas na lista":"Recipes on the list","Partilhar":"Share","Limpar comprados":"Clear bought","Apagar a lista toda":"Delete the whole list","Adicionar":"Add","Adicionar outro item…":"Add another item…","Ainda está vazia.":"It's still empty.","Como encher a lista":"How to fill the list","Abre uma receita e toca em «Adicionar à lista», ou usa o Plano da semana para juntar todas as refeições de uma vez.":"Open a recipe and tap «Add to list», or use the Weekly meal plan to add all your meals at once.","Abrir o plano da semana":"Open the weekly plan","Junta os ingredientes das receitas numa lista.":"Put recipe ingredients into one list.","Vazia · adiciona receitas ou o plano da semana":"Empty · add recipes or the weekly plan","Adicionar à lista de compras":"Add to shopping list","Disponível no Premium":"Available with Premium","Doses":"Servings","Adicionar à lista":"Add to list","Esta receita já está na lista · ao adicionar outra vez, as quantidades somam-se.":"This recipe is already on the list · adding it again adds up the amounts.","Os ingredientes vão já adaptados às tuas alergias e preferências.":"Ingredients are already adapted to your allergies and preferences.","Uma semana de refeições feita para o teu objetivo.":"A week of meals built for your goal.","Gerar outro plano":"Make another plan","Vantagem desportiva":"Why it helps your training","Não precisas de ser perfeita, só de continuar.":"You don't need to be perfect, just keep going.","Cada treino conta, mesmo os curtos.":"Every workout counts, even the short ones.","O teu corpo agradece cada gota de esforço.":"Your body thanks you for every drop of effort.","Hoje é um bom dia para te escolheres a ti.":"Today is a good day to choose yourself.","Pequenos passos todos os dias fazem grandes mudanças.":"Small steps every day make big changes.","A motivação começa-te, o hábito mantém-te.":"Motivation gets you started, habit keeps you going.","Não compares o teu capítulo 1 com o capítulo 20 de outra pessoa.":"Don't compare your chapter 1 with someone else's chapter 20.","És mais forte do que pensas.":"You're stronger than you think.","Descansar também faz parte do progresso.":"Rest is part of progress too.","Come bem porque te respeitas, não porque te castigas.":"Eat well because you respect yourself, not to punish yourself.","O melhor treino é aquele que fazes.":"The best workout is the one you do.","Um dia mau não apaga uma semana boa.":"One bad day doesn't erase a good week.","Cuida do teu corpo: é o único sítio onde vais viver sempre.":"Look after your body: it's the only place you'll always live.","A consistência vence a intensidade.":"Consistency beats intensity.","Celebra o que o teu corpo consegue fazer, não só como ele parece.":"Celebrate what your body can do, not just how it looks.","Começa onde estás, com o que tens.":"Start where you are, with what you have.","Vinte minutos hoje valem mais do que uma hora «amanhã».":"Twenty minutes today beat an hour «tomorrow».","A tua única competição é a pessoa que eras ontem.":"Your only competition is who you were yesterday.","Bebe água, respira fundo e segue em frente.":"Drink water, breathe deeply and keep moving.","Progresso, não perfeição.":"Progress, not perfection.","Quando custar, lembra-te porque começaste.":"When it gets hard, remember why you started.","Força não é só levantar peso, é não desistir de ti.":"Strength isn't just lifting weights, it's not giving up on yourself.","Dorme bem: os resultados também se constroem a descansar.":"Sleep well: results are built while you rest too.","Sê gentil contigo. Estás a fazer o melhor que podes.":"Be kind to yourself. You're doing the best you can.","A disciplina é lembrares-te do que queres.":"Discipline is remembering what you want.","Hoje, faz algo de que a tua versão de amanhã se vá orgulhar.":"Today, do something tomorrow's you will be proud of.","Um prato equilibrado é um gesto de carinho por ti.":"A balanced plate is an act of kindness to yourself.","Não esperes pela segunda-feira. Começa agora.":"Don't wait for Monday. Start now.","O suor de hoje é a confiança de amanhã.":"Today's sweat is tomorrow's confidence.","Acredita no processo e confia em ti.":"Trust the process and trust yourself.","Colar código":"Paste code","Tema de cores":"Colour theme","Desliza para veres como fica a app. Só as cores mudam. O Aveia é o tema principal.":"Swipe to see how the app looks. Only the colours change. Aveia is the main theme.","Em uso":"In use","Aplicar":"Apply","Carvão e marinho":"Charcoal & navy","Creme e tinta":"Cream & ink","Verde-garrafa":"Bottle green","Areia e terracota":"Sand & terracotta","Índigo e celadon":"Indigo & celadon","Guardar alterações":"Save changes","O peso atual regista-se no separador Progresso. A idade, a altura e o objetivo recalculam as calorias e o IMC.":"Your current weight is logged in the Progress tab. Age, height and goal recalculate your calories and BMI.","Enviámos um link de confirmação para o novo email. O email só muda depois de o confirmares.":"We sent a confirmation link to the new email. The email only changes after you confirm it.","anos":"yrs","Sem conta":"No account","Idade":"Age","Peso":"Weight","Altura":"Height","Bem-vinda à":"Welcome to","Já tenho conta! Entrar":"Already have an account! Sign in","Avançar":"Continue","Código":"Code","Enviámos um código para":"We sent a code to","Vê também a pasta de spam. O código é válido durante pouco tempo.":"Check your spam folder too. The code is only valid for a short time.","Confirmar":"Confirm","A confirmar…":"Confirming…","Reenviar código":"Resend code","Usar outro email":"Use another email","Protótipo: escreve quaisquer 6 dígitos.":"Prototype: type any 6 digits.","Vamos enviar-te um código de 6 dígitos. Não precisas de palavra-passe.":"We'll send you a 6-digit code. No password needed.","Enviar código":"Send code","A enviar…":"Sending…","Ainda não tens conta? Criar conta":"No account yet? Create one","Código enviado.":"Code sent.","Escreve o código de 6 dígitos que recebeste.":"Type the 6-digit code you received.","Código errado ou expirado. Confirma o código ou pede um novo.":"Wrong or expired code. Check it or ask for a new one.","Não encontrámos uma conta com este email. Toca em «Criar conta» para começar.":"We couldn't find an account with this email. Tap «Create one» to start.","Cereais":"Grains","Leite e ovos":"Milk and eggs","Peixe e marisco":"Fish and shellfish","Frutos secos e sementes":"Nuts and seeds","Outros":"Other","Calorias":"Calories","Por refeição":"By meal","Toca em «Refeição OK» numa refeição · ":"Tap «Meal OK» on a meal · ","A tua evolução aparece aqui":"Your progress shows up here","a partir do 2.º registo de peso":"from your 2nd weigh-in","Lembrete para registar o peso":"Weigh-in reminder","No iPhone, adiciona primeiro a app ao ecrã principal.":"On iPhone, add the app to your Home Screen first.","As notificações estão bloqueadas. Ativa-as nas Definições do telemóvel.":"Notifications are blocked. Turn them on in your phone Settings.","Este navegador não suporta notificações.":"This browser doesn't support notifications.","Ativar lembretes no iPhone":"Turn on reminders on iPhone","No iPhone, as notificações só funcionam com a app instalada no ecrã principal.":"On iPhone, notifications only work when the app is installed on your Home Screen.","Percebi":"Got it","Hora de te pesares":"Time to weigh in","Estás a meio da semana de treino. Regista o peso desta semana.":"You're halfway through your training week. Log this week's weight.","Não foi possível ativar os lembretes. Tenta outra vez.":"Couldn't turn on reminders. Please try again.","Começa o teu primeiro treino em 2 minutos.":"Start your first workout in 2 minutes.","Segue o tema claro ou escuro do teu iPhone.":"Follows your iPhone's light or dark theme.","Segue o tema claro ou escuro do teu iPhone. Agora está em escuro.":"Follows your iPhone's light or dark theme. It's dark right now.","Segue o tema claro ou escuro do teu iPhone. Agora está em claro.":"Follows your iPhone's light or dark theme. It's light right now.","A app fica sempre em tema claro.":"The app always uses the light theme.","A app fica sempre em tema escuro.":"The app always uses the dark theme.","Com base nas tuas 7 respostas":"Based on your 7 answers","Pausar":"Pause","Retomar":"Resume","Língua":"Language","Português":"Português","English":"English",
"4,99 €":"€4.99","5,99 €":"€5.99","Fechar o painel":"Close","Editar receita":"Edit recipe","Idioma do email":"Email language","Inglês":"English","Editar prato":"Edit plate","Apagar prato":"Delete plate","Só hoje":"Today only","Alterada neste dia":"Changed on this day","A receita passa a aparecer assim no plano, nas calorias do dia e na lista de compras. Podes voltar ao original quando quiseres.":"The recipe will always show up like this in your plan, daily calories and shopping list. You can revert to the original anytime.","Escreve o código de oferta":"Enter the gift code","Cria uma conta ou entra para ativares o código":"Create an account or sign in to activate the code"
};
const PATTERNS=[
[/^Aumentámos (.+) para chegares à proteína sem mexer no resto\.$/,"We increased $1 to reach your protein without changing the rest."],[/^Reduzimos (.+) para chegares à proteína sem mexer no resto\.$/,"We reduced $1 to hit your protein without changing the rest."],
[/^Se existir uma conta com (.+), enviámos um link para escolheres uma nova palavra-passe\. Vê também a pasta de spam\.$/,"If there's an account for $1, we've sent a link to choose a new password. Check your spam folder too."],[/^Enviámos de novo o email de confirmação para (.+)\. Vê também a pasta de spam\.$/,"We've sent the confirmation email to $1 again. Check your spam folder too."],
[/^Olá, (.+)$/,"Hi, $1"],[/^Só em (.+)$/,"Only on $1"],[/^em (\d+ \S+)$/,"on $1"],[/^Olá$/,"Hi"],
[/^Passo (\d+) de (\d+)$/,"Step $1 of $2"],
[/^Dia (\d+)$/,"Day $1"],[/^Treino de hoje · Dia (\d+)$/,"Today's workout · Day $1"],
[/^(\d+) de (\d+) treinos$/,"$1 of $2 workouts"],[/^(\d+) de (\d+)$/,"$1 of $2"],
[/^Faltam (\d+) para fechar a semana\.$/,(m,a)=>`${a} to go to complete the week.`],
[/^([+-]?[\d.]+) kg em (\d+) semanas$/,"$1 kg in $2 weeks"],
[/^(\d+) anos · (\d+) cm$/,"$1 yrs · $2 cm"],
[/^(\d+) dias$/,"$1 days"],[/^(\d+) treinos por semana$/,"$1 workouts per week"],
[/^(\d+)x por semana · (\d+ (?:min|h)) · em casa$/,"$1x a week · $2 · at home"],[/^(\d+)x por semana · (\d+ (?:min|h)) · no ginásio$/,"$1x a week · $2 · at the gym"],
[/^(\d+ (?:min|h)) · em casa, com peso corporal ou halteres$/,"$1 · at home, with bodyweight or dumbbells"],[/^(\d+ (?:min|h)) · no ginásio$/,"$1 · at the gym"],
[/^(\d+) exercícios$/,"$1 exercises"],[/^(\d+) exercícios · (\d+ (?:min|h))$/,"$1 exercises · $2"],
[/^(\d+) g proteína$/,"$1 g protein"],
[/^(PEQUENO-ALMOÇO|ALMOÇO|JANTAR|LANCHE) · (\d+) MIN$/,(m,a,b)=>({"PEQUENO-ALMOÇO":"BREAKFAST","ALMOÇO":"LUNCH","JANTAR":"DINNER","LANCHE":"SNACK"}[a])+` · ${b} MIN`],
[/^(\d+) × (\d+) rep\.$/,"$1 × $2 reps"],[/^(\d+) × (\d+) rep\. · descanso (\d+) s$/,"$1 × $2 reps · rest $3 s"],[/^(\d+) × (\d+) s · descanso (\d+) s$/,"$1 × $2 s · rest $3 s"],
[/^59,99 € por ano · 7 dias grátis$/,"€59.99 per year · 7-day free trial"],[/^Anual a$/,"Yearly for"],[/^em vez de$/,"instead of"],[/^· até (.+)$/,"· until $1"],[/^por ano · 7 dias grátis$/,"per year · 7 days free"],[/^POUPA (\d+)%$/,"SAVE $1%"],[/^Subscrever por (\S+)\/mês$/,"Subscribe for $1/month"],[/^Subscrever por (\S+) no 1\.º mês$/,"Subscribe for $1 for the first month"],[/^(\S+) no 1\.º mês, depois (\S+)\/mês$/,"$1 for the first month, then $2/month"],[/^Pagas (\S+) pelo ano, se não cancelares\.$/,"You pay $1 for the year, unless you cancel."],
[/^Termina a (.+) · plano anual$/,"Ends $1 · yearly plan"],[/^Termina a (.+) · plano mensal$/,"Ends $1 · monthly plan"],
[/^Exercício (\d+) de (\d+) · série (\d+) de (\d+)$/,"Exercise $1 of $2 · set $3 of $4"],[/^Exercício (\d+) de (\d+) · os dois lados$/,"Exercise $1 of $2 · both sides"],[/^Exercício (\d+) de (\d+)$/,"Exercise $1 of $2"],
[/^(.+) · (\d+) exercícios\. Mais um passo para o teu objetivo\.$/,(m,a,b)=>`${DICT[a]||a} · ${b} exercises. One step closer to your goal.`],
[/^Demonstração animada: (.+)$/,"Animated demo: $1"],[/^Subscrever por (.+) no 1\.º mês$/,"Subscribe for $1 the first month"],[/^(.+) no 1\.º mês, depois (.+)\/mês$/,"$1 the first month, then $2/month"],[/^Conta (Apple|Google|Email)$/,"$1 account"],[/^(\d+) anos$/,"$1 yrs"],[/^Guardadas na tua conta desde (.+)\. Toca numa opção para a alterar\.$/,"Saved to your account since $1. Tap an option to change it."],[/^Conta criada! Enviámos um email para (.+)\. Abre o link para confirmar e depois entra com o teu email\.$/,"Account created! We sent an email to $1. Open the link to confirm, then sign in with your email."],[/^Primeiro registo: (.+)$/,"First entry: $1"],[/^Primeiro registo a (.+)\. Regista o peso todas as semanas para veres aqui a tua evolução\.$/,"First entry on $1. Log your weight every week to see your progress here."],[/^([+-]?[\d.]+) kg em (\d+) (dia|dias|semana|semanas)$/,(m,a,b,c)=>`${a} kg in ${b} ${{dia:"day",dias:"days",semana:"week",semanas:"weeks"}[c]}`],[/^Tema: (.+)$/,(m,a)=>"Theme: "+(DICT[a]||a)],
[/^Objetivo ([\d.]+)$/,"Goal $1"],[/^Objetivo: (.+)$/,"Goal: $1"],
[/^Ideal para (.+)$/,"Great for $1"],[/^Para (\d+) cm, o intervalo de peso saudável é$/,"For $1 cm, the healthy weight range is"],[/^Para (.+)$/,"For $1"],
[/^(.*) · (\d+) receitas? ocultas?$/,(m,a,b)=>`${a} · ${b} hidden recipe${b==="1"?"":"s"}`],
[/^Próximo treino: (.+)\.$/,"Next workout: $1."],
[/^Feito · repetir$/,"Done · repeat"]
];

/* ---------- state ---------- */
const DEF={startDate:null,account:null,theme:"light",lang:"pt",screen:"ob",step:0,tab:"hoje",sub:"none",profile:{name:"",goal:"massa",level:"ini",place:"casa",days:4,minutes:20,age:30,height:165,weight:68,target:62,excl:[],other:[]},weights:[],done:{},eaten:{},plates:{},myPlates:[],favEx:[],useFav:true,dish:{meal:"Almoço",mode:"kcal",items:[]},meal:"Todas",chartMode:"peso",plan:"anual"};
let S;
/* a app mudou para www.nevufit.com. Os dados guardados ficam presos ao endereço onde foram criados,
   por isso só leva já para o novo quem ainda não tem nada guardado neste telemóvel. Quem tem dados vê um aviso (sheetMoved). */
const NEW_HOME="https://www.nevufit.com";
const OLD_HOST=["www.nuvifit.app","nuvifit.app","nuvifit.vercel.app","brisa-fit.vercel.app"].includes(location.hostname);
let LEAVING=false; /* a sair para o novo endereço: não grava nada aqui, senão o endereço antigo ficava com um perfil vazio */
if(OLD_HOST){let has=true;try{has=["nevufit","nuvifit","brisa-fit"].some(k=>localStorage.getItem(k))}catch(e){}if(!has){LEAVING=true;location.replace(NEW_HOME+location.pathname+location.search)}}
/* (removido por segurança: a importação de estado pelo endereço #nvm= permitia injetar dados por um link) */
if(location.hash.startsWith("#nvm="))history.replaceState(null,"",location.pathname+location.search);
try{S=JSON.parse(localStorage.getItem("nevufit")||localStorage.getItem("nuvifit")||localStorage.getItem("brisa-fit"))||structuredClone(DEF)}catch(e){S=structuredClone(DEF)}
S={...structuredClone(DEF),...S,profile:{...DEF.profile,...(S.profile||{})}};
/* valida o estado guardado no browser: tipos, listas fechadas e formatos (defesa contra dados manipulados) */
function cleanState(){
  const num=(v,d)=>{const n=typeof v==="number"?v:parseFloat(v);return Number.isFinite(n)?n:d};
  const D=/^\d{4}-\d{2}-\d{2}$/,dt=v=>typeof v==="string"&&D.test(v)?v:null,str=(v,m=80)=>typeof v==="string"?v.slice(0,m):"";
  const pick=(v,list,d)=>list.includes(v)?v:d,MEALS=Object.keys(MEAL_SHARE);
  const P=S.profile=S.profile&&typeof S.profile==="object"?S.profile:structuredClone(DEF.profile);
  for(const k of ["age","height","weight","target","days","minutes"])P[k]=num(P[k],DEF.profile[k]);
  P.name=str(P.name,30);for(const k of ["excl","other","likes"])if(P[k]!==undefined)P[k]=Array.isArray(P[k])?P[k].filter(x=>typeof x==="string").map(x=>x.slice(0,40)):[];
  P.goal=pick(P.goal,["massa","perder","definir"],"massa");P.level=pick(P.level,["ini","int","adv"],"ini");P.place=pick(P.place,["casa","gin"],"casa");
  S.screen=pick(S.screen,["ob","app"],"ob");S.tab=pick(S.tab,["hoje","treinos","nutricao","progresso","perfil"],"hoje");S.lang=pick(S.lang,["pt","en"],"pt");
  S.plan=pick(S.plan,["anual","mensal"],"anual");S.sub=pick(S.sub,["none","free","trial","active","paused","gift"],"none");
  for(const k of ["trialEnd","subUntil","pauseUntil","halfUntil","startDate"])if(S[k]!=null)S[k]=dt(S[k]);
  S.subPrice=S.subPrice==null?null:num(S.subPrice,null);S.subPromo=pick(S.subPromo,[null,"fundadora","anonovo","verao"],null);
  for(const k of ["refCode","refBy"])if(S[k]!=null&&!(typeof S[k]==="string"&&/^[A-Z0-9]{6}$/.test(S[k])))S[k]=null;
  if(S.account){if(typeof S.account!=="object")S.account=null;else{S.account.method=pick(S.account.method,["Email","Apple","Google"],"Email");S.account.email=typeof S.account.email==="string"?S.account.email.slice(0,120):null;S.account.since=dt(S.account.since)}}
  S.weights=Array.isArray(S.weights)?S.weights.filter(w=>w&&dt(w.date)&&Number.isFinite(+w.kg)).map(w=>({date:w.date,kg:+w.kg,...(w.ex?{ex:true}:{})})):[];
  const plate=p=>p&&typeof p==="object"?{...p,name:str(p.name,60),...(p.meal!==undefined?{meal:pick(p.meal,MEALS,MEALS[1])}:{}),k:num(p.k,0),p:num(p.p,0),c:num(p.c,0),f:num(p.f,0),items:Array.isArray(p.items)?p.items.filter(i=>i&&typeof i==="object").map(i=>({...i,g:num(i.g,0)})):[]}:null;
  const ob=v=>v&&typeof v==="object"&&!Array.isArray(v)?v:{};
  S.plates=ob(S.plates);for(const d in S.plates){if(!D.test(d)||!Array.isArray(S.plates[d])){delete S.plates[d];continue}S.plates[d]=S.plates[d].map(plate).filter(Boolean)}
  if(S.dEdit!=null){const e=S.dEdit;if(!e||typeof e!=="object"||!["p","m","r"].includes(e.k)||(e.k==="p"&&!D.test(e.day||""))||(e.k==="r"&&(!D.test(e.date||"")||!RECIPES.some(x=>x.id===e.rid)))||!e.stash||!Array.isArray(e.stash.items))delete S.dEdit}
  {const ver=v=>v&&typeof v==="object"&&Array.isArray(v.items)?{items:v.items.filter(i=>i&&typeof i==="object").map(i=>({...i,g:num(i.g,0)})),k:num(v.k,0),p:num(v.p,0),c:num(v.c,0),f:num(v.f,0)}:null;
   S.myRec=ob(S.myRec);for(const k in S.myRec){const v=ver(S.myRec[k]);if(v&&RECIPES.some(x=>x.id===k))S.myRec[k]=v;else delete S.myRec[k]}
   S.recDay=ob(S.recDay);for(const d in S.recDay){const m=ob(S.recDay[d]);if(!D.test(d)){delete S.recDay[d];continue}for(const k in m){const v=ver(m[k]);if(v&&RECIPES.some(x=>x.id===k))m[k]=v;else delete m[k]}if(Object.keys(m).length)S.recDay[d]=m;else delete S.recDay[d]}}
  if(S.myPlates!==undefined)S.myPlates=Array.isArray(S.myPlates)?S.myPlates.map(plate).filter(Boolean):[];
  S.eaten=ob(S.eaten);for(const d in S.eaten){if(!D.test(d)||!Array.isArray(S.eaten[d]))delete S.eaten[d];else S.eaten[d]=S.eaten[d].filter(x=>typeof x==="string"&&/^[a-z0-9_]{1,40}$/.test(x))}
  S.done=ob(S.done);for(const d in S.done){const v=S.done[d];if(!D.test(d)||!(v==="r"||Number.isInteger(v)))delete S.done[d]}
  if(S.favEx!==undefined)S.favEx=Array.isArray(S.favEx)?S.favEx.filter(x=>typeof x==="string"&&EX[x]):[];
}
function migrate(){try{cleanState()}catch(e){console.error(e);try{window.Sentry&&Sentry.captureException(e)}catch(_){}}if(!S.eaten)S.eaten={};{const lim=new Date(today);lim.setDate(lim.getDate()-400);for(const d in S.eaten)if(new Date(d+"T12:00")<lim)delete S.eaten[d];for(const d in (S.plates||{}))if(new Date(d+"T12:00")<lim)delete S.plates[d];const l2=new Date(today);l2.setDate(l2.getDate()-60);for(const d in (S.recDay||{}))if(new Date(d+"T12:00")<l2)delete S.recDay[d]}if(!S.plates)S.plates={};if(S.weights&&S.weights.some(w=>w.ex)){S.weights=S.weights.filter(w=>!w.ex);if(!S.weights.length&&S.screen==="app")seedWeights()}if(S.screen==="app"&&!S.weights.length)seedWeights();if(!S.startDate&&S.weights.length)S.startDate=S.weights[0].date;if(S.sub==="trial"&&!S.trialEnd)S.trialEnd=iso(addDays(new Date(),7));try{subActive()}catch(e){}}
function save(local){if(LEAVING)return;try{localStorage.setItem("nevufit",JSON.stringify(S));localStorage.removeItem("brisa-fit");localStorage.removeItem("nuvifit")}catch(e){}if(!local)schedulePush()}

/* ---------- helpers ---------- */
const MES=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
const DIA=["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];
const DIAL=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const mins=m=>m>=60?(m%60?`${Math.floor(m/60)} h ${m%60} min`:`${m/60} h`):`${m} min`;
const kg=n=>S.lang==="en"?n.toFixed(1):n.toFixed(1).replace(".",",");
const dec=v=>S.lang==="en"?String(v):String(v).replace(".",",");
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const today=new Date();today.setHours(12,0,0,0);
function weekStart(d){const x=new Date(d);const wd=(x.getDay()+6)%7;x.setDate(x.getDate()-wd);return x}
const curWeight=()=>S.weights.length?S.weights[S.weights.length-1].kg:S.profile.weight;
const bmi=w=>w/Math.pow(S.profile.height/100,2);
function bmiCat(b){if(b<18.5)return["Abaixo do peso","#3f8fd8"];if(b<25)return["Peso saudável","#1f8a3e"];if(b<30)return["Excesso de peso","#c98a14"];return["Obesidade","#d64545"]}
function targets(){
  const p=S.profile,w=curWeight();
  const bmr=10*w+6.25*p.height-5*p.age-161;
  const tdee=bmr*({3:1.375,4:1.45,5:1.55,6:1.65,7:1.725}[p.days]||1.45);
  let kcal=tdee+({massa:250,perder:-400,definir:-200}[p.goal]);kcal=Math.max(1200,Math.round(kcal/10)*10);
  const prot=Math.round(w*({massa:1.8,perder:1.8,definir:2}[p.goal]));
  const fat=Math.round(kcal*.28/9);const carb=Math.max(0,Math.round((kcal-prot*4-fat*9)/4));
  return {kcal,prot,fat,carb};
}
function seedWeights(){
  if(!S.startDate)S.startDate=iso(today);
  S.weights=[{date:S.startDate,kg:+S.profile.weight}];
}
const fmtDay=d=>{const x=new Date(d+"T12:00");return x.getDate()+" "+MES[x.getMonth()]};
function weightSince(){if(S.weights.length<2)return null;const a=new Date(S.weights[0].date+"T12:00"),b=new Date(S.weights[S.weights.length-1].date+"T12:00");const days=Math.round((b-a)/864e5);return days<7?`${days} ${days===1?"dia":"dias"}`:`${Math.round(days/7)} ${Math.round(days/7)===1?"semana":"semanas"}`}
function plan(){return genPlan(S.profile)}
function todayPlanIdx(){const sc=SCHED[S.profile.days];const i=sc.indexOf(today.getDay());return i}
const premium=()=>(typeof IS_ADMIN!=="undefined"&&IS_ADMIN)||S.sub==="trial"||S.sub==="active"||(S.sub==="gift"&&!!S.subUntil&&S.subUntil>=iso(new Date()));

/* ---------- onboarding ---------- */
const OB_STEPS=7;
function obSegs(){return `<div class="segs" aria-label="Passo ${Math.min(S.step+1,7)} de 7">${Array.from({length:OB_STEPS},(_,i)=>`<i class="${i<=S.step?"on":""}"></i>`).join("")}</div>`}
function optionHTML(sel,title,sub,action,badge){return `<button class="option glass press ${sel?"sel":""}" data-a="${action}" aria-pressed="${!!(sel)}">${badge||""}<span style="flex:1"><span class="ot" style="display:block">${title}</span>${sub?`<span class="os">${sub}</span>`:""}</span><span class="dot"></span></button>`}
function haptic(){try{if(navigator.vibrate&&navigator.vibrate(12))return}catch(e){}
  /* iPhone (iOS 18+): o Safari dá um toque háptico quando um interruptor nativo muda de estado */
  try{let l=document.getElementById("hapticSw");if(!l){l=document.createElement("label");l.id="hapticSw";l.setAttribute("aria-hidden","true");l.style.cssText="position:fixed;left:-200px;top:0;width:1px;height:1px;opacity:0;pointer-events:none";l.innerHTML='<input type="checkbox" switch tabindex="-1">';document.body.appendChild(l)}const f=document.activeElement;l.click();if(l.contains(document.activeElement)){document.activeElement.blur();if(f&&f!==document.body&&f.isConnected)f.focus({preventScroll:true})}}catch(e){}}
function stepper(k,label,unit,step=1){return `<div class="field"><label for="in-${k}" style="font-weight:600">${label}</label><div class="stepper"><button data-a="bump" data-k="${k}" data-d="${-step}" aria-label="Menos">−</button><input id="in-${k}" data-in="${k}" inputmode="decimal" value="${dec(S.profile[k])}"><span class="muted small" style="width:26px">${unit}</span><button data-a="bump" data-k="${k}" data-d="${step}" aria-label="Mais">+</button></div></div>`}
function renderOB(){
  const p=S.profile;let body="",foot="";
  switch(S.step){
   case 0:
    body=`<div class="ob-welcome"><span>Bem-vinda à</span><h1 class="nvlogo" aria-label="nevufit"><b>nevu</b><i>fit<em></em></i></h1></div>${S.lang==="en"?`<div class="ob-hero"><h2>Your <em>Fitness</em> Journey Starts Here</h2><p>Track workouts, stay consistent and become your best self.</p></div>`:`<div class="ob-hero"><h2>A tua jornada <em>fitness</em> começa aqui</h2><p>Regista os treinos, mantém a consistência e torna-te a melhor versão de ti.</p></div>`}<div class="ob-card glass"><h1>Começas a treinar e desistes sempre?</h1><p>Não és a única. Falta tempo e motivação, e os planos genéricos não ajudam.</p></div>`;
    foot=`<div class="stack" style="gap:6px"><button class="btn press" data-a="next">Avançar</button><button class="acc-link onphoto press" data-a="login">Já tenho conta? Entrar</button></div>`;break;
   case 1:
    body=`<div class="ob-card glass"><div class="ob-demo">${media("agachamento")}</div><h1>Vamos resolver isso juntas</h1><p>Treinos curtos, ao teu ritmo, que encaixam no teu dia. Com receitas simples para acompanhar.</p></div><p class="ob-note">Começa o teu primeiro treino em 2 minutos.</p>`;
    foot=`<button class="btn press" data-a="next">Continuar</button>`;break;
   case 2:
    body=`<h1 class="title2" style="font-size:26px;padding:0 4px">Qual é o teu objetivo?</h1><div class="stack">${Object.entries(GOALS).map(([k,g])=>optionHTML(p.goal===k,g.label,g.desc,`set:goal:${k}`,`<span class="badge" style="background:${g.grad}">${I(g.icon,22,2.1)}</span>`)).join("")}</div>`;
    foot=`<button class="btn press" data-a="next">Continuar</button>`;break;
   case 3:
    body=`<h1 class="title2" style="font-size:26px;padding:0 4px">Qual é a tua experiência com treino?</h1><div class="stack">${[["ini","Iniciante","Estou a começar ou parei há muito tempo"],["int","Intermédio","Treino às vezes, conheço os exercícios básicos"],["adv","Avançado","Treino com regularidade há mais de 1 ano"]].map(([k,t,s])=>optionHTML(p.level===k,t,s,`set:level:${k}`)).join("")}</div>`;
    foot=`<button class="btn press" data-a="next">Continuar</button>`;break;
   case 4:
    body=`<h1 class="title2" style="font-size:26px;padding:0 4px">Como é a tua rotina?</h1>
     <div class="glass card stack"><span class="eyebrow">Onde vais treinar</span><div class="seg">${[["casa","Em casa"],["gin","No ginásio"]].map(([k,t])=>`<button class="${p.place===k?"sel":""}" data-a="set:place:${k}" aria-pressed="${!!(p.place===k)}">${t}</button>`).join("")}</div>
     <span class="eyebrow">Dias por semana</span><div class="chips eq five">${[3,4,5,6,7].map(d=>`<button class="chip press ${p.days===d?"sel":""}" data-a="set:days:${d}" aria-pressed="${!!(p.days===d)}">${d} dias</button>`).join("")}</div>
     <span class="eyebrow">Tempo por treino</span><div class="chips eq five">${[15,20,30,45,60].map(d=>`<button class="chip press ${p.minutes===d?"sel":""}" data-a="set:minutes:${d}" aria-pressed="${!!(p.minutes===d)}">${mins(d)}</button>`).join("")}</div></div>`;
    foot=`<button class="btn press" data-a="next">Continuar</button>`;break;
   case 5:
    body=`<h1 class="title2" style="font-size:26px;padding:0 4px">Sobre ti</h1><p class="muted" style="margin:-8px 4px 0">Usamos estes dados para calcular o teu IMC e as calorias do dia.</p>
     <div class="glass" style="padding:4px 0">${stepper("age","Idade","anos")}${stepper("height","Altura","cm")}${stepper("weight","Peso atual","kg",.5)}${stepper("target","Peso objetivo","kg",1)}</div>`;
    foot=`<button class="btn press" data-a="next">Continuar</button>`;break;
   case 6:
    body=`<h1 class="title2" style="font-size:26px;padding:0 4px">Alergias e preferências</h1><p class="muted" style="margin:-8px 4px 0">Escolhe o que não pode ou não queres comer. As receitas trocam esses ingredientes por alternativas ou deixam de aparecer.</p>
     <div class="glass card stack scrollcard" style="gap:10px">${exclChips()}</div>`;
    foot=`<button class="btn press" data-a="build">${(S.profile.excl||[]).length||(S.profile.other||[]).length?"Criar o meu plano":"Não tenho restrições"}</button>`;break;
   case 7:
    body=`<div class="ob-card glass" style="text-align:left;align-items:stretch" aria-busy="true"><span class="sk sk-line" style="width:38%"></span><h1 style="font-size:28px">A criar o teu plano…</h1>
     <div class="sk" style="height:84px;border-radius:22px"></div>
     <div class="grid2"><div class="sk" style="height:104px;border-radius:18px"></div><div class="sk" style="height:104px;border-radius:18px"></div></div>
     <ul class="checks"><li><span style="color:var(--accent-t)">${I(IC.check,18,2.6)}</span>A analisar as tuas respostas</li><li><span style="color:var(--accent-t)">${I(IC.check,18,2.6)}</span>Objetivo: ${GOALS[p.goal].short.toLowerCase()}</li><li><span style="color:var(--accent-t)">${I(IC.check,18,2.6)}</span>A ajustar ao teu horário</li></ul></div>`;break;
   case 8:{
    const t=targets(),b=bmi(p.weight);
    body=`<div class="ob-card glass" style="text-align:left;align-items:stretch"><span class="eyebrow" style="color:var(--accent-t)">Feito à tua medida</span><h1 style="font-size:28px">O teu plano está pronto</h1>
     <div class="planbox" style="background:${GOALS[p.goal].grad}"><div style="font-weight:800;font-size:20px">${GOALS[p.goal].short} · ${LEVELS[p.level]}</div><div style="opacity:.95;font-weight:600">${p.days}x por semana · ${mins(p.minutes)} · ${p.place==="casa"?"em casa":"no ginásio"}</div></div>
     <div class="grid2"><div class="tile glass" style="border-radius:18px"><span class="muted small">Calorias por dia</span><span class="big num">${t.kcal}</span><span class="muted tiny">kcal (estimativa)</span></div><div class="tile glass" style="border-radius:18px"><span class="muted small">IMC atual</span><span class="big num">${kg(b)}</span><span class="tiny" style="color:${bmiCat(b)[1]};font-weight:700">${bmiCat(b)[0]}</span></div></div>
     <span class="muted small">Com base nas tuas 7 respostas</span></div>
`;
    foot=`<button class="btn press" data-a="next">Ver o meu plano</button>`;break;}
   case 9: return renderPaywall(false);
   case 10:case 11:{
    const signup=S.step===10,code=AUTH.stage==="code"&&AUTH.email;
    const head=signup?`<h1 style="font-size:26px;margin-top:6px">Guarda o teu progresso</h1>`:`<h1 style="font-size:26px;margin-top:6px">Bem-vinda de volta</h1>`;
    if(code){
     body=`<div class="ob-card glass"><span class="pill acc">${I(IC.lock,13,2.2)} Código</span>${head}<p>Enviámos um código para</p><b class="otp-mail">${esc(AUTH.email)}</b>
      <div class="otpbox">${otpCells(AUTH.code||"",false)}<input id="otp" class="otp-in" inputmode="numeric" pattern="[0-9]*" autocomplete="one-time-code" enterkeyhint="go" aria-label="Código recebido por email" value="${esc(AUTH.code||"")}"></div>
      <button class="otppaste press" data-a="otpPaste">${I(IC.clip,15,2.2)} Colar código</button>
      <span class="small muted">${S.lang==="en"?"Check your <b>spam</b> folder too. The code is only valid for a short time.":"Vê também a pasta de <b>spam</b>. O código é válido durante pouco tempo."}</span>${authMsg()}</div>`;
     foot=`<div class="stack" style="gap:var(--gap-list)"><button class="btn press" data-a="otpVerify" ${AUTH.busy?"disabled":""}>${AUTH.busy?"A confirmar…":"Confirmar"}</button><button class="acc-link" id="otpResend" data-a="otpSend" ${resendLeft()>0?"disabled":""}>${resendLabel()}</button><button class="btn ghost" data-a="otpEmail">Usar outro email</button>${BACKEND?"":`<p class="note">Protótipo: escreve quaisquer 6 dígitos.</p>`}</div>`;
    }else{
     body=`<div class="ob-card glass"><span class="pill acc">${I(IC.user,13,2.2)} Conta</span>${head}<p>${signup?"Cria a conta para não perderes o plano, o peso registado e os treinos feitos.":"Entra na tua conta para recuperares o teu plano, as tuas escolhas e o teu progresso."}</p>
      <div class="glass" style="width:100%;border-radius:16px;text-align:left">
       ${signup?`<div class="field"><label for="in-name" style="font-weight:600">Nome</label><input id="in-name" data-name placeholder="Como te chamas?" value="${esc(p.name)}" autocomplete="given-name" class="authin"></div>`:""}
       <div class="field"><label for="acc-email" style="font-weight:600">Email</label><input id="acc-email" type="email" inputmode="email" autocomplete="email" enterkeyhint="send" placeholder="nome@email.com" class="authin" value="${esc(AUTH.email)}"></div>
      </div><span class="small muted">Vamos enviar-te um código de 6 dígitos. Não precisas de palavra-passe.</span>${authMsg()}</div>`;
     foot=`<div class="stack" style="gap:var(--gap-list)"><button class="btn press" data-a="otpSend" ${AUTH.busy?"disabled":""}>${AUTH.busy?"A enviar…":"Enviar código"}</button>${signup?`<button class="btn ghost" data-a="accSkip">Agora não</button><button class="acc-link" data-a="login">Já tenho conta? Entrar</button>`:`<button class="btn ghost" data-a="back">Voltar</button><button class="acc-link" data-a="toSignup">Ainda não tens conta? Criar conta</button>`}${BACKEND?"":`<p class="note">Protótipo: a conta não é criada, os dados ficam só neste navegador.</p>`}</div>`;
    }
    break;}
  }
  if(S.editOne&&foot)foot=`<button class="btn press" data-a="next">Guardar</button>`;
  const back=S.step>0&&S.step!==7?`<button class="xbtn press" data-a="back" aria-label="Voltar" style="transform:scaleX(-1)">${I(IC.chev,18,2.4)}</button>`:`<span style="width:36px;flex:none"></span>`;
  return `<div class="screen obs top-safe ${S.step===6?"fixedlay":""} ${S.step===0?"obbg":""}"><div class="ob">${S.step<7?`<div class="row" style="padding:0 4px">${back}<div style="flex:1">${obSegs()}</div>${topControls()}</div>`:`<div class="row between" style="padding:0 4px">${back}${topControls()}</div>`}<div class="ob-body enter">${body}</div>${foot?`<div class="enter">${foot}</div>`:""}</div></div>`;
}
/* ---------- subscrição, promoções, convites e ofertas ---------- */
const PRICE={mensal:5.99,anual:44.99};
/* Preço de fundadora: anual a 19,99 € enquanto mantiver a subscrição. Muda FOUNDER.until para a data em que a promoção termina. */
const FOUNDER={price:19.99,until:"2027-06-30"};
/* Promoções sazonais no plano anual (MM-DD). Só aparecem quando o preço de fundadora já terminou. */
const SEASONS=[{id:"anonovo",name:"Promoção de Ano Novo",from:"01-01",to:"01-31",off:.35},{id:"verao",name:"Operação verão",from:"04-01",to:"05-31",off:.35}];
const GIFTS=[{id:"g3",months:3,price:14.99,label:"3 meses"},{id:"g12",months:12,price:44.99,label:"1 ano"}];
const eur=n=>S.lang==="en"?"€"+n.toFixed(2):n.toFixed(2).replace(".",",")+" €";
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const addMonths=(d,n)=>{const x=new Date(d);x.setMonth(x.getMonth()+n);return x};
const dShort=s=>{const d=new Date(s+"T12:00");return d.getDate()+" "+MES[d.getMonth()]};
function nowDay(){const d=new Date();d.setHours(12,0,0,0);return d}
function annualOffer(at){
  const t=iso(at||nowDay());
  if(t<=FOUNDER.until)return {price:FOUNDER.price,was:PRICE.anual,promo:"fundadora",tag:"PREÇO DE FUNDADORA",title:"Preço de fundadora",note:"Garantido enquanto mantiveres a subscrição",until:FOUNDER.until};
  const md=t.slice(5);
  for(const s of SEASONS)if(md>=s.from&&md<=s.to){const pr=Math.floor(PRICE.anual*(1-s.off))+.99;return {price:pr,was:PRICE.anual,promo:s.id,tag:s.name.toUpperCase(),title:s.name,note:"Só no primeiro ano",until:t.slice(0,4)+"-"+s.to}}
  return {price:PRICE.anual,was:null,promo:null};
}
function subActive(){
  if(S.sub==="paused"&&S.pauseUntil&&S.pauseUntil<=iso(nowDay())){S.sub=S.prevSub||"active";S.pauseUntil=null}
  if(S.sub==="gift"&&S.subUntil&&S.subUntil<iso(nowDay()))S.sub="free";
  if(S.sub==="trial"&&S.trialEnd&&S.trialEnd<iso(nowDay()))S.sub="active";
}
function refCodeNew(){const a="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let s="";const r=crypto.getRandomValues(new Uint8Array(6));for(const b of r)s+=a[b%a.length];return s}
function captureRef(){try{const u=new URL(location.href),r=(u.searchParams.get("ref")||"").toUpperCase();if(/^[A-Z0-9]{6}$/.test(r)){if(!S.refBy&&r!==S.refCode)S.refBy=r;u.searchParams.delete("ref");history.replaceState(null,"",u.pathname+(u.search||"")+u.hash);save(true)}}catch(e){}}
function startSub(plan){
  const t=nowDay();S.plan=plan;S.prevSub=null;S.pauseUntil=null;S.halfUntil=null;
  if(plan==="anual"){const o=annualOffer(t);S.sub="trial";S.trialEnd=iso(addDays(t,7));S.subPrice=o.price;S.subPromo=o.promo}
  else{S.sub="active";S.trialEnd=null;S.subPrice=PRICE.mensal;S.subPromo=null}
}
function planLine(){
  const pr=S.subPrice||(S.plan==="anual"?PRICE.anual:PRICE.mensal),per=S.plan==="anual"?"/ano":"/mês";
  let s=`Plano ${S.plan==="anual"?"anual":"mensal"} · <span class="num">${eur(pr)}</span>${per}`;
  if(S.subPromo==="fundadora")s+=" · preço de fundadora";
  if(S.halfUntil&&S.halfUntil>=iso(nowDay()))s+=` · metade do preço até ${dShort(S.halfUntil)}`;
  return s;
}
function premiumCard(){
  subActive();
  if(S.sub==="paused")return `<div class="glass card row" style="gap:12px"><span class="pill" style="padding:8px">${I(IC.clock,16,2.2)}</span><div style="flex:1"><b>Subscrição em pausa</b><div class="small muted">Volta a ${dShort(S.pauseUntil)}. Até lá não pagas nada.</div></div><button class="btn sm press" data-a="resumeSub">Retomar</button></div>`;
  if(premium()){
    const sub=S.cancelAt&&S.sub!=="gift"?`Cancelada · Premium até ${dShort(S.cancelAt)}`:S.sub==="trial"?`Teste grátis até ${dShort(S.trialEnd||iso(addDays(nowDay(),7)))} · ${planLine()}`:S.sub==="gift"?(S.subUntil>="9999"?"Para sempre — oferta":`Oferta até ${dShort(S.subUntil)}`):planLine();
    return `<div class="glass card row" style="gap:12px"><span class="pill acc" style="padding:8px">${I(IC.star,16,2.2)}</span><div style="flex:1;min-width:0"><b>${S.sub==="trial"?"Premium · teste grátis":S.sub==="gift"?(S.subUntil>="9999"?"Premium vitalício":"Premium · oferta"):"Premium"}</b><div class="small muted">${sub}</div></div>${S.sub==="gift"?"":`<button class="btn sm light press" data-a="manageSub">Gerir</button>`}</div>`;
  }
  const o=annualOffer();
  return `<div class="glass card row" style="gap:12px;flex-wrap:wrap;background:linear-gradient(135deg,rgba(255,111,145,.18),rgba(255,255,255,.6))"><span class="pill rose" style="padding:8px">${I(IC.star,16,2.2)}</span><div style="flex:1"><b>Versão gratuita</b><div class="small muted">${o.promo?`${o.title}: anual a <span class="num">${eur(o.price)}</span>`:"1 treino e 2 receitas desbloqueados"}</div></div><button class="btn sm press" data-a="paywall">Ativar</button>
   <div class="pfcode"><b class="small">Tenho um código</b><div class="pfcode-row"><input id="giftIn2" placeholder="Código de oferta" autocapitalize="characters" autocomplete="off" maxlength="20" aria-label="Código de oferta"><button class="btn sm press" data-a="giftRedeem:card">Ativar</button></div></div></div>`;
}
let CODE_OPEN=false;
function shareCard(){
  return `<span class="eyebrow grouplabel">Partilhar</span><div class="glass" style="padding:2px 0">
   <button class="listrow press" style="width:100%;text-align:left;gap:12px;justify-content:flex-start" data-a="invite"><span class="pill rose" style="padding:7px">${I(IC.heart,15,2.2)}</span><span style="flex:1"><b style="display:block">Convida amigas</b></span>${canInvite()?`<span class="chev">${I(IC.chev,16,2.2)}</span>`:`<span class="crown" aria-label="Premium">${I(IC.crown,17,1.6)}</span>`}</button>
   <button class="listrow press" style="width:100%;text-align:left;gap:12px;justify-content:flex-start" data-a="gift"><span class="pill acc" style="padding:7px">${I(IC.star,15,2.2)}</span><span style="flex:1"><b style="display:block">Oferecer nevufit</b><span class="small muted">Cartão-presente de 3 meses ou 1 ano</span></span><span class="chev">${I(IC.chev,16,2.2)}</span></button>
  </div>`;
}
function sheetManage(){
  subActive();const half=S.halfUntil&&S.halfUntil>=iso(nowDay());
  openSheet(`${sheetHead("A tua subscrição")}<div class="stack">
   <div class="glass card stack" style="gap:6px"><b style="font-size:18px">${S.sub==="trial"?"Premium · teste grátis":"Premium"}</b><span class="small muted">${planLine()}</span>${S.cancelAt?`<span class="small muted">Cancelada: continuas com o Premium até ${dShort(S.cancelAt)} e não voltas a ser cobrada.</span>`:S.sub==="trial"?`<span class="small muted">O teste termina a ${dShort(S.trialEnd)}. Se cancelares antes, não pagas nada.</span>`:""}${S.subPromo==="fundadora"&&!S.cancelAt?`<span class="small" style="color:var(--accent-t);font-weight:700">O teu preço de fundadora fica garantido enquanto mantiveres a subscrição.</span>`:""}</div>
   ${S.cancelAt?`<button class="btn press" data-a="resumeSub">Retomar subscrição</button>`:S.plan==="mensal"&&S.sub==="active"?`<button class="btn light press" data-a="switchAnual">Mudar para o anual por ${eur(annualOffer().price)}/ano</button>`:""}
   ${BACKEND&&uid?`<button class="btn light press" data-a="billPortal">Pagamentos e faturas</button>`:""}
   ${S.cancelAt?"":`<button class="btn ghost press" data-a="cancelAsk" style="color:#b8495f">Cancelar subscrição</button>`}
   ${half?"":""}${BACKEND?`<p class="note">Pagamentos seguros com Stripe. Podes mudar o cartão e ver as faturas em "Pagamentos e faturas".</p>`:`<p class="note">Protótipo: nenhum pagamento é processado.</p>`}</div>`);
}
function sheetCancel(){
  const half=S.halfUntil&&S.halfUntil>=iso(nowDay()),base=S.subPrice||(S.plan==="anual"?PRICE.anual:PRICE.mensal);
  openSheet(`${sheetHead("Antes de ires…")}<div class="stack">
   <p class="muted" style="margin:0">Sabemos que há fases em que é difícil treinar. Em vez de cancelar, podes:</p>
   ${S.sub==="trial"?`<p class="small muted" style="margin:0">Estás no teste grátis: se cancelares agora, não pagas nada e manténs o Premium até ${dShort(S.trialEnd)}.</p>`:""}
   ${S.sub==="trial"?"":`<button class="plan-opt glass press" data-a="pauseSub:1"><span class="pill acc" style="padding:8px">${I(IC.clock,16,2.2)}</span><span style="flex:1"><b style="display:block">Pausar 1 mês</b><span class="muted small">Não pagas nada e voltas a ${dShort(iso(addMonths(nowDay(),1)))}. O teu plano fica guardado.</span></span></button>`}
   ${S.plan==="mensal"&&!half&&S.sub!=="trial"?`<button class="plan-opt glass press" data-a="halfOff"><span class="save">-50%</span><span class="pill rose" style="padding:8px">${I(IC.star,16,2.2)}</span><span style="flex:1"><b style="display:block">3 meses a metade do preço</b><span class="muted small"><span class="num">${eur(Math.round(base*50)/100)}</span>/mês nos próximos 3 meses, depois volta ao preço normal.</span></span></button>`:""}
   <button class="btn ghost press" data-a="cancelSub" style="color:#b8495f">Cancelar mesmo assim</button>
   ${S.subPromo==="fundadora"?`<p class="small muted" style="margin:0 2px">Atenção: se cancelares, perdes o preço de fundadora.</p>`:""}</div>`);
}
function canInvite(){return (typeof IS_ADMIN!=="undefined"&&IS_ADMIN)||["active","paused"].includes(S.sub)||!!(S.addons&&S.addons.ref_lifetime)}
/* ---------- PostHog (sem cookies): só eventos explícitos, sem email, pesos nem respostas do questionário ---------- */
function track(event,props){try{if(window.posthog)posthog.capture(event,Object.assign({lang:S.lang,signed_in:!!uid,premium:premium()},props||{}))}catch(e){}}
var OB_NAMES=["welcome","intro","goal","experience","routine","about_you","allergies","building_plan","plan_ready","paywall","signup","login"];
var LAST_VIEW="";
function trackView(){
  if(S.screen==="ob"&&S.editOne)return;
  const k=S.screen==="ob"?"ob:"+S.step:"app:"+S.tab;if(k===LAST_VIEW)return;LAST_VIEW=k;
  if(S.screen==="ob"){track("onboarding_step_viewed",{step:S.step,step_name:OB_NAMES[S.step]||String(S.step)});if(S.step===9)track("paywall_viewed",{source:"onboarding",plan:S.plan==="mensal"?"mensal":"anual"})}
  else track("tab_viewed",{tab:S.tab});
}
/* Toques que contam: [nome do evento, guardar o argumento como esta propriedade] */
const TRACK_TAPS={paywall:["paywall_viewed"],plan:["paywall_plan_selected","plan"],subscribe:["subscribe_clicked"],free:["paywall_skipped"],
  accNow:["signup_started"],accSkip:["signup_skipped"],login:["login_opened"],
  gift:["gift_opened"],giftBuy:["gift_buy_clicked"],giftRedeem:["gift_code_redeem_clicked"],invite:["invite_opened"],shareRef:["invite_shared"],copyRef:["invite_link_copied"],
  histBuy:["meal_history_buy_clicked"],manageSub:["subscription_manage_opened"],cancelAsk:["cancel_flow_opened"],pauseSub:["cancel_flow_paused"],halfOff:["cancel_flow_half_price"],resumeSub:["subscription_resumed"],switchAnual:["switched_to_annual"],
  recipe:["recipe_opened","recipe"],ex:["exercise_opened","exercise"],exlib:["exercise_library_opened"],flow:["yoga_pilates_opened","flow"],day:["workout_day_opened"],
  dishOpen:["plate_builder_opened"],eat:["meal_marked_eaten"],weighNow:["weigh_in_opened"],fav:["exercise_favorited"],
  shopOpen:["shopping_list_opened"],shopAddR:["recipe_added_to_shopping_list","recipe"],shopShare:["shopping_list_shared"],mplanOpen:["meal_plan_opened"],mpShop:["meal_plan_added_to_shopping_list"],mpNew:["meal_plan_regenerated"],histOpen:["meal_history_opened"]};
function trackTap(cmd,arg){const t=TRACK_TAPS[cmd];if(!t)return;const p={surface:S.screen==="ob"?"onboarding":"app"};if(t[1]&&arg)p[t[1]]=String(arg).slice(0,60);
  if(cmd==="paywall")p.source="app";if(cmd==="subscribe"){p.plan=S.plan==="mensal"?"mensal":"anual";if(p.plan==="anual")try{const o=annualOffer();if(o&&o.promo)p.offer=o.promo}catch(e){}}
  track(t[0],p)}
function logEv(event,meta){track(event,meta||undefined);try{if(!BACKEND||!sb)return;if(event==="otp_sent"){sb.from("app_events").insert({event}).then(()=>{},()=>{});return}if(!uid)return;sb.from("app_events").insert({user_id:uid,event,day:iso(today),meta:meta||null}).then(()=>{},()=>{})}catch(e){}}
function logOpen(){if(!uid)return;const k=iso(today);if(S.evOpen===k)return;S.evOpen=k;save();logEv("app_open")}
const REF_DISC=.22;
function refDisc(){return !!S.refBy&&!["active","paused","gift"].includes(S.sub)}
function sheetMoved(){
  const en=S.lang==="en",acc=!!(S.account&&S.account.email);
  try{localStorage.setItem("nevufit-moved",iso(today))}catch(e){}
  openSheet(`${sheetHead(en?"We have a new address":"Temos um novo endereço")}<div class="stack" style="text-align:center">
   <span class="pill rose" style="align-self:center">${I(IC.heart,13,2.2)} www.nevufit.com</span>
   <h2 style="font-size:23px;font-weight:800;margin:4px 0">${en?"nevufit now lives at nevufit.com":"A nevufit mudou-se para nevufit.com"}</h2>
   ${acc?`<p class="muted" style="margin:0">${en?`Open the new address and sign in with <b>${esc(S.account.email)}</b>. All your data comes with you.`:`Abre o novo endereço e entra com <b>${esc(S.account.email)}</b>. Os teus dados vão todos contigo.`}</p>
   <button class="btn press" data-a="goNewHome">${en?"Open nevufit.com":"Abrir nevufit.com"}</button>`
   :`<p class="muted" style="margin:0">${en?"Your data is saved only on this phone, at the old address. Create a free account first, so it comes with you to the new one.":"Os teus dados estão guardados só neste telemóvel, no endereço antigo. Cria primeiro uma conta grátis, para eles irem contigo para o novo."}</p>
   <button class="btn press" data-a="accNow">${en?"Create my account":"Criar a minha conta"}</button>`}
   <button class="btn ghost press" data-a="closeSheet">${en?"Later":"Mais tarde"}</button></div>`);
}
async function sheetInvite(){
  const en=S.lang==="en";
  if(!canInvite()){openSheet(`${sheetHead(en?"Invite friends":"Convida amigas")}<div class="stack" style="text-align:center">
   <span class="pill crownpill" style="align-self:center;padding:12px">${I(IC.crown,26,1.6)}</span>
   <h2 style="font-size:23px;font-weight:800;margin:4px 0">${en?"Invites unlock with your subscription":"Os convites desbloqueiam com a subscrição"}</h2>
   <p class="muted" style="margin:0">${en?"Once you get Premium, you can invite your friends, and you both win. And you have the option of getting your app fully unlocked.":"Quando adquirires o Premium, ficas habilitada a poder convidar as tuas amigas, e ambas ficam a ganhar. E tens a opção da tua aplicação ficar totalmente desbloqueada."}</p>
   ${S.sub==="trial"?`<p class="small muted" style="margin:0">${en?"You're on the free trial: invites unlock on your first payment.":"Estás no teste grátis: os convites desbloqueiam no primeiro pagamento."}</p>`:`<button class="btn press" data-a="paywall">${en?"See Premium":"Ver o Premium"}</button>`}</div>`);return}
  if(!S.refCode){S.refCode=refCodeNew();save();schedulePush()}
  const link="https://www.nevufit.com/?ref="+S.refCode,life=!!(S.addons&&S.addons.ref_lifetime);
  openSheet(`${sheetHead(en?"Invite friends":"Convida amigas")}<div class="stack">
   <div style="text-align:center"><span class="pill rose">${I(IC.heart,13,2.2)} ${en?"Training together is easier":"Treinar juntas é mais fácil"}</span>
   <h2 style="font-size:24px;font-weight:800;margin:10px 0 4px">${life?(en?"nevufit is yours forever":"A nevufit é tua para sempre"):(en?"Invite 10 and nevufit is fully unlocked.":"Convida 10 e a nevufit fica totalmente desbloqueada.")}</h2>
   ${life?`<p class="muted" style="margin:0">${en?"10 people you invited are paying. Everything is unlocked for life. Thank you!":"10 pessoas que convidaste estão a pagar. Tens tudo desbloqueado para sempre. Obrigada!"}</p>`:""}<p class="small" style="margin:8px 0 0;color:var(--accent-t);font-weight:700">🎁 ${en?"Your friends get 22% off their first month.":"As tuas amigas têm 22% de desconto no primeiro mês."}</p></div>
   <div class="glass card stack" style="gap:8px"><div class="row between"><b>${en?"Your progress":"O teu progresso"}</b><span class="small"><b class="num" id="refPaid">${life?10:"–"}</b> <span class="muted">/ 10 ${en?"paying":"a pagar"}</span></span></div><span class="prog"><i id="refBar" style="width:${life?100:0}%"></i></span><span class="tiny muted" id="refJoined">${uid?"":(en?"Create an account to follow your invites.":"Cria conta para acompanhares os teus convites.")}</span></div>
   <div class="glass card" style="text-align:center"><span class="small muted">${en?"Your code":"O teu código"}</span><div class="num" style="font-size:30px;font-weight:800;letter-spacing:4px;margin-top:2px">${esc(S.refCode)}</div></div>
   <button class="btn press" data-a="shareRef">${en?"Share link":"Partilhar ligação"}</button>
   <button class="btn light press" data-a="copyRef">${en?"Copy link":"Copiar ligação"}</button>
   <p class="tiny muted" style="margin:0 2px;word-break:break-all">${esc(link)}</p></div>`);
  if(uid&&sb){try{const {data}=await sb.rpc("referral_status");if(data&&typeof data.paid==="number"){const p=Math.min(10,data.paid);const a=document.getElementById("refPaid"),b=document.getElementById("refBar"),c=document.getElementById("refJoined");if(a)a.textContent=p;if(b)b.style.width=(p*10)+"%";if(c)c.textContent=en?`${data.joined} joined · ${data.paid} paying`:`${data.joined} ${data.joined===1?"aderiu":"aderiram"} · ${data.paid} a pagar`}}catch(e){}}
}
function sheetGift(sel){
  sel=sel||"g12";
  openSheet(`${sheetHead("Oferecer nevufit")}<div class="stack">
   <div style="text-align:center"><span class="pill acc">${I(IC.star,13,2.2)} Cartão-presente</span><h2 style="font-size:24px;font-weight:800;margin:10px 0 4px">Oferece treinos e receitas</h2><p class="muted" style="margin:0">Pagas uma vez, também com MB WAY. Recebes um código para dar a quem quiseres.</p></div>
   <div class="stack" style="gap:12px">${GIFTS.map(g=>`<button class="plan-opt glass press ${sel===g.id?"sel":""}" data-a="giftSel:${g.id}" aria-pressed="${!!(sel===g.id)}"><span style="flex:1"><b style="display:block;font-size:17px">${g.label} de Premium</b><span class="muted small">Pagamento único · sem renovação</span></span><b class="num">${eur(g.price)}</b></button>`).join("")}</div>
   <button class="btn press" data-a="giftBuy:${sel}">Comprar cartão-presente</button>
   <div class="glass card stack" style="gap:10px"><b>Recebeste um código?</b><div class="row" style="gap:8px"><input id="giftIn" placeholder="Código de oferta" autocapitalize="characters" autocomplete="off" maxlength="20" style="flex:1;min-width:0;border:1px solid var(--hair);border-radius:12px;padding:11px 12px;background:rgba(255,255,255,.7);font:inherit;text-transform:uppercase"><button class="btn sm press" data-a="giftRedeem">Ativar</button></div></div></div>`);
}
async function redeemGift(src){
  const el=document.getElementById(src==="card"?"giftIn2":"giftIn"),code=(el&&el.value||"").trim().toUpperCase();
  if(!code){toastMsg("Escreve o código de oferta");return}
  if(!BACKEND||!uid){toastMsg("Cria uma conta ou entra para ativares o código");return}
  if(/^[A-Z0-9]{6}$/.test(code)){const en=S.lang==="en";
    if(code===S.refCode){toastMsg(en?"That's your own invite code":"Esse é o teu próprio código de convite");return}
    if(S.refBy){toastMsg(S.refBy===code?(en?"Invite already applied: 22% off your first month":"Convite já aplicado: 22% de desconto no primeiro mês"):(en?"You already used another friend's invite":"Já usaste o convite de outra amiga"));return}
    try{const {data,error}=await sb.rpc("referral_exists",{p_code:code});if(error)throw error;if(!data){toastMsg(en?"Invalid invite code":"Código de convite inválido");return}
      S.refBy=code;save();pushAll&&pushAll();if(el)el.value="";haptic();toastMsg(en?"Invite applied: 22% off your first month":"Convite aplicado: 22% de desconto no primeiro mês");softRender()}catch(e){toastMsg(en?"Couldn't check the code. Try again.":"Não foi possível verificar o código. Tenta de novo.")}
    return}
  try{const {data,error}=await sb.rpc("redeem_gift",{p_code:code});if(error)throw error;if(data===-1){toastMsg("Demasiadas tentativas. Tenta daqui a uma hora.");return}if(data===-2){toastMsg(S.lang==="en"?"This code was sent to a different email. Sign in with that email's account to activate it.":"Este código foi enviado para outro email. Entra com a conta desse email para o ativar.");return}if(data===-3){toastMsg(S.lang==="en"?"Your account already has Premium forever, so you don't need this code.":"A tua conta já tem o Premium para sempre, por isso não precisas deste código.");return}if(!(data>0)){toastMsg("Código inválido ou já usado");return}
    if(data===999){S.sub="gift";S.subUntil="9999-12-31";S.trialEnd=null;toastMsg("Premium vitalício ativado. Bons treinos!")}
    else{const base=S.subUntil&&S.subUntil>=iso(nowDay())?new Date(S.subUntil+"T12:00"):nowDay();S.subUntil=iso(addMonths(base,data));if(S.sub!=="trial"&&S.sub!=="active")S.sub="gift";toastMsg("Premium ativo até "+dShort(S.subUntil))}
    haptic();closeSheet();save();render();
  }catch(e){toastMsg(String(e.message||e).includes("invalid")?"Código inválido ou já usado":"Não foi possível ativar. Tenta de novo.")}
}


/* ---------- administração: códigos vitalícios (só contas na tabela admins; o servidor confirma) ---------- */
let IS_ADMIN=false,ADMIN_LAST=null;
function adminCard(){
  if(!IS_ADMIN||!uid)return "";
  return `<span class="eyebrow grouplabel">Administração</span><div class="glass" style="padding:2px 0"><button class="listrow press" style="width:100%;text-align:left;gap:12px;justify-content:flex-start" data-a="adminCodes"><span class="pill acc" style="padding:7px">${I(IC.star,15,2.2)}</span><span style="flex:1"><b style="display:block">Códigos de oferta</b><span class="small muted">Oferece Premium por 1 mês, 3 meses, 1 ano ou para sempre</span></span><span class="chev">${I(IC.chev,16,2.2)}</span></button><button class="listrow press" style="width:100%;text-align:left;gap:12px;justify-content:flex-start" data-a="adminStats"><span class="pill acc" style="padding:7px">${I(IC.chart||IC.star,15,2.2)}</span><span style="flex:1"><b style="display:block">Estatísticas</b><span class="small muted">Utilizadoras, subscrições, convites, treino e alimentação</span></span><span class="chev">${I(IC.chev,16,2.2)}</span></button></div>`;
}
let STATS=null;
async function sheetAdminStats(){
  if(!IS_ADMIN){toastMsg("Só para a administração");return}
  if(!STATS)openSheet(`${sheetHead("Estatísticas")}<p class="muted" style="text-align:center;padding:30px 0">A carregar…</p>`);
  try{const {data,error}=await sb.rpc("admin_stats");if(error)throw error;STATS=data}catch(e){openSheet(`${sheetHead("Estatísticas")}<p class="muted">Não foi possível carregar as estatísticas. Tenta de novo.</p>`);return}
  const T=STATS,n=v=>Number(v||0),pc=(a,b)=>b?Math.round(a/b*100):0,fmt=v=>n(v).toLocaleString("pt-PT");
  const kpi=(arr)=>`<div class="stk">${arr.map(([l,v,sub])=>`<div class="glass stt"><span class="tiny muted">${l}</span><b class="num">${v}</b>${sub?`<span class="tiny muted">${sub}</span>`:""}</div>`).join("")}</div>`;
  const bars=(obj,lab,tot)=>{const e=Object.entries(obj||{}).sort((a,b)=>b[1]-a[1]);if(!e.length)return `<p class="small muted" style="margin:0">Ainda sem dados.</p>`;const t=tot||e.reduce((a,[,v])=>a+v,0)||1;return `<div class="stack" style="gap:8px">${e.map(([k,v])=>`<div class="sbar"><div class="row between small"><span>${esc(lab?lab(k):k)}</span><span class="num"><b>${v}</b> <span class="muted">· ${pc(v,t)}%</span></span></div><span class="prog"><i style="width:${Math.max(2,pc(v,t))}%"></i></span></div>`).join("")}</div>`};
  const sec=(t,body,note)=>`<div class="glass card stack" style="gap:12px"><b style="font-size:17px">${t}</b>${body}${note?`<span class="tiny muted">${note}</span>`:""}</div>`;
  const U=T.users||{},A=T.active||{},D=T.dist||{},S2=T.subs||{},R=T.ref||{},C=T.codes||{},W=T.workouts||{},F=T.food||{},P=T.progress||{},H=T.health||{};
  const pd=U.per_day||[],mx=Math.max(1,...pd.map(x=>x[1]));
  const chart=`<div class="sday">${pd.map(([d,v])=>`<i title="${d}: ${v}" style="height:${Math.max(3,v/mx*100)}%"></i>`).join("")}</div><div class="row between tiny muted"><span>${pd[0]?dShort(pd[0][0]):""}</span><span>hoje</span></div>`;
  const goalL=k=>GOALS[k]?GOALS[k].short:k,lvlL=k=>LEVELS[k]||k,plL=k=>k==="casa"?"Em casa":k==="gin"||k==="ginasio"?"No ginásio":k,thL=k=>(CTHEMES.find(t=>t[0]===k)||[0,k])[1],lgL=k=>k==="pt"?"Português":k==="en"?"Inglês":k;
  const tot=n(U.total);
  const paidTot=n(S2.monthly)+n(S2.yearly)+n(S2.paused);
  const subsObj={"Versão gratuita":n(S2.free),"Teste grátis":n(S2.trial),"Premium mensal":n(S2.monthly),"Premium anual":n(S2.yearly),"Em pausa":n(S2.paused),"Oferta (temporária)":n(S2.gift),"Vitalício":n(S2.lifetime)};
  Object.keys(subsObj).forEach(k=>{if(!subsObj[k])delete subsObj[k]});
  const rec=F.recipes||{},rec30=F.recipes_30||{};
  const topRec=Object.entries(rec).sort((a,b)=>b[1]-a[1]).slice(0,8);
  const never=RECIPES.filter(r=>!rec[r.id]).map(r=>rName(r.id));
  const byMeal={};for(const [id,v] of Object.entries(rec30)){const r=RECIPES.find(x=>x.id===id);const m=r?r.meal:"?";byMeal[m]=(byMeal[m]||0)+v}for(const [m,v] of Object.entries(F.plates_meal||{}))byMeal[m]=(byMeal[m]||0)+v;
  const since=H.events_since?dShort(H.events_since):"hoje";
  const wTop=Object.fromEntries((W.top||[]).map(([k,v])=>[k,v]));
  const avgc=P.avg_change||{};
  openSheet(`${sheetHead("Estatísticas")}<div class="stack" style="gap:var(--gap-list)">
   <p class="tiny muted" style="margin:0">Números gerais, sem dados pessoais. Atualizado ${new Date(T.generated_at||Date.now()).toLocaleTimeString("pt-PT",{hour:"2-digit",minute:"2-digit"})}. <button class="acc-link press" style="display:inline;padding:0" data-a="adminStats">Atualizar</button></p>
   ${sec("Utilizadoras",kpi([["Total",fmt(tot)],["Hoje",fmt(U.today)],["7 dias",fmt(U.week)],["Este mês",fmt(U.month)]])+`<span class="small muted">Registos por dia · últimos 30 dias</span>${chart}`+kpi([["Ativas hoje",fmt(A.d1)],["Ativas 7 dias",fmt(A.d7),pc(n(A.d7),tot)+"%"],["Ativas 30 dias",fmt(A.d30),pc(n(A.d30),tot)+"%"]])+
     `<span class="small muted">Objetivo</span>${bars(D.goal,goalL)}<span class="small muted">Nível</span>${bars(D.level,lvlL)}<span class="small muted">Onde treinam</span>${bars(D.place,plL)}<span class="small muted">Treinos por semana</span>${bars(D.days,k=>k+" por semana")}<span class="small muted">Idioma</span>${bars(D.lang,lgL)}<span class="small muted">Tema de cores</span>${bars(D.theme,thL)}`,"Ativa = abriu a app ou registou treino, refeição ou peso nesse período.")}
   ${sec("Subscrições e receitas",bars(subsObj,null,tot)+kpi([["A pagar",fmt(S2.paying)],["Conversão",pc(paidTot,tot)+"%","do grátis ao Premium"],["Receita/mês",eur(n(S2.mrr)),"estimada"],["Receita/ano",eur(n(S2.mrr)*12),"estimada"]])+kpi([["Cancelamentos (mês)",fmt(S2.cancels_month)],["Cancelamentos (total)",fmt(S2.cancels_total)],["Em pausa",fmt(S2.paused)]]),"A receita é estimada com os preços da app; fica real quando os pagamentos estiverem ativos. Cancelamentos contados desde "+since+".")}
   ${sec("Convites e códigos",kpi([["Já convidaram",fmt(R.inviters)],["Com código",fmt(R.with_code)],["Vieram por convite",fmt(R.joined)],["Dessas, a pagar",fmt(R.joined_paying)],["Atingiram 10",fmt(R.lifetime)]])+
     ((R.top||[]).length?`<span class="small muted">Top de quem convidou (por código)</span><div class="stack" style="gap:6px">${R.top.map((t,i)=>`<div class="row between small"><span class="num">${i+1}. <b>${esc(t.code)}</b></span><span class="num">${t.joined} aderiram · <b>${t.paid}</b> a pagar</span></div>`).join("")}</div>`:`<span class="small muted">Ainda ninguém aderiu por convite.</span>`)+
     `<span class="small muted">Códigos vitalícios</span>`+kpi([["Criados",fmt(C.life_created)],["Enviados por email",fmt(C.life_emailed)],["Ativados",fmt(C.life_redeemed)]])+`<span class="small muted">Ofertas por meses (códigos teus e cartões-presente)</span>`+kpi([["Criados",fmt(C.gift_created)],["Ativados",fmt(C.gift_redeemed)]]))}
   ${sec("Treino",kpi([["Hoje",fmt(W.today)],["7 dias",fmt(W.week)],["Total",fmt(W.total)],["Rotina de chão",fmt(W.floor)]])+kpi([["Começados",fmt(W.starts)],["Concluídos",fmt(W.dones)],["Taxa de conclusão",W.starts?pc(n(W.dones),n(W.starts))+"%":"—"]])+`<span class="small muted">Treinos mais feitos</span>${bars(wTop)}`,"Começados, concluídos e treinos mais feitos contam desde "+since+".")}
   ${sec("Alimentação",kpi([["Registos hoje",fmt(F.logs_today)],["Usam o plano semanal",fmt(F.plan_users),pc(n(F.plan_users),tot)+"%"],["Usam a lista de compras",fmt(F.shop_users),pc(n(F.shop_users),tot)+"%"]])+
     `<span class="small muted">Receitas mais marcadas como «Refeição OK»</span>${bars(Object.fromEntries(topRec),rName)}<span class="small muted">Refeições registadas por tipo · 30 dias</span>${bars(byMeal)}<span class="small muted">Alergias e preferências mais comuns (% das contas)</span>${bars(F.allergies,k=>EXCL_LABEL[k]||k,n(F.prefs_users))}`+
     `<details class="small"><summary class="muted">Receitas nunca usadas (${never.length})</summary><p class="small" style="margin:8px 0 0">${never.map(esc).join(" · ")||"Nenhuma"}</p></details>`)}
   ${sec("Progresso",kpi([["Registam o peso",fmt(P.loggers)],["Regularmente",fmt(P.regular),"3+ semanas em 4"],["Atingiram a meta",fmt(P.reached)],["Viram a celebração",fmt(P.celebrated)]])+
     `<span class="small muted">Variação média de peso por objetivo</span>${Object.keys(avgc).length?`<div class="stack" style="gap:6px">${Object.entries(avgc).map(([g,v])=>`<div class="row between small"><span>${esc(goalL(g))}</span><b class="num" style="color:${(g==="massa"?v>=0:v<=0)?"#1f8a3e":"#c63a62"}">${v>0?"+":""}${kg(v)} kg</b></div>`).join("")}</div>`:`<span class="small muted">Ainda sem dados.</span>`}`,"Celebrações contadas desde "+since+".")}
   ${sec("Saúde da app",kpi([["Códigos de login (mês)",fmt(H.otp_month),fmt(H.otp_today)+" hoje"],["Emails de códigos (mês)",fmt(H.gift_mail_month),fmt(H.gift_mail_today)+" hoje"],["Total de emails (mês)",fmt(n(H.otp_month)+n(H.gift_mail_month)),"limite 3000/mês · 100/dia"]])+kpi([["Lembretes ativos",fmt(H.push_users),fmt(H.push)+" dispositivos"]]),"Códigos de login contados desde "+since+".")}
  </div>`);
}
async function sheetAdminCodes(){
  const ty=ADM_TYPE;
  openSheet(`${sheetHead("Códigos de oferta")}<div class="stack">
   <p class="muted" style="margin:0">Cada código só pode ser usado uma vez e só na conta com o email de quem recebe. Escolhe a oferta, escreve o email e o motivo: a pessoa recebe o código por email com as instruções.</p>
   <div class="glass card stack" style="gap:10px"><span class="small muted">Oferta</span><div class="seg sm">${[["1","1 mês"],["3","3 meses"],["12","1 ano"],["life","Vitalício"]].map(([k,t])=>`<button class="${ty===k?"sel":""} press" data-a="admType:${k}" aria-pressed="${ty===k}">${t}</button>`).join("")}</div><label for="admEmail" class="small muted">Email de quem recebe</label><input id="admEmail" type="email" inputmode="email" maxlength="254" placeholder="nome@email.com" autocomplete="off" autocapitalize="off" spellcheck="false" style="border:1px solid var(--hair);border-radius:12px;padding:11px 12px;background:rgba(255,255,255,.7);font:inherit;font-size:16px"><label for="admReason" class="small muted">Motivo da atribuição</label><textarea id="admReason" maxlength="300" rows="3" placeholder="Ex.: colaboradora no lançamento da app" style="border:1px solid var(--hair);border-radius:12px;padding:11px 12px;background:rgba(255,255,255,.7);font:inherit;font-size:16px;resize:vertical"></textarea><span class="small muted">Idioma do email</span><div class="seg sm">${[["pt","Português"],["en","Inglês"]].map(([k,t])=>`<button class="${ADM_LANG===k?"sel":""} press" data-a="admLang:${k}" aria-pressed="${ADM_LANG===k}">${t}</button>`).join("")}</div><span class="tiny muted">Só tu vês o motivo. A pessoa recebe o código por email, com as instruções de uso.</span><button class="btn press" id="admGo" data-a="adminGen">Gerar e enviar por email</button></div>
   <div id="admNew">${ADMIN_LAST?admNewBox(ADMIN_LAST):""}</div>
   <b style="margin:4px 2px 0">Códigos criados</b><div id="admList" class="glass" style="padding:2px 0"><div class="small muted" style="padding:14px">A carregar…</div></div></div>`);
  try{const {data,error}=await sb.rpc("admin_list_codes");if(error)throw error;const el=document.getElementById("admList");if(!el)return;
    el.innerHTML=(data||[]).length?data.map(c=>`<div class="listrow" style="gap:10px"><span style="flex:1;min-width:0"><b class="num" style="display:block;letter-spacing:1px">${esc(c.code)}</b><span class="small" style="display:block;overflow-wrap:anywhere">${esc(c.recipient_email||c.note||"Sem email")}</span>${c.reason?`<span class="small muted" style="display:block">${esc(c.reason)}</span>`:""}<span class="tiny muted">${esc(String(c.created_at).slice(0,10))}${c.emailed_at?" · email enviado":""}</span></span><span class="stack" style="gap:4px;align-items:flex-end"><span class="pill tiny" style="white-space:nowrap">${c.lifetime?"Para sempre":c.months===12?"1 ano":c.months===1?"1 mês":c.months+" meses"}</span><span class="pill ${c.redeemed?"acc":""}">${c.redeemed?"Usado":"Por usar"}</span></span></div>`).join(""):`<div class="small muted" style="padding:14px">Ainda não criaste nenhum código.</div>`;translateNode(el);
  }catch(e){const el=document.getElementById("admList");if(el)el.innerHTML=`<div class="small muted" style="padding:14px">Não foi possível carregar a lista.</div>`}
}
let ADMIN_LAST_EMAIL="",ADM_TYPE="3",ADM_LANG="pt",ADMIN_LAST_TYPE="life";
function admNewBox(c){return `<div class="glass card" style="text-align:center"><span class="small muted">Novo código · ${ADMIN_LAST_TYPE==="life"?"para sempre":ADMIN_LAST_TYPE==="12"?"1 ano":ADMIN_LAST_TYPE==="1"?"1 mês":"3 meses"}</span><div class="num" style="font-size:clamp(15px,5vw,20px);font-weight:800;letter-spacing:1px;white-space:nowrap;margin:4px 0 10px">${esc(c)}</div><div class="row" style="gap:8px"><button class="btn sm press" style="flex:1" data-a="adminShare">Partilhar</button><button class="btn sm light press" style="flex:1" data-a="adminCopy">Copiar</button></div>${ADMIN_LAST_EMAIL?`<a class="small" style="display:block;margin-top:10px;color:var(--accent-t);font-weight:700" href="${esc(admMailto(ADMIN_LAST_EMAIL,c))}">Enviar outra vez pelo meu email</a>`:""}</div>`}
const ADM_STEPS=["Abre www.nevufit.com no telemóvel (no iPhone, usa o Safari).","Para a teres como app: no iPhone toca em Partilhar → «Adicionar ao ecrã principal»; no Android, no menu ⋮ → «Instalar app».","Cria a tua conta ou entra com este email (o código só funciona nesta conta).","Vai a Perfil e toca em «Tenho um código» (no cartão Versão gratuita).","Escreve o código e toca em Ativar."];
function admMailto(email,code,ty){ty=ty||ADMIN_LAST_TYPE;const what=ty==="life"?"a nevufit Premium para sempre":ty==="12"?"1 ano de nevufit Premium":ty==="1"?"1 mês de nevufit Premium":"3 meses de nevufit Premium";const sub="Ofereceram-te "+what+" 🎁",body=`Olá!\n\nOfereceram-te ${what}: todos os treinos, receitas, plano semanal, lista de compras e histórico de refeições.\n\nO teu código: ${code}\n\nComo usar:\n${ADM_STEPS.map((x,i)=>`${i+1}. ${x}`).join("\n")}\n\nO código só pode ser usado uma vez.\n\nBons treinos!\nnevufit · www.nevufit.com`;return `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body)}`}
async function adminGenerate(){
  const email=(document.getElementById("admEmail")?.value||"").trim().toLowerCase(),reason=(document.getElementById("admReason")?.value||"").trim();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){toastMsg("Escreve um email válido");document.getElementById("admEmail")?.focus();return}
  if(reason.length<3){toastMsg("Escreve o motivo da atribuição");document.getElementById("admReason")?.focus();return}
  const bt=document.getElementById("admGo");if(bt){bt.disabled=true;bt.textContent="A gerar e a enviar…"}
  let code;
  const ty=ADM_TYPE;try{const {data,error}=await sb.rpc("admin_create_code",{p_email:email,p_reason:reason,p_months:ty==="life"?null:+ty});if(error)throw error;code=data}
  catch(e){toastMsg("Não foi possível criar o código");if(bt){bt.disabled=false;bt.textContent="Gerar e enviar por email"}return}
  ADMIN_LAST=code;ADMIN_LAST_EMAIL=email;ADMIN_LAST_TYPE=ty;let sent=false;
  try{const {data}=await sb.functions.invoke("gift-email",{method:"POST",body:{code,lang:ADM_LANG}});sent=!!(data&&data.sent)}catch(e){}
  haptic();
  if(sent)toastMsg("Código enviado para "+email);
  else{toastMsg("Abre o teu email para enviar o código");location.href=admMailto(email,code,ty)}
  sheetAdminCodes()
}
function renderPaywall(modal){
  const sel=S.plan==="mensal"?"mensal":"anual",o=annualOffer(),anual=sel==="anual",pm=o.price/12,save=Math.round((1-o.price/(o.was||PRICE.mensal*12))*100); /* em promoção compara com o preço riscado; sem promoção, com 12 meses do mensal */
  const html=`<div class="stack enter" style="gap:16px">
    <div style="text-align:center;padding-top:6px"><span class="pill rose">${I(IC.star,13,2.2)} nevufit Premium</span><h1 style="font-size:28px;font-weight:800;margin-top:10px">${anual?"Treina sem limites durante 7 dias":"Treina sem limites"}</h1><p class="muted" style="margin:6px 0 0">${anual?"Cancela quando quiseres antes do fim do teste.":"Cancela quando quiseres."}</p></div>
    ${o.promo?`<div class="glass card row promo-banner" style="gap:12px"><span class="pill rose" style="padding:8px">${I(IC.star,16,2.2)}</span><div style="flex:1"><b>${o.title}</b><div class="small muted">Anual a <span class="num">${eur(o.price)}</span> em vez de <s class="num">${eur(o.was)}</s> · até ${dShort(o.until)}</div></div></div>`:""}
    ${refDisc()?`<div class="glass card row" style="gap:12px"><span class="pill crownpill" style="padding:8px">🎁</span><div style="flex:1"><b>Convite de uma amiga</b><div class="small muted">−22% no primeiro mês do plano mensal</div></div></div>`:""}
    <div class="glass card stack" style="gap:10px">${["O plano de treino completo para o teu objetivo","Todas as receitas, com calorias e macros","Plano semanal de refeições à tua medida","Lista de compras automática, por secções","Partilha a lista com quem vai às compras","Histórico de refeições, dia a dia e mês a mês"].map(f=>`<div class="feat"><span style="color:var(--accent-t)">${I(IC.check,18,2.6)}</span>${f}</div>`).join("")}</div>
    <div class="stack" style="gap:12px">
      <button class="plan-opt glass press ${anual?"sel":""}" data-a="plan:anual" aria-pressed="${!!(anual)}"><span class="save">${o.promo?`<span>${o.tag}</span> <span>-${save}%</span>`:`<span>POUPA ${save}%</span>`}</span><span style="flex:1"><b style="display:block;font-size:17px">Anual</b><span class="muted small">${o.was?`<s class="num">${eur(o.was)}</s> `:""}<span class="num">${eur(o.price)}</span> por ano · 7 dias grátis</span>${o.promo==="fundadora"?`<span class="small" style="display:block;color:var(--accent-t);font-weight:700;margin-top:2px">${o.note}</span>`:""}</span><b class="num">${eur(pm)}<span class="muted small">/mês</span></b></button>
      <button class="plan-opt glass press ${!anual?"sel":""}" data-a="plan:mensal" aria-pressed="${!!(!anual)}"><span style="flex:1"><b style="display:block;font-size:17px">Mensal</b><span class="muted small">${refDisc()?`${eur(PRICE.mensal*(1-REF_DISC))} no 1.º mês, depois ${eur(PRICE.mensal)}/mês`:"Faturado todos os meses · sem teste grátis"}</span></span><b class="num">${refDisc()?`<s class="muted small" style="font-weight:600">${eur(PRICE.mensal)}</s> ${eur(PRICE.mensal*(1-REF_DISC))}`:eur(PRICE.mensal)}<span class="muted small">/mês</span></b></button>
    </div>
    ${anual?`<div class="glass card"><div class="timeline">
      <div class="tl"><span class="k">${I(IC.crown,15,1.6)}</span><div><b>Hoje</b><div class="muted small">Acesso total a treinos e receitas.</div></div></div>
      <div class="tl"><span class="k g">${I(IC.star,15,2.2)}</span><div><b>Dia 7</b><div class="muted small">Pagas ${eur(o.price)} pelo ano, se não cancelares.</div></div></div>
    </div></div>`:""}
    <button class="btn press" data-a="subscribe">${anual?"Experimentar 7 dias grátis":refDisc()?"Subscrever por "+eur(PRICE.mensal*(1-REF_DISC))+" no 1.º mês":"Subscrever por "+eur(PRICE.mensal)+"/mês"}</button>
    <button class="btn ghost" data-a="free">Continuar com a versão gratuita</button>${!modal&&!S.account?`<div class="acc-links"><button class="acc-link press" data-a="accNow">Cria já a tua conta</button><button class="acc-link press" data-a="login">Faz Login aqui</button></div>`:""}
    <button class="acc-link press" data-a="gift" style="align-self:center">Tens um código de oferta?</button>
    <p class="note">Protótipo: nenhum pagamento é processado.</p></div>`;
  if(modal)return html;
  return `<div class="screen top-safe"><div class="row between" style="padding:0 4px 4px"><button class="xbtn press" data-a="back" aria-label="Voltar" style="transform:scaleX(-1)">${I(IC.chev,18,2.4)}</button>${topControls()}</div>${html}</div>`;
}

/* ---------- app tabs ---------- */
function ring(frac,size=64,color="var(--accent)"){const r=26,c=2*Math.PI*r;return `<svg class="ring" viewBox="0 0 64 64" style="width:${size}px;height:${size}px"><circle cx="32" cy="32" r="${r}" stroke="rgba(29,26,31,.08)"/><circle class="fg" cx="32" cy="32" r="${r}" stroke="${color}" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-frac)}" transform="rotate(-90 32 32)"/></svg>`}
function weekDone(){const ws=weekStart(today);return Object.keys(S.done).filter(d=>new Date(d+"T12:00")>=ws).length}
function dayFlow(after){const ok=FLOWS.filter(f=>!flowLocked(f));if(after){const r=ok.find(f=>f.id==="y_relax");if(r)return r}const doy=Math.floor((today-new Date(today.getFullYear(),0,0))/864e5);return ok[doy%ok.length]}
function flowMini(f,lbl){return `<button class="flowc glass press" data-a="flow:${f.id}">${fxImg(f.ex[f.ex.length>2?2:0],"fthumb sm")}<span class="fbody"><span class="tiny muted fey">${lbl}</span><b class="fname">${S.lang==="en"?f.en:f.n}</b><span class="small muted"><span>${f.c==="yoga"?"Yoga":"Pilates"}</span> · <span class="num">${flowMins(f)}</span> <span>min</span></span></span><span class="fgo" aria-hidden="true">${I(IC.play,13)}</span></button>`}
function renderHoje(){
  const p=S.profile,pl=plan(),ti=todayPlanIdx(),g=GOALS[p.goal];
  const ws=weekStart(today);const sc=SCHED[p.days];
  const week=Array.from({length:7},(_,i)=>{const d=new Date(ws);d.setDate(d.getDate()+i);const isT=iso(d)===iso(today);const has=sc.includes(d.getDay());const ok=S.done[iso(d)]!==undefined;
    return `<div class="wd ${isT?"today":""}">${DIA[d.getDay()]}<b class="num">${d.getDate()}</b><span class="d ${ok?"ok":has?"plan":""}"></span></div>`}).join("");
  let heroHTML;
  if(ti>=0){const day=pl[ti];const doneToday=S.done[iso(today)]!==undefined;
    heroHTML=`<div class="hero" style="background:${g.grad}"><div class="fig-wrap">${media(day.ex[0].id)}</div><div class="stack" style="gap:10px;position:relative">
      <span class="pill" style="background:rgba(255,255,255,.25);border-color:rgba(255,255,255,.35);color:#fff;align-self:flex-start">Treino de hoje · Dia ${ti+1}</span>
      <h2>${day.name}</h2><div class="meta"><span class="row" style="gap:4px">${I(IC.clock,15,2.2)}${mins(p.minutes)}</span><span class="row" style="gap:4px">${I(IC.dumb,15,2.2)}${day.ex.length} exercícios</span></div>
      <button class="btn press" style="align-self:flex-start;margin-top:4px" data-a="day:${ti}">${doneToday?I(IC.check,16,2.6)+" Feito · repetir":I(IC.play,14)+" Começar"}</button></div></div>`;
    const df=dayFlow(doneToday);heroHTML+=flowMini(df,doneToday?"Para descontrair depois do treino":"Para completar o dia");
  }else{
    const next=sc.find(d=>d>today.getDay())??sc[0];
    const df=dayFlow(false);
    heroHTML=`<div class="hero" style="background:var(--g-definir)"><div class="fig-wrap">${fxImg(df.ex[df.ex.length>2?2:0])}</div><div class="stack" style="gap:10px;position:relative"><span class="pill" style="background:rgba(255,255,255,.25);border-color:transparent;color:#fff;align-self:flex-start">Descanso ativo</span><h2>${S.lang==="en"?df.en:df.n}</h2><div class="meta"><span class="row" style="gap:4px">${I(IC.clock,15,2.2)}<span class="num">${flowMins(df)}</span> <span>min</span></span><span class="row" style="gap:4px"><span class="num">${df.ex.length}</span> <span>exercícios</span></span></div><span class="small" style="font-weight:600;opacity:.9">Próximo treino: ${DIAL[next]}.</span>
      <button class="btn press" style="align-self:flex-start;margin-top:4px" data-a="fstart:${df.id}">${I(IC.play,14)} Começar</button></div></div>`;
  }
  const wd=weekDone(),w=curWeight(),first=S.weights[0]?.kg??w,diff=w-first,b=bmi(w),cat=bmiCat(b);
  const vis=visibleRecipes();const rec=vis.find(x=>x.r.goals[0]===p.goal)||vis.find(x=>x.r.goals.includes(p.goal))||vis[0];
  const d=today;
  return `<div class="screen top-safe enter">
   <div class="head"><div class="row between"><span class="eyebrow">${DIAL[d.getDay()]}, ${d.getDate()} ${MES[d.getMonth()]}</span>${topControls()}</div><h1 class="large-title" style="margin-top:2px">Olá${p.name?", "+esc(p.name):""}</h1></div>
   <div class="glass" style="padding:8px"><div class="week">${week}</div></div>
   ${heroHTML}
   ${weighDue()?`<button class="glass card row press weighcard" style="gap:12px;text-align:left;width:100%" data-a="logw"><span class="pill acc" style="padding:9px;flex:none">${I(IC.scale,17,2.2)}</span><span style="flex:1"><b style="display:block">Hora de te pesares</b><span class="small muted">Estás a meio da semana de treino. Regista o peso desta semana.</span></span><span class="chev">${I(IC.chev,15,2.2)}</span></button>`:""}
   <div class="glass card row" style="gap:14px">${ring(Math.min(1,wd/p.days))}<div style="flex:1"><span class="muted small">Esta semana</span><div class="title2 num">${wd} de ${p.days} treinos</div><span class="small muted">${wd>=p.days?"Semana completa. Excelente!":"Faltam "+(p.days-wd)+" para fechar a semana."}</span></div></div>
   <div class="grid2">
     <button class="tile glass press" style="text-align:left" data-a="tab:progresso"><span class="muted small row" style="gap:5px">${I(IC.scale,15,2)}Peso</span><span class="big num">${kg(w)}<span class="muted" style="font-size:14px"> kg</span></span><span class="tiny" style="font-weight:700;color:${!weightSince()?"var(--ink-2)":(p.goal==="massa"?diff>=0:diff<=0)?"#1f8a3e":"#c63a62"}">${weightSince()?`${diff>0?"+":""}${kg(diff)} kg em ${weightSince()}`:`Primeiro registo: ${fmtDay(S.weights[0]?.date||iso(today))}`}</span></button>
     <button class="tile glass press" style="text-align:left" data-a="tab:progresso"><span class="muted small row" style="gap:5px">${I(IC.chart,15,2)}IMC</span><span class="big num">${kg(b)}</span><span class="tiny" style="font-weight:700;color:${cat[1]}">${cat[0]}</span></button>
   </div>
   <div class="row between sechead"><h2 class="title2 sec">Sugestão para hoje</h2><button class="linkbtn" data-a="tab:nutricao">Ver todas</button></div>
   ${rec?mealItem(rec.r,0,rec.a):`<div class="glass card small muted">Sem receitas compatíveis com as tuas restrições.</div>`}
   <button class="glass card row press" data-a="tipNext" style="gap:12px;align-items:flex-start;text-align:left;width:100%"><span class="pill acc" style="padding:8px">${I(IC.leaf,16,2.2)}</span><div style="flex:1;min-width:0"><b>Dica do dia</b><div class="small muted" id="tiptx">${esc(tipText())}</div></div></button>
  </div>`;
}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function eatenToday(){return S.eaten[iso(today)]||[]}
function isEaten(id){return eatenToday().includes(id)}
function intake(){const t=eatenToday().reduce((t,id)=>{const r=RECIPES.find(x=>x.id===id);if(r){const v=rnum(r);t.kcal+=v.kcal;t.p+=v.p;t.c+=v.c;t.f+=v.f}return t},{kcal:0,p:0,c:0,f:0});const pl=(S.plates&&S.plates[iso(today)])||[];pl.forEach(p=>{t.kcal+=p.k;t.p+=p.p;t.c+=p.c;t.f+=p.f});t.kcal=Math.round(t.kcal);t.p=Math.round(t.p);t.c=Math.round(t.c);t.f=Math.round(t.f);return t}
const MACRO_COL={p:"#7a6548",c:"#c2a273",f:"#e2cfa8"};
const RING_COL={kcal:"#3d3226",p:"#8f7d5e",c:"#c2a273",f:"#dcc69c"},MEAL_COL={"Pequeno-almoço":"#7a6548","Almoço":"#a68e68","Lanche":"#c2a273","Jantar":"#e2cfa8","Ceia":"#5b4a36"};
function kcalRings(t,it){
  const rs=[["Calorias",it.kcal,t.kcal,"",RING_COL.kcal,56],["Proteína",it.p,t.prot," g",RING_COL.p,43],["Hidratos",it.c,t.carb," g",RING_COL.c,30],["Gordura",it.f,t.fat," g",RING_COL.f,17]];
  const svg=rs.map(([n,v,m,u,c,r])=>{const C=2*Math.PI*r,f=Math.min(1,v/m);return `<circle cx="64" cy="64" r="${r}" fill="none" stroke="${c}" stroke-opacity=".16" stroke-width="10"/>${f>0?`<circle class="ringarc" cx="64" cy="64" r="${r}" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${C*f} ${C}" transform="rotate(-90 64 64)"/>`:""}`}).join("");
  return `<svg class="rings" viewBox="0 0 128 128" width="150" height="150" role="img" aria-label="Calorias ${it.kcal} de ${t.kcal}">${svg}</svg>
   <div class="ringlist">${rs.map(([n,v,m,u,c])=>`<div><i style="background:${c}"></i><div><b>${n}</b><span class="tiny muted num">${v} / ${m}${u}</span></div><b class="num">${Math.round(v/m*100)}%</b></div>`).join("")}</div>`;
}
function mealSplit(goal,eatenK){
  const by={};eatenToday().forEach(id=>{const r=RECIPES.find(x=>x.id===id);if(r){const k=r.meal;by[k]=(by[k]||0)+rnum(r).kcal}});((S.plates&&S.plates[iso(today)])||[]).forEach(p=>{by[p.meal]=(by[p.meal]||0)+p.k});
  const left=goal-eatenK;
  return `<div class="mealsplit"><div class="row" style="justify-content:space-between;align-items:baseline;gap:8px"><b style="font-size:15px">Por refeição</b><span class="small"><b class="num" style="font-size:17px">${Math.abs(left)}</b> <span class="muted">${left>=0?"kcal restantes":"kcal acima da meta"}</span></span></div>
   <div class="msbar">${Object.keys(MEAL_COL).map(n=>by[n]?`<i style="width:${Math.min(100,by[n]/Math.max(goal,eatenK)*100)}%;background:${MEAL_COL[n]}"></i>`:"").join("")}</div>
   <div class="mslist">${Object.keys(MEAL_COL).map(n=>`<div><i style="background:${MEAL_COL[n]}"></i><span>${n}</span><b class="num">${by[n]||"—"}</b></div>`).join("")}</div></div>`;
}
function mealCard(r,idx,a){
  a=a||adapt(r);const locked=!premium()&&idx>=2;
  const N=rnum(r);const badges=verBadge(N.ver)+(a.adapted&&!N.ver?`<span class="pill mbadge" style="background:rgba(55,184,90,.12);border-color:transparent;color:#1f8a3e">Adaptada para ti</span>`:"")+(r.goals.includes(S.profile.goal)?`<span class="pill acc mbadge">Ideal para ${GOALS[S.profile.goal].short.toLowerCase()}</span>`:"");
  return `<button class="meal glass press" data-a="${locked?"paywall":"recipe:"+r.id}"><span class="mrow"><img src="${a.img}" alt="${esc(a.name)}"><span style="flex:1;min-width:0;display:flex;flex-direction:column;gap:4px"><span class="tiny muted" style="font-weight:600">${r.meal.toUpperCase()} · ${r.min} MIN</span><span class="mt">${a.name}</span><span class="tags" aria-label="Ingredientes principais">${a.tags.map(x=>`<span>${x}</span>`).join("")}</span></span></span>${badges?`<span class="mbadges">${badges}</span>`:""}<span class="mfoot small"><b class="num">${N.kcal} kcal</b><span class="muted num">${N.p} g proteína</span></span>${locked?`<div class="lock"><span><i class="crown">${I(IC.crown,16,1.6)}</i> Premium</span></div>`:""}</button>`;
}
function mealItem(r,idx,a){
  const locked=!premium()&&idx>=2,on=isEaten(r.id);
  return `<div class="mealwrap ${on?"eaten":""}">${mealCard(r,idx,a)}${locked?"":`<button class="eatbtn press ${on?"on":""}" data-a="eat:${r.id}" aria-pressed="${on}" aria-label="${on?"Refeição OK, marcada":"Refeição OK"}">${I(IC.check,14,3)}<span>Refeição OK</span></button>`}</div>`;
}
function renderTreinos(){
  const p=S.profile,pl=plan(),g=GOALS[p.goal],sc=SCHED[p.days];
  return `<div class="screen top-safe enter">
   <div class="head"><span class="eyebrow">${g.short} · ${LEVELS[p.level]}</span><h1 class="large-title">Treinos</h1></div>
   <div class="glass card row" style="gap:12px"><span class="badge" style="width:46px;height:46px;border-radius:15px;display:grid;place-items:center;color:#fff;background:${g.grad};flex:none">${I(g.icon,22,2.1)}</span><div style="flex:1"><b>${p.days} treinos por semana</b><div class="small muted">${mins(p.minutes)} · ${p.place==="casa"?"em casa, com peso corporal ou halteres":"no ginásio"}</div></div></div>
   <div class="row between sechead"><h2 class="title2 sec">Rotina de chão 20 × 3</h2><span class="pill acc">${I(IC.clock,12,2.2)} 15 min</span></div>
   <div class="glass" style="padding:4px">${ROUTINE.ex.map(e=>`<button class="zone press" data-a="ex:${e.id}"><span class="zl">${e.zone}</span><span class="gifbox"><video class="rv" src="${MEDIA}exv/${e.id}.mp4" poster="${MEDIA}exv/${e.id}.jpg" autoplay muted loop playsinline preload="metadata" aria-label="Demonstração em vídeo: ${EX[e.id].name}"></video><span class="zn">${EX[e.id].name}</span><span class="rx">20 x 3</span></span></button>`).join("")}</div>
   <button class="btn press" data-a="start:r">${I(IC.play,15)} Começar rotina de chão</button>
   ${fxSec()}
   <h2 class="title2 sec sechead">O teu plano semanal</h2>
   <div class="stack" style="gap:var(--gap-list)">${pl.map((d,i)=>{const locked=!premium()&&i>0;return `<button class="dayc glass press" data-a="${locked?"paywall":"day:"+i}"><span class="n" style="background:${g.grad}">${i+1}</span><span style="flex:1;min-width:0"><span class="tiny muted" style="font-weight:700">${DIAL[sc[i]].toUpperCase()}</span><b style="display:block;font-size:16.5px">${d.name}</b><span class="small muted">${d.ex.length} exercícios · ${mins(p.minutes)}</span></span>${locked?`<span class="crown" aria-label="Premium">${I(IC.crown,18,1.6)}</span>`:`<span class="chev">${I(IC.chev,18,2.2)}</span>`}</button>`}).join("")}</div>
   <h2 class="title2 sec sechead">Exercícios</h2>
   ${favCard()}
  </div>`;
}
/* ---------- exercícios: catálogo e favoritos ---------- */
const EX_GRP=[["todos","Todos"],["pernas","Pernas e glúteos"],["superior","Parte superior"],["core","Core"],["cardio","Cardio"]];
let EXF={place:"todos",grp:"todos"};
function isFav(id){return !!(S&&S.favEx&&S.favEx.includes(id))}
function favPool(pr){const by={};(S.favEx||[]).forEach(id=>{const e=EX[id];if(!e||!e.grp||(e.place==="gin"&&pr.place!=="gin"))return;(by[e.grp]=by[e.grp]||[]).push(id)});return by}
function exList(){return Object.keys(EX).filter(id=>{const e=EX[id];return (EXF.place==="todos"||e.place===EXF.place)&&(EXF.grp==="todos"||e.grp===EXF.grp)})}
function favBtn(id){const on=isFav(id);return `<button class="favb press ${on?"on":""}" data-a="fav:${id}" aria-pressed="${on}" aria-label="${on?"Remover dos favoritos":"Adicionar aos favoritos"}">${I(IC.heart,18,2.2)}</button>`}
function sheetExLib(){
  const l=exList(),nf=(S.favEx||[]).length,use=S.useFav!==false;
  openSheet(`${sheetHead("Exercícios")}<div class="stack">
   <p class="small muted" style="margin:0 2px">Toca no coração dos exercícios de que mais gostas: entram nos teus treinos no lugar de outros do mesmo grupo muscular.</p>
   <div class="glass card row" style="gap:12px"><span style="flex:1;min-width:0"><b>Usar os meus favoritos nos treinos</b><span class="small muted" style="display:block"><span class="num">${nf}</span> <span>${nf===1?"favorito":"favoritos"}</span></span></span><button class="sw ${use?"on":""}" data-a="useFav" role="switch" aria-checked="${use}" aria-label="Usar os meus favoritos nos treinos"><i></i></button></div>
   ${aseg("exfplace",[["todos","Todos"],["casa","Em casa"],["gin","No ginásio"]],EXF.place,"exf:place")}
   <div class="chips chiprow">${EX_GRP.map(([k,t])=>`<button class="chip press ${EXF.grp===k?"sel":""}" style="white-space:nowrap" data-a="exf:grp:${k}" aria-pressed="${!!(EXF.grp===k)}">${t}</button>`).join("")}</div>
   <div class="tiny muted" style="margin:0 4px"><span class="num">${l.length}</span> <span>exercícios</span></div>
   <div class="glass" style="padding:4px">${l.map(id=>{const e=EX[id];return `<div class="exlrow"><button class="exrow press" data-a="exs:${id}">${media(id,"thumb")}<span style="flex:1;min-width:0"><b style="display:block">${e.name}</b><span class="small muted">${e.muscles}</span>${e.place==="gin"?` <span class="pill" style="padding:2px 7px;font-size:12px">Ginásio</span>`:""}</span></button>${favBtn(id)}</div>`}).join("")}</div>
  </div>`);
}
function favCard(){
  const f=(S.favEx||[]).filter(id=>EX[id]);
  return `<div class="glass card stack" style="gap:12px"><div class="row" style="gap:12px"><span class="pill" style="padding:8px;background:rgba(143,125,94,.14);color:#6b5a3e;border-color:transparent">${I(IC.heart,16,2.2)}</span><span style="flex:1;min-width:0"><b>Os meus exercícios</b><span class="small muted" style="display:block"><span class="num">${Object.keys(EX).length}</span> <span>exercícios para casa e ginásio</span> · <span class="num">${f.length}</span> <span>${f.length===1?"favorito":"favoritos"}</span></span></span></div>
   ${f.length?`<div class="lib">${f.slice(0,6).map(id=>`<button class="glass press" data-a="ex:${id}">${media(id,"thumb")}<b style="font-size:14.5px">${EX[id].name}</b><span class="tiny muted">${EX[id].muscles}</span></button>`).join("")}</div>`:`<p class="small muted" style="margin:0">Escolhe os exercícios de que mais gostas e eles passam a fazer parte dos teus treinos.</p>`}
   <button class="btn dark sm press" data-a="exlib">${f.length?"Ver todos e gerir favoritos":"Escolher favoritos"}</button></div>`;
}
function rxText(e){return e.reps?`${e.sets} × ${e.reps} rep.`:`${e.sets} × ${e.secs} s`}
/* ---------- construir prato ---------- */
const MEAL_SHARE={"Pequeno-almoço":.22,"Almoço":.33,"Lanche":.1,"Jantar":.28,"Ceia":.07};
const FGROUPS=[["todos","Todos","🍽️"],["peixe","Peixe e marisco","🐟"],["carne","Carne","🍗"],["ovos","Ovos","🥚"],["leite","Lacticínios","🥛"],["cereais","Cereais e pão","🍞"],["tuberc","Batata e tubérculos","🥔"],["legumes","Legumes","🥦"],["fruta","Fruta","🍎"],["legum","Leguminosas e frutos secos","🫘"],["gord","Azeite e gorduras","🫒"],["pratos","Pratos","🥘"],["bebidas","Bebidas","🥤"],["doces","Doces","🍫"],["outros","Outros","🧂"]];
const FG_EMO=Object.fromEntries(FGROUPS.map(g=>[g[0],g[2]]));
function grpKey(g){g=(g||"").toLowerCase();
  if(g.startsWith("peixes"))return "peixe";if(g.startsWith("carne"))return "carne";if(g.startsWith("ovos"))return "ovos";if(g.startsWith("leite"))return "leite";
  if(g.startsWith("cereais"))return "cereais";if(g.startsWith("raízes"))return "tuberc";if(g.startsWith("produtos hortícolas"))return "legumes";
  if(g.startsWith("frutos e produtos"))return "fruta";if(g.startsWith("leguminosas"))return "legum";if(g.startsWith("óleos"))return "gord";
  if(g.startsWith("pratos"))return "pratos";if(g.startsWith("água")||g.startsWith("bebidas")||g.startsWith("sumos")||g.startsWith("café"))return "bebidas";
  if(g.startsWith("açúcar"))return "doces";return "outros"}
const FOODS_V="tca71";let FOODS=null,FOODS_P=null;
function loadFoods(){
  if(FOODS)return Promise.resolve(FOODS);if(FOODS_P)return FOODS_P;
  try{const c=JSON.parse(localStorage.getItem("nevufit-foods")||"null");if(c&&c.v===FOODS_V&&c.rows&&c.rows.length>1000){FOODS=c.rows;return Promise.resolve(FOODS)}}catch(e){}
  if(!CFG){FOODS=[];return Promise.resolve(FOODS)}
  const q=`${CFG.url}/rest/v1/foods?select=cod,nome,grupo,kcal,proteina,hidratos,gordura,fibra&order=cod`;
  FOODS_P=Promise.all([0,1000].map(o=>fetch(`${q}&offset=${o}&limit=1000`,{headers:{apikey:CFG.key}}).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()})))
   .then(([a,b])=>{FOODS=[...a,...b].map(r=>({cod:r.cod,n:r.nome,gr:grpKey(r.grupo),k:+r.kcal||0,p:+r.proteina||0,c:+r.hidratos||0,f:+r.gordura||0,fi:+r.fibra||0}));
     try{localStorage.setItem("nevufit-foods",JSON.stringify({v:FOODS_V,rows:FOODS}))}catch(e){}FOODS_P=null;return FOODS})
   .catch(()=>{FOODS_P=null;return null});
  return FOODS_P;
}
const nrm=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
const r1=v=>Math.round(v*10)/10,r5=v=>Math.max(5,Math.round(v/5)*5);
const fnum=v=>dec(r1(v));
function dish(){if(!S.dish||!Array.isArray(S.dish.items))S.dish={meal:"Almoço",mode:"kcal",items:[]};if(!MEAL_SHARE[S.dish.meal])S.dish.meal="Almoço";return S.dish}
function dishTot(items){return items.reduce((t,x)=>{const q=x.g/100;t.k+=x.k*q;t.p+=x.p*q;t.c+=x.c*q;t.f+=x.f*q;return t},{k:0,p:0,c:0,f:0})}
function dishGoal(d,t){const sh=MEAL_SHARE[d.meal];return d.mode==="kcal"?Math.round(t.kcal*sh/10)*10:d.mode==="prot"?Math.round(t.prot*sh):0}
function platesToday(){return (S.plates&&S.plates[iso(today)])||[]}
/* editar um prato guardado: k "p" = prato registado num dia, k "m" = um dos «Os meus pratos» */
function editTarget(){const e=S.dEdit;if(!e)return null;if(e.k==="p")return ((S.plates&&S.plates[e.day])||[]).find(x=>x.id===e.id)||null;return (S.myPlates||[])[e.idx]||null}
function startEdit(k,a,b,from){const d=dish();const src=k==="p"?((S.plates&&S.plates[a])||[]).find(x=>x.id===b):(S.myPlates||[])[+a];if(!src)return;
  const stash=S.dEdit?S.dEdit.stash:{meal:d.meal,mode:d.mode,items:d.items.map(x=>({...x}))};
  S.dEdit=k==="p"?{k,day:a,id:b,name:src.name,k0:src.k,meal:src.meal,from:from||"",stash}:{k,idx:+a,name:src.name,k0:src.k,from:from||"",stash};
  d.items=(src.items||[]).map(x=>({...x}));if(k==="p"&&MEAL_SHARE[src.meal])d.meal=src.meal;DISH_PREV=null;DISH_MSG="";save(true);sheetDish()}
function startRecEdit(rid,date){const r=RECIPES.find(x=>x.id===rid);if(!r)return;date=date&&/^\d{4}-\d{2}-\d{2}$/.test(date)?date:iso(today);const d=dish(),v=rver(r,date),a=adapt(r);
  const stash=S.dEdit?S.dEdit.stash:{meal:d.meal,mode:d.mode,items:d.items.map(x=>({...x}))};
  S.dEdit={k:"r",rid,date,scope:v&&v.day?"dia":"sempre",name:a.name,k0:rnum(r,date).kcal,from:"recipe",stash};
  d.items=(v?v.items:recItems(r)).map(x=>({...x}));if(MEAL_SHARE[r.meal])d.meal=r.meal;if(d.mode==="livre")d.mode="kcal";DISH_PREV=null;DISH_MSG="";save(true);sheetDish()}
function endEdit(){const e=S.dEdit;if(!e)return null;const d=dish();d.items=e.stash.items||[];if(e.stash.meal&&MEAL_SHARE[e.stash.meal])d.meal=e.stash.meal;if(e.stash.mode)d.mode=e.stash.mode;delete S.dEdit;DISH_PREV=null;DISH_MSG="";return e}
function afterEdit(e){if(e&&e.k==="r"){sheetRecipe(e.rid,e.date);return}if(e&&e.from==="hist"&&hasHist()){sheetHist(true);return}if(e&&e.k==="m"){sheetDish();return}closeSheet()}
function cancelEdit(){const e=endEdit();save(true);afterEdit(e);softRender()}
function editDayLabel(day){if(day===iso(today))return "hoje";const t=new Date(day+"T12:00");return `${t.getDate()} ${MES[t.getMonth()]}`}
function delEdited(){const e=S.dEdit;if(!e)return;if(e.k==="p"){const l=(S.plates&&S.plates[e.day])||[],i=l.findIndex(x=>x.id===e.id);if(i>=0){logPlate(l[i],e.day,false);l.splice(i,1);if(!l.length)delete S.plates[e.day]}}else{(S.myPlates||[]).splice(e.idx,1)}
  const r=endEdit();save();afterEdit(r);softRender();haptic();toastMsg(S.lang==="en"?"Plate deleted":"Prato apagado")}
let DISH_PREV=null,DISH_MSG="",FQ="",FGRP="todos",FCUR=null;
function goalRing(v,goal,unit){const r=38,C=2*Math.PI*r,f=goal?Math.min(1,v/goal):0;
  return `<svg width="92" height="92" viewBox="0 0 92 92" aria-hidden="true"><circle cx="46" cy="46" r="${r}" fill="none" stroke="#3d322622" stroke-width="10"/>${f>0?`<circle cx="46" cy="46" r="${r}" fill="none" stroke="#3d3226" stroke-width="10" stroke-linecap="round" stroke-dasharray="${C*f} ${C}" transform="rotate(-90 46 46)"/>`:""}<text x="46" y="47" text-anchor="middle" font-size="20" font-weight="800" fill="#33291a">${Math.round(v)}</text><text x="46" y="62" text-anchor="middle" font-size="12" letter-spacing="-.3" fill="#6b5f4e">${goal?`/ ${goal} ${unit}`:unit}</text></svg>`}
const macBoxes=(p,c,f)=>`<div class="dmac"><div><i class="mdot" style="background:${RING_COL.p}"></i>Proteína<b class="num">${fnum(p)} g</b></div><div><i class="mdot" style="background:${RING_COL.c}"></i>Hidratos<b class="num">${fnum(c)} g</b></div><div><i class="mdot" style="background:${RING_COL.f}"></i>Gordura<b class="num">${fnum(f)} g</b></div></div>`;
const FOOD_NOTE=`<p class="tiny muted" style="margin:4px 2px 0">Valores por 100 g de parte edível.</p>`;
function sheetDish(){
  const d=dish(),t=targets(),T=dishTot(d.items),goal=dishGoal(d,t),meals=Object.keys(MEAL_SHARE);
  let card;
  if(d.mode==="livre"){card=`<div class="dgoal">${goalRing(T.k,0,"kcal")}<div><div class="small muted">Total do prato</div><div class="dbig num">${Math.round(T.k)} kcal</div></div></div>`}
  else{const v=d.mode==="kcal"?T.k:T.p,unit=d.mode==="kcal"?"kcal":"g",diff=Math.round(goal-v),ok=Math.abs(diff)<=Math.max(d.mode==="kcal"?25:2,goal*.05);
    card=`<div class="dgoal">${goalRing(v,goal,unit)}<div style="min-width:0"><div class="small muted"><span>Meta</span> · <span>${d.meal}</span></div><div class="dbig">${!d.items.length?`<span class="num">${goal} ${unit}</span>`:ok?`<span>Na meta</span> ✓`:diff>0?`<span>Faltam</span> <span class="num">${diff} ${unit}</span>`:`<span>Passaste</span> <span class="num">${-diff} ${unit}</span>`}</div><div class="small muted num">${d.mode==="kcal"?`${fnum(T.p)} g <span>proteína</span>`:`${Math.round(T.k)} kcal`}</div></div></div>`}
  const prev=DISH_PREV?Object.fromEntries(DISH_PREV.map(x=>[x.cod,x.g])):{};
  const rows=d.items.map((x,i)=>{const q=x.g/100,ch=DISH_PREV&&prev[x.cod]!==undefined&&prev[x.cod]!==x.g;
    return `<button class="dfood press" data-a="dfood:${i}"><span class="demo">${FG_EMO[x.gr]||"🍽️"}</span><span class="dn"><b>${esc(x.n)}</b><span class="tiny muted num">${fnum(x.p*q)} P · ${fnum(x.c*q)} H · ${fnum(x.f*q)} G</span></span>${ch?`<span class="dold num">${prev[x.cod]} g</span>`:""}<span class="dg num ${ch?"chg":""}">${x.g} g</span><span class="dk num">${Math.round(x.k*q)} kcal</span></button>`}).join("");
  const E=S.dEdit,mine=E?[]:(S.myPlates||[]).slice(0,8);
  const ban=E&&E.k==="r"?`<div class="dok" style="display:flex;gap:10px;align-items:center">${I(IC.pencil,18,2.2)}<span style="flex:1;min-width:0"><b style="display:block">A editar a receita</b><span style="font-weight:500">${esc(E.name||"")} · <span class="num">${esc(E.k0)} kcal</span></span><span class="tiny" style="display:block;font-weight:500;opacity:.8;margin-top:2px">As calorias aqui são calculadas alimento a alimento e podem ser um pouco diferentes das da receita.</span></span></div>`:E?`<div class="dok" style="display:flex;gap:10px;align-items:center">${I(IC.pencil,18,2.2)}<span style="flex:1;min-width:0"><b style="display:block">${E.k==="p"?`<span>A editar o prato do</span> <span>${esc(E.meal||d.meal)}</span>`:`<span>A editar um dos «Os meus pratos»</span>`}</b><span style="font-weight:500">${esc(E.name||"")}${E.k==="p"?` · <span>${E.day===iso(today)?"registado hoje":"registado a"}</span>${E.day===iso(today)?"":" "+editDayLabel(E.day)}`:""} · <span class="num">${esc(E.k0)} kcal</span></span></span></div>`:"";
  openSheet(`${sheetHead(E?(E.k==="r"?"Editar receita":"Editar prato"):"O meu prato")}<div class="stack">
   ${ban}
   ${aseg("dmode",[["kcal","Calorias"],["prot","Proteína"],["livre","Livre"]],d.mode,"dmode")}
   ${E&&E.k==="r"?"":`<div class="chips chiprow">${meals.map(m=>`<button class="chip press ${d.meal===m?"sel":""}" style="white-space:nowrap" data-a="dmeal:${m}" aria-pressed="${!!(d.meal===m)}">${m}</button>`).join("")}</div>`}
   <div class="dcard">${card}${macBoxes(T.p,T.c,T.f)}</div>
   ${DISH_MSG?`<div class="dok">✦ ${esc(DISH_MSG)}</div>`:""}
   <div class="dcard" style="padding:4px 12px">${rows||`<p class="small muted" style="margin:12px 4px">O prato está vazio. Junta alimentos e as gramas e vês logo as calorias e os macros.</p>`}
     <button class="dadd press" data-a="foodSearch">＋ <span>Adicionar alimento</span></button></div>
   ${d.items.length&&d.mode!=="livre"?`<button class="btn dark lt press" data-a="dadjust">✦ <span>Ajustar à minha meta</span></button>`:""}
   ${DISH_PREV?`<button class="btn dark lt press" data-a="dundo">Desfazer</button>`:""}
   ${E&&E.k==="r"?`<div class="stack" style="gap:6px"><span class="small" style="font-weight:700;margin:0 2px">Guardar a alteração</span>${aseg("rscope",[["sempre","Sempre que aparecer"],["dia",E.date===iso(today)?"Só hoje":"Só em "+editDayLabel(E.date)]],E.scope||"sempre","rscope")}<span class="tiny muted" style="margin:0 2px">${(E.scope||"sempre")==="sempre"?"A receita passa a aparecer assim no plano, nas calorias do dia e na lista de compras. Podes voltar ao original quando quiseres.":"Só muda neste dia. Nos outros dias a receita fica como estava."}</span></div><button class="btn dark press" data-a="dsave" ${d.items.length?"":"disabled"}>Guardar alterações</button><button class="btn ghost press" data-a="dcancel">Cancelar edição</button>`:E?`<button class="btn dark press" data-a="dsave" ${d.items.length?"":"disabled"}>Guardar alterações</button><button class="btn ghost press" data-a="dcancel">Cancelar edição</button><button class="btn ghost press" data-a="ddel" style="color:#b83a3a">${E.k==="p"?"Apagar prato":"Apagar dos meus pratos"}</button>`:`<button class="btn dark press" data-a="dsave" ${d.items.length?"":"disabled"}><span>Guardar em</span> <span>${d.meal}</span></button>
   ${d.items.length?`<button class="btn ghost press" data-a="dclear">Limpar prato</button>`:""}`}
   ${mine.length?`<h3 style="margin:8px 2px 0;font-size:17px">Os meus pratos</h3><div class="dcard" style="padding:4px 12px">${mine.map((p,i)=>`<div class="mprow"><button class="dfood press" data-a="dload:${i}"><span class="demo">${FG_EMO[p.items[0]?.gr]||"🍽️"}</span><span class="dn"><b>${esc(p.name)}</b><span class="tiny muted">${p.items.length} <span>alimentos</span></span></span><span class="dk num">${esc(p.k)} kcal</span></button><button class="xbtn press" style="width:32px;height:32px" data-a="mineEdit:${i}" aria-label="Editar prato">${I(IC.pencil,14,2.4)}</button></div>`).join("")}</div>`:""}
   ${FOOD_NOTE}</div>`);
}
function foodResults(){
  if(!FOODS)return `<div class="stack" style="gap:8px">${[1,2,3,4,5].map(()=>`<div class="sk" style="height:46px;border-radius:14px"></div>`).join("")}</div>`;
  if(!FOODS.length)return `<p class="small muted">Não foi possível carregar a tabela de alimentos. Verifica a ligação à internet e tenta de novo.</p>`;
  const words=nrm(FQ.trim()).split(/\s+/).filter(Boolean);
  let l=FOODS.filter(f=>(FGRP==="todos"||f.gr===FGRP)&&(!words.length||words.every(w=>nrm(f.n).includes(w))));
  if(words.length){const w0=words[0];l.sort((a,b)=>(nrm(b.n).startsWith(w0)-nrm(a.n).startsWith(w0))||a.n.length-b.n.length)}else l.sort((a,b)=>a.n.localeCompare(b.n,"pt"));
  const n=l.length;l=l.slice(0,60);
  if(!n)return `<p class="small muted" style="margin:8px 4px">Nenhum alimento encontrado.</p>`;
  return `<div class="tiny muted" style="margin:0 4px 6px"><span class="num">${n}</span> <span>alimentos</span>${n>60?` · <span>a mostrar os primeiros 60</span>`:""}</div><div class="dcard" style="padding:2px 12px">${l.map(f=>`<button class="dres press" data-a="fpick:${f.cod}"><span class="demo">${FG_EMO[f.gr]||"🍽️"}</span><b>${esc(f.n)}</b><span class="tiny muted num">${Math.round(f.k)} kcal / 100 g</span></button>`).join("")}</div>`;
}
function refreshFoodResults(){const el=document.getElementById("fres");if(el){el.innerHTML=foodResults();translateNode(el)}}
function sheetFoodSearch(){
  openSheet(`${sheetHead(dish().items.length?"Adicionar alimento":"Quanto tem?")}<div class="stack">
   <label class="dsearch">${I('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',18,2.2)}<input id="fq" type="search" aria-label="Pesquisar alimento" autocomplete="off" placeholder="Pesquisar alimento (ex.: salmão)" value="${esc(FQ)}"></label>
   <div class="chips chiprow" id="fgrps">${FGROUPS.map(g=>`<button class="chip press ${FGRP===g[0]?"sel":""}" style="white-space:nowrap" data-a="fgrp:${g[0]}" aria-pressed="${!!(FGRP===g[0])}">${g[2]} ${g[1]}</button>`).join("")}</div>
   <div id="fres">${foodResults()}</div>
   <button class="btn ghost press" data-a="dish">Ver o meu prato</button>
   ${FOOD_NOTE}</div>`);
  if(!FOODS)loadFoods().then(r=>{if(r===null)FOODS=[];refreshFoodResults();if(r===null)FOODS=null});
}
function foodNums(){
  const x=FCUR,q=x.g/100,k=x.k*q,t=targets(),pk=x.p*4*q,ck=x.c*4*q,fk=x.f*9*q,sum=pk+ck+fk||1;
  return `<div class="row between" style="align-items:baseline"><span class="dbig num">≈ ${Math.round(k)} kcal</span><span class="small muted num">${Math.round(k/t.kcal*100)} % <span>do teu dia</span></span></div>
   <div class="dbar"><i style="width:${pk/sum*100}%;background:${RING_COL.p}"></i><i style="width:${ck/sum*100}%;background:${RING_COL.c}"></i><i style="width:${fk/sum*100}%;background:${RING_COL.f}"></i></div>
   ${macBoxes(x.p*q,x.c*q,x.f*q)}<div class="tiny muted num" style="margin:2px 2px 0"><span>Fibra</span> ${fnum(x.fi*q)} g · ${Math.round(x.k)} kcal / 100 g</div>`;
}
function sheetFood(){
  const x=FCUR,edit=x.idx!=null;
  openSheet(`${sheetHead("")}<div class="stack">
   <div class="row" style="gap:12px"><span class="demo lg">${FG_EMO[x.gr]||"🍽️"}</span><div style="min-width:0"><h2 style="font-size:21px;line-height:1.2">${esc(x.n)}</h2><div class="small muted">${(FGROUPS.find(g=>g[0]===x.gr)||FGROUPS[14])[1]}</div></div></div>
   <div class="dcard"><div class="row between" style="margin:2px 0 10px"><button class="cbtn press" data-a="fstep:-10" aria-label="Menos 10 g">${I("<path d='M5 12h14'/>",20,2.6)}</button><div style="text-align:center"><input id="gIn" inputmode="numeric" value="${x.g}" aria-label="Gramas" class="bignum"><div class="muted small">g</div></div><button class="cbtn press" data-a="fstep:10" aria-label="Mais 10 g">${I("<path d='M12 5v14M5 12h14'/>",20,2.6)}</button></div>
    <div class="dquick">${[50,100,150,200].map(g=>`<button class="press ${x.g===g?"on":""}" data-a="fg:${g}">${g} g</button>`).join("")}</div>
    <div id="fnums">${foodNums()}</div></div>
   <button class="btn dark press" data-a="${edit?"fsave":"fadd"}">${edit?"Guardar":"Adicionar ao prato"}</button>
   ${edit?`<button class="btn ghost press" data-a="fdel" style="color:#b83a3a">Remover do prato</button>`:`<button class="btn ghost press" data-a="foodSearch">Voltar à pesquisa</button>`}
   ${FOOD_NOTE}</div>`);
}
function setFoodG(g){if(!FCUR)return;FCUR.g=Math.max(1,Math.min(2000,Math.round(g)||0));const i=document.getElementById("gIn");if(i&&document.activeElement!==i)i.value=FCUR.g;
  document.querySelectorAll(".dquick button").forEach(b=>b.classList.toggle("on",+b.dataset.a.split(":")[1]===FCUR.g));const n=document.getElementById("fnums");if(n){n.innerHTML=foodNums();translateNode(n)}}
function adjustDish(){
  const d=dish(),t=targets(),goal=dishGoal(d,t),T=dishTot(d.items);if(!d.items.length||!goal)return;
  DISH_PREV=d.items.map(x=>({cod:x.cod,g:x.g}));
  if(d.mode==="kcal"){if(!T.k)return;const f=goal/T.k;d.items.forEach(x=>x.g=Math.min(1000,r5(x.g*f)));DISH_MSG=f>=1?"Aumentámos as quantidades na mesma proporção para chegares à meta.":"Reduzimos as quantidades na mesma proporção para ficares na meta."}
  else{const need=goal-T.p;const best=d.items.filter(x=>x.p>=5).sort((a,b)=>b.p/(b.k||1)-a.p/(a.k||1))[0];
    if(!best){if(!T.p)return;const f=goal/T.p;d.items.forEach(x=>x.g=Math.min(1000,r5(x.g*f)));DISH_MSG="Ajustámos as quantidades na mesma proporção para chegares à proteína."}
    else{best.g=Math.min(1000,r5(best.g+need/(best.p/100)));DISH_MSG=`${need>=0?"Aumentámos":"Reduzimos"} ${best.n} para chegares à proteína sem mexer no resto.`}}
  if(DISH_PREV.every(p=>d.items.find(x=>x.cod===p.cod)?.g===p.g)){DISH_PREV=null;DISH_MSG="O prato já está na meta."}
}
function plateName(items){const n=items.slice().sort((a,b)=>b.k*b.g-a.k*a.g).map(x=>x.n.split(",")[0]);return n.slice(0,2).join(" + ")+(n.length>2?` +${n.length-2}`:"")}
function saveDish(){
  const d=dish();if(!d.items.length)return;const T=dishTot(d.items),day=iso(today);
  if(S.dEdit&&S.dEdit.k==="r"){const e=S.dEdit,v={items:d.items.map(x=>({...x})),k:Math.round(T.k),p:r1(T.p),c:r1(T.c),f:r1(T.f)};
    if(e.scope==="dia"){if(!S.recDay)S.recDay={};(S.recDay[e.date]=S.recDay[e.date]||{})[e.rid]=v}
    else{if(!S.myRec)S.myRec={};S.myRec[e.rid]=v;if(S.recDay&&S.recDay[e.date]){delete S.recDay[e.date][e.rid];if(!Object.keys(S.recDay[e.date]).length)delete S.recDay[e.date]}}
    const r=endEdit();save();afterEdit(r);softRender();haptic();toastMsg(e.scope==="dia"?(S.lang==="en"?"Changed for this day only":"Alterada só neste dia"):(S.lang==="en"?"Recipe saved as your version":"Receita guardada como a tua versão"));return}
  if(S.dEdit){const e=S.dEdit,items=d.items.map(x=>({...x})),name=plateName(items);
    if(e.k==="p"){const l=(S.plates[e.day]=(S.plates&&S.plates[e.day])||[]);let p=l.find(x=>x.id===e.id);if(!p){p={id:e.id};l.push(p)}Object.assign(p,{meal:d.meal,name,k:Math.round(T.k),p:r1(T.p),c:r1(T.c),f:r1(T.f),items});logPlate(p,e.day,true)}
    else{const m=S.myPlates||(S.myPlates=[]);const v={name,k:Math.round(T.k),items};if(m[e.idx])m[e.idx]=v;else m.unshift(v)}
    const r=endEdit();save();afterEdit(r);softRender();haptic();toastMsg(S.lang==="en"?"Plate updated":"Prato atualizado");return}
  const p={id:Date.now().toString(36),meal:d.meal,name:plateName(d.items),k:Math.round(T.k),p:r1(T.p),c:r1(T.c),f:r1(T.f),items:d.items.map(x=>({...x}))};
  if(!S.plates)S.plates={};(S.plates[day]=S.plates[day]||[]).push(p);logPlate(p,day,true);
  const sig=JSON.stringify(p.items.map(x=>[x.cod,x.g]));S.myPlates=[{name:p.name,k:p.k,items:p.items},...(S.myPlates||[]).filter(q=>JSON.stringify(q.items.map(x=>[x.cod,x.g]))!==sig)].slice(0,20);
  d.items=[];DISH_PREV=null;DISH_MSG="";save();closeSheet();softRender();haptic();toastMsg(S.lang==="en"?"Plate saved in "+(trStr(p.meal)||p.meal):"Prato guardado em "+p.meal);
}
function dishCard(){
  const pl=platesToday();
  return `<div class="glass card stack" style="gap:12px"><div class="row" style="gap:12px"><span class="pill" style="padding:8px;background:rgba(143,125,94,.14);color:#6b5a3e;border-color:transparent">${I(IC.bowl,16,2.2)}</span><span style="flex:1;min-width:0"><b>Construir prato</b><span class="small muted" style="display:block">Monta um prato à tua medida, com as calorias e os macros de cada alimento.</span></span></div>
   ${pl.length?`<div class="stack" style="gap:6px">${pl.map(p=>`<div class="row" style="gap:10px"><i class="mdot" style="background:${MEAL_COL[p.meal]};flex:none"></i><span style="flex:1;min-width:0" class="small"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(p.name)}</b><span class="muted">${esc(p.meal)}</span></span><span class="small num"><b>${esc(p.k)}</b> kcal</span><button class="xbtn press" style="width:30px;height:30px" data-a="plateEdit:${p.id}" aria-label="Editar prato">${I(IC.pencil,13,2.4)}</button><button class="xbtn press" style="width:30px;height:30px" data-a="plateDel:${p.id}" aria-label="Remover prato">${I(IC.x,13,2.4)}</button></div>`).join("")}</div>`:""}
   <div class="row" style="gap:10px"><button class="btn dark sm press" style="flex:1" data-a="dishOpen">O meu prato</button><button class="btn dark lt sm press" style="flex:1" data-a="foodSearch">Quanto tem?</button></div></div>`;
}
document.addEventListener("input",e=>{
  if(e.target.id==="fq"){FQ=e.target.value;refreshFoodResults()}
  else if(e.target.id==="gIn"){setFoodG(parseInt(e.target.value.replace(/\D/g,""),10)||0)}
});

function renderNutricao(){
  const t=targets(),cats=["Todas","Pequeno-almoço","Almoço","Lanche","Jantar","Ceia"];
  const allV=visibleRecipes(),hiddenN=RECIPES.length-allV.length;const list=allV.filter(x=>S.meal==="Todas"||x.r.meal===S.meal);
  const it=intake(),nEat=eatenToday().length+platesToday().length;
  return `<div class="screen top-safe enter">
   <div class="head"><span class="eyebrow">Para ${GOALS[S.profile.goal].short.toLowerCase()}</span><h1 class="large-title">Nutrição</h1></div>
   <div class="glass card stack kcalcard"><span class="eyebrow"><span>Meta diária</span> · <span class="num">${t.kcal} kcal</span></span>
     <div class="row" style="gap:14px;align-items:center">${kcalRings(t,it)}</div>
     ${mealSplit(t.kcal,it.kcal)}
     <span class="tiny muted">${nEat?"":"Toca em «Refeição OK» numa refeição · "}Estimativa pela fórmula de Mifflin-St Jeor · recomeça todos os dias</span></div>
   ${dishCard()}
   ${mplanCard()}
   ${shopCard()}
   ${histCard0()}
   <div class="chips chiprow">${cats.map(c=>`<button class="chip press ${S.meal===c?"sel":""}" style="white-space:nowrap" data-a="meal:${c}" aria-pressed="${!!(S.meal===c)}">${c}</button>`).join("")}</div>
   <div class="stack" style="gap:var(--gap-list)">${list.map(x=>mealItem(x.r,x.i,x.a)).join("")||'<p class="muted" style="text-align:center">Sem receitas nesta categoria.</p>'}</div>
   <p class="note">Valores aproximados por porção. Para um plano alimentar personalizado, fala com uma nutricionista.</p>
  </div>`;
}
function chartExample(mode){
  const first=S.weights[0]||{kg:curWeight(),date:iso(today)};const v0=mode==="peso"?first.kg:bmi(first.kg),tgt=mode==="peso"?S.profile.target:bmi(S.profile.target);
  const W=320,H=170,L=34,R=10,T=14,B=26,n=7;const dv=mode==="peso"?-2.1:-.8;const vals=Array.from({length:n},(_,i)=>v0+dv*Math.pow(i/(n-1),.9)+(i%2?.12:0)*(mode==="peso"?1:.35));
  const lo=Math.floor(Math.min(...vals,tgt)-1),hi=Math.ceil(Math.max(...vals,tgt)+.6);const y=v=>T+(H-T-B)*(1-(v-lo)/(hi-lo)),x=i=>L+(W-L-R)*i/(n-1);
  const step=(hi-lo)>6?2:1;let grid="";for(let v=lo;v<=hi;v+=step)grid+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="rgba(29,26,31,.07)"/><text x="${L-8}" y="${y(v)+4}" text-anchor="end" font-size="12" fill="#6c6670">${v}</text>`;
  const path=vals.map((v,i)=>`${i?"L":"M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");
  return `<div class="chart-ex"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${grid}<line x1="${L}" x2="${W-R}" y1="${y(tgt)}" y2="${y(tgt)}" stroke="#8f7d5e" stroke-width="1.6" stroke-dasharray="5 5"/>
   <path d="${path}L${x(n-1)},${H-B}L${x(0)},${H-B}Z" fill="#c2a273" opacity=".25"/><path d="${path}" fill="none" stroke="#8f7d5e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${vals.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="#fff" stroke="#8f7d5e" stroke-width="2"/>`).join("")}</svg>
   <div class="chart-ex-msg"><b>A tua evolução aparece aqui</b><span class="small muted">a partir do 2.º registo de peso</span></div></div>
   <span class="tiny muted" style="text-align:center;display:block">${S.lang==="en"?`Illustrative example · 1st weigh-in: ${kg(first.kg)} kg on ${fmtDay(first.date)}`:`Exemplo ilustrativo · 1.º registo: ${kg(first.kg)} kg a ${fmtDay(first.date)}`}</span>`;
}
const MESL={pt:["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"],en:["January","February","March","April","May","June","July","August","September","October","November","December"]};
function regBounds(){const t=new Date(today),f=S.weights.length?new Date(S.weights[0].date+"T12:00"):t;return {min:f.getFullYear()*12+f.getMonth(),max:t.getFullYear()*12+t.getMonth()}}
function regCal(){
  const en=S.lang==="en",bd=regBounds(),up=S.profile.goal==="massa";let cur=Number.isInteger(S.regM)?S.regM:bd.max;cur=Math.max(bd.min,Math.min(bd.max,cur));
  const y=Math.floor(cur/12),mo=cur%12,first=new Date(y,mo,1),n=new Date(y,mo+1,0).getDate(),off=(first.getDay()+6)%7,td=iso(today);
  const W=S.weights,map={};W.forEach((x,i)=>{map[x.date]=i});
  let cells="";for(let i=0;i<off;i++)cells+="<div></div>";
  for(let d=1;d<=n;d++){const k=iso(new Date(y,mo,d)),i=map[k],x=i!=null?W[i]:null,pv=i>0?W[i-1]:null,df=x&&pv?Math.round((x.kg-pv.kg)*10)/10:0;
    const cls=x?(df===0?"eq":(df>0)===up?"dn":"up"):"";cells+=`<div class="rc ${cls}${k===td?" td":""}"${x?` aria-label="${d} ${MES[mo]}: ${kg(x.kg)} kg"`:""}><span>${d}</span>${x?`<b class="num">${kg(x.kg)}</b>`:""}</div>`}
  const mw=W.filter(x=>{const d=new Date(x.date+"T12:00");return d.getFullYear()===y&&d.getMonth()===mo});
  const prevM=W.filter(x=>x.date<iso(first)),base=prevM.length?prevM[prevM.length-1].kg:(mw[0]?.kg??0),dm=mw.length?Math.round((mw[mw.length-1].kg-base)*10)/10:0;
  const col=dm===0?"var(--ink-2)":(dm>0)===up?"#1f8a3e":"#c63a62";
  const wd=en?["M","T","W","T","F","S","S"]:["S","T","Q","Q","S","S","D"];
  return `<div class="glass card stack regcal" style="gap:12px"><div class="row between"><button class="cbtn press rcnav" data-a="regM:-1" aria-label="${en?"Previous month":"Mês anterior"}" ${cur<=bd.min?"disabled":""}>‹</button><b style="font-size:17px">${(en?MESL.en:MESL.pt)[mo].replace(/^./,c=>c.toUpperCase())} ${y}</b><button class="cbtn press rcnav" data-a="regM:1" aria-label="${en?"Next month":"Mês seguinte"}" ${cur>=bd.max?"disabled":""}>›</button></div>
   <div class="rcgrid">${wd.map(l=>`<span class="tiny muted" style="font-weight:700">${l}</span>`).join("")}${cells}</div>
   <div class="row between small" style="padding-top:8px;border-top:1px solid var(--hair)"><span class="muted">${mw.length} ${mw.length===1?(en?"entry":"registo"):(en?"entries":"registos")} ${en?"this month":"este mês"}</span>${mw.length?`<b class="num" style="color:${col}">${dm>0?"+":""}${kg(dm)} kg</b>`:""}</div>
   <div class="row tiny muted" style="gap:14px"><span><i class="rcl dn"></i> ${up?(en?"went up":"subiu"):(en?"went down":"desceu")}</span><span><i class="rcl up"></i> ${up?(en?"went down":"desceu"):(en?"went up":"subiu")}</span><span><i class="rcl eq"></i> ${en?"same":"igual"}</span></div></div>`}
function chartSVG(){
  const mode=S.chartMode,pts=S.weights.map(w=>({d:new Date(w.date+"T12:00"),v:mode==="peso"?w.kg:bmi(w.kg)}));
  if(pts.length<2)return chartExample(mode);
  const tgt=mode==="peso"?S.profile.target:bmi(S.profile.target);
  const vals=pts.map(p=>p.v).concat([tgt]);let lo=Math.floor(Math.min(...vals)-.6),hi=Math.ceil(Math.max(...vals)+.6);
  const W=320,H=170,L=34,R=10,T=12,B=26;const x=i=>L+(W-L-R)*i/(pts.length-1),y=v=>T+(H-T-B)*(1-(v-lo)/(hi-lo));
  const step=(hi-lo)>6?2:1;let grid="";for(let v=lo;v<=hi;v+=step){grid+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="rgba(29,26,31,.07)"/><text x="${L-8}" y="${y(v)+4}" text-anchor="end" font-size="12" fill="#6c6670">${v}</text>`}
  const path=pts.map((p,i)=>`${i?"L":"M"}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join("");
  const area=path+`L${x(pts.length-1)},${H-B}L${x(0)},${H-B}Z`;
  const nL=Math.min(pts.length,5),li=[...new Set(Array.from({length:nL},(_,j)=>Math.round(j*(pts.length-1)/(nL-1))))];const labels=li.map((i,j)=>`<text x="${x(i)}" y="${H-8}" text-anchor="${j===0?"start":j===li.length-1?"end":"middle"}" font-size="12" fill="#6c6670">${pts[i].d.getDate()} ${MES[pts[i].d.getMonth()]}</text>`).join("");
  const last=pts[pts.length-1],yt=y(tgt),yf=y(pts[0].v),yl=y(last.v);
  // o rótulo do objetivo fica à esquerda, do lado da linha onde não há dados; o valor atual fica do lado oposto à linha do objetivo
  const gy=Math.min(H-B-4,Math.max(T+9,yf<yt?yt+14:yt-6));
  const ly=yl<=yt?Math.max(T+10,yl-11):(yl+19>H-B-2?yl-11:yl+19);
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolução semanal do ${mode==="peso"?"peso":"IMC"}"><defs><linearGradient id="ag" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#c2a273" stop-opacity=".35"/><stop offset="1" stop-color="#c2a273" stop-opacity="0"/></linearGradient></defs>${grid}
   <line x1="${L}" x2="${W-R}" y1="${y(tgt)}" y2="${y(tgt)}" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="5 5"/><text x="${L+6}" y="${gy}" text-anchor="start" font-size="12" font-weight="700" fill="#8f7d5e">Objetivo ${mode==="peso"?Math.round(tgt)+" kg":kg(tgt)}</text>
   <path d="${area}" fill="url(#ag)"/><path class="ln" d="${path}" fill="none" stroke="#8f7d5e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" pathLength="1000"/>
   ${pts.map((p,i)=>`<circle cx="${x(i)}" cy="${y(p.v)}" r="${i===pts.length-1?5.5:3}" fill="${i===pts.length-1?"#8f7d5e":"#fff"}" stroke="#8f7d5e" stroke-width="2"/>`).join("")}
   <text x="${x(pts.length-1)-8}" y="${ly}" text-anchor="end" font-size="12" font-weight="800" fill="#1d1a1f">${kg(last.v)}</text>${labels}</svg>`;
}
function renderProgresso(){
  const p=S.profile,w=curWeight(),first=S.weights[0]?.kg??w,b=bmi(w),cat=bmiCat(b);
  const pos=Math.max(2,Math.min(98,(b-15)/(40-15)*100));
  const hm=Math.pow(p.height/100,2);
  const left=w-p.target;
  const hasEx=false;
  return `<div class="screen top-safe enter">
   <div class="head row between" style="align-items:flex-end"><div><span class="eyebrow">Semana a semana</span><h1 class="large-title">Progresso</h1></div><button class="btn sm press" data-a="logw">${I(IC.plus,16,2.6)} Peso</button></div>
   <div class="glass card stack chart"><div class="row between"><div class="seg" style="width:170px">${[["peso","Peso"],["imc","IMC"]].map(([k,t])=>`<button class="${S.chartMode===k?"sel":""}" data-a="chart:${k}" aria-pressed="${!!(S.chartMode===k)}">${t}</button>`).join("")}</div>${hasEx?`<span class="pill">Dados de exemplo</span>`:""}</div>${chartSVG()}</div>
   <div class="grid2">
    <div class="tile glass"><span class="muted small">Início</span><span class="big num">${kg(first)}<span class="muted" style="font-size:14px;font-weight:600"> kg</span></span></div>
    <div class="tile glass"><span class="muted small">Atual</span><span class="big num">${kg(w)}<span class="muted" style="font-size:14px;font-weight:600"> kg</span></span><span class="tiny" style="font-weight:700;color:${!weightSince()?"var(--ink-2)":(p.goal==="massa"?w-first>=0:w-first<=0)?"#1f8a3e":"#c63a62"}">${weightSince()?`${w-first>0?"+":""}${kg(w-first)} kg`:fmtDay(S.weights[S.weights.length-1]?.date||iso(today))}</span></div>
    <div class="tile glass"><span class="muted small">Objetivo</span><span class="big num">${p.target}<span class="muted" style="font-size:14px;font-weight:600"> kg</span></span></div>
    <div class="tile glass"><span class="muted small">${left>0?"Faltam":"Para ganhar"}</span><span class="big num">${kg(Math.abs(left))}<span class="muted" style="font-size:14px;font-weight:600"> kg</span></span><span class="tiny muted">até ao objetivo</span></div>
   </div>
   <div class="glass card"><div class="row between"><div><span class="muted small">Índice de massa corporal</span><div class="row" style="gap:10px;align-items:baseline"><span class="big num" style="font-size:30px;font-weight:800">${kg(b)}</span><b style="color:${cat[1]}">${cat[0]}</b></div></div></div>
     <div class="gauge"><i style="left:${pos}%"></i></div><div class="row between tiny muted num"><span>15</span><span>${dec(18.5)}</span><span>25</span><span>30</span><span>40</span></div>
     <p class="small muted" style="margin:10px 0 0">Para ${p.height} cm, o intervalo de peso saudável é <b class="num" style="color:var(--ink)">${kg(18.5*hm)} – ${kg(24.9*hm)} kg</b>. O IMC é uma referência geral e não mede músculo nem gordura.</p></div>
   <h2 class="title2 sec sechead">Registos</h2>
   ${regCal()}
   ${hasEx?`<button class="btn ghost" data-a="clearEx">Apagar dados de exemplo</button>`:""}
  </div>`;
}

/* ---------- segmentos animados ---------- */
const SEGPOS={};
function aseg(id,items,sel,act){return `<div class="seg sm aseg" data-seg="${id}"><i class="segind" aria-hidden="true"></i>${items.map(([k,l])=>`<button class="${sel===k?"sel":""}" data-a="${act}:${k}" aria-pressed="${sel===k}">${l}</button>`).join("")}</div>`}
function animSegs(root){(root||document).querySelectorAll(".aseg").forEach(sg=>{const ind=sg.querySelector(".segind"),b=sg.querySelector("button.sel");if(!ind)return;if(!b){ind.style.opacity=0;return}ind.style.opacity=1;const id=sg.dataset.seg,to={x:b.offsetLeft,w:b.offsetWidth},from=SEGPOS[id];SEGPOS[id]=to;const p=from||to;ind.style.transition="none";ind.style.width=p.w+"px";ind.style.transform=`translateX(${p.x}px)`;if(from&&(from.x!==to.x||from.w!==to.w)){void ind.offsetWidth;ind.style.transition="";ind.style.width=to.w+"px";ind.style.transform=`translateX(${to.x}px)`;b.classList.add("segpop")}})}
/* ---------- aviso para te pesares (dentro da app) ---------- */
let WEIGH_BANNER_DONE=false;
function weighBanner(){
  if(S.screen!=="app"||!weighDue()||S.weighBannerDay===iso(today)||document.getElementById("inappn"))return;
  S.weighBannerDay=iso(today);save(true);
  const host=document.getElementById("view").parentElement;const el=document.createElement("div");el.id="inappn";el.className="inappn";el.setAttribute("role","alert");
  el.innerHTML=`<span class="pill acc" style="padding:9px;flex:none">${I(IC.scale,18,2.2)}</span><span style="flex:1;min-width:0"><b style="display:block">Hora de te pesares</b><span class="small muted">Estás a meio da semana de treino. Regista o peso desta semana.</span><span class="row" style="gap:8px;margin-top:10px"><button class="btn sm press" data-a="weighNow">Registar peso</button><button class="btn sm light press" data-a="weighLater">Agora não</button></span></span>`;
  host.appendChild(el);translateNode(el);haptic();requestAnimationFrame(()=>el.classList.add("show"));
}
function hideWeighBanner(){const el=document.getElementById("inappn");if(!el)return;el.classList.remove("show");setTimeout(()=>el.remove(),400)}

/* ---------- apagar dados ---------- */
let RESET_BUSY=false,RESET_ERR="";
function sheetReset(step){
  const A=S.account&&BACKEND&&uid;
  if(step==="all"){openSheet(`${sheetHead("Apagar a conta")}<div class="stack"><p style="margin:0">Vais apagar a tua conta e <b>todos os dados guardados nela</b>: perfil, pesos, treinos feitos, refeições, pratos e favoritos, em todos os dispositivos.</p><p class="small muted" style="margin:0">Esta ação não pode ser desfeita. A subscrição, se tiveres uma, é gerida à parte na loja onde a ativaste.</p>${RESET_ERR?`<div class="authmsg err" role="alert">${esc(RESET_ERR)}</div>`:""}
    <button class="btn press" style="background:#c63a62;box-shadow:none" data-a="resetAll" ${RESET_BUSY?"disabled":""}>${RESET_BUSY?"A apagar…":"Sim, apagar a conta"}</button><button class="btn ghost press" data-a="resetAsk">Voltar</button></div>`);return}
  if(!A){openSheet(`${sheetHead("Apagar todos os dados")}<div class="stack"><p style="margin:0">Vais apagar o teu plano, pesos, treinos, refeições, pratos e favoritos <b>deste telemóvel</b> e voltar ao início.</p><p class="small muted" style="margin:0">Não tens conta, por isso estes dados não estão guardados em mais nenhum sítio. Esta ação não pode ser desfeita.</p>
    <button class="btn press" style="background:#c63a62;box-shadow:none" data-a="resetLocal">Sim, apagar tudo</button><button class="btn ghost press" data-a="closeSheet">Cancelar</button></div>`);return}
  openSheet(`${sheetHead("Apagar dados")}<div class="stack"><p class="small muted" style="margin:0 2px">Escolhe o que queres apagar.</p>
   <button class="glass card press" style="text-align:left;width:100%" data-a="resetLocal"><b style="display:block">Apagar só deste telemóvel</b><span class="small muted">Termina a sessão e limpa os dados aqui. Continuam na tua conta e voltam quando entrares outra vez.</span></button>
   <button class="glass card press" style="text-align:left;width:100%" data-a="resetAllAsk"><b style="display:block;color:#c63a62">Apagar a conta e todos os dados</b><span class="small muted">Apaga a conta e tudo o que está guardado nela, em todos os dispositivos. Não pode ser desfeito.</span></button>
   <button class="btn ghost press" data-a="closeSheet">Cancelar</button></div>`);
}
function wipeLocal(){const lang=S.lang;try{localStorage.removeItem("nevufit");localStorage.removeItem("brisa-fit");localStorage.removeItem("nuvifit")}catch(e){}
  try{navigator.serviceWorker&&navigator.serviceWorker.ready.then(r=>r.pushManager.getSubscription()).then(x=>x&&x.unsubscribe()).catch(()=>{})}catch(e){}
  S=structuredClone(DEF);S.lang=lang;AUTH.stage="";AUTH.msg="";AUTH.email="";applyLang();applyTheme();save(true);closeSheet();render();document.querySelector("#view .screen")?.scrollTo(0,0)}
async function resetLocal(){if(BACKEND&&uid){uid=null;try{await sb.auth.signOut({scope:"local"})}catch(e){}}wipeLocal()}
async function resetAll(){
  if(RESET_BUSY)return;RESET_BUSY=true;RESET_ERR="";sheetReset("all");
  try{const {data,error}=await sb.functions.invoke("delete-account",{method:"POST"});if(error||!data||!data.ok)throw error||new Error("fail");
    uid=null;try{await sb.auth.signOut({scope:"local"})}catch(e){}RESET_BUSY=false;wipeLocal();toastMsg(S.lang==="en"?"Your account and data were deleted":"A tua conta e os teus dados foram apagados")}
  catch(e){RESET_BUSY=false;RESET_ERR="Não foi possível apagar a conta. Verifica a ligação à internet e tenta outra vez.";sheetReset("all")}
}
function renderPerfil(){
  const p=S.profile,g=GOALS[p.goal],A=S.account;
  const ini=(p.name||"Tu").trim().slice(0,2).toUpperCase();
  const row=(lbl,val,act)=>`<button class="listrow press" style="width:100%;text-align:left" data-a="${act}"><span>${lbl}</span><span class="row" style="gap:6px"><b>${val}</b><span class="chev">${I(IC.chev,15,2.2)}</span></span></button>`;
  const since=A?(()=>{const d=new Date(A.since+"T12:00");return d.getDate()+" "+MES[d.getMonth()]+" "+d.getFullYear()})():"";
  return `<div class="screen top-safe enter">
   <div class="head row between" style="align-items:center"><h1 class="large-title">Perfil</h1>${flags()}</div>
   <div class="glass card stack" style="gap:14px"><div class="row" style="gap:14px"><span class="avatar" style="background:${g.grad};color:var(--hero-ink,#fff)">${esc(ini)}</span><div style="flex:1;min-width:0"><b style="font-size:19px;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(p.name||"Sem nome")}</b>${A?`<span class="pill acc" style="margin-top:6px;max-width:100%;display:inline-flex;overflow:hidden"><span style="flex:none">${I(IC.check,12,2.6)}</span><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${A.email?esc(A.email):"Conta "+esc(A.method)}</span></span>`:`<div class="small muted">Sem conta</div>`}</div><button class="xbtn press editbtn" data-a="editProfile" aria-label="Editar perfil">${I(IC.pencil,17,2.2)}</button></div>
    <button class="pfstats press" data-a="edit:5" aria-label="Editar idade, altura e peso objetivo"><div><span class="small muted">Idade</span><b class="num">${esc(p.age)}<small> anos</small></b></div><div><span class="small muted">Peso</span><b class="num">${kg(curWeight())}<small> kg</small></b></div><div><span class="small muted">Altura</span><b class="num">${p.height}<small> cm</small></b></div><div><span class="small muted">Objetivo</span><b class="num">${p.target}<small> kg</small></b></div></button>${A?`<div class="pfprefs"><b>As minhas escolhas e preferências</b><span class="small muted">Guardadas na tua conta desde ${since}. Toca numa opção para a alterar.</span></div>`:""}</div>
   ${A?"":`<div class="glass card stack" style="gap:12px"><div class="row" style="gap:12px;align-items:flex-start"><span class="pill rose" style="padding:8px">${I(IC.user,16,2.2)}</span><div><b>Ainda não tens conta</b><div class="small muted">Cria uma conta para guardares o plano, as escolhas e o progresso.</div></div></div><div class="row" style="gap:8px"><button class="btn sm press" style="flex:1" data-a="newAccount">Criar conta</button><button class="btn sm light press" style="flex:1" data-a="login">Já tenho conta</button></div></div>`}
   ${premiumCard()}
   ${A?"":`<h2 class="title2 sec sechead">Escolhas e preferências</h2>`}
   <span class="eyebrow grouplabel">Treino</span>
   <div class="glass" style="padding:2px 0">
    <div class="stack" style="gap:10px;padding:16px 18px 14px;border-bottom:1px solid var(--hair)"><span class="small muted">Objetivo</span>${aseg("goal",Object.entries(GOALS).map(([k,v])=>[k,v.short]),p.goal,"goal")}<span class="small muted">Ao mudar o objetivo, o plano de treino e as calorias são recalculados.</span></div>
    ${row("Nível",LEVELS[p.level],"edit:3")}
    ${row("Treinos por semana",p.days,"edit:4")}
    ${row("Duração",mins(p.minutes),"edit:4")}
    ${row("Local",p.place==="casa"?"Em casa":"No ginásio","edit:4")}
   </div>
   <span class="eyebrow grouplabel">Alimentação</span>
   <button class="glass card row press" style="gap:12px;text-align:left;width:100%" data-a="editExcl"><span style="flex:1;min-width:0"><b>Alergias e preferências</b><span class="small muted" style="display:block">${esc(exclSummary())}</span></span><span class="small" style="color:var(--accent-t);font-weight:700">Editar</span></button>
   ${shareCard()}
   ${adminCard()}
   <span class="eyebrow grouplabel">App</span>
   ${remindersCard()}
   ${themeCard()}
   ${A?`<button class="btn light press" data-a="logout">Terminar sessão</button>`:""}
   <button class="btn ghost" data-a="resetAsk" style="color:#c63a62">Apagar todos os dados</button>
  </div>`;
}
const CTHEMES=[["aveia","Aveia","#f7f3ec","#33291a","#75654a"],["teal","Carvão e marinho","#f1ebe3","#202d5f","#dba583"],["pink","Creme e tinta","#f3ece1","#1b1a20","#c42862"],["green","Verde-garrafa","#ebe5d7","#123d2c","#c4331f"],["sand","Areia e terracota","#efe2cd","#a84e30","#2450c8"],["indigo","Índigo e celadon","#dbe8dc","#2a2868","#c39a1e"]];
function themeCard(){const cur=S.ctheme||"aveia";setTimeout(()=>{const c=document.querySelector(".thcar"),el=c&&c.querySelector(".thslide.sel");if(c&&el&&!c.dataset.done){c.dataset.done=1;c.scrollLeft=el.offsetLeft-c.offsetLeft-16}},0);return `<div class="glass card stack" style="gap:12px;padding-left:0;padding-right:0"><div style="padding:0 16px"><b>Tema de cores</b><span class="small muted" style="display:block">Desliza para veres como fica a app. Só as cores mudam. O Aveia é o tema principal.</span></div><div class="thcar">${CTHEMES.map(([id,n,bg,ink,ac])=>`<div class="thslide${cur===id?" sel":""}"><button class="thimg press" data-a="ctheme:${id}" aria-label="${esc(n)}"><img src="themes/th-${id}.webp" alt="" loading="lazy" width="568" height="595"></button><div class="row between" style="gap:8px;padding:0 4px"><span class="row" style="gap:8px;min-width:0"><span class="thsw" style="background:${bg}"><i style="background:${ink}"></i><i style="background:${ac}"></i></span><b class="small" style="line-height:1.2">${esc(n)}</b></span>${cur===id?`<span class="pill acc" style="flex:none">${I(IC.check,12,2.6)} Em uso</span>`:`<button class="btn sm press thgo" data-a="ctheme:${id}">Aplicar</button>`}</div></div>`).join("")}</div></div>`}
const TABS=[["hoje","Hoje",IC.home],["treinos","Treinos",IC.dumb],["nutricao","Nutrição",IC.bowl],["progresso","Progresso",IC.chart],["perfil","Perfil",IC.user]];

/* ---------- idioma ---------- */
/* ---------- exercícios novos (Free Exercise DB, domínio público) ---------- */
const EX_NEW={"afundo_atras": {"name": "Afundo atrás com halteres", "muscles": "Glúteos · Quadríceps", "type": "reps", "cues": ["Em pé, um haltere em cada mão, braços ao lado do corpo.", "Dá um passo largo para trás.", "Desce até os dois joelhos fazerem 90°.", "Empurra com o calcanhar da frente para voltar. Alterna as pernas."], "photo": true, "place": "casa", "grp": "pernas", "weights": true}, "bulgaro": {"name": "Agachamento búlgaro", "muscles": "Glúteos · Quadríceps", "type": "reps", "cues": ["Pé de trás apoiado numa cadeira ou banco.", "Halteres ao lado do corpo, tronco direito.", "Desce até a coxa da frente ficar paralela ao chão.", "Sobe com o calcanhar da frente. Faz um lado e troca."], "photo": true, "place": "casa", "grp": "pernas", "weights": true}, "sumo": {"name": "Agachamento sumo com haltere", "muscles": "Glúteos · Adutores", "type": "reps", "cues": ["Pés bem afastados, pontas para fora.", "Segura um haltere com as duas mãos entre as pernas.", "Desce a abrir os joelhos na direção dos pés.", "Sobe a apertar os glúteos."], "photo": true, "place": "casa", "grp": "pernas", "weights": true}, "salto_agach": {"name": "Agachamento com salto", "muscles": "Quadríceps · Glúteos", "type": "reps", "cues": ["Pés à largura dos ombros.", "Desce para um agachamento.", "Salta para cima com força.", "Aterra suave e desce logo para o próximo."], "photo": true, "place": "casa", "grp": "pernas"}, "ponte_1perna": {"name": "Ponte de glúteos a uma perna", "muscles": "Glúteos · Posteriores", "type": "reps", "cues": ["Deitada de costas, um pé no chão e a outra perna esticada.", "Eleva a anca empurrando com o calcanhar no chão.", "Anca nivelada, sem rodar.", "Desce devagar. Faz um lado e troca."], "photo": true, "place": "casa", "grp": "pernas"}, "pm_romeno_h": {"name": "Peso morto romeno com halteres", "muscles": "Posteriores · Glúteos", "type": "reps", "cues": ["Em pé, halteres à frente das coxas.", "Joelhos ligeiramente fletidos.", "Inclina o tronco à frente levando a anca para trás, costas direitas.", "Sobe a apertar os glúteos."], "photo": true, "place": "casa", "grp": "pernas", "weights": true}, "step_up": {"name": "Subida ao banco com halteres", "muscles": "Quadríceps · Glúteos", "type": "reps", "cues": ["Em frente a um banco ou degrau firme, halteres na mão.", "Sobe com um pé, apoiando-o todo.", "Estica a perna e sobe o corpo.", "Desce com controlo. Alterna as pernas."], "photo": true, "place": "casa", "grp": "pernas", "weights": true}, "gemeos": {"name": "Elevação de gémeos", "muscles": "Gémeos", "type": "reps", "cues": ["Em pé, halteres ao lado do corpo.", "Sobe na ponta dos pés o mais alto possível.", "Segura 1 segundo em cima.", "Desce devagar."], "photo": true, "place": "casa", "grp": "pernas", "weights": true}, "monster_walk": {"name": "Passada lateral com elástico", "muscles": "Glúteos · Anca", "type": "reps", "cues": ["Elástico à volta das pernas, acima dos joelhos.", "Fica em meio agachamento.", "Dá passos para o lado sem juntar os pés.", "Mantém o elástico sempre esticado. Conta cada passo."], "photo": true, "place": "casa", "grp": "pernas"}, "flexao_incl": {"name": "Flexão inclinada", "muscles": "Peito · Tríceps", "type": "reps", "cues": ["Mãos apoiadas num banco ou sofá, à largura dos ombros.", "Corpo em linha reta.", "Desce o peito até ao apoio.", "Empurra para voltar."], "photo": true, "place": "casa", "grp": "superior"}, "remada_1braco": {"name": "Remada unilateral com haltere", "muscles": "Costas · Bíceps", "type": "reps", "cues": ["Mão e joelho apoiados num banco, costas direitas.", "Haltere na outra mão, braço esticado.", "Puxa o haltere em direção à anca.", "Desce devagar. Faz um lado e troca."], "photo": true, "place": "casa", "grp": "superior", "weights": true}, "press_ombros": {"name": "Press de ombros com halteres", "muscles": "Ombros · Tríceps", "type": "reps", "cues": ["Sentada ou em pé, halteres à altura dos ombros.", "Abdominais contraídos.", "Empurra os halteres para cima.", "Desce até à altura das orelhas."], "photo": true, "place": "casa", "grp": "superior", "weights": true}, "elev_frontal": {"name": "Elevação frontal", "muscles": "Ombros", "type": "reps", "cues": ["Em pé, halteres à frente das coxas.", "Braços quase esticados.", "Eleva os halteres à frente até à altura dos ombros.", "Desce em 2 segundos."], "photo": true, "place": "casa", "grp": "superior", "weights": true}, "aberturas_inv": {"name": "Aberturas invertidas", "muscles": "Ombros · Costas", "type": "reps", "cues": ["Tronco inclinado à frente, costas direitas.", "Halteres pendurados, cotovelos ligeiramente fletidos.", "Abre os braços para os lados até à altura dos ombros.", "Aperta as omoplatas e desce devagar."], "photo": true, "place": "casa", "grp": "superior", "weights": true}, "band_pull": {"name": "Afastamento com elástico", "muscles": "Ombros · Costas", "type": "reps", "cues": ["Elástico à frente do peito, braços esticados.", "Mãos à largura dos ombros.", "Afasta as mãos até o elástico tocar no peito.", "Volta devagar."], "photo": true, "place": "casa", "grp": "superior"}, "curl_biceps": {"name": "Curl de bíceps", "muscles": "Bíceps", "type": "reps", "cues": ["Em pé, halteres ao lado do corpo, palmas para a frente.", "Cotovelos junto ao corpo.", "Dobra os braços e sobe os halteres.", "Desce devagar até esticar."], "photo": true, "place": "casa", "grp": "superior", "weights": true}, "curl_martelo": {"name": "Curl martelo", "muscles": "Bíceps · Antebraços", "type": "reps", "cues": ["Halteres ao lado do corpo, palmas viradas uma para a outra.", "Cotovelos junto ao corpo.", "Sobe os halteres sem rodar os pulsos.", "Desce devagar."], "photo": true, "place": "casa", "grp": "superior", "weights": true}, "triceps_haltere": {"name": "Extensão de tríceps com haltere", "muscles": "Tríceps", "type": "reps", "cues": ["Segura um haltere com as duas mãos acima da cabeça.", "Cotovelos apontados para a frente, junto à cabeça.", "Desce o haltere atrás da cabeça.", "Estica os braços para subir."], "photo": true, "place": "casa", "grp": "superior", "weights": true}, "fundos_cadeira": {"name": "Fundos de tríceps na cadeira", "muscles": "Tríceps", "type": "reps", "cues": ["Mãos na beira de uma cadeira firme, dedos para a frente.", "Pernas fletidas, pés no chão.", "Desce o corpo dobrando os cotovelos para trás.", "Empurra para subir."], "photo": true, "place": "casa", "grp": "superior"}, "prancha_lateral": {"name": "Prancha lateral", "muscles": "Oblíquos · Core", "type": "time", "cues": ["Deitada de lado, antebraço no chão sob o ombro.", "Eleva a anca até o corpo ficar em linha.", "Não deixes a anca descer.", "Troca de lado a meio do tempo."], "photo": true, "place": "casa", "grp": "core"}, "dead_bug": {"name": "Dead bug", "muscles": "Abdominais", "type": "reps", "cues": ["Deitada de costas, braços para o teto, joelhos a 90°.", "Lombar colada ao chão.", "Estica um braço e a perna oposta.", "Volta e troca de lado."], "photo": true, "place": "casa", "grp": "core"}, "abd_invertido": {"name": "Abdominal invertido", "muscles": "Abdominais", "type": "reps", "cues": ["Deitada de costas, joelhos fletidos no ar.", "Braços ao lado do corpo.", "Leva os joelhos ao peito, tirando a anca do chão.", "Desce devagar."], "photo": true, "place": "casa", "grp": "core"}, "rotacao_russa": {"name": "Rotação russa", "muscles": "Oblíquos · Abdominais", "type": "reps", "cues": ["Sentada, joelhos fletidos, tronco inclinado para trás.", "Mãos juntas à frente do peito.", "Roda o tronco para um lado e para o outro.", "Conta um de cada lado como uma repetição."], "photo": true, "place": "casa", "grp": "core"}, "abd_bicicleta": {"name": "Abdominal bicicleta", "muscles": "Abdominais · Oblíquos", "type": "reps", "cues": ["Deitada, mãos atrás da cabeça.", "Leva um cotovelo ao joelho oposto.", "Estica a outra perna.", "Alterna de lado, sem puxar o pescoço."], "photo": true, "place": "casa", "grp": "core"}, "flutter": {"name": "Batimento de pernas", "muscles": "Abdominais · Anca", "type": "time", "cues": ["Deitada de costas, mãos por baixo da anca.", "Pernas esticadas, um pouco acima do chão.", "Sobe e desce as pernas alternadamente.", "Lombar sempre colada ao chão."], "photo": true, "place": "casa", "grp": "core"}, "skipping": {"name": "Skipping", "muscles": "Cardio · Pernas", "type": "time", "cues": ["Corre no lugar.", "Leva os joelhos à altura da anca.", "Braços acompanham o movimento.", "Aterra na ponta dos pés."], "photo": true, "place": "casa", "grp": "cardio"}, "calcanhares": {"name": "Calcanhares aos glúteos", "muscles": "Cardio · Pernas", "type": "time", "cues": ["Corre no lugar.", "Leva os calcanhares aos glúteos.", "Tronco direito.", "Ritmo constante."], "photo": true, "place": "casa", "grp": "cardio"}, "hip_thrust": {"name": "Hip thrust com barra", "muscles": "Glúteos", "type": "reps", "cues": ["Costas apoiadas num banco, barra sobre a anca com almofada.", "Pés no chão à largura da anca.", "Eleva a anca até o tronco ficar paralelo ao chão.", "Aperta os glúteos e desce devagar."], "photo": true, "place": "gin", "grp": "pernas"}, "goblet": {"name": "Agachamento goblet", "muscles": "Quadríceps · Glúteos", "type": "reps", "cues": ["Segura um kettlebell ou haltere junto ao peito.", "Pés à largura dos ombros.", "Desce com o peito aberto, cotovelos por dentro dos joelhos.", "Sobe a contrair os glúteos."], "photo": true, "place": "gin", "grp": "pernas"}, "leg_press": {"name": "Leg press", "muscles": "Quadríceps · Glúteos", "type": "reps", "cues": ["Costas e anca bem apoiadas no banco.", "Pés na plataforma à largura dos ombros.", "Desce até os joelhos fazerem cerca de 90°.", "Empurra sem bloquear os joelhos."], "photo": true, "place": "gin", "grp": "pernas"}, "ext_pernas": {"name": "Extensão de pernas", "muscles": "Quadríceps", "type": "reps", "cues": ["Sentada na máquina, rolo à frente dos tornozelos.", "Segura as pegas.", "Estica as pernas até ficarem direitas.", "Desce devagar."], "photo": true, "place": "gin", "grp": "pernas"}, "curl_femoral": {"name": "Curl femoral sentado", "muscles": "Posteriores", "type": "reps", "cues": ["Sentada, rolo atrás dos tornozelos.", "Coxas presas pela almofada.", "Dobra os joelhos puxando o rolo para baixo.", "Volta devagar."], "photo": true, "place": "gin", "grp": "pernas"}, "abducao": {"name": "Abdução de anca na máquina", "muscles": "Glúteos · Anca", "type": "reps", "cues": ["Sentada, almofadas do lado de fora dos joelhos.", "Costas apoiadas.", "Abre as pernas contra a resistência.", "Fecha devagar."], "photo": true, "place": "gin", "grp": "pernas"}, "aducao": {"name": "Adução de anca na máquina", "muscles": "Adutores", "type": "reps", "cues": ["Sentada, almofadas do lado de dentro dos joelhos.", "Costas apoiadas.", "Fecha as pernas contra a resistência.", "Abre devagar."], "photo": true, "place": "gin", "grp": "pernas"}, "coice_polia": {"name": "Coice na polia", "muscles": "Glúteos", "type": "reps", "cues": ["Tornozeleira presa na polia baixa.", "Segura a máquina, tronco ligeiramente inclinado.", "Leva a perna para trás e para cima.", "Volta devagar. Faz um lado e troca."], "photo": true, "place": "gin", "grp": "pernas"}, "pm_romeno_barra": {"name": "Peso morto romeno com barra", "muscles": "Posteriores · Glúteos", "type": "reps", "cues": ["Barra à frente das coxas, mãos à largura dos ombros.", "Joelhos ligeiramente fletidos.", "Leva a anca para trás e desce a barra junto às pernas.", "Sobe a apertar os glúteos, costas sempre direitas."], "photo": true, "place": "gin", "grp": "pernas"}, "swing": {"name": "Swing com kettlebell", "muscles": "Glúteos · Posteriores", "type": "reps", "cues": ["Pés afastados, kettlebell entre as pernas.", "Leva a anca atrás com as costas direitas.", "Projeta a anca à frente e balança o kettlebell até ao peito.", "Deixa-o descer entre as pernas e repete."], "photo": true, "place": "gin", "grp": "pernas"}, "puxada": {"name": "Puxada ao peito", "muscles": "Dorsais · Bíceps", "type": "reps", "cues": ["Sentada, coxas presas, barra com pega larga.", "Peito aberto, tronco ligeiramente para trás.", "Puxa a barra até ao peito.", "Sobe devagar até esticar os braços."], "photo": true, "place": "gin", "grp": "superior"}, "remada_polia": {"name": "Remada sentada na polia", "muscles": "Costas · Bíceps", "type": "reps", "cues": ["Sentada, pés apoiados, joelhos ligeiramente fletidos.", "Costas direitas.", "Puxa a pega até à barriga, cotovelos junto ao corpo.", "Aperta as omoplatas e volta devagar."], "photo": true, "place": "gin", "grp": "superior"}, "supino_h": {"name": "Supino com halteres", "muscles": "Peito · Tríceps", "type": "reps", "cues": ["Deitada num banco, halteres à altura do peito.", "Pés no chão.", "Empurra os halteres para cima.", "Desce devagar até à altura do peito."], "photo": true, "place": "gin", "grp": "superior", "weights": true}, "face_pull": {"name": "Face pull", "muscles": "Ombros · Costas", "type": "reps", "cues": ["Corda na polia à altura da cara.", "Puxa a corda em direção à cara.", "Abre as mãos e os cotovelos para os lados.", "Volta devagar."], "photo": true, "place": "gin", "grp": "superior"}, "triceps_polia": {"name": "Tríceps na polia com corda", "muscles": "Tríceps", "type": "reps", "cues": ["Corda na polia alta, cotovelos junto ao corpo.", "Empurra a corda para baixo até esticar os braços.", "Abre ligeiramente as mãos no fim.", "Sobe devagar sem mexer os cotovelos."], "photo": true, "place": "gin", "grp": "superior"}, "passadeira": {"name": "Caminhada na passadeira", "muscles": "Cardio", "type": "time", "cues": ["Começa devagar e aumenta a velocidade.", "Inclinação de 5 a 10% para mais intensidade.", "Não te agarres às barras.", "Passos curtos e ritmo constante."], "photo": true, "place": "gin", "grp": "cardio"}, "bicicleta": {"name": "Bicicleta estática", "muscles": "Cardio", "type": "time", "cues": ["Ajusta o selim à altura da anca.", "Joelho quase esticado no ponto mais baixo.", "Pedala a um ritmo constante.", "Aumenta a resistência para mais intensidade."], "photo": true, "place": "gin", "grp": "cardio"}, "eliptica": {"name": "Elíptica", "muscles": "Cardio", "type": "time", "cues": ["Pés bem apoiados nos pedais.", "Segura as pegas móveis.", "Empurra e puxa com braços e pernas ao mesmo tempo.", "Tronco direito, ritmo constante."], "photo": true, "place": "gin", "grp": "cardio"}};
Object.entries({"agachamento": "pernas", "afundo": "pernas", "ponte": "pernas", "coice": "pernas", "lateral": "pernas", "flexao": "superior", "remada": "superior", "elevacao": "superior", "prancha": "core", "abdominal": "core", "superman": "core", "polichinelos": "cardio", "escaladores": "cardio"}).forEach(([k,g])=>{if(EX[k]){EX[k].grp=g;EX[k].place="casa"}});
Object.assign(EX,EX_NEW);
const EX_PT=Object.fromEntries(Object.entries(EX).map(([k,v])=>[k,{name:v.name,muscles:v.muscles,cues:v.cues}]));
const GOALS_PT=Object.fromEntries(Object.entries(GOALS).map(([k,v])=>[k,{label:v.label,short:v.short,desc:v.desc}]));
const LEVELS_PT={...LEVELS},DAYNAMES_PT=Object.fromEntries(Object.entries(DAYS).map(([k,v])=>[k,v.map(d=>d[0])])),ZONES_PT=ROUTINE.ex.map(e=>e.zone);
const CAL_PT={MES:[...MES],DIA:[...DIA],DIAL:[...DIAL]};
Object.assign(EX_EN,{"afundo_atras": {"name": "Reverse lunge with dumbbells", "muscles": "Glutes · Quads", "cues": ["Stand tall, a dumbbell in each hand, arms by your sides.", "Take a long step back.", "Lower until both knees reach 90°.", "Push through the front heel to return. Alternate legs."]}, "bulgaro": {"name": "Bulgarian split squat", "muscles": "Glutes · Quads", "cues": ["Back foot resting on a chair or bench.", "Dumbbells by your sides, torso upright.", "Lower until your front thigh is parallel to the floor.", "Drive up through the front heel. Do one side, then switch."]}, "sumo": {"name": "Sumo squat with dumbbell", "muscles": "Glutes · Inner thighs", "cues": ["Feet wide apart, toes turned out.", "Hold one dumbbell with both hands between your legs.", "Lower, pushing your knees out over your toes.", "Squeeze your glutes as you stand up."]}, "salto_agach": {"name": "Jump squat", "muscles": "Quads · Glutes", "cues": ["Feet shoulder-width apart.", "Lower into a squat.", "Jump up explosively.", "Land softly and go straight into the next one."]}, "ponte_1perna": {"name": "Single-leg glute bridge", "muscles": "Glutes · Hamstrings", "cues": ["Lie on your back, one foot on the floor, other leg straight.", "Lift your hips, pushing through the heel on the floor.", "Keep your hips level, no twisting.", "Lower slowly. Do one side, then switch."]}, "pm_romeno_h": {"name": "Romanian deadlift with dumbbells", "muscles": "Hamstrings · Glutes", "cues": ["Stand tall, dumbbells in front of your thighs.", "Knees slightly bent.", "Hinge forward by pushing your hips back, back straight.", "Squeeze your glutes as you come up."]}, "step_up": {"name": "Step-up with dumbbells", "muscles": "Quads · Glutes", "cues": ["Face a sturdy bench or step, dumbbells in hand.", "Step up with one foot, placing it fully.", "Straighten the leg to lift your body.", "Step down with control. Alternate legs."]}, "gemeos": {"name": "Calf raise", "muscles": "Calves", "cues": ["Stand tall, dumbbells by your sides.", "Rise onto your toes as high as you can.", "Hold for 1 second at the top.", "Lower slowly."]}, "monster_walk": {"name": "Banded side walk", "muscles": "Glutes · Hips", "cues": ["Band around your legs, above the knees.", "Hold a half squat.", "Step sideways without bringing your feet together.", "Keep the band tight the whole time. Count each step."]}, "flexao_incl": {"name": "Incline push-up", "muscles": "Chest · Triceps", "cues": ["Hands on a bench or sofa, shoulder-width apart.", "Body in a straight line.", "Lower your chest to the edge.", "Push back up."]}, "remada_1braco": {"name": "One-arm dumbbell row", "muscles": "Back · Biceps", "cues": ["Hand and knee on a bench, back straight.", "Dumbbell in the other hand, arm straight.", "Pull the dumbbell towards your hip.", "Lower slowly. Do one side, then switch."]}, "press_ombros": {"name": "Dumbbell shoulder press", "muscles": "Shoulders · Triceps", "cues": ["Seated or standing, dumbbells at shoulder height.", "Brace your abs.", "Press the dumbbells overhead.", "Lower to ear height."]}, "elev_frontal": {"name": "Front raise", "muscles": "Shoulders", "cues": ["Stand tall, dumbbells in front of your thighs.", "Arms almost straight.", "Raise the dumbbells in front to shoulder height.", "Lower over 2 seconds."]}, "aberturas_inv": {"name": "Reverse fly", "muscles": "Shoulders · Upper back", "cues": ["Hinge forward, back straight.", "Dumbbells hanging, elbows slightly bent.", "Open your arms out to shoulder height.", "Squeeze your shoulder blades and lower slowly."]}, "band_pull": {"name": "Band pull-apart", "muscles": "Shoulders · Upper back", "cues": ["Band in front of your chest, arms straight.", "Hands shoulder-width apart.", "Pull your hands apart until the band touches your chest.", "Return slowly."]}, "curl_biceps": {"name": "Bicep curl", "muscles": "Biceps", "cues": ["Stand tall, dumbbells by your sides, palms forward.", "Elbows close to your body.", "Bend your arms to lift the dumbbells.", "Lower slowly until straight."]}, "curl_martelo": {"name": "Hammer curl", "muscles": "Biceps · Forearms", "cues": ["Dumbbells by your sides, palms facing each other.", "Elbows close to your body.", "Lift the dumbbells without turning your wrists.", "Lower slowly."]}, "triceps_haltere": {"name": "Overhead triceps extension", "muscles": "Triceps", "cues": ["Hold one dumbbell overhead with both hands.", "Elbows pointing forward, close to your head.", "Lower the dumbbell behind your head.", "Straighten your arms to lift it."]}, "fundos_cadeira": {"name": "Chair dips", "muscles": "Triceps", "cues": ["Hands on the edge of a sturdy chair, fingers forward.", "Knees bent, feet on the floor.", "Lower your body by bending your elbows back.", "Push back up."]}, "prancha_lateral": {"name": "Side plank", "muscles": "Obliques · Core", "cues": ["Lie on your side, forearm under your shoulder.", "Lift your hips until your body is in a line.", "Don't let your hips drop.", "Switch sides halfway through."]}, "dead_bug": {"name": "Dead bug", "muscles": "Abs", "cues": ["Lie on your back, arms to the ceiling, knees at 90°.", "Keep your lower back on the floor.", "Extend one arm and the opposite leg.", "Return and switch sides."]}, "abd_invertido": {"name": "Reverse crunch", "muscles": "Abs", "cues": ["Lie on your back, knees bent in the air.", "Arms by your sides.", "Bring your knees to your chest, lifting your hips.", "Lower slowly."]}, "rotacao_russa": {"name": "Russian twist", "muscles": "Obliques · Abs", "cues": ["Sit with knees bent, leaning back.", "Hands together in front of your chest.", "Rotate your torso side to side.", "Count one each side as one rep."]}, "abd_bicicleta": {"name": "Bicycle crunch", "muscles": "Abs · Obliques", "cues": ["Lie down, hands behind your head.", "Bring one elbow to the opposite knee.", "Extend the other leg.", "Alternate sides without pulling your neck."]}, "flutter": {"name": "Flutter kicks", "muscles": "Abs · Hips", "cues": ["Lie on your back, hands under your hips.", "Legs straight, just off the floor.", "Kick your legs up and down alternately.", "Keep your lower back on the floor."]}, "skipping": {"name": "High knees", "muscles": "Cardio · Legs", "cues": ["Run on the spot.", "Drive your knees up to hip height.", "Swing your arms with the movement.", "Land on the balls of your feet."]}, "calcanhares": {"name": "Butt kicks", "muscles": "Cardio · Legs", "cues": ["Run on the spot.", "Kick your heels up to your glutes.", "Keep your torso upright.", "Keep a steady pace."]}, "hip_thrust": {"name": "Barbell hip thrust", "muscles": "Glutes", "cues": ["Upper back on a bench, padded bar over your hips.", "Feet on the floor, hip-width apart.", "Lift your hips until your torso is parallel to the floor.", "Squeeze your glutes and lower slowly."]}, "goblet": {"name": "Goblet squat", "muscles": "Quads · Glutes", "cues": ["Hold a kettlebell or dumbbell at your chest.", "Feet shoulder-width apart.", "Lower with your chest up, elbows inside your knees.", "Squeeze your glutes as you stand."]}, "leg_press": {"name": "Leg press", "muscles": "Quads · Glutes", "cues": ["Back and hips flat against the seat.", "Feet on the platform, shoulder-width apart.", "Lower until your knees reach about 90°.", "Push up without locking your knees."]}, "ext_pernas": {"name": "Leg extension", "muscles": "Quads", "cues": ["Sit on the machine, pad in front of your ankles.", "Hold the handles.", "Straighten your legs fully.", "Lower slowly."]}, "curl_femoral": {"name": "Seated leg curl", "muscles": "Hamstrings", "cues": ["Sit down, pad behind your ankles.", "Thighs held by the top pad.", "Bend your knees to pull the pad down.", "Return slowly."]}, "abducao": {"name": "Hip abduction machine", "muscles": "Glutes · Hips", "cues": ["Sit down, pads on the outside of your knees.", "Back against the seat.", "Push your legs apart against the resistance.", "Close slowly."]}, "aducao": {"name": "Hip adduction machine", "muscles": "Inner thighs", "cues": ["Sit down, pads on the inside of your knees.", "Back against the seat.", "Squeeze your legs together against the resistance.", "Open slowly."]}, "coice_polia": {"name": "Cable kickback", "muscles": "Glutes", "cues": ["Ankle strap on the low cable.", "Hold the machine, lean forward slightly.", "Kick your leg back and up.", "Return slowly. Do one side, then switch."]}, "pm_romeno_barra": {"name": "Barbell Romanian deadlift", "muscles": "Hamstrings · Glutes", "cues": ["Bar in front of your thighs, hands shoulder-width.", "Knees slightly bent.", "Push your hips back and slide the bar down your legs.", "Squeeze your glutes to stand, back always straight."]}, "swing": {"name": "Kettlebell swing", "muscles": "Glutes · Hamstrings", "cues": ["Feet apart, kettlebell between your legs.", "Hinge your hips back, back straight.", "Drive your hips forward and swing the kettlebell to chest height.", "Let it swing back between your legs and repeat."]}, "puxada": {"name": "Lat pulldown", "muscles": "Lats · Biceps", "cues": ["Sit with thighs secured, wide grip on the bar.", "Chest up, lean back slightly.", "Pull the bar down to your chest.", "Return slowly until your arms are straight."]}, "remada_polia": {"name": "Seated cable row", "muscles": "Back · Biceps", "cues": ["Sit with feet braced, knees slightly bent.", "Back straight.", "Pull the handle to your stomach, elbows close.", "Squeeze your shoulder blades and return slowly."]}, "supino_h": {"name": "Dumbbell bench press", "muscles": "Chest · Triceps", "cues": ["Lie on a bench, dumbbells at chest height.", "Feet on the floor.", "Press the dumbbells up.", "Lower slowly to chest height."]}, "face_pull": {"name": "Face pull", "muscles": "Shoulders · Upper back", "cues": ["Rope on the cable at face height.", "Pull the rope towards your face.", "Spread your hands and elbows out to the sides.", "Return slowly."]}, "triceps_polia": {"name": "Rope triceps pushdown", "muscles": "Triceps", "cues": ["Rope on the high cable, elbows by your sides.", "Push the rope down until your arms are straight.", "Spread your hands slightly at the bottom.", "Return slowly without moving your elbows."]}, "passadeira": {"name": "Treadmill walk", "muscles": "Cardio", "cues": ["Start slowly and build up the speed.", "Set a 5–10% incline for more intensity.", "Don't hold on to the rails.", "Short steps, steady pace."]}, "bicicleta": {"name": "Stationary bike", "muscles": "Cardio", "cues": ["Set the seat at hip height.", "Knee almost straight at the bottom.", "Pedal at a steady pace.", "Add resistance for more intensity."]}, "eliptica": {"name": "Elliptical", "muscles": "Cardio", "cues": ["Feet flat on the pedals.", "Hold the moving handles.", "Push and pull with arms and legs together.", "Torso upright, steady pace."]}});
function applyLang(){
  const en=S.lang==="en";
  for(const k in EX)Object.assign(EX[k],en?EX_EN[k]:EX_PT[k]);
  for(const k in GOALS)Object.assign(GOALS[k],en?GOALS_EN[k]:GOALS_PT[k]);
  Object.assign(LEVELS,en?LEVELS_EN:LEVELS_PT);
  for(const g in DAYS)DAYS[g].forEach((d,i)=>{d[0]=(en?DAYNAMES_EN:DAYNAMES_PT)[g][i]});
  ROUTINE.ex.forEach((e,i)=>{e.zone=(en?ZONES_EN:ZONES_PT)[i]});
  ALLERGENS.forEach(a=>{a[1]=(en?ALLERGENS_EN:ALLERGENS_PT)[a[0]]});DISLIKES.forEach(a=>{a[1]=(en?DISLIKES_EN:DISLIKES_PT)[a[0]]});
  Object.assign(EXCL_LABEL,Object.fromEntries([...ALLERGENS,...DISLIKES]));
  const C=en?CAL_EN:CAL_PT;MES.splice(0,12,...C.MES);DIA.splice(0,7,...C.DIA);DIAL.splice(0,7,...C.DIAL);
  document.documentElement.lang=en?"en":"pt-PT";
}
const trKey=s=>s.replace(/\s+/g," ").trim();
function trStr(s){const k=trKey(s);if(!k)return null;if(DICT[k]!==undefined)return s.replace(k,DICT[k]);for(const [re,rep] of PATTERNS){if(re.test(k))return s.replace(k,k.replace(re,rep))}return null}
function translateNode(root){
  if(S.lang!=="en"||!root)return;
  if(root.nodeType===3){const r=trStr(root.nodeValue);if(r!==null&&r!==root.nodeValue)root.nodeValue=r;return}
  if(root.nodeType!==1)return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const list=[];while(w.nextNode())list.push(w.currentNode);
  list.forEach(n=>{const r=trStr(n.nodeValue);if(r!==null&&r!==n.nodeValue)n.nodeValue=r});
  [root,...root.querySelectorAll("[aria-label],[placeholder],[alt]")].forEach(el=>{for(const a of ["aria-label","placeholder","alt"]){const v=el.getAttribute&&el.getAttribute(a);if(v){const r=trStr(v);if(r!==null)el.setAttribute(a,r)}}});
}
new MutationObserver(ms=>{if(S.lang!=="en")return;for(const m of ms)m.addedNodes.forEach(translateNode)}).observe(document.getElementById("device"),{childList:true,subtree:true});
function flags(){return `<div class="flags glass" role="group" aria-label="Idioma"><button class="flag ${S.lang==="pt"?"on":""}" data-a="lang:pt" aria-label="Português" aria-pressed="${S.lang==="pt"}">PT</button><button class="flag ${S.lang==="en"?"on":""}" data-a="lang:en" aria-label="English" aria-pressed="${S.lang==="en"}">UK</button></div>`}
/* ---------- base de dados (Supabase) ---------- */
const CFG=window.NUVIFIT_CFG||null;
const BACKEND=!!(CFG&&window.supabase);
const sb=BACKEND?window.supabase.createClient(CFG.url,CFG.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}):null;
const AUTH={busy:false,msg:"",kind:"",email:"",resend:false};
function authMsg(){return AUTH.msg?`<div class="authmsg ${AUTH.kind}" role="status">${esc(AUTH.msg)}</div>`:""}
function setAuth(msg,kind,busy=false){AUTH.msg=msg;AUTH.kind=kind;AUTH.busy=busy;softRender()}
const ERRS={"Invalid login credentials":"Email ou palavra-passe incorretos.","Email not confirmed":"Ainda não confirmaste o teu email. Abre a mensagem que te enviámos.","User already registered":"Já existe uma conta com este email. Entra com ela.","Password should be at least 6 characters.":"A palavra-passe precisa de pelo menos 6 caracteres."};
const errMsg=e=>ERRS[e&&e.message]||(e&&/rate limit|security purposes/i.test(e.message)?"Demasiadas tentativas. Espera um pouco e tenta de novo.":"Não foi possível ligar ao servidor. Verifica a internet e tenta de novo.");
function toRow(){const p=S.profile;return {name:p.name||null,goal:p.goal,level:p.level,place:p.place,days:p.days,minutes:p.minutes,age:Math.round(p.age),height_cm:Math.round(p.height),start_weight_kg:p.weight,target_weight_kg:p.target,lang:S.lang,theme:S.theme,color_theme:S.ctheme||"aveia",shopping:S.shop||null,meal_plan:S.mplan||null,subscription:S.sub,billing_plan:["trial","active","paused"].includes(S.sub)?S.plan:null,trial_ends_on:S.sub==="trial"?S.trialEnd||null:null,sub_until:S.subUntil||null,pause_until:S.pauseUntil||null,sub_promo:S.subPromo||null,price_eur:S.subPrice||null,half_until:S.halfUntil||null,referral_code:S.refCode||null,referred_by:S.refBy||null,fav_exercises:S.favEx||[],use_favorites:S.useFav!==false,my_plates:S.myPlates||[],my_recipes:{v:S.myRec||{},d:S.recDay||{}}}}
let pushTimer=null,uid=null,pulling=false;
function schedulePush(){if(!BACKEND||!uid||pulling)return;clearTimeout(pushTimer);pushTimer=setTimeout(pushAll,900)}
async function pushAll(){
  if(!uid)return;
  try{
    {const {error}=await sb.from("profiles").update(toRow()).eq("id",uid);if(error)console.warn("profile sync",error)}
    const al=(S.profile.excl||[]).filter(k=>ALLERGENS.some(a=>a[0]===k)),dl=(S.profile.excl||[]).filter(k=>!ALLERGENS.some(a=>a[0]===k));
    await sb.from("food_preferences").update({allergies:al,dislikes:dl,likes:S.profile.likes||[],other_excluded:S.profile.other||[]}).eq("user_id",uid);
    const real=S.weights.filter(w=>!w.ex).map(w=>({user_id:uid,entry_date:w.date,weight_kg:w.kg}));
    if(real.length)await sb.from("weight_entries").upsert(real,{onConflict:"user_id,entry_date"});
  }catch(e){console.warn("sync",e)}
}
async function pullAll(){
  pulling=true;SYNCING=true;if(S.screen==="app")render();
  try{
    const lim60=new Date(today);lim60.setDate(lim60.getDate()-400);
    const [pr,fp,we,ws,ml,pl]=await Promise.all([sb.from("profiles").select("*").eq("id",uid).single(),sb.from("food_preferences").select("*").eq("user_id",uid).single(),sb.from("weight_entries").select("entry_date,weight_kg").eq("user_id",uid).order("entry_date"),sb.from("workout_sessions").select("session_date,plan_day,routine").eq("user_id",uid),sb.from("meal_logs").select("log_date,recipe_id").eq("user_id",uid),sb.from("plate_logs").select("*").eq("user_id",uid).gte("log_date",iso(lim60))]);
    const r=pr.data;
    if(r&&r.start_weight_kg!=null){
      Object.assign(S.profile,{name:r.name||S.profile.name,goal:r.goal,level:r.level,place:r.place,days:r.days,minutes:r.minutes,age:r.age??S.profile.age,height:r.height_cm??S.profile.height,weight:+r.start_weight_kg,target:+(r.target_weight_kg??S.profile.target)});
      S.lang=r.lang;if(r.color_theme)S.ctheme=r.color_theme;S.addons=r.addons&&typeof r.addons==="object"?r.addons:{};if(r.shopping&&Array.isArray(r.shopping.items))S.shop=r.shopping;if(r.meal_plan&&r.meal_plan.days)S.mplan=r.meal_plan;applyBilling(r);if(r.referral_code)S.refCode=r.referral_code;if(r.referred_by)S.refBy=r.referred_by;
      if(fp.data){S.profile.excl=[...fp.data.allergies,...fp.data.dislikes];S.profile.likes=fp.data.likes;S.profile.other=fp.data.other_excluded}
      if(we.data&&we.data.length)S.weights=we.data.map(w=>({date:w.entry_date,kg:+w.weight_kg}));
      if(ml&&ml.data&&ml.data.length){S.eaten={};ml.data.forEach(x=>{(S.eaten[x.log_date]=S.eaten[x.log_date]||[]).push(x.recipe_id)})}if(ws.data){S.done={};ws.data.filter(x=>x.routine==="plan").forEach(x=>{S.done[x.session_date]=x.plan_day})}
      let upFav=false;const lf=S.favEx||[],lm=S.myPlates||[];
      if(Array.isArray(r.fav_exercises)&&(r.fav_exercises.length||!lf.length)){S.favEx=r.fav_exercises.filter(id=>EX[id]);S.useFav=r.use_favorites!==false}else if(lf.length)upFav=true;
      if(Array.isArray(r.my_plates)&&(r.my_plates.length||!lm.length))S.myPlates=r.my_plates;else if(lm.length)upFav=true;
      {const mr=r.my_recipes&&typeof r.my_recipes==="object"?r.my_recipes:{},rv=mr.v&&typeof mr.v==="object"?mr.v:{},rd=mr.d&&typeof mr.d==="object"?mr.d:{};const loc=Object.keys(S.myRec||{}).length+Object.keys(S.recDay||{}).length;
       if(Object.keys(rv).length||Object.keys(rd).length||!loc){S.myRec=rv;S.recDay=rd;try{cleanState()}catch(e){}}else upFav=true}
      if(pl&&!pl.error){const rows=pl.data||[];if(rows.length){S.plates={};rows.forEach(x=>{(S.plates[x.log_date]=S.plates[x.log_date]||[]).push({id:x.id,meal:x.meal,name:x.name,k:x.kcal,p:+x.protein,c:+x.carbs,f:+x.fat,items:x.items||[]})})}else{for(const d in (S.plates||{}))S.plates[d].forEach(p=>logPlate(p,d,true))}}
      if(upFav)setTimeout(pushAll,0);
      if(S.screen==="ob"&&S.step!==10){S.screen="app";S.tab=S.tab||"hoje";if(!S.weights.length)seedWeights()}HAS_REMOTE=true;
      applyLang();applyTheme();
    }else{HAS_REMOTE=false;pulling=false;if(S.screen==="app"||S.step>=8){await pushAll();await uploadHistory(ws.data,pl&&!pl.error?pl.data:null)}}
  }catch(e){console.warn("pull",e)}
  pulling=false;SYNCING=false;save(true);render();
}
/* conta nova numa app já usada: envia também o histórico guardado no telemóvel (pratos registados, receitas comidas, treinos feitos),
   para não se perder ao entrar noutro telemóvel ou noutro endereço. Pratos e treinos só se a conta ainda não tiver nenhum. */
async function uploadHistory(haveW,haveP){
  if(!uid)return;
  try{
    const lim=new Date(today);lim.setDate(lim.getDate()-400);const from=iso(lim);
    const plates=[],meals=[],wos=[];
    if(!(haveP&&haveP.length))for(const d in (S.plates||{}))if(d>=from)(S.plates[d]||[]).forEach(p=>{if(p&&p.id)plates.push({user_id:uid,id:p.id,log_date:d,meal:p.meal||"Almoço",name:p.name||"Prato",kcal:Math.round(+p.k||0),protein:+p.p||0,carbs:+p.c||0,fat:+p.f||0,items:Array.isArray(p.items)?p.items:[]})});
    for(const d in (S.eaten||{}))(S.eaten[d]||[]).forEach(id=>{if(typeof id==="string")meals.push({user_id:uid,log_date:d,recipe_id:id})});
    if(!(haveW&&haveW.length))for(const d in (S.done||{}))wos.push({user_id:uid,session_date:d,plan_day:Number.isInteger(S.done[d])?S.done[d]:null,routine:"plan"});
    const up=async(tb,rows,opt)=>{for(let i=0;i<rows.length;i+=200){const ch=rows.slice(i,i+200);const {error}=opt?await sb.from(tb).upsert(ch,opt):await sb.from(tb).insert(ch);
      if(error){console.warn("upload",tb,error);for(const r of ch){try{opt?await sb.from(tb).upsert(r,opt):await sb.from(tb).insert(r)}catch(e){}}}}};
    await up("plate_logs",plates,{onConflict:"user_id,id"});
    await up("meal_logs",meals,{onConflict:"user_id,log_date,recipe_id"});
    await up("workout_sessions",wos,null);
  }catch(e){console.warn("upload",e)}
}
let HAS_REMOTE=false;
/* ---------- pagamentos (Stripe, através da função "billing" no Supabase) ---------- */
/* O servidor é a fonte da verdade: a app só mostra o que vem do perfil. */
function applyBilling(r){
  if(!r)return;
  if(r.subscription&&r.subscription!=="none")S.sub=r.subscription;
  else if(["trial","active","paused"].includes(S.sub))S.sub="free"; // estado antigo só deste telemóvel, sem pagamento
  if(r.billing_plan)S.plan=r.billing_plan;
  S.trialEnd=r.trial_ends_on||null;S.subUntil=r.sub_until||null;S.pauseUntil=r.pause_until||null;
  S.subPromo=r.sub_promo||null;S.subPrice=r.price_eur!=null?+r.price_eur:null;S.halfUntil=r.half_until||null;S.cancelAt=r.cancel_at||null;
}
async function billingCall(action,extra){
  const {data,error}=await sb.functions.invoke("billing",{method:"POST",body:Object.assign({action,lang:S.lang},extra||{})});
  if(error){let code="failed";try{const j=await error.context.json();if(j&&j.error)code=j.error}catch(e){}throw new Error(code)}
  return data;
}
function payErr(code){const en=S.lang==="en";return code==="already_subscribed"?(en?"You already have Premium":"Já tens o Premium"):code==="has_gift"?(en?"You already have Premium as a gift":"Já tens o Premium como oferta"):code==="portal_not_configured"||code==="not_configured"?(en?"Payments aren't available right now. Try again later.":"Os pagamentos não estão disponíveis agora. Tenta mais tarde."):code==="cannot_half"?(en?"This offer can only be used once, on the monthly plan":"Esta oferta só se usa uma vez, no plano mensal"):(en?"Something went wrong. Try again.":"Algo correu mal. Tenta de novo.")}
let PAY_BUSY=false;
async function startCheckout(plan){
  if(PAY_BUSY)return;PAY_BUSY=true;
  toastMsg(S.lang==="en"?"Opening secure payment…":"A abrir o pagamento seguro…");track("checkout_started",{plan});
  try{const d=await billingCall("checkout",{plan});if(d&&d.url){location.href=d.url;return}throw new Error("failed")}
  catch(e){toastMsg(payErr(e.message));if(e.message==="already_subscribed"||e.message==="has_gift"){await pullAll();render()}}
  finally{PAY_BUSY=false}
}
async function openPortal(){
  if(PAY_BUSY)return;PAY_BUSY=true;
  try{const d=await billingCall("portal");if(d&&d.url){location.href=d.url;return}throw new Error("failed")}
  catch(e){toastMsg(payErr(e.message))}finally{PAY_BUSY=false}
}
async function billingAct(action,extra,okMsg){
  if(PAY_BUSY)return;PAY_BUSY=true;closeSheet();toastMsg(S.lang==="en"?"One moment…":"Um momento…");
  try{const d=await billingCall(action,extra);applyBilling(d&&d.profile);save();render();toastMsg(okMsg())}
  catch(e){toastMsg(payErr(e.message))}finally{PAY_BUSY=false}
}
/* Volta do pagamento no Stripe: ?checkout=success|cancel */
let CHECKOUT_RET=null;
(function(){try{const u=new URL(location.href),c=u.searchParams.get("checkout");if(c){CHECKOUT_RET=c==="success"?"success":"cancel";u.searchParams.delete("checkout");history.replaceState(null,"",u.pathname+(u.search||"")+u.hash)}}catch(e){}})();
async function confirmCheckout(){
  const en=S.lang==="en";toastMsg(en?"Confirming your payment…":"A confirmar o pagamento…");
  for(let i=0;i<10;i++){ // o aviso do Stripe pode demorar uns segundos
    if(["trial","active"].includes(S.sub))break;
    await new Promise(r=>setTimeout(r,2000));await pullAll();
  }
  if(["trial","active"].includes(S.sub)){track("checkout_completed",{plan:S.plan,trial:S.sub==="trial"});S.screen="app";S.tab="hoje";save();render();toastMsg(S.sub==="trial"?(en?"Free trial active until ":"Teste grátis ativo até ")+dShort(S.trialEnd):(en?"Premium active":"Premium ativo"))}
  else toastMsg(en?"Payment received. Premium will appear in a moment.":"Pagamento recebido. O Premium aparece dentro de momentos.");
}
async function onSession(session){
  if(!session){uid=null;return}
  uid=session.user.id;
  try{window.Sentry&&Sentry.setUser({id:uid})}catch(e){}
  S.account={method:"Email",email:session.user.email,since:(session.user.created_at||"").slice(0,10)||iso(today)};
  await pullAll();
  if(CHECKOUT_RET){const c=CHECKOUT_RET;CHECKOUT_RET=null;if(c==="success")confirmCheckout();else toastMsg(S.lang==="en"?"Payment cancelled. Nothing was charged.":"Pagamento cancelado. Nada foi cobrado.")}
  logOpen();try{const {data}=await sb.rpc("is_admin");const v=data===true;if(v!==!!IS_ADMIN){IS_ADMIN=v;if(S.tab==="perfil")softRender()}}catch(e){}
}
if(BACKEND){
  sb.auth.getSession().then(({data})=>{if(data.session)onSession(data.session)});
  sb.auth.onAuthStateChange((ev,session)=>{if(ev==="SIGNED_IN"&&session&&session.user.id!==uid&&!AUTH.verifying)onSession(session);if(ev==="SIGNED_OUT"){uid=null;try{window.Sentry&&Sentry.setUser(null)}catch(e){}}});
}
function otpCells(v,focus){v=String(v||"").replace(/\D/g,"").slice(0,6);const a=Math.min(v.length,5);return `<div class="otpcells" aria-hidden="true">${[0,1,2,3,4,5].map(i=>`<span class="oc${v[i]?" f":""}${focus&&i===a&&!(v.length===6)?" on":""}${focus&&v.length===6&&i===5?" on":""}">${v[i]?v[i]:(focus&&i===a?'<i class="ocur"></i>':"")}</span>`).join("")}</div>`}
function otpSync(el){const v=el.value.replace(/\D/g,"").slice(0,6);if(el.value!==v)el.value=v;AUTH.code=v;const box=el.parentElement.querySelector(".otpcells");if(box)box.outerHTML=otpCells(v,document.activeElement===el)}
function otpOk(){return new Promise(res=>{const b=document.querySelector(".otpbox");if(!b)return res();b.classList.remove("bad");b.classList.add("ok");const el=document.getElementById("otp");if(el)el.blur();const k=document.createElement("span");k.className="otpok";k.innerHTML='<svg width="30" height="30" viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.2 4.2L19 7" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';b.appendChild(k);try{navigator.vibrate&&navigator.vibrate(18)}catch(e){}setTimeout(res,reduce?250:1250)})}
function otpBad(){const b=document.querySelector(".otpbox");if(!b)return;b.classList.remove("bad");void b.offsetWidth;b.classList.add("bad");try{navigator.vibrate&&navigator.vibrate([30,40,30])}catch(e){}}
function otpFill(txt){const el=document.getElementById("otp");if(!el)return false;const d=String(txt||"").replace(/\D/g,"");const m=d.match(/\d{6}/);const v=(m?m[0]:d).slice(0,6);if(!v)return false;el.value=v;el.dispatchEvent(new Event("input",{bubbles:true}));return true}
async function otpPaste(){let t="";try{t=await navigator.clipboard.readText()}catch(e){}if(!otpFill(t)){const el=document.getElementById("otp");if(el)el.focus();setAuth(S.lang==="en"?"Copy the code from the email first, then tap «Paste code».":"Copia primeiro o código do email e depois toca em «Colar código».","err")}}
document.addEventListener("paste",e=>{if(e.target&&e.target.id==="otp"){const t=(e.clipboardData||window.clipboardData)?.getData("text");if(t&&/\d/.test(t)){e.preventDefault();otpFill(t)}}});
const TIPS=["Não precisas de ser perfeita, só de continuar.", "Cada treino conta, mesmo os curtos.", "O teu corpo agradece cada gota de esforço.", "Hoje é um bom dia para te escolheres a ti.", "Pequenos passos todos os dias fazem grandes mudanças.", "A motivação começa-te, o hábito mantém-te.", "Não compares o teu capítulo 1 com o capítulo 20 de outra pessoa.", "És mais forte do que pensas.", "Descansar também faz parte do progresso.", "Come bem porque te respeitas, não porque te castigas.", "O melhor treino é aquele que fazes.", "Um dia mau não apaga uma semana boa.", "Cuida do teu corpo: é o único sítio onde vais viver sempre.", "A consistência vence a intensidade.", "Celebra o que o teu corpo consegue fazer, não só como ele parece.", "Começa onde estás, com o que tens.", "Vinte minutos hoje valem mais do que uma hora «amanhã».", "A tua única competição é a pessoa que eras ontem.", "Bebe água, respira fundo e segue em frente.", "Progresso, não perfeição.", "Quando custar, lembra-te porque começaste.", "Força não é só levantar peso, é não desistir de ti.", "Dorme bem: os resultados também se constroem a descansar.", "Sê gentil contigo. Estás a fazer o melhor que podes.", "A disciplina é lembrares-te do que queres.", "Hoje, faz algo de que a tua versão de amanhã se vá orgulhar.", "Um prato equilibrado é um gesto de carinho por ti.", "Não esperes pela segunda-feira. Começa agora.", "O suor de hoje é a confiança de amanhã.", "Acredita no processo e confia em ti."];
let TIP_I=null;
function tipText(){if(TIP_I===null){const d=new Date(),n=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5);TIP_I=(n*7+d.getFullYear())%TIPS.length}return TIPS[TIP_I]}
function tipNext(){let n=TIP_I;while(TIPS.length>1&&n===TIP_I)n=Math.floor(Math.random()*TIPS.length);TIP_I=n;const el=document.getElementById("tiptx");if(el){el.style.opacity=0;setTimeout(()=>{el.textContent=tipText();translateNode(el);el.style.transition="opacity .25s";el.style.opacity=1},150)}}
/* ---------- lista de compras e plano semanal de refeições (Premium) ---------- */
const SHOP_SEC=[["hort","Frutas e legumes"],["talho","Talho"],["peix","Peixaria"],["lat","Laticínios e ovos"],["pad","Padaria"],["merc","Mercearia"],["out","Outros"],["casa","Confirma se tens em casa"]];
/* [padrão, chave, nome, secção, tipo, gramas por unidade]  tipo: g · ml · un · q (sem quantidade) */
const SHOP_DB=[
 [/iogurte grego/,"iog_grego","Iogurte grego natural","lat","g"],[/iogurte de soja/,"iog_soja","Iogurte de soja","lat","g"],[/iogurte de coco/,"iog_coco","Iogurte de coco","lat","g"],[/iogurte/,"iogurte","Iogurte natural","lat","g"],
 [/leite magro/,"leite_magro","Leite magro","lat","ml"],[/bebida de amendoa/,"beb_amendoa","Bebida de amêndoa","merc","ml"],[/bebida de arroz/,"beb_arroz","Bebida de arroz","merc","ml"],[/bebida de soja/,"beb_soja","Bebida de soja","merc","ml"],[/leite/,"leite","Leite meio-gordo","lat","ml"],
 [/feta/,"feta","Queijo feta","lat","g"],[/parmesao/,"parmesao","Parmesão","lat","g"],[/queijo fresco batido/,"qbatido","Queijo fresco batido","lat","g"],[/queijo fresco/,"qfresco","Queijo fresco","lat","g"],
 [/clara/,"ovos","Ovos","lat","un"],[/\bovos?\b/,"ovos","Ovos","lat","un"],[/tofu/,"tofu","Tofu firme","lat","g"],
 [/farinha de aveia sem gluten/,"farinha_aveia_sg","Farinha de aveia sem glúten","merc","g"],[/farinha de aveia/,"farinha_aveia","Farinha de aveia","merc","g"],
 [/aveia (certificad|sem gluten)/,"aveia_sg","Flocos de aveia sem glúten","merc","g"],[/aveia/,"aveia","Flocos de aveia","merc","g"],
 [/granola/,"granola","Granola sem açúcar","merc","g"],[/flocos de quinoa/,"flocos_quinoa","Flocos de quinoa","merc","g"],[/sementes de abobora/,"abobora_sem","Sementes de abóbora","merc","g"],[/humus/,"humus","Húmus","merc","g"],[/manteiga de sementes de girassol/,"girassol","Manteiga de sementes de girassol","merc","g"],[/sementes de girassol/,"girassol_sem","Sementes de girassol","merc","g"],[/quinoa/,"quinoa","Quinoa","merc","g"],
 [/arroz basmati/,"arroz_basmati","Arroz basmati","merc","g"],[/arroz selvagem/,"arroz_selv","Arroz selvagem","merc","g"],[/arroz integral/,"arroz_int","Arroz integral","merc","g"],[/arroz para risotto/,"arroz_risotto","Arroz para risotto","merc","g"],[/arroz/,"arroz","Arroz","merc","g"],
 [/esparguete integral/,"esparguete_int","Esparguete integral","merc","g"],[/massa integral/,"massa_int","Massa integral","merc","g"],[/cuscuz/,"cuscuz","Cuscuz integral","merc","g"],
 [/lentilhas/,"lentilhas","Lentilhas vermelhas","merc","g"],[/grao-de-bico/,"grao","Grão-de-bico cozido","merc","g"],[/edamame/,"edamame","Edamame","merc","g"],[/ervilhas/,"ervilhas","Ervilhas","merc","g"],
 [/tomate triturado/,"tomate_trit","Tomate triturado","merc","g"],[/manteiga de amendoim/,"mant_amendoim","Manteiga de amendoim","merc","g"],
 [/chia/,"chia","Sementes de chia","merc","g"],[/linhaca/,"linhaca","Sementes de linhaça","merc","g"],[/nozes/,"nozes","Nozes","merc","g"],[/amendoas/,"amendoas","Amêndoas","merc","g"],[/cacau/,"cacau","Cacau puro em pó","casa","q"],[/azeitonas/,"azeitonas","Azeitonas","merc","un"],
 [/pao sem gluten/,"pao_sg","Pão sem glúten","pad","g",35],[/pao de mistura/,"pao_mistura","Pão de mistura","pad","un",50],[/pao integral/,"pao_int","Pão integral","pad","g",40],
 [/peito de frango|frango/,"frango","Peito de frango","talho","g"],[/peru/,"peru","Carne de peru picada","talho","g"],[/vaca/,"vaca","Carne de vaca magra","talho","g"],[/porco|lombinho/,"porco","Lombinho de porco","talho","g"],
 [/salmao/,"salmao","Salmão","peix","g"],[/bacalhau/,"bacalhau","Bacalhau demolhado","peix","g"],[/pescada/,"pescada","Pescada","peix","g"],[/atum/,"atum","Atum fresco","peix","g"],
 [/frutos vermelhos/,"frutos_verm","Frutos vermelhos","hort","g"],[/morangos?/,"morangos","Morangos","hort","g"],[/brocolos/,"brocolos","Brócolos","hort","g"],[/feijao-verde/,"feijao_verde","Feijão-verde","hort","g"],[/ananas/,"ananas","Ananás","hort","g"],[/kale/,"kale","Couve kale","hort","g",30],[/manga/,"manga","Manga","hort","un",300],[/\blima\b/,"lima","Lima","hort","un",70],[/cebolinho/,"cebolinho","Cebolinho","hort","q"],[/espargos/,"espargos","Espargos","hort","g"],
 [/espinafres/,"espinafres","Espinafres","hort","g",30],[/cogumelos/,"cogumelos","Cogumelos frescos","hort","g"],[/alface/,"alface","Alface","hort","g"],
 [/tomate (cherry|cereja)|tomate-cereja/,"tomate_cereja","Tomate-cereja","hort","g"],[/tomate/,"tomate","Tomate","hort","un",120],
 [/banana/,"banana","Banana","hort","un",120],[/abacate/,"abacate","Abacate","hort","un",160],[/kiwi/,"kiwi","Kiwi","hort","un",75],[/maca|pera/,"maca","Maçã ou pera","hort","un",150],
 [/curgete/,"curgete","Curgete","hort","un",200],[/pimento/,"pimento","Pimento","hort","un",150],[/cenoura/,"cenoura","Cenoura","hort","un",80],[/cebola/,"cebola","Cebola","hort","un",100],
 [/pepino/,"pepino","Pepino","hort","un",200],[/batata-doce/,"batata_doce","Batata-doce","hort","g"],[/batata/,"batata","Batata","hort","g"],[/limao/,"limao","Limão","hort","un",100],
 [/salsa/,"salsa","Salsa","hort","q"],[/coentros/,"coentros","Coentros","hort","q"],[/hortela/,"hortela","Hortelã","hort","q"],[/manjericao/,"manjericao","Manjericão","hort","q"],[/alecrim/,"alecrim","Alecrim","hort","q"],[/rebentos/,"rebentos","Rebentos","hort","q"],
 [/azeite/,"azeite","Azeite","casa","q"],[/oleo de sesamo/,"oleo_sesamo","Óleo de sésamo","casa","q"],[/sesamo/,"sesamo","Sementes de sésamo","casa","q"],[/molho de soja/,"soja","Molho de soja","casa","q"],
 [/caldo/,"caldo","Caldo de legumes","casa","q"],[/\bmel\b/,"mel","Mel","casa","q"],[/whey/,"whey","Proteína whey","casa","q"],[/proteina de ervilha/,"prot_ervilha","Proteína de ervilha","casa","q"],[/gengibre/,"gengibre","Gengibre","casa","q"],[/alho/,"alho","Alho","casa","q"],
 [/canela/,"canela","Canela","casa","q"],[/oregaos/,"oregaos","Orégãos","casa","q"],[/cominhos/,"cominhos","Cominhos","casa","q"],[/curcuma/,"curcuma","Curcuma","casa","q"],[/paprika/,"paprika","Paprika","casa","q"],
 [/malagueta/,"malagueta","Malagueta","casa","q"],[/pimenta/,"pimenta","Pimenta","casa","q"],[/\bsal\b/,"sal","Sal","casa","q"]];
const shopNrm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
const numv=s=>s==="½"?.5:s==="¼"?.25:s==="¾"?.75:parseFloat(String(s).replace(",","."));
/* lê um ingrediente e devolve as partes a comprar: {k,name,sec,kind,qty} */
function shopParse(txt){
  let t=shopNrm(txt).replace(/^opcional:\s*/,"").replace(/\(opcional\)/,"");
  let pv=null;const pm=t.match(/\((?:cerca de\s*)?(\d+(?:[.,]\d+)?)\s*(g|ml)\)/);if(pm){pv=+pm[1].replace(",",".");t=t.replace(pm[0],"")}
  t=t.replace(/\([^)]*\)/g,"").replace(/\s{2,}/g," ").trim();
  const parts=t.split(/,\s*|\s+e\s+(?=\d|½|¼|[a-z])|\s+ou\s+(?=[a-z])/).filter(Boolean);
  const ors=/\bou\b/.test(t)&&!/maca ou pera/.test(t);const use=ors?[parts[0]]:(/maca ou pera/.test(t)?[t]:parts);
  const out=[];
  for(const p of use){
    const hit=SHOP_DB.find(d=>d[0].test(p));
    let q=null;const g=p.match(/^(\d+(?:[.,]\d+)?)\s*(g|ml)\b/),cnt=p.match(/(?:^|de\s)(\d+(?:[.,]\d+)?|½|¼|¾)\s/),sp=p.match(/(\d+|½)?\s*(?:c\.\s*|colher(?:es)?\s+de\s+)(sopa|cha)/),mao=/mao-cheia/.test(p);
    const val=(use.length===1&&pv!=null)?pv:g?+g[1].replace(",","."):null;
    if(!hit&&use.length>1)continue;
    if(!hit){out.push({k:"x:"+p,name:p.charAt(0).toUpperCase()+p.slice(1),sec:"out",kind:"q",qty:0});continue}
    const [,k,name,sec,kind,uw]=hit;
    if(kind==="g"||kind==="ml"){q=val!=null?val:sp?(sp[1]?numv(sp[1]):1)*(sp[2]==="sopa"?15:5):mao?30:cnt&&uw?numv(cnt[1])*uw:0}
    else if(kind==="un"){q=cnt&&!sp?numv(cnt[1]):val!=null&&uw?val/uw:1;if(/sumo de/.test(p)&&cnt)q=numv(cnt[1])}
    else q=0;
    out.push({k,name,sec,kind,qty:q||0});
  }
  return out;
}
function shopNameEN(k,n){const m={"Iogurte grego natural":"Plain Greek yoghurt","Iogurte natural":"Plain yoghurt","Leite magro":"Skimmed milk","Bebida de amêndoa":"Almond drink","Leite meio-gordo":"Semi-skimmed milk","Queijo feta":"Feta cheese","Parmesão":"Parmesan","Queijo fresco":"Fresh cheese","Ovos":"Eggs","Tofu firme":"Firm tofu","Farinha de aveia sem glúten":"Gluten-free oat flour","Farinha de aveia":"Oat flour","Flocos de aveia sem glúten":"Gluten-free rolled oats","Flocos de aveia":"Rolled oats","Granola sem açúcar":"Sugar-free granola","Quinoa":"Quinoa","Arroz basmati":"Basmati rice","Arroz selvagem":"Wild rice","Arroz integral":"Brown rice","Arroz para risotto":"Risotto rice","Arroz":"Rice","Esparguete integral":"Wholemeal spaghetti","Massa integral":"Wholemeal pasta","Cuscuz integral":"Wholemeal couscous","Lentilhas vermelhas":"Red lentils","Grão-de-bico cozido":"Cooked chickpeas","Edamame":"Edamame","Ervilhas":"Peas","Tomate triturado":"Crushed tomatoes","Manteiga de amendoim":"Peanut butter","Sementes de chia":"Chia seeds","Sementes de linhaça":"Flaxseed","Nozes":"Walnuts","Amêndoas":"Almonds","Cacau puro em pó":"Pure cocoa powder","Queijo fresco batido":"Quark","Bebida de soja":"Soya drink","Sementes de girassol":"Sunflower seeds","Azeitonas":"Olives","Pão de mistura":"Mixed-grain roll","Pão integral":"Wholemeal bread","Peito de frango":"Chicken breast","Carne de peru picada":"Minced turkey","Carne de vaca magra":"Lean beef","Lombinho de porco":"Pork tenderloin","Salmão":"Salmon","Bacalhau demolhado":"Soaked salt cod","Pescada":"Hake","Atum fresco":"Fresh tuna","Frutos vermelhos":"Berries","Morangos":"Strawberries","Brócolos":"Broccoli","Espargos":"Asparagus","Espinafres":"Spinach","Cogumelos frescos":"Fresh mushrooms","Alface":"Lettuce","Tomate-cereja":"Cherry tomatoes","Tomate":"Tomatoes","Banana":"Bananas","Abacate":"Avocado","Kiwi":"Kiwis","Maçã ou pera":"Apple or pear","Curgete":"Courgette","Pimento":"Pepper","Cenoura":"Carrots","Cebola":"Onions","Pepino":"Cucumber","Batata-doce":"Sweet potato","Batata":"Potatoes","Limão":"Lemons","Salsa":"Parsley","Coentros":"Coriander","Hortelã":"Mint","Manjericão":"Basil","Alecrim":"Rosemary","Rebentos":"Sprouts","Azeite":"Olive oil","Óleo de sésamo":"Sesame oil","Sementes de sésamo":"Sesame seeds","Molho de soja":"Soy sauce","Caldo de legumes":"Vegetable stock","Mel":"Honey","Proteína whey":"Whey protein","Gengibre":"Ginger","Alho":"Garlic","Canela":"Cinnamon","Orégãos":"Oregano","Cominhos":"Cumin","Curcuma":"Turmeric","Paprika":"Paprika","Malagueta":"Chilli flakes","Pimenta":"Pepper","Sal":"Salt","Iogurte de soja":"Soya yoghurt","Iogurte de coco":"Coconut yoghurt","Bebida de arroz":"Rice drink","Flocos de quinoa":"Quinoa flakes","Sementes de abóbora":"Pumpkin seeds","Húmus":"Hummus","Manteiga de sementes de girassol":"Sunflower seed butter","Pão sem glúten":"Gluten-free bread","Feijão-verde":"Green beans","Ananás":"Pineapple","Couve kale":"Kale","Manga":"Mango","Lima":"Lime","Cebolinho":"Chives","Proteína de ervilha":"Pea protein"};return S.lang==="en"?(m[n]||n):n}
function shopState(){S.shop=S.shop&&Array.isArray(S.shop.items)?S.shop:{items:[]};return S.shop}
function verShopParts(r,a,v){const src={};r.ing.forEach((it,i)=>{const j=a.idx[i];if(j==null||j<0)return;const t=it.o[j][0],m=RMAP[t]||[];if(m.length===1)src[m[0][0]+"|"+m[0][2]]={t,g:m[0][1]}});
  return v.items.flatMap(x=>{const o=src[x.cod+"|"+x.n];if(o&&o.g>0)return shopParse(o.t).map(p=>({...p,qty:p.kind==="q"?0:p.qty*x.g/o.g}));
    return shopParse(`${Math.round(x.g)} g de ${x.n.toLowerCase()}`).map(p=>p.kind==="un"?{...p,qty:Math.max(.5,x.g/120)}:p)})}
function shopPartsFor(r){const a=adapt(r);if(a.hidden)return [];const v=S.myRec&&S.myRec[r.id];if(v)return verShopParts(r,a,v);const out=[];r.ing.forEach((it,i)=>{const j=a.idx[i];if(j==null||j<0)return;out.push(...shopParse(it.o[j][0]))});return out}
function shopAdd(rid,n){
  const r=RECIPES.find(x=>x.id===rid);if(!r)return 0;const sh=shopState();let c=0;
  for(const p of shopPartsFor(r)){let it=sh.items.find(x=>x.k===p.k);if(!it){it={k:p.k,name:p.name,sec:p.sec,kind:p.kind,q:{},done:false};sh.items.push(it)}it.q[rid]=(it.q[rid]||0)+p.qty*n;it.done=false;c++}
  save();if(typeof schedulePush==="function")schedulePush();return c;
}
function shopRmRecipe(rid){const sh=shopState();sh.items.forEach(it=>{delete it.q[rid]});sh.items=sh.items.filter(it=>it.man||Object.keys(it.q).length);save();schedulePush()}
function shopQty(it){const v=Object.values(it.q).reduce((a,b)=>a+b,0);if(it.kind==="q"||!v)return "";
  if(it.kind==="un")return String(Math.max(1,Math.ceil(v-1e-6)));
  const r=v>=100?Math.round(v/10)*10:Math.round(v);if(it.kind==="g")return r>=1000?(r/1000).toLocaleString(S.lang==="en"?"en-GB":"pt-PT",{maximumFractionDigits:1})+" kg":r+" g";
  return r>=1000?(r/1000).toLocaleString(S.lang==="en"?"en-GB":"pt-PT",{maximumFractionDigits:1})+" L":r+" ml"}
function shopRecipes(){const ids=new Set();shopState().items.forEach(it=>Object.keys(it.q).forEach(k=>ids.add(k)));return [...ids]}
function rName(id){const r=RECIPES.find(x=>x.id===id);if(!r)return id;const L=S.lang==="en"&&RECIPES_EN[id];return L?L.name:r.name}
function shopFrom(it){return Object.keys(it.q).map(id=>rName(id)).join(" · ")}
function shopCount(){const it=shopState().items.filter(x=>x.sec!=="casa");return {n:it.length,done:it.filter(x=>x.done).length}}
function shopItemHTML(it,i){const q=shopQty(it);return `<button class="si press ${it.done?"done":""}" data-a="shopTog:${i}"><span class="cb">${it.done?I(IC.check,13,3):""}</span><span style="min-width:0;flex:1;text-align:left"><span class="nm">${esc(it.man?it.name:shopNameEN(it.k,it.name))}</span>${!it.man&&Object.keys(it.q).length?`<span class="from">${esc(shopFrom(it))}</span>`:""}</span>${q?`<span class="q">${q}</span>`:""}</button>`}
function sheetShop(){
  if(!premium())return openSheet(sheetHead("")+renderPaywall(true));
  const sh=shopState(),c=shopCount(),recs=shopRecipes();
  const idx=it=>sh.items.indexOf(it);
  const secs=SHOP_SEC.filter(([k])=>k!=="casa").map(([k,t])=>{const its=sh.items.filter(x=>x.sec===k&&!x.done);return its.length?`<div class="shop-sec"><h3><span>${t}</span><span>${its.length}</span></h3><div class="glass card" style="padding:0">${its.map(x=>shopItemHTML(x,idx(x))).join("")}</div></div>`:""}).join("");
  const casa=sh.items.filter(x=>x.sec==="casa"),done=sh.items.filter(x=>x.done&&x.sec!=="casa");
  const empty=!sh.items.length;
  openSheet(sheetHead("Lista de compras")+`<div class="stack" style="gap:12px">
   <div class="small muted" style="margin-top:-8px">${empty?"Ainda está vazia.":(S.lang==="en"?`${recs.length} ${recs.length===1?"recipe":"recipes"} · ${c.n} items · ${c.done} in the basket`:`${recs.length} ${recs.length===1?"receita":"receitas"} · ${c.n} itens · ${c.done} no carrinho`)}</div>
   ${empty?`<div class="glass card stack" style="gap:8px;text-align:center"><b>Como encher a lista</b><span class="small muted">Abre uma receita e toca em «Adicionar à lista», ou usa o Plano da semana para juntar todas as refeições de uma vez.</span><button class="btn press" data-a="mplanOpen">Abrir o plano da semana</button></div>`:`<div class="sh-top"><button class="btn press" style="flex:1" data-a="shopShare">${I(IC.share,16,2.4)} Partilhar</button><button class="btn light press" style="flex:1" data-a="shopClear">Limpar comprados</button></div>`}
   <div class="glass card addbox">${I(IC.plus,16,2.4)}<input id="shopIn" class="shopin" placeholder="Adicionar outro item…" maxlength="60" enterkeyhint="done" aria-label="Adicionar outro item"><button class="btn sm press" data-a="shopAddMan" style="width:auto;padding:0 14px">Adicionar</button></div>
   ${secs}
   ${casa.length?`<div class="shop-sec"><h3><span>Confirma se tens em casa</span><span>${casa.length}</span></h3><div class="glass card" style="padding:0">${casa.map(x=>shopItemHTML(x,idx(x))).join("")}</div></div>`:""}
   ${done.length?`<div class="shop-sec"><h3><span>No carrinho</span><span>${done.length}</span></h3><div class="glass card" style="padding:0">${done.map(x=>shopItemHTML(x,idx(x))).join("")}</div></div>`:""}
   ${recs.length?`<div class="shop-sec"><h3><span>Receitas na lista</span><span>${recs.length}</span></h3><div class="glass card" style="padding:0">${recs.map(id=>`<div class="si"><span style="flex:1;min-width:0" class="nm">${esc(rName(id))}</span><button class="xbtn press" data-a="shopRm:${id}" aria-label="Retirar da lista">${I(IC.x,14,2.4)}</button></div>`).join("")}</div></div>`:""}
   ${empty?"":`<button class="acc-link press" data-a="shopReset" style="align-self:center">Apagar a lista toda</button>`}
  </div>`);
}
function shopText(){const sh=shopState();let t=(S.lang==="en"?"Shopping list · nevufit":"Lista de compras · nevufit")+"\n";
  for(const [k,tt] of SHOP_SEC){const its=sh.items.filter(x=>x.sec===k&&!x.done);if(!its.length)continue;t+="\n"+(S.lang==="en"?trStr(tt)||tt:tt).toUpperCase()+"\n";its.forEach(x=>{const q=shopQty(x);t+="• "+(x.man?x.name:shopNameEN(x.k,x.name))+(q?" — "+q:"")+"\n"})}
  return t.trim()}
async function shopShare(){const t=shopText();try{if(navigator.share){await navigator.share({title:"nevufit",text:t});return}}catch(e){if(e&&e.name==="AbortError")return}
  try{await navigator.clipboard.writeText(t);toastMsg(S.lang==="en"?"List copied — paste it anywhere":"Lista copiada — cola onde quiseres")}catch(e){toastMsg("Não foi possível partilhar")}}
function shopAddMan(){const el=document.getElementById("shopIn");const v=(el&&el.value||"").trim().slice(0,60);if(!v)return;const sh=shopState();sh.items.push({k:"m:"+Date.now(),name:v,sec:"out",kind:"q",q:{},man:true,done:false});save();schedulePush();sheetShop();setTimeout(()=>{const n=document.getElementById("shopIn");if(n)n.focus()},50)}
function shopCard(){
  const c=shopCount(),pr=premium();
  return `<button class="glass card row press" style="gap:12px;text-align:left;width:100%" data-a="shopOpen"><span class="pill acc" style="padding:10px">${I(IC.cart,18,2.2)}</span><span style="flex:1;min-width:0"><b>Lista de compras</b><span class="small muted" style="display:block">${!pr?"Junta os ingredientes das receitas numa lista.":c.n?(S.lang==="en"?`${c.n} items · ${c.done} in the basket`:`${c.n} itens · ${c.done} no carrinho`):"Vazia · adiciona receitas ou o plano da semana"}</span>${pr&&c.n?`<span class="prog"><i style="width:${Math.round(c.done/c.n*100)}%"></i></span>`:""}</span>${pr?I(IC.chev,16,2.4):`<span class="pill acc tiny">${I(IC.star,11,2.4)} Premium</span>`}</button>`;
}
function recipeShopBox(r){
  if(!premium())return `<button class="glass card row press" style="gap:10px;text-align:left;width:100%" data-a="paywall">${I(IC.cart,18,2.2)}<span style="flex:1"><b>Adicionar à lista de compras</b><span class="small muted" style="display:block">Disponível no Premium</span></span><span class="pill acc tiny">${I(IC.star,11,2.4)} Premium</span></button>`;
  const n=S.shopN||1,inL=shopRecipes().includes(r.id);
  return `<div class="glass card stack" style="gap:10px"><div class="row between"><b>Lista de compras</b><span class="small muted">Doses</span></div><div class="seg">${[1,2,4].map(k=>`<button class="${k===n?"sel":""}" data-a="shopN:${k}:${r.id}" aria-pressed="${!!(k===n)}">${k}</button>`).join("")}</div><button class="btn press" data-a="shopAddR:${r.id}">${I(IC.cart,17,2.2)} Adicionar à lista</button><span class="tiny muted">${inL?"Esta receita já está na lista · ao adicionar outra vez, as quantidades somam-se.":"Os ingredientes vão já adaptados às tuas alergias e preferências."}</span></div>`;
}

/* plano semanal */
const MP_SLOTS=[["pa","Pequeno-almoço"],["al","Almoço"],["la","Lanche"],["ja","Jantar"],["ce","Ceia"]];
function mpPools(){
  const ok=RECIPES.filter(r=>!adapt(r).hidden);
  const g=S.profile.goal,pref=a=>[...a.filter(r=>r.goals.includes(g)),...a.filter(r=>!r.goals.includes(g))];
  const pa=pref(ok.filter(r=>r.meal==="Pequeno-almoço"));
  const main=ok.filter(r=>r.meal==="Almoço"||r.meal==="Jantar");
  const la=pref([...ok.filter(r=>r.meal==="Lanche"),...ok.filter(r=>r.meal==="Pequeno-almoço"&&r.kcal<=340)]);
  return {pa,al:pref(main),la,ja:pref([...main.filter(r=>r.meal==="Jantar"),...main.filter(r=>r.meal!=="Jantar")]),ce:pref(ok.filter(r=>r.meal==="Ceia"))};
}
function mpRand(seed){let s=seed>>>0||1;return ()=>(s=(s*1664525+1013904223)>>>0)/4294967296}
function mpGenerate(seed){
  const P=mpPools(),rnd=mpRand(seed),days=[];const sh=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
  const order={};for(const [k] of MP_SLOTS)order[k]=sh(P[k]);
  for(let d=0;d<7;d++){const day={},used=new Set();for(const [k] of MP_SLOTS){const pool=order[k];if(!pool.length){day[k]=null;continue}let pick=null;for(let t=0;t<pool.length;t++){const r=pool[(d+t)%pool.length];const prev=days[d-1]&&days[d-1][k];if(!used.has(r.id)&&(pool.length<3||r.id!==prev)){pick=r;break}}pick=pick||pool[d%pool.length];used.add(pick.id);day[k]=pick.id}days.push(day)}
  return days;
}
function mpState(force){const wk=iso(weekStart(today));if(force||!S.mplan||S.mplan.week!==wk){const seed=force?Math.floor(Math.random()*1e9):(wk.replace(/-/g,"")*7+(S.profile.days||0));S.mplan={week:wk,seed,days:mpGenerate(seed)};save();if(typeof schedulePush==="function")schedulePush()}
  else if(S.mplan.days.some(d=>d&&!("ce" in d))){const g=mpGenerate(S.mplan.seed);S.mplan.days.forEach((d,i)=>{if(d&&!("ce" in d))d.ce=g[i]?g[i].ce:null});save();if(typeof schedulePush==="function")schedulePush()}
  return S.mplan}
function mpDayIdx(){return (new Date(today).getDay()+6)%7}
const DAYS_PT=["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"];
function mpKcal(day,date){return MP_SLOTS.reduce((a,[k])=>{const r=RECIPES.find(x=>x.id===day[k]);return a+(r?rnum(r,date).kcal:0)},0)}
function mplanCard(){
  const pr=premium();let sub="Uma semana de refeições feita para o teu objetivo.";
  if(pr){const mp=mpState(),d=mp.days[mpDayIdx()];sub=(S.lang==="en"?"Today: ":"Hoje: ")+MP_SLOTS.map(([k])=>d[k]?rName(d[k]):null).filter(Boolean).slice(0,2).join(" · ")}
  return `<button class="glass card row press" style="gap:12px;text-align:left;width:100%" data-a="mplanOpen"><span class="pill acc" style="padding:10px">${I(IC.calendar||IC.clock,18,2.2)}</span><span style="flex:1;min-width:0"><b>Plano da semana</b><span class="small muted" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(sub)}</span></span>${pr?I(IC.chev,16,2.4):`<span class="pill acc tiny">${I(IC.star,11,2.4)} Premium</span>`}</button>`;
}
function sheetMplan(){
  if(!premium())return openSheet(sheetHead("")+renderPaywall(true));
  const mp=mpState(),t=targets(),di=S.mpDay==null?mpDayIdx():S.mpDay,day=mp.days[di],ws=weekStart(today);
  const dd=i=>{const x=new Date(ws);x.setDate(x.getDate()+i);return x};
  const dIso=iso(dd(di)),kc=mpKcal(day,dIso),rest=7-mpDayIdx();
  openSheet(sheetHead("Plano da semana")+`<div class="stack" style="gap:12px">
   <div class="mpdays">${DAYS_PT.map((n,i)=>`<button class="mpd press ${i===di?"sel":""} ${i===mpDayIdx()?"today":""}" data-a="mpDay:${i}" aria-pressed="${!!(i===di)}"><span>${S.lang==="en"?["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i]:n}</span><b>${dd(i).getDate()}</b></button>`).join("")}</div>
   <div class="stack" style="gap:var(--gap-list)">${MP_SLOTS.map(([k,lab])=>{const r=RECIPES.find(x=>x.id===day[k]);if(!r)return `<div class="glass card small muted">${lab}: ${S.lang==="en"?"no recipes match your preferences.":"sem receitas compatíveis com as tuas preferências."}</div>`;const a=adapt(r),N=rnum(r,dIso);return `<div class="glass card row mpmeal" style="gap:12px"><button class="row press" style="gap:12px;flex:1;min-width:0;text-align:left" data-a="recipe:${r.id}:${dIso}"><img src="${a.img}" alt="" class="mpimg"><span style="min-width:0"><span class="eyebrow" style="font-size:12px">${S.lang==="en"?trStr(lab)||lab:lab}</span><b style="display:block;line-height:1.25">${esc(a.name)}</b><span class="tiny muted">${N.kcal} kcal · ${N.p} g ${S.lang==="en"?"protein":"proteína"}</span>${N.ver?`<span style="display:block;margin-top:5px">${verBadge(N.ver)}</span>`:""}</span></button><button class="xbtn press" data-a="mpSwap:${di}:${k}" aria-label="Trocar receita">${I(IC.refresh||IC.chev,15,2.4)}</button></div>`}).join("")}</div>
   <div class="glass card row between"><span class="small"><b class="num">${kc}</b> ${S.lang==="en"?"kcal this day":"kcal neste dia"}</span><span class="small muted">${S.lang==="en"?"your goal":"a tua meta"}: <span class="num">${t.kcal}</span> kcal</span></div>
   <span class="tiny muted" style="margin-top:-6px">${S.lang==="en"?(kc<t.kcal*.85?"Below your goal: add fruit, yoghurt or a handful of nuts during the day.":kc>t.kcal*1.15?"Above your goal: you can reduce the portions of rice, pasta or bread.":"Close to your daily goal."):(kc<t.kcal*.85?"Fica abaixo da tua meta: junta fruta, iogurte ou um punhado de frutos secos ao longo do dia.":kc>t.kcal*1.15?"Fica acima da tua meta: podes reduzir as porções de arroz, massa ou pão.":"Perto da tua meta diária.")}</span>
   <button class="btn press" data-a="mpShop">${I(IC.cart,17,2.2)} ${S.lang==="en"?(rest===7?"Add the week to the shopping list":`Add to the list (${rest===1?"today":"today to Sunday"})`):(rest===7?"Adicionar a semana à lista de compras":`Adicionar à lista (${rest===1?"hoje":"de hoje a domingo"})`)}</button>
   <button class="btn light press" data-a="mpNew">${I(IC.refresh||IC.chev,16,2.4)} Gerar outro plano</button>
   <p class="note">${S.lang==="en"?"Tap a meal to see the recipe, or the arrows to swap it. The plan respects your allergies and preferences and renews every Monday.":"Toca numa refeição para ver a receita ou nas setas para a trocar. O plano respeita as tuas alergias e preferências e renova-se todas as segundas."}</p>
  </div>`);
}
function mpSwap(di,k){const mp=mpState(),P=mpPools()[k];if(!P||!P.length)return;const day=mp.days[di],cur=day[k];const used=new Set(MP_SLOTS.map(([s])=>day[s]));let i=P.findIndex(r=>r.id===cur);for(let t=1;t<=P.length;t++){const r=P[(i+t)%P.length];if(!used.has(r.id)||P.length<=2){day[k]=r.id;break}}save();schedulePush();sheetMplan()}
function mpShop(){const mp=mpState(),from=mpDayIdx(),cnt={};for(let d=from;d<7;d++)for(const [k] of MP_SLOTS){const id=mp.days[d][k];if(id)cnt[id]=(cnt[id]||0)+1}let n=0;for(const id in cnt)n+=shopAdd(id,cnt[id])?1:0;haptic();toastMsg(S.lang==="en"?`${n} recipes added to your shopping list`:`${n} receitas adicionadas à lista de compras`);sheetShop()}

let CONF_T={};function confirmTwice(k){const n=Date.now();if(CONF_T[k]&&n-CONF_T[k]<3000){CONF_T[k]=0;return true}CONF_T[k]=n;return false}
function softRenderKeep(){if(S.screen==="app"&&S.tab==="nutricao"){const sc=document.querySelector("#view .screen"),y=sc?sc.scrollTop:0;softRender();const s2=document.querySelector("#view .screen");if(s2)s2.scrollTop=y}}
/* ---------- histórico de refeições (Premium) ---------- */
const WD_PT=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],WD_EN=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const MO_PT=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],MO_EN=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const MOL_PT=["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"],MOL_EN=["January","February","March","April","May","June","July","August","September","October","November","December"];
let HIST_OPEN=new Set();
function histData(d){const ids=(S.eaten&&S.eaten[d])||[],pl=(S.plates&&S.plates[d])||[];const t={kcal:0,p:0,c:0,f:0};
  const rs=ids.map(id=>RECIPES.find(r=>r.id===id)).filter(Boolean);rs.forEach(r=>{const v=rnum(r,d);t.kcal+=v.kcal;t.p+=v.p;t.c+=v.c;t.f+=v.f});pl.forEach(p=>{t.kcal+=p.k||0;t.p+=p.p||0;t.c+=p.c||0;t.f+=p.f||0});
  return {rs,pl,t,n:rs.length+pl.length}}
function histAllDays(){const s=new Set([...Object.keys(S.eaten||{}),...Object.keys(S.plates||{})]);return [...s].filter(d=>histData(d).n>0&&d<=iso(today)).sort().reverse()}
function histStreak(){const set=new Set(histAllDays());let d=new Date(today);if(!set.has(iso(d)))d.setDate(d.getDate()-1);let n=0;while(set.has(iso(d))){n++;d.setDate(d.getDate()-1)}return n}
function histDays(){const all=histAllDays(),P=S.histP||"7";if(P==="tudo")return all;
  if(P==="mes"){const m=S.histM||iso(today).slice(0,7);return all.filter(d=>d.slice(0,7)===m)}
  const lim=new Date(today);lim.setDate(lim.getDate()-(+P-1));const li=iso(lim);return all.filter(d=>d>=li)}
function histTitle(d){const x=new Date(d+"T12:00"),en=S.lang==="en";const s=en?`${WD_EN[x.getDay()]}, ${x.getDate()} ${MO_EN[x.getMonth()]}`:`${WD_PT[x.getDay()].charAt(0).toUpperCase()+WD_PT[x.getDay()].slice(1)}, ${x.getDate()} ${MO_PT[x.getMonth()]}`;
  const lc=en?s:s.charAt(0).toLowerCase()+s.slice(1);if(d===iso(today))return (en?"Today · ":"Hoje · ")+lc;const y=new Date(today);y.setDate(y.getDate()-1);if(d===iso(y))return (en?"Yesterday · ":"Ontem · ")+lc;return s}
function histCard(d,tg){const h=histData(d),open=HIST_OPEN.has(d),en=S.lang==="en";
  const thumbs=h.rs.map(r=>`<img src="${adapt(r).img||""}" alt="">`).join("")+h.pl.map(()=>`<span class="ic">${I(IC.bowl,18,2)}</span>`).join("");
  const rows=open?`<div class="hrows">${h.rs.map(r=>{const a=adapt(r),N=rnum(r,d);return `<button class="hrow press" data-a="recipe:${r.id}:${d}"><img src="${a.img||""}" alt=""><span style="min-width:0;flex:1"><span class="t">${en?trStr(r.meal)||r.meal:r.meal}${N.ver?` · ${N.ver.day?(en?"changed this day":"alterada neste dia"):(en?"your version":"a tua versão")}`:""}</span><b>${esc(a.name)}</b><span class="t">${N.p} g ${en?"prot":"prot"} · ${N.c} g ${en?"carbs":"hid"} · ${N.f} g ${en?"fat":"gord"}</span></span><span class="k">${N.kcal}</span></button>`}).join("")}${h.pl.map(p=>`<button class="hrow press" data-a="hplate:${d}:${esc(p.id)}" aria-label="${en?"Edit plate":"Editar prato"}"><span class="ic">${I(IC.bowl,20,2)}</span><span style="min-width:0;flex:1"><span class="t">${en?trStr(p.meal)||p.meal:p.meal} · ${en?"plate":"prato"}</span><b>${esc(p.name||(en?"My plate":"O meu prato"))}</b><span class="t">${Math.round(p.p||0)} g prot · ${Math.round(p.c||0)} g ${en?"carbs":"hid"} · ${Math.round(p.f||0)} g ${en?"fat":"gord"}</span></span><span class="k">${Math.round(p.k||0)}</span><span class="muted" style="flex:none;display:grid">${I(IC.pencil,14,2.2)}</span></button>`).join("")}<div class="hsum"><span><b>${Math.round(h.t.p)} g</b> ${en?"protein":"proteína"}</span><span><b>${Math.round(h.t.c)} g</b> ${en?"carbs":"hidratos"}</span><span><b>${Math.round(h.t.f)} g</b> ${en?"fat":"gordura"}</span></div></div>`:"";
  return `<div class="glass card dcard"><button class="dhead press" data-a="histTog:${d}">${ring(Math.min(1,h.t.kcal/tg),46)}<span style="flex:1;min-width:0;text-align:left"><b style="display:block">${histTitle(d)}</b><span class="small muted">${Math.round(h.t.kcal)} ${en?"of":"de"} ${tg} kcal · ${h.n} ${en?(h.n===1?"meal":"meals"):(h.n===1?"refeição":"refeições")}</span></span><span style="transform:rotate(${open?90:0}deg);transition:transform .2s;display:inline-flex">${I(IC.chev,15,2.4)}</span></button>${open?"":`<div class="thumbs">${thumbs}</div>`}${rows}</div>`}
const HIST_PRICE=3;
function hasHist(){return premium()||!!(S.addons&&S.addons.hist)}
function sheetHistBuy(){const en=S.lang==="en";openSheet(sheetHead("")+`<div class="stack" style="gap:14px;text-align:center">
  <span class="pill acc" style="align-self:center;padding:12px">${I(IC.calendar,26,2)}</span>
  <h2 style="font-size:24px;font-weight:800">${en?"Meal history":"Histórico de refeições"}</h2>
  <p class="muted" style="margin:-6px 0 0">${en?"See everything you ate, day by day, month by month.":"Vê tudo o que comeste, dia a dia e mês a mês."}</p>
  <div class="glass card stack" style="gap:10px;text-align:left">${(en?["Every day with its meals, calories and macros","Filter by 7 days, 30 days, month or all time","Days in a row with entries and your daily average","Recipes and the plates you built"]:["Cada dia com as refeições, calorias e macros","Filtra por 7 dias, 30 dias, mês ou tudo","Dias seguidos com registo e a tua média diária","Receitas e os pratos que montaste"]).map(f=>`<div class="feat"><span style="color:var(--accent-t)">${I(IC.check,18,2.6)}</span>${f}</div>`).join("")}</div>
  <div class="glass card row between"><span style="text-align:left"><b style="display:block">${en?"Lifetime purchase · yours forever":"Compra para sempre"}</b><span class="small muted">${en?"Pay once and it's yours forever. Not a subscription: nothing renews.":"Pagas uma única vez e fica teu para sempre. Não é uma subscrição: nada se renova."}</span></span><b class="num" style="font-size:22px;white-space:nowrap">${eur(HIST_PRICE)}</b></div>
  <button class="btn press" data-a="histBuy">${en?"Unlock forever for":"Desbloquear para sempre por"} ${eur(HIST_PRICE)}</button>
  <p class="note">${en?"Payments are not active yet. As soon as they are, you can unlock it here.":"Os pagamentos ainda não estão ativos. Assim que estiverem, podes desbloquear aqui."}</p></div>`)}
function sheetHist(keep){
  if(!hasHist())return openSheet(sheetHead("")+renderPaywall(true));
  const en=S.lang==="en",P=S.histP||"7",tg=targets().kcal,days=histDays(),all=histAllDays();
  const avg=days.length?Math.round(days.reduce((a,d)=>a+histData(d).t.kcal,0)/days.length):0,st=histStreak();
  const cur=iso(today).slice(0,7);const months=[...new Set([cur,...all.map(d=>d.slice(0,7))])].sort().reverse().slice(0,24);const selM=S.histM||cur;
  const mlab=m=>{const [y,mm]=m.split("-");return [(en?MO_EN:MO_PT)[+mm-1].replace(/^./,c=>c.toUpperCase()),y]};
  const per={"7":en?"Last 7 days":"Últimos 7 dias","30":en?"Last 30 days":"Últimos 30 dias","tudo":en?"All time":"Desde o início"}[P]||(()=>{const [y,mm]=selM.split("-");return `${(en?MOL_EN:MOL_PT)[+mm-1]} ${y}`})();
  const y=keep?document.getElementById("sheetBody").scrollTop:0;
  openSheet(sheetHead(en?"Meal history":"Histórico de refeições")+`<div class="stack" style="gap:12px">
   <div class="streak"><div class="glass card"><b class="num">${st}</b><span class="tiny muted">${en?(st===1?"day in a row with entries":"days in a row with entries"):(st===1?"dia seguido com registo":"dias seguidos com registo")}</span></div><div class="glass card"><b class="num">${avg}</b><span class="tiny muted">${en?"kcal / day on average":"kcal / dia em média"}</span></div></div>
   <div class="seg2">${[["7",en?"7 days":"7 dias"],["30",en?"30 days":"30 dias"],["mes",en?"Month":"Mês"],["tudo",en?"All":"Tudo"]].map(([k,t])=>`<button class="press ${P===k?"sel":""}" data-a="histP:${k}" aria-pressed="${!!(P===k)}">${t}</button>`).join("")}</div>
   ${P==="mes"?`<div class="mchips">${months.map(m=>{const [a,b]=mlab(m);return `<button class="mchip press ${m===selM?"sel":""}" data-a="histM:${m}" aria-pressed="${!!(m===selM)}">${a}<small>${b}</small></button>`}).join("")}</div>`:""}
   <div class="row between"><span class="small"><b>${per}</b> · ${days.length} ${en?(days.length===1?"day with entries":"days with entries"):(days.length===1?"dia com registo":"dias com registo")}</span>${days.length?`<span class="small muted">${en?"avg":"média"} <span class="num">${avg}</span> kcal</span>`:""}</div>
   ${days.length?days.map(d=>histCard(d,tg)).join(""):`<div class="glass card stack" style="gap:6px;text-align:center"><b>${en?"Nothing recorded here":"Sem registos neste período"}</b><span class="small muted">${en?"Tap «Meal OK» on a recipe or save a plate in «My plate» and it shows up here.":"Toca em «Refeição OK» numa receita ou guarda um prato em «O meu prato» e aparece aqui."}</span></div>`}
   <p class="note">${en?"Calories compared with your current daily goal.":"As calorias são comparadas com a tua meta diária atual."}</p>
  </div>`);
  if(keep)document.getElementById("sheetBody").scrollTop=y;
}
function histCard0(){const pr=hasHist(),en=S.lang==="en",st=pr?histStreak():0;
  return `<button class="glass card row press" style="gap:12px;text-align:left;width:100%" data-a="histOpen"><span class="pill acc" style="padding:10px">${I(IC.calendar,18,2.2)}</span><span style="flex:1;min-width:0"><b>${en?"Meal history":"Histórico de refeições"}</b><span class="small muted" style="display:block">${!pr?(en?"See what you ate on any day.":"Vê o que comeste em cada dia."):st?(en?`${st} ${st===1?"day":"days"} in a row with entries`:`${st} ${st===1?"dia seguido":"dias seguidos"} com registo`):(en?"See what you ate on any day":"Vê o que comeste em cada dia")}</span></span>${pr?I(IC.chev,16,2.4):`<span class="crown" aria-label="Premium">${I(IC.crown,17,1.6)}</span>`}</button>`}

function resendLeft(){return Math.max(0,Math.ceil(((AUTH.until||0)-Date.now())/1000))}
function resendLabel(){const n=resendLeft();return n>0?`Reenviar código (${n} s)`:"Reenviar código"}
setInterval(()=>{const b=document.getElementById("otpResend");if(!b)return;const n=resendLeft();b.disabled=n>0;const t=resendLabel();if(b.dataset.t!==t){b.dataset.t=t;b.textContent=t;if(S.lang==="en")b.textContent=n>0?`Resend code (${n} s)`:"Resend code"}},1000);
async function doOtpSend(){
  const signup=S.step===10;const inp=document.getElementById("acc-email");
  if(inp){readInputs();AUTH.email=inp.value.trim()}
  const email=AUTH.email;
  if(!/^\S+@\S+\.\S+$/.test(email))return setAuth("Escreve um email válido.","err");
  if(resendLeft()>0)return;
  if(!BACKEND){AUTH.stage="code";AUTH.code="";AUTH.until=Date.now()+60000;setAuth("","");return}
  setAuth("","",true);
  const {error}=await sb.auth.signInWithOtp({email,options:{shouldCreateUser:signup,data:signup?{name:S.profile.name||""}:undefined,emailRedirectTo:location.origin+location.pathname}});
  if(error){
    if(/signups not allowed|not found/i.test(error.message))return setAuth("Não encontrámos uma conta com este email. Toca em «Criar conta» para começar.","err");
    return setAuth(errMsg(error),"err");
  }
  logEv("otp_sent");
  AUTH.stage="code";AUTH.code="";AUTH.until=Date.now()+60000;
  setAuth("Código enviado.","ok");
  setTimeout(()=>{const o=document.getElementById("otp");if(o)o.focus()},350);
}
async function doOtpVerify(){
  const signup=S.step===10,email=AUTH.email;const token=(document.getElementById("otp")?.value||"").replace(/\D/g,"");AUTH.code=token;
  if(token.length<6)return setAuth("Escreve o código de 6 dígitos que recebeste.","err");
  if(!BACKEND){await otpOk();S.account={method:"Email",email,since:iso(today)};AUTH.stage="";AUTH.msg="";if(signup){afterAccount()}else{S.screen="app";S.tab="perfil";save();render()}return}
  setAuth("","",true);AUTH.verifying=true;
  const {data,error}=await sb.auth.verifyOtp({email,token,type:"email"});
  if(error){AUTH.verifying=false;setAuth(/expired|invalid/i.test(error.message)?"Código errado ou expirado. Confirma o código ou pede um novo.":errMsg(error),"err");requestAnimationFrame(otpBad);return}
  await otpOk();
  AUTH.msg="";AUTH.busy=false;AUTH.stage="";AUTH.code="";AUTH.until=0;
  const wasApp=S.screen==="app"||S.accFrom==="app";
  await onSession(data.session);AUTH.verifying=false;
  const pay=S.payAfter;S.payAfter=null;
  if(signup){if(HAS_REMOTE){S.screen="app";S.tab="hoje";save();render()}else afterAccount();if(pay)startCheckout(pay);return}
  S.tab=wasApp?"perfil":"hoje";
  if(HAS_REMOTE||wasApp){S.screen="app"}else{S.screen="ob";S.step=2}save();render();
  if(pay)startCheckout(pay);
}
function afterAccount(){track("account_created",{from:S.accFrom||"plan"});if(S.accFrom==="app"){S.screen="app";S.tab="perfil"}else if(S.sub==="none"){S.step=9}else{S.screen="app";S.tab="hoje"}save();render()}
function sheetProfile(){
  const A=S.account,p=S.profile;
  openSheet(`${sheetHead("Editar perfil")}<div class="stack">
   <div class="glass namecard"><label for="pf-name" class="eyebrow">O teu nome</label><div class="namebox">${I(IC.pencil,18,2.2)}<input id="pf-name" data-name value="${esc(p.name)}" placeholder="Como te chamas?" autocomplete="given-name" maxlength="30" enterkeyhint="done"></div></div>
   <div class="glass" style="border-radius:20px;padding:4px 0">${stepper("age","Idade","anos")}${stepper("height","Altura","cm")}${stepper("target","Peso objetivo","kg",1)}</div>
   <p class="tiny muted" style="margin:-4px 6px 0">O peso atual regista-se no separador Progresso. A idade, a altura e o objetivo recalculam as calorias e o IMC.</p>
   ${A&&BACKEND?`<span class="eyebrow grouplabel" style="margin-top:4px">Conta</span><div class="glass" style="border-radius:20px;padding:4px 0"><div class="field"><label for="pf-email" style="font-weight:600">Email</label><input id="pf-email" type="email" inputmode="email" autocomplete="email" value="${esc(A.email||"")}" class="authin"></div></div>`:""}
   <div id="pfmsg"></div>
   <button class="btn press" data-a="saveProfile">Guardar alterações</button></div>`);
}
async function saveProfile(){
  readInputs();clampProfile();const m=document.getElementById("pfmsg"),A=S.account;
  const em=document.getElementById("pf-email");let note="";
  if(em&&A&&BACKEND){const v=em.value.trim();if(v&&v!==A.email){
    if(!/^\S+@\S+\.\S+$/.test(v)){m.innerHTML=`<div class="authmsg err">Escreve um email válido.</div>`;return}
    const {error}=await sb.auth.updateUser({email:v},{emailRedirectTo:location.origin+location.pathname});
    if(error){m.innerHTML=`<div class="authmsg err">${esc(errMsg(error))}</div>`;return}
    note="Enviámos um link de confirmação para o novo email. O email só muda depois de o confirmares."}}
  save();softRender();
  if(note){m.innerHTML=`<div class="authmsg ok">${esc(note)}</div>`;return}
  closeSheet();
}
async function logMeal(id,d,add){if(!BACKEND||!uid)return;try{if(add)await sb.from("meal_logs").upsert({user_id:uid,log_date:d,recipe_id:id},{onConflict:"user_id,log_date,recipe_id"});else await sb.from("meal_logs").delete().eq("user_id",uid).eq("log_date",d).eq("recipe_id",id)}catch(e){}}
async function logPlate(p,d,add){if(!BACKEND||!uid)return;try{if(add)await sb.from("plate_logs").upsert({user_id:uid,id:p.id,log_date:d,meal:p.meal,name:p.name,kcal:p.k,protein:p.p,carbs:p.c,fat:p.f,items:p.items},{onConflict:"user_id,id"});else await sb.from("plate_logs").delete().eq("user_id",uid).eq("id",p.id)}catch(e){}}
async function logWorkout(day){if(!BACKEND||!uid)return;try{await sb.from("workout_sessions").insert({user_id:uid,session_date:iso(today),plan_day:Number.isInteger(day)?day:null,routine:day==="r"?"floor":day==="f:yoga"?"yoga":day==="f:pil"?"pilates":"plan"})}catch(e){}}
/* ---------- tema ---------- */
const mqDark=matchMedia("(prefers-color-scheme: dark)");
function applyTheme(){S.theme="light";const eff="light";const h=document.documentElement;h.dataset.mode=eff;h.dataset.bg="sunset";h.dataset.dbg="brasa";h.dataset.border="5";h.dataset.pal="aveia";const ct=S.ctheme&&S.ctheme!=="aveia"&&CTHEMES.some(t=>t[0]===S.ctheme)?S.ctheme:"";if(ct)h.dataset.theme=ct;else h.removeAttribute("data-theme");const tc=document.querySelector('meta[name="theme-color"]');if(tc)tc.content=ct?(CTHEMES.find(t=>t[0]===ct)||[])[2]||"#f7f3ec":"#f7f3ec"}
try{mqDark.addEventListener("change",()=>{})}catch(e){}
const TH_ICON={auto:'<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>',dark:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'};
const TH_LABEL={auto:"Automático",light:"Claro",dark:"Escuro"};
function topControls(){return `<div class="toprow">${flags()}</div>`}
/* ---------- render ---------- */
let NOANIM=false;
function softRender(){const ch=document.querySelector("#view .chiprow"),chl=ch?ch.scrollLeft:0;const sc=document.querySelector("#view .screen");const top=sc?sc.scrollTop:0;const ic=document.querySelector("#view .scrollcard");const itop=ic?ic.scrollTop:0;NOANIM=true;render();NOANIM=false;const n=document.querySelector("#view .screen");if(n)n.scrollTop=top;const ni=document.querySelector("#view .scrollcard");if(ni)ni.scrollTop=itop;const nc=document.querySelector("#view .chiprow");if(nc&&ch)nc.scrollLeft=chl;fadeRows()}
function fadeRows(){document.querySelectorAll(".chiprow").forEach(r=>{const max=r.scrollWidth-r.clientWidth;r.classList.toggle("fl",r.scrollLeft>2);r.classList.toggle("fr",r.scrollLeft<max-2)})}
document.addEventListener("scroll",e=>{if(e.target.classList&&e.target.classList.contains("chiprow"))fadeRows()},true);
addEventListener("resize",fadeRows);
let SYNCING=false;
/* ---------- lembretes por notificação ---------- */
const PUSH_FN="https://ruacruhgxshtmwnobqbq.supabase.co/functions/v1/push";
const isStandalone=()=>window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const isIOS=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const pushSupported=()=>"serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window&&location.protocol==="https:";
function pushState(){if(!pushSupported())return isIOS()&&!isStandalone()?"install":"unsupported";if(Notification.permission==="denied")return "denied";return S.push&&S.push.on?"on":"off"}
function midDay(days){const s=SCHED[days]||SCHED[4];return s[Math.floor(s.length/2)]}
function lastWeighed(){const w=S.weights.filter(x=>!x.ex);return w.length?w[w.length-1].date:null}
async function pushCall(body){const h={"Content-Type":"application/json"};try{if(BACKEND&&uid){const {data}=await sb.auth.getSession();if(data.session)h.Authorization="Bearer "+data.session.access_token}}catch(e){}
  const r=await fetch(PUSH_FN,{method:"POST",headers:h,body:JSON.stringify(body)});return r.json()}
function b64u(s){const p="=".repeat((4-s.length%4)%4),b=atob((s+p).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from(b,c=>c.charCodeAt(0))}
let swReg=null;
async function swReady(){if(swReg)return swReg;swReg=await navigator.serviceWorker.register("/sw.js");await navigator.serviceWorker.ready;return swReg}
async function pushEnable(){
  const st=pushState();if(st==="install"){sheetInstall();return}if(st==="unsupported"||st==="denied"){softRender();return}
  try{
    const perm=await Notification.requestPermission();if(perm!=="granted"){softRender();return}
    const reg=await swReady();const {publicKey}=await pushCall({action:"key"});
    let sub=await reg.pushManager.getSubscription();if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(publicKey)});
    const j=sub.toJSON();await pushCall({action:"subscribe",subscription:{endpoint:j.endpoint,keys:j.keys},days:S.profile.days,tz:Intl.DateTimeFormat().resolvedOptions().timeZone,lang:S.lang,lastWeighed:lastWeighed()});
    S.push={on:true,endpoint:j.endpoint};save();softRender();
    pushCall({action:"test",endpoint:j.endpoint}).catch(()=>{});
  }catch(e){console.warn("push",e);S.push={on:false};save();softRender();toastMsg("Não foi possível ativar os lembretes. Tenta outra vez.")}
}
async function pushDisable(){const ep=S.push&&S.push.endpoint;S.push={on:false};save();softRender();
  try{const reg=await swReady();const sub=await reg.pushManager.getSubscription();if(sub)await sub.unsubscribe()}catch(e){}
  if(ep)pushCall({action:"unsubscribe",endpoint:ep}).catch(()=>{})}
function pushSync(extra){if(S.push&&S.push.on&&S.push.endpoint)pushCall({action:"update",endpoint:S.push.endpoint,days:S.profile.days,lang:S.lang,lastWeighed:lastWeighed(),...(extra||{})}).catch(()=>{})}
function goalInfo(){const t=+S.profile.target,real=S.weights.filter(w=>!w.ex);if(!real.length||!t)return null;const st=+(S.weights[0]?.kg??S.profile.weight),w=real[real.length-1].kg;if(Math.abs(st-t)<.25)return null;const lose=st>t,hit=lose?w<=t+.05:w>=t-.05;const d0=new Date((S.startDate||S.weights[0].date)+"T12:00"),d1=new Date(real[real.length-1].date+"T12:00");return {hit,t,w,st,lose,diff:Math.abs(w-st),weeks:Math.max(1,Math.round((d1-d0)/6048e5)),wk:Object.values(S.done).filter(v=>v!=="r").length,date:real[real.length-1].date}}
function goalCheck(){const g=goalInfo();if(!g||!g.hit)return;const key=g.t+"|"+(g.lose?"-":"+");if(S.goalHit===key)return;S.goalHit=key;save();logEv("goal_reached");goalShow(g)}
const goalN=v=>Math.abs(v-Math.round(v))<.05?String(Math.round(v)):kg(v);
function goalDate(d){const x=new Date(d+"T12:00");return `${x.getDate()} ${MES[x.getMonth()]} ${x.getFullYear()}`}
function goalShow(g){g=g||goalInfo();if(!g)return;const en=S.lang==="en";document.getElementById("goalLayer")?.remove();
  const el=document.createElement("div");el.id="goalLayer";el.className="gl";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-label",en?"Goal reached":"Meta atingida");
  const C=["#b8945f","#e2cfa8","#33291a","#d9776b","#8fb38a","#f3d27a"];let cf="";for(let i=0;i<260;i++){const w=6+Math.random()*5,h=Math.random()<.3?w:10+Math.random()*8;cf+=`<i style="left:${(Math.random()*100).toFixed(1)}%;width:${w.toFixed(0)}px;height:${h.toFixed(0)}px;background:${C[i%C.length]};${h===w?"border-radius:50%;":""}--dx:${(Math.random()*120-60).toFixed(0)}px;--r:${(Math.random()*900-450).toFixed(0)}deg;animation-duration:${(3.6+Math.random()*2.8).toFixed(2)}s;animation-delay:${(i<60?Math.random()*.8:Math.random()*8).toFixed(2)}s"></i>`}
  el.innerHTML=`<div class="cf">${cf}</div><h2>🎉 ${en?"You reached your goal!":"Atingiste a tua meta!"}</h2>
  <div class="gtk"><div class="top"><div class="nvlogo" aria-label="nevufit"><b>nevu</b><i>fit<em></em></i></div><span class="bdg">🎉 ${en?"GOAL":"META"}</span></div>
   <div class="lb">${en?"I REACHED":"CHEGUEI AOS"}</div><div class="big num">${goalN(g.t)}<small> kg</small></div><div class="cut"></div>
   <div class="sts"><div><span>${g.lose?(en?"LOST":"PERDI"):(en?"GAINED":"GANHEI")}</span><b class="num">${kg(g.diff)} kg</b></div><div><span>${en?"WEEKS":"SEMANAS"}</span><b class="num">${g.weeks}</b></div><div><span>${en?"WORKOUTS":"TREINOS"}</span><b class="num">${g.wk}</b></div></div>
   <div class="ft"><span>${goalDate(g.date)}</span><span>nevufit.com</span></div></div>
  <div class="gbt"><button class="btn press" data-a="goalShare">${I(IC.share,18,2.2)} ${en?"Share on social media":"Partilhar nas redes sociais"}</button><div class="row2"><button class="btn light press" data-a="goalSave">${en?"Save image":"Guardar imagem"}</button><button class="btn ghost press" data-a="goalClose">${en?"Close":"Fechar"}</button></div></div>`;
  document.body.appendChild(el);requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add("show")));
  try{navigator.vibrate&&navigator.vibrate([30,60,30,60,120])}catch(e){}haptic()}
function goalClose(){const el=document.getElementById("goalLayer");if(!el)return;el.classList.remove("show");setTimeout(()=>el.remove(),320)}
function goalCanvas(){const g=goalInfo();if(!g)return null;const en=S.lang==="en",W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d"),F='-apple-system,BlinkMacSystemFont,"SF Pro Display","Manrope",system-ui,sans-serif';
  x.fillStyle="#f3ede3";x.fillRect(0,0,W,H);
  const C=["#b8945f","#e2cfa8","#33291a","#d9776b","#8fb38a","#f3d27a"];let sd=7;const rnd=()=>(sd=(sd*9301+49297)%233280)/233280;
  for(let i=0;i<110;i++){const px=rnd()*W,py=rnd()*H;x.save();x.translate(px,py);x.rotate(rnd()*6.3);x.fillStyle=C[i%6];if(rnd()<.3){x.beginPath();x.arc(0,0,9,0,7);x.fill()}else x.fillRect(-8,-13,16,26);x.restore()}
  const cx=110,cy=95,cw=W-220,ch=H-190,r=64;x.save();x.shadowColor="rgba(40,25,10,.45)";x.shadowBlur=60;x.shadowOffsetY=24;x.fillStyle="#33291a";x.beginPath();x.roundRect(cx,cy,cw,ch,r);x.fill();x.restore();
  const L=cx+72;x.textBaseline="alphabetic";
  x.fillStyle="#f7f1e7";x.font=`800 112px ${F}`;x.letterSpacing="-5px";x.fillText("nevu",L,cy+170);x.fillStyle="#d8c29a";x.font=`800 112px ${F}`;x.fillText("fit",L,cy+262);const fw=x.measureText("fit").width;x.beginPath();x.arc(L+fw+22,cy+248,13,0,7);x.fill();
  x.letterSpacing="2px";x.font=`800 30px ${F}`;const bt="🎉 "+(en?"GOAL":"META"),bw=x.measureText(bt).width+48;x.fillStyle="rgba(243,210,122,.18)";x.beginPath();x.roundRect(cx+cw-72-bw,cy+80,bw,62,31);x.fill();x.fillStyle="#f3d27a";x.fillText(bt,cx+cw-72-bw+24,cy+122);
  x.fillStyle="#d8c29a";x.font=`700 36px ${F}`;x.letterSpacing="4px";x.fillText(en?"I REACHED":"CHEGUEI AOS",L,cy+420);
  x.fillStyle="#f7f1e7";x.letterSpacing="-14px";x.font=`900 300px ${F}`;const n=goalN(g.t);x.fillText(n,L-8,cy+680);const nw=x.measureText(n).width;x.letterSpacing="-2px";x.font=`800 100px ${F}`;x.fillText(" kg",L+nw-6,cy+680);
  const dy=cy+780;x.setLineDash([16,14]);x.strokeStyle="rgba(247,241,231,.25)";x.lineWidth=4;x.beginPath();x.moveTo(cx,dy);x.lineTo(cx+cw,dy);x.stroke();x.setLineDash([]);x.fillStyle="#f3ede3";for(const k of [cx,cx+cw]){x.beginPath();x.arc(k,dy,34,0,7);x.fill()}
  const col=(cw-144)/3,st=[[g.lose?(en?"LOST":"PERDI"):(en?"GAINED":"GANHEI"),kg(g.diff)+" kg"],[en?"WEEKS":"SEMANAS",String(g.weeks)],[en?"WORKOUTS":"TREINOS",String(g.wk)]];
  st.forEach(([a,b],i)=>{const sx=L+i*col;x.fillStyle="#d8c29a";x.font=`700 30px ${F}`;x.letterSpacing="2px";x.fillText(a,sx,dy+110);x.fillStyle="#f7f1e7";x.font=`800 62px ${F}`;x.letterSpacing="-1px";x.fillText(b,sx,dy+185)});
  x.fillStyle="#d8c29a";x.font=`600 32px ${F}`;x.letterSpacing="0px";x.fillText(goalDate(g.date),L,cy+ch-64);x.textAlign="right";x.fillText("nevufit.com",cx+cw-72,cy+ch-64);x.textAlign="left";
  return c}
function goalBlob(){return new Promise(res=>{const c=goalCanvas();if(!c)return res(null);c.toBlob(b=>res(b),"image/png")})}
async function goalSave(){const b=await goalBlob();if(!b)return;const u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download="nevufit-meta.png";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);haptic();toastMsg(S.lang==="en"?"Image saved":"Imagem guardada")}
async function goalShare(){const b=await goalBlob();if(!b)return;const en=S.lang==="en",f=new File([b],"nevufit-meta.png",{type:"image/png"}),txt=en?"I reached my goal with nevufit! 🎉 www.nevufit.com":"Atingi a minha meta com a nevufit! 🎉 www.nevufit.com";
  try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:txt});return}}catch(e){if(e&&e.name==="AbortError")return}
  goalSave()}
function toastMsg(t){let el=document.getElementById("toast");if(!el){el=document.createElement("div");el.id="toast";el.setAttribute("role","status");document.body.appendChild(el)}el.textContent=t;el.className="show";clearTimeout(toastMsg._t);toastMsg._t=setTimeout(()=>el.className="",3200)}
function remindersCard(){
  const st=pushState(),on=st==="on",day=DIAL[midDay(S.profile.days)];
  const sub=st==="install"?"No iPhone, adiciona primeiro a app ao ecrã principal.":st==="denied"?"As notificações estão bloqueadas. Ativa-as nas Definições do telemóvel.":st==="unsupported"?"Este navegador não suporta notificações.":S.lang==="en"?(on?`${day} at 9 am, if you haven't logged your weight that week yet.`:`A reminder halfway through your training week (${day} at 9 am).`):on?`${day[0].toUpperCase()+day.slice(1)} às 9h, se ainda não tiveres registado o peso nessa semana.`:`Um lembrete a meio da tua semana de treino (${day.toLowerCase()} às 9h).`;
  return `<div class="glass card stack" style="gap:10px"><div class="row" style="gap:12px;align-items:flex-start"><span class="pill acc" style="padding:8px;flex:none">${I(IC.bell||IC.scale,16,2.2)}</span><div style="flex:1;min-width:0"><b>Lembrete para registar o peso</b><span class="small muted" style="display:block">${sub}</span></div>
   ${st==="unsupported"||st==="denied"?"":`<button class="switch ${on?"on":""}" role="switch" aria-checked="${on}" aria-label="Lembrete para registar o peso" data-a="${st==="install"?"pushInstall":on?"pushOff":"pushOn"}"><i></i></button>`}</div></div>`;
}
function sheetInstall(){openSheet(`${sheetHead("Ativar lembretes no iPhone")}<div class="stack"><p class="muted" style="margin:0">No iPhone, as notificações só funcionam com a app instalada no ecrã principal.</p>
  <div class="glass card stack" style="gap:12px"><div class="row" style="gap:12px"><span class="stepn">1</span><span>No Safari, toca em <b>Partilhar</b> (o quadrado com a seta).</span></div><div class="row" style="gap:12px"><span class="stepn">2</span><span>Escolhe <b>Adicionar ao ecrã principal</b> e depois <b>Adicionar</b>.</span></div><div class="row" style="gap:12px"><span class="stepn">3</span><span>Abre a nevufit a partir do ícone e ativa os lembretes no <b>Perfil</b>.</span></div></div>
  <button class="btn press" data-a="closeSheet">Percebi</button></div>`)}
function weighDue(){const ld=lastWeighed();const ws=iso(weekStart(today));if(ld&&ld>=ws)return false;const dow=today.getDay(),mid=midDay(S.profile.days);const order=d=>(d+6)%7;return order(dow)>=order(mid)}
if("serviceWorker" in navigator&&location.protocol==="https:"){navigator.serviceWorker.addEventListener("message",e=>{if(e.data&&e.data.type==="weigh"){S.screen==="app"&&(S.tab="progresso",render(),setTimeout(sheetWeight,300))}})}
function renderSkeleton(){
  const row=()=>`<div class="row" style="gap:12px"><span class="sk" style="width:84px;height:84px;border-radius:18px;flex:none"></span><div class="stack" style="gap:8px;flex:1"><span class="sk sk-line" style="width:40%"></span><span class="sk sk-text" style="width:85%"></span><span class="sk sk-line" style="width:60%"></span></div></div>`;
  return `<div class="screen top-safe" aria-busy="true" aria-label="A carregar"><div class="head stack" style="gap:10px"><span class="sk sk-line" style="width:30%"></span><span class="sk" style="height:34px;width:55%;border-radius:10px"></span></div>
   <div class="sk" style="height:84px;border-radius:26px"></div>
   <div class="sk" style="height:190px;border-radius:30px"></div>
   <div class="grid2"><div class="sk" style="height:110px;border-radius:24px"></div><div class="sk" style="height:110px;border-radius:24px"></div></div>
   <div class="sk-card">${row()}</div><div class="sk-card">${row()}</div></div>`;
}
function render(){const dv=document.getElementById("device"),dl=document.querySelector(".sheet-wrap.open,.player.open");if(dl)return paint();keepFocus(dv,paint)}
function paint(){
  try{trackView()}catch(e){}
  const view=document.getElementById("view"),tabs=document.getElementById("tabs");view.classList.toggle("noanim",NOANIM);
  if(S.screen==="ob"){view.innerHTML=renderOB();tabs.innerHTML="";return}
  view.innerHTML=SYNCING?renderSkeleton():{hoje:renderHoje,treinos:renderTreinos,nutricao:renderNutricao,progresso:renderProgresso,perfil:renderPerfil}[S.tab]();
  requestAnimationFrame(fadeRows);requestAnimationFrame(()=>animSegs(view));
  if(!WEIGH_BANNER_DONE&&!SYNCING){WEIGH_BANNER_DONE=true;setTimeout(weighBanner,1400)}
  tabs.innerHTML=`<nav class="tabbar glass" aria-label="Separadores">${TABS.map(([k,l,ic])=>`<button class="tab ${S.tab===k?"on":""}" data-a="tab:${k}" aria-current="${S.tab===k?"page":"false"}">${I(ic,23,S.tab===k?2.2:1.9)}${l}</button>`).join("")}</nav>`;
}

/* ---------- sheets ---------- */
/* Janelas (folhas e treino): enquanto uma está aberta, o que fica por trás não recebe foco; ao fechar, o foco volta a quem a abriu. */
let DLG_BACK=null;
const actOf=el=>el&&el.dataset&&el.dataset.a?[el.dataset.a,el.dataset.k||"",el.dataset.d||""].join("|"):"";
const byAct=(root,a)=>a?[...root.querySelectorAll("[data-a]")].find(e=>actOf(e)===a&&!e.disabled)||null:null;
function dlgName(d){const h=[...d.querySelectorAll("h1,h2,h3,b")].find(e=>e.textContent.trim());if(h){if(!h.id)h.id=d.id+"Title";d.setAttribute("aria-labelledby",h.id)}else d.removeAttribute("aria-labelledby")}
function dlgOpen(d){const a=document.activeElement;if(!document.querySelector(".sheet-wrap.open,.player.open"))DLG_BACK=a&&a!==document.body?{el:a,act:actOf(a)}:null;
  for(const id of ["view","tabs"])document.getElementById(id).inert=true;d.inert=false;dlgName(d);if(!d.contains(document.activeElement))d.focus({preventScroll:true})}
function dlgClose(d){const had=d.contains(document.activeElement)||document.activeElement===document.body;d.inert=true;
  if(document.querySelector(".sheet-wrap.open,.player.open"))return;
  for(const id of ["view","tabs"])document.getElementById(id).inert=false;
  const b=DLG_BACK;DLG_BACK=null;if(!had||!b)return;const el=b.el.isConnected?b.el:byAct(document.getElementById("device"),b.act);if(el&&el.tagName!=="INPUT")el.focus({preventScroll:true})}
/* volta a pôr o foco no mesmo botão depois de um innerHTML novo */
function keepFocus(root,paint,fallback){const a=document.activeElement,on=a&&root.contains(a)&&a!==root,act=on?actOf(a):"";paint();if(!on||root.contains(document.activeElement))return;const el=byAct(root,act)||fallback;if(el)el.focus({preventScroll:true})}
function openSheet(html){const b=document.getElementById("sheetBody"),d=document.getElementById("sheet"),w=document.getElementById("sheetWrap");keepFocus(b,()=>{b.innerHTML=html},d);b.scrollTop=0;if(w.classList.contains("open"))dlgName(d);else{dlgOpen(d);w.classList.add("open")}requestAnimationFrame(()=>animSegs(b))}
function closeSheet(){const w=document.getElementById("sheetWrap");if(!w.classList.contains("open"))return;w.classList.remove("open");dlgClose(document.getElementById("sheet"))}
const sheetHead=t=>`<div class="row between" style="margin-bottom:12px"><h2 class="title2">${t}</h2><button class="xbtn press" data-a="closeSheet" aria-label="Fechar">${I(IC.x,16,2.4)}</button></div>`;
function recVerCard(r,date,canEdit){const N=rnum(r,date),v=N.ver,today_=date===iso(today);
  if(!canEdit)return "";
  if(!v)return `<button class="btn light press" data-a="recEdit:${r.id}:${date}">${I(IC.pencil,16,2.4)} <span>Editar alimentos</span></button>`;
  return `<div class="glass card stack" style="gap:8px"><div class="row between" style="gap:8px"><b class="row" style="gap:6px">${I(IC.pencil,15,2.4)} ${v.day?`<span>Alterada</span> <span>${today_?"hoje":"em "+editDayLabel(date)}</span>`:`<span>A tua versão</span>`}</b><span class="small num"><b>${N.kcal}</b> kcal</span></div>
   <div class="stack" style="gap:2px">${v.items.map(x=>`<div class="row between small"><span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(x.n)}</span><span class="muted num" style="flex:none;margin-left:10px">${fnum(x.g)} g</span></div>`).join("")}</div>
   <span class="tiny muted">${v.day?"Só neste dia. Nos outros dias a receita fica como estava.":"É assim que esta receita aparece sempre: no plano, nas calorias do dia e na lista de compras."}</span>
   <div class="stack" style="gap:4px"><button class="btn light sm press" data-a="recEdit:${r.id}:${date}">Editar alimentos</button><button class="btn ghost sm press" data-a="${v.day?"recDayUndo":"recRevert"}:${r.id}:${date}">${v.day?"Desfazer a alteração deste dia":"Voltar à receita original"}</button></div></div>`}
function sheetRecipe(id,date){
  date=date&&/^\d{4}-\d{2}-\d{2}$/.test(date)?date:iso(today);
  const r=RECIPES.find(x=>x.id===id),a=adapt(r),N=rnum(r,date),canEdit=!(!premium()&&RECIPES.indexOf(r)>=2)&&!a.hidden;const hasAlg=(S.profile.excl||[]).some(k=>ALLERGENS.some(x=>x[0]===k));
  openSheet(`${sheetHead(r.meal)}<div class="stack"><div class="photo-hero"><div class="bgimg" style="background-image:url(${a.img})"></div><img src="${a.img}" alt="${esc(a.name)}"></div>
   <h2 style="font-size:22px">${a.name}</h2><div class="stack" style="gap:6px"><span class="eyebrow">Neste prato</span><div class="tags lg">${a.tags.map(x=>`<span>${x}</span>`).join("")}</div></div>${a.adapted?`<div class="glass card stack" style="gap:6px;background:rgba(55,184,90,.08)"><b style="color:#1f8a3e">Adaptada às tuas preferências</b>${a.changes.map(([f,t])=>`<span class="small"><span class="muted" style="text-decoration:line-through">${f}</span> → <b>${t}</b></span>`).join("")}${a.removed.map(f=>`<span class="small"><span class="muted" style="text-decoration:line-through">${f}</span> (retirado)</span>`).join("")}<span class="tiny muted">${a.approx?"A foto mostra uma versão próxima: alguns ingredientes trocados não aparecem na imagem. ":"A foto mostra o prato já com as tuas trocas. "}Os valores nutricionais são da receita original (aproximados).</span></div>`:""}
   <div class="row" style="gap:8px;flex-wrap:wrap"><span class="pill">${I(IC.clock,13,2.2)} ${r.min} min</span><span class="pill">${I(IC.flame,13,2.2)} ${N.kcal} kcal</span>${r.goals.map(g=>`<span class="pill acc">${GOALS[g].short}</span>`).join("")}</div>
   <div class="glass card row" style="justify-content:space-around;text-align:center">${[["Proteína",N.p,MACRO_COL.p],["Hidratos",N.c,MACRO_COL.c],["Gordura",N.f,MACRO_COL.f]].map(([l,v,c])=>`<div><div class="title2 num">${v} g</div><span class="tiny muted" style="display:inline-flex;align-items:center;gap:5px"><i class="mdot" style="background:${c}"></i>${l}</span></div>`).join("")}</div>
   ${recVerCard(r,date,canEdit)}
   ${r.adv?`<div class="glass card stack" style="gap:4px"><b class="row" style="gap:6px">${I(IC.flame,15,2.2)} Vantagem desportiva</b><span class="small muted">${esc(S.lang==="en"&&RECIPES_EN[r.id]&&RECIPES_EN[r.id].adv||r.adv)}</span></div>`:""}
   ${!premium()&&RECIPES.indexOf(r)>=2?"":`<button class="btn press ${isEaten(r.id)?"light":""}" data-a="eatS:${r.id}">${I(IC.check,16,2.6)} ${isEaten(r.id)?"Comida hoje · desfazer":"Marcar como comida hoje"}</button>`}
   ${!premium()&&RECIPES.indexOf(r)>=2?"":recipeShopBox(r)}
   <div class="glass card"><b>${N.ver?"Ingredientes da receita original":"Ingredientes · 1 porção"}</b><div style="margin-top:6px">${a.ing.map(x=>`<button class="ing" data-a="ing"><span class="cb">${I(IC.check,13,3)}</span><span>${x}</span></button>`).join("")}</div></div>
   <div class="glass card"><b>Preparação</b><ol class="steps" style="margin-top:8px">${a.steps.map(s=>`<li>${s}</li>`).join("")}</ol></div>${hasAlg?`<div class="warn">${I(IC.lock,16,2.2)}<span>Tens alergias registadas: confirma sempre os rótulos dos produtos, porque alguns podem conter vestígios. Em caso de alergia grave, segue as indicações do teu médico.</span></div>`:""}</div>`);
}
function fxImg(id,cls){return `<span class="gifbox photo ${cls||""}"><img src="${MEDIA}exv/${id}.jpg" alt="" aria-hidden="true" loading="lazy"></span>`}
function fxSec(){
  const l=FLOWS.filter(f=>FXF==="todas"||f.c===FXF);
  return `<div class="row between sechead"><h2 class="title2 sec">Yoga e Pilates</h2></div>
   <div class="chips chiprow">${[["todas","Todas"],["yoga","Yoga"],["pil","Pilates"]].map(([k,t])=>`<button class="chip press ${FXF===k?"sel":""}" style="white-space:nowrap" data-a="fxf:${k}" aria-pressed="${FXF===k}">${t}</button>`).join("")}</div>
   <div class="stack" style="gap:var(--gap-list)">${l.map(f=>{const lk=flowLocked(f);return `<button class="flowc glass press" data-a="flow:${f.id}">${fxImg(f.ex[f.ex.length>2?2:0],"fthumb")}<span class="fbody"><span class="tiny muted fey"><span>${f.c==="yoga"?"Yoga":"Pilates"}</span> · <span class="num">${flowMins(f)}</span> <span>min</span></span><b class="fname">${S.lang==="en"?f.en:f.n}</b><span class="tags">${fxT(f,"z").map(z=>`<span>${z}</span>`).join("")}</span></span>${lk?`<span class="crown fcorner" aria-label="Premium">${I(IC.crown,16,1.6)}</span>`:f.free?`<span class="fbadge">Grátis</span>`:""}</button>`}).join("")}</div>`;
}
function sheetFlow(id){
  const f=FLOWS.find(x=>x.id===id);if(!f)return;const lk=flowLocked(f);
  openSheet(`${sheetHead(S.lang==="en"?f.en:f.n)}<div class="stack">
   <div class="row" style="gap:8px;flex-wrap:wrap"><span class="pill acc">${f.c==="yoga"?"Yoga":"Pilates"}</span><span class="pill">${I(IC.clock,13,2.2)} <span class="num">${flowMins(f)}</span> <span>min</span></span><span class="pill"><span class="num">${f.ex.length}</span> <span>exercícios</span></span></div>
   <p class="small muted" style="margin:0 2px">Segue a modelo ao teu ritmo. Toca num exercício para veres os passos, a respiração e os erros comuns.</p>
   <div class="glass" style="padding:4px">${f.ex.map(x=>`<button class="exrow press" data-a="fx:${x}">${fxImg(x,"thumb")}<span style="flex:1;min-width:0"><b style="display:block">${fxName(x)}</b><span class="small muted"><span class="num">${fxSecs(x)}</span> <span>s</span>${FX[x].two?` · <span>os dois lados</span>`:""}</span></span><span class="chev">${I(IC.chev,16,2.2)}</span></button>`).join("")}</div>
   <button class="btn press" data-a="${lk?"paywall":"fstart:"+f.id}">${lk?I(IC.crown,16,1.6)+" <span>Disponível no Premium</span>":I(IC.play,15)+" <span>Começar</span>"}</button>
   <p class="tiny muted" style="margin:0 2px">Se sentires dor, para. Na gravidez, com tensão alta ou lesões, fala primeiro com o teu médico.</p></div>`);
}
function sheetFx(id){
  const x=FX[id];if(!x)return;
  openSheet(`${sheetHead(fxName(id))}<div class="stack"><span class="exmedia fxvid"><span class="gifbox vidbox"><video src="${MEDIA}exv/${id}.mp4" poster="${MEDIA}exv/${id}.jpg" autoplay muted loop playsinline preload="auto" aria-label="Demonstração em vídeo: ${esc(fxName(id))}"></video></span></span>
   <div class="row" style="gap:8px;flex-wrap:wrap"><span class="pill">${x.o}</span><span class="pill">${I(IC.clock,13,2.2)} <span class="num">${fxSecs(id)}</span> <span>s</span></span><span class="pill">${x.l===1?"Nível 1":"Nível 2"}</span>${x.two?`<span class="pill acc">Os dois lados</span>`:""}</div>
   <div class="tags lg">${fxT(x,"z").map(z=>`<span>${z}</span>`).join("")}</div>
   <div class="glass card"><b>Como fazer</b><ol class="steps" style="margin-top:8px">${fxT(x,"s").map(s=>`<li>${s}</li>`).join("")}</ol></div>
   <div class="glass card stack" style="gap:10px"><b>Respiração</b><div class="fxbr"><span class="in"><b>Inspira</b><span>${fxT(x,"b")[0]}</span></span><span class="out"><b>Expira</b><span>${fxT(x,"b")[1]}</span></span></div></div>
   <div class="glass card"><b>Erros comuns</b><ul class="fxerr">${fxT(x,"e").map(s=>`<li>${s}</li>`).join("")}</ul></div>
   <div class="fxlv"><span class="glass"><b>Mais fácil</b><span>${fxT(x,"f")}</span></span><span class="glass"><b>Mais difícil</b><span>${fxT(x,"d")}</span></span></div>
   <div class="warn">${I(IC.lock,16,2.2)}<span>Se sentires dor, para. Na gravidez, com tensão alta, glaucoma ou lesões, fala primeiro com o teu médico.</span></div></div>`);
}
function startFlow(id){
  const f=FLOWS.find(x=>x.id===id);if(!f)return;if(flowLocked(f)){openSheet(sheetHead("")+renderPaywall(true));return}
  const d={name:S.lang==="en"?f.en:f.n,flow:f.c,ex:f.ex.map(x=>({id:x,sets:1,secs:fxSecs(x),rest:FX_GAP}))};
  const steps=[];d.ex.forEach((e,ei)=>{steps.push({kind:"work",e,ei,s:1});if(ei<d.ex.length-1)steps.push({kind:"rest",secs:e.rest,next:d.ex[ei+1]})});
  PL={day:"f:"+f.c,d,steps,k:0,left:0};playerPaused=false;logEv("workout_start",{name:String(f.n).slice(0,60)});closeSheet();setStep(0);openPlayer();
}
function exNm(id){return EX[id]?EX[id].name:FX[id]?fxName(id):""}
function brText(){if(!PL)return "";const st=PL.steps[PL.k];if(!st||st.kind!=="work"||!FX[st.e.id])return "";const el=st.e.secs-PL.left;const ex=Math.floor(el/4)%2;return S.lang==="en"?(ex?"Breathe out…":"Breathe in…"):(ex?"Expira…":"Inspira…")}
function sheetEx(id){
  const e=EX[id];
  openSheet(`${sheetHead(e.name)}<div class="stack"><span class="exmedia">${media(id)}</span><div class="row" style="gap:8px;flex-wrap:wrap"><span class="pill acc">${e.muscles}</span>${e.place==="gin"?'<span class="pill">Ginásio</span>':'<span class="pill">Em casa</span>'}</div>
   <button class="btn ${isFav(id)?"dark":"dark lt"} press" data-a="favS:${id}">${I(IC.heart,16,2.2)} <span>${isFav(id)?"Nos meus favoritos":"Adicionar aos favoritos"}</span></button>
   <div class="glass card"><b>Como fazer</b><ol class="steps" style="margin-top:8px">${e.cues.map(c=>`<li>${c}</li>`).join("")}</ol></div>${e.weights?`<p class="small muted" style="margin:0">Sem halteres? Usa duas garrafas de água de 1,5 L.</p>`:""}</div>`);
}
function sheetDay(i){
  const d=plan()[i],g=GOALS[S.profile.goal];
  openSheet(`${sheetHead("Dia "+(i+1))}<div class="stack"><div class="hero" style="background:${g.grad};padding:18px"><h2>${d.name}</h2><div class="meta" style="margin-top:6px"><span>${mins(S.profile.minutes)}</span><span>${d.ex.length} exercícios</span><span>${LEVELS[S.profile.level]}</span></div></div>
   <div class="glass" style="padding:4px">${d.ex.map(e=>`<button class="exrow" data-a="ex:${e.id}">${media(e.id,"thumb")}<span style="flex:1"><b style="display:block">${EX[e.id].name}${e.fav?` <span style="color:#b8495f">${I(IC.heart,12,2.4)}</span>`:""}</b><span class="small muted num">${rxText(e)} · descanso ${e.rest} s</span></span><span class="chev">${I(IC.chev,16,2.2)}</span></button>`).join("")}</div>
   <button class="btn press" data-a="start:${i}">${I(IC.play,15)} Começar treino</button></div>`);
}
function sheetWeight(){
  const w=curWeight();
  openSheet(`${sheetHead("Registar peso")}<div class="stack"><p class="muted" style="margin:0">Pesa-te sempre no mesmo dia da semana, de manhã e em jejum, para comparar melhor.</p>
   <div class="glass card row" style="justify-content:center;gap:16px"><button class="cbtn press" data-a="wbump:-1" aria-label="Menos 500 g">${I("<path d='M5 12h14'/>",20,2.6)}</button><div style="text-align:center"><input id="wIn" inputmode="decimal" value="${kg(w)}" aria-label="Peso em kg" class="bignum"><div class="muted small">kg</div></div><button class="cbtn press" data-a="wbump:1" aria-label="Mais 500 g">${I(IC.plus,20,2.6)}</button></div>
   <button class="btn press" data-a="saveW">Guardar</button></div>`);
}

function sheetExcl(){openSheet(`${sheetHead("Alergias e preferências")}<div class="stack" style="gap:var(--gap-list)" id="exclBox"><p class="muted small" style="margin:0">As receitas trocam estes alimentos por alternativas. Se não houver alternativa, a receita deixa de aparecer.</p>${exclChips()}<button class="btn press" data-a="closeSheet" style="margin-top:6px">Guardar</button></div>`)}
function refreshExcl(){if(document.getElementById("sheetWrap").classList.contains("open")){const sc=document.getElementById("sheetBody").scrollTop;sheetExcl();document.getElementById("sheetBody").scrollTop=sc;softRender()}else softRender()}
/* ---------- player ---------- */
let PL=null,tick=null;
function startWorkout(i){
  const d=i==="r"?ROUTINE:plan()[i];const steps=[];
  d.ex.forEach((e,ei)=>{for(let s=1;s<=e.sets;s++){steps.push({kind:"work",e,ei,s});const last=ei===d.ex.length-1&&s===e.sets;if(!last)steps.push({kind:"rest",secs:e.rest,next:s<e.sets?e:d.ex[ei+1]});}});
  PL={day:i,d,steps,k:0,left:0};playerPaused=false;logEv("workout_start",{name:String(d.name||"").slice(0,60)});closeSheet();setStep(0);openPlayer();
}
function setStep(k){
  PL.k=k;const st=PL.steps[k];PL.left=st.kind==="rest"?st.secs:(st.e.secs||0);renderPlayer();
  clearInterval(tick);if(PL.left)tick=setInterval(()=>{if(playerPaused)return;PL.left--;if(PL.left<=0){clearInterval(tick);nextStep();}else{const el=document.getElementById("tLeft");if(el)el.textContent=PL.left;const br=document.getElementById("brTxt");if(br)br.textContent=brText()}},1000);
}
function nextStep(){if(PL.k<PL.steps.length-1)setStep(PL.k+1);else finishWorkout()}
function renderPlayer(){const d=document.getElementById("player");keepFocus(d,paintPlayer,d);dlgName(d)}
function paintPlayer(){
  const el=document.getElementById("player"),st=PL.steps[PL.k];const nEx=PL.d.ex.length;
  el.classList.toggle("restbg",st.kind==="rest");el.classList.toggle("vidmode",st.kind==="work"&&(VID.has(st.e.id)||!!FX[st.e.id]));
  const top=`<div class="top-safe" style="padding-top:max(env(safe-area-inset-top),56px)"><div class="row between"><button class="xbtn press" data-a="quit" aria-label="Sair do treino">${I(IC.x,16,2.4)}</button><b class="ptitle">${PL.d.name}</b><span class="small muted num pcount">${PL.k+1}/${PL.steps.length}</span></div><div class="pbar">${PL.d.ex.map((_,i)=>`<i class="${i<(st.kind==="work"?st.ei:(PL.steps[PL.k-1]?.ei??0))+ (st.kind==="rest"?1:0)?"on":""}"></i>`).join("")}</div></div>`;
  if(st.kind==="rest"){
    el.innerHTML=`${top}<div class="stagefig enter" style="text-align:center"><div><span class="eyebrow" style="color:#1f8a3e">Descanso</span><div class="timer num" id="tLeft">${PL.left}</div><span class="muted">segundos</span><div class="glass card row" style="margin-top:22px;gap:12px;text-align:left">${FX[st.next.id]?fxImg(st.next.id,"thumb"):media(st.next.id,"thumb")}<div><span class="tiny muted" style="font-weight:700">A SEGUIR</span><b style="display:block">${exNm(st.next.id)}</b><span class="small muted num">${FX[st.next.id]?st.next.secs+" s"+(FX[st.next.id].two?" · ":""):rxText(st.next)}</span>${FX[st.next.id]&&FX[st.next.id].two?`<span class="small muted">os dois lados</span>`:""}</div></div></div></div>
     <div class="ctrl" style="justify-content:center"><button class="btn light press" style="width:auto;padding:0 20px" data-a="addrest">+10 s</button><button class="btn press" style="width:auto;padding:0 26px" data-a="pnext">Saltar descanso</button></div>`;
  }else{
    const e=st.e,fx=FX[e.id],ex=EX[e.id]||{name:fxName(e.id),cues:["",fx?fxT(fx,"s")[1]:""]};
    const vm=VID.has(e.id)||!!fx;
    el.innerHTML=`${vm?`<div class="pvid"><video src="${MEDIA}exv/${e.id}.mp4" poster="${MEDIA}exv/${e.id}.jpg" ${playerPaused?"":"autoplay"} muted loop playsinline preload="auto" aria-label="Demonstração em vídeo: ${ex.name}"></video></div>`:""}${top}<div class="stagefig">${vm?"":media(e.id)}</div>
     <div class="stack enter ${vm?"vpanel":""}" style="gap:12px"><div>${vm?`<span class="ptname">${PL.d.name}</span>`:""}<span class="eyebrow">${fx?`Exercício ${st.ei+1} de ${nEx}${fx.two?" · os dois lados":""}`:`Exercício ${st.ei+1} de ${nEx} · série ${st.s} de ${e.sets}`}</span><h1 style="font-size:30px;font-weight:800">${ex.name}</h1>${fx?`<span class="brpill" aria-live="off"><i></i><b id="brTxt">${brText()}</b></span>`:""}<span class="muted">${ex.cues[1]}</span></div>
     <div class="row between"><div>${e.secs?`<span class="timer num" id="tLeft">${PL.left}</span><span class="muted"> s</span>`:`<span class="timer num">${e.reps}</span><span class="muted"> repetições</span>`}</div>
      <div class="ctrl"><button class="cbtn press" data-a="pprev" aria-label="Anterior">${I(IC.prev,18,2.2)}</button>${e.secs?`<button class="cbtn press" data-a="ppause" aria-label="${playerPaused?"Retomar":"Pausar"}" style="background:var(--ink);color:var(--bg)">${I(playerPaused?IC.play:IC.pause,20,2.6)}</button>`:""}<button class="cbtn press" data-a="pnext" aria-label="Seguinte" style="${e.secs?"":"background:var(--accent);color:var(--on-accent,#fff);width:auto;padding:0 20px;border-radius:28px;font-weight:700;display:inline-flex;gap:6px;white-space:nowrap"}">${e.secs?I(IC.next,18,2.2):"Feito "+I(IC.check,18,2.8)}</button></div></div></div>`;
  }
}
function finishWorkout(){
  clearInterval(tick);if(Number.isInteger(PL.day))S.done[iso(today)]=PL.day;logWorkout(PL.day);logEv("workout_done",{name:String(PL.d.name||"").slice(0,60)});save();
  const el=document.getElementById("player");el.classList.remove("restbg");
  const cols=["#ff6f91","#37b85a","#ffb36b","#7cc8ff","#ffd84d"];
  el.innerHTML=`<div class="confetti">${Array.from({length:36},(_,i)=>`<i style="left:${Math.random()*100}%;background:${cols[i%5]};animation-delay:${Math.random()*.6}s;animation-duration:${2+Math.random()*1.4}s"></i>`).join("")}</div>
   <div class="stagefig enter" style="text-align:center"><div class="stack" style="align-items:center"><div class="done-demo">${PL.d.flow?fxImg(PL.d.ex[PL.d.ex.length-1].id):media("polichinelos")}</div><h1 style="font-size:32px;font-weight:800">Treino concluído!</h1><p class="muted" style="margin:0;max-width:28ch">${PL.d.name} · ${PL.d.ex.length} exercícios. Mais um passo para o teu objetivo.</p>
   <div class="glass card row" style="gap:14px;margin-top:8px">${ring(Math.min(1,weekDone()/S.profile.days),56)}<div style="text-align:left"><b class="num">${weekDone()} de ${S.profile.days}</b><div class="small muted">treinos esta semana</div></div></div></div></div>
   <button class="btn press" data-a="closePlayer">Fechar</button>`;
}
function openPlayer(){const d=document.getElementById("player");if(!d.classList.contains("open")){dlgOpen(d);d.classList.add("open")}}
function closePlayer(){clearInterval(tick);const d=document.getElementById("player");d.classList.remove("open");PL=null;render();dlgClose(d)}

/* ---------- actions ---------- */
function readInputs(){document.querySelectorAll("[data-in]").forEach(inp=>{const v=parseFloat(inp.value.replace(",","."));if(!isNaN(v))S.profile[inp.dataset.in]=v});const n=document.querySelector("[data-name]");if(n)S.profile.name=n.value.trim().slice(0,30)}
function clampProfile(){const p=S.profile;p.age=Math.round(Math.min(90,Math.max(14,p.age)));p.height=Math.round(Math.min(210,Math.max(130,p.height)));p.weight=Math.min(200,Math.max(35,p.weight));p.target=Math.round(Math.min(200,Math.max(35,p.target)))}
document.addEventListener("click",ev=>{
  const el=ev.target.closest("[data-a]");if(!el)return;const a=el.dataset.a;const [cmd,arg,arg2]=a.split(":");
  try{trackTap(cmd,arg)}catch(e){}
  if(cmd==="regM"){const bd=regBounds();const c=Number.isInteger(S.regM)?S.regM:bd.max;S.regM=Math.max(bd.min,Math.min(bd.max,c+(+arg||0)));softRender();return}
  if(cmd==="goalShare"){goalShare();return}if(cmd==="goalSave"){goalSave();return}if(cmd==="goalClose"){goalClose();return}if(cmd==="histBuy"){toastMsg(S.lang==="en"?"Payments are not active yet":"Os pagamentos ainda não estão ativos");return}
  if(cmd==="histOpen"){HIST_OPEN=new Set();sheetHist();return}
  if(cmd==="histP"){S.histP=arg;save();sheetHist();return}
  if(cmd==="histM"){S.histM=a.slice(6);save();sheetHist();return}
  if(cmd==="histTog"){const d=a.slice(8);HIST_OPEN.has(d)?HIST_OPEN.delete(d):HIST_OPEN.add(d);sheetHist(true);return}
  if(cmd==="shopOpen"){sheetShop();return}if(cmd==="mplanOpen"){S.mpDay=null;sheetMplan();return}
  if(cmd==="shopTog"){const it=shopState().items[+arg];if(it){it.done=!it.done;save();schedulePush();haptic();const b=document.getElementById("sheetBody"),y=b?b.scrollTop:0;sheetShop();if(b)b.scrollTop=y;softRenderKeep()}return}
  if(cmd==="shopShare"){shopShare();return}
  if(cmd==="shopClear"){const sh=shopState();sh.items=sh.items.filter(x=>!x.done||x.sec==="casa");save();schedulePush();sheetShop();softRenderKeep();return}
  if(cmd==="shopReset"){if(confirmTwice("shopReset")){S.shop={items:[]};save();schedulePush();sheetShop();softRenderKeep()}else toastMsg(S.lang==="en"?"Tap again to delete the whole list":"Toca outra vez para apagar a lista toda");return}
  if(cmd==="shopAddMan"){shopAddMan();return}
  if(cmd==="shopRm"){shopRmRecipe(arg);sheetShop();softRenderKeep();return}
  if(cmd==="shopN"){S.shopN=+arg;sheetRecipe(arg2);return}
  if(cmd==="shopAddR"){const n=S.shopN||1;shopAdd(arg,n);haptic();toastMsg(S.lang==="en"?"Added to your shopping list":"Adicionado à lista de compras");sheetRecipe(arg);softRenderKeep();return}
  if(cmd==="mpDay"){S.mpDay=+arg;sheetMplan();return}
  if(cmd==="mpSwap"){mpSwap(+arg,arg2);softRenderKeep();return}
  if(cmd==="mpShop"){mpShop();softRenderKeep();return}
  if(cmd==="mpNew"){mpState(true);S.mpDay=null;sheetMplan();softRenderKeep();return}
  if(cmd==="ctheme"){S.ctheme=CTHEMES.some(t=>t[0]===arg)?arg:"aveia";applyTheme();save();if(uid)pushAll();softRender();return}
  if(S.screen==="ob")readInputs();
  switch(cmd){
   case "next":if(S.editOne){S.editOne=false;clampProfile();S.screen="app";break}S.step++;break;
   return;
   case "otpSend":doOtpSend();return;
   case "otpVerify":doOtpVerify();return;
   case "otpPaste":otpPaste();return;
   case "tipNext":tipNext();return;
   case "otpEmail":AUTH.stage="";AUTH.msg="";AUTH.until=0;softRender();return;
   case "toSignup":AUTH.msg="";AUTH.stage="";S.step=10;softRender();return;
   case "accNow":AUTH.msg="";AUTH.stage="";S.accFrom="plan";S.step=10;break;
   case "accSkip":if(S.accFrom==="app"){S.screen="app"}else S.step=9;break;
   case "login":AUTH.msg="";AUTH.stage="";S.accFrom=S.screen==="app"?"app":(S.step===0?"intro":"plan");S.screen="ob";S.step=11;break;
   case "editProfile":sheetProfile();return;
   case "saveProfile":saveProfile();return;
   case "newAccount":AUTH.msg="";AUTH.stage="";S.accFrom="app";S.screen="ob";S.step=10;break;
   case "logout":{const lang=S.lang;if(BACKEND){uid=null;sb.auth.signOut()}try{localStorage.removeItem("nevufit")}catch(e){}S=structuredClone(DEF);S.lang=lang;S.step=11;S.accFrom="intro";AUTH.stage="";AUTH.msg="";AUTH.email="";applyLang();applyTheme();save(true);render();document.querySelector("#view .screen")?.scrollTo(0,0);return}
   case "edit":S.editOne=true;S.screen="ob";S.step=+arg;break;
   case "theme":S.theme=arg;applyTheme();save();softRender();return;
   case "lang":S.lang=arg;applyLang();save();closeSheet();render();pushSync();return;
   case "excl":{const ex=new Set(S.profile.excl||[]);ex.has(arg)?ex.delete(arg):ex.add(arg);S.profile.excl=[...ex];save();refreshExcl();return;}
   case "addOther":{const i=document.getElementById("otherIn");const v=(i&&i.value||"").trim().slice(0,30);if(!v)return;S.profile.other=[...(S.profile.other||[]),v];save();refreshExcl();return;}
   case "rmOther":S.profile.other=(S.profile.other||[]).filter((_,i)=>i!==+arg);save();refreshExcl();return;
   case "editExcl":sheetExcl();return;
   case "back":if(S.editOne){S.editOne=false;S.screen="app";break}S.step=S.step===11||S.step===10?(S.accFrom==="app"?(S.screen="app",S.step):S.accFrom==="intro"?0:8):Math.max(0,S.step===8?6:S.step-1);break;
   case "set":S.profile[arg]=isNaN(+arg2)?arg2:+arg2;save();softRender();if(arg==="days")pushSync();return;
   case "bump":{haptic();const k=el.dataset.k;S.profile[k]=+(S.profile[k]+ +el.dataset.d).toFixed(1);clampProfile();save();const inp=document.getElementById("in-"+k);if(inp)inp.value=dec(S.profile[k]);if(S.screen==="app")softRender();return;}
   case "build":clampProfile();if(S.editOne){S.editOne=false;S.screen="app";save();render();return}seedWeights();S.step=7;save();render();setTimeout(()=>{if(S.step===7){S.step=8;save();render()}},reduce?600:3400);return;
   case "plan":S.plan=arg;save();if(S.screen==="ob")softRender();else openSheet(sheetHead("")+renderPaywall(true));return;
   case "subscribe":{const plan=S.plan==="mensal"?"mensal":"anual";haptic();
     if(!BACKEND){startSub(plan);toastMsg(S.sub==="trial"?"Teste grátis ativo até "+dShort(S.trialEnd):"Premium ativo");closeSheet();if(S.screen==="ob"){S.screen="app";S.tab="hoje"}break}
     if(!uid){S.payAfter=plan;closeSheet();AUTH.msg="";AUTH.stage="";S.accFrom=S.screen==="app"?"app":"plan";S.screen="ob";S.step=10;toastMsg(S.lang==="en"?"Create your account first, so Premium works on any phone":"Cria primeiro a tua conta, para o Premium funcionar em qualquer telemóvel");break}
     closeSheet();startCheckout(plan);return}
   case "free":S.sub="free";closeSheet();if(S.screen==="ob"){S.screen="app";S.tab="hoje"}break;
   case "tab":{const from=TABS.findIndex(t=>t[0]===S.tab),to=TABS.findIndex(t=>t[0]===arg);S.tab=arg;closeSheet();save();render();const sc=document.querySelector("#view .screen");if(sc){sc.scrollTo(0,0);if(from!==to)sc.classList.add(to>from?"tabin-r":"tabin-l")}const tb=document.querySelector(".tab.on");tb&&tb.classList.add("tabpop");haptic();return}
   case "day":sheetDay(+arg);return;
   case "ex":sheetEx(arg);return;
   case "recipe":sheetRecipe(arg,arg2);return;
   case "recEdit":startRecEdit(arg,arg2);return;
   case "rscope":if(S.dEdit&&S.dEdit.k==="r"){S.dEdit.scope=arg==="dia"?"dia":"sempre";save(true);sheetDish()}return;
   case "recRevert":{if(S.myRec)delete S.myRec[arg];save();softRender();sheetRecipe(arg,arg2);toastMsg(S.lang==="en"?"Back to the original recipe":"Receita original reposta");return}
   case "recDayUndo":{if(S.recDay&&S.recDay[arg2]){delete S.recDay[arg2][arg];if(!Object.keys(S.recDay[arg2]).length)delete S.recDay[arg2]}save();softRender();sheetRecipe(arg,arg2);return}
   case "manageSub":sheetManage();return;
   case "cancelAsk":sheetCancel();return;
   case "billPortal":openPortal();return;
   case "pauseSub":if(BACKEND&&uid){billingAct("pause",{months:+arg||1},()=>"Subscrição em pausa até "+dShort(S.pauseUntil));return}{S.prevSub=S.sub==="trial"?"active":S.sub;S.sub="paused";S.pauseUntil=iso(addMonths(nowDay(),+arg||1));closeSheet();toastMsg("Subscrição em pausa até "+dShort(S.pauseUntil));pushSync();break;}
   case "halfOff":if(BACKEND&&uid){billingAct("half",null,()=>"Feito: 3 meses a metade do preço");return}{S.halfUntil=iso(addMonths(nowDay(),3));closeSheet();toastMsg("Feito: 3 meses a metade do preço");pushSync();break;}
   case "cancelSub":if(BACKEND&&uid){logEv("sub_cancel");billingAct("cancel",null,()=>S.cancelAt?"Subscrição cancelada. Continuas com o Premium até "+dShort(S.cancelAt)+".":"Subscrição cancelada");return}{logEv("sub_cancel");S.sub="free";S.trialEnd=null;S.subPromo=null;S.subPrice=null;S.halfUntil=null;closeSheet();toastMsg("Subscrição cancelada");pushSync();break;}
   case "resumeSub":if(BACKEND&&uid){billingAct("resume",null,()=>"Bem-vinda de volta!");return}{S.sub=S.prevSub||"active";S.pauseUntil=null;toastMsg("Bem-vinda de volta!");pushSync();break;}
   case "switchAnual":if(BACKEND&&uid){billingAct("switch_annual",null,()=>"Mudaste para o plano anual");return}{startSub("anual");S.sub="active";S.trialEnd=null;closeSheet();toastMsg("Mudaste para o plano anual");pushSync();break;}
   case "adminStats":sheetAdminStats();return;
   case "admLang":
   case "admType":{const em=document.getElementById("admEmail")?.value||"",rs=document.getElementById("admReason")?.value||"";if(cmd==="admLang")ADM_LANG=arg==="en"?"en":"pt";else ADM_TYPE=arg;sheetAdminCodes();const e1=document.getElementById("admEmail"),r1=document.getElementById("admReason");if(e1)e1.value=em;if(r1)r1.value=rs;return}
   case "adminCodes":sheetAdminCodes();return;
   case "adminGen":adminGenerate();return;
   case "adminCopy":{try{navigator.clipboard.writeText(ADMIN_LAST);toastMsg("Código copiado")}catch(e){}return}
   case "adminShare":{const t="Tens Premium vitalício na nevufit! Abre www.nevufit.com, cria conta e vai a Perfil → Oferecer nevufit → «Recebeste um código?». O teu código: "+ADMIN_LAST;if(navigator.share)navigator.share({title:"nevufit",text:t}).catch(()=>{});else{try{navigator.clipboard.writeText(t);toastMsg("Mensagem copiada")}catch(e){}}return}
   case "invite":sheetInvite();return;
   case "shareRef":{if(!canInvite()){sheetInvite();return}const url="https://www.nevufit.com/?ref="+S.refCode,txt=S.lang==="en"?`Shall we train together? Try nevufit with my invite and get 22% off your first month. Code: ${S.refCode}`:`Vamos treinar juntas? Experimenta a nevufit com o meu convite e tens 22% de desconto no primeiro mês. Código: ${S.refCode}`;if(navigator.share)navigator.share({title:"nevufit",text:txt,url}).catch(()=>{});else{navigator.clipboard&&navigator.clipboard.writeText(txt+" "+url);toastMsg("Ligação copiada")}return;}
   case "copyRef":{if(!canInvite()){sheetInvite();return}const url="https://www.nevufit.com/?ref="+S.refCode;try{navigator.clipboard.writeText(url);toastMsg("Ligação copiada")}catch(e){}haptic();return;}
   case "gift":sheetGift();return;
   case "giftSel":sheetGift(arg);return;
   case "giftBuy":toastMsg("Os pagamentos ficam disponíveis em breve");return;
   case "giftRedeem":redeemGift(arg);return;
   case "codeOpen":CODE_OPEN=!CODE_OPEN;softRender();if(CODE_OPEN)setTimeout(()=>document.getElementById("giftIn2")?.focus(),60);return;
   case "paywall":openSheet(sheetHead("")+renderPaywall(true));return;
   case "exlib":sheetExLib();return;
   case "fxf":FXF=["todas","yoga","pil"].includes(arg)?arg:"todas";haptic();softRender();return;
   case "flow":sheetFlow(arg);return;
   case "fx":sheetFx(arg);return;
   case "fstart":startFlow(arg);return;
   case "exs":sheetEx(arg);return;
   case "exf":EXF[arg]=arg2;sheetExLib();return;
   case "fav":case "favS":{const l=S.favEx||(S.favEx=[]),k=l.indexOf(arg);if(k<0)l.push(arg);else l.splice(k,1);save();haptic();if(cmd==="favS")sheetEx(arg);else{const b=el;b.classList.toggle("on",k<0);b.setAttribute("aria-pressed",String(k<0));const sc=document.getElementById("sheetBody").scrollTop;sheetExLib();document.getElementById("sheetBody").scrollTop=sc}softRender();return}
   case "useFav":S.useFav=S.useFav===false;save();{const sc=document.getElementById("sheetBody").scrollTop;sheetExLib();document.getElementById("sheetBody").scrollTop=sc}softRender();return;
   case "dish":sheetDish();return;
   case "dishOpen":{const d=dish();if(d.mode!=="kcal"){d.mode="kcal";save(true)}DISH_PREV=null;DISH_MSG="";delete SEGPOS.dmode;sheetDish();return}
   case "weighNow":hideWeighBanner();sheetWeight();return;
   case "weighLater":hideWeighBanner();return;
   case "dmode":dish().mode=arg;DISH_PREV=null;DISH_MSG="";save(true);sheetDish();return;
   case "dmeal":dish().meal=a.slice(6);DISH_PREV=null;DISH_MSG="";save(true);sheetDish();return;
   case "dadjust":adjustDish();save(true);sheetDish();haptic();return;
   case "dundo":if(DISH_PREV){const d=dish();DISH_PREV.forEach(p=>{const x=d.items.find(y=>y.cod===p.cod);if(x)x.g=p.g})}DISH_PREV=null;DISH_MSG="";save(true);sheetDish();return;
   case "dclear":dish().items=[];DISH_PREV=null;DISH_MSG="";save(true);sheetDish();return;
   case "dsave":saveDish();return;
   case "dcancel":cancelEdit();return;
   case "ddel":delEdited();return;
   case "plateEdit":startEdit("p",iso(today),arg,"");return;
   case "mineEdit":startEdit("m",arg,null,"");return;
   case "hplate":startEdit("p",arg,arg2,"hist");return;
   case "dload":{const p=(S.myPlates||[])[+arg];if(p){dish().items=p.items.map(x=>({...x}));DISH_PREV=null;DISH_MSG="";save(true)}sheetDish();return}
   case "dfood":{const x=dish().items[+arg];if(x){FCUR={...x,idx:+arg};sheetFood()}return}
   case "foodSearch":sheetFoodSearch();return;
   case "fgrp":FGRP=arg;document.querySelectorAll("#fgrps .chip").forEach(b=>b.classList.toggle("sel",b.dataset.a==="fgrp:"+arg));refreshFoodResults();return;
   case "fpick":{const f=(FOODS||[]).find(x=>x.cod===+arg);if(f){const ex=dish().items.findIndex(y=>y.cod===f.cod);FCUR=ex>=0?{...dish().items[ex],idx:ex}:{...f,g:100,idx:null};sheetFood()}return}
   case "fg":setFoodG(+arg);return;
   case "fstep":setFoodG((FCUR?FCUR.g:0)+(+arg));return;
   case "fadd":{if(FCUR){const {idx,...x}=FCUR;dish().items.push(x);DISH_PREV=null;DISH_MSG="";save(true);haptic()}sheetDish();return}
   case "fsave":{if(FCUR&&FCUR.idx!=null){const {idx,...x}=FCUR;dish().items[idx]=x;DISH_PREV=null;DISH_MSG="";save(true)}sheetDish();return}
   case "fdel":{if(FCUR&&FCUR.idx!=null){dish().items.splice(FCUR.idx,1);DISH_PREV=null;DISH_MSG="";save(true)}sheetDish();return}
   case "plateDel":{if(S.dEdit&&S.dEdit.k==="p"&&S.dEdit.id===arg&&S.dEdit.day===iso(today))endEdit();const l=platesToday(),k=l.findIndex(p=>p.id===arg);if(k>=0){logPlate(l[k],iso(today),false);l.splice(k,1);if(!l.length)delete S.plates[iso(today)];save();softRender()}return}
   case "closeSheet":closeSheet();if(S.screen==="app")softRender();return;
   case "goNewHome":location.href=NEW_HOME+"/";return;
   case "ing":el.classList.toggle("on");return;
   case "eat":case "eatS":{const d=iso(today),l=S.eaten[d]||(S.eaten[d]=[]),k=l.indexOf(arg),add=k<0;if(add)l.push(arg);else l.splice(k,1);if(!l.length)delete S.eaten[d];save();logMeal(arg,d,add);
     if(cmd==="eatS"){sheetRecipe(arg);softRender()}else softRender();return}
   case "meal":{S.meal=a.slice(5);save();softRender();const c=el&&document.querySelector(`#view .chiprow [data-a="${a}"]`);if(c)c.scrollIntoView({block:"nearest",inline:"nearest",behavior:"smooth"});return}
   case "chart":S.chartMode=arg;break;
   case "logw":sheetWeight();return;
   case "pushOn":pushEnable();return;
   case "pushOff":pushDisable();return;
   case "pushInstall":sheetInstall();return;
   case "wbump":{const i=document.getElementById("wIn");let v=parseFloat(i.value.replace(",","."))||curWeight();const dir=+a.slice(6);v=dir>0?Math.floor(v*2+1e-6)/2+.5:Math.ceil(v*2-1e-6)/2-.5;v=Math.max(35,Math.min(200,v));i.value=kg(v);haptic();return;}
   case "saveW":{const v=parseFloat(document.getElementById("wIn").value.replace(",","."));if(isNaN(v)||v<35||v>200)return;const nw=new Date();nw.setHours(12,0,0,0);const ws=iso(nw);const same=S.weights.find(x=>x.date===ws);
     if(same){same.kg=+v.toFixed(1);same.ex=false}else{S.weights.push({date:ws,kg:+v.toFixed(1)});S.weights.sort((a,b)=>a.date<b.date?-1:1)}closeSheet();pushSync();setTimeout(goalCheck,450);break;}
   case "clearEx":S.weights=S.weights.filter(w=>!w.ex);if(!S.weights.length)S.weights=[{date:iso(today),kg:S.profile.weight}];break;
   case "goal":{const ch=S.profile.goal!==arg;S.profile.goal=arg;save();softRender();if(ch){const c=document.querySelector('[data-seg="goal"]');c&&c.closest(".card")&&c.closest(".card").classList.add("goalflash");toastMsg(S.lang==="en"?"Workout plan and calories updated":"Plano de treino e calorias recalculados")}return}
   case "resetAsk":RESET_ERR="";sheetReset();return;
   case "resetAllAsk":RESET_ERR="";sheetReset("all");return;
   case "resetLocal":resetLocal();return;
   case "resetAll":resetAll();return;
   case "start":if(arg==="r"){startWorkout("r");return}if(!premium()&&+arg>0){openSheet(sheetHead("")+renderPaywall(true));return}startWorkout(+arg);return;
   case "quit":closePlayer();return;
   case "closePlayer":closePlayer();return;
   case "pnext":clearInterval(tick);nextStep();return;
   case "pprev":clearInterval(tick);setStep(Math.max(0,PL.k-(PL.steps[PL.k-1]?.kind==="rest"?2:1)));return;
   case "ppause":playerPaused=!playerPaused;renderPlayer();return;
   case "addrest":PL.left+=10;document.getElementById("tLeft").textContent=PL.left;return;
  }
  save();if(["meal","chart","clearEx","saveW","goal","logout"].includes(cmd))softRender();else render();
});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&(e.target.id==="acc-email"||e.target.id==="in-name")){e.preventDefault();e.target.blur();document.querySelector('[data-a="otpSend"].btn')?.click();return}
  if(e.key==="Enter"&&e.target.id==="otp"){e.preventDefault();e.target.blur();document.querySelector('[data-a="otpVerify"]')?.click();return}
  if(e.key==="Enter"&&e.target.id==="pf-name"){e.preventDefault();e.target.blur();return}
  if(e.key==="Enter"&&e.target.id==="shopIn"){e.preventDefault();shopAddMan();return}
  if(e.key==="Enter"&&e.target.id==="otherIn"){e.preventDefault();document.querySelector('[data-a="addOther"]')?.click();return}if(e.key==="Escape"){if(document.getElementById("sheetWrap").classList.contains("open"))closeSheet();else if(PL)closePlayer()}});
document.addEventListener("input",e=>{if(e.target.id==="otp")otpSync(e.target);if(e.target.id==="otp"&&!AUTH.busy&&e.target.value.replace(/\D/g,"").length===6){e.target.blur();document.querySelector('[data-a="otpVerify"]')?.click()}});
document.addEventListener("focusin",e=>{if(e.target.id==="otp")otpSync(e.target)});document.addEventListener("focusout",e=>{if(e.target.id==="otp")setTimeout(()=>{const el=document.getElementById("otp");if(el)otpSync(el)},0)});
document.addEventListener("change",e=>{if(e.target.matches("[data-in]")){readInputs();clampProfile();save();e.target.value=dec(S.profile[e.target.dataset.in])}});

migrate();captureRef();applyLang();applyTheme();
if(/[?&]weigh=1/.test(location.search)){history.replaceState(null,"",location.pathname);if(S.screen==="app"){S.tab="progresso";setTimeout(()=>{try{sheetWeight()}catch(e){}},600)}}
if(S.push&&S.push.on&&pushSupported())swReady().catch(()=>{});
if(location.hash==="#app"&&S.screen==="ob"){S.screen="app";S.sub="trial";S.profile.name="Ana";S.profile.goal="perder";seedWeights();}
if(S.screen==="ob"&&S.step===7)S.step=6;
render();
if(OLD_HOST&&S.screen==="app"){let last="";try{last=localStorage.getItem("nevufit-moved")||""}catch(e){}if(last!==iso(today))setTimeout(()=>{try{if(!document.getElementById("sheetWrap").classList.contains("open"))sheetMoved()}catch(e){}},900)}
