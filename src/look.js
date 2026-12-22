// Shared shading. Characters: warped diffuse with a warm terminator plus an upward-facing rim light (the Team Fortress 2 recipe).
// Neon and lamps are cheap local lights evaluated in every material, so the whole street reacts to them without real point lights.
import * as THREE from 'three';
export const NL = 16;
export const lightU = { uPL: { value: Array.from({ length: NL }, () => new THREE.Vector4(0, -99, 0, 1)) }, uPC: { value: Array.from({ length: NL }, () => new THREE.Color(0, 0, 0)) }, uTime: { value: 0 } };
export const lightGLSL = `uniform vec4 uPL[${NL}];uniform vec3 uPC[${NL}];
vec3 localLights(vec3 p,vec3 n,float wrap){vec3 s=vec3(0.);for(int i=0;i<${NL};i++){vec3 d=uPL[i].xyz-p;float r=uPL[i].w,l=length(d);if(l>r)continue;float a=1.-l/r;s+=uPC[i]*a*a*max(0.,(dot(n,d/l)+wrap)/(1.+wrap));}return s;}`;
/** 0 at night, 1 in daylight: additive effects need something darker behind them once the background is bright. */
export const dayU = { value: 0 };
export const lookU = { uRim: { value: new THREE.Color(0.32, 0.62, 1.0) }, uRimK: { value: 1.15 } };
const wp = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aMat;varying vec3 vMat;varying vec3 vWP;varying vec3 vWN;').replace('#include <fog_vertex>', '#include <fog_vertex>\nvMat=aMat;vWP=(modelMatrix*vec4(transformed,1.)).xyz;vWN=normalize(mat3(modelMatrix)*objectNormal);'); };
export function characterMat(map = null) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, map, roughness: 0.8, metalness: 0 }); const u = m.userData.u = { uFlash: { value: 0 }, uWet: { value: 0 }, uHeat: { value: 0 }, uTint: { value: new THREE.Color(1, 1, 1) }, uGlow: { value: 1 }, uGold: { value: 0 }, uPlat: { value: 0 } };
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, lookU, lightU, u); wp(s);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vMat,vWP,vWN;uniform vec3 uRim,uTint;uniform float uRimK,uFlash,uWet,uHeat,uGlow,uGold,uPlat,uTime;${lightGLSL}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(vMat.x,0.16,uWet*0.85);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vMat.y*0.75;')
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb*=uTint*mix(1.0,0.6,uWet*step(vMat.z,0.01));')
      .replace('#include <opaque_fragment>', `vec3 V0=normalize(vViewPosition);float nv=min(1.0,abs(dot(V0,normal))+0.05);vec3 upV=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;float up=clamp(dot(normal,upV)*0.6+0.5,0.,1.);
        float rim=pow(1.-nv,3.0)*up;vec3 LL=localLights(vWP,normalize(vWN),0.35);outgoingLight+=diffuseColor.rgb*(LL+vec3(.17,.18,.23))+(uRim*uRimK*0.55+LL*0.9)*rim*(0.25+diffuseColor.rgb*1.5);
        float dr=smoothstep(0.86,0.99,sin(vWP.y*46.-uTime*9.+sin(vWP.x*60.)*2.+sin(vWP.z*53.)*2.));outgoingLight+=vec3(.35,.6,.8)*dr*smoothstep(.25,.7,uWet)*0.3;
        outgoingLight+=vColor.rgb*vMat.z*uGlow;outgoingLight+=(uGold>0.?vec3(1.7,1.0,.18)*uGold:vec3(.95,.22,1.9)*-uGold)*rim*1.8;if(uGold<0.)outgoingLight+=vec3(.16,.03,.34)*-uGold;if(uGold>0.){float gl=dot(outgoingLight,vec3(.3,.59,.11));outgoingLight=mix(outgoingLight,vec3(1.5,.93,.2)*(gl*1.15+.025),.62*min(uGold,1.));}if(uPlat>0.){/* liquid chrome: a fake sky and ground mirrored in him, an oil-film edge, and a glint that runs up it */float gp=dot(outgoingLight,vec3(.3,.59,.11));float ny=normalize(vWN).y+sin(vWP.y*9.+vWP.x*5.+uTime*.8)*.05;vec3 chr=mix(vec3(.20,.21,.27),vec3(.09,.11,.17),smoothstep(-.8,-.02,ny));chr=mix(chr,vec3(.62,.78,1.0),smoothstep(-.02,.10,ny)*(1.-.4*smoothstep(.12,.9,ny)));vec3 film=.5+.5*cos(6.283*(vec3(0.,.33,.67)+(1.-nv)*1.2+vWP.y*.35+uTime*.22));float edge=pow(1.-nv,2.2);outgoingLight=mix(outgoingLight,chr*(.45+min(gp,.8)*.9),.86*uPlat);outgoingLight+=(film*edge*.6+vec3(.6,.8,1.15)*rim*.5)*uPlat;float gb=pow(max(0.,sin(vWP.y*1.9+vWP.x*.5-uTime*2.6)),40.);outgoingLight+=vec3(1.0,1.2,1.5)*gb*(.25+edge)*uPlat;}outgoingLight+=vec3(1.4,.45,.08)*uHeat*(rim*1.5+.12);outgoingLight=mix(outgoingLight,vec3(1.0,1.2,1.4),min(uFlash,1.)*.8);outgoingLight=clamp(outgoingLight,vec3(0.),vec3(7.));
        #include <opaque_fragment>`)
      .replace('#include <lights_physical_pars_fragment>', THREE.ShaderChunk.lights_physical_pars_fragment.replace('float dotNL = saturate( dot( geometryNormal, directLight.direction ) );', 'float dotNL = smoothstep(-0.3,0.85,dot( geometryNormal, directLight.direction ));').replace('reflectedLight.directSpecular += irradiance *', 'reflectedLight.directSpecular += saturate( dot( geometryNormal, directLight.direction ) ) * directLight.color *').replace('vec3 irradiance = dotNL * directLight.color;', 'vec3 irradiance = dotNL * directLight.color * mix(vec3(1.3,0.8,0.72),vec3(1.0),smoothstep(0.1,0.6,dotNL));')); };
  m.customProgramCacheKey = () => 'char' + !!map; return m;
}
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
      .replace('#include <opaque_fragment>', `outgoingLight+=diffuseColor.rgb*localLights(vWP,normalize(vWN),.15)*1.5+gE;\n#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => 'city'; return m;
}
