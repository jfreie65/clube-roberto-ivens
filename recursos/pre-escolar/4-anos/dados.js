window.CAD={id:'pre4',raiz:'../../../',titulo:'O Pequeno Explorador',subtitulo:'Pré-Escolar · 4 anos',lema:'Vamos explorar com o Roberto Ivens!',
intro:'Ouve a história do Roberto e brinca com ele. Carrega nas imagens!',pdf:'pequeno-explorador-4-anos.pdf',
tituloHistoria:'O Roberto explorador',historia:HIST_PRE,
diploma:'Diploma de Pequeno Explorador',diplomaTxt:'por ter explorado e aprendido com o Roberto Ivens.',
atividades:[
 {tipo:'escolhe',area:'cl',titulo:'Ouve e escolhe',guia:'Lembras-te da história? Ouve a pergunta e carrega na imagem certa.',itens:[
  {p:'Onde nasceu o Roberto?',opts:[{icon:'ilha',label:'ilha'},{icon:'casa',label:'casa'},{icon:'barco',label:'barco'}],ok:0},
  {p:'Em que viajou o Roberto?',opts:[{icon:'vaca',label:'vaca'},{icon:'barco',label:'barco'},{icon:'casa',label:'casa'}],ok:1},
  {p:'O que levava para ver as coisas pequeninas?',opts:[{icon:'bola',label:'bola'},{icon:'uva',label:'uva'},{icon:'lupa',label:'lupa'}],ok:2},
  {p:'O que levava para ver no escuro?',opts:[{icon:'lanterna',label:'lanterna'},{icon:'livro',label:'livro'},{icon:'peixe',label:'peixe'}],ok:0}]},
 {tipo:'escolhe',area:'mt',titulo:'As cores',guia:'Ouve o nome da cor e carrega nela.',itens:[
  {p:'Carrega no laranja.',opts:[{color:'#f2a430',label:'laranja'},{color:'#7a3e9d',label:'roxo'},{color:'#2456a6',label:'azul'}],ok:0},
  {p:'Carrega no roxo.',opts:[{color:'#2f7444',label:'verde'},{color:'#7a3e9d',label:'roxo'},{color:'#d6453b',label:'vermelho'}],ok:1},
  {p:'Carrega no castanho.',opts:[{color:'#f2c230',label:'amarelo'},{color:'#2456a6',label:'azul'},{color:'#7a4a24',label:'castanho'}],ok:2},
  {p:'Carrega no cor-de-rosa.',opts:[{color:'#f08cb4',label:'cor-de-rosa'},{color:'#7a4a24',label:'castanho'},{color:'#2f7444',label:'verde'}],ok:0}]},
 {tipo:'escolhe',area:'mt',titulo:'Vamos contar até 5',guia:'Conta com o dedo. Quantos são?',itens:[
  {p:'Quantas estrelas?',view:{count:['estrela',4]},opts:[{n:3},{n:4},{n:5}],ok:1},
  {p:'Quantos peixes?',view:{count:['peixe',5]},opts:[{n:3},{n:4},{n:5}],ok:2},
  {p:'Quantas uvas?',view:{count:['uva',3]},opts:[{n:3},{n:2},{n:5}],ok:0},
  {p:'Quantas baleias?',view:{count:['baleia',2]},opts:[{n:1},{n:2},{n:4}],ok:1}]},
 {tipo:'escolhe',area:'mt',titulo:'O que vem a seguir?',guia:'Olha para a fila. O que vem a seguir?',itens:[
  {p:'O que vem a seguir?',view:{seq:['sol','peixe','sol','peixe','sol']},opts:[{icon:'peixe'},{icon:'sol'},{icon:'barco'}],ok:0},
  {p:'O que vem a seguir?',view:{seq:['barco','estrela','barco','estrela','barco']},opts:[{icon:'barco'},{icon:'estrela'},{icon:'ovo'}],ok:1},
  {p:'O que vem a seguir?',view:{seq:['uva','ovo','uva','ovo','uva']},opts:[{icon:'vaca'},{icon:'uva'},{icon:'ovo'}],ok:2}]},
 {tipo:'escolhe',area:'cm',titulo:'Qual é a sombra?',guia:'Cada coisa tem a sua sombra. Encontra a sombra certa!',itens:[
  {p:'Qual é a sombra do barco?',view:{icons:['barco'],size:'xl'},opts:[{sil:'barco'},{sil:'casa'},{sil:'peixe'}],ok:0},
  {p:'Qual é a sombra da baleia?',view:{icons:['baleia'],size:'xl'},opts:[{sil:'vaca'},{sil:'baleia'},{sil:'sol'}],ok:1},
  {p:'Qual é a sombra da lupa?',view:{icons:['lupa'],size:'xl'},opts:[{sil:'lanterna'},{sil:'arvore'},{sil:'lupa'}],ok:2}]},
 {tipo:'escolhe',area:'cm',titulo:'Animais dos Açores',guia:'Nos Açores há vacas na terra e baleias no mar. Ouve e escolhe!',itens:[
  {p:'Qual destes animais vive no mar?',opts:[{icon:'vaca',label:'vaca'},{icon:'baleia',label:'baleia'}],ok:1},
  {p:'Qual destes animais nos dá leite?',opts:[{icon:'vaca',label:'vaca'},{icon:'peixe',label:'peixe'}],ok:0},
  {p:'Qual destes animais tem barbatanas?',opts:[{icon:'vaca',label:'vaca'},{icon:'peixe',label:'peixe'}],ok:1}]},
 {tipo:'memoria',area:'cm',titulo:'Jogo da memória',guia:'Vira duas cartas. Encontra os pares iguais!',pares:['barco','lupa','baleia','bussola']},
 {tipo:'pinta',area:'art',titulo:'Pinta o Roberto',guia:'Pinta o Roberto com as tuas cores preferidas. Ele perdeu as botas: desenha-lhe umas!'},
 {tipo:'mexe',area:'ef',titulo:'Mexe-te com o Roberto',guia:'Levanta-te! Carrega no botão e faz o que eu disser. Faz 5 movimentos.',ordens:['Salta como um sapo!','Rema no barco: rema, rema!','Nada como uma baleia!','Marcha como um marinheiro: um, dois!','Anda nas pontas dos pés!','Roda devagarinho!','Fica quieto como uma estátua!','Estica os braços como uma árvore!']}
]};
