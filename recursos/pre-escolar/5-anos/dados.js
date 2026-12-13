window.CAD={id:'pre5',raiz:'../../../',titulo:'O Pequeno Explorador',subtitulo:'Pré-Escolar · 5 anos',lema:'Vamos explorar com o Roberto Ivens!',
intro:'Ouve a história do Roberto e faz as atividades. Ganha estrelas!',pdf:'pequeno-explorador-5-anos.pdf',
tituloHistoria:'O Roberto explorador',historia:HIST_PRE,
diploma:'Diploma de Pequeno Explorador',diplomaTxt:'por ter explorado, contado e aprendido com o Roberto Ivens.',
atividades:[
 {tipo:'escolhe',area:'cl',titulo:'Ouve e escolhe',guia:'Lembras-te da história? Ouve a pergunta e escolhe.',itens:[
  {p:'Onde nasceu o Roberto?',opts:[{icon:'ilha',label:'numa ilha'},{icon:'casa',label:'numa cidade'},{icon:'barco',label:'num barco'}],ok:0},
  {p:'O que ajuda o explorador a não se perder?',opts:[{icon:'uva',label:'uva'},{icon:'bussola',label:'bússola'},{icon:'sino',label:'sino'}],ok:1},
  {p:'Para onde viajou o Roberto?',opts:[{icon:'casa',label:'para casa'},{icon:'lapinha',label:'para a lapinha'},{icon:'africa',label:'para África'}],ok:2},
  {p:'O que fazia o Roberto pelo caminho?',opts:[{icon:'mapa',label:'mapas'},{icon:'tv',label:'via televisão'},{icon:'tablet',label:'jogava'}],ok:0}]},
 {tipo:'escolhe',area:'cl',titulo:'Com que vogal começa?',guia:'Diz o nome da imagem devagarinho. Com que vogal começa?',itens:[
  {p:'Árvore começa por…',speak:'Árvore. Com que vogal começa?',view:{icons:['arvore'],size:'xl'},opts:[{txt:'A'},{txt:'E'},{txt:'O'}],ok:0},
  {p:'Estrela começa por…',speak:'Estrela. Com que vogal começa?',view:{icons:['estrela'],size:'xl'},opts:[{txt:'I'},{txt:'E'},{txt:'U'}],ok:1},
  {p:'Ilha começa por…',speak:'Ilha. Com que vogal começa?',view:{icons:['ilha'],size:'xl'},opts:[{txt:'A'},{txt:'O'},{txt:'I'}],ok:2},
  {p:'Ovo começa por…',speak:'Ovo. Com que vogal começa?',view:{icons:['ovo'],size:'xl'},opts:[{txt:'O'},{txt:'U'},{txt:'E'}],ok:0},
  {p:'Uva começa por…',speak:'Uva. Com que vogal começa?',view:{icons:['uva'],size:'xl'},opts:[{txt:'A'},{txt:'U'},{txt:'I'}],ok:1}]},
 {tipo:'escolhe',area:'cl',titulo:'Bate palmas',guia:'Diz a palavra e bate uma palma em cada bocadinho. Quantas palmas?',itens:[
  {p:'BAR-CO',speak:'Barco. Bar... co. Quantas palmas?',view:{icons:['barco'],size:'xl'},opts:[{n:1},{n:2},{n:3}],ok:1,shuffle:false},
  {p:'SOL',speak:'Sol. Quantas palmas?',view:{icons:['sol'],size:'xl'},opts:[{n:1},{n:2},{n:3}],ok:0,shuffle:false},
  {p:'BA-LEI-A',speak:'Baleia. Ba... lei... a. Quantas palmas?',view:{icons:['baleia'],size:'xl'},opts:[{n:1},{n:2},{n:3}],ok:2,shuffle:false},
  {p:'LU-PA',speak:'Lupa. Lu... pa. Quantas palmas?',view:{icons:['lupa'],size:'xl'},opts:[{n:1},{n:2},{n:3}],ok:1,shuffle:false}]},
 {tipo:'escolhe',area:'mt',titulo:'Vamos contar até 10',guia:'Conta com o dedo. Quantos são?',itens:[
  {p:'Quantas estrelas?',view:{count:['estrela',7]},opts:[{n:6},{n:7},{n:8}],ok:1},
  {p:'Quantos peixes?',view:{count:['peixe',9]},opts:[{n:9},{n:8},{n:10}],ok:0},
  {p:'Quantas uvas?',view:{count:['uva',6]},opts:[{n:5},{n:7},{n:6}],ok:2},
  {p:'Quantos barcos?',view:{count:['barco',10]},opts:[{n:10},{n:9},{n:8}],ok:0}]},
 {tipo:'escolhe',area:'mt',titulo:'Juntar e contar',guia:'Junta os dois grupos. Quantos são ao todo?',itens:[
  {p:'Quantos são ao todo?',speak:'2 mais 1. Quantos são ao todo?',view:{plus:['peixe',2,1]},opts:[{n:2},{n:3},{n:4}],ok:1},
  {p:'Quantos são ao todo?',speak:'3 mais 2. Quantos são ao todo?',view:{plus:['estrela',3,2]},opts:[{n:5},{n:4},{n:6}],ok:0},
  {p:'Quantos são ao todo?',speak:'4 mais 2. Quantos são ao todo?',view:{plus:['bola',4,2]},opts:[{n:5},{n:7},{n:6}],ok:2}]},
 {tipo:'escolhe',area:'mt',titulo:'O que vem a seguir?',guia:'Agora as filas são mais difíceis. O que vem a seguir?',itens:[
  {p:'O que vem a seguir?',view:{seq:['sol','peixe','barco','sol','peixe']},opts:[{icon:'barco'},{icon:'sol'},{icon:'peixe'}],ok:0},
  {p:'O que vem a seguir?',view:{seq:['estrela','estrela','lupa','estrela','estrela']},opts:[{icon:'estrela'},{icon:'lupa'},{icon:'mapa'}],ok:1},
  {p:'O que vem a seguir?',view:{seq:['ovo','uva','vaca','ovo','uva']},opts:[{icon:'ovo'},{icon:'uva'},{icon:'vaca'}],ok:2}]},
 {tipo:'escolhe',area:'cm',titulo:'Qual é a sombra?',guia:'Encontra a sombra certa!',itens:[
  {p:'Qual é a sombra da bússola?',view:{icons:['bussola'],size:'xl'},opts:[{sil:'sol'},{sil:'bussola'},{sil:'bola'}],ok:1},
  {p:'Qual é a sombra da vaca?',view:{icons:['vaca'],size:'xl'},opts:[{sil:'vaca'},{sil:'baleia'},{sil:'casa'}],ok:0},
  {p:'Qual é a sombra do chapéu?',view:{icons:['chapeu'],size:'xl'},opts:[{sil:'barco'},{sil:'ovo'},{sil:'chapeu'}],ok:2}]},
 {tipo:'multi',area:'fps',titulo:'Um bom explorador',guia:'Escolhe 3 coisas que um bom explorador faz.',need:3,nao:'Um explorador sai para descobrir o mundo!',itens:[['lupa','Observa com atenção'],['mapa','Lê mapas'],['abraco','Ajuda os amigos'],['livro','Lê e aprende'],['passeio','Passeia na natureza'],['tablet','Fica sempre no tablet',1]]},
 {tipo:'memoria',area:'cm',titulo:'Jogo da memória',guia:'Vira duas cartas. Encontra os pares iguais!',pares:['barco','lupa','baleia','bussola','lanterna','mapa']},
 {tipo:'pinta',area:'art',titulo:'Pinta o Roberto',guia:'Pinta o Roberto com as tuas cores preferidas. Ele perdeu as botas: desenha-lhe umas botas de explorador!'},
 {tipo:'mexe',area:'ef',titulo:'Mexe-te com o Roberto',guia:'Levanta-te! Carrega no botão e faz o que eu disser. Faz 5 movimentos.',ordens:['Salta cinco vezes!','Rema no barco: rema, rema!','Nada como uma baleia!','Marcha como um marinheiro: um, dois!','Equilibra-te num pé só!','Roda devagarinho!','Fica quieto como uma estátua!','Sobe uma montanha imaginária!']}
]};
