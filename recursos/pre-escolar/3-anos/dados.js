window.CAD={id:'pre3',raiz:'../../../',titulo:'O Pequeno Explorador',subtitulo:'Pré-Escolar · 3 anos',lema:'Vamos explorar com o Roberto Ivens!',
intro:'Ouve a história do Roberto e brinca com ele. Carrega nas imagens!',pdf:'pequeno-explorador-3-anos.pdf',
tituloHistoria:'O Roberto explorador',historia:HIST_PRE.slice(0,3),
diploma:'Diploma de Pequeno Explorador',diplomaTxt:'por ter explorado e brincado com o Roberto Ivens.',
atividades:[
 {tipo:'escolhe',area:'cl',titulo:'Onde está?',guia:'Ouve e carrega na imagem certa.',itens:[
  {p:'Onde está a lupa?',opts:[{icon:'lupa'},{icon:'bola'},{icon:'peixe'}],ok:0},
  {p:'Onde está o barco?',opts:[{icon:'casa'},{icon:'barco'},{icon:'sol'}],ok:1},
  {p:'Onde está a lanterna?',opts:[{icon:'ovo'},{icon:'vaca'},{icon:'lanterna'}],ok:2}]},
 {tipo:'escolhe',area:'mt',titulo:'As cores',guia:'Ouve o nome da cor e carrega nela.',itens:[
  {p:'Carrega no amarelo.',opts:[{color:'#f2c230',label:'amarelo'},{color:'#d6453b',label:'vermelho'},{color:'#2456a6',label:'azul'}],ok:0},
  {p:'Carrega no vermelho.',opts:[{color:'#2f7444',label:'verde'},{color:'#d6453b',label:'vermelho'},{color:'#f2c230',label:'amarelo'}],ok:1},
  {p:'Carrega no azul.',opts:[{color:'#d6453b',label:'vermelho'},{color:'#2f7444',label:'verde'},{color:'#2456a6',label:'azul'}],ok:2},
  {p:'Carrega no verde.',opts:[{color:'#2f7444',label:'verde'},{color:'#2456a6',label:'azul'},{color:'#f2c230',label:'amarelo'}],ok:0}]},
 {tipo:'escolhe',area:'mt',titulo:'Grande e pequeno',guia:'Olha bem. Qual é o grande? Qual é o pequeno?',itens:[
  {p:'Carrega no barco grande.',opts:[{icon:'barco',sz:150},{icon:'barco',sz:70}],ok:0},
  {p:'Carrega na baleia pequena.',opts:[{icon:'baleia',sz:150},{icon:'baleia',sz:70}],ok:1},
  {p:'Carrega no peixe grande.',opts:[{icon:'peixe',sz:70},{icon:'peixe',sz:150}],ok:1}]},
 {tipo:'escolhe',area:'mt',titulo:'Vamos contar',guia:'Conta com o dedo: um, dois, três. Quantos são?',itens:[
  {p:'Quantas estrelas?',view:{count:['estrela',2]},opts:[{n:1},{n:2},{n:3}],ok:1,shuffle:false},
  {p:'Quantos peixes?',view:{count:['peixe',3]},opts:[{n:1},{n:2},{n:3}],ok:2,shuffle:false},
  {p:'Quantos barcos?',view:{count:['barco',1]},opts:[{n:1},{n:2},{n:3}],ok:0,shuffle:false}]},
 {tipo:'escolhe',area:'cm',titulo:'Encontra o igual',guia:'Olha para a imagem. Encontra uma igual!',itens:[
  {p:'Qual é igual?',view:{icons:['baleia'],size:'xl'},opts:[{icon:'peixe'},{icon:'baleia'},{icon:'barco'}],ok:1},
  {p:'Qual é igual?',view:{icons:['vaca'],size:'xl'},opts:[{icon:'vaca'},{icon:'ovo'},{icon:'casa'}],ok:0},
  {p:'Qual é igual?',view:{icons:['sol'],size:'xl'},opts:[{icon:'estrela'},{icon:'bola'},{icon:'sol'}],ok:2}]},
 {tipo:'memoria',area:'cm',titulo:'Jogo da memória',guia:'Vira duas cartas. Encontra os pares iguais!',pares:['barco','peixe','sol']},
 {tipo:'pinta',area:'art',titulo:'Pinta o Roberto',guia:'Escolhe uma cor e pinta o Roberto!'},
 {tipo:'mexe',area:'ef',titulo:'Mexe-te com o Roberto',guia:'Levanta-te! Carrega no botão e faz o que eu disser.',need:4,ordens:['Salta, salta, salta!','Bate palmas!','Rema no barco: rema, rema!','Nada como um peixinho!','Voa como uma gaivota!','Fica quieto como uma estátua!']}
]};
