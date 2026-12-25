// Shared shading. Characters: warped diffuse with a warm terminator plus an upward-facing rim light (the Team Fortress 2 recipe).
// Neon and lamps are cheap local lights evaluated in every material, so the whole street reacts to them without real point lights.
import * as THREE from 'three';
export const NL = 16;
export const lightU = { uPL: { value: Array.from({ length: NL }, () => new THREE.Vector4(0, -99, 0, 1)) }, uPC: { value: Array.from({ length: NL }, () => new THREE.Color(0, 0, 0)) }, uTime: { value: 0 }, uOff: { value: new THREE.Vector4(0, 0, 0, 0) }, uSwp: { value: new THREE.Vector4(999, 999, 999, 999) } }; /* uOff: how dead each quarter of the Grid is. uSwp: how far the light has got from its transformer */
export const lightGLSL = `uniform vec4 uOff,uSwp;float quart(vec4 v,vec3 w){return w.x>0.?(w.z>0.?v.x:v.y):(w.z>0.?v.z:v.w);}
/* 1 with power, 0 without */float mains(vec3 w){float o=quart(uOff,w),s=quart(uSwp,w);if(o==0.&&s>900.)return 1.;return (1.-o)*smoothstep(s,s-3.,length(abs(w.xz)-21.));}
uniform vec4 uPL[${NL}];uniform vec3 uPC[${NL}];
vec3 localLights(vec3 p,vec3 n,float wrap){vec3 s=vec3(0.);for(int i=0;i<${NL};i++){vec3 d=uPL[i].xyz-p;float r=uPL[i].w,l=length(d);if(l>r)continue;float a=1.-l/r;s+=uPC[i]*a*a*max(0.,(dot(n,d/l)+wrap)/(1.+wrap));}return s;}`;
/** 0 at night, 1 in daylight: additive effects need something darker behind them once the background is bright. */
export const dayU = { value: 0 };
export const lookU = { uRim: { value: new THREE.Color(0.32, 0.62, 1.0) }, uRimK: { value: 1.15 }, uFine: { value: 1 } }; /* uFine: surface detail, 0 to switch it off */
const wp = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aMat;varying vec3 vMat;varying vec3 vWP;varying vec3 vWN;varying vec3 vBP;').replace('#include <fog_vertex>', '#include <fog_vertex>\nvMat=aMat;vBP=position;vWP=(modelMatrix*vec4(transformed,1.)).xyz;vWN=normalize(mat3(modelMatrix)*objectNormal);'); };
export function characterMat(map = null, nood = null) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, map, roughness: 0.8, metalness: 0 }); const u = m.userData.u = { uFlash: { value: 0 }, uWet: { value: 0 }, uHeat: { value: 0 }, uTint: { value: new THREE.Color(1, 1, 1) }, uGlow: { value: 1 }, uGold: { value: 0 }, uPlat: { value: 0 }, uEdge: { value: new THREE.Color(0, 0, 0) } };
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, lookU, lightU, u); wp(s);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vMat,vWP,vWN;uniform vec3 uRim,uTint,uEdge;uniform float uRimK,uFlash,uWet,uHeat,uGlow,uGold,uPlat,uTime,uFine;${lightGLSL}${detailGLSL}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(clamp(vMat.x+sf.a*uFine,.06,1.),wR,wK);').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif(uFine>0.)normal=bumped(-vViewPosition,normal,gH*uFine*(1.-.55*wK)+wH);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vMat.y*0.75;')
      .replace('#include <color_fragment>', '#include <color_fragment>\nvec4 sf=vec4(1.,1.,1.,0.);gH=0.;if(uFine>0.){sf=surf(floor(max(0.,-vMat.z)+.5),vBP,length(fwidth(vBP))*.7,diffuseColor.rgb);diffuseColor.rgb*=mix(vec3(1.),sf.rgb,uFine);}\nwK=0.;wH=0.;wR=.3;if(uWet>.01&&vMat.z<.01)diffuseColor.rgb=soaked(floor(max(0.,-vMat.z)+.5),vBP,diffuseColor.rgb);diffuseColor.rgb*=uTint;')
      .replace('#include <opaque_fragment>', `vec3 V0=normalize(vViewPosition);float nv=min(1.0,abs(dot(V0,normal))+0.05);vec3 upV=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;float up=clamp(dot(normal,upV)*0.6+0.5,0.,1.);
        float rim=pow(1.-nv,3.0)*up;vec3 LL=localLights(vWP,normalize(vWN),0.35);outgoingLight+=diffuseColor.rgb*(LL+vec3(.17,.18,.23))+(uRim*uRimK*0.55+LL*0.9)*rim*(0.25+diffuseColor.rgb*1.5);outgoingLight+=vec3(.22,.46,.66)*wK*(pow(1.-nv,2.4)*.4+.05*up);
        outgoingLight+=vColor.rgb*max(vMat.z,0.)*uGlow;outgoingLight+=(uGold>0.?vec3(1.7,1.0,.18)*uGold:vec3(.95,.22,1.9)*-uGold)*rim*1.8;if(uGold<0.)outgoingLight+=vec3(.16,.03,.34)*-uGold;if(uGold>0.){float gl=dot(outgoingLight,vec3(.3,.59,.11));outgoingLight=mix(outgoingLight,vec3(1.5,.93,.2)*(gl*1.15+.025),.62*min(uGold,1.));}if(uPlat>0.){/* liquid chrome: a fake sky and ground mirrored in him, an oil-film edge, and a glint that runs up it */float gp=dot(outgoingLight,vec3(.3,.59,.11));float ny=normalize(vWN).y+sin(vWP.y*9.+vWP.x*5.+uTime*.8)*.05;vec3 chr=mix(vec3(.20,.21,.27),vec3(.09,.11,.17),smoothstep(-.8,-.02,ny));chr=mix(chr,vec3(.62,.78,1.0),smoothstep(-.02,.10,ny)*(1.-.4*smoothstep(.12,.9,ny)));vec3 film=.5+.5*cos(6.283*(vec3(0.,.33,.67)+(1.-nv)*1.2+vWP.y*.35+uTime*.22));float edge=pow(1.-nv,2.2);outgoingLight=mix(outgoingLight,chr*(.45+min(gp,.8)*.9),.86*uPlat);outgoingLight+=(film*edge*.6+vec3(.6,.8,1.15)*rim*.5)*uPlat;float gb=pow(max(0.,sin(vWP.y*1.9+vWP.x*.5-uTime*2.6)),40.);outgoingLight+=vec3(1.0,1.2,1.5)*gb*(.25+edge)*uPlat;}outgoingLight+=vec3(1.4,.45,.08)*uHeat*(rim*1.5+.12);outgoingLight+=uEdge*(pow(1.-nv,2.6)+.02);outgoingLight=mix(outgoingLight,vec3(1.0,1.2,1.4),min(uFlash,1.)*.8);outgoingLight=clamp(outgoingLight,vec3(0.),vec3(7.));
        #include <opaque_fragment>`)
      .replace('#include <lights_physical_pars_fragment>', THREE.ShaderChunk.lights_physical_pars_fragment.replace('float dotNL = saturate( dot( geometryNormal, directLight.direction ) );', 'float dotNL = smoothstep(-0.3,0.85,dot( geometryNormal, directLight.direction ));').replace('reflectedLight.directSpecular += irradiance *', 'reflectedLight.directSpecular += saturate( dot( geometryNormal, directLight.direction ) ) * directLight.color *').replace('vec3 irradiance = dotNL * directLight.color;', 'vec3 irradiance = dotNL * directLight.color * mix(vec3(1.3,0.8,0.72),vec3(1.0),smoothstep(0.1,0.6,dotNL));')); };
  if (nood) { const base = m.onBeforeCompile; m.onBeforeCompile = (s) => { base(s); s.uniforms.uN = nood; stuffed(s); }; }
  m.customProgramCacheKey = () => (nood ? 'charN' : 'char') + !!map; return m;
}
/** Swaps a character's materials for ones that can be half spaghetti. uN: how high it's filled, how high it has turned real, in the pose it was sculpted in. */
export const noodled = (c) => { const x = { value: new THREE.Vector3(-1, -1, 0) }; c.mats.length = 0; c.root.traverse((o) => { if (o.isMesh) { o.material = characterMat(o.material.map, x); c.mats.push(o.material); } }); return { x }; };
const stuffed = (s) => {
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec3 uN;').replace('#include <begin_vertex>', '#include <begin_vertex>\n{float k=step(position.y,uN.x)*smoothstep(uN.y-.02,uN.y+.1,position.y);transformed+=normal*k*(.016+.010*sin(position.y*95.+position.x*40.+uN.z*3.));}');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uN;float nGh,nK,nEd;')
    .replace('diffuseColor.rgb*=uTint;', `diffuseColor.rgb*=uTint;nGh=0.;nK=0.;nEd=0.;{vec3 p=vBP;float near=exp(-max(0.,uN.x-p.y)*7.),wo=n3(p*vec3(5.,4.,5.)+vec3(0.,-uN.z*.2,2.)),an=atan(p.x,p.z);
      /* two layers of strands lying over each other, crawling where it's still being filled */float fa=p.y*15.+wo*3.6+sin(an*2.+p.y*8.)*1.1+uN.z*near*1.6,fb=(p.x*.75+p.z*.65+p.y*.8)*15.+n3(p*6.+9.)*3.2+uN.z*near*1.2;float da=2.*fract(fa)-1.,db=2.*fract(fb)-1.,ha=sqrt(max(0.,1.-da*da)),hb=sqrt(max(0.,1.-db*db)),pk=smoothstep(-.12,.12,n3(p*7.5+4.)-.5+(ha-hb)*.22);float h=mix(hb,ha,pk),id=h31(vec3(mix(floor(fb)+40.,floor(fa),step(.5,pk)),3.,1.));
      float lv=uN.x+(id-.5)*.13+(n3(p*15.)-.5)*.07;if(p.y>lv){/* nothing in there yet: just the outline, marching */float nv=abs(dot(normalize(vNormal),normalize(vViewPosition)));if(nv>.5||fract((gl_FragCoord.x+gl_FragCoord.y)*.05-uN.z*1.5)<.4)discard;nGh=1.;}
      float re=uN.y+(id-.5)*.10;nK=smoothstep(re-.01,re+.05,p.y);nEd=smoothstep(.09,.0,abs(p.y-re))*step(-.05,uN.y);vec3 nc=mix(vec3(.075,.026,.006),vec3(.60,.37,.115),smoothstep(.10,.90,h))*(.80+.34*id);nc=mix(nc,vec3(.34,.035,.008)*(.35+.75*h),smoothstep(.60,.70,n3(p*5.+20.))*.8);diffuseColor.rgb=mix(diffuseColor.rgb,nc,nK);gH=mix(gH,h*.022,nK);}`)
    .replace('float roughnessFactor=mix(', 'float roughnessFactor=mix(mix(').replace(',wR,wK);', ',wR,wK),.34,nK);')
    .replace('#include <opaque_fragment>', 'outgoingLight+=vec3(1.9,1.1,.35)*nEd;if(nGh>.5)outgoingLight=vec3(1.5,1.2,.62);\n#include <opaque_fragment>'); };
/** Surface detail worked out per pixel in the pose the thing was sculpted in: weave, twill, grain, pores, strands, brushing. gH is height in metres. Each layer fades out before it gets finer than a pixel. */
const detailGLSL = `varying vec3 vBP;float gH,wK,wH,wR;float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
  float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
  vec4 surf(float k,vec3 p,float px,vec3 c){/* rgb multiplier, roughness offset */vec3 m=vec3(1.);float r=0.;gH=0.;
    #define SEE(s) (1.-smoothstep(.22,.6,px/(s)))
    if(k<.5)return vec4(m,r);
    if(k<2.5||k>8.5&&k<9.5){/* threads run along the cloth, not through it */vec3 bn=abs(cross(dFdx(p),dFdy(p)));vec2 q2=bn.y>max(bn.x,bn.z)*1.2?p.xz:bn.x>bn.z?p.zy:p.xy;/* cloth: creases you can see across the room, threads up close */float a=n3(p*vec3(15.,34.,15.)+3.),b=n3(p*vec3(38.,60.,38.)+9.),cr=1.-(2.*a-1.)*(2.*a-1.);cr=cr*cr*cr;float s1=SEE(.03);gH=(cr*.0026+b*.0011)*s1;m*=mix(1.,.80+.30*cr+.14*b,s1);
      if(k<1.5){float s=SEE(.0052),w=sin(q2.x*1210.)*sin(q2.y*1210.);gH+=w*.00022*s;m*=1.+w*.10*s;}
      else if(k<2.5){float s=SEE(.0056),w=sin((q2.x+q2.y)*1130.),q=n3(p*vec3(260.,40.,260.));gH+=w*.00024*s;m*=1.+w*.13*s;float fade=smoothstep(.45,.85,n3(p*vec3(9.,7.,9.)+5.))*.5+cr*cr*.22*s1;m*=mix(vec3(1.),vec3(1.35,1.32,1.24),fade)*(1.+(q-.5)*.30*SEE(.006));}
      else{float s=SEE(.011),v=q2.y*560.,w=abs(sin(q2.x*285.+sin(v)*.9));gH+=w*.0011*s;m*=1.+(w-.5)*.42*s;}}
    else if(k<3.5){float g=n3(p*230.),h=n3(p*520.),big=n3(p*21.+2.),sc=n3(p*vec3(70.,16.,70.)+7.),s=SEE(.0045);gH=(g*.00085+h*.0003)*s+(1.-abs(2.*sc-1.))*.0012*SEE(.02);m*=(1.+(g-.5)*.42*s)*(.80+.42*big);float ck=smoothstep(.90,1.,1.-abs(2.*sc-1.))*smoothstep(.5,.7,big);m*=mix(vec3(1.),vec3(1.5,1.36,1.18),ck*.5*SEE(.02));r=(g-.5)*.25*s-.10*big;}
    else if(k<4.5){float a=n3(p*46.+1.),b=n3(p*150.),q=n3(p*640.),s=SEE(.0024);gH=q*.00016*s+b*.00012*SEE(.007);m*=vec3(1.+(a-.5)*.10,1.-(a-.5)*.12,1.-(a-.5)*.16)*(1.+(b-.5)*.09*SEE(.007))*(1.+(q-.5)*.08*s);r=(b-.5)*.12;}
    else if(k<5.5||k>6.5&&k<7.5){float t=k<6.?1.:.6,a=n3(vec3(p.x*520.,p.y*46.,p.z*300.)*t),b=n3(vec3(p.x*190.,p.y*20.,p.z*110.)*t+4.),s=SEE(.0034/t);gH=a*.0007*s+b*.0011*SEE(.009/t);m*=(1.+(a-.5)*.75*s)*(.78+.44*b);r=(a-.5)*.2;}
    else if(k<6.5){float a=n3(p*vec3(90.,900.,90.)),b=n3(p*30.),q=n3(p*vec3(240.,24.,240.)+6.);gH=a*.00005*SEE(.002);m*=.86+.26*b;float sc=smoothstep(.86,.97,q)*SEE(.006);m*=1.+sc*.5;r=(b-.4)*.34+(a-.5)*.12*SEE(.002);}
    else if(k>9.5){float a=n3(p*95.),b=n3(p*260.),q=n3(p*18.),pit=smoothstep(.74,.9,a)*SEE(.012);gH=(b*.0016+a*.0022)*SEE(.007)-pit*.004;m*=(.74+.5*q)*(1.+(b-.5)*.42*SEE(.005))*(1.-pit*.4);r=.1;}
    else{float a=n3(p*300.),b=n3(p*24.);gH=a*.0002*SEE(.0035);m*=.84+.3*b;r=(b-.5)*.2;}
    return vec4(m,r);}
  /* Water, by what it lands on. wK: how wet this very spot is. It starts in patches, spreads, and runs down, so hems and cuffs go first. Cloth drinks it and darkens, skin and metal carry it as beads. wH: height of the water itself, wR: how glossy wet is here. */
  vec3 soaked(float k,vec3 p,vec3 c){float a=n3(p*vec3(8.,5.5,8.)+1.7),b=n3(p*vec3(27.,17.,27.)+4.1),th=.10+.62*a+.22*(b-.5)+.12*smoothstep(.5,1.6,p.y);wK=smoothstep(th-.05,th+.10,uWet*1.02);if(wK<=0.)return c;float hard=step(3.5,k)*(1.-step(4.5,k))+step(5.5,k)*(1.-step(6.5,k))+step(9.5,k),hair=step(4.5,k)*(1.-step(5.5,k));float s=1.-smoothstep(.25,.7,length(fwidth(p))*.7/.006);
    /* rivulets: thin, crooked, each at its own pace */float an=atan(p.x,p.z)*6.+p.y*.6+(n3(p*vec3(6.,11.,6.))-.5)*1.1,id=floor(an),fx=abs(fract(an)-.5),hh=h31(vec3(id,3.,7.)),run=fract(p.y*1.3+uTime*(.16+.34*hh)+hh*9.),lane=step(.45,hh)*smoothstep(.055,.0,fx)*smoothstep(.0,.06,run)*smoothstep(.62,.10,run)*smoothstep(.45,.8,uWet);wH=lane*.0055*s;
    /* beads */vec3 q=p*105.,i=floor(q),f=fract(q)-.5;float rr=h31(i),bd=smoothstep(.34*rr,.0,length(f-.22*(vec3(h31(i+7.),h31(i+13.),h31(i+19.))-.5)))*step(.62,rr);wH+=bd*.0026*s*max(hard,.3);
    float l=dot(c,vec3(.3,.59,.11));vec3 drunk=mix(vec3(l),c,1.28)*mix(.36,.47,smoothstep(.0,.5,l));/* cloth goes darker and richer, never black */float rim=smoothstep(.9,.45,wK)*wK;c=mix(c,mix(mix(drunk,c*.95,hard),c*.55,hair),wK)*(1.-rim*.22*(1.-hard));wR=mix(mix(.33,.17,hard),.24,hair)-.16*lane;return max(c,vec3(0.));}
  vec3 bumped(vec3 pos,vec3 N,float h){vec3 sx=dFdx(pos),sy=dFdy(pos),R1=cross(sy,N),R2=cross(N,sx);float det=dot(sx,R1);vec3 g=sign(det)*(dFdx(h)*R1+dFdy(h)*R2);return normalize(abs(det)*N-g);}`;
/** City material: one draw call, surface kind picked per vertex (0 flat,1 brick,2 lit window,3 concrete,4 metal,5 neon,6 dark window,7 corrugated). */
export function cityMat() {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0 });
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, lightU); wp(s); s.vertexShader = s.vertexShader.replace('varying vec3 vMat;', 'varying vec3 vMat;attribute vec2 aUV;varying vec2 vU;').replace('vMat=aMat;', 'vMat=aMat;vU=aUV;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vMat,vWP,vWN;varying vec2 vU;uniform float uTime;${lightGLSL}
      float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}vec3 gE;float gR;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        gE=vec3(0.);gR=.85;float k=vMat.x,sd=vMat.y;vec3 an=abs(vWN);diffuseColor.rgb*=1.22;vec2 wv=an.x>.5?vWP.zy:an.y>.5?vWP.xz:vWP.xy;vec3 c=diffuseColor.rgb;float g=n2(wv*.7)*.6+n2(wv*3.1)*.4;
        if(k<.5){c*=.82+g*.36;}
        else if(k<1.5){vec2 b=wv*vec2(2.2,5.2);b.x+=mod(floor(b.y),2.)*.5;vec2 f=fract(b);float mo=smoothstep(.0,.07,f.x)*smoothstep(1.,.93,f.x)*smoothstep(.0,.16,f.y)*smoothstep(1.,.84,f.y);float fw=fwidth(b.y);mo=mix(mo,.8,smoothstep(.25,.9,fw));c*=mix(.5,1.,mo)*(.72+.5*h2(floor(b))*(1.-smoothstep(.3,1.,fw)))*(.7+g*.5);gR=.9;}
        else if(k<2.5){vec2 q=vU;vec3 w=c;float cur=step(q.x,.24+.1*h2(vec2(sd,1.)))+step(.78-.1*h2(vec2(sd,2.)),q.x);w*=mix(1.,.55,min(1.,cur)*step(.35,h2(vec2(sd,3.))));w*=.55+.6*smoothstep(0.,.9,q.y);float sil=smoothstep(.16,.13,abs(q.x-.35-.3*h2(vec2(sd,5.))))*step(q.y,.42)*step(.8,h2(vec2(sd,6.)));w*=1.-sil*.8;float fl=step(.97,h2(vec2(sd,7.)))*step(.5,sin(uTime*13.+sin(uTime*7.)*3.));gE=w*(.92-fl*.6);c=vec3(.02);gR=.2;}
        else if(k<3.5){float cr=smoothstep(.49,.5,n2(wv*1.3+7.))*smoothstep(.53,.51,n2(wv*1.3+7.));c*=(.75+g*.45)*(1.-cr*.35);}
        else if(k<4.5){c*=.8+g*.4;gR=.42;}
        else if(k<5.5){gE=c/max(1.,max(c.r,max(c.g,c.b)))*(1.02+.12*sin(uTime*40.+sd*30.)*step(.8,fract(sd*7.)));c*=.1;}
        else if(k<6.5){c*=.6+.5*vU.y;gR=.08;gE=vec3(.02,.05,.09)*vU.y;}
        else{float r=sin(wv.x*16.);c*=(.72+.28*r)*(.8+g*.4);gR=.5;}
        if(k<1.5||k>2.5)c*=mix(.42,1.,smoothstep(-.2,2.6,vWP.y));diffuseColor.rgb=c;`).replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gR;')
      .replace('#include <opaque_fragment>', `if(abs(vWP.x)<56.&&abs(vWP.z)<56.&&length(vWP.xz)>9.)gE*=mix(.03,1.,min(1.2,mains(vWP)));outgoingLight+=diffuseColor.rgb*localLights(vWP,normalize(vWN),.15)*1.5+gE;\n#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => 'city'; return m;
}
