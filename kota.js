/* Mikasa Wireless: halaman setelah login. Kota pantai saat fajar, dibuat dari kode (WebGL2 dan Web Audio), tanpa CDN. */
(()=>{
/* ---------- alat WebGL2 ---------- */
class Mesin{constructor(cv,o={}){const g=this.g=cv.getContext("webgl2",{antialias:false,alpha:false,depth:false,stencil:false,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!o.uji&&!o.rekam,preserveDrawingBuffer:!!o.rekam});if(!g)throw Error("webgl2");this.cv=cv;this.o=o;this.hd=!!(g.getExtension("EXT_color_buffer_float")||g.getExtension("EXT_color_buffer_half_float"));g.getExtension("OES_texture_float_linear");this.sejajar=g.getExtension("KHR_parallel_shader_compile");this.kosong=g.createVertexArray();this.unit={};this.P={};this._r=[]}
  /* program dikumpulkan dulu supaya HP bisa menyusunnya bersamaan */
  prog(nm,vs,fs){const g=this.g,p=g.createProgram(),X=[[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,fs]].map(([t,s])=>{const x=g.createShader(t);g.shaderSource(x,s.trim().replace(/precision (highp|mediump) float;/,"precision highp float;precision highp int;")); /* di HP, bawaan int hanya 16 bit */g.compileShader(x);g.attachShader(p,x);return[x,s]});g.linkProgram(p);this._r.push([nm,p,X])}
  /* menunggu penyusunan shader tanpa membekukan halaman */
  async tunggu(ms=2500){const g=this.g,x=this.sejajar,t=performance.now();if(!x){await new Promise(r=>setTimeout(r,30));return}while(performance.now()-t<ms&&this._r.some(([,p])=>!g.getProgramParameter(p,x.COMPLETION_STATUS_KHR)))await new Promise(r=>setTimeout(r,16))}
  siap(){const g=this.g;for(const[nm,p,X]of this._r){if(!g.getProgramParameter(p,g.LINK_STATUS)){X.forEach(([x,s])=>{if(!g.getShaderParameter(x,g.COMPILE_STATUS)){const e=g.getShaderInfoLog(x),n=+(/ERROR: \d+:(\d+)/.exec(e)||[])[1]||1;throw Error(nm+": "+e+"\n"+s.trim().split("\n").slice(Math.max(0,n-2),n+1).join("\n"))}});throw Error(nm+": "+g.getProgramInfoLog(p))}const u={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=g.getActiveUniform(p,i),q=a.name.replace("[0]","");u[q]=[g.getUniformLocation(p,a.name),a.type]}this.P[nm]={p,u}}this._r=[]}
  pakai(nm,...S){const g=this.g,P=this.P[nm];g.useProgram(P.p);let t=0;for(const s of S)for(const k in s){const a=P.u[k];if(!a)continue;const v=s[k],[l,y]=a;switch(y){case g.FLOAT:v.length?g.uniform1fv(l,v):g.uniform1f(l,v);break;case g.FLOAT_VEC2:g.uniform2fv(l,v);break;case g.FLOAT_VEC3:g.uniform3fv(l,v);break;case g.FLOAT_VEC4:g.uniform4fv(l,v);break;case g.INT:case g.BOOL:g.uniform1i(l,v);break;case g.FLOAT_MAT3:g.uniformMatrix3fv(l,false,v);break;case g.FLOAT_MAT4:g.uniformMatrix4fv(l,false,v);break;case g.SAMPLER_2D:g.activeTexture(g.TEXTURE0+t);g.bindTexture(g.TEXTURE_2D,v);g.uniform1i(l,t++);break;case g.SAMPLER_CUBE:g.activeTexture(g.TEXTURE0+t);g.bindTexture(g.TEXTURE_CUBE_MAP,v);g.uniform1i(l,t++);break}}return P}
  /* larik: A = [[lokasi, jumlah, jenis, normal, langkah, geser]...] */
  larik(d,A,I=null){const g=this.g,v=g.createVertexArray();g.bindVertexArray(v);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,d,g.STATIC_DRAW);for(const[l,n,t,m,s,o,dv]of A){g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,t,!!m,s,o);if(dv)g.vertexAttribDivisor(l,1)}if(I){const i=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,i);g.bufferData(g.ELEMENT_ARRAY_BUFFER,I,g.STATIC_DRAW)}g.bindVertexArray(null);return{v,n:I?I.length:0}}
  jala(S){const g=this.g;return this.larik(new Uint8Array(S.b,0,S.n*S.L),[[0,3,g.FLOAT,0,44,0],[1,3,g.FLOAT,0,44,12],[2,4,g.UNSIGNED_BYTE,1,44,24],[3,4,g.UNSIGNED_BYTE,0,44,28],[4,4,g.UNSIGNED_BYTE,1,44,32],[5,2,g.FLOAT,0,44,36]],S.i.slice(0,S.m))}
  tek(w,h,f,t,ft,d=null,sm=true,wr=false){const g=this.g,x=g.createTexture();g.bindTexture(g.TEXTURE_2D,x);g.texImage2D(g.TEXTURE_2D,0,f,w,h,0,t,ft,d);const m=sm?g.LINEAR:g.NEAREST;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,m);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,m);const c=wr?g.REPEAT:g.CLAMP_TO_EDGE;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,c);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,c);return x}
  warna(w,h,sm=true){const g=this.g;return this.hd?this.tek(w,h,g.RGBA16F,g.RGBA,g.HALF_FLOAT,null,sm):this.tek(w,h,g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,null,sm)}
  layar(x,dp){const g=this.g,f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,x,0);if(dp)g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,dp);return f}
  penuh(){const g=this.g;g.bindVertexArray(this.kosong);g.drawArrays(g.TRIANGLES,0,3)}
}
/* Pemeriksaan kesehatan: membaca beberapa baris layar tanpa menghentikan animasi. Hasil: maks = piksel paling terang, hitam = porsi hitam pekat */
class Periksa{
  constructor(g){this.g=g;this.f=null;this.b=g.createBuffer()}
  minta(W,Y){const g=this.g;if(this.f)return;this.n=W*4*Y.length;g.bindFramebuffer(g.FRAMEBUFFER,null);g.bindBuffer(g.PIXEL_PACK_BUFFER,this.b);g.bufferData(g.PIXEL_PACK_BUFFER,this.n,g.STREAM_READ);Y.forEach((y,i)=>g.readPixels(0,y,W,1,g.RGBA,g.UNSIGNED_BYTE,i*W*4));g.bindBuffer(g.PIXEL_PACK_BUFFER,null);this.f=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);g.flush()}
  hasil(){const g=this.g;if(!this.f)return null;const s=g.clientWaitSync(this.f,0,0);if(s===g.TIMEOUT_EXPIRED)return null;g.deleteSync(this.f);this.f=null;if(s===g.WAIT_FAILED)return null;const d=new Uint8Array(this.n);g.bindBuffer(g.PIXEL_PACK_BUFFER,this.b);g.getBufferSubData(g.PIXEL_PACK_BUFFER,0,d);g.bindBuffer(g.PIXEL_PACK_BUFFER,null);let m=0,h=0;for(let i=0;i<d.length;i+=4){const v=Math.max(d[i],d[i+1],d[i+2]);if(v>m)m=v;if(v<3)h++}return{maks:m,hitam:h/(d.length/4)}}
}
const VSL=`#version 300 es
precision highp float;out vec2 q;void main(){vec2 p=vec2(float(gl_VertexID%2)*4.-1.,float(gl_VertexID/2)*4.-1.);q=p;gl_Position=vec4(p,.99999,1.);}`;
/* ---------- hitungan dasar ---------- */
const PI=Math.PI,TAU=PI*2;
const kl=(v,a=0,b=1)=>v<a?a:v>b?b:v,mx=(a,b,u)=>a+(b-a)*u,hl=(a,b,t)=>{t=kl((t-a)/(b-a));return t*t*(3-2*t)};
const E={masuk:u=>u*u*u,keluar:u=>1-Math.pow(1-u,3),keluar5:u=>1-Math.pow(1-u,5),io:u=>u<.5?4*u*u*u:1-Math.pow(2-2*u,3)/2,balik:(u,k=1.7)=>1+(k+1)*Math.pow(u-1,3)+k*Math.pow(u-1,2)};
const benih=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* derau 256x256, dipakai GPU (tekstur) dan CPU (letak bintang) supaya keduanya sama */
const DR=(()=>{const r=benih(77),d=new Uint8Array(262144);for(let i=0;i<d.length;i++)d[i]=r()*256;return d})();
const dr=(x,y,k)=>{const X=Math.floor(x),Y=Math.floor(y);let f=x-X,g=y-Y;f=f*f*(3-2*f);g=g*g*(3-2*g);const a=X&255,b=X+1&255,c=(Y&255)*256,d=(Y+1&255)*256;return mx(mx(DR[(c+a)*4+k],DR[(c+b)*4+k],f),mx(DR[(d+a)*4+k],DR[(d+b)*4+k],f),g)/255};
const fbk=(x,y,k,n)=>{let s=0,a=.5,w=0;for(let i=0;i<n;i++){s+=a*dr(x,y,k);w+=a;a*=.5;const q=x*1.62-y*1.18+5.3;y=x*1.18+y*1.62+9.1;x=q}return s/w};
const FS_TURUN=`#version 300 es
precision highp float;in vec2 q;out vec4 o;uniform sampler2D uA;uniform vec2 uH;uniform float uAmb;
// Satu piksel rusak (NaN) tidak boleh menyebar menjadi kotak hitam. Sengaja memakai perbandingan biasa, bukan hitungan bit:
// bila suatu chip HP menghitungnya lain, gambar tetap tampil apa adanya, bukan hilang.
vec3 am(vec3 c){float s=c.r+c.g+c.b;return s>=0.?min(max(vec3(0.),c),vec3(64.)):vec3(0.);}
void main(){vec2 u=q*.5+.5;
 vec3 a=texture(uA,u+uH*vec2(-1.,-1.)).rgb,b=texture(uA,u+uH*vec2(1.,-1.)).rgb,c=texture(uA,u+uH*vec2(-1.,1.)).rgb,d=texture(uA,u+uH*vec2(1.,1.)).rgb,e=texture(uA,u).rgb;
 vec3 k;if(uAmb>0.){a=am(a);b=am(b);c=am(c);d=am(d);e=am(e);vec4 w=1./(1.+vec4(max(a.r,max(a.g,a.b)),max(b.r,max(b.g,b.b)),max(c.r,max(c.g,c.b)),max(d.r,max(d.g,d.b))));k=(a*w.x+b*w.y+c*w.z+d*w.w)/(w.x+w.y+w.z+w.w);}else k=(a+b+c+d)*.2+e*.2;o=vec4(k,1.);}`;
const FS_NAIK=`#version 300 es
precision highp float;in vec2 q;out vec4 o;uniform sampler2D uA,uB;uniform vec2 uH;uniform float uW;void main(){vec2 u=q*.5+.5;
 vec3 k=(texture(uA,u+uH*vec2(-1.,0.)).rgb+texture(uA,u+uH*vec2(1.,0.)).rgb+texture(uA,u+uH*vec2(0.,-1.)).rgb+texture(uA,u+uH*vec2(0.,1.)).rgb)*.17+texture(uA,u).rgb*.32;o=vec4(texture(uB,u).rgb+k*uW,1.);}`;
const FS_AKHIR=`#version 300 es
precision highp float;in vec2 q;out vec4 o;uniform sampler2D uA,uB,uNs;uniform vec2 uRes,uPus,uKb;uniform float uEks,uMek,uZum,uCa,uW,uVin;uniform vec4 uKilat,uSy;uniform vec2 uSp;uniform vec3 uSw;
vec3 am(vec3 c){float s=c.r+c.g+c.b;return s>=0.?min(max(vec3(0.),c),vec3(64.)):vec3(0.);}
vec4 hal(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return texture(uNs,(i+f+.5)/256.);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 u=q*.5+.5;vec3 k,sy=vec3(0.);float bl=0.;
 // sayatan: gambar terbelah dua kali membentuk tanda silang
 if(uSy.w>0.){vec2 p=gl_FragCoord.xy-uSp;float L=uSy.w;const vec2 n1=vec2(.6691,.7431),n2=vec2(-.7071,.7071);vec2 g=vec2(0.);
  for(int i=0;i<2;i++){vec2 n=i==0?n1:n2,t=vec2(n.y,-n.x)*(i==0?-1.:1.);float pr=i==0?uSy.x:uSy.y;if(pr<=0.)continue;float d=dot(p,n),s=dot(p,t);
   float ma=smoothstep(L*(pr*2.4-1.2),L*(pr*2.4-1.2)-L*.12,s)*smoothstep(L*1.05,L*.45,abs(s)),w=uSy.z*ma,a=abs(d);
   g+=n*sign(d)*w+t*sign(d)*w*.9;float inti=smoothstep(w+1.,w*.35,a)*step(.3,w),te=exp(-max(a-w,0.)/(L*.018+w*.5));
   sy+=(vec3(1.,.93,.85)*inti*3.+uSw*te*1.5)*ma;bl=max(bl,inti*ma);}
  u-=g/uRes;}
 vec2 c=u-uPus;
 if(uZum>.002||uCa>.0005){k=vec3(0.);float w=0.;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  for(int i=0;i<10;i++){float f=(float(i)+j)/10.;vec2 s=uPus+c*(1.-uZum*f);vec3 W=vec3(texture(uA,s+c*uCa).r,texture(uA,s).g,texture(uA,s-c*uCa).b);k+=am(W);w+=1.;}k/=w;}
 else k=am(texture(uA,u).rgb);
 if(uMek>0.)k+=texture(uB,u).rgb*uMek;k*=uEks;
 vec2 e=(u-.5)*vec2(min(1.,uRes.x/uRes.y),min(1.,uRes.y/uRes.x));k*=1.-uVin*smoothstep(.12,.62,dot(e,e)*2.4);
 vec2 kc=c*vec2(uRes.x/uRes.y,1.);k=mix(k,vec3(0.),bl*.9)+sy+uKilat.rgb*uKilat.a*(.22+1.1*exp(-dot(kc,kc)*9.));k=aces(k);k=pow(k,vec3(1./2.2));
 // menembus awan: lapisan kabut melesat ke arah kamera, berakhir sebagai warna polos yang sama dengan awal halaman tujuan
 if(uKb.x>0.){float y=u.y;vec3 G=mix(mix(vec3(.910,.647,.482),vec3(.490,.424,.592),smoothstep(0.,.52,y)),vec3(.149,.188,.376),smoothstep(.45,1.,y));vec2 z=(u-vec2(.5,.46))*vec2(uRes.x/uRes.y,1.);float R=length(z)+.02,s=0.,w=0.;
  for(int i=0;i<3;i++){float f=fract(uKb.y+float(i)/3.),sk=mix(3.2,.32,f*f),h=sin(3.14159*f);vec2 p=z*sk+float(i)*vec2(.37,.71);float n=hal(p*3.4).x*.52+hal(p*7.6+9.).y*.26+hal(p*17.+4.).z*.14+hal(p*41.).w*.08;s+=n*h;w+=h;}
  s/=w;float a=smoothstep(.98-uKb.x*1.30,1.34-uKb.x*1.10,s*.95+.24*R),pol=smoothstep(.70,1.,uKb.x);k=mix(k,G*mix(.70+.62*s,1.,pol),max(a,pol));}
 float n=fract(52.9829189*fract(dot(gl_FragCoord.xy+uW*61.7,vec2(.06711056,.00583715))));o=vec4(k+(n-.5)/200.,1.);}`;
class Panggung{
 ke(f,w,h){const g=this.g;g.bindFramebuffer(g.FRAMEBUFFER,f);g.viewport(0,0,w,h);g.clear(g.COLOR_BUFFER_BIT)}
 mekar(){const g=this.g,M=this.M,T=this.T,N=this.N;let a=this.U;T.forEach((t,i)=>{this.ke(t.f,t.w,t.h);M.pakai("turun",{uA:a.t,uH:[.5/a.w*1.6,.5/a.h*1.6],uAmb:i?0:1});M.penuh();a=t});
  let b=T[T.length-1];for(let i=T.length-2;i>=0;i--){const n=N[i];this.ke(n.f,n.w,n.h);M.pakai("naik",{uA:b.t,uB:T[i].t,uH:[1/b.w,1/b.h],uW:.92});M.penuh();b=n}this.B=b}
 keluar(S){const g=this.g,r_=1;this.ke(null,this.W,this.H);this.M.pakai("akhir",{uA:this.U.t,uB:this.B.t,uRes:[this.W,this.H],uPus:S.pus?[S.pus[0]/this.W,1-S.pus[1]/this.H]:[S.kam.x/this.W,1-S.kam.y/this.H],uEks:S.eks??1,uMek:S.mek??.055,uZum:S.zum||0,uCa:S.ca||0,uW:(S.t||0)%7,uVin:S.vin??.5,uKilat:S.kilat||[0,0,0,0],uSy:S.sayat?[S.sayat.a,S.sayat.b,S.sayat.g*r_,S.sayat.l*r_]:[0,0,0,0],uSp:S.sayat?[S.sayat.x*r_,this.H-S.sayat.y*r_]:[0,0],uSw:S.sayat?S.sayat.w:[0,0,0],uNs:this.tD,uKb:S.kabut||[0,0]});this.M.penuh()}
}
/* ---------- langit fajar, dipakai langit, kabut jarak, kaca gedung, dan air ---------- */
const GL_LANGIT=`uniform vec3 uSu;uniform float uFj;uniform sampler2D uD;
vec4 dr(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return textureLod(uD,(i+f+.5)/256.,0.);}
vec3 warna(vec3 d){d=normalize(d+vec3(0.,0.,-1e-3));float y=max(d.y,0.),m=max(0.,dot(normalize(vec3(d.x,0.,d.z-1e-4)),normalize(vec3(uSu.x,0.,uSu.z)))),s=max(0.,dot(d,uSu));
 vec3 z=mix(vec3(.006,.012,.050),vec3(.012,.045,.17),uFj),t=mix(vec3(.026,.028,.105),vec3(.125,.105,.27),uFj),b=mix(mix(vec3(.085,.065,.19),vec3(.46,.17,.20),m*m),mix(vec3(.20,.13,.25),vec3(1.10,.44,.19),pow(m,8.)),uFj);
 vec3 k=mix(b,t,smoothstep(0.,.20,y));k=mix(k,z,smoothstep(.10,.62,y));
 k+=vec3(1.,.50,.20)*(pow(s,18.)*.38+pow(s,130.)*.75)*uFj*uFj;return k;}
`;
const FS_LANGIT=`#version 300 es
precision highp float;in vec2 q;out vec4 o;uniform mat3 uK;uniform vec2 uT,uRes;uniform float uF,uMir,uW,uAw;${GL_LANGIT}
float aw(vec2 p,int n){float s=0.,a=.5,w=0.;for(int i=0;i<6;i++){if(i>=n)break;s+=a*dr(p).x;w+=a;p=mat2(1.62,1.18,-1.18,1.62)*p+vec2(5.3,9.1);a*=.52;}return s/w;}
void main(){vec2 px=(q*.5+.5)*uRes;vec3 d=uK*normalize(vec3((px-uT)/uF,-1.));d.y*=uMir;float fy=d.y;d.y=abs(d.y);vec3 k=warna(d);float s=max(0.,dot(d,uSu));
 // bintang yang masih tersisa di atas
 vec3 p=d*70.,e=floor(p);vec4 r=texelFetch(uD,ivec2(mod(vec2(e.x+e.z*37.+500.,e.y+e.z*17.+900.),256.)),0);float a=length(d-normalize(e+.28+.44*r.xyz))*70.;k+=vec3(.8,.88,1.)*step(.90,r.w)*pow(r.w,16.)*exp(-a*a*420.)*2.6*(1.-uFj*.75)*smoothstep(.18,.55,d.y)*(.7+.3*sin(uW*3.+r.x*50.));
 // matahari
 k+=vec3(1.,.70,.38)*smoothstep(.99962,.99984,dot(d,uSu))*26.*uFj;
 // awan tinggi tipis berserat, lalu gumpalan yang perutnya tersinari dari bawah
 float yy=d.y+.045;vec2 c1=d.xz/yy;float sr=aw(vec2(c1.x*.55+c1.y*.16,c1.y*.16-c1.x*.05)*1.5+uW*.006,5);float a1=smoothstep(.46,.78,sr)*smoothstep(.02,.22,d.y)*uAw;
 vec3 hg=mix(vec3(.70,.22,.24),vec3(1.7,.72,.30),pow(s,5.));k=mix(k,hg*(.10+.85*uFj)+warna(d)*.4,a1*.62);
 vec2 c2=d.xz/(d.y+.09)*1.15+vec2(uW*.010,3.);vec2 L=normalize(uSu.xz)*.24;float n0=aw(c2,6),n1=aw(c2+L,5);float a2=smoothstep(.46,.66,n0)*smoothstep(.05,.17,d.y)*(1.-smoothstep(.55,.95,d.y)*.5)*uAw;
 float sin_=clamp((n0-n1)*5.2+.36,0.,1.);vec3 gl=mix(vec3(.022,.024,.075),vec3(.060,.050,.135),uFj),tr=mix(vec3(.42,.12,.16),mix(vec3(.95,.27,.25),vec3(2.2,.88,.32),pow(s,3.)),uFj);
 k=mix(k,mix(gl,tr,sin_*sin_)+warna(d)*.22,a2*.90);
 // lingkar cahaya lembut di ufuk
 k+=vec3(1.,.42,.16)*exp(-d.y*22.)*pow(s,4.)*.28*uFj;
 o=vec4(min(k,vec3(40.)),1.);}`;
const GL_KAM=`uniform mat3 uK;uniform vec3 uC;uniform vec2 uT,uRes;uniform float uF,uMir;
vec4 pr(vec3 P,out float z){P.y*=uMir;vec3 V=(P-uC)*uK;z=-V.z;const float n=.04,f=320.;return vec4((uT*2./uRes-1.)*z+V.xy*uF*2./uRes,(f+n)/(f-n)*z-2.*f*n/(f-n),z);}
`;
const GL_KABUT=`vec3 kabut(vec3 k,vec3 P,vec3 C){vec3 v=P-C;float L=length(v);vec3 d=v/L;float a=1.-exp(-L*.0066-max(0.,L-7.)*.0085*exp(-max(P.y,0.)*.9)*exp(-max(C.y-.5,0.)*.12));vec3 w=warna(normalize(vec3(d.x,max(d.y,0.)*.6+.015,d.z)));return mix(k,w*.62,clamp(a,0.,1.));}
`;
const GL_SINYAL=`uniform vec4 uGl,uGl2; // x,z pusat, jari-jari, kuat
float nyala(vec2 p){return mix(.42,1.,smoothstep(0.,1.4,uGl.z-length(p-uGl.xy)));}
float muka(vec2 p){float a=(length(p-uGl.xy)-uGl.z)/.55,b=(length(p-uGl2.xy)-uGl2.z)/.40;return exp(-a*a)*uGl.w+exp(-b*b)*uGl2.w;}
`;
/* ---------- gedung: satu kubus digambar ribuan kali ---------- */
const VS_GEDUNG=`#version 300 es
precision highp float;layout(location=0)in vec4 aA;layout(location=1)in vec4 aB;layout(location=2)in vec2 aC;${GL_KAM}
out vec3 vP,vN;out vec2 vU;flat out vec4 vI;flat out vec2 vH;
void main(){int f=gl_VertexID/6,i=gl_VertexID%6;vec2 u=vec2(i==1||i==2||i==4?1.:0.,i==2||i==4||i==5?1.:0.);vec3 n,p;
 if(f==4){n=vec3(0.,1.,0.);p=vec3(u.x-.5,1.,u.y-.5);}else{float a=float(f)*1.5707963;vec2 c=vec2(cos(a),sin(a));n=vec3(c.y,0.,c.x);vec2 t=vec2(c.x,-c.y);vec2 h=n.xz*.5+t*(u.x-.5);p=vec3(h.x,u.y,h.y);}
 vec3 s=vec3(aA.z,aB.x,aA.w);float ta=1.-aC.y*p.y;vec3 P=vec3(p.x*s.x*ta,aC.x+p.y*s.y,p.z*s.z*ta);float a=aB.w,ca=cos(a),sa=sin(a);P.xz=mat2(ca,sa,-sa,ca)*P.xz;n.xz=mat2(ca,sa,-sa,ca)*n.xz;P.xz+=aA.xy;
 vP=P;vN=n;vU=f==4?p.xz*s.xz:vec2((u.x-.5)*(f%2==0?s.x:s.z)+7.,P.y);vI=vec4(aB.y,aB.z,aA.xy);vH=vec2(aC.x+aB.x,f==4?1.:0.);float z;gl_Position=pr(P,z);}`;
const FS_GEDUNG=`#version 300 es
precision highp float;in vec3 vP,vN;in vec2 vU;flat in vec4 vI;flat in vec2 vH;out vec4 o;uniform vec3 uC;uniform float uF,uW;${GL_LANGIT}${GL_KABUT}${GL_SINYAL}
float h1(vec2 p){return texelFetch(uD,ivec2(mod(p,256.)),0).x;}
void main(){vec3 v=vP-uC;float L=length(v);vec3 d=v/L,n=normalize(vN);float r=vI.x,j=vI.y,ny=nyala(vI.zw),mk=muka(vP.xz);
 vec3 ka=j>1.5?vec3(.020,.024,.036):mix(vec3(.055,.045,.050),vec3(.045,.055,.075),r);
 float si=max(0.,dot(n,uSu)),la=.5+.5*n.y;vec3 k=ka*(warna(vec3(n.x,.35,n.z))*.55+vec3(1.,.55,.28)*si*1.6*uFj);
 if(vH.y<.5){
  // kaca memantulkan langit
  vec3 rf=reflect(d,n);float ch=clamp(1.+dot(d,n),0.,1.),fr=.06+.70*ch*ch*ch*ch;k+=warna(normalize(vec3(rf.x,abs(rf.y)+.03,rf.z)))*fr*(j>.5?.62:.20);
  float lt=j>1.5?.0235:.027,kl=j>1.5?.0165:.025;vec2 g=vU/vec2(kl,lt),c=floor(g),f=g-c;float w=fwidth(g.x)+fwidth(g.y);
  float a=h1(c+vec2(r*251.,j*31.+r*97.)),lt2=h1(vec2(c.y*3.+r*91.,r*200.)),pen=mix(.40,.62,h1(vec2(r*77.,3.)));if(j>.5)pen=mix(pen,1.,step(.80,lt2)*.55);
  pen*=1.-.30*uFj;float on=step(1.-pen,a);vec2 b=smoothstep(vec2(.14,.20),vec2(.26,.34),f)*smoothstep(vec2(.90,.86),vec2(.78,.72),f);float jd=b.x*b.y;
  float am=smoothstep(.9,2.6,w);float I=mix(on*jd*(.35+1.3*h1(c.yx+r*37.)),pen*.27*.95,am);
  vec3 wn=mix(vec3(1.,.56,.22),mix(vec3(1.,.78,.50),vec3(.62,.80,1.),step(.62,r)),h1(c+vec2(r*13.,71.))*.7+(j>.5?.2:0.));
  k+=wn*I*(.10+.90*ny)*(1.75-.55*uFj)*smoothstep(.0,.05,vU.y)+wn*I*mk*3.+vec3(.45,.72,1.)*mk*.16;
  // kaki gedung diterangi jalan
  k+=vec3(1.,.50,.18)*exp(-vP.y*13.)*.34*(.15+.85*ny);
  // garis mahkota gedung utama
  if(j>1.5){float t=vH.x-vP.y;k+=mix(vec3(1.,.72,.34),vec3(.42,.72,1.),step(.5,fract(r*7.)))*(smoothstep(.026,.012,t)*1.5+exp(-t*9.)*.07)*(.1+.9*ny);}
 }else k+=vec3(.02,.022,.035)*la;
 o=vec4(kabut(k,vP,uC),1.);}`;
/* ---------- gunung ---------- */
const VS_GUNUNG=`#version 300 es
precision highp float;layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;${GL_KAM}out vec3 vP,vN;void main(){vP=aP;vN=aN;float z;gl_Position=pr(aP,z);}`;
const FS_GUNUNG=`#version 300 es
precision highp float;in vec3 vP,vN;out vec4 o;uniform vec3 uC;uniform float uW;${GL_LANGIT}${GL_KABUT}
void main(){vec3 n=normalize(vN);vec2 vc=vP.xz-vec2(-13.,-74.);float vr=length(vc),va=atan(vc.y,vc.x);float lk=abs(dr(vec2(va*9.+dr(vP.xz*.16).x*1.4,vr*.06)).x-.5)*2.,l2=abs(dr(vec2(va*24.+dr(vP.xz*.4).y*1.2,vr*.13)).y-.5)*2.;float gl=smoothstep(.0,.55,lk)*.65+smoothstep(0.,.6,l2)*.35;n=normalize(n+vec3(-vc.y,0.,vc.x)/max(vr,1.)*(lk-.5)*.55);float t=dr(vP.xz*1.3).x*.6+dr(vP.xz*3.7).y*.4;vec3 k=mix(vec3(.010,.022,.020),vec3(.030,.026,.034),smoothstep(6.,17.,vP.y))*(.6+.8*t)*(warna(vec3(n.x,.4,n.z))*2.2+vec3(1.,.5,.26)*max(0.,dot(n,uSu)+.08)*2.4*uFj);
 k*=.35+1.1*gl;k=kabut(k,vP,uC);
 // kabut pagi mengendap di kaki gunung
 float ky=vP.y-1.2-dr(vec2(vP.x*.10+uW*.02,vP.z*.06)).x,m=exp(-ky*ky);vec3 d=normalize(vP-uC);k=mix(k,warna(vec3(d.x,.05,d.z))*.72,m*.42);
 o=vec4(k,1.);}`;
/* ---------- daratan dan laut ---------- */
const VS_DATAR=`#version 300 es
precision highp float;${GL_KAM}uniform float uY;out vec3 vP;void main(){vec2 u=vec2(gl_VertexID==1||gl_VertexID==2||gl_VertexID==4?1.:0.,gl_VertexID==2||gl_VertexID==4||gl_VertexID==5?1.:0.);vP=vec3((u.x*2.-1.)*150.,uY,mix(55.,-150.,u.y));float z;gl_Position=pr(vP,z);}`;
const PANTAI=`float pantai(float x){return .34*sin(x*.31+.6)+.20*sin(x*.83)+.012*x*x*step(0.,x)*.6-.010*x*x*step(x,0.)*.5;}
`;
const FS_DARAT=`#version 300 es
precision highp float;in vec3 vP;out vec4 o;uniform vec3 uC;${GL_LANGIT}${GL_KABUT}${GL_SINYAL}${PANTAI}
void main(){float s=pantai(vP.x)-vP.z;if(s<0.)discard;float w=fwidth(vP.x)+fwidth(vP.z);vec2 g=abs(fract(vP.xz/.62+.5)-.5)*.62;vec4 n=dr(vP.xz*5.);float ny=nyala(vP.xz);vec3 k=vec3(.010,.014,.013)*(.5+n.x)*(1.+warna(vec3(0.,.4,-1.))*4.);
 float jl=exp(-g.x*30.)+exp(-g.y*30.);float r=smoothstep(.12,.35,s)*smoothstep(26.,12.,s);k+=vec3(1.,.48,.15)*jl*.30*r*(.12+.88*ny)*(.5+.8*n.y);
 float jp=(s-.13)/.035;k+=vec3(1.,.62,.28)*exp(-jp*jp)*.75*(.15+.85*ny);k=mix(k,vec3(.10,.085,.075)*(warna(vec3(0.,.5,-1.))*1.5+.08),smoothstep(.07,.02,s));
 k+=vec3(.45,.75,1.)*muka(vP.xz)*1.0;o=vec4(kabut(k,vP,uC),1.);}`;
const FS_LAUT=`#version 300 es
precision highp float;in vec3 vP;out vec4 o;uniform vec3 uC;uniform vec2 uRes;uniform sampler2D uPt;uniform float uW,uF;${GL_LANGIT}${GL_KABUT}${GL_SINYAL}${PANTAI}
void main(){float s=vP.z-pantai(vP.x);if(s<0.)discard;vec3 v=vP-uC;float L=length(v);vec3 d=v/L;vec2 p=vP.xz;float jh=L/uF;
 vec2 g=vec2(0.);float a=1.;vec2 q=p*1.7;for(int i=0;i<5;i++){float f=clamp(1.6-jh*pow(2.1,float(i))*5.,0.,1.);vec4 n=dr(q+uW*vec2(.33,.21)*(1.+float(i)*.5)*(i%2==0?1.:-1.));g+=(n.xy-.5)*a*f;a*=.62;q=mat2(1.6,1.3,-1.3,1.6)*q;}
 vec3 n=normalize(vec3(g.x*.22,1.,g.y*.30));float c=clamp(-dot(d,n),0.,1.),c1=1.-c,fr=.03+.97*c1*c1*c1*c1*c1;fr=max(fr,.10);
 vec2 u=gl_FragCoord.xy/uRes;vec2 e=vec2(g.x*.024,g.y*.10+.004)*min(1.,2.2/(.4+L*.10));vec3 rf=vec3(0.);for(int i=0;i<5;i++){float t=float(i)/4.;rf+=textureLod(uPt,clamp(u+e*(.55+.9*t)+vec2(0.,(t-.5)*.012),.002,.998),0.).rgb;}rf/=5.;
 vec3 la=vec3(.002,.008,.020)+warna(vec3(0.,.6,-1.))*vec3(.015,.035,.055);vec3 k=mix(la,rf,fr*.93);
 vec3 h=normalize(uSu-d);float sp=pow(max(0.,dot(n,h)),420.);k+=vec3(1.,.62,.30)*sp*5.*uFj*uFj;
 float bu=smoothstep(.10,.0,abs(s-.035-.02*sin(uW*.8+vP.x*3.)))*smoothstep(.45,.7,dr(vec2(vP.x*9.,uW*.4)).x);k+=vec3(.5,.45,.5)*bu*(.08+.5*uFj);
 k+=vec3(.35,.65,1.)*muka(p)*.55*(.5+g.x*2.);o=vec4(clamp(kabut(k,vP,uC),0.,40.),1.);}`;
/* ---------- titik cahaya: lampu jalan, rumah di lereng, mobil, perahu, lampu puncak ---------- */
const VS_LAMPU=`#version 300 es
precision highp float;layout(location=0)in vec4 aA;layout(location=1)in vec4 aB;${GL_KAM}${GL_SINYAL}uniform float uW,uPx,uFj;out vec3 v;
void main(){vec3 P=aA.xyz;float r=aB.x,j=aB.y;float g=1.;
 if(j>.5&&j<1.5){float s=fract(aA.w+uW*aB.z);P.x=(s*2.-1.)*13.;P.z=.34*sin(P.x*.31+.6)+.20*sin(P.x*.83)+.012*P.x*P.x*step(0.,P.x)*.6-.010*P.x*P.x*step(P.x,0.)*.5-.13+(aB.z>0.?.02:-.02);g=smoothstep(0.,.06,s)*smoothstep(1.,.94,s);}
 else if(j>1.5&&j<2.5)P.z+=fract(aA.w+uW*aB.z)*aB.w;
 else if(j>2.5&&j<3.5){float kd=max(0.,.5+.5*sin(uW*2.4+r*40.));kd*=kd*kd;g=kd*kd*1.6;}
 else if(j>3.5&&j<4.5){P.x+=sin(uW*.05+r*9.)*.5;P.y+=.02*sin(uW+r*30.);}
 float z;gl_Position=pr(P,z);if(z<.1)gl_Position=vec4(9.,9.,9.,1.);float ny=j>2.5?1.:nyala(P.xz);float f=aB.w>5.?aB.w-5.:1.;
 float I=aA.w*0.+f*g*(.10+.90*ny)*(1.+muka(P.xz)*5.)*(1.-.35*uFj)*exp(-z*.016);
 vec3 k=j>2.5&&j<3.5?vec3(1.,.10,.06):j>.5&&j<2.5?(aB.z>0.?vec3(1.,.90,.72):vec3(1.,.16,.07)):mix(vec3(1.,.50,.16),vec3(1.,.80,.52),r);
 float s=uF*.012/max(z,.1);float m=min(1.,s/(1.1*uPx));s=clamp(s,1.1*uPx,9.*uPx);v=k*I*mix(m,1.,.35)*1.5;gl_PointSize=s*2.4;}`;
const FS_LAMPU=`#version 300 es
precision mediump float;in vec3 v;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);o=vec4(v*max(0.,exp(-d*5.)*1.2-.008),0.);}`;
/* gelombang sinyal dari puncak menara: busur WiFi yang mengembang */
const VS_BUS=`#version 300 es
precision highp float;${GL_KAM}uniform vec3 uPu;uniform float uBs;out vec2 v;void main(){vec2 u=vec2(gl_VertexID==1||gl_VertexID==2||gl_VertexID==4?1.:-1.,gl_VertexID==2||gl_VertexID==4||gl_VertexID==5?1.:-1.);v=u;float z;vec3 X=vec3(uK[0]),Y=vec3(uK[1]);Y.y*=uMir;X.y*=uMir;gl_Position=pr(uPu+(X*u.x+Y*u.y)*uBs,z);}`;
const FS_BUS=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform float uSi,uSa;void main(){float r=length(v),a=r<1e-4?0.:abs(atan(v.x,v.y)),k=0.;for(int i=0;i<4;i++){float s=uSi-float(i)*.17;if(s<=0.||s>=1.)continue;float R=.10+s*.86,w=.012+.012*s,ed=smoothstep(.80,.74,a);k+=(smoothstep(w,w*.35,abs(r-R))*1.5+exp(-abs(r-R)*42.)*.28)*ed*pow(1.-s,1.3)*smoothstep(0.,.08,s);}
 k+=exp(-r*r*2600.)*5.*uSa;o=vec4(vec3(1.,.80,.50)*k*uSa,0.);}`;
/* burung */
const VS_BURUNG=`#version 300 es
precision highp float;${GL_KAM}uniform float uW,uJb;void main(){int b=gl_VertexID/6,i=gl_VertexID%6;float n=float(b),h=fract(sin(n*91.7)*437.5),h2=fract(sin(n*37.3)*971.3);float ro=floor((n+1.)/2.),si=mod(n,2.)<.5?1.:-1.;vec3 P=vec3(-7.+uJb+ro*-.17*1.,2.55+.10*h-.03*ro+.06*sin(uW*.7+n),-1.2+si*ro*.11);P.x+=.05*sin(uW*.9+n*2.);float fl=sin(uW*(7.+h*2.)+n*1.9)*.55+.15;float s=.050*(.8+.4*h2);
 int k=i%3;float d=i<3?1.:-1.;vec3 q=k==0?vec3(.35,0.,0.):k==1?vec3(-.35,0.,0.):vec3(-.12,fl,d);P+=q*s;float z;gl_Position=pr(P,z);}`;
const FS_BURUNG=`#version 300 es
precision mediump float;out vec4 o;uniform float uFj;void main(){o=vec4(vec3(.018,.016,.035)*(1.+uFj),1.);}`;

/* ---------- data kota ---------- */
const pantai=x=>.34*Math.sin(x*.31+.6)+.20*Math.sin(x*.83)+(x>0?.0072:-.005)*x*x;
const MENARA=[.95,-2.6,4.35]; // letak x, z, dan tinggi ujung menara sinyal
const buatGedung=()=>{const R=benih(12),o=[],L=[];const tb=(x,z,w,d,h,r,j,y0=0,rot=0,ta=0)=>o.push(x,z,w,d,h,r,j,rot,y0,ta),G=.62;
 const pusat=(x,z)=>Math.exp(-((x-.6)**2/7+(z+2.6)**2/5))*1+Math.exp(-((x+3.6)**2/2.2+(z+2.0)**2/2.4))*.55+Math.exp(-((x-6.2)**2/3+(z+3.4)**2/3))*.6;
 for(let i=-46;i<=46;i++)for(let j=0;j<34;j++){const x=(i+.5)*G,z=-(j+.5)*G;const s=pantai(x)-z;if(s<.30)continue;const jx=Math.abs(x),q=pusat(x,z),far=jx*.55+s;if(far>17+R()*9)continue;if(R()<.04+.10*(1-q))continue;if(Math.hypot(x-MENARA[0],z-MENARA[1])<.42)continue;
  const nx=q>.35?(R()<.65?1:2):2,nz=q>.35&&R()<.6?1:2,lx=(G-.13)/nx,lz=(G-.13)/nz;for(let a=0;a<nx;a++)for(let b=0;b<nz;b++){if(R()<.08)continue;const px=x-(G-.13)/2+lx*(a+.5),pz=z-(G-.13)/2+lz*(b+.5),t=R();let h=.07+.16*R()*R()+q*(.25+1.75*Math.pow(R(),1.6)+(t>.86?.75:0));const jenis=h>1.15?2:h>.34?1:0,w=lx*(.62+.3*R()),d=lz*(.62+.3*R());
   if(jenis===2){const u=R();if(u<.45){tb(px,pz,w,d,h*.72,R(),1);tb(px,pz,w*.78,d*.78,h*.28,R(),2,h*.72);}else tb(px,pz,w,d,h,R(),2,0,0,u>.8?.35:0);if(R()<.6)tb(px,pz,.012,.012,.25+.3*R(),R(),0,h)}
   else{tb(px,pz,w,d,h,R(),jenis);if(jenis&&R()<.7)tb(px+w*.1,pz,w*.35,d*.4,.03+.03*R(),R(),0,h)}
   if(h>1.1)L.push(px,h+.02+(jenis===2?.0:0),pz+d*.5,0,R(),3,0,6.2)}}
 // menara sinyal: meruncing bertingkat dengan antena
 const[mx_,mz,mh]=MENARA;tb(mx_,mz,.46,.46,1.5,.71,2,0,.35,.18);tb(mx_,mz,.34,.34,1.0,.71,2,1.5,.35,.22);tb(mx_,mz,.23,.23,.62,.71,2,2.5,.35,.35);tb(mx_,mz,.05,.05,mh-3.12,.4,0,3.12,.35,.8);L.push(mx_,3.6,mz+.03,0,.2,3,0,6.6);
 // dermaga
 for(let i=0;i<9;i++)tb(-2.2,pantai(-2.2)+.05+i*.14,.10,.15,.022,.1,0,.0);for(let i=0;i<7;i++)L.push(-2.2+(i%2?.045:-.045),.06,pantai(-2.2)+.1+i*.19,0,.6,5,0,5.5);
 // lampu jalan pantai
 for(let x=-13;x<13;x+=.135)L.push(x,.055,pantai(x)-.08,0,R(),0,0,5.8);
 for(let i=0;i<900;i++){const x=(Math.round((R()*2-1)*22)+.0)*G,z=-R()*15;if(pantai(x)-z<.3)continue;L.push(x+(R()-.5)*.05,.05,z,0,R(),0,0,5.3+.5*R())}
 // permukiman di kaki gunung
 for(let i=0;i<2600;i++){const x=(R()+R()-1)*46,z=-13-Math.pow(R(),1.3)*30;L.push(x,Math.max(.05,tanah(x,z)+.05),z,0,R(),0,0,5.25+.9*R()*R())}
 // mobil di jalan pantai dan jalan yang menuju pantai
 for(let i=0;i<120;i++)L.push(0,.035,0,R(),R(),1,(i%2?1:-1)*(.006+.004*R()),5.9);for(let i=0;i<170;i++){const x=Math.round((R()*2-1)*13)*G,a=i%2;L.push(x+(a?.02:-.02),.035,pantai(x)-.2-(a?9:0),R(),R(),2,(a?1:-1)*.03,a?9:-9)}
 // perahu di teluk
 [[-1.7,3.1],[2.4,4.4],[-4.2,5.6],[4.9,2.6],[.4,6.0]].forEach(([x,z])=>{L.push(x,.05,z,0,.4,4,0,6.3)});
 return[new Float32Array(o),new Float32Array(L)]};
/* tinggi tanah gunung */
const kerucut=(x,z,cx,cz,H,W,s)=>{const X=x-cx,Z=z-cz,r=Math.hypot(X,Z),a=Math.atan2(Z,X);const al=Math.abs(fbk(a*3.2+s,r*.05,1,3)-.5)*2,u=r/W;let h=H*Math.exp(-u*2.9)*(1-.30*al*kl(u*3)*Math.exp(-u*.5));const kw=.060+.012*Math.sin(a*3+1);if(u<kw)h=Math.min(h,H*Math.exp(-kw*2.9)*(1-.16*(1-u/kw)));return h};
function tanah(x,z){if(z>-9)return 0;const m=hl(-9,-26,z);return(kerucut(x,z,-13,-74,36,44,3)+kerucut(x,z,24,-92,20,34,8)*.9+kerucut(x,z,-52,-96,17,34,5)+(fbk(x*.09+4,z*.09,0,4)-.36)*5.5*hl(-24,-52,z))*m}
const buatGunung=(N=190,M=84)=>{const v=new Float32Array((N+1)*(M+1)*6),I=new Uint32Array(N*M*6),P=(i,j)=>{const z=-9.5-Math.pow(j/M,1.35)*98;return[(i/N*2-1)*(26-z*.98),z]};let k=0;for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){const[x,z]=P(i,j),h=tanah(x,z),e=.35,a=tanah(x+e,z)-tanah(x-e,z),b=tanah(x,z+e)-tanah(x,z-e),l=Math.hypot(a,b,2*e);v.set([x,h-.02,z,-a/l,2*e/l,-b/l],k);k+=6}k=0;for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i;I.set([a,a+1,a+N+1,a+1,a+N+2,a+N+1],k);k+=6}return[v,I]};
/* ---------- panggung ---------- */
const MUTU=[{sk:.60,ms:0,rf:.34},{sk:.75,ms:0,rf:.4},{sk:.88,ms:4,rf:.45},{sk:1,ms:4,rf:.5}];
class Kota{
 constructor(cv,o={}){this.M=new Mesin(cv,o);if(!this.M.hd)throw Error("layar 16-bit tidak didukung");this.cv=cv;const M=this.M;[["langit",VSL,FS_LANGIT],["gedung",VS_GEDUNG,FS_GEDUNG],["gunung",VS_GUNUNG,FS_GUNUNG],["darat",VS_DATAR,FS_DARAT],["laut",VS_DATAR,FS_LAUT],["lampu",VS_LAMPU,FS_LAMPU],["bus",VS_BUS,FS_BUS],["burung",VS_BURUNG,FS_BURUNG],["turun",VSL,FS_TURUN],["naik",VSL,FS_NAIK],["akhir",VSL,FS_AKHIR]].forEach(p=>M.prog(...p));
  const g=M.g;this.g=g;this.tD=M.tek(256,256,g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,DR,true,true)}
 siap(){const M=this.M,g=this.g;M.siap();const[G,L]=buatGedung(),[V,I]=buatGunung();this.nG=G.length/10;this.vG=M.larik(G,[[0,4,g.FLOAT,0,40,0,1],[1,4,g.FLOAT,0,40,16,1],[2,2,g.FLOAT,0,40,32,1]]).v;this.nL=L.length/8;this.vL=M.larik(L,[[0,4,g.FLOAT,0,32,0],[1,4,g.FLOAT,0,32,16]]).v;const j=M.larik(V,[[0,3,g.FLOAT,0,24,0],[1,3,g.FLOAT,0,24,12]],I);this.vN=j.v;this.nN=j.n}
 ukur(W,H,m){const M=this.M,g=this.g;(this.buang||[]).forEach(f=>f());this.buang=[];const B=(w,h,dp)=>{const t=M.warna(w,h);let r=null;if(dp){r=g.createRenderbuffer();g.bindRenderbuffer(g.RENDERBUFFER,r);g.renderbufferStorage(g.RENDERBUFFER,g.DEPTH_COMPONENT24,w,h)}const f=M.layar(t,r);this.buang.push(()=>{g.deleteTexture(t);g.deleteFramebuffer(f);if(r)g.deleteRenderbuffer(r)});return{t,f,w,h}};
  this.W=W;this.H=H;const w=this.w=Math.max(2,W*m.sk|0),h=this.h=Math.max(2,H*m.sk|0);this.R=B(Math.max(2,w*m.rf|0),Math.max(2,h*m.rf|0),true);this.S=null;
  if(m.ms&&!this.tanpaMs){const c=g.createRenderbuffer(),d=g.createRenderbuffer(),f=g.createFramebuffer(),n=Math.min(m.ms,g.getParameter(g.MAX_SAMPLES));g.bindRenderbuffer(g.RENDERBUFFER,c);g.renderbufferStorageMultisample(g.RENDERBUFFER,n,g.RGBA16F,w,h);g.bindRenderbuffer(g.RENDERBUFFER,d);g.renderbufferStorageMultisample(g.RENDERBUFFER,n,g.DEPTH_COMPONENT24,w,h);g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.RENDERBUFFER,c);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,d);if(g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE)this.S=f;this.buang.push(()=>{g.deleteFramebuffer(f);g.deleteRenderbuffer(c);g.deleteRenderbuffer(d)});while(g.getError());}
  this.U=B(w,h,!this.S);this.T=[];this.N=[];let x=w>>1,y=h>>1;for(let i=0;i<6&&Math.min(x,y)>6;i++){this.T.push(B(x,y));if(i<5)this.N.push(B(x,y));x>>=1;y>>=1}}
 isi(f,w,h,S,mir){const g=this.g,M=this.M,r=w/this.W,U={uK:S.K,uC:S.C,uT:[S.T[0]*r,h-S.T[1]*r],uRes:[w,h],uF:S.F*r,uMir:mir,uSu:S.surya,uFj:S.fajar,uD:this.tD,uW:S.t,uGl:S.gl1,uGl2:S.gl2,uPx:S.px*r,uAw:1};
  g.bindFramebuffer(g.FRAMEBUFFER,f);g.viewport(0,0,w,h);g.disable(g.BLEND);g.depthMask(true);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.disable(g.DEPTH_TEST);M.pakai("langit",U);M.penuh();
  g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);M.pakai("gunung",U);g.bindVertexArray(this.vN);g.drawElements(g.TRIANGLES,this.nN,g.UNSIGNED_INT,0);M.pakai("gedung",U);g.bindVertexArray(this.vG);g.drawArraysInstanced(g.TRIANGLES,0,30,this.nG);g.bindVertexArray(M.kosong);
  if(mir>0){M.pakai("darat",U,{uY:.012});g.drawArrays(g.TRIANGLES,0,6);M.pakai("laut",U,{uY:0,uPt:this.R.t});g.drawArrays(g.TRIANGLES,0,6)}
  if(S.burung!=null){M.pakai("burung",U,{uJb:S.burung});g.drawArrays(g.TRIANGLES,0,66)}
  g.depthMask(false);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);M.pakai("lampu",U);g.bindVertexArray(this.vL);g.drawArrays(g.POINTS,0,this.nL);
  if(S.busA>0){M.pakai("bus",U,{uPu:[MENARA[0],MENARA[2],MENARA[1]],uBs:S.busU||1.7,uSi:S.bus,uSa:S.busA});g.bindVertexArray(M.kosong);g.drawArrays(g.TRIANGLES,0,6)}
  g.depthMask(true);g.disable(g.BLEND);g.disable(g.DEPTH_TEST)}
 gambar(S){const g=this.g;this.isi(this.R.f,this.R.w,this.R.h,S,-1);this.isi(this.S||this.U.f,this.w,this.h,S,1);if(this.S){g.bindFramebuffer(g.READ_FRAMEBUFFER,this.S);g.bindFramebuffer(g.DRAW_FRAMEBUFFER,this.U.f);g.blitFramebuffer(0,0,this.w,this.h,0,0,this.w,this.h,g.COLOR_BUFFER_BIT,g.NEAREST)}
  this.mekar();S.kam={x:S.T[0],y:S.T[1]};this.keluar(S)}
}
for(const k of["ke","mekar","keluar"])Kota.prototype[k]=Panggung.prototype[k];

/* ---------- sutradara ---------- */
class Fajar{
 constructor(cv,o={}){this.cv=cv;this.dp=Math.min(o.dpr||devicePixelRatio||1,2);this.pg=new Kota(cv,o);this.t=0;this.f=-1;this.mutu=o.mutu??2;this.batas=3;this.lega=0;this.ms=[];this.yaw=0;this.yt=0;this.vy=0;this.nk=0;this.nt=0;this.g2=[0,0,-9,0];this.bs=9;this.bunyi=o.bunyi||(()=>{});this.ke_=0;this.tiba=o.tiba||(()=>{})}
 siap(){this.pg.siap()}
 setel(){this.pg.ukur(this.cv.width,this.cv.height,MUTU[this.mutu])}
 tata(W,H,lebar,ufuk){this.W=W;this.H=H;this.lebar=lebar;this.uf=ufuk;const w=Math.round(W*this.dp),h=Math.round(H*this.dp);const u=this.cv.width!==w||this.cv.height!==h;if(u){this.cv.width=w;this.cv.height=h;this.setel()}return u}
 ukurLaju(ms){const a=this.ms;a.push(ms);if(a.length<24)return;const u=[...a].sort((x,y)=>x-y)[12];a.length=0;if(u>23.5&&this.mutu>0){this.mutu--;this.batas=this.mutu;this.setel()}else if(u<17.4&&this.mutu<this.batas&&this.f>6){if(++this.lega>5){this.mutu++;this.setel();this.lega=0}}else this.lega=0}
 mulai(lewat){this.f=lewat?20:0;if(lewat){this.ke_=9;this.tiba()}}
 // sentuhan: gelombang sinyal baru dari menara
 ping(x,z,k=1){this.g2=x==null?[MENARA[0],MENARA[1],0,k]:[x,z,0,k];this.bs=0;this.bunyi("sinyal")}
 sentuh(x,y){const S=this.rakit(),v=[(x*this.dp-S.T[0])/S.F,-(y*this.dp-S.T[1])/S.F,-1],K=S.K,d=[0,1,2].map(i=>K[i]*v[0]+K[3+i]*v[1]+K[6+i]*v[2]);if(d[1]<-.004){const t=-S.C[1]/d[1],X=S.C[0]+d[0]*t,Z=S.C[2]+d[2]*t;if(Math.hypot(X,Z)<30){this.g2=[X,Z,0,1];this.bunyi("sinyal");return}}this.ping()}
 geser(dx,dy){this.yt=kl(this.yt-dx*.0032,-.62,.62);this.nt=kl(this.nt+dy*.006,-.25,2.2)}
 maju(dt){this.t+=dt;if(this.f>=0){this.f+=dt;const K=[[.05,()=>this.bunyi("awan")],[3.55,()=>{this.bunyi("sinyal",1);this.bs=0;this.nyl=0}],[3.95,()=>this.tiba()]];while(this.ke_<K.length&&this.f>=K[this.ke_][0])K[this.ke_++][1]()}
  if(this.nyl!=null)this.nyl+=dt;this.g2[2]+=dt*(3.2+this.g2[2]*.35);this.g2[3]*=Math.exp(-dt*.55);this.bs+=dt;if(this.f>14&&this.bs>9)this.ping();
  const e=1-Math.exp(-dt*5);this.yaw+=(this.yt-this.yaw)*e;this.nk+=(this.nt-this.nk)*e}
 rakit(){const f=Math.max(0,this.f),t=this.t,l=this.lebar,W=this.W,H=this.H;
  const u=kl(f/4.7),q=1-u,a=Math.pow(q,2.5),b=Math.pow(q,3.1);
  const F=(l?Math.min(W*.86,H*1.28):Math.min(H*1.0,W*2.05));
  let z=(l?8.6:8.9)+13*a,y=.42+27*b+this.nk+.03*Math.sin(t*.6),x=(l?.2:.35)+7*Math.pow(q,2)*u+.10*Math.sin(t*.21);
  const yw=this.yaw+.012*Math.sin(t*.17),pz=-2.6,dz=z-pz,ca=Math.cos(yw),sa=Math.sin(yw),C=[x+dz*sa,y,pz+dz*ca];const tu=-Math.atan2(Math.max(0,y-.42-this.nk),z+4)*mx(1,.98,q)-.052*this.nk*1.15,gu=-.34*Math.sin(PI*Math.pow(u,.8))*q*1.4;
  const X0=[ca,0,-sa],B0=[sa,0,ca],ct=Math.cos(tu),st=Math.sin(tu),Bb=[B0[0]*ct,-st,B0[2]*ct],Y0=[B0[0]*st,ct,B0[2]*st],cg=Math.cos(gu),sg=Math.sin(gu),X=X0.map((v,i)=>v*cg+Y0[i]*sg),Y=Y0.map((v,i)=>v*cg-X0[i]*sg);
  const fj=hl(.4,9,f)*.84+.16*kl((f-9)/90),el=mx(-.02,l?.112:.128,E.keluar(kl((f-1.5)/8)))+.03*kl((f-10)/90),az=l?.19:.188,su=[Math.sin(az)*Math.cos(el),Math.sin(el),-Math.cos(az)*Math.cos(el)];
  const n=this.nyl==null?(this.f>=19?99:-1):this.nyl,R=n<0?-1:n*3.4+n*n*1.6;
  const jb=(t*.42)%26,bs=this.bs/2.6;
  return{K:new Float32Array([...X,...Y,...Bb]),C,T:[W*.5*this.dp,mx(H*.5,this.uf,hl(.1,1,u))*this.dp],F:F*this.dp,surya:su,fajar:fj,t,px:this.dp,gl1:[MENARA[0],MENARA[1],R,n<0?0:1.2*Math.exp(-n*.55)],gl2:this.g2,burung:f>5?jb-2:null,bus:bs,busA:bs<1.6?1:0,busU:1.75,
   mek:this.polos?0:.044,eks:mx(1.2,1.0,fj),vin:.30,ca:.003*q*q,zum:.055*Math.pow(q,2)*hl(0,.3,u),kabut:[1-hl(.10,1.55,f),f*.62+.2],kilat:[0,0,0,0],pus:[W*.5*this.dp,mx(H*.5,this.uf,u)*this.dp]}}
 gambarkan(){this.pg.gambar(this.rakit())}
}
/* ---------- suara: dibuat browser, tanpa berkas audio ---------- */
const NADA=(()=>{let c=null,out,rv,ns,on=false,laut=null;
 const buka=()=>{if(c)return;const A=window.AudioContext||window.webkitAudioContext;if(!A)return;c=new A();out=c.createGain();out.gain.value=.8;const k=c.createDynamicsCompressor();k.threshold.value=-14;out.connect(k).connect(c.destination);const R=benih(4),L=c.sampleRate*3|0,ir=c.createBuffer(2,L,c.sampleRate);ns=c.createBuffer(1,c.sampleRate*4,c.sampleRate);const n=ns.getChannelData(0);let b=0;for(let i=0;i<n.length;i++){b+=((R()*2-1)-b)*.22;n[i]=b*2.2}for(let q=0;q<2;q++){const d=ir.getChannelData(q);let y=0;for(let i=0;i<L;i++){const u=i/L;y+=((R()*2-1)-y)*(.7-.55*u);d[i]=y*Math.pow(1-u,2.6)}}rv=c.createConvolver();rv.buffer=ir;const g=c.createGain();g.gain.value=.7;rv.connect(g).connect(out)};
 const nd=(t,f,d,v,o={})=>{const s=c.createOscillator(),g=c.createGain();s.type=o.w||"sine";s.frequency.setValueAtTime(f,t);if(o.f1)s.frequency.exponentialRampToValueAtTime(o.f1,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+(o.a||.006));g.gain.exponentialRampToValueAtTime(.0001,t+d);let x=s.connect(g);if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=o.p||0;x=g.connect(p)}else x=g;x.connect(out);x.connect(rv);s.start(t);s.stop(t+d+.05)};
 const ombak=()=>{if(laut)return;const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),m=c.createOscillator(),mg=c.createGain();s.buffer=ns;s.loop=true;f.type="lowpass";f.frequency.value=620;g.gain.value=.10;m.frequency.value=.11;mg.gain.value=.06;m.connect(mg).connect(g.gain);s.connect(f).connect(g).connect(out);s.start();m.start();laut=s;
  // akor hangat yang mengambang
  [[146.8,-.4],[220,.4],[293.7,-.2],[370,.3],[554.4,0]].forEach(([q,p],i)=>{const o=c.createOscillator(),h=c.createGain(),l=c.createOscillator(),lg=c.createGain();o.type="triangle";o.frequency.value=q;h.gain.setValueAtTime(.0001,c.currentTime);h.gain.exponentialRampToValueAtTime(.030-.003*i,c.currentTime+3);l.frequency.value=.05+.021*i;lg.gain.value=.012-.0015*i;l.connect(lg).connect(h.gain);o.connect(h).connect(rv);o.start();l.start()})};
 return{get on(){return on},
  set(v){on=v;if(v){buka();if(!c)return;c.resume();out.gain.setTargetAtTime(.8,c.currentTime,.05);ombak()}else if(c)out.gain.setTargetAtTime(0,c.currentTime,.05)},
  main(k,a){if(!on||!c||c.state!=="running")return;const t=c.currentTime+.01;if(k==="sinyal"){[587.3,880,1174.7,1760].forEach((f,i)=>{nd(t+i*.11,f,1.5-i*.2,.13-.02*i,{p:(i-1.5)*.35});nd(t+i*.11,f*2.01,.6,.03)});nd(t,110,1.1,.22,{f1:55})}
   if(k==="awan"){const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=ns;s.loop=true;f.type="bandpass";f.Q.value=.5;f.frequency.setValueAtTime(2600,t);f.frequency.exponentialRampToValueAtTime(260,t+3.6);g.gain.setValueAtTime(.7,t);g.gain.exponentialRampToValueAtTime(.0001,t+4);s.connect(f).connect(g).connect(out);g.connect(rv);s.start(t);s.stop(t+4.1)}}}
})();
/* ---------- halaman ---------- */
const B=document.body,cv=document.getElementById("layar"),kalem=matchMedia("(prefers-reduced-motion: reduce)").matches,tiba=()=>B.classList.add("tiba");
let S=null;const cadang=e=>{if(e&&e.preventDefault)e.preventDefault();S=null;B.classList.remove("main");B.classList.add("diam");tiba()};
const ukur=()=>{if(!S)return;const W=B.clientWidth,H=B.clientHeight,l=W>=640&&W>=H*1.15,n=document.querySelector("nav").offsetTop;if(S.tata(W,H,l,l?H*.70:Math.min(H*.60,Math.max(H*.40,n-(H>640?62:30))))||!S.jalan)S.gambarkan()};
// Pemeriksaan berkala di awal: bila di HP ini layarnya hitam, pakai gambar diam; bila muncul kotak hitam, pakai cara gambar yang lebih sederhana.
const sehat=s=>{if(s.f<4.4||s.f>45)return;const P=s.pg,p=s.pr||(s.pr=new Periksa(P.g)),h=p.hasil();if(h){if(h.maks<12)return cadang();if(h.hitam>.15&&!s.polos){s.polos=1;P.tanpaMs=1;s.setel()}}if(!p.f&&s.f-(s.cekT||0)>1.6){s.cekT=s.f;const y=v=>kl(Math.round(P.H-(s.uf-v)*s.dp),0,P.H-1);p.minta(P.W,[y(14),y(48),y(100),y(-26)])}};
const nyala=async()=>{const lemah=(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory||4)<=2;
 const s=new Fajar(cv,{uji:false,mutu:kalem?3:lemah?1:2,dpr:lemah?Math.min(devicePixelRatio||1,1.75):undefined,tiba,bunyi:(k,a)=>NADA.main(k,a)});await s.pg.M.tunggu(6000);s.siap();S=s;cv.addEventListener("webglcontextlost",cadang);
 let lagi=false;try{lagi=performance.getEntriesByType("navigation")[0].type==="back_forward"}catch(e){} // kembali dari situs lain: langsung ke tombol
 s.jalan=!kalem;ukur();s.mulai(kalem||lagi);s.gambarkan();B.classList.add("main");if(kalem)return;
 let l=performance.now(),n=0,sisa=0,diam=0;const f=w=>{if(S!==s)return;requestAnimationFrame(f);let dt=(w-l)/1000;l=w;if(!(dt>0))return;if(dt<.5&&!sisa)s.ukurLaju(dt*1000);dt=Math.min(dt,.10);n++;
  // setelah tenang cukup 30 gambar per detik, supaya HP tidak cepat panas
  if(s.f>12&&!g&&Math.abs(s.yaw-s.yt)<.004){sisa+=dt;if(n&1)return;dt=sisa;sisa=0}else if(sisa){dt+=sisa;sisa=0}
  try{s.maju(dt);s.gambarkan();sehat(s)}catch(e){console.error(e);cadang()}};requestAnimationFrame(f)};
let g=null;cv.addEventListener("pointerdown",e=>{if(S&&S.f>3)g={x:e.clientX,y:e.clientY,a:e.clientX,b:e.clientY,t:performance.now()}});
addEventListener("pointermove",e=>{if(!g||!S)return;S.geser(e.clientX-g.x,e.clientY-g.y);g.x=e.clientX;g.y=e.clientY});
["pointerup","pointercancel"].forEach(k=>addEventListener(k,e=>{if(g&&S&&k==="pointerup"&&Math.hypot(e.clientX-g.a,e.clientY-g.b)<9&&performance.now()-g.t<450)S.sentuh(e.clientX,e.clientY);g=null}));
const sb=document.getElementById("suara");sb.onclick=()=>{NADA.set(!NADA.on);sb.setAttribute("aria-pressed",NADA.on);if(NADA.on&&S)setTimeout(()=>S&&S.ping(),120)};
document.getElementById("ulang").onclick=()=>{if(!S||!S.jalan)return;B.classList.remove("tiba");S.f=-1;S.ke_=0;S.nyl=null;S.bs=9;S.g2[3]=0;S.yt=S.nt=0;S.mulai()};
addEventListener("resize",ukur);if(window.ResizeObserver)new ResizeObserver(ukur).observe(document.querySelector("nav"));
// tombol tidak pernah menunggu animasi terlalu lama
setTimeout(tiba,6500);
nyala().catch(e=>{console.error("Animasi tidak didukung:",e);cadang()});
})();
