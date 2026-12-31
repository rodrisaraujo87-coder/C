"use strict";
/* ================= ESTRADA MORTA — mundo aberto original ================= */
var PROMPT_TEXT = [
"CRIE UM JOGO DE SOBREVIVÊNCIA ZUMBI 2D EM ARTE ISOMÉTRICA PINTADA (SPRITES), MUNDO ABERTO, JOGÁVEL NO NAVEGADOR (HTML5 CANVAS, UM ÚNICO ARQUIVO), EM PORTUGUÊS, RESPONSIVO PARA PC E CELULAR, A 60 FPS. OBRA ORIGINAL INSPIRADA NO CLIMA ABAIXO — NÃO COPIE NOME, ARTE, MAPA NEM ASSETS DE NENHUM JOGO EXISTENTE.",
"",
"== CÂMERA E MOTOR GRÁFICO ==",
"- Câmera isométrica alta e inclinada (vista 3/4 de cima), seguindo o personagem com suavidade e leve antecipação da mira; zoom ao mirar com rifle.",
"- Sprites isométricos pintados: pisos em losango por zona (grama, terra, asfalto, calçada, água, plantação, madeira, ponte), prédios grandes, personagens animados em frames, zumbis por tipo, objetos e ícones de itens.",
"- Paleta: verde-musgo, marrom-terra, asfalto cinza-azulado, tijolo vermelho, noite azul-roxa; luz quente laranja contrastando com o azul frio.",
"- Sombras dinâmicas suaves que giram e alongam com o sol; luz volumétrica (cone da lanterna com poeira, postes, fogueira tremulando, farol da moto); poças com brilho/reflexo e ondinhas na chuva.",
"- Partículas: folhas caindo na floresta, poeira ao correr/pilotar, fumaça de chaminé e fogueira, faíscas em metal, sangue discreto, brasas, vaga-lumes.",
"- Clima: chuva e neblina ocasionais com transição suave; ciclo dia/noite completo (entardecer, noite fechada, amanhecer, dia) com relógio.",
"- Vinheta forte e tilt-shift (bordas levemente desfocadas). Personagem pequeno em relação ao cenário.",
"",
"== MUNDO ABERTO (UM MAPA CONTÍNUO, EXPLORAÇÃO LIVRE) ==",
"Cemitério com capelinha e vaga-lumes (início), casa de tijolos com varanda e interior escuro, rua com faixa de pedestre e prédio com terraço, estrada rural com a moto, floresta densa com cabana, posto de gasolina com bombas e loja, mercadinho saqueável, delegacia, hospital pequeno, oficina, bairro de casas, fazenda com celeiro e plantação, rio com duas pontes e mata ao sul. Interiores exploráveis (telhado some ao entrar), colisão em tudo, minimapa com zonas descobertas aos poucos e marcador de objetivo. Loot distribuído por zona com raridade (comum/raro/épico).",
"",
"== OBJETIVO LIVRE + MISSÕES OPCIONAIS ==",
"Sem caminho único: missões simples opcionais (descobrir zonas, achar armas, construir base, sobreviver à noite) com recompensas. A fuga continua possível: pegar combustível (casa ou posto), encher a moto e sair pelo sul, cruzando a ponte. Depois de fugir, dá para continuar explorando.",
"",
"== ARMAS (troca rápida, munição por tipo, recarga, dano/alcance/ruído próprios) ==",
"Pistola, espingarda (leque de projéteis), submetralhadora (automática), rifle de precisão (zoom, longo alcance, atravessa), arco silencioso, machado e facão corpo a corpo. Armas escondidas pelo mapa; arco e corpo a corpo não atraem zumbis.",
"",
"== ZUMBIS ==",
"Comum, corredor rápido, brutamontes, cuspidor de ácido à distância, blindado de capacete (dano reduzido, crítico fura), rastejante baixo e rápido, e HORDA NOTURNA que surge ao anoitecer e caça o jogador/base. IA: vagar, investigar barulho, perseguir; visão em cone, audição por ruído da arma/corrida/motor; atacam construções que bloqueiam o caminho.",
"",
"== CONSTRUÇÃO DE BASE ==",
"Coletar madeira (árvores, pilhas, caixas) e metal (sucata, caixas); modo construir com fantasma verde/vermelho, custo de materiais, girar peça, no PC (mouse) e no celular (botões). Peças: parede, cerca, portão (abre para o jogador), barricada, fogueira (luz e recuperação), baú de armazenamento e bancada (fabricar munição/curativo).",
"",
"== PERSONAGEM, CONTROLES E SOBREVIVÊNCIA ==",
"PC: WASD/setas, mouse mira, clique ataca, 1-7/Q/rodinha troca arma, B constrói, T gira, E interage, R recarrega, F lanterna, Shift corre, C agacha, V golpe rápido, Z/X/U come/bebe/cura, G molotov, H granada, J armadilha, I inventário, N buzina, Esc pausa, M som. Celular: dois joysticks + botões de interagir, arma, construir, recarregar, lanterna, agachar, arremessar, inventário e buzina. Vida, fome, sede e fôlego; moto e carro pilotáveis com farol e barulho que atrai a horda.",
"",
"== SOM (TUDO POR WEBAUDIO, SEM ARQUIVOS) ==",
"Vento, grilos, chuva, gemidos posicionais, passos, cada arma com seu som, arco, machado, construção, coleta, explosão de barril, motor variando com a velocidade e piano melancólico esparso.",
"",
"== SISTEMAS AVANÇADOS ==",
"- Salvamento automático no navegador (localStorage): posição, inventário, base, zonas descobertas, dia/hora, NPCs e zumbis; botões Continuar/Novo jogo e recorde de dias sobrevividos.",
"- Carro dirigível além da moto: mais rápido, atropela com dano alto, consome combustível do tanque, faróis duplos e buzina (N) que atrai a horda.",
"- Fabricação na bancada com receitas: bandagem, kit médico, munição, cartuchos, flechas, molotov, granada, armadilha de espinhos e lanterna reforçada (materiais: madeira, metal, pano, gasolina).",
"- Sobreviventes NPC com diálogos em português e missões (buscar item, limpar área, escoltar) com recompensas: cabana, fazenda e hospital.",
"- Chefão noturno a cada 3 noites com barra de vida, investida e rugido que chama reforços; contador de dias e recorde.",
"- Furtividade: agachar, indicador de detecção (olho enchendo), lanterna que denuncia; molotov com fogo que se espalha pela grama e granadas em área.",
"- Qualidade de vida: inventário visual em grade, atalhos de arma 1-7, gráficos baixo/alto, volume e estatísticas completas ao morrer (dias, abates, distância, itens).",
"",
"== TELAS E TÉCNICA ==",
"Menu com o mapa ao fundo, tutorial curto por avisos, pausa, morte/vitória com estatísticas (tempo, abates, precisão, loot, zonas, peças construídas). Canvas 2D com ordenação por profundidade, recorte fora da tela, IA só perto do jogador, sprites WebP leves com fundo transparente. Sem bibliotecas de jogo."
].join("\n");
document.getElementById("promptText").value = PROMPT_TEXT;

/* ================= núcleo ================= */
var canvas=document.getElementById("game"),ctx=canvas.getContext("2d",{alpha:false});
var lightCanvas=document.createElement("canvas"),lctx=lightCanvas.getContext("2d");
var W=0,H=0,RS=1,LS=0.5,ZOOM=1,baseZoom=1,zoomTarget=1;
/* ===== otimizacao: presets de graficos (baixo/medio/alto) =====
   Controlam resolucao (DPR), camada de luz, particulas, sombras,
   contorno, brilho quente, chuva/neblina e escala dos chunks do chao. */
var QUALITY={
  baixo:{dpr:1,   maxPx:900000, light:0.32,gl:0.5, particles:0.35,particleCap:220,
         shadows:false,outline:false,rim:false,warm:false,rain:55, fog:0.5, smooth:"low",   chunkScale:0.8},
  medio:{dpr:1.15,maxPx:1100000,light:0.34,gl:0.55,particles:0.5,particleCap:300,
         shadows:true, outline:true, rim:false,warm:true, rain:70, fog:0.6, smooth:"low",   chunkScale:0.85},
  alto: {dpr:1.5, maxPx:2000000,light:0.46,gl:0.8, particles:1,   particleCap:560,
         shadows:true, outline:true, rim:true, warm:true, rain:150,fog:1,   smooth:"medium",chunkScale:1.05}
};
function q(){return QUALITY[(typeof settings!=="undefined"&&settings.quality)||"alto"]||QUALITY.alto;}
var frameDt=1/60; /* dt do quadro atual, p/ animacoes suaves independentes de FPS */
function resize(){
  W=window.innerWidth;H=window.innerHeight;
  /* nitidez: renderiza na resolucao real da tela (devicePixelRatio),
     com teto de 2x e orcamento de pixels para nao pesar em telas
     enormes; no modo leve, 1x. Antes era 0.85-0.9x fixo, que o
     celular ampliava ~3x e borrava tudo. */
  var dpr=window.devicePixelRatio||1,preset=q();
  RS=Math.min(dpr,preset.dpr);
  var px=W*H*RS*RS;
  if(px>preset.maxPx)RS*=Math.sqrt(preset.maxPx/px);
  canvas.width=Math.round(W*RS);canvas.height=Math.round(H*RS);
  /* a camada de luz e so gradiente suave: metade da resolucao basta
     e economiza bastante no celular */
  LS=RS*preset.light;
  lightCanvas.width=Math.max(2,Math.round(W*LS));
  lightCanvas.height=Math.max(2,Math.round(H*LS));
  if(typeof glResize==="function")glResize(preset.gl);
  baseZoom=W<700?0.88:(W>1500?1.08:0.95);
  if(ZOOM===1)ZOOM=baseZoom;
  zoomTarget=baseZoom;
}
window.addEventListener("resize",resize);
window.addEventListener("orientationchange",function(){setTimeout(resize,60);});
if(window.visualViewport)window.visualViewport.addEventListener("resize",resize);
resize();

/* ================= MOTOR ESTRADA 2 — iluminacao dinamica WebGL2 =================
   A cena continua desenhada em Canvas2D (sprites, chao em blocos, culling),
   mas a luz virou um shader: um quad de tela cheia calcula, por pixel, a
   escuridao do ciclo dia/noite furada por ate 28 luzes pontuais e 6 cones
   (lanterna, farol, fogueiras, postes, janelas, clarão do tiro), com calor
   laranja onde a luz e quente. Sem dezenas de gradientes radiais por quadro.
   Se o aparelho nao tiver WebGL2 (ou o contexto cair), o jogo volta sozinho
   para a camada de luz em Canvas2D — nenhuma funcao se perde. */
var GL={ok:false,canvas:null,gl:null,prog:null,uni:{},scale:0.66,
        lights:new Float32Array(28*4),warm:new Float32Array(28*4),
        cones:new Float32Array(6*4),coneP:new Float32Array(6*2),nL:0,nC:0};
function glResize(scale){
  if(typeof GL==="undefined"||!GL.canvas)return;
  GL.scale=scale||GL.scale;
  GL.canvas.width=Math.max(2,Math.round(W*GL.scale));
  GL.canvas.height=Math.max(2,Math.round(H*GL.scale));
  if(GL.gl)GL.gl.viewport(0,0,GL.canvas.width,GL.canvas.height);
}
function glInit(){
  var cv=document.getElementById("glLight");
  if(!cv)return;
  /* No celular o shader de tela cheia derrubava o FPS (testado no
     aparelho: jogo travando). A luz em Canvas2D e o padrao no touch;
     o WebGL2 fica para o computador, onde sobra GPU. */
  var touchDev=(window.matchMedia&&matchMedia("(pointer:coarse)").matches)||
               ("ontouchstart" in window);
  if(touchDev){
    cv.style.display="none";
    ["engineTag","engineTag2"].forEach(function(id){
      var t=document.getElementById(id);
      if(t)t.textContent="⚙️ Motor Estrada 2 · Canvas leve";});
    return;
  }
  GL.canvas=cv;
  var gl=null;
  try{gl=cv.getContext("webgl2",{alpha:true,antialias:false,depth:false,
        stencil:false,premultipliedAlpha:false,powerPreference:"high-performance"});}
  catch(e){gl=null;}
  if(!gl){cv.style.display="none";return;}
  var vs="#version 300 es\nlayout(location=0) in vec2 p;\n"+
         "void main(){gl_Position=vec4(p,0.0,1.0);}";
  var fs="#version 300 es\nprecision mediump float;\n"+
    "out vec4 frag;\n"+
    "uniform vec2 uRes;uniform float uScale;uniform float uDarkA;\n"+
    "uniform vec3 uDarkC;uniform vec3 uWarmC;uniform float uWarmA;\n"+
    "uniform vec3 uTintC;uniform float uTintA;uniform float uTime;\n"+
    "uniform vec4 uLights[28];uniform vec4 uWarm[28];uniform int uNL;\n"+
    "uniform vec4 uCones[6];uniform vec2 uConeP[6];uniform int uNC;\n"+
    "void main(){\n"+
    " vec2 px=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uScale;\n"+
    " float cut=0.0;float warm=0.0;\n"+
    " for(int i=0;i<28;i++){\n"+
    "   if(i>=uNL)break;\n"+
    "   vec4 L=uLights[i];\n"+
    "   float d=distance(px,L.xy);\n"+
    "   float att=smoothstep(L.z,L.z*0.12,d);\n"+
    "   cut+=att*L.w;warm+=att*uWarm[i].w;\n"+
    " }\n"+
    " for(int i=0;i<6;i++){\n"+
    "   if(i>=uNC)break;\n"+
    "   vec4 C=uCones[i];vec2 pr=uConeP[i];\n"+
    "   vec2 to=px-C.xy;float d=length(to);\n"+
    "   float da=atan(to.y,to.x)-C.z;\n"
    "   float ang=abs(atan(sin(da),cos(da)));\n"+
    "   float att=smoothstep(pr.x,pr.x*0.32,ang)*smoothstep(C.w,C.w*0.22,d);\n"+
    "   float hot=smoothstep(C.w*0.55,0.0,d)*0.55;\n"+
    "   cut+=(att+hot)*pr.y;warm+=att*pr.y*0.5;\n"+
    " }\n"+
    " cut=clamp(cut,0.0,1.0);warm=clamp(warm,0.0,1.0);\n"+
    " float a=uDarkA*(1.0-cut);\n"+
    " vec3 col=uDarkC;\n"+
    " float wk=warm*warm*(3.0-2.0*warm);\n"+
    " col=mix(col,uWarmC,wk*0.88);\n"+
    " a=max(a*(1.0-wk*0.6),wk*uWarmA);\n"+
    " col=mix(col,uTintC,clamp(uTintA,0.0,1.0));\n"+
    " a=max(a,uTintA);\n"+
    " frag=vec4(col,clamp(a,0.0,0.94));\n"+
    "}";
  function sh(type,src){
    var o=gl.createShader(type);gl.shaderSource(o,src);gl.compileShader(o);
    if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){gl.deleteShader(o);return null;}
    return o;
  }
  var v=sh(gl.VERTEX_SHADER,vs),f=sh(gl.FRAGMENT_SHADER,fs);
  if(!v||!f){cv.style.display="none";return;}
  var prog=gl.createProgram();
  gl.attachShader(prog,v);gl.attachShader(prog,f);gl.linkProgram(prog);
  if(!gl.getProgramParameter(prog,gl.LINK_STATUS)){cv.style.display="none";return;}
  GL.gl=gl;GL.prog=prog;
  var buf=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buf);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  gl.useProgram(prog);
  ["uRes","uScale","uDarkA","uDarkC","uWarmC","uWarmA","uTintC","uTintA",
   "uTime","uLights","uWarm","uNL","uCones","uConeP","uNC"].forEach(function(n){
    GL.uni[n]=gl.getUniformLocation(prog,n);});
  cv.addEventListener("webglcontextlost",function(ev){
    ev.preventDefault();GL.ok=false;cv.style.display="none";
    var t=document.getElementById("engineTag");
    if(t)t.textContent="⚙️ Motor Estrada 2 · Canvas";
  });
  GL.ok=true;
  glResize(q().gl);
  ["engineTag","engineTag2"].forEach(function(id){
    var t=document.getElementById(id);
    if(t)t.textContent="⚙️ Motor Estrada 2 · WebGL2";});
}
function glBegin(){GL.nL=0;GL.nC=0;}
function glLight(x,y,r,cut,warm){
  if(GL.nL>=28||r<=0)return;
  var i=GL.nL*4;
  GL.lights[i]=x;GL.lights[i+1]=y;GL.lights[i+2]=r;GL.lights[i+3]=cut;
  GL.warm[i]=x;GL.warm[i+1]=y;GL.warm[i+2]=r;GL.warm[i+3]=warm||0;
  GL.nL++;
}
function glCone(x,y,ang,len,half,intensity){
  if(GL.nC>=6)return;
  var i=GL.nC*4;
  GL.cones[i]=x;GL.cones[i+1]=y;GL.cones[i+2]=ang;GL.cones[i+3]=len;
  GL.coneP[GL.nC*2]=half;GL.coneP[GL.nC*2+1]=intensity;
  GL.nC++;
}
function glRender(darkA,tintC,tintA,warmA,now){
  var gl=GL.gl;if(!gl||!GL.ok)return false;
  gl.viewport(0,0,GL.canvas.width,GL.canvas.height);
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  gl.useProgram(GL.prog);
  gl.uniform2f(GL.uni.uRes,GL.canvas.width,GL.canvas.height);
  gl.uniform1f(GL.uni.uScale,GL.scale);
  gl.uniform1f(GL.uni.uDarkA,darkA);
  gl.uniform3f(GL.uni.uDarkC,0.035,0.05,0.14);
  gl.uniform3f(GL.uni.uWarmC,1.0,0.62,0.27);
  gl.uniform1f(GL.uni.uWarmA,warmA||0);
  gl.uniform3f(GL.uni.uTintC,tintC[0],tintC[1],tintC[2]);
  gl.uniform1f(GL.uni.uTintA,tintA);
  gl.uniform1f(GL.uni.uTime,now);
  gl.uniform4fv(GL.uni.uLights,GL.lights);
  gl.uniform4fv(GL.uni.uWarm,GL.warm);
  gl.uniform1i(GL.uni.uNL,GL.nL);
  gl.uniform4fv(GL.uni.uCones,GL.cones);
  gl.uniform2fv(GL.uni.uConeP,GL.coneP);
  gl.uniform1i(GL.uni.uNC,GL.nC);
  gl.drawArrays(gl.TRIANGLES,0,3);
  return true;
}
glInit();

var WORLD={w:5600,h:5600};
function clamp(v,a,b){return v<a?a:(v>b?b:v)}
function lerp(a,b,t){return a+(b-a)*t}
function smooth(a,b,x){var t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}
function dist(x1,y1,x2,y2){var dx=x2-x1,dy=y2-y1;return Math.sqrt(dx*dx+dy*dy)}
function angDiff(a,b){var d=a-b;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return d}
/* suavizacao exponencial independente de FPS: rate alto = chega rapido */
function damp(a,b,rate,dt){return a+(b-a)*(1-Math.exp(-rate*dt));}
function dampAng(a,b,rate,dt){return a+angDiff(b,a)*(1-Math.exp(-rate*dt));}
function easeIO(t){t=clamp(t,0,1);return t*t*(3-2*t);}
/* vento do cenario: rajadas lentas que arvores/mato/folhas seguem juntos */
function windGust(now){
  var g=0.62+0.28*Math.sin(now*0.23)+0.18*Math.sin(now*0.71+1.7);
  var low=(typeof settings!=="undefined"&&settings.quality==="baixo")?0.55:1;
  return clamp(g,0.15,1.15)*low;
}
function hash(x,y){var n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)}
function rand(a,b){return a+Math.random()*(b-a)}
function proj(x,y,z){return {x:(x-y)*0.5,y:(x+y)*0.25-(z||0)}}
var cam={x:650,y:650};
function toScreen(x,y,z){
  return {x:W/2+(((x-y)-(cam.x-cam.y))*0.5)*ZOOM,
          y:H/2+(((x+y)-(cam.x+cam.y))*0.25-(z||0))*ZOOM};
}
var _ts={x:0,y:0};
function toScreenInto(x,y,z,out){
  out.x=W/2+(((x-y)-(cam.x-cam.y))*0.5)*ZOOM;
  out.y=H/2+(((x+y)-(cam.x+cam.y))*0.25-(z||0))*ZOOM;
  return out;
}
function inView(x,y,m){
  return x>viewRect.minX-m&&x<viewRect.maxX+m&&y>viewRect.minY-m&&y<viewRect.maxY+m;
}
function screenDirFromWorld(dx,dy){
  var sx=dx-dy,sy=(dx+dy)*0.5,l=Math.sqrt(sx*sx+sy*sy)||1;
  return {x:sx/l,y:sy/l};
}
function worldDirFromScreen(sx,sy){return {x:sx+2*sy,y:2*sy-sx};}
function screenToWorld(sx,sy){
  var d=worldDirFromScreen((sx-W/2)/ZOOM,(sy-H/2)/ZOOM);
  return {x:cam.x+d.x,y:cam.y+d.y};
}

/* ================= sprites (arte do Rodrigo, WebP transparente) =================
   Todas as folhas recortadas vivem em assets/sprites/. O desenho usa
   drawSpr(nome, centroX, baseY, largura, altura, opcoes) com ancoragem
   na base do sprite; variantes (espelho, tinta, filtro) sao geradas uma
   vez em canvas e reutilizadas. */
var SPRITE_NAMES=("itens-agua itens-arco itens-armadilha itens-bandagem itens-cartuchos "+
"itens-comida itens-espingarda itens-facao itens-galao itens-granada itens-kit-medico "+
"itens-lanterna itens-machado itens-madeira itens-metal itens-molotov itens-municao-pistola "+
"itens-municao-rifle itens-pano itens-pistola itens-rifle itens-submetralhadora "+
"objetos-arvore objetos-bancada objetos-barricada objetos-bau objetos-bomba-combustivel "+
"objetos-caixa objetos-carro objetos-cerca-ferro objetos-fogueira objetos-lapides objetos-mato "+
"objetos-moto objetos-parede-tijolo objetos-pinheiro objetos-portao-direita objetos-portao-esquerda "+
"objetos-portao objetos-poste objetos-tambor personagens-jogador-1 personagens-jogador-2 "+
"personagens-jogador-3 personagens-jogador-4 personagens-npc-lucia personagens-npc-marta "+
"personagens-npc-ze pisos-agua pisos-asfalto-quebrado pisos-asfalto pisos-calcada "+
"pisos-faixa-pedestre pisos-floresta pisos-grama pisos-madeira pisos-plantacao pisos-ponte "+
"pisos-terra predios-cabana predios-capela predios-casa predios-celeiro predios-delegacia "+
"predios-hospital predios-mercadinho predios-oficina predios-posto predios-predio-terraco "+
"zumbis-blindado zumbis-brutamontes zumbis-comum zumbis-corredor zumbis-cuspidor "+
"zumbis-devorador zumbis-rastejante").split(" ");
var SPR={},spritesReady=0,spritesAllReady=false;
/* Preload completo antes de comecar: barra de progresso, botoes de
   iniciar travados ate a arte estar pronta (decodificada), e imagem
   maior que o teto e reduzida uma vez em canvas (nunca ampliada). */
var MAX_SPRITE_PX=640;
(function loadSprites(){
  var total=SPRITE_NAMES.length;
  var btnStart=document.getElementById("btnStart"),
      btnCont=document.getElementById("btnContinueSave");
  if(btnStart)btnStart.disabled=true;
  if(btnCont)btnCont.disabled=true;
  function progress(){
    var pct=Math.round(spritesReady/total*100);
    var txt=document.getElementById("sprLoadTxt"),
        fill=document.getElementById("sprLoadFill");
    if(txt)txt.textContent="🎨 Carregando a arte do jogo… "+pct+"% ("+spritesReady+"/"+total+")";
    if(fill)fill.style.width=pct+"%";
    if(btnStart&&!spritesAllReady)btnStart.textContent="🎨 Carregando arte… "+pct+"%";
    if(spritesReady>=total&&!spritesAllReady){
      spritesAllReady=true;
      if(btnStart){btnStart.disabled=false;btnStart.textContent="▶ Novo jogo no mundo aberto";}
      if(btnCont)btnCont.disabled=false;
      if(typeof refreshMenuSave==="function")refreshMenuSave();
      if(typeof clearGroundChunks==="function")clearGroundChunks();
      var tag=document.getElementById("sprLoad");
      if(tag){tag.classList.add("done");setTimeout(function(){tag.remove();},700);}
    }
  }
  progress();
  SPRITE_NAMES.forEach(function(name){
    var img=new Image(),rec={img:img,ready:false,variants:{}};
    SPR[name]=rec;
    var counted=false;
    function done(ok){
      if(counted)return;counted=true;
      if(ok)rec.ready=true;
      spritesReady++;progress();
    }
    img.onload=function(){
      /* O sprite do jogador ja vem com os bracos desenhados para baixo;
         com a arma na mao eles virariam um segundo par de bracos (a arma
         parecia flutuar). Apaga os bracos do desenho uma unica vez: os
         bracos de verdade sao desenhados por IK segurando cada arma.
         O arquivo original nao muda (o menu continua usando a arte). */
      if(name.indexOf("personagens-jogador-")===0){
        var pc=document.createElement("canvas");
        pc.width=img.naturalWidth;pc.height=img.naturalHeight;
        var pg=pc.getContext("2d");
        pg.drawImage(img,0,0);
        pg.globalCompositeOperation="destination-out";
        pg.fillStyle="#000";
        /* poligono por frame: os 4 frames tem poses/larguras diferentes;
           o mesmo recorte deixava dedos soltos (frame 2) e ombro reto */
        var frameNo=parseInt(name.slice(-1),10)||1;
        var MASKS={
          1:{L:[[0,.30],[.30,.26],[.345,.40],[.30,.585],[.14,.665],[0,.645]],
             R:[[1,.30],[.755,.27],[.715,.42],[.785,.585],[.93,.66],[1,.625]]},
          2:{L:[[0,.30],[.315,.26],[.36,.41],[.315,.60],[.10,.705],[0,.69]],
             R:[[1,.30],[.735,.27],[.70,.42],[.77,.60],[.92,.675],[1,.64]]},
          3:{L:[[0,.30],[.30,.26],[.345,.40],[.30,.585],[.14,.665],[0,.645]],
             R:[[1,.30],[.755,.27],[.715,.42],[.785,.585],[.93,.66],[1,.625]]},
          4:{L:[[0,.30],[.27,.27],[.315,.42],[.27,.59],[.10,.66],[0,.63]],
             R:[[1,.30],[.72,.26],[.685,.41],[.75,.585],[.90,.665],[1,.635]]}};
        var L=MASKS[frameNo].L,R=MASKS[frameNo].R;
        [L,R].forEach(function(poly){
          pg.beginPath();
          poly.forEach(function(pt,i){
            var px=pt[0]*pc.width,py=pt[1]*pc.height;
            if(i===0)pg.moveTo(px,py);else pg.lineTo(px,py);
          });
          pg.closePath();pg.fill();
        });
        rec.img=pc;done(true);return;
      }
      /* reduz imagem grande demais uma unica vez; o desenho depois
         so copia pixels, sem decodificar nem escalar de novo */
      if(img.naturalWidth>MAX_SPRITE_PX||img.naturalHeight>MAX_SPRITE_PX){
        var sc=Math.min(MAX_SPRITE_PX/img.naturalWidth,MAX_SPRITE_PX/img.naturalHeight);
        var c=document.createElement("canvas");
        c.width=Math.max(1,Math.round(img.naturalWidth*sc));
        c.height=Math.max(1,Math.round(img.naturalHeight*sc));
        c.getContext("2d").drawImage(img,0,0,c.width,c.height);
        rec.img=c;done(true);return;
      }
      if(img.decode)img.decode().then(function(){done(true);},function(){done(true);});
      else done(true);
    };
    img.onerror=function(){done(false);};
    img.src=spriteSrc(name);
  });
})();
var SPR_FILTERS={gray:"grayscale(78%) brightness(0.8) sepia(28%)",
  dark:"brightness(0.6) saturate(0.75)",cem:"brightness(0.78) saturate(0.82)",
  hay:"sepia(85%) saturate(175%) hue-rotate(-18deg) brightness(1.08)",
  hue1:"hue-rotate(40deg) saturate(0.85)",hue2:"hue-rotate(-34deg) saturate(0.92)",
  warm:"sepia(35%) saturate(1.25) brightness(1.02)"};
function sprImg(name,flip,variant){
  var rec=SPR[name];
  if(!rec||!rec.ready)return null;
  if(!flip&&!variant)return rec.img;
  var key=(variant||"")+(flip?"F":"");
  if(rec.variants[key])return rec.variants[key];
  var c=document.createElement("canvas");
  c.width=Math.min(rec.img.width,MAX_SPRITE_PX);
  c.height=Math.round(rec.img.height*c.width/rec.img.width);
  var g=c.getContext("2d");
  if(flip){g.translate(c.width,0);g.scale(-1,1);}
  if(variant==="red"||variant==="sil"||variant==="rim"||variant==="white"){
    g.drawImage(rec.img,0,0,c.width,c.height);
    g.globalCompositeOperation="source-in";
    g.fillStyle=variant==="red"?"#ff3b28":variant==="sil"?"#0c0f14":variant==="white"?"#ffffff":"#ffe9c4";
    g.fillRect(0,0,c.width,c.height);
  }else{
    if(variant&&SPR_FILTERS[variant])g.filter=SPR_FILTERS[variant];
    g.drawImage(rec.img,0,0,c.width,c.height);
  }
  rec.variants[key]=c;
  return c;
}
function sprAspect(name){
  var rec=SPR[name];
  if(!rec||!rec.ready||!rec.img.width)return 1;
  return rec.img.height/rec.img.width;
}
/* Desenha o sprite ancorado pelo centro horizontal e pela base.
   w ou h pode ser null (calcula pela proporcao). opts: flip, flipY,
   variant, alpha, rot, squash (escala vertical), crop (fracao do topo). */
/* Contorno pre-composto uma unica vez por sprite/espelho. Antes eram
   9 drawImage por personagem (silhueta x4 + rim x4 + arte) a cada
   quadro — o maior custo do Medio no celular. Agora e 1 so. */
function outlinedImg(name,flip){
  var rec=SPR[name];
  if(!rec||!rec.ready)return null;
  var key="outline"+(flip?"F":"");
  if(rec.variants[key])return rec.variants[key];
  var base=sprImg(name,flip,null),sil=sprImg(name,flip,"sil"),
      rim=sprImg(name,flip,"rim");
  if(!base||!sil)return null;
  var pad=4,c=document.createElement("canvas");
  c.width=base.width+pad*2;c.height=base.height+pad*2;
  var g=c.getContext("2d");
  if(rim){g.globalAlpha=0.20;
    g.drawImage(rim,pad,pad-3);g.drawImage(rim,pad-2,pad-2);g.drawImage(rim,pad+2,pad-2);}
  g.globalAlpha=0.58;
  g.drawImage(sil,pad+2,pad);g.drawImage(sil,pad-2,pad);
  g.drawImage(sil,pad,pad+2);g.drawImage(sil,pad,pad-2);
  g.globalAlpha=1;g.drawImage(base,pad,pad);
  rec.variants[key]=c;
  return c;
}
function drawSpr(name,cx,baseY,w,h,opts){
  opts=opts||{};
  var img=sprImg(name,opts.flip,opts.variant);
  if(!img)return false;
  var iw=img.width,ih=img.height;
  if(w==null)w=h*iw/ih;
  if(h==null)h=w*ih/iw;
  var outPad=0;
  if(opts.outline&&q().outline&&!opts.variant&&!opts.crop){
    var oi=outlinedImg(name,opts.flip);
    if(oi){img=oi;outPad=4;} /* pad em px da fonte, convertido abaixo */
  }
  ctx.save();
  if(opts.alpha!==undefined)ctx.globalAlpha=opts.alpha;
  ctx.translate(cx,baseY);
  if(opts.rot)ctx.rotate(opts.rot);
  if(opts.flipY)ctx.scale(1,-1);
  /* cisalhamento em torno da base: o topo atrasa em relacao aos pes
     (cabeca/costas com inercia, copa da arvore balancando) */
  if(opts.skewX||opts.skewY)ctx.transform(1,opts.skewY||0,opts.skewX||0,1,0,0);
  if(opts.squash||opts.scaleX)ctx.scale(opts.scaleX||1,opts.squash||1);
  var ax=-w*(opts.anchorX===undefined?0.5:opts.anchorX),
      ay=-h*(opts.anchor===undefined?1:opts.anchor);
  if(outPad){ /* compensa a margem do contorno pre-composto */
    ax-=outPad*w/iw;ay-=outPad*h/ih;
    w=w*(iw+outPad*2)/iw;h=h*(ih+outPad*2)/ih;
  }
  function blit(im,dx,dy){
    if(opts.crop)ctx.drawImage(im,0,0,iw,ih*opts.crop,-w/2+dx,-h*opts.crop+dy,w,h*opts.crop);
    else ctx.drawImage(im,ax+dx,ay+dy,w,h);
  }
  blit(img,0,0);
  ctx.restore();
  return true;
}
function sprIcon(name,cls){
  return "<img class='sprIcon "+(cls||"")+"' src='"+spriteSrc(name)+"' alt=''>";
}
/* ids estaveis por entidade: o estado ja nasce serializavel, pronto para
   sincronizar com um servidor quando o jogo virar online. */
var nextEntId=1;
function entId(prefix){return prefix+"-"+(nextEntId++);}


/* ================= layout do mundo ================= */
var HOUSE={x:1780,y:320,w:540,h:460};
var ENTERABLES=[
  {x:1780,y:320,w:540,h:460,H:150,label:"casa",sign:"",wallS:"#7a3b2e",wallE:"#663126",roof:"#5d4433"},
  {x:1800,y:1640,w:620,h:280,H:120,label:"mercadinho",sign:"MERCADINHO",wallS:"#8a6a44",wallE:"#75582f",roof:"#4c4038"},
  {x:3050,y:700,w:420,h:300,H:110,label:"posto",sign:"POSTO · LOJA",wallS:"#7d8489",wallE:"#687078",roof:"#3f5a66"},
  {x:3050,y:1800,w:560,h:380,H:135,label:"delegacia",sign:"DELEGACIA",wallS:"#4a5a72",wallE:"#3d4c61",roof:"#333c4a"},
  {x:4050,y:1800,w:600,h:400,H:140,label:"hospital",sign:"HOSPITAL",wallS:"#cfc8b4",wallE:"#b8b09a",roof:"#5d6a72"},
  {x:1800,y:2650,w:520,h:360,H:120,label:"oficina",sign:"OFICINA",wallS:"#6e5a44",wallE:"#5d4c39",roof:"#4a3a2c"},
  {x:1100,y:3900,w:620,h:440,H:170,label:"celeiro",sign:"",wallS:"#8a352a",wallE:"#732c23",roof:"#5d4433"},
  {x:4500,y:380,w:380,h:300,H:105,label:"cabana",sign:"",wallS:"#6b4e33",wallE:"#5d432c",roof:"#4a382c"},
  {x:3100,y:2850,w:420,h:320,H:115,label:"casa bairro",sign:"",wallS:"#9a7d5a",wallE:"#82684a",roof:"#5d4433"},
  {x:3800,y:2900,w:420,h:320,H:115,label:"casa bairro",sign:"",wallS:"#7a8a72",wallE:"#67755f",roof:"#4c4038"},
  {x:3400,y:3450,w:460,h:340,H:120,label:"casa bairro",sign:"",wallS:"#8a5a4a",wallE:"#74493c",roof:"#54402e"}
];
var ENTERABLE_SPR={casa:"predios-casa",mercadinho:"predios-mercadinho",posto:"predios-posto",
  delegacia:"predios-delegacia",hospital:"predios-hospital",oficina:"predios-oficina",
  celeiro:"predios-celeiro",cabana:"predios-cabana"};
ENTERABLES.forEach(function(b,i){
  b.spr=ENTERABLE_SPR[b.label]||"predios-casa";
  if(b.label==="casa bairro"){ /* bairro variado com a mesma arte */
    if(i===9){b.spr="predios-cabana";}
    else if(i===8){b.variant="hue1";}
    else if(i===10){b.variant="warm";}
  }
});
var ZONES=[
  {name:"Cemitério",x:120,y:120,w:1060,h:1060,color:"#3c4a2c"},
  {name:"Casa de tijolos",x:1480,y:120,w:1100,h:1020,color:"#506034"},
  {name:"Rua principal",x:0,y:1180,w:5600,h:500,color:"#3d4653"},
  {name:"Floresta",x:3800,y:120,w:1680,h:1060,color:"#2e4226"},
  {name:"Posto de gasolina",x:2900,y:600,w:900,h:580,color:"#5d646c"},
  {name:"Mercadinho",x:1700,y:1620,w:820,h:420,color:"#8a6a44"},
  {name:"Delegacia",x:2950,y:1700,w:760,h:620,color:"#4a5a72"},
  {name:"Hospital",x:3950,y:1700,w:800,h:640,color:"#cfc8b4"},
  {name:"Oficina",x:1650,y:2550,w:820,h:620,color:"#6e5a44"},
  {name:"Bairro",x:2950,y:2700,w:1950,h:1150,color:"#7a6a52"},
  {name:"Fazenda",x:820,y:3700,w:1750,h:1120,color:"#7d8f4a"},
  {name:"Estrada rural",x:300,y:1620,w:460,h:3980,color:"#4a4640"},
  {name:"Rio e pontes",x:0,y:4780,w:5600,h:400,color:"#2e5a72"},
  {name:"Mata sul",x:760,y:5120,w:4840,h:480,color:"#33482a"}
];
var PUDDLES=[[900,1420],[2100,1360],[3400,1480],[4550,1380],[530,2050],[3400,2300],[1500,2950],[3900,3350],[2050,4250],[3400,4400]];
var BARRICADE_SPOTS=[
  {x:1905,y:795,label:"janela da sala"},{x:2215,y:795,label:"janela da cozinha"},
  {x:2060,y:800,label:"porta da casa"},{x:2110,y:1935,label:"porta do mercadinho"},
  {x:3330,y:2195,label:"porta da delegacia"},{x:1410,y:4355,label:"portão do celeiro"}
];

/* ================= armas e construção ================= */
var WEAPONS={
  pistol:{name:"Pistola",icon:"🔫",kind:"gun",dmg:38,rate:0.21,mag:8,ammo:"leve",noise:700,spread:0.012,speed:1500,life:0.8,reload:1.1,kick:2.2},
  shotgun:{name:"Espingarda",icon:"💥",kind:"gun",dmg:17,rate:0.88,mag:5,ammo:"cartucho",noise:860,spread:0.15,pellets:7,speed:1350,life:0.42,reload:1.7,kick:6},
  smg:{name:"Submetralhadora",icon:"🔥",kind:"gun",dmg:22,rate:0.09,mag:24,ammo:"leve",noise:640,spread:0.05,speed:1450,life:0.65,reload:1.35,kick:1.4,auto:true},
  rifle:{name:"Rifle de precisão",icon:"🎯",kind:"gun",dmg:125,rate:0.98,mag:5,ammo:"rifle",noise:960,spread:0.002,speed:2400,life:1.15,reload:1.8,kick:5,pierce:2},
  bow:{name:"Arco",icon:"🏹",kind:"bow",dmg:58,rate:0.58,mag:1,ammo:"flecha",noise:55,spread:0.006,speed:980,life:0.95,reload:0.45,kick:0.6},
  axe:{name:"Machado",icon:"🪓",kind:"melee",dmg:40,rate:0.48,noise:110,reach:102,arc:1.15},
  machete:{name:"Facão",icon:"🔪",kind:"melee",dmg:28,rate:0.3,noise:80,reach:92,arc:1.45}
};
var WEAPON_ORDER=["pistol","shotgun","smg","rifle","bow","axe","machete"];
[["pistol","itens-pistola"],["shotgun","itens-espingarda"],["smg","itens-submetralhadora"],
 ["rifle","itens-rifle"],["bow","itens-arco"],["axe","itens-machado"],["machete","itens-facao"]]
 .forEach(function(p){WEAPONS[p[0]].spr=p[1];});
var AMMO_NAMES={leve:"munição leve",cartucho:"cartuchos",rifle:"munição de rifle",flecha:"flechas"};
var BUILD_DEFS={
  fence:{name:"Cerca",icon:"🚧",wood:3,metal:0,hp:170,w:104,h:26},
  wall:{name:"Parede",icon:"🧱",wood:5,metal:2,hp:340,w:104,h:30},
  gate:{name:"Portão",icon:"🚪",wood:6,metal:2,hp:280,w:104,h:28},
  barricade:{name:"Barricada",icon:"🪵",wood:4,metal:0,hp:215,w:104,h:30},
  campfire:{name:"Fogueira",icon:"🔥",wood:5,metal:0,hp:110,w:72,h:72},
  chest:{name:"Baú",icon:"📦",wood:6,metal:2,hp:190,w:78,h:62},
  workbench:{name:"Bancada",icon:"🛠️",wood:8,metal:4,hp:230,w:92,h:66}
};
[["fence","objetos-cerca-ferro"],["wall","objetos-parede-tijolo"],["gate","objetos-portao"],
 ["barricade","objetos-barricada"],["campfire","objetos-fogueira"],["chest","objetos-bau"],
 ["workbench","objetos-bancada"]].forEach(function(p){BUILD_DEFS[p[0]].spr=p[1];});
var ZOMBIE_SPR={common:"zumbis-comum",runner:"zumbis-corredor",brute:"zumbis-brutamontes",
  spitter:"zumbis-cuspidor",armored:"zumbis-blindado",crawler:"zumbis-rastejante",
  boss:"zumbis-devorador"};
/* Etapa 4 (escala): referencia = jogador com 92 unidades de altura
   (~1,75 m). Portas dos predios ficam ~105-115, lapide ~55-62,
   arvore 170-225, poste 168, carro 228 de comprimento, moto 124.
   So desenho: posicoes, colisoes e salvamento nao mudam. */
var PERSON_H=92;
var ZOMBIE_H={common:88,runner:85,brute:142,spitter:89,armored:93,crawler:0,boss:204};
var ZOMBIE_TYPES={
  common:{hp:72,chase:97,wander:35,dmg:9,r:17,scale:1},
  runner:{hp:55,chase:152,wander:52,dmg:7,r:15,scale:0.94},
  brute:{hp:520,chase:84,wander:26,dmg:23,r:30,scale:1.52},
  spitter:{hp:82,chase:72,wander:34,dmg:6,r:18,scale:1.06},
  armored:{hp:190,chase:76,wander:30,dmg:12,r:18,scale:1.08},
  crawler:{hp:46,chase:92,wander:40,dmg:6,r:13,scale:0.8},
  boss:{hp:2600,chase:94,wander:24,dmg:34,r:44,scale:2.35}
};

/* ================= mapa: sólidos e objetos ================= */
var solids=[],bigSolids=[],statics=[],lampList=[],windowLights=[],workbenchStatics=[];
/* ===== grade espacial (otimizacao) =====
   Colisao, linha de visao e desenho consultam so a vizinhanca, em vez
   de varrer todos os solidos/objetos do mapa a cada quadro. */
var GRID_CELL=400,GRID_N=14; /* 14x14 celulas cobrem os 5600 do mundo */
var solidsGrid=null,staticsGrid=null,solidsGridDirty=true,staticsGridDirty=true,_gridStamp=0;
function gridIndex(v){var i=Math.floor(v/GRID_CELL);return i<0?0:(i>=GRID_N?GRID_N-1:i);}
function buildSolidsGrid(){
  solidsGrid=[];
  for(var i=0;i<GRID_N*GRID_N;i++)solidsGrid.push([]);
  for(var j=0;j<solids.length;j++){
    var s=solids[j];
    var x0=gridIndex(s.x),x1=gridIndex(s.x+s.w),y0=gridIndex(s.y),y1=gridIndex(s.y+s.h);
    for(var gy=y0;gy<=y1;gy++)for(var gx=x0;gx<=x1;gx++)solidsGrid[gy*GRID_N+gx].push(s);
  }
  solidsGridDirty=false;
}
function buildStaticsGrid(){
  staticsGrid=[];
  for(var i=0;i<GRID_N*GRID_N;i++)staticsGrid.push([]);
  for(var j=0;j<statics.length;j++){
    var o=statics[j];
    staticsGrid[gridIndex(o.y)*GRID_N+gridIndex(o.x)].push(o);
  }
  staticsGridDirty=false;
}
/* chama fn(objeto) p/ cada objeto nas celulas do retangulo; fn pode
   devolver true p/ parar. Sem alocacao: carimbo evita duplicar solido
   que ocupa varias celulas. */
function gridEach(grid,minX,minY,maxX,maxY,fn){
  var x0=gridIndex(minX),x1=gridIndex(maxX),y0=gridIndex(minY),y1=gridIndex(maxY);
  var stamp=++_gridStamp;
  for(var gy=y0;gy<=y1;gy++)for(var gx=x0;gx<=x1;gx++){
    var cell=grid[gy*GRID_N+gx];
    for(var i=0;i<cell.length;i++){
      var o=cell[i];
      if(o._gs===stamp)continue;o._gs=stamp;
      if(fn(o))return true;
    }
  }
  return false;
}
function solid(x,y,w,h,extra){
  var s={x:x,y:y,w:w,h:h};if(extra)for(var k in extra)s[k]=extra[k];
  s._big=(w>=30||h>=30)&&!s.noLos;
  solids.push(s);if(s._big)bigSolids.push(s);
  solidsGridDirty=true;
  return s;
}
function addStatic(kind,x,y,extra){
  var o={kind:kind,x:x,y:y};if(extra)for(var k in extra)o[k]=extra[k];
  statics.push(o);if(kind==="lamp")lampList.push(o);
  if(kind==="workbenchStatic")workbenchStatics.push(o);
  staticsGridDirty=true;return o;
}
function enterableWalls(b){
  var doorX=b.x+b.w/2;
  solid(b.x,b.y-10,b.w,20);
  solid(b.x-10,b.y,20,b.h);
  solid(b.x+b.w-10,b.y,20,b.h);
  solid(b.x,b.y+b.h-10,doorX-48-b.x,20);
  solid(doorX+48,b.y+b.h-10,b.x+b.w-doorX-48,20);
}
function treeAt(x,y,kind,s){
  var o=addStatic(kind||"tree",x,y,{seed:hash(x,y),s:s||(0.9+hash(y,x)*0.5),chops:0,shakeT:0});
  o.solidRef=solid(x-13,y-11,26,22);return o;
}
function buildWorld(){
  solids=[];bigSolids=[];statics=[];lampList=[];windowLights=[];workbenchStatics=[];
  solidsGridDirty=true;staticsGridDirty=true;
  var x,y,i;
  function pointBlocked(px,py,pad){
    for(var j=0;j<solids.length;j++){var q=solids[j];
      if(px>q.x-pad&&px<q.x+q.w+pad&&py>q.y-pad&&py<q.y+q.h+pad)return true;}
    for(var k=0;k<ENTERABLES.length;k++){var b=ENTERABLES[k];
      if(px>b.x-14&&px<b.x+b.w+14&&py>b.y-14&&py<b.y+b.h+95)return true;}
    return false;
  }
  /* --- cemitério --- */
  var cx0=150,cy0=150,cx1=1150,cy1=1150;
  var FENCE={noBullet:true,noLos:true}; /* cerca vazada: bloqueia corpo, nao tiro nem visao */
  solid(cx0,cy0-8,cx1-cx0,16,FENCE);solid(cx0,cy0,16,cy1-cy0,FENCE);solid(cx1-16,cy0,16,cy1-cy0,FENCE);
  solid(cx0,cy1-8,640-cx0,16,FENCE);solid(800,cy1-8,cx1-800,16,FENCE);
  solid(632,cy1-10,24,24,FENCE);solid(784,cy1-10,24,24,FENCE); /* pilares do portao */
  for(x=cx0;x<=cx1;x+=46){addStatic("fencePost",x,cy0);if(x<630||x>810)addStatic("fencePost",x,cy1);}
  for(y=cy0+46;y<cy1;y+=46){addStatic("fencePost",cx0,y);addStatic("fencePost",cx1,y);}
  addStatic("gateSign",720,cy1-6,{txt:"CEMITÉRIO"});solid(661,cy1-13,14,14,{noBullet:true});solid(765,cy1-13,14,14,{noBullet:true});
  addStatic("gateHalf",648,cy1+4,{spr:"objetos-portao-esquerda"});
  addStatic("gateHalf",792,cy1+4,{spr:"objetos-portao-direita"});
  addStatic("chapel",430,330,{dOff:75});solid(340,250,180,160);
  windowLights.push([430,405]);
  for(var gx=230;gx<1100;gx+=86)for(var gy=520;gy<1100;gy+=92){
    var jx=gx+hash(gx,gy)*36-18,jy=gy+hash(gy,gx)*30-15;
    if(Math.abs(jx-720)<70||Math.abs(jy-830)<60)continue;
    if(dist(jx,jy,650,680)<140)continue;
    var r=hash(jx*3,jy*7);
    addStatic(r<0.22?"cross":(r<0.4?"tombTall":"tomb"),jx,jy,{tilt:hash(jy,jx)*0.24-0.12,seed:r});
    solid(jx-17,jy-10,34,20,{noBullet:true,noLos:true});
  }
  [[260,300],[1020,300],[300,1020],[1040,980],[880,240]].forEach(function(p){treeAt(p[0],p[1],"deadTree",1);});
  /* --- edifícios exploráveis + móveis --- */
  ENTERABLES.forEach(function(b){
    enterableWalls(b);
    addStatic("enterable",b.x+b.w/2,b.y+b.h,{b:b});
    if(b.sign)windowLights.push([b.x+b.w/2,b.y+b.h]);
  });
  /* divisórias e móveis da casa */
  solid(2050,HOUSE.y,16,240);solid(2050,640,16,72);solid(HOUSE.x,560,180,16); /* divisoria para antes da porta */
  addStatic("sofa",1900,700);solid(1845,672,110,52);
  addStatic("table",1980,660);solid(1938,632,84,56);
  addStatic("counter",2230,420);solid(2160,392,140,54);
  addStatic("bed",1905,430);solid(1852,392,106,76);
  addStatic("shelf",2285,700);solid(2245,678,80,40);
  [[1860,905],[1980,905],[2140,905],[2260,905]].forEach(function(p){addStatic("porchPost",p[0],p[1]);solid(p[0]-7,p[1]-7,14,14);});
  solid(1840,898,150,12);solid(2150,898,140,12);
  addStatic("rocker",1915,845);solid(1897,833,36,24,{noBullet:true,noLos:true});
  addStatic("fireBarrel",2335,905);solid(2312,884,46,42,{noLos:true});
  solid(1500,1080,420,14,FENCE);solid(2180,1080,370,14,FENCE);
  for(x=1500;x<=2550;x+=52)if(x<1900||x>2200)addStatic("woodFence",x,1087);
  [[1600,300],[2480,300],[1600,980],[2500,760]].forEach(function(p){treeAt(p[0],p[1],"tree",1.15);});
  windowLights.push([1900,780],[2230,780]);
  /* móveis dos outros interiores */
  function furniture(list){list.forEach(function(f){
    addStatic(f[0],f[1],f[2]);
    var dims={shelf:[80,40],counter:[140,54],bed:[106,76],table:[84,56],sofa:[110,52],workbenchStatic:[92,66],hay:[76,56]};
    var d=dims[f[0]]||[70,50];
    solid(f[1]-d[0]/2,f[2]-d[1]/2,d[0],d[1],f[0]==="shelf"?null:{noLos:true});
  });}
  furniture([["shelf",1950,1750],["shelf",2150,1750],["shelf",1950,1900],["counter",2280,1800],["table",2050,1850]]); /* mercadinho */
  furniture([["counter",3260,790],["shelf",3400,780],["table",3180,900]]); /* posto */
  furniture([["table",3250,1950],["table",3450,1950],["shelf",3550,1900],["counter",3180,2100],["sofa",3500,2100]]); /* delegacia */
  furniture([["bed",4200,1950],["bed",4450,1950],["bed",4200,2120],["counter",4550,2100],["shelf",4120,1900]]); /* hospital */
  furniture([["workbenchStatic",1950,2800],["shelf",2220,2750],["table",2180,2920],["counter",1850,2920]]); /* oficina */
  furniture([["hay",1250,4050],["hay",1450,4050],["hay",1250,4220],["table",1600,4100]]); /* celeiro */
  furniture([["bed",4620,470],["table",4780,560],["shelf",4560,600]]); /* cabana */
  furniture([["sofa",3250,3050],["bed",3400,2950],["table",3180,3000]]);
  furniture([["sofa",3950,3100],["bed",4100,3000],["counter",3900,3000]]);
  furniture([["sofa",3550,3650],["bed",3720,3550],["table",3480,3600]]);
  /* --- rua principal e avenidas --- */
  for(x=420;x<5500;x+=480){addStatic("lamp",x,1252);solid(x-8,1244,16,16,{noBullet:true});}
  for(x=650;x<5500;x+=480){addStatic("lamp",x,1608);solid(x-8,1600,16,16,{noBullet:true});}
  for(y=1950;y<4750;y+=520){addStatic("lamp",3222,y);solid(3214,y-8,16,16,{noBullet:true});addStatic("lamp",3582,y+260);solid(3574,y+252,16,16,{noBullet:true});}
  addStatic("car",1120,1375,{flip:1,color:"#7a4a3a"});solid(1035,1338,175,72);
  addStatic("car",1930,1505,{flip:-1,color:"#3f5a66"});solid(1845,1468,175,72);
  addStatic("car",2850,1380,{flip:1,color:"#5d5240"});solid(2765,1343,175,72);
  addStatic("car",4200,1490,{flip:-1,color:"#6e3a30"});solid(4115,1453,175,72);
  addStatic("car",5050,1390,{flip:1,color:"#46523a"});solid(4965,1353,175,72);
  addStatic("car",3400,2650,{flip:1,color:"#54486a"});solid(3315,2613,175,72);
  addStatic("car",3950,3520,{flip:-1,color:"#7a6a3a"});solid(3865,3483,175,72);
  addStatic("sign",1320,1245,{txt:"RUA DAS FLORES"});solid(1313,1238,14,14,{noBullet:true});
  addStatic("sign",3400,1245,{txt:"AV. CENTRAL"});solid(3393,1238,14,14,{noBullet:true});
  addStatic("sign",4700,1245,{txt:"HOSPITAL →"});solid(4693,1238,14,14,{noBullet:true});
  addStatic("building",1200,2050,{w:640,h:330,H:165,label:"terraco"});
  solid(880,1720,640,330);windowLights.push([1010,2050]);
  /* --- posto de gasolina: cobertura e bombas --- */
  addStatic("canopy",3350,1220,{x0:2980,y0:1010,x1:3720,y1:1220});
  [[3030,1060],[3670,1060],[3030,1180],[3670,1180]].forEach(function(p){addStatic("canopyPost",p[0],p[1]);solid(p[0]-8,p[1]-8,16,16,{noBullet:true});});
  [[3180,1120],[3350,1120],[3520,1120]].forEach(function(p){addStatic("pump",p[0],p[1]);solid(p[0]-20,p[1]-16,40,32,{noLos:true});});
  addStatic("sign",2920,1210,{txt:"POSTO ⛽"});solid(2913,1203,14,14,{noBullet:true});
  /* --- floresta densa (NE) e mata sul --- */
  for(i=0;i<210;i++){
    var fx=3850+hash(i,41)*1620,fy=170+hash(41,i)*1010;
    if(fx>4420&&fx<4960&&fy>320&&fy<760)continue; /* clareira da cabana */
    if(Math.abs(fy-830)<55)continue;               /* trilha */
    treeAt(fx,fy,hash(i,5)<0.18?"deadTree":"tree");
  }
  for(i=0;i<90;i++){
    var sx=850+hash(i,53)*4650,sy=5150+hash(53,i)*380;
    if(sx<820)continue;
    if(sx>3150&&sx<3650)sx+=560; /* saida da ponte leste livre */
    treeAt(sx,sy,hash(i,7)<0.2?"deadTree":"tree");
  }
  for(i=0;i<46;i++){
    var tx=140+hash(i,31)*5320,ty=140+hash(31,i)*5320;
    if(tx>120&&tx<1180&&ty>120&&ty<1180)continue;
    if(tx>1480&&tx<2580&&ty>120&&ty<1120)continue;
    if(ty>1180&&ty<1680)continue;
    if(tx>330&&tx<740&&ty>1580)continue;
    if(tx>3800&&ty<1200)continue;
    if(tx>2880&&tx<3800&&ty>560&&ty<1280)continue;
    if(tx>850&&tx<1560&&ty>1690&&ty<2080)continue;
    if(tx>1650&&tx<3900&&ty>1600&&ty<3900)continue;
    if(tx>3900&&tx<4950&&ty>1600&&ty<3950)continue;
    if(tx>800&&tx<2600&&ty>3650&&ty<4850)continue;
    if(ty>4780)continue;
    if(ty>4520&&tx>3150&&tx<3650)tx+=560; /* entrada da ponte leste livre */
    if(ty>4520&&tx>280&&tx<780)tx+=560;   /* entrada da ponte oeste livre */
    treeAt(tx,ty,hash(i,5)<0.25?"deadTree":"tree");
  }
  /* mato alto da estrada e das margens */
  for(i=0;i<110;i++){
    var side=i%2?1:-1,gy2=1660+hash(i,7)*3150,gx2=530+side*(185+hash(7,i)*130);
    addStatic("tallGrass",gx2,gy2,{seed:hash(i,i*3)});
  }
  for(i=0;i<70;i++)addStatic("tallGrass",200+hash(i,61)*5200,4760+hash(61,i)*70,{seed:hash(i,3)});
  addStatic("sign",745,2280,{txt:"SAÍDA ↓"});solid(738,2273,14,14,{noBullet:true});
  addStatic("sign",320,1900,{txt:"CIDADE ↑"});solid(313,1893,14,14,{noBullet:true});
  addStatic("sign",760,4620,{txt:"PONTE ↓"});solid(753,4613,14,14,{noBullet:true});
  addStatic("sign",3400,4620,{txt:"PONTE ↓"});solid(3393,4613,14,14,{noBullet:true});
  /* --- bairro: casas decorativas e cercas --- */
  [[4550,2950,"#8a7d6a"],[4550,3500,"#6a7d8a"],[3100,3750,"#7d6a5a"]].forEach(function(hh){
    addStatic("building",hh[0],hh[1]+150,{w:400,h:300,H:115,label:"casa",color:hh[2]});
    solid(hh[0]-200,hh[1]-150,400,300);
  });
  for(x=3000;x<=4800;x+=52){if((x<3350||x>3450)&&(x<3920||x>4080))addStatic("woodFence",x,3330);}
  solid(3000,3323,340,14,FENCE);solid(3460,3323,460,14,FENCE);solid(4080,3323,720,14,FENCE);
  /* --- fazenda: cercas do pasto e feno --- */
  for(x=900;x<=2400;x+=52){if(x<1500||x>1620)addStatic("woodFence",x,4620);}
  solid(900,4613,600,14,FENCE);solid(1630,4613,770,14,FENCE);
  for(y=3750;y<=4620;y+=52)addStatic("woodFence",2420,y);
  solid(2413,3750,14,870,FENCE);
  [[1950,4050],[2150,4250],[1850,4450],[2250,3950]].forEach(function(p){
    addStatic("hay",p[0],p[1]);solid(p[0]-38,p[1]-28,76,56,{noLos:true});
  });
  addStatic("sign",1560,3680,{txt:"FAZENDA"});solid(1553,3673,14,14,{noBullet:true});
  /* --- rio: margens sólidas, pontes livres --- */
  var WATER={noBullet:true,noLos:true};
  solid(0,4844,380,262,WATER);solid(680,4844,2570,262,WATER);solid(3550,4844,2050,262,WATER);
  /* corrimãos das pontes */
  solid(372,4840,14,270,FENCE);solid(674,4840,14,270,FENCE);
  solid(3242,4840,14,270,FENCE);solid(3544,4840,14,270,FENCE);
  for(y=4860;y<5100;y+=46){
    addStatic("fencePost",379,y);addStatic("fencePost",681,y);
    addStatic("fencePost",3249,y);addStatic("fencePost",3551,y);
  }
  /* saída sul */
  solid(300,5392,150,16,FENCE);solid(640,5392,150,16,FENCE);
  solid(452,5394,22,22,FENCE);solid(594,5394,22,22,FENCE); /* pilares da saida */
  for(x=315;x<=775;x+=46)if(x<440||x>625)addStatic("woodFence",x,5400);
  addStatic("gateSign",532,5394,{txt:"SAÍDA"});solid(473,5387,14,14,{noBullet:true});solid(577,5387,14,14,{noBullet:true});
  addStatic("gateHalf",462,5404,{spr:"objetos-portao-esquerda"});
  addStatic("gateHalf",602,5404,{spr:"objetos-portao-direita"});
  /* enfeites: caixas, tambores e mato nos lugares certos */
  [[2480,1560,"objetos-caixa",84],[2545,1600,"objetos-caixa",68],[2360,2620,"objetos-caixa",80],
   [1720,2620,"objetos-tambor",58],[2920,1280,"objetos-tambor",58],[3780,1280,"objetos-tambor",58],
   [4820,760,"objetos-caixa",76],[1180,4480,"objetos-caixa",82],[1245,4520,"objetos-tambor",56],
   [4700,2380,"objetos-caixa",74],[1560,2380,"objetos-tambor",56],[2620,3380,"objetos-caixa",78]
  ].forEach(function(d){
    addStatic("decor",d[0],d[1],{spr:d[2],w:d[3],dOff:10});
    if(d[2]==="objetos-tambor")solid(d[0]-17,d[1]-15,34,30,{noLos:true});
    else solid(d[0]-d[3]*0.34,d[1]-d[3]*0.2,d[3]*0.68,d[3]*0.4,{noLos:true});
  });
  for(i=0;i<60;i++){
    var mx=200+hash(i,91)*5200,my=200+hash(91,i)*5200;
    if(my>1200&&my<1660)continue;
    if(my>4820&&my<5140)continue;
    if(pointBlocked(mx,my,-30))continue;
    addStatic("tallGrass",mx,my,{seed:hash(i,13)});
  }
  /* pedras e arbustos */
  for(i=0;i<130;i++){
    var bx=140+hash(i,77)*5320,by=140+hash(77,i)*5320;
    if(by>1240&&by<1620)continue;
    if(by>4830&&by<5130)continue;
    if(by>4520&&((bx>280&&bx<780)||(bx>3150&&bx<3650)))continue;
    if(pointBlocked(bx,by,4))continue;
    var isRock=hash(i,9)>=0.5;
    addStatic(isRock?"rock":"bush",bx,by,{seed:hash(bx,by)});
    if(isRock)solid(bx-13,by-9,26,18,{noBullet:true});
  }
}

/* ================= estado do jogo ================= */
var state="menu";
var player,zombies,crates,bullets,acid,particles,floaters,barrels,fuelItems,moto,stats,gameTime;
var nodes,weaponPickups,structures,discovered,currentZone,buildMode,missionIdx,nightCount,hordeSpawnedCycle,weather;
var car,npcs,throwables,fires,traps,bossRef,detectLevel=0,saveTimer=0,questItem,currentNpc=null;
var settings={quality:(window.innerWidth<820||("ontouchstart" in window))?"medio":"alto",volume:0.9,showFps:true};
try{
  var savedSettings=JSON.parse(localStorage.getItem("estradaMortaSettings")||"null");
  if(savedSettings){settings.quality=QUALITY[savedSettings.quality]?savedSettings.quality:settings.quality;
    /* 'alto' gravado antes desta versao travava o celular: volta p/
       medio uma vez; se o jogador escolher alto de novo, respeita. */
    if(!savedSettings.v2&&settings.quality==="alto"&&
       (window.innerWidth<820||("ontouchstart" in window)))
      settings.quality="medio";
    if(savedSettings.v2)settings.v2=true;
    if(typeof savedSettings.volume==="number")settings.volume=savedSettings.volume;
    if(typeof savedSettings.showFps==="boolean")settings.showFps=savedSettings.showFps;}
}catch(e){}
function applySettings(){
  document.body.classList.toggle("lowq",settings.quality==="baixo");
  ["selQuality","selQuality2"].forEach(function(id){
    var el=document.getElementById(id);if(el)el.value=settings.quality;});
  ["chkFps","chkFps2"].forEach(function(id){
  $(id).addEventListener("change",function(){
    settings.showFps=this.checked;persistSettings();applySettings();
  });
});
["rngVolume","rngVolume2"].forEach(function(id){
    var el=document.getElementById(id);if(el)el.value=Math.round(settings.volume*100);});
  ["chkFps","chkFps2"].forEach(function(id){
    var el=document.getElementById(id);if(el)el.checked=settings.showFps;});
  var ft=document.getElementById("fpsTag");
  if(ft)ft.classList.toggle("off",!settings.showFps);
  if(masterGain)masterGain.gain.value=soundOn?settings.volume:0;
  if(typeof clearGroundChunks==="function")clearGroundChunks();
  resize();
}
function persistSettings(){
  try{localStorage.setItem("estradaMortaSettings",JSON.stringify(settings));}catch(e){}
}
var fireflies=[];
for(var fi=0;fi<46;fi++)fireflies.push({x:rand(200,1100),y:rand(200,1100),p:rand(0,9),s:rand(0.5,1.3)});
var fogBlobs=[];
for(var fbi=0;fbi<26;fbi++)fogBlobs.push({x:rand(0,5600),y:rand(0,5600),r:rand(180,420),s:rand(6,18)});

function makeZombie(type,x,y){
  var t=ZOMBIE_TYPES[type];
  return {id:entId("z"),type:type,x:x,y:y,hx:x,hy:y,r:t.r,hp:t.hp,maxHp:t.hp,face:rand(0,6.28),state:"wander",
    tx:x,ty:y,wait:rand(0,3),atkCd:0,walk:rand(0,9),hurtT:0,deadT:0,moving:false,
    atkT:0,atkDur:0.38,kbx:0,kby:0,deadDir:0,_landed:false,
    brute:type==="brute"||type==="boss",boss:type==="boss",seed:Math.random(),groanT:rand(2,14),lastX:x,lastY:y,loseT:0,
    faceSm:null,stepAmp:0,spdSm:0,_vx:0,_vy:0,_px:x,_py:y,
    spitCd:rand(1,2.5),structCd:0,detect:0,slowT:0,bossCd:6,chargeT:0,chargeCd:4,
    slot:(nextEntId%14)/14*6.283+rand(-0.12,0.12)};
}
function resetGame(){
  buildWorld();
  player={id:"player-1",x:650,y:680,r:17,isPlayer:true,hp:100,food:82,water:76,stam:100,aim:-Math.PI/2,face:-Math.PI/2,
    aimTarget:-Math.PI/2,faceSm:-Math.PI/2,aimK:0,wantAim:false,vx:0,vy:0,crouchK:0,runK:0,lean:0,_bobNow:0,
    walk:0,moving:false,running:false,reloadT:0,shotCd:0,swingT:0,equipT:0,hurtT:0,poisonT:0,
    kbx:0,kby:0,deadT:0,deadDir:0,hurtCd:0,_moveSd:{x:0,y:0},
    flashlight:true,lanternUp:false,hasFuel:false,riding:false,vehicle:null,crouch:false,stepAcc:0,
    items:{food:1,water:1,med:0,bandage:0,medkit:0,molotov:0,grenade:0,trap:0},
    weapon:"pistol",owned:{pistol:true,axe:true},
    mags:{pistol:8,shotgun:0,smg:0,rifle:0,bow:0},
    ammo:{leve:32,cartucho:0,rifle:0,flecha:0},
    res:{wood:6,metal:2,cloth:1,gas:0},dead:false};
  zombies=[];
  var spawns=[
    ["common",225,255],["common",1075,265],["crawler",255,1065],["common",1065,1055],["crawler",985,205],
    ["common",1650,620],["runner",2450,520],["common",1700,1000],["spitter",2420,1010],["common",2060,1180],
    ["runner",500,1430],["common",1450,1360],["runner",1750,1560],["common",2350,1400],["common",900,1540],
    ["runner",2850,1450],["common",3900,1400],["runner",4800,1500],["common",5300,1380],
    ["armored",3300,2050],["common",3450,2250],["armored",3200,1900],
    ["crawler",4350,2050],["common",4500,2250],["spitter",4200,1900],
    ["common",2100,1900],["runner",2300,2050],["common",1950,2150],
    ["common",2050,2900],["armored",2200,3050],["runner",1750,3100],
    ["common",3300,3150],["runner",4000,3250],["common",3600,3750],["crawler",4450,3650],["runner",3150,3550],
    ["spitter",4300,600],["common",4700,900],["runner",5100,500],["spitter",5000,1050],["common",4050,350],["crawler",4750,620],
    ["common",3150,1150],["runner",3600,1080],["common",3000,850],
    ["common",1500,4500],["spitter",2100,4400],["runner",1050,4550],["common",2300,4100],
    ["common",820,2050],["runner",260,2250],["common",800,3300],["spitter",280,3900],["common",820,4400],
    ["common",3400,4200],["runner",3400,3000],["common",3400,4550],
    ["spitter",1500,4720],["crawler",2500,4700],["common",4300,4700],
    ["common",1500,5300],["runner",2600,5350],["spitter",3800,5300],["common",4800,5250]
  ];
  spawns.forEach(function(s){zombies.push(makeZombie(s[0],s[1],s[2]));});
  zombies.push(makeZombie("brute",2060,985));    /* varanda da casa */
  zombies.push(makeZombie("brute",1410,4480));   /* celeiro */
  zombies.push(makeZombie("brute",3330,2320));   /* delegacia */
  function crate(x,y,type,rarity,ammoType){return {id:entId("crate"),x:x,y:y,type:type,rarity:rarity||"comum",ammoType:ammoType||"leve",opened:false};}
  crates=[
    crate(545,420,"food"),crate(980,900,"ammo","comum","leve"),crate(300,1330,"food"),
    crate(2225,720,"med","raro"),crate(2200,855,"water"),crate(2460,980,"wood"),
    crate(1245,1460,"ammo","comum","leve"),crate(760,1700,"food"),crate(855,2320,"water"),
    crate(2620,1500,"metal"),crate(2050,1750,"food","raro"),crate(2320,1850,"ammo","raro","cartucho"),
    crate(3260,930,"ammo","raro","leve"),crate(3550,820,"metal","raro"),crate(3120,760,"food"),
    crate(3520,2050,"ammo","epico","rifle"),crate(3150,2150,"med","raro"),
    crate(4520,1950,"med","epico"),crate(4150,2250,"med","raro"),crate(4400,2250,"water"),
    crate(2200,2850,"metal","raro"),crate(1880,3000,"ammo","comum","leve"),
    crate(3350,3000,"food"),crate(4050,3050,"water"),crate(3680,3700,"med"),
    crate(4650,520,"food","raro"),crate(4520,650,"ammo","raro","flecha"),
    crate(1550,4000,"ammo","epico","rifle"),crate(1250,4300,"food","raro"),crate(2050,4550,"wood"),
    crate(3400,3900,"ammo","comum","cartucho"),crate(3400,4700,"med"),
    crate(520,4650,"water"),crate(4800,1450,"metal"),crate(5300,900,"wood","raro")
  ];
  crates.push(crate(3350,820,"gas","raro"),crate(3180,930,"gas"),crate(2050,1900,"cloth"),
    crate(4300,2000,"cloth","raro"),crate(4600,560,"cloth"),crate(1500,4150,"cloth"),
    crate(3400,2100,"grenade","raro"),crate(2250,3000,"grenade"),crate(4700,1400,"cloth"),
    crate(900,900,"cloth"),crate(3650,3600,"gas"),crate(1900,700,"cloth"));
  crates.forEach(function(c){c.solidRef=solid(c.x-24,c.y-17,48,34,{noLos:true});});
  barrels=[{x:2285,y:955,hp:30,dead:false},{x:1560,y:1520,hp:30,dead:false},
    {x:3050,y:1150,hp:30,dead:false},{x:3680,y:1040,hp:30,dead:false},
    {x:2300,y:2700,hp:30,dead:false},{x:1650,y:4450,hp:30,dead:false}];
  barrels.forEach(function(b){b.solidRef=solid(b.x-17,b.y-15,34,30,{noLos:true});});
  fuelItems=[{x:1885,y:385,taken:false,place:"casa"},{x:3350,y:1045,taken:false,place:"posto"}];
  moto={id:"moto-1",x:530,y:2400,face:-Math.PI/2,hasFuel:false,speed:0,r:20,isPlayer:true};
  car={id:"carro-1",x:2620,y:1432,face:0,speed:0,r:36,isPlayer:true,fuel:38,color:"#2e6a72"};
  if(throwables)for(var rti=0;rti<throwables.length;rti++)throwablePool.push(throwables[rti]);
  throwables=[];fires=[];traps=[];bossRef=null;detectLevel=0;saveTimer=0;
  questItem={x:5220,y:320,taken:false};
  npcs=[
    {id:"marta",name:"Marta",role:"Sobrevivente da cabana",x:4660,y:580,hx:4660,hy:580,face:2.4,walk:0,moving:false,r:17,seed:0.4,
     hp:100,stage:0,shirt:"#8a5a7a",hair:"#2e2a24",skin:"#c98d64",questKind:"fetch",count:0},
    {id:"ze",name:"Seu Zé",role:"Dono da fazenda",x:1520,y:4470,hx:1520,hy:4470,face:-0.6,walk:0,moving:false,r:17,seed:0.6,
     hp:120,stage:0,shirt:"#7d8f4a",hair:"#cfc8b4",skin:"#a8703f",questKind:"clear",count:0},
    {id:"lucia",name:"Dra. Lúcia",role:"Médica do hospital",x:4380,y:2080,hx:4380,hy:2080,face:2.8,walk:0,moving:false,r:17,seed:0.2,
     hp:100,stage:0,shirt:"#e8e2cc",hair:"#4a2c1a",skin:"#d9a878",questKind:"escort",count:0,
     tx:3330,ty:2280}
  ];
  npcs.forEach(function(n){n.hurtT=0;});
  nodes=[
    {kind:"wood",x:4200,y:500,amount:4},{kind:"wood",x:4950,y:800,amount:4},{kind:"wood",x:1600,y:1150,amount:3},
    {kind:"wood",x:2250,y:4300,amount:4},{kind:"wood",x:3250,y:3800,amount:3},{kind:"wood",x:900,y:3500,amount:3},
    {kind:"metal",x:2150,y:3050,amount:4},{kind:"metal",x:3600,y:1180,amount:3},{kind:"metal",x:2900,y:1500,amount:3},
    {kind:"metal",x:4200,y:1550,amount:3},{kind:"metal",x:3400,y:2450,amount:3},{kind:"metal",x:1150,y:1550,amount:3}
  ];
  nodes.forEach(function(n){n.solidRef=solid(n.x-26,n.y-18,52,36,{noLos:true});});
  weaponPickups=[
    {weapon:"shotgun",x:2280,y:1720,taken:false,ammo:10},
    {weapon:"smg",x:3520,y:1880,taken:false,ammo:48},
    {weapon:"rifle",x:1620,y:3980,taken:false,ammo:10},
    {weapon:"bow",x:4700,y:470,taken:false,ammo:16},
    {weapon:"machete",x:1980,y:2780,taken:false,ammo:0}
  ];
  structures=[];
  if(bullets)for(var rbi=0;rbi<bullets.length;rbi++)bulletPool.push(bullets[rbi]);
  if(acid)for(var rai=0;rai<acid.length;rai++)acidPool.push(acid[rai]);
  if(particles)for(var rpi=0;rpi<particles.length;rpi++)particlePool.push(particles[rpi]);
  if(floaters)for(var rfi=0;rfi<floaters.length;rfi++)floaterPool.push(floaters[rfi]);
  bullets=[];acid=[];particles=[];floaters=[];shakingTrees.length=0;
  stats={kills:0,shots:0,hits:0,loot:0,time:0,built:0,nights:0,distance:0,items:0,bosses:0};
  gameTime=0;nightCount=0;hordeSpawnedCycle=-1;missionIdx=0;
  discovered={};currentZone="Cemitério";
  buildMode={on:false,piece:"fence",rot:0,gx:0,gy:0,valid:false};
  weather={kind:"limpo",t:rand(70,130),intensity:0};
  resolveOverlap(car);resolveOverlap(moto);resolveOverlap(player);
  npcs.forEach(resolveOverlap);
  zombies.forEach(function(zn){if(zn.hp>0)resolveOverlap(zn);});
  cam.x=player.x;cam.y=player.y;ZOOM=baseZoom;
  discoverZoneAt(player.x,player.y,true);
  updateObjective();
}
/* ================= salvamento e recorde ================= */
var SAVE_KEY="estradaMortaSaveV3",RECORD_KEY="estradaMortaRecord";
function dayNumber(){return Math.floor(gameTime/CYCLE)+1;}
function getRecord(){
  try{return JSON.parse(localStorage.getItem(RECORD_KEY)||"null")||{days:0,kills:0};}catch(e){return {days:0,kills:0};}
}
function updateRecord(){
  var rec=getRecord(),days=dayNumber(),changed=false;
  if(days>rec.days){rec.days=days;changed=true;}
  if(stats.kills>rec.kills){rec.kills=stats.kills;changed=true;}
  if(changed){try{localStorage.setItem(RECORD_KEY,JSON.stringify(rec));}catch(e){}}
  return rec;
}
function hasSave(){
  try{return !!localStorage.getItem(SAVE_KEY);}catch(e){return false;}
}
function saveGame(silent){
  if(!player||state==="menu"||state==="dead")return false;
  try{
    var data={v:3,gameTime:gameTime,nightCount:nightCount,hordeSpawnedCycle:hordeSpawnedCycle,
      missionIdx:missionIdx,discovered:discovered,currentZone:currentZone,stats:stats,
      weather:weather,escaped:escaped,tutorialStage:tutorialStage,
      player:{x:player.x,y:player.y,hp:player.hp,food:player.food,water:player.water,stam:player.stam,
        aim:player.aim,flashlight:player.flashlight,lanternUp:player.lanternUp,hasFuel:player.hasFuel,
        items:player.items,weapon:player.weapon,owned:player.owned,mags:player.mags,ammo:player.ammo,res:player.res},
      moto:{x:moto.x,y:moto.y,face:moto.face,hasFuel:moto.hasFuel},
      car:{x:car.x,y:car.y,face:car.face,fuel:car.fuel},
      structures:structures.map(function(st){return {id:st.id,kind:st.kind,x:st.x,y:st.y,rot:st.rot,hp:st.hp,stored:st.stored};}),
      cratesOpened:crates.map(function(c){return c.opened?1:0;}),
      nodesAmount:nodes.map(function(n){return n.amount;}),
      weaponsTaken:weaponPickups.map(function(w){return w.taken?1:0;}),
      fuelTaken:fuelItems.map(function(f){return f.taken?1:0;}),
      barrelsDead:barrels.map(function(b){return b.dead?1:0;}),
      treesChopped:statics.map(function(o){return o.chops||0;}),
      traps:traps.map(function(t){return {x:t.x,y:t.y,uses:t.uses};}),
      questItemTaken:questItem.taken,
      npcs:npcs.map(function(n){return {x:n.x,y:n.y,hp:n.hp,stage:n.stage,count:n.count};}),
      zombies:zombies.filter(function(z){return z.hp>0;}).slice(0,140).map(function(z){
        return {id:z.id,type:z.type,x:z.x,y:z.y,hp:z.hp,state:z.state==="chase"?"investigate":z.state,horde:!!z.horde};})
    };
    localStorage.setItem(SAVE_KEY,JSON.stringify(data));
    updateRecord();
    if(!silent){
      var tag=document.getElementById("saveTag");
      if(tag){tag.style.opacity=1;setTimeout(function(){tag.style.opacity=0;},1800);}
    }
    refreshMenuSave();
    return true;
  }catch(e){return false;}
}
function loadGame(){
  var data=null;
  try{data=JSON.parse(localStorage.getItem(SAVE_KEY)||"null");}catch(e){}
  if(!data||!data.player)return false;
  resetGame();
  gameTime=data.gameTime||0;nightCount=data.nightCount||0;
  hordeSpawnedCycle=data.hordeSpawnedCycle===undefined?-1:data.hordeSpawnedCycle;
  missionIdx=data.missionIdx||0;discovered=data.discovered||{Cemitério:true};
  currentZone=data.currentZone||"Cemitério";
  if(data.stats)for(var k in data.stats)stats[k]=data.stats[k];
  if(data.weather)weather=data.weather;
  escaped=!!data.escaped;tutorialStage=data.tutorialStage||0;
  var sp=data.player;
  ["x","y","hp","food","water","stam","aim","flashlight","lanternUp","hasFuel","weapon"].forEach(function(k){
    if(sp[k]!==undefined)player[k]=sp[k];});
  ["items","owned","mags","ammo","res"].forEach(function(k){
    if(sp[k])for(var j in sp[k])player[k][j]=sp[k][j];});
  player.riding=false;player.vehicle=null;player.crouch=false;
  player.aimTarget=player.aim;player.faceSm=player.aim;player.aimK=0;
  player.vx=0;player.vy=0;player.crouchK=0;player.runK=0;player.lean=0;
  if(data.moto){moto.x=data.moto.x;moto.y=data.moto.y;moto.face=data.moto.face;moto.hasFuel=!!data.moto.hasFuel;}
  if(data.car){car.x=data.car.x;car.y=data.car.y;car.face=data.car.face;car.fuel=data.car.fuel;}
  (data.cratesOpened||[]).forEach(function(v,i){if(crates[i])crates[i].opened=!!v;});
  (data.nodesAmount||[]).forEach(function(v,i){
    if(nodes[i]){nodes[i].amount=v;if(v<=0&&nodes[i].solidRef)nodes[i].solidRef.disabled=true;}});
  (data.weaponsTaken||[]).forEach(function(v,i){if(weaponPickups[i])weaponPickups[i].taken=!!v;});
  (data.fuelTaken||[]).forEach(function(v,i){if(fuelItems[i])fuelItems[i].taken=!!v;});
  (data.barrelsDead||[]).forEach(function(v,i){
    if(barrels[i]&&v){barrels[i].dead=true;if(barrels[i].solidRef)barrels[i].solidRef.disabled=true;}});
  (data.treesChopped||[]).forEach(function(v,i){
    if(statics[i]&&v){statics[i].chops=v;
      if(v>=3&&statics[i].solidRef)statics[i].solidRef.disabled=true;}});
  structures=[];
  (data.structures||[]).forEach(function(sd){
    var def=BUILD_DEFS[sd.kind];if(!def)return;
    var w=sd.rot?def.h:def.w,h=sd.rot?def.w:def.h;
    var st={id:sd.id||entId("st"),kind:sd.kind,x:sd.x,y:sd.y,rot:sd.rot,hp:sd.hp,maxHp:def.hp,hurtT:0,
      stored:sd.stored||{food:0,water:0,med:0}};
    st.solidRef=solid(sd.x-w/2,sd.y-h/2,w,h,structureSolidExtra(sd.kind,sd.x,sd.y));
    structures.push(st);
  });
  traps=(data.traps||[]).map(function(t){return {x:t.x,y:t.y,uses:t.uses||3,cd:0};});
  questItem.taken=!!data.questItemTaken;
  (data.npcs||[]).forEach(function(nd,i){
    if(npcs[i]){npcs[i].x=nd.x;npcs[i].y=nd.y;npcs[i].hp=nd.hp;npcs[i].stage=nd.stage;npcs[i].count=nd.count||0;}
  });
  if(data.zombies&&data.zombies.length){
    zombies=data.zombies.map(function(zd){
      var zn=makeZombie(zd.type,zd.x,zd.y);
      if(zd.id)zn.id=zd.id;
      zn.hp=zd.hp;zn.state=zd.state||"wander";zn.horde=!!zd.horde;
      if(zn.boss)bossRef=zn;
      return zn;
    });
  }
  resolveOverlap(car);resolveOverlap(moto);resolveOverlap(player);
  npcs.forEach(resolveOverlap);
  zombies.forEach(function(zn){if(zn.hp>0)resolveOverlap(zn);});
  cam.x=player.x;cam.y=player.y;
  var zl=document.getElementById("zoneLabel");if(zl)zl.textContent=currentZone;
  updateObjective();
  return true;
}
function clearSave(){try{localStorage.removeItem(SAVE_KEY);}catch(e){}refreshMenuSave();}
function refreshMenuSave(){
  var btn=document.getElementById("btnContinueSave"),start=document.getElementById("btnStart");
  var rec=getRecord(),line=document.getElementById("recordLine");
  if(line)line.textContent=rec.days>0?
    "🏆 Recorde: "+rec.days+" dia(s) sobrevivido(s) · "+rec.kills+" zumbis abatidos":"";
  if(!btn||!start)return;
  var data=null;
  try{data=JSON.parse(localStorage.getItem(SAVE_KEY)||"null");}catch(e){}
  if(data&&data.player){
    var day=Math.floor((data.gameTime||0)/CYCLE)+1;
    btn.style.display="";
    btn.textContent="▶ Continuar — Dia "+day+" · "+(data.currentZone||"");
    start.className="bigBtn ghost";
  }else{
    btn.style.display="none";
    start.className="bigBtn primary";
  }
}

/* ================= colisao (Etapa 3) =================
   Circulo (pes) contra retangulos do mundo, com deslize por eixo e
   subpassos para nao atravessar parede fina em velocidade alta.
   opts: {self:entidade, bullet:true} — veiculos estacionados tambem
   sao solidos; portao da base abre para jogador/NPC e segura zumbi. */
function vehicleFootprint(v){return v===car?{a:76,b:42}:{a:44,b:20};}
function hitsVehicle(x,y,r,opts){
  if(!moto||!car)return false;
  var vehs=[moto,car];
  for(var i=0;i<2;i++){
    var v=vehs[i];
    if(opts&&opts.self===v)continue;
    if(opts&&opts.self===player&&player.riding&&
       ((v===car&&player.vehicle==="car")||(v===moto&&player.vehicle==="moto")))continue;
    if(opts&&opts.bullet&&v===moto)continue; /* tiro passa por cima da moto */
    var f=vehicleFootprint(v),dx=x-v.x,dy=y-v.y;
    if(dx*dx+dy*dy>(f.a+r+6)*(f.a+r+6))continue;
    var cos=Math.cos(-v.face),sin=Math.sin(-v.face);
    var lx=dx*cos-dy*sin,ly=dx*sin+dy*cos;
    var cx=clamp(lx,-f.a,f.a),cy=clamp(ly,-f.b,f.b);
    var ddx=lx-cx,ddy=ly-cy;
    if(ddx*ddx+ddy*ddy<r*r)return true;
  }
  return false;
}
function hitsSolid(x,y,r,forPlayer,opts){
  opts=opts||{};
  if(solidsGridDirty||!solidsGrid)buildSolidsGrid();
  var hit=gridEach(solidsGrid,x-r,y-r,x+r,y+r,function(s){
    if(s.disabled)return false;
    if(opts.bullet&&s.noBullet)return false;
    if(s.gate){
      if(opts.bullet){if(s.open)return false;}
      else if(forPlayer||opts.passGate){
        if(s.open)return false;
        if(s.gx!==undefined&&dist(x,y,s.gx,s.gy)<112)return false;
      }
    }
    if(x+r<s.x||x-r>s.x+s.w||y+r<s.y||y-r>s.y+s.h)return false;
    var cx=clamp(x,s.x,s.x+s.w),cy=clamp(y,s.y,s.y+s.h);
    var dx=x-cx,dy=y-cy;
    return dx*dx+dy*dy<r*r;
  });
  if(hit)return true;
  if(hitsVehicle(x,y,r,opts))return true;
  if(opts.self===car){ /* carro nao entra em predio pela porta */
    for(var j=0;j<ENTERABLES.length;j++){
      var b=ENTERABLES[j],m=r*0.55;
      if(x>b.x-m&&x<b.x+b.w+m&&y>b.y-m&&y<b.y+b.h+m)return true;
    }
  }
  return false;
}
function collideOpts(e){return {self:e,passGate:!!e.role};}
function resolveOverlap(e){
  /* nasce/carrega dentro de solido (spawn, save antigo, solido novo):
     empurra para fora pelo caminho mais curto, sem travar. */
  e.x=clamp(e.x,72,WORLD.w-72);e.y=clamp(e.y,72,WORLD.h-72);
  var opts=collideOpts(e),forPlayer=!!e.isPlayer;
  for(var iter=0;iter<10;iter++){
    if(!hitsSolid(e.x,e.y,e.r,forPlayer,opts))return;
    var best=null,bd=1e18;
    for(var a=0;a<16;a++){
      var ang=a/16*Math.PI*2;
      for(var step=10;step<=(e===car?470:150);step+=10){
        var tx=e.x+Math.cos(ang)*step,ty=e.y+Math.sin(ang)*step;
        if(tx<72||ty<72||tx>WORLD.w-72||ty>WORLD.h-72)continue;
        if(!hitsSolid(tx,ty,e.r,forPlayer,opts)){
          if(step<bd){bd=step;best={x:tx,y:ty};}
          break;
        }
      }
    }
    if(!best)return;
    e.x=best.x;e.y=best.y;
  }
}
function freeSpot(x,y,r,forPlayer){
  if(!hitsSolid(x,y,r,forPlayer))return {x:x,y:y};
  for(var step=24;step<=320;step+=24){
    for(var a=0;a<12;a++){
      var ang=a/12*Math.PI*2+step*0.01;
      var tx=clamp(x+Math.cos(ang)*step,90,WORLD.w-90);
      var ty=clamp(y+Math.sin(ang)*step,90,WORLD.h-90);
      if(!hitsSolid(tx,ty,r,forPlayer))return {x:tx,y:ty};
    }
  }
  return {x:x,y:y};
}
function collide(e,nx,ny){
  var r=e.r,forPlayer=!!e.isPlayer,opts=collideOpts(e);
  if(hitsSolid(e.x,e.y,r,forPlayer,opts))resolveOverlap(e);
  var dx=nx-e.x,dy=ny-e.y;
  var steps=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/8));
  for(var i=0;i<steps;i++){
    var tx=e.x+dx/steps,ty=e.y+dy/steps;
    if(!hitsSolid(tx,e.y,r,forPlayer,opts))e.x=tx;
    if(!hitsSolid(e.x,ty,r,forPlayer,opts))e.y=ty;
  }
  e.x=clamp(e.x,72,WORLD.w-72);e.y=clamp(e.y,72,WORLD.h-72);
}
function losBlocked(x1,y1,x2,y2){
  if(solidsGridDirty||!solidsGrid)buildSolidsGrid();
  var d=dist(x1,y1,x2,y2),steps=Math.ceil(d/46);
  for(var i=1;i<steps;i++){
    var t=i/steps,x=lerp(x1,x2,t),y=lerp(y1,y2,t);
    var cell=solidsGrid[gridIndex(y)*GRID_N+gridIndex(x)];
    for(var j=0;j<cell.length;j++){
      var s=cell[j];
      if(!s._big||s.disabled||(s.gate&&s.open))continue;
      if(x>s.x&&x<s.x+s.w&&y>s.y&&y<s.y+s.h)return true;
    }
  }
  return false;
}
/* ================= ciclo dia/noite e clima ================= */
var CYCLE=660;
function cyclePhase(){return ((gameTime%CYCLE)+CYCLE)%CYCLE;}
function darkness(){
  if(state==="menu")return 0.4;
  var t=cyclePhase();
  if(t<60)return lerp(0.38,1,smooth(0,60,t));
  if(t<300)return 1;
  if(t<365)return lerp(1,0.06,smooth(300,365,t));
  if(t<600)return 0.06;
  return lerp(0.06,0.38,smooth(600,660,t));
}
function isNight(){var t=cyclePhase();return t>=50&&t<310;}
function clockInfo(){
  var mins=(18*60+12+gameTime*1440/CYCLE)%1440;
  var hh=Math.floor(mins/60),mm=Math.floor(mins%60),t=cyclePhase(),dark=darkness();
  var label=t<60?"anoitecendo":t<300?"noite fechada":t<365?"amanhecendo":t<600?"dia":"entardecer";
  var icon=dark<0.2?"☀️":dark<0.55?"🌇":dark<0.9?"🌆":"🌙";
  var hm=(hh<10?"0":"")+hh+":"+(mm<10?"0":"")+mm;
  return {text:icon+" Dia "+dayNumber()+" · "+hm+" · "+label,label:label,time:hm,icon:icon};
}
function shadowVec(){
  var t=cyclePhase(),dark=darkness();
  var ang=lerp(-2.4,0.6,clamp((t-330)/300,0,1)); /* sol atravessa o céu de dia */
  var len=dark>0.7?0.35:lerp(1.15,0.45,1-dark);
  return {x:Math.cos(ang)*len,y:Math.sin(ang)*len*0.55+0.32,alpha:dark>0.7?0.16:0.34*(1-dark*0.55)};
}
function playerInside(b){
  return player&&player.x>b.x-6&&player.x<b.x+b.w+6&&player.y>b.y-6&&player.y<b.y+b.h+6;
}
function insideAny(){
  for(var i=0;i<ENTERABLES.length;i++)if(playerInside(ENTERABLES[i]))return ENTERABLES[i];
  return null;
}

/* ================= desenho: chão ================= */
var TILE=100;
function polyW(pts,fill,z){
  ctx.beginPath();
  for(var i=0;i<pts.length;i++){var p=toScreen(pts[i][0],pts[i][1],z||0);if(i===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);}
  ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}
}
function rectW(x,y,w,h,fill,z){polyW([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],fill,z)}
function lineW(x1,y1,x2,y2,color,width,z){
  var a=toScreen(x1,y1,z||0),b=toScreen(x2,y2,z||0);
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
}
function inRect(cx,cy,x,y,w,h){return cx>x&&cx<x+w&&cy>y&&cy<y+h;}
function tileKind(cx,cy){
  for(var i=0;i<ENTERABLES.length;i++){var b=ENTERABLES[i];if(inRect(cx,cy,b.x,b.y,b.w,b.h))return "floor";}
  if(cy>4850&&cy<5100){
    if((cx>380&&cx<680)||(cx>3250&&cx<3550))return "bridge";
    return "water";
  }
  if(cy>1280&&cy<1580)return "asphalt";
  if(cx>3250&&cx<3550&&cy>=1580&&cy<4850)return "asphalt";
  if((cy>=1220&&cy<=1280)||(cy>=1580&&cy<=1640))return "sidewalk";
  if((cx>=3190&&cx<=3250||cx>=3550&&cx<=3610)&&cy>1640&&cy<4850)return "sidewalk";
  if(cx>380&&cx<680&&cy>=1580)return "rural";
  if(inRect(cx,cy,2950,980,800,240))return "lot";       /* pátio do posto */
  if(inRect(cx,cy,2950,2180,760,180))return "lot";      /* delegacia */
  if(inRect(cx,cy,3950,2200,800,180))return "lot";      /* hospital */
  if(inRect(cx,cy,1650,3010,820,180))return "lot";      /* oficina */
  if(inRect(cx,cy,1750,4350,700,400))return "field";    /* plantação */
  if(cx>1840&&cx<2280&&cy>=780&&cy<920)return "deck";
  if(cx>1930&&cx<2170&&cy>1080&&cy<1280)return "dirt";
  if(cx>680&&cx<1750&&cy>4180&&cy<4320)return "dirt";
  if(cx>150&&cx<1150&&cy>150&&cy<1150){
    if(Math.abs(cx-720)<58||Math.abs(cy-830)<48)return "path";
    return "cemetery";
  }
  if(cx>3800&&cy<1200)return Math.abs(cy-830)<55?"path":"forest";
  if(cx>1500&&cx<2550&&cy>150&&cy<1090)return "yard";
  if(cy>5120)return "forest";
  if(cy>1640&&cx>760)return "dirtGrass";
  return "grass";
}
var TILE_COLORS={
  grass:["#46552e","#4c5c31","#414f2b","#526337"],cemetery:["#3c4a2c","#414f2f","#384628","#46552e"],
  forest:["#2e4226","#33482a","#2a3d24","#38502e"],
  yard:["#506034","#556838","#4a5a30"],dirtGrass:["#4a5230","#54492e","#46552e","#5b4c30"],
  field:["#5b4c30","#634f33","#53452c"],
  asphalt:["#3d4653","#414b58","#39424e","#454f5c"],lot:["#454b54","#4a5058","#41474f"],
  rural:["#4a4640","#504a42","#443f39","#575046"],
  sidewalk:["#6a6d68","#71746d","#63665f"],dirt:["#5b4632","#634c36","#53402d"],
  path:["#5f4c34","#665338","#584630"],floor:["#5a4230","#604733","#543d2c"],deck:["#6b4e33","#72553a","#63482e"],
  bridge:["#5d4a36","#665238","#54432f"],water:["#274b5e","#2b5266","#234457","#2f5a6e"]
};
var FLOOR_FY={"pisos-faixa-pedestre":0.486,"pisos-ponte":0.426,"pisos-terra":0.424};
function floorSprite(kind,tx,ty,cx,cy){
  var h=hash(tx*3+1,ty*5+2);
  if((cx>1280&&cx<1430&&cy>1280&&cy<1580)||(cx>3270&&cx<3530&&cy>1640&&cy<1800))
    return "pisos-faixa-pedestre";
  switch(kind){
    case "floor":case "deck":return "pisos-madeira";
    case "water":case "bridge":return "pisos-agua";
    case "asphalt":return h<0.2?"pisos-asfalto-quebrado":"pisos-asfalto";
    case "lot":return h<0.55?"pisos-asfalto-quebrado":"pisos-calcada";
    case "rural":return h<0.5?"pisos-asfalto-quebrado":"pisos-terra";
    case "sidewalk":return "pisos-calcada";
    case "field":return "pisos-plantacao";
    case "path":case "dirt":return "pisos-terra";
    case "forest":return "pisos-floresta";
    case "dirtGrass":return h<0.3?"pisos-terra":"pisos-grama";
    default:return "pisos-grama";
  }
}
function drawFloorSpriteTo(g,name,cx,cy,dw,flip,variant){
  var img=sprImg(name,flip,variant);
  if(!img)return false;
  var dh=dw*img.height/img.width;
  g.drawImage(img,cx-dw/2,cy-dh*(FLOOR_FY[name]||0.44),dw,dh);
  return true;
}
function drawFloorSprite(name,cx,cy,dw,flip,variant){
  return drawFloorSpriteTo(ctx,name,cx,cy,dw,flip,variant);
}
/* ===== chao em blocos (chunks) pre-renderizados =====
   O mapa e dividido em blocos de 800x800; cada bloco vira um canvas
   fora da tela uma unica vez e depois e so um drawImage por bloco
   visivel, em vez de ~150 sprites de piso por quadro. O cache guarda
   os blocos recentes (LRU) e e refeito se o zoom/resolucao mudar de
   faixa. Agua animada, pontes, marcacoes e pocas seguem dinamicas. */
var CHUNK=800,CHUNK_PAD=72,chunkCache={},chunkOrder=[],chunkBucket="";
var viewRect={minX:0,maxX:5600,minY:0,maxY:5600};
function clearGroundChunks(){chunkCache={};chunkOrder=[];chunkBucket="";}
function computeViewRect(){
  var minX=1e9,maxX=-1e9,minY=1e9,maxY=-1e9;
  for(var i=0;i<4;i++){
    var sx=(i%2)?W:0,sy=(i<2)?0:H;
    var d=worldDirFromScreen((sx-W/2)/ZOOM,(sy-H/2)/ZOOM);
    var wx=cam.x+d.x,wy=cam.y+d.y;
    if(wx<minX)minX=wx;if(wx>maxX)maxX=wx;
    if(wy<minY)minY=wy;if(wy>maxY)maxY=wy;
  }
  viewRect.minX=minX;viewRect.maxX=maxX;viewRect.minY=minY;viewRect.maxY=maxY;
  return viewRect;
}
function chunkRelX(wx,wy,cx,cy){return ((wx-cx*CHUNK)-(wy-cy*CHUNK))/2+CHUNK/2+CHUNK_PAD;}
function chunkRelY(wx,wy,cx,cy){return ((wx-cx*CHUNK)+(wy-cy*CHUNK))/4+CHUNK_PAD;}
function getChunk(cx,cy,scale){
  var key=cx+","+cy,hit=chunkCache[key];
  if(hit){
    var oi=chunkOrder.indexOf(key);
    if(oi>=0){chunkOrder.splice(oi,1);chunkOrder.push(key);}
    return hit;
  }
  var c=document.createElement("canvas");
  c.width=Math.round((CHUNK+CHUNK_PAD*2)*scale);
  c.height=Math.round((CHUNK/2+CHUNK_PAD*2)*scale);
  var g=c.getContext("2d");
  g.setTransform(scale,0,0,scale,0,0);
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality=q().smooth;
  var tiles=CHUNK/TILE;
  for(var ty=cy*tiles;ty<(cy+1)*tiles;ty++)for(var tx=cx*tiles;tx<(cx+1)*tiles;tx++){
    if(tx<0||ty<0||tx>=WORLD.w/TILE||ty>=WORLD.h/TILE)continue;
    var wx=tx*TILE+50,wy=ty*TILE+50,kind=tileKind(wx,wy);
    var rx=chunkRelX(wx,wy,cx,cy),ry=chunkRelY(wx,wy,cx,cy);
    var name=floorSprite(kind,tx,ty,wx,wy);
    var flip=name!=="pisos-faixa-pedestre"&&hash(tx*7+3,ty*3+9)>0.5;
    var variant=kind==="cemetery"?"cem":null;
    if(!drawFloorSpriteTo(g,name,rx,ry,TILE*1.045,flip,variant)){
      var pal=TILE_COLORS[kind];
      g.fillStyle=pal[Math.floor(hash(tx,ty)*pal.length)];
      g.beginPath();
      var pts=[[tx*TILE,ty*TILE],[(tx+1)*TILE,ty*TILE],[(tx+1)*TILE,(ty+1)*TILE],[tx*TILE,(ty+1)*TILE]];
      for(var pi=0;pi<4;pi++){
        var px=chunkRelX(pts[pi][0],pts[pi][1],cx,cy),py=chunkRelY(pts[pi][0],pts[pi][1],cx,cy);
        if(pi===0)g.moveTo(px,py);else g.lineTo(px,py);
      }
      g.closePath();g.fill();
    }
    var h2=hash(tx+40,ty+17);
    if(h2>0.8||h2<0.09){
      g.fillStyle=h2>0.8?"rgba(8,12,6,0.06)":"rgba(255,240,200,0.04)";
      g.beginPath();
      g.moveTo(rx,ry-25);g.lineTo(rx+50,ry);g.lineTo(rx,ry+25);g.lineTo(rx-50,ry);
      g.closePath();g.fill();
    }
  }
  chunkCache[key]=c;chunkOrder.push(key);
  while(chunkOrder.length>14){
    var old=chunkOrder.shift();delete chunkCache[old];
  }
  return c;
}
function drawGround(now){
  computeViewRect();
  ctx.fillStyle="#2f3d26";ctx.fillRect(0,0,W,H);
  if(!spritesAllReady){
    /* enquanto a arte carrega, desenha direto (sem cachear fallback) */
    drawGroundTiles(now);
  }else{
    var scale=clamp(ZOOM*RS*q().chunkScale,0.5,2);
    scale=Math.round(scale*4)/4;
    var bucket=scale+"|"+settings.quality;
    if(bucket!==chunkBucket){clearGroundChunks();chunkBucket=bucket;}
    var cx0=Math.max(0,Math.floor((viewRect.minX-CHUNK)/CHUNK)),
        cx1=Math.min(WORLD.w/CHUNK-1,Math.floor((viewRect.maxX+CHUNK)/CHUNK));
    var cy0=Math.max(0,Math.floor((viewRect.minY-CHUNK)/CHUNK)),
        cy1=Math.min(WORLD.h/CHUNK-1,Math.floor((viewRect.maxY+CHUNK)/CHUNK));
    var cw=(CHUNK+CHUNK_PAD*2)*ZOOM,ch=(CHUNK/2+CHUNK_PAD*2)*ZOOM;
    for(var sum=cx0+cy0;sum<=cx1+cy1;sum++)
      for(var cx=cx0;cx<=cx1;cx++){
        var cy=sum-cx;
        if(cy<cy0||cy>cy1)continue;
        var p=toScreen(cx*CHUNK,cy*CHUNK);
        var dx=p.x-(CHUNK/2+CHUNK_PAD)*ZOOM,dy=p.y-CHUNK_PAD*ZOOM;
        if(dx>W||dy>H||dx+cw<0||dy+ch<0)continue; /* culling do bloco */
        ctx.drawImage(getChunk(cx,cy,scale),dx,dy,cw,ch);
      }
    drawWaterSparkle(now);
  }
  /* pontes: um sprite largo sobre cada vao do rio */
  [530,3400].forEach(function(bx){
    var bp=toScreen(bx,4975);
    if(bp.x<-340||bp.x>W+340||bp.y<-260||bp.y>H+260)return;
    if(!drawFloorSprite("pisos-ponte",bp.x,bp.y,282*ZOOM,false,null))
      rectW(bx-150,4850,300,250,"#5d4a36");
  });
  drawMarkings(now);
  drawPuddles(now);
}
function drawWaterSparkle(now){
  if(viewRect.maxY<4800||viewRect.minY>5150)return;
  var tx0=Math.max(0,Math.floor(viewRect.minX/TILE)-1),
      tx1=Math.min(WORLD.w/TILE,Math.ceil(viewRect.maxX/TILE)+1);
  var density=settings.quality==="baixo"?0.45:(settings.quality==="medio"?0.75:1);
  /* correnteza: riscos claros deslizando rio abaixo, em duas camadas
     (fundo lento e espuma rapida), com brilho pulsando */
  for(var ty=48;ty<=51;ty++)for(var tx=tx0;tx<tx1;tx++){
    var wx=tx*TILE+50,wy=ty*TILE+50;
    if(tileKind(wx,wy)!=="water")continue;
    var h1=hash(tx,ty*3);
    if(h1>0.35+0.6*density)continue;
    var p=toScreen(wx,wy);
    if(p.x<-90||p.x>W+90||p.y<-40||p.y>H+40)continue;
    var flow=((now*(26+h1*22)+tx*47+ty*31)%88)-44;
    var tw=0.5+0.5*Math.sin(now*2.2+wx*0.05+ty*2.1);
    ctx.globalAlpha=(0.10+0.20*tw)*density;
    ctx.fillStyle="rgba(210,235,250,1)";
    ctx.fillRect(p.x+(flow-16)*ZOOM,p.y+(h1-0.5)*22*ZOOM,(20+h1*22)*ZOOM,2.4*ZOOM);
    if(h1>0.62){ /* espuma da superficie, mais rapida e curta */
      var flow2=((now*58+tx*83+ty*17)%76)-38;
      ctx.globalAlpha=(0.14+0.26*tw)*density;
      ctx.fillStyle="rgba(255,246,215,1)";
      ctx.fillRect(p.x+flow2*ZOOM,p.y+(hash(ty,tx)-0.5)*30*ZOOM,11*ZOOM,2*ZOOM);
    }
  }
  ctx.globalAlpha=1;
}
function drawGroundTiles(now){
  var x0=Math.max(0,Math.floor(viewRect.minX/TILE)-1),x1=Math.min(WORLD.w/TILE,Math.ceil(viewRect.maxX/TILE)+1);
  var y0=Math.max(0,Math.floor(viewRect.minY/TILE)-1),y1=Math.min(WORLD.h/TILE,Math.ceil(viewRect.maxY/TILE)+1);
  var dw=TILE*ZOOM*1.045;
  for(var ty=y0;ty<y1;ty++)for(var tx=x0;tx<x1;tx++){
    var cx=tx*TILE+50,cy=ty*TILE+50,kind=tileKind(cx,cy);
    var p=toScreen(cx,cy);
    if(p.x<-110||p.x>W+110||p.y<-90||p.y>H+110)continue;
    var name=floorSprite(kind,tx,ty,cx,cy);
    var flip=name!=="pisos-faixa-pedestre"&&hash(tx*7+3,ty*3+9)>0.5;
    var variant=kind==="cemetery"?"cem":null;
    if(!drawFloorSprite(name,p.x,p.y,dw,flip,variant)){
      var pal=TILE_COLORS[kind];
      polyW([[tx*TILE,ty*TILE],[(tx+1)*TILE,ty*TILE],[(tx+1)*TILE,(ty+1)*TILE],[tx*TILE,(ty+1)*TILE]],
        pal[Math.floor(hash(tx,ty)*pal.length)]);
    }
  }
}
function drawPuddles(now){
  var dark=darkness();
  PUDDLES.forEach(function(pd,i){
    var p=toScreen(pd[0],pd[1]);
    if(p.x<-160||p.x>W+160||p.y<-120||p.y>H+120)return;
    var rx=(52+hash(i,3)*36)*ZOOM,ry=rx*0.36;
    var g=ctx.createRadialGradient(p.x-rx*0.3,p.y-ry*0.4,2,p.x,p.y,rx);
    g.addColorStop(0,"rgba(190,220,245,"+(0.34+0.3*dark)+")");
    g.addColorStop(0.55,"rgba(90,130,170,"+(0.3+0.22*dark)+")");
    g.addColorStop(1,"rgba(60,90,130,0.12)");
    ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(p.x,p.y,rx,ry,0,0,6.29);ctx.fill();
    if(settings.quality==="baixo")return;
    /* reflexo quente de poste/lua */
    ctx.save();ctx.globalCompositeOperation="lighter";
    var shimmer=0.5+0.5*Math.sin(now*3.1+i*2.4);
    ctx.fillStyle="rgba(255,205,130,"+(0.1+0.22*dark*shimmer)+")";
    ctx.beginPath();ctx.ellipse(p.x+rx*0.22,p.y,rx*0.34,ry*0.4,0,0,6.29);ctx.fill();
    ctx.restore();
    if(weather&&weather.kind==="chuva"&&weather.intensity>0.2){
      ctx.strokeStyle="rgba(200,230,250,0.5)";ctx.lineWidth=1.2;
      for(var r2=0;r2<3;r2++){
        var ph=((now*1.4+r2*0.37+i*0.19)%1);
        ctx.globalAlpha=(1-ph)*0.7*weather.intensity;
        ctx.beginPath();ctx.ellipse(p.x+(hash(i,r2)-0.5)*rx,p.y+(hash(r2,i)-0.5)*ry,ph*16*ZOOM,ph*6*ZOOM,0,0,6.29);ctx.stroke();
      }
      ctx.globalAlpha=1;
    }
  });
}
function drawMarkings(now){
  /* tapete da sala da casa (so se a casa esta na tela) */
  if(viewRect.maxX>1700&&viewRect.minX<2400&&viewRect.maxY>250&&viewRect.minY<900){
    rectW(1880,600,220,140,"#6e3436");
    rectW(1896,616,188,108,"#7d4042");
  }
  /* grades do cemiterio (so perto dele) */
  if(viewRect.maxX>0&&viewRect.minX<1400&&viewRect.maxY>0&&viewRect.minY<1400){
    var iron="rgba(24,26,32,0.9)";
    [20,36].forEach(function(z){
      lineW(150,150,1150,150,iron,2.4*ZOOM,z);lineW(150,150,150,1150,iron,2.4*ZOOM,z);
      lineW(1150,150,1150,1150,iron,2.4*ZOOM,z);
      lineW(150,1150,640,1150,iron,2.4*ZOOM,z);lineW(800,1150,1150,1150,iron,2.4*ZOOM,z);
    });
  }
  if(viewRect.minX>1400||viewRect.minY>1400)return;
  /* vaga-lumes do cemiterio (quantidade conforme a qualidade) */
  var ffN=settings.quality==="baixo"?0:(settings.quality==="medio"?24:fireflies.length);
  ctx.save();ctx.globalCompositeOperation="lighter";
  for(var ffi=0;ffi<ffN;ffi++){var f=fireflies[ffi];
    var p=toScreen(f.x+Math.sin(now*f.s+f.p)*26,f.y+Math.cos(now*f.s*0.8+f.p)*20,14+Math.sin(now*2+f.p)*6);
    var a=Math.max(0,Math.sin(now*1.7+f.p*3))*0.85*(0.3+darkness()*0.7);
    if(a<0.05||p.x<-30||p.x>W+30||p.y<-30||p.y>H+30)continue;
    var gr=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,9*ZOOM);
    gr.addColorStop(0,"rgba(220,255,150,"+a+")");gr.addColorStop(1,"rgba(220,255,150,0)");
    ctx.fillStyle=gr;ctx.beginPath();ctx.arc(p.x,p.y,9*ZOOM,0,6.29);ctx.fill();
  }
  ctx.restore();
}

/* ================= desenho: objetos ================= */
function rr(x,y,w,h,r,fill){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);
  ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
  if(fill){ctx.fillStyle=fill;ctx.fill();}}
function groundShadow(x,y,w,h,height){
  if(!q().shadows)return;
  var sv=shadowVec();
  var ox=sv.x*(height||60)*0.55,oy=sv.y*(height||60)*0.4;
  ctx.fillStyle="rgba(8,10,18,"+sv.alpha+")";
  polyW([[x+ox,y+oy],[x+w+ox,y+oy],[x+w+ox*1.7,y+h+oy*1.7],[x+ox*1.7,y+h+oy*1.7]],ctx.fillStyle);
}
function drawBox(x,y,w,h,height,wallS,wallE,roof,alpha){
  groundShadow(x,y,w,h,height);
  ctx.save();if(alpha!==undefined)ctx.globalAlpha=alpha;
  var SW=toScreen(x,y+h),SE=toScreen(x+w,y+h),NE=toScreen(x+w,y),NW=toScreen(x,y);
  var SWt=toScreen(x,y+h,height),SEt=toScreen(x+w,y+h,height),NEt=toScreen(x+w,y,height),NWt=toScreen(x,y,height);
  function face(a,b,bt,at,col){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);
    ctx.lineTo(bt.x,bt.y);ctx.lineTo(at.x,at.y);ctx.closePath();ctx.fillStyle=col;ctx.fill();}
  face(SW,SE,SEt,SWt,wallS);face(SE,NE,NEt,SEt,wallE);
  ctx.strokeStyle="rgba(40,18,12,0.22)";ctx.lineWidth=Math.max(1,ZOOM);
  for(var z=18;z<height;z+=18){
    var a=toScreen(x,y+h,z),b=toScreen(x+w,y+h,z),c=toScreen(x+w,y,z);
    ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineTo(c.x,c.y);ctx.stroke();
  }
  ctx.beginPath();ctx.moveTo(NWt.x,NWt.y);ctx.lineTo(NEt.x,NEt.y);ctx.lineTo(SEt.x,SEt.y);ctx.lineTo(SWt.x,SWt.y);
  ctx.closePath();ctx.fillStyle=roof;ctx.fill();
  ctx.strokeStyle="rgba(0,0,0,0.35)";ctx.lineWidth=2*ZOOM;ctx.stroke();
  ctx.restore();
  return {SW:SW,SE:SE,NE:NE,NW:NW,SWt:SWt,SEt:SEt,NEt:NEt,NWt:NWt};
}
function windowOnFace(a,b,z0,z1,t0,t1,lit){
  var p1={x:lerp(a.x,b.x,t0),y:lerp(a.y,b.y,t0)-z0*ZOOM};
  var p2={x:lerp(a.x,b.x,t1),y:lerp(a.y,b.y,t1)-z0*ZOOM};
  var p3={x:p2.x,y:p2.y-(z1-z0)*ZOOM},p4={x:p1.x,y:p1.y-(z1-z0)*ZOOM};
  ctx.beginPath();ctx.moveTo(p1.x,p1.y);ctx.lineTo(p2.x,p2.y);ctx.lineTo(p3.x,p3.y);ctx.lineTo(p4.x,p4.y);ctx.closePath();
  ctx.fillStyle=lit?"#ffca7a":"#232b3d";ctx.fill();
  ctx.strokeStyle="rgba(20,14,10,0.8)";ctx.lineWidth=2*ZOOM;ctx.stroke();
  ctx.beginPath();ctx.moveTo((p1.x+p2.x)/2,(p1.y+p2.y)/2);ctx.lineTo((p4.x+p3.x)/2,(p4.y+p3.y)/2);
  ctx.strokeStyle="rgba(20,14,10,0.55)";ctx.lineWidth=Math.max(1,ZOOM);ctx.stroke();
}
function drawEnterable(b,now){
  var z=ZOOM,inside=playerInside(b);
  var rx=b.x,ry=b.y,rw=b.w,rh=b.h;
  if(b.label==="posto"){rx=2980;ry=700;rw=740;rh=520;} /* sprite inclui cobertura e bombas */
  var center=toScreen(rx+rw/2,ry+rh/2),bc=toScreen(rx+rw,ry+rh);
  var width=(rw+rh)/2*z*(b.label==="posto"?1.04:1.12);
  var target=1;
  if(inside)target=0.13;
  else if(player&&player.x>rx-80&&player.x<rx+rw+80&&player.y>ry-210&&player.y<ry+rh+6)target=0.5;
  if(b._a===undefined)b._a=target;
  b._a+=(target-b._a)*(1-Math.exp(-frameDt*10.5));
  groundShadow(b.x,b.y,b.w,b.h,b.H);
  if(!drawSpr(b.spr,center.x,bc.y+5*z,width,null,{alpha:b._a,variant:b.variant})){
    drawBox(b.x,b.y,b.w,b.h,b.H,b.wallS,b.wallE,b.roof,inside?0.15:1);
    return;
  }
  var sh=width*sprAspect(b.spr);
  if(b.sign&&b._a>0.6){
    var sw2=Math.max(140,b.sign.length*12.5)*z,sy=bc.y-sh*0.8;
    rr(center.x-sw2/2,sy-17*z,sw2,34*z,5*z,"rgba(38,48,60,0.92)");
    ctx.strokeStyle="rgba(255,217,143,0.65)";ctx.lineWidth=1.6*z;ctx.stroke();
    ctx.fillStyle="#ffd98f";ctx.font="700 "+Math.round(17*z)+"px 'Chakra Petch',sans-serif";
    ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(b.sign,center.x,sy);
  }
  if((b.label==="casa"||b.label==="cabana"||b.label==="casa bairro")&&b._a>0.6&&
     Math.random()<1-Math.exp(-frameDt*4.2)){
    spawnParticle(rx+rw*0.74,ry+rh*0.28,(sh/z)*0.94,rand(4,16),rand(-4,4),
      rand(24,40),rand(1.6,2.6),2.6,rand(7,13),"rgba(190,195,205,0.5)",-12,true);
  }
}
function playerBehind(o,halfW,topH){
  if(!player)return false;
  if(player.x+player.y>=o.x+o.y+(o.dOff||0)-4)return false;
  var pp=toScreen(player.x,player.y),op=toScreen(o.x,o.y);
  return Math.abs(pp.x-op.x)<halfW*ZOOM&&pp.y<op.y+16*ZOOM&&pp.y>op.y-topH*ZOOM;
}
function fadeAlpha(o,behind,minA){
  var target=behind?minA:1;
  if(o._a===undefined)o._a=target;
  o._a+=(target-o._a)*(1-Math.exp(-frameDt*11.9));
  return o._a;
}
function drawStatic(o,now){
  var p=toScreen(o.x,o.y),z=ZOOM;
  switch(o.kind){
  case "canopy":case "canopyPost":break; /* ja estao no sprite do posto */
  case "fencePost":
    if(!drawSpr("objetos-cerca-ferro",p.x,p.y+4*z,64*z,null,{flip:hash(o.x,o.y)>0.5})){
      ctx.fillStyle="#22252e";ctx.fillRect(p.x-2*z,p.y-40*z,4*z,40*z);
    }break;
  case "woodFence":
    if(!drawSpr("objetos-barricada",p.x,p.y+4*z,82*z,null,{flip:hash(o.x,o.y)>0.5})){
      ctx.fillStyle="#5d4630";ctx.fillRect(p.x-3*z,p.y-34*z,6*z,34*z);
    }break;
  case "gateHalf":
    drawSpr(o.spr,p.x,p.y+5*z,84*z,null,{});break;
  case "decor":
    ctx.fillStyle="rgba(0,0,0,0.3)";ctx.beginPath();
    var dw4=(o.spr==="objetos-tambor"?36:o.w*0.74)*z;
    ctx.ellipse(p.x,p.y+2*z,dw4*0.42,9*z,0,0,6.29);ctx.fill();
    drawSpr(o.spr,p.x,p.y+4*z,dw4,null,{flip:hash(o.x,o.y)>0.5});break;
  case "gateSign":{
    ctx.save();ctx.globalAlpha=fadeAlpha(o,playerBehind(o,76,130),0.4);
    ctx.fillStyle="#2a2d36";
    ctx.fillRect(p.x-52*z,p.y-86*z,7*z,86*z);ctx.fillRect(p.x+45*z,p.y-86*z,7*z,86*z);
    rr(p.x-66*z,p.y-112*z,132*z,34*z,5*z,"#3a3f4d");
    ctx.strokeStyle="#8a93a8";ctx.lineWidth=2*z;ctx.stroke();
    ctx.fillStyle="#e8e2cc";ctx.font="700 "+Math.round(15*z)+"px 'Chakra Petch',sans-serif";
    ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(o.txt,p.x,p.y-94*z);
    ctx.restore();break;}
  case "sign":{
    ctx.save();ctx.globalAlpha=fadeAlpha(o,playerBehind(o,58,118),0.4);
    ctx.fillStyle="#4a4e58";ctx.fillRect(p.x-2*z,p.y-68*z,4*z,68*z);
    var swd=Math.max(92,o.txt.length*10)*z;
    rr(p.x-swd/2,p.y-100*z,swd,32*z,4*z,"#2e5a44");
    ctx.strokeStyle="#cfe3d2";ctx.lineWidth=1.6*z;ctx.stroke();
    ctx.fillStyle="#eef4ea";ctx.font="700 "+Math.round(12.5*z)+"px 'Chakra Petch',sans-serif";
    ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(o.txt,p.x,p.y-83*z);
    ctx.restore();break;}
  case "tomb":case "tombTall":case "cross":{
    var tw2=(o.kind==="tombTall"?76:o.kind==="cross"?66:70)*z*(0.92+(o.seed||0.5)*0.16);
    ctx.fillStyle="rgba(0,0,0,0.28)";ctx.beginPath();
    ctx.ellipse(p.x,p.y+2*z,tw2*0.42,7*z,0,0,6.29);ctx.fill();
    if(!drawSpr("objetos-lapides",p.x,p.y+4*z,tw2,null,{flip:(o.seed||0)>0.5,rot:o.tilt||0})){
      ctx.fillStyle="#969c9a";rr(p.x-15*z,p.y-42*z,30*z,42*z,9*z,"#969c9a");
    }break;}
  case "tree":case "deadTree":{
    if(o.chops>=3)break;
    var s2=0.82+((o.s||1)-0.9)*0.55,sv=shadowVec();
    ctx.fillStyle="rgba(8,10,18,"+sv.alpha+")";
    ctx.beginPath();ctx.ellipse(p.x+sv.x*44*s2*z,p.y+sv.y*22*s2*z,40*s2*z,11*s2*z,0,0,6.29);ctx.fill();
    var shakeX=o.shakeT>0?Math.sin(now*46)*3*z:0;
    /* vento: tronco inclina pouco, copa atrasa (skew) e segue a rajada */
    var gust=windGust(now),wph=now*0.9+o.seed*9;
    var sway=Math.sin(wph)*0.016*gust+0.008*gust;
    var canopySkew=Math.sin(wph-0.85)*0.028*gust;
    var th=(o.kind==="deadTree"?188:(o.seed<0.38?248:208))*s2*z*(1-o.chops*0.2);
    var tname=o.kind==="deadTree"?"objetos-arvore":(o.seed<0.38?"objetos-pinheiro":"objetos-arvore");
    if(!drawSpr(tname,p.x+shakeX,p.y+4*z,null,th,
        {flip:o.seed>0.5,variant:o.kind==="deadTree"?"gray":null,rot:sway+o.chops*0.07,
         skewX:canopySkew,
         alpha:fadeAlpha(o,playerBehind(o,80*s2,th/z),0.42)})){
      ctx.fillStyle="#54402c";ctx.fillRect(p.x-4*z,p.y-52*s2*z,8*s2*z,52*s2*z);
      ctx.fillStyle="#33482a";ctx.beginPath();ctx.arc(p.x,p.y-92*s2*z,44*s2*z,0,6.29);ctx.fill();
    }break;}
  case "bush":{
    var bph=now*1.35+(o.seed||0.5)*11,bg=windGust(now);
    drawSpr("objetos-mato",p.x,p.y+3*z,58*z,null,{flip:(o.seed||0)>0.5,
      rot:Math.sin(bph)*0.022*bg,skewX:Math.sin(bph-0.7)*0.045*bg,
      squash:1+Math.sin(bph*1.7)*0.014*bg});break;}
  case "rock":
    ctx.fillStyle="#767a76";ctx.beginPath();
    ctx.moveTo(p.x-16*z,p.y);ctx.lineTo(p.x-9*z,p.y-13*z);ctx.lineTo(p.x+5*z,p.y-17*z);
    ctx.lineTo(p.x+16*z,p.y-6*z);ctx.lineTo(p.x+14*z,p.y);ctx.fill();
    ctx.fillStyle="rgba(255,255,255,0.18)";ctx.fillRect(p.x-8*z,p.y-14*z,10*z,4*z);break;
  case "tallGrass":{
    var gph=now*1.7+o.seed*12,gg=windGust(now);
    /* onda de vento atravessando o mato: fase pela posicao no mundo */
    var wave=Math.sin(now*2.1-(o.x+o.y)*0.004+o.seed*5);
    drawSpr("objetos-mato",p.x,p.y+3*z,84*z,null,{flip:o.seed>0.5,
      rot:Math.sin(gph)*0.03*gg+wave*0.018*gg,
      skewX:(Math.sin(gph-0.8)*0.07+wave*0.05)*gg,
      squash:1-Math.abs(wave)*0.02*gg});break;}
  case "lamp":
    if(!drawSpr("objetos-poste",p.x,p.y+3*z,null,168*z,
        {flip:hash(o.x,o.y)>0.5,alpha:fadeAlpha(o,playerBehind(o,34,182),0.4)})){
      ctx.fillStyle="#2c3038";ctx.fillRect(p.x-3*z,p.y-104*z,6*z,104*z);
    }break;
  case "car":{
    var sv2=shadowVec();
    ctx.fillStyle="rgba(8,10,18,"+sv2.alpha+")";
    ctx.beginPath();ctx.ellipse(p.x+sv2.x*36*z,p.y+sv2.y*16*z,98*z,18*z,0,0,6.29);ctx.fill();
    var cvar=[null,"hue1","hue2","gray"][Math.floor(hash(o.x,o.y)*4)];
    drawSpr("objetos-carro",p.x,p.y+6*z,228*z,null,{flip:(o.flip||1)===1,variant:cvar});
    break;}
  case "pump":
    groundShadow(o.x-20,o.y-16,40,32,52);
    drawSpr("objetos-bomba-combustivel",p.x,p.y+4*z,null,82*z,{});break;
  case "hay":
    groundShadow(o.x-38,o.y-28,76,56,44);
    drawSpr("objetos-mato",p.x,p.y+4*z,90*z,null,{variant:"hay",flip:hash(o.x,o.y)>0.5});break;
  case "chapel":{
    groundShadow(o.x-85,o.y-75,170,150,120);
    var cc=toScreen(o.x,o.y),cb2=toScreen(o.x+85,o.y+75);
    if(!drawSpr("predios-capela",cc.x,cb2.y+5*z,248*z,null,
        {alpha:fadeAlpha(o,playerBehind(o,120,240),0.45)}))
      drawBox(o.x-85,o.y-75,170,150,96,"#cfc8b4","#bdb49e","#5d4a3a");
    break;}
  case "building":{
    var bx=o.x-o.w/2,by=o.y-o.h;
    groundShadow(bx,by,o.w,o.h,o.H);
    var bcx=toScreen(o.x,by+o.h/2),bbc=toScreen(bx+o.w,by+o.h);
    var bw2=(o.w+o.h)/2*z*1.12;
    var bAlpha=fadeAlpha(o,playerBehind(o,(o.w+o.h)/4+30,o.H+230),0.45);
    if(o.label==="terraco"){
      if(!drawSpr("predios-predio-terraco",bcx.x,bbc.y+5*z,bw2,null,{alpha:bAlpha}))
        drawBox(bx,by,o.w,o.h,o.H,"#7a3b2e","#663126","#4c4038");
      if(Math.sin(now*2.4)>0.4){
        ctx.fillStyle="#ff5040";ctx.beginPath();
        ctx.arc(bcx.x,bbc.y-bw2*sprAspect("predios-predio-terraco")-6*z,4*z,0,6.29);ctx.fill();
      }
    }else{
      var bspr=hash(o.x,o.y)<0.5?"predios-casa":"predios-cabana";
      var bvar=hash(o.y,o.x)<0.4?"hue1":null;
      if(!drawSpr(bspr,bcx.x,bbc.y+5*z,bw2,null,{variant:bvar,alpha:bAlpha}))
        drawBox(bx,by,o.w,o.h,o.H,o.color||"#7a3b2e","#663126","#5d4433");
    }
    break;}
  case "enterable":drawEnterable(o.b,now);break;
  case "porchPost":
    ctx.fillStyle="#5d4630";ctx.fillRect(p.x-5*z,p.y-104*z,10*z,104*z);
    ctx.fillStyle="#6b5238";ctx.fillRect(p.x-5*z,p.y-104*z,4*z,104*z);break;
  case "rocker":
    ctx.strokeStyle="#4e3926";ctx.lineWidth=4*z;
    ctx.beginPath();ctx.moveTo(p.x-18*z,p.y);ctx.quadraticCurveTo(p.x,p.y+7*z,p.x+18*z,p.y);ctx.stroke();
    ctx.fillStyle="#5d4630";ctx.fillRect(p.x-16*z,p.y-24*z,32*z,7*z);
    ctx.fillRect(p.x+10*z,p.y-52*z,7*z,30*z);ctx.fillRect(p.x-16*z,p.y-24*z,6*z,22*z);break;
  case "fireBarrel":{
    drawSpr("objetos-tambor",p.x,p.y+3*z,null,54*z,{});
    drawFlame(p.x,p.y-54*z,1,now);
    break;}
  case "sofa":
    drawBox(o.x-55,o.y-26,110,52,30,"#5a4a63","#4c3e55","#665672");
    drawBox(o.x-55,o.y-26,110,16,52,"#665672","#574a63","#71607c");break;
  case "table":
    drawBox(o.x-42,o.y-28,84,56,26,"#6b4e33","#5d432c","#7a5a3c");
    ctx.fillStyle="#e8e0c8";ctx.fillRect(p.x-8*z,p.y-40*z,16*z,5*z);break;
  case "counter":
    drawBox(o.x-70,o.y-27,140,54,38,"#7d8489","#6b7278","#98a0a6");break;
  case "bed":
    drawBox(o.x-53,o.y-38,106,76,24,"#5d6a7d","#4e5a6b","#7d8aa0");
    drawBox(o.x-53,o.y-38,34,76,36,"#e3dcc8","#cfc6ae","#efe8d4");break;
  case "shelf":
    ctx.save();ctx.globalAlpha=fadeAlpha(o,playerBehind(o,52,110),0.45);
    drawBox(o.x-40,o.y-20,80,40,86,"#5d4630","#4e3a28","#6b5238");
    ctx.fillStyle="#a03c30";ctx.fillRect(p.x-26*z,p.y-78*z,9*z,20*z);
    ctx.fillStyle="#2e5a44";ctx.fillRect(p.x-14*z,p.y-74*z,9*z,16*z);
    ctx.fillStyle="#c8a44a";ctx.fillRect(p.x+2*z,p.y-80*z,9*z,22*z);
    ctx.restore();break;
  case "workbenchStatic":
    if(!drawSpr("objetos-bancada",p.x,p.y+5*z,106*z,null,{}))drawWorkbenchShape(o.x,o.y);
    break;
  }
}
function drawFlame(x,y,s,now){
  var z=ZOOM*s,fl=Math.sin(now*11+x)*4*z+Math.sin(now*23)*2*z;
  ctx.save();ctx.globalCompositeOperation="lighter";
  var fg=ctx.createRadialGradient(x,y-12*z,2,x,y-12*z,46*z);
  fg.addColorStop(0,"rgba(255,210,120,0.95)");fg.addColorStop(0.4,"rgba(255,130,50,0.75)");
  fg.addColorStop(1,"rgba(255,80,30,0)");
  ctx.fillStyle=fg;ctx.beginPath();
  ctx.moveTo(x-15*z,y);
  ctx.quadraticCurveTo(x-6*z,y-30*z-fl,x,y-46*z-fl);
  ctx.quadraticCurveTo(x+8*z,y-28*z+fl,x+15*z,y);
  ctx.closePath();ctx.fill();ctx.restore();
}
function drawWorkbenchShape(x,y){
  var p=toScreen(x,y),z=ZOOM;
  drawBox(x-46,y-33,92,66,34,"#6b4e33","#5d432c","#7a5a3c");
  ctx.fillStyle="#8a93a8";ctx.fillRect(p.x-30*z,p.y-52*z,26*z,7*z);
  ctx.fillStyle="#a03c30";ctx.fillRect(p.x+8*z,p.y-56*z,18*z,10*z);
  ctx.strokeStyle="#c8cfd4";ctx.lineWidth=3*z;
  ctx.beginPath();ctx.moveTo(p.x+14*z,p.y-58*z);ctx.lineTo(p.x+30*z,p.y-66*z);ctx.stroke();
  ctx.fillStyle="#ffd98f";ctx.font="700 "+Math.round(13*z)+"px 'Chakra Petch',sans-serif";
  ctx.textAlign="center";ctx.fillText("🛠️",p.x,p.y-72*z);
}

/* ================= desenho: personagens e itens ================= */
/* brilho suave pre-renderizado uma vez (Motor Estrada 2): clarão, acido,
   fogo e vaga-lumes copiam este sprite em vez de criar gradiente por quadro */
var _glowSpr=null;
function glowSpr(){
  if(_glowSpr)return _glowSpr;
  var c=document.createElement("canvas");c.width=c.height=128;
  var g=c.getContext("2d");
  var gr=g.createRadialGradient(64,64,2,64,64,64);
  gr.addColorStop(0,"rgba(255,255,255,1)");
  gr.addColorStop(0.35,"rgba(255,255,255,0.55)");
  gr.addColorStop(1,"rgba(255,255,255,0)");
  g.fillStyle=gr;g.fillRect(0,0,128,128);
  _glowSpr=c;return c;
}
var _glowTint={};
function drawGlow(x,y,r,color,alpha){
  var key=color,t=_glowTint[key];
  if(!t){
    t=document.createElement("canvas");t.width=t.height=128;
    var g=t.getContext("2d");
    g.drawImage(glowSpr(),0,0);
    g.globalCompositeOperation="source-in";
    g.fillStyle=color;g.fillRect(0,0,128,128);
    _glowTint[key]=t;
  }
  ctx.save();
  ctx.globalCompositeOperation="lighter";
  ctx.globalAlpha=alpha;
  ctx.drawImage(t,x-r,y-r,r*2,r*2);
  ctx.restore();
}
function drawPerson(e,kind,now,zOff){
  var p=toScreen(e.x,e.y,zOff||0),z=ZOOM;
  var type=kind==="player"?null:e.type;
  /* corpo vira suave (faceSm); a mira do jogador e separada do corpo */
  var faceAng=kind==="player"?(e.faceSm!==undefined?e.faceSm:e.aim)
                           :(e.faceSm!=null?e.faceSm:e.face);
  var sd=screenDirFromWorld(Math.cos(faceAng),Math.sin(faceAng));
  var sdAim=kind==="player"?screenDirFromWorld(Math.cos(e.aim),Math.sin(e.aim)):sd;
  if(e._flip===undefined)e._flip=sd.x<0;
  if(Math.abs(sd.x)>0.22)e._flip=sd.x<0;
  var flip=e._flip;
  if(type==="crawler")flip=!flip; /* o rastejante ja nasce virado para a esquerda */
  var brute=type==="brute"||type==="boss",sv=shadowVec();
  var name,h,w=null,anchorX=0.5,frameFlip=false;
  if(kind==="player"){
    /* Ciclo de passada corrigido: o frame 4 da folha esta virado para
       o lado OPOSTO (era o personagem "virando" a cada 4 frames e
       mancando). Espelhado, ele vira a passada contraria certa:
       passada / passagem / passada oposta / passagem.
       anchorX alinha a bacia de cada frame (larguras diferentes
       faziam o corpo tremer de um frame para o outro). */
    var CYCLE=[{n:1,f:false,a:0.493},{n:2,f:false,a:0.558},
               {n:4,f:true, a:0.466},{n:2,f:false,a:0.558}];
    var ci=(e.moving&&!e.riding)?(Math.floor(e.walk*2.2)%4):1;
    var cf=CYCLE[ci];
    name="personagens-jogador-"+cf.n;h=PERSON_H*z;
    frameFlip=cf.f;anchorX=cf.a;
    if(flip)anchorX=1-anchorX;
  }else if(kind==="npc"){name="personagens-npc-"+e.id;
    h=(e.id==="ze"?94:e.id==="marta"?89:91)*z;}
  else{name=ZOMBIE_SPR[type];h=(ZOMBIE_H[type]||88)*z;}
  if(type==="crawler"){w=86*z;h=w*sprAspect(name);} /* era 118: maior que o jogador */
  /* amplitude do passo sobe/desce suave: nada de ligar/desligar seco */
  e.stepAmp=damp(e.stepAmp||0,(e.moving&&e.deadT<=0)?1:0,e.moving?7:9,frameDt);
  var amp=e.stepAmp;
  /* ===== animacao procedural (sprite unico, sem deslizar como foto) =====
     bob/rot/squash/scaleX/skewX/offX/offY compoem andar, mirar, atacar
     e levar dano. A fase do passo vem da distancia real percorrida
     (e.walk), entao o balanco casa com a velocidade de deslocamento.
     A arma recebe a mesma base (bx/baseY): segue ancorada na mao. */
  var bob=0,rot=0,squash=1,scaleX=1,skewX=0,offX=0,offY=0;
  if(e.deadT<=0){
  if(kind==="player"){
    var aimEase=easeIO(e.aimK||0),crouchK=e.crouchK||0,runK=e.runK||0;
    var phase=e.walk*3.61;
    if(!e.riding&&amp>0.01){
      /* bob sincronizado aos frames; mirando, o corpo firma a arma */
      bob=Math.abs(Math.sin(phase))*(2.1+2.7*runK)*z*amp*
          (1-0.45*aimEase)*(1-0.4*crouchK);
      squash=1+(Math.abs(Math.sin(phase))-0.5)*0.032*amp;
      scaleX=1-(Math.abs(Math.sin(phase))-0.5)*0.02*amp;
      skewX=Math.sin(phase-0.85)*0.022*amp*(flip?-1:1)-sd.x*0.02*amp;
    }
    if(!e.riding&&amp<0.99){ /* parado: respiracao, some ao andar */
      var idleK=1-amp;
      bob+=Math.sin(now*1.9)*0.75*z*idleK*(1-0.55*aimEase);
      squash*=1+Math.sin(now*1.9)*0.009*idleK;
      skewX+=Math.sin(now*0.72)*0.009*idleK;
      rot+=Math.sin(now*0.6)*0.008*idleK;
    }
    rot+=(e.lean||0); /* inclinacao ao acelerar/mudar de direcao/correr */
    if(!e.riding&&amp>0.01){ /* corpo entra no rumo: nao desliza de frente */
      rot+=sd.x*0.055*amp*(0.6+0.4*runK);
      skewX+=sd.x*0.030*amp;
      offY+=sd.y*1.6*z*amp; /* subindo encolhe, descendo abre */
    }
    if(!e.riding)rot+=sdAim.x*0.055*aimEase; /* tronco entra na mira */
    if(!e.riding&&crouchK>0.01){
      squash*=1-0.16*crouchK;rot+=(flip?-0.07:0.07)*crouchK;offY+=2.2*crouchK*z;
    }
    if(e.swingT>0){ /* tronco acompanha o golpe corpo a corpo */
      var swp=Math.sin(clamp(1-e.swingT/0.3,0,1)*Math.PI);
      rot+=sdAim.x*swp*0.13;offX+=sdAim.x*swp*7*z;offY+=sdAim.y*swp*4*z;squash*=1+swp*0.03;
    }else if(e.shotCd>0&&WEAPONS[player.weapon].kind!=="melee"){
      var rkw=WEAPONS[player.weapon],rk2=clamp(e.shotCd/rkw.rate,0,1);rk2*=rk2;
      rot-=sdAim.x*rk2*0.04;offX-=sdAim.x*rk2*2.8*z; /* ombro absorve o recuo */
      skewX-=sdAim.x*rk2*0.03;
    }
    e._bobNow=bob;
  }else if(kind==="zombie"){
    /* por tipo: [ritmo do passo, altura do bob, inclinacao p/ frente] */
    var ZP={common:[3.6,3.4,0.075],runner:[3.0,5.0,0.17],brute:[2.5,2.4,0.055],
      boss:[2.1,3.1,0.065],spitter:[3.7,3.0,0.06],armored:[3.4,2.6,0.05],
      crawler:[4.8,1.5,0.02]}[type]||[3.6,3.4,0.075];
    var zphase=e.walk*ZP[0]+(e.seed||0)*7;
    var chaseSpd=(ZOMBIE_TYPES[type]||{}).chase||100;
    var speedK=clamp((e.spdSm||0)/chaseSpd,0,1.35);
    if(amp>0.01){
      var s1=Math.sin(zphase),a1=Math.abs(s1);
      var plant=Math.pow(Math.abs(Math.cos(zphase)),3); /* pe no chao */
      bob=a1*ZP[1]*z*amp*(0.5+0.55*speedK);
      /* balanco lateral alternado, perpendicular ao rumo */
      var swayAmp=(brute?4.4:type==="crawler"?2.2:3.4)*z*amp;
      offX+=-sd.y*s1*swayAmp;offY+=sd.x*s1*swayAmp*0.5;
      /* rolar de um pe para o outro + inclinar para a frente */
      rot+=s1*(type==="runner"?0.035:brute?0.048:0.062)*amp*(flip?-1:1);
      rot+=sd.x*ZP[2]*(0.3+0.7*speedK)*amp;
      /* cabeca/costas atrasadas em relacao aos pes (secondary motion) */
      skewX+=Math.sin(zphase-0.95)*(brute?0.052:0.042)*amp*(flip?-1:1);
      skewX-=sd.x*0.028*speedK*amp;
      /* impacto do passo: achata e alarga por um instante */
      squash*=1-plant*(brute?0.058:0.036)*amp;
      scaleX*=1+plant*0.032*amp;
      if(type==="common")rot+=Math.sin(zphase*2)*0.018*amp*(flip?-1:1); /* mancar */
      if(type==="runner")skewX+=sd.x*0.055*amp; /* corpo lancado p/ frente */
      if(type==="crawler"){ /* arrastando: avanco em trancos */
        var surge=Math.max(0,s1);
        offX+=sd.x*surge*5.2*z*amp;offY+=sd.y*surge*2.6*z*amp;
        squash*=1-surge*0.055*amp;scaleX*=1+surge*0.055*amp;
        rot+=Math.sin(zphase*0.5)*0.035*amp;
      }
    }
    if(amp<0.99){ /* parado: balanca o peso, ameacador, sem congelar */
      var zIdle=1-amp,zSeed=(e.seed||0)*9;
      bob+=Math.sin(now*1.55+zSeed)*0.95*z*zIdle;
      rot+=Math.sin(now*0.85+zSeed*0.8)*0.032*zIdle*(flip?-1:1);
      skewX+=Math.sin(now*0.55+zSeed*1.4)*0.03*zIdle; /* cabeca tombando */
      offX+=Math.sin(now*0.45+zSeed)*1.7*z*zIdle;
      squash*=1+Math.sin(now*1.55+zSeed)*0.011*zIdle;
    }
    if(type==="spitter"){ /* barriga pulsando; infla antes de cuspir */
      var pulse=Math.sin(now*3.4+(e.seed||0)*9);
      var inflate=e.spitCd<0.45?clamp((0.45-e.spitCd)/0.45,0,1):0;
      squash*=1+pulse*0.018+inflate*0.075;
      scaleX*=1+pulse*0.02+inflate*0.065;
      rot-=sd.x*inflate*0.09;skewX-=sd.x*inflate*0.04;
    }
    if(e.chargeT>0){rot+=(sd.x<0?-0.16:0.16);squash*=1.05;scaleX*=0.96;skewX+=sd.x*0.06;}
    if(e.atkT>0){ /* ataque: recua (antecipacao) e avanca com o corpo */
      var aprog=clamp(1-e.atkT/(e.atkDur||0.38),0,1);
      var ap=aprog<0.35?-0.38*Math.sin(aprog/0.35*Math.PI/2)
                        :Math.sin((aprog-0.35)/0.65*Math.PI);
      var lunge=(brute?15:type==="runner"?12:10)*z;
      offX+=sd.x*ap*lunge;offY+=sd.y*ap*lunge*0.55;
      rot+=(sd.x<0?-1:1)*ap*0.17;squash*=1+ap*0.055;scaleX*=1-ap*0.03;
      skewX+=sd.x*ap*0.07;
    }
  }else{ /* NPC: mesmo balanco de quem anda, mais contido */
    var nphase=e.walk*3.61+(e.seed||0)*6;
    if(amp>0.01){
      bob=Math.abs(Math.sin(nphase))*2.6*z*amp;
      rot=Math.sin(nphase)*0.04*amp*(flip?-1:1)+sd.x*0.045*amp;
      skewX=Math.sin(nphase-0.85)*0.025*amp*(flip?-1:1);
      offX+=-sd.y*Math.sin(nphase)*2.2*z*amp;
      squash=1-Math.pow(Math.abs(Math.cos(nphase)),3)*0.03*amp;
    }
    if(amp<0.99){
      bob+=Math.sin(now*1.8+e.seed*8)*0.7*z*(1-amp);
      squash*=1+Math.sin(now*1.8+e.seed*8)*0.008*(1-amp);
      skewX+=Math.sin(now*0.7+e.seed*11)*0.01*(1-amp);
    }
  }
  /* virando de frente/de costas o corpo estreita: ilusao de rotacao
     em vez de espelho seco */
  var faceK=type==="crawler"?0.62+0.38*Math.min(1,Math.abs(sd.x)*1.9)
                            :0.74+0.26*Math.min(1,Math.abs(sd.x)*1.9);
  scaleX*=faceK;
  /* levar dano: tronco recua, achata e a cabeca chicoteia */
  var hurtK=e.hurtT>0?clamp(e.hurtT/0.24,0,1):0;
  if(hurtK>0){
    rot+=(sd.x<0?1:-1)*hurtK*0.09;squash*=1-hurtK*0.05;scaleX*=1+hurtK*0.03;
    offX-=sd.x*hurtK*3.5*z;offY-=sd.y*hurtK*2*z;skewX-=sd.x*hurtK*0.065;
  }
  } /* fim animacao (vivo) */
  /* sombra nos pes (Etapa 4) acompanhando o bob: corpo no alto do passo
     projeta sombra menor e mais clara. Sem sombra propria quando
     montado (a do veiculo ja esta no chao). */
  var bodyW=w||h*sprAspect(name);
  var bobK=clamp(bob/(5*z),0,1);
  var shRx=clamp(bodyW*0.46,17*z,62*z)*(1-0.14*bobK),groundY=p.y+(zOff||0)*z;
  var shA=1-0.3*bobK;
  if(!e.riding&&!q().shadows){
    ctx.fillStyle="rgba(4,6,5,"+(0.36*shA)+")";
    ctx.beginPath();ctx.ellipse(p.x,groundY+3.5*z,shRx,shRx*0.3,0,0,6.29);ctx.fill();
  }else if(!e.riding){
    ctx.fillStyle="rgba(8,10,18,"+(sv.alpha*0.85*shA)+")";
    ctx.beginPath();
    ctx.ellipse(p.x+sv.x*20*z,groundY+sv.y*10*z+3*z,shRx*1.25,8.5*z,0,0,6.29);
    ctx.fill();
    ctx.fillStyle="rgba(4,6,5,"+(0.34*shA)+")";
    ctx.beginPath();ctx.ellipse(p.x,groundY+3.5*z,shRx,shRx*0.30,0,0,6.29);ctx.fill();
    ctx.fillStyle="rgba(4,6,5,"+(0.42*shA)+")";
    ctx.beginPath();ctx.ellipse(p.x,groundY+3.5*z,shRx*0.66,shRx*0.20,0,0,6.29);ctx.fill();
  }
  if(e.deadT>0){
    /* Etapa 5: tomba girando em torno dos pes, quica ao bater no chao,
       fica como corpo e some em fade depois de um tempo */
    var fade=clamp(1-Math.max(0,e.deadT-14)/6,0,1);
    var fallDur=type==="boss"?1.05:brute?0.8:kind==="player"?0.55:0.5;
    var fp=clamp(e.deadT/fallDur,0,1),fe=1-Math.pow(1-fp,3);
    var settle=clamp((e.deadT-fallDur)/0.3,0,1);
    var bounce=fp>=1?Math.sin(settle*Math.PI)*0.045*(1-settle):0;
    var dir=e.deadDir||(flip?1:-1);
    var fallRot=type==="crawler"?dir*0.16*fe:dir*(1.32*fe+bounce);
    var pool=clamp(e.deadT/1.6,0,1);
    ctx.fillStyle="rgba(120,20,16,"+(0.45*fade*pool)+")";
    ctx.beginPath();
    ctx.ellipse(p.x,p.y+3*z,(brute?64:46)*z*(0.4+0.6*pool),10*z*(0.5+0.5*pool),0,0,6.29);
    ctx.fill();
    if(kind==="player"&&!e.riding){
      /* corpo e arma giram juntos: a arma continua ancorada na mao */
      ctx.save();ctx.translate(p.x,p.y+3*z);ctx.rotate(fallRot);
      ctx.translate(-p.x,-(p.y+3*z));
      drawSpr(name,p.x,p.y+3*z,w,h,{flip:flip,alpha:fade,outline:1.15,anchorX:flip?0.442:0.558});
      if(player.hasFuel)
        drawSpr("itens-galao",p.x+(flip?14:-14)*z,p.y+3*z-30*z,null,30*z,{flip:flip,alpha:fade});
      drawPlayerWeapon(e,p,sdAim,now,p.y+3*z,flip,1);
      ctx.restore();
    }else if(kind==="player"){ /* montado: desaba sobre o veiculo */
      drawSpr(name,p.x,p.y+3*z,w,h,{flip:flip,rot:dir*0.35*fe,squash:1-0.22*fe,
        crop:0.68,alpha:fade,outline:1.15,silA:0.52,rimA:0.34});
    }else{
      var sink=type==="crawler"?fe*4*z:0;
      var landSquash=fp>=1?1-Math.sin(settle*Math.PI)*0.08:1;
      drawSpr(name,p.x,p.y+5*z+sink,w,h,{flip:flip,rot:fallRot,squash:landSquash,
        alpha:fade,outline:kind==="npc"?0:1.1,silA:0.4});
    }
    return;
  }
  var crop=(kind==="player"&&e.riding)?0.68:null;
  var baseY=p.y+3*z-bob+offY,bx=p.x+offX;
  var coverA=1,nearPlayer=true;
  if(kind==="zombie"&&player){
    var cdx=e.x-player.x,cdy=e.y-player.y,cd2=cdx*cdx+cdy*cdy;
    nearPlayer=cd2<640*640;
    if(cdy>0&&cd2<140*140) /* na frente e colado: esmaece p/ nao tapar o jogador */
      coverA=0.5+0.5*smooth(55,140,Math.sqrt(cd2));
  }
  var outlineOpts=kind==="player"?{outline:1.15,silA:0.52,rimA:0.34}
                :(kind==="zombie"&&nearPlayer)?{outline:1.15,silA:0.58,rimA:0.16}:{};
  var sprFlip=kind==="player"?(flip!==frameFlip):flip;
  var drawn=drawSpr(name,bx,baseY,w,h,Object.assign(
    {flip:sprFlip,rot:rot,squash:squash,scaleX:scaleX,skewX:skewX,crop:crop,alpha:coverA,
     anchorX:anchorX},outlineOpts));
  if(!drawn){
    ctx.fillStyle=kind==="player"?"#2e6a72":kind==="npc"?"#8a5a7a":"#5d6a3a";
    rr(bx-13*z,p.y-58*z,26*z,58*z,8*z,ctx.fillStyle);
  }
  /* piscar ao levar dano: branco forte no impacto, vermelho sumindo */
  if(e.hurtT>0){
    var hurtK2=clamp(e.hurtT/0.24,0,1);
    if(hurtK2>0.55)
      drawSpr(name,bx,baseY,w,h,{flip:sprFlip,rot:rot,squash:squash,scaleX:scaleX,skewX:skewX,crop:crop,anchorX:anchorX,
        variant:"white",alpha:(hurtK2-0.55)/0.45*0.72*(typeof coverA!=="undefined"?coverA:1)});
    else
      drawSpr(name,bx,baseY,w,h,{flip:sprFlip,rot:rot,squash:squash,scaleX:scaleX,skewX:skewX,crop:crop,anchorX:anchorX,
        variant:"red",alpha:hurtK2/0.55*0.42*(typeof coverA!=="undefined"?coverA:1)});
  }
  if(type==="spitter"&&e.spitCd<0.45){
    var gx2=bx+sd.x*26*z,gy2=baseY-h*0.8,gr2=(10+(0.45-e.spitCd)*22)*z;
    drawGlow(gx2,gy2,gr2,"#8fe04a",0.85);
  }
  if(kind==="player"){
    if(player.hasFuel&&!e.riding)
      drawSpr("itens-galao",bx+(flip?14:-14)*z,baseY-30*z*squash,null,30*z,{flip:flip});
    /* arma sempre por cima do corpo, ancorada na mao em toda animacao */
    if(!e.riding)drawPlayerWeapon(e,{x:bx,y:p.y},sdAim,now,baseY,flip,squash);
  }
  if(kind==="npc"){
    var bobY2=Math.sin(now*3.4+e.x)*3*z;
    ctx.fillStyle="#fff7e8";ctx.font="800 "+Math.round(13.5*z)+"px 'Chakra Petch',sans-serif";
    ctx.textAlign="center";ctx.strokeStyle="rgba(0,0,0,0.75)";ctx.lineWidth=3.5;
    ctx.strokeText(e.name,p.x,p.y-h-14*z);ctx.fillText(e.name,p.x,p.y-h-14*z);
    if(e.stage<2&&state==="playing"){
      ctx.fillStyle=e.stage===0?"#ffb454":"#93c25e";
      ctx.font="800 "+Math.round(21*z)+"px 'Chakra Petch',sans-serif";
      ctx.strokeText(e.stage===0?"!":"?",p.x,p.y-h-32*z+bobY2);
      ctx.fillText(e.stage===0?"!":"?",p.x,p.y-h-32*z+bobY2);
    }
    if(e.hp<100){
      ctx.fillStyle="rgba(0,0,0,0.55)";ctx.fillRect(p.x-22*z,p.y-h-8*z,44*z,5.5*z);
      ctx.fillStyle="#93c25e";ctx.fillRect(p.x-21*z,p.y-h-7*z,42*z*clamp(e.hp/100,0,1),3.5*z);
    }
  }
  if(kind==="zombie")drawHpBar(e,p,h,z);
}
function drawHpBar(e,p,h,z){
  if(e.hp>=e.maxHp||e.hp<=0)return;
  var brute=e.type==="brute"||e.type==="boss";
  var bw=(brute?68:42)*z,by=p.y-h-15*z;
  ctx.fillStyle="rgba(0,0,0,0.55)";ctx.fillRect(p.x-bw/2,by,bw,6*z);
  ctx.fillStyle=brute?"#e0573f":e.type==="armored"?"#c8a44a":"#93c25e";
  ctx.fillRect(p.x-bw/2+1,by+1,(bw-2)*clamp(e.hp/e.maxHp,0,1),4*z);
}
/* Como cada arma e segurada: w = largura do sprite na tela, gx/gy = ponto
   do punho dentro do sprite (fracao, calibrado no desenho: cabo da pistola,
   garganta da coronha, empunhadura do arco, cabo do machado/facao),
   fx/fy = guarda-mao onde a segunda mao segura (armas longas),
   axis = angulo do cano/lamina no desenho original,
   tipx/tipy = ponta (boca do cano) para o clarao do tiro.
   A arma gira em torno do punho, e o braco procedural liga o ombro
   ate esse punho: a mao fecha sobre a empunhadura, nada flutua. */
/* tamanhos proporcionais ao corpo (92): a pistola tinha 33 e parecia
   uma lamina cinza na mao; pontos de pegada recalibrados na arte */
var WEAPON_HOLD={
  pistol:{w:26,gx:0.28,gy:0.66,axis:-0.08,tipx:0.96,tipy:0.16},
  shotgun:{w:52,gx:0.47,gy:0.52,fx:0.75,fy:0.29,axis:-0.68,tipx:0.97,tipy:0.08},
  smg:{w:42,gx:0.58,gy:0.78,fx:0.82,fy:0.62,axis:-0.32,tipx:0.96,tipy:0.30},
  rifle:{w:56,gx:0.41,gy:0.61,fx:0.70,fy:0.38,axis:-0.62,tipx:0.98,tipy:0.06},
  bow:{w:46,gx:0.50,gy:0.65,axis:-0.86,tipx:0.85,tipy:0.05},
  axe:{w:40,gx:0.32,gy:0.74,axis:-0.73,tipx:0.88,tipy:0.28},
  machete:{w:40,gx:0.15,gy:0.90,axis:-0.95,tipx:0.88,tipy:0.08}
};
/* Braco de verdade, com IK de dois ossos: ombro -> cotovelo -> punho.
   O sprite do jogador nao tem mais bracos desenhados (apagados no
   carregamento), entao estes sao os unicos bracos — e a mao fecha na
   empunhadura de cada arma, em descanso, mirando e atirando.
   Manga da jaqueta com ombreira, costura, punho e luva, nas cores da arte. */
function drawArm(shX,shY,handX,handY,z,dark,prefSide){
  var dx=handX-shX,dy=handY-shY;
  var dist=Math.sqrt(dx*dx+dy*dy)||1;
  var L1=15*z,L2=14*z,maxD=(L1+L2)*0.99;
  var hx=handX,hy=handY;
  if(dist>maxD){hx=shX+dx/dist*maxD;hy=shY+dy/dist*maxD;dist=maxD;dx=hx-shX;dy=hy-shY;}
  if(dist<6*z){hx=shX+dx/dist*6*z;hy=shY+dy/dist*6*z;dist=6*z;dx=hx-shX;dy=hy-shY;}
  /* cotovelo pela lei dos cossenos; entre os dois lados possiveis,
     fica o que cai para fora e para baixo (gravidade), nunca dobrado
     ao contrario nem atravessando o tronco */
  var cosA=clamp((L1*L1+dist*dist-L2*L2)/(2*L1*dist),-1,1);
  var a1=Math.atan2(dy,dx),a2=Math.acos(cosA);
  var prefX=(prefSide||1)*0.75,prefY=0.9;
  var ex1=shX+Math.cos(a1+a2)*L1,ey1=shY+Math.sin(a1+a2)*L1;
  var ex2=shX+Math.cos(a1-a2)*L1,ey2=shY+Math.sin(a1-a2)*L1;
  var score1=(ex1-shX)*prefX+(ey1-shY)*prefY;
  var score2=(ex2-shX)*prefX+(ey2-shY)*prefY;
  var ex=score1>=score2?ex1:ex2,ey=score1>=score2?ey1:ey2;
  var sleeve=dark?"#35312c":"#47423b",sleeveHi=dark?"#4a453e":"#5d564c",
      sleeveLo=dark?"#24211e":"#2e2a26";
  ctx.lineCap="round";ctx.lineJoin="round";
  function seg(x1,y1,x2,y2,w,color){
    ctx.strokeStyle=color;ctx.lineWidth=w;
    ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
  }
  /* manga afunilando, na largura do braco da arte (antes era grossa
     demais e pendurada reta, parecendo lamina) */
  seg(shX,shY,ex,ey,8.6*z,"rgba(14,12,10,0.92)");
  seg(ex,ey,hx,hy,7.2*z,"rgba(14,12,10,0.92)");
  seg(shX,shY,ex,ey,7.0*z,sleeve);
  seg(ex,ey,hx,hy,5.8*z,sleeve);
  seg(shX,shY+2.0*z,ex,ey+2.0*z,3.4*z,sleeveLo);
  seg(ex,ey+1.7*z,hx,hy+1.7*z,2.8*z,sleeveLo);
  seg(shX,shY-2.2*z,ex,ey-2.2*z,1.8*z,sleeveHi);
  seg(ex,ey-1.8*z,hx,hy-1.8*z,1.5*z,sleeveHi);
  /* punho da manga antes da luva */
  var fl=Math.sqrt((hx-ex)*(hx-ex)+(hy-ey)*(hy-ey))||1;
  seg(hx-(hx-ex)/fl*3.2*z,hy-(hy-ey)/fl*3.2*z,hx,hy,6.4*z,dark?"#211e1b":"#2b2723");
  /* ombreira cobrindo o corte do sprite + alca da mochila */
  ctx.save();ctx.translate(shX,shY);
  ctx.rotate(Math.atan2(ey-shY,ex-shX)*0.30);
  ctx.fillStyle="rgba(14,12,10,0.92)";
  ctx.beginPath();ctx.ellipse(0,0,6.4*z,5.8*z,0,0,6.29);ctx.fill();
  ctx.fillStyle=sleeve;
  ctx.beginPath();ctx.ellipse(0,0,5.7*z,5.1*z,0,0,6.29);ctx.fill();
  ctx.fillStyle=sleeveHi;
  ctx.beginPath();ctx.ellipse(-1.0*z,-2.0*z,3.8*z,2.2*z,-0.4,0,6.29);ctx.fill();
  ctx.strokeStyle="rgba(112,110,74,0.95)";ctx.lineWidth=2.2*z;
  ctx.beginPath();ctx.moveTo(-3.8*z,-3.6*z);ctx.lineTo(2.8*z,3.9*z);ctx.stroke();
  ctx.restore();
  return {x:hx,y:hy};
}
/* Mao fechada NA empunhadura: luva por tras do cabo e dedos enrolados
   na frente dele — a pegada aparece, a arma nao flutua. */
function drawFist(hx,hy,ang,z,sc){
  sc=sc||1;
  ctx.save();ctx.translate(hx,hy);ctx.rotate(ang);
  /* dorso da luva */
  ctx.fillStyle="rgba(14,12,10,0.92)";
  ctx.beginPath();ctx.ellipse(-0.6*z*sc,0,5.0*z*sc,4.4*z*sc,0,0,6.29);ctx.fill();
  ctx.fillStyle="#3d332a";
  ctx.beginPath();ctx.ellipse(-0.6*z*sc,0,4.4*z*sc,3.8*z*sc,0,0,6.29);ctx.fill();
  /* dedos enrolados na frente do cabo (pele, como no sprite) */
  for(var i=0;i<3;i++){
    var fy=(i-1)*2.35*z*sc;
    ctx.fillStyle="rgba(14,12,10,0.9)";
    ctx.beginPath();ctx.ellipse(2.9*z*sc,fy,2.15*z*sc,1.55*z*sc,0.35,0,6.29);ctx.fill();
    ctx.fillStyle=i===1?"#c08a5e":"#b57f57";
    ctx.beginPath();ctx.ellipse(2.9*z*sc,fy,1.8*z*sc,1.25*z*sc,0.35,0,6.29);ctx.fill();
  }
  /* polegar por cima */
  ctx.fillStyle="#a9764f";
  ctx.beginPath();ctx.ellipse(0.6*z*sc,-3.4*z*sc,2.5*z*sc,1.35*z*sc,-0.5,0,6.29);ctx.fill();
  ctx.fillStyle="rgba(255,232,196,0.20)";
  ctx.beginPath();ctx.ellipse(-1.6*z*sc,-2.0*z*sc,2.4*z*sc,1.3*z*sc,-0.4,0,6.29);ctx.fill();
  ctx.restore();
}
function drawPlayerWeapon(e,p,sd,now,baseY,flip,squash){
  var z=ZOOM;
  /* golpe rapido (V) mostra o machado/facao mesmo com outra arma equipada */
  var wid=e.swingT>0&&e.swingWeapon?e.swingWeapon:player.weapon;
  var w=WEAPONS[wid],hold=WEAPON_HOLD[wid];
  var ang=Math.atan2(sd.y,sd.x);
  var sBody=flip?-1:1; /* lado do corpo (espelho do sprite) */
  /* estado de mira: 0 = arma abaixada na mao, 1 = levantada e apontada.
     A transicao e animada em update() (player.aimK); aqui so interpola
     posicao da mao e angulo da arma entre descanso e mira. */
  var aimEase=easeIO(e.aimK||0);
  if(e.swingT>0)aimEase=1;
  var flipW=aimEase>0.45?(sd.x<0):flip;
  var s=flipW?-1:1;
  var longGun=hold.fx!==undefined;
  /* mao principal: no descanso junto ao quadril, segurando a arma para
     baixo; na mira sobe ao peito, perto do corpo (coronha no ombro nas
     armas longas, braco estendido no arco) */
  var restX=p.x+sBody*12.5*z,restY=baseY-38*z*squash;
  var armSwing=0;
  if(e.moving&&!e.riding&&aimEase<0.9){ /* braco balanca andando */
    armSwing=Math.sin(e.walk*3.61)*(1-aimEase);
    restX+=armSwing*3.4*z*sBody;restY+=Math.abs(Math.cos(e.walk*3.61))*1.3*z*(1-aimEase);
  }
  var reach=wid==="bow"?19:longGun?8.5:w.kind==="melee"?13:15;
  var aimX=p.x+sd.x*reach*z,aimY=baseY-57*z*squash+sd.y*9*z;
  /* mirando e andando, a mao compensa parte do bob (arma firme) */
  aimY+=(e._bobNow||0)*0.55;
  var handX=lerp(restX,aimX,aimEase),handY=lerp(restY,aimY,aimEase);
  var rot;
  if(w.kind==="melee"){
    var sweep;
    if(e.swingT>0){
      var prog=1-e.swingT/0.3;
      sweep=-1.15+(1-Math.pow(1-prog,2))*2.0; /* levanta atras, desce na frente */
      var push=Math.sin(prog*Math.PI);
      handX+=sd.x*push*6*z;handY+=sd.y*push*3.5*z; /* braco acompanha o golpe */
    }else{ /* descanso: lamina para baixo; mirando: arma o golpe atras */
      sweep=lerp(-0.5+Math.sin(now*2.2)*0.05,-1.0,aimEase);
    }
    rot=ang+s*sweep-s*hold.axis;
    if(e.swingT>0){
      ctx.strokeStyle="rgba(240,240,230,0.32)";ctx.lineWidth=6*z;
      ctx.beginPath();
      ctx.arc(handX,handY,hold.w*0.78*z,ang+s*(sweep-0.85),ang+s*sweep,s<0);
      ctx.stroke();
    }
  }else{
    /* angulo do cano: descanso apontando p/ baixo e p/ frente, mira
       exatamente na direcao do tiro; interpola pelo caminho curto */
    var restAng=sBody>0?0.72:Math.PI-0.72;
    if(wid==="bow")restAng=sBody>0?1.15:Math.PI-1.15; /* arco em pe, ao lado */
    var curAng=restAng+angDiff(ang,restAng)*aimEase;
    /* correcao do eixo do desenho; some ao mirar p/ cima/baixo, onde
       o espelho troca, para nao dar salto */
    var sEff=s*(0.35+0.65*Math.min(1,Math.abs(sd.x)*1.7));
    if(aimEase<0.45)sEff=sBody;
    if(wid==="bow"){
      rot=curAng-sEff*0.70*aimEase-(1-aimEase)*sBody*0.12;
      if(player.reloadT>0){handX-=sd.x*3*z*aimEase;handY-=sd.y*3*z*aimEase;}
    }else{
      rot=curAng-sEff*hold.axis;
    }
    /* tremida sutil da mira (respiracao), menor agachado */
    if(aimEase>0.5&&e.shotCd<=0)
      rot+=Math.sin(now*1.7)*0.006*aimEase*(e.crouch?0.45:1);
  }
  /* recuo do tiro: a arma volta para a mao e a boca sobe um pouco */
  if(w.kind==="gun"&&e.shotCd>0&&wid===player.weapon){
    var recoil=clamp(e.shotCd/w.rate,0,1);
    recoil*=recoil;
    handX-=sd.x*recoil*4.5*z;handY-=sd.y*recoil*4.5*z;
    rot-=s*recoil*0.07;
  }else if(wid==="bow"&&e.shotCd>0){ /* corda soltando: arco recua um pouco */
    var brk=clamp(e.shotCd/w.rate,0,1);brk*=brk;
    handX-=sd.x*brk*3*z;handY-=sd.y*brk*3*z;
  }
  /* recarga: abaixa e volta, sem salto */
  if(w.kind==="gun"&&player.reloadT>0&&wid===player.weapon){
    var rp=1-clamp(player.reloadT/w.reload,0,1);
    var dip=Math.sin(rp*Math.PI)*(0.35+0.65*aimEase);
    handY+=dip*6*z;handX-=sd.x*dip*3*z;rot+=s*dip*0.5;
  }
  /* troca de arma: sobe da cintura para a mao */
  if(e.equipT>0&&wid===player.weapon){
    var ek=clamp(e.equipT/0.22,0,1);
    handY+=ek*ek*15*z;rot+=s*ek*0.65;
  }
  var ww=hold.w*z,hh=ww*sprAspect(w.spr);
  /* mirando p/ cima/baixo a arma estreita junto com o corpo */
  var wScaleX=0.78+0.22*Math.min(1,Math.abs(sd.x)*1.9);
  /* ponto do sprite -> tela, girando em torno do punho */
  var cosr=Math.cos(rot),sinr=Math.sin(rot);
  function sprPt(fx,fy){
    var lx=(fx-hold.gx)*ww*wScaleX,ly=(fy-hold.gy)*hh;
    if(flipW)ly=-ly;
    return {x:handX+lx*cosr-ly*sinr,y:handY+lx*sinr+ly*cosr};
  }
  /* ombros: o da frente acompanha o lado da mira ao levantar a arma */
  var shOff=lerp(sBody*10.5,s*10.5,aimEase)*z;
  var shX=p.x+shOff,shY=baseY-66*z*squash;
  var sh2X=p.x-lerp(sBody*10,s*10,aimEase)*z,sh2Y=baseY-65*z*squash;
  /* segunda mao: descansa no quadril oposto (balancando ao andar) e
     sobe para o guarda-mao / cabo / corda conforme a mira levanta */
  var supRestX=p.x-sBody*12.5*z-armSwing*3.4*z*sBody;
  var supRestY=baseY-38*z*squash+Math.abs(Math.cos(e.walk*3.61))*1.3*z*(1-aimEase);
  var supX,supY,supK=aimEase;
  if(longGun){
    var fp=sprPt(hold.fx,hold.fy);
    supX=lerp(supRestX,fp.x,supK);supY=lerp(supRestY,fp.y,supK);
  }else if(wid==="bow"){
    /* mao da corda puxa ate perto do rosto */
    supX=lerp(supRestX,handX-sd.x*15*z,supK);
    supY=lerp(supRestY,handY-4*z+sd.y*2*z,supK);
  }else if(wid==="pistol"){ /* pistola mirando: as duas maos na arma */
    supX=lerp(supRestX,handX-sd.x*2.5*z,supK);
    supY=lerp(supRestY,handY+3.2*z,supK);
  }else{ /* corpo a corpo: uma mao so, braco livre balanca */
    supX=supRestX;supY=supRestY;
    if(e.swingT>0){supX-=sd.x*7*z;supY-=3*z;}
  }
  /* bracos por cima do corpo, por baixo da arma */
  /* cotovelo cai para o lado de fora do corpo (bend pelo lado do ombro) */
  var supHand=drawArm(sh2X,sh2Y,supX,supY,z,true,sh2X<p.x?-1:1);
  var mainHand=drawArm(shX,shY,handX,handY,z,false,shX<p.x?-1:1);
  /* a arma nasce na mao alcancada pelo IK (nunca flutua alem do braco) */
  handX=mainHand.x;handY=mainHand.y;supX=supHand.x;supY=supHand.y;
  drawSpr(w.spr,handX+1.2*z,handY+1.6*z,ww,null,
    {rot:rot,flipY:flipW,anchorX:hold.gx,anchor:hold.gy,scaleX:wScaleX,
     variant:"sil",alpha:0.38});
  drawSpr(w.spr,handX,handY,ww,null,
    {rot:rot,flipY:flipW,anchorX:hold.gx,anchor:hold.gy,scaleX:wScaleX});
  if(wid==="bow"){
    /* corda entre as pontas, puxada pela mao de apoio ao mirar */
    var tipA=sprPt(0.85,0.05),tipB=sprPt(0.07,0.92);
    var pullX=lerp((tipA.x+tipB.x)/2,supX,supK);
    var pullY=lerp((tipA.y+tipB.y)/2,supY,supK);
    ctx.strokeStyle="rgba(226,214,190,0.85)";ctx.lineWidth=1.3*z;
    ctx.beginPath();ctx.moveTo(tipA.x,tipA.y);
    ctx.lineTo(pullX,pullY);ctx.lineTo(tipB.x,tipB.y);ctx.stroke();
    if(aimEase>0.55){ /* flecha encaixada, apontada na mira */
      ctx.strokeStyle="rgba(190,150,100,0.95)";ctx.lineWidth=1.8*z;
      ctx.beginPath();
      ctx.moveTo(pullX,pullY);
      ctx.lineTo(handX+sd.x*26*z,handY+sd.y*26*z);ctx.stroke();
      ctx.fillStyle="#cfd6da";
      ctx.beginPath();
      ctx.arc(handX+sd.x*27*z,handY+sd.y*27*z,1.9*z,0,6.29);ctx.fill();
    }
  }
  /* maos fechadas por cima da empunhadura: a pegada fica visivel */
  drawFist(supX,supY,(longGun||wid==="bow")?rot+s*0.45:1.2,z,0.92);
  drawFist(handX,handY,rot+s*0.45,z,1);
  if(muzzleT>0&&w.kind==="gun"&&wid===player.weapon){
    /* clarao na boca do cano de verdade, alongado na direcao do tiro e
       do tamanho da arma (espingarda/rifle maiores que pistola/SMG) */
    var mp=sprPt(hold.tipx,hold.tipy),mx=mp.x,my=mp.y;
    var fl2=19*muzzleScale*(0.85+Math.random()*0.35)*z;
    ctx.save();ctx.globalCompositeOperation="lighter";
    ctx.translate(mx,my);ctx.rotate(ang);
    var mg=ctx.createRadialGradient(0,0,1,0,0,fl2*1.5);
    mg.addColorStop(0,"rgba(255,244,205,0.95)");mg.addColorStop(0.4,"rgba(255,170,70,0.8)");
    mg.addColorStop(1,"rgba(255,120,40,0)");
    ctx.fillStyle=mg;ctx.beginPath();
    ctx.ellipse(fl2*0.55,0,fl2*1.5,fl2*0.62,0,0,6.29);ctx.fill();
    ctx.fillStyle="rgba(255,214,140,0.85)"; /* pontas do clarao */
    [[1.9,0],[1.15,0.55],[1.15,-0.55],[0.75,0.95],[0.75,-0.95]].forEach(function(sp){
      ctx.beginPath();ctx.moveTo(0,0);
      ctx.lineTo(fl2*sp[0],fl2*sp[1]);
      ctx.lineTo(fl2*0.35,fl2*sp[1]*0.35);ctx.closePath();ctx.fill();
    });
    ctx.fillStyle="rgba(255,252,240,0.95)";
    ctx.beginPath();ctx.arc(0,0,fl2*0.32,0,6.29);ctx.fill();
    ctx.restore();
  }
}
function drawCar(now){
  var c=car,p=toScreen(c.x,c.y),z=ZOOM;
  var sd=screenDirFromWorld(Math.cos(c.face),Math.sin(c.face));
  var driving=player.riding&&player.vehicle==="car";
  var sv=shadowVec();
  ctx.fillStyle="rgba(8,10,18,"+sv.alpha+")";
  ctx.beginPath();ctx.ellipse(p.x+sv.x*44*z,p.y+sv.y*18*z,98*z,18*z,0,0,6.29);ctx.fill();
  drawSpr("objetos-carro",p.x,p.y+8*z,228*z,null,{flip:sd.x>0,rot:sd.y*0.05*(sd.x>0?-1:1)});
  if(state==="playing"&&dist(player.x,player.y,c.x,c.y)<560&&!driving){
    var bobY=Math.sin(now*3.4)*4*z;
    ctx.fillStyle="#ffd98f";ctx.font="800 "+Math.round(14.5*z)+"px 'Chakra Petch',sans-serif";
    ctx.textAlign="center";ctx.strokeStyle="rgba(0,0,0,0.7)";ctx.lineWidth=3.5;
    var label="🚗 carro · tanque "+Math.round(c.fuel)+"%";
    ctx.strokeText(label,p.x,p.y-134*z+bobY);ctx.fillText(label,p.x,p.y-134*z+bobY);
  }
}
function drawTrap(t){
  var p=toScreen(t.x,t.y),z=ZOOM;
  ctx.fillStyle="rgba(0,0,0,0.3)";ctx.beginPath();ctx.ellipse(p.x,p.y,38*z,11*z,0,0,6.29);ctx.fill();
  drawSpr("itens-armadilha",p.x,p.y+6*z,82*z,null,{});
}
function drawFirePatch(f,now){
  var p=toScreen(f.x,f.y),z=ZOOM;
  var flick=0.85+Math.sin(now*11+f.x)*0.15;
  ctx.save();ctx.globalCompositeOperation="lighter";
  var g=ctx.createRadialGradient(p.x,p.y,2,p.x,p.y,f.r*z);
  g.addColorStop(0,"rgba(255,200,110,0.75)");
  g.addColorStop(0.45,"rgba(255,120,40,0.5)");
  g.addColorStop(1,"rgba(200,50,20,0)");
  ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(p.x,p.y,f.r*z,f.r*0.42*z,0,0,6.29);ctx.fill();
  ctx.restore();
  for(var i=0;i<5;i++){
    var fx=p.x+(hash(f.x,i)-0.5)*f.r*1.25*z;
    var fy=p.y+(hash(i,f.y)-0.5)*f.r*0.4*z;
    drawFlame(fx,fy,(0.75+hash(i,f.x)*0.7)*flick,now+i*1.7);
  }
}
function drawQuestItem(now){
  if(questItem.taken)return;
  var marta=npcs[0];
  if(!marta||marta.stage!==1)return;
  var p=toScreen(questItem.x,questItem.y),z=ZOOM;
  ctx.save();ctx.globalCompositeOperation="lighter";
  var g=ctx.createRadialGradient(p.x,p.y-24*z,2,p.x,p.y-24*z,60*z);
  g.addColorStop(0,"rgba(255,200,110,"+(0.42+0.2*Math.sin(now*4.4))+")");
  g.addColorStop(1,"rgba(255,200,110,0)");
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y-24*z,60*z,0,6.29);ctx.fill();ctx.restore();
  ctx.fillStyle="rgba(0,0,0,0.35)";ctx.beginPath();ctx.ellipse(p.x,p.y+2*z,36*z,9*z,0,0,6.29);ctx.fill();
  drawSpr("objetos-bau",p.x,p.y+4*z+Math.sin(now*3.2)*3*z,84*z,null,{});
}
function drawMoto(now){
  var m=moto,p=toScreen(m.x,m.y),z=ZOOM;
  var sd=screenDirFromWorld(Math.cos(m.face),Math.sin(m.face));
  var sv=shadowVec();
  ctx.fillStyle="rgba(8,10,18,"+sv.alpha+")";
  ctx.beginPath();ctx.ellipse(p.x+sv.x*30*z,p.y+sv.y*14*z,47*z,10*z,0,0,6.29);ctx.fill();
  drawSpr("objetos-moto",p.x,p.y+6*z,124*z,null,{flip:sd.x>0,rot:sd.y*0.06*(sd.x>0?-1:1)});
  if(!m.hasFuel&&state==="playing"&&dist(player.x,player.y,m.x,m.y)<620){
    var bobY=Math.sin(now*3.4)*4*z;
    ctx.fillStyle="#ffb454";ctx.font="700 "+Math.round(15*z)+"px 'Chakra Petch',sans-serif";
    ctx.textAlign="center";ctx.strokeStyle="rgba(0,0,0,0.7)";ctx.lineWidth=3.5;
    ctx.strokeText("⛽ sem combustível",p.x,p.y-96*z+bobY);
    ctx.fillText("⛽ sem combustível",p.x,p.y-96*z+bobY);
  }
}
var RARITY_COLORS={comum:"#c8b98f",raro:"#4fa3e0",epico:"#c86ae0"};
var CRATE_SPR={food:"itens-comida",water:"itens-agua",med:"itens-kit-medico",
  ammo:"itens-municao-pistola",wood:"itens-madeira",metal:"itens-metal",
  cloth:"itens-pano",gas:"itens-galao",grenade:"itens-granada"};
function drawCrate(c,now){
  var p=toScreen(c.x,c.y),z=ZOOM;
  ctx.fillStyle="rgba(0,0,0,0.32)";ctx.beginPath();ctx.ellipse(p.x,p.y+2*z,34*z,9*z,0,0,6.29);ctx.fill();
  if(!c.opened&&c.rarity!=="comum"){
    ctx.save();ctx.globalCompositeOperation="lighter";
    var g=ctx.createRadialGradient(p.x,p.y-24*z,2,p.x,p.y-24*z,58*z);
    var col=c.rarity==="epico"?"200,106,224":"79,163,224";
    g.addColorStop(0,"rgba("+col+","+(0.34+0.18*Math.sin(now*4+c.x))+")");
    g.addColorStop(1,"rgba("+col+",0)");
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y-24*z,58*z,0,6.29);ctx.fill();ctx.restore();
  }
  if(!drawSpr("objetos-caixa",p.x,p.y+5*z,60*z,null,
      {variant:c.opened?"dark":null,alpha:c.opened?0.9:1,flip:hash(c.x,c.y)>0.5})){
    rr(p.x-27*z,p.y-42*z,54*z,42*z,4*z,c.opened?"#4e3a28":"#6b4e33");
  }
  if(!c.opened){
    ctx.strokeStyle=RARITY_COLORS[c.rarity];ctx.lineWidth=2.2*z;
    ctx.beginPath();ctx.ellipse(p.x,p.y+3*z,36*z,10*z,0,0,6.29);ctx.stroke();
    var bobY=Math.sin(now*3+c.x)*3.5*z;
    drawSpr(CRATE_SPR[c.type]||"itens-comida",p.x,p.y-58*z+bobY,null,32*z,{});
  }
}
function drawNode(n,now){
  if(n.amount<=0)return;
  var p=toScreen(n.x,n.y),z=ZOOM;
  ctx.fillStyle="rgba(0,0,0,0.3)";ctx.beginPath();ctx.ellipse(p.x,p.y+2*z,40*z,10*z,0,0,6.29);ctx.fill();
  var spr=n.kind==="wood"?"itens-madeira":"itens-metal";
  drawSpr(spr,p.x,p.y+5*z,84*z,null,{flip:hash(n.x,n.y)>0.5});
  drawSpr(spr,p.x,p.y-64*z+Math.sin(now*3+n.x)*3*z,null,28*z,{});
}
function drawWeaponPickup(wp,now){
  if(wp.taken)return;
  var p=toScreen(wp.x,wp.y),z=ZOOM,w=WEAPONS[wp.weapon];
  ctx.save();ctx.globalCompositeOperation="lighter";
  var g=ctx.createRadialGradient(p.x,p.y-26*z,2,p.x,p.y-26*z,62*z);
  g.addColorStop(0,"rgba(255,200,110,"+(0.4+0.2*Math.sin(now*4.4+wp.x))+")");
  g.addColorStop(1,"rgba(255,200,110,0)");
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y-26*z,62*z,0,6.29);ctx.fill();ctx.restore();
  ctx.fillStyle="rgba(0,0,0,0.35)";ctx.beginPath();ctx.ellipse(p.x,p.y+2*z,34*z,9*z,0,0,6.29);ctx.fill();
  var bobY=Math.sin(now*3.2+wp.x)*4*z;
  drawSpr(w.spr,p.x,p.y-34*z+bobY,96*z,null,{anchor:0.5});
  if(dist(player.x,player.y,wp.x,wp.y)<340){
    ctx.fillStyle="#ffd98f";ctx.font="800 "+Math.round(13.5*z)+"px 'Chakra Petch',sans-serif";
    ctx.textAlign="center";ctx.strokeStyle="rgba(0,0,0,0.7)";ctx.lineWidth=3.5;
    ctx.strokeText(w.name.toUpperCase(),p.x,p.y-84*z+bobY);
    ctx.fillText(w.name.toUpperCase(),p.x,p.y-84*z+bobY);
  }
}
function drawBarrel(b){
  if(b.dead)return;
  var p=toScreen(b.x,b.y),z=ZOOM;
  ctx.fillStyle="rgba(0,0,0,0.32)";ctx.beginPath();ctx.ellipse(p.x,p.y+2*z,24*z,7*z,0,0,6.29);ctx.fill();
  if(!drawSpr("objetos-tambor",p.x,p.y+4*z,null,56*z,{})){
    rr(p.x-17*z,p.y-46*z,34*z,46*z,6*z,"#a03c30");
  }
  ctx.fillStyle="#f2d492";ctx.font="800 "+Math.round(15*z)+"px 'Chakra Petch',sans-serif";
  ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.strokeStyle="rgba(0,0,0,0.65)";ctx.lineWidth=3;
  ctx.strokeText("!",p.x,p.y-30*z);ctx.fillText("!",p.x,p.y-30*z);
}
function drawFuelItem(f,now){
  if(f.taken)return;
  var p=toScreen(f.x,f.y),z=ZOOM;
  var pulse=0.6+Math.sin(now*4)*0.4;
  ctx.save();ctx.globalCompositeOperation="lighter";
  var g=ctx.createRadialGradient(p.x,p.y-24*z,2,p.x,p.y-24*z,56*z);
  g.addColorStop(0,"rgba(255,180,84,"+(0.5*pulse)+")");g.addColorStop(1,"rgba(255,180,84,0)");
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y-24*z,56*z,0,6.29);ctx.fill();ctx.restore();
  ctx.fillStyle="rgba(0,0,0,0.32)";ctx.beginPath();ctx.ellipse(p.x,p.y+2*z,22*z,7*z,0,0,6.29);ctx.fill();
  drawSpr("itens-galao",p.x,p.y+3*z+Math.sin(now*3.4)*2.5*z,null,54*z,{});
  if(dist(player.x,player.y,f.x,f.y)<420){
    ctx.fillStyle="#ffd98f";ctx.font="700 "+Math.round(14*z)+"px 'Chakra Petch',sans-serif";
    ctx.textAlign="center";ctx.strokeStyle="rgba(0,0,0,0.7)";ctx.lineWidth=3.5;
    ctx.strokeText("COMBUSTÍVEL",p.x,p.y-72*z+Math.sin(now*3.4)*3*z);
    ctx.fillText("COMBUSTÍVEL",p.x,p.y-72*z+Math.sin(now*3.4)*3*z);
  }
}
function drawStructure(st,now,ghost){
  var z=ZOOM,def=BUILD_DEFS[st.kind];
  var p=toScreen(st.x,st.y);
  ctx.save();
  if(ghost)ctx.globalAlpha=0.72;
  else if(st.kind==="wall"||st.kind==="gate"||st.kind==="fence"||st.kind==="barricade")
    ctx.globalAlpha=fadeAlpha(st,playerBehind(st,84,140),0.45);
  ctx.fillStyle="rgba(0,0,0,0.3)";ctx.beginPath();
  ctx.ellipse(p.x,p.y+3*z,44*z,11*z,0,0,6.29);ctx.fill();
  if(st.kind==="campfire"){
    drawSpr("objetos-fogueira",p.x,p.y+6*z,96*z,null,{});
    drawFlame(p.x,p.y-30*z,0.8,now);
  }else if(st.kind==="chest"){
    drawSpr("objetos-bau",p.x,p.y+5*z,92*z,null,{flip:!!st.rot});
  }else if(st.kind==="workbench"){
    if(!drawSpr("objetos-bancada",p.x,p.y+5*z,106*z,null,{flip:!!st.rot}))
      drawWorkbenchShape(st.x,st.y);
  }else if(st.kind==="gate"&&st.solidRef&&st.solidRef.open){
    drawSpr("objetos-portao-esquerda",p.x-34*z,p.y+5*z,76*z,null,{});
    drawSpr("objetos-portao-direita",p.x+34*z,p.y+5*z,76*z,null,{});
  }else{
    var sw2={wall:150,fence:118,gate:140,barricade:140}[st.kind]||132;
    drawSpr(def.spr,p.x,p.y+5*z,sw2*z,null,{flip:!!st.rot});
  }
  if(st.kind==="gate"){
    ctx.fillStyle=st.solidRef&&st.solidRef.open?"#93c25e":"#ffb454";
    ctx.font="800 "+Math.round(13*z)+"px 'Chakra Petch',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(0,0,0,0.7)";ctx.lineWidth=3.5;
    var gl=st.solidRef&&st.solidRef.open?"ABERTO":"PORTÃO";
    ctx.strokeText(gl,p.x,p.y-118*z);ctx.fillText(gl,p.x,p.y-118*z);
  }
  if(st.hurtT>0){
    ctx.fillStyle="rgba(255,80,50,"+(st.hurtT*1.4)+")";
    ctx.beginPath();ctx.ellipse(p.x,p.y-42*z,48*z,38*z,0,0,6.29);ctx.fill();
  }
  if(!ghost&&st.hp<st.maxHp){
    ctx.fillStyle="rgba(0,0,0,0.55)";ctx.fillRect(p.x-30*z,p.y-108*z,60*z,6*z);
    ctx.fillStyle="#93c25e";ctx.fillRect(p.x-29*z,p.y-107*z,58*z*clamp(st.hp/st.maxHp,0,1),4*z);
  }
  ctx.restore();
}
/* ================= render principal ================= */
var muzzleT=0,muzzleScale=1,shake=0,camKick={x:0,y:0};
var drawPool=[],drawList=[]; /* itens de desenho reutilizados entre quadros */
var REDUCED_MOTION=!!(window.matchMedia&&
  matchMedia("(prefers-reduced-motion: reduce)").matches);
function render(now){
  ctx.setTransform(RS,0,0,RS,0,0);
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality=q().smooth;
  var shAmp=shake*(REDUCED_MOTION?0.3:1);
  var shx=shAmp>0?(Math.sin(now*67)*0.55+rand(-0.45,0.45))*shAmp:0;
  var shy=shAmp>0?(Math.cos(now*59)*0.55+rand(-0.45,0.45))*shAmp:0;
  ctx.save();ctx.translate(shx+camKick.x,shy+camKick.y);
  drawGround(now);
  /* profundidade isometrica: chave = x+y da base (pes/borda frontal).
     Quem esta ao sul/leste desenha depois (na frente); norte/oeste,
     antes (atras) — com fade nos objetos altos. p desempata. */
  /* Culling + lista de desenho reutilizada (pool): nada de criar
     objetos/closures por quadro; so entra o que esta na tela. */
  var dn=0;
  function pushD(d,p,kind,obj){
    var it=drawPool[dn];
    if(!it){it={d:0,p:0,kind:0,obj:null};drawPool[dn]=it;}
    it.d=d;it.p=p;it.kind=kind;it.obj=obj;dn++;
  }
  if(staticsGridDirty||!staticsGrid)buildStaticsGrid();
  gridEach(staticsGrid,viewRect.minX-820,viewRect.minY-820,
           viewRect.maxX+820,viewRect.maxY+820,function(o){
    if((o.kind==="tree"||o.kind==="deadTree")&&o.chops>=3)return false;
    var big=o.kind==="enterable"||o.kind==="building"||o.kind==="chapel";
    var mx=big?720:300,my=big?640:420;
    toScreenInto(o.x,o.y,0,_ts);
    if(_ts.x>-mx&&_ts.x<W+mx&&_ts.y>-my&&_ts.y<H+320)
      pushD(o.x+o.y+(o.dOff||0),2,0,o);
    return false;
  });
  for(var ci=0;ci<crates.length;ci++){var c=crates[ci];
    if(inView(c.x,c.y,240))pushD(c.x+c.y+8,2,1,c);}
  for(var ni=0;ni<nodes.length;ni++){var nd=nodes[ni];
    if(nd.amount>0&&inView(nd.x,nd.y,240))pushD(nd.x+nd.y+8,2,2,nd);}
  for(var wi=0;wi<weaponPickups.length;wi++){var wp=weaponPickups[wi];
    if(!wp.taken&&inView(wp.x,wp.y,240))pushD(wp.x+wp.y,1,3,wp);}
  for(var bi=0;bi<barrels.length;bi++){var br=barrels[bi];
    if(inView(br.x,br.y,240))pushD(br.x+br.y+8,2,4,br);}
  for(var fi2=0;fi2<fuelItems.length;fi2++){var fu=fuelItems[fi2];
    if(!fu.taken&&inView(fu.x,fu.y,240))pushD(fu.x+fu.y+6,1,5,fu);}
  for(var si=0;si<structures.length;si++){var st=structures[si];
    if(!inView(st.x,st.y,340))continue;
    var sdef=BUILD_DEFS[st.kind];
    var soff=(st.kind==="campfire"||st.kind==="chest"||st.kind==="workbench")?12:
      (st.rot?sdef.w/4:sdef.h/4);
    pushD(st.x+st.y+soff,2,6,st);}
  if(inView(moto.x,moto.y,320))pushD(moto.x+moto.y+8,3,7,moto);
  if(inView(car.x,car.y,360))pushD(car.x+car.y+10,3,8,car);
  for(var ti=0;ti<traps.length;ti++){var tr=traps[ti];
    if(inView(tr.x,tr.y,200))pushD(tr.x+tr.y-6,0,9,tr);}
  for(var fii=0;fii<fires.length;fii++){var fr=fires[fii];
    if(inView(fr.x,fr.y,320))pushD(fr.x+fr.y-6,0,10,fr);}
  if(inView(questItem.x,questItem.y,240))pushD(questItem.x+questItem.y+6,1,11,questItem);
  for(var npi=0;npi<npcs.length;npi++){var npc=npcs[npi];
    if(inView(npc.x,npc.y,300))pushD(npc.x+npc.y,4,12,npc);}
  for(var zi=0;zi<zombies.length;zi++){var zn=zombies[zi];
    if(inView(zn.x,zn.y,zn.boss?460:300))
      pushD(zn.x+zn.y-(zn.hp<=0?3:0),zn.hp<=0?1:4,13,zn);}
  pushD(player.x+player.y+(player.riding?22:0),5,14,player);
  drawList.length=dn;
  for(var dli=0;dli<dn;dli++)drawList[dli]=drawPool[dli];
  var drawables=drawList;
  drawables.sort(function(a,b){return (a.d-b.d)||(a.p-b.p)});
  for(var di=0;di<dn;di++){
    var it2=drawables[di],o2=it2.obj;
    switch(it2.kind){
      case 0:drawStatic(o2,now);break;
      case 1:drawCrate(o2,now);break;
      case 2:drawNode(o2,now);break;
      case 3:drawWeaponPickup(o2,now);break;
      case 4:drawBarrel(o2);break;
      case 5:drawFuelItem(o2,now);break;
      case 6:drawStructure(o2,now,false);break;
      case 7:drawMoto(now);break;
      case 8:drawCar(now);break;
      case 9:drawTrap(o2);break;
      case 10:drawFirePatch(o2,now);break;
      case 11:drawQuestItem(now);break;
      case 12:drawPerson(o2,"npc",now);break;
      case 13:drawPerson(o2,"zombie",now);break;
      case 14:drawPerson(player,"player",now,
        player.riding?(player.vehicle==="car"?52:34):0);break;
    }
  }
  /* fantasma de construção */
  if(buildMode.on&&state==="playing"){
    var ghost={kind:buildMode.piece,x:buildMode.gx,y:buildMode.gy,rot:buildMode.rot,hp:1,maxHp:1,hurtT:0};
    drawStructure(ghost,now,true);
    var def=BUILD_DEFS[buildMode.piece];
    var gw=buildMode.rot?def.h:def.w,gh=buildMode.rot?def.w:def.h;
    var col=buildMode.valid?"rgba(120,255,130,0.9)":"rgba(255,70,50,0.95)";
    ctx.strokeStyle=col;ctx.lineWidth=2.6;
    ctx.beginPath();
    [[buildMode.gx-gw/2,buildMode.gy-gh/2],[buildMode.gx+gw/2,buildMode.gy-gh/2],
     [buildMode.gx+gw/2,buildMode.gy+gh/2],[buildMode.gx-gw/2,buildMode.gy+gh/2]].forEach(function(pt,i){
      var pp=toScreen(pt[0],pt[1],2);
      if(i===0)ctx.moveTo(pp.x,pp.y);else ctx.lineTo(pp.x,pp.y);
    });
    ctx.closePath();ctx.stroke();
    ctx.fillStyle=buildMode.valid?"rgba(120,255,130,0.14)":"rgba(255,70,50,0.16)";
    ctx.fill();
    var lp=toScreen(buildMode.gx,buildMode.gy,110);
    ctx.fillStyle=col;ctx.font="800 "+Math.round(14*ZOOM)+"px 'Chakra Petch',sans-serif";
    ctx.textAlign="center";
    var gl2=buildMode.valid?def.icon+" "+def.name:(buildMode.reason||"Não dá aqui");
    ctx.strokeStyle="rgba(0,0,0,0.8)";ctx.lineWidth=3.5;ctx.strokeText(gl2,lp.x,lp.y);ctx.fillText(gl2,lp.x,lp.y);
  }
  /* indicador de mira discreto: aparece conforme a arma levanta */
  if(state==="playing"&&!player.riding&&(player.aimK||0)>0.04&&
     WEAPONS[player.weapon].kind!=="melee"){
    var aimEaseR=easeIO(player.aimK),zR=ZOOM;
    var sdR=screenDirFromWorld(Math.cos(player.aim),Math.sin(player.aim));
    var ppR=toScreen(player.x,player.y);
    var mxR=ppR.x+sdR.x*36*zR,myR=ppR.y-50*zR+sdR.y*36*zR;
    var exR=mxR+sdR.x*(105+75*aimEaseR)*zR,eyR=myR+sdR.y*(105+75*aimEaseR)*zR;
    ctx.save();
    ctx.strokeStyle="rgba(255,217,143,"+(0.30*aimEaseR)+")";
    ctx.lineWidth=1.6;ctx.setLineDash([5*zR,7*zR]);
    ctx.beginPath();ctx.moveTo(mxR,myR);ctx.lineTo(exR,eyR);ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle="rgba(255,217,143,"+(0.65*aimEaseR)+")";
    ctx.beginPath();ctx.arc(exR,eyR,(13-5*aimEaseR)*zR,0,6.29);ctx.stroke();
    ctx.fillStyle="rgba(255,217,143,"+(0.8*aimEaseR)+")";
    ctx.beginPath();ctx.arc(exR,eyR,1.8*zR,0,6.29);ctx.fill();
    ctx.restore();
    /* mira laser do rifle na mira de precisao */
    if(player.weapon==="rifle"&&aiming&&(player.aimK||0)>0.6){
      var la=toScreen(player.x,player.y,36);
      var lb=toScreen(player.x+Math.cos(player.aim)*620,player.y+Math.sin(player.aim)*620,36);
      ctx.strokeStyle="rgba(255,60,50,"+(0.4*aimEaseR)+")";ctx.lineWidth=1.4;
      ctx.beginPath();ctx.moveTo(la.x,la.y);ctx.lineTo(lb.x,lb.y);ctx.stroke();
      ctx.fillStyle="rgba(255,60,50,0.9)";ctx.beginPath();ctx.arc(lb.x,lb.y,3,0,6.29);ctx.fill();
    }
  }
  bullets.forEach(function(b){
    var a=toScreen(b.x-b.vx*0.016,b.y-b.vy*0.016,34),c=toScreen(b.x,b.y,34);
    if(b.kind==="arrow"){
      ctx.strokeStyle="#c8a44a";ctx.lineWidth=2.6*ZOOM;
      ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(c.x,c.y);ctx.stroke();
      ctx.fillStyle="#e0573f";ctx.fillRect(a.x-3*ZOOM,a.y-3*ZOOM,6*ZOOM,6*ZOOM);
    }else{
      ctx.strokeStyle="rgba(255,220,150,0.95)";ctx.lineWidth=2.6*ZOOM;
      ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(c.x,c.y);ctx.stroke();
    }
  });
  acid.forEach(function(a2){
    var p=toScreen(a2.x,a2.y,36+Math.sin(a2.life*9)*8);
    drawGlow(p.x,p.y,19*ZOOM,"#8fe04a",0.9);
    ctx.fillStyle="rgba(220,255,170,0.95)";
    ctx.beginPath();ctx.arc(p.x,p.y,3.2*ZOOM,0,6.29);ctx.fill();
  });
  throwables.forEach(function(th){
    var sh=toScreen(th.x,th.y);
    ctx.fillStyle="rgba(0,0,0,0.4)";ctx.beginPath();ctx.ellipse(sh.x,sh.y,10*ZOOM,4*ZOOM,0,0,6.29);ctx.fill();
    var p=toScreen(th.x,th.y,th.z);
    drawSpr(th.kind==="molotov"?"itens-molotov":"itens-granada",p.x,p.y,null,38*ZOOM,
      {rot:th.rot,anchor:0.5});
  });
  particles.forEach(function(pt){
    var p=toScreen(pt.x,pt.y,pt.z||0);
    if(p.x<-40||p.x>W+40||p.y<-40||p.y>H+40)return;
    ctx.globalAlpha=clamp(pt.life/pt.maxLife,0,1)*(pt.smoke?0.5:1);
    ctx.fillStyle=pt.color;
    if(pt.leaf){
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(pt.rot||0);
      ctx.fillRect(-pt.size*ZOOM/2,-pt.size*ZOOM/4,pt.size*ZOOM,pt.size*ZOOM/2);
      ctx.restore();
    }else if(pt.smoke){
      ctx.beginPath();ctx.arc(p.x,p.y,pt.size*ZOOM*(1.6-pt.life/pt.maxLife),0,6.29);ctx.fill();
    }else ctx.fillRect(p.x-pt.size*ZOOM/2,p.y-pt.size*ZOOM/2,pt.size*ZOOM,pt.size*ZOOM);
  });
  ctx.globalAlpha=1;
  floaters.forEach(function(fl){
    var p=toScreen(fl.x,fl.y,54+fl.rise);
    ctx.globalAlpha=clamp(fl.life,0,1);
    ctx.fillStyle=fl.color;ctx.font="800 "+Math.round(16*ZOOM)+"px 'Chakra Petch',sans-serif";
    ctx.textAlign="center";ctx.strokeStyle="rgba(0,0,0,0.7)";ctx.lineWidth=3;
    ctx.strokeText(fl.text,p.x,p.y);ctx.fillText(fl.text,p.x,p.y);
  });
  ctx.globalAlpha=1;
  ctx.restore();
  drawLighting(now);
  drawWeather(now);
  if(state==="playing"&&!isTouch&&!buildMode.on){
    ctx.strokeStyle="rgba(255,217,143,0.9)";ctx.lineWidth=1.8;
    ctx.beginPath();ctx.arc(mouse.x,mouse.y,10,0,6.29);ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(mouse.x-15,mouse.y);ctx.lineTo(mouse.x-5,mouse.y);
    ctx.moveTo(mouse.x+5,mouse.y);ctx.lineTo(mouse.x+15,mouse.y);
    ctx.moveTo(mouse.x,mouse.y-15);ctx.lineTo(mouse.x,mouse.y-5);
    ctx.moveTo(mouse.x,mouse.y+5);ctx.lineTo(mouse.x,mouse.y+15);ctx.stroke();
  }
  if(player.hurtT>0.03){
    var hg=ctx.createRadialGradient(W/2,H/2,H*0.32,W/2,H/2,H*0.75);
    hg.addColorStop(0,"rgba(180,30,20,0)");hg.addColorStop(1,"rgba(180,30,20,"+(clamp(player.hurtT/0.26,0,1)*0.34)+")");
    ctx.fillStyle=hg;ctx.fillRect(0,0,W,H);
  }
  if(player.poisonT>0){
    ctx.fillStyle="rgba(90,180,50,0.1)";ctx.fillRect(0,0,W,H);
  }
}
var _lightCand=[],_lightCandN=0;
/* Luz pontual: sprite radial em cache (antes: gradiente novo por luz
   por quadro). destination-out usa o alfa do sprite. */
var _cutSpr=null;
function cutSpr(){
  if(_cutSpr)return _cutSpr;
  var c=document.createElement("canvas");c.width=c.height=128;
  var g=c.getContext("2d");
  var gr=g.createRadialGradient(64,64,0,64,64,64);
  gr.addColorStop(0,"rgba(0,0,0,1)");gr.addColorStop(0.55,"rgba(0,0,0,0.55)");
  gr.addColorStop(1,"rgba(0,0,0,0)");
  g.fillStyle=gr;g.fillRect(0,0,128,128);
  _cutSpr=c;return c;
}
function cutLight(x,y,r,alpha){
  lctx.globalAlpha=clamp(alpha,0,1);
  lctx.drawImage(cutSpr(),x-r,y-r,r*2,r*2);
  lctx.globalAlpha=1;
}
/* Cone da lanterna pre-renderizado com queda angular E radial: era um
   setor preenchido com borda dura — o triangulo amarelo gigante do
   video. Agora a borda derrete no escuro. */
var _coneSpr=null;
function coneSpr(){
  if(_coneSpr)return _coneSpr;
  var W2=256,H2=256,c=document.createElement("canvas");
  c.width=W2;c.height=H2;
  var g=c.getContext("2d"),img=g.createImageData(W2,H2),d=img.data;
  var half=0.42; /* meia-abertura de referencia da textura */
  for(var y=0;y<H2;y++)for(var x=0;x<W2;x++){
    var dx=x/W2,dy=(y-H2/2)/(H2/2); /* dx: 0..1 ao longo, dy: -1..1 */
    var ang=Math.atan2(dy*half,Math.max(dx,0.001));
    var angK=1-smooth(half*0.25,half,Math.abs(ang));
    var radK=1-smooth(0.15,1,dx);
    var nearK=smooth(0,0.06,dx);
    var a=angK*angK*radK*nearK;
    var i=(y*W2+x)*4;
    d[i]=0;d[i+1]=0;d[i+2]=0;d[i+3]=Math.round(255*clamp(a,0,1));
  }
  g.putImageData(img,0,0);
  _coneSpr=c;return c;
}
function cutCone(x,y,dir,len,halfAngle,alpha){
  var a=Math.atan2(dir.y,dir.x);
  var hgt=len*Math.tan(halfAngle)*2*1.35;
  lctx.save();
  lctx.translate(x,y);lctx.rotate(a);
  lctx.globalAlpha=clamp(alpha,0,1);
  lctx.drawImage(coneSpr(),0,-hgt/2,len,hgt);
  lctx.restore();lctx.globalAlpha=1;
  cutLight(x+dir.x*len*0.66,y+dir.y*len*0.66,len*0.30,alpha*0.4);
}
function drawLighting(now){
  var dark=darkness(),t=cyclePhase();
  /* ===== Motor Estrada 2: luz calculada no shader (WebGL2) ===== */
  if(GL.ok){
    var tintC=[1,0.72,0.42],tintA=0;
    if(t<70){tintC=[1,0.45,0.2];tintA=0.14*(1-t/70);}
    else if(t>295&&t<380){tintC=[1,0.59,0.31];tintA=0.13*Math.sin((t-295)/85*Math.PI);}
    else if(dark<0.2){tintC=[1,0.96,0.78];tintA=0.07;}
    var alphaGL=0.04+0.60*dark;
    if(weather.kind==="neblina")alphaGL+=0.06*weather.intensity;
    glBegin();
    var ppG=toScreen(player.x,player.y,30);
    glLight(ppG.x,ppG.y,(insideAny()?92:122)*ZOOM,0.5,0.10);
    if(player.flashlight&&!player.riding){
      var sdG=screenDirFromWorld(Math.cos(player.aim),Math.sin(player.aim));
      var lenG=(player.lanternUp?500:370)*ZOOM;
      glCone(ppG.x,ppG.y,Math.atan2(sdG.y,sdG.x),lenG,
             player.lanternUp?0.42:0.34,0.82);
      glLight(ppG.x+sdG.x*lenG*0.72,ppG.y+sdG.y*lenG*0.72,lenG*0.34,0.5,0.35);
    }
    if(player.riding){
      var vehG=player.vehicle==="car"?car:moto;
      var mdG=screenDirFromWorld(Math.cos(vehG.face),Math.sin(vehG.face));
      var mpG=toScreen(vehG.x,vehG.y,26);
      glCone(mpG.x,mpG.y,Math.atan2(mdG.y,mdG.x),
             (player.vehicle==="car"?640:540)*ZOOM,
             player.vehicle==="car"?0.42:0.34,0.98);
      glLight(mpG.x,mpG.y,(player.vehicle==="car"?165:125)*ZOOM,0.55,0.15);
      if(player.vehicle==="car"){
        var perpG={x:-mdG.y,y:mdG.x};
        glLight(mpG.x+mdG.x*70*ZOOM+perpG.x*34*ZOOM,
                mpG.y+mdG.y*70*ZOOM+perpG.y*34*ZOOM,120*ZOOM,0.7,0.3);
        glLight(mpG.x+mdG.x*70*ZOOM-perpG.x*34*ZOOM,
                mpG.y+mdG.y*70*ZOOM-perpG.y*34*ZOOM,120*ZOOM,0.7,0.3);
      }
    }
    if(muzzleT>0){
      var msdG=screenDirFromWorld(Math.cos(player.aim),Math.sin(player.aim));
      glLight(ppG.x+msdG.x*40*ZOOM,ppG.y+msdG.y*40*ZOOM,
              (150+70*muzzleScale)*ZOOM,0.92,0.85);
    }
    /* luzes do cenario: as mais perto do centro da tela entram no shader */
    var cand=_lightCand;_lightCandN=0;
    function candPush(x,y,r,cut,warm){
      if(x<-r||x>W+r||y<-r||y>H+r)return;
      var o=cand[_lightCandN];
      if(!o){o={x:0,y:0,r:0,cut:0,warm:0,d:0};cand[_lightCandN]=o;}
      o.x=x;o.y=y;o.r=r;o.cut=cut;o.warm=warm;
      var dx=x-W/2,dy=y-H/2;o.d=dx*dx+dy*dy;_lightCandN++;
    }
    fires.forEach(function(f){
      var p=toScreen(f.x,f.y,30);
      candPush(p.x,p.y,(f.r*2.6+Math.sin(now*9+f.x)*18)*ZOOM,0.9,0.6);
    });
    structures.forEach(function(st){
      if(st.kind!=="campfire")return;
      var p=toScreen(st.x,st.y,40);
      candPush(p.x,p.y,(215+Math.sin(now*8.4+st.x)*22)*ZOOM,0.92,0.55);
    });
    var fpG=toScreen(2335,905,46);
    candPush(fpG.x,fpG.y,(190+Math.sin(now*9)*18)*ZOOM,0.88,0.5);
    lampList.forEach(function(o){
      var p=toScreen(o.x+28,o.y,100);
      candPush(p.x,p.y,175*ZOOM,0.24+0.55*dark,0.38);
    });
    windowLights.forEach(function(wpos){
      var p=toScreen(wpos[0],wpos[1],70);
      candPush(p.x,p.y,112*ZOOM,0.3+0.45*dark,0.42);
    });
    fuelItems.forEach(function(f){
      if(f.taken)return;
      var p=toScreen(f.x,f.y,20);
      candPush(p.x,p.y,82*ZOOM,0.6,0.25);
    });
    cand.length=_lightCandN;
    cand.sort(function(a,b){return a.d-b.d;});
    for(var li=0;li<_lightCandN&&GL.nL<28;li++){
      var L=cand[li];glLight(L.x,L.y,L.r,L.cut,L.warm);
    }
    glRender(alphaGL,tintC,tintA,q().warm?0.10*(0.25+0.75*dark):0,now);
    return;
  }
  /* fallback Canvas2D (sem WebGL2) */
  /* banhos de cor: entardecer, amanhecer, dia */
  if(t<70) {ctx.fillStyle="rgba(255,116,52,"+(0.14*(1-t/70))+")";ctx.fillRect(0,0,W,H);}
  if(t>295&&t<380){ctx.fillStyle="rgba(255,150,80,"+(0.13*Math.sin((t-295)/85*Math.PI))+")";ctx.fillRect(0,0,W,H);}
  if(dark<0.2){ctx.fillStyle="rgba(255,244,200,0.07)";ctx.fillRect(0,0,W,H);}
  var alpha=0.04+0.60*dark;
  if(weather.kind==="neblina")alpha+=0.06*weather.intensity;
  lctx.setTransform(LS,0,0,LS,0,0);
  lctx.globalCompositeOperation="source-over";
  lctx.clearRect(0,0,W,H);
  lctx.fillStyle="rgba(9,13,36,"+alpha+")";lctx.fillRect(0,0,W,H);
  lctx.globalCompositeOperation="destination-out";
  var pp=toScreen(player.x,player.y,30);
  cutLight(pp.x,pp.y,(insideAny()?92:122)*ZOOM,0.5);
  if(player.flashlight&&!player.riding){
    var sd=screenDirFromWorld(Math.cos(player.aim),Math.sin(player.aim));
    cutCone(pp.x,pp.y,sd,(player.lanternUp?500:370)*ZOOM,player.lanternUp?0.42:0.34,0.82);
  }
  if(player.riding){
    var veh=player.vehicle==="car"?car:moto;
    var md=screenDirFromWorld(Math.cos(veh.face),Math.sin(veh.face));
    var mp=toScreen(veh.x,veh.y,26);
    cutCone(mp.x,mp.y,md,(player.vehicle==="car"?640:540)*ZOOM,player.vehicle==="car"?0.42:0.34,0.98);
    cutLight(mp.x,mp.y,(player.vehicle==="car"?165:125)*ZOOM,0.55);
    if(player.vehicle==="car"){
      var perp={x:-md.y,y:md.x};
      cutLight(mp.x+md.x*70*ZOOM+perp.x*34*ZOOM,mp.y+md.y*70*ZOOM+perp.y*34*ZOOM,120*ZOOM,0.7);
      cutLight(mp.x+md.x*70*ZOOM-perp.x*34*ZOOM,mp.y+md.y*70*ZOOM-perp.y*34*ZOOM,120*ZOOM,0.7);
    }
  }
  fires.forEach(function(f){
    var p=toScreen(f.x,f.y,30);
    if(p.x<-320||p.x>W+320||p.y<-320||p.y>H+320)return;
    cutLight(p.x,p.y,(f.r*2.6+Math.sin(now*9+f.x)*18)*ZOOM,0.9);
  });
  if(muzzleT>0){
    var msd=screenDirFromWorld(Math.cos(player.aim),Math.sin(player.aim));
    cutLight(pp.x+msd.x*40*ZOOM,pp.y+msd.y*40*ZOOM,(150+70*muzzleScale)*ZOOM,0.92);
  }
  lampList.forEach(function(o){
    var p=toScreen(o.x+28,o.y,100);
    if(p.x<-240||p.x>W+240||p.y<-240||p.y>H+240)return;
    cutLight(p.x,p.y,175*ZOOM,0.24+0.55*dark);
  });
  var fp=toScreen(2335,905,46);
  if(fp.x>-260&&fp.x<W+260&&fp.y>-260&&fp.y<H+260)
    cutLight(fp.x,fp.y,(190+Math.sin(now*9)*18)*ZOOM,0.88);
  structures.forEach(function(st){
    if(st.kind!=="campfire")return;
    var p=toScreen(st.x,st.y,40);
    if(p.x<-300||p.x>W+300||p.y<-300||p.y>H+300)return;
    cutLight(p.x,p.y,(215+Math.sin(now*8.4+st.x)*22)*ZOOM,0.92);
  });
  windowLights.forEach(function(wpos){
    var p=toScreen(wpos[0],wpos[1],70);
    if(p.x<-180||p.x>W+180||p.y<-180||p.y>H+180)return;
    cutLight(p.x,p.y,112*ZOOM,0.3+0.45*dark);
  });
  fuelItems.forEach(function(f){
    if(f.taken)return;
    var p=toScreen(f.x,f.y,20);
    if(p.x<-120||p.x>W+120||p.y<-120||p.y>H+120)return;
    cutLight(p.x,p.y,82*ZOOM,0.6);
  });
  ctx.drawImage(lightCanvas,0,0,W,H);
  /* calor volumétrico por cima (medio/alto; no baixo, so a luz cortada) */
  if(!q().warm)return;
  ctx.save();ctx.globalCompositeOperation="lighter";
  function warmGlow(x,y,r,a){
    if(x<-r||x>W+r||y<-r||y>H+r)return;
    drawGlow(x,y,r,"#ffa046",a); /* sprite em cache, sem gradiente novo */
  }
  if(player.flashlight&&!player.riding&&dark>0.12){
    var sd2=screenDirFromWorld(Math.cos(player.aim),Math.sin(player.aim));
    /* cone volumétrico com poeira */
    var a2=Math.atan2(sd2.y,sd2.x),len=360*ZOOM;
    ctx.save();ctx.translate(pp.x,pp.y);ctx.rotate(a2);
    ctx.globalAlpha=0.55*dark;
    /* mesma textura do cone, tingida de quente (cache) */
    if(!window._coneWarm){
      var wc=document.createElement("canvas");
      wc.width=coneSpr().width;wc.height=coneSpr().height;
      var wg=wc.getContext("2d");wg.drawImage(coneSpr(),0,0);
      wg.globalCompositeOperation="source-in";
      wg.fillStyle="rgba(255,178,92,0.30)";wg.fillRect(0,0,wc.width,wc.height);
      window._coneWarm=wc;
    }
    ctx.drawImage(window._coneWarm,0,-len*0.42,len,len*0.84);
    ctx.restore();ctx.globalAlpha=1;
    warmGlow(pp.x+sd2.x*170*ZOOM,pp.y+sd2.y*170*ZOOM,220*ZOOM,0.03+0.07*dark);
  }
  if(player.riding&&dark>0.12){
    var veh2=player.vehicle==="car"?car:moto;
    var md2=screenDirFromWorld(Math.cos(veh2.face),Math.sin(veh2.face));
    var mp2=toScreen(veh2.x,veh2.y,26);
    warmGlow(mp2.x+md2.x*220*ZOOM,mp2.y+md2.y*220*ZOOM,290*ZOOM,0.14*dark);
  }
  fires.forEach(function(f){
    var p=toScreen(f.x,f.y,36);
    warmGlow(p.x,p.y,f.r*2.3*ZOOM,0.2);
  });
  warmGlow(fp.x,fp.y,180*ZOOM,0.15);
  structures.forEach(function(st){
    if(st.kind!=="campfire")return;
    var p=toScreen(st.x,st.y,42);
    warmGlow(p.x,p.y,(200+Math.sin(now*8.4+st.x)*20)*ZOOM,0.17);
  });
  lampList.forEach(function(o){
    if(dark<0.25)return;
    var p=toScreen(o.x+28,o.y,100);
    warmGlow(p.x,p.y,120*ZOOM,0.1*dark);
  });
  ctx.restore();
}
function drawWeather(now){
  if(weather.kind==="chuva"&&weather.intensity>0.03){
    var n=Math.floor(q().rain*weather.intensity);
    ctx.strokeStyle="rgba(190,220,250,"+(0.42*weather.intensity)+")";
    ctx.lineWidth=1.3;ctx.beginPath();
    for(var i=0;i<n;i++){
      var rx=(hash(i,Math.floor(now*2.2))*1.15-0.07)*W;
      var ry=((hash(Math.floor(now*2.2),i)+now*1.35)%1.08-0.04)*H;
      ctx.moveTo(rx,ry);ctx.lineTo(rx-7,ry+26);
    }
    ctx.stroke();
    ctx.fillStyle="rgba(40,60,90,"+(0.13*weather.intensity)+")";
    ctx.fillRect(0,0,W,H);
  }
  if(weather.kind==="neblina"&&weather.intensity>0.03){
    var fogN=Math.floor(fogBlobs.length*q().fog);
    for(var fbi2=0;fbi2<fogN;fbi2++){var fb=fogBlobs[fbi2];
      var fx=fb.x+Math.sin(now*0.05+fb.r)*60+now*fb.s%400;
      var p=toScreen(fx%5600,fb.y,30);
      if(p.x<-500||p.x>W+500||p.y<-320||p.y>H+320)continue;
      var r=fb.r*ZOOM;
      var g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,r);
      g.addColorStop(0,"rgba(200,210,225,"+(0.16*weather.intensity)+")");
      g.addColorStop(1,"rgba(200,210,225,0)");
      ctx.fillStyle=g;ctx.beginPath();
      ctx.ellipse(p.x,p.y,r,r*0.42,0,0,6.29);ctx.fill();
    }
    ctx.fillStyle="rgba(190,200,215,"+(0.1*weather.intensity)+")";
    ctx.fillRect(0,0,W,H);
  }
}
/* minimapa com descoberta */
var mm=document.getElementById("minimap"),mmx=mm.getContext("2d");
function objectiveTarget(){
  var lucia=npcs&&npcs[2];
  if(lucia&&lucia.stage===1&&!npcQuestReady(lucia))return {x:lucia.tx,y:lucia.ty};
  var marta=npcs&&npcs[0];
  if(marta&&marta.stage===1&&!questItem.taken)return questItem;
  var hasFuelItem=fuelItems.some(function(f){return !f.taken;});
  if(player.hasFuel)return moto;
  if(!moto.hasFuel&&hasFuelItem){
    var best=null,bd=1e18;
    fuelItems.forEach(function(f){if(!f.taken){var d=dist(player.x,player.y,f.x,f.y);if(d<bd){bd=d;best=f;}}});
    return best;
  }
  if(player.riding)return player.vehicle==="car"?{x:3400,y:5460}:{x:532,y:5460};
  if(!moto.hasFuel)return moto;
  return moto;
}
var _mmBase=null;
function minimapBase(){
  if(_mmBase)return _mmBase;
  var N=224,cell=WORLD.w/N;
  var c=document.createElement("canvas");c.width=N;c.height=N;
  var g=c.getContext("2d");
  var COL={grass:"#4a5c30",cemetery:"#42522e",forest:"#2f4527",yard:"#556838",
    dirtGrass:"#4f5633",field:"#6b5433",asphalt:"#4a5462",lot:"#565e68",
    rural:"#5a544a",sidewalk:"#7a7d76",dirt:"#6b5138",path:"#705a3c",
    floor:"#7a5a3c",deck:"#7d5f3d",bridge:"#8a6a40",water:"#2e6a8a"};
  for(var gy=0;gy<N;gy++)for(var gx=0;gx<N;gx++){
    g.fillStyle=COL[tileKind(gx*cell+cell/2,gy*cell+cell/2)]||"#4a5c30";
    g.fillRect(gx,gy,1,1);
  }
  /* predios nos lugares reais */
  var S=N/WORLD.w;
  g.fillStyle="rgba(242,232,208,0.9)";
  ENTERABLES.forEach(function(b){g.fillRect(b.x*S,b.y*S,Math.max(2,b.w*S),Math.max(2,b.h*S));});
  if(typeof statics!=="undefined")statics.forEach(function(o){
    if(o.kind==="building")g.fillRect((o.x-o.w/2)*S,(o.y-o.h)*S,Math.max(2,o.w*S),Math.max(2,o.h*S));
    else if(o.kind==="chapel")g.fillRect((o.x-85)*S,(o.y-75)*S,170*S,150*S);
  });
  _mmBase=c;return c;
}
function drawMinimap(now){
  var S=276/5600;
  mmx.imageSmoothingEnabled=true;
  mmx.drawImage(minimapBase(),0,0,276,276);
  /* nevoa suave: escurece tudo e abre circulos nas zonas descobertas
     (antes eram retangulos duros sobrepostos — o minimapa em blocos) */
  /* nevoa em canvas separado, apagada com destination-out e borda
     suave (evenodd escurecia de novo onde os circulos se cruzam) */
  if(!drawMinimap._fog){
    drawMinimap._fog=document.createElement("canvas");
    drawMinimap._fog.width=276;drawMinimap._fog.height=276;
  }
  var fog=drawMinimap._fog,fg=fog.getContext("2d");
  fg.globalCompositeOperation="source-over";
  fg.clearRect(0,0,276,276);
  fg.fillStyle="rgba(8,10,16,0.46)";fg.fillRect(0,0,276,276);
  fg.globalCompositeOperation="destination-out";
  function fogHole(cx,cy,r){
    var gr=fg.createRadialGradient(cx,cy,r*0.55,cx,cy,r);
    gr.addColorStop(0,"rgba(0,0,0,1)");gr.addColorStop(1,"rgba(0,0,0,0)");
    fg.fillStyle=gr;fg.beginPath();fg.arc(cx,cy,r,0,6.29);fg.fill();
  }
  ZONES.forEach(function(zn){
    if(!discovered[zn.name])return;
    fogHole((zn.x+zn.w/2)*S,(zn.y+zn.h/2)*S,Math.max(zn.w,zn.h)*S*0.55);
  });
  fogHole(player.x*S,player.y*S,620*S);
  mmx.drawImage(fog,0,0);
  structures.forEach(function(st){
    mmx.fillStyle=st.kind==="campfire"?"#ffb454":"#c8a878";
    mmx.fillRect(st.x*S-2,st.y*S-2,4,4);
  });
  var target=objectiveTarget();
  if(target){
    var pulse=4+Math.sin(now*5)*2;
    mmx.fillStyle="#ffb454";mmx.beginPath();mmx.arc(target.x*S,target.y*S,pulse,0,6.29);mmx.fill();
    mmx.strokeStyle="rgba(255,180,84,0.7)";mmx.lineWidth=2;
    mmx.beginPath();mmx.arc(target.x*S,target.y*S,pulse+5,0,6.29);mmx.stroke();
  }
  mmx.fillStyle="#c8cfd4";mmx.fillRect(moto.x*S-3,moto.y*S-3,6,6);
  mmx.fillStyle="#4fa3c8";mmx.fillRect(car.x*S-4,car.y*S-3,8,6);
  npcs.forEach(function(n){
    mmx.fillStyle=n.stage<2?"#93c25e":"rgba(200,220,180,0.6)";
    mmx.beginPath();mmx.arc(n.x*S,n.y*S,3.6,0,6.29);mmx.fill();
  });
  if(bossRef&&bossRef.hp>0){
    mmx.fillStyle="#ff3a2a";mmx.beginPath();mmx.arc(bossRef.x*S,bossRef.y*S,6,0,6.29);mmx.fill();
    mmx.strokeStyle="#fff";mmx.lineWidth=1.6;mmx.stroke();
  }
  zombies.forEach(function(zn){
    if(zn.hp<=0||dist(zn.x,zn.y,player.x,player.y)>950)return;
    mmx.fillStyle=zn.brute?"#e0573f":"rgba(224,87,63,0.6)";
    mmx.beginPath();mmx.arc(zn.x*S,zn.y*S,zn.brute?4.5:2.4,0,6.29);mmx.fill();
  });
  mmx.fillStyle="#fff7e8";mmx.beginPath();mmx.arc(player.x*S,player.y*S,6.2,0,6.29);mmx.fill();
  mmx.strokeStyle="#b84a26";mmx.lineWidth=2;mmx.stroke();
  var sd=screenDirFromWorld(Math.cos(player.aim),Math.sin(player.aim));
  mmx.strokeStyle="#fff7e8";mmx.beginPath();
  mmx.moveTo(player.x*S,player.y*S);
  mmx.lineWidth=2.6;mmx.lineTo(player.x*S+sd.x*14,player.y*S+sd.y*14);mmx.stroke();
}
function zoneAt(x,y){
  var best=null,bestArea=1e18;
  ZONES.forEach(function(zn){
    if(x>=zn.x&&x<=zn.x+zn.w&&y>=zn.y&&y<=zn.y+zn.h){
      var area=zn.w*zn.h;
      if(area<bestArea){bestArea=area;best=zn;}
    }
  });
  return best;
}
function discoverZoneAt(x,y,silent){
  var zn=zoneAt(x,y);
  if(!zn)return;
  currentZone=zn.name;
  if(!discovered[zn.name]){
    discovered[zn.name]=true;
    if(!silent&&state==="playing"){
      toast("🗺️ Zona descoberta: "+zn.name+" ("+Object.keys(discovered).length+"/"+ZONES.length+")",3.6);
      sfxDiscover();checkMissions();
    }
  }
  var zl=document.getElementById("zoneLabel");
  if(zl)zl.textContent=currentZone;
}

/* ================= som (WebAudio, tudo sintetizado) ================= */
var AC=null,masterGain=null,soundOn=true,noiseBuf=null,engineNodes=null,rainGain=null,pianoT=4,cricketT=1;
function initAudio(){
  if(AC){if(AC.state==="suspended")AC.resume();return;}
  try{
    AC=new (window.AudioContext||window.webkitAudioContext)();
    masterGain=AC.createGain();masterGain.gain.value=soundOn?settings.volume:0;
    masterGain.connect(AC.destination);
    var len=AC.sampleRate*2;
    noiseBuf=AC.createBuffer(1,len,AC.sampleRate);
    var d=noiseBuf.getChannelData(0),last=0;
    for(var i=0;i<len;i++){var w=Math.random()*2-1;last=(last+0.03*w)/1.03;d[i]=last*3.2;}
    var wind=AC.createBufferSource();wind.buffer=noiseBuf;wind.loop=true;
    var wf=AC.createBiquadFilter();wf.type="lowpass";wf.frequency.value=420;
    var wg=AC.createGain();wg.gain.value=0.05;
    var lfo=AC.createOscillator();lfo.frequency.value=0.07;
    var lfoG=AC.createGain();lfoG.gain.value=0.028;
    lfo.connect(lfoG);lfoG.connect(wg.gain);
    wind.connect(wf);wf.connect(wg);wg.connect(masterGain);
    wind.start();lfo.start();
    /* chuva (ganho controlado pelo clima) */
    var rain=AC.createBufferSource();rain.buffer=noiseBuf;rain.loop=true;rain.playbackRate.value=1.7;
    var rf=AC.createBiquadFilter();rf.type="bandpass";rf.frequency.value=2600;rf.Q.value=0.4;
    rainGain=AC.createGain();rainGain.gain.value=0;
    rain.connect(rf);rf.connect(rainGain);rainGain.connect(masterGain);
    rain.start();
  }catch(e){AC=null;}
}
function tone(freq,dur,type,vol,slideTo,delay){
  if(!AC||!soundOn)return;
  var t=AC.currentTime+(delay||0);
  var o=AC.createOscillator(),g=AC.createGain();
  o.type=type||"sine";o.frequency.setValueAtTime(freq,t);
  if(slideTo)o.frequency.exponentialRampToValueAtTime(Math.max(20,slideTo),t+dur);
  g.gain.setValueAtTime(0,t);
  g.gain.linearRampToValueAtTime(vol,t+0.012);
  g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.connect(g);g.connect(masterGain);o.start(t);o.stop(t+dur+0.05);
}
function noiseHit(dur,filterFreq,vol,type,delay,sweepTo){
  if(!AC||!soundOn)return;
  var t=AC.currentTime+(delay||0);
  var src=AC.createBufferSource();src.buffer=noiseBuf;src.loop=true;
  src.playbackRate.value=rand(0.85,1.15);
  var f=AC.createBiquadFilter();f.type=type||"lowpass";
  f.frequency.setValueAtTime(filterFreq,t);
  if(sweepTo)f.frequency.exponentialRampToValueAtTime(sweepTo,t+dur);
  var g=AC.createGain();
  g.gain.setValueAtTime(vol,t);
  g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  src.connect(f);f.connect(g);g.connect(masterGain);
  src.start(t);src.stop(t+dur+0.05);
}
function sfxShoot(weapon){
  if(weapon==="shotgun"){noiseHit(0.34,1500,0.75,"lowpass");tone(82,0.3,"triangle",0.45,36);noiseHit(0.08,5000,0.25,"highpass");}
  else if(weapon==="rifle"){noiseHit(0.22,3800,0.6,"lowpass");tone(140,0.2,"triangle",0.35,44);
    noiseHit(0.5,900,0.12,"bandpass",0.09,300);}
  else if(weapon==="smg"){noiseHit(0.09,3600,0.34,"lowpass");tone(150,0.08,"triangle",0.2,60);}
  else if(weapon==="bow"){noiseHit(0.14,1200,0.14,"bandpass",0,3200);tone(300,0.12,"sine",0.07,140);}
  else{noiseHit(0.16,3200,0.5,"lowpass");tone(120,0.14,"triangle",0.32,42);noiseHit(0.05,6500,0.22,"highpass");}
}
function sfxDry(){tone(1400,0.05,"square",0.05,900);}
function sfxReload(){noiseHit(0.06,2400,0.14,"bandpass");noiseHit(0.06,1800,0.16,"bandpass",0.32);
  noiseHit(0.08,3000,0.2,"bandpass",0.78);}
function sfxMeleeSwing(){noiseHit(0.18,900,0.16,"bandpass",0,2600);}
function sfxMeleeHit(){noiseHit(0.14,500,0.4,"lowpass");tone(90,0.16,"sine",0.3,48);}
function sfxHurt(){tone(160,0.22,"sawtooth",0.14,80);noiseHit(0.12,700,0.2,"lowpass");}
function sfxZombieHit(){tone(rand(140,190),0.18,"sawtooth",0.1,70);}
function sfxZombieDie(){tone(150,0.7,"sawtooth",0.14,38);noiseHit(0.4,400,0.18,"lowpass");}
function sfxSpit(){noiseHit(0.22,900,0.2,"bandpass",0,2400);tone(500,0.2,"sine",0.08,180);}
function sfxAcidHit(){noiseHit(0.3,1600,0.22,"bandpass",0,500);}
function sfxGroan(vol,brute){
  if(!AC||!soundOn||vol<0.012)return;
  var t=AC.currentTime,base=brute?rand(52,64):rand(74,108);
  var o=AC.createOscillator(),g=AC.createGain(),f=AC.createBiquadFilter();
  o.type="sawtooth";
  o.frequency.setValueAtTime(base,t);
  o.frequency.linearRampToValueAtTime(base*rand(1.15,1.35),t+0.35);
  o.frequency.linearRampToValueAtTime(base*0.8,t+rand(0.8,1.3));
  var vib=AC.createOscillator();vib.frequency.value=rand(9,14);
  var vibG=AC.createGain();vibG.gain.value=base*0.16;
  vib.connect(vibG);vibG.connect(o.frequency);
  f.type="lowpass";f.frequency.value=brute?320:520;
  g.gain.setValueAtTime(0,t);
  g.gain.linearRampToValueAtTime(vol,t+0.18);
  g.gain.linearRampToValueAtTime(0.0001,t+1.25);
  o.connect(f);f.connect(g);g.connect(masterGain);
  o.start(t);vib.start(t);o.stop(t+1.35);vib.stop(t+1.35);
}
function sfxStep(run){noiseHit(0.07,run?900:650,run?0.11:0.06,"lowpass");}
function sfxPickup(){tone(660,0.12,"sine",0.12);tone(990,0.16,"sine",0.12,null,0.09);}
function sfxWeapon(){tone(523,0.14,"triangle",0.14);tone(784,0.16,"triangle",0.14,null,0.11);tone(1046,0.24,"triangle",0.14,null,0.22);}
function sfxDiscover(){tone(440,0.2,"triangle",0.1);tone(660,0.3,"triangle",0.1,null,0.14);}
function sfxEat(){noiseHit(0.12,800,0.16,"bandpass");noiseHit(0.12,700,0.14,"bandpass",0.22);
  noiseHit(0.14,600,0.12,"bandpass",0.44);}
function sfxDrink(){tone(420,0.3,"sine",0.08,240);tone(380,0.3,"sine",0.07,220,0.35);}
function sfxHeal(){tone(523,0.2,"sine",0.1);tone(784,0.3,"sine",0.1,null,0.14);}
function sfxExplosion(){noiseHit(0.9,900,0.85,"lowpass",0,60);tone(70,0.9,"sine",0.6,30);
  noiseHit(0.25,4000,0.3,"highpass");}
function sfxMotoStart(){for(var i=0;i<5;i++)tone(58+i*9,0.13,"sawtooth",0.16,44,i*0.16);
  tone(96,0.5,"sawtooth",0.18,72,0.85);}
function sfxBuild(){noiseHit(0.09,700,0.3,"lowpass");tone(110,0.12,"triangle",0.22,60);
  noiseHit(0.09,800,0.26,"lowpass",0.16);tone(120,0.12,"triangle",0.2,64,0.16);}
function sfxChop(){noiseHit(0.1,600,0.32,"lowpass");tone(95,0.1,"triangle",0.2,52);}
function sfxCraft(){noiseHit(0.07,2600,0.16,"bandpass");noiseHit(0.07,2000,0.16,"bandpass",0.14);
  tone(880,0.18,"sine",0.1,null,0.26);}
function sfxHorde(){tone(98,1.4,"sawtooth",0.16,73);tone(147,1.4,"sawtooth",0.1,110,0.05);
  for(var i=0;i<5;i++)setTimeout(function(){sfxGroan(0.13,false);},i*260);}
function sfxCricket(){
  if(!AC||!soundOn)return;
  for(var i=0;i<3;i++)tone(4300+rand(-150,150),0.05,"sine",0.016,null,i*0.09);
}
function sfxPiano(){
  var scale=[220,261.63,329.63,392,440,523.25,659.25];
  var n=scale[Math.floor(Math.random()*scale.length)];
  tone(n,2.6,"triangle",0.08);
  tone(n*2,1.8,"sine",0.026);
  if(Math.random()<0.45){
    var n2=scale[Math.floor(Math.random()*scale.length)]/2;
    tone(n2,3.2,"triangle",0.055,null,0.02);
  }
}
function engineUpdate(dt){
  if(rainGain&&AC)rainGain.gain.setTargetAtTime(
    soundOn&&weather.kind==="chuva"?0.11*weather.intensity:0,AC.currentTime,0.4);
  if(!AC)return;
  var want=player.riding&&soundOn&&(state==="playing");
  if(want&&!engineNodes){
    var o1=AC.createOscillator();o1.type="sawtooth";
    var o2=AC.createOscillator();o2.type="square";
    var f=AC.createBiquadFilter();f.type="lowpass";f.frequency.value=640;
    var g=AC.createGain();g.gain.value=0;
    o1.connect(f);o2.connect(f);f.connect(g);g.connect(masterGain);
    o1.start();o2.start();
    engineNodes={o1:o1,o2:o2,g:g,f:f};
  }
  if(engineNodes){
    var vehSnd=player.vehicle==="car"?car:moto;
    var sp=Math.abs(vehSnd.speed);
    var freq=(player.vehicle==="car"?44:52)+sp*(player.vehicle==="car"?0.11:0.16);
    engineNodes.o1.frequency.setTargetAtTime(freq,AC.currentTime,0.06);
    engineNodes.o2.frequency.setTargetAtTime(freq*0.5+2,AC.currentTime,0.06);
    engineNodes.f.frequency.setTargetAtTime(520+sp*1.6,AC.currentTime,0.1);
    engineNodes.g.gain.setTargetAtTime(want?0.075+sp*0.00012:0,AC.currentTime,0.09);
    if(!want&&engineNodes.g.gain.value<0.004){
      try{engineNodes.o1.stop();engineNodes.o2.stop();}catch(e){}
      engineNodes=null;
    }
  }
}

/* ================= entrada ================= */
var keys={},mouse={x:innerWidth/2,y:innerHeight/2,down:false},aiming=false;
var isTouch=false,modalOpen=false;
function markTouch(){if(!isTouch){isTouch=true;document.body.classList.add("touch");}}
if(window.matchMedia&&matchMedia("(pointer:coarse)").matches)markTouch();
window.addEventListener("touchstart",markTouch,{passive:true});
window.addEventListener("keydown",function(ev){
  var k=ev.key.toLowerCase();
  keys[k]=true;
  if(["arrowup","arrowdown","arrowleft","arrowright"," ","tab"].indexOf(k)>=0)ev.preventDefault();
  if(modalOpen){
    if(k==="escape"||k==="i"){closePrompt();closeInventory();closeCraft();closeDialogue();}
    return;
  }
  if(k==="escape"){
    if(buildMode.on&&state==="playing"){toggleBuild(false);return;}
    togglePause();return;
  }
  if(k==="p"){togglePause();return;}
  if(k==="m"){toggleSound();return;}
  if(k==="i"&&(state==="playing"||state==="paused")){openInventory();return;}
  if(state!=="playing")return;
  if(k>="1"&&k<="7")selectWeaponByIndex(parseInt(k,10)-1);
  else if(k==="e")doInteract();
  else if(k==="r")startReload();
  else if(k==="q"||k==="tab")cycleWeapon(1);
  else if(k==="v"||k===" ")quickMelee();
  else if(k==="f")toggleFlashlight();
  else if(k==="b")toggleBuild();
  else if(k==="t"&&buildMode.on)rotateBuild();
  else if((k==="c"||k==="control")&&!ev.repeat)toggleCrouch();
  else if(k==="g")throwItem("molotov");
  else if(k==="h")throwItem("grenade");
  else if(k==="j")placeTrap();
  else if(k==="n")honk();
  else if(k==="z")useItem("food");
  else if(k==="x")useItem("water");
  else if(k==="u")useItem("med");
});
window.addEventListener("keyup",function(ev){keys[ev.key.toLowerCase()]=false;});
window.addEventListener("blur",function(){ /* nada fica "pressionado" sozinho */
  keys={};mouse.down=false;aiming=false;
  [stickL,stickR].forEach(function(st){
    if(st){st.active=false;st.x=0;st.y=0;st.mag=0;st.id=null;}});
  document.querySelectorAll(".stick .nub").forEach(function(n){
    n.style.transform="translate(-50%,-50%)";});
});
canvas.addEventListener("mousemove",function(ev){
  mouse.x=ev.clientX;mouse.y=ev.clientY;
  mouse.aimHold=1.15; /* mover o mouse = mirar: levanta a arma */
});
canvas.addEventListener("mousedown",function(ev){
  initAudio();
  if(ev.button===0){
    if(buildMode.on&&state==="playing"){placeStructure();return;}
    mouse.down=true;
  }
  if(ev.button===2)aiming=true;
});
window.addEventListener("mouseup",function(ev){
  if(ev.button===0)mouse.down=false;
  if(ev.button===2)aiming=false;
});
canvas.addEventListener("contextmenu",function(ev){ev.preventDefault();});
canvas.addEventListener("wheel",function(ev){
  if(state!=="playing")return;
  ev.preventDefault();
  if(buildMode.on){
    var pieces=Object.keys(BUILD_DEFS);
    var idx=pieces.indexOf(buildMode.piece);
    idx=(idx+(ev.deltaY>0?1:-1)+pieces.length)%pieces.length;
    selectPiece(pieces[idx]);
  }else cycleWeapon(ev.deltaY>0?1:-1);
},{passive:false});
function makeStick(id){
  var el=document.getElementById(id),nub=el.querySelector(".nub");
  var stick={x:0,y:0,mag:0,active:false,id:null};
  function setFromEvent(ev){
    var r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
    var dx=ev.clientX-cx,dy=ev.clientY-cy,d=Math.sqrt(dx*dx+dy*dy),
        max=Math.max(26,r.width*0.34);
    if(d>max){dx*=max/d;dy*=max/d;d=max;}
    stick.x=dx/max;stick.y=dy/max;stick.mag=d/max;
    nub.style.transform="translate(calc(-50% + "+dx+"px),calc(-50% + "+dy+"px))";
  }
  el.addEventListener("pointerdown",function(ev){
    markTouch();initAudio();stick.active=true;stick.id=ev.pointerId;
    el.setPointerCapture(ev.pointerId);setFromEvent(ev);ev.preventDefault();
  });
  el.addEventListener("pointermove",function(ev){
    if(stick.active&&ev.pointerId===stick.id)setFromEvent(ev);
  });
  function end(ev){
    if(ev.pointerId!==stick.id)return;
    stick.active=false;stick.x=0;stick.y=0;stick.mag=0;
    nub.style.transform="translate(-50%,-50%)";
  }
  el.addEventListener("pointerup",end);
  el.addEventListener("pointercancel",end);
  el.addEventListener("lostpointercapture",end);
  return stick;
}
var stickL=makeStick("stickL"),stickR=makeStick("stickR");

/* ================= interface ================= */
var $=function(id){return document.getElementById(id)};
var toastT=0;
function cleanMsg(msg){
  return String(msg).replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu,"")
    .replace(/\s+·\s+·\s+/g," · ").replace(/\s{2,}/g," ")
    .replace(/\s+([.,!…:;])/g,"$1").trim();
}
function toast(msg,secs){
  var t=$("toast");t.textContent=cleanMsg(msg);t.style.opacity=1;toastT=secs||3.2;
}
/* missao: aparece, fica 5 segundos e recolhe; toque no painel reabre */
var objSig=null,objTimer=0;
function showObjective(){
  var o=$("objective");if(!o)return;
  o.classList.remove("objHidden");
  clearTimeout(objTimer);
  objTimer=setTimeout(function(){o.classList.add("objHidden");},5000);
}
function hideObjective(){
  clearTimeout(objTimer);
  var o=$("objective");if(o)o.classList.add("objHidden");
}
var MISSIONS=[
  {text:"Descubra 4 zonas do mapa",check:function(){return Object.keys(discovered).length>=4;},
   reward:function(){player.res.wood+=8;return "+8 madeira 🪵";}},
  {text:"Ache uma arma nova (mercadinho, delegacia, oficina, cabana ou celeiro)",
   check:function(){return Object.keys(player.owned).length>=3;},
   reward:function(){player.ammo.leve+=24;return "+24 munição leve 🔫";}},
  {text:"Construa uma fogueira e 3 peças de defesa (tecla B)",
   check:function(){return structures.some(function(s){return s.kind==="campfire";})&&stats.built>=4;},
   reward:function(){player.items.med+=1;return "+1 curativo 🩹";}},
  {text:"Abata 25 zumbis",check:function(){return stats.kills>=25;},
   reward:function(){player.res.metal+=6;return "+6 metal 🔩";}},
  {text:"Sobreviva a uma noite inteira (a horda vem ao anoitecer)",
   check:function(){return stats.nights>=1;},
   reward:function(){player.items.food+=2;player.items.water+=2;return "+2 comida e +2 água";}},
  {text:"Descubra 10 zonas do mapa",check:function(){return Object.keys(discovered).length>=10;},
   reward:function(){player.ammo.rifle+=8;player.ammo.cartucho+=8;return "+8 rifle e +8 cartuchos";}},
  {text:"Monte uma base completa: baú, bancada e portão",
   check:function(){
     var has={};structures.forEach(function(s){has[s.kind]=true;});
     return has.chest&&has.workbench&&has.gate;
   },
   reward:function(){player.res.wood+=12;player.res.metal+=6;return "+12 madeira e +6 metal";}}
];
function updateObjective(){
  var main;
  if(npcs&&npcs[2].stage===1&&!npcQuestReady(npcs[2]))
    main="Escolte a Dra. Lúcia até a porta da delegacia";
  else if(npcs&&npcs[0].stage===1&&!questItem.taken)
    main="Busque a mochila da Marta a nordeste da cabana";
  else if(player.riding&&player.vehicle==="car")main="Fuja para o sul, cruzando a ponte da avenida";
  else if(player.riding)main="Fuja para o sul, cruzando a ponte da estrada rural";
  else if(moto.hasFuel)main="Monte na moto na estrada rural e fuja para o sul";
  else if(player.hasFuel)main="Leve o combustível até a moto (estrada rural, a sudoeste)";
  else main="Explore livremente — combustível na casa ou no posto, moto na estrada rural";
  $("objectiveText").textContent=main;
  var ci=clockInfo();
  $("objectiveKicker").textContent="Dia "+dayNumber()+" · "+ci.time+" · "+currentZone+
    (bossRef&&bossRef.hp>0?" · O DEVORADOR ESTÁ AQUI":"");
  $("missionText").textContent=missionIdx<MISSIONS.length?
    "Missão opcional: "+MISSIONS[missionIdx].text:"Todas as missões opcionais concluídas!";
  var sig=main+"|"+missionIdx+"|"+currentZone+"|"+(bossRef&&bossRef.hp>0?1:0);
  if(sig!==objSig){objSig=sig;if(state==="playing")showObjective();}
}
function checkMissions(){
  if(missionIdx>=MISSIONS.length)return;
  var m=MISSIONS[missionIdx];
  if(m.check()){
    var reward=m.reward();
    missionIdx++;
    toast("⭐ Missão concluída! Recompensa: "+reward,4.2);
    sfxWeapon();
    updateObjective();updateHUD();
  }
}
function fmtTime(s){var m=Math.floor(s/60),ss=Math.floor(s%60);return m+":"+(ss<10?"0":"")+ss;}
function setHTML(el,html){if(el&&el._h!==html){el._h=html;el.innerHTML=html;}}
var _hudCache={};
function hudBar(id,val){
  var v=Math.round(clamp(val,0,100)*2)/2;
  if(_hudCache[id]!==v){_hudCache[id]=v;$(id).style.width=v+"%";}
}
function hudText(id,val){
  if(_hudCache[id]!==val){_hudCache[id]=val;$(id).textContent=val;}
}
function updateHUD(){
  hudBar("fillHp",player.hp);hudBar("fillFood",player.food);
  hudBar("fillWater",player.water);hudBar("fillStam",player.stam);
  var lowHp=player.hp<30,lowFood=player.food<22,lowWater=player.water<22;
  if(_hudCache.lowHp!==lowHp){_hudCache.lowHp=lowHp;$("barHp").classList.toggle("low",lowHp);}
  if(_hudCache.lowFood!==lowFood){_hudCache.lowFood=lowFood;$("barFood").classList.toggle("low",lowFood);}
  if(_hudCache.lowWater!==lowWater){_hudCache.lowWater=lowWater;$("barWater").classList.toggle("low",lowWater);}
  var w=WEAPONS[player.weapon],wname;
  if(w.kind==="melee"){
    setHTML($("ammo"),"∞");
    wname=sprIcon(w.spr)+w.name+(isTouch?"":" · silencioso · Q troca");
  }else{
    setHTML($("ammo"),player.mags[player.weapon]+" <small>/ "+player.ammo[w.ammo]+
      (player.reloadT>0?" · recarregando…":"")+"</small>");
    wname=sprIcon(w.spr)+w.name+(isTouch?"":" · "+AMMO_NAMES[w.ammo]+" · Q troca");
  }
  if(player.riding)wname=sprIcon(player.vehicle==="car"?"objetos-carro":"objetos-moto")+
    (player.vehicle==="car"?"Carro · tanque "+Math.round(car.fuel)+"% · N buzina"
                          :"Moto · acelere para o sul");
  if(player.crouch&&!player.riding)wname+=" · agachado";
  setHTML($("weaponName"),wname);
  updateBossBar();
  var dw=$("detectWrap");
  if(dw){
    var detOn=detectLevel>0.04&&state==="playing"&&!player.riding;
    if(_hudCache.detOn!==detOn){_hudCache.detOn=detOn;dw.classList.toggle("on",detOn);}
    if(detOn){
      var detW=Math.round(clamp(detectLevel,0,1)*100);
      if(_hudCache.detW!==detW){_hudCache.detW=detW;$("detectFill").style.width=detW+"%";}
      var detAlert=detectLevel>0.72;
      if(_hudCache.detAlert!==detAlert){_hudCache.detAlert=detAlert;
        $("detectEye").classList.toggle("alert",detAlert);}
    }
  }
  function resChip(spr,n){return "<span class='res'>"+sprIcon(spr)+"<b>"+n+"</b></span>";}
  setHTML($("resources"),
    resChip("itens-madeira",player.res.wood)+
    resChip("itens-metal",player.res.metal)+
    resChip("itens-pano",player.res.cloth)+
    resChip("itens-galao",player.res.gas)+
    (player.items.molotov?resChip("itens-molotov",player.items.molotov):"")+
    (player.items.grenade?resChip("itens-granada",player.items.grenade):""));
  hudText("nFood",player.items.food);
  hudText("nWater",player.items.water);
  hudText("nMed",player.items.med);
  var disF=player.items.food<=0,disW=player.items.water<=0,disM=player.items.med<=0;
  if(_hudCache.disF!==disF){_hudCache.disF=disF;$("itemFood").disabled=disF;}
  if(_hudCache.disW!==disW){_hudCache.disW=disW;$("itemWater").disabled=disW;}
  if(_hudCache.disM!==disM){_hudCache.disM=disM;$("itemMed").disabled=disM;}
  hudText("clock",clockInfo().text+
    (weather.kind==="chuva"?" · 🌧️ chuva":weather.kind==="neblina"?" · 🌫️ neblina":""));
  refreshBuildBar();
}
var warned={};
function startGame(continueSave){
  if(!spritesAllReady){toast("🎨 Carregando a arte… só um instante.",2);return;}
  PERF.fps=0;PERF.fpsAvg=0;PERF.workMs=0;_fpsAcc=0;_fpsN=0;
  PERF._lowT=0;PERF._qCool=5; /* folga p/ montar os blocos do chao */
  initAudio();
  var loaded=false;
  if(continueSave)loaded=loadGame();
  if(!loaded){escaped=false;clearSave();resetGame();}
  else escaped=escaped||false;
  state="playing";modalOpen=false;warned={};
  $("menu").classList.add("hidden");$("end").classList.add("hidden");
  $("pause").classList.add("hidden");$("promptModal").classList.add("hidden");
  $("invModal").classList.add("hidden");$("craftModal").classList.add("hidden");$("dialogueModal").classList.add("hidden");
  $("hud").classList.add("on");document.body.classList.add("playing");
  $("buildBar").classList.remove("on");
  toast(loaded?"💾 Progresso carregado — Dia "+dayNumber()+" em "+currentZone+". Boa sorte!":
    isTouch?"Esquerdo move · direito mira e atira":
    "WASD move · mouse mira · 1–7 armas · C agacha · B constrói · I inventário",3.2);
  saveGame(true);
  objSig=null;setTouchMore(false);
  updateHUD();updateObjective();showObjective();
}
function togglePause(){
  if(state==="playing"){
    state="paused";
    $("pauseText").textContent="Zona atual: "+currentZone+" · "+clockInfo().text+
      " · "+stats.kills+" zumbis abatidos · "+Object.keys(discovered).length+"/"+ZONES.length+" zonas descobertas.";
    $("pause").classList.remove("hidden");
    saveGame(false);
  }
  else if(state==="paused"){state="playing";$("pause").classList.add("hidden");}
}
function toggleSound(){
  soundOn=!soundOn;
  $("btnSound").classList.toggle("muted",!soundOn);
  if(masterGain)masterGain.gain.value=soundOn?settings.volume:0;
  if(soundOn)initAudio();
}
var escaped=false;
function endGame(won){
  if(won&&escaped)return;
  state=won?"won":"dead";
  if(!won&&player.deadT<=0){ /* Etapa 5: cai no chao antes da tela final */
    player.deadT=0.001;player.moving=false;
    player.deadDir=player._flip?1:-1;shake=Math.max(shake,4);
  }
  if(won)escaped=true;
  document.body.classList.remove("playing");
  $("hud").classList.remove("on");
  toggleBuild(false);
  $("endKicker").textContent=won?"Você escapou":"A cidade venceu";
  $("endTitle").innerHTML=won?"VOCÊ <span class='red'>FUGIU!</span>":"VOCÊ MORREU";
  $("endText").textContent=won?
    "O farol corta a estrada depois da ponte e a cidade fica para trás. Você pode encerrar por aqui — ou voltar e continuar explorando o mundo aberto, fortalecendo sua base.":
    "A lanterna rola pelo chão e apaga. No escuro, passos arrastados se aproximam de todos os lados… Você sobreviveu "+dayNumber()+" dia(s) nesta cidade.";
  $("stTime").textContent=fmtTime(stats.time);
  $("stKills").textContent=stats.kills;
  $("stAcc").textContent=stats.shots?Math.min(100,Math.round(stats.hits/stats.shots*100))+"%":"—";
  $("stLoot").textContent=stats.loot;
  $("stZones").textContent=Object.keys(discovered).length+"/"+ZONES.length;
  $("stBuilt").textContent=stats.built;
  var rec=updateRecord();
  $("stDays").textContent=dayNumber();
  $("stDist").textContent=Math.round(stats.distance);
  $("stItems").textContent=stats.items;
  $("stRecord").textContent=rec.days+" dia(s)";
  if(won)saveGame(true);else clearSave();
  $("btnContinue").style.display=won?"":"none";
  setTimeout(function(){$("end").classList.remove("hidden");},won?500:1100);
}
function continueExploring(){
  state="playing";
  $("end").classList.add("hidden");
  $("hud").classList.add("on");
  document.body.classList.add("playing");
  toast("🌎 De volta ao mundo aberto. A cidade é sua para explorar — e defender.",4);
}
function openPrompt(){modalOpen=true;$("pause").classList.add("hidden");$("promptModal").classList.remove("hidden");}
function closePrompt(){modalOpen=false;$("promptModal").classList.add("hidden");if(state==="paused")$("pause").classList.remove("hidden");}
$("btnStart").addEventListener("click",function(){startGame(false);});
$("btnContinueSave").addEventListener("click",function(){startGame(true);});
$("btnAgain").addEventListener("click",function(){escaped=false;startGame(false);});
$("btnContinue").addEventListener("click",continueExploring);
$("btnRestartPause").addEventListener("click",function(){escaped=false;startGame(false);});
$("btnSaveNow").addEventListener("click",function(){
  initAudio();
  if(saveGame(false))toast("💾 Progresso salvo — Dia "+dayNumber()+" em "+currentZone+".",3);
});
$("btnInvPause").addEventListener("click",function(){initAudio();openInventory();});
$("btnCloseInv").addEventListener("click",closeInventory);
$("btnCloseCraft").addEventListener("click",closeCraft);
$("btnCloseDialogue").addEventListener("click",closeDialogue);
$("btnDialogueAction").addEventListener("click",dialogueAction);
["selQuality","selQuality2"].forEach(function(id){
  $(id).addEventListener("change",function(){
    settings.quality=this.value;settings.v2=true;persistSettings();applySettings();
    if(typeof PERF!=="undefined"){PERF._lowT=0;PERF._qCool=6;PERF.fpsAvg=0;}
    toast(settings.quality==="baixo"?"🎨 Gráficos baixos: mais leve e rápido.":
      settings.quality==="medio"?"🎨 Gráficos médios: equilíbrio entre nitidez e FPS.":
      "🎨 Gráficos altos: todos os efeitos ligados.",2.6);
  });
});
["rngVolume","rngVolume2"].forEach(function(id){
  $(id).addEventListener("input",function(){
    settings.volume=parseInt(this.value,10)/100;
    persistSettings();applySettings();initAudio();
  });
});
$("btnResume").addEventListener("click",togglePause);
$("btnPause").addEventListener("click",function(){initAudio();togglePause();});
$("btnSound").addEventListener("click",toggleSound);
$("btnPrompt").addEventListener("click",openPrompt);
$("btnPromptMenu").addEventListener("click",openPrompt);
$("btnPromptEnd").addEventListener("click",openPrompt);
$("btnPromptPause").addEventListener("click",openPrompt);
$("btnClosePrompt").addEventListener("click",closePrompt);
$("tabPrompt").addEventListener("click",function(){
  $("tabPrompt").classList.add("active");$("tabAnalysis").classList.remove("active");
  $("promptText").style.display="block";$("analysis").style.display="none";
  $("btnCopy").style.display="";
});
$("tabAnalysis").addEventListener("click",function(){
  $("tabAnalysis").classList.add("active");$("tabPrompt").classList.remove("active");
  $("promptText").style.display="none";$("analysis").style.display="block";
  $("btnCopy").style.display="none";
});
$("btnCopy").addEventListener("click",function(){
  var btn=this,txt=$("promptText").value;
  function done(){btn.textContent="✓ Prompt copiado!";setTimeout(function(){btn.textContent="Copiar prompt";},2200);}
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(txt).then(done,function(){fallback();});
  }else fallback();
  function fallback(){
    var ta=$("promptText");ta.focus();ta.select();
    try{document.execCommand("copy");done();}
    catch(e){btn.textContent="Selecione o texto e copie";setTimeout(function(){btn.textContent="Copiar prompt";},2600);}
  }
});
$("itemFood").addEventListener("click",function(){useItem("food");});
$("itemWater").addEventListener("click",function(){useItem("water");});
$("itemMed").addEventListener("click",function(){useItem("med");});
$("objective").addEventListener("click",function(){
  if($("objective").classList.contains("objHidden"))showObjective();else hideObjective();
});
$("tInteract").addEventListener("click",function(){initAudio();if(state==="playing")doInteract();});
$("tWeapon").addEventListener("click",function(){initAudio();if(state==="playing")cycleWeapon(1);});
$("tBuild").addEventListener("click",function(){initAudio();if(state==="playing")toggleBuild();});
$("tReload").addEventListener("click",function(){initAudio();if(state==="playing")startReload();});
$("tLight").addEventListener("click",function(){initAudio();if(state==="playing")toggleFlashlight();});
$("tCrouch").addEventListener("click",function(){initAudio();toggleCrouch();});
$("tThrow").addEventListener("click",function(){
  initAudio();
  if(state!=="playing")return;
  throwItem(player.items.molotov>0?"molotov":"grenade");
});
$("tInv").addEventListener("click",function(){initAudio();openInventory();});
$("tHorn").addEventListener("click",function(){initAudio();honk();});
function setTouchMore(open){
  $("touchMore").classList.toggle("on",open);
  $("tMenu").classList.toggle("hot",open||!!(player&&player.crouch));
  $("tMenu").setAttribute("aria-expanded",open?"true":"false");
}
$("tMenu").addEventListener("click",function(){
  initAudio();setTouchMore(!$("touchMore").classList.contains("on"));
});
["tBuild","tCrouch","tThrow","tInv","tHorn"].forEach(function(id){
  $(id).addEventListener("click",function(){setTouchMore(false);});
});
window.addEventListener("beforeunload",function(){
  if(state==="playing"||state==="paused")saveGame(true);
});
document.addEventListener("visibilitychange",function(){
  if(document.hidden&&(state==="playing"||state==="paused"))saveGame(true);
});
/* barra de construção (gerada) */
var buildBtns={};
(function buildBuildBar(){
  var bar=$("buildBar");
  Object.keys(BUILD_DEFS).forEach(function(kind){
    var def=BUILD_DEFS[kind];
    var btn=document.createElement("button");
    btn.className="buildBtn";btn.type="button";
    btn.innerHTML="<span class='ic'><img src='"+spriteSrc(def.spr)+"' alt=''></span>"+({barricade:"Barric."}[kind]||def.name)+
      "<span class='cost'>"+sprIcon("itens-madeira")+def.wood+
      (def.metal?" "+sprIcon("itens-metal")+def.metal:"")+"</span>";
    btn.addEventListener("click",function(){initAudio();selectPiece(kind);});
    bar.appendChild(btn);buildBtns[kind]=btn;
  });
  var rot=document.createElement("button");
  rot.className="buildBtn action";rot.type="button";
  rot.innerHTML="<span class='ic'>↻</span>Girar<span class='cost'>"+(isTouch?"girar":"tecla T")+"</span>";
  rot.addEventListener("click",function(){rotateBuild();});
  bar.appendChild(rot);
  var place=document.createElement("button");
  place.className="buildBtn action";place.type="button";place.id="btnPlace";
  place.innerHTML="<span class='ic'>✓</span>Construir<span class='cost'>"+(isTouch?"erguer":"clique")+"</span>";
  place.addEventListener("click",function(){initAudio();placeStructure();});
  bar.appendChild(place);
  var close=document.createElement("button");
  close.className="buildBtn action";close.type="button";
  close.innerHTML="<span class='ic'>✕</span>Fechar<span class='cost'>"+(isTouch?"sair":"tecla B")+"</span>";
  close.addEventListener("click",function(){toggleBuild(false);});
  bar.appendChild(close);
})();
function refreshBuildBar(){
  if(!buildMode||!buildMode.on)return;
  Object.keys(BUILD_DEFS).forEach(function(kind){
    var def=BUILD_DEFS[kind],btn=buildBtns[kind];
    if(!btn)return;
    btn.classList.toggle("sel",buildMode.piece===kind);
    btn.disabled=player.res.wood<def.wood||player.res.metal<def.metal;
  });
}
function selectPiece(kind){
  buildMode.piece=kind;refreshBuildBar();
  var def=BUILD_DEFS[kind];
  toast(def.icon+" "+def.name+" — custo 🪵"+def.wood+(def.metal?" 🔩"+def.metal:"")+
    (isTouch?". Mire com o joystick direito e toque em ✓ Construir":". Clique para construir, T gira, rodinha troca a peça"),2.6);
}
function rotateBuild(){buildMode.rot=buildMode.rot?0:1;}
function toggleBuild(force){
  if(state!=="playing"&&force!==false)return;
  buildMode.on=force!==undefined?force:!buildMode.on;
  $("buildBar").classList.toggle("on",buildMode.on);
  document.body.classList.toggle("building",buildMode.on);
  if(buildMode.on){
    mouse.down=false;
    toast("🔨 Modo construir: escolha a peça"+(isTouch?", mire com o joystick direito e toque em ✓":" e clique no chão")+
      ". Colete 🪵 madeira e 🔩 metal pelo mapa. E perto de uma peça desmonta e recupera metade da madeira.",4.2);
    refreshBuildBar();
  }
}

/* ================= jogabilidade ================= */
/* ===== object pooling (otimizacao) =====
   Balas, acido, particulas, textos flutuantes e arremessos sao
   reutilizados de pools: nenhum objeto novo por tiro/quadro, sem
   pressao no coletor de lixo do celular. */
var particlePool=[],bulletPool=[],acidPool=[],floaterPool=[],throwablePool=[];
function spawnParticle(x,y,z,vx,vy,vz,life,maxLife,size,color,grav,smoke,leaf,rot){
  if(particles.length>=q().particleCap)return null;
  var p=particlePool.pop()||{};
  p.x=x;p.y=y;p.z=z;p.vx=vx;p.vy=vy;p.vz=vz;p.life=life;p.maxLife=maxLife;
  p.size=size;p.color=color;p.grav=grav;p.smoke=!!smoke;p.leaf=!!leaf;p.rot=rot||0;
  particles.push(p);return p;
}
function spawnBullet(x,y,vx,vy,life,dmg,pierce,kind){
  var b=bulletPool.pop()||{};
  b.x=x;b.y=y;b.vx=vx;b.vy=vy;b.life=life;b.dmg=dmg;b.pierce=pierce;b.kind=kind;
  bullets.push(b);return b;
}
function spawnAcid(x,y,vx,vy,life){
  var a=acidPool.pop()||{};
  a.x=x;a.y=y;a.vx=vx;a.vy=vy;a.life=life;
  acid.push(a);return a;
}
function floater(x,y,text,color){
  var f=floaterPool.pop()||{};
  f.x=x;f.y=y;f.text=cleanMsg(text);f.color=color||"#ffd98f";f.life=1.4;f.rise=0;
  floaters.push(f);
}
function burst(x,y,z,n,colors,speed,size,life,grav){
  n=Math.max(1,Math.round(n*q().particles));
  if(particles.length>q().particleCap*0.85)n=Math.min(n,6);
  for(var i=0;i<n;i++){
    var a=rand(0,6.29),sp=rand(speed*0.25,speed);
    spawnParticle(x,y,z||20,Math.cos(a)*sp,Math.sin(a)*sp,rand(20,120),
      rand(life*0.5,life),life,rand(size*0.6,size*1.4),
      colors[Math.floor(Math.random()*colors.length)],grav===undefined?260:grav);
  }
}
function emitNoise(x,y,radius){
  if(radius<80)return;
  if(graceActive())radius=Math.min(radius,300);
  zombies.forEach(function(zn){
    if(zn.hp<=0||zn.state==="chase")return;
    if(dist(zn.x,zn.y,x,y)<radius){
      zn.state="investigate";zn.tx=x+rand(-40,40);zn.ty=y+rand(-40,40);zn.wait=0;
    }
  });
}
/* Etapa 5: empurrao suave (velocidade que decai, com colisao) em vez
   de teleporte, e corpo caido deslizando ate parar. */
function applyKnockback(e,dt){
  if(!e.kbx&&!e.kby)return;
  collide(e,e.x+e.kbx*dt,e.y+e.kby*dt);
  var dec=Math.exp(-dt*9.5);e.kbx*=dec;e.kby*=dec;
  if(Math.abs(e.kbx)+Math.abs(e.kby)<4){e.kbx=0;e.kby=0;}
}
function tickCorpse(zn,dt){
  zn.deadT+=dt;zn.moving=false;applyKnockback(zn,dt);
  var fallDur=zn.type==="boss"?1.05:zn.brute?0.8:0.5;
  if(!zn._landed&&zn.deadT>=fallDur){
    zn._landed=true;
    if(dist(zn.x,zn.y,player.x,player.y)<760){
      burst(zn.x,zn.y,6,zn.brute?14:7,["#8a7a5e","#6b5a44","#5d5040"],
        zn.brute?120:80,5,0.55,60); /* poeira do tombo */
      if(zn.brute)shake=Math.max(shake,zn.boss?6:3.2);
    }
  }
}
function damageZombie(zn,dmg,kx,ky,crit){
  if(zn.hp<=0)return;
  var finalDmg=dmg;
  if(zn.type==="armored"&&!crit)finalDmg=dmg*0.45;
  zn.hp-=finalDmg;zn.hurtT=0.24;
  zn.state="chase";zn.lastX=player.x;zn.lastY=player.y;zn.loseT=0;
  burst(zn.x,zn.y,34,crit?16:9,["#8a1f18","#a5281e","#6e1812"],150,5,0.55);
  floater(zn.x,zn.y,(crit?"CRÍTICO ":"")+"-"+Math.round(finalDmg)+(zn.type==="armored"&&!crit?" 🛡️":""),
    crit?"#ffb454":"#f2ead8");
  if(kx||ky){
    /* empurrao proporcional ao impacto, com massa por tipo */
    var mass=zn.boss?0.10:zn.brute?0.32:zn.type==="armored"?0.55:
      zn.type==="crawler"?1.35:1;
    var dmgF=clamp(finalDmg/38,0.35,1.6);
    zn.kbx=(zn.kbx||0)+kx*6.5*mass*dmgF;zn.kby=(zn.kby||0)+ky*6.5*mass*dmgF;
    var ksp=Math.sqrt(zn.kbx*zn.kbx+zn.kby*zn.kby),kmax=zn.brute?300:500;
    if(ksp>kmax){zn.kbx*=kmax/ksp;zn.kby*=kmax/ksp;}
    var kl=Math.sqrt(kx*kx+ky*ky)||1; /* respingo na direcao do impacto */
    var nsp=Math.max(2,Math.round(6*q().particles));
    for(var pi=0;pi<nsp;pi++){
      var pa=Math.atan2(ky/kl,kx/kl)+rand(-0.5,0.5),psp=rand(90,230);
      spawnParticle(zn.x,zn.y,rand(26,44),Math.cos(pa)*psp,Math.sin(pa)*psp,
        rand(30,110),rand(0.25,0.5),0.5,rand(2.6,4.6),pi%2?"#a5281e":"#6e1812",300);
    }
  }
  if(crit)shake=Math.max(shake,2.2);
  if(zn.hp<=0){
    zn.deadT=0.001;zn.atkT=0;zn._landed=false;stats.kills++;
    var ksx=(kx||ky)?screenDirFromWorld(kx,ky).x:0; /* cai para longe do golpe */
    zn.deadDir=Math.abs(ksx)>0.18?(ksx>0?1:-1):(zn._flip?1:-1);
    sfxZombieDie();
    burst(zn.x,zn.y,24,22,["#8a1f18","#5d6a48","#a5281e"],170,6,0.8);
    if(zn.boss){
      stats.bosses++;bossRef=null;shake=Math.max(shake,14);
      player.items.medkit+=1;player.ammo.rifle+=16;player.res.metal+=10;
      toast("☠️ O DEVORADOR CAIU! +1 kit médico, +16 munição de rifle, +10 metal. Você é lenda nesta cidade.",6);
      sfxWeapon();burst(zn.x,zn.y,50,60,["#ffb454","#e0573f","#8a1f18"],300,8,1.1,120);
      updateBossBar();
    }else if(zn.brute){toast("💀 Um brutamontes caiu! Respire — e saqueie a área.",4);shake=Math.max(shake,7);}
    var ze=npcs&&npcs[1];
    if(ze&&ze.stage===1&&dist(zn.x,zn.y,ze.hx,ze.hy)<950){
      ze.count++;
      if(ze.count>=5)toast("🌾 Área da fazenda limpa! Volte e fale com o Seu Zé.",4.5);
      else floater(zn.x,zn.y,"🌾 "+ze.count+"/5 na fazenda","#93c25e");
    }
    var dropRoll=Math.random();
    if(zn.type==="armored"||dropRoll<0.16){
      player.res.metal+=2;floater(zn.x,zn.y,"+2 metal 🔩","#c8cfd4");
    }else if(dropRoll<0.3){
      var loot=Math.random()<0.5?"med":"food";
      player.items[loot]++;
      floater(zn.x,zn.y,loot==="med"?"+1 curativo 🩹":"+1 comida 🍞","#93c25e");
    }else if(dropRoll<0.4){
      player.ammo.leve+=6;floater(zn.x,zn.y,"+6 munição leve","#ffd98f");
    }else if(dropRoll<0.5){
      player.res.cloth+=1;floater(zn.x,zn.y,"+1 pano 🧵","#c8b8d8");
    }
    updateHUD();checkMissions();
  }else sfxZombieHit();
}
function damagePlayer(dmg,poison,srcX,srcY){
  if(state!=="playing"||player.hp<=0)return;
  if(srcX!==undefined){
    if(player.hurtCd>0)return; /* um golpe por vez, mesmo cercado */
    player.hurtCd=0.38;
  }
  player.hp-=dmg;player.hurtT=0.26;shake=Math.max(shake,5);
  if(srcX!==undefined&&!player.riding){ /* empurrado para longe do golpe */
    var pdx=player.x-srcX,pdy=player.y-srcY,pdl=Math.sqrt(pdx*pdx+pdy*pdy)||1;
    player.kbx=(player.kbx||0)+pdx/pdl*150;
    player.kby=(player.kby||0)+pdy/pdl*150;
    var pksp=Math.sqrt(player.kbx*player.kbx+player.kby*player.kby);
    if(pksp>230){player.kbx*=230/pksp;player.kby*=230/pksp;}
  }
  if(poison)player.poisonT=Math.max(player.poisonT,3.2);
  sfxHurt();
  burst(player.x,player.y,36,8,["#a5281e","#c23a2a"],130,5,0.5);
  if(player.hp<30&&!warned.lowHp){warned.lowHp=true;toast("❤️ Vida baixa! Use curativo (U), bandagem no inventário (I) ou descanse numa fogueira.",3.5);}
  if(player.hp<=0){player.hp=0;endGame(false);}
  updateHUD();
}
function cycleWeapon(dir){
  if(player.riding)return;
  var owned=WEAPON_ORDER.filter(function(id){return player.owned[id];});
  if(owned.length<2)return;
  var idx=owned.indexOf(player.weapon);
  idx=(idx+dir+owned.length)%owned.length;
  player.weapon=owned[idx];player.reloadT=0;player.equipT=0.22;player.shotCd=Math.max(player.shotCd,0.18);
  tone(700,0.06,"square",0.06,900);
  var w=WEAPONS[player.weapon];
  toast(w.icon+" "+w.name+(w.kind==="melee"?" (silencioso)":w.noise<100?" (silencioso)":""),1.6);
  updateHUD();
}
function fireWeapon(){
  var w=WEAPONS[player.weapon];
  if(player.shotCd>0||player.reloadT>0||player.riding||buildMode.on)return;
  if(w.kind==="melee"){meleeAttack(player.weapon);return;}
  if(player.mags[player.weapon]<=0){
    sfxDry();player.shotCd=0.3;
    if(player.ammo[w.ammo]>0){toast("Pente vazio — recarregando…",1.8);startReload();}
    else toast("Sem "+AMMO_NAMES[w.ammo]+"! Vasculhe caixas e zonas de loot.",2.6);
    return;
  }
  player.mags[player.weapon]--;
  player.shotCd=w.rate;
  if(player.weapon!=="bow"){
    muzzleT=player.weapon==="shotgun"?0.10:player.weapon==="rifle"?0.09:
      player.weapon==="smg"?0.045:0.065;
    muzzleScale=player.weapon==="shotgun"?1.7:player.weapon==="rifle"?1.5:
      player.weapon==="smg"?0.85:1;
  }
  shake=Math.max(shake,w.kick);
  var ksd=screenDirFromWorld(Math.cos(player.aim),Math.sin(player.aim));
  var kAmp=w.kick*0.9*(REDUCED_MOTION?0.3:1); /* camera empurrada pelo recuo */
  camKick.x-=ksd.x*kAmp;camKick.y-=ksd.y*kAmp;
  stats.shots++;sfxShoot(player.weapon);emitNoise(player.x,player.y,w.noise);
  var pellets=w.pellets||1;
  for(var i=0;i<pellets;i++){
    var ang=player.aim+rand(-w.spread,w.spread)+(aiming?w.spread*0.3*rand(-1,1):0);
    var dx=Math.cos(ang),dy=Math.sin(ang);
    var mag=Math.sqrt(Math.pow((dx-dy)/2,2)+Math.pow((dx+dy)/4,2))||0.4;
    var sp=w.speed/mag*rand(0.94,1.04);
    spawnBullet(player.x+dx*28,player.y+dy*28,dx*sp,dy*sp,
      w.life*rand(0.9,1.05),w.dmg,w.pierce||0,player.weapon==="bow"?"arrow":"bullet");
  }
  if(player.weapon!=="bow"){
    burst(player.x+Math.cos(player.aim)*38,player.y+Math.sin(player.aim)*38,38,
      player.weapon==="shotgun"?6:3,["#ffd98f","#ffb454"],90,4,0.16,0);
    var nSmoke=player.weapon==="shotgun"?2:1; /* fumaca saindo do cano */
    for(var si=0;si<nSmoke;si++)
      spawnParticle(player.x+Math.cos(player.aim)*42,
        player.y+Math.sin(player.aim)*42,38,
        Math.cos(player.aim)*rand(24,44)+rand(-12,12),
        Math.sin(player.aim)*rand(24,44)+rand(-12,12),rand(18,36),
        rand(0.4,0.65),0.65,rand(4.5,7),"rgba(190,190,195,0.5)",-14,true);
    /* cápsula ejetada */
    spawnParticle(player.x,player.y,38,rand(-40,40),rand(-40,40),rand(60,110),
      0.7,0.7,3,"#c8a44a",320);
  }
  if(player.mags[player.weapon]<=0&&player.ammo[w.ammo]>0)setTimeout(startReload,240);
  updateHUD();
}
function startReload(){
  var w=WEAPONS[player.weapon];
  if(w.kind==="melee"||player.reloadT>0||player.mags[player.weapon]>=w.mag||
     player.ammo[w.ammo]<=0||player.riding)return;
  player.reloadT=w.reload;sfxReload();updateHUD();
}
function meleeAttack(weaponId){
  var w=WEAPONS[weaponId];
  if(player.shotCd>0||player.riding||buildMode.on)return;
  player.shotCd=w.rate;player.swingT=0.3;player.swingWeapon=weaponId;
  player.aimK=Math.max(player.aimK||0,0.75); /* levanta p/ o golpe, abaixa depois */
  sfxMeleeSwing();emitNoise(player.x,player.y,w.noise);
  var hit=false;
  zombies.forEach(function(zn){
    if(zn.hp<=0)return;
    var d=dist(player.x,player.y,zn.x,zn.y);
    var ang=Math.atan2(zn.y-player.y,zn.x-player.x);
    if(d<w.reach+zn.r&&Math.abs(angDiff(ang,player.aim))<w.arc){
      hit=true;
      damageZombie(zn,w.dmg*(zn.type==="crawler"?1.4:1),Math.cos(ang)*26,Math.sin(ang)*26,Math.random()<0.12);
    }
  });
  barrels.forEach(function(b){
    if(!b.dead&&dist(player.x,player.y,b.x,b.y)<w.reach){hit=true;explodeBarrel(b);}
  });
  /* cortar árvore com machado/facão */
  var bestTree=null,bd=1e9;
  statics.forEach(function(o){
    if((o.kind!=="tree"&&o.kind!=="deadTree")||o.chops>=3)return;
    var d=dist(player.x,player.y,o.x,o.y);
    if(d<w.reach+16&&d<bd){bd=d;bestTree=o;}
  });
  if(bestTree){
    hit=true;bestTree.chops++;if(bestTree.shakeT<=0)shakingTrees.push(bestTree);bestTree.shakeT=0.35;sfxChop();
    player.res.wood+=2;
    floater(bestTree.x,bestTree.y,"+2 madeira 🪵","#c8a878");
    burst(bestTree.x,bestTree.y,40,8,["#8a6a40","#6b4e33","#5d7038"],110,4.5,0.6);
    if(bestTree.chops>=3){
      if(bestTree.solidRef)bestTree.solidRef.disabled=true;
      player.res.wood+=3;
      floater(bestTree.x,bestTree.y,"🌲 Árvore derrubada! +3 madeira","#93c25e");
      burst(bestTree.x,bestTree.y,60,26,["#3a522e","#5d7038","#8a6a40"],170,6,0.9);
      sfxExplosionSoft();
    }
    updateHUD();
  }
  if(hit){sfxMeleeHit();shake=Math.max(shake,1.7);}
}
function sfxExplosionSoft(){noiseHit(0.5,500,0.3,"lowpass",0,120);}
function quickMelee(){
  if(state!=="playing"||player.riding)return;
  meleeAttack(player.owned.machete&&player.weapon!=="axe"?"machete":"axe");
}
function toggleFlashlight(){
  player.flashlight=!player.flashlight;
  tone(player.flashlight?1200:800,0.05,"square",0.06);
  toast(player.flashlight?"🔦 Lanterna ligada — zumbis enxergam você de mais longe":"🔦 Lanterna desligada — mais furtivo, menos visão",2.4);
}
function useItem(kind){
  if((state!=="playing"&&state!=="paused")||!player.items[kind]||player.items[kind]<=0)return;
  if(kind==="bandage"){
    if(player.hp>94)return;player.items.bandage--;player.hp=clamp(player.hp+24,0,100);
    sfxHeal();floater(player.x,player.y,"🩹 bandagem +vida","#93c25e");updateHUD();return;
  }
  if(kind==="medkit"){
    if(player.hp>94&&player.poisonT<=0)return;player.items.medkit--;
    player.hp=100;player.poisonT=0;sfxHeal();
    floater(player.x,player.y,"🧰 KIT MÉDICO — vida cheia!","#93c25e");updateHUD();return;
  }
  if(kind==="food"){if(player.food>92)return;player.items.food--;player.food=clamp(player.food+48,0,100);sfxEat();floater(player.x,player.y,"🍞 +fome","#eda33c");}
  if(kind==="water"){if(player.water>92)return;player.items.water--;player.water=clamp(player.water+52,0,100);sfxDrink();floater(player.x,player.y,"💧 +sede","#4fa3e0");}
  if(kind==="med"){if(player.hp>94)return;player.items.med--;player.hp=clamp(player.hp+46,0,100);player.poisonT=0;sfxHeal();floater(player.x,player.y,"🩹 +vida","#93c25e");}
  updateHUD();
}
function explodeBarrel(b){
  if(b.dead)return;b.dead=true;
  if(b.solidRef)b.solidRef.disabled=true;
  sfxExplosion();shake=Math.max(shake,15);muzzleT=0.22;
  burst(b.x,b.y,36,46,["#ffb454","#ff7a30","#e0573f","#5d5d5d"],330,8,0.9,120);
  for(var i=0;i<10;i++)spawnParticle(b.x+rand(-20,20),b.y+rand(-20,20),rand(40,90),
    rand(-24,24),rand(-24,24),rand(50,110),rand(1.2,2.2),2.2,
    rand(9,16),"rgba(70,70,78,0.55)",-16,true);
  emitNoise(b.x,b.y,1180);
  zombies.forEach(function(zn){
    if(zn.hp<=0)return;
    var d=dist(b.x,b.y,zn.x,zn.y);
    if(d<210)damageZombie(zn,155*(1-d/265),(zn.x-b.x)*0.22,(zn.y-b.y)*0.22,false);
  });
  structures.forEach(function(st){
    var d=dist(b.x,b.y,st.x,st.y);
    if(d<190)damageStructure(st,120*(1-d/240));
  });
  var pd=dist(b.x,b.y,player.x,player.y);
  if(pd<165)damagePlayer(38*(1-pd/220),false,b.x,b.y);
  barrels.forEach(function(o){if(o!==b&&!o.dead&&dist(b.x,b.y,o.x,o.y)<195)setTimeout(function(){explodeBarrel(o);},160);});
}

/* ================= furtividade, arremessos e armadilhas ================= */
function toggleCrouch(){
  if(state!=="playing"||player.riding)return;
  player.crouch=!player.crouch;
  toast(player.crouch?"🦎 Agachado: lento, mas quase invisível.":"🧍 Em pé de novo.",1.8);
  var b=document.getElementById("tCrouch");
  if(b)b.classList.toggle("hot",player.crouch);
  var bm=document.getElementById("tMenu");
  if(bm)bm.classList.toggle("hot",player.crouch);
}
function selectWeaponByIndex(idx){
  var id=WEAPON_ORDER[idx];
  if(!id||player.riding)return;
  if(!player.owned[id]){
    toast("🔒 "+WEAPONS[id].icon+" "+WEAPONS[id].name+" — ainda não encontrada. Explore o mapa!",2.2);
    tone(280,0.12,"square",0.06,200);return;
  }
  if(player.weapon===id)return;
  player.weapon=id;player.reloadT=0;player.equipT=0.22;player.shotCd=Math.max(player.shotCd,0.18);
  tone(700,0.06,"square",0.06,900);
  toast(WEAPONS[id].icon+" "+WEAPONS[id].name,1.4);
  updateHUD();
}
function throwItem(kind){
  if(state!=="playing"||player.riding||buildMode.on)return;
  if(!player.items[kind]||player.items[kind]<=0){
    toast(kind==="molotov"?"🍾 Sem molotov — fabrique na bancada (🧵 pano + ⛽ gasolina).":
      "💣 Sem granada — fabrique na bancada (🔩 metal) ou vasculhe caixas.",3);
    tone(280,0.12,"square",0.06,200);return;
  }
  player.items[kind]--;
  var tx,ty;
  if(isTouch){
    tx=player.x+Math.cos(player.aim)*330;ty=player.y+Math.sin(player.aim)*330;
  }else{
    var wp=screenToWorld(mouse.x,mouse.y);
    var d=dist(player.x,player.y,wp.x,wp.y),maxD=460;
    if(d>maxD){wp.x=player.x+(wp.x-player.x)/d*maxD;wp.y=player.y+(wp.y-player.y)/d*maxD;}
    tx=wp.x;ty=wp.y;
  }
  var flight=0.62;
  var th2=throwablePool.pop()||{};
  th2.kind=kind;th2.x=player.x;th2.y=player.y;th2.z=44;
  th2.vx=(tx-player.x)/flight;th2.vy=(ty-player.y)/flight;th2.vz=210;th2.rot=0;th2.life=flight;
  throwables.push(th2);
  noiseHit(0.16,900,0.14,"bandpass",0,2400);
  updateHUD();
}
function igniteFire(x,y,r,life){
  if(tileKind(x,y)==="water")return;
  if(fires.length>64)fires.shift();
  fires.push({x:x,y:y,r:r,life:life,tick:0,spreadT:rand(0.5,1.1)});
}
function explodeThrowable(th){
  if(th.kind==="molotov"){
    sfxExplosionSoft();shake=Math.max(shake,4);
    burst(th.x,th.y,26,34,["#ffb454","#ff7a30","#e0573f"],240,7,0.8,90);
    igniteFire(th.x,th.y,96,7.5);
    for(var i=0;i<4;i++){
      var a=rand(0,6.29),d=rand(50,105);
      igniteFire(th.x+Math.cos(a)*d,th.y+Math.sin(a)*d,58,5.5);
    }
    emitNoise(th.x,th.y,520);
    toast("🍾🔥 Molotov! O fogo se espalha pela grama — cuidado com a própria base.",3);
  }else{
    sfxExplosion();shake=Math.max(shake,13);muzzleT=0.18;
    burst(th.x,th.y,34,46,["#ffb454","#ff7a30","#5d5d5d","#c8cfd4"],340,8,0.9,140);
    emitNoise(th.x,th.y,1050);
    zombies.forEach(function(zn){
      if(zn.hp<=0)return;
      var d=dist(th.x,th.y,zn.x,zn.y);
      if(d<225)damageZombie(zn,175*(1-d/285),(zn.x-th.x)*0.24,(zn.y-th.y)*0.24,false);
    });
    structures.forEach(function(st){
      var d=dist(th.x,th.y,st.x,st.y);
      if(d<180)damageStructure(st,90*(1-d/230));
    });
    var pd=dist(th.x,th.y,player.x,player.y);
    if(pd<130)damagePlayer(30*(1-pd/180),false,th.x,th.y);
    barrels.forEach(function(b){
      if(!b.dead&&dist(th.x,th.y,b.x,b.y)<190)setTimeout(function(){explodeBarrel(b);},140);
    });
  }
}
function placeTrap(){
  if(state!=="playing"||player.riding)return;
  if(!player.items.trap||player.items.trap<=0){
    toast("🪤 Sem armadilha — fabrique na bancada (🪵 madeira + 🔩 metal).",3);
    tone(280,0.12,"square",0.06,200);return;
  }
  player.items.trap--;
  var tx=player.x+Math.cos(player.aim)*72,ty=player.y+Math.sin(player.aim)*72;
  traps.push({id:entId("trap"),x:tx,y:ty,uses:3,cd:0});
  sfxBuild();
  floater(tx,ty,"🪤 armadilha armada","#c8cfd4");
  toast("🪤 Armadilha de espinhos no chão: fere e deixa o zumbi lento (3 usos).",3);
  updateHUD();
}
function honk(){
  if(state!=="playing"||!player.riding||player.vehicle!=="car"){
    if(state==="playing")toast("📯 A buzina é do carro — ele está na rua principal.",2.6);
    return;
  }
  tone(392,0.5,"square",0.16);tone(494,0.5,"square",0.14);
  emitNoise(car.x,car.y,1650);
  shake=Math.max(shake,2.5);
  toast("📯 BIIIIII! Tudo que tem ouvido na cidade ouviu isso…",3);
  var attracted=0;
  zombies.forEach(function(zn){
    if(zn.hp>0&&dist(zn.x,zn.y,car.x,car.y)<1650){zn.state="chase";zn.lastX=car.x;zn.lastY=car.y;attracted++;}
  });
  if(attracted>=6)toast("📯 A buzina chamou "+attracted+" zumbis! Pé no acelerador!",3.6);
}
/* ================= fabricação ================= */
var RECIPES=[
  {id:"bandage",icon:"🩹",name:"Bandagem",desc:"Recupera 24 de vida. Rápida e barata.",
   cost:{cloth:2},can:function(){return true;},
   make:function(){player.items.bandage++;return "+1 bandagem 🩹";}},
  {id:"medkit",icon:"🧰",name:"Kit médico",desc:"Vida cheia e cura veneno. Para a noite do chefão.",
   cost:{cloth:3,metal:1},can:function(){return true;},
   make:function(){player.items.medkit++;return "+1 kit médico 🧰";}},
  {id:"ammo",icon:"🔫",name:"Munição leve ×18",desc:"Para pistola e submetralhadora.",
   cost:{metal:2},can:function(){return true;},
   make:function(){player.ammo.leve+=18;return "+18 munição leve 🔫";}},
  {id:"shells",icon:"💥",name:"Cartuchos ×8",desc:"Para a espingarda.",
   cost:{metal:3},can:function(){return true;},
   make:function(){player.ammo.cartucho+=8;return "+8 cartuchos 💥";}},
  {id:"arrows",icon:"🏹",name:"Flechas ×10",desc:"Silenciosas e letais com o arco.",
   cost:{wood:3},can:function(){return true;},
   make:function(){player.ammo.flecha+=10;return "+10 flechas 🏹";}},
  {id:"molotov",icon:"🍾",name:"Coquetel molotov",desc:"Arremesse com G. O fogo se espalha pela grama.",
   cost:{cloth:1,gas:1},can:function(){return true;},
   make:function(){player.items.molotov++;return "+1 molotov 🍾";}},
  {id:"grenade",icon:"💣",name:"Granada",desc:"Arremesse com H. Dano enorme em área — e barulho também.",
   cost:{metal:4},can:function(){return true;},
   make:function(){player.items.grenade++;return "+1 granada 💣";}},
  {id:"trap",icon:"🪤",name:"Armadilha de espinhos",desc:"Coloque com J. Fere e desacelera (3 usos).",
   cost:{wood:4,metal:2},can:function(){return true;},
   make:function(){player.items.trap++;return "+1 armadilha 🪤";}},
  {id:"lantern",icon:"🔦",name:"Lanterna reforçada",desc:"Cone de luz bem maior e mais largo. Uma vez só.",
   cost:{metal:6},can:function(){return !player.lanternUp;},
   make:function(){player.lanternUp=true;player.flashlight=true;return "🔦 Lanterna reforçada instalada!";}}
];
[["bandage","itens-bandagem"],["medkit","itens-kit-medico"],["ammo","itens-municao-pistola"],
 ["shells","itens-cartuchos"],["arrows","itens-arco"],["molotov","itens-molotov"],
 ["grenade","itens-granada"],["trap","itens-armadilha"],["lantern","itens-lanterna"]]
 .forEach(function(p){RECIPES.forEach(function(r){if(r.id===p[0])r.spr=p[1];});});
var RES_SPR={wood:"itens-madeira",metal:"itens-metal",cloth:"itens-pano",gas:"itens-galao"};
var RES_LABEL={wood:"🪵 madeira",metal:"🔩 metal",cloth:"🧵 pano",gas:"⛽ gasolina"};
function resText(){
  return sprIcon("itens-madeira")+" "+player.res.wood+" madeira · "+
    sprIcon("itens-metal")+" "+player.res.metal+" metal · "+
    sprIcon("itens-pano")+" "+player.res.cloth+" pano · "+
    sprIcon("itens-galao")+" "+player.res.gas+" gasolina";
}
function canAfford(cost){
  for(var k in cost)if((player.res[k]||0)<cost[k])return false;
  return true;
}
function openCraft(){
  modalOpen=true;
  document.getElementById("craftModal").classList.remove("hidden");
  renderCraft();
}
function closeCraft(){
  modalOpen=false;
  document.getElementById("craftModal").classList.add("hidden");
}
function renderCraft(){
  document.getElementById("craftRes").innerHTML="Seus materiais: "+resText();
  var body=document.getElementById("craftBody");body.innerHTML="";
  RECIPES.forEach(function(r){
    var row=document.createElement("div");row.className="craftRow";
    var costTxt=Object.keys(r.cost).map(function(k){
      return sprIcon(RES_SPR[k])+" "+RES_LABEL[k].split(" ")[1]+" ×"+r.cost[k];}).join(" · ");
    var ownedTxt=r.id==="lantern"?(player.lanternUp?" · instalada ✓":""):
      " · você tem "+(r.id==="ammo"?player.ammo.leve:r.id==="shells"?player.ammo.cartucho:
        r.id==="arrows"?player.ammo.flecha:(player.items[r.id]||0));
    row.innerHTML="<span class='ic'>"+sprIcon(r.spr)+"</span><div class='info'><b>"+r.name+ownedTxt+
      "</b>"+r.desc+"<br><span class='cost'>Custa: "+costTxt+"</span></div>";
    var btn=document.createElement("button");
    btn.className="craftBtn";btn.type="button";
    btn.textContent=r.id==="lantern"&&player.lanternUp?"Instalada":"Fabricar";
    btn.disabled=!r.can()||!canAfford(r.cost);
    btn.addEventListener("click",function(){
      if(!canAfford(r.cost)||!r.can())return;
      for(var k in r.cost)player.res[k]-=r.cost[k];
      var got=r.make();stats.items++;
      sfxCraft();floater(player.x,player.y,got,"#93c25e");
      toast("🛠️ Fabricado: "+got,2.6);
      renderCraft();updateHUD();saveGame(true);
    });
    row.appendChild(btn);body.appendChild(row);
  });
}
/* ================= inventário visual ================= */
function openInventory(){
  if(state!=="playing"&&state!=="paused")return;
  modalOpen=true;
  document.getElementById("pause").classList.add("hidden");
  document.getElementById("invModal").classList.remove("hidden");
  renderInventory();
}
function closeInventory(){
  modalOpen=false;
  document.getElementById("invModal").classList.add("hidden");
  if(state==="paused")document.getElementById("pause").classList.remove("hidden");
}
function renderInventory(){
  var body=document.getElementById("invBody");body.innerHTML="";
  function head(txt){var h=document.createElement("div");h.className="invHead";h.textContent=txt;body.appendChild(h);}
  function grid(){var g=document.createElement("div");g.className="invGrid";body.appendChild(g);return g;}
  function cell(g,icon,name,qty,fn,sel,disabled){
    var b=document.createElement("button");b.type="button";
    b.className="invCell"+(sel?" sel":"")+(disabled&&fn?" locked":"");
    b.innerHTML="<span class='ic'>"+icon+"</span><span class='nm'>"+name+"</span><span class='qt'>"+qty+"</span>";
    b.disabled=!!disabled;
    if(fn)b.addEventListener("click",fn);
    g.appendChild(b);return b;
  }
  head("Armas — tecla 1 a 7 ou toque para equipar");
  var g1=grid();
  WEAPON_ORDER.forEach(function(id,i){
    var w=WEAPONS[id],owned=!!player.owned[id];
    var qty=!owned?"não encontrada":w.kind==="melee"?"corpo a corpo":
      player.mags[id]+" / "+player.ammo[w.ammo];
    cell(g1,sprIcon(w.spr),(i+1)+" · "+({smg:"Submetralh.",rifle:"Rifle"}[id]||w.name),qty,function(){
      selectWeaponByIndex(i);renderInventory();
    },player.weapon===id,!owned);
  });
  head("Consumíveis e arremessos — toque para usar");
  var g2=grid();
  [["itens-comida","Comida","food"],["itens-agua","Água","water"],["itens-bandagem","Bandagem","bandage"],
   ["itens-bandagem","Curativo","med"],["itens-kit-medico","Kit médico","medkit"]].forEach(function(it){
    cell(g2,sprIcon(it[0]),it[1],"× "+player.items[it[2]],function(){
      useItem(it[2]);renderInventory();
    },false,player.items[it[2]]<=0);
  });
  cell(g2,sprIcon("itens-molotov"),"Molotov (G)","× "+player.items.molotov,function(){
    closeInventory();throwItem("molotov");},false,player.items.molotov<=0);
  cell(g2,sprIcon("itens-granada"),"Granada (H)","× "+player.items.grenade,function(){
    closeInventory();throwItem("grenade");},false,player.items.grenade<=0);
  cell(g2,sprIcon("itens-armadilha"),"Armadilha (J)","× "+player.items.trap,function(){
    closeInventory();placeTrap();},false,player.items.trap<=0);
  head("Munição e materiais");
  var g3=grid();
  cell(g3,sprIcon("itens-municao-pistola"),"Munição leve","× "+player.ammo.leve,null,false,true);
  cell(g3,sprIcon("itens-cartuchos"),"Cartuchos","× "+player.ammo.cartucho,null,false,true);
  cell(g3,sprIcon("itens-municao-rifle"),"Munição de rifle","× "+player.ammo.rifle,null,false,true);
  cell(g3,sprIcon("itens-arco"),"Flechas","× "+player.ammo.flecha,null,false,true);
  cell(g3,sprIcon("itens-madeira"),"Madeira","× "+player.res.wood,null,false,true);
  cell(g3,sprIcon("itens-metal"),"Metal","× "+player.res.metal,null,false,true);
  cell(g3,sprIcon("itens-pano"),"Pano","× "+player.res.cloth,null,false,true);
  cell(g3,sprIcon("itens-galao"),"Gasolina","× "+player.res.gas,null,false,true);
  cell(g3,sprIcon("itens-lanterna"),"Lanterna",player.lanternUp?"reforçada ✓":"comum",null,player.lanternUp,true);
  if(player.hasFuel)cell(g3,sprIcon("itens-galao"),"Galão cheio","para moto/carro",null,true,true);
}
/* ================= sobreviventes e missões ================= */
var NPC_LINES={
  marta:{
    offer:"Você… você é de verdade? Graças a Deus. Eu fugi pra cabana quando eles tomaram a floresta, mas minha mochila ficou lá fora, a nordeste, perto das árvores mortas. Tem remédio e comida nela — sem ela eu não duro outra noite. Você busca pra mim? Eu te pago com flechas e bandagens que guardei.",
    active:"Minha mochila está a nordeste da cabana, perto das árvores mortas. Cuidado: tem cuspidor rondando por lá.",
    ready:"Minha mochila! Você conseguiu! Toma: flechas, bandagens e um molotov que eu tinha escondido. E obrigada… de verdade.",
    done:"A cabana é segura por enquanto. Se precisar de um canto pra passar a noite, a porta está aberta pra você."
  },
  ze:{
    offer:"Ôpa! Quarenta anos nesta fazenda e nunca vi praga igual. Os bichos tomaram o pasto — contei pelo menos cinco rondando o celeiro e a plantação. Limpa a área pra mim que eu te dou madeira, metal e umas granadas do meu tempo de quartel.",
    active:"Ainda tem bicho no pasto. Derruba 5 aqui nas terras da fazenda e volta falar comigo.",
    ready:"Isso! O pasto respirou de novo. Toma madeira, metal e as granadas — usa com juízo, ouviu?",
    done:"A fazenda está de pé graças a você. Quando a noite apertar, o celeiro aguenta uma base das boas."
  },
  lucia:{
    offer:"Sou a Dra. Lúcia. O hospital caiu, mas a delegacia ainda tem rádio e cela reforçada — é pra lá que eu preciso ir. Sozinha eu não passo pela avenida. Você me escolta até a porta da delegacia? Eu te pago com kit médico e munição de rifle.",
    active:"Fique perto de mim e me leve até a porta da delegacia, a oeste daqui. Se você se afastar, eu paro e espero.",
    ready:"Chegamos! Daqui eu chamo ajuda pelo rádio. Toma o kit e a munição — e se cuide, herói.",
    done:"O rádio da delegacia funciona. Se ouvir uma voz chamando, sou eu tentando tirar a gente daqui."
  }
};
function npcQuestReady(n){
  if(n.id==="marta")return questItem.taken;
  if(n.id==="ze")return n.count>=5;
  if(n.id==="lucia")return dist(n.x,n.y,n.tx,n.ty)<130;
  return false;
}
function openDialogue(n){
  currentNpc=n;modalOpen=true;
  document.getElementById("dialogueModal").classList.remove("hidden");
  document.getElementById("dialoguePortrait").src=spriteSrc("personagens-npc-"+n.id);
  document.getElementById("dialogueKicker").textContent=n.role;
  document.getElementById("dialogueName").textContent=n.name.toUpperCase();
  var lines=NPC_LINES[n.id],txt,action;
  if(n.stage===0){txt=lines.offer;action="Aceitar a missão";}
  else if(n.stage===1&&npcQuestReady(n)){txt=lines.ready;action="Receber recompensa 🎁";}
  else if(n.stage===1){txt=lines.active;action="Entendido";}
  else{txt=lines.done;action="Até logo";}
  document.getElementById("dialogueText").textContent="“"+txt+"”";
  document.getElementById("btnDialogueAction").textContent=action;
  tone(520,0.12,"triangle",0.09);tone(660,0.16,"triangle",0.09,null,0.1);
}
function closeDialogue(){
  modalOpen=false;currentNpc=null;
  document.getElementById("dialogueModal").classList.add("hidden");
}
function dialogueAction(){
  var n=currentNpc;if(!n){closeDialogue();return;}
  if(n.stage===0){
    n.stage=1;n.count=0;
    if(n.id==="marta")toast("🎒 Missão: busque a mochila da Marta a nordeste da cabana (marcador no minimapa).",5);
    if(n.id==="ze")toast("🌾 Missão: abata 5 zumbis nas terras da fazenda.",5);
    if(n.id==="lucia")toast("🩺 Missão: escolte a Dra. Lúcia até a porta da delegacia. Fique perto dela!",5);
    sfxDiscover();
  }else if(n.stage===1&&npcQuestReady(n)){
    n.stage=2;
    if(n.id==="marta"){
      player.ammo.flecha+=14;player.items.bandage+=2;player.items.molotov+=1;
      toast("🎁 Marta: +14 flechas, +2 bandagens, +1 molotov!",4.5);
    }else if(n.id==="ze"){
      player.res.wood+=14;player.res.metal+=8;player.items.grenade+=2;
      toast("🎁 Seu Zé: +14 madeira, +8 metal, +2 granadas!",4.5);
    }else if(n.id==="lucia"){
      player.items.medkit+=1;player.ammo.rifle+=12;player.items.bandage+=2;
      toast("🎁 Dra. Lúcia: +1 kit médico, +12 munição de rifle, +2 bandagens!",4.5);
    }
    sfxWeapon();stats.items+=3;
  }
  closeDialogue();updateHUD();saveGame(true);
}
function updateBossBar(){
  var bar=document.getElementById("bossBar");
  if(!bar)return;
  if(bossRef&&bossRef.hp>0){
    bar.classList.add("on");
    document.getElementById("bossFill").style.width=
      clamp(bossRef.hp/bossRef.maxHp*100,0,100)+"%";
  }else bar.classList.remove("on");
}

/* ================= construção ================= */
function buildGhostPos(){
  var gx,gy;
  if(isTouch){
    gx=player.x+Math.cos(player.aim)*130;
    gy=player.y+Math.sin(player.aim)*130;
  }else{
    var wp=screenToWorld(mouse.x,mouse.y);
    gx=wp.x;gy=wp.y;
  }
  /* encaixe em pontos de barricada */
  if(buildMode.piece==="barricade"){
    for(var i=0;i<BARRICADE_SPOTS.length;i++){
      var sp=BARRICADE_SPOTS[i];
      if(dist(gx,gy,sp.x,sp.y)<110){gx=sp.x;gy=sp.y;break;}
    }
  }
  buildMode.gx=Math.round(gx/25)*25;
  buildMode.gy=Math.round(gy/25)*25;
  validateGhost();
}
function validateGhost(){
  var def=BUILD_DEFS[buildMode.piece];
  var w=buildMode.rot?def.h:def.w,h=buildMode.rot?def.w:def.h;
  var x=buildMode.gx-w/2,y=buildMode.gy-h/2;
  buildMode.valid=true;buildMode.reason="";
  if(player.res.wood<def.wood||player.res.metal<def.metal){
    buildMode.valid=false;
    buildMode.reason="Falta material (🪵"+def.wood+(def.metal?" 🔩"+def.metal:"")+")";
    return;
  }
  if(dist(player.x,player.y,buildMode.gx,buildMode.gy)>330){
    buildMode.valid=false;buildMode.reason="Longe demais — chegue perto";return;
  }
  if(tileKind(buildMode.gx,buildMode.gy)==="water"){
    buildMode.valid=false;buildMode.reason="Não dá no rio";return;
  }
  if(dist(player.x,player.y,buildMode.gx,buildMode.gy)<56){
    buildMode.valid=false;buildMode.reason="Muito perto de você";return;
  }
  var onSpot=buildMode.piece==="barricade"&&BARRICADE_SPOTS.some(function(sp){
    return Math.abs(sp.x-buildMode.gx)<2&&Math.abs(sp.y-buildMode.gy)<2;
  });
  for(var i=0;i<solids.length;i++){
    var s=solids[i];
    if(s.disabled)continue;
    if(onSpot&&!s.gate&&s.w<=220&&s.h<=60&&
       Math.abs(s.x+s.w/2-buildMode.gx)<60&&Math.abs(s.y+s.h/2-buildMode.gy)<40){
      /* parede da porta nao conta; so outra construcao no mesmo ponto */
      var isStruct=structures.some(function(st){
        return Math.abs(st.x-buildMode.gx)<60&&Math.abs(st.y-buildMode.gy)<40;});
      if(isStruct){buildMode.valid=false;buildMode.reason="Lugar ocupado";return;}
      continue;
    }
    if(x<s.x+s.w-4&&x+w>s.x+4&&y<s.y+s.h-4&&y+h>s.y+4){
      if(onSpot)continue; /* encaixe na porta/janela encosta na parede */
      buildMode.valid=false;buildMode.reason="Lugar ocupado";return;
    }
  }
  function circleHitsRect(cx,cy,cr){
    var qx=clamp(cx,x,x+w),qy=clamp(cy,y,y+h);
    return dist(cx,cy,qx,qy)<cr;
  }
  if(circleHitsRect(car.x,car.y,70)||circleHitsRect(moto.x,moto.y,42)){
    buildMode.valid=false;buildMode.reason="Lugar ocupado";return;
  }
  for(var ni=0;ni<npcs.length;ni++){
    if(circleHitsRect(npcs[ni].x,npcs[ni].y,npcs[ni].r+4)){
      buildMode.valid=false;buildMode.reason="Lugar ocupado";return;
    }
  }
  for(var zi=0;zi<zombies.length;zi++){
    if(zombies[zi].hp>0&&circleHitsRect(zombies[zi].x,zombies[zi].y,zombies[zi].r+4)){
      buildMode.valid=false;buildMode.reason="Lugar ocupado";return;
    }
  }
}
function structureSolidExtra(kind,x,y){
  if(kind==="gate")return {gate:true,open:false,gx:x,gy:y};
  if(kind==="fence"||kind==="campfire")return {noBullet:true,noLos:true};
  return null;
}
function placeStructure(){
  if(state!=="playing"||!buildMode.on)return;
  buildGhostPos();
  if(!buildMode.valid){toast("🚫 "+buildMode.reason,2);tone(240,0.14,"square",0.07,170);return;}
  var def=BUILD_DEFS[buildMode.piece];
  player.res.wood-=def.wood;player.res.metal-=def.metal;
  var w=buildMode.rot?def.h:def.w,h=buildMode.rot?def.w:def.h;
  var st={id:entId("st"),kind:buildMode.piece,x:buildMode.gx,y:buildMode.gy,rot:buildMode.rot,
    hp:def.hp,maxHp:def.hp,hurtT:0,stored:{food:0,water:0,med:0}};
  st.solidRef=solid(buildMode.gx-w/2,buildMode.gy-h/2,w,h,
    structureSolidExtra(st.kind,buildMode.gx,buildMode.gy));
  structures.push(st);stats.built++;
  sfxBuild();emitNoise(st.x,st.y,260);
  burst(st.x,st.y,30,14,["#c8a878","#8a6a40","#e3d9c2"],130,5,0.6);
  floater(st.x,st.y,def.icon+" "+def.name+" construído(a)!","#93c25e");
  if(st.kind==="campfire")toast("🔥 Fogueira acesa: luz, calor e recuperação de vida por perto. Mas atrai olhares…",3.6);
  if(st.kind==="gate")toast("🚪 O portão abre para você e segura os zumbis.",3);
  if(st.kind==="chest")toast("📦 Baú pronto: interaja (E) para guardar/retirar suprimentos.",3.4);
  if(st.kind==="workbench")toast("🛠️ Bancada pronta: interaja (E) para fabricar munição ou curativo.",3.4);
  updateHUD();checkMissions();
}
function damageStructure(st,dmg){
  if(st.hp<=0)return;
  st.hp-=dmg;st.hurtT=0.25;
  burst(st.x,st.y,36,7,["#8a6a40","#c8a878","#5d4630"],120,4.5,0.5);
  if(st.hp<=0){
    if(st.solidRef)st.solidRef.disabled=true;
    burst(st.x,st.y,30,26,["#8a6a40","#5d4630","#c8a878"],190,6,0.85);
    sfxExplosionSoft();shake=Math.max(shake,5);
    if(st.kind==="chest"&&(st.stored.food||st.stored.water||st.stored.med)){
      player.items.food+=st.stored.food;player.items.water+=st.stored.water;player.items.med+=st.stored.med;
      toast("📦 O baú quebrou, mas você recuperou os suprimentos guardados.",3.4);
    }else toast("💥 Uma construção sua foi destruída: "+BUILD_DEFS[st.kind].name+"!",3.2);
    structures=structures.filter(function(s){return s!==st;});
    updateHUD();
  }
}
/* ================= interação ================= */
function currentInteract(){
  if(buildMode.on)return null;
  if(player.riding)return {label:player.vehicle==="car"?"Descer do carro":"Descer da moto",act:"dismount"};
  var best=null,bd=1e9;
  function consider(d,obj){if(d<bd){bd=d;best=obj;}}
  npcs.forEach(function(n){
    var d=dist(player.x,player.y,n.x,n.y);
    if(d<104)consider(d-26,{label:"Falar com "+n.name+(n.stage===0?" (!)":n.stage===1?" (?)":""),act:"npc",npc:n});
  });
  if(npcs[0].stage===1&&!questItem.taken){
    var dq=dist(player.x,player.y,questItem.x,questItem.y);
    if(dq<100)consider(dq-20,{label:"Pegar a mochila da Marta 🎒",act:"questItem"});
  }
  var dc=dist(player.x,player.y,car.x,car.y);
  if(dc<150){
    if(car.fuel<25&&player.hasFuel)consider(dc-34,{label:"Abastecer o carro com o galão",act:"fillCar"});
    else if(car.fuel<=1&&player.hasFuel)consider(dc-34,{label:"Abastecer o carro com o galão",act:"fillCar"});
    else if(car.fuel<=1)consider(dc-34,{label:"O carro está sem combustível",act:"needFuelCar"});
    else consider(dc-34,{label:"Dirigir o carro (tanque "+Math.round(car.fuel)+"%)",act:"driveCar"});
  }
  weaponPickups.forEach(function(wp){
    if(wp.taken)return;
    var d=dist(player.x,player.y,wp.x,wp.y);
    if(d<100)consider(d,{label:"Pegar "+WEAPONS[wp.weapon].icon+" "+WEAPONS[wp.weapon].name,act:"weapon",wp:wp});
  });
  crates.forEach(function(c){
    if(c.opened)return;var d=dist(player.x,player.y,c.x,c.y);
    if(d<96)consider(d,{label:"Vasculhar caixa"+(c.rarity!=="comum"?" ("+c.rarity+")":""),act:"crate",crate:c});
  });
  nodes.forEach(function(n){
    if(n.amount<=0)return;var d=dist(player.x,player.y,n.x,n.y);
    if(d<104)consider(d,{label:n.kind==="wood"?"Coletar madeira 🪵":"Coletar sucata 🔩",act:"node",node:n});
  });
  fuelItems.forEach(function(f){
    if(f.taken||player.hasFuel)return;
    var d=dist(player.x,player.y,f.x,f.y);
    if(d<96)consider(d,{label:"Pegar o combustível",act:"fuel",fuel:f});
  });
  structures.forEach(function(st){
    var d=dist(player.x,player.y,st.x,st.y);
    if(st.kind==="chest"&&d<104)consider(d,{label:"Baú: guardar/retirar suprimentos",act:"chest",st:st});
    if(st.kind==="workbench"&&d<112)consider(d,{label:"Bancada: fabricar itens",act:"craft"});
    if(st.kind==="campfire"&&d<104)consider(d,{label:"Descansar na fogueira (recupera vida)",act:"rest",st:st});
    if(d<96)consider(d+34,{label:"Desmontar "+BUILD_DEFS[st.kind].name+" (recupera metade da madeira)",act:"demolish",st:st});
  });
  for(var wbi=0;wbi<workbenchStatics.length;wbi++){
    var wo=workbenchStatics[wbi];
    var wd2=dist(player.x,player.y,wo.x,wo.y);
    if(wd2<112)consider(wd2,{label:"Bancada da oficina: fabricar itens",act:"craft"});
  }
  var dm=dist(player.x,player.y,moto.x,moto.y);
  if(dm<116){
    if(!moto.hasFuel&&player.hasFuel)consider(dm-30,{label:"Encher o tanque da moto",act:"fill"});
    else if(!moto.hasFuel)consider(dm-30,{label:"A moto precisa de combustível",act:"needFuel"});
    else consider(dm-30,{label:"Montar na moto e fugir!",act:"mount"});
  }
  return best;
}
function doInteract(){
  var it=currentInteract();if(!it)return;
  stats.items++;
  if(it.act==="weapon"){
    it.wp.taken=true;
    var w=WEAPONS[it.wp.weapon];
    player.owned[it.wp.weapon]=true;
    if(w.ammo&&it.wp.ammo)player.ammo[w.ammo]+=it.wp.ammo;
    if(w.kind!=="melee")player.mags[it.wp.weapon]=Math.min(w.mag,player.ammo[w.ammo]);
    player.weapon=it.wp.weapon;
    sfxWeapon();
    toast(w.icon+" Nova arma: "+w.name+"! Q troca de arma."+
      (it.wp.weapon==="bow"?" Silenciosa — perfeita para a floresta.":
       it.wp.weapon==="rifle"?" Botão direito mira com zoom e laser.":
       it.wp.weapon==="shotgun"?" Devastadora de perto.":
       it.wp.weapon==="smg"?" Automática: segure o clique.":" Rápida e silenciosa."),4);
    floater(player.x,player.y,w.icon+" "+w.name.toUpperCase(),"#ffb454");
    checkMissions();
  }else if(it.act==="crate"){
    it.crate.opened=true;stats.loot++;sfxPickup();
    var mult=it.crate.rarity==="epico"?3:it.crate.rarity==="raro"?2:1;
    var labels={food:"comida 🍞",water:"água 💧",med:"curativo 🩹",wood:"madeira 🪵",metal:"metal 🔩",
      cloth:"pano 🧵",gas:"gasolina ⛽",grenade:"granada 💣"};
    stats.items++;
    if(it.crate.type==="ammo"){
      var qty=8*mult;player.ammo[it.crate.ammoType]+=qty;
      floater(it.crate.x,it.crate.y,"+"+qty+" "+AMMO_NAMES[it.crate.ammoType],"#ffd98f");
    }else if(it.crate.type==="wood"){
      player.res.wood+=6*mult;floater(it.crate.x,it.crate.y,"+"+(6*mult)+" madeira 🪵","#c8a878");
    }else if(it.crate.type==="metal"){
      player.res.metal+=4*mult;floater(it.crate.x,it.crate.y,"+"+(4*mult)+" metal 🔩","#c8cfd4");
    }else if(it.crate.type==="cloth"){
      player.res.cloth+=2*mult;floater(it.crate.x,it.crate.y,"+"+(2*mult)+" pano 🧵","#c8b8d8");
    }else if(it.crate.type==="gas"){
      player.res.gas+=1*mult;floater(it.crate.x,it.crate.y,"+"+mult+" gasolina ⛽ (molotov!)","#ffb454");
    }else if(it.crate.type==="grenade"){
      player.items.grenade+=mult;floater(it.crate.x,it.crate.y,"+"+mult+" granada 💣","#93c25e");
    }else{
      player.items[it.crate.type]+=mult;
      floater(it.crate.x,it.crate.y,"+"+mult+" "+labels[it.crate.type],"#93c25e");
    }
    burst(it.crate.x,it.crate.y,34,10,["#c8a44a","#8a6a40"],120,4,0.5);
  }else if(it.act==="node"){
    it.node.amount--;sfxChop();
    if(it.node.kind==="wood"){player.res.wood+=4;floater(it.node.x,it.node.y,"+4 madeira 🪵","#c8a878");}
    else{player.res.metal+=3;floater(it.node.x,it.node.y,"+3 metal 🔩","#c8cfd4");}
    burst(it.node.x,it.node.y,26,9,["#c8a878","#8a93a8"],110,4.5,0.55);
    if(it.node.amount<=0&&it.node.solidRef)it.node.solidRef.disabled=true;
  }else if(it.act==="fuel"){
    it.fuel.taken=true;player.hasFuel=true;sfxPickup();
    toast("⛽ Combustível na mão! A moto espera na estrada rural, a sudoeste (marcador no minimapa).",4);
    floater(player.x,player.y,"⛽ COMBUSTÍVEL","#ffb454");
    updateObjective();
  }else if(it.act==="fill"){
    moto.hasFuel=true;player.hasFuel=false;sfxDrink();
    toast("🏍️ Tanque cheio! Monte na moto — o motor vai atrair todos eles.",4);
    updateObjective();
  }else if(it.act==="needFuel"){
    toast("⛽ Sem combustível ela não sai do lugar. Há galões na casa de tijolos e no posto de gasolina.",3.8);
    tone(300,0.15,"square",0.06,220);
  }else if(it.act==="npc"){
    openDialogue(it.npc);
  }else if(it.act==="questItem"){
    questItem.taken=true;sfxPickup();
    toast("🎒 Mochila da Marta na mão! Leve de volta para a cabana, a sudoeste daqui.",4.5);
    floater(player.x,player.y,"🎒 MOCHILA","#ffb454");
  }else if(it.act==="fillCar"){
    car.fuel=clamp(car.fuel+62,0,100);player.hasFuel=false;sfxDrink();
    toast("🚗 Tanque do carro abastecido: "+Math.round(car.fuel)+"%.",3.6);
  }else if(it.act==="needFuelCar"){
    toast("⛽ Carro seco. Pegue um galão na casa de tijolos ou no posto e volte.",3.8);
    tone(300,0.15,"square",0.06,220);
  }else if(it.act==="driveCar"){
    player.riding=true;player.vehicle="car";player.crouch=false;
    player.x=car.x;player.y=car.y;car.speed=0;car.face=player.aim;
    sfxMotoStart();emitNoise(car.x,car.y,980);
    toast(isTouch?"🚗 Joystick esquerdo dirige. Atropelar funciona — buzina 📯 chama a horda!":
      "🚗 WASD dirige · N buzina (chama a horda!) · fuja para o sul pela ponte da avenida.",4.5);
    updateObjective();
  }else if(it.act==="mount"){
    player.riding=true;player.vehicle="moto";player.crouch=false;
    player.x=moto.x;player.y=moto.y;moto.speed=0;
    moto.face=player.aim;sfxMotoStart();emitNoise(moto.x,moto.y,1050);
    toast(isTouch?"🏍️ Acelere com o joystick esquerdo para o sul, cruzando a ponte!":"🏍️ WASD pilota — fuja para o sul, cruzando a ponte!",4);
    updateObjective();
  }else if(it.act==="dismount"){
    var veh=player.vehicle==="car"?car:moto;
    player.riding=false;player.vehicle=null;veh.speed=0;
    var placed=false;
    for(var da=0;da<12&&!placed;da++){
      var dang=veh.face+Math.PI/2+da/12*Math.PI*2;
      var ddx=veh.x+Math.cos(dang)*(veh===car?104:66);
      var ddy=veh.y+Math.sin(dang)*(veh===car?104:66);
      if(!hitsSolid(ddx,ddy,player.r,true,{self:player})){
        player.x=ddx;player.y=ddy;placed=true;
      }
    }
    if(!placed){
      var fs=freeSpot(veh.x+120,veh.y+120,player.r,true);
      player.x=fs.x;player.y=fs.y;
    }
    updateObjective();saveGame(true);
  }else if(it.act==="chest"){
    var st=it.st,storedTotal=st.stored.food+st.stored.water+st.stored.med;
    var carrying=player.items.food+player.items.water+player.items.med;
    if(carrying>0&&storedTotal===0){
      st.stored.food=player.items.food;st.stored.water=player.items.water;st.stored.med=player.items.med;
      player.items.food=0;player.items.water=0;player.items.med=0;
      toast("📦 Suprimentos guardados no baú: 🍞"+st.stored.food+" 💧"+st.stored.water+" 🩹"+st.stored.med,3.4);
    }else if(storedTotal>0){
      player.items.food+=st.stored.food;player.items.water+=st.stored.water;player.items.med+=st.stored.med;
      st.stored={food:0,water:0,med:0};
      toast("📦 Suprimentos retirados do baú.",3);
    }else toast("📦 Baú vazio. Traga comida, água e curativos para guardar.",3);
    sfxPickup();
  }else if(it.act==="craft"){
    openCraft();
  }else if(it.act==="demolish"){
    var dst=it.st,ddef=BUILD_DEFS[dst.kind];
    var back=Math.floor(ddef.wood/2);
    player.res.wood+=back;
    if(dst.solidRef)dst.solidRef.disabled=true;
    if(dst.kind==="chest"&&(dst.stored.food||dst.stored.water||dst.stored.med)){
      player.items.food+=dst.stored.food;player.items.water+=dst.stored.water;player.items.med+=dst.stored.med;
    }
    structures=structures.filter(function(s2){return s2!==dst;});
    sfxChop();
    burst(dst.x,dst.y,30,16,["#8a6a40","#c8a878"],140,5,0.6);
    toast("🔨 "+ddef.name+" desmontado(a). +"+back+" madeira recuperada.",2.8);
  }else if(it.act==="rest"){
    if(player.hp>92)toast("🔥 Você já está bem. O calor da fogueira mantém os mortos a distância.",3);
    else{
      player.hp=clamp(player.hp+26,0,100);sfxHeal();
      floater(player.x,player.y,"🔥 +vida","#ffb454");
      toast("🔥 Você descansou junto ao fogo e recuperou vida.",3);
    }
  }
  updateHUD();
}

/* ================= IA dos zumbis ================= */
function moveToward(e,tx,ty,screenSpeed,dt){
  var dx=tx-e.x,dy=ty-e.y,d=Math.sqrt(dx*dx+dy*dy);
  if(d<4){
    e.moving=false;
    e._vx=damp(e._vx||0,0,10,dt);e._vy=damp(e._vy||0,0,10,dt);
    return true;
  }
  dx/=d;dy/=d;
  /* travou num obstaculo: contorna pelo lado por um instante */
  e._detourT=Math.max(0,(e._detourT||0)-dt);
  var detouring=e._detourT>0;
  var mx=dx,my=dy;
  if(e._detourT>0){
    var side=e._detourSide||1;
    mx=dx*0.35-dy*side;my=dy*0.35+dx*side;
    var ml=Math.sqrt(mx*mx+my*my)||1;mx/=ml;my/=ml;
  }
  var mag=Math.sqrt(Math.pow((mx-my)/2,2)+Math.pow((mx+my)/4,2))||0.4;
  /* velocidade com inercia: acelera, freia e curva suave em vez de
     ligar/desligar e girar seco (era o deslize de foto) */
  var wantVx=mx*screenSpeed/mag,wantVy=my*screenSpeed/mag;
  var accel=e.type==="runner"?8.5:e.brute?4.2:6.2;
  e._vx=damp(e._vx||0,wantVx,accel,dt);
  e._vy=damp(e._vy||0,wantVy,accel,dt);
  var stepX=e._vx*dt,stepY=e._vy*dt;
  var stepLen=Math.sqrt(stepX*stepX+stepY*stepY);
  if(stepLen>d&&d>26){stepX*=d/stepLen;stepY*=d/stepLen;stepLen=d;}
  var ox=e.x,oy=e.y;
  collide(e,e.x+stepX,e.y+stepY);
  var movedX=e.x-ox,movedY=e.y-oy;
  e.blocked=Math.abs(movedX)+Math.abs(movedY)<stepLen*0.3;
  if(e.blocked){
    e._vx*=0.55;e._vy*=0.55; /* nao fica empurrando a parede */
    e._stuckT=(e._stuckT||0)+dt;
    if(e._stuckT>0.22&&e._detourT<=0){
      e._stuckT=0;e._detourT=0.8;
      if(!e._detourSide)e._detourSide=(e.seed!==undefined&&e.seed<0.5)?-1:1;
      if(e._detourFailed){e._detourSide*=-1;e._detourFailed=false;}
    }
    if(detouring&&e._detourT<0.6)e._detourFailed=true;
  }else{e._stuckT=0;if(e._detourT<=0)e._detourFailed=false;}
  /* rosto segue a velocidade real; parado, olha para o alvo */
  if(Math.abs(e._vx)+Math.abs(e._vy)>14)e.face=Math.atan2(e._vy,e._vx);
  else e.face=Math.atan2(dy,dx);
  e.moving=true;
  /* fase do passo pela distancia de tela realmente percorrida */
  var sdx=(movedX-movedY)/2,sdy=(movedX+movedY)/4;
  e.walk+=Math.sqrt(sdx*sdx+sdy*sdy)/46;
  return d<26;
}
function nearestStructure(x,y,maxD){
  var best=null,bd=maxD;
  structures.forEach(function(st){
    var d=dist(x,y,st.x,st.y);
    if(d<bd){bd=d;best=st;}
  });
  return best;
}
/* comeco de jogo novo: 45s de graca — zumbi so percebe de muito perto,
   para o jogador se orientar sem ser cercado ao acordar no cemiterio */
function graceActive(){return typeof stats!=="undefined"&&stats&&stats.time<75&&nightCount===0;}
function updateZombie(zn,dt,now){
  zn.atkCd-=dt;zn.structCd-=dt;zn.hurtT=Math.max(0,zn.hurtT-dt);
  zn.atkT=Math.max(0,(zn.atkT||0)-dt);
  zn.slowT=Math.max(0,(zn.slowT||0)-dt);
  zn._px=zn.x;zn._py=zn.y;
  if(zn.hp<=0){tickCorpse(zn,dt);return;}
  applyKnockback(zn,dt);
  var d=dist(zn.x,zn.y,player.x,player.y);
  if(state==="playing"&&player.hp>0){
    var dark=darkness();
    var sight=dark<0.5?290:240;
    if(weather.kind==="neblina")sight*=1-0.35*weather.intensity;
    if(weather.kind==="chuva")sight*=1-0.15*weather.intensity;
    var toPlayer=Math.atan2(player.y-zn.y,player.x-zn.x);
    if(player.flashlight&&!player.riding){
      var beamAng=Math.atan2(zn.y-player.y,zn.x-player.x);
      var inBeam=d<380&&Math.abs(angDiff(beamAng,player.aim))<0.38;
      sight=inBeam?390:sight+22;
    }
    if(player.riding)sight=Math.max(sight,520);
    if(player.crouch&&!player.riding)sight*=player.flashlight?0.72:0.52;
    if(!player.flashlight&&dark>0.55&&!player.riding)sight*=0.78;
    if(player.lanternUp&&player.flashlight)sight+=36;
    var sees=d<sight&&(d<(player.crouch?52:100)||Math.abs(angDiff(toPlayer,zn.face))<1.08)&&!losBlocked(zn.x,zn.y,player.x,player.y);
    if(sees&&graceActive()&&d>135&&zn.state!=="chase")sees=false;
    if(sees&&zn.state!=="chase"&&d>(player.crouch?46:74)&&!player.riding){
      /* detecção gradual: o olho enche antes do zumbi ter certeza */
      var rate=(1.05-d/Math.max(1,sight))*(player.crouch?0.42:1)*(player.flashlight?1.1:0.8);
      if(graceActive())rate*=0.45;
      if(zn.boss)rate*=1.5;
      zn.detect=clamp(zn.detect+dt*Math.max(0.10,rate),0,1);
      zn.face+=angDiff(toPlayer,zn.face)*Math.min(1,dt*2.4);
      if(zn.detect<1)sees=false;
    }
    if(!sees&&zn.state!=="chase")zn.detect=Math.max(0,zn.detect-dt*0.34);
    if(sees){
      zn.detect=1;
      if(zn.state!=="chase"&&!warned.seen){
        warned.seen=true;
        toast(zn.type==="runner"?"🏃 Um corredor te viu — ele é rápido!":
          zn.type==="spitter"?"🤢 Um cuspidor de ácido te viu — mantenha distância!":
          zn.type==="armored"?"🛡️ Um blindado te viu — mire crítico ou use a espingarda!":
          "🧟 Um zumbi te viu! Corra ou lute.",3.2);
      }
      if(zn.state!=="chase"&&!zn.boss){
        var myAng=Math.atan2(zn.y-player.y,zn.x-player.x),bestSlot=myAng,bestScore=-1;
        for(var slotI=0;slotI<12;slotI++){
          var candA=slotI/12*6.283,score=Math.cos(angDiff(candA,myAng));
          for(var slotJ=0;slotJ<zombies.length;slotJ++){
            var other=zombies[slotJ];
            if(other!==zn&&other.hp>0&&other.state==="chase"&&other.slot!==undefined)
              score-=Math.max(0,1-Math.abs(angDiff(candA,other.slot))/0.55)*1.6;
          }
          if(score>bestScore){bestScore=score;bestSlot=candA;}
        }
        zn.slot=bestSlot;
      }
      zn.state="chase";zn.lastX=player.x;zn.lastY=player.y;zn.loseT=0;
    }else if(zn.state==="chase"){
      zn.loseT+=dt;
      if(zn.loseT>3.8){zn.state="investigate";zn.tx=zn.lastX;zn.ty=zn.lastY;zn.wait=0;}
    }
  }
  zn.groanT-=dt;
  if(zn.groanT<=0){
    zn.groanT=rand(4,13);
    if(d<800)sfxGroan(clamp(0.15*(1-d/800),0.012,0.15)*(zn.brute?1.7:1),zn.brute);
  }
  zn.moving=false;
  var t=ZOMBIE_TYPES[zn.type];
  if(zn.state==="chase"&&state==="playing"){
    /* atacar construção que bloqueia o caminho até o jogador */
    var stNear=nearestStructure(zn.x,zn.y,zn.brute?105:86);
    var structBlocks=stNear&&d>105&&
      Math.abs(angDiff(Math.atan2(stNear.y-zn.y,stNear.x-zn.x),
                       Math.atan2(player.y-zn.y,player.x-zn.x)))<0.9;
    if(structBlocks){
      zn.face=Math.atan2(stNear.y-zn.y,stNear.x-zn.x);
      zn.moving=true;zn.walk+=dt*1.6;
      if(zn.structCd<=0){
        zn.structCd=zn.brute?0.9:1.05;zn.atkT=zn.atkDur=zn.brute?0.5:0.38;
        damageStructure(stNear,zn.boss?85:zn.brute?34:zn.type==="armored"?15:10);
        sfxMeleeHit();
        if(!warned.baseAttack){
          warned.baseAttack=true;
          toast("🧱 Os zumbis estão atacando suas construções!",3.4);
        }
      }
    }else if(zn.type==="spitter"&&d<430&&!losBlocked(zn.x,zn.y,player.x,player.y)){
      /* cuspidor mantém distância e cospe ácido */
      zn.face=Math.atan2(player.y-zn.y,player.x-zn.x);
      var spitSpd=(zn.slowT>0?0.45:1)*(zn.hurtT>0.16?0.45:1);
      if(d<215)moveToward(zn,zn.x-(player.x-zn.x),zn.y-(player.y-zn.y),62*spitSpd,dt);
      else if(d>340)moveToward(zn,player.x,player.y,t.chase*spitSpd,dt);
      zn.spitCd-=dt;
      if(zn.spitCd<=0&&d>120){
        zn.spitCd=rand(2.2,3);zn.atkT=zn.atkDur=0.34;
        var ang=Math.atan2(player.y-zn.y,player.x-zn.x)+rand(-0.06,0.06);
        var mag=Math.sqrt(Math.pow((Math.cos(ang)-Math.sin(ang))/2,2)+
          Math.pow((Math.cos(ang)+Math.sin(ang))/4,2))||0.4;
        var sp=430/mag;
        spawnAcid(zn.x+Math.cos(ang)*26,zn.y+Math.sin(ang)*26,
          Math.cos(ang)*sp,Math.sin(ang)*sp,1.15);
        sfxSpit();
      }
      if(d<52&&zn.atkCd<=0){zn.atkCd=0.95;zn.atkT=zn.atkDur=0.38;
        damagePlayer(t.dmg,false,zn.x,zn.y);}
    }else{
      var tx=zn.loseT>0.4?zn.lastX:player.x,ty=zn.loseT>0.4?zn.lastY:player.y;
      var reach=zn.brute?62:44;
      if(zn.loseT<=0.4&&d<300&&!zn.boss){
        /* cerco em volta em vez de empilhar no mesmo ponto: o alvo
           desliza do jogador para o slot do anel conforme aproxima */
        var ringR=zn.r+38+(zn.type==="crawler"?6:0),ringK=smooth(320,170,d);
        var slotA=zn.slot!==undefined?zn.slot:0;
        tx=lerp(tx,player.x+Math.cos(slotA)*ringR,ringK);
        ty=lerp(ty,player.y+Math.sin(slotA)*ringR,ringK);
      }
      var chaseSpeed=t.chase*(zn.slowT>0?0.45:1)*(zn.hurtT>0.16?0.45:1);
      if(zn.boss){
        zn.bossCd-=dt;zn.chargeCd-=dt;
        if(zn.chargeT>0){zn.chargeT-=dt;chaseSpeed=315;
          if(Math.random()<dt*26)burst(zn.x,zn.y,8,2,
            ["#8a7a5e","#6b5a44"],110,6,0.6,60);}
        else if(zn.chargeCd<=0&&d>210&&d<560&&!losBlocked(zn.x,zn.y,player.x,player.y)){
          zn.chargeT=0.95;zn.chargeCd=5.2;
          sfxGroan(0.22,true);shake=Math.max(shake,5);
          toast("☠️ O DEVORADOR ESTÁ INVESTINDO — SAIA DA FRENTE!",2.6);
        }
        if(zn.bossCd<=0){
          zn.bossCd=9;
          sfxHorde();shake=Math.max(shake,7);
          toast("☠️ O Devorador rugiu e chamou reforços!",3.4);
          for(var bi=0;bi<4;bi++){
            var ba=rand(0,6.29),br2=rand(340,520);
            var bx=clamp(zn.x+Math.cos(ba)*br2,120,WORLD.w-120);
            var by=clamp(zn.y+Math.sin(ba)*br2,120,WORLD.h-120);
            if(tileKind(bx,by)==="water")continue;
            var mspot=freeSpot(bx,by,18,false);
            var minion=makeZombie(bi%2?"runner":"common",mspot.x,mspot.y);
            minion.state="chase";minion.lastX=player.x;minion.lastY=player.y;
            zombies.push(minion);
          }
        }
      }
      if(d>reach||dist(zn.x,zn.y,tx,ty)>20)moveToward(zn,tx,ty,chaseSpeed,dt);
      else zn.face=Math.atan2(player.y-zn.y,player.x-zn.x);
      if(d<(zn.brute?82:56)&&zn.atkCd<=0&&player.hp>0){
        zn.atkCd=zn.brute?1.15:zn.type==="runner"?0.62:0.92;
        zn.atkT=zn.atkDur=zn.brute?0.5:zn.type==="runner"?0.3:0.38;
        damagePlayer(t.dmg,false,zn.x,zn.y);
        zn.walk+=0.4;
      }
    }
  }else if(zn.state==="investigate"){
    if(moveToward(zn,zn.tx,zn.ty,66,dt)){
      zn.wait+=dt;zn.face+=Math.sin(now*1.3+zn.seed*9)*dt*1.6;
      if(zn.wait>2.2){zn.state="wander";zn.wait=0;}
    }
  }else{
    zn.wait-=dt;
    if(zn.wait<=0){
      zn.tx=clamp(zn.hx+rand(-240,240),110,WORLD.w-110);
      zn.ty=clamp(zn.hy+rand(-240,240),110,WORLD.h-110);
      if(graceActive()&&dist(zn.tx,zn.ty,player.x,player.y)<380){zn.tx=zn.hx;zn.ty=zn.hy;}
      zn.wait=rand(2.5,6);
    }
    if(dist(zn.x,zn.y,zn.tx,zn.ty)>30)moveToward(zn,zn.tx,zn.ty,t.wander,dt);
  }
  /* corpo vira suave e a animacao sabe a velocidade real de tela */
  if(zn.faceSm==null)zn.faceSm=zn.face;
  zn.faceSm=dampAng(zn.faceSm,zn.face,zn.type==="runner"?7.5:zn.brute?3.4:5.2,dt);
  if(dt>0){
    var zdx=zn.x-zn._px,zdy=zn.y-zn._py;
    var zsdx=(zdx-zdy)/2,zsdy=(zdx+zdy)/4;
    var zspd=Math.sqrt(zsdx*zsdx+zsdy*zsdy)/dt;
    zn.spdSm=damp(zn.spdSm||0,zspd,8,dt);
  }
  if(!zn.moving){zn._vx=damp(zn._vx||0,0,9,dt);zn._vy=damp(zn._vy||0,0,9,dt);}
  if(zn.moving&&zn.brute&&Math.random()<dt*6) /* passo pesado levanta poeira */
    burst(zn.x,zn.y,4,1,["#8a7a5e","#6b5a44"],50,5,0.55,50);
}
function separateZombies(near){
  for(var pass=0;pass<2;pass++)
  for(var i=0;i<near.length;i++){
    var zn=near[i];
    if(zn.hp<=0)continue;
    for(var j=i+1;j<near.length;j++){
      var o=near[j];
      if(o.hp<=0)continue;
      var dx=zn.x-o.x,dy=zn.y-o.y,min=zn.r+o.r+30;
      if(dx>min||dx<-min||dy>min||dy<-min)continue;
      var dd=Math.sqrt(dx*dx+dy*dy);
      if(dd<0.1){ /* exatamente empilhados: separa pelo slot */
        var sa=(zn.slot||0)-(o.slot||0);
        dx=Math.cos(sa||1);dy=Math.sin(sa||1);dd=1;
      }
      if(dd<min){
        var push=(min-dd)*0.62;
        var px=dx/dd*push,py=dy/dd*push;
        if(!hitsSolid(zn.x+px,zn.y+py,zn.r,false,{self:zn})){zn.x+=px;zn.y+=py;}
        if(!hitsSolid(o.x-px,o.y-py,o.r,false,{self:o})){o.x-=px;o.y-=py;}
      }
    }
  }
}
function separateBodies(){
  if(player.riding||player.hp<=0)return;
  function pushPair(a,b,wa,wb){
    var dd=dist(a.x,a.y,b.x,b.y),min=a.r+b.r+2;
    if(dd<0.1||dd>=min)return;
    var push=(min-dd),ux=(a.x-b.x)/dd,uy=(a.y-b.y)/dd;
    var ax=a.x+ux*push*wa,ay=a.y+uy*push*wa;
    var bx=b.x-ux*push*wb,by=b.y-uy*push*wb;
    if(!hitsSolid(ax,ay,a.r,!!a.isPlayer,collideOpts(a))){a.x=ax;a.y=ay;}
    if(!hitsSolid(bx,by,b.r,!!b.isPlayer,collideOpts(b))){b.x=bx;b.y=by;}
  }
  zombies.forEach(function(zn){
    if(zn.hp<=0||dist(zn.x,zn.y,player.x,player.y)>160)return;
    pushPair(player,zn,0.35,0.65);
  });
  npcs.forEach(function(n){
    if(dist(n.x,n.y,player.x,player.y)<160)pushPair(player,n,0.4,0.6);
    zombies.forEach(function(zn){
      if(zn.hp>0&&dist(zn.x,zn.y,n.x,n.y)<130)pushPair(n,zn,0.4,0.6);
    });
  });
  for(var i=0;i<npcs.length;i++)for(var j=i+1;j<npcs.length;j++)
    pushPair(npcs[i],npcs[j],0.5,0.5);
}
function spawnHorde(){
  nightCount++;
  var count=nightCount===1?7:Math.min(10+nightCount*3,26);
  var types=["common","common","runner","crawler","spitter","common","runner","armored"];
  for(var i=0;i<count;i++){
    var ang=rand(0,6.29),r=rand(780,1020);
    var x=clamp(player.x+Math.cos(ang)*r,120,WORLD.w-120);
    var y=clamp(player.y+Math.sin(ang)*r,120,WORLD.h-120);
    if(tileKind(x,y)==="water")continue;
    var type=i===count-1&&nightCount>=2?"brute":types[Math.floor(Math.random()*types.length)];
    var hspot=freeSpot(x,y,ZOMBIE_TYPES[type].r,false);
    var zn=makeZombie(type,hspot.x,hspot.y);
    zn.state="chase";zn.lastX=player.x;zn.lastY=player.y;zn.horde=true;
    zombies.push(zn);
  }
  toast("🌙 A HORDA DA NOITE "+nightCount+" ESTÁ VINDO! Defenda-se — ou corra para sua base!",5);
  sfxHorde();shake=Math.max(shake,6);
  if(nightCount%3===0&&(!bossRef||bossRef.hp<=0)){
    var bang=rand(0,6.29),brad=rand(860,1020);
    var bx2=clamp(player.x+Math.cos(bang)*brad,140,WORLD.w-140);
    var by2=clamp(player.y+Math.sin(bang)*brad,140,WORLD.h-140);
    if(tileKind(bx2,by2)==="water"){bx2=player.x+700;by2=player.y-500;}
    var bspot=freeSpot(bx2,by2,ZOMBIE_TYPES.boss.r,false);
    bossRef=makeZombie("boss",bspot.x,bspot.y);
    bossRef.state="chase";bossRef.lastX=player.x;bossRef.lastY=player.y;bossRef.horde=true;
    zombies.push(bossRef);
    setTimeout(function(){
      if(state==="playing")toast("☠️☠️ O DEVORADOR DA TERCEIRA NOITE CHEGOU. Ele investe, ruge e chama reforços — fuja ou lute com tudo!",6);
    },2600);
    updateBossBar();
  }
}
/* ================= atualização ================= */
var motoNoiseT=0,emberT=0,mmT=0,hudT=0,ambientT=0,tutorialStage=0;
var shakingTrees=[],nearZombies=[],interactT=0,interactSig=null;
function update(dt,now){
  var pw=0;
  for(var ppi=0;ppi<particles.length;ppi++){
    var pt=particles[ppi];
    pt.life-=dt;pt.x+=pt.vx*dt;pt.y+=pt.vy*dt;pt.z+=pt.vz*dt;pt.vz-=pt.grav*dt;
    if(pt.leaf){pt.rot+=dt*3;pt.x+=Math.sin(now*2+pt.z)*22*dt;}
    if(pt.z<0){pt.z=0;pt.vz*=-0.3;pt.vx*=0.7;pt.vy*=0.7;}
    if(pt.life>0)particles[pw++]=pt;else particlePool.push(pt);
  }
  particles.length=pw;
  var fw=0;
  for(var ffi3=0;ffi3<floaters.length;ffi3++){
    var fl=floaters[ffi3];
    fl.life-=dt;fl.rise+=dt*34;
    if(fl.life>0)floaters[fw++]=fl;else floaterPool.push(fl);
  }
  floaters.length=fw;
  muzzleT=Math.max(0,muzzleT-dt);shake=Math.max(0,shake-dt*26);
  var kickDec=Math.exp(-dt*11);camKick.x*=kickDec;camKick.y*=kickDec;
  for(var shi=shakingTrees.length-1;shi>=0;shi--){
    var sho=shakingTrees[shi];sho.shakeT-=dt;
    if(sho.shakeT<=0){shakingTrees[shi]=shakingTrees[shakingTrees.length-1];shakingTrees.pop();}
  }
  structures.forEach(function(st){st.hurtT=Math.max(0,st.hurtT-dt);});
  if(toastT>0){toastT-=dt;if(toastT<=0)$("toast").style.opacity=0;}
  emberT-=dt;
  if(emberT<=0){
    emberT=0.14;
    if(inView(2335,905,520))
      spawnParticle(2335+rand(-12,12),905+rand(-8,8),rand(44,60),rand(-14,20),rand(-10,10),
        rand(36,74),rand(0.7,1.5),1.5,rand(2.4,4.4),
        Math.random()<0.6?"#ffb454":"#ff7a30",-30);
    for(var cfi=0;cfi<structures.length;cfi++){var st2=structures[cfi];
      if(st2.kind!=="campfire"||!inView(st2.x,st2.y,520))continue;
      spawnParticle(st2.x+rand(-14,14),st2.y+rand(-10,10),rand(30,48),rand(-14,20),rand(-10,10),
        rand(38,78),rand(0.7,1.5),1.5,rand(2.4,4.6),
        Math.random()<0.6?"#ffb454":"#ff7a30",-30);
      if(Math.random()<0.4)spawnParticle(st2.x,st2.y,rand(56,76),rand(2,14),rand(-4,4),
        rand(26,44),rand(1.4,2.4),2.4,rand(7,12),"rgba(180,185,195,0.5)",-12,true);
    }
  }
  /* clima */
  weather.t-=dt;
  if(weather.t<=0){
    var roll=Math.random();
    weather.kind=roll<0.52?"limpo":roll<0.78?"chuva":"neblina";
    weather.t=rand(75,150);
    if(state==="playing"&&weather.kind==="chuva")toast("🌧️ Começou a chover. O barulho da chuva abafa seus passos.",3.4);
    if(state==="playing"&&weather.kind==="neblina")toast("🌫️ Neblina fechando… zumbis enxergam menos, você também.",3.4);
  }
  var targetIntensity=weather.kind==="limpo"?0:1;
  weather.intensity=lerp(weather.intensity,targetIntensity,1-Math.exp(-dt*0.35));
  if(state==="menu"){
    cam.x=2400+Math.sin(now*0.04)*1500;
    cam.y=2400+Math.cos(now*0.033)*1400;
    player.aim=Math.sin(now*0.4)*1.2-0.6;
    player.aimTarget=player.aim;player.faceSm=player.aim;player.aimK=0;
    for(var mzi=0;mzi<zombies.length;mzi++){
      var mzn=zombies[mzi];
      var mdx=mzn.x-cam.x,mdy=mzn.y-cam.y,md2=mdx*mdx+mdy*mdy;
      if(md2<902500){mzn._aiAcc=0;updateZombie(mzn,dt,now);}
      else if(md2<2250000){
        mzn._aiAcc=(mzn._aiAcc||0)+dt;
        if(mzn._aiAcc>=0.15){var mdt=Math.min(mzn._aiAcc,0.5);mzn._aiAcc=0;updateZombie(mzn,mdt,now);}
      }
    }
    return;
  }
  if(state!=="playing"){
    for(var czi=0;czi<zombies.length;czi++)
      if(zombies[czi].hp<=0)tickCorpse(zombies[czi],dt);
    if(player.deadT>0){player.deadT+=dt;applyKnockback(player,dt);}
    engineUpdate(dt);
    return;
  }
  gameTime+=dt;stats.time+=dt;
  /* horda e amanhecer */
  var cycleIdx=Math.floor(gameTime/CYCLE),phase=cyclePhase();
  if(phase>=52&&phase<300&&hordeSpawnedCycle!==cycleIdx&&
     (cycleIdx>0||phase>=175)){ /* 1a noite: horda so depois de ~3min */
    hordeSpawnedCycle=cycleIdx;
    spawnHorde();
  }
  if(phase>=330&&phase<420&&!warned["dawn"+cycleIdx]){
    warned["dawn"+cycleIdx]=true;
    if(nightCount>stats.nights){
      stats.nights=nightCount;
      updateRecord();
      toast("🌅 Você sobreviveu à noite "+nightCount+"! Dia "+dayNumber()+" — explorar, saquear e construir."+
        ((nightCount+1)%3===0?" ⚠️ A próxima noite é a terceira: o Devorador vem. Prepare molotovs, armadilhas e uma base!":""),5.5);
      sfxDiscover();checkMissions();
    }else toast("🌅 Amanheceu. Hora de explorar e saquear com calma.",3.6);
  }
  /* tutorial curto */
  if(tutorialStage===0&&stats.time>9){tutorialStage=1;
    toast("🗺️ Siga o marcador laranja no minimapa — ou explore livre.",4);}
  else if(tutorialStage===1&&stats.time>24){tutorialStage=2;
    toast(isTouch?"🔨 Construa, abra o inventário e agache para se esconder.":"🔨 B constrói base · I inventário · C agacha furtivo · sobreviventes com ! têm missões.",4.5);}
  /* entrada de movimento */
  var ix=0,iy=0;
  if(keys["a"]||keys["arrowleft"])ix-=1;
  if(keys["d"]||keys["arrowright"])ix+=1;
  if(keys["w"]||keys["arrowup"])iy-=1;
  if(keys["s"]||keys["arrowdown"])iy+=1;
  var wantRun=!!keys["shift"];
  if(stickL.mag>0.14){ix=stickL.x;iy=stickL.y;wantRun=stickL.mag>0.86;}
  var ilen=Math.sqrt(ix*ix+iy*iy);
  if(ilen>1){ix/=ilen;iy/=ilen;ilen=1;}
  if(stickR.mag>0.22){
    var wd=worldDirFromScreen(stickR.x,stickR.y);
    player.aimTarget=Math.atan2(wd.y,wd.x);
  }else if(!isTouch){
    var ps=toScreen(player.x,player.y);
    var wd2=worldDirFromScreen((mouse.x-ps.x)/ZOOM,(mouse.y-ps.y)/ZOOM);
    if(Math.abs(wd2.x)+Math.abs(wd2.y)>4)player.aimTarget=Math.atan2(wd2.y,wd2.x);
  }else if(ilen>0.14&&!player.riding){
    var wd3=worldDirFromScreen(ix,iy);
    player.aimTarget=Math.atan2(wd3.y,wd3.x);
  }
  aiming=aiming||(isTouch&&stickR.mag>0.88&&player.weapon==="rifle");
  if(isTouch&&stickR.mag<=0.88)aiming=false;
  /* ===== estado de mira: segurar e mirar antes de atirar =====
     Joystick direito, botao direito, clique ou mover o mouse levantam
     a arma (aimK 0->1 em ~150ms); soltar abaixa suave. O tiro so sai
     com a arma levantada, sem travar: segurar o gatilho atira assim
     que ela chega na mira. */
  mouse.aimHold=Math.max(0,(mouse.aimHold||0)-dt);
  var firingInput=(mouse.down||stickR.mag>0.62)&&!player.riding&&!buildMode.on;
  var wantAim=!player.riding&&!buildMode.on&&
    (stickR.mag>0.22||aiming||mouse.down||(!isTouch&&(mouse.aimHold||0)>0));
  player.wantAim=wantAim;
  var aimTargetK=wantAim?1:(player.reloadT>0&&!player.riding?0.55:0);
  player.aimK=damp(player.aimK||0,aimTargetK,
    aimTargetK>(player.aimK||0)?(firingInput?15:12):6.5,dt);
  if(Math.abs(player.aimK-aimTargetK)<0.002)player.aimK=aimTargetK;
  /* mira e corpo giram suave (rapido mirando, calmo andando) */
  player.aim=dampAng(player.aim,player.aimTarget,wantAim?24:13,dt);
  var faceTarget=player.aim;
  if(!wantAim&&(player.aimK||0)<=0.35&&ilen>0.14&&!player.riding){
    var wdFace=worldDirFromScreen(ix,iy);
    faceTarget=Math.atan2(wdFace.y,wdFace.x);
  }
  player.faceSm=dampAng(player.faceSm!==undefined?player.faceSm:player.aim,
    faceTarget,wantAim?16:10,dt);
  player.crouchK=damp(player.crouchK||0,player.crouch&&!player.riding?1:0,11,dt);
  /* zoom de mira: leve ao levantar, forte na mira de precisao */
  zoomTarget=baseZoom*(aiming&&!player.riding?(player.weapon==="rifle"?1.42:1.16)
    :1+0.045*easeIO(player.aimK||0));
  ZOOM=lerp(ZOOM,zoomTarget,1-Math.exp(-dt*7));
  player.shotCd-=dt;player.swingT=Math.max(0,player.swingT-dt);
  player.equipT=Math.max(0,(player.equipT||0)-dt);
  player.hurtT=Math.max(0,player.hurtT-dt);
  player.hurtCd=Math.max(0,(player.hurtCd||0)-dt);
  if(player.poisonT>0){
    player.poisonT-=dt;
    player.hp-=dt*2.4;
    if(Math.random()<dt*6)burst(player.x,player.y,36,2,["#7dc24a","#a8e063"],60,4,0.4);
    if(player.hp<=0){player.hp=0;endGame(false);}
  }
  if(player.reloadT>0){
    player.reloadT-=dt;
    if(player.reloadT<=0){
      var w=WEAPONS[player.weapon];
      var take=Math.min(w.mag-player.mags[player.weapon],player.ammo[w.ammo]);
      player.mags[player.weapon]+=take;player.ammo[w.ammo]-=take;updateHUD();
    }
  }
  if(firingInput){
    var cw=WEAPONS[player.weapon];
    /* so atira com a arma ja levantada na mira (corpo a corpo levanta
       no proprio golpe); o gatilho segurado nao e consumido antes */
    var aimReady=cw.kind==="melee"||(player.aimK||0)>=0.85;
    if(aimReady){
      if(cw.auto||cw.kind==="melee"||!player.triggerHeld)fireWeapon();
      player.triggerHeld=true;
    }
  }else player.triggerHeld=false;
  /* mover */
  if(!player.riding)applyKnockback(player,dt);
  player.moving=false;player.running=false;
  if(player.riding){
    var veh=player.vehicle==="car"?car:moto;
    var isCar=player.vehicle==="car";
    var maxSpeed=isCar?640:425;
    if(isCar&&car.fuel<=0){
      car.speed=Math.max(0,car.speed-dt*220);
      if(ilen>0.14&&!warned.carDry){
        warned.carDry=true;
        toast("⛽ O carro morreu sem combustível! Desça (E) e busque um galão.",4);
      }
    }else if(ilen>0.14){
      var wd4=worldDirFromScreen(ix,iy);
      var targetFace=Math.atan2(wd4.y,wd4.x);
      veh.face+=angDiff(targetFace,veh.face)*Math.min(1,dt*(isCar?2.9:4.2));
      veh.speed=Math.min(maxSpeed,veh.speed+dt*(isCar?360:310)*ilen);
    }else veh.speed=Math.max(0,veh.speed-dt*(isCar?190:270));
    player.aim=veh.face;player.aimTarget=veh.face;player.faceSm=veh.face;
    player.vx=0;player.vy=0;player.lean=damp(player.lean||0,0,8,dt);
    if(veh.speed>4){
      var sd=screenDirFromWorld(Math.cos(veh.face),Math.sin(veh.face));
      var vel=worldDirFromScreen(sd.x,sd.y);
      var ox=veh.x,oy=veh.y;
      collide(veh,veh.x+vel.x*veh.speed*dt,veh.y+vel.y*veh.speed*dt);
      if(Math.abs(veh.x-ox)+Math.abs(veh.y-oy)<veh.speed*dt*0.25){
        veh.speed*=isCar?0.42:0.55;
        if(isCar&&veh.speed>120){shake=Math.max(shake,7);sfxMeleeHit();
          burst(veh.x,veh.y,30,12,["#c8cfd4","#ffb454"],150,4.5,0.5);}
      }
      stats.distance+=dist(ox,oy,veh.x,veh.y)/38;
      player.x=veh.x;player.y=veh.y;player.moving=true;player.walk+=dt*3;
      if(isCar)car.fuel=Math.max(0,car.fuel-dt*(0.55+veh.speed/maxSpeed*1.55));
      motoNoiseT-=dt;
      if(motoNoiseT<=0){motoNoiseT=0.45;emitNoise(veh.x,veh.y,isCar?1250:1100);}
      if(Math.random()<dt*24)burst(veh.x-Math.cos(veh.face)*34,veh.y-Math.sin(veh.face)*34,8,1,
        ["#8a7a5e","#6b5a44"],60,5,0.6,60);
      zombies.forEach(function(zn){
        var hitR=isCar?86:58;
        if(zn.hp>0&&veh.speed>(isCar?120:165)&&dist(veh.x,veh.y,zn.x,zn.y)<hitR){
          var dmg=isCar?(zn.boss?90:zn.brute?120:220):(zn.brute?45:98);
          damageZombie(zn,dmg,Math.cos(veh.face)*(isCar?86:54),Math.sin(veh.face)*(isCar?86:54),false);
          veh.speed*=isCar?0.88:0.7;shake=Math.max(shake,isCar?8:6);sfxMeleeHit();
          if(isCar)stats.items+=0;
        }
      });
      npcs.forEach(function(n){
        if(dist(veh.x,veh.y,n.x,n.y)<70){
          collide(n,n.x+Math.cos(veh.face)*90,n.y+Math.sin(veh.face)*90);
        }
      });
    }
    if(isCar){
      if(player.y>5430&&player.x>3220&&player.x<3580)endGame(true);
    }else if(player.y>5430&&player.x>370&&player.x<710)endGame(true);
  }else{
    /* a pe, com inercia: acelera, freia e curva suave; velocidade cai
       ao levantar a arma e ao agachar, sem salto */
    var aimEaseM=easeIO(player.aimK||0);
    var canRun=wantRun&&player.stam>2&&!aiming&&(player.aimK||0)<0.4&&
      !player.crouch&&ilen>0.14;
    player.running=canRun;
    player.runK=damp(player.runK||0,canRun?1:0,7,dt);
    var speed=canRun?252:lerp(lerp(160,104,aimEaseM),94,player.crouchK||0);
    var tvx=0,tvy=0,tsx=0;
    if(ilen>0.14){
      var vel2=worldDirFromScreen(ix,iy);
      /* zona morta remapeada: empurrar pouquinho anda pouquinho,
         sem o salto para 35% da velocidade que tinha antes */
      var analog=0.22+0.78*clamp((ilen-0.14)/0.86,0,1);
      tvx=vel2.x*speed*analog;tvy=vel2.y*speed*analog;
      tsx=(ix/ilen)*speed*analog;
      player._moveSd={x:ix/ilen,y:iy/ilen};
    }
    /* inclinacao: corpo entra na curva/aceleracao e no rumo da corrida */
    var curSx=((player.vx||0)-(player.vy||0))/2;
    var leanTarget=clamp((tsx-curSx)/1100,-0.13,0.13)+
      (ilen>0.14?(ix/ilen)*0.07*(player.runK||0):0);
    player.lean=damp(player.lean||0,leanTarget,8,dt);
    var reversing=(player.vx||0)*tvx+(player.vy||0)*tvy<0;
    var accelRate=ilen>0.14?(reversing?14:11):13;
    player.vx=damp(player.vx||0,tvx,accelRate,dt);
    player.vy=damp(player.vy||0,tvy,accelRate,dt);
    var pox=player.x,poy=player.y;
    collide(player,player.x+player.vx*dt,player.y+player.vy*dt);
    var mdx=player.x-pox,mdy=player.y-poy;
    var msdx=(mdx-mdy)/2,msdy=(mdx+mdy)/4;
    var screenDist=Math.sqrt(msdx*msdx+msdy*msdy);
    var actualSpeed=dt>0?screenDist/dt:0;
    player._spdSm=damp(player._spdSm||0,actualSpeed,10,dt);
    stats.distance+=dist(pox,poy,player.x,player.y)/38;
    player.moving=actualSpeed>14;
    player.walk+=screenDist/46; /* passo casado com o deslocamento */
    if(canRun&&player.moving)player.stam=Math.max(0,player.stam-dt*25);
    player.stepAcc+=screenDist;
    if(player.moving&&player.stepAcc>(canRun?104:player.crouch?64:82)){
      player.stepAcc=0;sfxStep(canRun);
      var noiseR=canRun?195:player.crouch?22:60;
      if(weather.kind==="chuva")noiseR*=1-0.45*weather.intensity;
      emitNoise(player.x,player.y,noiseR);
      if(canRun&&Math.random()<0.6)
        burst(player.x,player.y,4,1,["#8a7a5e","#6b5a44"],36,4,0.5,40);
    }
  }
  if(!player.running)player.stam=Math.min(100,player.stam+dt*17);
  /* portões abrem para o jogador */
  structures.forEach(function(st){
    if(st.kind==="gate"&&st.solidRef)
      st.solidRef.open=dist(player.x,player.y,st.x,st.y)<102;
  });
  /* fogueira: recuperação e luz que afasta zumbis comuns */
  var nearFire=structures.some(function(st){
    return st.kind==="campfire"&&dist(player.x,player.y,st.x,st.y)<190;
  });
  if(nearFire&&player.hp<100&&player.food>10&&player.water>10)
    player.hp=Math.min(100,player.hp+dt*1.5);
  /* sobrevivência */
  player.food=Math.max(0,player.food-dt*100/560);
  player.water=Math.max(0,player.water-dt*100/440);
  if(player.food<=0||player.water<=0){
    player.hp-=dt*1.7;
    if(!warned.starving){warned.starving=true;toast("⚠️ Você está passando mal de fome/sede — coma e beba algo!",4);}
    if(player.hp<=0){player.hp=0;endGame(false);}
  }
  if(player.food<22&&!warned.hungry){warned.hungry=true;toast("🍞 Fome apertando. Vasculhe caixas, mercadinho e casas — ou coma (tecla Z).",3.4);}
  if(player.water<22&&!warned.thirsty){warned.thirsty=true;toast("💧 Sede apertando. Beba água (tecla X).",3.4);}
  if(darkness()>0.6&&!warned.night){warned.night=true;
    toast("🌙 A noite fechou. Lanterna (F), fogueira e base valem ouro agora.",4.2);}
  discoverZoneAt(player.x,player.y,false);
  /* balas e flechas (compactacao no lugar, objeto volta ao pool) */
  var bw=0;
  for(var bbi=0;bbi<bullets.length;bbi++){
    var b=bullets[bbi],bAlive=true;
    b.life-=dt;
    for(var s2=0;s2<2&&bAlive;s2++){
      b.x+=b.vx*dt/2;b.y+=b.vy*dt/2;
      for(var i=0;i<zombies.length;i++){
        var zn=zombies[i];
        if(zn.hp<=0)continue;
        var zdx=b.x-zn.x,zdy=b.y-zn.y,zr=zn.r+7;
        if(zdx>zr||zdx<-zr||zdy>zr||zdy<-zr)continue;
        if(zdx*zdx+zdy*zdy<zr*zr){
          stats.hits++;
          var crit=Math.random()<(b.kind==="arrow"?0.22:0.16);
          damageZombie(zn,b.dmg*(crit?1.9:1),b.vx*0.012,b.vy*0.012,crit);
          if(b.pierce>0){b.pierce--;b.x+=b.vx*0.05;b.y+=b.vy*0.05;}
          else{bAlive=false;break;}
        }
      }
      if(!bAlive)break;
      for(var j=0;j<barrels.length;j++){
        var br=barrels[j];
        if(!br.dead&&Math.abs(b.x-br.x)<27&&Math.abs(b.y-br.y)<27&&
           dist(b.x,b.y,br.x,br.y)<27){explodeBarrel(br);bAlive=false;break;}
      }
      if(bAlive&&hitsSolid(b.x,b.y,3,false,{bullet:true})){
        burst(b.x,b.y,34,4,["#ffd98f","#c8cfd4","#8a93a8"],110,3.4,0.32,140);
        bAlive=false;
      }
    }
    if(bAlive&&b.life>0)bullets[bw++]=b;else bulletPool.push(b);
  }
  bullets.length=bw;
  /* ácido */
  var aw=0;
  for(var aai=0;aai<acid.length;aai++){
    var a2=acid[aai],aAlive=true;
    a2.life-=dt;a2.x+=a2.vx*dt;a2.y+=a2.vy*dt;
    if(Math.random()<dt*30*q().particles)
      spawnParticle(a2.x,a2.y,32,rand(-16,16),rand(-16,16),rand(-30,10),
        0.4,0.4,3.6,"#8ae063",160);
    if(dist(a2.x,a2.y,player.x,player.y)<26){
      damagePlayer(9,true,a2.x,a2.y);sfxAcidHit();
      burst(a2.x,a2.y,30,14,["#8ae063","#5da83a","#c8f090"],130,5,0.55);
      aAlive=false;
    }else if(hitsSolid(a2.x,a2.y,3,false,{bullet:true})){
      burst(a2.x,a2.y,26,9,["#8ae063","#5da83a"],100,4.5,0.5);
      aAlive=false;
    }
    if(aAlive&&a2.life>0)acid[aw++]=a2;else acidPool.push(a2);
  }
  acid.length=aw;
  /* IA por proximidade (otimizacao): perto = todo quadro; medio =
     tick de 0,12s; longe = dormindo com tick de 0,5s (acumula o dt,
     entao o comportamento percebido nao muda: nenhum zumbi longe
     enxerga o jogador, e quem persegue acorda ao se aproximar). */
  nearZombies.length=0;
  for(var zzi=0;zzi<zombies.length;zzi++){
    var zn2=zombies[zzi];
    var zdx2=zn2.x-player.x,zdy2=zn2.y-player.y;
    var d2=zdx2*zdx2+zdy2*zdy2;
    if(zn2.hp<=0){
      if(d2<1440000||zn2.deadT<2)tickCorpse(zn2,dt);else zn2.deadT+=dt;
      continue;
    }
    if(d2<902500){ /* <950: IA completa */
      zn2._aiAcc=0;nearZombies.push(zn2);updateZombie(zn2,dt,now);
    }else if(zn2.state==="chase"&&d2<2402500){ /* perseguindo <1550 */
      zn2._aiAcc=0;nearZombies.push(zn2);updateZombie(zn2,dt,now);
    }else{
      zn2._aiAcc=(zn2._aiAcc||0)+dt;
      var interval=zn2.state==="chase"?0.25:(d2<2402500?0.12:0.5);
      if(zn2._aiAcc>=interval){
        var adt=Math.min(zn2._aiAcc,0.5);zn2._aiAcc=0;
        updateZombie(zn2,adt,now);
        if(d2<2402500)nearZombies.push(zn2);
      }
    }
  }
  separateZombies(nearZombies);
  separateBodies();
  /* ambiente: folhas, poeira da lanterna */
  ambientT-=dt;
  if(ambientT<=0){
    ambientT=0.22;
    var zone=currentZone;
    var leafy=zone==="Floresta"||zone==="Mata sul"||zone==="Cemitério";
    if(Math.random()<q().particles*(leafy?1:0.32)){
      var gustA=windGust(now);
      spawnParticle(player.x+rand(-520,520),player.y+rand(-520,520),rand(90,170),
        rand(-8,30)*gustA,rand(-10,16),rand(-34,-18),rand(2.4,4),4,
        rand(4.5,7.5),["#7d8f4a","#a8843a","#5d7038"][Math.floor(Math.random()*3)],
        0,false,true,rand(0,6.29));
    }
    if(player.flashlight&&darkness()>0.4&&Math.random()<0.7){
      var da=player.aim+rand(-0.36,0.36),dd=rand(90,420);
      spawnParticle(player.x+Math.cos(da)*dd,player.y+Math.sin(da)*dd,rand(10,54),
        rand(-8,8),rand(-8,8),rand(-5,9),rand(0.8,1.6),1.6,
        rand(1.8,3),"rgba(255,230,180,0.8)",0);
    }
  }

  /* sobreviventes NPC */
  npcs.forEach(function(n){
    n.moving=false;n.hurtT=Math.max(0,(n.hurtT||0)-dt);
    var nd=dist(n.x,n.y,player.x,player.y);
    if(n.id==="lucia"&&n.stage===1){
      if(nd<430&&dist(n.x,n.y,n.tx,n.ty)>90){
        var nsp=nd>260?205:158;
        var destX=n.tx,destY=n.ty;
        if(n.x>4030&&n.y<2240){destX=4350;destY=2300;} /* sair pela porta do hospital */
        else if(n.x>3600&&n.y<2260){destX=3600;destY=2320;}
        moveToward(n,destX,destY,nsp,dt);
      }else if(nd<150)n.face=Math.atan2(player.y-n.y,player.x-n.x);
      if(npcQuestReady(n)&&!warned.luciaReady){
        warned.luciaReady=true;
        toast("🩺 Vocês chegaram à delegacia! Fale com a Dra. Lúcia para receber a recompensa.",4.5);
      }
      /* zumbis podem machucar a escoltada */
      zombies.forEach(function(zn){
        if(zn.hp>0&&zn.atkCd<=0&&dist(zn.x,zn.y,n.x,n.y)<54&&nd>120){
          zn.atkCd=1.1;zn.atkT=zn.atkDur=0.38;n.hp-=7;n.hurtT=0.24;
          burst(n.x,n.y,36,7,["#a5281e","#c23a2a"],120,4.5,0.5);
          if(n.hp<45&&!warned.luciaHurt){
            warned.luciaHurt=true;
            toast("🩺 A Dra. Lúcia está ferida! Proteja ela!",3.6);
          }
          if(n.hp<=0){
            n.hp=70;n.stage=0;n.x=n.hx;n.y=n.hy;warned.luciaReady=false;warned.luciaHurt=false;
            toast("🩺 A Dra. Lúcia desmaiou e voltou ao hospital. Fale com ela para tentar de novo.",5);
          }
        }
      });
    }else{
      /* ronda curta perto de casa, olha para o jogador */
      if(nd<240)n.face=Math.atan2(player.y-n.y,player.x-n.x);
      else if(Math.random()<dt*0.24){
        n.tx2=n.hx+rand(-90,90);n.ty2=n.hy+rand(-70,70);
      }
      if(n.tx2!==undefined&&dist(n.x,n.y,n.tx2,n.ty2)>18){
        moveToward(n,n.tx2,n.ty2,58,dt);
      }else{n._vx=damp(n._vx||0,0,9,dt);n._vy=damp(n._vy||0,0,9,dt);}
      if(n.hp<100)n.hp=Math.min(100,n.hp+dt*1.2);
    }
    if(n.faceSm==null)n.faceSm=n.face;
    n.faceSm=dampAng(n.faceSm,n.face,6,dt);
  });
  /* arremessos */
  var tw=0;
  for(var tti=0;tti<throwables.length;tti++){
    var th=throwables[tti];
    th.life-=dt;th.x+=th.vx*dt;th.y+=th.vy*dt;th.z+=th.vz*dt;th.vz-=560*dt;th.rot+=dt*9;
    if(th.z<=4||th.life<=0){explodeThrowable(th);throwablePool.push(th);}
    else throwables[tw++]=th;
  }
  throwables.length=tw;
  /* fogo que se espalha */
  var fiw=0;
  for(var ffii=0;ffii<fires.length;ffii++){var f=fires[ffii];
    f.life-=dt;f.tick-=dt;f.spreadT-=dt;
    if(Math.random()<dt*22)
      spawnParticle(f.x+rand(-f.r,f.r)*0.7,f.y+rand(-f.r,f.r)*0.45,rand(14,44),
        rand(-18,24),rand(-12,12),rand(44,92),rand(0.5,1.1),1.1,
        rand(3,6),Math.random()<0.6?"#ffb454":"#ff7a30",-36);
    if(f.tick<=0){
      f.tick=0.42;
      zombies.forEach(function(zn){
        if(zn.hp>0&&dist(f.x,f.y,zn.x,zn.y)<f.r+zn.r*0.5)
          damageZombie(zn,13,0,0,false);
      });
      if(dist(f.x,f.y,player.x,player.y)<f.r*0.82)damagePlayer(5);
      structures.forEach(function(st){
        if(st.kind!=="campfire"&&dist(f.x,f.y,st.x,st.y)<f.r*0.9)
          damageStructure(st,6);
      });
    }
    if(f.spreadT<=0){
      f.spreadT=rand(0.8,1.5);
      var kindHere=tileKind(f.x,f.y);
      var flammable=["grass","cemetery","forest","yard","dirtGrass","field"].indexOf(kindHere)>=0;
      if(flammable&&f.life>1.6&&Math.random()<0.62){
        var sa=rand(0,6.29),sd2=f.r*rand(0.85,1.25);
        var sx=f.x+Math.cos(sa)*sd2,sy=f.y+Math.sin(sa)*sd2;
        var sk=tileKind(sx,sy);
        if(["grass","cemetery","forest","yard","dirtGrass","field"].indexOf(sk)>=0)
          igniteFire(sx,sy,Math.max(42,f.r*0.72),rand(3.5,5.5));
      }
    }
    if(f.life>0)fires[fiw++]=f;
  }
  fires.length=fiw;
  /* armadilhas de espinhos */
  var trw=0;
  for(var ttri=0;ttri<traps.length;ttri++){var t=traps[ttri];
    t.cd-=dt;
    if(t.cd<=0){
      for(var i=0;i<zombies.length;i++){
        var zn=zombies[i];
        if(zn.hp>0&&dist(t.x,t.y,zn.x,zn.y)<44){
          t.uses--;t.cd=0.8;zn.slowT=3.4;
          damageZombie(zn,zn.boss?35:64,0,0,false);
          burst(t.x,t.y,18,16,["#c8cfd4","#8a1f18"],150,4.5,0.55);
          sfxMeleeHit();
          floater(t.x,t.y,"🪤 armadilha! ("+Math.max(0,t.uses)+" usos)","#c8cfd4");
          break;
        }
      }
    }
    if(t.uses>0)traps[trw++]=t;
  }
  traps.length=trw;
  /* indicador de detecção */
  detectLevel=0;
  for(var dti=0;dti<zombies.length;dti++){
    var dzn=zombies[dti];
    if(dzn.hp>0&&dzn.state!=="chase"&&(dzn.detect||0)>detectLevel&&
       Math.abs(dzn.x-player.x)<900&&Math.abs(dzn.y-player.y)<900)
      detectLevel=dzn.detect;
  }
  /* salvamento automático */
  saveTimer+=dt;
  if(saveTimer>12){saveTimer=0;saveGame(false);}
  /* câmera */
  var lookDist=aiming&&player.weapon==="rifle"?130:16+34*easeIO(player.aimK||0);
  var lookX=player.x+Math.cos(player.aim)*lookDist,lookY=player.y+Math.sin(player.aim)*lookDist;
  var k=1-Math.exp(-dt*6.2);
  cam.x=lerp(cam.x,lookX,k);cam.y=lerp(cam.y,lookY,k);
  if(buildMode.on)buildGhostPos();
  interactT-=dt;
  if(interactT<=0){
    interactT=0.08;
    var it=currentInteract(),tip=$("interactTip");
    var sig=it?it.act+"|"+it.label:"";
    if(sig!==interactSig){
      interactSig=sig;
      if(it){
        tip.style.display="block";
        $("interactText").textContent=cleanMsg(it.label);
        tip.querySelector("b").textContent=isTouch?"✋":"E";
        $("tInteract").classList.add("hot");
      }else{
        tip.style.display="none";
        $("tInteract").classList.remove("hot");
      }
    }
  }
  pianoT-=dt;
  if(pianoT<=0){pianoT=rand(4,9);if(AC&&soundOn&&darkness()>0.25)sfxPiano();}
  cricketT-=dt;
  if(cricketT<=0){cricketT=rand(0.7,2.4);if(darkness()>0.35)sfxCricket();}
  engineUpdate(dt);
  mmT-=dt;
  if(mmT<=0){mmT=settings.quality==="baixo"?0.4:0.25;drawMinimap(now);updateObjective();}
  hudT-=dt;
  if(hudT<=0){hudT=0.12;updateHUD();}
}
/* Estado do mundo em JSON puro, com ids estaveis: e o formato que um
   servidor vai sincronizar quando o jogo virar online. Por enquanto,
   single-player, ele serve para depurar e para o salvamento. */
window.ESTRADA_MORTA={
  version:"sprites-1",
  perf:function(){
    return {fps:Math.round(PERF.fps),fpsAvg:Math.round(PERF.fpsAvg),
      workMs:+PERF.workMs.toFixed(2),quality:settings.quality,
      canvas:canvas.width+"x"+canvas.height,renderScale:+RS.toFixed(2),
      groundChunks:Object.keys(chunkCache).length,
      particles:particles.length,particlePool:particlePool.length,
      bullets:bullets.length,bulletPool:bulletPool.length,
      zombies:zombies.length,spritesReady:spritesReady+"/"+SPRITE_NAMES.length};
  },
  snapshot:function(){
    return JSON.parse(JSON.stringify({
      gameTime:gameTime,day:dayNumber(),zone:currentZone,
      player:{id:player.id,x:player.x,y:player.y,hp:player.hp,food:player.food,
        water:player.water,weapon:player.weapon,riding:player.riding,vehicle:player.vehicle},
      zombies:zombies.filter(function(z){return z.hp>0;}).map(function(z){
        return {id:z.id,type:z.type,x:z.x,y:z.y,hp:z.hp,state:z.state};}),
      npcs:npcs.map(function(n){return {id:n.id,x:n.x,y:n.y,hp:n.hp,stage:n.stage};}),
      structures:structures.map(function(st){
        return {id:st.id,kind:st.kind,x:st.x,y:st.y,rot:st.rot,hp:st.hp};}),
      moto:{id:moto.id,x:moto.x,y:moto.y,hasFuel:moto.hasFuel},
      car:{id:car.id,x:car.x,y:car.y,fuel:car.fuel}
    }));
  }
};
/* ================= loop ================= */
resetGame();
applySettings();
refreshMenuSave();
/* ===== contador de FPS: instantaneo (janela de 0,5s), media movel de
   ~5s e tempo de trabalho do quadro (update+render) em ms ===== */
var PERF={fps:0,fpsAvg:0,workMs:0,frames:0};
var _fpsAcc=0,_fpsN=0,_fpsDomT=0;
function perfTick(rawDt,workMs){
  PERF.frames++;
  PERF.workMs=PERF.workMs?PERF.workMs+(workMs-PERF.workMs)*0.06:workMs;
  if(rawDt>0&&rawDt<0.5){
    var inst=1/rawDt;
    PERF.fpsAvg=PERF.fpsAvg?PERF.fpsAvg+(inst-PERF.fpsAvg)*Math.min(1,rawDt/2.5):inst;
    _fpsAcc+=rawDt;_fpsN++;
    if(_fpsAcc>=0.5){PERF.fps=_fpsN/_fpsAcc;_fpsAcc=0;_fpsN=0;}
  }
  /* qualidade automatica: FPS medio abaixo de 45 por ~4s jogando
     baixa um nivel (Alto->Medio->Baixo), avisa uma vez por queda e
     guarda a escolha; trocar manualmente no menu reinicia a contagem */
  if(typeof state!=="undefined"&&state==="playing"&&!modalOpen&&
     settings.quality!=="baixo"&&PERF.fpsAvg>0){
    PERF._qCool=Math.max(0,(PERF._qCool||0)-rawDt);
    if(PERF.fpsAvg<50&&PERF.fps>0&&PERF.fps<50&&PERF._qCool<=0){
      PERF._lowT=(PERF._lowT||0)+rawDt;
      if(PERF._lowT>=(PERF.fpsAvg<30?1.2:3.5)){
        PERF._lowT=0;PERF._qCool=5;
        settings.quality=(settings.quality==="alto"&&PERF.fpsAvg>=30)?"medio":"baixo";
        persistSettings();applySettings();
        PERF.fpsAvg=0;_fpsAcc=0;_fpsN=0;
        if(typeof toast==="function")
          toast("🎨 Ajustei os gráficos para "+
            (settings.quality==="medio"?"Médio":"Baixo")+
            " para o jogo ficar fluido neste aparelho. Dá para mudar no menu de pausa.",4.5);
      }
    }else PERF._lowT=0;
  }else PERF._lowT=0;
  _fpsDomT+=rawDt;
  if(settings.showFps&&_fpsDomT>=0.5){
    _fpsDomT=0;
    var el=document.getElementById("fpsTag");
    if(el){
      el.textContent="FPS "+Math.round(PERF.fps)+" · méd "+Math.round(PERF.fpsAvg)+
        " · "+(GL.ok?"WebGL2":"Canvas");
      el.className=PERF.fpsAvg>=50?"":(PERF.fpsAvg>=30?"warn":"bad");
    }
  }
}
var lastT=performance.now();
function frame(t){
  requestAnimationFrame(frame);
  var rawDt=(t-lastT)/1000;lastT=t;
  /* delta time real (teto de 0,1s p/ aba que voltou do fundo), dividido
     em subpassos de no maximo 1/30s: a simulacao anda na mesma velocidade
     a 20, 60 ou 120 FPS, sem tunelar colisao em aparelho lento. */
  var dt=Math.min(0.1,Math.max(0,rawDt));
  frameDt=dt||1/60;
  var now=t/1000;
  var w0=performance.now();
  if(!modalOpen){
    var rest=dt,simNow=now-dt;
    while(rest>0.0001){
      var step=Math.min(rest,1/30);simNow+=step;
      update(step,simNow);rest-=step;
    }
    if(dt===0)update(0,now);
  }
  render(now);
  perfTick(rawDt,performance.now()-w0);
}
requestAnimationFrame(frame);
