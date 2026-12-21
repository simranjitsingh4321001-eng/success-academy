(function(){
var $=function(i){return document.getElementById(i);},hero=$('hero'),track=$('track'),cv=$('gl'),copy=hero.querySelector('.copy'),fin=$('final'),cue=$('cue'),fl=$('flash');
var DBG=/[?&]p=([\d.]+)/.exec(location.search),on=false,vis=true,raf=0,R=null;
function fail(){on=false;cancelAnimationFrame(raf);track.classList.add('nogl');hero.classList.add('nogl');}
try{if(window.THREE)R=new THREE.WebGLRenderer({canvas:cv,antialias:innerWidth>700,powerPreference:'high-performance'});}catch(e){}
if(!R){fail();return;}
cv.addEventListener('webglcontextlost',fail);
try{init();}catch(e){fail();if(window.console)console.error(e);}
function init(){
var T=THREE,V=T.Vector3,G=T.Group,Mesh=T.Mesh,ADD=T.AdditiveBlending,mob=innerWidth<700,TAU=Math.PI*2,UP=new V(0,1,0);
function cl(x,a,b){return Math.max(a,Math.min(b,x));}
function sm(x){x=cl(x,0,1);return x*x*(3-2*x);}
function ez(x){x=cl(x,0,1);return x<.5?4*x*x*x:1-Math.pow(2-2*x,3)/2;}
function lp(a,b,t){return a+(b-a)*t;}
var S=new T.Scene(),cam=new T.PerspectiveCamera(58,1,.05,500);
S.background=new T.Color(0x030c33);S.fog=new T.FogExp2(0x030c33,.02);
var FONT='Poppins,Arial,sans-serif',redraw=[];
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){redraw.forEach(function(f){f();});});
function cvs(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function tex(c){var t=new T.CanvasTexture(c);t.anisotropy=4;return t;}
function gtex(a,b){var c=cvs(128,128),x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,a);g.addColorStop(.4,b);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return tex(c);}
var GB=gtex('rgba(90,150,255,.9)','rgba(30,80,255,.3)'),GG=gtex('rgba(255,214,90,.95)','rgba(255,160,0,.3)'),DOT=gtex('rgba(255,255,255,1)','rgba(255,255,255,.3)');
function spr(m,s,x,y,z,par){var o=new T.Sprite(new T.SpriteMaterial({map:m,blending:ADD,transparent:true,depthWrite:false}));o.scale.set(s,s,1);o.position.set(x,y,z);par.add(o);return o;}
function MT(c,e,i){return new T.MeshStandardMaterial({color:c,emissive:e,emissiveIntensity:i,metalness:.35,roughness:.45});}
function bx(w,h,d,m,x,y,z,g){var o=new Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o);return o;}
function wrap(x,txt,mw){var ls=[],c='';txt.split(' ').forEach(function(s){var t=c?c+' '+s:s;if(x.measureText(t).width>mw&&c){ls.push(c);c=s;}else c=t;});ls.push(c);return ls;}
/* real-3D sign: stacked canvas planes give thickness; stays in the room, never faces the camera */
function mkSign(txt,W,H,cw,ch,fs,gold,dz,nf){
 var c=cvs(cw,ch),x=c.getContext('2d'),t=tex(c),g=new G(),pg=new T.PlaneGeometry(W,H);
 function d(){x.clearRect(0,0,cw,ch);x.textAlign='center';x.textBaseline='middle';x.font='800 '+fs+'px '+FONT;x.lineJoin='round';
  var ls=wrap(x,txt,cw*.94),lh=fs*1.08,y0=ch/2-(ls.length-1)*lh/2;
  ls.forEach(function(l,i){var y=y0+i*lh;x.lineWidth=fs*.16;x.strokeStyle='#061a5c';x.strokeText(l,cw/2,y);
   if(gold){var gr=x.createLinearGradient(0,y-fs/2,0,y+fs/2);gr.addColorStop(0,'#fff4b0');gr.addColorStop(.5,'#ffd21f');gr.addColorStop(1,'#e08a00');x.fillStyle=gr;}else x.fillStyle='#fff';
   x.fillText(l,cw/2,y);});t.needsUpdate=true;}
 redraw.push(d);d();
 (gold?[0xffffff,0xe0a800,0xa87000,0x5c3a00]:[0xffffff,0x4a78ff,0x2447c8,0x0a1a5c]).forEach(function(col,i){
  var m=new Mesh(pg,new T.MeshBasicMaterial({map:t,color:col,transparent:true,alphaTest:.4,fog:!nf}));m.position.z=-i*dz;g.add(m);});
 return g;}
/* lights */
var amb=new T.AmbientLight(0x6f8cff,.9),L1=new T.PointLight(0x4f8bff,2.2,28),L2=new T.PointLight(0xffc933,0,10);
L2.position.set(0,.9,.2);S.add(amb,L1,L2);
/* laptop */
var lap=new G(),hg=new G(),metal=new T.MeshStandardMaterial({color:0x1d2f6e,metalness:.8,roughness:.3,emissive:0x0a1a5c,emissiveIntensity:.7});
S.add(lap);bx(2.6,.12,1.7,metal,0,0,0,lap);
var kb=new Mesh(new T.PlaneGeometry(2.2,1.15),new T.MeshBasicMaterial({color:0x1f4fd8}));kb.rotation.x=-Math.PI/2;kb.position.set(0,.065,.12);lap.add(kb);
hg.position.set(0,.06,-.85);lap.add(hg);bx(2.6,1.65,.08,metal,0,.83,0,hg);
bx(2.6,.04,.04,new T.MeshBasicMaterial({color:0xffd21f}),0,1.66,0,hg);
var sc=cvs(512,320),sx=sc.getContext('2d'),stt=tex(sc);
function dScr(){var g=sx.createRadialGradient(256,150,10,256,160,330);g.addColorStop(0,'#5d93ff');g.addColorStop(1,'#061a5c');sx.fillStyle=g;sx.fillRect(0,0,512,320);
 sx.fillStyle='#ffd21f';sx.beginPath();sx.arc(256,120,64,0,7);sx.fill();sx.fillStyle='#061a5c';sx.font='800 68px '+FONT;sx.textAlign='center';sx.textBaseline='middle';sx.fillText('SA',256,125);
 sx.fillStyle='#fff';sx.font='700 38px '+FONT;sx.fillText('Success Academy',256,225);sx.fillStyle='#e8262e';sx.fillRect(176,260,160,38);sx.fillStyle='#fff';sx.font='700 22px '+FONT;sx.fillText('20+ Years',256,280);stt.needsUpdate=true;}
redraw.push(dScr);dScr();
var face=new Mesh(new T.PlaneGeometry(2.44,1.5),new T.MeshBasicMaterial({map:stt}));face.position.set(0,.83,.045);hg.add(face);
var gB=spr(GB,12,0,.8,-2.5,lap),gS=spr(GG,3,0,.83,.3,hg);
var bt=cvs(8,128),bc=bt.getContext('2d'),bgr=bc.createLinearGradient(0,0,0,128);
bgr.addColorStop(0,'rgba(255,214,90,0)');bgr.addColorStop(.5,'rgba(255,214,90,.3)');bgr.addColorStop(1,'rgba(255,236,170,.9)');bc.fillStyle=bgr;bc.fillRect(0,0,8,128);
var bm=new T.MeshBasicMaterial({map:tex(bt),transparent:true,blending:ADD,depthWrite:false,side:T.DoubleSide,fog:false,opacity:0}),bg=new T.CylinderGeometry(2.4,.12,9,20,1,true);
[[0,0],[.22,.1],[-.22,-.08]].forEach(function(a){var pv=new G(),m=new Mesh(bg,bm);pv.position.set(0,.83,.05);pv.rotation.set(a[1],a[0],0);m.rotation.x=Math.PI/2;m.position.z=4.5;pv.add(m);hg.add(pv);});
/* one camera spline: laptop, through the screen, tunnel, sky */
var P=[[-.5,.5,4.4],[-.2,.62,2.6],[0,.8,.6],[0,.86,-1.05],[0,.95,-3.2],[1.8,1.2,-9],[3.5,1.5,-17],[-1,1.6,-25],[-4,1.4,-34],[-2,1.9,-43],[3,1.7,-52],[5,2.1,-61],[1,2.6,-70],[-2,3.2,-79],[0,4.2,-90],[0,5.5,-102],[0,6.5,-112]].map(function(a){return new V(a[0],a[1],a[2]);});
var SP=new T.CatmullRomCurve3(P,false,'centripetal').getSpacedPoints(1000),v1=new V(),v2=new V(),v3=new V(),v4=new V();
function at(s,o){var f=cl(s,0,1)*1000,i=Math.min(999,f|0);return o.copy(SP[i]).lerp(SP[i+1],f-i);}
function near(v){var b=0,d=1e9;SP.forEach(function(q,i){var e=q.distanceToSquared(v);if(e<d){d=e;b=i;}});return b;}
var iScr=near(P[3]),iB=near(P[13]),sScr=iScr/1000,sA=near(P[4])/1000,sB=iB/1000,SK=[],NT=300,cum=[0],ws=(sB-sA)*.05;
for(var k=0;k<6;k++)SK.push(sA+(sB-sA)*(.09+.165*k));
for(var i=1;i<=NT;i++){var s_=sA+(sB-sA)*i/NT,w_=0;SK.forEach(function(q){w_=Math.max(w_,Math.exp(-Math.pow((s_-q)/ws,2)));});cum.push(cum[i-1]+1/(.32+.68*(1-w_)));}
function tun(q){var tot=cum[NT]*cl(q,0,1),a=0,b=NT;while(b-a>1){var m=(a+b)>>1;if(cum[m]<tot)a=m;else b=m;}return sA+(sB-sA)*(a+(tot-cum[a])/((cum[b]-cum[a])||1))/NT;}
function pS(p){if(p<.1)return p/.1*.004;if(p<.3)return lp(.004,sA,Math.pow((p-.1)/.2,1.8));if(p<.8)return tun((p-.3)/.5);return lp(sB,1,1-Math.pow(1-(p-.8)/.2,2.4));}
/* tunnel */
var tunG=new G();S.add(tunG);
var sub=[];for(var i=iScr;i<iB;i+=8)sub.push(SP[i]);sub.push(SP[iB]);
var tc=new T.CatmullRomCurve3(sub,false,'centripetal'),tt=cvs(256,256),tx=tt.getContext('2d'),g1=tx.createLinearGradient(0,0,0,256);
g1.addColorStop(0,'#0c1f7a');g1.addColorStop(.5,'#16358a');g1.addColorStop(1,'#0c1f7a');tx.fillStyle=g1;tx.fillRect(0,0,256,256);
var g2=tx.createLinearGradient(0,0,64,0);g2.addColorStop(0,'rgba(255,200,60,.85)');g2.addColorStop(1,'rgba(255,200,60,0)');tx.fillStyle=g2;tx.fillRect(0,0,64,256);
tx.fillStyle='rgba(255,230,150,.9)';tx.fillRect(0,0,3,256);tx.fillStyle='rgba(120,170,255,.35)';for(i=0;i<8;i++)tx.fillRect(0,i*32,256,1);
var tmap=tex(tt);tmap.wrapS=T.RepeatWrapping;tmap.repeat.set(Math.round(tc.getLength()/5),1);
tunG.add(new Mesh(new T.TubeGeometry(tc,220,4.4,16,false),new T.MeshBasicMaterial({map:tmap,side:T.BackSide,color:0xffe3a8})));
var rm=new T.MeshBasicMaterial({color:0xffc933}),rg=new T.TorusGeometry(4.25,.05,6,40),ZZ=new V(0,0,1);
for(i=0;i<22;i++){var sr=sA+(sB-sA)*i/21,rr=new Mesh(rg,rm);at(sr,v1);at(sr+.004,v2);rr.position.copy(v1);rr.quaternion.setFromUnitVectors(ZZ,v2.sub(v1).normalize());tunG.add(rr);}
/* station objects: simple geometry, each tells its course at a glance */
function chip(){var g=new G(),pm=MT(0xffd21f,0xffa800,.9);bx(1.4,1.4,.2,MT(0x14214f,0x0b2a8f,.6),0,0,0,g);bx(.75,.75,.1,MT(0x3d7bff,0x3d7bff,1.4),0,0,.14,g);
 for(var i=0;i<3;i++){var o=-.4+i*.4;bx(.1,.24,.08,pm,o,.78,0,g);bx(.1,.24,.08,pm,o,-.78,0,g);bx(.24,.1,.08,pm,.78,o,0,g);bx(.24,.1,.08,pm,-.78,o,0,g);}
 var sk=new G(),m=MT(0xffe27a,0xffd21f,2.2),a=new Mesh(new T.OctahedronGeometry(.34,0),m);b=a.clone();a.scale.set(.3,1.2,.3);b.scale.set(1.2,.3,.3);sk.add(a,b);sk.position.set(.55,.55,.55);g.add(sk);spr(GG,1.3,0,0,0,sk);
 g.userData.u=function(t){sk.rotation.z=t*1.2;sk.scale.setScalar(1+.25*Math.sin(t*4));g.rotation.y=Math.sin(t*.7)*.25;};return g;}
function calc(){var g=new G(),ks=[];bx(1.2,1.7,.24,MT(0x1a2a6a,0x0b1a5a,.5),0,0,0,g);bx(.95,.4,.05,MT(0x0b3a6a,0x2fd0ff,1.3),0,.55,.14,g);
 for(var r=0;r<4;r++)for(var c=0;c<3;c++){var m=MT(0xffd21f,0xffb400,1);bx(.26,.2,.08,m,-.34+c*.34,.1-r*.3,.14,g);ks.push(m);}
 g.userData.u=function(t){ks.forEach(function(m,i){m.emissiveIntensity=.7+.9*Math.max(0,Math.sin(t*3-i*.6));});g.rotation.y=Math.sin(t*.6+1)*.3;};return g;}
function pen(){var g=new G(),gold=MT(0xffd21f,0xffa800,.8),cy=MT(0x6fe3ff,0x35c8ff,1.6),q=new T.QuadraticBezierCurve3(new V(-.75,-.55,.05),new V(-.1,.85,.05),new V(.7,-.3,.05));
 g.add(new Mesh(new T.TubeGeometry(q,32,.035,6,false),cy));
 [q.v0,q.v1,q.v2].forEach(function(v,i){bx(.14,.14,.14,i==1?MT(0xffffff,0xffffff,1):MT(0xe8262e,0xe8262e,1.2),v.x,v.y,v.z,g);});
 g.add(new T.Line(new T.BufferGeometry().setFromPoints([q.v0,q.v1,q.v2]),new T.LineBasicMaterial({color:0x6fe3ff})));
 var pn=new G(),cone=new Mesh(new T.ConeGeometry(.14,.5,12),gold),body=new Mesh(new T.CylinderGeometry(.14,.14,1.1,12),gold);cone.rotation.x=Math.PI;cone.position.y=.25;body.position.y=1.05;pn.add(cone,body);pn.rotation.z=-.55;g.add(pn);
 g.userData.u=function(t){pn.position.set(.7,-.3+Math.sin(t*2)*.08,.1);g.rotation.y=Math.sin(t*.5)*.3;};return g;}
function grid(){var g=new G(),cells=[];bx(2,1.7,.06,MT(0x12205a,0x0b1a5a,.4),0,0,-.04,g);
 for(var r=0;r<4;r++)for(var c=0;c<5;c++){var hi=r==1&&c==2,hd=r==0||c==0;cells.push(bx(.3,.3,.1,hi?MT(0xffd21f,0xffa800,1.5):hd?MT(0x1f3fb0,0x1f3fb0,.6):MT(0x2a6bff,0x2a6bff,.6),-.76+c*.38,.57-r*.38,.04,g));}
 g.userData.u=function(t){cells.forEach(function(o,i){o.position.z=.04+.1*Math.max(0,Math.sin(t*1.8-((i%5)+((i/5)|0))*.8));});g.rotation.y=Math.sin(t*.5+2)*.3;};return g;}
function cubes(){var g=new G(),cs=[],pl=[[-.65,-.5,0x2b6bff],[0,-.5,0xffd21f],[.65,-.5,0xe8262e],[-.33,.05,0xffffff],[.33,.05,0x2b6bff],[0,.6,0xffd21f]];
 pl.forEach(function(a){cs.push(bx(.42,.42,.42,MT(a[2],a[2],.55),a[0],a[1],0,g));});
 g.userData.u=function(t){cs.forEach(function(c,i){c.rotation.y=t*(.5+i*.15);c.rotation.x=Math.sin(t+i)*.25;c.position.y=pl[i][1]+Math.sin(t*1.6+i)*.06;});};return g;}
function mega(){var g=new G(),mt=MT(0xe8262e,0xc01020,.9),wh=MT(0xffffff,0xaabbff,.5),rs=[];mt.side=T.DoubleSide;
 var cone=new Mesh(new T.CylinderGeometry(.75,.22,1.1,24,1,true),mt);cone.rotation.x=Math.PI/2;cone.position.z=.1;g.add(cone);
 var rim=new Mesh(new T.TorusGeometry(.75,.055,8,28),wh);rim.position.z=.65;g.add(rim);
 var cap=new Mesh(new T.CylinderGeometry(.3,.3,.4,16),MT(0x1a2a6a,0x0b1a5a,.5));cap.rotation.x=Math.PI/2;cap.position.z=-.6;g.add(cap);bx(.16,.5,.16,wh,0,-.45,-.2,g);
 for(var i=0;i<4;i++){var r=new Mesh(new T.TorusGeometry(.8,.03,6,32),new T.MeshBasicMaterial({color:0xffd21f,transparent:true,blending:ADD,depthWrite:false}));g.add(r);rs.push(r);}
 g.userData.u=function(t){rs.forEach(function(r,i){var k=(t*.5+i/4)%1;r.position.z=.7+k*1.2;r.scale.setScalar(.5+k*1.5);r.material.opacity=(1-k)*.9;});g.rotation.y=Math.sin(t*.5)*.25;};return g;}
var names=['Basic + CCC + AI Tools','Tally Prime with GST','DTP','Advance Excel','ITP (All-in-One Package)','Digital Marketing'],blds=[chip,calc,pen,grid,cubes,mega],stn=[],SW=mob?2.5:3.3;
names.forEach(function(nm,k){
 var sk=SK[k],side=k%2?1:-1,a=at(sk,new V()),tg=at(sk+.004,new V()).sub(at(sk-.004,new V())).normalize(),rt=new V().crossVectors(tg,UP).normalize(),pos=a.clone().addScaledVector(rt,side*(mob?2.1:2.5));pos.y-=.15;
 var root=new G(),g=new G(),o=blds[k]();g.position.copy(pos);o.scale.setScalar(1.25);g.add(o);g.lookAt(a.x,pos.y,a.z);spr(GG,5,0,0,-.6,g);
 var n=rt.clone().multiplyScalar(-side*.8).addScaledVector(tg,-.6).normalize(),sg=mkSign(nm,SW,SW/2,1024,512,150,false,.06);
 sg.position.copy(pos);sg.position.y+=1.5;sg.lookAt(sg.position.clone().add(n));root.add(g,sg);tunG.add(root);
 stn.push({root:root,u:o.userData.u,s:sk,gz:pos.clone().add(new V(0,.55,0))});});
/* stars + floating dust (parallax) */
var sa=new Float32Array(1500),da=new Float32Array(780);
for(i=0;i<500;i++){var u=Math.random()*TAU,z=Math.random()*2-1,r=Math.sqrt(1-z*z);sa[i*3]=r*Math.cos(u)*220;sa[i*3+1]=z*220;sa[i*3+2]=r*Math.sin(u)*220;}
var sg2=new T.BufferGeometry();sg2.setAttribute('position',new T.BufferAttribute(sa,3));S.add(new T.Points(sg2,new T.PointsMaterial({color:0xcfe0ff,size:1.6,sizeAttenuation:false,fog:false,transparent:true,opacity:.8})));
for(i=0;i<260;i++){at(Math.random()*sB,v1);da[i*3]=v1.x+(Math.random()-.5)*7;da[i*3+1]=v1.y+(Math.random()-.5)*5;da[i*3+2]=v1.z+(Math.random()-.5)*3;}
var dg=new T.BufferGeometry();dg.setAttribute('position',new T.BufferAttribute(da,3));
var dust=new T.Points(dg,new T.PointsMaterial({map:DOT,size:.1,color:0xffd98a,transparent:true,opacity:.9,depthWrite:false,blending:ADD}));S.add(dust);
/* finale: skyline, fireworks, golden 50% OFF */
var city=new G(),wt=cvs(64,128),wx=wt.getContext('2d');S.add(city);wx.fillStyle='#0b1646';wx.fillRect(0,0,64,128);
for(i=0;i<70;i++){wx.fillStyle=Math.random()<.7?'#ffd76a':'#7fb0ff';wx.globalAlpha=.35+Math.random()*.4;wx.fillRect((i%8)*8+2,((i/8)|0)*14+3,4,6);}
var wmap=tex(wt),cmats=[0xffffff,0xaab8ff,0x8fa3ff].map(function(c){return new T.MeshBasicMaterial({map:wmap,color:c});}),gp=new Mesh(new T.PlaneGeometry(600,600),new T.MeshBasicMaterial({color:0x050d33}));
gp.rotation.x=-Math.PI/2;gp.position.y=-10;city.add(gp);
for(i=0;i<80;i++){var near_=i<56,x=near_?(Math.random()-.5)*110:(Math.random()<.5?-1:1)*(14+Math.random()*36),zz=near_?-(130+Math.random()*45):-(95+Math.random()*30),
h=near_&&Math.abs(x)<14?5+Math.random()*9:5+Math.random()*18,m=new Mesh(new T.BoxGeometry(2+Math.random()*5,h,2+Math.random()*5),cmats[i%3]);m.position.set(x,-10+h/2,zz);city.add(m);}
var FW=[],NF=80,FC=[0xffd21f,0xff4040,0x66aaff,0xffffff,0xff9a3c];
for(i=0;i<5;i++){var fg=new T.BufferGeometry();fg.setAttribute('position',new T.BufferAttribute(new Float32Array(NF*3),3));
 var fp=new T.Points(fg,new T.PointsMaterial({map:DOT,size:1.6,transparent:true,opacity:0,depthWrite:false,blending:ADD,fog:false}));fp.frustumCulled=false;S.add(fp);
 var fs_=spr(GG,0,0,0,0,S);fs_.material.fog=false;FW.push({p:fp,v:new Float32Array(NF*3),a:9,f:fs_});}
function boom(){var b=FW.find(function(o){return o.a>=2.4;});if(!b)return;b.a=0;var c=FC[(Math.random()*5)|0],cx=(Math.random()-.5)*80,cy=14+Math.random()*18,cz=-135-Math.random()*25,pa=b.p.geometry.attributes.position.array;
 b.p.material.color.setHex(c);b.f.material.color.setHex(c);b.f.position.set(cx,cy,cz);
 for(var i=0;i<NF;i++){var a=Math.random()*TAU,e=Math.acos(2*Math.random()-1),sp=7+Math.random()*8;pa[i*3]=cx;pa[i*3+1]=cy;pa[i*3+2]=cz;b.v[i*3]=Math.sin(e)*Math.cos(a)*sp;b.v[i*3+1]=Math.cos(e)*sp;b.v[i*3+2]=Math.sin(e)*Math.sin(a)*sp;}}
var big=new G(),SIGNC=new V(0,8.4,-124);big.add(mkSign('50% OFF',10,3.25,1600,520,300,true,.3,true));spr(GG,28,0,0,-1.5,big);big.position.copy(SIGNC);S.add(big);
/* sizing, input, loop */
var cw=1,ch=1,port=false,tTop=0,tH=1,sy=0,mx=0,my=0,tx_=0,ty_=0;
function fit(){cw=hero.clientWidth;ch=hero.clientHeight;if(!cw||!ch)return;R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.setSize(cw,ch,false);
cam.aspect=cw/ch;port=cam.aspect<1.05;cam.fov=port?70:58;cam.updateProjectionMatrix();big.scale.setScalar(port?.62:1);tTop=track.offsetTop;tH=track.offsetHeight;}
addEventListener('resize',fit);fit();
addEventListener('scroll',function(){sy=scrollY;},{passive:true});sy=scrollY;
addEventListener('pointermove',function(e){tx_=e.clientX/innerWidth*2-1;ty_=e.clientY/innerHeight*2-1;},{passive:true});
addEventListener('deviceorientation',function(e){if(e.gamma==null)return;tx_=cl(e.gamma/30,-1,1);ty_=cl(((e.beta||45)-45)/30,-1,1);},{passive:true});
var clock=new T.Clock(),sp={x:0,v:0},cps=new V(),cts=new V(),roll=0,first=true,nb=1,LAPT=new V(0,.8,-1),
cA=new T.Color(0x030c33),cB=new T.Color(0x0a1650),cC=new T.Color(0x050a28),cc=new T.Color(),k1=new T.Color(0x4f8bff),k2=new T.Color(0xffc933),k3=new T.Color(0xff9a50),kc=new T.Color(),a1=new T.Color(0x6f8cff),a2=new T.Color(0xb89a60),a3=new T.Color(0xff9a6f);
function frame(){
 if(!on)return;raf=requestAnimationFrame(frame);
 var dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime,tg=DBG?+DBG[1]:cl((sy-tTop)/Math.max(1,tH-innerHeight),0,1);
 if(DBG){sp.x=tg;sp.v=0;}else{var kk=mob?9:13,cd=mob?6:7.2;sp.v+=((tg-sp.x)*kk-sp.v*cd)*dt;sp.x+=sp.v*dt;}
 var p=cl(sp.x,0,1),s=pS(p),inT=s>sScr-.006,open=ez((p-.1)/.1);
 mx+=(tx_-mx)*(1-Math.exp(-dt*4));my+=(ty_-my)*(1-Math.exp(-dt*4));
 /* camera: position on spline, head turns to stations, bank on curves */
 at(s,v1);at(Math.min(1,s+.03),v2);
 if(p<.3)v2.lerp(LAPT,1-sm((p-.2)/.1));
 var wm=0,gk=0;for(var k=0;k<6;k++){var w=Math.exp(-Math.pow((s-SK[k])/ws,2));if(w>wm){wm=w;gk=k;}}
 if(p>.3&&p<.8&&wm>.01)v2.lerp(stn[gk].gz,sm(wm)*.85);
 if(p>.8)v2.lerp(SIGNC,sm((p-.8)/.13));
 at(s+.012,v3);at(s+.035,v4);var ax=v3.x-v1.x,az=v3.z-v1.z,bx_=v4.x-v3.x,bz=v4.z-v3.z,la=Math.hypot(ax,az)||1,lb=Math.hypot(bx_,bz)||1,
  rt=cl(-((ax/la)*(bz/lb)-(az/la)*(bx_/lb))*1.6,-.2,.2)*(p>.28&&p<.85?1:0);
 cps.lerp(v1,first?1:1-Math.exp(-dt*16));cts.lerp(v2,first?1:1-Math.exp(-dt*5));first=false;roll+=(rt-roll)*(1-Math.exp(-dt*3));
 cam.position.copy(cps);cam.lookAt(cts);cam.rotateZ(roll);cam.rotateY(-mx*.1);cam.rotateX(-my*.06);
 var o=1-sm(p/.22);if(o>0)cam.setViewOffset(cw,ch,port?0:-cw*.2*o,port?-ch*.18*o:0,cw,ch);else cam.clearViewOffset();
 /* laptop, beam, flash */
 hg.rotation.x=lp(1.45,-.25,open);lap.visible=p<.4;gS.scale.setScalar(2.5+open*5);gS.material.opacity=.2+open*.7;
 bm.opacity=sm((p-.14)/.06)*(1-sm((p-.27)/.04))*.9;L2.intensity=open*2.4*(1-sm((p-.3)/.08));
 fl.style.opacity=Math.exp(-Math.pow((s-sScr)/.006,2)).toFixed(3);
 /* tunnel: stations only near the camera */
 tunG.visible=inT;
 stn.forEach(function(q){var v=inT&&Math.abs(s-q.s)<.2;q.root.visible=v;if(v)q.u(t);});
 city.visible=p>.62;dust.position.y=Math.sin(t*.4)*.15;
 /* atmosphere: cool blue -> gold -> warm fireworks */
 cc.copy(cA).lerp(cB,sm((p-.2)/.15)).lerp(cC,sm((p-.76)/.1));S.background.copy(cc);S.fog.color.copy(cc);
 S.fog.density=lp(lp(.016,.03,sm((p-.2)/.1)),.01,sm((p-.76)/.1));
 kc.copy(k1).lerp(k2,sm((p-.18)/.15)).lerp(k3,sm((p-.8)/.12));L1.color.copy(kc);L1.position.copy(cps);
 amb.color.copy(a1).lerp(a2,sm((p-.18)/.15)).lerp(a3,sm((p-.8)/.12));
 /* finale */
 big.rotation.y=Math.sin(t*.6)*.2;big.position.y=SIGNC.y+Math.sin(t*1.1)*.25;
 if(p>.76&&t>nb){boom();nb=t+(p>.9?.7:1.1)+Math.random()*.6;}
 FW.forEach(function(b){if(b.a>=2.4){b.f.scale.set(0,0,1);return;}b.a+=dt;var pa=b.p.geometry.attributes.position.array;
  for(var i=0;i<NF;i++){b.v[i*3+1]-=5*dt;pa[i*3]+=b.v[i*3]*dt;pa[i*3+1]+=b.v[i*3+1]*dt;pa[i*3+2]+=b.v[i*3+2]*dt;}
  b.p.geometry.attributes.position.needsUpdate=true;b.p.material.opacity=Math.pow(Math.max(0,1-b.a/2.4),1.2);var fs=Math.max(0,1-b.a/.35)*22;b.f.scale.set(fs,fs,1);});
 /* overlays */
 var co=1-sm(p/.1),ff=sm((p-.94)/.05);
 copy.style.opacity=co.toFixed(3);copy.style.transform='translateY('+(-30*(1-co))+'px)';copy.style.pointerEvents=co<.1?'none':'';
 hero.style.setProperty('--sc',(1-sm(p/.12)).toFixed(3));cue.style.opacity=(1-sm(p/.04)).toFixed(3);
 fin.style.opacity=ff.toFixed(3);fin.style.pointerEvents=ff>.5?'auto':'none';fin.style.transform='translateY('+(20*(1-ff))+'px)';
 R.render(S,cam);}
function setOn(v){if(v&&!document.hidden){if(!on){on=true;clock.getDelta();frame();}}else{on=false;cancelAnimationFrame(raf);}}
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;setOn(vis);}).observe(track);else setOn(true);
document.addEventListener('visibilitychange',function(){setOn(vis);});
setOn(true);
}
})();
