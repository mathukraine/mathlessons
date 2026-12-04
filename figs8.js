(function(){
// Малюнки до вправ з геометрії 8 класу — перемальовано з підручника у векторі (SVG).
// Допоміжні функції (_F з figs.js має бути підключено раніше).
const _GC='#1b1740', _GB='#2a6fd6';
const gL=(a,b,o='')=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${_GC}" stroke-width="2.4" stroke-linecap="round" ${o}/>`;
const gD=(a,b)=>gL(a,b,'stroke-dasharray="6 5"');
const gB=(a,b)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${_GB}" stroke-width="2.4" stroke-linecap="round"/>`;
const gPoly=(...p)=>`<polygon points="${p.map(q=>q.join(',')).join(' ')}" fill="none" stroke="${_GC}" stroke-width="2.4" stroke-linejoin="round"/>`;
const gPline=(...p)=>`<polyline points="${p.map(q=>q.join(',')).join(' ')}" fill="none" stroke="${_GC}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`;
const gT=(p,s,dx=0,dy=0,a='middle')=>`<text x="${p[0]+dx}" y="${p[1]+dy}" font-size="21" font-style="italic" font-family="'Times New Roman',Times,serif" fill="${_GC}" text-anchor="${a}">${s}</text>`;
const gN=(p,s,dx=0,dy=0)=>`<text x="${p[0]+dx}" y="${p[1]+dy}" font-size="18" font-family="'Times New Roman',Times,serif" fill="${_GC}" text-anchor="middle">${s}</text>`;
const gDot=p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.2" fill="${_GC}"/>`;
const gCirc=(c,r,o='')=>`<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="none" stroke="${_GC}" stroke-width="2.4" ${o}/>`;
const _u=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return[dx/l,dy/l]};
const _r=n=>Math.round(n*10)/10;
// позначка прямого кута у вершині v між напрямками на a і b
const gRA=(v,a,b,s=11)=>{const u=_u(v,a),w=_u(v,b);const p1=[v[0]+u[0]*s,v[1]+u[1]*s],p2=[v[0]+(u[0]+w[0])*s,v[1]+(u[1]+w[1])*s],p3=[v[0]+w[0]*s,v[1]+w[1]*s];return`<polyline points="${_r(p1[0])},${_r(p1[1])} ${_r(p2[0])},${_r(p2[1])} ${_r(p3[0])},${_r(p3[1])}" fill="none" stroke="${_GC}" stroke-width="1.8"/>`};
// дуга кута у вершині v від променя на a до променя на b (n дуг)
const gArc=(v,a,b,r=22,n=1)=>{const u=_u(v,a),w=_u(v,b),cr=u[0]*w[1]-u[1]*w[0],sw=cr>0?1:0;let s='';for(let i=0;i<n;i++){const R=r+i*5;s+=`<path d="M ${_r(v[0]+u[0]*R)} ${_r(v[1]+u[1]*R)} A ${R} ${R} 0 0 ${sw} ${_r(v[0]+w[0]*R)} ${_r(v[1]+w[1]*R)}" fill="none" stroke="${_GC}" stroke-width="1.8"/>`}return s};
// позначка рівності відрізків (n рисок) посередині a–b
const gTick=(a,b,n=1)=>{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],u=_u(a,b),nx=-u[1],ny=u[0];let s='';for(let i=0;i<n;i++){const o=(i-(n-1)/2)*6;const c=[m[0]+u[0]*o,m[1]+u[1]*o];s+=`<line x1="${_r(c[0]-nx*6)}" y1="${_r(c[1]-ny*6)}" x2="${_r(c[0]+nx*6)}" y2="${_r(c[1]+ny*6)}" stroke="${_GC}" stroke-width="2"/>`}return s};
// стрілочки паралельності на a–b
const gPar=(a,b,n=1)=>{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],u=_u(a,b),nx=-u[1],ny=u[0];let s='';for(let i=0;i<n;i++){const o=(i-(n-1)/2)*7;const c=[m[0]+u[0]*o,m[1]+u[1]*o];s+=`<polyline points="${_r(c[0]-u[0]*5+nx*5)},${_r(c[1]-u[1]*5+ny*5)} ${_r(c[0]+u[0]*3)},${_r(c[1]+u[1]*3)} ${_r(c[0]-u[0]*5-nx*5)},${_r(c[1]-u[1]*5-ny*5)}" fill="none" stroke="${_GC}" stroke-width="1.8"/>`}return s};
const gFig=(w,h,body,cap)=>_F(`-14 -16 ${w+28} ${h+22}`,body,cap).replace('<svg ',`<svg style="display:block;margin:0 auto;width:100%;max-width:${Math.round((w+28)*1.4)}px" `);
// підписи вершин назовні від центра: gLbl(P,'ABCD',d)
const gLbl=(P,names,d=16)=>{const ks=[...names],c=[ks.reduce((s,k)=>s+P[k][0],0)/ks.length,ks.reduce((s,k)=>s+P[k][1],0)/ks.length];return ks.map(k=>{const u=_u(c,P[k]);return gT(P[k],k,_r(u[0]*d),_r(u[1]*d+7))}).join('')};
// точка перетину прямих p1p2 і p3p4
const gX=(p1,p2,p3,p4)=>{const d=(p1[0]-p2[0])*(p3[1]-p4[1])-(p1[1]-p2[1])*(p3[0]-p4[0]);const a=p1[0]*p2[1]-p1[1]*p2[0],b=p3[0]*p4[1]-p3[1]*p4[0];return[_r((a*(p3[0]-p4[0])-(p1[0]-p2[0])*b)/d),_r((a*(p3[1]-p4[1])-(p1[1]-p2[1])*b)/d)]};
// середина відрізка
const gM=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
// основа перпендикуляра з точки p на пряму a–b
const gF=(p,a,b)=>{const u=_u(a,b),t=(p[0]-a[0])*u[0]+(p[1]-a[1])*u[1];return[_r(a[0]+u[0]*t),_r(a[1]+u[1]*t)]};
const FIG8={};
// підпис кута: число/текст на бісектрисі кута (v; a,b), на відстані r
const gAL=(v,a,b,s,r=40)=>{const u=_u(v,a),w=_u(v,b);let x=u[0]+w[0],y=u[1]+w[1];const l=Math.hypot(x,y)||1;return gN(v,s,_r(x/l*r),_r(y/l*r+6))};
// зсув і масштаб набору точок
const gS=(pts,ox,oy,k)=>pts.map(p=>[_r((p[0]-ox)*k),_r((p[1]-oy)*k)]);

// §1
{const Q=[50,22],M=[15,185],P=[195,185],N=[82,185];
FIG8.g8n1=
 gFig(220,210,gPoly(Q,M,P)+gDot(N)+gT(Q,'Q',-6,-8)+gT(M,'M',-8,22)+gT(N,'N',0,24)+gT(P,'P',8,22),'Мал. 6')+
 (()=>{const K=[20,25],F=[190,25],T=[85,88],L=[20,190];return gFig(220,210,gPoly(K,F,T,L)+gT(K,'K',-4,-8)+gT(F,'F',8,-8)+gT(T,'T',16,18)+gT(L,'L',-6,22),'Мал. 7')})()+
 (()=>{const B=[20,25],C=[180,25],A=[20,195],D=[180,195];return gFig(220,210,gL(B,D)+gL(C,A)+gL(B,A)+gL(C,D)+gT(B,'B',-8,-6)+gT(C,'C',8,-6)+gT(A,'A',-8,22)+gT(D,'D',8,22),'Мал. 8')})()+
 (()=>{const G=[110,18],O=[245,35],R=[200,185],E=[25,112];return gFig(270,210,gPoly(G,O,R,E)+gT(G,'G',-4,-8)+gT(O,'O',10,6)+gT(R,'R',10,18)+gT(E,'E',-12,6),'Мал. 9')})();}
{const A=[10,110],B=[150,20],C=[235,110],D=[150,200];
FIG8.g8n14=gFig(260,225,gPoly(A,B,C,D)+gB(A,C)+gTick(B,C)+gTick(C,D)+gArc(C,B,A,26)+gArc(C,A,D,26)+gT(A,'A',-12,6)+gT(B,'B',0,-8)+gT(C,'C',14,6)+gT(D,'D',0,22),'Мал. 10');}

// §2
{const k=.75,f=(pts,ox,oy,cap,w,h)=>gFig(w,h,gPoly(...gS(pts,ox,oy,k)),cap);
FIG8.g8n35=
 f([[18,98],[138,98],[138,218],[18,218]],18,98,'Мал. 24',100,100)+
 f([[212,110],[295,110],[385,215],[180,215]],180,110,'Мал. 25',160,90)+
 f([[413,30],[380,90],[455,215],[538,235]],380,30,'Мал. 26',125,160)+
 f([[568,55],[665,55],[665,215],[568,215]],568,55,'Мал. 27',90,125)+
 f([[752,68],[862,68],[818,212],[710,212]],710,68,'Мал. 28',120,115)+
 f([[878,120],[1000,50],[1000,215],[878,215]],878,50,'Мал. 29',100,130);}
{const A=[20,125],B=[85,20],C=[235,20],D=[170,125];
FIG8.g8n51=gFig(260,150,gPoly(A,B,C,D)+gB(A,C)+gArc(C,B,A,30)+gArc(A,C,D,32)+gArc(A,B,C,30)+gArc(C,A,D,38)+
 gAL(C,B,A,'1',50)+gAL(C,A,D,'4',52)+gAL(A,B,C,'3',46)+gAL(A,C,D,'2',50)+
 gT(A,'A',-10,18)+gT(B,'B',-4,-8)+gT(C,'C',10,-6)+gT(D,'D',10,18),'Мал. 33');}

// §3
{const k=.7,f=(pts,ox,oy,cap,w,h)=>gFig(w,h,gPoly(...gS(pts,ox,oy,k)),cap);
FIG8.g8n79=
 f([[28,45],[210,45],[155,172],[28,172]],28,45,'Мал. 39',130,90)+
 f([[262,2],[365,2],[365,172],[262,172]],262,2,'Мал. 40',75,120)+
 f([[455,72],[628,72],[583,172],[412,172]],412,72,'Мал. 41',155,75)+
 f([[695,45],[823,45],[823,172],[695,172]],695,45,'Мал. 42',92,92)+
 f([[885,2],[1005,2],[1005,96],[885,172]],885,2,'Мал. 43',85,122);}
{const B=[20,20],C=[215,20],A=[20,150],D=[215,150],O=[117.5,85],n=(s,x,y)=>gN([0,0],s,x,y);
FIG8.g8n91=gFig(240,170,gPoly(A,B,C,D)+gB(A,C)+gB(B,D)+
 n('7',47,28)+n('8',22,58)+n('6',170,27)+n('5',200,38)+n('1',24,126)+n('2',50,138)+n('3',172,136)+n('4',200,124)+n('11',116,58)+n('12',79,84)+n('10',146,84)+n('9',112,106)+
 gT(A,'A',-10,18)+gT(B,'B',-8,-6)+gT(C,'C',10,-6)+gT(D,'D',10,18),'Мал. 44');}
// §4
{const k=.6,f=(pts,ox,oy,cap,w,h)=>gFig(w,h,gPoly(...gS(pts,ox,oy,k)),cap);
FIG8.g8n115=
 f([[27,115],[130,55],[235,115],[130,175]],27,55,'Мал. 51',130,75)+
 f([[250,35],[352,35],[402,172],[300,172]],250,35,'Мал. 52',95,85)+
 f([[440,48],[568,48],[568,172],[440,172]],440,48,'Мал. 53',80,75)+
 f([[602,55],[797,55],[797,172],[602,172]],602,55,'Мал. 54',118,72)+
 f([[910,12],[1000,100],[910,192],[820,100]],820,12,'Мал. 55',110,110);}
{const A=[10,125],D=[135,125],B=[62,16],C=[187,16],E=[205,125];
FIG8.g8n128=gFig(215,150,gPoly(A,B,C,D)+gB(B,D)+gB(D,E)+gArc(B,A,D,20)+gArc(C,B,D,22,2)+gArc(D,C,E,24,2)+
 gAL(B,A,D,'1',38)+gAL(C,B,D,'2',40)+gAL(D,C,E,'3',44)+
 gT(A,'A',-10,18)+gT(B,'B',-6,-8)+gT(C,'C',10,-6)+gT(D,'D',2,22),'Мал. 56');}

// §5
{const [B,C,A,D,P,E,F]=gS([[0,0],[120,0],[0,120],[120,120],[22,22],[-14,58],[56,-12]],-30,-24,1);
FIG8.g8n171=gFig(190,170,gPoly(A,B,C,D)+gB(B,D)+gB(E,F)+gRA(P,E,B,9)+
 gT(B,'B',-10,-2)+gT(C,'C',10,-2)+gT(A,'A',-10,18)+gT(D,'D',10,18)+gT(E,'E',-14,8)+gT(F,'F',6,-8),'Мал. 60');}
{const B=[0,0],C=[110,0],A=[0,115],D=[110,115],K=[54,115],O=gX(B,K,A,C);
FIG8.g8n172=gFig(150,140,gPoly(A,B,C,D)+gB(B,K)+gB(A,C)+gArc(O,B,C,16)+gN(O,'70°',-8,-26)+
 gT(B,'B',-10,-2)+gT(C,'C',10,-2)+gT(A,'A',-10,18)+gT(D,'D',10,18)+gT(K,'K',2,22)+gT(O,'O',14,6),'Мал. 61');}

// §6
{const f=(pts,ox,oy,k,cap,w,h)=>gFig(w,h,gPoly(...gS(pts,ox,oy,k)),cap);
FIG8.g8n189=
 f([[15,112],[65,14],[230,14],[183,112]],15,14,.5,'Мал. 72',110,50)+
 f([[713,157],[750,128],[750,222],[713,190]],713,128,1.2,'Мал. 73',45,115)+
 f([[395,8],[622,8],[580,112],[445,112]],395,8,.5,'Мал. 74',115,52)+
 f([[893,128],[940,128],[940,203],[893,203]],893,128,1.4,'Мал. 75',66,105)+
 f([[1000,128],[967,157],[967,200],[1035,200]],967,128,1.4,'Мал. 76',95,100);}

// §7
{const O=[130,135],r=100,B=[172,44],A=[88,226],M=[48,77],N=[43,185];
FIG8.g8n248=gFig(260,260,gCirc(O,r)+gDot(O)+gL(M,B)+gL(M,N)+gL(N,B)+gB(B,A)+gArc(B,M,A,26)+gN(B,'50°',-34,34)+gArc(N,M,B,24,2)+gT(N,'x',24,-10)+
 gT(B,'B',10,-8)+gT(M,'M',-14,4)+gT(N,'N',-14,14)+gT(A,'A',-4,22)+gT(O,'O',16,4),'Мал. 89');}

// §8
{const ins=(c,r,a)=>a.map(t=>[_r(c[0]+r*Math.cos(t*Math.PI/180)),_r(c[1]+r*Math.sin(t*Math.PI/180))]);
const cir=(c,r,a)=>a.map((t,i)=>{const u=a[(i+1)%a.length],d=(u-t+360)%360,m=(t+d/2)*Math.PI/180,R=r/Math.cos(d/2*Math.PI/180);return[_r(c[0]+R*Math.cos(m)),_r(c[1]+R*Math.sin(m))]});
const c=[70,70],r=55,one=(cap,pts,circle=1)=>gFig(140,140,gCirc(c,r,'stroke="'+_GB+'"')+gPoly(...pts),cap);
FIG8.g8n258=one('Мал. 97',ins(c,r,[235,335,55,160]))+one('Мал. 98',cir(c,r,[250,350,80,160]))+one('Мал. 99',cir(c,r,[255,0,100,180]))+one('Мал. 100',ins(c,r,[225,340,70,150]));}

// §9
{const V=[0,150],pt=(t)=>[_r(V[0]+t*.38),_r(V[1]-t)],A=[30,60,90].map(pt),B=A.map(a=>[_r(a[0]+(150-a[1])*2),150]),ends=[pt(108),[240,150]];
FIG8.g8n103=gFig(260,170,gL(V,ends[0])+gL(V,ends[1])+A.map((a,i)=>gB(a,B[i])).join('')+
 gT(A[0],'A₁',-16,4)+gT(A[1],'A₂',-16,4)+gT(A[2],'A₃',-16,4)+gT(B[0],'B₁',2,22)+gT(B[1],'B₂',2,22)+gT(B[2],'B₃',2,22),'Мал. 103');}
{const O=[0,150],pt=(t)=>[_r(O[0]+t*.65),_r(O[1]-t)],M=[45,90].map(pt),N=M.map(m=>[_r(m[0]+(150-m[1])*2),150]),e=pt(108);
FIG8.g8n104=gFig(270,170,gL(O,e)+gL(O,[250,150])+M.map((m,i)=>gB(m,N[i])).join('')+
 gT(O,'O',-4,22)+gT(M[0],'M₁',-18,6)+gT(M[1],'M₂',-18,6)+gT(N[0],'N₁',2,22)+gT(N[1],'N₂',2,22),'Мал. 104');}

// §10
{const [A,B,C]=gS([[232,388],[322,50],[470,388]],225,45,.65),M=gM(A,B),K=gM(B,C),T=gM(M,B),D=gM(B,K),L=gM(A,C);
FIG8.g8n293=gFig(170,250,gPoly(A,B,C)+gB(T,D)+gB(D,M)+gB(M,K)+gB(M,L)+gB(M,C)+
 gT(A,'A',-12,16)+gT(B,'B',0,-8)+gT(C,'C',12,16)+gT(M,'M',-14,6)+gT(K,'K',14,6)+gT(T,'T',-14,6)+gT(D,'D',14,6)+gT(L,'L',0,22),'Мал. 108');}

// §11
{const k=.6,tr=(A,B,C,D,cap,ex)=>{const [a,b,c,d]=gS([A,B,C,D],Math.min(A[0],B[0],C[0],D[0]),Math.min(A[1],B[1],C[1],D[1]),k);return [a,b,c,d,cap]};
const mk=(pts,cap,w,h,fn)=>{const [a,b,c,d]=gS(pts,Math.min(...pts.map(p=>p[0]))-12,Math.min(...pts.map(p=>p[1]))-26,k);return gFig(w+12,h+28,gPoly(a,b,c,d)+fn(a,b,c,d),cap)};
const lb=(p,s,dx,dy)=>gT(p,s,dx,dy);
FIG8.g8n324=
 mk([[8,133],[48,33],[145,33],[242,133]],'Мал. 112',150,68,(A,B,C,D)=>{const E=gM(A,B),F=gM(A,D);return gB(E,F)+gTick(A,E,1)+gTick(E,B,1)+gTick(A,F,2)+gTick(F,D,2)+lb(E,'E',-12,4)+lb(F,'F',0,22)})+
 mk([[277,133],[312,30],[442,30],[463,133]],'Мал. 113',115,68,(A,B,C,D)=>{const E=gM(A,B),F=gM(C,D);return gB(E,F)+gTick(A,E,1)+gTick(E,B,1)+gTick(C,F,2)+gTick(F,D,2)+lb(E,'E',-12,4)+lb(F,'F',12,4)})+
 mk([[555,137],[510,30],[735,30],[688,137]],'Мал. 114',140,68,(A,B,C,D)=>{const F=gM(B,C),E=gM(A,D);return gB(E,F)+gTick(B,F,1)+gTick(F,C,1)+gTick(A,E,2)+gTick(E,D,2)+lb(F,'F',0,-8)+lb(E,'E',0,22)})+
 mk([[760,133],[808,25],[937,25],[980,133]],'Мал. 115',135,68,(A,B,C,D)=>{const t=.37,E=[B[0]+(A[0]-B[0])*t,B[1]+(A[1]-B[1])*t].map(_r),F=[C[0]+(D[0]-C[0])*t,C[1]+(D[1]-C[1])*t].map(_r);return gB(E,F)+gTick(B,E,1)+gTick(E,A,2)+gTick(C,F,1)+gTick(F,D,2)+lb(E,'E',-12,4)+lb(F,'F',12,4)});}

// §12
{const V=[0,150],pt=t=>[_r(V[0]+t*.45),_r(V[1]-t)],ln=p=>[_r(p[0]+(150-p[1])*2),150];
{const A=pt(40),C=pt(100),B=ln(A),D=ln(C);
FIG8.g8n125=gFig(270,170,gL(V,pt(118))+gL(V,[262,150])+gB(A,B)+gB(C,D)+gT(V,'O',-4,22)+gT(A,'A',-14,2)+gT(C,'C',-14,2)+gT(B,'B',2,22)+gT(D,'D',2,22),'Мал. 125');}
{const ts=[40,85,120],U=ts.map(pt),W=U.map(ln),n=['A','C','E'],m=['B','D','F'];
FIG8.g8n126=gFig(300,170,gL(V,pt(135))+gL(V,[300,150])+U.map((u,i)=>gB(u,W[i])).join('')+gT(V,'O',-4,22)+U.map((u,i)=>gT(u,n[i],-14,2)).join('')+W.map((w,i)=>gT(w,m[i],2,22)).join(''),'Мал. 126');}}

// §14
{const k=.6,sc=(p,ox,oy)=>gS(p,ox,oy,k);
{const [B,A,L,K,C]=sc([[38,112],[38,222],[255,222],[255,320],[165,222]],20,100);
FIG8.g8n494=gFig(150,155,gL(A,L)+gL(L,K)+gL(B,A)+gL(B,K)+gRA(A,B,L,10)+gRA(L,C,K,10)+gT(B,'B',0,-8)+gT(A,'A',-12,16)+gT(L,'L',12,-2)+gT(K,'K',10,16)+gT(C,'C',-2,-8),'Мал. 133')+
 (()=>{const [K1,P,L1]=sc([[380,320],[492,320],[437,142]],360,130);return gFig(100,140,gPoly(K1,P,L1)+gTick(K1,L1)+gTick(L1,P)+gArc(L1,K1,P,20)+gN(L1,'40°',0,52)+gT(L1,'L',0,-8)+gT(K1,'K',-10,16)+gT(P,'P',10,16),'Мал. 134')})()+
 (()=>{const [M,F,N]=sc([[535,320],[668,320],[595,95]],515,85);return gFig(100,160,gPoly(M,F,N)+gTick(M,N,2)+gTick(N,F,2)+gArc(N,M,F,20)+gN(N,'40°',0,52)+gT(N,'N',0,-8)+gT(M,'M',-10,16)+gT(F,'F',10,16),'Мал. 134')})()+
 (()=>{const [A2,B2,C2]=sc([[790,320],[1010,320],[850,105]],775,95),L2=[A2[0]+(C2[0]-A2[0])*.4,A2[1]+(C2[1]-A2[1])*.4].map(_r),K2=[C2[0]+(B2[0]-C2[0])*.35,C2[1]+(B2[1]-C2[1])*.35].map(_r);return gFig(150,160,gPoly(A2,B2,C2)+gB(L2,K2)+gArc(A2,B2,C2,22)+gArc(K2,C2,L2,20)+gT(A2,'A',-12,16)+gT(B2,'B',12,16)+gT(C2,'C',0,-8)+gT(L2,'L',-14,4)+gT(K2,'K',14,4),'Мал. 135')})();}}

// §15–§16
{const N=[10,150],P=[10,10],M=[110,150],K=gF(N,P,M);
FIG8.g8n148=gFig(140,185,gPoly(P,N,M)+gB(N,K)+gRA(N,P,M,11)+gRA(K,N,M,9)+gT(P,'P',-4,-8)+gT(N,'N',-12,16)+gT(M,'M',12,14)+gT(K,'K',14,-2),'Мал. 148');}
{const A=[0,80],B=[45,0],C=[125,80],AB=Math.hypot(45,80),BC=Math.hypot(80,80),P=[_r(125*AB/(AB+BC)),80];
FIG8.g8n151=gFig(150,125,gPoly(A,B,C)+gB(B,P)+gArc(B,A,P,24)+gArc(B,P,C,24)+gT(A,'A',-12,16)+gT(B,'B',0,-8)+gT(C,'C',12,16)+gT(P,'P',0,24),'Мал. 151');}

// §17
{const pc=(O,r,a)=>[_r(O[0]+r*Math.cos(a*Math.PI/180)),_r(O[1]+r*Math.sin(a*Math.PI/180))];
const sec=(T,ang,O,r)=>{const d=[Math.cos(ang*Math.PI/180),Math.sin(ang*Math.PI/180)],f=[T[0]-O[0],T[1]-O[1]],b=f[0]*d[0]+f[1]*d[1],c=f[0]*f[0]+f[1]*f[1]-r*r,D=Math.sqrt(b*b-c);return[-b-D,-b+D].map(t=>[_r(T[0]+d[0]*t),_r(T[1]+d[1]*t)])};
{const O=[80,80],r=70,A=pc(O,r,215),C=pc(O,r,285),B=pc(O,r,20),D=pc(O,r,100),T=gX(A,B,C,D);
FIG8.g8n160=gFig(170,170,gCirc(O,r)+gB(A,B)+gB(C,D)+gT(A,'A',-12,0)+gT(B,'B',14,6)+gT(C,'C',8,-8)+gT(D,'D',0,22)+gT(T,'T',12,-6),'Мал. 160');}
{const O=[150,150],r=70,A=[150,80],T=[65,80],s1=sec(T,28,O,r),s2=sec(T,62,O,r),B=s1[0],C=s1[1],M=s2[0],N=s2[1],e=[_r(C[0]+(C[0]-T[0])*.0),C[1]];
FIG8.g8n161=gFig(250,250,gCirc(O,r)+gL(T,A)+gB(T,C)+gB(T,N)+gT(T,'T',-12,-4)+gT(A,'A',4,-10)+gT(B,'B',-6,-10)+gT(C,'C',14,6)+gT(M,'M',-14,6)+gT(N,'N',8,20),'Мал. 161');}
{const O=[80,100],r=60,S=[190,30],s1=sec(S,160,O,r),d=Math.atan2(O[1]-S[1],O[0]-S[0])*180/Math.PI,s2=sec(S,d,O,r),A=s1[0],B=s1[1],C=s2[0],D=s2[1];
FIG8.g8n162=gFig(220,180,gCirc(O,r)+gDot(O)+gB(S,B)+gB(S,D)+gT(S,'S',12,0)+gT(A,'A',4,-10)+gT(B,'B',-12,6)+gT(C,'C',6,-10)+gT(D,'D',-12,16)+gT(O,'O',8,18),'Мал. 162');}}

// §18
{const K=[10,10],M=[10,110],L=[120,110];
FIG8.g8n180=gFig(150,150,gPoly(K,M,L)+gRA(M,K,L,11)+gT(K,'K',-12,4)+gT(M,'M',-12,18)+gT(L,'L',12,18),'Мал. 180');}
{const T=[60,10],W=[60,190],F=[190,190];
FIG8.g8n181=gFig(250,230,gL([20,W[1]],[240,W[1]])+`<line x1="60" y1="10" x2="60" y2="190" stroke="${_GC}" stroke-width="6"/>`+gB(T,F)+gRA(W,T,F,11)+`<text x="48" y="104" font-size="18" font-family="'Times New Roman',serif" fill="${_GC}" text-anchor="end">15 м</text>`+gN(W,'8 м',65,30)+gT(gM(T,F),'?',14,-6),'Мал. 181');}

// §19
{const P=[10,110],M=[100,110],B=[100,10];
FIG8.g8n194=gFig(150,135,gL([0,110],[135,110])+gPoly(P,B,M)+gRA(M,B,P,10)+gT(B,'B',10,0)+gT(P,'P',-4,22)+gT(M,'M',4,22)+gT([135,110],'b',4,-6),'Мал. 194');}

// §20
{const C=[10,100],A=[10,16],B=[122,100];
FIG8.g8n201=gFig(150,135,gPoly(A,C,B)+gRA(C,A,B,10)+gT(A,'A',-4,-8)+gT(C,'C',-12,16)+gT(B,'B',12,16)+gN(A,'6',-14,50)+gN(C,'8',58,24)+gN(gM(A,B),'10',14,-4),'Мал. 201');}
{const K=[10,100],M=[10,4],N=[82,100];
FIG8.g8n202=gFig(120,135,gPoly(M,K,N)+gRA(K,M,N,10)+gT(M,'M',2,-8)+gT(K,'K',-12,16)+gT(N,'N',12,16)+gN(K,'4',-12,-46)+gN(K,'3',36,26)+gN(gM(M,N),'5',16,-4),'Мал. 202');}

// §22
{const [C,D,E,A,B]=gS([[937,317],[962,340],[955,392],[907,372],[910,340]],900,310,2.4);
FIG8.g8n839=gFig(190,230,gPoly(A,B,C,D,E)+gT(A,'A',-12,6)+gT(B,'B',-12,0)+gT(C,'C',0,-8)+gT(D,'D',12,2)+gT(E,'E',12,14),'Мал. 229');}
// §23
{const c=14,grid=(w,h)=>{let s='';for(let i=0;i<=w;i++)s+=`<line x1="${i*c}" y1="0" x2="${i*c}" y2="${h*c}" stroke="#b9cde8" stroke-width="1"/>`;for(let j=0;j<=h;j++)s+=`<line x1="0" y1="${j*c}" x2="${w*c}" y2="${j*c}" stroke="#b9cde8" stroke-width="1"/>`;return s},
 shape=pts=>`<polygon points="${pts.map(p=>[p[0]*c,p[1]*c].join(',')).join(' ')}" fill="#cfe3fa" stroke="${_GC}" stroke-width="2.4" stroke-linejoin="round"/>`;
FIG8.g8n879=gFig(10*c,8*c,grid(10,8)+shape([[4,1],[6,1],[8,3],[8,5],[6,7],[4,7],[2,5],[2,3]]),'Мал. 236')+
 gFig(11*c,8*c,grid(11,8)+shape([[1,2],[10,2],[7,5],[7,6],[4,6],[4,5]]),'Мал. 237');}
// §25
{const c=26,grid=(w,h)=>{let s='';for(let i=0;i<=w;i++)s+=`<line x1="${i*c}" y1="0" x2="${i*c}" y2="${h*c}" stroke="#b9cde8" stroke-width="1"/>`;for(let j=0;j<=h;j++)s+=`<line x1="0" y1="${j*c}" x2="${w*c}" y2="${j*c}" stroke="#b9cde8" stroke-width="1"/>`;return s},
 tri=(P)=>`<polygon points="${P.map(p=>[p[0]*c,p[1]*c].join(',')).join(' ')}" fill="#cfe3fa" stroke="${_GC}" stroke-width="2.4" stroke-linejoin="round"/>`,
 pt=(p,s,dx,dy)=>gT([p[0]*c,p[1]*c],s,dx,dy);
FIG8.g8n946=gFig(8*c,7*c+10,grid(8,7)+tri([[1,6],[3,2],[7,6]])+pt([1,6],'A',-12,18)+pt([3,2],'B',0,-8)+pt([7,6],'C',12,18),'Мал. 248')+
 gFig(8*c,7*c+10,grid(8,7)+tri([[1,1],[3,6],[7,6]])+pt([1,1],'M',-12,-4)+pt([3,6],'K',-4,20)+pt([7,6],'L',12,18),'Мал. 249');}

if(typeof FIG!=='undefined')Object.assign(FIG,FIG8);
})();
