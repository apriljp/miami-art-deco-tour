var Miami3D=(()=>{var Bf=Object.defineProperty;var bm=Object.getOwnPropertyDescriptor;var Am=Object.getOwnPropertyNames;var Tm=Object.prototype.hasOwnProperty;var wm=(i,e)=>{for(var t in e)Bf(i,t,{get:e[t],enumerable:!0})},Cm=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Am(e))!Tm.call(i,s)&&s!==t&&Bf(i,s,{get:()=>e[s],enumerable:!(n=bm(e,s))||n.enumerable});return i};var Em=i=>Cm(Bf({},"__esModule",{value:!0}),i);var Bv={};wm(Bv,{cinema:()=>Iv,closeView:()=>Rv,init:()=>yv,loaded:()=>Mv,openView:()=>Ev,pose:()=>mm,preload:()=>fm,prime:()=>bv,probeNow:()=>Rf,shot:()=>dm,stops:()=>Pl,toggleSpin:()=>wv,toggleWet:()=>Cv,useGeography:()=>_v});var Hs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ws={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},P1=0,yu=1,U1=2;var Mu=1,Oc=2,Gi=3,Ti=0,yn=1,It=2,nn=0,gr=1,ol=2,Su=3,bu=4,Vc=5,$n=100,D1=101,q1=102,L1=103,N1=104,Cr=200,O1=201,V1=202,G1=203,pc=204,mc=205,al=206,k1=207,ll=208,H1=209,W1=210,z1=211,Y1=212,X1=213,Z1=214,Gc=0,kc=1,Hc=2,xr=3,Wc=4,zc=5,Yc=6,Xc=7,Au=0,K1=1,J1=2,ps=0,Zc=1,Kc=2,Jc=3,No=4,jc=5,Qc=6,$c=7,ou="attached",j1="detached",Er=300,Rr=301,Ir=302,Oo=303,eh=304,cl=306,gn=1e3,qi=1001,gc=1002,tn=1003,Q1=1004;var hl=1005;var bt=1006,th=1007;var rn=1008;var si=1009,Tu=1010,wu=1011,Vo=1012,nh=1013,zs=1014,xn=1015,dt=1016,ih=1017,sh=1018,Ys=1020,Cu=35902,Eu=35899,Ru=1021,Iu=1022,on=1023,bo=1026,Xs=1027,rh=1028,oh=1029,Bu=1030,ah=1031;var lh=1033,fl=33776,ul=33777,dl=33778,pl=33779,ch=35840,hh=35841,fh=35842,uh=35843,dh=36196,ph=37492,mh=37496,gh=37808,xh=37809,vh=37810,_h=37811,yh=37812,Mh=37813,Sh=37814,bh=37815,Ah=37816,Th=37817,wh=37818,Ch=37819,Eh=37820,Rh=37821,Ih=36492,Bh=36494,Fh=36495,Ph=36283,Uh=36284,Dh=36285,qh=36286;var Ca=2300,xc=2301,dc=2302,au=2400,lu=2401,cu=2402;var $1=3200,ep=3201;var Lh=0,tp=1,ms="",qn="srgb",wi="srgb-linear",Ea="linear",mt="srgb";var mr=7680;var hu=519,np=512,ip=513,sp=514,Fu=515,rp=516,op=517,ap=518,lp=519,fu=35044,Br=35048;var Pu="300 es",Ai=2e3,Ra=2001;var Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qd=1234567,ba=Math.PI/180,Ao=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Uu(i,e){return(i%e+e)%e}function Rm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Im(i,e,t){return i!==e?(t-i)/(e-i):0}function Aa(i,e,t){return(1-t)*i+t*e}function Bm(i,e,t,n){return Aa(i,e,1-Math.exp(-t*n))}function Fm(i,e=1){return e-Math.abs(Uu(i,e*2)-e)}function Pm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Um(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Dm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function qm(i,e){return i+Math.random()*(e-i)}function Lm(i){return i*(.5-Math.random())}function Nm(i){i!==void 0&&(Qd=i);let e=Qd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Om(i){return i*ba}function Vm(i){return i*Ao}function Gm(i){return(i&i-1)===0&&i!==0}function km(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wm(i,e,t,n,s){let o=Math.cos,r=Math.sin,a=o(t/2),c=r(t/2),l=o((e+n)/2),h=r((e+n)/2),f=o((e-n)/2),d=r((e-n)/2),u=o((n-e)/2),m=r((n-e)/2);switch(s){case"XYX":i.set(a*h,c*f,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*u,a*l);break;case"YXY":i.set(c*u,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yo(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Kt={DEG2RAD:ba,RAD2DEG:Ao,generateUUID:Zs,clamp:je,euclideanModulo:Uu,mapLinear:Rm,inverseLerp:Im,lerp:Aa,damp:Bm,pingpong:Fm,smoothstep:Pm,smootherstep:Um,randInt:Dm,randFloat:qm,randFloatSpread:Lm,seededRandom:Nm,degToRad:Om,radToDeg:Vm,isPowerOfTwo:Gm,ceilPowerOfTwo:km,floorPowerOfTwo:Hm,setQuaternionFromProperEuler:Wm,normalize:Dn,denormalize:yo},oe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*s+e.x,this.y=o*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=o[r+0],u=o[r+1],m=o[r+2],x=o[r+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=m,e[t+3]=x;return}if(f!==x||c!==d||l!==u||h!==m){let g=1-a,p=c*d+l*u+h*m+f*x,b=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let A=Math.sqrt(_),v=Math.atan2(A,p*b);g=Math.sin(g*v)/A,a=Math.sin(a*v)/A}let S=a*b;if(c=c*g+d*S,l=l*g+u*S,h=h*g+m*S,f=f*g+x*S,g===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=A,l*=A,h*=A,f*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,o,r){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=o[r],d=o[r+1],u=o[r+2],m=o[r+3];return e[t]=a*m+h*f+c*u-l*d,e[t+1]=c*m+h*d+l*f-a*u,e[t+2]=l*m+h*u+a*d-c*f,e[t+3]=h*m-a*f-c*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(o/2),d=c(n/2),u=c(s/2),m=c(o/2);switch(r){case"XYZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"YZX":this._x=d*h*f+l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f-d*u*m;break;case"XZY":this._x=d*h*f-l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],o=t[8],r=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(o-l)*u,this._z=(r-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(o+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(o-l)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(r-s)/u,this._x=(o+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,o=e._z,r=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,o=this._z,r=this._w,a=r*e._w+n*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-t;return this._w=u*r+t*this._w,this._x=u*n+t*this._x,this._y=u*s+t*this._y,this._z=u*o+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=r*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=o*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($d.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($d.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,o=e.x,r=e.y,a=e.z,c=e.w,l=2*(r*s-a*n),h=2*(a*t-o*s),f=2*(o*n-r*t);return this.x=t+c*l+r*f-a*h,this.y=n+c*h+a*l-o*f,this.z=s+c*f+o*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,o=e.z,r=t.x,a=t.y,c=t.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ff.copy(this).projectOnVector(e),this.sub(Ff)}reflect(e){return this.sub(Ff.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ff=new z,$d=new vn,Je=class i{constructor(e,t,n,s,o,r,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,c,l)}set(e,t,n,s,o,r,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],x=s[0],g=s[3],p=s[6],b=s[1],_=s[4],S=s[7],A=s[2],v=s[5],T=s[8];return o[0]=r*x+a*b+c*A,o[3]=r*g+a*_+c*v,o[6]=r*p+a*S+c*T,o[1]=l*x+h*b+f*A,o[4]=l*g+h*_+f*v,o[7]=l*p+h*S+f*T,o[2]=d*x+u*b+m*A,o[5]=d*g+u*_+m*v,o[8]=d*p+u*S+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*r-a*l,d=a*c-h*o,u=l*o-r*c,m=t*f+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=f*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*r)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*o-a*t)*x,e[6]=u*x,e[7]=(n*c-l*t)*x,e[8]=(r*t-n*o)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,r,a){let c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+e,-s*l,s*c,-s*(-l*r+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Pf.makeScale(e,t)),this}rotate(e){return this.premultiply(Pf.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pf=new Je;function Du(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function To(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cp(){let i=To("canvas");return i.style.display="block",i}var e1={};function wo(i){i in e1||(e1[i]=!0,console.warn(i))}function hp(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}var t1=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),n1=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zm(){let i={enabled:!0,workingColorSpace:wi,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===mt&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===mt&&(s.r=Mo(s.r),s.g=Mo(s.g),s.b=Mo(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?Ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return wo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return wo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wi]:{primaries:e,whitePoint:n,transfer:Ea,toXYZ:t1,fromXYZ:n1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:t1,fromXYZ:n1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),i}var at=zm();function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ro,vc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ro===void 0&&(ro=To("canvas")),ro.width=e.width,ro.height=e.height;let s=ro.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ro}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=To("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ls(o[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ls(t[n]/255)*255):t[n]=ls(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ym=0,Co=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Uf(s[r].image)):o.push(Uf(s[r]))}else o=Uf(s);n.url=o}return t||(e.images[this.uuid]=n),n}};function Uf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xm=0,Df=new z,En=class i extends Ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=qi,s=qi,o=bt,r=rn,a=on,c=si,l=i.DEFAULT_ANISOTROPY,h=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Zs(),this.name="",this.source=new Co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Df).x}get height(){return this.source.getSize(Df).y}get depth(){return this.source.getSize(Df).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Er)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gn:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gn:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Er;En.DEFAULT_ANISOTROPY=1;var $e=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o,c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,S=(u+1)/2,A=(p+1)/2,v=(h+d)/4,T=(f+x)/4,C=(m+g)/4;return _>S&&_>A?_<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(_),s=v/n,o=T/n):S>A?S<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(S),n=v/s,o=C/s):A<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(A),n=T/o,s=C/o),this.set(n,s,o,t),this}let b=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(f-x)/b,this.z=(d-h)/b,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_c=class extends Ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t);let s={width:e,height:t,depth:n.depth},o=new En(s);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Co(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ut=class extends _c{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ia=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yc=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,Mi):Mi.fromBufferAttribute(o,r),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wl.copy(n.boundingBox)),Wl.applyMatrix4(e.matrixWorld),this.union(Wl)}let s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ma),zl.subVectors(this.max,ma),oo.subVectors(e.a,ma),ao.subVectors(e.b,ma),lo.subVectors(e.c,ma),Rs.subVectors(ao,oo),Is.subVectors(lo,ao),fr.subVectors(oo,lo);let t=[0,-Rs.z,Rs.y,0,-Is.z,Is.y,0,-fr.z,fr.y,Rs.z,0,-Rs.x,Is.z,0,-Is.x,fr.z,0,-fr.x,-Rs.y,Rs.x,0,-Is.y,Is.x,0,-fr.y,fr.x,0];return!qf(t,oo,ao,lo,zl)||(t=[1,0,0,0,1,0,0,0,1],!qf(t,oo,ao,lo,zl))?!1:(Yl.crossVectors(Rs,Is),t=[Yl.x,Yl.y,Yl.z],qf(t,oo,ao,lo,zl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ts),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ts=[new z,new z,new z,new z,new z,new z,new z,new z],Mi=new z,Wl=new ei,oo=new z,ao=new z,lo=new z,Rs=new z,Is=new z,fr=new z,ma=new z,zl=new z,Yl=new z,ur=new z;function qf(i,e,t,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){ur.fromArray(i,o);let a=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),c=e.dot(ur),l=t.dot(ur),h=n.dot(ur);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Zm=new ei,ga=new z,Lf=new z,Oi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Zm.setFromPoints(e).getCenter(n);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ga.subVectors(e,this.center);let t=ga.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ga,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ga.copy(e.center).add(Lf)),this.expandByPoint(ga.copy(e.center).sub(Lf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ns=new z,Nf=new z,Xl=new z,Bs=new z,Of=new z,Zl=new z,Vf=new z,qs=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ns.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ns.copy(this.origin).addScaledVector(this.direction,t),ns.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Nf.copy(e).add(t).multiplyScalar(.5),Xl.copy(t).sub(e).normalize(),Bs.copy(this.origin).sub(Nf);let o=e.distanceTo(t)*.5,r=-this.direction.dot(Xl),a=Bs.dot(this.direction),c=-Bs.dot(Xl),l=Bs.lengthSq(),h=Math.abs(1-r*r),f,d,u,m;if(h>0)if(f=r*c-a,d=r*a-c,m=o*h,f>=0)if(d>=-m)if(d<=m){let x=1/h;f*=x,d*=x,u=f*(f+r*d+2*a)+d*(r*f+d+2*c)+l}else d=o,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*c)+l;else d=-o,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-m?(f=Math.max(0,-(-r*o+a)),d=f>0?-o:Math.min(Math.max(-o,-c),o),u=-f*f+d*(d+2*c)+l):d<=m?(f=0,d=Math.min(Math.max(-o,-c),o),u=d*(d+2*c)+l):(f=Math.max(0,-(r*o+a)),d=f>0?o:Math.min(Math.max(-o,-c),o),u=-f*f+d*(d+2*c)+l);else d=r>0?-o:o,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Nf).addScaledVector(Xl,d),u}intersectSphere(e,t){ns.subVectors(e.center,this.origin);let n=ns.dot(this.direction),s=ns.dot(ns)-n*n,o=e.radius*e.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,r,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(o=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(o=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ns)!==null}intersectTriangle(e,t,n,s,o){Of.subVectors(t,e),Zl.subVectors(n,e),Vf.crossVectors(Of,Zl);let r=this.direction.dot(Vf),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Bs.subVectors(this.origin,e);let c=a*this.direction.dot(Zl.crossVectors(Bs,Zl));if(c<0)return null;let l=a*this.direction.dot(Of.cross(Bs));if(l<0||c+l>r)return null;let h=-a*Bs.dot(Vf);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class i{constructor(e,t,n,s,o,r,a,c,l,h,f,d,u,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,c,l,h,f,d,u,m,x,g)}set(e,t,n,s,o,r,a,c,l,h,f,d,u,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/co.setFromMatrixColumn(e,0).length(),o=1/co.setFromMatrixColumn(e,1).length(),r=1/co.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){let d=r*h,u=r*f,m=a*h,x=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=u+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+u*l,t[10]=r*c}else if(e.order==="YXZ"){let d=c*h,u=c*f,m=l*h,x=l*f;t[0]=d+x*a,t[4]=m*a-u,t[8]=r*l,t[1]=r*f,t[5]=r*h,t[9]=-a,t[2]=u*a-m,t[6]=x+d*a,t[10]=r*c}else if(e.order==="ZXY"){let d=c*h,u=c*f,m=l*h,x=l*f;t[0]=d-x*a,t[4]=-r*f,t[8]=m+u*a,t[1]=u+m*a,t[5]=r*h,t[9]=x-d*a,t[2]=-r*l,t[6]=a,t[10]=r*c}else if(e.order==="ZYX"){let d=r*h,u=r*f,m=a*h,x=a*f;t[0]=c*h,t[4]=m*l-u,t[8]=d*l+x,t[1]=c*f,t[5]=x*l+d,t[9]=u*l-m,t[2]=-l,t[6]=a*c,t[10]=r*c}else if(e.order==="YZX"){let d=r*c,u=r*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-d*f,t[8]=m*f+u,t[1]=f,t[5]=r*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*f+m,t[10]=d-x*f}else if(e.order==="XZY"){let d=r*c,u=r*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+x,t[5]=r*h,t[9]=u*f-m,t[2]=m*f-u,t[6]=a*h,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Km,e,Jm)}lookAt(e,t,n){let s=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Fs.crossVectors(n,Jn),Fs.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Fs.crossVectors(n,Jn)),Fs.normalize(),Kl.crossVectors(Jn,Fs),s[0]=Fs.x,s[4]=Kl.x,s[8]=Jn.x,s[1]=Fs.y,s[5]=Kl.y,s[9]=Jn.y,s[2]=Fs.z,s[6]=Kl.z,s[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],x=n[6],g=n[10],p=n[14],b=n[3],_=n[7],S=n[11],A=n[15],v=s[0],T=s[4],C=s[8],y=s[12],M=s[1],E=s[5],U=s[9],I=s[13],G=s[2],V=s[6],B=s[10],L=s[14],q=s[3],w=s[7],R=s[11],P=s[15];return o[0]=r*v+a*M+c*G+l*q,o[4]=r*T+a*E+c*V+l*w,o[8]=r*C+a*U+c*B+l*R,o[12]=r*y+a*I+c*L+l*P,o[1]=h*v+f*M+d*G+u*q,o[5]=h*T+f*E+d*V+u*w,o[9]=h*C+f*U+d*B+u*R,o[13]=h*y+f*I+d*L+u*P,o[2]=m*v+x*M+g*G+p*q,o[6]=m*T+x*E+g*V+p*w,o[10]=m*C+x*U+g*B+p*R,o[14]=m*y+x*I+g*L+p*P,o[3]=b*v+_*M+S*G+A*q,o[7]=b*T+_*E+S*V+A*w,o[11]=b*C+_*U+S*B+A*R,o[15]=b*y+_*I+S*L+A*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],r=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],u=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+o*c*f-s*l*f-o*a*d+n*l*d+s*a*u-n*c*u)+x*(+t*c*u-t*l*d+o*r*d-s*r*u+s*l*h-o*c*h)+g*(+t*l*f-t*a*u-o*r*f+n*r*u+o*a*h-n*l*h)+p*(-s*a*h-t*c*f+t*a*d+s*r*f-n*r*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],u=e[11],m=e[12],x=e[13],g=e[14],p=e[15],b=f*g*l-x*d*l+x*c*u-a*g*u-f*c*p+a*d*p,_=m*d*l-h*g*l-m*c*u+r*g*u+h*c*p-r*d*p,S=h*x*l-m*f*l+m*a*u-r*x*u-h*a*p+r*f*p,A=m*f*c-h*x*c-m*a*d+r*x*d+h*a*g-r*f*g,v=t*b+n*_+s*S+o*A;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/v;return e[0]=b*T,e[1]=(x*d*o-f*g*o-x*s*u+n*g*u+f*s*p-n*d*p)*T,e[2]=(a*g*o-x*c*o+x*s*l-n*g*l-a*s*p+n*c*p)*T,e[3]=(f*c*o-a*d*o-f*s*l+n*d*l+a*s*u-n*c*u)*T,e[4]=_*T,e[5]=(h*g*o-m*d*o+m*s*u-t*g*u-h*s*p+t*d*p)*T,e[6]=(m*c*o-r*g*o-m*s*l+t*g*l+r*s*p-t*c*p)*T,e[7]=(r*d*o-h*c*o+h*s*l-t*d*l-r*s*u+t*c*u)*T,e[8]=S*T,e[9]=(m*f*o-h*x*o-m*n*u+t*x*u+h*n*p-t*f*p)*T,e[10]=(r*x*o-m*a*o+m*n*l-t*x*l-r*n*p+t*a*p)*T,e[11]=(h*a*o-r*f*o-h*n*l+t*f*l+r*n*u-t*a*u)*T,e[12]=A*T,e[13]=(h*x*s-m*f*s+m*n*d-t*x*d-h*n*g+t*f*g)*T,e[14]=(m*a*s-r*x*s-m*n*c+t*x*c+r*n*g-t*a*g)*T,e[15]=(r*f*s-h*a*s+h*n*c-t*f*c-r*n*d+t*a*d)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),o=1-n,r=e.x,a=e.y,c=e.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,r){return this.set(1,n,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,o=t._x,r=t._y,a=t._z,c=t._w,l=o+o,h=r+r,f=a+a,d=o*l,u=o*h,m=o*f,x=r*h,g=r*f,p=a*f,b=c*l,_=c*h,S=c*f,A=n.x,v=n.y,T=n.z;return s[0]=(1-(x+p))*A,s[1]=(u+S)*A,s[2]=(m-_)*A,s[3]=0,s[4]=(u-S)*v,s[5]=(1-(d+p))*v,s[6]=(g+b)*v,s[7]=0,s[8]=(m+_)*T,s[9]=(g-b)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,o=co.set(s[0],s[1],s[2]).length(),r=co.set(s[4],s[5],s[6]).length(),a=co.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],Si.copy(this);let l=1/o,h=1/r,f=1/a;return Si.elements[0]*=l,Si.elements[1]*=l,Si.elements[2]*=l,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=f,Si.elements[9]*=f,Si.elements[10]*=f,t.setFromRotationMatrix(Si),n.x=o,n.y=r,n.z=a,this}makePerspective(e,t,n,s,o,r,a=Ai,c=!1){let l=this.elements,h=2*o/(t-e),f=2*o/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),m,x;if(c)m=o/(r-o),x=r*o/(r-o);else if(a===Ai)m=-(r+o)/(r-o),x=-2*r*o/(r-o);else if(a===Ra)m=-r/(r-o),x=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,o,r,a=Ai,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),m,x;if(c)m=1/(r-o),x=r/(r-o);else if(a===Ai)m=-2/(r-o),x=-(r+o)/(r-o);else if(a===Ra)m=-1/(r-o),x=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},co=new z,Si=new De,Km=new z(0,0,0),Jm=new z(1,1,1),Fs=new z,Kl=new z,Jn=new z,i1=new De,s1=new vn,ti=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-je(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return i1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(i1,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return s1.setFromEuler(this),this.setFromQuaternion(s1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var Eo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jm=0,r1=new z,ho=new vn,is=new De,Jl=new z,xa=new z,Qm=new z,$m=new vn,o1=new z(1,0,0),a1=new z(0,1,0),l1=new z(0,0,1),c1={type:"added"},e2={type:"removed"},fo={type:"childadded",child:null},Gf={type:"childremoved",child:null},_n=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new ti,n=new vn,s=new z(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new Je}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ho.setFromAxisAngle(e,t),this.quaternion.multiply(ho),this}rotateOnWorldAxis(e,t){return ho.setFromAxisAngle(e,t),this.quaternion.premultiply(ho),this}rotateX(e){return this.rotateOnAxis(o1,e)}rotateY(e){return this.rotateOnAxis(a1,e)}rotateZ(e){return this.rotateOnAxis(l1,e)}translateOnAxis(e,t){return r1.copy(e).applyQuaternion(this.quaternion),this.position.add(r1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(o1,e)}translateY(e){return this.translateOnAxis(a1,e)}translateZ(e){return this.translateOnAxis(l1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jl.copy(e):Jl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(xa,Jl,this.up):is.lookAt(Jl,xa,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),ho.setFromRotationMatrix(is),this.quaternion.premultiply(ho.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(c1),fo.child=e,this.dispatchEvent(fo),fo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(e2),Gf.child=e,this.dispatchEvent(Gf),Gf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(c1),fo.child=e,this.dispatchEvent(fo),fo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,Qm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,$m,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];o(e.shapes,f)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(e.materials,this.material[c]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(o(e.animations,c))}}if(t){let a=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),f=r(e.shapes),d=r(e.skeletons),u=r(e.animations),m=r(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function r(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};_n.DEFAULT_UP=new z(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bi=new z,ss=new z,kf=new z,rs=new z,uo=new z,po=new z,h1=new z,Hf=new z,Wf=new z,zf=new z,Yf=new $e,Xf=new $e,Zf=new $e,Ds=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bi.subVectors(e,t),s.cross(bi);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){bi.subVectors(s,t),ss.subVectors(n,t),kf.subVectors(e,t);let r=bi.dot(bi),a=bi.dot(ss),c=bi.dot(kf),l=ss.dot(ss),h=ss.dot(kf),f=r*l-a*a;if(f===0)return o.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,m=(r*h-a*c)*d;return o.set(1-u-m,m,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,n,s,o,r,a,c){return this.getBarycoord(e,t,n,s,rs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,rs.x),c.addScaledVector(r,rs.y),c.addScaledVector(a,rs.z),c)}static getInterpolatedAttribute(e,t,n,s,o,r){return Yf.setScalar(0),Xf.setScalar(0),Zf.setScalar(0),Yf.fromBufferAttribute(e,t),Xf.fromBufferAttribute(e,n),Zf.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Yf,o.x),r.addScaledVector(Xf,o.y),r.addScaledVector(Zf,o.z),r}static isFrontFacing(e,t,n,s){return bi.subVectors(n,t),ss.subVectors(e,t),bi.cross(ss).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),bi.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,o=this.c,r,a;uo.subVectors(s,n),po.subVectors(o,n),Hf.subVectors(e,n);let c=uo.dot(Hf),l=po.dot(Hf);if(c<=0&&l<=0)return t.copy(n);Wf.subVectors(e,s);let h=uo.dot(Wf),f=po.dot(Wf);if(h>=0&&f<=h)return t.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),t.copy(n).addScaledVector(uo,r);zf.subVectors(e,o);let u=uo.dot(zf),m=po.dot(zf);if(m>=0&&u<=m)return t.copy(o);let x=u*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(po,a);let g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return h1.subVectors(o,s),a=(f-h)/(f-h+(u-m)),t.copy(s).addScaledVector(h1,a);let p=1/(g+x+d);return r=x*p,a=d*p,t.copy(n).addScaledVector(uo,r).addScaledVector(po,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ps={h:0,s:0,l:0},jl={h:0,s:0,l:0};function Kf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=Uu(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=Kf(r,o,e+1/3),this.g=Kf(r,o,e),this.b=Kf(r,o,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=qn){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qn){let n=fp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=Mo(e.r),this.g=Mo(e.g),this.b=Mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qn){return at.workingToColorSpace(wn.copy(this),e),Math.round(je(wn.r*255,0,255))*65536+Math.round(je(wn.g*255,0,255))*256+Math.round(je(wn.b*255,0,255))}getHexString(e=qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(wn.copy(this),t);let n=wn.r,s=wn.g,o=wn.b,r=Math.max(n,s,o),a=Math.min(n,s,o),c,l,h=(a+r)/2;if(a===r)c=0,l=0;else{let f=r-a;switch(l=h<=.5?f/(r+a):f/(2-r-a),r){case n:c=(s-o)/f+(s<o?6:0);break;case s:c=(o-n)/f+2;break;case o:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=qn){at.workingToColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,s=wn.b;return e!==qn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ps),this.setHSL(Ps.h+e,Ps.s+t,Ps.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ps),e.getHSL(jl);let n=Aa(Ps.h,jl.h,t),s=Aa(Ps.s,jl.s,t),o=Aa(Ps.l,jl.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Ie;Ie.NAMES=fp;var t2=0,cs=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t2++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=gr,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=mc,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mr,this.stencilZFail=mr,this.stencilZPass=mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gr&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pc&&(n.blendSrc=this.blendSrc),this.blendDst!==mc&&(n.blendDst=this.blendDst),this.blendEquation!==$n&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){let r=[];for(let a in o){let c=o[a];delete c.metadata,r.push(c)}return r}if(t){let o=s(e.textures),r=s(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ci=class extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},as=n2();function n2(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let o=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,o[c]=l|h}for(let c=1024;c<2048;++c)o[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:o,exponentTable:r,offsetTable:a}}function i2(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=je(i,-65504,65504),as.floatView[0]=i;let e=as.uint32View[0],t=e>>23&511;return as.baseTable[t]+((e&8388607)>>as.shiftTable[t])}function s2(i){let e=i>>10;return as.uint32View[0]=as.mantissaTable[as.offsetTable[e]+(i&1023)]+as.exponentTable[e],as.floatView[0]}var Ei=class{static toHalfFloat(e){return i2(e)}static fromHalfFloat(e){return s2(e)}},en=new z,Ql=new oe,r2=0,Rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fu,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ql.fromBufferAttribute(this,t),Ql.applyMatrix3(e),this.setXY(t,Ql.x,Ql.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=yo(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),n=Dn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),n=Dn(n,this.array),s=Dn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),n=Dn(n,this.array),s=Dn(s,this.array),o=Dn(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fu&&(e.usage=this.usage),e}};var Ba=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fa=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},o2=0,ui=new De,Jf=new _n,mo=new z,jn=new ei,va=new ei,pn=new z,gt=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o2++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Du(e)?Fa:Ba)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new Je().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,n){return ui.makeTranslation(e,t,n),this.applyMatrix4(ui),this}scale(e,t,n){return ui.makeScale(e,t,n),this.applyMatrix4(ui),this}lookAt(e){return Jf.lookAt(e),Jf.updateMatrix(),this.applyMatrix4(Jf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,o=e.length;s<o;s++){let r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let o=t[n];jn.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let a=t[o];va.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(jn.min,va.min),jn.expandByPoint(pn),pn.addVectors(jn.max,va.max),jn.expandByPoint(pn)):(jn.expandByPoint(va.min),jn.expandByPoint(va.max))}jn.getCenter(n);let s=0;for(let o=0,r=e.count;o<r;o++)pn.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(pn));if(t)for(let o=0,r=t.length;o<r;o++){let a=t[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)pn.fromBufferAttribute(a,l),c&&(mo.fromBufferAttribute(e,l),pn.add(mo)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new z,c[C]=new z;let l=new z,h=new z,f=new z,d=new oe,u=new oe,m=new oe,x=new z,g=new z;function p(C,y,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),f.fromBufferAttribute(n,M),d.fromBufferAttribute(o,C),u.fromBufferAttribute(o,y),m.fromBufferAttribute(o,M),h.sub(l),f.sub(l),u.sub(d),m.sub(d);let E=1/(u.x*m.y-m.x*u.y);isFinite(E)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(E),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(E),a[C].add(x),a[y].add(x),a[M].add(x),c[C].add(g),c[y].add(g),c[M].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,y=b.length;C<y;++C){let M=b[C],E=M.start,U=M.count;for(let I=E,G=E+U;I<G;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new z,S=new z,A=new z,v=new z;function T(C){A.fromBufferAttribute(s,C),v.copy(A);let y=a[C];_.copy(y),_.sub(A.multiplyScalar(A.dot(y))).normalize(),S.crossVectors(v,y);let E=S.dot(c[C])<0?-1:1;r.setXYZW(C,_.x,_.y,_.z,E)}for(let C=0,y=b.length;C<y;++C){let M=b[C],E=M.start,U=M.count;for(let I=E,G=E+U;I<G;I+=3)T(e.getX(I+0)),T(e.getX(I+1)),T(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new z,o=new z,r=new z,a=new z,c=new z,l=new z,h=new z,f=new z;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[u++]}return new Rt(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let o=this.morphAttributes;for(let a in o){let c=[],l=o[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=e(d,n);c.push(u)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,c=r.length;a<c;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},o=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(e.data))}h.length>0&&(s[c]=h,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let o=e.morphAttributes;for(let l in o){let h=[],f=o[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},f1=new De,dr=new qs,$l=new Oi,u1=new z,ec=new z,tc=new z,nc=new z,jf=new z,ic=new z,d1=new z,sc=new z,At=class extends _n{constructor(e=new gt,t=new Ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(o&&a){ic.set(0,0,0);for(let c=0,l=o.length;c<l;c++){let h=a[c],f=o[c];h!==0&&(jf.fromBufferAttribute(f,e),r?ic.addScaledVector(jf,h):ic.addScaledVector(jf.sub(t),h))}t.add(ic)}return t}raycast(e,t){let n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$l.copy(n.boundingSphere),$l.applyMatrix4(o),dr.copy(e.ray).recast(e.near),!($l.containsPoint(dr.origin)===!1&&(dr.intersectSphere($l,u1)===null||dr.origin.distanceToSquared(u1)>(e.far-e.near)**2))&&(f1.copy(o).invert(),dr.copy(e.ray).applyMatrix4(f1),!(n.boundingBox!==null&&dr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,dr)))}_computeIntersections(e,t,n){let s,o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,d=o.groups,u=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=r[g.materialIndex],b=Math.max(g.start,u.start),_=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let S=b,A=_;S<A;S+=3){let v=a.getX(S),T=a.getX(S+1),C=a.getX(S+2);s=rc(this,p,e,n,l,h,f,v,T,C),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let b=a.getX(g),_=a.getX(g+1),S=a.getX(g+2);s=rc(this,r,e,n,l,h,f,b,_,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=r[g.materialIndex],b=Math.max(g.start,u.start),_=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let S=b,A=_;S<A;S+=3){let v=S,T=S+1,C=S+2;s=rc(this,p,e,n,l,h,f,v,T,C),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let b=g,_=g+1,S=g+2;s=rc(this,r,e,n,l,h,f,b,_,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function a2(i,e,t,n,s,o,r,a){let c;if(e.side===yn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,e.side===Ti,a),c===null)return null;sc.copy(a),sc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(sc);return l<t.near||l>t.far?null:{distance:l,point:sc.clone(),object:i}}function rc(i,e,t,n,s,o,r,a,c,l){i.getVertexPosition(a,ec),i.getVertexPosition(c,tc),i.getVertexPosition(l,nc);let h=a2(i,e,t,n,ec,tc,nc,d1);if(h){let f=new z;Ds.getBarycoord(d1,ec,tc,nc,f),s&&(h.uv=Ds.getInterpolatedAttribute(s,a,c,l,f,new oe)),o&&(h.uv1=Ds.getInterpolatedAttribute(o,a,c,l,f,new oe)),r&&(h.normal=Ds.getInterpolatedAttribute(r,a,c,l,f,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new z,materialIndex:0};Ds.getNormal(ec,tc,nc,d.normal),h.face=d,h.barycoord=f}return h}var Vi=class i extends gt{constructor(e=1,t=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let c=[],l=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,t,e,r,o,0),m("z","y","x",1,-1,n,t,-e,r,o,1),m("x","z","y",1,1,e,n,t,s,r,2),m("x","z","y",1,-1,e,n,-t,s,r,3),m("x","y","z",1,-1,e,t,n,s,o,4),m("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(f,2));function m(x,g,p,b,_,S,A,v,T,C,y){let M=S/T,E=A/C,U=S/2,I=A/2,G=v/2,V=T+1,B=C+1,L=0,q=0,w=new z;for(let R=0;R<B;R++){let P=R*E-I;for(let O=0;O<V;O++){let k=O*M-U;w[x]=k*b,w[g]=P*_,w[p]=G,l.push(w.x,w.y,w.z),w[x]=0,w[g]=0,w[p]=v>0?1:-1,h.push(w.x,w.y,w.z),f.push(O/T),f.push(1-R/C),L+=1}}for(let R=0;R<C;R++)for(let P=0;P<T;P++){let O=d+P+V*R,k=d+P+V*(R+1),X=d+(P+1)+V*(R+1),K=d+(P+1)+V*R;c.push(O,k,K),c.push(k,X,K),q+=6}a.addGroup(u,q,y),u+=q,d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Bn(i){let e={};for(let t=0;t<i.length;t++){let n=Fr(i[t]);for(let s in n)e[s]=n[s]}return e}function l2(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Ln={clone:Fr,merge:Bn},c2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ct=class extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c2,this.fragmentShader=h2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fr(e.uniforms),this.uniformsGroups=l2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Pa=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Us=new z,p1=new oe,m1=new oe,Zt=class extends Pa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Us.x,Us.y).multiplyScalar(-e/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Us.x,Us.y).multiplyScalar(-e/Us.z)}getViewSize(e,t){return this.getViewBounds(e,p1,m1),t.subVectors(m1,p1)}setViewOffset(e,t,n,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ba*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,t-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},go=-90,xo=1,Ls=class extends _n{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(go,xo,e,t);s.layers=this.layers,this.add(s);let o=new Zt(go,xo,e,t);o.layers=this.layers,this.add(o);let r=new Zt(go,xo,e,t);r.layers=this.layers,this.add(r);let a=new Zt(go,xo,e,t);a.layers=this.layers,this.add(a);let c=new Zt(go,xo,e,t);c.layers=this.layers,this.add(c);let l=new Zt(go,xo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,o,r,a,c]=t;for(let l of t)this.remove(l);if(e===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ua=class extends En{constructor(e=[],t=Rr,n,s,o,r,a,c,l,h){super(e,t,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ns=class extends Ut{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ua(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Vi(5,5,5),o=new ct({name:"CubemapFromEquirect",uniforms:Fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:nn});o.uniforms.tEquirect.value=t;let r=new At(s,o),a=t.minFilter;return t.minFilter===rn&&(t.minFilter=bt),new Ls(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(o)}},mn=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},f2={type:"move"},Ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,r=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;l.inputState.pinching&&d>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(f2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Da=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var vr=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var g1=new z,x1=new $e,v1=new $e,u2=new z,_1=new De,oc=new z,Qf=new Oi,y1=new De,$f=new qs,_r=class extends At{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ou,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ei),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oc),this.boundingBox.expandByPoint(oc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Oi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oc),this.boundingSphere.expandByPoint(oc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qf.copy(this.boundingSphere),Qf.applyMatrix4(s),e.ray.intersectsSphere(Qf)!==!1&&(y1.copy(s).invert(),$f.copy(e.ray).applyMatrix4(y1),!(this.boundingBox!==null&&$f.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,$f)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new $e,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let o=1/e.manhattanLength();o!==1/0?e.multiplyScalar(o):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ou?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===j1?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;x1.fromBufferAttribute(s.attributes.skinIndex,e),v1.fromBufferAttribute(s.attributes.skinWeight,e),g1.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let o=0;o<4;o++){let r=v1.getComponent(o);if(r!==0){let a=x1.getComponent(o);_1.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(u2.copy(g1).applyMatrix4(_1),r)}}return t.applyMatrix4(this.bindMatrixInverse)}},Io=class extends _n{constructor(){super(),this.isBone=!0,this.type="Bone"}},Rn=class extends En{constructor(e=null,t=1,n=1,s,o,r,a,c,l=tn,h=tn,f,d){super(null,r,a,c,l,h,s,o,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},M1=new De,d2=new De,qa=class i{constructor(e=[],t=[]){this.uuid=Zs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let o=0,r=e.length;o<r;o++){let a=e[o]?e[o].matrixWorld:d2;M1.multiplyMatrices(a,t[o]),M1.toArray(n,o*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Rn(t,e,e,on,xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let o=e.bones[n],r=t[o];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),r=new Io),this.bones.push(r),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,o=t.length;s<o;s++){let r=t[s];e.bones.push(r.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},hs=class extends Rt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vo=new De,S1=new De,ac=[],b1=new ei,p2=new De,_a=new At,ya=new Oi,fs=class extends At{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,p2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vo),b1.copy(e.boundingBox).applyMatrix4(vo),this.boundingBox.union(b1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vo),ya.copy(e.boundingSphere).applyMatrix4(vo),this.boundingSphere.union(ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=e*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(n),e.ray.intersectsSphere(ya)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,vo),S1.multiplyMatrices(n,vo),_a.matrixWorld=S1,_a.raycast(e,ac);for(let r=0,a=ac.length;r<a;r++){let c=ac[r];c.instanceId=o,c.object=this,t.push(c)}ac.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rn(new Float32Array(s*this.count),s,this.count,rh,xn));let o=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,c=s*e;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},eu=new z,m2=new z,g2=new Je,Cn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=eu.subVectors(n,t).cross(m2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(eu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||g2.getNormalMatrix(e),s=this.coplanarPoint(eu).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},pr=new Oi,x2=new oe(.5,.5),lc=new z,Os=class{constructor(e=new Cn,t=new Cn,n=new Cn,s=new Cn,o=new Cn,r=new Cn){this.planes=[e,t,n,s,o,r]}set(e,t,n,s,o,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ai,n=!1){let s=this.planes,o=e.elements,r=o[0],a=o[1],c=o[2],l=o[3],h=o[4],f=o[5],d=o[6],u=o[7],m=o[8],x=o[9],g=o[10],p=o[11],b=o[12],_=o[13],S=o[14],A=o[15];if(s[0].setComponents(l-r,u-h,p-m,A-b).normalize(),s[1].setComponents(l+r,u+h,p+m,A+b).normalize(),s[2].setComponents(l+a,u+f,p+x,A+_).normalize(),s[3].setComponents(l-a,u-f,p-x,A-_).normalize(),n)s[4].setComponents(c,d,g,S).normalize(),s[5].setComponents(l-c,u-d,p-g,A-S).normalize();else if(s[4].setComponents(l-c,u-d,p-g,A-S).normalize(),t===Ai)s[5].setComponents(l+c,u+d,p+g,A+S).normalize();else if(t===Ra)s[5].setComponents(c,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(e){pr.center.set(0,0,0);let t=x2.distanceTo(e.center);return pr.radius=.7071067811865476+t,pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(lc.x=s.normal.x>0?e.max.x:e.min.x,lc.y=s.normal.y>0?e.max.y:e.min.y,lc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(lc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var La=class extends En{constructor(e,t,n,s,o,r,a,c,l){super(e,t,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},yr=class extends En{constructor(e,t,n=zs,s,o,r,a=tn,c=tn,l,h=bo,f=1){if(h!==bo&&h!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Co(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Na=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Mr=class i extends gt{constructor(e=1,t=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),o=Math.floor(o);let h=[],f=[],d=[],u=[],m=0,x=[],g=n/2,p=0;b(),r===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new tt(f,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(u,2));function b(){let S=new z,A=new z,v=0,T=(t-e)/n;for(let C=0;C<=o;C++){let y=[],M=C/o,E=M*(t-e)+e;for(let U=0;U<=s;U++){let I=U/s,G=I*c+a,V=Math.sin(G),B=Math.cos(G);A.x=E*V,A.y=-M*n+g,A.z=E*B,f.push(A.x,A.y,A.z),S.set(V,T,B).normalize(),d.push(S.x,S.y,S.z),u.push(I,1-M),y.push(m++)}x.push(y)}for(let C=0;C<s;C++)for(let y=0;y<o;y++){let M=x[y][C],E=x[y+1][C],U=x[y+1][C+1],I=x[y][C+1];(e>0||y!==0)&&(h.push(M,E,I),v+=3),(t>0||y!==o-1)&&(h.push(E,U,I),v+=3)}l.addGroup(p,v,0),p+=v}function _(S){let A=m,v=new oe,T=new z,C=0,y=S===!0?e:t,M=S===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,g*M,0),d.push(0,M,0),u.push(.5,.5),m++;let E=m;for(let U=0;U<=s;U++){let G=U/s*c+a,V=Math.cos(G),B=Math.sin(G);T.x=y*B,T.y=g*M,T.z=y*V,f.push(T.x,T.y,T.z),d.push(0,M,0),v.x=V*.5+.5,v.y=B*.5*M+.5,u.push(v.x,v.y),m++}for(let U=0;U<s;U++){let I=A+U,G=E+U;S===!0?h.push(G,G+1,I):h.push(G+1,G,I),C+=3}l.addGroup(p,C,S===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),o+=n.distanceTo(s),t.push(o),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,o=n.length,r;t?r=t:r=e*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);let h=n[s],d=n[s+1]-h,u=(r-h)/d;return(s+u)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);let r=this.getPoint(s),a=this.getPoint(o),c=t||(r.isVector2?new oe:new z);return c.copy(a).sub(r).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],o=[],r=[],a=new z,c=new De;for(let u=0;u<=e;u++){let m=u/e;s[u]=this.getTangentAt(m,new z)}o[0]=new z,r[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let u=1;u<=e;u++){if(o[u]=o[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(je(s[u-1].dot(s[u]),-1,1));o[u].applyMatrix4(c.makeRotationAxis(a,m))}r[u].crossVectors(s[u],o[u])}if(t===!0){let u=Math.acos(je(o[0].dot(o[e]),-1,1));u/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(u=-u);for(let m=1;m<=e;m++)o[m].applyMatrix4(c.makeRotationAxis(s[m],u*m)),r[m].crossVectors(s[m],o[m])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Bo=class extends ni{constructor(e=0,t=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new oe){let n=t,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);let a=this.aStartAngle+e*o,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Mc=class extends Bo{constructor(e,t,n,s,o,r){super(e,t,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Lu(){let i=0,e=0,t=0,n=0;function s(o,r,a,c){i=o,e=a,t=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,f){let d=(r-o)/l-(a-o)/(l+h)+(a-r)/h,u=(a-r)/h-(c-r)/(h+f)+(c-a)/f;d*=h,u*=h,s(r,a,d,u)},calc:function(o){let r=o*o,a=r*o;return i+e*o+t*r+n*a}}}var cc=new z,tu=new Lu,nu=new Lu,iu=new Lu,Vs=class extends ni{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e,a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(cc.subVectors(s[0],s[1]).add(s[0]),l=cc);let f=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(cc.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=cc),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),tu.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,m,x,g),nu.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,m,x,g),iu.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(tu.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),nu.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),iu.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(tu.calc(c),nu.calc(c),iu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function A1(i,e,t,n,s){let o=(n-e)*.5,r=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+o+r)*c+(-3*t+3*n-2*o-r)*a+o*i+t}function v2(i,e){let t=1-i;return t*t*e}function _2(i,e){return 2*(1-i)*i*e}function y2(i,e){return i*i*e}function Ta(i,e,t,n){return v2(i,e)+_2(i,t)+y2(i,n)}function M2(i,e){let t=1-i;return t*t*t*e}function S2(i,e){let t=1-i;return 3*t*t*i*e}function b2(i,e){return 3*(1-i)*i*i*e}function A2(i,e){return i*i*i*e}function wa(i,e,t,n,s){return M2(i,e)+S2(i,t)+b2(i,n)+A2(i,s)}var Oa=class extends ni{constructor(e=new oe,t=new oe,n=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new oe){let n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(wa(e,s.x,o.x,r.x,a.x),wa(e,s.y,o.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sc=class extends ni{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(wa(e,s.x,o.x,r.x,a.x),wa(e,s.y,o.y,r.y,a.y),wa(e,s.z,o.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Va=class extends ni{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bc=class extends ni{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends ni{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(Ta(e,s.x,o.x,r.x),Ta(e,s.y,o.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends ni{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(Ta(e,s.x,o.x,r.x),Ta(e,s.y,o.y,r.y),Ta(e,s.z,o.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return n.set(A1(a,c.x,l.x,h.x,f.x),A1(a,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},Ac=Object.freeze({__proto__:null,ArcCurve:Mc,CatmullRomCurve3:Vs,CubicBezierCurve:Oa,CubicBezierCurve3:Sc,EllipseCurve:Bo,LineCurve:Va,LineCurve3:bc,QuadraticBezierCurve:Ga,QuadraticBezierCurve3:ka,SplineCurve:Ha}),Tc=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ac[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=n){let r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,o=this.curves;s<o.length;s++){let r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ac[s.type]().fromJSON(s))}return this}},Fo=class extends Tc{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Va(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let o=new Ga(this.currentPoint.clone(),new oe(e,t),new oe(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,o,r){let a=new Oa(this.currentPoint.clone(),new oe(e,t),new oe(n,s),new oe(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ha(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,o,r){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,o,r),this}absarc(e,t,n,s,o,r){return this.absellipse(e,t,n,n,s,o,r),this}ellipse(e,t,n,s,o,r,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,o,r,a,c),this}absellipse(e,t,n,s,o,r,a,c){let l=new Bo(e,t,n,s,o,r,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qn=class extends Fo{constructor(e){super(e),this.uuid=Zs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Fo().fromJSON(s))}return this}};function T2(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,o=up(i,0,s,t,!0),r=[];if(!o||o.next===o.prev)return r;let a,c,l;if(n&&(o=I2(i,e,o,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let d=t;d<s;d+=t){let u=i[d],m=i[d+1];u<a&&(a=u),m<c&&(c=m),u>h&&(h=u),m>f&&(f=m)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return Wa(o,r,t,a,c,l,0),r}function up(i,e,t,n,s){let o;if(s===G2(i,e,t,n)>0)for(let r=e;r<t;r+=n)o=T1(r/n|0,i[r],i[r+1],o);else for(let r=t-n;r>=e;r-=n)o=T1(r/n|0,i[r],i[r+1],o);return o&&Po(o,o.next)&&(Ya(o),o=o.next),o}function Sr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Po(t,t.next)||Gt(t.prev,t,t.next)===0)){if(Ya(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Wa(i,e,t,n,s,o,r){if(!i)return;!r&&o&&D2(i,n,s,o);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(o?C2(i,n,s,o):w2(i)){e.push(c.i,i.i,l.i),Ya(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=E2(Sr(i),e),Wa(i,e,t,n,s,o,2)):r===2&&R2(i,e,t,n,s,o):Wa(Sr(i),e,t,n,s,o,1);break}}}function w2(i){let e=i.prev,t=i,n=i.next;if(Gt(e,t,n)>=0)return!1;let s=e.x,o=t.x,r=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,o,r),f=Math.min(a,c,l),d=Math.max(s,o,r),u=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&Sa(s,a,o,c,r,l,m.x,m.y)&&Gt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function C2(i,e,t,n){let s=i.prev,o=i,r=i.next;if(Gt(s,o,r)>=0)return!1;let a=s.x,c=o.x,l=r.x,h=s.y,f=o.y,d=r.y,u=Math.min(a,c,l),m=Math.min(h,f,d),x=Math.max(a,c,l),g=Math.max(h,f,d),p=uu(u,m,e,t,n),b=uu(x,g,e,t,n),_=i.prevZ,S=i.nextZ;for(;_&&_.z>=p&&S&&S.z<=b;){if(_.x>=u&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==r&&Sa(a,h,c,f,l,d,_.x,_.y)&&Gt(_.prev,_,_.next)>=0||(_=_.prevZ,S.x>=u&&S.x<=x&&S.y>=m&&S.y<=g&&S!==s&&S!==r&&Sa(a,h,c,f,l,d,S.x,S.y)&&Gt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;_&&_.z>=p;){if(_.x>=u&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==r&&Sa(a,h,c,f,l,d,_.x,_.y)&&Gt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;S&&S.z<=b;){if(S.x>=u&&S.x<=x&&S.y>=m&&S.y<=g&&S!==s&&S!==r&&Sa(a,h,c,f,l,d,S.x,S.y)&&Gt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function E2(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Po(n,s)&&pp(n,t,t.next,s)&&za(n,s)&&za(s,n)&&(e.push(n.i,t.i,s.i),Ya(t),Ya(t.next),t=i=s),t=t.next}while(t!==i);return Sr(t)}function R2(i,e,t,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&N2(r,a)){let c=mp(r,a);r=Sr(r,r.next),c=Sr(c,c.next),Wa(r,e,t,n,s,o,0),Wa(c,e,t,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function I2(i,e,t,n){let s=[];for(let o=0,r=e.length;o<r;o++){let a=e[o]*n,c=o<r-1?e[o+1]*n:i.length,l=up(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(L2(l))}s.sort(B2);for(let o=0;o<s.length;o++)t=F2(s[o],t);return t}function B2(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function F2(i,e){let t=P2(i,e);if(!t)return e;let n=mp(t,i);return Sr(n,n.next),Sr(t,t.next)}function P2(i,e){let t=e,n=i.x,s=i.y,o=-1/0,r;if(Po(i,t))return t;do{if(Po(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>o&&(o=f,r=t.x<t.next.x?t:t.next,f===n))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,c=r.x,l=r.y,h=1/0;t=r;do{if(n>=t.x&&t.x>=c&&n!==t.x&&dp(s<l?n:o,s,c,l,s<l?o:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);za(t,i)&&(f<h||f===h&&(t.x>r.x||t.x===r.x&&U2(r,t)))&&(r=t,h=f)}t=t.next}while(t!==a);return r}function U2(i,e){return Gt(i.prev,i,e.prev)<0&&Gt(e.next,i,i.next)<0}function D2(i,e,t,n){let s=i;do s.z===0&&(s.z=uu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,q2(s)}function q2(i){let e,t=1;do{let n=i,s;i=null;let o=null;for(e=0;n;){e++;let r=n,a=0;for(let l=0;l<t&&(a++,r=r.nextZ,!!r);l++);let c=t;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||n.z<=r.z)?(s=n,n=n.nextZ,a--):(s=r,r=r.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;n=r}o.nextZ=null,t*=2}while(e>1);return i}function uu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function L2(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function dp(i,e,t,n,s,o,r,a){return(s-r)*(e-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(s-r)*(n-a)}function Sa(i,e,t,n,s,o,r,a){return!(i===r&&e===a)&&dp(i,e,t,n,s,o,r,a)}function N2(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!O2(i,e)&&(za(i,e)&&za(e,i)&&V2(i,e)&&(Gt(i.prev,i,e.prev)||Gt(i,e.prev,e))||Po(i,e)&&Gt(i.prev,i,i.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Po(i,e){return i.x===e.x&&i.y===e.y}function pp(i,e,t,n){let s=fc(Gt(i,e,t)),o=fc(Gt(i,e,n)),r=fc(Gt(t,n,i)),a=fc(Gt(t,n,e));return!!(s!==o&&r!==a||s===0&&hc(i,t,e)||o===0&&hc(i,n,e)||r===0&&hc(t,i,n)||a===0&&hc(t,e,n))}function hc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fc(i){return i>0?1:i<0?-1:0}function O2(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&pp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function za(i,e){return Gt(i.prev,i,i.next)<0?Gt(i,e,i.next)>=0&&Gt(i,i.prev,e)>=0:Gt(i,e,i.prev)<0||Gt(i,i.next,e)<0}function V2(i,e){let t=i,n=!1,s=(i.x+e.x)/2,o=(i.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function mp(i,e){let t=du(i.i,i.x,i.y),n=du(e.i,e.x,e.y),s=i.next,o=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,o.next=n,n.prev=o,n}function T1(i,e,t,n){let s=du(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ya(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function du(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function G2(i,e,t,n){let s=0;for(let o=e,r=t-n;o<t;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}var pu=class{static triangulate(e,t,n=2){return T2(e,t,n)}},Li=class i{static area(e){let t=e.length,n=0;for(let s=t-1,o=0;o<t;s=o++)n+=e[s].x*e[o].y-e[o].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],o=[];w1(e),C1(n,e);let r=e.length;t.forEach(w1);for(let c=0;c<t.length;c++)s.push(r),r+=t[c].length,C1(n,t[c]);let a=pu.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}};function w1(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function C1(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ri=class i extends gt{constructor(e=new Qn([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];r(l)}this.setAttribute("position",new tt(s,3)),this.setAttribute("uv",new tt(o,2)),this.computeVertexNormals();function r(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:u-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:k2,_,S=!1,A,v,T,C;p&&(_=p.getSpacedPoints(h),S=!0,d=!1,A=p.computeFrenetFrames(h,!1),v=new z,T=new z,C=new z),d||(g=0,u=0,m=0,x=0);let y=a.extractPoints(l),M=y.shape,E=y.holes;if(!Li.isClockWise(M)){M=M.reverse();for(let fe=0,ce=E.length;fe<ce;fe++){let ae=E[fe];Li.isClockWise(ae)&&(E[fe]=ae.reverse())}}function I(fe){let ae=10000000000000001e-36,he=fe[0];for(let Me=1;Me<=fe.length;Me++){let ge=Me%fe.length,ye=fe[ge],Oe=ye.x-he.x,ke=ye.y-he.y,H=Oe*Oe+ke*ke,F=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(he.x),Math.abs(he.y)),Q=ae*F*F;if(H<=Q){fe.splice(ge,1),Me--;continue}he=ye}}I(M),E.forEach(I);let G=E.length,V=M;for(let fe=0;fe<G;fe++){let ce=E[fe];M=M.concat(ce)}function B(fe,ce,ae){return ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),fe.clone().addScaledVector(ce,ae)}let L=M.length;function q(fe,ce,ae){let he,Me,ge,ye=fe.x-ce.x,Oe=fe.y-ce.y,ke=ae.x-fe.x,H=ae.y-fe.y,F=ye*ye+Oe*Oe,Q=ye*H-Oe*ke;if(Math.abs(Q)>Number.EPSILON){let se=Math.sqrt(F),le=Math.sqrt(ke*ke+H*H),ne=ce.x-Oe/se,Ee=ce.y+ye/se,pe=ae.x-H/le,Te=ae.y+ke/le,Be=((pe-ne)*H-(Te-Ee)*ke)/(ye*H-Oe*ke);he=ne+ye*Be-fe.x,Me=Ee+Oe*Be-fe.y;let me=he*he+Me*Me;if(me<=2)return new oe(he,Me);ge=Math.sqrt(me/2)}else{let se=!1;ye>Number.EPSILON?ke>Number.EPSILON&&(se=!0):ye<-Number.EPSILON?ke<-Number.EPSILON&&(se=!0):Math.sign(Oe)===Math.sign(H)&&(se=!0),se?(he=-Oe,Me=ye,ge=Math.sqrt(F)):(he=ye,Me=Oe,ge=Math.sqrt(F/2))}return new oe(he/ge,Me/ge)}let w=[];for(let fe=0,ce=V.length,ae=ce-1,he=fe+1;fe<ce;fe++,ae++,he++)ae===ce&&(ae=0),he===ce&&(he=0),w[fe]=q(V[fe],V[ae],V[he]);let R=[],P,O=w.concat();for(let fe=0,ce=G;fe<ce;fe++){let ae=E[fe];P=[];for(let he=0,Me=ae.length,ge=Me-1,ye=he+1;he<Me;he++,ge++,ye++)ge===Me&&(ge=0),ye===Me&&(ye=0),P[he]=q(ae[he],ae[ge],ae[ye]);R.push(P),O=O.concat(P)}let k;if(g===0)k=Li.triangulateShape(V,E);else{let fe=[],ce=[];for(let ae=0;ae<g;ae++){let he=ae/g,Me=u*Math.cos(he*Math.PI/2),ge=m*Math.sin(he*Math.PI/2)+x;for(let ye=0,Oe=V.length;ye<Oe;ye++){let ke=B(V[ye],w[ye],ge);j(ke.x,ke.y,-Me),he===0&&fe.push(ke)}for(let ye=0,Oe=G;ye<Oe;ye++){let ke=E[ye];P=R[ye];let H=[];for(let F=0,Q=ke.length;F<Q;F++){let se=B(ke[F],P[F],ge);j(se.x,se.y,-Me),he===0&&H.push(se)}he===0&&ce.push(H)}}k=Li.triangulateShape(fe,ce)}let X=k.length,K=m+x;for(let fe=0;fe<L;fe++){let ce=d?B(M[fe],O[fe],K):M[fe];S?(T.copy(A.normals[0]).multiplyScalar(ce.x),v.copy(A.binormals[0]).multiplyScalar(ce.y),C.copy(_[0]).add(T).add(v),j(C.x,C.y,C.z)):j(ce.x,ce.y,0)}for(let fe=1;fe<=h;fe++)for(let ce=0;ce<L;ce++){let ae=d?B(M[ce],O[ce],K):M[ce];S?(T.copy(A.normals[fe]).multiplyScalar(ae.x),v.copy(A.binormals[fe]).multiplyScalar(ae.y),C.copy(_[fe]).add(T).add(v),j(C.x,C.y,C.z)):j(ae.x,ae.y,f/h*fe)}for(let fe=g-1;fe>=0;fe--){let ce=fe/g,ae=u*Math.cos(ce*Math.PI/2),he=m*Math.sin(ce*Math.PI/2)+x;for(let Me=0,ge=V.length;Me<ge;Me++){let ye=B(V[Me],w[Me],he);j(ye.x,ye.y,f+ae)}for(let Me=0,ge=E.length;Me<ge;Me++){let ye=E[Me];P=R[Me];for(let Oe=0,ke=ye.length;Oe<ke;Oe++){let H=B(ye[Oe],P[Oe],he);S?j(H.x,H.y+_[h-1].y,_[h-1].x+ae):j(H.x,H.y,f+ae)}}}D(),W();function D(){let fe=s.length/3;if(d){let ce=0,ae=L*ce;for(let he=0;he<X;he++){let Me=k[he];te(Me[2]+ae,Me[1]+ae,Me[0]+ae)}ce=h+g*2,ae=L*ce;for(let he=0;he<X;he++){let Me=k[he];te(Me[0]+ae,Me[1]+ae,Me[2]+ae)}}else{for(let ce=0;ce<X;ce++){let ae=k[ce];te(ae[2],ae[1],ae[0])}for(let ce=0;ce<X;ce++){let ae=k[ce];te(ae[0]+L*h,ae[1]+L*h,ae[2]+L*h)}}n.addGroup(fe,s.length/3-fe,0)}function W(){let fe=s.length/3,ce=0;Z(V,ce),ce+=V.length;for(let ae=0,he=E.length;ae<he;ae++){let Me=E[ae];Z(Me,ce),ce+=Me.length}n.addGroup(fe,s.length/3-fe,1)}function Z(fe,ce){let ae=fe.length;for(;--ae>=0;){let he=ae,Me=ae-1;Me<0&&(Me=fe.length-1);for(let ge=0,ye=h+g*2;ge<ye;ge++){let Oe=L*ge,ke=L*(ge+1),H=ce+he+Oe,F=ce+Me+Oe,Q=ce+Me+ke,se=ce+he+ke;de(H,F,Q,se)}}}function j(fe,ce,ae){c.push(fe),c.push(ce),c.push(ae)}function te(fe,ce,ae){Ae(fe),Ae(ce),Ae(ae);let he=s.length/3,Me=b.generateTopUV(n,s,he-3,he-2,he-1);Y(Me[0]),Y(Me[1]),Y(Me[2])}function de(fe,ce,ae,he){Ae(fe),Ae(ce),Ae(he),Ae(ce),Ae(ae),Ae(he);let Me=s.length/3,ge=b.generateSideWallUV(n,s,Me-6,Me-3,Me-2,Me-1);Y(ge[0]),Y(ge[1]),Y(ge[3]),Y(ge[1]),Y(ge[2]),Y(ge[3])}function Ae(fe){s.push(c[fe*3+0]),s.push(c[fe*3+1]),s.push(c[fe*3+2])}function Y(fe){o.push(fe.x),o.push(fe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return H2(t,n,e)}static fromJSON(e,t){let n=[];for(let o=0,r=e.shapes.length;o<r;o++){let a=t[e.shapes[o]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ac[s.type]().fromJSON(s)),new i(n,e.options)}},k2={generateTopUV:function(i,e,t,n,s){let o=e[t*3],r=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new oe(o,r),new oe(a,c),new oe(l,h)]},generateSideWallUV:function(i,e,t,n,s,o){let r=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],u=e[s*3+1],m=e[s*3+2],x=e[o*3],g=e[o*3+1],p=e[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new oe(r,1-c),new oe(l,1-f),new oe(d,1-m),new oe(x,1-p)]:[new oe(a,1-c),new oe(h,1-f),new oe(u,1-m),new oe(g,1-p)]}};function H2(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let o=i[n];t.shapes.push(o.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var us=class i extends gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let o=e/2,r=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,d=t/c,u=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let b=p*d-r;for(let _=0;_<l;_++){let S=_*f-o;m.push(S,-b,0),x.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let _=b+l*p,S=b+l*(p+1),A=b+1+l*(p+1),v=b+1+l*p;u.push(_,S,v),u.push(S,A,v)}this.setIndex(u),this.setAttribute("position",new tt(m,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var br=class i extends gt{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(r+a,Math.PI),l=0,h=[],f=new z,d=new z,u=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let b=[],_=p/n,S=0;p===0&&r===0?S=.5/t:p===n&&c===Math.PI&&(S=-.5/t);for(let A=0;A<=t;A++){let v=A/t;f.x=-e*Math.cos(s+v*o)*Math.sin(r+_*a),f.y=e*Math.cos(r+_*a),f.z=e*Math.sin(s+v*o)*Math.sin(r+_*a),m.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(v+S,1-_),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let _=h[p][b+1],S=h[p][b],A=h[p+1][b],v=h[p+1][b+1];(p!==0||r>0)&&u.push(_,S,v),(p!==n-1||c<Math.PI)&&u.push(S,A,v)}this.setIndex(u),this.setAttribute("position",new tt(m,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Uo=class i extends gt{constructor(e=1,t=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);let r=[],a=[],c=[],l=[],h=new z,f=new z,d=new z;for(let u=0;u<=n;u++)for(let m=0;m<=s;m++){let x=m/s*o,g=u/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=s;m++){let x=(s+1)*u+m-1,g=(s+1)*(u-1)+m-1,p=(s+1)*(u-1)+m,b=(s+1)*u+m;r.push(x,g,b),r.push(g,p,b)}this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ar=class i extends gt{constructor(e=new ka(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:o};let r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new z,c=new z,l=new oe,h=new z,f=[],d=[],u=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new tt(f,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(u,2));function x(){for(let _=0;_<t;_++)g(_);g(o===!1?t:0),b(),p()}function g(_){h=e.getPointAt(_/t,h);let S=r.normals[_],A=r.binormals[_];for(let v=0;v<=s;v++){let T=v/s*Math.PI*2,C=Math.sin(T),y=-Math.cos(T);c.x=y*S.x+C*A.x,c.y=y*S.y+C*A.y,c.z=y*S.z+C*A.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let S=1;S<=s;S++){let A=(s+1)*(_-1)+(S-1),v=(s+1)*_+(S-1),T=(s+1)*_+S,C=(s+1)*(_-1)+S;m.push(A,v,C),m.push(v,T,C)}}function b(){for(let _=0;_<=t;_++)for(let S=0;S<=s;S++)l.x=_/t,l.y=S/s,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ac[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Xa=class extends ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},In=class extends cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lh,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Za=class extends In{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ka=class extends cs{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lh,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var wc=class extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cc=class extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function uc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function W2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Tr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],o=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=t[--n-1],e>=o)break e}r=n,n=0;break t}break n}for(;n<r;){let a=n+r>>>1;e<t[a]?r=a:n=a+1}if(s=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s;for(let r=0;r!==s;++r)t[r]=n[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ec=class extends Tr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:au,endingEnd:au}}intervalChanged_(e,t,n){let s=this.parameterPositions,o=e-2,r=e+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case lu:o=e,a=2*t-n;break;case cu:o=s.length-2,a=t+s[o]-s[o+1];break;default:o=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case lu:r=e,c=2*n-t;break;case cu:r=1,c=n+s[1]-s[0];break;default:r=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,b=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,_=(-1-u)*g+(1.5+u)*x+.5*m,S=u*g-u*x;for(let A=0;A!==a;++A)o[A]=p*r[h+A]+b*r[l+A]+_*r[c+A]+S*r[f+A];return o}},Rc=class extends Tr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==a;++d)o[d]=r[l+d]*f+r[c+d]*h;return o}},Ic=class extends Tr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ii=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=uc(t,this.TimeBufferType),this.values=uc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:uc(e.times,Array),values:uc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ec(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ca:t=this.InterpolantFactoryMethodDiscrete;break;case xc:t=this.InterpolantFactoryMethodLinear;break;case dc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return xc;case this.InterpolantFactoryMethodSmooth:return dc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,o=0,r=s-1;for(;o!==s&&n[o]<e;)++o;for(;r!==-1&&n[r]>t;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),e=!1;break}r=c}if(s!==void 0&&W2(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===dc,o=e.length-1,r=1;for(let a=1;a<o;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let x=t[f+m];if(x!==t[d+m]||x!==t[u+m]){c=!0;break}}}if(c){if(a!==r){e[r]=e[a];let f=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++r}}if(o>0){e[r]=e[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[a+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=xc;var Gs=class extends ii{constructor(e,t,n){super(e,t,n)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Ca;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};Bc.prototype.ValueTypeName="color";var Fc=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};Fc.prototype.ValueTypeName="number";var Pc=class extends Tr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)vn.slerpFlat(o,0,r,l-a,r,l,c);return o}},Ja=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Pc(this.times,this.values,this.getValueSize(),e)}};Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends ii{constructor(e,t,n){super(e,t,n)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Ca;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};Uc.prototype.ValueTypeName="vector";var So={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Dc=class{constructor(e,t,n){let s=this,o=!1,r=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],m=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ml=new Dc,ds=class{constructor(e){this.manager=e!==void 0?e:ml,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var os={},mu=class extends Error{constructor(e,t){super(e),this.response=t}},ja=class extends ds{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=So.get(`file:${e}`);if(o!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(o),this.manager.itemEnd(e)},0),o;if(os[e]!==void 0){os[e].push({onLoad:t,onProgress:n,onError:s});return}os[e]=[],os[e].push({onLoad:t,onProgress:n,onError:s});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=os[e],f=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),u=d?parseInt(d):0,m=u!==0,x=0,g=new ReadableStream({start(p){b();function b(){f.read().then(({done:_,value:S})=>{if(_)p.close();else{x+=S.byteLength;let A=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:u});for(let v=0,T=h.length;v<T;v++){let C=h[v];C.onProgress&&C.onProgress(A)}p.enqueue(S),b()}},_=>{p.error(_)})}}});return new Response(g)}else throw new mu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),d=f&&f[1]?f[1].toLowerCase():void 0,u=new TextDecoder(d);return l.arrayBuffer().then(m=>u.decode(m))}}}).then(l=>{So.add(`file:${e}`,l);let h=os[e];delete os[e];for(let f=0,d=h.length;f<d;f++){let u=h[f];u.onLoad&&u.onLoad(l)}}).catch(l=>{let h=os[e];if(h===void 0)throw this.manager.itemError(e),l;delete os[e];for(let f=0,d=h.length;f<d;f++){let u=h[f];u.onError&&u.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _o=new WeakMap,qc=class extends ds{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,r=So.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(e),setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0);else{let f=_o.get(r);f===void 0&&(f=[],_o.set(r,f)),f.push({onLoad:t,onError:s})}return r}let a=To("img");function c(){h(),t&&t(this);let f=_o.get(this)||[];for(let d=0;d<f.length;d++){let u=f[d];u.onLoad&&u.onLoad(this)}_o.delete(this),o.manager.itemEnd(e)}function l(f){h(),s&&s(f),So.remove(`image:${e}`);let d=_o.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];m.onError&&m.onError(f)}_o.delete(this),o.manager.itemError(e),o.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),So.add(`image:${e}`,a),o.manager.itemStart(e),a.src=e,a}};var Qa=class extends ds{constructor(e){super(e)}load(e,t,n,s){let o=this,r=new Rn,a=new ja(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(o.withCredentials),a.load(e,function(c){let l;try{l=o.parse(c)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}l.image!==void 0?r.image=l.image:l.data!==void 0&&(r.image.width=l.width,r.image.height=l.height,r.image.data=l.data),r.wrapS=l.wrapS!==void 0?l.wrapS:qi,r.wrapT=l.wrapT!==void 0?l.wrapT:qi,r.magFilter=l.magFilter!==void 0?l.magFilter:bt,r.minFilter=l.minFilter!==void 0?l.minFilter:bt,r.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(r.colorSpace=l.colorSpace),l.flipY!==void 0&&(r.flipY=l.flipY),l.format!==void 0&&(r.format=l.format),l.type!==void 0&&(r.type=l.type),l.mipmaps!==void 0&&(r.mipmaps=l.mipmaps,r.minFilter=rn),l.mipmapCount===1&&(r.minFilter=bt),l.generateMipmaps!==void 0&&(r.generateMipmaps=l.generateMipmaps),r.needsUpdate=!0,t&&t(r,l)},n,s),r}},$a=class extends ds{constructor(e){super(e)}load(e,t,n,s){let o=new En,r=new qc(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){o.image=a,o.needsUpdate=!0,t!==void 0&&t(o)},n,s),o}},Do=class extends _n{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},el=class extends Do{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},su=new De,E1=new z,R1=new z,Lc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;E1.setFromMatrixPosition(e.matrixWorld),t.position.copy(E1),R1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(R1),t.updateMatrixWorld(),su.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(su,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(su)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var I1=new De,Ma=new z,ru=new z,gu=class extends Lc{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new $e(2,1,1,1),new $e(0,1,1,1),new $e(3,1,1,1),new $e(1,1,1,1),new $e(3,0,1,1),new $e(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Ma.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ma),ru.copy(n.position),ru.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ru),n.updateMatrixWorld(),s.makeTranslation(-Ma.x,-Ma.y,-Ma.z),I1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(I1,n.coordinateSystem,n.reversedDepth)}},qo=class extends Do{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},wr=class extends Pa{constructor(e=-1,t=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=n-e,r=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xu=class extends Lc{constructor(){super(new wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tl=class extends Do{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new xu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Nc=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},nl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Nu="\\[\\]\\.:\\/",z2=new RegExp("["+Nu+"]","g"),Ou="[^"+Nu+"]",Y2="[^"+Nu.replace("\\.","")+"]",X2=/((?:WC+[\/:])*)/.source.replace("WC",Ou),Z2=/(WCOD+)?/.source.replace("WCOD",Y2),K2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ou),J2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ou),j2=new RegExp("^"+X2+Z2+K2+J2+"$"),Q2=["material","materials","bones","map"],vu=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(z2,"")}static parseTrackName(e){let t=j2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=n.nodeName.substring(s+1);Q2.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[s];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=vu;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pv=new Float32Array(1);var B1=new De,il=class{constructor(e,t,n=0,s=1/0){this.ray=new qs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Eo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return B1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(B1),this}intersectObject(e,t=!0,n=[]){return _u(e,this,n,t),n.sort(F1),n}intersectObjects(e,t=!0,n=[]){for(let s=0,o=e.length;s<o;s++)_u(e[s],this,n,t);return n.sort(F1),n}};function F1(i,e){return i.distance-e.distance}function _u(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let o=i.children;for(let r=0,a=o.length;r<a;r++)_u(o[r],e,t,!0)}}var Lo=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var sl=class{constructor(){this.type="ShapePath",this.color=new Ie,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Fo,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,o,r){return this.currentPath.bezierCurveTo(e,t,n,s,o,r),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){let b=[];for(let _=0,S=p.length;_<S;_++){let A=p[_],v=new Qn;v.curves=A.curves,b.push(v)}return b}function n(p,b){let _=b.length,S=!1;for(let A=_-1,v=0;v<_;A=v++){let T=b[A],C=b[v],y=C.x-T.x,M=C.y-T.y;if(Math.abs(M)>Number.EPSILON){if(M<0&&(T=b[v],y=-y,C=b[A],M=-M),p.y<T.y||p.y>C.y)continue;if(p.y===T.y){if(p.x===T.x)return!0}else{let E=M*(p.x-T.x)-y*(p.y-T.y);if(E===0)return!0;if(E<0)continue;S=!S}}else{if(p.y!==T.y)continue;if(C.x<=p.x&&p.x<=T.x||T.x<=p.x&&p.x<=C.x)return!0}}return S}let s=Li.isClockWise,o=this.subPaths;if(o.length===0)return[];let r,a,c,l=[];if(o.length===1)return a=o[0],c=new Qn,c.curves=a.curves,l.push(c),l;let h=!s(o[0].getPoints());h=e?!h:h;let f=[],d=[],u=[],m=0,x;d[m]=void 0,u[m]=[];for(let p=0,b=o.length;p<b;p++)a=o[p],x=a.getPoints(),r=s(x),r=e?!r:r,r?(!h&&d[m]&&m++,d[m]={s:new Qn,p:x},d[m].s.curves=a.curves,h&&m++,u[m]=[]):u[m].push({h:a,p:x[0]});if(!d[0])return t(o);if(d.length>1){let p=!1,b=0;for(let _=0,S=d.length;_<S;_++)f[_]=[];for(let _=0,S=d.length;_<S;_++){let A=u[_];for(let v=0;v<A.length;v++){let T=A[v],C=!0;for(let y=0;y<d.length;y++)n(T.p,d[y].p)&&(_!==y&&b++,C?(C=!1,f[y].push(T)):p=!0);C&&f[_].push(T)}}b>0&&p===!1&&(u=f)}let g;for(let p=0,b=d.length;p<b;p++){c=d[p].s,l.push(c),g=u[p];for(let _=0,S=g.length;_<S;_++)c.holes.push(g[_].h)}return l}},rl=class extends Ni{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Vu(i,e,t,n){let s=$2(n);switch(t){case Ru:return i*e;case rh:return i*e/s.components*s.byteLength;case oh:return i*e/s.components*s.byteLength;case Bu:return i*e*2/s.components*s.byteLength;case ah:return i*e*2/s.components*s.byteLength;case Iu:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case lh:return i*e*4/s.components*s.byteLength;case fl:case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case dl:case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hh:case uh:return Math.max(i,16)*Math.max(e,8)/4;case ch:case fh:return Math.max(i,8)*Math.max(e,8)/2;case dh:case ph:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case vh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case _h:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ah:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Th:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ch:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ih:case Bh:case Fh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ph:case Uh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Dh:case qh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $2(i){switch(i){case si:case Tu:return{byteLength:1,components:1};case Vo:case wu:case dt:return{byteLength:2,components:1};case ih:case sh:return{byteLength:2,components:4};case zs:case nh:case xn:return{byteLength:4,components:1};case Cu:case Eu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Op(){let i=null,e=!1,t=null,n=null;function s(o,r){t(o,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function tg(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){let m=f[d],x=f[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){let x=f[u];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ig=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ug=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,mg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,gg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Tg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,wg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Cg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ug=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Zg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$g=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,e3=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,t3=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,n3=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,i3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,f3=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x3=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,v3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,y3=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,M3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,A3=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,T3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I3=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,B3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L3=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,N3=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,O3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,V3=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,G3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k3=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,H3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W3=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,z3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z3=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,K3=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,J3=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,j3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Q3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,e4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n4=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s4=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a4=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,l4=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,c4=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,h4=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,f4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d4=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,p4=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,m4=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,g4=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x4=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,v4=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_4=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,y4=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M4=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,S4=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,b4=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,A4=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T4=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,w4=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C4=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,E4=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R4=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,I4=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,B4=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F4=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,P4=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,U4=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qe={alphahash_fragment:ng,alphahash_pars_fragment:ig,alphamap_fragment:sg,alphamap_pars_fragment:rg,alphatest_fragment:og,alphatest_pars_fragment:ag,aomap_fragment:lg,aomap_pars_fragment:cg,batching_pars_vertex:hg,batching_vertex:fg,begin_vertex:ug,beginnormal_vertex:dg,bsdfs:pg,iridescence_fragment:mg,bumpmap_pars_fragment:gg,clipping_planes_fragment:xg,clipping_planes_pars_fragment:vg,clipping_planes_pars_vertex:_g,clipping_planes_vertex:yg,color_fragment:Mg,color_pars_fragment:Sg,color_pars_vertex:bg,color_vertex:Ag,common:Tg,cube_uv_reflection_fragment:wg,defaultnormal_vertex:Cg,displacementmap_pars_vertex:Eg,displacementmap_vertex:Rg,emissivemap_fragment:Ig,emissivemap_pars_fragment:Bg,colorspace_fragment:Fg,colorspace_pars_fragment:Pg,envmap_fragment:Ug,envmap_common_pars_fragment:Dg,envmap_pars_fragment:qg,envmap_pars_vertex:Lg,envmap_physical_pars_fragment:Zg,envmap_vertex:Ng,fog_vertex:Og,fog_pars_vertex:Vg,fog_fragment:Gg,fog_pars_fragment:kg,gradientmap_pars_fragment:Hg,lightmap_pars_fragment:Wg,lights_lambert_fragment:zg,lights_lambert_pars_fragment:Yg,lights_pars_begin:Xg,lights_toon_fragment:Kg,lights_toon_pars_fragment:Jg,lights_phong_fragment:jg,lights_phong_pars_fragment:Qg,lights_physical_fragment:$g,lights_physical_pars_fragment:e3,lights_fragment_begin:t3,lights_fragment_maps:n3,lights_fragment_end:i3,logdepthbuf_fragment:s3,logdepthbuf_pars_fragment:r3,logdepthbuf_pars_vertex:o3,logdepthbuf_vertex:a3,map_fragment:l3,map_pars_fragment:c3,map_particle_fragment:h3,map_particle_pars_fragment:f3,metalnessmap_fragment:u3,metalnessmap_pars_fragment:d3,morphinstance_vertex:p3,morphcolor_vertex:m3,morphnormal_vertex:g3,morphtarget_pars_vertex:x3,morphtarget_vertex:v3,normal_fragment_begin:_3,normal_fragment_maps:y3,normal_pars_fragment:M3,normal_pars_vertex:S3,normal_vertex:b3,normalmap_pars_fragment:A3,clearcoat_normal_fragment_begin:T3,clearcoat_normal_fragment_maps:w3,clearcoat_pars_fragment:C3,iridescence_pars_fragment:E3,opaque_fragment:R3,packing:I3,premultiplied_alpha_fragment:B3,project_vertex:F3,dithering_fragment:P3,dithering_pars_fragment:U3,roughnessmap_fragment:D3,roughnessmap_pars_fragment:q3,shadowmap_pars_fragment:L3,shadowmap_pars_vertex:N3,shadowmap_vertex:O3,shadowmask_pars_fragment:V3,skinbase_vertex:G3,skinning_pars_vertex:k3,skinning_vertex:H3,skinnormal_vertex:W3,specularmap_fragment:z3,specularmap_pars_fragment:Y3,tonemapping_fragment:X3,tonemapping_pars_fragment:Z3,transmission_fragment:K3,transmission_pars_fragment:J3,uv_pars_fragment:j3,uv_pars_vertex:Q3,uv_vertex:$3,worldpos_vertex:e4,background_vert:t4,background_frag:n4,backgroundCube_vert:i4,backgroundCube_frag:s4,cube_vert:r4,cube_frag:o4,depth_vert:a4,depth_frag:l4,distanceRGBA_vert:c4,distanceRGBA_frag:h4,equirect_vert:f4,equirect_frag:u4,linedashed_vert:d4,linedashed_frag:p4,meshbasic_vert:m4,meshbasic_frag:g4,meshlambert_vert:x4,meshlambert_frag:v4,meshmatcap_vert:_4,meshmatcap_frag:y4,meshnormal_vert:M4,meshnormal_frag:S4,meshphong_vert:b4,meshphong_frag:A4,meshphysical_vert:T4,meshphysical_frag:w4,meshtoon_vert:C4,meshtoon_frag:E4,points_vert:R4,points_frag:I4,shadow_vert:B4,shadow_frag:F4,sprite_vert:P4,sprite_frag:U4},Ce={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ki={basic:{uniforms:Bn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Bn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Bn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Bn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Bn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Bn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Bn([Ce.points,Ce.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Bn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Bn([Ce.common,Ce.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Bn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Bn([Ce.sprite,Ce.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:Bn([Ce.common,Ce.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:Bn([Ce.lights,Ce.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};ki.physical={uniforms:Bn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Nh={r:0,b:0,g:0},Pr=new ti,D4=new De;function q4(i,e,t,n,s,o,r){let a=new Ie(0),c=o===!0?0:1,l,h,f=null,d=0,u=null;function m(_){let S=_.isScene===!0?_.background:null;return S&&S.isTexture&&(S=(_.backgroundBlurriness>0?t:e).get(S)),S}function x(_){let S=!1,A=m(_);A===null?p(a,c):A&&A.isColor&&(p(A,1),S=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,S){let A=m(S);A&&(A.isCubeTexture||A.mapping===cl)?(h===void 0&&(h=new At(new Vi(1,1,1),new ct({name:"BackgroundCubeMaterial",uniforms:Fr(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(v,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Pr.copy(S.backgroundRotation),Pr.x*=-1,Pr.y*=-1,Pr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Pr.y*=-1,Pr.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(D4.makeRotationFromEuler(Pr)),h.material.toneMapped=at.getTransfer(A.colorSpace)!==mt,(f!==A||d!==A.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=A,d=A.version,u=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new At(new us(2,2),new ct({name:"BackgroundMaterial",uniforms:Fr(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=at.getTransfer(A.colorSpace)!==mt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||d!==A.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=A,d=A.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,S){_.getRGB(Nh,qu(i)),n.buffers.color.setClear(Nh.r,Nh.g,Nh.b,S,r)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),c=S,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:x,addToRenderList:g,dispose:b}}function L4(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),o=s,r=!1;function a(M,E,U,I,G){let V=!1,B=f(I,U,E);o!==B&&(o=B,l(o.object)),V=u(M,I,U,G),V&&m(M,I,U,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,S(M,E,U,I),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,E,U){let I=U.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let V=G[E.id];V===void 0&&(V={},G[E.id]=V);let B=V[I];return B===void 0&&(B=d(c()),V[I]=B),B}function d(M){let E=[],U=[],I=[];for(let G=0;G<t;G++)E[G]=0,U[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:U,attributeDivisors:I,object:M,attributes:{},index:null}}function u(M,E,U,I){let G=o.attributes,V=E.attributes,B=0,L=U.getAttributes();for(let q in L)if(L[q].location>=0){let R=G[q],P=V[q];if(P===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(P=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(P=M.instanceColor)),R===void 0||R.attribute!==P||P&&R.data!==P.data)return!0;B++}return o.attributesNum!==B||o.index!==I}function m(M,E,U,I){let G={},V=E.attributes,B=0,L=U.getAttributes();for(let q in L)if(L[q].location>=0){let R=V[q];R===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(R=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(R=M.instanceColor));let P={};P.attribute=R,R&&R.data&&(P.data=R.data),G[q]=P,B++}o.attributes=G,o.attributesNum=B,o.index=I}function x(){let M=o.newAttributes;for(let E=0,U=M.length;E<U;E++)M[E]=0}function g(M){p(M,0)}function p(M,E){let U=o.newAttributes,I=o.enabledAttributes,G=o.attributeDivisors;U[M]=1,I[M]===0&&(i.enableVertexAttribArray(M),I[M]=1),G[M]!==E&&(i.vertexAttribDivisor(M,E),G[M]=E)}function b(){let M=o.newAttributes,E=o.enabledAttributes;for(let U=0,I=E.length;U<I;U++)E[U]!==M[U]&&(i.disableVertexAttribArray(U),E[U]=0)}function _(M,E,U,I,G,V,B){B===!0?i.vertexAttribIPointer(M,E,U,G,V):i.vertexAttribPointer(M,E,U,I,G,V)}function S(M,E,U,I){x();let G=I.attributes,V=U.getAttributes(),B=E.defaultAttributeValues;for(let L in V){let q=V[L];if(q.location>=0){let w=G[L];if(w===void 0&&(L==="instanceMatrix"&&M.instanceMatrix&&(w=M.instanceMatrix),L==="instanceColor"&&M.instanceColor&&(w=M.instanceColor)),w!==void 0){let R=w.normalized,P=w.itemSize,O=e.get(w);if(O===void 0)continue;let k=O.buffer,X=O.type,K=O.bytesPerElement,D=X===i.INT||X===i.UNSIGNED_INT||w.gpuType===nh;if(w.isInterleavedBufferAttribute){let W=w.data,Z=W.stride,j=w.offset;if(W.isInstancedInterleavedBuffer){for(let te=0;te<q.locationSize;te++)p(q.location+te,W.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let te=0;te<q.locationSize;te++)g(q.location+te);i.bindBuffer(i.ARRAY_BUFFER,k);for(let te=0;te<q.locationSize;te++)_(q.location+te,P/q.locationSize,X,R,Z*K,(j+P/q.locationSize*te)*K,D)}else{if(w.isInstancedBufferAttribute){for(let W=0;W<q.locationSize;W++)p(q.location+W,w.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=w.meshPerAttribute*w.count)}else for(let W=0;W<q.locationSize;W++)g(q.location+W);i.bindBuffer(i.ARRAY_BUFFER,k);for(let W=0;W<q.locationSize;W++)_(q.location+W,P/q.locationSize,X,R,P*K,P/q.locationSize*W*K,D)}}else if(B!==void 0){let R=B[L];if(R!==void 0)switch(R.length){case 2:i.vertexAttrib2fv(q.location,R);break;case 3:i.vertexAttrib3fv(q.location,R);break;case 4:i.vertexAttrib4fv(q.location,R);break;default:i.vertexAttrib1fv(q.location,R)}}}}b()}function A(){C();for(let M in n){let E=n[M];for(let U in E){let I=E[U];for(let G in I)h(I[G].object),delete I[G];delete E[U]}delete n[M]}}function v(M){if(n[M.id]===void 0)return;let E=n[M.id];for(let U in E){let I=E[U];for(let G in I)h(I[G].object),delete I[G];delete E[U]}delete n[M.id]}function T(M){for(let E in n){let U=n[E];if(U[M.id]===void 0)continue;let I=U[M.id];for(let G in I)h(I[G].object),delete I[G];delete U[M.id]}}function C(){y(),r=!0,o!==s&&(o=s,l(o.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:v,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function N4(i,e,t){let n;function s(l){n=l}function o(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function r(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m];t.update(u,n,1)}function c(l,h,f,d){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<l.length;m++)r(l[m],h[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*d[x];t.update(m,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function O4(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==on&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===dt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==si&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==xn&&!C)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,v=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:S,vertexTextures:A,maxSamples:v}}function V4(i){let e=this,t=null,n=0,s=!1,o=!1,r=new Cn,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||o&&!g)o?h(null):l();else{let b=o?0:n,_=b*4,S=p.clippingState||null;c.value=S,S=h(m,d,_,u);for(let A=0;A!==_;++A)S[A]=t[A];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=u+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,S=u;_!==x;++_,S+=4)r.copy(f[_]).applyMatrix4(b,a),r.normal.toArray(g,S),g[S+3]=r.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function G4(i){let e=new WeakMap;function t(r,a){return a===Oo?r.mapping=Rr:a===eh&&(r.mapping=Ir),r}function n(r){if(r&&r.isTexture){let a=r.mapping;if(a===Oo||a===eh)if(e.has(r)){let c=e.get(r).texture;return t(c,r.mapping)}else{let c=r.image;if(c&&c.height>0){let l=new Ns(c.height);return l.fromEquirectangularTexture(i,r),e.set(r,l),r.addEventListener("dispose",s),t(l.texture,r.mapping)}else return null}}return r}function s(r){let a=r.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}var ko=4,gp=[.125,.215,.35,.446,.526,.582],qr=20,Gu=new wr,xp=new Ie,ku=null,Hu=0,Wu=0,zu=!1,Dr=(1+Math.sqrt(5))/2,Go=1/Dr,vp=[new z(-Dr,Go,0),new z(Dr,Go,0),new z(-Go,0,Dr),new z(Go,0,Dr),new z(0,Dr,-Go),new z(0,Dr,Go),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],k4=new z,Wo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,o={}){let{size:r=256,position:a=k4}=o;ku=this._renderer.getRenderTarget(),Hu=this._renderer.getActiveCubeFace(),Wu=this._renderer.getActiveMipmapLevel(),zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ku,Hu,Wu),this._renderer.xr.enabled=zu,e.scissorTest=!1,Oh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rr||e.mapping===Ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ku=this._renderer.getRenderTarget(),Hu=this._renderer.getActiveCubeFace(),Wu=this._renderer.getActiveMipmapLevel(),zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bt,minFilter:bt,generateMipmaps:!1,type:dt,format:on,colorSpace:wi,depthBuffer:!1},s=_p(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_p(e,t,n);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=H4(o)),this._blurMaterial=W4(o,e,t)}return s}_compileMaterial(e){let t=new At(this._lodPlanes[0],e);this._renderer.compile(t,Gu)}_sceneToCubeUV(e,t,n,s,o){let c=new Zt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(xp),f.toneMapping=ps,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new Ci({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new At(new Vi,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(xp),p=!0);for(let _=0;_<6;_++){let S=_%3;S===0?(c.up.set(0,l[_],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+h[_],o.y,o.z)):S===1?(c.up.set(0,0,l[_]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+h[_],o.z)):(c.up.set(0,l[_],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+h[_]));let A=this._cubeSize;Oh(s,S*A,_>2?A:0,A,A),f.setRenderTarget(s),p&&f.render(g,c),f.render(e,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=u,f.autoClear=d,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Rr||e.mapping===Ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yp());let o=s?this._cubemapMaterial:this._equirectMaterial,r=new At(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let c=this._cubeSize;Oh(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,Gu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=vp[(s-o-1)%vp.length];this._blur(e,o-1,o,r,a)}t.autoClear=n}_blur(e,t,n,s,o){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",o),this._halfBlur(r,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,r,a){let c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new At(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(o)?Math.PI/(2*u):2*Math.PI/(2*qr-1),x=o/m,g=isFinite(o)?1+Math.floor(h*x):qr;g>qr&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qr}`);let p=[],b=0;for(let T=0;T<qr;++T){let C=T/x,y=Math.exp(-C*C/2);p.push(y),T===0?b+=y:T<g&&(b+=2*y)}for(let T=0;T<p.length;T++)p[T]=p[T]/b;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-n;let S=this._sizeLods[s],A=3*S*(s>_-ko?s-_+ko:0),v=4*(this._cubeSize-S);Oh(t,A,v,3*S,2*S),c.setRenderTarget(t),c.render(f,Gu)}};function H4(i){let e=[],t=[],n=[],s=i,o=i-ko+1+gp.length;for(let r=0;r<o;r++){let a=Math.pow(2,s);t.push(a);let c=1/a;r>i-ko?c=gp[r-i+ko-1]:r===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*u),_=new Float32Array(g*m*u),S=new Float32Array(p*m*u);for(let v=0;v<u;v++){let T=v%3*2/3-1,C=v>2?0:-1,y=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];b.set(y,x*m*v),_.set(d,g*m*v);let M=[v,v,v,v,v,v];S.set(M,p*m*v)}let A=new gt;A.setAttribute("position",new Rt(b,x)),A.setAttribute("uv",new Rt(_,g)),A.setAttribute("faceIndex",new Rt(S,p)),e.push(A),s>ko&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function _p(i,e,t){let n=new Ut(i,e,t);return n.texture.mapping=cl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function W4(i,e,t){let n=new Float32Array(qr),s=new z(0,1,0);return new ct({name:"SphericalGaussianBlur",defines:{n:qr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:td(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:nn,depthTest:!1,depthWrite:!1})}function yp(){return new ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:td(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:nn,depthTest:!1,depthWrite:!1})}function Mp(){return new ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:td(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:nn,depthTest:!1,depthWrite:!1})}function td(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function z4(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Oo||c===eh,h=c===Rr||c===Ir;if(l||h){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Wo(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new Wo(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",o),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){let c=a.target;c.removeEventListener("dispose",o);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function Y4(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function X4(i,e,t,n){let s={},o=new WeakMap;function r(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",r),delete s[d.id];let u=o.get(d);u&&(e.remove(u),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let u in d)e.update(d[u],i.ARRAY_BUFFER)}function l(f){let d=[],u=f.index,m=f.attributes.position,x=0;if(u!==null){let b=u.array;x=u.version;for(let _=0,S=b.length;_<S;_+=3){let A=b[_+0],v=b[_+1],T=b[_+2];d.push(A,v,v,T,T,A)}}else if(m!==void 0){let b=m.array;x=m.version;for(let _=0,S=b.length/3-1;_<S;_+=3){let A=_+0,v=_+1,T=_+2;d.push(A,v,v,T,T,A)}}else return;let g=new(Du(d)?Fa:Ba)(d,1);g.version=x;let p=o.get(f);p&&e.remove(p),o.set(f,g)}function h(f){let d=o.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return o.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Z4(i,e,t){let n;function s(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function c(d,u){i.drawElements(n,u,o,d*r),t.update(u,n,1)}function l(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,o,d*r,m),t.update(u,n,m))}function h(d,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,o,d,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];t.update(g,n,1)}function f(d,u,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/r,u[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,o,d,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=u[b]*x[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function K4(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(o/3);break;case i.LINES:t.lines+=a*(o/2);break;case i.LINE_STRIP:t.lines+=a*(o-1);break;case i.LINE_LOOP:t.lines+=a*o;break;case i.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function J4(i,e,t){let n=new WeakMap,s=new $e;function o(r,a,c){let l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let y=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;u===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let S=a.attributes.position.count*_,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let v=new Float32Array(S*A*4*f),T=new Ia(v,S,A,f);T.type=xn,T.needsUpdate=!0;let C=_*4;for(let M=0;M<f;M++){let E=g[M],U=p[M],I=b[M],G=S*A*4*M;for(let V=0;V<E.count;V++){let B=V*C;u===!0&&(s.fromBufferAttribute(E,V),v[G+B+0]=s.x,v[G+B+1]=s.y,v[G+B+2]=s.z,v[G+B+3]=0),m===!0&&(s.fromBufferAttribute(U,V),v[G+B+4]=s.x,v[G+B+5]=s.y,v[G+B+6]=s.z,v[G+B+7]=0),x===!0&&(s.fromBufferAttribute(I,V),v[G+B+8]=s.x,v[G+B+9]=s.y,v[G+B+10]=s.z,v[G+B+11]=I.itemSize===4?s.w:1)}}d={count:f,texture:T,size:new oe(S,A)},n.set(a,d),a.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let m=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function j4(i,e,t,n){let s=new WeakMap;function o(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function r(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:r}}var Vp=new En,Sp=new yr(1,1),Gp=new Ia,kp=new yc,Hp=new Ua,bp=[],Ap=[],Tp=new Float32Array(16),wp=new Float32Array(9),Cp=new Float32Array(4);function zo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,o=bp[s];if(o===void 0&&(o=new Float32Array(s),bp[s]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(o,a)}return o}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kh(i,e){let t=Ap[e];t===void 0&&(t=new Int32Array(e),Ap[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Q4(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $4(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function e5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function t5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function n5(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;Cp.set(n),i.uniformMatrix2fv(this.addr,!1,Cp),ln(t,n)}}function i5(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;wp.set(n),i.uniformMatrix3fv(this.addr,!1,wp),ln(t,n)}}function s5(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;Tp.set(n),i.uniformMatrix4fv(this.addr,!1,Tp),ln(t,n)}}function r5(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function o5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function a5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function l5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function c5(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function h5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function f5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function u5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function d5(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Sp.compareFunction=Fu,o=Sp):o=Vp,t.setTexture2D(e||o,s)}function p5(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||kp,s)}function m5(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Hp,s)}function g5(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Gp,s)}function x5(i){switch(i){case 5126:return Q4;case 35664:return $4;case 35665:return e5;case 35666:return t5;case 35674:return n5;case 35675:return i5;case 35676:return s5;case 5124:case 35670:return r5;case 35667:case 35671:return o5;case 35668:case 35672:return a5;case 35669:case 35673:return l5;case 5125:return c5;case 36294:return h5;case 36295:return f5;case 36296:return u5;case 35678:case 36198:case 36298:case 36306:case 35682:return d5;case 35679:case 36299:case 36307:return p5;case 35680:case 36300:case 36308:case 36293:return m5;case 36289:case 36303:case 36311:case 36292:return g5}}function v5(i,e){i.uniform1fv(this.addr,e)}function _5(i,e){let t=zo(e,this.size,2);i.uniform2fv(this.addr,t)}function y5(i,e){let t=zo(e,this.size,3);i.uniform3fv(this.addr,t)}function M5(i,e){let t=zo(e,this.size,4);i.uniform4fv(this.addr,t)}function S5(i,e){let t=zo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function b5(i,e){let t=zo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function A5(i,e){let t=zo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function T5(i,e){i.uniform1iv(this.addr,e)}function w5(i,e){i.uniform2iv(this.addr,e)}function C5(i,e){i.uniform3iv(this.addr,e)}function E5(i,e){i.uniform4iv(this.addr,e)}function R5(i,e){i.uniform1uiv(this.addr,e)}function I5(i,e){i.uniform2uiv(this.addr,e)}function B5(i,e){i.uniform3uiv(this.addr,e)}function F5(i,e){i.uniform4uiv(this.addr,e)}function P5(i,e,t){let n=this.cache,s=e.length,o=kh(t,s);an(n,o)||(i.uniform1iv(this.addr,o),ln(n,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||Vp,o[r])}function U5(i,e,t){let n=this.cache,s=e.length,o=kh(t,s);an(n,o)||(i.uniform1iv(this.addr,o),ln(n,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||kp,o[r])}function D5(i,e,t){let n=this.cache,s=e.length,o=kh(t,s);an(n,o)||(i.uniform1iv(this.addr,o),ln(n,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Hp,o[r])}function q5(i,e,t){let n=this.cache,s=e.length,o=kh(t,s);an(n,o)||(i.uniform1iv(this.addr,o),ln(n,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Gp,o[r])}function L5(i){switch(i){case 5126:return v5;case 35664:return _5;case 35665:return y5;case 35666:return M5;case 35674:return S5;case 35675:return b5;case 35676:return A5;case 5124:case 35670:return T5;case 35667:case 35671:return w5;case 35668:case 35672:return C5;case 35669:case 35673:return E5;case 5125:return R5;case 36294:return I5;case 36295:return B5;case 36296:return F5;case 35678:case 36198:case 36298:case 36306:case 35682:return P5;case 35679:case 36299:case 36307:return U5;case 35680:case 36300:case 36308:case 36293:return D5;case 36289:case 36303:case 36311:case 36292:return q5}}var Xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=x5(t.type)}},Zu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L5(t.type)}},Ku=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(e,t[a.id],n)}}},Yu=/(\w+)(\])?(\[|\.)?/g;function Ep(i,e){i.seq.push(e),i.map[e.id]=e}function N5(i,e,t){let n=i.name,s=n.length;for(Yu.lastIndex=0;;){let o=Yu.exec(n),r=Yu.lastIndex,a=o[1],c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Ep(t,l===void 0?new Xu(a,i,e):new Zu(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Ku(a),Ep(t,f)),t=f}}}var Ho=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);N5(o,r,this)}}setValue(e,t,n,s){let o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,r=t.length;o!==r;++o){let a=t[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,o=e.length;s!==o;++s){let r=e[s];r.id in t&&n.push(r)}return n}};function Rp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var O5=37297,V5=0;function G5(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){let a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}var Ip=new Je;function k5(i){at._getMatrix(Ip,at.workingColorSpace,i);let e=`mat3( ${Ip.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Ea:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),o=(i.getShaderInfoLog(e)||"").trim();if(n&&o==="")return"";let r=/ERROR: 0:(\d+)/.exec(o);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+G5(i.getShaderSource(e),a)}else return o}function H5(i,e){let t=k5(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function W5(i,e){let t;switch(e){case Zc:t="Linear";break;case Kc:t="Reinhard";break;case Jc:t="Cineon";break;case No:t="ACESFilmic";break;case Qc:t="AgX";break;case $c:t="Neutral";break;case jc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vh=new z;function z5(){at.getLuminanceCoefficients(Vh);let i=Vh.x.toFixed(4),e=Vh.y.toFixed(4),t=Vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y5(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gl).join(`
`)}function X5(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Z5(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let o=i.getActiveAttrib(e,s),r=o.name,a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function gl(i){return i!==""}function Fp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var K5=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ju(i){return i.replace(K5,j5)}var J5=new Map;function j5(i,e){let t=Qe[e];if(t===void 0){let n=J5.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ju(t)}var Q5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Up(i){return i.replace(Q5,$5)}function $5(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Dp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ex(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Mu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Oc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gi&&(e="SHADOWMAP_TYPE_VSM"),e}function tx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rr:case Ir:e="ENVMAP_TYPE_CUBE";break;case cl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function nx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ir:e="ENVMAP_MODE_REFRACTION";break}return e}function ix(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Au:e="ENVMAP_BLENDING_MULTIPLY";break;case K1:e="ENVMAP_BLENDING_MIX";break;case J1:e="ENVMAP_BLENDING_ADD";break}return e}function sx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function rx(i,e,t,n){let s=i.getContext(),o=t.defines,r=t.vertexShader,a=t.fragmentShader,c=ex(t),l=tx(t),h=nx(t),f=ix(t),d=sx(t),u=Y5(t),m=X5(o),x=s.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(gl).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(gl).join(`
`),p.length>0&&(p+=`
`)):(g=[Dp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gl).join(`
`),p=[Dp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ps?"#define TONE_MAPPING":"",t.toneMapping!==ps?Qe.tonemapping_pars_fragment:"",t.toneMapping!==ps?W5("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,H5("linearToOutputTexel",t.outputColorSpace),z5(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gl).join(`
`)),r=Ju(r),r=Fp(r,t),r=Pp(r,t),a=Ju(a),a=Fp(a,t),a=Pp(a,t),r=Up(r),a=Up(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=b+g+r,S=b+p+a,A=Rp(s,s.VERTEX_SHADER,_),v=Rp(s,s.FRAGMENT_SHADER,S);s.attachShader(x,A),s.attachShader(x,v),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(E){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",I=s.getShaderInfoLog(A)||"",G=s.getShaderInfoLog(v)||"",V=U.trim(),B=I.trim(),L=G.trim(),q=!0,w=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,v);else{let R=Bp(s,A,"vertex"),P=Bp(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+V+`
`+R+`
`+P)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(B===""||L==="")&&(w=!1);w&&(E.diagnostics={runnable:q,programLog:V,vertexShader:{log:B,prefix:g},fragmentShader:{log:L,prefix:p}})}s.deleteShader(A),s.deleteShader(v),C=new Ho(s,x),y=Z5(s,x)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,O5)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V5++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=v,this}var ox=0,ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qu(e),t.set(e,n)),n}},Qu=class{constructor(e){this.id=ox++,this.code=e,this.usedTimes=0}};function ax(i,e,t,n,s,o,r){let a=new Eo,c=new ju,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,M,E,U,I){let G=U.fog,V=I.geometry,B=y.isMeshStandardMaterial?U.environment:null,L=(y.isMeshStandardMaterial?t:e).get(y.envMap||B),q=L&&L.mapping===cl?L.image.height:null,w=m[y.type];y.precision!==null&&(u=s.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let R=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,P=R!==void 0?R.length:0,O=0;V.morphAttributes.position!==void 0&&(O=1),V.morphAttributes.normal!==void 0&&(O=2),V.morphAttributes.color!==void 0&&(O=3);let k,X,K,D;if(w){let lt=ki[w];k=lt.vertexShader,X=lt.fragmentShader}else k=y.vertexShader,X=y.fragmentShader,c.update(y),K=c.getVertexShaderID(y),D=c.getFragmentShaderID(y);let W=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),j=I.isInstancedMesh===!0,te=I.isBatchedMesh===!0,de=!!y.map,Ae=!!y.matcap,Y=!!L,fe=!!y.aoMap,ce=!!y.lightMap,ae=!!y.bumpMap,he=!!y.normalMap,Me=!!y.displacementMap,ge=!!y.emissiveMap,ye=!!y.metalnessMap,Oe=!!y.roughnessMap,ke=y.anisotropy>0,H=y.clearcoat>0,F=y.dispersion>0,Q=y.iridescence>0,se=y.sheen>0,le=y.transmission>0,ne=ke&&!!y.anisotropyMap,Ee=H&&!!y.clearcoatMap,pe=H&&!!y.clearcoatNormalMap,Te=H&&!!y.clearcoatRoughnessMap,Be=Q&&!!y.iridescenceMap,me=Q&&!!y.iridescenceThicknessMap,we=se&&!!y.sheenColorMap,Ge=se&&!!y.sheenRoughnessMap,Le=!!y.specularMap,be=!!y.specularColorMap,He=!!y.specularIntensityMap,J=le&&!!y.transmissionMap,xe=le&&!!y.thicknessMap,Se=!!y.gradientMap,Fe=!!y.alphaMap,ve=y.alphaTest>0,ue=!!y.alphaHash,qe=!!y.extensions,Ke=ps;y.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ke=i.toneMapping);let Mt={shaderID:w,shaderType:y.type,shaderName:y.name,vertexShader:k,fragmentShader:X,defines:y.defines,customVertexShaderID:K,customFragmentShaderID:D,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:te,batchingColor:te&&I._colorsTexture!==null,instancing:j,instancingColor:j&&I.instanceColor!==null,instancingMorph:j&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:wi,alphaToCoverage:!!y.alphaToCoverage,map:de,matcap:Ae,envMap:Y,envMapMode:Y&&L.mapping,envMapCubeUVHeight:q,aoMap:fe,lightMap:ce,bumpMap:ae,normalMap:he,displacementMap:d&&Me,emissiveMap:ge,normalMapObjectSpace:he&&y.normalMapType===tp,normalMapTangentSpace:he&&y.normalMapType===Lh,metalnessMap:ye,roughnessMap:Oe,anisotropy:ke,anisotropyMap:ne,clearcoat:H,clearcoatMap:Ee,clearcoatNormalMap:pe,clearcoatRoughnessMap:Te,dispersion:F,iridescence:Q,iridescenceMap:Be,iridescenceThicknessMap:me,sheen:se,sheenColorMap:we,sheenRoughnessMap:Ge,specularMap:Le,specularColorMap:be,specularIntensityMap:He,transmission:le,transmissionMap:J,thicknessMap:xe,gradientMap:Se,opaque:y.transparent===!1&&y.blending===gr&&y.alphaToCoverage===!1,alphaMap:Fe,alphaTest:ve,alphaHash:ue,combine:y.combine,mapUv:de&&x(y.map.channel),aoMapUv:fe&&x(y.aoMap.channel),lightMapUv:ce&&x(y.lightMap.channel),bumpMapUv:ae&&x(y.bumpMap.channel),normalMapUv:he&&x(y.normalMap.channel),displacementMapUv:Me&&x(y.displacementMap.channel),emissiveMapUv:ge&&x(y.emissiveMap.channel),metalnessMapUv:ye&&x(y.metalnessMap.channel),roughnessMapUv:Oe&&x(y.roughnessMap.channel),anisotropyMapUv:ne&&x(y.anisotropyMap.channel),clearcoatMapUv:Ee&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:pe&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:me&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:we&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&x(y.sheenRoughnessMap.channel),specularMapUv:Le&&x(y.specularMap.channel),specularColorMapUv:be&&x(y.specularColorMap.channel),specularIntensityMapUv:He&&x(y.specularIntensityMap.channel),transmissionMapUv:J&&x(y.transmissionMap.channel),thicknessMapUv:xe&&x(y.thicknessMap.channel),alphaMapUv:Fe&&x(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(he||ke),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!V.attributes.uv&&(de||Fe),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Z,skinning:I.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:O,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:de&&y.map.isVideoTexture===!0&&at.getTransfer(y.map.colorSpace)===mt,decodeVideoTextureEmissive:ge&&y.emissiveMap.isVideoTexture===!0&&at.getTransfer(y.emissiveMap.colorSpace)===mt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===It,flipSided:y.side===yn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:qe&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&y.extensions.multiDraw===!0||te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Mt.vertexUv1s=l.has(1),Mt.vertexUv2s=l.has(2),Mt.vertexUv3s=l.has(3),l.clear(),Mt}function p(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let E in y.defines)M.push(E),M.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(b(M,y),_(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function b(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function _(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function S(y){let M=m[y.type],E;if(M){let U=ki[M];E=Ln.clone(U.uniforms)}else E=y.uniforms;return E}function A(y,M){let E;for(let U=0,I=h.length;U<I;U++){let G=h[U];if(G.cacheKey===M){E=G,++E.usedTimes;break}}return E===void 0&&(E=new rx(i,M,y,o),h.push(E)),E}function v(y){if(--y.usedTimes===0){let M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function T(y){c.remove(y)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:S,acquireProgram:A,releaseProgram:v,releaseShaderCache:T,programs:h,dispose:C}}function lx(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function cx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function qp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lp(){let i=[],e=0,t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function r(f,d,u,m,x,g){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},i[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=x,p.group=g),e++,p}function a(f,d,u,m,x,g){let p=r(f,d,u,m,x,g);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):t.push(p)}function c(f,d,u,m,x,g){let p=r(f,d,u,m,x,g);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):t.unshift(p)}function l(f,d){t.length>1&&t.sort(f||cx),n.length>1&&n.sort(d||qp),s.length>1&&s.sort(d||qp)}function h(){for(let f=e,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function hx(){let i=new WeakMap;function e(n,s){let o=i.get(n),r;return o===void 0?(r=new Lp,i.set(n,[r])):s>=o.length?(r=new Lp,o.push(r)):r=o[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function fx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Ie};break;case"SpotLight":t={position:new z,direction:new z,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function ux(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var dx=0;function px(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mx(i){let e=new fx,t=ux(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,o=new De,r=new De;function a(l){let h=0,f=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let u=0,m=0,x=0,g=0,p=0,b=0,_=0,S=0,A=0,v=0,T=0;l.sort(px);for(let y=0,M=l.length;y<M;y++){let E=l[y],U=E.color,I=E.intensity,G=E.distance,V=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=U.r*I,f+=U.g*I,d+=U.b*I;else if(E.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(E.sh.coefficients[B],I);T++}else if(E.isDirectionalLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let L=E.shadow,q=t.get(E);q.shadowIntensity=L.intensity,q.shadowBias=L.bias,q.shadowNormalBias=L.normalBias,q.shadowRadius=L.radius,q.shadowMapSize=L.mapSize,n.directionalShadow[u]=q,n.directionalShadowMap[u]=V,n.directionalShadowMatrix[u]=E.shadow.matrix,b++}n.directional[u]=B,u++}else if(E.isSpotLight){let B=e.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(U).multiplyScalar(I),B.distance=G,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[x]=B;let L=E.shadow;if(E.map&&(n.spotLightMap[A]=E.map,A++,L.updateMatrices(E),E.castShadow&&v++),n.spotLightMatrix[x]=L.matrix,E.castShadow){let q=t.get(E);q.shadowIntensity=L.intensity,q.shadowBias=L.bias,q.shadowNormalBias=L.normalBias,q.shadowRadius=L.radius,q.shadowMapSize=L.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=V,S++}x++}else if(E.isRectAreaLight){let B=e.get(E);B.color.copy(U).multiplyScalar(I),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=B,g++}else if(E.isPointLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){let L=E.shadow,q=t.get(E);q.shadowIntensity=L.intensity,q.shadowBias=L.bias,q.shadowNormalBias=L.normalBias,q.shadowRadius=L.radius,q.shadowMapSize=L.mapSize,q.shadowCameraNear=L.camera.near,q.shadowCameraFar=L.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=E.shadow.matrix,_++}n.point[m]=B,m++}else if(E.isHemisphereLight){let B=e.get(E);B.skyColor.copy(E.color).multiplyScalar(I),B.groundColor.copy(E.groundColor).multiplyScalar(I),n.hemi[p]=B,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==u||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==b||C.numPointShadows!==_||C.numSpotShadows!==S||C.numSpotMaps!==A||C.numLightProbes!==T)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=S+A-v,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=T,C.directionalLength=u,C.pointLength=m,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=b,C.numPointShadows=_,C.numSpotShadows=S,C.numSpotMaps=A,C.numLightProbes=T,n.version=dx++)}function c(l,h){let f=0,d=0,u=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let _=l[p];if(_.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(_.isSpotLight){let S=n.spot[u];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),u++}else if(_.isRectAreaLight){let S=n.rectArea[m];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),r.identity(),o.copy(_.matrixWorld),o.premultiply(g),r.extractRotation(o),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),m++}else if(_.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Np(i){let e=new mx(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function o(h){t.push(h)}function r(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function gx(i){let e=new WeakMap;function t(s,o=0){let r=e.get(s),a;return r===void 0?(a=new Np(i),e.set(s,[a])):o>=r.length?(a=new Np(i),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function _x(i,e,t){let n=new Os,s=new oe,o=new oe,r=new $e,a=new wc({depthPacking:ep}),c=new Cc,l={},h=t.maxTextureSize,f={[Ti]:yn,[yn]:Ti,[It]:It},d=new ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:xx,fragmentShader:vx}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new gt;m.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new At(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mu;let p=this.type;this.render=function(v,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;let y=i.getRenderTarget(),M=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),U=i.state;U.setBlending(nn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=p!==Gi&&this.type===Gi,G=p===Gi&&this.type!==Gi;for(let V=0,B=v.length;V<B;V++){let L=v[V],q=L.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let w=q.getFrameExtents();if(s.multiply(w),o.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/w.x),s.x=o.x*w.x,q.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/w.y),s.y=o.y*w.y,q.mapSize.y=o.y)),q.map===null||I===!0||G===!0){let P=this.type!==Gi?{minFilter:tn,magFilter:tn}:{};q.map!==null&&q.map.dispose(),q.map=new Ut(s.x,s.y,P),q.map.texture.name=L.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let R=q.getViewportCount();for(let P=0;P<R;P++){let O=q.getViewport(P);r.set(o.x*O.x,o.y*O.y,o.x*O.z,o.y*O.w),U.viewport(r),q.updateMatrices(L,P),n=q.getFrustum(),S(T,C,q.camera,L,this.type)}q.isPointLightShadow!==!0&&this.type===Gi&&b(q,C),q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(y,M,E)};function b(v,T){let C=e.update(x);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,u.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Ut(s.x,s.y)),d.uniforms.shadow_pass.value=v.map.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(T,null,C,d,x,null),u.uniforms.shadow_pass.value=v.mapPass.texture,u.uniforms.resolution.value=v.mapSize,u.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(T,null,C,u,x,null)}function _(v,T,C,y){let M=null,E=C.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(E!==void 0)M=E;else if(M=C.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let U=M.uuid,I=T.uuid,G=l[U];G===void 0&&(G={},l[U]=G);let V=G[I];V===void 0&&(V=M.clone(),G[I]=V,T.addEventListener("dispose",A)),M=V}if(M.visible=T.visible,M.wireframe=T.wireframe,y===Gi?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:f[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let U=i.properties.get(M);U.light=C}return M}function S(v,T,C,y,M){if(v.visible===!1)return;if(v.layers.test(T.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&M===Gi)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,v.matrixWorld);let I=e.update(v),G=v.material;if(Array.isArray(G)){let V=I.groups;for(let B=0,L=V.length;B<L;B++){let q=V[B],w=G[q.materialIndex];if(w&&w.visible){let R=_(v,w,y,M);v.onBeforeShadow(i,v,T,C,I,R,q),i.renderBufferDirect(C,null,I,R,v,q),v.onAfterShadow(i,v,T,C,I,R,q)}}}else if(G.visible){let V=_(v,G,y,M);v.onBeforeShadow(i,v,T,C,I,V,null),i.renderBufferDirect(C,null,I,V,v,null),v.onAfterShadow(i,v,T,C,I,V,null)}}let U=v.children;for(let I=0,G=U.length;I<G;I++)S(U[I],T,C,y,M)}function A(v){v.target.removeEventListener("dispose",A);for(let C in l){let y=l[C],M=v.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var yx={[Gc]:kc,[Hc]:Yc,[Wc]:Xc,[xr]:zc,[kc]:Gc,[Yc]:Hc,[Xc]:Wc,[zc]:xr};function Mx(i,e){function t(){let J=!1,xe=new $e,Se=null,Fe=new $e(0,0,0,0);return{setMask:function(ve){Se!==ve&&!J&&(i.colorMask(ve,ve,ve,ve),Se=ve)},setLocked:function(ve){J=ve},setClear:function(ve,ue,qe,Ke,Mt){Mt===!0&&(ve*=Ke,ue*=Ke,qe*=Ke),xe.set(ve,ue,qe,Ke),Fe.equals(xe)===!1&&(i.clearColor(ve,ue,qe,Ke),Fe.copy(xe))},reset:function(){J=!1,Se=null,Fe.set(-1,0,0,0)}}}function n(){let J=!1,xe=!1,Se=null,Fe=null,ve=null;return{setReversed:function(ue){if(xe!==ue){let qe=e.get("EXT_clip_control");ue?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),xe=ue;let Ke=ve;ve=null,this.setClear(Ke)}},getReversed:function(){return xe},setTest:function(ue){ue?W(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(ue){Se!==ue&&!J&&(i.depthMask(ue),Se=ue)},setFunc:function(ue){if(xe&&(ue=yx[ue]),Fe!==ue){switch(ue){case Gc:i.depthFunc(i.NEVER);break;case kc:i.depthFunc(i.ALWAYS);break;case Hc:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case Wc:i.depthFunc(i.EQUAL);break;case zc:i.depthFunc(i.GEQUAL);break;case Yc:i.depthFunc(i.GREATER);break;case Xc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=ue}},setLocked:function(ue){J=ue},setClear:function(ue){ve!==ue&&(xe&&(ue=1-ue),i.clearDepth(ue),ve=ue)},reset:function(){J=!1,Se=null,Fe=null,ve=null,xe=!1}}}function s(){let J=!1,xe=null,Se=null,Fe=null,ve=null,ue=null,qe=null,Ke=null,Mt=null;return{setTest:function(lt){J||(lt?W(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(lt){xe!==lt&&!J&&(i.stencilMask(lt),xe=lt)},setFunc:function(lt,Xn,On){(Se!==lt||Fe!==Xn||ve!==On)&&(i.stencilFunc(lt,Xn,On),Se=lt,Fe=Xn,ve=On)},setOp:function(lt,Xn,On){(ue!==lt||qe!==Xn||Ke!==On)&&(i.stencilOp(lt,Xn,On),ue=lt,qe=Xn,Ke=On)},setLocked:function(lt){J=lt},setClear:function(lt){Mt!==lt&&(i.clearStencil(lt),Mt=lt)},reset:function(){J=!1,xe=null,Se=null,Fe=null,ve=null,ue=null,qe=null,Ke=null,Mt=null}}}let o=new t,r=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,u=[],m=null,x=!1,g=null,p=null,b=null,_=null,S=null,A=null,v=null,T=new Ie(0,0,0),C=0,y=!1,M=null,E=null,U=null,I=null,G=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,L=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=L>=1):q.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=L>=2);let w=null,R={},P=i.getParameter(i.SCISSOR_BOX),O=i.getParameter(i.VIEWPORT),k=new $e().fromArray(P),X=new $e().fromArray(O);function K(J,xe,Se,Fe){let ve=new Uint8Array(4),ue=i.createTexture();i.bindTexture(J,ue),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<Se;qe++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(xe+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return ue}let D={};D[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),D[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),D[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),W(i.DEPTH_TEST),r.setFunc(xr),ae(!1),he(yu),W(i.CULL_FACE),fe(nn);function W(J){h[J]!==!0&&(i.enable(J),h[J]=!0)}function Z(J){h[J]!==!1&&(i.disable(J),h[J]=!1)}function j(J,xe){return f[J]!==xe?(i.bindFramebuffer(J,xe),f[J]=xe,J===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=xe),J===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function te(J,xe){let Se=u,Fe=!1;if(J){Se=d.get(xe),Se===void 0&&(Se=[],d.set(xe,Se));let ve=J.textures;if(Se.length!==ve.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,qe=ve.length;ue<qe;ue++)Se[ue]=i.COLOR_ATTACHMENT0+ue;Se.length=ve.length,Fe=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(Se)}function de(J){return m!==J?(i.useProgram(J),m=J,!0):!1}let Ae={[$n]:i.FUNC_ADD,[D1]:i.FUNC_SUBTRACT,[q1]:i.FUNC_REVERSE_SUBTRACT};Ae[L1]=i.MIN,Ae[N1]=i.MAX;let Y={[Cr]:i.ZERO,[O1]:i.ONE,[V1]:i.SRC_COLOR,[pc]:i.SRC_ALPHA,[W1]:i.SRC_ALPHA_SATURATE,[ll]:i.DST_COLOR,[al]:i.DST_ALPHA,[G1]:i.ONE_MINUS_SRC_COLOR,[mc]:i.ONE_MINUS_SRC_ALPHA,[H1]:i.ONE_MINUS_DST_COLOR,[k1]:i.ONE_MINUS_DST_ALPHA,[z1]:i.CONSTANT_COLOR,[Y1]:i.ONE_MINUS_CONSTANT_COLOR,[X1]:i.CONSTANT_ALPHA,[Z1]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(J,xe,Se,Fe,ve,ue,qe,Ke,Mt,lt){if(J===nn){x===!0&&(Z(i.BLEND),x=!1);return}if(x===!1&&(W(i.BLEND),x=!0),J!==Vc){if(J!==g||lt!==y){if((p!==$n||S!==$n)&&(i.blendEquation(i.FUNC_ADD),p=$n,S=$n),lt)switch(J){case gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ol:i.blendFunc(i.ONE,i.ONE);break;case Su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ol:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Su:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}b=null,_=null,A=null,v=null,T.set(0,0,0),C=0,g=J,y=lt}return}ve=ve||xe,ue=ue||Se,qe=qe||Fe,(xe!==p||ve!==S)&&(i.blendEquationSeparate(Ae[xe],Ae[ve]),p=xe,S=ve),(Se!==b||Fe!==_||ue!==A||qe!==v)&&(i.blendFuncSeparate(Y[Se],Y[Fe],Y[ue],Y[qe]),b=Se,_=Fe,A=ue,v=qe),(Ke.equals(T)===!1||Mt!==C)&&(i.blendColor(Ke.r,Ke.g,Ke.b,Mt),T.copy(Ke),C=Mt),g=J,y=!1}function ce(J,xe){J.side===It?Z(i.CULL_FACE):W(i.CULL_FACE);let Se=J.side===yn;xe&&(Se=!Se),ae(Se),J.blending===gr&&J.transparent===!1?fe(nn):fe(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),r.setFunc(J.depthFunc),r.setTest(J.depthTest),r.setMask(J.depthWrite),o.setMask(J.colorWrite);let Fe=J.stencilWrite;a.setTest(Fe),Fe&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),ge(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(J){M!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),M=J)}function he(J){J!==P1?(W(i.CULL_FACE),J!==E&&(J===yu?i.cullFace(i.BACK):J===U1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),E=J}function Me(J){J!==U&&(B&&i.lineWidth(J),U=J)}function ge(J,xe,Se){J?(W(i.POLYGON_OFFSET_FILL),(I!==xe||G!==Se)&&(i.polygonOffset(xe,Se),I=xe,G=Se)):Z(i.POLYGON_OFFSET_FILL)}function ye(J){J?W(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function Oe(J){J===void 0&&(J=i.TEXTURE0+V-1),w!==J&&(i.activeTexture(J),w=J)}function ke(J,xe,Se){Se===void 0&&(w===null?Se=i.TEXTURE0+V-1:Se=w);let Fe=R[Se];Fe===void 0&&(Fe={type:void 0,texture:void 0},R[Se]=Fe),(Fe.type!==J||Fe.texture!==xe)&&(w!==Se&&(i.activeTexture(Se),w=Se),i.bindTexture(J,xe||D[J]),Fe.type=J,Fe.texture=xe)}function H(){let J=R[w];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function F(){try{i.compressedTexImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Q(){try{i.compressedTexImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function se(){try{i.texSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function le(){try{i.texSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function pe(){try{i.texStorage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Te(){try{i.texStorage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Be(){try{i.texImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function me(){try{i.texImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function we(J){k.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),k.copy(J))}function Ge(J){X.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),X.copy(J))}function Le(J,xe){let Se=l.get(xe);Se===void 0&&(Se=new WeakMap,l.set(xe,Se));let Fe=Se.get(J);Fe===void 0&&(Fe=i.getUniformBlockIndex(xe,J.name),Se.set(J,Fe))}function be(J,xe){let Fe=l.get(xe).get(J);c.get(xe)!==Fe&&(i.uniformBlockBinding(xe,Fe,J.__bindingPointIndex),c.set(xe,Fe))}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},w=null,R={},f={},d=new WeakMap,u=[],m=null,x=!1,g=null,p=null,b=null,_=null,S=null,A=null,v=null,T=new Ie(0,0,0),C=0,y=!1,M=null,E=null,U=null,I=null,G=null,k.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:W,disable:Z,bindFramebuffer:j,drawBuffers:te,useProgram:de,setBlending:fe,setMaterial:ce,setFlipSided:ae,setCullFace:he,setLineWidth:Me,setPolygonOffset:ge,setScissorTest:ye,activeTexture:Oe,bindTexture:ke,unbindTexture:H,compressedTexImage2D:F,compressedTexImage3D:Q,texImage2D:Be,texImage3D:me,updateUBOMapping:Le,uniformBlockBinding:be,texStorage2D:pe,texStorage3D:Te,texSubImage2D:se,texSubImage3D:le,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ee,scissor:we,viewport:Ge,reset:He}}function Sx(i,e,t,n,s,o,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new oe,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(H,F){return u?new OffscreenCanvas(H,F):To("canvas")}function x(H,F,Q){let se=1,le=ke(H);if((le.width>Q||le.height>Q)&&(se=Q/Math.max(le.width,le.height)),se<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let ne=Math.floor(se*le.width),Ee=Math.floor(se*le.height);f===void 0&&(f=m(ne,Ee));let pe=F?m(ne,Ee):f;return pe.width=ne,pe.height=Ee,pe.getContext("2d").drawImage(H,0,0,ne,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ne+"x"+Ee+")."),pe}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),H;return H}function g(H){return H.generateMipmaps}function p(H){i.generateMipmap(H)}function b(H){return H.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?i.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(H,F,Q,se,le=!1){if(H!==null){if(i[H]!==void 0)return i[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let ne=F;if(F===i.RED&&(Q===i.FLOAT&&(ne=i.R32F),Q===i.HALF_FLOAT&&(ne=i.R16F),Q===i.UNSIGNED_BYTE&&(ne=i.R8)),F===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ne=i.R8UI),Q===i.UNSIGNED_SHORT&&(ne=i.R16UI),Q===i.UNSIGNED_INT&&(ne=i.R32UI),Q===i.BYTE&&(ne=i.R8I),Q===i.SHORT&&(ne=i.R16I),Q===i.INT&&(ne=i.R32I)),F===i.RG&&(Q===i.FLOAT&&(ne=i.RG32F),Q===i.HALF_FLOAT&&(ne=i.RG16F),Q===i.UNSIGNED_BYTE&&(ne=i.RG8)),F===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ne=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ne=i.RG16UI),Q===i.UNSIGNED_INT&&(ne=i.RG32UI),Q===i.BYTE&&(ne=i.RG8I),Q===i.SHORT&&(ne=i.RG16I),Q===i.INT&&(ne=i.RG32I)),F===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),Q===i.UNSIGNED_INT&&(ne=i.RGB32UI),Q===i.BYTE&&(ne=i.RGB8I),Q===i.SHORT&&(ne=i.RGB16I),Q===i.INT&&(ne=i.RGB32I)),F===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),Q===i.UNSIGNED_INT&&(ne=i.RGBA32UI),Q===i.BYTE&&(ne=i.RGBA8I),Q===i.SHORT&&(ne=i.RGBA16I),Q===i.INT&&(ne=i.RGBA32I)),F===i.RGB&&(Q===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),F===i.RGBA){let Ee=le?Ea:at.getTransfer(se);Q===i.FLOAT&&(ne=i.RGBA32F),Q===i.HALF_FLOAT&&(ne=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ne=Ee===mt?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function S(H,F){let Q;return H?F===null||F===zs||F===Ys?Q=i.DEPTH24_STENCIL8:F===xn?Q=i.DEPTH32F_STENCIL8:F===Vo&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):F===null||F===zs||F===Ys?Q=i.DEPTH_COMPONENT24:F===xn?Q=i.DEPTH_COMPONENT32F:F===Vo&&(Q=i.DEPTH_COMPONENT16),Q}function A(H,F){return g(H)===!0||H.isFramebufferTexture&&H.minFilter!==tn&&H.minFilter!==bt?Math.log2(Math.max(F.width,F.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?F.mipmaps.length:1}function v(H){let F=H.target;F.removeEventListener("dispose",v),C(F),F.isVideoTexture&&h.delete(F)}function T(H){let F=H.target;F.removeEventListener("dispose",T),M(F)}function C(H){let F=n.get(H);if(F.__webglInit===void 0)return;let Q=H.source,se=d.get(Q);if(se){let le=se[F.__cacheKey];le.usedTimes--,le.usedTimes===0&&y(H),Object.keys(se).length===0&&d.delete(Q)}n.remove(H)}function y(H){let F=n.get(H);i.deleteTexture(F.__webglTexture);let Q=H.source,se=d.get(Q);delete se[F.__cacheKey],r.memory.textures--}function M(H){let F=n.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),n.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(F.__webglFramebuffer[se]))for(let le=0;le<F.__webglFramebuffer[se].length;le++)i.deleteFramebuffer(F.__webglFramebuffer[se][le]);else i.deleteFramebuffer(F.__webglFramebuffer[se]);F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer[se])}else{if(Array.isArray(F.__webglFramebuffer))for(let se=0;se<F.__webglFramebuffer.length;se++)i.deleteFramebuffer(F.__webglFramebuffer[se]);else i.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&i.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let se=0;se<F.__webglColorRenderbuffer.length;se++)F.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(F.__webglColorRenderbuffer[se]);F.__webglDepthRenderbuffer&&i.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let Q=H.textures;for(let se=0,le=Q.length;se<le;se++){let ne=n.get(Q[se]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),r.memory.textures--),n.remove(Q[se])}n.remove(H)}let E=0;function U(){E=0}function I(){let H=E;return H>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+s.maxTextures),E+=1,H}function G(H){let F=[];return F.push(H.wrapS),F.push(H.wrapT),F.push(H.wrapR||0),F.push(H.magFilter),F.push(H.minFilter),F.push(H.anisotropy),F.push(H.internalFormat),F.push(H.format),F.push(H.type),F.push(H.generateMipmaps),F.push(H.premultiplyAlpha),F.push(H.flipY),F.push(H.unpackAlignment),F.push(H.colorSpace),F.join()}function V(H,F){let Q=n.get(H);if(H.isVideoTexture&&ye(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&Q.__version!==H.version){let se=H.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(Q,H,F);return}}else H.isExternalTexture&&(Q.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+F)}function B(H,F){let Q=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&Q.__version!==H.version){D(Q,H,F);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+F)}function L(H,F){let Q=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&Q.__version!==H.version){D(Q,H,F);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+F)}function q(H,F){let Q=n.get(H);if(H.version>0&&Q.__version!==H.version){W(Q,H,F);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+F)}let w={[gn]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[gc]:i.MIRRORED_REPEAT},R={[tn]:i.NEAREST,[Q1]:i.NEAREST_MIPMAP_NEAREST,[hl]:i.NEAREST_MIPMAP_LINEAR,[bt]:i.LINEAR,[th]:i.LINEAR_MIPMAP_NEAREST,[rn]:i.LINEAR_MIPMAP_LINEAR},P={[np]:i.NEVER,[lp]:i.ALWAYS,[ip]:i.LESS,[Fu]:i.LEQUAL,[sp]:i.EQUAL,[ap]:i.GEQUAL,[rp]:i.GREATER,[op]:i.NOTEQUAL};function O(H,F){if(F.type===xn&&e.has("OES_texture_float_linear")===!1&&(F.magFilter===bt||F.magFilter===th||F.magFilter===hl||F.magFilter===rn||F.minFilter===bt||F.minFilter===th||F.minFilter===hl||F.minFilter===rn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(H,i.TEXTURE_WRAP_S,w[F.wrapS]),i.texParameteri(H,i.TEXTURE_WRAP_T,w[F.wrapT]),(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)&&i.texParameteri(H,i.TEXTURE_WRAP_R,w[F.wrapR]),i.texParameteri(H,i.TEXTURE_MAG_FILTER,R[F.magFilter]),i.texParameteri(H,i.TEXTURE_MIN_FILTER,R[F.minFilter]),F.compareFunction&&(i.texParameteri(H,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(H,i.TEXTURE_COMPARE_FUNC,P[F.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(F.magFilter===tn||F.minFilter!==hl&&F.minFilter!==rn||F.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(F.anisotropy>1||n.get(F).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(H,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(F.anisotropy,s.getMaxAnisotropy())),n.get(F).__currentAnisotropy=F.anisotropy}}}function k(H,F){let Q=!1;H.__webglInit===void 0&&(H.__webglInit=!0,F.addEventListener("dispose",v));let se=F.source,le=d.get(se);le===void 0&&(le={},d.set(se,le));let ne=G(F);if(ne!==H.__cacheKey){le[ne]===void 0&&(le[ne]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,Q=!0),le[ne].usedTimes++;let Ee=le[H.__cacheKey];Ee!==void 0&&(le[H.__cacheKey].usedTimes--,Ee.usedTimes===0&&y(F)),H.__cacheKey=ne,H.__webglTexture=le[ne].texture}return Q}function X(H,F,Q){return Math.floor(Math.floor(H/Q)/F)}function K(H,F,Q,se){let ne=H.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,F.width,F.height,Q,se,F.data);else{ne.sort((me,we)=>me.start-we.start);let Ee=0;for(let me=1;me<ne.length;me++){let we=ne[Ee],Ge=ne[me],Le=we.start+we.count,be=X(Ge.start,F.width,4),He=X(we.start,F.width,4);Ge.start<=Le+1&&be===He&&X(Ge.start+Ge.count-1,F.width,4)===be?we.count=Math.max(we.count,Ge.start+Ge.count-we.start):(++Ee,ne[Ee]=Ge)}ne.length=Ee+1;let pe=i.getParameter(i.UNPACK_ROW_LENGTH),Te=i.getParameter(i.UNPACK_SKIP_PIXELS),Be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,F.width);for(let me=0,we=ne.length;me<we;me++){let Ge=ne[me],Le=Math.floor(Ge.start/4),be=Math.ceil(Ge.count/4),He=Le%F.width,J=Math.floor(Le/F.width),xe=be,Se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,He),i.pixelStorei(i.UNPACK_SKIP_ROWS,J),t.texSubImage2D(i.TEXTURE_2D,0,He,J,xe,Se,Q,se,F.data)}H.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,Be)}}function D(H,F,Q){let se=i.TEXTURE_2D;(F.isDataArrayTexture||F.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),F.isData3DTexture&&(se=i.TEXTURE_3D);let le=k(H,F),ne=F.source;t.bindTexture(se,H.__webglTexture,i.TEXTURE0+Q);let Ee=n.get(ne);if(ne.version!==Ee.__version||le===!0){t.activeTexture(i.TEXTURE0+Q);let pe=at.getPrimaries(at.workingColorSpace),Te=F.colorSpace===ms?null:at.getPrimaries(F.colorSpace),Be=F.colorSpace===ms||pe===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let me=x(F.image,!1,s.maxTextureSize);me=Oe(F,me);let we=o.convert(F.format,F.colorSpace),Ge=o.convert(F.type),Le=_(F.internalFormat,we,Ge,F.colorSpace,F.isVideoTexture);O(se,F);let be,He=F.mipmaps,J=F.isVideoTexture!==!0,xe=Ee.__version===void 0||le===!0,Se=ne.dataReady,Fe=A(F,me);if(F.isDepthTexture)Le=S(F.format===Xs,F.type),xe&&(J?t.texStorage2D(i.TEXTURE_2D,1,Le,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,Le,me.width,me.height,0,we,Ge,null));else if(F.isDataTexture)if(He.length>0){J&&xe&&t.texStorage2D(i.TEXTURE_2D,Fe,Le,He[0].width,He[0].height);for(let ve=0,ue=He.length;ve<ue;ve++)be=He[ve],J?Se&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,be.width,be.height,we,Ge,be.data):t.texImage2D(i.TEXTURE_2D,ve,Le,be.width,be.height,0,we,Ge,be.data);F.generateMipmaps=!1}else J?(xe&&t.texStorage2D(i.TEXTURE_2D,Fe,Le,me.width,me.height),Se&&K(F,me,we,Ge)):t.texImage2D(i.TEXTURE_2D,0,Le,me.width,me.height,0,we,Ge,me.data);else if(F.isCompressedTexture)if(F.isCompressedArrayTexture){J&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,Le,He[0].width,He[0].height,me.depth);for(let ve=0,ue=He.length;ve<ue;ve++)if(be=He[ve],F.format!==on)if(we!==null)if(J){if(Se)if(F.layerUpdates.size>0){let qe=Vu(be.width,be.height,F.format,F.type);for(let Ke of F.layerUpdates){let Mt=be.data.subarray(Ke*qe/be.data.BYTES_PER_ELEMENT,(Ke+1)*qe/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,Ke,be.width,be.height,1,we,Mt)}F.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,be.width,be.height,me.depth,we,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,Le,be.width,be.height,me.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,be.width,be.height,me.depth,we,Ge,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,Le,be.width,be.height,me.depth,0,we,Ge,be.data)}else{J&&xe&&t.texStorage2D(i.TEXTURE_2D,Fe,Le,He[0].width,He[0].height);for(let ve=0,ue=He.length;ve<ue;ve++)be=He[ve],F.format!==on?we!==null?J?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,be.width,be.height,we,be.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,Le,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?Se&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,be.width,be.height,we,Ge,be.data):t.texImage2D(i.TEXTURE_2D,ve,Le,be.width,be.height,0,we,Ge,be.data)}else if(F.isDataArrayTexture)if(J){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,Le,me.width,me.height,me.depth),Se)if(F.layerUpdates.size>0){let ve=Vu(me.width,me.height,F.format,F.type);for(let ue of F.layerUpdates){let qe=me.data.subarray(ue*ve/me.data.BYTES_PER_ELEMENT,(ue+1)*ve/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,me.width,me.height,1,we,Ge,qe)}F.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,we,Ge,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Le,me.width,me.height,me.depth,0,we,Ge,me.data);else if(F.isData3DTexture)J?(xe&&t.texStorage3D(i.TEXTURE_3D,Fe,Le,me.width,me.height,me.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,we,Ge,me.data)):t.texImage3D(i.TEXTURE_3D,0,Le,me.width,me.height,me.depth,0,we,Ge,me.data);else if(F.isFramebufferTexture){if(xe)if(J)t.texStorage2D(i.TEXTURE_2D,Fe,Le,me.width,me.height);else{let ve=me.width,ue=me.height;for(let qe=0;qe<Fe;qe++)t.texImage2D(i.TEXTURE_2D,qe,Le,ve,ue,0,we,Ge,null),ve>>=1,ue>>=1}}else if(He.length>0){if(J&&xe){let ve=ke(He[0]);t.texStorage2D(i.TEXTURE_2D,Fe,Le,ve.width,ve.height)}for(let ve=0,ue=He.length;ve<ue;ve++)be=He[ve],J?Se&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,we,Ge,be):t.texImage2D(i.TEXTURE_2D,ve,Le,we,Ge,be);F.generateMipmaps=!1}else if(J){if(xe){let ve=ke(me);t.texStorage2D(i.TEXTURE_2D,Fe,Le,ve.width,ve.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Ge,me)}else t.texImage2D(i.TEXTURE_2D,0,Le,we,Ge,me);g(F)&&p(se),Ee.__version=ne.version,F.onUpdate&&F.onUpdate(F)}H.__version=F.version}function W(H,F,Q){if(F.image.length!==6)return;let se=k(H,F),le=F.source;t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+Q);let ne=n.get(le);if(le.version!==ne.__version||se===!0){t.activeTexture(i.TEXTURE0+Q);let Ee=at.getPrimaries(at.workingColorSpace),pe=F.colorSpace===ms?null:at.getPrimaries(F.colorSpace),Te=F.colorSpace===ms||Ee===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Be=F.isCompressedTexture||F.image[0].isCompressedTexture,me=F.image[0]&&F.image[0].isDataTexture,we=[];for(let ue=0;ue<6;ue++)!Be&&!me?we[ue]=x(F.image[ue],!0,s.maxCubemapSize):we[ue]=me?F.image[ue].image:F.image[ue],we[ue]=Oe(F,we[ue]);let Ge=we[0],Le=o.convert(F.format,F.colorSpace),be=o.convert(F.type),He=_(F.internalFormat,Le,be,F.colorSpace),J=F.isVideoTexture!==!0,xe=ne.__version===void 0||se===!0,Se=le.dataReady,Fe=A(F,Ge);O(i.TEXTURE_CUBE_MAP,F);let ve;if(Be){J&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,He,Ge.width,Ge.height);for(let ue=0;ue<6;ue++){ve=we[ue].mipmaps;for(let qe=0;qe<ve.length;qe++){let Ke=ve[qe];F.format!==on?Le!==null?J?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,qe,0,0,Ke.width,Ke.height,Le,Ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,qe,He,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,qe,0,0,Ke.width,Ke.height,Le,be,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,qe,He,Ke.width,Ke.height,0,Le,be,Ke.data)}}}else{if(ve=F.mipmaps,J&&xe){ve.length>0&&Fe++;let ue=ke(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,He,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(me){J?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,we[ue].width,we[ue].height,Le,be,we[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,He,we[ue].width,we[ue].height,0,Le,be,we[ue].data);for(let qe=0;qe<ve.length;qe++){let Mt=ve[qe].image[ue].image;J?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,qe+1,0,0,Mt.width,Mt.height,Le,be,Mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,qe+1,He,Mt.width,Mt.height,0,Le,be,Mt.data)}}else{J?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Le,be,we[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,He,Le,be,we[ue]);for(let qe=0;qe<ve.length;qe++){let Ke=ve[qe];J?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,qe+1,0,0,Le,be,Ke.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,qe+1,He,Le,be,Ke.image[ue])}}}g(F)&&p(i.TEXTURE_CUBE_MAP),ne.__version=le.version,F.onUpdate&&F.onUpdate(F)}H.__version=F.version}function Z(H,F,Q,se,le,ne){let Ee=o.convert(Q.format,Q.colorSpace),pe=o.convert(Q.type),Te=_(Q.internalFormat,Ee,pe,Q.colorSpace),Be=n.get(F),me=n.get(Q);if(me.__renderTarget=F,!Be.__hasExternalTextures){let we=Math.max(1,F.width>>ne),Ge=Math.max(1,F.height>>ne);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,ne,Te,we,Ge,F.depth,0,Ee,pe,null):t.texImage2D(le,ne,Te,we,Ge,0,Ee,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,H),ge(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,le,me.__webglTexture,0,Me(F)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,le,me.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(H,F,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,H),F.depthBuffer){let se=F.depthTexture,le=se&&se.isDepthTexture?se.type:null,ne=S(F.stencilBuffer,le),Ee=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=Me(F);ge(F)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,ne,F.width,F.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,ne,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,ne,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,H)}else{let se=F.textures;for(let le=0;le<se.length;le++){let ne=se[le],Ee=o.convert(ne.format,ne.colorSpace),pe=o.convert(ne.type),Te=_(ne.internalFormat,Ee,pe,ne.colorSpace),Be=Me(F);Q&&ge(F)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Te,F.width,F.height):ge(F)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be,Te,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,Te,F.width,F.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(H,F){if(F&&F.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,H),!(F.depthTexture&&F.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=n.get(F.depthTexture);se.__renderTarget=F,(!se.__webglTexture||F.depthTexture.image.width!==F.width||F.depthTexture.image.height!==F.height)&&(F.depthTexture.image.width=F.width,F.depthTexture.image.height=F.height,F.depthTexture.needsUpdate=!0),V(F.depthTexture,0);let le=se.__webglTexture,ne=Me(F);if(F.depthTexture.format===bo)ge(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(F.depthTexture.format===Xs)ge(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function de(H){let F=n.get(H),Q=H.isWebGLCubeRenderTarget===!0;if(F.__boundDepthTexture!==H.depthTexture){let se=H.depthTexture;if(F.__depthDisposeCallback&&F.__depthDisposeCallback(),se){let le=()=>{delete F.__boundDepthTexture,delete F.__depthDisposeCallback,se.removeEventListener("dispose",le)};se.addEventListener("dispose",le),F.__depthDisposeCallback=le}F.__boundDepthTexture=se}if(H.depthTexture&&!F.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");let se=H.texture.mipmaps;se&&se.length>0?te(F.__webglFramebuffer[0],H):te(F.__webglFramebuffer,H)}else if(Q){F.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[se]),F.__webglDepthbuffer[se]===void 0)F.__webglDepthbuffer[se]=i.createRenderbuffer(),j(F.__webglDepthbuffer[se],H,!1);else{let le=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=F.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ne)}}else{let se=H.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),F.__webglDepthbuffer===void 0)F.__webglDepthbuffer=i.createRenderbuffer(),j(F.__webglDepthbuffer,H,!1);else{let le=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=F.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(H,F,Q){let se=n.get(H);F!==void 0&&Z(se.__webglFramebuffer,H,H.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&de(H)}function Y(H){let F=H.texture,Q=n.get(H),se=n.get(F);H.addEventListener("dispose",T);let le=H.textures,ne=H.isWebGLCubeRenderTarget===!0,Ee=le.length>1;if(Ee||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=F.version,r.memory.textures++),ne){Q.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(F.mipmaps&&F.mipmaps.length>0){Q.__webglFramebuffer[pe]=[];for(let Te=0;Te<F.mipmaps.length;Te++)Q.__webglFramebuffer[pe][Te]=i.createFramebuffer()}else Q.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(F.mipmaps&&F.mipmaps.length>0){Q.__webglFramebuffer=[];for(let pe=0;pe<F.mipmaps.length;pe++)Q.__webglFramebuffer[pe]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let pe=0,Te=le.length;pe<Te;pe++){let Be=n.get(le[pe]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),r.memory.textures++)}if(H.samples>0&&ge(H)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let pe=0;pe<le.length;pe++){let Te=le[pe];Q.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[pe]);let Be=o.convert(Te.format,Te.colorSpace),me=o.convert(Te.type),we=_(Te.internalFormat,Be,me,Te.colorSpace,H.isXRRenderTarget===!0),Ge=Me(H);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,we,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,Q.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),H.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),j(Q.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),O(i.TEXTURE_CUBE_MAP,F);for(let pe=0;pe<6;pe++)if(F.mipmaps&&F.mipmaps.length>0)for(let Te=0;Te<F.mipmaps.length;Te++)Z(Q.__webglFramebuffer[pe][Te],H,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Te);else Z(Q.__webglFramebuffer[pe],H,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(F)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let pe=0,Te=le.length;pe<Te;pe++){let Be=le[pe],me=n.get(Be),we=i.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(we=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,me.__webglTexture),O(we,Be),Z(Q.__webglFramebuffer,H,Be,i.COLOR_ATTACHMENT0+pe,we,0),g(Be)&&p(we)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(pe=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,se.__webglTexture),O(pe,F),F.mipmaps&&F.mipmaps.length>0)for(let Te=0;Te<F.mipmaps.length;Te++)Z(Q.__webglFramebuffer[Te],H,F,i.COLOR_ATTACHMENT0,pe,Te);else Z(Q.__webglFramebuffer,H,F,i.COLOR_ATTACHMENT0,pe,0);g(F)&&p(pe),t.unbindTexture()}H.depthBuffer&&de(H)}function fe(H){let F=H.textures;for(let Q=0,se=F.length;Q<se;Q++){let le=F[Q];if(g(le)){let ne=b(H),Ee=n.get(le).__webglTexture;t.bindTexture(ne,Ee),p(ne),t.unbindTexture()}}}let ce=[],ae=[];function he(H){if(H.samples>0){if(ge(H)===!1){let F=H.textures,Q=H.width,se=H.height,le=i.COLOR_BUFFER_BIT,ne=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(H),pe=F.length>1;if(pe)for(let Be=0;Be<F.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let Te=H.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Be=0;Be<F.length;Be++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Be]);let me=n.get(F[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,Q,se,0,0,Q,se,le,i.NEAREST),c===!0&&(ce.length=0,ae.length=0,ce.push(i.COLOR_ATTACHMENT0+Be),H.depthBuffer&&H.resolveDepthBuffer===!1&&(ce.push(ne),ae.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Be=0;Be<F.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Be]);let me=n.get(F[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&c){let F=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[F])}}}function Me(H){return Math.min(s.maxSamples,H.samples)}function ge(H){let F=n.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&F.__useRenderToTexture!==!1}function ye(H){let F=r.render.frame;h.get(H)!==F&&(h.set(H,F),H.update())}function Oe(H,F){let Q=H.colorSpace,se=H.format,le=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||Q!==wi&&Q!==ms&&(at.getTransfer(Q)===mt?(se!==on||le!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),F}function ke(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=U,this.setTexture2D=V,this.setTexture2DArray=B,this.setTexture3D=L,this.setTextureCube=q,this.rebindTextures=Ae,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=ge}function bx(i,e){function t(n,s=ms){let o,r=at.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===ih)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tu)return i.BYTE;if(n===wu)return i.SHORT;if(n===Vo)return i.UNSIGNED_SHORT;if(n===nh)return i.INT;if(n===zs)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===dt)return i.HALF_FLOAT;if(n===Ru)return i.ALPHA;if(n===Iu)return i.RGB;if(n===on)return i.RGBA;if(n===bo)return i.DEPTH_COMPONENT;if(n===Xs)return i.DEPTH_STENCIL;if(n===rh)return i.RED;if(n===oh)return i.RED_INTEGER;if(n===Bu)return i.RG;if(n===ah)return i.RG_INTEGER;if(n===lh)return i.RGBA_INTEGER;if(n===fl||n===ul||n===dl||n===pl)if(r===mt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===fl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ul)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===fl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ul)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ch||n===hh||n===fh||n===uh)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===ch)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dh||n===ph||n===mh)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===dh||n===ph)return r===mt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===mh)return r===mt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gh||n===xh||n===vh||n===_h||n===yh||n===Mh||n===Sh||n===bh||n===Ah||n===Th||n===wh||n===Ch||n===Eh||n===Rh)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===gh)return r===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xh)return r===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vh)return r===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_h)return r===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yh)return r===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mh)return r===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sh)return r===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bh)return r===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ah)return r===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Th)return r===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wh)return r===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ch)return r===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eh)return r===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rh)return r===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ih||n===Bh||n===Fh)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===Ih)return r===mt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ph||n===Uh||n===Dh||n===qh)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===Ph)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Uh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ct({vertexShader:Ax,fragmentShader:Tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new us(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ed=class extends Ni{constructor(e,t){super();let n=this,s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,m=null,x=typeof XRWebGLBinding<"u",g=new $u,p={},b=t.getContextAttributes(),_=null,S=null,A=[],v=[],T=new oe,C=null,y=new Zt;y.viewport=new $e;let M=new Zt;M.viewport=new $e;let E=[y,M],U=new Nc,I=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let W=A[D];return W===void 0&&(W=new Ro,A[D]=W),W.getTargetRaySpace()},this.getControllerGrip=function(D){let W=A[D];return W===void 0&&(W=new Ro,A[D]=W),W.getGripSpace()},this.getHand=function(D){let W=A[D];return W===void 0&&(W=new Ro,A[D]=W),W.getHandSpace()};function V(D){let W=v.indexOf(D.inputSource);if(W===-1)return;let Z=A[W];Z!==void 0&&(Z.update(D.inputSource,D.frame,l||r),Z.dispatchEvent({type:D.type,data:D.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",L);for(let D=0;D<A.length;D++){let W=v[D];W!==null&&(v[D]=null,A[D].disconnect(W))}I=null,G=null,g.reset();for(let D in p)delete p[D];e.setRenderTarget(_),u=null,d=null,f=null,s=null,S=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){o=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){a=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(D){l=D},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",L),b.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,j=null,te=null;b.depth&&(te=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=b.stencil?Xs:bo,j=b.stencil?Ys:zs);let de={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:o};f=this.getBinding(),d=f.createProjectionLayer(de),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Ut(d.textureWidth,d.textureHeight,{format:on,type:si,depthTexture:new yr(d.textureWidth,d.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Z={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new Ut(u.framebufferWidth,u.framebufferHeight,{format:on,type:si,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function L(D){for(let W=0;W<D.removed.length;W++){let Z=D.removed[W],j=v.indexOf(Z);j>=0&&(v[j]=null,A[j].disconnect(Z))}for(let W=0;W<D.added.length;W++){let Z=D.added[W],j=v.indexOf(Z);if(j===-1){for(let de=0;de<A.length;de++)if(de>=v.length){v.push(Z),j=de;break}else if(v[de]===null){v[de]=Z,j=de;break}if(j===-1)break}let te=A[j];te&&te.connect(Z)}}let q=new z,w=new z;function R(D,W,Z){q.setFromMatrixPosition(W.matrixWorld),w.setFromMatrixPosition(Z.matrixWorld);let j=q.distanceTo(w),te=W.projectionMatrix.elements,de=Z.projectionMatrix.elements,Ae=te[14]/(te[10]-1),Y=te[14]/(te[10]+1),fe=(te[9]+1)/te[5],ce=(te[9]-1)/te[5],ae=(te[8]-1)/te[0],he=(de[8]+1)/de[0],Me=Ae*ae,ge=Ae*he,ye=j/(-ae+he),Oe=ye*-ae;if(W.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(Oe),D.translateZ(ye),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),te[10]===-1)D.projectionMatrix.copy(W.projectionMatrix),D.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let ke=Ae+ye,H=Y+ye,F=Me-Oe,Q=ge+(j-Oe),se=fe*Y/H*ke,le=ce*Y/H*ke;D.projectionMatrix.makePerspective(F,Q,se,le,ke,H),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function P(D,W){W===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(W.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let W=D.near,Z=D.far;g.texture!==null&&(g.depthNear>0&&(W=g.depthNear),g.depthFar>0&&(Z=g.depthFar)),U.near=M.near=y.near=W,U.far=M.far=y.far=Z,(I!==U.near||G!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),I=U.near,G=U.far),U.layers.mask=D.layers.mask|6,y.layers.mask=U.layers.mask&3,M.layers.mask=U.layers.mask&5;let j=D.parent,te=U.cameras;P(U,j);for(let de=0;de<te.length;de++)P(te[de],j);te.length===2?R(U,y,M):U.projectionMatrix.copy(y.projectionMatrix),O(D,U,j)};function O(D,W,Z){Z===null?D.matrix.copy(W.matrixWorld):(D.matrix.copy(Z.matrixWorld),D.matrix.invert(),D.matrix.multiply(W.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(W.projectionMatrix),D.projectionMatrixInverse.copy(W.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Ao*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(D){c=D,d!==null&&(d.fixedFoveation=D),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=D)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(D){return p[D]};let k=null;function X(D,W){if(h=W.getViewerPose(l||r),m=W,h!==null){let Z=h.views;u!==null&&(e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S));let j=!1;Z.length!==U.cameras.length&&(U.cameras.length=0,j=!0);for(let Y=0;Y<Z.length;Y++){let fe=Z[Y],ce=null;if(u!==null)ce=u.getViewport(fe);else{let he=f.getViewSubImage(d,fe);ce=he.viewport,Y===0&&(e.setRenderTargetTextures(S,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(S))}let ae=E[Y];ae===void 0&&(ae=new Zt,ae.layers.enable(Y),ae.viewport=new $e,E[Y]=ae),ae.matrix.fromArray(fe.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(fe.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(ce.x,ce.y,ce.width,ce.height),Y===0&&(U.matrix.copy(ae.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),j===!0&&U.cameras.push(ae)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Y=f.getDepthInformation(Z[0]);Y&&Y.isValid&&Y.texture&&g.init(Y,s.renderState)}if(te&&te.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let Y=0;Y<Z.length;Y++){let fe=Z[Y].camera;if(fe){let ce=p[fe];ce||(ce=new Na,p[fe]=ce);let ae=f.getCameraImage(fe);ce.sourceTexture=ae}}}}for(let Z=0;Z<A.length;Z++){let j=v[Z],te=A[Z];j!==null&&te!==void 0&&te.update(j,W,l||r)}k&&k(D,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),m=null}let K=new Op;K.setAnimationLoop(X),this.setAnimationLoop=function(D){k=D},this.dispose=function(){}}},Ur=new ti,wx=new De;function Cx(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,qu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,_,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(g,p):p.isMeshToonMaterial?(o(g,p),f(g,p)):p.isMeshPhongMaterial?(o(g,p),h(g,p)):p.isMeshStandardMaterial?(o(g,p),d(g,p),p.isMeshPhysicalMaterial&&u(g,p,S)):p.isMeshMatcapMaterial?(o(g,p),m(g,p)):p.isMeshDepthMaterial?o(g,p):p.isMeshDistanceMaterial?(o(g,p),x(g,p)):p.isMeshNormalMaterial?o(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,b,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===yn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===yn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),_=b.envMap,S=b.envMapRotation;_&&(g.envMap.value=_,Ur.copy(S),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),g.envMapRotation.value.setFromMatrix4(wx.makeRotationFromEuler(Ur)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ex(i,e,t,n){let s={},o={},r=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,_){let S=_.program;n.uniformBlockBinding(b,S)}function l(b,_){let S=s[b.id];S===void 0&&(m(b),S=h(b),s[b.id]=S,b.addEventListener("dispose",g));let A=_.program;n.updateUBOMapping(b,A);let v=e.render.frame;o[b.id]!==v&&(d(b),o[b.id]=v)}function h(b){let _=f();b.__bindingPointIndex=_;let S=i.createBuffer(),A=b.__size,v=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,A,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,S),S}function f(){for(let b=0;b<a;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let _=s[b.id],S=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let v=0,T=S.length;v<T;v++){let C=Array.isArray(S[v])?S[v]:[S[v]];for(let y=0,M=C.length;y<M;y++){let E=C[y];if(u(E,v,y,A)===!0){let U=E.__offset,I=Array.isArray(E.value)?E.value:[E.value],G=0;for(let V=0;V<I.length;V++){let B=I[V],L=x(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,U+G,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,G),G+=L.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,_,S,A){let v=b.value,T=_+"_"+S;if(A[T]===void 0)return typeof v=="number"||typeof v=="boolean"?A[T]=v:A[T]=v.clone(),!0;{let C=A[T];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return A[T]=v,!0}else if(C.equals(v)===!1)return C.copy(v),!0}return!1}function m(b){let _=b.uniforms,S=0,A=16;for(let T=0,C=_.length;T<C;T++){let y=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,E=y.length;M<E;M++){let U=y[M],I=Array.isArray(U.value)?U.value:[U.value];for(let G=0,V=I.length;G<V;G++){let B=I[G],L=x(B),q=S%A,w=q%L.boundary,R=q+w;S+=w,R!==0&&A-R<L.storage&&(S+=A-R),U.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=S,S+=L.storage}}}let v=S%A;return v>0&&(S+=A-v),b.__size=S,b.__cache={},this}function x(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function g(b){let _=b.target;_.removeEventListener("dispose",g);let S=r.indexOf(_.__bindingPointIndex);r.splice(S,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete o[_.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);r=[],s={},o={}}return{bind:c,update:l,dispose:p}}var Gh=class{constructor(e={}){let{canvas:t=cp(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,b=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,A=!1;this._outputColorSpace=qn;let v=0,T=0,C=null,y=-1,M=null,E=new $e,U=new $e,I=null,G=new Ie(0),V=0,B=t.width,L=t.height,q=1,w=null,R=null,P=new $e(0,0,B,L),O=new $e(0,0,B,L),k=!1,X=new Os,K=!1,D=!1,W=new De,Z=new z,j=new $e,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function Ae(){return C===null?q:1}let Y=n;function fe(N,$){return t.getContext(N,$)}try{let N={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),Y===null){let $="webgl2";if(Y=fe($,N),Y===null)throw fe($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let ce,ae,he,Me,ge,ye,Oe,ke,H,F,Q,se,le,ne,Ee,pe,Te,Be,me,we,Ge,Le,be,He;function J(){ce=new Y4(Y),ce.init(),Le=new bx(Y,ce),ae=new O4(Y,ce,e,Le),he=new Mx(Y,ce),ae.reversedDepthBuffer&&d&&he.buffers.depth.setReversed(!0),Me=new K4(Y),ge=new lx,ye=new Sx(Y,ce,he,ge,ae,Le,Me),Oe=new G4(S),ke=new z4(S),H=new tg(Y),be=new L4(Y,H),F=new X4(Y,H,Me,be),Q=new j4(Y,F,H,Me),me=new J4(Y,ae,ye),pe=new V4(ge),se=new ax(S,Oe,ke,ce,ae,be,pe),le=new Cx(S,ge),ne=new hx,Ee=new gx(ce),Be=new q4(S,Oe,ke,he,Q,u,c),Te=new _x(S,Q,ae),He=new Ex(Y,Me,ae,he),we=new N4(Y,ce,Me),Ge=new Z4(Y,ce,Me),Me.programs=se.programs,S.capabilities=ae,S.extensions=ce,S.properties=ge,S.renderLists=ne,S.shadowMap=Te,S.state=he,S.info=Me}J();let xe=new ed(S,Y);this.xr=xe,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let N=ce.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=ce.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(N){N!==void 0&&(q=N,this.setSize(B,L,!1))},this.getSize=function(N){return N.set(B,L)},this.setSize=function(N,$,ie=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=N,L=$,t.width=Math.floor(N*q),t.height=Math.floor($*q),ie===!0&&(t.style.width=N+"px",t.style.height=$+"px"),this.setViewport(0,0,N,$)},this.getDrawingBufferSize=function(N){return N.set(B*q,L*q).floor()},this.setDrawingBufferSize=function(N,$,ie){B=N,L=$,q=ie,t.width=Math.floor(N*ie),t.height=Math.floor($*ie),this.setViewport(0,0,N,$)},this.getCurrentViewport=function(N){return N.copy(E)},this.getViewport=function(N){return N.copy(P)},this.setViewport=function(N,$,ie,re){N.isVector4?P.set(N.x,N.y,N.z,N.w):P.set(N,$,ie,re),he.viewport(E.copy(P).multiplyScalar(q).round())},this.getScissor=function(N){return N.copy(O)},this.setScissor=function(N,$,ie,re){N.isVector4?O.set(N.x,N.y,N.z,N.w):O.set(N,$,ie,re),he.scissor(U.copy(O).multiplyScalar(q).round())},this.getScissorTest=function(){return k},this.setScissorTest=function(N){he.setScissorTest(k=N)},this.setOpaqueSort=function(N){w=N},this.setTransparentSort=function(N){R=N},this.getClearColor=function(N){return N.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(N=!0,$=!0,ie=!0){let re=0;if(N){let ee=!1;if(C!==null){let _e=C.texture.format;ee=_e===lh||_e===ah||_e===oh}if(ee){let _e=C.texture.type,Re=_e===si||_e===zs||_e===Vo||_e===Ys||_e===ih||_e===sh,Ne=Be.getClearColor(),Pe=Be.getClearAlpha(),Xe=Ne.r,Ze=Ne.g,We=Ne.b;Re?(m[0]=Xe,m[1]=Ze,m[2]=We,m[3]=Pe,Y.clearBufferuiv(Y.COLOR,0,m)):(x[0]=Xe,x[1]=Ze,x[2]=We,x[3]=Pe,Y.clearBufferiv(Y.COLOR,0,x))}else re|=Y.COLOR_BUFFER_BIT}$&&(re|=Y.DEPTH_BUFFER_BIT),ie&&(re|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Be.dispose(),ne.dispose(),Ee.dispose(),ge.dispose(),Oe.dispose(),ke.dispose(),Q.dispose(),be.dispose(),He.dispose(),se.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",On),xe.removeEventListener("sessionend",ci),Di.stop()};function Se(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let N=Me.autoReset,$=Te.enabled,ie=Te.autoUpdate,re=Te.needsUpdate,ee=Te.type;J(),Me.autoReset=N,Te.enabled=$,Te.autoUpdate=ie,Te.needsUpdate=re,Te.type=ee}function ve(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ue(N){let $=N.target;$.removeEventListener("dispose",ue),qe($)}function qe(N){Ke(N),ge.remove(N)}function Ke(N){let $=ge.get(N).programs;$!==void 0&&($.forEach(function(ie){se.releaseProgram(ie)}),N.isShaderMaterial&&se.releaseShaderCache(N))}this.renderBufferDirect=function(N,$,ie,re,ee,_e){$===null&&($=te);let Re=ee.isMesh&&ee.matrixWorld.determinant()<0,Ne=xm(N,$,ie,re,ee);he.setMaterial(re,Re);let Pe=ie.index,Xe=1;if(re.wireframe===!0){if(Pe=F.getWireframeAttribute(ie),Pe===void 0)return;Xe=2}let Ze=ie.drawRange,We=ie.attributes.position,it=Ze.start*Xe,St=(Ze.start+Ze.count)*Xe;_e!==null&&(it=Math.max(it,_e.start*Xe),St=Math.min(St,(_e.start+_e.count)*Xe)),Pe!==null?(it=Math.max(it,0),St=Math.min(St,Pe.count)):We!=null&&(it=Math.max(it,0),St=Math.min(St,We.count));let zt=St-it;if(zt<0||zt===1/0)return;be.setup(ee,re,Ne,ie,Pe);let Ft,Ct=we;if(Pe!==null&&(Ft=H.get(Pe),Ct=Ge,Ct.setIndex(Ft)),ee.isMesh)re.wireframe===!0?(he.setLineWidth(re.wireframeLinewidth*Ae()),Ct.setMode(Y.LINES)):Ct.setMode(Y.TRIANGLES);else if(ee.isLine){let Ye=re.linewidth;Ye===void 0&&(Ye=1),he.setLineWidth(Ye*Ae()),ee.isLineSegments?Ct.setMode(Y.LINES):ee.isLineLoop?Ct.setMode(Y.LINE_LOOP):Ct.setMode(Y.LINE_STRIP)}else ee.isPoints?Ct.setMode(Y.POINTS):ee.isSprite&&Ct.setMode(Y.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)wo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))Ct.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Ye=ee._multiDrawStarts,Ot=ee._multiDrawCounts,ut=ee._multiDrawCount,Zn=Pe?H.get(Pe).bytesPerElement:1,so=ge.get(re).currentProgram.getUniforms();for(let Kn=0;Kn<ut;Kn++)so.setValue(Y,"_gl_DrawID",Kn),Ct.render(Ye[Kn]/Zn,Ot[Kn])}else if(ee.isInstancedMesh)Ct.renderInstances(it,zt,ee.count);else if(ie.isInstancedBufferGeometry){let Ye=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Ot=Math.min(ie.instanceCount,Ye);Ct.renderInstances(it,zt,Ot)}else Ct.render(it,zt)};function Mt(N,$,ie){N.transparent===!0&&N.side===It&&N.forceSinglePass===!1?(N.side=yn,N.needsUpdate=!0,Hl(N,$,ie),N.side=Ti,N.needsUpdate=!0,Hl(N,$,ie),N.side=It):Hl(N,$,ie)}this.compile=function(N,$,ie=null){ie===null&&(ie=N),p=Ee.get(ie),p.init($),_.push(p),ie.traverseVisible(function(ee){ee.isLight&&ee.layers.test($.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),N!==ie&&N.traverseVisible(function(ee){ee.isLight&&ee.layers.test($.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),p.setupLights();let re=new Set;return N.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let _e=ee.material;if(_e)if(Array.isArray(_e))for(let Re=0;Re<_e.length;Re++){let Ne=_e[Re];Mt(Ne,ie,ee),re.add(Ne)}else Mt(_e,ie,ee),re.add(_e)}),p=_.pop(),re},this.compileAsync=function(N,$,ie=null){let re=this.compile(N,$,ie);return new Promise(ee=>{function _e(){if(re.forEach(function(Re){ge.get(Re).currentProgram.isReady()&&re.delete(Re)}),re.size===0){ee(N);return}setTimeout(_e,10)}ce.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let lt=null;function Xn(N){lt&&lt(N)}function On(){Di.stop()}function ci(){Di.start()}let Di=new Op;Di.setAnimationLoop(Xn),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(N){lt=N,xe.setAnimationLoop(N),N===null?Di.stop():Di.start()},xe.addEventListener("sessionstart",On),xe.addEventListener("sessionend",ci),this.render=function(N,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera($),$=xe.getCamera()),N.isScene===!0&&N.onBeforeRender(S,N,$,C),p=Ee.get(N,_.length),p.init($),_.push(p),W.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),X.setFromProjectionMatrix(W,Ai,$.reversedDepth),D=this.localClippingEnabled,K=pe.init(this.clippingPlanes,D),g=ne.get(N,b.length),g.init(),b.push(g),xe.enabled===!0&&xe.isPresenting===!0){let _e=S.xr.getDepthSensingMesh();_e!==null&&lr(_e,$,-1/0,S.sortObjects)}lr(N,$,0,S.sortObjects),g.finish(),S.sortObjects===!0&&g.sort(w,R),de=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,de&&Be.addToRenderList(g,N),this.info.render.frame++,K===!0&&pe.beginShadows();let ie=p.state.shadowsArray;Te.render(ie,N,$),K===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=g.opaque,ee=g.transmissive;if(p.setupLights(),$.isArrayCamera){let _e=$.cameras;if(ee.length>0)for(let Re=0,Ne=_e.length;Re<Ne;Re++){let Pe=_e[Re];Es(re,ee,N,Pe)}de&&Be.render(N);for(let Re=0,Ne=_e.length;Re<Ne;Re++){let Pe=_e[Re];io(g,N,Pe,Pe.viewport)}}else ee.length>0&&Es(re,ee,N,$),de&&Be.render(N),io(g,N,$);C!==null&&T===0&&(ye.updateMultisampleRenderTarget(C),ye.updateRenderTargetMipmap(C)),N.isScene===!0&&N.onAfterRender(S,N,$),be.resetDefaultState(),y=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],K===!0&&pe.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function lr(N,$,ie,re){if(N.visible===!1)return;if(N.layers.test($.layers)){if(N.isGroup)ie=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update($);else if(N.isLight)p.pushLight(N),N.castShadow&&p.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||X.intersectsSprite(N)){re&&j.setFromMatrixPosition(N.matrixWorld).applyMatrix4(W);let Re=Q.update(N),Ne=N.material;Ne.visible&&g.push(N,Re,Ne,ie,j.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||X.intersectsObject(N))){let Re=Q.update(N),Ne=N.material;if(re&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),j.copy(N.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),j.copy(Re.boundingSphere.center)),j.applyMatrix4(N.matrixWorld).applyMatrix4(W)),Array.isArray(Ne)){let Pe=Re.groups;for(let Xe=0,Ze=Pe.length;Xe<Ze;Xe++){let We=Pe[Xe],it=Ne[We.materialIndex];it&&it.visible&&g.push(N,Re,it,ie,j.z,We)}}else Ne.visible&&g.push(N,Re,Ne,ie,j.z,null)}}let _e=N.children;for(let Re=0,Ne=_e.length;Re<Ne;Re++)lr(_e[Re],$,ie,re)}function io(N,$,ie,re){let ee=N.opaque,_e=N.transmissive,Re=N.transparent;p.setupLightsView(ie),K===!0&&pe.setGlobalState(S.clippingPlanes,ie),re&&he.viewport(E.copy(re)),ee.length>0&&cr(ee,$,ie),_e.length>0&&cr(_e,$,ie),Re.length>0&&cr(Re,$,ie),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Es(N,$,ie,re){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[re.id]===void 0&&(p.state.transmissionRenderTarget[re.id]=new Ut(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?dt:si,minFilter:rn,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let _e=p.state.transmissionRenderTarget[re.id],Re=re.viewport||E;_e.setSize(Re.z*S.transmissionResolutionScale,Re.w*S.transmissionResolutionScale);let Ne=S.getRenderTarget(),Pe=S.getActiveCubeFace(),Xe=S.getActiveMipmapLevel();S.setRenderTarget(_e),S.getClearColor(G),V=S.getClearAlpha(),V<1&&S.setClearColor(16777215,.5),S.clear(),de&&Be.render(ie);let Ze=S.toneMapping;S.toneMapping=ps;let We=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),p.setupLightsView(re),K===!0&&pe.setGlobalState(S.clippingPlanes,re),cr(N,ie,re),ye.updateMultisampleRenderTarget(_e),ye.updateRenderTargetMipmap(_e),ce.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let St=0,zt=$.length;St<zt;St++){let Ft=$[St],Ct=Ft.object,Ye=Ft.geometry,Ot=Ft.material,ut=Ft.group;if(Ot.side===It&&Ct.layers.test(re.layers)){let Zn=Ot.side;Ot.side=yn,Ot.needsUpdate=!0,es(Ct,ie,re,Ye,Ot,ut),Ot.side=Zn,Ot.needsUpdate=!0,it=!0}}it===!0&&(ye.updateMultisampleRenderTarget(_e),ye.updateRenderTargetMipmap(_e))}S.setRenderTarget(Ne,Pe,Xe),S.setClearColor(G,V),We!==void 0&&(re.viewport=We),S.toneMapping=Ze}function cr(N,$,ie){let re=$.isScene===!0?$.overrideMaterial:null;for(let ee=0,_e=N.length;ee<_e;ee++){let Re=N[ee],Ne=Re.object,Pe=Re.geometry,Xe=Re.group,Ze=Re.material;Ze.allowOverride===!0&&re!==null&&(Ze=re),Ne.layers.test(ie.layers)&&es(Ne,$,ie,Pe,Ze,Xe)}}function es(N,$,ie,re,ee,_e){N.onBeforeRender(S,$,ie,re,ee,_e),N.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),ee.onBeforeRender(S,$,ie,re,N,_e),ee.transparent===!0&&ee.side===It&&ee.forceSinglePass===!1?(ee.side=yn,ee.needsUpdate=!0,S.renderBufferDirect(ie,$,re,ee,N,_e),ee.side=Ti,ee.needsUpdate=!0,S.renderBufferDirect(ie,$,re,ee,N,_e),ee.side=It):S.renderBufferDirect(ie,$,re,ee,N,_e),N.onAfterRender(S,$,ie,re,ee,_e)}function Hl(N,$,ie){$.isScene!==!0&&($=te);let re=ge.get(N),ee=p.state.lights,_e=p.state.shadowsArray,Re=ee.state.version,Ne=se.getParameters(N,ee.state,_e,$,ie),Pe=se.getProgramCacheKey(Ne),Xe=re.programs;re.environment=N.isMeshStandardMaterial?$.environment:null,re.fog=$.fog,re.envMap=(N.isMeshStandardMaterial?ke:Oe).get(N.envMap||re.environment),re.envMapRotation=re.environment!==null&&N.envMap===null?$.environmentRotation:N.envMapRotation,Xe===void 0&&(N.addEventListener("dispose",ue),Xe=new Map,re.programs=Xe);let Ze=Xe.get(Pe);if(Ze!==void 0){if(re.currentProgram===Ze&&re.lightsStateVersion===Re)return jd(N,Ne),Ze}else Ne.uniforms=se.getUniforms(N),N.onBeforeCompile(Ne,S),Ze=se.acquireProgram(Ne,Pe),Xe.set(Pe,Ze),re.uniforms=Ne.uniforms;let We=re.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(We.clippingPlanes=pe.uniform),jd(N,Ne),re.needsLights=_m(N),re.lightsStateVersion=Re,re.needsLights&&(We.ambientLightColor.value=ee.state.ambient,We.lightProbe.value=ee.state.probe,We.directionalLights.value=ee.state.directional,We.directionalLightShadows.value=ee.state.directionalShadow,We.spotLights.value=ee.state.spot,We.spotLightShadows.value=ee.state.spotShadow,We.rectAreaLights.value=ee.state.rectArea,We.ltc_1.value=ee.state.rectAreaLTC1,We.ltc_2.value=ee.state.rectAreaLTC2,We.pointLights.value=ee.state.point,We.pointLightShadows.value=ee.state.pointShadow,We.hemisphereLights.value=ee.state.hemi,We.directionalShadowMap.value=ee.state.directionalShadowMap,We.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,We.spotShadowMap.value=ee.state.spotShadowMap,We.spotLightMatrix.value=ee.state.spotLightMatrix,We.spotLightMap.value=ee.state.spotLightMap,We.pointShadowMap.value=ee.state.pointShadowMap,We.pointShadowMatrix.value=ee.state.pointShadowMatrix),re.currentProgram=Ze,re.uniformsList=null,Ze}function Jd(N){if(N.uniformsList===null){let $=N.currentProgram.getUniforms();N.uniformsList=Ho.seqWithValue($.seq,N.uniforms)}return N.uniformsList}function jd(N,$){let ie=ge.get(N);ie.outputColorSpace=$.outputColorSpace,ie.batching=$.batching,ie.batchingColor=$.batchingColor,ie.instancing=$.instancing,ie.instancingColor=$.instancingColor,ie.instancingMorph=$.instancingMorph,ie.skinning=$.skinning,ie.morphTargets=$.morphTargets,ie.morphNormals=$.morphNormals,ie.morphColors=$.morphColors,ie.morphTargetsCount=$.morphTargetsCount,ie.numClippingPlanes=$.numClippingPlanes,ie.numIntersection=$.numClipIntersection,ie.vertexAlphas=$.vertexAlphas,ie.vertexTangents=$.vertexTangents,ie.toneMapping=$.toneMapping}function xm(N,$,ie,re,ee){$.isScene!==!0&&($=te),ye.resetTextureUnits();let _e=$.fog,Re=re.isMeshStandardMaterial?$.environment:null,Ne=C===null?S.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:wi,Pe=(re.isMeshStandardMaterial?ke:Oe).get(re.envMap||Re),Xe=re.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Ze=!!ie.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),We=!!ie.morphAttributes.position,it=!!ie.morphAttributes.normal,St=!!ie.morphAttributes.color,zt=ps;re.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(zt=S.toneMapping);let Ft=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Ct=Ft!==void 0?Ft.length:0,Ye=ge.get(re),Ot=p.state.lights;if(K===!0&&(D===!0||N!==M)){let Un=N===M&&re.id===y;pe.setState(re,N,Un)}let ut=!1;re.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Ot.state.version||Ye.outputColorSpace!==Ne||ee.isBatchedMesh&&Ye.batching===!1||!ee.isBatchedMesh&&Ye.batching===!0||ee.isBatchedMesh&&Ye.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&Ye.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&Ye.instancing===!1||!ee.isInstancedMesh&&Ye.instancing===!0||ee.isSkinnedMesh&&Ye.skinning===!1||!ee.isSkinnedMesh&&Ye.skinning===!0||ee.isInstancedMesh&&Ye.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ye.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ye.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ye.instancingMorph===!1&&ee.morphTexture!==null||Ye.envMap!==Pe||re.fog===!0&&Ye.fog!==_e||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==pe.numPlanes||Ye.numIntersection!==pe.numIntersection)||Ye.vertexAlphas!==Xe||Ye.vertexTangents!==Ze||Ye.morphTargets!==We||Ye.morphNormals!==it||Ye.morphColors!==St||Ye.toneMapping!==zt||Ye.morphTargetsCount!==Ct)&&(ut=!0):(ut=!0,Ye.__version=re.version);let Zn=Ye.currentProgram;ut===!0&&(Zn=Hl(re,$,ee));let so=!1,Kn=!1,pa=!1,Vt=Zn.getUniforms(),hi=Ye.uniforms;if(he.useProgram(Zn.program)&&(so=!0,Kn=!0,pa=!0),re.id!==y&&(y=re.id,Kn=!0),so||M!==N){he.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Vt.setValue(Y,"projectionMatrix",N.projectionMatrix),Vt.setValue(Y,"viewMatrix",N.matrixWorldInverse);let Vn=Vt.map.cameraPosition;Vn!==void 0&&Vn.setValue(Y,Z.setFromMatrixPosition(N.matrixWorld)),ae.logarithmicDepthBuffer&&Vt.setValue(Y,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Vt.setValue(Y,"isOrthographic",N.isOrthographicCamera===!0),M!==N&&(M=N,Kn=!0,pa=!0)}if(ee.isSkinnedMesh){Vt.setOptional(Y,ee,"bindMatrix"),Vt.setOptional(Y,ee,"bindMatrixInverse");let Un=ee.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),Vt.setValue(Y,"boneTexture",Un.boneTexture,ye))}ee.isBatchedMesh&&(Vt.setOptional(Y,ee,"batchingTexture"),Vt.setValue(Y,"batchingTexture",ee._matricesTexture,ye),Vt.setOptional(Y,ee,"batchingIdTexture"),Vt.setValue(Y,"batchingIdTexture",ee._indirectTexture,ye),Vt.setOptional(Y,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Vt.setValue(Y,"batchingColorTexture",ee._colorsTexture,ye));let fi=ie.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&me.update(ee,ie,Zn),(Kn||Ye.receiveShadow!==ee.receiveShadow)&&(Ye.receiveShadow=ee.receiveShadow,Vt.setValue(Y,"receiveShadow",ee.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(hi.envMap.value=Pe,hi.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&$.environment!==null&&(hi.envMapIntensity.value=$.environmentIntensity),Kn&&(Vt.setValue(Y,"toneMappingExposure",S.toneMappingExposure),Ye.needsLights&&vm(hi,pa),_e&&re.fog===!0&&le.refreshFogUniforms(hi,_e),le.refreshMaterialUniforms(hi,re,q,L,p.state.transmissionRenderTarget[N.id]),Ho.upload(Y,Jd(Ye),hi,ye)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Ho.upload(Y,Jd(Ye),hi,ye),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Vt.setValue(Y,"center",ee.center),Vt.setValue(Y,"modelViewMatrix",ee.modelViewMatrix),Vt.setValue(Y,"normalMatrix",ee.normalMatrix),Vt.setValue(Y,"modelMatrix",ee.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let Un=re.uniformsGroups;for(let Vn=0,If=Un.length;Vn<If;Vn++){let hr=Un[Vn];He.update(hr,Zn),He.bind(hr,Zn)}}return Zn}function vm(N,$){N.ambientLightColor.needsUpdate=$,N.lightProbe.needsUpdate=$,N.directionalLights.needsUpdate=$,N.directionalLightShadows.needsUpdate=$,N.pointLights.needsUpdate=$,N.pointLightShadows.needsUpdate=$,N.spotLights.needsUpdate=$,N.spotLightShadows.needsUpdate=$,N.rectAreaLights.needsUpdate=$,N.hemisphereLights.needsUpdate=$}function _m(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(N,$,ie){let re=ge.get(N);re.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),ge.get(N.texture).__webglTexture=$,ge.get(N.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ie,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,$){let ie=ge.get(N);ie.__webglFramebuffer=$,ie.__useDefaultFramebuffer=$===void 0};let ym=Y.createFramebuffer();this.setRenderTarget=function(N,$=0,ie=0){C=N,v=$,T=ie;let re=!0,ee=null,_e=!1,Re=!1;if(N){let Pe=ge.get(N);if(Pe.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(Y.FRAMEBUFFER,null),re=!1;else if(Pe.__webglFramebuffer===void 0)ye.setupRenderTarget(N);else if(Pe.__hasExternalTextures)ye.rebindTextures(N,ge.get(N.texture).__webglTexture,ge.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let We=N.depthTexture;if(Pe.__boundDepthTexture!==We){if(We!==null&&ge.has(We)&&(N.width!==We.image.width||N.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(N)}}let Xe=N.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Re=!0);let Ze=ge.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Ze[$])?ee=Ze[$][ie]:ee=Ze[$],_e=!0):N.samples>0&&ye.useMultisampledRTT(N)===!1?ee=ge.get(N).__webglMultisampledFramebuffer:Array.isArray(Ze)?ee=Ze[ie]:ee=Ze,E.copy(N.viewport),U.copy(N.scissor),I=N.scissorTest}else E.copy(P).multiplyScalar(q).floor(),U.copy(O).multiplyScalar(q).floor(),I=k;if(ie!==0&&(ee=ym),he.bindFramebuffer(Y.FRAMEBUFFER,ee)&&re&&he.drawBuffers(N,ee),he.viewport(E),he.scissor(U),he.setScissorTest(I),_e){let Pe=ge.get(N.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+$,Pe.__webglTexture,ie)}else if(Re){let Pe=$;for(let Xe=0;Xe<N.textures.length;Xe++){let Ze=ge.get(N.textures[Xe]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Xe,Ze.__webglTexture,ie,Pe)}}else if(N!==null&&ie!==0){let Pe=ge.get(N.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Pe.__webglTexture,ie)}y=-1},this.readRenderTargetPixels=function(N,$,ie,re,ee,_e,Re,Ne=0){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ge.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Re!==void 0&&(Pe=Pe[Re]),Pe){he.bindFramebuffer(Y.FRAMEBUFFER,Pe);try{let Xe=N.textures[Ne],Ze=Xe.format,We=Xe.type;if(!ae.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=N.width-re&&ie>=0&&ie<=N.height-ee&&(N.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ne),Y.readPixels($,ie,re,ee,Le.convert(Ze),Le.convert(We),_e))}finally{let Xe=C!==null?ge.get(C).__webglFramebuffer:null;he.bindFramebuffer(Y.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(N,$,ie,re,ee,_e,Re,Ne=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ge.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Re!==void 0&&(Pe=Pe[Re]),Pe)if($>=0&&$<=N.width-re&&ie>=0&&ie<=N.height-ee){he.bindFramebuffer(Y.FRAMEBUFFER,Pe);let Xe=N.textures[Ne],Ze=Xe.format,We=Xe.type;if(!ae.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,it),Y.bufferData(Y.PIXEL_PACK_BUFFER,_e.byteLength,Y.STREAM_READ),N.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ne),Y.readPixels($,ie,re,ee,Le.convert(Ze),Le.convert(We),0);let St=C!==null?ge.get(C).__webglFramebuffer:null;he.bindFramebuffer(Y.FRAMEBUFFER,St);let zt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await hp(Y,zt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,it),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,_e),Y.deleteBuffer(it),Y.deleteSync(zt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,$=null,ie=0){let re=Math.pow(2,-ie),ee=Math.floor(N.image.width*re),_e=Math.floor(N.image.height*re),Re=$!==null?$.x:0,Ne=$!==null?$.y:0;ye.setTexture2D(N,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ie,0,0,Re,Ne,ee,_e),he.unbindTexture()};let Mm=Y.createFramebuffer(),Sm=Y.createFramebuffer();this.copyTextureToTexture=function(N,$,ie=null,re=null,ee=0,_e=null){_e===null&&(ee!==0?(wo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=ee,ee=0):_e=0);let Re,Ne,Pe,Xe,Ze,We,it,St,zt,Ft=N.isCompressedTexture?N.mipmaps[_e]:N.image;if(ie!==null)Re=ie.max.x-ie.min.x,Ne=ie.max.y-ie.min.y,Pe=ie.isBox3?ie.max.z-ie.min.z:1,Xe=ie.min.x,Ze=ie.min.y,We=ie.isBox3?ie.min.z:0;else{let fi=Math.pow(2,-ee);Re=Math.floor(Ft.width*fi),Ne=Math.floor(Ft.height*fi),N.isDataArrayTexture?Pe=Ft.depth:N.isData3DTexture?Pe=Math.floor(Ft.depth*fi):Pe=1,Xe=0,Ze=0,We=0}re!==null?(it=re.x,St=re.y,zt=re.z):(it=0,St=0,zt=0);let Ct=Le.convert($.format),Ye=Le.convert($.type),Ot;$.isData3DTexture?(ye.setTexture3D($,0),Ot=Y.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ye.setTexture2DArray($,0),Ot=Y.TEXTURE_2D_ARRAY):(ye.setTexture2D($,0),Ot=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,$.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,$.unpackAlignment);let ut=Y.getParameter(Y.UNPACK_ROW_LENGTH),Zn=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),so=Y.getParameter(Y.UNPACK_SKIP_PIXELS),Kn=Y.getParameter(Y.UNPACK_SKIP_ROWS),pa=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Ft.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ft.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Xe),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,Ze),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,We);let Vt=N.isDataArrayTexture||N.isData3DTexture,hi=$.isDataArrayTexture||$.isData3DTexture;if(N.isDepthTexture){let fi=ge.get(N),Un=ge.get($),Vn=ge.get(fi.__renderTarget),If=ge.get(Un.__renderTarget);he.bindFramebuffer(Y.READ_FRAMEBUFFER,Vn.__webglFramebuffer),he.bindFramebuffer(Y.DRAW_FRAMEBUFFER,If.__webglFramebuffer);for(let hr=0;hr<Pe;hr++)Vt&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ge.get(N).__webglTexture,ee,We+hr),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ge.get($).__webglTexture,_e,zt+hr)),Y.blitFramebuffer(Xe,Ze,Re,Ne,it,St,Re,Ne,Y.DEPTH_BUFFER_BIT,Y.NEAREST);he.bindFramebuffer(Y.READ_FRAMEBUFFER,null),he.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(ee!==0||N.isRenderTargetTexture||ge.has(N)){let fi=ge.get(N),Un=ge.get($);he.bindFramebuffer(Y.READ_FRAMEBUFFER,Mm),he.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Sm);for(let Vn=0;Vn<Pe;Vn++)Vt?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,fi.__webglTexture,ee,We+Vn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,fi.__webglTexture,ee),hi?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Un.__webglTexture,_e,zt+Vn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Un.__webglTexture,_e),ee!==0?Y.blitFramebuffer(Xe,Ze,Re,Ne,it,St,Re,Ne,Y.COLOR_BUFFER_BIT,Y.NEAREST):hi?Y.copyTexSubImage3D(Ot,_e,it,St,zt+Vn,Xe,Ze,Re,Ne):Y.copyTexSubImage2D(Ot,_e,it,St,Xe,Ze,Re,Ne);he.bindFramebuffer(Y.READ_FRAMEBUFFER,null),he.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else hi?N.isDataTexture||N.isData3DTexture?Y.texSubImage3D(Ot,_e,it,St,zt,Re,Ne,Pe,Ct,Ye,Ft.data):$.isCompressedArrayTexture?Y.compressedTexSubImage3D(Ot,_e,it,St,zt,Re,Ne,Pe,Ct,Ft.data):Y.texSubImage3D(Ot,_e,it,St,zt,Re,Ne,Pe,Ct,Ye,Ft):N.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,_e,it,St,Re,Ne,Ct,Ye,Ft.data):N.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,_e,it,St,Ft.width,Ft.height,Ct,Ft.data):Y.texSubImage2D(Y.TEXTURE_2D,_e,it,St,Re,Ne,Ct,Ye,Ft);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,ut),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Zn),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,so),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,Kn),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,pa),_e===0&&$.generateMipmaps&&Y.generateMipmap(Ot),he.unbindTexture()},this.initRenderTarget=function(N){ge.get(N).__webglFramebuffer===void 0&&ye.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?ye.setTextureCube(N,0):N.isData3DTexture?ye.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?ye.setTexture2DArray(N,0):ye.setTexture2D(N,0),he.unbindTexture()},this.resetState=function(){v=0,T=0,C=null,he.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var Wp={type:"change"},id={type:"start"},Yp={type:"end"},Hh=new qs,zp=new Cn,Rx=Math.cos(70*Kt.DEG2RAD),cn=new z,Gn=2*Math.PI,Tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},nd=1e-6,Wh=class extends rl{constructor(e,t=null){super(e,t),this.state=Tt.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hs.ROTATE,MIDDLE:Hs.DOLLY,RIGHT:Hs.PAN},this.touches={ONE:Ws.ROTATE,TWO:Ws.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new vn,this._lastTargetPosition=new z,this._quat=new vn().setFromUnitVectors(e.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Lo,this._sphericalDelta=new Lo,this._scale=1,this._panOffset=new z,this._rotateStart=new oe,this._rotateEnd=new oe,this._rotateDelta=new oe,this._panStart=new oe,this._panEnd=new oe,this._panDelta=new oe,this._dollyStart=new oe,this._dollyEnd=new oe,this._dollyDelta=new oe,this._dollyDirection=new z,this._mouse=new oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Bx.bind(this),this._onPointerDown=Ix.bind(this),this._onPointerUp=Fx.bind(this),this._onContextMenu=Ox.bind(this),this._onMouseWheel=Dx.bind(this),this._onKeyDown=qx.bind(this),this._onTouchStart=Lx.bind(this),this._onTouchMove=Nx.bind(this),this._onMouseDown=Px.bind(this),this._onMouseMove=Ux.bind(this),this._interceptControlDown=Vx.bind(this),this._interceptControlUp=Gx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wp),this.update(),this.state=Tt.NONE}update(e=null){let t=this.object.position;cn.copy(t).sub(this.target),cn.applyQuaternion(this._quat),this._spherical.setFromVector3(cn),this.autoRotate&&this.state===Tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Gn:n>Math.PI&&(n-=Gn),s<-Math.PI?s+=Gn:s>Math.PI&&(s-=Gn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(cn.setFromSpherical(this._spherical),cn.applyQuaternion(this._quatInverse),t.copy(this.target).add(cn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=cn.length();r=this._clampDistance(a*this._scale);let c=a-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),o=!!c}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=c!==this.object.zoom;let l=new z(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=cn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Hh.origin.copy(this.object.position),Hh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hh.direction))<Rx?this.object.lookAt(this.target):(zp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hh.intersectPlane(zp,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>nd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>nd||this._lastTargetPosition.distanceToSquared(this.target)>nd?(this.dispatchEvent(Wp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Gn/60*this.autoRotateSpeed*e:Gn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){cn.setFromMatrixColumn(t,0),cn.multiplyScalar(-e),this._panOffset.add(cn)}_panUp(e,t){this.screenSpacePanning===!0?cn.setFromMatrixColumn(t,1):(cn.setFromMatrixColumn(t,0),cn.crossVectors(this.object.up,cn)),cn.multiplyScalar(e),this._panOffset.add(cn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;cn.copy(s).sub(this.target);let o=cn.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/n.clientHeight,this.object.matrix),this._panUp(2*t*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,o=t-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),o=.5*(e.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new oe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Ix(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Bx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Fx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yp),this.state=Tt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Px(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Hs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Tt.DOLLY;break;case Hs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Tt.ROTATE}break;case Hs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Tt.PAN}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(id)}function Ux(i){switch(this.state){case Tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Dx(i){this.enabled===!1||this.enableZoom===!1||this.state!==Tt.NONE||(i.preventDefault(),this.dispatchEvent(id),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Yp))}function qx(i){this.enabled!==!1&&this._handleKeyDown(i)}function Lx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ws.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Tt.TOUCH_ROTATE;break;case Ws.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Tt.TOUCH_PAN;break;default:this.state=Tt.NONE}break;case 2:switch(this.touches.TWO){case Ws.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Tt.TOUCH_DOLLY_PAN;break;case Ws.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Tt.TOUCH_DOLLY_ROTATE;break;default:this.state=Tt.NONE}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(id)}function Nx(i){switch(this._trackPointer(i),this.state){case Tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Tt.NONE}}function Ox(i){this.enabled!==!1&&i.preventDefault()}function Vx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Gx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var gs,zh,ri=new Zt,sd={value:new De},xl={value:null},vl={value:new oe};function Xp(i,e){let t=new Map;gs=null,vl.value.y=0,xl.value=null,i.traverse(n=>{if(!n.material?.name.includes("glass"))return;let{position:s,normal:o,edgeData:r}=n.geometry.attributes;for(let a=0;a<s.count;a++)if(s.getY(a)>0&&s.getY(a)<5.7&&o.getZ(a)>.998&&s.getZ(a)>0){let c=Math.round(s.getZ(a)*10),l=r.getZ(a)*r.getW(a);l>.42&&t.set(c,(t.get(c)||0)+l)}}),t.size&&(gs=[...t].sort((n,s)=>s[1]-n[1])[0][0]*.1)}function rd(i,e,t,n){let s=t.position;if(vl.value.y=0,!gs||!n.visible||s.y>16||s.z<gs+.1||s.z-gs>56||!i.extensions.has("EXT_color_buffer_float"))return;let o=t.getWorldDirection(new z);if(o.z>.25)return;let r=typeof __STUDIO__<"u",a=r?2100:innerWidth<750?528:1056;zh||(zh=new Ut(a,r?1024:578,{type:dt,minFilter:bt}));let c=new z(0,0,1);ri.position.copy(s),ri.position.z=2*gs-s.z,ri.up.set(0,1,0).applyQuaternion(t.quaternion).reflect(c),ri.lookAt(o.reflect(c).add(ri.position)),ri.far=t.far,ri.near=t.near,ri.updateMatrixWorld();let l=ri.projectionMatrix.copy(t.projectionMatrix),h=l.elements;h[0]*=.9,h[5]*=.87,sd.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(l).multiply(ri.matrixWorldInverse);let f=new Cn(c,-gs-.049).applyMatrix4(ri.matrixWorldInverse),d=new $e(...f.normal.toArray(),f.constant);d.multiplyScalar(2/d.dot(new $e((Math.sign(d.x)+h[8])/h[0],(Math.sign(d.y)+h[9])/h[5],-1,(1+h[10])/h[14]))),h[2]=d.x,h[6]=d.y,h[10]=d.z+1,h[14]=d.w,ri.projectionMatrixInverse.copy(l).invert();let u=i.getRenderTarget();xl.value=null;try{i.setRenderTarget(zh),i.render(e,ri)}finally{i.setRenderTarget(u)}vl.value.set(gs,(1-Kt.smoothstep(s.z-gs,36,56))*(1-Kt.smoothstep(s.y,8,16))),xl.value=zh.texture}var ad={value:new De},ld={value:null},cd={value:0},Ks={matrix:ad,roadView:ld,wet:cd},od=new z(0,1,0),Mn=new Zt,Yh;function hd(i,e,t,n,s,o){if(cd.value=0,!s||!o||!t.visible||n.position.y>120||!i.extensions.has("EXT_color_buffer_float"))return;n.updateMatrixWorld();let r=n.getWorldDirection(new z),a=n.position;if(r.y>Math.sin(Kt.degToRad(n.fov*.5)))return;if(!Yh){let m=typeof __STUDIO__<"u";Yh=new Ut(m?1836:innerWidth<780?624:1096,m?848:610,{type:dt,minFilter:rn,magFilter:bt,generateMipmaps:!0})}let c=[];e.traverseVisible(m=>{(m.userData.streetFinish||m.name==="Pavement markings"||m.name==="Lamp spill"||m.name==="Tire shadows and driving lights")&&c.push(m)});for(let m of c)m.visible=!1;ld.value=null,Mn.position.set(a.x,-a.y-.505,a.z),Mn.up.set(0,1,0).applyQuaternion(n.quaternion).reflect(od),Mn.lookAt(r.reflect(od).add(Mn.position)),Mn.far=n.far,Mn.near=n.near,Mn.updateMatrixWorld(),Mn.projectionMatrix.copy(n.projectionMatrix),Mn.projectionMatrix.elements[0]*=.88,Mn.projectionMatrix.elements[5]*=.78,ad.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),ad.value.multiply(Mn.projectionMatrix).multiply(Mn.matrixWorldInverse);let l=new Cn(od.clone(),.246).applyMatrix4(Mn.matrixWorldInverse),h=new $e(...l.normal.toArray(),l.constant),f=Mn.projectionMatrix.elements,d=new $e((Math.sign(h.x)+f[8])/f[0],(Math.sign(h.y)+f[9])/f[5],-1,(1+f[10])/f[14]);h.multiplyScalar(2/h.dot(d)),f[2]=h.x,f[6]=h.y,f[10]=h.z+1,f[14]=h.w,Mn.projectionMatrixInverse.copy(Mn.projectionMatrix).invert();let u=i.getRenderTarget();try{i.setRenderTarget(Yh),i.render(e,Mn)}finally{i.setRenderTarget(u);for(let m of c)m.visible=!0}ld.value=Yh.texture,cd.value=s*(1-Kt.smoothstep(a.y,60,120))}var Zp=`
uniform mat4 mirrorPlane;
uniform sampler2D roadView;
uniform float water;
float asphaltHash(vec2 v){
 vec3 a=fract(v.xyx*.1031);a+=dot(a,a.yzx+33.33);
 return fract((a.x+a.y)*a.z);
}
float asphaltNoise(vec2 p){
 vec2 f=fract(p);f=f*f*(3.-2.*f);vec2 m=floor(p);
 return mix(mix(asphaltHash(m),asphaltHash(m+vec2(1.,0.)),f.x),
   mix(asphaltHash(m+vec2(0.,1.)),asphaltHash(m+1.),f.x),f.y);
}
`,Kp=`
 if(water>.001&&streetP.y>-.28){
  vec3 Vw=normalize(cameraPosition-streetP);
  float grazing=1.-abs(Vw.y);
  vec2 positionM=streetP.xz;
  float asphalt=plotSize.w;
  float heightV=asphaltNoise(positionM*.48+vec2(.61,1.22))*.63
      +asphaltNoise(positionM*1.75)*.245+asphaltNoise(positionM*6.56)*.12;
  vec2 smear=texture2D(normalMap,vNormalMapUv*.139+vec2(.149,0.)).xy-.5;
  vec2 rough=texture2D(normalMap,vNormalMapUv).xy-.5;
  float gutter=exp(-pow(abs(meters-6.51)*1.15,2.));
  float puddle=smoothstep(.44,.645,heightV+.166*gutter-.055*rubbed);
  vec4 wp=mirrorPlane*vec4(positionM.x,-.2525,positionM.y,1.);
  vec2 waterUV=wp.xy/wp.w;
  float distanceM=length(cameraPosition-streetP);
  float falloff=1.-.78*smoothstep(24.,210.,distanceM);
  float ripple=falloff*mix(.21,.045,puddle);
  vec2 shift=ripple*(rough*.78+smear*.41);
  float lod=mix(2.04,.58,puddle)+smoothstep(45.,150.,distanceM)*.65;
  vec2 matUV=clamp(waterUV+shift,vec2(.003),vec2(.997));
  vec3 reflected=textureLod(roadView,matUV,lod).rgb*.44;
  reflected+=.28*(textureLod(roadView,matUV+vec2(.0006,.011)*falloff,lod+.65).rgb+textureLod(roadView,matUV-vec2(.0006,.011)*falloff,lod+.65).rgb);
  float spec=.063+.81*pow(grazing,2.3);
  float coverage=water*mix(.24,1.,asphalt)*(.39+.61*puddle)*falloff;
  coverage*=1.-smoothstep(.448,.51,max(abs(waterUV.x-.5),abs(waterUV.y-.5)));
  outgoingLight=outgoingLight*(1.-.34*coverage)+min(reflected,vec3(4.8))*spec*coverage;
 }
`;var Sn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},kx=new wr(-1,1,1,-1,0,1),fd=class extends gt{constructor(){super(),this.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new tt([0,2,0,0,2,0],2))}},Hx=new fd,di=class{constructor(e){this._mesh=new At(Hx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,kx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Js=class extends Sn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ct?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ln.clone(e.uniforms),this.material=new ct({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new di(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Wx=`varying vec2 st;
 void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,jp=`
 varying vec2 st;
 uniform sampler2D ranges,motion;
 uniform mat4 toPrevious;
 uniform vec2 inverseRange,pixel,jitterDelta;
 uniform bool hasMotion;
 float distanceAt(vec2 uv){
   return 1./mix(inverseRange.x,inverseRange.y,texture2D(ranges,uv).x);
 }
 // xy = offset to previous frame, z = expected previous distance.
 // The homogeneous divide is done per fragment, including on moving vehicles.
 vec3 flowAt(float z){
   if(hasMotion){
     vec4 v=texture2D(motion,st);
     if(abs(v.w-z)<.002*z+.001) return v.xyz;
   }
   float depth=texture2D(ranges,st).x;
   vec4 p=toPrevious*vec4(st*2.-1.,depth*2.-1.,1.);
   return vec3(p.xy/max(p.w,1.e-6)*.5+.5-st,p.w*z);
 }`,zx=jp+`
 uniform sampler2D current,history;
 uniform bool valid;
 vec3 opponent(vec3 x){
   return vec3(dot(x,vec3(.25,.5,.25)),x.r-x.b,x.g-(x.r+x.b)*.5);
 }
 vec3 rgb(vec3 y){
   float rb=y.x-.5*y.z;
   return vec3(rb+.5*y.y,y.x+.5*y.z,rb-.5*y.y);
 }
 // Only creases count. Equal and opposite depth gradients on flat roads cancel.
 float crease(float left,float right,float z){
   vec2 d=(z-vec2(left,right))/max(.08,.004*z);
   d*=1.-smoothstep(vec2(.55),vec2(1.55),abs(d));
   return smoothstep(.045,.8,d.x+d.y);
 }
 void main(){
   float z=distanceAt(st);
   vec3 c=texture2D(current,st).rgb;
   vec2 x=vec2(pixel.x,0.),y=vec2(0.,pixel.y);
   float micro=0.;
   if(z<85.){
     micro=crease(distanceAt(st+x),distanceAt(st-x),z)+crease(distanceAt(st+y),distanceAt(st-y),z);
     micro*=.075*(1.-smoothstep(35.,85.,z));
   }
   c*=1.-micro;
   gl_FragColor=vec4(c,z);
   if(!valid||z*inverseRange.y>.999)return;
   vec3 v=flowAt(z);
   // History is resolved onto pixel centres. Preserve real motion while
   // cancelling the delta between the two subpixel camera offsets.
   vec2 uv=st+v.xy-jitterDelta;
   if(v.z<=0.||any(lessThan(uv,pixel*.5))||any(greaterThan(uv,1.-pixel*.5)))return;
   vec4 old=texture2D(history,uv);
   float error=abs(old.w-v.z)/max(.1,v.z);
   if(error>.045)return;
   // Clip to the current pixel's neighbourhood along the colour vector. This
   // avoids the hue shifts from clamping neon colours channel by channel.
   vec3 a=opponent(texture2D(current,st+x).rgb);
   vec3 b=opponent(texture2D(current,st-x).rgb);
   vec3 d=opponent(texture2D(current,st+y).rgb);
   vec3 e=opponent(texture2D(current,st-y).rgb);
   vec3 now=opponent(c),prior=opponent(old.rgb);
   vec3 lo=min(now,min(min(a,b),min(d,e)));
   vec3 hi=max(now,max(max(a,b),max(d,e)));
   vec3 center=.5*(hi+lo),extent=.51*(hi-lo)+.0006;
   vec3 delta=prior-center,ratio=abs(delta)/extent;
   vec3 clipped=center+delta/max(1.,max(max(ratio.x,ratio.y),ratio.z));
   float speed=length((v.xy-jitterDelta)/pixel);
   float reactive=abs(prior.x-now.x)/(.055+abs(prior.x)+abs(now.x));
   float trust=mix(.87,.53,smoothstep(.15,8.,speed))*(1.-smoothstep(.003,.045,error));
   trust*=1.-.91*smoothstep(.17,.8,reactive);
   // Luminance-weighted blending limits high-energy outliers.
   trust*=min(1.,(1.+now.x)/(1.+max(0.,clipped.x)));
   gl_FragColor.rgb=max(vec3(0.),mix(c,rgb(clipped),trust));
 }`,Yx=jp+`
 uniform sampler2D resolved;
 uniform float exposure;
 void main(){
   vec4 c=texture2D(resolved,st);
   gl_FragColor=vec4(c.rgb,1.);
   if(exposure<=0.||c.w*inverseRange.y>.999)return;
   vec3 v=flowAt(c.w);
   vec2 velocity=(v.xy-jitterDelta)/pixel;
   float speed=length(velocity);
   // Suppress parked-camera shimmer and teleports at the ends of traffic lanes.
   if(v.z<=0.||speed*exposure<.73||speed>180.)return;
   vec2 reach=pixel*velocity*min(exposure,11./speed);
   vec3 sum=c.rgb;
   float weights=1.;
   for(int i=-3;i<=3;i++){
     if(i==0)continue;
     vec4 tap=texture2D(resolved,st+reach*(float(i)/6.));
     float w=1.-smoothstep(.006,.048,abs(tap.w-c.w)/max(.2,c.w));
     sum+=w*tap.rgb;
     weights+=w;
   }
   gl_FragColor.rgb=sum/weights;
 }`,Xx=`
 #include <common>
 #include <skinning_pars_vertex>
 uniform mat4 previousWorld;
 uniform highp sampler2D previousPose;
 varying vec4 priorClip;
 mat4 oldMatrix(int id){
   return mat4(texelFetch(previousPose,ivec2(0,id),0),texelFetch(previousPose,ivec2(1,id),0),
               texelFetch(previousPose,ivec2(2,id),0),texelFetch(previousPose,ivec2(3,id),0));
 }
 void main(){
   #include <skinbase_vertex>
   #include <begin_vertex>
   #include <skinning_vertex>
   vec4 p=vec4(transformed,1.);
   #ifdef USE_SKINNING
     mat4 oldSkin=oldMatrix(int(skinIndex.x))*skinWeight.x;
     if(skinWeight.y>0.)oldSkin+=oldMatrix(int(skinIndex.y))*skinWeight.y;
     if(skinWeight.z>0.)oldSkin+=oldMatrix(int(skinIndex.z))*skinWeight.z;
     if(skinWeight.w>0.)oldSkin+=oldMatrix(int(skinIndex.w))*skinWeight.w;
     priorClip=previousWorld*(oldSkin*skinVertex);
   #else
     priorClip=previousWorld*(oldMatrix(gl_InstanceID)*p);
     p=instanceMatrix*p;
   #endif
   gl_Position=projectionMatrix*modelViewMatrix*p;
 }`,Qp=`
 varying vec4 priorClip;
 uniform vec2 pixel;
 void main(){
   vec2 oldUV=priorClip.xy/max(priorClip.w,1.e-5)*.5+.5;
   vec2 delta=oldUV-gl_FragCoord.xy*pixel;
   gl_FragColor=vec4(clamp(delta,-2.,2.),priorClip.w,1./gl_FragCoord.w);
 }`;function Zx(i,e){let t=i.geometry.getAttribute("position"),n=new gt;n.setIndex(i.geometry.index.clone());let s=t.clone(),o=t.clone();n.setAttribute("position",s),n.setAttribute("earlier",o);let r=new De,a=new ct({uniforms:{previousWorld:{value:r},pixel:e},side:It,vertexShader:`uniform mat4 previousWorld;attribute vec3 earlier;varying vec4 priorClip;
  void main(){
   priorClip=previousWorld*vec4(earlier,1.);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:Qp}),c=new At(n,a);return c.matrixAutoUpdate=c.matrixWorldAutoUpdate=c.frustumCulled=!1,{proxy:c,prepare(){c.matrixWorld.copy(i.matrixWorld),s.array.set(t.array),s.needsUpdate=!0},remember(l){r.multiplyMatrices(l,i.matrixWorld),o.array.set(t.array),o.needsUpdate=!0},dispose(){a.dispose(),n.dispose()}}}function Kx(i,e){if(i.userData.textile)return Zx(i,e);let t=i.isSkinnedMesh,n=t?i.skeleton.bones.length:i.instanceMatrix.count,s=new Rn(new Float32Array(n*16),4,n,on,xn),o=new De,r=new ct({vertexShader:Xx,fragmentShader:Qp,side:i.material.side,uniforms:{previousWorld:{value:o},previousPose:{value:s},pixel:e}}),a=t?new _r(i.geometry,r):new fs(i.geometry,r,n);return t?a.skeleton=i.skeleton:a.instanceMatrix.setUsage(Br),a.matrixAutoUpdate=a.matrixWorldAutoUpdate=a.frustumCulled=!1,{proxy:a,prepare(){a.matrixWorld.copy(i.matrixWorld),t?(a.bindMatrix.copy(i.bindMatrix),a.bindMatrixInverse.copy(i.bindMatrixInverse)):(a.count=i.count,a.instanceMatrix.array.set(i.instanceMatrix.array),a.instanceMatrix.needsUpdate=!0)},remember(c){o.multiplyMatrices(c,i.matrixWorld),t&&o.multiply(i.bindMatrixInverse);let l=t?i.skeleton.boneMatrices:i.instanceMatrix.array;s.image.data.set(l.subarray(0,n*16)),s.needsUpdate=!0},dispose(){s.dispose(),r.dispose(),t||a.dispose()}}}var Jp=[[0,-1/6],[-1/4,1/6],[1/4,-7/18],[-3/8,-1/18],[1/8,5/18],[-1/8,-5/18],[3/8,1/18],[0,7/18]],ud=(i=!1)=>new Ut(1,1,{type:dt,depthBuffer:i,minFilter:i?tn:bt,magFilter:i?tn:bt});function dd(i,e,t,n){let s=new Sn,o=new di,r=ud(!0),a=[ud(),ud()],c=new vr,l=new Map;c.matrixWorldAutoUpdate=!1;let h=new Ie,f=new De,d=new De,u=new De,m=new z,x=new vn,g=new oe,p=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),b={ranges:{value:n.depthTexture},motion:{value:null},hasMotion:{value:!1},inverseRange:{value:new oe},pixel:{value:new oe},valid:{value:!1},toPrevious:{value:new De},jitterDelta:{value:new oe},current:{value:null},history:{value:null},resolved:{value:null},exposure:{value:0}},_=U=>new ct({uniforms:b,vertexShader:Wx,fragmentShader:U,depthTest:!1,depthWrite:!1}),S=_(zx),A=_(Yx),v=0,T=0,C=0,y,M,E=0;return s.invalidate=()=>{v=0},s.setSize=(U,I)=>{if(!(r.width===U&&r.height===I&&b.pixel.value.x>0)){r.setSize(U,I);for(let G of a)G.setSize(U,I);b.pixel.value.set(1/U,1/I),v=0}},s.draw=(U,I,G,V,B)=>{t.updateMatrixWorld();let L=performance.now(),q=L-E,w=V?2:+G;(y!==I||w!==M||q>480||m.distanceToSquared(t.position)>625||Math.abs(x.dot(t.quaternion))<.966)&&(v=0);let R=v>0,[P,O]=R&&!p?.matches&&B?Jp[v%Jp.length]:[0,0],k=P*b.pixel.value.x,X=O*b.pixel.value.y;f.copy(t.projectionMatrix),t.projectionMatrix.elements[8]-=2*k,t.projectionMatrix.elements[9]-=2*X,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),d.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),b.toPrevious.value.copy(d).invert().premultiply(R?u:d),b.jitterDelta.value.set(g.x-k,g.y-X),b.inverseRange.value.set(1/t.near,1/t.far),b.valid.value=R,b.exposure.value=R&&!p?.matches?Math.min(.43,12/Math.max(1,q)):0;try{U.render()}finally{t.projectionMatrix.copy(f),t.projectionMatrixInverse.copy(f).invert()}u.copy(d),m.copy(t.position),x.copy(t.quaternion),g.set(k,X),y=I,M=w,E=L,v++},s.render=(U,I,G)=>{T++;let V=!1;e.traverseVisible(B=>{if(!(B.userData.textile||B.isSkinnedMesh||B.isInstancedMesh&&B.instanceMatrix.usage===Br)||B.userData.skipAO||B.material.transparent||!B.layers.test(t.layers))return;let L=l.get(B);L||(L=Kx(B,b.pixel),c.add(L.proxy),l.set(B,L)),L.proxy.visible=b.valid.value&&L.frame===T-1,L.frame=T,L.proxy.visible&&(V=!0,L.prepare())});for(let[B,L]of l)L.frame!==T&&(c.remove(L.proxy),L.dispose(),l.delete(B));if(V){let B=U.getClearAlpha();U.getClearColor(h),U.setRenderTarget(r);try{U.setClearColor(0,0),U.autoClear||U.clear(),U.render(c,t)}finally{U.setClearColor(h,B)}}for(let B of l.values())B.remember(d);b.hasMotion.value=V,b.motion.value=V?r.texture:null,b.current.value=G.texture,b.history.value=v?a[1-C].texture:null,o.material=S,U.setRenderTarget(a[C]),o.render(U),b.resolved.value=a[C].texture,o.material=A,U.setRenderTarget(I),o.render(U),C=1-C},s.dispose=()=>{for(let U of l.values())U.dispose();l.clear(),c.clear(),r.dispose(),a.forEach(U=>U.dispose()),S.dispose(),A.dispose(),o.dispose()},s}function $p(i){return new Js({uniforms:{tDiffuse:{value:null},rangeBuffer:{value:i},lens:{value:new $e},pixel:{value:new oe}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 varying vec2 st;
 uniform sampler2D tDiffuse,rangeBuffer;
 uniform vec4 lens;
 uniform vec2 pixel;
 float inverseZ(vec2 p){
  float d=texture2D(rangeBuffer,p).r;
  return mix(lens.x,lens.y,d);
 }
 void main(){
  vec3 original=texture2D(tDiffuse,st).rgb;
  float viewZ=inverseZ(st);
  float blur=clamp(abs(viewZ-lens.z)*lens.w-.14,0.,7.8);
  vec3 c=original;
  if(blur>.28){
   vec2 vec=vec2(.91,.417);
   vec3 color=original;
   float amount=1.;
   mat2 rot=mat2(-.737369,.67549,-.67549,-.737369);
   for(int j=0;j<16;++j){
    vec=rot*vec;
    vec2 p=st+sqrt((float(j)+.4)/16.)*vec*pixel*blur;
    float z=inverseZ(p);
    float co=abs(z-lens.z)*lens.w;
    float k=mix(.067,1.,smoothstep(.04,.49,co))*smoothstep(-.05,-.002,viewZ-z);
    color+=min(texture2D(tDiffuse,p).rgb,vec3(18.))*k;
    amount+=k;
   }
   c=mix(original,color/amount,smoothstep(.28,.85,blur));
  }
  gl_FragColor=vec4(c,1.);
 }`})}function e0(i){let e=i.material;e.fragmentShader=`uniform float nightMix; uniform float filmFrame;
`+e.fragmentShader.replace("gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );",`
  vec3 a=ApplyFXAA(tDiffuse,resolution.xy,vUv).rgb;
  vec2 centered=vUv-.5;
  float radius=dot(centered,centered);
  vec3 b=(texture2D(tDiffuse,vUv+resolution*vec2(1.,0.)).rgb+
          texture2D(tDiffuse,vUv-resolution*vec2(1.,0.)).rgb+
          texture2D(tDiffuse,vUv+resolution*vec2(0.,1.)).rgb+
          texture2D(tDiffuse,vUv-resolution*vec2(0.,1.)).rgb)*.25;
  // Keep edges crisp after a temporal resolve without ringing around lit signs.
  vec3 detail=a-b;
  float contrast=dot(abs(detail),vec3(.2126,.7152,.0722));
  a+=detail*(.22-.175*smoothstep(.036,.202,contrast));
  float y=dot(a,vec3(.2126,.7152,.0722));
  // Cool sky fill, warm practical lighting and a restrained print shoulder.
  a=mix(vec3(y),a,.945);
  float low=1.-smoothstep(.02,.58,y);
  a+=mix(vec3(.004,.012,.02),vec3(.008,.015,.033),nightMix)*low;
  a+=vec3(.012,.001,-.012)*smoothstep(.49,1.,y);
  // Roll off in the toe and shoulder instead of hard clipping dark masonry.
  a+=.085*(a-.39)*a*(1.-a);
  a=clamp(a,0.,1.);
  a*=1.-(.19+.087*nightMix)*radius-.17*radius*radius;
  float d=fract(52.982*fract(dot(gl_FragCoord.xy+vec2(filmFrame*1.549,filmFrame*.917),vec2(.06711056,.00583715))));
  a+=(d-.5)*(.008+.005*nightMix)*(.34+2.64*y*(1.-y));
  gl_FragColor=vec4(a,1.);
 `),e.uniforms.nightMix={value:0},e.uniforms.filmFrame={value:0}}var Jx={1:[.05,.44,1],2:[.06,.94,.96],3:[1,.23,.45],4:[.08,1,.51],5:[.96,.05,.26],6:[1,.46,.32],7:[1,.63,.38],8:[1,.78,.16],9:[.01,.96,.96],10:[.06,.21,1],11:[.98,.72,.54],12:[1,.63,.29],13:[1,.2,.15],14:[1,.26,.18],15:[1,.32,.45],16:[.07,.33,1],17:[1,.11,.32],18:[1,.71,.37],19:[1,.66,.29],20:[1,.27,.09]};function t0(i,e,t,n){let s=i.material,o=s.metalness>.45,r=s.name==="roof",a=e===19&&["Finish_111519","Finish_181d23","Finish_242930"].includes(s.name),c=!o&&!r&&[1,3,9,14].includes(e)&&s.color.g>s.color.r*.95;if(s.name.includes("neon")){s.emissiveIntensity=t?/e6d0ac|e6bc90/.test(s.name)?.59:s.name==="neon"?1.78:2.83:.15;return}o&&(s.roughness=.33,s.metalness=.66,s.envMapIntensity=1.1),a&&(s.roughness=.26,s.metalness=.086,s.envMapIntensity=1.42),c&&(s.roughness=.49,s.envMapIntensity=.72),s.customProgramCacheKey=()=>"wall2026",s.onBeforeCompile=l=>{let h=`varying vec3 pointM,dirM;varying vec4 faceData;
`;l.vertexShader=h+`attribute vec4 edgeData;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   pointM=position;dirM=normal;faceData=edgeData;`),Object.assign(l.uniforms,{materialInfo:{value:[+(c||a),+o,+t,+r]},sizeInfo:{value:[n.x/2,n.y,n.z/2,e===5?9.4:0]},isBank:{value:+(e===19)},tint:{value:Jx[e]},lampSpec:{value:[0,+(s.name==="gold"),0,0]}}),l.fragmentShader=h+`
  uniform vec3 tint; uniform vec4 materialInfo,sizeInfo,lampSpec;uniform float isBank;
  float cutNoise(vec2 p) {
    vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  float field(vec2 v) {
    vec2 k=floor(v),q=fract(v);q=q*q*(3.-2.*q);
    return mix(mix(cutNoise(k),cutNoise(k+vec2(1,0)),q.x),mix(cutNoise(k+vec2(0,1)),cutNoise(k+vec2(1,1)),q.x),q.y);
  }
  `+l.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    float tile=materialInfo.x,brass=materialInfo.y,sunset=materialInfo.z,roof=materialInfo.w;
    vec3 axis=normalize(dirM);
    bool top=abs(axis.y)>.75;
    vec2 meters=top?pointM.xz:vec2(pointM.x*axis.z-pointM.z*axis.x,pointM.y);
    vec2 panel=meters/mix(vec2(1.17,.69),vec2(.454,.36),tile);
    vec2 scaleP=max(vec2(.0001),fwidth(panel));
    float sharp=1.-smoothstep(.08,.7,max(scaleP.x,scaleP.y));
    vec2 d=fract(panel+.5)-.5;
    vec2 groove=smoothstep(vec2(.003),vec2(.009)+scaleP*.95,abs(d));
    float mortar=.093*sharp*(1.-min(groove.x,groove.y))*(1.-brass)*(1.-roof);
    mortar*=1.-.99*lampSpec.w;if(isBank>.5)mortar*=tile*.86;
    bool marble=lampSpec.z>.5&&pointM.y<3.68&&pointM.z>19.8&&abs(pointM.x+1.092)<4.6&&tile<.5&&brass<.5;
    if(marble)mortar*=.09;
    float k=cutNoise(floor(panel)+floor(dot(pointM,axis)));
    float streak=field(meters*vec2(6.5,.31))*.58+field(meters*vec2(17.8,.74))*.42;
    float bloomM=field(meters*.48);
    float oxidation=(.5-streak)*.12+(.5-bloomM)*.19;
    float splash=(1.-smoothstep(.01,1.15,pointM.y))*(.26+.22*streak);
    diffuseColor.rgb*=(1.+(k-.5)*(.045+.10*tile)*sharp*(1.-brass)-oxidation-splash)*(1.-.39*mortar);
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.92,1.,1.28),tile*.67);
    if(marble){
     vec2 m=meters*3.9;
     float stone=field(m*8.1);
     float thread=field(m*.72+field(m*1.76)*1.22+.14*field(m*7.));
     diffuseColor.rgb*=.61+stone*.67+1.6*exp(-84.*abs(thread-.67));
    }
    if(brass>.5)diffuseColor.rgb*=mix(vec3(.55,.55,.49),vec3(1.18,1.12,1.05),smoothstep(.26,.71,streak));
    vec2 edgeDistance=.5*faceData.zw-abs(faceData.xy);
    vec2 fw=max(fwidth(faceData.xy),vec2(.00001));
    vec2 roundOver=sign(faceData.xy)*(1.-smoothstep(vec2(.0),fw*.75+mix(.012,.004,brass),edgeDistance));
    roundOver*=1.-smoothstep(.022,.115,fw);
    if(faceData.z<=.001)roundOver=vec2(0.);
    diffuseColor.rgb*=1.+.06*max(abs(roundOver.x),abs(roundOver.y));
  `).replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(roughnessFactor+.08*streak+.18*mortar+.06*(k-.5)*sharp,.17,.98);
  `).replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    vec2 bevel=roundOver*.55-sign(d)*(1.-groove)*mortar*.38;
    vec3 eRight=normalize(abs(axis.y)>.998?vec3(1.,0.,0.):cross(vec3(0.,1.,0.),axis));
    vec3 eUp=cross(axis,eRight);
    normal=normalize(normal+mat3(viewMatrix)*(eRight*bevel.x+eUp*bevel.y));
  `).replace("#include <opaque_fragment>",`
    if(sunset>.5){
     float v=pointM.y;
     float front=smoothstep(sizeInfo.z-2.4,sizeInfo.z+.2,pointM.z);
     float pier=pow(.5+.5*cos((pointM.x-sizeInfo.x+.35)*1.89),5.);
     float band=exp(-abs(v-4.14)*1.55);
     float ascent=exp(-max(0.,v-3.9)*.215)*smoothstep(.2,3.9,v);
     float fringe=exp(-abs(v-sizeInfo.y*.84)*.56);
     vec3 under=vec3(.09,.14,.26)*(.31+.29*front);
     under+=vec3(1.,.54,.29)*exp(-abs(v-2.)*.65)*(.39+1.51*pier);
     under+=front*(tint*(.45*ascent+band*1.1+fringe*.34)+pier*ascent*vec3(1.2,.73,.42));
     outgoingLight+=diffuseColor.rgb*under*(1.-roof);
    }
    #include <opaque_fragment>`)}}var Xh=class extends Qa{constructor(e){super(e),this.type=dt}parse(e){let r=function(C,y){switch(C){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(y||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(y||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(y||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(y||""))}},f=function(C,y,M){y=y||1024;let U=C.pos,I=-1,G=0,V="",B=String.fromCharCode.apply(null,new Uint16Array(C.subarray(U,U+128)));for(;0>(I=B.indexOf(`
`))&&G<y&&U<C.byteLength;)V+=B,G+=B.length,U+=128,B+=String.fromCharCode.apply(null,new Uint16Array(C.subarray(U,U+128)));return-1<I?(M!==!1&&(C.pos+=G+I+1),V+B.slice(0,I)):!1},d=function(C){let y=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,E=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,U=/^\s*FORMAT=(\S+)\s*$/,I=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,G={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},V,B;for((C.pos>=C.byteLength||!(V=f(C)))&&r(1,"no header found"),(B=V.match(y))||r(3,"bad initial token"),G.valid|=1,G.programtype=B[1],G.string+=V+`
`;V=f(C),V!==!1;){if(G.string+=V+`
`,V.charAt(0)==="#"){G.comments+=V+`
`;continue}if((B=V.match(M))&&(G.gamma=parseFloat(B[1])),(B=V.match(E))&&(G.exposure=parseFloat(B[1])),(B=V.match(U))&&(G.valid|=2,G.format=B[1]),(B=V.match(I))&&(G.valid|=4,G.height=parseInt(B[1],10),G.width=parseInt(B[2],10)),G.valid&2&&G.valid&4)break}return G.valid&2||r(3,"missing format specifier"),G.valid&4||r(3,"missing image size specifier"),G},u=function(C,y,M){let E=y;if(E<8||E>32767||C[0]!==2||C[1]!==2||C[2]&128)return new Uint8Array(C);E!==(C[2]<<8|C[3])&&r(3,"wrong scanline width");let U=new Uint8Array(4*y*M);U.length||r(4,"unable to allocate buffer space");let I=0,G=0,V=4*E,B=new Uint8Array(4),L=new Uint8Array(V),q=M;for(;q>0&&G<C.byteLength;){G+4>C.byteLength&&r(1),B[0]=C[G++],B[1]=C[G++],B[2]=C[G++],B[3]=C[G++],(B[0]!=2||B[1]!=2||(B[2]<<8|B[3])!=E)&&r(3,"bad rgbe scanline format");let w=0,R;for(;w<V&&G<C.byteLength;){R=C[G++];let O=R>128;if(O&&(R-=128),(R===0||w+R>V)&&r(3,"bad scanline data"),O){let k=C[G++];for(let X=0;X<R;X++)L[w++]=k}else L.set(C.subarray(G,G+R),w),w+=R,G+=R}let P=E;for(let O=0;O<P;O++){let k=0;U[I]=L[O+k],k+=E,U[I+1]=L[O+k],k+=E,U[I+2]=L[O+k],k+=E,U[I+3]=L[O+k],I+=4}q--}return U},m=function(C,y,M,E){let U=C[y+3],I=Math.pow(2,U-128)/255;M[E+0]=C[y+0]*I,M[E+1]=C[y+1]*I,M[E+2]=C[y+2]*I,M[E+3]=1},x=function(C,y,M,E){let U=C[y+3],I=Math.pow(2,U-128)/255;M[E+0]=Ei.toHalfFloat(Math.min(C[y+0]*I,65504)),M[E+1]=Ei.toHalfFloat(Math.min(C[y+1]*I,65504)),M[E+2]=Ei.toHalfFloat(Math.min(C[y+2]*I,65504)),M[E+3]=Ei.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let p=d(g),b=p.width,_=p.height,S=u(g.subarray(g.pos),b,_),A,v,T;switch(this.type){case xn:T=S.length/4;let C=new Float32Array(T*4);for(let M=0;M<T;M++)m(S,M*4,C,M*4);A=C,v=xn;break;case dt:T=S.length/4;let y=new Uint16Array(T*4);for(let M=0;M<T;M++)x(S,M*4,y,M*4);A=y,v=dt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:b,height:_,data:A,header:p.string,gamma:p.gamma,exposure:p.exposure,type:v}}setDataType(e){return this.type=e,this}load(e,t,n,s){function o(r,a){switch(r.type){case xn:case dt:r.colorSpace=wi,r.minFilter=bt,r.magFilter=bt,r.generateMipmaps=!1,r.flipY=!0;break}t&&t(r,a)}return super.load(e,o,n,s)}};function pd(i,e){return n0(i,new Xh().parse(e))}function n0(i,{data:e,width:t,height:n}){if(![2,3,4,6].includes(i)){let{toHalfFloat:s,fromHalfFloat:o}=Ei,r=s(68),a=i===1?Float32Array.from({length:32768},(c,l)=>o(l)):null;for(let c=0;c<e.length;c+=4){let l=Math.max(e[c],e[c+1],e[c+2]);if(l>r){let h=o(l),f=(68+100*(1-Math.exp((68-h)/100)))/h;for(let d=c;d<c+3;d++)e[d]=s(o(e[d])*f)}if(a){let h=a[e[c]],f=a[e[c+1]],d=a[e[c+2]],u=h*.21+f*.72+d*.07;e[c]=s((h*.51+u*.11)*.86),e[c+1]=s(f*.57+u*.175),e[c+2]=s(d*.78+u*.57)}}}return{data:e,width:t,height:n}}var Yo;function jx(i){let e=new DataView(i);if(e.getUint32(0)!==1380401713)throw Error("Invalid light map");let t=e.getUint16(4,!0),n=e.getUint16(6,!0),s=t*n;if(!s||s>2048*1024||i.byteLength!==8+s*4)throw Error("Invalid lighting dimensions");if(!Yo){Yo=new Uint16Array(65536);for(let a=0;a<256;a++){let c=Math.pow(2,a-128)/255;for(let l=0;l<256;l++)Yo[256*a+l]=Ei.toHalfFloat(Math.min(l*c,65504))}}let o=new Uint8Array(i,8),r=new Uint16Array(s*4);for(let a=0,c=0;a<n;a++){let l=0,h=0,f=0,d=0;for(let u=0;u<t;u++,c++)l=l+o[c]&255,h=h+o[c+s]&255,f=f+o[c+2*s]&255,d=d+o[c+3*s]&255,r[4*c]=Yo[(d<<8)+(l+h&255)],r[4*c+1]=Yo[(d<<8)+h],r[4*c+2]=Yo[(d<<8)+(f+h&255)],r[4*c+3]=15360}return{width:t,height:n,data:r}}async function i0(i,e,t){if(!t)return pd(i,e);let n=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),s=await new Response(n).arrayBuffer();return n0(i,jx(s))}var s0=["Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSAxNiArWCAzMgqxttWAp63NgKuy04Czut2AuMDjgK222YCzu96AsLjagIWQtYCAjbOAp7PcgMLM9YC2weqAeom0gIOk/H9ykul/VHTLf4qo/n9caZOAlaDHgJ2nzIB7hquAa3abgGhzl4BSXYCAV2+2fzdQl381TZR/OFCWfz5WnH9iaouAr7PTgJen43+fr+p/tMP7f6a1739eZIGAZ2+NgFtkhIBWYYKAXWmMgK2434CCh52Ba3GIgXeJu4A8U4uARV6agEBbnIBkfsGAo6vJgYyUsIGMkqqBh4yjgXJ3jYFscYeBdYKugH6JsoB9l+d/QFmlfzxUnX86UJV/QFWYf1tigoCtvfx/rLv+f19niYB4hsR/nqjnf6Kt639uc5OAWGCDgHZ+pICTnMOATVmBgFVyyH9Ze9d/W4LqfzJKh4A5VqCARWjCgFaB7oBJYJuBrrztgYCKrYFiaoeBb3WSgYKHooGstd2AfIOjgG92lIBpcI+Ak5m9gHuBooBeb7B/TnHvfk5w7H5SYqR/Vmepf217u39WZaZ/S1qbf4mY3X+hsfp/kpjAgLW75IBXYYqAPFaof0VivH9Rddx/L0aFgDlWpIBXfuWAL0eJgT9aqIHLy9iDr7ChiLfC8YFMWIOBZYLUgGRukIGKms2Ago26gHN9pYBud5qAnqvmf4eW1n9BYd1+RGTifkJk6X4/YeV+PF3ffj1e4n5DZu5+P1Oaf2V4wX+Ro+1/fZPif2h/0H85U6Z/RGK9fz9QhIBXhf5/NE+agEBivoBPeeyAMkuPgZii4oFcZYiCQlymgU947IA/X7eANU+VgC9FgYBKbtV/NlKrfytBkH8mOIB/PF/kfjha3H49X+F+JjuJfyQ6h38lOoh/JTuKfyY8i39FWqV/WmCAgHF2loCPou1/OlOqf0Bbs3+BnPJ/hpK6gISVzoBGYayAQ2bBgFB554Bab66BMkyUgVNrroFcapyBZYv0gEVpxIA7VqCAMUiFgG6T/n9+mfN/kKLufz1TpH8lO4l/KD2If1Nipn9+kNF/cYbMf1ZuwH9TbsR/ZX3Nf2yC0X9ogM9/XXjNf6++/n9kf9d/Tm7Mf2qM6385ToWATGShgE5rs4CatfmAaZT5gFttnYFDX5+BXXOogX6g9IBlid+AaInYgEZlroBSaKKAaXaggFlmjoCKpfV/aYTVf09rv3+Ck9V/VG27f4WSxH99j8Z/hZPIf42Zz3+mrNV/pqvQf7+/43/Gxul/pLDjf5Ol4H+fruV/k63wf2Zwj4BwfqSAdYi0gI2n3ICkwv6AYnCMgWp6moFkdJKBZHCIgbXF64Cbr9iAfpK8gHaDp4BmcI+Ao7v2f7bC8H+ut99/rbHSf5mgxn+KlL5/bHadf2dznn9sdqB/cXqlf3+FqH+Ch6d/kJKyf5WXtn+EjrZ/doSyf36Jtn95jcF/orPlf1plhIBgb5GAdIixgIadzYCdsuCApcD1gKG564CesdmAjJu7gHyMrYBmdZeAX2qGgKS05X+Hmcd/jZe9f4ePsX+EiaV/fYKgf292l3+BmOZ+eJDjfmR/2X5ffd1+eZLpfoed8X5MVoB/S1eCf2BpkH93lvl+ZIfwfj5RiH9VaqV/Zn/Ef11/0H9JWoWAQFiRgGR7tYBYdryAbYfEgFZpmYBEV4eAfKH6f1d5y39feLp/a3yvf15unn9UYpB/gZz2fmmE3X6Noet+bIbbfjdKjn40R4x+MUSLfjNHjn44S5J+TWCmfoCQ0X6cq+1+ipvhflJpuH5LZLZ+bYjbflhnk39bbqV/RV6if1Rywn9fg+Z/T2GYgFJoo4BmebGAU2KRgGiJ5H9Ma7t/QFmcfztPh399nfp+fpfnfniL035LXqZ+NEiOfjhKjX5EVZV+Y4DsfWWC7n1mg/B9aob0fTxKgn5SYJl+dIK7foyZ1X6CkdB+Y3W3fk5jqH5Xb7l+cY3ffnKV9n45T4p/RF+lf1t6zX9JWoiAhpLDgJ+o1oBmc52Ado/af1Nqqn9HWpB/f5/6fnOM235ne8F+WmuqfklYkn5yj/59Yn/pfWF+6H2Enfx9RlKCfklVhH5MWIh+Ul6PfmFtn350gbV+hJHHfoWTy35xgr1+XnGwflpwtH5gesZ+aIjffjtOgn9KYJt/Zn/Df1FdgoCGjrOAmJ2/gG10k4COntd/a3qsf1tplH9QW4F/jJ/hfn6OyX5wf7V+YG2gfk5bjH6Cm/p9fJTzfVRfjH5XY5B+W2aTfl5pl35kb51+a3alfnN/sH56h7p+fIq/fneHv35xg75+boPDfnGJz355lOJ+iKf9flFikn9md6t/hJTKf6Sy5n+uuut/nKfVf4KNt39ueZ9/X2mMf6a3936So9x+hJLIfneEt35qd6d+XWqZflRhjn5SXot+aXWifmp2o35seKV+b3uofnJ+rH52grF+eoe3fn2LvX6AjsJ+gZHHfoOUzX6El9N+iJzcfo6k536XrvV+Ul6Df1pmjH9jb5V/anWbf2x3nH9qdJd/ZW6Qf11mhn+svfl+nq3nfpGg1n6FlMh+fIq8fnSBsn5ue6p+anelfmh1on6Bj8B+gY/AfoKPwX6DkMJ+hJHDfoWTxX6Glcd+iJbKfomYzX6Lms9+jJzTfo6e1X6Qodl+k6TdfpWm4H6YqeR+mqznfp2u6X6er+p+n6/qfp6v6H6creZ+mqnifpam3X6Soth+j57Ufoyaz36Jl8t+hpTHfoSSxH6CkMJ+gY/Bfg==","Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSA2NCArWCAxMjgKRFCQgURQkIFEUJCBRFCPgURQkIFEUZCBRFCQgUVQkIFEUJCBQ1CQgUNQj4FDUJCBRFCQgUNQkIFEUJCBRFCQgURQj4FEUI+BRFCOgURRj4FEUZCBRFCPgURRj4FEUZCBRFGQgUNRj4FEUJCBRFCQgURQkIFEUJCBRFCQgURQkIFEUJCBRFCQgURQkYFEUZCBRFGQgURRkIFEUZCBRFGRgURRkIFEUZCBRFGRgURRkIFEUJGBRFGQgUVRkIFEUZGBRFGRgURRkoFFUZGBRVGRgUVRkYFFUZGBRVGRgUVSkYFFUpGBRVGRgUVRkoFFUZKBRVGSgUZRkoFGUpGBRVKSgUVRkoFFUZKBRlGSgUZSkoFGUZKBRlGSgUZSkoFFUpKBRVGSgUVSkYFFUpKBRlKSgUVSkoFFUpGBRVKSgUZSkoFFUpKBRVKSgUZRkoFGUZKBRlGSgUVRkoFGUpGBRlKSgUVRkoFFUpKBRVKRgUVRkoFFUZKBRVGSgUVRkYFGUZGBRVKRgUVRkoFFUZGBRVGRgUVRkoFFUZGBRVGSgUVRkYFFUZGBRFGRgURRkYFFUZKBRFGRgURRkYFFUZGBRFGRgURRkYFEUZGBRFGRgURRkYFEUZGBRFGQgURRkIFEUJGBRFGRgURQkIFEUZCBRFGQgURRkIFEUY+BRFCQgURQkYFDT46BQ0+OgUNPjYFDT46BQk+OgUNPjYFDT46BQk+OgUNPjoFCT46BQk+NgUNPjoFDT42BQ0+OgUJPjoFDT46BQ0+OgUNPjoFDT46BQ0+OgUNPjoFDUI6BQ1COgURQjoFEUI6BRFCPgUNPj4FDUI+BQ1CPgUNQkIFDUI+BRFCPgURQkIFEUJCBRFCPgURQkIFEUJCBRFGQgURRkIFEUZGBRFGQgURRkYFEUZGBRVGRgURRkYFFUZGBRVGRgUVRkoFGUZGBRVKSgUVSkoFGUpKBRlKSgUZSkoFGUpKBRlKSgUZSk4FHUpOBRlKTgUdSk4FHU5OBR1OUgUdTk4FHU5OBSFOUgUdTlIFHU5SBSFOUgUhTlIFIU5SBSFOVgUdUlIFIVJSBSFSUgUhUlIFIVJWBSFSVgUhUlYFIVJWBSFSVgUhUlYFIVJWBSFSVgUhUlYFHVJWBSFSVgUhUlYFIVJWBR1SVgUdUlYFHVJWBR1OUgUdTlYFGU5SBR1OUgUZTlIFGU5SBRlOUgUZTlIFGU5OBRlKTgUZSk4FGUpOBRlKTgUZSkoFGUpKBRVKSgUVSkoFFUpKBRVGSgUVRkoFFUZGBRFGRgURRkYFEUZCBRFGQgURRkIFEUJCBRFCPgURQj4FDUI+BQ1CPgURQj4FDT4+BQ1COgUNPjoFDT46BQ0+OgUNOjIFCTouBQk6LgUJOi4FCTouBQk6LgUJOi4FCTouBQU6LgUJOi4FCTouBQk6LgUFOi4FCToyBQk6MgUJOjIFCToyBQk6NgUJOjYFCT42BQk+OgUJPjoFCT42BQ0+OgUJPjoFDT46BQ0+OgUNQjoFCUI6BQ1CPgUNQj4FDUI+BQ1CPgUNQj4FDUI+BQ1CQgURQkIFEUJCBRFGQgURRkIFEUZGBRVGQgURRkYFEUZGBRVGRgUVRkYFFUZKBRVKSgUVSkoFGUpKBRlKTgUZSk4FGU5OBRlOUgUdTlIFHU5SBSFOUgUhUlIFIVJWBSVSVgUlUlYFJVJWBSVWVgUpVlYFKVZaBSlWWgUpVloFLVZaBS1aXgUtWl4FLVpeBS1aXgUtWmIFMVpiBTFaYgUxXmIFMV5mBTFeZgUxXmYFMV5mBTFeZgUxXmYFLV5mBS1eZgUtXmYFLV5mBS1eagUpXmoFKVpmBSlaZgUpWmIFKVpiBSlWYgUlVl4FJVZeBSVWXgUhVl4FJVZeBSFSVgUhUloFHVJWBR1SVgUdTlIFHU5OBR1OTgUdTk4FHUpOBRlKSgUZSkoFGUpKBRlKRgUVRkYFFUZGBRVGQgURRkIFEUY+BRFCPgURQjoFEUI6BRFCOgURPjYFET42BRE+NgUNPjYFDT4yBQ0+MgUNPjIFDToyBQ06LgUNOioFCToqBQk6KgUJOioFCToqBQk6KgUFOioFCTYqBQU2KgUFNioFBTYqBQU2KgUFNioFBTYqBQU2KgUFNi4FBTouBQU6MgUFOjIFBTo2BQk6NgUJOjoFBT46BQU+OgUJPjoFCT46BQk+OgUJPjoFCT46BQlCOgUNQj4FDUI+BQ1CPgUNQj4FDUJCBQ1CQgURRkIFEUZCBRFGRgURRkYFEUZGBRVGRgUVRkoFFUZKBRVKSgUZSkoFGUpOBR1KTgUdTk4FHU5SBR1OUgUhUlYFIVJWBSVSVgUlVloFKVZaBS1WWgUtVloFLVpaBTFaXgUxWl4FNV5iBTVeYgU5XmIFOWJmBTliZgU9YmoFPWZqBT1magVBZmoFQWZuBUFmcgVBam4FQWpyBUFqcgVBanIFQWpyBUFqcgVBanYFQWp2BUFqdgVBanYFQWp2BUFqdgU9anYFPWpyBTlqcgU5ZnIFOWZuBTlmbgU5YmoFNWJqBTViZgUxXmYFMV5iBTFaYgUtWl4FLVpaBSlWWgUpVlYFKVZWBSVSVgUlUlIFJVJOBSFOTgUhTkoFHU5KBR1KSgUdSkYFGUpGBRlKRgUZRkIFFUZCBRVCPgUVRj4FFUI6BRFCNgURQjYFEUI2BRE+NgURPjYFET4yBRE+MgUNPjIFDT4uBQ06LgUNOi4FDTouBQ06LgUNOioFDToqBQ06KgUJOioFCToqBQk6KgUJOiYFCTYqBQk2JgUFNiYFCTYmBQU2JgUFNioFBToqBQU2LgUFOi4FBToyBQk6MgUJOjIFCT4yBQk+MgUJPjIFCT42BQk+NgUJPjYFCT42BQk+NgUJPjYFDT42BQ0+OgUNPjoFDUI6BQ1CPgUNQj4FDUI+BRFCQgURRkIFEUZGBRFGRgUVRkoFFUpKBRVKSgUZSk4FGUpOBR1OUgUdTlIFHU5WBR1SVgUhUlYFJVJaBSlWWgUpVloFLVpeBTFaXgU1XmIFNV5iBTliZgU9YmoFQWZqBUFmbgVFanIFRWpyBUludgVNbnYFTXJ6BVFyfgVRcn4FUXaCBVV2ggVVdoYFWXqGBVl6hgVZeoYFWXqGBVl6hgVZeooFWXqKBVV6igVZeooFVXqKBVV6igVVeooFUXqKBVF6igVNdoYFTXaCBU12ggVJcn4FSXJ6BUluegVFbnYFQWpyBUFqcgU9Zm4FPWZuBT1magU5YmYFNV5mBTVeXgUxXl4FMVpaBS1aWgUtVlYFKVZSBSlSTgUlUk4FIU5KBSFOSgUdSkYFHUpGBRlKQgUZRkIFGUZCBRlGPgUVRjoFFUI2BRVCNgUVQjYFFUI2BRVCNgUVPjIFET4yBRE+MgURPi4FET4uBQ0+LgURPjIFET4uBRE+LgURPi4FDT4uBQ0+LgUNPi4FDToqBQ06KgUJOioFCToqBQk6KgUJOioFCToqBQk6KgUJOi4FCTouBQk6MgUJOjIFCT4yBQk+NgUJPjYFCT4yBQk+MgUJPjIFDT42BQ0+NgUNPjYFDT42BQ0+NgUNPjYFDT46BQ1COgUNQjoFEUI6BRFCPgURQj4FEUZCBRFGRgUVSkYFFUpKBRlKTgUZSk4FGU5OBR1OUgUdTlIFIVJWBSFSWgUhUloFJVZeBSlWXgUtWl4FMV5iBTFeYgU5YmYFPWJqBUFmbgVBanIFSWp2BU1uegVRcn4FVXaCBVl2hgVdeoYFXX6KBWF+jgVlgpIFaYKWBWmGlgVphpoFbYqaBXGKngVxip4FcY6iBXWOogVxjqYFcY6mBXGOogVxjqYFcY6iBXGOogVtjqIFbY6iBW2OogVpiqIFaYqiBWWKngVlhpoFYYaWBWGCkgVdfpIFWX6OBVl6igVVeoYFUXaCBU1yfgVNcnoFSW52BUVqdgVFanIFQWZuBT1mZgU5YmYFOV5iBTVeXgUxWloFMVpaBS1WUgUpUk4FJVJOBSVSSgUhTkoFIU5GBR1KRgUZSkIFGUZCBRlGQgUZRj4FGUY6BRlGNgUVRjYFFUI2BRVCNgUVQjYFFUIyBRVCMgURQjIFEUIuBRVCNgUVQjYFFUI2BRVCMgUVQjYFEUIyBRFCMgURPjIFET4yBQ0+LgUNPi4FDT4uBQ0+MgUNPjIFDT4yBQ0+MgUJPjIFDT42BQ1CNgUNQjoFDUI6BRFCOgUNQjYFDUI2BQ1CNgURQjYFEUI2BRFCNgURQjYFEUI6BRFCOgURQjoFFUI6BRFCPgUVRj4FFUY+BRVGQgUVRkIFFUpGBRlKRgUdTk4FHU5SBR1OUgUhUlYFIVJWBSFWWgUlVloFJVpeBSlaYgUtXmYFMV5mBTViagU5Ym4FPWZyBUVqdgVJbnoFTXJ+BVV2ggVZeoYFYX6KBWGCkgVpgpYFbYqaBXGKngV1jqIFeZKqBX2WrgWBmq4FhZq2BYmetgWJoroFjaK+BY2mvgWRpsIFjabCBZGmwgWRpsIFkabGBY2mxgWNpsIFjabCBYmmwgWJosIFhaK+BYWivgWBnr4FgZ66BX2atgV5lrIFdZauBXWSqgVxjqYFbYqeBWmKmgVlhpYFYYKSBV1+igVZfoYFVXqCBVF2fgVNcnoFSW52BUVqcgVBamoFQWZqBT1iZgU5YmIFNV5eBTFaWgUtVlIFKVZSBSlSTgUlUkoFJU5KBSFOSgUhTkYFHUpGBR1KRgUdSkIFHUo+BR1KPgUZSjoFGUY6BRlGOgUZRjYFGUY2BRVGNgUVQjYFHUo6BR1KOgUZRj4FGUY6BRlGOgUZRjoFFUY2BRVGNgUVRjYFFUI2BRVCNgURQjYFEUI2BRFCNgURQjoFEUI6BRFGOgUVRjoFFUY+BRVGPgUVRj4FFUY+BRVGPgUVRj4FFUY+BRVGPgUVRjoFFUY6BRVGOgUVRj4FFUY+BRVGPgUVRj4FGUY+BRlGPgUZSkIFGUpCBRlKRgUdSkYFHU5KBR1OUgUhUlYFJVZaBSVWXgUpWmIFLVpmBS1eagUxXm4FMWJuBTVmcgU9anYFQWp2BUVuegVNcn4FUXaGBVl6igVhfo4FZYKWBW2KmgVxjqIFeZKqBX2WrgWFmrYFiaK6BZGmwgWVqsYFma7OBZ2y0gWhttYFpbbaBam63gWtvuIFsb7mBbG+5gWxwuYFscLmBbHC6gWxwuoFscLqBa3C6gWtvuoFqb7mBam+4gWluuIFobreBZ222gWdstYFma7SBZWuzgWRqsoFjabGBYmiwgWFnroFfZqyBXmWrgV1kqoFcY6iBW2KngVlhpYFYYKSBV1+igVZeoYFVXZ+BVFyegVJcnYFSWpyBUVqagVBZmYFOWJiBTVeXgUxXloFMVpWBS1WUgUpVlIFKVJOBSVSTgUlUkoFJU5KBSFSRgUlTkYFIU5GBSFORgUhTkIFIU5CBSFKPgUdSj4FHUo+BR1KPgUhTkIFIU5CBSFOQgUhTkIFIU5CBR1OPgUdSkIFHUo+BR1KPgUZSj4FGUo+BRlKPgUZSkIFGUpCBRlKQgUZSkIFGU5CBRlOQgUZTkYFHU5GBR1ORgUdTkYFHU5GBR1ORgUdSkYFGUpCBRlKQgUZSkIFHUpCBR1KQgUdSkIFHUpCBR1KQgUdSkIFHUpGBR1KRgUhTkYFIU5KBSFOSgUhUk4FJVJSBSVWWgUpWl4FLVpmBTFebgU1YnIFNWZ2BTlqegU9bn4FRW6CBUlyhgVRdoYFVXqOBV1+kgVhgpYFaYqeBXGOogV5kqoFgZqyBYmiugWRpsIFmarOBaGy0gWpttoFrb7mBbXC6gW5xvIFwc76BcXS/gXN1wIFzdsKBdHbCgXV3w4F1d8SBdnjEgXZ4xYF2eMSBdXjEgXV4xIF1d8SBdHfEgXR2w4FzdsKBcXXBgXF1wIFwc7+Bb3K+gW5yvYFscbuBa3C6gWpvuIFpbreBZ221gWZstIFkarKBY2mwgWForoFgZ62BXmWrgV1kqYFbY6eBWmGlgVhgo4FXX6KBVV6ggVRdn4FTXJ2BUlucgVFam4FQWZmBT1iZgU5Yl4FNV5eBTFaWgUxWlYFLVpWBS1WUgUtVlIFKVZSBSlWTgUpVk4FKVZOBSlWSgUpUkoFJVJKBSVSSgUlUkYFIVJGBSlWTgUpVk4FKVZKBSlWSgUlUkoFJVJKBSVSSgUhUkYFIVJGBSFSRgUhUkoFIVJGBSFSSgUhUkoFIVJOBSFSTgUhUk4FIVJOBSVSTgUlUk4FJVJOBSVSTgUlUk4FJVJOBSFSSgUhUkoFIVJKBSFOSgUhTkYFIU5GBSFORgUhTkYFIU5GBSFORgUlTkoFJU5KBSVSTgUlUk4FKVJSBSlWVgUpVloFLVpeBTFeYgUxYmoFOWZyBT1qfgVBboIFRXKGBUl2igVRepIFVYKWBV2GmgVliqIFbY6mBXWSrgV9mrYFhaK+BZGmxgWZrs4FobbaBa2+4gW1wu4Fvcr2BcnS/gXR2woF2d8SBd3nGgXl7yIF7fMqBfX3MgX5+zYF/f86BgH/PgYCA0IGBgNGBgYDRgYGB0YGAgdCBgIDQgYCAz4F/f8+Bfn/OgX1+zYF8fcyBenzLgXl7yYF4esiBdnnGgXV4xIFzdsOBcnXBgXB0v4Fuc72BbHG8gWpwuYFpbreBZ221gWVrs4FjarGBYmivgWBnrYFeZaqBXGSogVtipoFZYaSBV2CigVZeoYFVXZ+BU1yegVJbnIFRWpuBUFqagU9ZmYFOWJiBTliXgU1YmIFNV5eBTFeXgUxXloFMV5aBTFeWgUxXlYFLVpWBS1aVgUtWlYFLVpSBS1aUgUtVlIFMV5aBTFeWgUxXlYFLVpWBS1aUgUtWlIFLVpSBSlaUgUpWlIFKVpSBSlaUgUpWlIFKVpWBSlaVgUpWlYFLVpWBSlaVgUpWlYFLVpWBS1aVgUpWlYFKVpWBSlaVgUpWlYFKVZSBSlWUgUpVlIFJVZOBSVWTgUpUk4FKVJKBSVSTgUlUk4FKVJOBSlWUgUpVlIFLVZSBS1WVgUtWloFMVpeBTFeYgU1YmYFOWZuBT1qdgVBbn4FRXaKBU16kgVRfpYFWYKeBWGKpgVpjq4FbZayBXWatgWBnr4FiabGBZWuzgWdstYFqbriBbXC7gXBzvoFydcGBdXfDgXh5x4F6e8mBfX3MgYB/z4GCgdGBhYPUgYaF1oGIhtiBiojagYuI24GMidyBjYrdgY2K3oGOi96BjoregY2K3oGNit2BjIrdgYuJ3IGKiNuBiIfZgYeG2IGFhdaBg4PUgYGC04GAgdGBfn/PgXx+zYF6fcuBeHvJgXd5x4F0eMSBcnbCgXB0v4Ftcr2Ba3C6gWlvuIFnbbWBZWuygWNpsIFgaK6BXmargV1kqYFbY6eBWWGkgVhgo4FWX6GBVV2ggVRdnoFTXJ2BUVubgVBam4FQWpqBUFqagU9amoFPWZmBT1mZgU5ZmIFOWZiBTliYgU1YmIFNWJeBTViXgU1Yl4FNWJaBTVeWgU5ZmIFOWZiBTlmXgU1Yl4FNWJeBTFiXgUxXl4FMV5eBTFeXgUxXl4FMWJeBTFiYgU1Yl4FMWJeBTViXgU1YmIFMWJiBTFiXgU1Yl4FNWJeBTFiXgUxXl4FMV5eBTFeWgUtXloFLV5aBS1eVgUtWlYFLVpWBS1aVgUtWlYFLVpWBS1aVgUtWlYFMVpaBTFaWgUxXl4FNV5eBTViYgU5ZmYFPWZuBUFqcgVBbnoFSXKGBU16kgVVgpoFWYamBWGOrgVpkroFcZrCBXmexgWBosoFiarOBZWy1gWhtt4FrcLqBbnK9gXF0wIF0d8OBd3nGgXp8yoF+fs2BgYHRgYWD1IGHhteBi4jbgY6L3oGQjeCBko/jgZWR5YGXkuiBmZPpgZqU64GbleyBnJXsgZyW7YGclu2Bm5XtgZuV7IGaleuBmZTqgZiT6YGVkeeBk5DlgZGO44GPjOGBjYvfgYuK3YGIiNqBhobYgYSE1YGCg9OBf4HQgXx/zYF6fcuBd3rIgXR4xIFxdsKBb3S+gWxyu4Fpb7iBZ262gWVrs4FiabCBYGiugV5mq4FcZKiBWmOmgVlhpIFXYKKBVl+hgVVeoIFUXZ+BU12egVJcnYFSXJ2BUlycgVFbnIFRW5uBUFubgVBbmoFQWpqBUFqagU9amoFPWpmBT1qZgU9ZmIFOWZiBUFubgVBbmoFPWpqBT1qZgU5amYFOWpmBTlmZgU5ZmYFOWpmBTlqZgU5amYFOWpqBTlqagU5amoFOWpqBTlqagU9amoFPWpqBT1qagU9amoFOWpmBTlqZgU5amYFOWZiBTVmYgU1YmIFNWJeBTViXgUxXl4FMV5eBTFeXgUxXl4FNWJeBTViYgU5YmIFOWZmBTlmagU9am4FQWpyBUVudgVFcn4FSXaGBU16jgVVfpYFXYqmBWGOsgVplroFcZrGBXmizgWBqtoFibLeBZW24gWhvuoFqcbyBbnO/gXF1woF0eMWBeHrIgXx9zIGAgNCBhIPUgYiG2IGMidyBkIzhgZOP5IGXkuiBm5XrgZ6X7oGhmfGBpJv0gaad9oGon/iBqqD6gauh+4GsovyBrKL8gayi/IGsovyBq6H8gaqh+4GpoPmBp5/4gaWd9oGim/OBn5nxgZyX7oGZleyBlpPqgZSR54GRj+SBjo3hgYyL3oGJiduBhYbYgYOE1IF/gdGBfH/NgXl8yYF1ecaBcnfCgW90v4FscryBaXC4gWdttYFka7KBYWmvgWBnrYFdZaqBW2SngVpipoFYYaSBV2CjgVZgooFVX6GBVF+ggVRen4FTXp+BU12egVNdnoFSXZ2BUlydgVJcnYFSXJyBUlycgVFcnIFRXJyBUVubgVBbm4FSXZ2BUl2dgVFcnIFRXJyBUFubgVBbm4FQW5uBUFubgVBbm4FQXJuBUVybgVBcm4FQXJyBUVycgVFcnIFRXJyBUVycgVFcnIFRXJyBUVycgVFcnIFRXJuBUFubgVBbm4FPWpqBT1qagU9amoFOWZmBTlmYgU1YmIFNWZiBTlmYgU5ZmYFOWZmBT1qagU9am4FQW5yBUVyegVJdn4FTXqGBVF+igVVgpYFXYaiBWGOrgVplroFcZ7GBXmm0gWBrt4FjbbmBZW+7gWdxvYFqcr+BbXTBgXB2w4F0eMaBeHvJgXx+zYGAgdGBhYXWgYmI2oGOi9+Bko/kgZeT6IGclu2BoZrxgaSd9oGooPqBraL9gVhTgIJaVIKCXFWDgl1WhYJeV4WCX1eGgl9Yh4JgWIeCYFiHgmBYh4JfWIeCXleGgl1WhYJcVoSCWlWDgllUgYJXU4CCqqL8gaeg+oGknveBoZz0gZ6Z8YGal+2Bl5TqgZOR5oGPjuKBjIzegYiJ2oGEhtaBgIPSgX1/zoF5fMqBdnrGgXJ3woFvdL+BbHK7gWlvuIFlbbSBY2qxgWBoroFdZquBW2WpgVpkp4FZY6aBWGKlgVdhpIFXYaOBVmCigVVgoYFVX6GBVV+ggVRfoIFUX5+BVF6fgVRen4FUXp+BVF6fgVNenoFTXZ6BU12dgVVfn4FUX5+BVF6fgVNenoFSXZ2BUl2dgVJdnIFSXZyBUl2dgVJdnYFTXZ2BUl6dgVNenYFTXp6BU16egVNenoFTXp6BU16egVNenoFTXp6BU16egVNdnYFTXZ6BUl2dgVJdnYFSXJyBUVycgVBbm4FPWpqBT1qagU9amoFPWpqBT1qagVBbm4FQW5yBUVydgVJdnoFTXqCBVF+igVVgpIFWYaaBWGKogVpkq4FcZq6BXmixgWBqtYFjbLiBZW+7gWhxvoFqc8GBbXXEgXB3xoFzesmBdnzLgXp+z4F/gdKBhIXXgYmJ24GOjeCBk5DlgZiU6oGemPCBo531gamh+4FXUoCCWlSCglxWhYJfWIeCYVmJgmNbi4JlXIyCZ12Ogmhej4JqX5CCal+QgmtgkYJrYJGCamCQgmpfkIJpX4+CaF6OgmZdjYJkXIyCYlqKgmBZiIJdV4aCW1aFglpVg4JYVIGCrKT/gaih+oGjnvaBn5rygZqX7YGWlOmBkpDlgY2N4IGJituBhYbXgYCD0oF8gM6BeXzJgXR6xYFxd8GBbnS9gWpxuYFmbrWBYmuxgWBpr4FeaKyBXWaqgVxlqYFbZKeBWmSmgVljpoFZYqWBWGKkgVdio4FXYaOBV2GigVdhooFWYKKBVmChgVZgoYFWYKGBVmCggVVgoIFVX6CBV2GhgVZhoIFWYKCBVWCggVRfn4FUX56BVF+egVRfnoFUX56BVV+egVVfnoFVX5+BVV+fgVVgn4FVYJ+BVWCfgVVfn4FVYJ+BVV+ggVVfoIFVX6CBVV+ggVVfn4FUX5+BVF+fgVRen4FTXp6BUl2dgVFcnIFQXJyBUFucgVFbm4FRXJuBUlycgVJdnYFTXp+BVF6ggVVfooFWYaSBWGKmgVljqYFbZauBXWeugV9psYFia7WBZG24gWdwu4Fqcr+BbXTCgW93xoFzesqBdn3NgXqA0YF9gtSBgoXYgYeJ3IGMjeGBkpHlgZiV6oGemfCBpJ72gaui/IFYU4GCXFaEgl9YiIJiWoqCZl2Ngmlfj4JrYZKCbmKUgnFkloJzZpiCdGeZgnZomoJ2aJuCd2ibgndpm4J3aJqCdmiagnVnmYJzZpiCcWWWgm9klYJsYpOCaWCRgmdejoJkXY2CYluLgmBaiYJeWIeCW1aEgllUgoKspP6BpqH5gaGd9YGcme+Bl5XqgZKR5YGNjeCBiInbgYOG1oF/gtGBe3/MgXd7x4FyeMKBbnS+gWlxuYFmbraBZGyygWJqsIFgaa6BX2isgV5nqoFdZqmBXGWogVtlqIFaZKeBWmSmgVljpYFZY6WBWWKkgVhipIFYYqSBWGKjgVhio4FYYqOBWGGigVdhooFZY6OBWWKigVhiooFYYqGBV2GggVdhoIFWYJ+BVmCfgVZgn4FXYJ+BV2GfgVdhoIFXYaCBV2GggVdhoIFXYaCBV2GggVdhoIFYYaGBWGGhgVdhoYFXYaGBV2GhgVdhoYFWYKCBVmCggVZgoIFVX6CBVF+fgVNenoFSXZ2BU12dgVNdnoFUXp6BVV6fgVZfoIFXYKKBWGKkgVljpoFbZKiBXGargV5orYFgarCBY2yzgWVut4FocLuBa3O+gW52woFyeceBdXzLgXl/0IF9g9SBgYbZgYaJ3YGLjeKBkJHngZaV7IGcmfGBop72gami/IFYVIGCXFaFgmBZiYJkXIyCaF+Qgmxik4JwZJaCdGaYgndpm4J6a56CfW2ggoBvooKCcKOChHGlgoVypYKFcqaChnKmgoVypYKEcaSCg3GkgoFvooJ+bqGCe2yegnhqnIJ1aJqCcWaXgm5klYJsYpOCaWCRgmdejoJjXIuCYFqIgl1YhYJaVoOCV1OAgqei+YGhnfSBm5nugZaV6IGQkeOBi4zdgYaI2IGBhNOBfIDNgXd8yIFzecSBb3W/gWtyu4FocLeBZW60gWNssYFiaq+BYWmugWBprIFeaKuBXmeqgV1mqYFcZqiBXGWngVtlpoFbZKaBW2SlgVtkpYFbZKWBWmSkgVpjpYFaY6SBWmOjgVtkpIFbZKOBW2OjgVpjooFaY6KBWWKhgVhioIFYYaCBWGKggVlioIFZYqCBWmKggVlioIFZYqGBWWKhgVljoYFaYqGBWmKhgVlioYFaYqKBWmKigVliooFZYqGBWWKigVliooFYYqGBWGGhgVhhoYFXYaGBVmChgVZgoIFWYKCBVl+ggVdgoIFXYKGBWGGigVpipIFbZKaBXGWogV1mqoFgaK2BYmqwgWRss4FmbraBaXG6gWxzvoFvdsKBc3nGgXd8yoF7gM+BgITUgYWI2oGJi9+BjpDkgZSU6oGamPCBoJ32gaai/IFXU4GCWlaEgl9ZiIJkXYyCaWCQgm5jlIJzZ5iCd2qcgnxtn4KAb6OChHKmgol0qYKMd6uCj3mtgpJ6r4KUe7CClXyxgpZ9sYKWfbGClnyxgpV8sIKSe6+CkHmtgox4q4KJdqmChXOmgoFxpIJ+b6GCe22fgndrnIJ0aJmCcGaWgmxjk4JpYY+CZV6MgmFbiYJeWYaCWlaCgqym/oGmofiBn5zygZmX64GTk+WBjY7fgYeK2YGChtOBfYHOgXh9yYF0esSBcHfAgWx0u4FpcbiBZ2+1gWVts4FkbLGBY2uvgWFqrYFgaayBX2irgV9oqoFeZ6mBXWeogV1mp4FdZqeBXWangV1mpoFcZaaBXGWlgVxlpYFcZaWBXmakgV1lpIFdZaOBXGSjgVxkooFbY6GBW2OggVpjoIFaY6CBW2OggVtjoIFbY6CBW2OggVtjoIFbY6CBW2OhgVtjoYFbY6GBW2OhgVxjoYFcY6GBW2OhgVtjooFbY6KBW2OigVtjooFaY6KBWmOigVpiooFZYqKBWWKigVliooFZYqKBWWKigVpiooFbY6SBXGSmgV1mp4FfZ6mBYWmsgWNrr4FlbbKBZ2+1gWpxuIFsc7yBcHbAgXR5xIF4fMmBfIDOgYGE04GGiNiBi4zegZGR5IGXluuBnpvygaSg+YGrpf+BWVWDgl1Yh4JhW4uCZ1+Pgm1jlIJzZ5iCeGucgn5voYKEcqWCiXapgo55rYKTfLCCmH+0gp2BtoKhhLmCpIa7gqeHvIKpiL2CqYm9gqmJvYKoiL2Cp4e8gqWGuoKhhLmCnYK3gpmAtIKUfrGCkHuvgot5q4KIdqmChHOmgoBwooJ7bp6Cd2qagnJnl4JtZJOCaWGPgmRejIJgW4iCXFiEglhVgYKppPqBoZ/zgZuZ7YGUlOaBj5DggYmL2YGDh9OBfoLOgXl+yYF0esSBcHe/gWx0u4FqcriBaHC2gWdvs4FlbbGBZGyvgWNrroFhaqyBYWmrgWBpqoFgaKmBX2iogV9oqIFfZ6eBX2engV9npoFeZqaBXmalgV5mpYFfZqSBX2ajgV5looFeZaKBXWShgV1koIFdZJ+BXGOfgVxkn4FdZKCBXWSfgV1kn4FdZJ+BXWSfgV1kn4FdZJ+BXWSfgV1koIFdZJ+BXWSggV1koIFdZKCBXWSggV1koYFdZKGBXGShgVxjoYFcY6GBXGOigVxjooFcY6KBXGOjgVxjo4FcY6OBXGSjgV1lpYFeZqeBYGepgWJpq4Fjaq2BZWywgWhus4FqcbeBbXO6gXB2voF0ecKBeHzHgXyAy4GBg9CBhYfWgYuM3IGRkOKBl5bpgZ+c8YGnovmBWFSAgltXhIJgWomCZF6NgmpikoJwZpaCd2qcgn5voYKEc6WCi3eqgpF8r4KYf7SCn4O4gqWHu4Krir+CsI3CgrWQxYK6ksaCvZTIgr6VyYLAlsqCwJbKgr+VyYK8lMiCuZLGgrWRxYKxjsKCrIzAgqaJvYKghrmCm4O2gpaAs4KRfa+CjHmrgod2p4KBcqKCe26egnZqmoJxZ5aCbGORgmdgjYJiXImCXlmFgllWgYKrpvuBpKD0gZ2b7YGVleWBkJHfgYqM2YGDh9KBfoLMgXl+x4F1e8OBcXi/gW11u4Fsc7mBanK2gWhws4FnbrGBZW2vgWRsrYFja6yBYmqqgWJqqYFhaamBYWmogWFop4FhaKeBYGimgWBnpoFgZ6WBYGelgWFnooFgZqGBX2WggV9kn4FeZJ6BXmSdgV1knYFdY52BXmSdgV5knoFeZJ2BXmSdgV5jnIFeY5yBXmOcgV5jnIFeY5yBXmOcgV5jnYFfZJ6BXmSegV5knoFeZJ6BXmOegV5jn4FeY5+BXWOfgV1jn4FdY6CBXWSggV5koYFeZKKBXmSjgV5lo4FeZaOBX2algWFnp4FiaamBZGqrgWVsrYFobrCBanCzgW1yt4FwdbuBdHi/gXh7xIF9f8mBgYPOgYaH04GKi9iBkI/fgZaU5YGdmuyBpaD1ga+n/oFdV4SCYluJgmdgjoJtZJOCc2iYgnptnoKCcqOCi3epgpN8roKagbSCooa5gqqKvoKyj8KCupPGgsGXyoLHms6CzZ3QgtOg04LWotWC2KPWgtqk1oLapNaC2KPVgtWi1ILRoNKCzJ3QgsebzoLBmMuCu5XIgrSSxYKtj8GCp4u9gqCGuIKZgrSCkn6vgox5qoKFdaWCf3GggnptnIJ0aZeCb2WTgmlhjoJkXomCX1qFglpXgYKtp/qBpaHygZ6b64GXleOBj5DcgYmL1YGDhs+BfYHKgXl+xYF1e8GBcni9gXB2u4FudLeBa3K0gWpwsYFob6+BZm2tgWVsq4Fka6mBZGqogWNpp4FjaaeBYmmmgWJppoFiaKWBYmikgWJopIFhZ6OBYmafgWFlnoFhZZ2BYGSbgV5jmYFeY5qBXmOagV5jmoFfZJqBX2SbgV9kmoFeY5mBXmKYgV5il4FeYpeBXmKXgV9imIFfYpiBX2KZgV9jmYFfY5qBX2OagV9jmoFeY5uBXmObgV5jnIFeYpyBXmKcgV5jnYFeY56BXmSfgV9koIFfZaKBYGajgV9mo4FhaKWBYmmmgWRqqIFma6qBZ22sgWpvr4FtcbKBcHO2gXN2uoF4er+BfH7EgYKCyoGHhtCBi4rVgZCO24GVk+CBm5jngaOe7oGspPeBW1aBgmFbh4JoYIyCb2WSgnVqmIJ8b5+ChXWkgo97q4KZgbCCooa2gqyLvIK1kcKCvpbIgsmbzILRoNCC2qTVguKp2YLprNyC76/fgvOx4YL2s+KC97Pjgvez44L0suGC8bDfguyu3YLnrNqC4KnXgtml1YLRotKCyZ/PgsGby4K4lseCsJHBgqeLvIKfhraCl4GwgpB8q4KJeKaCg3Ohgn1vnIJ2apeCcGaSgmpijYJlXomCYFqEgltXgIKtp/eBpaHvgZ6a5oGWlN6Bj4/XgYiJ0IGChMqBfYDFgXp9wYF3e72BdHi7gXF2t4FvdLOBbXGwgWpvroFobquBZmypgWVrp4FlaqWBZGmkgWRppIFkaaSBZGijgWRoooFjaKGBY2ehgWJnoIFjZZqBYmSZgWFjmIFgYpeBX2KVgV9ilYFfYpWBX2KWgV9iloFgY5aBX2KVgV5hlIFdYJKBXV+RgV5gkYFeYJKBX2CSgV9hk4FfYZOBX2GUgWBhlYFfYZWBXmGVgV5hlIFeYZaBXmGXgV5hl4FdYJaBXmGYgV5imYFfY5uBYGSdgWFmoIFiZ6KBYmijgWNppIFlaaWBZWqmgWdrqIFpbaqBbG+tgW9ysYFydLSBdne4gXt7voGAf8SBhoTKgYuJ0YGRjtaBlpLbgZuW4YGjnOiBq6PwgbSq+oFhWoOCZ1+Kgm9kkIJ3apeCf3Cegod3pYKTfauCnoOxgqmKt4K0kL6CwJbEgsucyoLXo9CC4qjVguyt2oL2st+C/7fjgoRec4OIYHWDi2F2g4xid4OMYneDjGJ3g4thdoOIYHWDhl90g4JdcoP8t+GC8rPeguqw24LirdmC2KjWgs2i0ILCm8mCt5XDgq6PvIKkiLaCm4OwgpR+q4KMeaWChnWggn5wm4J3a5aCcWeRgmtijIJkXoaCX1qCgrat+oGspfGBpJ7ogZyY34GVkdiBjYvQgYiHyoGDg8SBf3+/gXx8u4F3ebiBdHe1gXF0sYFucq6BbHCrgWltqIFobKWBZmqjgWVpooFlaaGBZWiggWVooIFlaJ+BZGeegWRnnYFjZpyBY2acgWNjlIFiYpOBYWGSgWFhkYFgYZGBYGCQgWBgkIFgYI+BYGCPgV9gj4FeX46BXV6NgV1djIFdXYuBXl2LgV5djIFeXoyBX16NgV9fjoFfX46BX1+OgV9fj4FeXo6BXl6OgV1ejoFeX5CBXl+QgV5fkYFeYJOBX2GVgWBil4FiZJqBY2acgWRnnoFlaKCBZWmhgWZpooFnaqOBaGukgWtsp4Ftb6qBcXGtgXV0sYF5eLaBfny8gYSBwoGKhsmBkYvPgZeQ1oGeltyBpZzkga6i64G3qvSBwbH+gWZdhIJuY4uCdmmSgn9vmYKJdqGCk36qgqCFsYKtjLeCupO9gsiaxILVocuC46jRgvCv2IL9tt6ChV5xg4thc4ORY3WDl2Z3g5xoeYOganqDoWt7g6Fre4Oha3uDoGp7g51peYOYZ3iDk2V2g41jdYOIYHODg15xg/u54YLxtN2C5K7Xgtamz4LJnsiCvJfAgrGPuYKoirSCoIWvgpiAqYKQeqOCh3Wegn9wmIJ4a5OCcWaNgmphiIJkXYKCvrH6gbSp8IGroeeBo5vggZqU14GUjs+BjorJgYmFw4GDgb6Bf366gXp6toF3d7GBc3SugXByqoFtb6eBa2yjgWlroYFoaZ+BZ2iegWZonYFmaJyBZWebgWVmmoFkZpmBZGWYgWNkloFjZJaBYmCOgWJfjYFiX4yBYV+MgWFei4FgXoqBYF2JgV9diYFfXIiBXlyIgV1bh4FdW4aBXVqFgV5bhoFdW4WBXluGgV5bhoFeXIeBXlyIgV5ciIFfXImBXlyJgV5biIFdW4eBXFqHgV1cioFeXYuBX16NgWBfj4FhYZGBYmKUgWNkloFkZZiBZmaagWdnnIFnaJ2BaWmegWlqn4Fra6GBbW2jgXBvpoF0caqBeHWugX15tIGDfrqBiYPAgZCIx4GXjs6Bn5XWgaib3YGwoeWBuqjtgcSw9oFoXICCbmGFgnVmi4J+bJGCiHOZgpN7ooKfhayCro20gryVvILLnMKC2qTIguusz4L7tNWChl5ug49icoOXZnSDn2l3g6ZseYOtb3uDtHF8g7hzfYO6dH6Du3V/g7p1f4O5dH6DtXJ9g69weoOobXmDoGt4g5podoOTZXWDjWNyg4ZgcIP9uNqC7a/SgtynyoLOn8OCwpi9greRt4Kui7GCpIargpuApYKRep+CiHSZgoBvk4J4aY2CcGSHgmpfgYLHtPiBu6zugbKk5oGpnt+BoZfXgZqRz4GTjMmBjYfCgYeDvYGCf7iBfXuzgXl3roF1dKmBcXGmgW9uooFtbJ+Ba2qdgWppm4FpaJqBaGeYgWdml4FmZZWBZWSUgWRjk4FjYpGBYmGPgWJhjoFiXYeBYVyGgWBchYFhW4WBYVuDgV9ag4FeWoOBXlqCgV1ZgYFcWYGBXFiAgVxYgIG4r/6AubD+gLqw/4BdWICBXViAgV1YgIFcWICBXFiAgV1YgYFcWYGBXFiBgVxYgYFcWIGBXVmDgV5ahYFfXIeBYV2KgWJfjIFkYY6BZWKRgWZjk4FnZJSBaGaWgWlnmIFqZ5mBbGmagW1qnIFwbJ+Bc2+igXdxpoF8daqBgnqxgYh/t4GPhb6BlorEgZ6Qy4Gnl9SBsJ7cgbql5IHErOuB0LT0gd29/IF1Y4OCfGiIgoVujoKPdJSCnH6fgquJq4K7k7aCzJu8gt2kw4LvrMqCgltog4xfbIOXZG+Domlzg6xtdoO2cXiDwHV6g8l4fIPQe32D1X1/g9l+gIPbf4GD23+Bg9h+gIPSe36Dynh7g8J2eoO6dHqDsXB4g6htdoOfaXSDlmVxg41hbYODXGmD86/KguOmxILVn7yCyJi2gryRsYKxi6uCpoSlgpt9noKRd5iCiHGRgn9rioJ3ZYSC3sD9gdC39IHEr+yBuqfjgbCg24GomtSBoJPNgZiOxoGRiL+Bi4O5gYZ/tIGAe6+Be3aqgXdzpYFzb6CBcW2dgW9rmoFtaZiBa2eWgWpmlIFoZZKBZ2SQgWVij4FkYY2BY2CLgWJfioFiXomBYl6IgWBagIG/sv2AvrD7gLyu+YC6rPaAuKv1gLaq84C2qvSAtqv0gLWp8oCypu+As6fvgLSo8IC1qPCAtqjwgLao8IC0p/CAs6bvgLGl7YCwpe2AsabvgLOo8oC0qfOAs6jzgLSp9IC3q/iAuq78gF9ZgIFhWoOBY1yFgWVeiIFmYIqBZ2GMgWhijoFpY4+BamSRgWtlkoFtZ5SBb2iWgXJqmIF2bZyBe3GhgYB1poGHeqyBjX+ygZSFuIGcir+BpJDFga2XzIG3ntSBwaXbgcys4oHYtOqB573zgfXH/YGCaYSCi26JgpR0joKhfpiCsomjgsWUrYLan7aC7qe8goJYYoOOXWWDmmNpg6dobYO2bnGDwnN0g853doPae3iD5X55g+2BeoP2hHyD+4Z9g/6HfoP+h36D+4Z+g/SEfIPnfniD3nx3g9Z6d4PMeHeDwHN0g7RucYOpam6DnWVqg5BfZoOFWmKD+Ku/guijt4LZm7GCzJSrgr6NpYKxhp6CpH2Wgpl3kIKPcoyChWyGgnxmgILnwfSB2bjsgc2v44HCp9uBt6HUga6azYGkk8WBnI2+gZWHuIGOgrKBiH2tgYJ4p4F9daKBeHCdgXRtmYFxapWBbmiSgW1mkIFrZI6BaWOMgWdhioFlYIiBZF6GgWJdhYFhXIOBYFuCgWBagYFgWoCBuqrugLuq7oC6qe2AuansgLen64C1pumAtKTngLKi5oCxoeSAr6DigK2e4ICtnd6Arp3egK6d3oCtnd2ArZ3egK6e34Ctnt6Aq5zdgKub3ICsnd6Arp/ggKye4ICsneCArZ/igK6f5IC0oeeAvajvgMCt9YDIsvyAZVuAgWdcgYFnXYOBaF6FgWlfhoFpYIeBa2GIgWxiiYFuZIuBcmaPgXdqk4F9bpmBg3OdgYl3o4GPfKiBl4GtgZ+Hs4GnjLmBsJK/gbqYxYHEn8uBzqXRgduu2oHruOOB+8LsgYVme4KObICClnGFgqF4i4Kzg5WCyI6eguCZpoL2oqyCh1ZZg5VbXIOkYWGDtGdlg8ZuaYPXdGyD5Xhtg/J9b4P8f2+Dg0E4hIpDOYSQRTqEkkY6hJFGOoSQRjqEi0Q5hIRBOIT9gG+D835vg+Z6boPZdmyDynFqg7prZoOrZWODnmBgg5FbXIOGVlmD+aKrguWYo4LVkZ2Cx4uZgrmEk4KsfY6CoHeIgpRwg4KKan6C/cfugey95YHftN2B0qzVgcakzYG6nMaBr5S+gaaOuIGdiLGBlYKsgY59poGHeKGBgXOcgXtvl4F2a5KBcmiPgW9li4FsY4iBamGGgWhfhIFmXoKBZFyAgcW1/YDBsvmAvq/1gLus8oC5qvCAuanvgLmp7oCzntuAs57bgLOf24C0ntuAs57agLKd2ICwm9eArprVgK2Z1ICrl9KAqZXQgKmVzoCqlM2AqJLMgKOQyoCgjsiAn43IgKKQyoChj8mAm4rFgJmKxICZisSAlojDgJmKxYCejsqAno3LgKGMyoCvlNKAvJ7dgMil5YDPq+uAzqrsgMip7IDFrPCAxq3xgMSs8YDFrPGAxq70gM+0+oBqXICBa12BgXNhhYF6Z4yBgWuQgYtyl4GTeJyBm32igaKCp4GsiKyBto6ygcKVuYHLmr2B0p2/gdqiw4Htrs6B/bfWgYdhb4KMY3KCj2VzgpBldIKtdYCCyIKJgtSFi4LxkJGCklJOg55WUIOzXVWDxWNYg8xlWIPIY1eD1WdYg/FvW4OFOy+Ejj4vhJNAMISVQDCEmkIxhJ1DMYScQzKElkIxhJBAMYSIPjCEgDwwhPB0X4Pdbl2Dymhag7liV4OtXlWDn1lTg5BUUIOCTkyD75KSgt2LjYLNhIiCvn2Dgq92f4KicHqCk2hzgohib4L+u9aB7LHOgd2oxoHQoL+Bw5m5gbeRsoGqiauBoIOlgZh+oIGQeJuBiHOWgYFukYF7aoyBdmaIgXBihIFtYIGB1bz+gNG4+oDMtPaAx7LzgMOv74DAq+yAvanpgLun5oC4peOAtaLggLGf3YCxntuAsZ7bgKCLw4CfisKAnorCgJ6KwoCficGAnonBgJ6JwICeiL+Am4e+gJqFvICXhLmAmYS5gJuFuYCZg7iAlYG2gJF/tICTgLWAlYK2gJWBtoCUgbaAlYG2gJKAtYCOfrKAjH2zgIt7soCKe7KAh3mvgIh4roCVfrKAo4W6gKmJvYCmib6AporCgKqPyYCljMeAoYvGgKKNyoCfjcuApJHQgKeU1ICrltaAuJ3dgMKk5IDTru6A6b3+gH5lhYGMbYyBl3ORgZ13lYGnfJqBtISggb6JpIHEjKeBwIungcSOq4HTlbGB25q0gdOXs4G2iqyBnH+lga2IroG8j7OB15q7gYxaZYLzf3iC13d2guV8eYKSSEGDlUhBg995eYKwanOCg0I+g99cRoOJNSWEkTclhI43JoSFNCWEjjcmhJE4JoSQOCaEkjkmhIs3JoSDNSWE8mdKg99iSYPNXUiDv1lHg7BVRoOgUESDjklBg/uHfILlf3iC1Hl1gr9xcIKqaGqCkl1kgpNeZIKIWWGC/Kq7geigtIHXmK6BypGogb2Ko4Gxg52BpX2YgZt3lIGSco+BiW2LgYJph4F7ZIOBdWGAgd+7+IDTs/GAyq7qgMWp5oDBpuOAvqTfgLig3IC0ntmAsJrVgK2Y04CqltCAqJTOgKWRy4Cjj8iAoY7GgJ6LxICfi8OAiHiqgIl4q4CJeKuAi3mrgIt5q4CLeKqAiXeqgIh3qYCHdaiAhnWngId1poCIdaWAh3WlgIZ0pICEc6OAgnKigIBxoYB/cKGAfXCfgHlunoB3bJ2AdmycgHNqmoByaZmAdGqagHVqmoBuZZWAamGPgGthjoBuYY6Aa2CMgHBij4B1ZpWAdWiYgHZqm4B4bJ2AfXCigIBzpoCEdaqAhnesgIp5r4CSfrSAm4S6gKiMw4C2ls+AxKHbgNOs54DnuPKA8r/5gPXC/oB/ZIKBfWOCgXVggIHhvP6Az7T4gNG1+oDUt/2AzbT5gMux94DTuP6Abl+CgXxlh4GTcZGBuoOfgf+cr4GKUlqC8JuygYxTXIKZV16C9p20gYRRW4KzXmCC12hkgtlqZoKCOzWDiz02g4Y9NoOUQDeDpUQ4g79KOIPQTjmDz044g8tNOIO6SjeDp0U2g5hBNYOKPjWD+3VnguNuZYLIZmKCuGFfgrBeXoKjWluCl1ZZgoxSV4KBTlSC7pSjgdmMnoHGhJmBtn2Ugah3j4GecouBlm6IgY1qhIGGZoGB/8X8gPK+9YDnt++A3bLqgNOs5IDJpt6AwKHZgLeb04Cwl86ArJTLgKiRyICljsWAoIzCgJ2Jv4CYhruAlIO5gJGBtoCPfrSAjX2xgIp7r4CHea2AhnergIZ3qoB1aJWAdmiUgHZolYB2aZWAdWiUgHVolYB1Z5WAdmeWgHRnlYB1Z5WAeGmWgHpqloB5aZaAeGiUgHRlkYBzZZGAcmWQgHBijoBuYYyAa2CKgGdeiIBiW4WAX1iDgF1XgoBdV4CAXVeAgLqs/n+5q/1/va3+f19XgIBgV4CAwa7/f2FYgIBfV4CAX1eBgF9XgIBgWIGAZFuFgGZciIBoXYmAZ12JgGdciYBpXoyAcWORgHtrmoCIdaaAk3+ygJmFuoCbiL6Am4nBgJqJwYCVhr+AkoS9gI6BuoCOgLqAjoG5gI+BuoCRgrqAk4S7gJaHwICbicKAqZDIgMSf1oDmseiA/r7zgI9ngIGbbISBpXKKgbh8koHBfpSB0ISXgeyPnYGITVKCnFNVgqZXWIKvWlmCs1tagrRcW4K1XFuCslxbgq1bWoKpWlqCp1pagqVZWYKfV1eCmFRVgpFRVIKHTlKCgUxQgveTnoHrj5yB3oqZgdSGlYHJgpKBwH2PgbV4i4GrdIeBn26DgZVpgIGLZXuBg2F4gfu87IDwtuaA4q/hgNeq3IDMpNeAw5/SgL+cz4C4mMqArpPGgKiOwYCfibyAmIW4gJWCtYCTf7KAkH2vgIx6rICIeKqAhnangIR0o4CBcaGAfW+fgHttnIB5bJqAdmqXgHVolYB1aJSAdWiUgHBjjoBwZI6AcGSPgHBkjoBwY42AcGOOgHBjjoBwYo+Ab2KOgHBjjoBzZI+AdGWPgHRlj4ByY42AbmGKgG5hioBsYIqAal6HgGlchYBmXISAYlqCgF5XgIC1qfp/sqb4f7Km9n+zpvV/sqXzf7Gk8n+0pfN/taX0f7am83+3pvN/uKf0f7an9X+2p/Z/taf2f7mp+H9gV4CAYlmCgGNahIBjWYOAY1mEgGZbhoBsX4uAdmeUgINwn4CNeaqAk3+ygJWCtoCVg7mAlIO5gJCBt4CNf7WAiXyygIl8soCJfLKAin2zgIx9s4CNf7SAkIK4gJWEuoCki8CAvpnOgOCr34D8ueuAjmR7gZdof4GhboWBs3iMgbl5joHHfpGB4omXgYJKToKTT1KCn1NUgqhWVoKsWFaCrlhXgrBZV4KwWVeCrFlWgqlYVoKnWFaCpFdVgp1UU4KVUlKCjU9QgoRMToL6kpqB7o6XgeOJlYHXhZKBzYGPgcJ9jIG5eImBrnOFgaRvgYGZan6Bj2V6gYVgdoH6uuWA8bThgOWu3IDYqNeAzaLSgMOczYC6mMiAtpXFgLCRwYCmjL2AoIi5gJiDs4CRf6+AjnytgIx6qoCJd6eAhXSkgIJzo4CAcZ+Afm+cgHtsmYB3apiAdWiVgHNnk4BxZZCAcGSOgG9jjoBvY46AdmiUgHdolIB3aJWAeGmUgHhplIB4aJSAd2iUgHZnk4B1ZpKAdGaRgHVmkIB2ZpCAdWaPgHRljoByZI2AcWONgHBjjIBvYoyAbWGLgGpgioBpX4mAZ16IgGVdhoBkW4WAZVyGgGZchoBhWYKAva3+f8Ku/X9kWICAyK/+f2ZZgYBpXIWAaV2IgGleiYBrX4qAbmKOgHBkkoBzZ5SAdmiXgHhqmYB/bp2Ah3SjgJJ7q4Ceg7WAq4y/gLqXyoDJoNOA0qbZgNaq3oDfr+OA3q/kgNWr4oDOqOCAw6TdgMmo4IDMquOAxqfggL6j3YDBpuKAzazogOa48oCGZoGBqXWNge+PnIH2kp+B4Y6fgYVNU4KPUFSC6ZChge6SoYGhVVWCzGFagttmXIL6b2CCgjkxg/xwYYKJOzGDlT4yg6ZCMoOxRTODr0Uyg6pEMoOdQTGDjj0xg4I6MIPubV6C2WhcgsZiWoKvW1eCoFZUgphTU4KNT1GCgkxOgvCQmIHdiJOBzYKPgbx7i4GsdIaBn26CgZNpfYGLZXqBg2F3gfe66IDqs+KA3q3cgNOm1oDJoNGAwJvMgLeWx4CukcKApoy9gJ6HuICZg7SAlYGwgJJ+roCPfKuAi3mpgIh3poCEdaOAgXKhgH5wnoB9bpyAem2agHhrmIB2apaAdWiVgHVolIB9bpqAfG2ZgHxtmYB8bZmAfG2ZgHxsmIB7bJeAe2uXgHlqloB4aZSAdmiTgHhokoB4aJKAd2eRgHRmkIByZY+AcmWPgHRmkIBzZY+AcWSOgHFkjoBwZI2AbWKMgGxijIBtYo2AbWKNgGtgi4BtYIuAdWSOgH1plICBa5aAgWyXgIBtmoCCcJ6AgG+egH5vnoCAcaCAf3GigIN0poCGd6mAiHirgJJ9sICag7eApou+gLaWyYDDn9OA1ardgOWz5YDwuuyA/cHzgIdmfoGNaYCBkWuCgZBrg4GTbYaBnXOLgaR3joGid46BlnKMgY1uioGed5KBsICZgcOInoHxmqqBtWNhgq1hYYK4ZWSC3nJpguZ0aoK/aGaCsmNkgux0aYKmSDmDwFA7g8xTPIPLUzyDw1E8g81UPYPRVj2D01Y9g9RXPYPLVD2DwFI8g7JOO4OkSjqDlkY5g4tDOIOAQDeD6nlrgtBwZ4K6Z2KCq2Jfgp5dXIKQV1mCg1JVguqXo4HhlKCBz4yagb+ElIGxfY+BpHaKgZpxhYGQbIGBh2d9gf7E8oDuu+qA4LPjgNWs3IDJpdaAv5/QgLaZyoCuk8SApY2+gJ6JuYCZhbaAloOzgJOBsICPfq6AjHyrgIl6qICGd6aAhHakgIN0ooCBcqCAf3GegH1vnIB7bpqAfG6agHxvnIB8b5uAfG+bgHxvm4B7bpqAem6ZgHltmIB4bJeAd2uWgHZqlYB1aZSAdWmTgHVokoB1aJKAcmaRgHFlkIBxZpCAcmaRgHFmkIBvZI+Ab2SPgG5kj4BtY46AbWSPgG9lkYBvZZKAcWWSgHdolYB+bZuAhXKggIh1o4CIdaSAh3amgId3qYCHeKqAhniqgId5q4CIeq2AjX2xgJCAtICTgreAnIi9gKWPxYCvlcuAu57UgMem3YDTruWA37XsgOu99ID4xfyAhGeCgYprhYGPboiBlXKMgZ94koGqfpeBtIWdgbqJoYG9i6SBwY6ogd6etIH7rL6BiFpigpthZoK/b26CzHRyguF8doL8hXuChEQ+g4BDPoOCRD6Dk0g/g6tPQoO7VEODw1dEg8VYRIPFWEWDyVlFg8hZRYPBV0SDvFZEg7NUQ4OpUUODnk5Cg5JKQIOGRj+D+IZ6guaAd4LTeXSCv3Fvgq5qaoKgZGaClF9jgolaYIL8qriB5p+wgdmZq4HIkKOBuYidgayBl4GgepGBlnSMgY1vh4GEaYKB+cn8gOq/84Dct+uA0a/jgMao3IC8odWAs5vPgKuVyICjkMKAnIu9gJeHuICUhLWAkYGygI1/r4CKfa2AiHuqgIV5qICDd6aAgXWkgH90oYB9cp+AfHCdgHtvnIB7b5yAdm2agHZtmoB2bJmAdWyZgHRrmIBzapeAcmmWgHJplYBxaJSAcGeTgG9mkoBvZpGAb2aRgG9mkYBuZZCAbmWQgG5lkYBuZZGAbWWQgGxkj4BsZJCAbWWRgGxkkIBsZJGAbWWSgG5mlIBwZ5WAdGqYgHhtnIB8cKCAf3OkgIB0pYCAdaeAgXapgIF3q4CCeKyAg3mtgIV7r4CIfbKAjIC2gJGDuoCYiMCAn47GgKeUzYCwmtSAuqHcgMSo5IDOr+uA2bfzgOW/+4B5Y4GBf2eFgYZriYGNcY6Bl3eUgaF9moGrhKCBtImmgb6RrYHNmraB56nDgYFbZoKMX2mCnGZugrBuc4K/dHeC0Xt8guaDgYL1iIOC/YuEgoVHQ4OOSkSDmU1Fg6FQRoOnUkeDqVNHg6pTSIOqU0iDplJHg59PRYOaTkWDk0xFg4xKRIODSEOD9YqDguKDgILRfHyCwnZ4grNwdIKkanCCl2RrgoxeZ4KDWmSC9KzBgeOjuoHSmrKBxJKsgbaLpYGpg56BnXyXgZJ1kYGJcIyBgWuHgXpmgoHmw/yA2brzgM6y6oDDq+OAuaTbgLCe1YCol86AoZLIgJqNwoCUiLyAj4S4gIyBtICJfrCAhnyugIN6q4CBeKmAf3amgH10pIB7c6KAeXGggHdvnoB2bpyAdm2bgHZtm4BwaZiAb2mXgG9oloBuaJWAbmeUgG1mk4BsZpOAa2WSgGtlkoBqZJGAaWOQgGljj4BpY4+AaWOPgGljj4BpY4+AaWOPgGljj4BoYo+AaGKPgGhij4BoY5CAaGOQgGhjkIBoY5GAaWSSgGtllIBtZ5eAcGmagHJsnYB0bqCAdm+igHZwpIB3caaAeHOngHl0qYB6daqAfHasgH54roCCerGAhn21gIuBuoCRhsCAmIzGgKCRzYComNWAsZ7cgLqk44DErOuAz7P0gNq7+4BzYYKBeWWGgYBqi4GIcJGBkXaWgZp8nYGkgqOBsIusgcCVtoHUocGB6qzKgf+10YGLYGyCmmZxgqdrdYK1cXmCxHd9gtF8gILbgIKC5oSEgvOIhoKARkSDhkhFg4lJRYOLSkWDi0pGg4pKRYOHSEWDgkZDg/qKhYLwiIWC5ISEgteAgYLKe3+CvXZ7grBweIKja3OCl2Vvgoxga4KCW2iC867IgeSmwoHVnruBx5e0gbmPrYGtiKaBoYGggZd6moGMdJOBg26NgXtoiIF0ZIOB3L/9gNC39IDFr+yAu6jkgLKh3ICqm9WAopXPgJuQyYCVi8OAj4a9gIqCuICFfrOAgnuwgH95rYB9d6qAe3WogHlzpoB3cqOAdXChgHRvn4BybZ6AcWycgHBrmoBwapmAcGqZgGlllYBpZZSAaGSTgGhkkoBnY5GAZmOQgGZikIBlYpCAZWGPgGRhjoBjYI2AY2CNgGNgjIBjYIyAZGCMgGRgjIBkYI2AZGCNgGNgjYBjYI2AY2COgGNgjoBjYI6AY2COgGNgj4BjYZCAZWKRgGZjk4BoZZaAaWaYgGtom4BsaZ2AbWqfgG5soYBvbaKAcG6kgHFvpYBycKaAdHGogHdzq4B7dq+Af3mzgIR9uICKgr6AkIfEgJiNy4CfktGAp5jYgLCf4IC5puiAwq3vgM2094BsXoCBcmKEgXlnioGBbI+BiXKWgZN5nIGegaWBrIqugbyUuIHOnb+B36XGgfOuzYGEXGqCjmBugpllcYKkanWCrm54grdxeoLAdXyCynh+gtN8f4LbfoGC4ICCguKBg4LigYOC4ICCgtt+gYLTe36CzHl9gsR3fIK7dHuCsXB5gqdsdoKeaHSClGRwgopfbIKAW2mC763Lgd+kxIHRnb2BxZa3gbmQsYGuiauBooKkgZh8noGOdpiBhXCSgX1rjIF1ZYaBbmCBgdC5+YDFsfGAu6npgLKi4YCpnNmAoZbSgJqRzICUjMaAjofBgIiDu4CEf7eAf3uygHt4roB4daqAdnOngHRxpYByb6OAcW6hgG9tn4Bua56AbWqcgGxpmoBqaJmAameXgGlmloBpZpaAY2KRgGJhkIBiYJCAYmCPgGFfjoBgX42AYF+NgF9ejYBfXoyAX16MgF5di4BeXYqAXlyKgF5cioBeXImAXlyKgF5cioBeXYqAXl2LgF5di4BeXYuAXl2MgF5djIBeXIuAXl2MgF5djYBfXo6AYF+QgGFgkYBiYZOAY2KVgGRkl4BlZZmAZmabgGZnnYBnaJ6AaGmfgGpqoIBra6KAbm2lgHFvqIB0cquAeXWwgH55tYCDfrqAiYPBgJCIx4CXjc2AnpPUgKaY24CunuGAtqXpgMCs8YDLtPqAbF6CgXNjh4F6aY2Bg2+UgY12m4GYfaOBpYWrgbONsoHClLiB0Zy+geKjxYHyq8yBgllpgopdbIKSYG6CmWNwgqBmcoKnaXSCrmx1grRud4K3b3iCuHB4grhweIK3b3iCs252gq1rdIKoaXOCoWdygpplcYKTYm+CjF9tgoVca4L6sdCB6qnJgduiw4HNmryBwJO2gbWNsIGrh6uBoYKlgZh8oIGPdpqBhnGVgX5sj4F2Z4qBb2KEgdG6/oDGsvWAu6rsgLGj5ICpnNyAoZbVgJmQzoCSi8iAjIbCgIeCvYCCfriAfXqzgHl3r4B1dKuAcnGogHBvpIBtbaKAbGuggGpqnoBpaJyAaGeagGdnmYBmZpiAZWWXgGRklYBkY5SAY2OTgGNikoBdXo6AXV2NgFxcjIBcXIuAW1yLgFtbioBaW4qAWluKgFpbiYBaWomAWVqJgFlaiIBZWYeAWVmHgFlZh4BZWYeAWVmHgFlZiIBZWoiAWVqIgFlaiYBZWomAWVqJgFlZiYBZWYmAWVqKgFlai4BaW4yAW1yNgFtdj4BcXZCAXV+SgF5flIBeYJWAX2GXgGBimIBhY5mAYmSagGRlnIBmZ5+AaWmhgGxrpYBvbqiAdHKtgHh2soB+ereAg369gImDwoCPiMiAlY3OgJyS1ICkmNuArZ7igLal64DBrfSAzbb+gG1ghIF1ZYqBfWuRgYZxl4GReJ6BnH6kgaiEqoG1i6+BwpG1gc+Xu4HcnsCB6aTFgfapyoGAV2eChlppgoxcaoKRXmuClWBsgpdhbYKYYW6CmGFugpdgbYKUX2yCkF5rgoxcaYKHWmiCglhngvisy4HtqMiB4aPEgdWdv4HJlrmBvZCzgbGKroGnhKiBnn+jgZZ6noGOdZmBhnCUgX5rj4F3Z4uBcGKGgWpegYHHs/mAvKvvgLKk54Cpnd+AoZfXgJmR0ICSi8mAi4bDgIaBvYCAfbiAfHm0gHd2r4B0c6yAcHCogG1tpIBqa6GAaGmfgGZnnIBkZpqAY2SYgGJjl4BhY5aAYWKVgGBhlIBfYJOAX2CSgF5fkYBeX5CAXV6PgFhaioBYWYmAV1mJgFdYiIBWWIeAVliHgFVXhoBVV4aAVVeGgFVXhoBVV4WAVVaFgFRWhIBUVoSAVVaEgFVWhIBVVoSAVVaFgFVWhYBVVoWAVVaGgFVWhoBVVoaAVFaGgFRWhoBUV4eAVVeIgFVXiIBVWImAVliKgFZZjIBXWo2AWFuOgFhbkIBZXJGAWl2SgFtek4BcX5WAXmCWgF9imIBiY5uAZWaegGhooYBra6WAb26qgHRyroB5drOAfnq4gIN+vYCIgsOAjofIgJWMzoCcktWApZjdgK6f5YC5p+6AxK/4gGhcgYFvYYaBd2aMgYBrkYGJcZeBk3acgZ17oYGogaaBsoargb2MsIHHkbSB0ZW4gdqavIHjnr+B7KHCgfOlxIH5p8aB/anHgf+px4H+qceB/anHgfmnxYHzpMOB7KLBgeSfv4HcnLyB05i6gcqUt4HBkLOBuIuvga6GqoGkgaWBm3yggZN3m4GLcpeBhG6SgX1qjoF3ZYqBcGGFgWpdgYHJs/qAvqzxgLSl6YCrnuGAopfZgJqR0oCTjMuAjIbFgIaBv4CAfbmAe3m0gHZ1r4BycquAb2+ogGtspIBoaqGAZmeegGNlm4BhZJmAYGKXgF5hlYBdYJOAXF+SgFxekYBbXZCAWl2PgFpcjoBZXI2AWVuNgFlbjIBYWouAU1aGgFNWhoBSVYWAUlWEgFJUhIBRVIOAUVSDgFFUg4BRVIOAUVSCgFBUgoBQU4KAUFOBgFBTgYBQU4GAUFOBgFBTgYBQU4KAUVOCgFFTgoBRU4KAUFODgFBTg4BQU4OAUFODgFBThIBQU4SAUFSFgFFUhYBRVIaAUVWHgFJViIBSVomAU1eKgFRXi4BUWIyAVVmOgFdaj4BYW5GAWl2TgFxelYBeYJiAYWObgGRlnoBoaKKAbGumgHBvq4B0cq+AeXa0gH16uYCDfr6AiILDgI+HyYCWjdCAn5PXgKiZ34CyoeiAvKjxgMiw+oBqXIGBcWGGgXlli4GBao+Bim+UgZJzmIGbeJ2Bo3yhgauApYGzhKiBu4irgcKLroHJjrCBzpGygdOTtIHWlLWB15W2gdeVtoHWlLWB05O0gc+RsoHJj7CBw4yugb2KrIG2h6qBr4OngaeApIGffKCBmHicgZBzmIGJb5SBgmuQgXtni4F1Y4iBcGCEgWpcgIHKsviAwKvxgLak6YCsnuKApJjbgJyS1ICUjM2AjYfGgIeCwICBfbqAe3m1gHZ1sIBycauAbW6ngGpro4BnaKCAZGadgGFkmoBfYpiAXWCVgFtfk4BaXZGAWVyQgFhbjoBXWo2AVlqMgFZZi4BVWYuAVViKgFVYiYBUV4iAVFeIgFRWh4BPU4KAT1KCgE5SgYBOUYGATVGAgE1RgIBNUYCAmqH/f5mh/n+Zof5/maH+f5mh/X+ZoP1/maD9f5mg/X+ZoP1/maD9f5mg/X+ZoP5/maD+f5mg/n+ZoP9/maD/f0xQgIBMUICATFCAgExQgIBMUIGATVCBgE1RgoBNUYOATVKDgE5ShIBOU4WAT1OGgFBUh4BRVYiAUlaKgFNXi4BVWI2AV1qPgFlckoBbXpWAXmCYgGFjm4BkZZ+AaGijgGxrp4Bwb6uAdHKvgHl2tIB+ermAhH6+gIqDxICRiMuAmY7SgKKU2YCrmuCAtKHogL+p8IDLsPiAbFyAgXJghIF5Y4iBgGeMgYdrkIGOb5OBlXKWgZt1mYGheJyBp3ufgax+oYGxgKOBtIKkgbeDpYG4g6WBuIOlgbeDpYG1gqSBsYCiga1/oYGofJ+Bo3qdgZ54m4GYdZmBknKWgYxvk4GFa4+Bf2iMgXlkiIF0YYWBbl6BgdO1/IDJr/WAwKnugLaj54CuneGApZfagJ2S1ICWjM2Aj4fHgIiCwYCCfruAfXm2gHd1sYBycayAbm2ngGpqo4BmZ5+AY2WcgGBimYBeYJaAXF+UgFpdkoBYW5CAVlqOgFVZjIBUWIuAU1eJgFJWiIBSVoiAUVWHgFFVhoBRVYWAUFSFgFBUhIBQU4SAT1ODgJef/X+Wnvx/lZ77f5Wd+n+UnPl/k5z5f5Oc+H+Tm/h/kpv3f5Kb93+Sm/d/kpv2f5Kb9n+SmvZ/kpr2f5Ka9n+SmvZ/kpr3f5Ka93+Smvd/kpr3f5Ka+H+Smvh/kpr4f5Ka+X+Smvl/kpv6f5Kb+n+Sm/t/kpv8f5Oc/X+TnP5/Sk+AgEpPgIBLT4GATFCCgE1Rg4BOUoWAT1OGgFBUiIBSVoqAVFeNgFZZj4BZW5KAW12VgF5gmIBiYpyAZWWfgGloo4Bta6eAcW+rgHVysIB6drSAgHq6gIZ/v4CNg8WAlInLgJyO0oCklNiArZrfgLeg5oDCp+2Aza70gNi0+4ByXYGBd2CEgX1jh4GCZoqBh2mMgYxsj4GRbpGBlXCTgZlylIGcc5aBnnSWgZ90l4GfdJeBnnSWgZxzlYGZcpSBlnGTgZNvkoGObZCBimuOgYVpjIGAZomBe2SHgXZhhIFxXoGB2bf8gNCx9oDHq/CAvqbqgLag5ICum96AppbYgJ6R0oCXjMyAkIfHgIqCwYCEfryAfnm2gHl1sYB0cayAb26ogGtqo4BnZ6CAY2ScgGBimIBdX5WAWl2TgFhbkIBWWo6AVViMgFNXioBSVomAUVWHgFBUhoBPU4WATlOEgE5Sg4BNUoKATVGCgE1RgYBMUYGATFCAgExQgICXn/5/kJn2f4+Y9X+PmPR/jpfzf42W8n+NlvF/jJbxf4yV8H+MlfB/jJXwf4yV8H+Mle9/jJXvf4yV73+Mle9/jJXvf4yV8H+MlfB/jJXwf4yV8H+MlfB/jJXxf4yV8X+LlfF/i5Xxf4uU8n+LlfJ/i5Xyf4uV83+LlfR/jJb0f4yW9X+Nl/d/jpj4f4+Z+n+Rmvx/kpv+f0pOgIBLT4KATVGDgE5ShYBQU4eAUlWKgFRXjIBWWY+AWVuSgFxdlYBfYJiAYmKcgGZln4BpaKOAbWungHJvq4B3crCAfHa0gIJ6uoCIf7+Aj4TEgJaIyoCejtCAppPWgK+Z3IC4nuKAwaTogMup7oDUrvOA3bT5gOa4/YB3XoGBe2GDgX9ihYGCZIaBhWaIgYdniYGJZ4mBimiKgYpoioGJaImBiGeJgYZmiIGDZYeBgGSGgX1ihIF5YIKBdl6AgeO5/YDbtPiA07D0gMur74DDpuqAvKLkgLSd34CtmNqApZPVgJ6Pz4CYisqAkYbFgIuBwICFfbuAf3m2gHp1sYB1cqyAcW6ogGxrpIBoZ6CAZGScgGFimIBdX5WAWl2SgFhbj4BWWY2AVFeLgFJWiYBQVIeAT1OFgE5ShIBNUYOATFGBgEtQgYBLT4CAlZ7+f5Sd/X+TnPx/k5z7f5Kb+n+Rm/l/kZr4f5CZ93+Jk+5/iZLtf4iS7H+Ikex/h5Hrf4eQ6n+GkOp/hpDpf4aQ6X+GkOl/hpDpf4aP6X+GkOl/ho/of4aP6X+Gj+l/ho/pf4aP6X+Gj+l/ho/pf4aP6X+Gj+p/ho/qf4WP6n+Fj+p/hY/qf4WP63+Fj+t/hY/rf4WP7H+GkO1/hpDtf4eR7n+IkvB/iZPxf4qU83+MlfV/jpf4f5CZ+3+Tm/5/S0+BgExQg4BOUYWAUFOHgFJViYBUV4yAV1mPgFpbkoBdXZWAYGCYgGNim4BnZZ+Aa2ijgG9rp4Bzb6uAeXKvgH52tICEeriAin69gJCDwoCXh8eAn4zNgKaR0oCuldeAtprcgL2f4YDFo+WAzKfqgNOr7oDarvGA4LL0gOW094Dqt/mA7bn7gPC6/IDxu/2A8bv9gPC6/IDvufuA67j6gOe2+IDjtPaA3bHzgNiu8IDRq+2Ay6jpgMSk5oC+oOKAt5zdgLCY2YCqlNSAo5DQgJ2My4CXiMeAkYTCgIuAvoCGfLmAgXm1gHt1sIB3cayAcm6ogG5rpIBpaKCAZWScgGJimIBeX5WAW1ySgFhaj4BWWIyAVFaKgFJVh4BQU4WATlKEgE1RgoBMUIGAlZ7/f5Sc/X+Sm/t/kZr5f5CZ93+PmPZ/jpf1f42W9H+MlvN/jJXyf4uV8X+LlPB/ipPvf4SN53+DjeZ/g4zlf4KM5X+CjOR/gYvkf4GL43+Bi+N/gIvif4CK4n+Ai+J/gIrif4CK4n+AiuJ/gIrif4CK4n+AiuJ/gIrif4CK4n+AiuN/gIrjf4CK43+AiuN/gIrjf4CK43+AiuN/gIrkf4CK5H+AiuR/gIrlf4CL5X+Bi+Z/goznf4OM6H+Ejep/hY7sf4eQ7n+IkfB/ipPzf42V9n+Pl/l/kpr8f0tOgIBMT4KATlGEgFBTh4BTVYmAVVeMgFhZj4BaW5GAXV2UgGFgmIBkYpuAaGWegGxoooBwa6aAdW+qgHpyroB/dbKAhXm2gIt9u4CRgb+Al4XDgJ6JyICkjcyAqpHQgLGU1IC3mNiAvJvbgMKe3oDHoeGAy6PjgM+l5YDRp+eA06jogNWo6IDVqOiA1KjogNKn54DQpuaAzaXkgMmj44DFoeCAwJ7egLub24C2mNiAsJXVgKuS0YCmj86AoIzKgJuIxoCVhcKAkIG+gIt+uoCGe7aAgXeygHx0roB3caqAc22ngG9qo4BrZ5+AZ2WbgGNimIBgX5WAXV2RgFpajoBXWIyAVFaJgFJUh4BQU4SATlGCgExQgYCWnf5/lJv8f5Ka+X+QmPd/jpf0f42V83+LlPF/ipPvf4mS7n+Ike1/h5Hsf4eQ63+GkOp/ho/pf4WP6H+Ejuh/f4ngf36I339+iN9/fYfef32H3X98h91/fIbdf3yG3H98htx/fIbcf3yG3H98htx/fIbcf3yG3H98htx/e4bcf3yG3H98htx/fIbcf3uG3H97hdx/e4Xcf3uF3H97hd1/e4Xdf3uF3X97hd1/e4Xdf3uF3n98ht5/fIbff3yH4H99h+B/fojif3+J43+AiuV/govmf4OM6X+Fjut/h5Duf4qS8X+MlPR/j5f4f5KZ/H9LToCATU+CgE9RhIBRU4aAU1WJgFZXi4BZWY6AW1uRgF9dk4BiYJaAZWKagGllnYBtaKCAcmukgHZuqIB7cauAgHSvgIV4s4CKe7eAkH66gJWCvoCahcKAn4jFgKSLyICpjcuArZDOgLGS0IC1lNKAt5bTgLqX1YC7mNaAvJjWgL2Z1oC8mNaAu5jVgLmX1IC3ltOAtJTRgLCS0ICskM2AqI7LgKSMyICgicaAm4bDgJeEwICSgbyAjX65gIl7toCEeLKAgHWvgHxyq4B3b6iAc2ylgG9qoYBsZ56AaGSbgGRil4BhX5SAXl2RgFtajoBYWIuAVVaJgFNUhoBRUoSAT1GCgE1PgICWnPx/k5r5f5GY9n+OlvN/jJTxf4qT73+Jke1/h5Drf4aP6n+Fjuh/hI3nf4OM5n+CjOV/govkf4GL43+AiuJ/gIrif3+J4X96hNp/eoTZf3mD2X95g9h/eILXf3iC1394gtd/eILWf3iC1n93gtZ/d4LWf3eB1n93gdZ/d4HWf3eB1n93gdZ/d4HWf3eB1n93gdZ/d4HWf3eB1n93gdZ/d4HXf3eB1393gdd/d4HXf3eB1393gdd/d4HYf3iC2H94gtl/eYLaf3mD2n96hNx/e4Tdf3yF3n99h+B/f4jif4GJ5H+Di+d/hY3qf4eP7X+KkfB/jZTzf5CW93+Umft/l5z/f01PgYBPUYOAUlOGgFRUiIBXVoqAWViNgFxbkIBgXZKAY1+VgGZimIBqZJuAbmeegHJqoYB2bKWAe2+ogH9yq4CDda6AiHixgIx6tYCQfbeAlH+6gJiBvICchL+An4XBgKKHwoCkiMSAponFgKeKxoCoi8aAqIvGgKiLxoCnisWApYnFgKOIw4Chh8KAnobBgJuEv4CYgr2AlYC7gJF+uICNfLaAiXmzgIZ3sICCda6AfnKrgHpwqIB2baWAc2uigG9on4BsZpyAaGOZgGVhloBiX5OAX1yQgFxajYBZWIuAVlaIgFRUhoBRUoOAT1GBgJue/n+XnPt/lJn3f5GW9H+OlPF/jJLuf4mR7H+Hj+l/ho7of4SM5n+Di+R/gYrjf4CJ4X+AieB/f4jff36H3n99ht1/fYbdf3yF3H97hdt/e4Taf3aA1H92gNN/dX/Tf3V/0n91f9J/dH7Sf3R+0X90ftF/dH7Rf3R+0X90ftF/c37Qf3N90H9zfdB/c33Qf3N90H9zfdF/c33Rf3N90X9zfdF/c33Rf3N90X9zfdF/dH3Rf3N90X90fdJ/dH3Sf3R+0n90ftJ/dH7Tf3V+1H91f9R/dn/Vf3eA1n94gdd/eYLZf3qD2n97hNx/fYXef3+H4H+BieN/g4rlf4WM6H+Ijut/i5Hvf46T8n+RlvZ/lZn6f5mc/X9OT4GAUFGDgFNShYBVVIeAWFaJgFpYjIBdWo6AYFyRgGRek4BnYZaAamOZgG5lm4ByaJ6AdWqhgHlspIB9b6aAgHGpgINzq4CHda2AinewgI15sYCPerOAkny1gJN9toCVfreAln63gJZ/uICXf7iAln+4gJZ+t4CVfraAk322gJF8tICPe7OAjXmygIp4sICHdq6AhHSsgIFyqoB+caiAe2+mgHhto4B0aqGAcWiegG5mnIBrZJmAaGKWgGVglIBiXpGAX1yPgFxajIBaWIqAV1aHgFVUhYBSUoOAUFGBgJ2e/n+Zm/p/lZn2f5KW8n+PlO9/jJHsf4mP6n+Hjud/hYzlf4OK43+BieF/gIjff3+H3n9+htx/fYXbf3yE2n97hNl/eoPYf3mC1395gtd/eIHWf3eB1X93gNV/c3zPf3N8zn9yfM5/cnvNf3F7zX9xe81/cXvMf3F6zH9xesx/cHrMf3B6zH9wesx/cHrLf3B6zH9west/cHrMf3B6zH9wesx/cHrMf3B6zH9wesx/cHrMf3B6zH9wesx/cHrMf3B6zX9xes1/cXrNf3F7zn9xe85/cnvPf3N80H9zfNB/dH3Rf3V+0392ftR/d4DVf3iB1396gtl/e4Pbf32F3X9/ht9/gYjif4SK5H+GjOh/iY7rf4yQ7n+Pk/F/k5b0f5aY+H+am/x/T0+AgFFQgoBTUoOAVlSGgFhWiIBbV4qAXlmMgGFbjoBkXZGAZ1+TgGlhlYBtY5iAcGWagHJnnIB1aZ6AeGuggHtsooB9bqSAgG+mgIJxp4CEcqiAhXOpgIZzqoCHdKuAiHSrgIh0q4CIdKuAh3SrgIZzqoCFc6mAhHKogIJxp4CAcKaAfm+lgHxto4B5bKGAd2qggHRpnoBxZ5yAb2WagGxkmIBpYpaAZ2CTgGRekYBhXI+AX1uNgFxZi4BaV4iAWFWGgFVUhIBTUoKAUVCAgJ6e/H+am/l/l5j1f5OW8X+Qk+5/jZHrf4qP6H+HjeV/hYvjf4OJ4X+BiN9/f4bdf36F2399hNp/e4PYf3qC1395gdZ/eIHVf3eA1H93f9N/dn/Sf3V+0X91ftF/dH3Qf3N9z39wecp/cHnKf295yX9veMl/b3jIf254yH9ueMh/bnjIf253x39ud8d/bXfHf213x39td8d/bXfHf213x39td8d/bXfHf213x39td8d/bXfHf213x39td8h/bnfIf253yH9ud8h/bnfIf253yX9ueMl/b3jKf294yn9wect/cHnLf3F6zH9xes1/cnvOf3N8z390fdF/dn7Sf3d/1H95gNZ/eoHYf3yD2n9+hNx/gIbef4KI4X+FiuR/iIznf4uO6X+OkOx/kZPwf5SV83+YmPZ/nJv6f6Ce/X9SUICAVFKCgFZThIBZVYaAW1aIgF1YioBgWoyAYluOgGVdkIBnX5KAamCTgGxilYBuY5eAcWWYgHNmmoB1Z5uAdmicgHhpnYB5ap6AemqfgHtrn4B7a6CAe2uggHtroIB7a5+AemufgHlqnoB4aZ6Ad2mdgHVonIBzZ5uAcWaZgHBkmIBtY5aAa2KVgGlgk4BnX5GAZV2QgGJcjoBgWoyAXlmKgFxXiIBZVoaAV1SEgFVTg4BTUYGAo6D+f5+d+3+bm/d/mJj0f5SV8H+Rk+1/jpHqf4uO53+JjeR/horif4SJ33+Ch91/gIbbf36E2X98g9d/e4LWf3mB1X94gNN/d3/Sf3Z+0X91fdB/dH3Pf3R8zn9zfM1/cnvNf3J7zH9xest/cXrLf253xn9udsZ/bXbFf212xX9sdcR/bHXEf2x1xH9sdcR/a3XDf2t1w39rdcN/a3TDf2t0w39rdMN/a3TDf2t0w39rdMN/a3TDf2t0w39rdMR/a3TEf2t0xH9rdcR/a3XEf2x1xH9sdcV/bHXFf2x1xX9tdsZ/bXbGf252x39ud8h/b3fIf3B4yX9wecp/cXnLf3J6zX9ze85/dXzQf3Z90X94ftN/eYDVf3uB1399g9l/f4Tbf4GG3X+EiOB/horif4mM5X+Mjuh/j5Drf5KS7n+WlfF/mZf0f52a93+gnPp/pJ/9f1RRgIBWUoKAWFODgFpVhYBcVoeAXliIgGBZioBiWouAZFuNgGZdjoBoXpCAaV+RgGtgkoBsYZOAbWGUgG5ilIBvY5WAcGOVgHBjloBwY5aAcGOWgHBjloBvY5WAb2KVgG5ilIBtYZOAa2GSgGpgkoBpX5CAZ16PgGVdjoBkXI2AYlqLgGBZioBeWIiAXFeHgFpWhYBZVISAV1OCgFVSgYCmof5/o5/7f5+c+H+cmvV/mZfyf5WV73+Sk+x/j5Dpf4yO5n+KjON/h4rhf4WI3n+Dh9x/gIXaf3+E2H99gtZ/e4HUf3qA0394f9F/d37Qf3Z9z391fM5/dHvNf3N7zH9yest/cXnKf3F5yX9weMh/b3jIf293x39ud8d/bHXDf2x0wn9rdMJ/a3TCf2tzwX9qc8F/anPBf2pzwH9qc8B/anLAf2lywH9pcsB/aXLAf2lywH9pcsB/aXLAf2lywH9pcsB/aXLAf2lywH9pcsB/anLBf2pywX9qc8F/anPBf2pzwn9rc8J/a3PCf2t0w39sdMN/bHTEf211xX9tdcV/bnbGf293x39wd8h/cXjJf3J5y39zesx/dHvNf3Z8z393fdF/eX7Sf3qA1H98gdZ/foPYf4CE2n+Dhtx/hYjff4iK4X+Ki+R/jY3mf5CQ6X+Tkut/lpTuf5mW8X+dmPR/oJv2f6Od+X+nn/x/qqH/f1dSgYBYU4KAWlSDgFtVhIBdVoaAXleHgGBYiIBhWYmAYlqKgGNaioBkW4uAZVuMgGZcjIBmXI2AZlyNgGdcjYBnXI2AZlyNgGZcjYBlXIyAZVuMgGRbi4BjWoqAYlmKgGFZiYBgWIiAXleHgF1WhoBbVYWAWlSDgFhTgoBXUoGAVVGAgKih/X+lnvp/opz3f5+a9X+cmPJ/mZbvf5aU7H+Tkup/kJDnf42O5H+LjOJ/iIrff4aI3X+Ehtt/gYXZf4CD139+gtV/fIHTf3p/0n95ftB/d33Pf3Z8zX91e8x/dHvLf3N6yn9yecl/cXjIf3B4x39vd8Z/b3fGf252xX9tdsR/bXXEf2x1w39rc8B/anLAf2pyv39qcr9/aXK/f2lxvn9pcb5/aXG+f2hxvn9ocb5/aHG9f2hxvX9ocb1/aHC9f2hwvX9ocL1/aHC9f2hwvX9ocb5/aHG+f2hxvn9ocb5/aXG+f2lxvn9pcb9/aXG/f2lyv39qcsB/anLAf2tywX9rc8F/bHPCf2x0w39tdMR/bnXFf292xX9vdsZ/cXfIf3J4yX9zecp/dHrLf3V7zX93fM5/eH3Qf3p/0n98gNN/foHVf4CD13+ChNl/hIbbf4aH3X+Iid9/i4vif46N5H+Qj+Z/k5Dpf5aS63+YlO1/m5bwf56Y8n+hmvR/pJz3f6ae+X+pn/t/q6H9f66j/39YUoCAWVOBgFpTgoBbVIKAXFWDgF1VhIBdVYSAXlaFgF5WhYBeVoWAXlaFgF5WhYBeVoWAXlaFgF5WhIBdVYSAXFWEgFxVg4BbVIKAWlSCgFlTgYBYUoCArqP/f6yi/X+poPt/p5/5f6Sd93+im/V/n5nzf52Y8H+alu5/l5Tsf5WS6X+SkOd/kI7lf42N4n+Li+B/iYnef4eI3H+Ehtp/goXYf4CD1n9/gtR/fYHTf3t/0X96fs9/eH3Of3d8zX91e8t/dHrKf3N5yX9yeMh/cXjHf3B3xn9vdsV/b3bEf251w39tdcN/bXTCf2x0wn9rc8F/a3PAf2pxvn9pcb1/aXG9f2lxvX9ocLx/aHC8f2hwvH9ocLx/aHC8f2dvu39nb7t/Z2+7f2dvu39nb7t/Z2+7f2dvu39nb7t/Z2+7f2dvvH9nb7x/Z2+8f2hwvH9ocLx/aHC8f2hwvX9pcL1/aXC9f2lxvn9qcb5/anG/f2pyv39rcsB/bHPBf2xzwX9tdMJ/bnTDf291xH9wdsV/cHfGf3J3x39zeMh/dHnKf3V6y393e8x/eHzOf3p9z397f9F/fYDTf3+B1H+BgtZ/goTYf4WF2n+Hh9t/iYjdf4uK33+Ni+F/j43jf5KO5X+UkOd/lpLpf5mT63+ble1/nZbuf5+Y8H+hmfJ/o5r0f6Wc9X+nnfZ/qJ74f6qf+X+roPp/rKD7f62h+3+uovx/rqL8f6+i/X+vov1/r6L9f6+i/X+uovx/rqL8f62h+3+soft/q6D6f6qf+X+onvh/p533f6Wc9X+jm/R/opryf6CY8X+el+9/nJbtf5qU7H+Xk+p/lZHof5OQ5n+RjuR/j43if42L4H+Lit5/iYjcf4eH2n+Fhtl/g4TXf4GD1X9/gtN/foDSf3x/0H97fs9/eX3Nf3h8zH92e8t/dXrJf3R5yH9zeMd/cnjGf3F3xX9wdsR/b3bDf251w39udMJ/bXTBf2xzwX9sc8B/a3K/f2tyv39qcr5/aXC8f2lwvH9pcLx/aHC7f2hvu39ob7t/aG+6f2dvun9nb7p/Z2+6f2dvun9nbrp/Z266f2duun9nbrp/Z266f2duun9nbrp/Z2+6f2dvun9nb7p/Z2+7f2hvu39ob7t/aG+7f2hwvH9pcLx/aXC8f2lwvX9qcb1/anG+f2tyv39rcr9/bHLAf21zwX9tdMF/bnTCf291w39wdcR/cXbFf3J3xn9zeMd/dHnIf3V6yn93est/eHvMf3l8zX97fc9/fH/Qf36A0X9/gdN/gYLVf4OD1n+FhNh/hobZf4iH23+KiNx/i4nef42L33+PjOF/kY3if5OO5H+VkOV/lpHnf5iS6H+Zk+l/m5Tqf5yV7H+dlu1/n5buf6CX7n+gmO9/oZjwf6KZ8H+imfF/o5nxf6OZ8X+jmfF/o5nxf6KZ8X+imfB/oZjwf6GY73+gl+9/n5fuf56W7X+dlex/m5Trf5qT6n+Zkuh/l5Hnf5aQ5n+Uj+V/ko7jf5CN4n+PjOB/jYvff4uJ3X+JiNt/iIfaf4aG2H+Ehdd/g4PVf4GC1H+AgdJ/foDRf31/z397fs5/en3Nf3l8zH93e8p/dnrJf3V5yH90eMd/c3jGf3J3xX9xdsR/cHbDf291wn9udMF/bnTBf21zwH9sc79/bHK/f2tyvn9rcb5/anG9f2pxvX9pcLt/aXC7f2lvu39pb7p/aG+6f2hvun9ob7p/aG+6f2duuX9nbrl/Z265f2duuX9nbrl/Z265f2duuX9nbrl/Z265f2duuX9nbrl/Z266f2duun9nb7p/aG+6f2hvun9ob7t/aW+7f2lwu39pcLx/aXC8f2pwvX9qcb1/a3G+f2xyvn9scr9/bXK/f21zwH9uc8F/b3TCf291wn9wdcN/cXbEf3J3xX9zd8Z/dHjHf3V5yH92esl/eHrKf3l7y396fM1/e33Of31+z39+f9B/f4DRf4GB0n+CgtR/g4PVf4WE1n+Ghdd/iIbZf4mH2n+KiNt/jIncf42K3X+Oi95/kIvff5GM4H+SjeF/k47if5SO43+Vj+R/lY/kf5aQ5X+XkOV/l5Hmf5iR5n+YkeZ/mJHmf5iR5n+YkeZ/mJHmf5eR5n+XkeZ/lpDlf5aQ5X+Vj+R/lI/jf5OO4n+SjeJ/ko3hf5CM4H+Pi99/jovef42K3X+Lidx/iojaf4mH2X+Hhth/hoXXf4WE1n+Dg9R/goLTf4GB0n9/gNF/fn/Pf31+zn98fs1/e33Mf3l8y394e8p/d3rJf3Z5yH91ecd/dHjGf3N3xX9ydsR/cXbDf3B1wn9wdcJ/b3TBf25zwH9uc79/bXO/f2xyvn9scr5/a3G9f2txvX9qcbx/anC8f2pwu39qcLt/aXC7f2lvun9pb7p/aW+6f2hvun9ob7p/aG+5f2hvuX9obrl/aG65f2huuX9obrl/aG65f2huuX9obrl/aG65f2huuX9obrl/aG+6f2hvun9ob7p/aW+6f2lvu39pb7t/aXC7f2pwu39qcLx/a3C8f2txvX9rcb1/bHG+f2xyvn9tcr9/bnO/f25zwH9vdMF/cHTBf3B1wn9xdcN/cnbDf3N2xH9zd8V/dHjGf3V4x392ech/d3rJf3h6yn95e8p/enzLf3t9zH98fc1/fX7Of35/z39/gNB/gYDRf4KB0n+DgtN/hIPUf4WD1X+GhNZ/h4XWf4iF13+Jhth/iYfZf4qH2X+LiNp/i4jaf4yI23+Nidt/jYncf46K3H+Oitx/jordf46K3X+Pit1/j4rdf46K3X+Oit1/jordf46K3H+Oitx/jYncf42J23+MiNt/i4jaf4uI2n+Kh9l/iYfYf4iG2H+Ihdd/h4XWf4aE1X+Fg9R/hIPTf4OC0n+CgdJ/gYHRf4CA0H9+f89/fn7Of3x+zX97fcx/enzLf3l7yn95e8l/eHrIf3d5x392ecZ/dXjGf3R3xX9zd8R/cnbDf3J2w39xdcJ/cHXBf3B0wX9vdMB/bnO/f25zv39tcr5/bXK+f2xyvX9scb1/a3G8f2txvH9qcLt/a3C7f2twu39qcLt/anC7f2pwu39qcLp/am+6f2pvun9pb7p/aW+6f2lvun9pb7p/aW+6f2lvun9pb7p/aW+6f2lvun9pb7p/aW+6f2lvun9pb7p/am+6f2pwu39qcLt/anC7f2pwu39rcLx/a3C8f2txvH9scb1/bHG9f2xxvX9tcr5/bXK+f25yv39uc79/b3PAf29zwH9wdMF/cHTBf3F1wn9ydcJ/cnbDf3N2xH90d8R/dHfFf3V4xn92eMZ/dnnHf3d5yH94esh/eXrJf3p7yn96fMp/e3zLf3x9zH99fc1/fX7Nf35+zn9/f89/gH/Pf4CA0H+BgNB/goHRf4KB0X+DgtJ/g4LTf4SC03+Fg9N/hYPUf4WD1H+GhNR/hoTVf4aE1X+GhNV/hoTVf4eE1X+HhNV/h4TVf4aE1X+GhNV/hoTVf4aE1H+GhNR/hYPUf4WD1H+Fg9N/hILTf4SC0n+DgtJ/g4HRf4KB0X+BgdB/gYDQf4CAz39/f85/fn7Of35+zX99fcx/fH3Mf3t8y397fMp/envJf3l7yX94esh/eHrHf3d5x392ecZ/dXjFf3V3xX90d8R/c3bDf3N2w39ydsJ/cXXCf3F1wX9wdMB/cHTAf29zv39vc79/bnO+f25yvn9tcr5/bXK9f21xvX9scbx/bHG8f2txvH9tcb1/bHG8f2xxvH9scbx/bHG8f2xxvH9rcbx/bHG7f2twu39rcLt/a3C7f2twu39rcLt/a3C7f2twu39rcLt/a3C7f2twu39rcLt/a3C7f2twvH9scbx/bHG8f2xxvH9scbx/bHG8f2xxvX9tcb1/bXK9f21yvX9tcr5/bnK+f25yvn9uc79/b3O/f29zv39wc8B/cHTAf3B0wH9xdMF/cXXBf3J1wn9ydcJ/c3bDf3N2w390dsR/dHfEf3V3xH91eMV/dnjFf3Z4xn93ecZ/d3nHf3h6x394esh/eXrIf3l7yX96e8l/envKf3t8yn97fMt/fHzLf3x9y399fcx/fX3Mf319zH9+fs1/fn7Nf35+zX9/fs1/f37Of39/zn9/f85/f3/Of4B/zn+Af85/gH/Of4B/zn+Af85/gH/Of4B/zn+Af85/f3/Of39/zn9/f85/f37Nf39+zX9+fs1/fn7Nf35+zH99fcx/fX3Mf319y398fMt/fHzKf3t8yn97fMp/envJf3p7yX95esh/eXrIf3h6x394ecd/d3nGf3Z5xn92eMV/dXjFf3V3xH90d8R/dHfDf3N2w39zdsJ/cnbCf3J1wn9xdcF/cXXBf3F0wH9wdMB/cHTAf29zv39vc79/b3O+f25zvn9ucr5/bnK+f21yvX9tcr1/bXG9f29zvn9vc75/bnO+f25yvn9ucr5/bnK+f25yvn9ucr5/bnK9f25yvX9ucr1/bnK9f25yvX9ucr1/bnK9f25yvX9ucr1/bnK9f25yvn9ucr5/bnK+f25yvn9ucr5/bnK+f25yvn9vc75/b3O+f29zvn9vc79/b3O/f29zv39wc79/cHO/f3B0wH9wdMB/cHTAf3F0wH9xdMB/cXTBf3F1wX9ydcF/cnXBf3J1wn9zdcJ/c3bCf3N2w39zdsN/dHbDf3R2w390d8R/dXfEf3V3xH91d8V/dnjFf3Z4xX92eMV/dnjGf3d4xn93ecZ/d3nGf3h5x394ecd/eHnHf3h6x394esd/eXrIf3l6yH95esh/eXrIf3l6yH95esh/envIf3p7yX96e8l/envJf3p7yX96e8l/envJf3p7yX96e8l/envJf3p7yX96e8l/envIf3p7yH96esh/enrIf3l6yH95esh/eXrIf3l6x395esd/eHrHf3h5x394ecd/eHnGf3d5xn93ecZ/d3jGf3Z4xX92eMV/dnjFf3Z4xX91d8R/dXfEf3V3xH90d8N/dHbDf3R2w39zdsN/c3bCf3N2wn9ydcJ/cnXBf3J1wX9ydcF/cXXBf3F0wH9xdMB/cXTAf3B0wH9wdL9/cHO/f3Bzv39wc79/b3O/f29zv39vc75/cXXBf3F1wH9xdMB/cXTAf3F0wH9xdMB/cXTAf3F0wH9xdMB/cXTAf3F0wH9xdMB/cXTAf3F0wH9xdMB/cXTAf3F0wH9xdMB/cXTAf3F0wH9xdMB/cXTAf3F0wH9xdMB/cXTAf3F1wX9xdMF/cXXBf3F1wX9ydcF/cnXBf3J1wX9ydcF/cnXBf3J1wX9ydcF/cnXBf3J1wX9ydcF/cnXCf3J1wn9ydcJ/c3XCf3N2wn9zdsJ/c3bCf3N2wn9zdsJ/c3bCf3N2wn9zdsJ/dHbDf3R2w390dsN/dHbDf3R2w390dsN/dHfDf3R3w390d8N/dHfDf3R3w390d8N/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3xH91d8R/dXfEf3V3w391d8N/dXfDf3R3w390d8N/dHbDf3R2w390dsN/dHbDf3R2w390dsJ/dHbCf3N2wn9zdsJ/c3bCf3N2wn9zdsJ/c3bCf3N1wn9zdcJ/c3XCf3J1wn9ydcF/cnXBf3J1wX9ydcF/cnXBf3J1wX9ydcF/cnXBf3J1wX9ydcF/cnXBf3F1wX8=","Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSAxNiArWCAzMgq3mGCAuJpigLmbZIC5m2WAuJtkgLaZYoCyll+AsJNbgKyPVoCnik+AoIJCgJh5PoCQcTeAk3U4gJd5OoCRdDOAmXgsgJFyKoCPcCuAkW8pgI1sJYCXdSmAm3oxgJ18OYCPcjmAlnc6gJt6O4CbeDiApINGgKiFPoCxklaAtJVdgMasgIDFq4CAwql+gMGnfIDApnuAv6d8gL+nfIC/pnqAvaV3gL2iboCoi0qAmHpCgJuATYCki1qAqI5agKqMT4CdfkSAm3xGgJ1+R4CcfUaAnX5HgJ+ATICaekOArYhDgMSeY4DBnWiAu5ZggLSPV4Cuh0qAsYpJgL+fXoDGqn6As5pogKePWYCojk6Ap45NgKiOTYCki0uAm4VUgJ2JXYCznnWAsphegJd6P4CbgUuAnoRPgKOKV4CulmWArZFVgJZ4RYCcgFGAnoFQgJ+DT4Cig0+AoYNRgJ6CU4CcfEWA0KdkgNarcIDOo2OAyJtXgMeaVIDCk02Axp9YgMywg4C6nVOAwKNOgL2qa4C9rX6Ava2BgLqnb4Czm1GApo5LgJN+T4Cpj1KAo4VEgJt8PICZeTqAnoJHgKyTXYCpjE6Amn9KgK2PUYC4ml2Aw6VigMakYoDDo2aAtJVWgJ+DToDOpFuA4rNtgMycUIDDjz2AxpA/gMyXSIDUpVeAspZfgNi4YIC/s4uAuq+NgLOnf4C0p32AurCSgLuylYDCr22At59agIdtNYCceSyAg2QggOu1QX+EZiKAm345gJ+ERIC1ml6AtpxngMKnc4DOsXyA0bJ/gMmqeIC/o26AwKFngL+ZT4DRnUKAwYcpgLd/LYDAhCeA1ZQsgKmAOoDfvWmAtqZzgKyjeYCjmnOA+OGkf/nipn+flHGAp599gKSYbIDh0ZCAo4lSgMudN3+BYid/hmUkf5x5M3+IbCqApo1TgLyicIDBpHCAzJ9ngcuYVoLUoV6CuZFggbikeICsmW+Au5lagLKBLYDinDR/25Urf9mTL3+IXRuA4bJhgKmZaoGWhFGAybSCgKefhYGMiYyBhoKEgerbuYC/rX2AjHlHgH+GhoPMqlKBjXg/hNaeO37rrkB+4aM1fvLDWX+uk1KAx6x6gNm6gYCQazeC1qZTg7GNToSEZDWCw6+AgLWieIDar16Aqn0yg7F3In+0eyd/sXgkf41oMIOQbDCCjYRshKWWYYCOg2eB6enng4SHjoWIjZiFqayyg7qzhYD33IZ/uax7gJN7OYDFmTp/z5g5fsaTOX7MlDh+255If66VVIDHrn+A0riFgIuPmoSfoquEcHeChd6tgYHKtIaAuaV9gMKgXYCLWiGAyJJFfvefOH3uojB++Kszf7yRQYDXwImAm6F2gbbp8IKdoqSCn6Kpg7CxuYN5fYODYnmOgneGhIGGhUl/inksf7SGM37FkDl+yphDfolvOH+cdj1/nIVMgLSec4DGrX+A0NXng7m5uoPO0NODz8W6gsKthYC0on2AtplhgLN8PX/t16t/0oEyfdeRK36rcyF/jGoygKGQZ4CUdU+Auo1bf4xtSn+cbFF9lnRjffLHiH7RslR+wdDcgLueWH/GmEd/76dEfb1vJX3Mdih9qHk9fsikW3+Dbj+AmYFcgKmPZoCwnZuCh3Z9goh3f4KhgWuBrpl1gKaUc4CmjV2A26BIf5ZWGH6zSQx9/noafcJyH37us1V/gm9JgI5ZNX/miFB+kGRIf49oUn+Ub1t/nnVaf96LWH6RWi9+7Lhpfql8OX+QShJ+/HMSffxzEn36dhZ9tXIxfsCcXn+UgF6AootlgJ2BcYGpioWBqYiBgYJkTYGok3KAnY1xgPHDgX/kfi9+oT8HfqM7Bn6oPQZ+s04OfsGNRX+8lV5/+n4ufohMJn+bZkZ/sYRqf6+EbH+VYkN/84dBfpNIG36GPQ9+rE8QfqxNDH6oSgt+oEUJfplDCn6YRAt+3pJPfoRxVYCJc1SAlmA+gLR5WYCxcU6AoGtHgJSBZYCKfGaAg1Atf9BXEH7TVA1+1FIMftlTDH7cVw5+3l4XfuZqIX6LRBl/jEkff4tOJn+QVS5/iVEuf4tNJn+DRBt/83UmfvV1IX7zdh5+3WgXftJeEn7AUg5+vVAOfsRTD37OWRN+920dfqdOGn/fdDN//pFKf4RJIoDmeDR/qlAff/VsIH7+cBx+gDcMf4I2C3+BNQt/iTkMf4s9D3+NQRN/jkMXf5NIGn+HQxl/gkMZf4JEG3+DRBp//n8wfoRAFn+FQRR/hD4Uf4tCE3+GPxB//HAafvJnF370aBh+gzkOf409EH+WQhN/oEkWf7VYH3/DZCl/yGQof8ReI3+0Ux1/o0kYf51GFX+XQRF/jz0Pf5Q/D3+YQxF/mkQTf5lHFn+cSxp/hkAWf4I/Fn/1fC1+ikYYf/R6LH6EQBV/gT8Vf/N2J36KPxJ/hj0Sf4A5EX+QQBF/9Wsffog9EX+DOhF/jEAUf5JDFX+RQRZ/oUsaf5pJG3+yVBx/o0oaf6FKGH+pShd/lUUYf5RCFX+gRhR/hzwTf5dFFH+EPBN/kEMWf41DFn+IQRR/j0QVf5BDFX+IPhR/724lfvVzJX6APRJ/i0ATf4s/En+UQBF/lUERf44+EX+BOBF/hzsRf5A+En+MQBN/iD4Tf5ZDFH+QPxR/ij0Uf5pFFn+gSBZ/mEEUf51EFX+hSBV/jkATf4U7En+BORJ/lkQUf5JDE3+JQBN/iUIUfw==","Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSAxNiArWCAzMgrkfyuA2HorgMx0K4DBcCqAuGwrgLJpK4CpZiqAo2MqgJ5hKoCaXyqAl14qgJVdKoCUXSuAk1wrgJFcKoCRWyqAklwqgJVdKoCYXiuAnWErgKJjK4CpZiuAsWkrgLptK4DEcSuAz3YrgNt7K4DkfyuA7YMrgPSGK4D1hyuA74QrgNZrGIGiVBaB/oosgNN4LIC0aiuAnmApgJFaKYCIVymAgVMpgPijUn/unlF/6JtRf+SaUX/imlJ/5JxUf+adVn/nnlZ/7aFWf/ilVn+FVyuAkFsrgJ5iLICyaiyAz3csgPuLLYCdUxeBwmQYgeRyGIGCQA2Cl0kNgpdJDYKFQQ2CjEUNgq5bGIHzhy2AvnArgJ5hKoCNWiqAgVQogPOgT3/lmEx/2ZFKf82KR3/DhEZ/wINGf76DR3+/hUl/wodLf8qNT3/PkFF/3ptWf+2jWX/8qlp/jFstgJ5jLYC5by2A8IcugK5cGIGDQg2CvVwPgv14EIKGPwiDiEAIg81iD4KWUBWBz3YngKZjJoCLViWA+Z9If+2ZRn/ql0Z/8p1If++ZRX/djj9/xoA6f65wM3+fZi5/n2Yvf5tjLX+gaDB/sXQ3f8GAP3/Jh0R/yolGf8+MR3/clEx/6ptNf4VVJ4CdXyaAz3YngJNOFIH3dg+ClkUGhIk9BYS4UweE53YXgZ9gJICJVSKA8phAf9iHOX/MfzR//Zo9f5daIICLURyA4oMsf71wJn+rZiN/yngqf7ZrJH+YWB1/rGQif79wJn/Odyh/3oErf/GOMX/9lzd/6o84f8N6M3+zcTF/v3s4f8+EOn/ojzp/hU8cgKlhH4DKciKA/ngOg99/J4C+cSaAqm4rgI1aJICCTxyAtmcff8dxIX+oYB9/hVQ0f1Nno4LieUd++4xIfspuNn6GTh1/zXgmf61gGX+8ah5/gUkZf5JOIn6YVyp+7Nh+f5teKX+ASBd/pl0bf6xiHn+rZSJ/z3wrf/WSL3+EThiAh1EZgIpWHoCXYSWAsXUvgPmoQoC/dySAj1UYgIFMF4CuYRt/i0sXf+p5Nn69yuyCZ3qZheDr9IObWjN/m182f4FLHH/Leyl/pVwZf7hnHX+GSh1/3YNQfmx8ooN5kIqEl6hqg83ha4HsfTp+zXQgf92EKn+JVByAlFocgJhbGYC7cB+AyH0kgLd0IoCzciWA1ZIxgdqIL3+RVRqA3YApf5lWGX+JRxN/p2Y3frSmioLpyIOD0cx/g8SZSITWh0l+7IIrftZ6LX6UURt+nVYXf8lyLX6RiUmD3uvchJacioTc77GCs8iigq2ocYDAbR9/65U5f6NrK4Dvmzh/glEXf714JIDMgyiAomMdgOyyaoKHWimB6JY8f4lYIoDplzp/klYdf8ZmHn6QdkyBnJt2go99ToPk6puC9cNehNSva4K5aCZ+rWgvfoROJn6iWx5+89FtgMqXRoSaiViExaqAg4mSfIKuo4uC/N+xgaVcHH6QWiV/uoQ9f8SQQH/TmDl/2JUwf6hvIn+WYB9/u5Vbg8eMR4BpjkB8wYNBf6x0NX+sayd+8pIofGuHSnzx6MeA1MmogePhtoDt7LJ/4N6nfohBFH3MaD986Z1vfLhxRnyoeECAqHk+g8S9e4LYwJKCqLOIfZa9cnuGplJ7gXE2fNSXZX2fpGt8nt1xe7fwcHuW4Wx7WYI+fJKCW33vknF+ia5XfHqVR3zAdTV+tWgmfrn7c3tmlEh8jolPfoNzYYC7pol/rrxmfI2nSXt7l0F7jHUyfNtsOnu0f158uWktfJFVJH7AeT5+6Z5XftSneX5025N9b9OCfHb0mnxXmld8iFIcfYhIF3/wv5l/gUETf4RePX20hFN8snhRfquZaX1dgT18hoRhfbJuN36sXRx+1pAqfLD2e3qAWzt/pYt6gK3Nqn5djE58k9Bte4m7YHtsrWV8kbpyfIRfQn6xelJ+w4Zaft6da37ws4F+5LGGfvr83n1Hg1N8doJHfMiDQn2iURZ/q3lVf8CNbH+sWR1/n0MPf6NYLn6MXzR+1sWRfLnRmXzmjll954hFfbVgJH2AQx19jVw1fr2IZn6MaFZ+oex3e4zrjHyJ9Zp8fdqIfG22b3zQ4458zJ5xfvW/kX6OcVp/oIJsf7CUgn+rkYN/nod8f8eqln6PWTt+mU8kfuaCOH/6ooN/95tof/KBN3/4fiJ/s2cwft2OSn7Xllx+5pxtfY9RNH6mYjx+wnhBftWBPX7YiEB+yoRIfp9pOX6GZCx9yalKfK6cRnzMt1h8kXxDffHFfX2ogV1+rotwfd+yjn2hfWh+vo1+fr2If36uamZ+jDo7foQzMX6XRTV+6YJQfvmxln6Iamt/hlxOf/GVSn67Xzl+iVUyf7d+S3+eaj1/vY5gffGsYn6RZzx/lWU1f49hMX+EWS1/6ZxNfsmHRX6qdD1+2JdVfbSBTX2jelB96rKAfLdwY3zhd3F8i1RJfcaTbH3RpH99lXNSfolZRn7qi3Z9gEY5fo5WQH74sIF9vppwfZh8YX2qimV96bN2fY9rRX/NlFB+yZJOfrODSH6mf0t+vJJifcudZX21i1l91aBgfdyjX33co1990JtbfcSTWH3ZpGN91KFkfemxan3wtm59+8F5fdecbn29gmd9y4ZofZZYQn6VU0B+nmxNfp9vUH6QZ0p+hWJJfoZfRX6EWEB+hVhAfo5lQ36kfk9+q4VTfquGU36aeEp+g2dCfg==","Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSAxNiArWCAzMgq+Vx1+ulUdfrRSHH6yUBt+qEsafplDGX6pSxp+rU4bfqVKG36sTht+p0sbfqZLG36iSBl+pkoafqtMGn6rTRp+rk4afqxNG36rTRt+qUsbfqtMGn6tTRp+qEoZfqpLGX6pShl+pkkZfqpMGn6yUBt+wFccfsNZHX7DWh5+wloefrtRHH6wTRt+rEsafqZGGH6sSxl+r00afq5MG36vTh1+q00efqRMIH6lTSB+oUkdfp5FGn6iRhl+pUcYfqlJGn6lSRx+r1Ejfv6men5+jqSGxFwrfrlPHX7DURp+z1UafsVQGX64Shh+vU8bfs5YHn7fYyJ+4GYlfsVXIn7GVx9+vlIafrhSG36sTRx+qEsefqZIGn6fRRp+oEYbfqZJG36uUSN+kKTAhW17koKnTiF+oEUafp5DGH6bPxZ+oEMWfqVFGH6qSh1+ulUmfr1WKH68UB9+w1AafshQGn7ETRl+2VcZfuVdG37uZSN++Gomfo1IJH+asMaF4WQmfsxXHX7GWR1+wlocfrtZIH60yu+ExWItfrxWH36zUyF+oUgdfq1OIH6sTyJ+o0gdfqZKG36jSh5+a36ShJ9GGn6YQhl+oEUZfq1NHX7PbTd+64JHfuN2PH7OWR9+21wefu5lI37jXB9+YWqBhI9BGn+dRht/qVAkf6RRKH+BOBR/2F0dfr1YHX69XiV+6ohLfvOTWn7wi1F+x2Qwfr5XI37AXSt+ip+8g85fKn7KWyd+vFQffqFIHH6gUy1+hz0afrh3UH6mhm5/1K6Rf+nBqH/30Ll/2K2Lf92shn/ZpoN/lF4/f7pQHn6zTyR+ulEgfsVUHn7NVyF+7WsrfuNrLn6TpL6DsJFxf4RvVYCOeWCA2LWPf+W/n3/vw6N/uZV+f4RbRn+hb1l/67mnf4JpYYDbr5d/rIlvf45sVH+DY0p/pIRqf6pxVn+VenqAp42OgLecnoD10bJ/w59+f6uUgYCijHuAspF8f5ByYH+4m4l/t5eCf6SEcH+UdWJ/3p54frZ5WH6bmo2As7y3gJihf4CxmXR/r6+IgJmjg4Kun3KBvJ2If+/Jsn+6rJmAq6uMgMvLpYCIjmmBm39jf9esg36mh21/ypFzf9GwuYDfv8iApZCegeGykH/ryaZ/t6GOgL2lj4CEcmSA+r+QgJJyV4OBZUyD6Kx/gp99YIKegmt/lX1qf/H04H+71Yd/tMGWf96+iH7X6J9/59WMgamYaILatKN/+9bDf4F1ToKVgVKCq6SAgeTwloCHZk9/jmZNfoJrWH/bnHx/vpqWgMursYDHpKeAuYlqf556W3/bx7F/n4lwgNKvjX+6hmSBk3Nag2JxkIVyf56FqK3GhKeKdX+Xhqp/mZvHf8vamH/c1rN+lH1pfYB5SX+rkGeCjnx7gpKBi36mjYR/8qx+gtqphoKngmaBqYl3gPLFwH6DaVt/xJByfqZcO3+cgoB/w6augKiHg4CATTN/sVsrfoiAeH+Zgmh/nIJofu+yloL1wKeDkoFhgpF1ZYOfiHmDxaSQflhdo3/Yw7F9lXx4fXt8gn23rLN8uLC1e/jl1n2Wgod+mp/KfKydyn20oaWAkpWogKmy1X9/gJd/rpWYfriMdn6Qb11+1nVFfp9+b3/9zcB/kndwgNR/U376eTJ9gV5Ffph8c33GwdN89NLhftCwuYGJeXiAn46agYd2eIL+1cN9lIF1fcC3t36Nf3l9cniJfoOFkn7f4tx9jpCSf4N/i399hKF/q7LTf3J1goDW3PF/iouVf6Kno3+doLF/vq6gfo+MjH7nz7d+lYNyf5aEdH+ZhnV/7c6xfvDhxH6ykXN+tp+Ffburon2skXp/8cGcgIZuXoDZtZx/sJWBgMSmkX/m0MB+xLq1f7Crp3+in5h/oZ2Vf5mUjX+2sat/urOvf9DLzH/f2tx/6OLff9/d33/P0Nh/w8PDf8C8un+2raZ/pp6Uf5+Zi3+YkIF/ioBwf4B5a3/Pwql+4d/Jfu7cxX7Vx7t+taedf5WHgIDDqpyAnYyEgJ6NhICxn5iAjIJ/gPLf2H+EgH+A39vYf9bSy3/NxLp/1szEf+PXyn/v5Np/9+/rf/Tq6X/79/5/7ujof+Xh4n98fYKA8enjf+nd03/p2s1/3s3Bf9jHu3/GtaV/rp6Nf5+QgX+hm5N/w7esf9jIvn/o2NJ/g3dygJiLhYCViIKAj4J7gI2Cf4CLgoGAj4mLgIJ5coD16Nx/7t/Rf+3g1H/j0sB/8d7If/fo1n+DfXeA/PLof/zw53+Ae3iA/vLmf/Dj1X/56dh/g3tygP3r3X/24tR/8d7Qf+fRwH/izsB/4dHGf+vbzn/o0b9/9+Xaf/7t43+AeHWA/Onff4V6doCHfXmAiX13gIl9dYCOg3qA/ezbf/bm1n/x3cZ/7NfBf/Pjzn/469l/9ebRf/jp1H/35c5/8t7Ff/TexH/15M5//e7af4R8c4CEfHOA//Dff4J6coD15NN/8N/Of/jl1H/y3cl/7tbBf/rm13/56+F/gXhzgId+eICFfXiA/urbf/zm1X/86tt/hn11gIN7c4CJgXiAh391gIV9dICFfnWAhX10gIN7cYCEfXWAg310gIJ8c4CCe3GAg3pwgIJ5boCDe3CAiH90gIh/doCCe3KAgnpxgIJ6coD+7dx//OnVf/7t3H/97Nx//O3ef/7v4H+AeXKAgHlygIJ7dYCEfXaAhn94gIR9d4CGf3eAhn93gA==","Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSAxNiArWCAzMgo1VpaANVaWgDRWloA0VpeANFaYgDRWmIAzVZiAMlSXgDFTloAyVJaAMlSWgDNVl4AzVpmANFebgDVYnYA2Wp6AOFyggDpeooA8YKOAPmOmgD1ho4A8YKGAPF+fgDxenoA8Xp2APF+egDxenYA6XJuAOVqZgDdZl4A2WJaANleWgDVWl4A0VpeAM1WYgDRWmYAyVJiALlCVgC1Ok4AtTpGALU6RgC9Pj4AwUZGAMlOUgDRWmIA2WZyAOFyigDpgqIA+ZK2AQ2u0gEZvuIBKcruAT3i/gFR9woBWf8KAVHu9gE91toBJbq6ARGemgEBioIA7XZuAOVqZgDdYmIA1VpeAOV2kgDpfp4A6X6mAOV+qgDVcqYAyWaaAMVaigDBVnoAwVJuAMlSYgDNWmYA2WZ2AOl2jgD5jq4BEarWAS3PCgFF8zoBZh9yAYpPogG2f84B4q/yAP1mAgXOl8YBhjtmAVH3FgElvtYBDZ6uAPmGkgDlcoIA5XKCAOVyhgDhcooBCbsOAQ3DIgERzzIBFdNCARHPOgD5sxYA7Z76AOmS2gDlisIA6Ya2APGOugD9msoBEbLuAS3XGgFWB1oBjkuyAOlOCgUJdjoFKaZuBVXaogV1+rIFWdaKBRWGNgXKk+oBhjt+AUHrJgEZuu4BBabWAP2aygD5mtIA/aLiAQWy+gFSM9oAsSYCBLUuEgS5MhYEtS4OBUo38gE2F74BLf+KASHnWgEd30IBJeM+ATnzUgFSE34BfkvGAOVOGgUVil4FXdq2Bao3IgYCo5IGQu/OBjLXqgXiczoFZea6BTmydgTtWhoFgku6AUoDZgEp40YBHds+AR3fTgEp93YBPheqAOl+igT1kqoE+Z6+BQGmxgUFqr4E7Y6iBN1ydgTRWk4ExUImBL02DgTFOgYE0UYWBOleMgURjm4FTdbCBaY3LgYux8YFccpOCcIqsgnmVt4JsiauCVGyLgpK89YFwlMuBUXGngUFfk4E4VIiBMk6CgTFNgoEyUIaBNFSOgTdamIFhjc6BYpbhgWWb64Fnnu6BZ5zqgWOV34Fbi9GBVIDCgU93tYFMcquBT3OngVl7rYFlibyBdZvSgYmz74FXbYuCcIejgpasx4LL1uSC6urogtPUw4K6vrCCnJ+Tgt/r7IGlus+Bj6G1gXiKoIFnfpuBY3ubgVd1oYFae6yBXYO9gevh44CEj5uBmKu6gZ+1xoGgtMOBmqy6gZGisYGKm6qBg5OigYCOmYGIkpiBmKCigba7tYHg49SBi4yAgq2rmILUy6yC7c+kguiBOoPMSAeIvoNDg5FvQoPdtHmCrY9kgoxzUYLhuIWBspNvgZF7Y4H62bqA6M+8gOjMvoDkzsaAuLS7gNDg9YB5h5KBgI+bgYGOmYF7iJOBdIGMgXB7h4FqdoCB0OPzgNzq8oB8gYGBlJeQgbe3qYHm48uBkIx6gq6kiYK+o4GCumgwg6dVHYSbazeD7LNrgrORYYKMc1CC4LmDgbSVbYGPd1yB6sqlgMqxm4C6qJyAuKWegLOlpYBtmdmAcKXygDpXgIE7WIKBO1iAgXGn9IBpnOWAYZDVgFyHx4BZgb2AXYK5gGeMwIB1m9CAibHpgFBnhYFlfJuBgpm1ga3B2IH47u2Bl4F0gvHnzoHPz7uBq62fgX+DgoHA0eCApbPEgIiYrIB1iaWAboSkgGJ/q4BmhbWAaY7GgDdWjYA6W5WAO16agDxgnIA8X5qAOVqUgDVVjIAyT4OAXpb2f1yQ7H9gkep/Z5nwfzlTgIBDXoyAUW2egGWDtoCCodWAqMr9gGt5kYF4hJiBaXuOga/P84CSrtGAcIqwgFRslYBFW4OAdaHwf2iV5n9kkuV/YpPsf2Wa+H81UYSASHPCf0t3yn9Mes9/TXzRf0x6z39Idch/RG+/f0Jqtn9AZq5/P2Sqf0JmqX9Gaq5/TXG3f1d+xn9nj9t/fKf1f0xji4Bedp6AcYiwgHuSt4B1jrGAZX2fgFRqjICJsvZ/bpTXf1t+wH9OcLF/R2mqf0NmqH9CZqt/Q2mxf0ZuuX83V5V/OFmYfzlam385W5x/OFqafzZXl380VZN/M1KOfzNRi38zUIl/NVKJfzhVjX89WpN/Q2Kcf01sqX9Zerh/Z4rKf3ic3H+HrOt/kLbzf4+18H+EqOJ/c5bPf2OEvH9VdKt/SWadf0Bdk387V41/OFSKfzZTi382VI1/N1WRf1+U+X5flfx+X5X+fl6V/n5dlP1+XJL6flqQ935ajvN+Wo7xflyP8X5fkfN+Y5b4fjVPgH85U4Z/P1mMf0VhlX9MaZ1/VHGmf1p4rH9efLB/X3ywf1t5q39VcqN/TWmaf0ZhkH8/WYh/OlOCf2ye/H5nmPd+Y5X1fmGT9X5gk/d+WonjflmJ435ZiON+WIfjfliH435XhuJ+V4bhfleG4X5Yh+F+WojiflyL5H5fjuh+Y5LtfmiY8n5tnvl+OlKAfz1VhH8/WId/QluJf0Ndin9EXYp/Q1yJf0Fahn8+V4N/d6f/fnGh+H5sm/J+Z5XsfmOR6X5gjuZ+XYzkflyK435dit9+XInfflyJ3n5cid5+XIneflyJ3n5cid5+XInffl2K335di+B+XozhfmCN435hjuR+Y5DmfmSS6H5mk+l+Z5XrfmiW7H5pl+1+apjufmqY7n5qmO1+aZfsfmmW635olep+ZpPofmWS5n5jkOR+YY7jfmCN4n5fjOF+Xovgfg==","Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSAxNiArWCAzMgqFjaJ+ho+ifomTpX6Klql+i5WnfomTpn6JkqR+h5GjfoeQo36Hj6R+h5CnfoaPp36FjqZ+hI6nfoKNp36DjKZ+iJKofoaQpn6GkKh+hpCofoeRqn6Hkat+hY+qfoWPqH6Hkal+iJKrfoiRqn6HkKh+hY2jfoWNo36IkKZ+iZOofomPoX6Nk6J+kJelfo+VoX6WnKV+7+GVgq+3hYS8x5KEtb+MhIaDWIOan6R+iY+ifoiOpH6GjaV+gomifoOLqH6Ciqd+g42ufoOOs36CjLR+hpG7foqpgIBiimSFlNCZhY3GkYWp8a+E0v3Lf4aPsn6Diql+gYijfn+Fmn6EiZt+jI+efpyepX7CgEOE6rx1go2RlX6z0Ll/coZ6gI2UmX6jrbJ+4fHafoCDlH6BhZh+hImcfoWIn36Giah+gYWnfn+EqX5/hbV+eoa5fneAv351fsh+eIPSfsXTzn+SoPN+wMjQf4GTeIF2gb1+g5SNf2idcISC0JiCg4ihfoeLnH6Ljpd+yqhsgZJmO4SYnJZ+gYiGfnuBgX7r9ft95vD8feLr+n1zd4J+dnqHfnp9jX6DhZR+3PevhPzPhYB/gqZ+gIS0fmmZcISTjl6CZ3HcfmJu5H5fa9Z+Wmfofldl+35XZOZ+W2bZfmFsy35mb7d+WYxrg4TPmIN/hJ5+hIeXfsy7g4GCdFCCipOLfoSNhX58hoF+zuXhfcja232zxs19v9Hffcrc8X3N3/x9b3aHfnZ6iX673bCBin5Ug3p9on6q8sGBvtKhgV9s+n4pMY9/BBe9gwohx4EeLqt/EznbghU5+4EOIIOBECOXgVFl2H5bacB+anawfoF3UoKGjpp+6tmQgvf3vX+dtI9+fZVffmaBfH6o5u59j9H3fUNmgX5GaIV+isL3fYet132kwed9xdXyfW91hH6akmaCucPMfoS4mYF+jK1/JDzrfwkdq4ITH8V/LE23fyA2zn8UH9p/GCO9fzRC5341QuN+DBuOgQgTroJUZtt+gIFdgZOqsH615rx/u/bYfmuMa36P61t9YpyJfpf1uH1hlo1+aqrIfmyx2n5vtN9+aKjMflqOtn5IaYV+lK/QffXyvH+gm3CBeJOGgBEeloAXPNSACxKDgA0WpIA2W+l/LkrsfyEx7n8nOet/JjS+fyUzy38uU89/KTbjfh8wmX9MbKV/eJqef4Ogm39agH2CYIGDfmSReH5VhWh+a6iofkdviH9BaYh/P2iKf0Jrj39RhXp+mO/XfVqTkX5CZYB+U36UfrnftH9VhvR/GCezfylFsX8sOcd/KDrXfzRWjH8vSKB/MEaFfjhIiH5LYtJ+TGDNfjVanX8vQrh+KD2Of0xpkn+s4Nt+iMS4fbO0cHyVnY19cpyffYS6sX1ifJF+jcX8fnqq3H6BuPJ+RGOAf0Bfgn9bhqN+VXSefq3O93y5xLl9j7KDfWBzg31bd7Z9WJL5fShBjn4vSc1+YJb6fmeq6302P7t+Sk/lfmFzrX17kPx9SICxfj5bon09X4F9eLHofZLU4X3r3KB+mpNrf7SLYn6kiGB+xpFlfci2onwST5F9HF6xfShNgH0TVMJ9GFWrfa1vWH2CdHl9iWVUfvHYun6moZF/d2qDf6eG937Xuex9mKm9fBxclH1aw/B8Ua3PfDDA13wvyul8XbKufEugqXxYtuJ8iHVgfYpran6pfnJ+1MCSfpmPb3+Zjmt/7sSNfsGTan6LYUt+pGtefZiFiX3ayuR889LXfIlzfH3ZnIx9qHldftuwin711rB+jIJwf7Ork3+QhIR/aVeQf72K5H68ich+rpKxfuiowH3PlZx9yr26fdbKzH3fqZl9lHFpfrWPmH64h6F+xZKcfvbNvn6MfWh/uqyFf52RbX+Sf11//9Wafs6Ya37EfFh+5LaKfp5mTH7Rq4F+s4Nlfrh8W37eroJ+/teofop+aX+gl4F/opeEf5mKf3/0u9V+emKif29etn+2iPZ+uIbRftGu4361hrl+wpLBftepzX7Jk7N+2KnwfnpoqH/4wL5+inNkf5ODbH+9sYh/va+Cf5uNaH+Uh2F//tKXfoRvT3+PgFx/hXNPf4t9VX+DcFB/3pJpfot8Wn+QhGN/mI1xf7+ykH+Zj35/oJaHf6SclH+VjJd/bVmif2VYz399cqt/1aLjfmFIjX/Mlvl+4qjhfvrS/X7tv/J+8MP0fpeOhn+sn4h/pZl9f6WZe3+lmnl/r591f5B/X3+PfVt/lYZff5SEWX+RgVJ/jn9Uf5GCW3+Pell/+b2OfpB/Yn+1p4R/qJyBf46Fc3+Tin5/rKGPf6GYkX+Tio1/i3yJf+iu137bms5+a02Hf9KV1X7Wlap+5aCofoZvaX+bi3t/oJaEf6CWg3+flHx/kHtgf5SBY3+ZiWZ/m45rf5uOaX+ZjGl/m45of6WXbn+3p3p/vK1/f7irf3+wonl/kn9ef414Xn+EcV1/+9e7fvXUwn730cJ++cu+fvS8rn72uKN+g2dWf4dyWX+JeVp/i3tbf4Z0Vn+BbVN/iHBYf5B2Wn+LcVd/hm9af4hyXH+WiGR/lYhif5SJZH+WimN/l4tkf5mLZH+Yi2V/nY9qf6CSbH+djmh/oJBpf6CTbX+cj2l/oZNqf5+RaX+bjWV/m41mf56Ran+ZjGV/mIpif5aHYX+RhV5/lYhff5WIYH+WiGF/lohgf5OFX3+Qgl5/lYdgf5SFXn+XiWV/moxofw==","Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSAxNiArWCAzMgowUZF/L1CQfy9Pj38tTo5/LE2NfyxOj38rTY5/K02OfyxNjn8uT5B/MFGTfzFTlH8yVJZ/MFSXfzBWnH8zWZ9/NVuffzxhpH8/ZKh/QWaqf0BlqX8+Y6Z/O2GmfzldoX84XJ9/N1uffzRXmX8wVJd/L1OYfyxPkX8sTpB/L1CRfyhMj38nS45/J0uPfylNj38lSYx/JUmMfyZJjH8mS45/J0yOfyhOkX8qUZV/LFSafy9YoH8yXad/OWWxfzxpt38+br5/PnHCfz5xxH89ccR/PG7Cfzpsvn84abh/NmWzfzNhrX8yXqd/MVujfzJaoX8uVJh/LFKVfytQk38oTI5/J1KefyZRnn8mUp9/JlKgfyVRnn8lUJt/JlCcfyVPmX8mUJp/J1KdfypWon8vXat/M2O1fzlswX9Ge9R/SIPif0yN8X9Rlv5/Kk2DgCpNg4ApS4CATY/1f0eG6H9Ae9d/O3HIfzVnun8xYbF/MF6rfzFcp38vWaN/KlSefylTnn8tYb5/LWLCfyxiwX8rYb5/Kl+8fypeu38rXrp/Kly1fylasX8rXLJ/MGK6fzdsyX8/eNp/RoTpfylLgYAuVpGANmOlgD5wtoBCdr6AQna+gD5wtoA5Z6qAMl2cgCtQioBIivJ/P3nbfzhvzH82asV/NWfAfzRlu38uYLZ/LWC5fzV26n82evR/NXnxfzV37n8zdep/MnPmfzFx438wbdl/MGrRfzFqzn82cNZ/P3/rfyRHgYAqUY2ANGCigD9zvYBPjeKAMFWEgTdekIE3XpGBMlaGgVWW7oBHgNGAN2eugCxUk4AkSIGAP4Dsfzt44n84c9t/OnXbfzZw2H8zcN5/I1CZgCVToIAlVKKAJVShgCNRnoAiT5mAIEuSgB9IjIAfRYWAIESBgCNIhYAoUJCAL1yfgDprtIBHgtOALlKBgT1qn4FSiMaBbantgXWy9oFaktKBRHOsgTNbjIFNjeOAO2+7gC9coYAoUZGAJEqIgCJHhYAkSomAI0qLgCJLkIA8fNiAP4LigEKF5YBChOSAPoDggDp61YA3csmANW2/gDRpt4A0Zq+AN2qygD92wIBKhtOAW5/ygDlikYFNgLeBZ6bkgUpwk4LE3/KC98KbiFh/o4JztvmBVIvFgT5pm4FdpPuASojYgD11wIA1abGAMmavgDVsuoA1bsGAN3TLgFFogoFYc4uBV3GJgVBqhIGPxv6Ag7XrgHqn2YB2oNGAdZ7NgHifyYCErNGAlL3hgKva+4Bng5KBgKGzganT54FthpCCk662guT28oKIjoeDp8LKgneSnYK35fqBhazAgWSFmoFSboSBhrjkgHCfzIBmmMuAbqPZgHuz7ICJvvWAiKvSgJa/4oCSu92Aha7UgHegy4Bsk7uAZYatgGKBpoBhgKOAZIGhgG+NqYB7m7aAj7PLgK3Y7YBqhJCBja26gbbb6IF6jpOCvsvFgu305IKKn6OCx/D+gZm9y4FwjZuBqNr6gIm11oBwl7mAXYKkgFV8o4Bbha+AZpK+gHObxoBJj/N/TZb+fyhMgIAnTICASpP7f0aM739Cg+F/P33Xfz55zn8+dsZ/Q3vJf0yI2H9Ym+9/NluIgERxpIBbk82APF+AgVZ/pIFqeYOCvcS+gmWPtYFDaIuBY5/dgEl5roA3X46AWJ30f0mH2n9Aecl/PHXHfz980n9AgNt/Q4blfyNLjH8lTpJ/Jk+TfyVPkn8jTI9/IkqLfyFHhX8/iP9+P4T1fkGD735GifZ+KEyEfy5Wkn84ZaR/RXrAf1mZ6n87YY+AUH6xgISz5ICjz/yAW4q/gEFqmoBip/x/SoPOfzlpq38uV5R/J02Gf0aM+35Dh/V+RYr7fiJFgH8iR4V/MGS/fjBnxH4xZ8V+MGbEfi9lwX4uYr1+LWC4fixds34sXK5+Ll2ufjJitH44bMF+QXnSfkyK6X4uUYV/OGKbf0Z3t39akdZ/dK71f3y1/H9imuB/TH/Bfz1qpn8xV41/TpDyfkJ81n45bsR+NGa5fjJitH4xYbN+MGC0fi9huH4mTpR+Jk+VfiZPln4mTpV+JU6UfiVNkn4lTJB+JUuOfiVMjX4nTY9+KlGUfi5YnX40Yah+PGy4fkZ7zH5SjeR+MFGAfzhcjn8/ZZh/QWeZfztfkX8zVYV/VpXvfkmC1n4+cb9+NmStfjBboX4tVZl+K1KUfilPkX4oTpB+J06RfkWI+n1EiPp9RIf6fUOH+n1Dhvl9Q4b4fUSG931Fh/d9Ron5fUmN/X0nSYN+Kk6Jfi5UkH4zW5p+OWOmfj9tsn5Gd79+TH/KflCF0X5RhtJ+TYHNfkh6xH5Bcbh+OmerfjRen34wV5V+LFGNfilMh34nSYJ+JkeAfkiL/H1Gifp9RYLofUSB531Eged9Q4DmfUOA5n1EgOZ9RIHnfUaD6X1Ihex9SonwfU2N9n1Rkv19KkyDfi1QiH4wVI1+M1iTfjVcl343X5t+OGGefjhhnn44YJ1+Nl2ZfjRalX4xVpB+LlKLfixOhX4qS4F+UJH7fU2M9X1KifB9SIbtfUaE6n1Lh+t9S4fqfUqH6n1Khup9SobqfUqH6n1Lh+t9TIjsfU2K7n1Oi/B9T43yfVCO9H1Rkfd9U5P6fVWV/X0rS4B+K0yAfixNgX4sTYJ+LE2CfixNgn4sTYF+K0yAfitMgH5Ulfx9UpL5fVGQ9n1PjvR9TozxfU2L731Mie19TInsfQ=="];var $x=s0.map((i,e)=>pd(e,Uint8Array.from(atob(i),t=>t.charCodeAt(0)).buffer)),xs=$x.map(({data:i,width:e,height:t})=>{let n=new Rn(i,e,t,on,dt);return n.mapping=Oo,n.colorSpace=wi,n.minFilter=n.magFilter=bt,n.flipY=!0,n.needsUpdate=!0,n.userData.keep=!0,n}),Zh=new Map;function r0(i,e){if(Zh.has(i))return Zh.get(i);let t=fetch("sky-"+i+".bin").then(n=>{if(!n.ok)throw Error("missing environment");return n.arrayBuffer()}).then(n=>i0(i,n,!0)).then(n=>{let s=xs[i];s.dispose(),s.image=n,s.needsUpdate=!0,e()}).catch(()=>Zh.delete(i));return Zh.set(i,t),t}var _l=[],Xo={value:null},yl={value:0};function o0(i,e,t,n){_l.length||(_l=[...xs.slice(2,5),xs[6]].map(o=>{let r=o;return r.mapping=Er,r.wrapS=gn,r.generateMipmaps=!0,r.minFilter=rn,r}));let s=i.material;s.color.set(990756),s.metalness=.15,s.roughness=.16,s.emissive.set(0),s.emissiveIntensity=0,s.customProgramCacheKey=()=>"shop-glazing",s.onBeforeCompile=o=>{Object.assign(o.uniforms,{lobby:{value:_l[[3,4,5,16,17,20].includes(e)?3:0]},suite:{value:_l[1]},studio:{value:_l[2]},storeProjection:sd,storeImage:xl,storeParams:vl,cityImage:Xo,cityReady:yl,probeY:{value:t*.42},lit:{value:+n},occupancy:{value:{warmglass:1,lightglass:.58,glass:.22,darkglass:.1}[s.name]??.12},entryCenter:{value:e===5?9.4:0},isShop:{value:[3,4,5,16,17,20].includes(e)?2:1}});let r=`varying vec3 panelP,wallN; varying vec4 aperture;
`;o.vertexShader=r+`attribute vec4 edgeData;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   panelP=position;wallN=normal;aperture=edgeData;`),o.fragmentShader=r+`
  uniform sampler2D lobby,suite,studio,storeImage;
  uniform mat4 storeProjection;
  uniform vec2 storeParams;
  uniform samplerCube cityImage;
  uniform float cityReady,probeY,occupancy,lit,isShop,entryCenter;
  float sampleHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
  vec3 panorama(vec3 unitRay,float source,float angle) {
    vec2 hitUV=vec2(atan(unitRay.z,unitRay.x)*.15915494+.5+angle,asin(clamp(unitRay.y,-1.,1.))*.31830989+.5);
    vec3 a;
    if(source<.5)a=texture2D(lobby,hitUV).rgb*mix(.58,1.52,step(1.5,isShop));
    else if(source<1.5)a=texture2D(suite,hitUV).rgb*.74;
    else a=texture2D(studio,hitUV).rgb*.57;
    return a/(.95+a*.24);
  }
  `+o.fragmentShader.replace("#include <opaque_fragment>",`
  vec3 N=normalize(wallN);
  vec3 V=normalize(cameraPosition-panelP);
  if(abs(N.y)<.87){
   vec3 U=normalize(cross(vec3(0.,1.,0.),N)),B=cross(N,U);
   vec2 wh=aperture.zw;
   bool box=min(wh.x,wh.y)>.26;
   vec2 p=vec2(dot(panelP,U),dot(panelP,B));
   vec2 part=box?aperture.xy:p;
   vec2 repeatRoom=box?max(vec2(1.),floor(wh/vec2(5.5,4.5)+.19)):vec2(1.);
   vec2 bay=box?wh/repeatRoom:vec2(3.05,3.65);
   vec2 offset=box?aperture.xy+wh*.5:part;
   vec2 center=(fract(offset/bay)-.5)*bay;
   vec2 cell=floor((p-center)*8.+.5);
   float key=sampleHash(vec3(cell,dot(N,vec3(3.,5.,7.))));
   float random=fract(key*19.04);
   float base=1.-smoothstep(4.4,6.1,p.y-center.y);
   vec2 paneCenter=center;
   vec2 paneSize=bay;
   float storefront=step(.5,base);
   float across=p.x-(N.z>.71?entryCenter:0.);
   float roomId=floor((across+6.8)/13.6);
   if(storefront>.5){
    center=vec2(across-roomId*13.6,p.y-2.14);
    bay=vec2(13.6,4.3);
   }
   vec3 v=vec3(-dot(V,U),-dot(V,B),max(.025,dot(N,V)));
   vec3 span=vec3(max(bay.x*1.22,3.6),max(3.17,bay.y+.53),4.32+2.*random);
   if(storefront>.5)span=vec3(14.25,5.2,9.24);
   vec3 entry=vec3(center.x,center.y-span.y*.03,-span.z*.499);
   vec3 distances=(mix(-.5*span,.5*span,step(vec3(0.),v))-entry)/(v+vec3(1e-6));
   vec3 ray=normalize(entry+v*min(distances.x,min(distances.y,distances.z)));
   float source=base>.5?(isShop>.5?0.:1.):(key<.51?1.:2.);
   vec3 inside=panorama(ray,source,storefront>.5?.273+roomId*.227:random);
   float on=step(1.-occupancy,key);
   float emission=mix(.079+.047*random,mix(.069,.72+random*.95,on),lit);
   emission=mix(emission,mix(.105,.441+isShop*.082,lit),base);
   inside*=emission*mix(vec3(.73,.82,1.),vec3(1.,.85,.69),clamp(on+base,0.,1.));
   // Slatted blinds stop at a different height in each upper opening.
   float blind=(1.-base)*step(.57,random)*step(.53-fract(key*33.8)*.92,center.y/bay.y);
   float slat=mix(.43+.57*smoothstep(.06,.54,fract(center.y*24.)),.82,smoothstep(.012,.052,fwidth(center.y)));
   inside=mix(inside,vec3(.38,.332,.27)*emission*slat,blind*.95);
   float rim=min(paneSize.x*.5-abs(paneCenter.x),paneSize.y*.5-abs(paneCenter.y));
   if(box)inside*=.42+.58*smoothstep(.01,.128,rim);
   vec3 outward=normalize(N+.008*U*sin(p.x*2.1+key*4.)+.008*B*sin(p.y*1.8+key*11.)+.006*U*(key-.5));
   vec3 rayR=reflect(-V,outward);
   float projectedD=min(130.,42./max(.28,dot(N,rayR)));
   if(rayR.y<-.005)projectedD=min(projectedD,(panelP.y+.26)/(-rayR.y));
   vec3 lookup=panelP+projectedD*rayR-vec3(0.,probeY,0.);
   vec3 outside=textureLod(cityImage,lookup,clamp(log2(max(length(cameraPosition-panelP)*.022,1.)),0.,3.4)+.26).rgb;
   if(storeParams.y>.002&&N.z>.985&&panelP.y<8.){
    float offsetZ=storeParams.x-panelP.z;
    vec4 projected=storeProjection*vec4(panelP+vec3(0.,0.,offsetZ),1.);
    vec2 uvFace=projected.xy/projected.w;
    float frame=1.-smoothstep(.443,.498,max(abs(uvFace.x-.5),abs(uvFace.y-.5)));
    float blend=frame*storeParams.y*(1.-smoothstep(.45,5.75,abs(offsetZ)))*(1.-smoothstep(5.2,8.,panelP.y));
    vec2 grain=vec2(sin(p.x*3.0+key),cos(p.y*3.7+key))*.0013;
    outside=mix(outside,texture2D(storeImage,uvFace+grain).rgb,blend);
    inside*=1.-.36*blend;
   }
   float f=mix(.47,.347,lit)+.51*pow(1.-clamp(dot(N,V),0.,1.),4.);
   vec3 reflected=mix(outgoingLight,min(outside,vec3(4.3))*vec3(.79,.95,1.07)*f+.24*totalSpecular,cityReady);
   reflected+=vec3(.027,.049,.072)*smoothstep(-.42,.33,rayR.y)*(1.-.4*lit);
   outgoingLight=reflected+(1.-f)*inside+vec3(.014,.023,.032);
   if(box)outgoingLight*=.32+.68*smoothstep(.003,.035,rim);
  }
  #include <opaque_fragment>`)}}var Hi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Ml=class extends Sn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}},Kh=class extends Sn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Jh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new oe);this._width=n.width,this._height=n.height,t=new Ut(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:dt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Js(Hi),this.copyPass.material.blending=nn,this.clock=new nl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,o=this.passes.length;s<o;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ml!==void 0&&(r instanceof Ml?n=!0:r instanceof Kh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var jh=class extends Sn{constructor(e,t,n=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ie}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}};var Sl={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new oe},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new De},cameraProjectionMatrixInverse:{value:new De},cameraWorldMatrix:{value:new De},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new z(-1,-1,-1)},sceneBoxMax:{value:new z(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},bl={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Qh={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function a0(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e6(e),n=t.length,s=new Uint8Array(n*4);for(let r=0;r<n;++r){let a=t[r],c=2*Math.PI*a/n,l=new z(Math.cos(c),Math.sin(c),0).normalize();s[r*4]=(l.x*.5+.5)*255,s[r*4+1]=(l.y*.5+.5)*255,s[r*4+2]=127,s[r*4+3]=255}let o=new Rn(s,e,e);return o.wrapS=gn,o.wrapT=gn,o.needsUpdate=!0,o}function e6(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),o=e-1;for(let r=1;r<=t;){if(s===-1&&o===e?(o=e-2,s=0):(o===e&&(o=0),s<0&&(s=e-1)),n[s*e+o]!==0){o-=2,s++;continue}else n[s*e+o]=r++;o++,s--}return n}var Al={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:md(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new oe},cameraProjectionMatrixInverse:{value:new De},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function md(i,e,t){let n=t6(i,e,t),s="vec3[SAMPLES](";for(let o=0;o<i;o++){let r=n[o];s+=`vec3(${r.x}, ${r.y}, ${r.z})${o<i-1?",":")"}`}return s}function t6(i,e,t){let n=[];for(let s=0;s<i;s++){let o=2*Math.PI*e*s/i,r=Math.pow(s/(i-1),t);n.push(new z(Math.cos(o),Math.sin(o),r))}return n}var $h=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,o,r=.5*(Math.sqrt(3)-1),a=(e+t)*r,c=Math.floor(e+a),l=Math.floor(t+a),h=(3-Math.sqrt(3))/6,f=(c+l)*h,d=c-f,u=l-f,m=e-d,x=t-u,g,p;m>x?(g=1,p=0):(g=0,p=1);let b=m-g+h,_=x-p+h,S=m-1+2*h,A=x-1+2*h,v=c&255,T=l&255,C=this.perm[v+this.perm[T]]%12,y=this.perm[v+g+this.perm[T+p]]%12,M=this.perm[v+1+this.perm[T+1]]%12,E=.5-m*m-x*x;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],m,x));let U=.5-b*b-_*_;U<0?s=0:(U*=U,s=U*U*this._dot(this.grad3[y],b,_));let I=.5-S*S-A*A;return I<0?o=0:(I*=I,o=I*I*this._dot(this.grad3[M],S,A)),70*(n+s+o)}noise3d(e,t,n){let s,o,r,a,l=(e+t+n)*.3333333333333333,h=Math.floor(e+l),f=Math.floor(t+l),d=Math.floor(n+l),u=1/6,m=(h+f+d)*u,x=h-m,g=f-m,p=d-m,b=e-x,_=t-g,S=n-p,A,v,T,C,y,M;b>=_?_>=S?(A=1,v=0,T=0,C=1,y=1,M=0):b>=S?(A=1,v=0,T=0,C=1,y=0,M=1):(A=0,v=0,T=1,C=1,y=0,M=1):_<S?(A=0,v=0,T=1,C=0,y=1,M=1):b<S?(A=0,v=1,T=0,C=0,y=1,M=1):(A=0,v=1,T=0,C=1,y=1,M=0);let E=b-A+u,U=_-v+u,I=S-T+u,G=b-C+2*u,V=_-y+2*u,B=S-M+2*u,L=b-1+3*u,q=_-1+3*u,w=S-1+3*u,R=h&255,P=f&255,O=d&255,k=this.perm[R+this.perm[P+this.perm[O]]]%12,X=this.perm[R+A+this.perm[P+v+this.perm[O+T]]]%12,K=this.perm[R+C+this.perm[P+y+this.perm[O+M]]]%12,D=this.perm[R+1+this.perm[P+1+this.perm[O+1]]]%12,W=.6-b*b-_*_-S*S;W<0?s=0:(W*=W,s=W*W*this._dot3(this.grad3[k],b,_,S));let Z=.6-E*E-U*U-I*I;Z<0?o=0:(Z*=Z,o=Z*Z*this._dot3(this.grad3[X],E,U,I));let j=.6-G*G-V*V-B*B;j<0?r=0:(j*=j,r=j*j*this._dot3(this.grad3[K],G,V,B));let te=.6-L*L-q*q-w*w;return te<0?a=0:(te*=te,a=te*te*this._dot3(this.grad3[D],L,q,w)),32*(s+o+r+a)}noise4d(e,t,n,s){let o=this.grad4,r=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,f,d,u,m,x=(e+t+n+s)*c,g=Math.floor(e+x),p=Math.floor(t+x),b=Math.floor(n+x),_=Math.floor(s+x),S=(g+p+b+_)*l,A=g-S,v=p-S,T=b-S,C=_-S,y=e-A,M=t-v,E=n-T,U=s-C,I=y>M?32:0,G=y>E?16:0,V=M>E?8:0,B=y>U?4:0,L=M>U?2:0,q=E>U?1:0,w=I+G+V+B+L+q,R=r[w][0]>=3?1:0,P=r[w][1]>=3?1:0,O=r[w][2]>=3?1:0,k=r[w][3]>=3?1:0,X=r[w][0]>=2?1:0,K=r[w][1]>=2?1:0,D=r[w][2]>=2?1:0,W=r[w][3]>=2?1:0,Z=r[w][0]>=1?1:0,j=r[w][1]>=1?1:0,te=r[w][2]>=1?1:0,de=r[w][3]>=1?1:0,Ae=y-R+l,Y=M-P+l,fe=E-O+l,ce=U-k+l,ae=y-X+2*l,he=M-K+2*l,Me=E-D+2*l,ge=U-W+2*l,ye=y-Z+3*l,Oe=M-j+3*l,ke=E-te+3*l,H=U-de+3*l,F=y-1+4*l,Q=M-1+4*l,se=E-1+4*l,le=U-1+4*l,ne=g&255,Ee=p&255,pe=b&255,Te=_&255,Be=a[ne+a[Ee+a[pe+a[Te]]]]%32,me=a[ne+R+a[Ee+P+a[pe+O+a[Te+k]]]]%32,we=a[ne+X+a[Ee+K+a[pe+D+a[Te+W]]]]%32,Ge=a[ne+Z+a[Ee+j+a[pe+te+a[Te+de]]]]%32,Le=a[ne+1+a[Ee+1+a[pe+1+a[Te+1]]]]%32,be=.6-y*y-M*M-E*E-U*U;be<0?h=0:(be*=be,h=be*be*this._dot4(o[Be],y,M,E,U));let He=.6-Ae*Ae-Y*Y-fe*fe-ce*ce;He<0?f=0:(He*=He,f=He*He*this._dot4(o[me],Ae,Y,fe,ce));let J=.6-ae*ae-he*he-Me*Me-ge*ge;J<0?d=0:(J*=J,d=J*J*this._dot4(o[we],ae,he,Me,ge));let xe=.6-ye*ye-Oe*Oe-ke*ke-H*H;xe<0?u=0:(xe*=xe,u=xe*xe*this._dot4(o[Ge],ye,Oe,ke,H));let Se=.6-F*F-Q*Q-se*se-le*le;return Se<0?m=0:(Se*=Se,m=Se*Se*this._dot4(o[Le],F,Q,se,le)),27*(h+f+d+u+m)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,o){return e[0]*t+e[1]*n+e[2]*s+e[3]*o}};var Tl=class i extends Sn{constructor(e,t,n=512,s=512,o,r,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=a0(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Ut(this.width,this.height,{type:dt}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new ct({defines:Object.assign({},Sl.defines),uniforms:Ln.clone(Sl.uniforms),vertexShader:Sl.vertexShader,fragmentShader:Sl.fragmentShader,blending:nn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Ka,this.normalMaterial.blending=nn,this.pdMaterial=new ct({defines:Object.assign({},Al.defines),uniforms:Ln.clone(Al.uniforms),vertexShader:Al.vertexShader,fragmentShader:Al.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new ct({defines:Object.assign({},bl.defines),uniforms:Ln.clone(bl.uniforms),vertexShader:bl.vertexShader,fragmentShader:bl.fragmentShader,blending:nn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ct({uniforms:Ln.clone(Hi.uniforms),vertexShader:Hi.vertexShader,fragmentShader:Hi.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ll,blendDst:Cr,blendEquation:$n,blendSrcAlpha:al,blendDstAlpha:Cr,blendEquationAlpha:$n}),this.blendMaterial=new ct({uniforms:Ln.clone(Qh.uniforms),vertexShader:Qh.vertexShader,fragmentShader:Qh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Vc,blendSrc:ll,blendDst:Cr,blendEquation:$n,blendSrcAlpha:al,blendDstAlpha:Cr,blendEquationAlpha:$n}),this._fsQuad=new di(null),this._originalClearColor=new Ie,this.setGBuffer(o?o.depthTexture:void 0,o?o.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new yr,this.depthTexture.format=Xs,this.depthTexture.type=Ys,this.normalRenderTarget=new Ut(this.width,this.height,{minFilter:tn,magFilter:tn,type:dt,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=md(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=nn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=nn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=nn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=nn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=nn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,o){e.getClearColor(this._originalClearColor);let r=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(o||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_renderOverride(e,t,n,s,o){e.getClearColor(this._originalClearColor);let r=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,o=t.clearAlpha||o,s!=null&&(e.setClearColor(s),e.setClearAlpha(o||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new $h,n=e*e*4,s=new Uint8Array(n);for(let r=0;r<e;r++)for(let a=0;a<e;a++){let c=r,l=a;s[(r*e+a)*4]=(t.noise(c,l)*.5+.5)*255,s[(r*e+a)*4+1]=(t.noise(c+e,l)*.5+.5)*255,s[(r*e+a)*4+2]=(t.noise(c,l+e)*.5+.5)*255,s[(r*e+a)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}let o=new Rn(s,e,e,on,si);return o.wrapS=gn,o.wrapT=gn,o.needsUpdate=!0,o}};Tl.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var wl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ef=class extends Sn{constructor(){super(),this.uniforms=Ln.clone(wl.uniforms),this.material=new Xa({name:wl.name,uniforms:this.uniforms,vertexShader:wl.vertexShader,fragmentShader:wl.fragmentShader}),this._fsQuad=new di(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Zc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Kc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===No?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===$c?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===jc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var l0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ie(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Zo=class i extends Sn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new oe(e.x,e.y):new oe(256,256),this.clearColor=new Ie(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Ut(o,r,{type:dt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Ut(o,r,{type:dt});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Ut(o,r,{type:dt});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}let a=l0;this.highPassUniforms=Ln.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ct({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new oe(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ln.clone(Hi.uniforms),this.blendMaterial=new ct({uniforms:this.copyUniforms,vertexShader:Hi.vertexShader,fragmentShader:Hi.fragmentShader,blending:ol,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ie,this._oldClearAlpha=1,this._basic=new Ci,this._fsQuad=new di(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new oe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,o){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new ct({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new oe(.5,.5)},direction:{value:new oe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new ct({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Zo.BlurDirectionX=new oe(1,0);Zo.BlurDirectionY=new oe(0,1);var c0={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new oe(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};var tf={},h0=Object.fromEntries(["asphalt_01","beige_wall_002","concrete_wall_005"].flatMap(i=>["diff","rough","nor_gl"].map(e=>[i+"_"+e,i+"_"+e+".jpg"]))),n6=new $a;function f0(i){for(let e of Object.keys(h0)){let t=n6.load(h0[e],i);t.wrapS=t.wrapT=gn,t.anisotropy=8,t.userData.keep=!0,tf[e]=t}}function i6(i,e,t=1){let n=i.attributes.position,s=i.attributes.normal,o=new Float32Array(n.count*2);for(let r=0;r<n.count;r++){let a=n.getX(r),c=n.getY(r),l=n.getZ(r),h=s.getX(r),f=s.getY(r),d=s.getZ(r),u=Math.abs(f)>.72;o[r*2]=(u?a:a*d-l*h)/e,o[r*2+1]=(u?-l:c)*t/e}i.setAttribute("uv",new Rt(o,2))}function Ko(i,e,t,n,s,o=1){let r=i.material;i6(i.geometry,t,o),r.map=tf[e+"_diff"],r.roughnessMap=tf[e+"_rough"],r.normalMap=tf[e+"_nor_gl"],r.normalScale.setScalar(n),r.color.multiplyScalar(s)}function u0(i,e,t,n){let s=i.userData.size;for(let o of i.children){let r=o.material;if(r.name.includes("glass")){o0(o,t,s.y,n);continue}r.name==="roof"?(Ko(o,"concrete_wall_005",6.7,.78,1.54),r.roughness=1.04):r.metalness<.1&&!r.emissiveIntensity&&(t===19&&["Finish_111519","Finish_181d23","Finish_242930"].includes(r.name)?Ko(o,"beige_wall_002",3.4,.141,1.21,2.1):t===8||t===18?Ko(o,"beige_wall_002",3.8,.31,1.27,3.25):(Ko(o,"beige_wall_002",4.5,.65,1.27,3.75),r.roughness=.93)),t0(o,t,n,s)}e.traverse(o=>{let r=o.material;if(!r)return;let a=r.name==="Finish_726e69";(a||r.name==="Finish_b5a596")&&(a?(Ko(o,"asphalt_01",4.85,1.08,.88),r.roughness=.81):(Ko(o,"concrete_wall_005",3.95,.67,1.2),r.roughness=.94),o.userData.streetFinish=!0,r.customProgramCacheKey=()=>a?"bitumen":"cement",r.onBeforeCompile=c=>{c.uniforms.mirrorPlane=Ks.matrix,c.uniforms.roadView=Ks.roadView,c.uniforms.water=Ks.wet,c.uniforms.plotSize={value:[s.x*.5,s.z*.5,+n,+a]},c.vertexShader=`varying vec3 streetP;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
streetP=position;`),c.fragmentShader=Zp+`uniform vec4 plotSize;varying vec3 streetP;
`+c.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 uvM=mat2(.221,.154,-.154,.221)*vMapUv;
      vec3 mottling=texture2D(map,uvM).rgb;
      diffuseColor.rgb*=mix(vec3(.48),vec3(1.66),mottling);
      vec2 at=abs(streetP.xz)-plotSize.xy;
      float meters=max(at.x,at.y);
      float track=abs(fract((meters-7.4)/3.12)-.50);
      float rubbed=plotSize.w*(1.-smoothstep(.03,.136,abs(track-.244)))*(1.-smoothstep(4.,10.,min(at.x,at.y)));
      diffuseColor.rgb*=1.-.138*rubbed;
      diffuseColor.rgb*=.55+.45*smoothstep(-1.,1.8,meters);
      diffuseColor.rgb*=1.-.32*exp(-4.*abs(meters-6.17));
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+.073-rubbed*.081,.31,.93);
    `).replace("#include <opaque_fragment>",`
      if(plotSize.z>.5 && plotSize.w<.5 && meters<6.){
       float v = at.x>at.y?streetP.z:streetP.x;
       float lobe=.62+.38*cos(v*2.1);
       float power=exp(-abs(meters-.9)*.51);
       outgoingLight+=vec3(1.,.558,.238)*power*lobe*.228;
      }
      ${Kp}
      #include <opaque_fragment>`)})})}function d0(i,e,t){if(!i.extensions.has("EXT_color_buffer_float"))return null;let n=new Jh(i);n.setPixelRatio(1);let s=new jh(e,t),o=new Tl(e,t,512,512);o.updateGtaoMaterial({radius:2.35,distanceExponent:1.86,thickness:1.48,distanceFallOff:1,scale:1.51,samples:16}),o.blendIntensity=.91;let r=matchMedia("(pointer: coarse)").matches,a=location.search.includes("studio"),c=o.setSize.bind(o);o.setSize=(B,L)=>{let q=a?1:r?.55:.73;c(Math.max(1,Math.round(B*q)),Math.max(1,Math.round(L*q))),o.normalRenderTarget.setSize(B,L)};let l=o.render.bind(o);o.render=(...B)=>{let L=[];e.traverseVisible(q=>{(q.userData.skipAO||q.material?.transparent||q.name==="Horizon")&&L.push(q)});for(let q of L)q.visible=!1;try{l(...B)}finally{for(let q of L)q.visible=!0}};let h=new Zo(new oe(512,512),.16,.36,1);h.highPassUniforms.smoothWidth.value=.39;let f=dd(i,e,t,o),d=new Js(c0);e0(d);let u=$p(o.depthTexture);u.uniforms.rangeBuffer.value=o.depthTexture,n.addPass(s),n.addPass(o),n.addPass(f),n.addPass(h),n.addPass(u),n.addPass(new ef),n.addPass(d);let m=0,x=!1,g=40,p=0,b=0,_,S=!0,A=0,v=0,T=0,C=1,y=0,M=null,E=0,U=0,I=0,G=[];function V(B){if(a)return;let L=performance.now(),q=L-y;if(y=L,M!==_||q>450||q<5){G.length=0,M=_,E=0;return}if(G.push(q),G.length<14)return;G.sort((O,k)=>O-k);let w=G[7],R=G[12];G.length=0,E=w<35&&R<40?E+1:0;let P=w>53?Math.max(.68,C-.16):w>41&&R>52?Math.max(.68,C-.08):E>=8?Math.min(1,C+.08):C;Math.abs(P-C)>.005&&(E=0,C=P,B.resize(v,T))}return{moon(B){x=B},ground(B,L,q){_=B,S=L!==16,A=q},lens(B,L){g=Math.max(1,B),p=L},prepare(){if(a)return;let B=0;if(e.traverseVisible(q=>{q.isPointLight&&B++}),this.lastLights===B)return;this.lastLights=B;let L=i.getRenderTarget();try{i.setRenderTarget(n.readBuffer),i.compile(e,t)}finally{i.setRenderTarget(L)}},present(B,L=!1){f.invalidate();let q=performance.now();(!L||!A||!S)&&(Ks.wet.value=0),L?_&&S&&q-m>=150&&(Ks.wet.value=0,rd(i,e,t,_),hd(i,e,_,t,A,S),m=q):m=q,h.strength=x||B?.218:.102,h.threshold=x?.61:B?.735:1.19,d.uniforms.nightMix.value=+B,u.enabled=o.enabled=f.enabled=!1;try{n.render()}finally{o.enabled=f.enabled=!0}},render(B,L=!1){_&&S&&(Ks.wet.value=0,rd(i,e,t,_)),_&&hd(i,e,_,t,A,S),m=performance.now(),h.strength=x||B?.218:.102,h.threshold=x?.61:B?.735:1.19,u.enabled=p>0,u.uniforms.lens.value.set(1/t.near,1/t.far,1/g,p),d.uniforms.nightMix.value=+B,d.uniforms.filmFrame.value=p>0?b++%127:0,V(this),f.draw(n,_,B,x,L)},resize(B,L){v=B,T=L;let q=a?775e4:r?1e6:25e5,w=a?1:C*Math.min(a?1.8:r?1.5:1.65,Math.max(devicePixelRatio,a?1.38:r?1:1.24),Math.sqrt(q/(B*L))),R=Math.max(1,Math.round(B*w)),P=Math.max(1,Math.round(L*w));U===R&&I===P||(U=R,I=P,n.setSize(R,P),u.uniforms.pixel.value.set(1/R,1/P),d.uniforms.resolution.value.set(1/R,1/P))}}}function p0(i,e,t,n){let s=new Ns(innerWidth>780?512:256,{type:dt,generateMipmaps:!0,minFilter:rn});Ks.wet.value=0;let o=new Ls(.4,3200,s);o.position.y=n*.42;let r=[],a=[];for(let c of t.children)c.visible&&(c.isLight?(a.push([c,c.intensity]),c.intensity=0):(r.push(c),c.visible=!1));try{o.update(i,e)}finally{for(let c of r)c.visible=!0;for(let[c,l]of a)c.intensity=l}Xo.value=s.texture,yl.value=1;for(let c of t.children){let l=c.material;l?.metalness>.45&&(l.envMap=s.texture,l.envMapIntensity=.9)}return s}var gd={masonry:[1.65,1.65,.41,.17],metal:[.63,.23,.12,.14],enamel:[.26,.26,.061,.076],glass:[1.13,1.48,.027,.083],cloth:[.17,.17,.28,.107],bark:[.49,1.31,.39,.112],leaf:[.37,.42,.18,.11],earth:[3.65,3.65,.54,.125],lacquer:[.41,.41,.094,.102]};function m0(i){let e=gd[i][3],t=128,n=t*t,s=new Float32Array(n),o=new Float32Array(n),r=337061;function a(){return r=Math.imul(r,1664525)+1013904223>>>0,r/2147483648-1}let c=(u,m)=>(u&127)+((m&127)<<7),l=(u,m,x)=>u+(m-u)*x;function h(u,m,x,g){let p=Float32Array.from({length:u*m},a);function b(_,S){return p[_%u+u*(S%m)]}for(let _=0;_<t;_++)for(let S=0;S<t;S++){let A=S*u/t,v=_*m/t,T=A|0,C=v|0,y=A-T,M=v-C;y*=y*(3-2*y),M*=M*(3-2*M);let E=l(l(b(T,C),b(T+1,C),y),l(b(T,C+1),b(T+1,C+1),y),M),U=c(S,_);s[U]+=x*E,o[U]+=g*E}}if(h(6,6,.54,.48),h(23,23,.49,.27),h(128,128,.17,.16),i==="metal")h(5,100,.53,.41);else if(i==="bark")h(79,9,.73,.56);else if(i==="cloth")for(let u=0;u<t;u++)for(let m=0;m<t;m++)s[c(m,u)]+=.31*Math.cos((m+u)*Math.PI/4)+.29*Math.sin((m-u)*Math.PI/4);else h(77,77,.41,.28);let f=new Uint8Array(n*4),d=new Uint8Array(n*4);for(let u=0;u<t;u++)for(let m=0;m<t;m++){let x=c(m,u),g=4*x,p=s[c(m-1,u)]-s[c(m+1,u)],b=s[c(m,u-1)]-s[c(m,u+1)],_=127.5/Math.sqrt(1+p*p+b*b);f[g]=Math.round(127.5+p*_),f[g+1]=Math.round(127.5+b*_),f[g+2]=Math.round(127.5+_),f[g+3]=255;let S=Math.round(255*Kt.clamp(1-e+e*o[x],.4,1));d[g]=d[g+1]=d[g+2]=S,d[g+3]=255}return{normals:f,rough:d}}var xd=new Map,g0=new WeakSet,x0=new Map;function s6(i){if(xd.has(i))return xd.get(i);let[e,t,n,s]=gd[i],o=128,{normals:r,rough:a}=x0.get(i)||m0(i);x0.delete(i);function c(h,f){let d=new Rn(h,o,o);return d.name=i+" "+f,d.wrapS=d.wrapT=gn,d.repeat.set(1/e,1/t),d.magFilter=bt,d.generateMipmaps=!0,d.minFilter=rn,d.anisotropy=2,d.userData.keep=!0,d.needsUpdate=!0,d}let l={normal:c(r,"normal"),rough:c(a,"roughness"),strength:n,mean:1-s};return xd.set(i,l),l}function r6(i,e,t){return i.isSkinnedMesh||i.userData.textile?"cloth":i.geometry.attributes.coat?"enamel":t.includes("glazing")||/glass/i.test(e.name)?"glass":/bark|trunk|branch/i.test(i.name)?"bark":/canopy|fan|grass|frond/i.test(i.name)?"leaf":t==="HollywoodHills"||i.geometry.type==="PlaneGeometry"&&e.roughness>=.97?"earth":e.metalness>.32?"metal":e.emissiveIntensity>0&&e.emissive.getHex()||e.roughness<.48?"lacquer":"masonry"}var o6=`
#if defined(USE_FOG) && defined(FOG_EXP2)
  float atlasDy=-dot(viewMatrix[1].xyz,vViewPosition);
  float atlasH0=max(cameraPosition.y,0.);
  float atlasH1=max(cameraPosition.y+atlasDy,0.);
  float atlasDH=(atlasH1-atlasH0)*.0067;
  float atlasRho=exp(-atlasH0*.0067);
  float atlasMean=abs(atlasDH)<.003?atlasRho*(1.-.5*atlasDH):
      (atlasRho-exp(-atlasH1*.0067))/atlasDH;
  float atlasPath=fogDensity*length(vViewPosition)*mix(.48,1.12,atlasMean);
  float atlasMist=1.-exp(-atlasPath*atlasPath);
  vec3 atlasAir=fogColor;
  #if NUM_DIR_LIGHTS > 0
   float atlasPhase=max(0.,dot(-normalize(vViewPosition),directionalLights[0].direction));
   atlasAir+=directionalLights[0].color*.036*pow(atlasPhase,8.);
  #endif
  gl_FragColor.rgb=mix(gl_FragColor.rgb,atlasAir,atlasMist);
#else
  #include <fog_fragment>
#endif`,a6=`
 #include <aomap_fragment>
 float atlasWall=max(meters,0.);
 float atlasCurb=abs(meters-6.17);
 float atlasVisibility=1.-.39*exp(-atlasWall*6.)-.24*exp(-atlasCurb*13.);
 reflectedLight.indirectDiffuse*=atlasVisibility;
 reflectedLight.indirectSpecular*=mix(atlasVisibility,1.,.38);
`;function v0(i,e){if(!e?.isMeshStandardMaterial||g0.has(e))return;g0.add(e);let t=e.onBeforeCompile,n=e.customProgramCacheKey(),s=!!e.normalMap,o=!!e.roughnessMap,r=!s||!o,a=!!i.userData.streetFinish,c=i.userData.textile?`atlasUV=uv*printSize;
`:"";if(r){let l=r6(i,e,n),h=s6(l);s||(e.normalMap=h.normal,e.normalScale.setScalar(h.strength),c+=`vNormalMapUv=(normalMapTransform*vec3(atlasUV,1.)).xy;
`,e.isMeshPhysicalMaterial&&e.clearcoat>0&&(e.clearcoatNormalMap=h.normal,e.clearcoatNormalScale.setScalar(h.strength*.57),c+=`vClearcoatNormalMapUv=(clearcoatNormalMapTransform*vec3(atlasUV,1.)).xy;
`)),o||(e.roughnessMap=h.rough,l!=="enamel"?e.roughness/=h.mean:e.userData.coatMean=h.mean,c+=`vRoughnessMapUv=(roughnessMapTransform*vec3(atlasUV,1.)).xy;
`)}e.onBeforeCompile=function(l,h){t.call(this,l,h),c&&(l.vertexShader=l.vertexShader.replace("#include <uv_vertex>",`
   #include <uv_vertex>
   vec3 atlasAxis=abs(normal);
   vec2 atlasUV=atlasAxis.y>=max(atlasAxis.x,atlasAxis.z)?vec2(position.x,-position.z):
                atlasAxis.x>atlasAxis.z?vec2(-position.z,position.y):position.xy;
   ${c}`)),a&&(l.fragmentShader=l.fragmentShader.replace("#include <aomap_fragment>",a6)),l.fragmentShader=l.fragmentShader.replace("#include <fog_fragment>",o6)},e.customProgramCacheKey=()=>n+"|air2|"+c+"|"+Number(a),e.needsUpdate=!0}function _0(...i){i[1]?.userData.mountDetails?.(i[0]);for(let e of i)e.traverse(t=>{if(t.isMesh)if(Array.isArray(t.material))for(let n of t.material)v0(t,n);else v0(t,t.material)})}function _d(){Xo.value=null,yl.value=0}function y0(i,e,t){let n=i.position.clone().sub(i.target.position),s=n.length();n.normalize();let o=new z().crossVectors(i.up,n).normalize(),r=new z().crossVectors(n,o),a=new z(e.x*.5+17,e.y*.65+5,e.z*.5+17);function c(m){let x=Math.abs(m.x)*a.x+Math.abs(m.y)*a.y+Math.abs(m.z)*a.z;return Kt.clamp(x,t*.71,t*1.12)}let l=c(o),h=c(r),f=Math.max(t*1.18,c(n)+8),d=i.shadow,u=2*Math.max(l,h)/d.mapSize.x;Object.assign(d.camera,{left:-l,right:l,top:h,bottom:-h,near:Math.max(.1,s-f),far:s+f}),d.camera.updateProjectionMatrix(),d.normalBias=Kt.clamp(.56*u,.007,.039),d.bias=-.23*u/(d.camera.far-d.camera.near)}var vd;function M0(i,e,t,n,s,o,r){vd??=new Wo(i);let a=o(i,e,t,n.y),c=vd.fromCubemap(a.texture),l=null,h=new Set;if(a.addEventListener("dispose",()=>{for(let f of h)f.envMap===l?.texture&&(f.envMap=null,f.needsUpdate=!0);c.dispose(),l?.dispose(),Xo.value===a.texture&&_d()}),t.traverse(f=>{let d=f.material;d?.isMeshStandardMaterial&&d.metalness>.45&&(d.envMap=c.texture,d.needsUpdate=!0)}),!s.userData.environment)return a;if(r&&s.parent?.visible){let f=new Ns(128,{type:dt});try{let d=new Ls(.18,2750,f);d.position.set(0,1.47,n.z*.5+8.4),i.shadowMap.needsUpdate=!0,d.update(i,e),l=vd.fromCubemap(f.texture)}finally{f.dispose()}s.parent.traverse(d=>{let u=d.material;u?.isMeshStandardMaterial&&u.metalness>.32&&(!u.envMap||u.userData.streetProbe)&&(h.add(u),u.userData.streetProbe=!0,u.envMap=l.texture,u.envMapIntensity=.91,u.needsUpdate=!0)})}return s.userData.environment(l?.texture??c.texture),a}var Wi="Ocean Drive",Cl="Collins Avenue",yd="South Beach",l6="Downtown Miami",c6="Little Havana",S0=[["Colony Hotel",736,Wi,-80.13158,25.777483,"#57bfff"],["Breakwater Hotel",940,Wi,-80.131035,25.779977,"#ff8157"],["The Carlyle",1250,Wi,-80.130268,25.783812,"#ff7d9d"],["Avalon Hotel",700,Wi,-80.131689,25.776976,"#41f2ac"],["The Clevelander",1020,Wi,-80.130872,25.780733,"#fa6389"],["Cardozo Hotel",1300,Wi,-80.130206,25.784233,"#ffa6a0"],["The Tides Hotel",1220,Wi,-80.130378,25.783084,"#f2b174"],["The Leslie Hotel",1244,Wi,-80.130298,25.783579,"#ffc951"],["McAlpin Hotel",1424,Wi,-80.129901,25.786151,"#4cded9"],["Park Central Hotel",640,Wi,-80.131645,25.776341,"#5da5ff"],["Delano",1685,Cl,-80.129123,25.792142,"#faf1e4"],["The Raleigh Hotel",1775,Cl,-80.128886,25.793771,"#ffc17e"],["National Hotel",1677,Cl,-80.129195,25.791906,"#ff7468"],["Essex House Hotel",1001,Cl,-80.131535,25.780645,"#ff7f64"],["The Webster",1220,Cl,-80.131445,25.783298,"#ff97a6"],["Colony Theatre","1040 Lincoln Road",yd,-80.13978,25.790325,"#5295ff"],["Cameo Theatre","1445 Washington Avenue",yd,-80.131518,25.7871,"#ff668b"],["Miami Beach Post Office","1300 Washington Avenue",yd,-80.13253,25.784553,"#e0ac71"],["Alfred I. duPont Building","169 E Flagler Street",l6,-80.190536,25.77439,"#eac389"],["Tower Theater","1508 SW 8th Street",c6,-80.219726,25.765436,"#f57463"]].map(([i,e,t,n,s,o],r)=>({name:i,id:r+1,area:t,address:typeof e=="number"?e+" "+t:e,lon:n,lat:s,tint:o,x:Math.round((n+80.13)*100300),z:Math.round((25.78-s)*110800)}));var nf=class{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100){let n=[],s=h6(e,t,this.data);for(let o=0,r=s.length;o<r;o++)n.push(...s[o].toShapes());return n}};function h6(i,e,t){let n=Array.from(i),s=e/t.resolution,o=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*s,r=[],a=0,c=0;for(let l=0;l<n.length;l++){let h=n[l];if(h===`
`)a=0,c-=o;else{let f=f6(h,s,a,c,t);a+=f.offsetX,r.push(f.path)}}return r}function f6(i,e,t,n,s){let o=s.glyphs[i]||s.glyphs["?"];if(!o){console.error('THREE.Font: character "'+i+'" does not exists in font family '+s.familyName+".");return}let r=new sl,a,c,l,h,f,d,u,m;if(o.o){let x=o._cachedOutline||(o._cachedOutline=o.o.split(" "));for(let g=0,p=x.length;g<p;)switch(x[g++]){case"m":a=x[g++]*e+t,c=x[g++]*e+n,r.moveTo(a,c);break;case"l":a=x[g++]*e+t,c=x[g++]*e+n,r.lineTo(a,c);break;case"q":l=x[g++]*e+t,h=x[g++]*e+n,f=x[g++]*e+t,d=x[g++]*e+n,r.quadraticCurveTo(f,d,l,h);break;case"b":l=x[g++]*e+t,h=x[g++]*e+n,f=x[g++]*e+t,d=x[g++]*e+n,u=x[g++]*e+t,m=x[g++]*e+n,r.bezierCurveTo(f,d,u,m,l,h);break}}return{offsetX:o.ha*e,path:r}}var b0={glyphs:{\u03BF:{x_min:0,x_max:712,ha:815,o:"m 356 -25 q 96 88 192 -25 q 0 368 0 201 q 92 642 0 533 q 356 761 192 761 q 617 644 517 761 q 712 368 712 533 q 619 91 712 201 q 356 -25 520 -25 m 356 85 q 527 175 465 85 q 583 369 583 255 q 528 562 583 484 q 356 651 466 651 q 189 560 250 651 q 135 369 135 481 q 187 177 135 257 q 356 85 250 85 "},S:{x_min:0,x_max:788,ha:890,o:"m 788 291 q 662 54 788 144 q 397 -26 550 -26 q 116 68 226 -26 q 0 337 0 168 l 131 337 q 200 152 131 220 q 384 85 269 85 q 557 129 479 85 q 650 270 650 183 q 490 429 650 379 q 194 513 341 470 q 33 739 33 584 q 142 964 33 881 q 388 1041 242 1041 q 644 957 543 1041 q 756 716 756 867 l 625 716 q 561 874 625 816 q 395 933 497 933 q 243 891 309 933 q 164 759 164 841 q 325 609 164 656 q 625 526 475 568 q 788 291 788 454 "},"\xA6":{x_min:343,x_max:449,ha:792,o:"m 449 462 l 343 462 l 343 986 l 449 986 l 449 462 m 449 -242 l 343 -242 l 343 280 l 449 280 l 449 -242 "},"/":{x_min:183.25,x_max:608.328125,ha:792,o:"m 608 1041 l 266 -129 l 183 -129 l 520 1041 l 608 1041 "},\u03A4:{x_min:-.4375,x_max:777.453125,ha:839,o:"m 777 893 l 458 893 l 458 0 l 319 0 l 319 892 l 0 892 l 0 1013 l 777 1013 l 777 893 "},y:{x_min:0,x_max:684.78125,ha:771,o:"m 684 738 l 388 -83 q 311 -216 356 -167 q 173 -279 252 -279 q 97 -266 133 -279 l 97 -149 q 132 -155 109 -151 q 168 -160 155 -160 q 240 -114 213 -160 q 274 -26 248 -98 l 0 738 l 137 737 l 341 139 l 548 737 l 684 738 "},\u03A0:{x_min:0,x_max:803,ha:917,o:"m 803 0 l 667 0 l 667 886 l 140 886 l 140 0 l 0 0 l 0 1012 l 803 1012 l 803 0 "},\u0390:{x_min:-111,x_max:339,ha:361,o:"m 339 800 l 229 800 l 229 925 l 339 925 l 339 800 m -1 800 l -111 800 l -111 925 l -1 925 l -1 800 m 284 3 q 233 -10 258 -5 q 182 -15 207 -15 q 85 26 119 -15 q 42 200 42 79 l 42 737 l 167 737 l 168 215 q 172 141 168 157 q 226 101 183 101 q 248 103 239 101 q 284 112 257 104 l 284 3 m 302 1040 l 113 819 l 30 819 l 165 1040 l 302 1040 "},g:{x_min:0,x_max:686,ha:838,o:"m 686 34 q 586 -213 686 -121 q 331 -306 487 -306 q 131 -252 216 -306 q 31 -84 31 -190 l 155 -84 q 228 -174 166 -138 q 345 -207 284 -207 q 514 -109 454 -207 q 564 89 564 -27 q 461 6 521 36 q 335 -23 401 -23 q 88 100 184 -23 q 0 370 0 215 q 87 634 0 522 q 330 758 183 758 q 457 728 398 758 q 564 644 515 699 l 564 737 l 686 737 l 686 34 m 582 367 q 529 560 582 481 q 358 652 468 652 q 189 561 250 652 q 135 369 135 482 q 189 176 135 255 q 361 85 251 85 q 529 176 468 85 q 582 367 582 255 "},"\xB2":{x_min:0,x_max:442,ha:539,o:"m 442 383 l 0 383 q 91 566 0 492 q 260 668 176 617 q 354 798 354 727 q 315 875 354 845 q 227 905 277 905 q 136 869 173 905 q 99 761 99 833 l 14 761 q 82 922 14 864 q 232 974 141 974 q 379 926 316 974 q 442 797 442 878 q 351 635 442 704 q 183 539 321 611 q 92 455 92 491 l 442 455 l 442 383 "},"\u2013":{x_min:0,x_max:705.5625,ha:803,o:"m 705 334 l 0 334 l 0 410 l 705 410 l 705 334 "},\u039A:{x_min:0,x_max:819.5625,ha:893,o:"m 819 0 l 650 0 l 294 509 l 139 356 l 139 0 l 0 0 l 0 1013 l 139 1013 l 139 526 l 626 1013 l 809 1013 l 395 600 l 819 0 "},\u0192:{x_min:-46.265625,x_max:392,ha:513,o:"m 392 651 l 259 651 l 79 -279 l -46 -278 l 134 651 l 14 651 l 14 751 l 135 751 q 151 948 135 900 q 304 1041 185 1041 q 334 1040 319 1041 q 392 1034 348 1039 l 392 922 q 337 931 360 931 q 271 883 287 931 q 260 793 260 853 l 260 751 l 392 751 l 392 651 "},e:{x_min:0,x_max:714,ha:813,o:"m 714 326 l 140 326 q 200 157 140 227 q 359 87 260 87 q 488 130 431 87 q 561 245 545 174 l 697 245 q 577 48 670 123 q 358 -26 484 -26 q 97 85 195 -26 q 0 363 0 197 q 94 642 0 529 q 358 765 195 765 q 626 627 529 765 q 714 326 714 503 m 576 429 q 507 583 564 522 q 355 650 445 650 q 206 583 266 650 q 140 429 152 522 l 576 429 "},\u03CC:{x_min:0,x_max:712,ha:815,o:"m 356 -25 q 94 91 194 -25 q 0 368 0 202 q 92 642 0 533 q 356 761 192 761 q 617 644 517 761 q 712 368 712 533 q 619 91 712 201 q 356 -25 520 -25 m 356 85 q 527 175 465 85 q 583 369 583 255 q 528 562 583 484 q 356 651 466 651 q 189 560 250 651 q 135 369 135 481 q 187 177 135 257 q 356 85 250 85 m 576 1040 l 387 819 l 303 819 l 438 1040 l 576 1040 "},J:{x_min:0,x_max:588,ha:699,o:"m 588 279 q 287 -26 588 -26 q 58 73 126 -26 q 0 327 0 158 l 133 327 q 160 172 133 227 q 288 96 198 96 q 426 171 391 96 q 449 336 449 219 l 449 1013 l 588 1013 l 588 279 "},"\xBB":{x_min:-1,x_max:503,ha:601,o:"m 503 302 l 280 136 l 281 256 l 429 373 l 281 486 l 280 608 l 503 440 l 503 302 m 221 302 l 0 136 l 0 255 l 145 372 l 0 486 l -1 608 l 221 440 l 221 302 "},"\xA9":{x_min:-3,x_max:1008,ha:1106,o:"m 502 -7 q 123 151 263 -7 q -3 501 -3 294 q 123 851 -3 706 q 502 1011 263 1011 q 881 851 739 1011 q 1008 501 1008 708 q 883 151 1008 292 q 502 -7 744 -7 m 502 60 q 830 197 709 60 q 940 501 940 322 q 831 805 940 681 q 502 944 709 944 q 174 805 296 944 q 65 501 65 680 q 173 197 65 320 q 502 60 294 60 m 741 394 q 661 246 731 302 q 496 190 591 190 q 294 285 369 190 q 228 497 228 370 q 295 714 228 625 q 499 813 370 813 q 656 762 588 813 q 733 625 724 711 l 634 625 q 589 704 629 673 q 498 735 550 735 q 377 666 421 735 q 334 504 334 597 q 374 340 334 408 q 490 272 415 272 q 589 304 549 272 q 638 394 628 337 l 741 394 "},\u03CE:{x_min:0,x_max:922,ha:1030,o:"m 687 1040 l 498 819 l 415 819 l 549 1040 l 687 1040 m 922 339 q 856 97 922 203 q 650 -26 780 -26 q 538 9 587 -26 q 461 103 489 44 q 387 12 436 46 q 277 -22 339 -22 q 69 97 147 -22 q 0 338 0 202 q 45 551 0 444 q 161 737 84 643 l 302 737 q 175 552 219 647 q 124 336 124 446 q 155 179 124 248 q 275 88 197 88 q 375 163 341 88 q 400 294 400 219 l 400 572 l 524 572 l 524 294 q 561 135 524 192 q 643 88 591 88 q 762 182 719 88 q 797 341 797 257 q 745 555 797 450 q 619 737 705 637 l 760 737 q 874 551 835 640 q 922 339 922 444 "},"^":{x_min:193.0625,x_max:598.609375,ha:792,o:"m 598 772 l 515 772 l 395 931 l 277 772 l 193 772 l 326 1013 l 462 1013 l 598 772 "},"\xAB":{x_min:0,x_max:507.203125,ha:604,o:"m 506 136 l 284 302 l 284 440 l 506 608 l 507 485 l 360 371 l 506 255 l 506 136 m 222 136 l 0 302 l 0 440 l 222 608 l 221 486 l 73 373 l 222 256 l 222 136 "},D:{x_min:0,x_max:828,ha:935,o:"m 389 1013 q 714 867 593 1013 q 828 521 828 729 q 712 161 828 309 q 382 0 587 0 l 0 0 l 0 1013 l 389 1013 m 376 124 q 607 247 523 124 q 681 510 681 355 q 607 771 681 662 q 376 896 522 896 l 139 896 l 139 124 l 376 124 "},"\u2219":{x_min:0,x_max:142,ha:239,o:"m 142 585 l 0 585 l 0 738 l 142 738 l 142 585 "},\u00FF:{x_min:0,x_max:47,ha:125,o:"m 47 3 q 37 -7 47 -7 q 28 0 30 -7 q 39 -4 32 -4 q 45 3 45 -1 l 37 0 q 28 9 28 0 q 39 19 28 19 l 47 16 l 47 19 l 47 3 m 37 1 q 44 8 44 1 q 37 16 44 16 q 30 8 30 16 q 37 1 30 1 m 26 1 l 23 22 l 14 0 l 3 22 l 3 3 l 0 25 l 13 1 l 22 25 l 26 1 "},w:{x_min:0,x_max:1009.71875,ha:1100,o:"m 1009 738 l 783 0 l 658 0 l 501 567 l 345 0 l 222 0 l 0 738 l 130 738 l 284 174 l 432 737 l 576 738 l 721 173 l 881 737 l 1009 738 "},$:{x_min:0,x_max:700,ha:793,o:"m 664 717 l 542 717 q 490 825 531 785 q 381 872 450 865 l 381 551 q 620 446 540 522 q 700 241 700 370 q 618 45 700 116 q 381 -25 536 -25 l 381 -152 l 307 -152 l 307 -25 q 81 62 162 -25 q 0 297 0 149 l 124 297 q 169 146 124 204 q 307 81 215 89 l 307 441 q 80 536 148 469 q 13 725 13 603 q 96 910 13 839 q 307 982 180 982 l 307 1077 l 381 1077 l 381 982 q 574 917 494 982 q 664 717 664 845 m 307 565 l 307 872 q 187 831 233 872 q 142 724 142 791 q 180 618 142 656 q 307 565 218 580 m 381 76 q 562 237 562 96 q 517 361 562 313 q 381 423 472 409 l 381 76 "},"\\":{x_min:-.015625,x_max:425.0625,ha:522,o:"m 425 -129 l 337 -129 l 0 1041 l 83 1041 l 425 -129 "},\u00B5:{x_min:0,x_max:697.21875,ha:747,o:"m 697 -4 q 629 -14 658 -14 q 498 97 513 -14 q 422 9 470 41 q 313 -23 374 -23 q 207 4 258 -23 q 119 81 156 32 l 119 -278 l 0 -278 l 0 738 l 124 738 l 124 343 q 165 173 124 246 q 308 83 216 83 q 452 178 402 83 q 493 359 493 255 l 493 738 l 617 738 l 617 214 q 623 136 617 160 q 673 92 637 92 q 697 96 684 92 l 697 -4 "},\u0399:{x_min:42,x_max:181,ha:297,o:"m 181 0 l 42 0 l 42 1013 l 181 1013 l 181 0 "},\u038E:{x_min:0,x_max:1144.5,ha:1214,o:"m 1144 1012 l 807 416 l 807 0 l 667 0 l 667 416 l 325 1012 l 465 1012 l 736 533 l 1004 1012 l 1144 1012 m 277 1040 l 83 799 l 0 799 l 140 1040 l 277 1040 "},"\u2019":{x_min:0,x_max:139,ha:236,o:"m 139 851 q 102 737 139 784 q 0 669 65 690 l 0 734 q 59 787 42 741 q 72 873 72 821 l 0 873 l 0 1013 l 139 1013 l 139 851 "},\u039D:{x_min:0,x_max:801,ha:915,o:"m 801 0 l 651 0 l 131 822 l 131 0 l 0 0 l 0 1013 l 151 1013 l 670 191 l 670 1013 l 801 1013 l 801 0 "},"-":{x_min:8.71875,x_max:350.390625,ha:478,o:"m 350 317 l 8 317 l 8 428 l 350 428 l 350 317 "},Q:{x_min:0,x_max:968,ha:1072,o:"m 954 5 l 887 -79 l 744 35 q 622 -11 687 2 q 483 -26 556 -26 q 127 130 262 -26 q 0 504 0 279 q 127 880 0 728 q 484 1041 262 1041 q 841 884 708 1041 q 968 507 968 735 q 933 293 968 398 q 832 104 899 188 l 954 5 m 723 191 q 802 330 777 248 q 828 499 828 412 q 744 790 828 673 q 483 922 650 922 q 228 791 322 922 q 142 505 142 673 q 227 221 142 337 q 487 91 323 91 q 632 123 566 91 l 520 215 l 587 301 l 723 191 "},\u03C2:{x_min:1,x_max:676.28125,ha:740,o:"m 676 460 l 551 460 q 498 595 542 546 q 365 651 448 651 q 199 578 263 651 q 136 401 136 505 q 266 178 136 241 q 508 106 387 142 q 640 -50 640 62 q 625 -158 640 -105 q 583 -278 611 -211 l 465 -278 q 498 -182 490 -211 q 515 -80 515 -126 q 381 12 515 -15 q 134 91 197 51 q 1 388 1 179 q 100 651 1 542 q 354 761 199 761 q 587 680 498 761 q 676 460 676 599 "},M:{x_min:0,x_max:954,ha:1067,o:"m 954 0 l 819 0 l 819 869 l 537 0 l 405 0 l 128 866 l 128 0 l 0 0 l 0 1013 l 200 1013 l 472 160 l 757 1013 l 954 1013 l 954 0 "},\u03A8:{x_min:0,x_max:1006,ha:1094,o:"m 1006 678 q 914 319 1006 429 q 571 200 814 200 l 571 0 l 433 0 l 433 200 q 92 319 194 200 q 0 678 0 429 l 0 1013 l 139 1013 l 139 679 q 191 417 139 492 q 433 326 255 326 l 433 1013 l 571 1013 l 571 326 l 580 326 q 813 423 747 326 q 868 679 868 502 l 868 1013 l 1006 1013 l 1006 678 "},C:{x_min:0,x_max:886,ha:944,o:"m 886 379 q 760 87 886 201 q 455 -26 634 -26 q 112 136 236 -26 q 0 509 0 283 q 118 882 0 737 q 469 1041 245 1041 q 748 955 630 1041 q 879 708 879 859 l 745 708 q 649 862 724 805 q 473 920 573 920 q 219 791 312 920 q 136 509 136 675 q 217 229 136 344 q 470 99 311 99 q 672 179 591 99 q 753 379 753 259 l 886 379 "},"!":{x_min:0,x_max:138,ha:236,o:"m 138 684 q 116 409 138 629 q 105 244 105 299 l 33 244 q 16 465 33 313 q 0 684 0 616 l 0 1013 l 138 1013 l 138 684 m 138 0 l 0 0 l 0 151 l 138 151 l 138 0 "},"{":{x_min:0,x_max:480.5625,ha:578,o:"m 480 -286 q 237 -213 303 -286 q 187 -45 187 -159 q 194 48 187 -15 q 201 141 201 112 q 164 264 201 225 q 0 314 118 314 l 0 417 q 164 471 119 417 q 201 605 201 514 q 199 665 201 644 q 193 772 193 769 q 241 941 193 887 q 480 1015 308 1015 l 480 915 q 336 866 375 915 q 306 742 306 828 q 310 662 306 717 q 314 577 314 606 q 288 452 314 500 q 176 365 256 391 q 289 275 257 337 q 314 143 314 226 q 313 84 314 107 q 310 -11 310 -5 q 339 -131 310 -94 q 480 -182 377 -182 l 480 -286 "},X:{x_min:-.015625,x_max:854.15625,ha:940,o:"m 854 0 l 683 0 l 423 409 l 166 0 l 0 0 l 347 519 l 18 1013 l 186 1013 l 428 637 l 675 1013 l 836 1013 l 504 520 l 854 0 "},"#":{x_min:0,x_max:963.890625,ha:1061,o:"m 963 690 l 927 590 l 719 590 l 655 410 l 876 410 l 840 310 l 618 310 l 508 -3 l 393 -2 l 506 309 l 329 310 l 215 -2 l 102 -3 l 212 310 l 0 310 l 36 410 l 248 409 l 312 590 l 86 590 l 120 690 l 347 690 l 459 1006 l 573 1006 l 462 690 l 640 690 l 751 1006 l 865 1006 l 754 690 l 963 690 m 606 590 l 425 590 l 362 410 l 543 410 l 606 590 "},\u03B9:{x_min:42,x_max:284,ha:361,o:"m 284 3 q 233 -10 258 -5 q 182 -15 207 -15 q 85 26 119 -15 q 42 200 42 79 l 42 738 l 167 738 l 168 215 q 172 141 168 157 q 226 101 183 101 q 248 103 239 101 q 284 112 257 104 l 284 3 "},\u0386:{x_min:0,x_max:906.953125,ha:982,o:"m 283 1040 l 88 799 l 5 799 l 145 1040 l 283 1040 m 906 0 l 756 0 l 650 303 l 251 303 l 143 0 l 0 0 l 376 1012 l 529 1012 l 906 0 m 609 421 l 452 866 l 293 421 l 609 421 "},")":{x_min:0,x_max:318,ha:415,o:"m 318 365 q 257 25 318 191 q 87 -290 197 -141 l 0 -290 q 140 21 93 -128 q 193 360 193 189 q 141 704 193 537 q 0 1024 97 850 l 87 1024 q 257 706 197 871 q 318 365 318 542 "},\u03B5:{x_min:0,x_max:634.71875,ha:714,o:"m 634 234 q 527 38 634 110 q 300 -25 433 -25 q 98 29 183 -25 q 0 204 0 93 q 37 314 0 265 q 128 390 67 353 q 56 460 82 419 q 26 555 26 505 q 114 712 26 654 q 295 763 191 763 q 499 700 416 763 q 589 515 589 631 l 478 515 q 419 618 464 580 q 307 657 374 657 q 207 630 253 657 q 151 547 151 598 q 238 445 151 469 q 389 434 280 434 l 389 331 l 349 331 q 206 315 255 331 q 125 210 125 287 q 183 107 125 145 q 302 76 233 76 q 436 117 379 76 q 509 234 493 159 l 634 234 "},\u0394:{x_min:0,x_max:952.78125,ha:1028,o:"m 952 0 l 0 0 l 400 1013 l 551 1013 l 952 0 m 762 124 l 476 867 l 187 124 l 762 124 "},"}":{x_min:0,x_max:481,ha:578,o:"m 481 314 q 318 262 364 314 q 282 136 282 222 q 284 65 282 97 q 293 -58 293 -48 q 241 -217 293 -166 q 0 -286 174 -286 l 0 -182 q 143 -130 105 -182 q 171 -2 171 -93 q 168 81 171 22 q 165 144 165 140 q 188 275 165 229 q 306 365 220 339 q 191 455 224 391 q 165 588 165 505 q 168 681 165 624 q 171 742 171 737 q 141 865 171 827 q 0 915 102 915 l 0 1015 q 243 942 176 1015 q 293 773 293 888 q 287 675 293 741 q 282 590 282 608 q 318 466 282 505 q 481 417 364 417 l 481 314 "},"\u2030":{x_min:-3,x_max:1672,ha:1821,o:"m 846 0 q 664 76 732 0 q 603 244 603 145 q 662 412 603 344 q 846 489 729 489 q 1027 412 959 489 q 1089 244 1089 343 q 1029 76 1089 144 q 846 0 962 0 m 845 103 q 945 143 910 103 q 981 243 981 184 q 947 340 981 301 q 845 385 910 385 q 745 342 782 385 q 709 243 709 300 q 742 147 709 186 q 845 103 781 103 m 888 986 l 284 -25 l 199 -25 l 803 986 l 888 986 m 241 468 q 58 545 126 468 q -3 715 -3 615 q 56 881 -3 813 q 238 958 124 958 q 421 881 353 958 q 483 712 483 813 q 423 544 483 612 q 241 468 356 468 m 241 855 q 137 811 175 855 q 100 710 100 768 q 136 612 100 653 q 240 572 172 572 q 344 614 306 572 q 382 713 382 656 q 347 810 382 771 q 241 855 308 855 m 1428 0 q 1246 76 1314 0 q 1185 244 1185 145 q 1244 412 1185 344 q 1428 489 1311 489 q 1610 412 1542 489 q 1672 244 1672 343 q 1612 76 1672 144 q 1428 0 1545 0 m 1427 103 q 1528 143 1492 103 q 1564 243 1564 184 q 1530 340 1564 301 q 1427 385 1492 385 q 1327 342 1364 385 q 1291 243 1291 300 q 1324 147 1291 186 q 1427 103 1363 103 "},a:{x_min:0,x_max:698.609375,ha:794,o:"m 698 0 q 661 -12 679 -7 q 615 -17 643 -17 q 536 12 564 -17 q 500 96 508 41 q 384 6 456 37 q 236 -25 312 -25 q 65 31 130 -25 q 0 194 0 88 q 118 390 0 334 q 328 435 180 420 q 488 483 476 451 q 495 523 495 504 q 442 619 495 584 q 325 654 389 654 q 209 617 257 654 q 152 513 161 580 l 33 513 q 123 705 33 633 q 332 772 207 772 q 528 712 448 772 q 617 531 617 645 l 617 163 q 624 108 617 126 q 664 90 632 90 l 698 94 l 698 0 m 491 262 l 491 372 q 272 329 350 347 q 128 201 128 294 q 166 113 128 144 q 264 83 205 83 q 414 130 346 83 q 491 262 491 183 "},"\u2014":{x_min:0,x_max:941.671875,ha:1039,o:"m 941 334 l 0 334 l 0 410 l 941 410 l 941 334 "},"=":{x_min:8.71875,x_max:780.953125,ha:792,o:"m 780 510 l 8 510 l 8 606 l 780 606 l 780 510 m 780 235 l 8 235 l 8 332 l 780 332 l 780 235 "},N:{x_min:0,x_max:801,ha:914,o:"m 801 0 l 651 0 l 131 823 l 131 0 l 0 0 l 0 1013 l 151 1013 l 670 193 l 670 1013 l 801 1013 l 801 0 "},\u03C1:{x_min:0,x_max:712,ha:797,o:"m 712 369 q 620 94 712 207 q 362 -26 521 -26 q 230 2 292 -26 q 119 83 167 30 l 119 -278 l 0 -278 l 0 362 q 91 643 0 531 q 355 764 190 764 q 617 647 517 764 q 712 369 712 536 m 583 366 q 530 559 583 480 q 359 651 469 651 q 190 562 252 651 q 135 370 135 483 q 189 176 135 257 q 359 85 250 85 q 528 175 466 85 q 583 366 583 254 "},"2":{x_min:59,x_max:731,ha:792,o:"m 731 0 l 59 0 q 197 314 59 188 q 457 487 199 315 q 598 691 598 580 q 543 819 598 772 q 411 867 488 867 q 272 811 328 867 q 209 630 209 747 l 81 630 q 182 901 81 805 q 408 986 271 986 q 629 909 536 986 q 731 694 731 826 q 613 449 731 541 q 378 316 495 383 q 201 122 235 234 l 731 122 l 731 0 "},"\xAF":{x_min:0,x_max:941.671875,ha:938,o:"m 941 1033 l 0 1033 l 0 1109 l 941 1109 l 941 1033 "},Z:{x_min:0,x_max:779,ha:849,o:"m 779 0 l 0 0 l 0 113 l 621 896 l 40 896 l 40 1013 l 779 1013 l 778 887 l 171 124 l 779 124 l 779 0 "},u:{x_min:0,x_max:617,ha:729,o:"m 617 0 l 499 0 l 499 110 q 391 10 460 45 q 246 -25 322 -25 q 61 58 127 -25 q 0 258 0 136 l 0 738 l 125 738 l 125 284 q 156 148 125 202 q 273 82 197 82 q 433 165 369 82 q 493 340 493 243 l 493 738 l 617 738 l 617 0 "},k:{x_min:0,x_max:612.484375,ha:697,o:"m 612 738 l 338 465 l 608 0 l 469 0 l 251 382 l 121 251 l 121 0 l 0 0 l 0 1013 l 121 1013 l 121 402 l 456 738 l 612 738 "},\u0397:{x_min:0,x_max:803,ha:917,o:"m 803 0 l 667 0 l 667 475 l 140 475 l 140 0 l 0 0 l 0 1013 l 140 1013 l 140 599 l 667 599 l 667 1013 l 803 1013 l 803 0 "},\u0391:{x_min:0,x_max:906.953125,ha:985,o:"m 906 0 l 756 0 l 650 303 l 251 303 l 143 0 l 0 0 l 376 1013 l 529 1013 l 906 0 m 609 421 l 452 866 l 293 421 l 609 421 "},s:{x_min:0,x_max:604,ha:697,o:"m 604 217 q 501 36 604 104 q 292 -23 411 -23 q 86 43 166 -23 q 0 238 0 114 l 121 237 q 175 122 121 164 q 300 85 223 85 q 415 112 363 85 q 479 207 479 147 q 361 309 479 276 q 140 372 141 370 q 21 544 21 426 q 111 708 21 647 q 298 761 190 761 q 492 705 413 761 q 583 531 583 643 l 462 531 q 412 625 462 594 q 298 657 363 657 q 199 636 242 657 q 143 558 143 608 q 262 454 143 486 q 484 394 479 397 q 604 217 604 341 "},B:{x_min:0,x_max:778,ha:876,o:"m 580 546 q 724 469 670 535 q 778 311 778 403 q 673 83 778 171 q 432 0 575 0 l 0 0 l 0 1013 l 411 1013 q 629 957 541 1013 q 732 768 732 892 q 691 633 732 693 q 580 546 650 572 m 393 899 l 139 899 l 139 588 l 379 588 q 521 624 462 588 q 592 744 592 667 q 531 859 592 819 q 393 899 471 899 m 419 124 q 566 169 504 124 q 635 303 635 219 q 559 436 635 389 q 402 477 494 477 l 139 477 l 139 124 l 419 124 "},"\u2026":{x_min:0,x_max:614,ha:708,o:"m 142 0 l 0 0 l 0 151 l 142 151 l 142 0 m 378 0 l 236 0 l 236 151 l 378 151 l 378 0 m 614 0 l 472 0 l 472 151 l 614 151 l 614 0 "},"?":{x_min:0,x_max:607,ha:704,o:"m 607 777 q 543 599 607 674 q 422 474 482 537 q 357 272 357 391 l 236 272 q 297 487 236 395 q 411 619 298 490 q 474 762 474 691 q 422 885 474 838 q 301 933 371 933 q 179 880 228 933 q 124 706 124 819 l 0 706 q 94 963 0 872 q 302 1044 177 1044 q 511 973 423 1044 q 607 777 607 895 m 370 0 l 230 0 l 230 151 l 370 151 l 370 0 "},H:{x_min:0,x_max:803,ha:915,o:"m 803 0 l 667 0 l 667 475 l 140 475 l 140 0 l 0 0 l 0 1013 l 140 1013 l 140 599 l 667 599 l 667 1013 l 803 1013 l 803 0 "},\u03BD:{x_min:0,x_max:675,ha:761,o:"m 675 738 l 404 0 l 272 0 l 0 738 l 133 738 l 340 147 l 541 738 l 675 738 "},c:{x_min:1,x_max:701.390625,ha:775,o:"m 701 264 q 584 53 681 133 q 353 -26 487 -26 q 91 91 188 -26 q 1 370 1 201 q 92 645 1 537 q 353 761 190 761 q 572 688 479 761 q 690 493 666 615 l 556 493 q 487 606 545 562 q 356 650 428 650 q 186 563 246 650 q 134 372 134 487 q 188 179 134 258 q 359 88 250 88 q 492 136 437 88 q 566 264 548 185 l 701 264 "},"\xB6":{x_min:0,x_max:566.671875,ha:678,o:"m 21 892 l 52 892 l 98 761 l 145 892 l 176 892 l 178 741 l 157 741 l 157 867 l 108 741 l 88 741 l 40 871 l 40 741 l 21 741 l 21 892 m 308 854 l 308 731 q 252 691 308 691 q 227 691 240 691 q 207 696 213 695 l 207 712 l 253 706 q 288 733 288 706 l 288 763 q 244 741 279 741 q 193 797 193 741 q 261 860 193 860 q 287 860 273 860 q 308 854 302 855 m 288 842 l 263 843 q 213 796 213 843 q 248 756 213 756 q 288 796 288 756 l 288 842 m 566 988 l 502 988 l 502 -1 l 439 -1 l 439 988 l 317 988 l 317 -1 l 252 -1 l 252 602 q 81 653 155 602 q 0 805 0 711 q 101 989 0 918 q 309 1053 194 1053 l 566 1053 l 566 988 "},\u03B2:{x_min:0,x_max:660,ha:745,o:"m 471 550 q 610 450 561 522 q 660 280 660 378 q 578 64 660 151 q 367 -22 497 -22 q 239 5 299 -22 q 126 82 178 32 l 126 -278 l 0 -278 l 0 593 q 54 903 0 801 q 318 1042 127 1042 q 519 964 436 1042 q 603 771 603 887 q 567 644 603 701 q 471 550 532 586 m 337 79 q 476 138 418 79 q 535 279 535 198 q 427 437 535 386 q 226 477 344 477 l 226 583 q 398 620 329 583 q 486 762 486 668 q 435 884 486 833 q 312 935 384 935 q 169 861 219 935 q 126 698 126 797 l 126 362 q 170 169 126 242 q 337 79 224 79 "},\u039C:{x_min:0,x_max:954,ha:1068,o:"m 954 0 l 819 0 l 819 868 l 537 0 l 405 0 l 128 865 l 128 0 l 0 0 l 0 1013 l 199 1013 l 472 158 l 758 1013 l 954 1013 l 954 0 "},\u038C:{x_min:.109375,x_max:1120,ha:1217,o:"m 1120 505 q 994 132 1120 282 q 642 -29 861 -29 q 290 130 422 -29 q 167 505 167 280 q 294 883 167 730 q 650 1046 430 1046 q 999 882 868 1046 q 1120 505 1120 730 m 977 504 q 896 784 977 669 q 644 915 804 915 q 391 785 484 915 q 307 504 307 669 q 391 224 307 339 q 644 95 486 95 q 894 224 803 95 q 977 504 977 339 m 277 1040 l 83 799 l 0 799 l 140 1040 l 277 1040 "},\u0389:{x_min:0,x_max:1158,ha:1275,o:"m 1158 0 l 1022 0 l 1022 475 l 496 475 l 496 0 l 356 0 l 356 1012 l 496 1012 l 496 599 l 1022 599 l 1022 1012 l 1158 1012 l 1158 0 m 277 1040 l 83 799 l 0 799 l 140 1040 l 277 1040 "},"\u2022":{x_min:0,x_max:663.890625,ha:775,o:"m 663 529 q 566 293 663 391 q 331 196 469 196 q 97 294 194 196 q 0 529 0 393 q 96 763 0 665 q 331 861 193 861 q 566 763 469 861 q 663 529 663 665 "},"\xA5":{x_min:.1875,x_max:819.546875,ha:886,o:"m 563 561 l 697 561 l 696 487 l 520 487 l 482 416 l 482 380 l 697 380 l 695 308 l 482 308 l 482 0 l 342 0 l 342 308 l 125 308 l 125 380 l 342 380 l 342 417 l 303 487 l 125 487 l 125 561 l 258 561 l 0 1013 l 140 1013 l 411 533 l 679 1013 l 819 1013 l 563 561 "},"(":{x_min:0,x_max:318.0625,ha:415,o:"m 318 -290 l 230 -290 q 61 23 122 -142 q 0 365 0 190 q 62 712 0 540 q 230 1024 119 869 l 318 1024 q 175 705 219 853 q 125 360 125 542 q 176 22 125 187 q 318 -290 223 -127 "},U:{x_min:0,x_max:796,ha:904,o:"m 796 393 q 681 93 796 212 q 386 -25 566 -25 q 101 95 208 -25 q 0 393 0 211 l 0 1013 l 138 1013 l 138 391 q 204 191 138 270 q 394 107 276 107 q 586 191 512 107 q 656 391 656 270 l 656 1013 l 796 1013 l 796 393 "},\u03B3:{x_min:.5,x_max:744.953125,ha:822,o:"m 744 737 l 463 54 l 463 -278 l 338 -278 l 338 54 l 154 495 q 104 597 124 569 q 13 651 67 651 l 0 651 l 0 751 l 39 753 q 168 711 121 753 q 242 594 207 676 l 403 208 l 617 737 l 744 737 "},\u03B1:{x_min:0,x_max:765.5625,ha:809,o:"m 765 -4 q 698 -14 726 -14 q 564 97 586 -14 q 466 7 525 40 q 337 -26 407 -26 q 88 98 186 -26 q 0 369 0 212 q 88 637 0 525 q 337 760 184 760 q 465 728 407 760 q 563 637 524 696 l 563 739 l 685 739 l 685 222 q 693 141 685 168 q 748 94 708 94 q 765 96 760 94 l 765 -4 m 584 371 q 531 562 584 485 q 360 653 470 653 q 192 566 254 653 q 135 379 135 489 q 186 181 135 261 q 358 84 247 84 q 528 176 465 84 q 584 371 584 260 "},F:{x_min:0,x_max:683.328125,ha:717,o:"m 683 888 l 140 888 l 140 583 l 613 583 l 613 458 l 140 458 l 140 0 l 0 0 l 0 1013 l 683 1013 l 683 888 "},"\xAD":{x_min:0,x_max:705.5625,ha:803,o:"m 705 334 l 0 334 l 0 410 l 705 410 l 705 334 "},":":{x_min:0,x_max:142,ha:239,o:"m 142 585 l 0 585 l 0 738 l 142 738 l 142 585 m 142 0 l 0 0 l 0 151 l 142 151 l 142 0 "},\u03A7:{x_min:0,x_max:854.171875,ha:935,o:"m 854 0 l 683 0 l 423 409 l 166 0 l 0 0 l 347 519 l 18 1013 l 186 1013 l 427 637 l 675 1013 l 836 1013 l 504 521 l 854 0 "},"*":{x_min:116,x_max:674,ha:792,o:"m 674 768 l 475 713 l 610 544 l 517 477 l 394 652 l 272 478 l 178 544 l 314 713 l 116 766 l 153 876 l 341 812 l 342 1013 l 446 1013 l 446 811 l 635 874 l 674 768 "},"\u2020":{x_min:0,x_max:777,ha:835,o:"m 458 804 l 777 804 l 777 683 l 458 683 l 458 0 l 319 0 l 319 681 l 0 683 l 0 804 l 319 804 l 319 1015 l 458 1013 l 458 804 "},"\xB0":{x_min:0,x_max:347,ha:444,o:"m 173 802 q 43 856 91 802 q 0 977 0 905 q 45 1101 0 1049 q 173 1153 90 1153 q 303 1098 255 1153 q 347 977 347 1049 q 303 856 347 905 q 173 802 256 802 m 173 884 q 238 910 214 884 q 262 973 262 937 q 239 1038 262 1012 q 173 1064 217 1064 q 108 1037 132 1064 q 85 973 85 1010 q 108 910 85 937 q 173 884 132 884 "},V:{x_min:0,x_max:862.71875,ha:940,o:"m 862 1013 l 505 0 l 361 0 l 0 1013 l 143 1013 l 434 165 l 718 1012 l 862 1013 "},\u039E:{x_min:0,x_max:734.71875,ha:763,o:"m 723 889 l 9 889 l 9 1013 l 723 1013 l 723 889 m 673 463 l 61 463 l 61 589 l 673 589 l 673 463 m 734 0 l 0 0 l 0 124 l 734 124 l 734 0 "},"\xA0":{x_min:0,x_max:0,ha:853},\u03AB:{x_min:.328125,x_max:819.515625,ha:889,o:"m 588 1046 l 460 1046 l 460 1189 l 588 1189 l 588 1046 m 360 1046 l 232 1046 l 232 1189 l 360 1189 l 360 1046 m 819 1012 l 482 416 l 482 0 l 342 0 l 342 416 l 0 1012 l 140 1012 l 411 533 l 679 1012 l 819 1012 "},"0":{x_min:73,x_max:715,ha:792,o:"m 394 -29 q 153 129 242 -29 q 73 479 73 272 q 152 829 73 687 q 394 989 241 989 q 634 829 545 989 q 715 479 715 684 q 635 129 715 270 q 394 -29 546 -29 m 394 89 q 546 211 489 89 q 598 479 598 322 q 548 748 598 640 q 394 871 491 871 q 241 748 298 871 q 190 479 190 637 q 239 211 190 319 q 394 89 296 89 "},"\u201D":{x_min:0,x_max:347,ha:454,o:"m 139 851 q 102 737 139 784 q 0 669 65 690 l 0 734 q 59 787 42 741 q 72 873 72 821 l 0 873 l 0 1013 l 139 1013 l 139 851 m 347 851 q 310 737 347 784 q 208 669 273 690 l 208 734 q 267 787 250 741 q 280 873 280 821 l 208 873 l 208 1013 l 347 1013 l 347 851 "},"@":{x_min:0,x_max:1260,ha:1357,o:"m 1098 -45 q 877 -160 1001 -117 q 633 -203 752 -203 q 155 -29 327 -203 q 0 360 0 127 q 176 802 0 616 q 687 1008 372 1008 q 1123 854 969 1008 q 1260 517 1260 718 q 1155 216 1260 341 q 868 82 1044 82 q 772 106 801 82 q 737 202 737 135 q 647 113 700 144 q 527 82 594 82 q 367 147 420 82 q 314 312 314 212 q 401 565 314 452 q 639 690 498 690 q 810 588 760 690 l 849 668 l 938 668 q 877 441 900 532 q 833 226 833 268 q 853 182 833 198 q 902 167 873 167 q 1088 272 1012 167 q 1159 512 1159 372 q 1051 793 1159 681 q 687 925 925 925 q 248 747 415 925 q 97 361 97 586 q 226 26 97 159 q 627 -122 370 -122 q 856 -87 737 -122 q 1061 8 976 -53 l 1098 -45 m 786 488 q 738 580 777 545 q 643 615 700 615 q 483 517 548 615 q 425 322 425 430 q 457 203 425 250 q 552 156 490 156 q 722 273 665 156 q 786 488 738 309 "},\u038A:{x_min:0,x_max:499,ha:613,o:"m 277 1040 l 83 799 l 0 799 l 140 1040 l 277 1040 m 499 0 l 360 0 l 360 1012 l 499 1012 l 499 0 "},i:{x_min:14,x_max:136,ha:275,o:"m 136 873 l 14 873 l 14 1013 l 136 1013 l 136 873 m 136 0 l 14 0 l 14 737 l 136 737 l 136 0 "},\u0392:{x_min:0,x_max:778,ha:877,o:"m 580 545 q 724 468 671 534 q 778 310 778 402 q 673 83 778 170 q 432 0 575 0 l 0 0 l 0 1013 l 411 1013 q 629 957 541 1013 q 732 768 732 891 q 691 632 732 692 q 580 545 650 571 m 393 899 l 139 899 l 139 587 l 379 587 q 521 623 462 587 q 592 744 592 666 q 531 859 592 819 q 393 899 471 899 m 419 124 q 566 169 504 124 q 635 302 635 219 q 559 435 635 388 q 402 476 494 476 l 139 476 l 139 124 l 419 124 "},\u03C5:{x_min:0,x_max:617,ha:725,o:"m 617 352 q 540 94 617 199 q 308 -24 455 -24 q 76 94 161 -24 q 0 352 0 199 l 0 739 l 126 739 l 126 355 q 169 185 126 257 q 312 98 220 98 q 451 185 402 98 q 492 355 492 257 l 492 739 l 617 739 l 617 352 "},"]":{x_min:0,x_max:275,ha:372,o:"m 275 -281 l 0 -281 l 0 -187 l 151 -187 l 151 920 l 0 920 l 0 1013 l 275 1013 l 275 -281 "},m:{x_min:0,x_max:1019,ha:1128,o:"m 1019 0 l 897 0 l 897 454 q 860 591 897 536 q 739 660 816 660 q 613 586 659 660 q 573 436 573 522 l 573 0 l 447 0 l 447 455 q 412 591 447 535 q 294 657 372 657 q 165 586 213 657 q 122 437 122 521 l 122 0 l 0 0 l 0 738 l 117 738 l 117 640 q 202 730 150 697 q 316 763 254 763 q 437 730 381 763 q 525 642 494 697 q 621 731 559 700 q 753 763 682 763 q 943 694 867 763 q 1019 512 1019 625 l 1019 0 "},\u03C7:{x_min:8.328125,x_max:780.5625,ha:815,o:"m 780 -278 q 715 -294 747 -294 q 616 -257 663 -294 q 548 -175 576 -227 l 379 133 l 143 -277 l 9 -277 l 313 254 l 163 522 q 127 586 131 580 q 36 640 91 640 q 8 637 27 640 l 8 752 l 52 757 q 162 719 113 757 q 236 627 200 690 l 383 372 l 594 737 l 726 737 l 448 250 l 625 -69 q 670 -153 647 -110 q 743 -188 695 -188 q 780 -184 759 -188 l 780 -278 "},"8":{x_min:55,x_max:736,ha:792,o:"m 571 527 q 694 424 652 491 q 736 280 736 358 q 648 71 736 158 q 395 -26 551 -26 q 142 69 238 -26 q 55 279 55 157 q 96 425 55 359 q 220 527 138 491 q 120 615 153 562 q 88 726 88 668 q 171 904 88 827 q 395 986 261 986 q 618 905 529 986 q 702 727 702 830 q 670 616 702 667 q 571 527 638 565 m 394 565 q 519 610 475 565 q 563 717 563 655 q 521 823 563 781 q 392 872 474 872 q 265 824 312 872 q 224 720 224 783 q 265 613 224 656 q 394 565 312 565 m 395 91 q 545 150 488 91 q 597 280 597 204 q 546 408 597 355 q 395 465 492 465 q 244 408 299 465 q 194 280 194 356 q 244 150 194 203 q 395 91 299 91 "},\u03AF:{x_min:42,x_max:326.71875,ha:361,o:"m 284 3 q 233 -10 258 -5 q 182 -15 207 -15 q 85 26 119 -15 q 42 200 42 79 l 42 737 l 167 737 l 168 215 q 172 141 168 157 q 226 101 183 101 q 248 102 239 101 q 284 112 257 104 l 284 3 m 326 1040 l 137 819 l 54 819 l 189 1040 l 326 1040 "},\u0396:{x_min:0,x_max:779.171875,ha:850,o:"m 779 0 l 0 0 l 0 113 l 620 896 l 40 896 l 40 1013 l 779 1013 l 779 887 l 170 124 l 779 124 l 779 0 "},R:{x_min:0,x_max:781.953125,ha:907,o:"m 781 0 l 623 0 q 587 242 590 52 q 407 433 585 433 l 138 433 l 138 0 l 0 0 l 0 1013 l 396 1013 q 636 946 539 1013 q 749 731 749 868 q 711 597 749 659 q 608 502 674 534 q 718 370 696 474 q 729 207 722 352 q 781 26 736 62 l 781 0 m 373 551 q 533 594 465 551 q 614 731 614 645 q 532 859 614 815 q 373 896 465 896 l 138 896 l 138 551 l 373 551 "},o:{x_min:0,x_max:713,ha:821,o:"m 357 -25 q 94 91 194 -25 q 0 368 0 202 q 93 642 0 533 q 357 761 193 761 q 618 644 518 761 q 713 368 713 533 q 619 91 713 201 q 357 -25 521 -25 m 357 85 q 528 175 465 85 q 584 369 584 255 q 529 562 584 484 q 357 651 467 651 q 189 560 250 651 q 135 369 135 481 q 187 177 135 257 q 357 85 250 85 "},"5":{x_min:54.171875,x_max:738,ha:792,o:"m 738 314 q 626 60 738 153 q 382 -23 526 -23 q 155 47 248 -23 q 54 256 54 125 l 183 256 q 259 132 204 174 q 382 91 314 91 q 533 149 471 91 q 602 314 602 213 q 538 469 602 411 q 386 528 475 528 q 284 506 332 528 q 197 439 237 484 l 81 439 l 159 958 l 684 958 l 684 840 l 254 840 l 214 579 q 306 627 258 612 q 407 643 354 643 q 636 552 540 643 q 738 314 738 457 "},"7":{x_min:58.71875,x_max:730.953125,ha:792,o:"m 730 839 q 469 448 560 641 q 335 0 378 255 l 192 0 q 328 441 235 252 q 593 830 421 630 l 58 830 l 58 958 l 730 958 l 730 839 "},K:{x_min:0,x_max:819.46875,ha:906,o:"m 819 0 l 649 0 l 294 509 l 139 355 l 139 0 l 0 0 l 0 1013 l 139 1013 l 139 526 l 626 1013 l 809 1013 l 395 600 l 819 0 "},",":{x_min:0,x_max:142,ha:239,o:"m 142 -12 q 105 -132 142 -82 q 0 -205 68 -182 l 0 -138 q 57 -82 40 -124 q 70 0 70 -51 l 0 0 l 0 151 l 142 151 l 142 -12 "},d:{x_min:0,x_max:683,ha:796,o:"m 683 0 l 564 0 l 564 93 q 456 6 516 38 q 327 -25 395 -25 q 87 100 181 -25 q 0 365 0 215 q 90 639 0 525 q 343 763 187 763 q 564 647 486 763 l 564 1013 l 683 1013 l 683 0 m 582 373 q 529 562 582 484 q 361 653 468 653 q 190 561 253 653 q 135 365 135 479 q 189 175 135 254 q 358 85 251 85 q 529 178 468 85 q 582 373 582 258 "},"\xA8":{x_min:-109,x_max:247,ha:232,o:"m 247 1046 l 119 1046 l 119 1189 l 247 1189 l 247 1046 m 19 1046 l -109 1046 l -109 1189 l 19 1189 l 19 1046 "},E:{x_min:0,x_max:736.109375,ha:789,o:"m 736 0 l 0 0 l 0 1013 l 725 1013 l 725 889 l 139 889 l 139 585 l 677 585 l 677 467 l 139 467 l 139 125 l 736 125 l 736 0 "},Y:{x_min:0,x_max:820,ha:886,o:"m 820 1013 l 482 416 l 482 0 l 342 0 l 342 416 l 0 1013 l 140 1013 l 411 534 l 679 1012 l 820 1013 "},'"':{x_min:0,x_max:299,ha:396,o:"m 299 606 l 203 606 l 203 988 l 299 988 l 299 606 m 96 606 l 0 606 l 0 988 l 96 988 l 96 606 "},"\u2039":{x_min:17.984375,x_max:773.609375,ha:792,o:"m 773 40 l 18 376 l 17 465 l 773 799 l 773 692 l 159 420 l 773 149 l 773 40 "},"\u201E":{x_min:0,x_max:364,ha:467,o:"m 141 -12 q 104 -132 141 -82 q 0 -205 67 -182 l 0 -138 q 56 -82 40 -124 q 69 0 69 -51 l 0 0 l 0 151 l 141 151 l 141 -12 m 364 -12 q 327 -132 364 -82 q 222 -205 290 -182 l 222 -138 q 279 -82 262 -124 q 292 0 292 -51 l 222 0 l 222 151 l 364 151 l 364 -12 "},\u03B4:{x_min:1,x_max:710,ha:810,o:"m 710 360 q 616 87 710 196 q 356 -28 518 -28 q 99 82 197 -28 q 1 356 1 192 q 100 606 1 509 q 355 703 199 703 q 180 829 288 754 q 70 903 124 866 l 70 1012 l 643 1012 l 643 901 l 258 901 q 462 763 422 794 q 636 592 577 677 q 710 360 710 485 m 584 365 q 552 501 584 447 q 451 602 521 555 q 372 611 411 611 q 197 541 258 611 q 136 355 136 472 q 190 171 136 245 q 358 85 252 85 q 528 173 465 85 q 584 365 584 252 "},\u03AD:{x_min:0,x_max:634.71875,ha:714,o:"m 634 234 q 527 38 634 110 q 300 -25 433 -25 q 98 29 183 -25 q 0 204 0 93 q 37 313 0 265 q 128 390 67 352 q 56 459 82 419 q 26 555 26 505 q 114 712 26 654 q 295 763 191 763 q 499 700 416 763 q 589 515 589 631 l 478 515 q 419 618 464 580 q 307 657 374 657 q 207 630 253 657 q 151 547 151 598 q 238 445 151 469 q 389 434 280 434 l 389 331 l 349 331 q 206 315 255 331 q 125 210 125 287 q 183 107 125 145 q 302 76 233 76 q 436 117 379 76 q 509 234 493 159 l 634 234 m 520 1040 l 331 819 l 248 819 l 383 1040 l 520 1040 "},\u03C9:{x_min:0,x_max:922,ha:1031,o:"m 922 339 q 856 97 922 203 q 650 -26 780 -26 q 538 9 587 -26 q 461 103 489 44 q 387 12 436 46 q 277 -22 339 -22 q 69 97 147 -22 q 0 339 0 203 q 45 551 0 444 q 161 738 84 643 l 302 738 q 175 553 219 647 q 124 336 124 446 q 155 179 124 249 q 275 88 197 88 q 375 163 341 88 q 400 294 400 219 l 400 572 l 524 572 l 524 294 q 561 135 524 192 q 643 88 591 88 q 762 182 719 88 q 797 342 797 257 q 745 556 797 450 q 619 738 705 638 l 760 738 q 874 551 835 640 q 922 339 922 444 "},"\xB4":{x_min:0,x_max:96,ha:251,o:"m 96 606 l 0 606 l 0 988 l 96 988 l 96 606 "},"\xB1":{x_min:11,x_max:781,ha:792,o:"m 781 490 l 446 490 l 446 255 l 349 255 l 349 490 l 11 490 l 11 586 l 349 586 l 349 819 l 446 819 l 446 586 l 781 586 l 781 490 m 781 21 l 11 21 l 11 115 l 781 115 l 781 21 "},"|":{x_min:343,x_max:449,ha:792,o:"m 449 462 l 343 462 l 343 986 l 449 986 l 449 462 m 449 -242 l 343 -242 l 343 280 l 449 280 l 449 -242 "},\u03CB:{x_min:0,x_max:617,ha:725,o:"m 482 800 l 372 800 l 372 925 l 482 925 l 482 800 m 239 800 l 129 800 l 129 925 l 239 925 l 239 800 m 617 352 q 540 93 617 199 q 308 -24 455 -24 q 76 93 161 -24 q 0 352 0 199 l 0 738 l 126 738 l 126 354 q 169 185 126 257 q 312 98 220 98 q 451 185 402 98 q 492 354 492 257 l 492 738 l 617 738 l 617 352 "},"\xA7":{x_min:0,x_max:593,ha:690,o:"m 593 425 q 554 312 593 369 q 467 233 516 254 q 537 83 537 172 q 459 -74 537 -12 q 288 -133 387 -133 q 115 -69 184 -133 q 47 96 47 -6 l 166 96 q 199 7 166 40 q 288 -26 232 -26 q 371 -5 332 -26 q 420 60 420 21 q 311 201 420 139 q 108 309 210 255 q 0 490 0 383 q 33 602 0 551 q 124 687 66 654 q 75 743 93 712 q 58 812 58 773 q 133 984 58 920 q 300 1043 201 1043 q 458 987 394 1043 q 529 814 529 925 l 411 814 q 370 908 404 877 q 289 939 336 939 q 213 911 246 939 q 180 841 180 883 q 286 720 180 779 q 484 612 480 615 q 593 425 593 534 m 467 409 q 355 544 467 473 q 196 630 228 612 q 146 587 162 609 q 124 525 124 558 q 239 387 124 462 q 398 298 369 315 q 448 345 429 316 q 467 409 467 375 "},b:{x_min:0,x_max:685,ha:783,o:"m 685 372 q 597 99 685 213 q 347 -25 501 -25 q 219 5 277 -25 q 121 93 161 36 l 121 0 l 0 0 l 0 1013 l 121 1013 l 121 634 q 214 723 157 692 q 341 754 272 754 q 591 637 493 754 q 685 372 685 526 m 554 356 q 499 550 554 470 q 328 644 437 644 q 162 556 223 644 q 108 369 108 478 q 160 176 108 256 q 330 83 221 83 q 498 169 435 83 q 554 356 554 245 "},q:{x_min:0,x_max:683,ha:876,o:"m 683 -278 l 564 -278 l 564 97 q 474 8 533 39 q 345 -23 415 -23 q 91 93 188 -23 q 0 364 0 203 q 87 635 0 522 q 337 760 184 760 q 466 727 408 760 q 564 637 523 695 l 564 737 l 683 737 l 683 -278 m 582 375 q 527 564 582 488 q 358 652 466 652 q 190 565 253 652 q 135 377 135 488 q 189 179 135 261 q 361 84 251 84 q 530 179 469 84 q 582 375 582 260 "},\u03A9:{x_min:-.171875,x_max:969.5625,ha:1068,o:"m 969 0 l 555 0 l 555 123 q 744 308 675 194 q 814 558 814 423 q 726 812 814 709 q 484 922 633 922 q 244 820 334 922 q 154 567 154 719 q 223 316 154 433 q 412 123 292 199 l 412 0 l 0 0 l 0 124 l 217 124 q 68 327 122 210 q 15 572 15 444 q 144 911 15 781 q 484 1041 274 1041 q 822 909 691 1041 q 953 569 953 777 q 899 326 953 443 q 750 124 846 210 l 969 124 l 969 0 "},\u03CD:{x_min:0,x_max:617,ha:725,o:"m 617 352 q 540 93 617 199 q 308 -24 455 -24 q 76 93 161 -24 q 0 352 0 199 l 0 738 l 126 738 l 126 354 q 169 185 126 257 q 312 98 220 98 q 451 185 402 98 q 492 354 492 257 l 492 738 l 617 738 l 617 352 m 535 1040 l 346 819 l 262 819 l 397 1040 l 535 1040 "},z:{x_min:-.015625,x_max:613.890625,ha:697,o:"m 613 0 l 0 0 l 0 100 l 433 630 l 20 630 l 20 738 l 594 738 l 593 636 l 163 110 l 613 110 l 613 0 "},"\u2122":{x_min:0,x_max:894,ha:1e3,o:"m 389 951 l 229 951 l 229 503 l 160 503 l 160 951 l 0 951 l 0 1011 l 389 1011 l 389 951 m 894 503 l 827 503 l 827 939 l 685 503 l 620 503 l 481 937 l 481 503 l 417 503 l 417 1011 l 517 1011 l 653 580 l 796 1010 l 894 1011 l 894 503 "},\u03AE:{x_min:.78125,x_max:697,ha:810,o:"m 697 -278 l 572 -278 l 572 454 q 540 587 572 536 q 425 650 501 650 q 271 579 337 650 q 206 420 206 509 l 206 0 l 81 0 l 81 489 q 73 588 81 562 q 0 644 56 644 l 0 741 q 68 755 38 755 q 158 721 124 755 q 200 630 193 687 q 297 726 234 692 q 434 761 359 761 q 620 692 544 761 q 697 516 697 624 l 697 -278 m 479 1040 l 290 819 l 207 819 l 341 1040 l 479 1040 "},\u0398:{x_min:0,x_max:960,ha:1056,o:"m 960 507 q 833 129 960 280 q 476 -32 698 -32 q 123 129 255 -32 q 0 507 0 280 q 123 883 0 732 q 476 1045 255 1045 q 832 883 696 1045 q 960 507 960 732 m 817 500 q 733 789 817 669 q 476 924 639 924 q 223 792 317 924 q 142 507 142 675 q 222 222 142 339 q 476 89 315 89 q 730 218 636 89 q 817 500 817 334 m 716 449 l 243 449 l 243 571 l 716 571 l 716 449 "},"\xAE":{x_min:-3,x_max:1008,ha:1106,o:"m 503 532 q 614 562 566 532 q 672 658 672 598 q 614 747 672 716 q 503 772 569 772 l 338 772 l 338 532 l 503 532 m 502 -7 q 123 151 263 -7 q -3 501 -3 294 q 123 851 -3 706 q 502 1011 263 1011 q 881 851 739 1011 q 1008 501 1008 708 q 883 151 1008 292 q 502 -7 744 -7 m 502 60 q 830 197 709 60 q 940 501 940 322 q 831 805 940 681 q 502 944 709 944 q 174 805 296 944 q 65 501 65 680 q 173 197 65 320 q 502 60 294 60 m 788 146 l 678 146 q 653 316 655 183 q 527 449 652 449 l 338 449 l 338 146 l 241 146 l 241 854 l 518 854 q 688 808 621 854 q 766 658 766 755 q 739 563 766 607 q 668 497 713 519 q 751 331 747 472 q 788 164 756 190 l 788 146 "},"~":{x_min:0,x_max:833,ha:931,o:"m 833 958 q 778 753 833 831 q 594 665 716 665 q 402 761 502 665 q 240 857 302 857 q 131 795 166 857 q 104 665 104 745 l 0 665 q 54 867 0 789 q 237 958 116 958 q 429 861 331 958 q 594 765 527 765 q 704 827 670 765 q 729 958 729 874 l 833 958 "},\u0395:{x_min:0,x_max:736.21875,ha:778,o:"m 736 0 l 0 0 l 0 1013 l 725 1013 l 725 889 l 139 889 l 139 585 l 677 585 l 677 467 l 139 467 l 139 125 l 736 125 l 736 0 "},"\xB3":{x_min:0,x_max:450,ha:547,o:"m 450 552 q 379 413 450 464 q 220 366 313 366 q 69 414 130 366 q 0 567 0 470 l 85 567 q 126 470 85 504 q 225 437 168 437 q 320 467 280 437 q 360 552 360 498 q 318 632 360 608 q 213 657 276 657 q 195 657 203 657 q 176 657 181 657 l 176 722 q 279 733 249 722 q 334 815 334 752 q 300 881 334 856 q 220 907 267 907 q 133 875 169 907 q 97 781 97 844 l 15 781 q 78 926 15 875 q 220 972 135 972 q 364 930 303 972 q 426 817 426 888 q 344 697 426 733 q 421 642 392 681 q 450 552 450 603 "},"[":{x_min:0,x_max:273.609375,ha:371,o:"m 273 -281 l 0 -281 l 0 1013 l 273 1013 l 273 920 l 124 920 l 124 -187 l 273 -187 l 273 -281 "},L:{x_min:0,x_max:645.828125,ha:696,o:"m 645 0 l 0 0 l 0 1013 l 140 1013 l 140 126 l 645 126 l 645 0 "},\u03C3:{x_min:0,x_max:803.390625,ha:894,o:"m 803 628 l 633 628 q 713 368 713 512 q 618 93 713 204 q 357 -25 518 -25 q 94 91 194 -25 q 0 368 0 201 q 94 644 0 533 q 356 761 194 761 q 481 750 398 761 q 608 739 564 739 l 803 739 l 803 628 m 360 85 q 529 180 467 85 q 584 374 584 262 q 527 566 584 490 q 352 651 463 651 q 187 559 247 651 q 135 368 135 478 q 189 175 135 254 q 360 85 251 85 "},\u03B6:{x_min:0,x_max:573,ha:642,o:"m 573 -40 q 553 -162 573 -97 q 510 -278 543 -193 l 400 -278 q 441 -187 428 -219 q 462 -90 462 -132 q 378 -14 462 -14 q 108 45 197 -14 q 0 290 0 117 q 108 631 0 462 q 353 901 194 767 l 55 901 l 55 1012 l 561 1012 l 561 924 q 261 669 382 831 q 128 301 128 489 q 243 117 128 149 q 458 98 350 108 q 573 -40 573 80 "},\u03B8:{x_min:0,x_max:674,ha:778,o:"m 674 496 q 601 160 674 304 q 336 -26 508 -26 q 73 153 165 -26 q 0 485 0 296 q 72 840 0 683 q 343 1045 166 1045 q 605 844 516 1045 q 674 496 674 692 m 546 579 q 498 798 546 691 q 336 935 437 935 q 178 798 237 935 q 126 579 137 701 l 546 579 m 546 475 l 126 475 q 170 233 126 348 q 338 80 230 80 q 504 233 447 80 q 546 475 546 346 "},\u039F:{x_min:0,x_max:958,ha:1054,o:"m 485 1042 q 834 883 703 1042 q 958 511 958 735 q 834 136 958 287 q 481 -26 701 -26 q 126 130 261 -26 q 0 504 0 279 q 127 880 0 729 q 485 1042 263 1042 m 480 98 q 731 225 638 98 q 815 504 815 340 q 733 783 815 670 q 480 913 640 913 q 226 785 321 913 q 142 504 142 671 q 226 224 142 339 q 480 98 319 98 "},\u0393:{x_min:0,x_max:705.28125,ha:749,o:"m 705 886 l 140 886 l 140 0 l 0 0 l 0 1012 l 705 1012 l 705 886 "}," ":{x_min:0,x_max:0,ha:375},"%":{x_min:-3,x_max:1089,ha:1186,o:"m 845 0 q 663 76 731 0 q 602 244 602 145 q 661 412 602 344 q 845 489 728 489 q 1027 412 959 489 q 1089 244 1089 343 q 1029 76 1089 144 q 845 0 962 0 m 844 103 q 945 143 909 103 q 981 243 981 184 q 947 340 981 301 q 844 385 909 385 q 744 342 781 385 q 708 243 708 300 q 741 147 708 186 q 844 103 780 103 m 888 986 l 284 -25 l 199 -25 l 803 986 l 888 986 m 241 468 q 58 545 126 468 q -3 715 -3 615 q 56 881 -3 813 q 238 958 124 958 q 421 881 353 958 q 483 712 483 813 q 423 544 483 612 q 241 468 356 468 m 241 855 q 137 811 175 855 q 100 710 100 768 q 136 612 100 653 q 240 572 172 572 q 344 614 306 572 q 382 713 382 656 q 347 810 382 771 q 241 855 308 855 "},P:{x_min:0,x_max:726,ha:806,o:"m 424 1013 q 640 931 555 1013 q 726 719 726 850 q 637 506 726 587 q 413 426 548 426 l 140 426 l 140 0 l 0 0 l 0 1013 l 424 1013 m 379 889 l 140 889 l 140 548 l 372 548 q 522 589 459 548 q 593 720 593 637 q 528 845 593 801 q 379 889 463 889 "},\u0388:{x_min:0,x_max:1078.21875,ha:1118,o:"m 1078 0 l 342 0 l 342 1013 l 1067 1013 l 1067 889 l 481 889 l 481 585 l 1019 585 l 1019 467 l 481 467 l 481 125 l 1078 125 l 1078 0 m 277 1040 l 83 799 l 0 799 l 140 1040 l 277 1040 "},\u038F:{x_min:.125,x_max:1136.546875,ha:1235,o:"m 1136 0 l 722 0 l 722 123 q 911 309 842 194 q 981 558 981 423 q 893 813 981 710 q 651 923 800 923 q 411 821 501 923 q 321 568 321 720 q 390 316 321 433 q 579 123 459 200 l 579 0 l 166 0 l 166 124 l 384 124 q 235 327 289 210 q 182 572 182 444 q 311 912 182 782 q 651 1042 441 1042 q 989 910 858 1042 q 1120 569 1120 778 q 1066 326 1120 443 q 917 124 1013 210 l 1136 124 l 1136 0 m 277 1040 l 83 800 l 0 800 l 140 1041 l 277 1040 "},_:{x_min:0,x_max:705.5625,ha:803,o:"m 705 -334 l 0 -334 l 0 -234 l 705 -234 l 705 -334 "},\u03AA:{x_min:-110,x_max:246,ha:275,o:"m 246 1046 l 118 1046 l 118 1189 l 246 1189 l 246 1046 m 18 1046 l -110 1046 l -110 1189 l 18 1189 l 18 1046 m 136 0 l 0 0 l 0 1012 l 136 1012 l 136 0 "},"+":{x_min:23,x_max:768,ha:792,o:"m 768 372 l 444 372 l 444 0 l 347 0 l 347 372 l 23 372 l 23 468 l 347 468 l 347 840 l 444 840 l 444 468 l 768 468 l 768 372 "},"\xBD":{x_min:0,x_max:1050,ha:1149,o:"m 1050 0 l 625 0 q 712 178 625 108 q 878 277 722 187 q 967 385 967 328 q 932 456 967 429 q 850 484 897 484 q 759 450 798 484 q 721 352 721 416 l 640 352 q 706 502 640 448 q 851 551 766 551 q 987 509 931 551 q 1050 385 1050 462 q 976 251 1050 301 q 829 179 902 215 q 717 68 740 133 l 1050 68 l 1050 0 m 834 985 l 215 -28 l 130 -28 l 750 984 l 834 985 m 224 422 l 142 422 l 142 811 l 0 811 l 0 867 q 104 889 62 867 q 164 973 157 916 l 224 973 l 224 422 "},\u03A1:{x_min:0,x_max:720,ha:783,o:"m 424 1013 q 637 933 554 1013 q 720 723 720 853 q 633 508 720 591 q 413 426 546 426 l 140 426 l 140 0 l 0 0 l 0 1013 l 424 1013 m 378 889 l 140 889 l 140 548 l 371 548 q 521 589 458 548 q 592 720 592 637 q 527 845 592 801 q 378 889 463 889 "},"'":{x_min:0,x_max:139,ha:236,o:"m 139 851 q 102 737 139 784 q 0 669 65 690 l 0 734 q 59 787 42 741 q 72 873 72 821 l 0 873 l 0 1013 l 139 1013 l 139 851 "},\u00AA:{x_min:0,x_max:350,ha:397,o:"m 350 625 q 307 616 328 616 q 266 631 281 616 q 247 673 251 645 q 190 628 225 644 q 116 613 156 613 q 32 641 64 613 q 0 722 0 669 q 72 826 0 800 q 247 866 159 846 l 247 887 q 220 934 247 916 q 162 953 194 953 q 104 934 129 953 q 76 882 80 915 l 16 882 q 60 976 16 941 q 166 1011 104 1011 q 266 979 224 1011 q 308 891 308 948 l 308 706 q 311 679 308 688 q 331 670 315 670 l 350 672 l 350 625 m 247 757 l 247 811 q 136 790 175 798 q 64 726 64 773 q 83 682 64 697 q 132 667 103 667 q 207 690 174 667 q 247 757 247 718 "},"\u0385":{x_min:0,x_max:450,ha:553,o:"m 450 800 l 340 800 l 340 925 l 450 925 l 450 800 m 406 1040 l 212 800 l 129 800 l 269 1040 l 406 1040 m 110 800 l 0 800 l 0 925 l 110 925 l 110 800 "},T:{x_min:0,x_max:777,ha:835,o:"m 777 894 l 458 894 l 458 0 l 319 0 l 319 894 l 0 894 l 0 1013 l 777 1013 l 777 894 "},\u03A6:{x_min:0,x_max:915,ha:997,o:"m 527 0 l 389 0 l 389 122 q 110 231 220 122 q 0 509 0 340 q 110 785 0 677 q 389 893 220 893 l 389 1013 l 527 1013 l 527 893 q 804 786 693 893 q 915 509 915 679 q 805 231 915 341 q 527 122 696 122 l 527 0 m 527 226 q 712 310 641 226 q 779 507 779 389 q 712 705 779 627 q 527 787 641 787 l 527 226 m 389 226 l 389 787 q 205 698 275 775 q 136 505 136 620 q 206 308 136 391 q 389 226 276 226 "},"\u204B":{x_min:0,x_max:0,ha:694},j:{x_min:-77.78125,x_max:167,ha:349,o:"m 167 871 l 42 871 l 42 1013 l 167 1013 l 167 871 m 167 -80 q 121 -231 167 -184 q -26 -278 76 -278 l -77 -278 l -77 -164 l -41 -164 q 26 -143 11 -164 q 42 -65 42 -122 l 42 737 l 167 737 l 167 -80 "},\u03A3:{x_min:0,x_max:756.953125,ha:819,o:"m 756 0 l 0 0 l 0 107 l 395 523 l 22 904 l 22 1013 l 745 1013 l 745 889 l 209 889 l 566 523 l 187 125 l 756 125 l 756 0 "},"1":{x_min:215.671875,x_max:574,ha:792,o:"m 574 0 l 442 0 l 442 697 l 215 697 l 215 796 q 386 833 330 796 q 475 986 447 875 l 574 986 l 574 0 "},"\u203A":{x_min:18.0625,x_max:774,ha:792,o:"m 774 376 l 18 40 l 18 149 l 631 421 l 18 692 l 18 799 l 774 465 l 774 376 "},"<":{x_min:17.984375,x_max:773.609375,ha:792,o:"m 773 40 l 18 376 l 17 465 l 773 799 l 773 692 l 159 420 l 773 149 l 773 40 "},"\xA3":{x_min:0,x_max:704.484375,ha:801,o:"m 704 41 q 623 -10 664 5 q 543 -26 583 -26 q 359 15 501 -26 q 243 36 288 36 q 158 23 197 36 q 73 -21 119 10 l 6 76 q 125 195 90 150 q 175 331 175 262 q 147 443 175 383 l 0 443 l 0 512 l 108 512 q 43 734 43 623 q 120 929 43 854 q 358 1010 204 1010 q 579 936 487 1010 q 678 729 678 857 l 678 684 l 552 684 q 504 838 552 780 q 362 896 457 896 q 216 852 263 896 q 176 747 176 815 q 199 627 176 697 q 248 512 217 574 l 468 512 l 468 443 l 279 443 q 297 356 297 398 q 230 194 297 279 q 153 107 211 170 q 227 133 190 125 q 293 142 264 142 q 410 119 339 142 q 516 96 482 96 q 579 105 550 96 q 648 142 608 115 l 704 41 "},t:{x_min:0,x_max:367,ha:458,o:"m 367 0 q 312 -5 339 -2 q 262 -8 284 -8 q 145 28 183 -8 q 108 143 108 64 l 108 638 l 0 638 l 0 738 l 108 738 l 108 944 l 232 944 l 232 738 l 367 738 l 367 638 l 232 638 l 232 185 q 248 121 232 140 q 307 102 264 102 q 345 104 330 102 q 367 107 360 107 l 367 0 "},"\xAC":{x_min:0,x_max:706,ha:803,o:"m 706 411 l 706 158 l 630 158 l 630 335 l 0 335 l 0 411 l 706 411 "},\u03BB:{x_min:0,x_max:750,ha:803,o:"m 750 -7 q 679 -15 716 -15 q 538 59 591 -15 q 466 214 512 97 l 336 551 l 126 0 l 0 0 l 270 705 q 223 837 247 770 q 116 899 190 899 q 90 898 100 899 l 90 1004 q 152 1011 125 1011 q 298 938 244 1011 q 373 783 326 901 l 605 192 q 649 115 629 136 q 716 95 669 95 l 736 95 q 750 97 745 97 l 750 -7 "},W:{x_min:0,x_max:1263.890625,ha:1351,o:"m 1263 1013 l 995 0 l 859 0 l 627 837 l 405 0 l 265 0 l 0 1013 l 136 1013 l 342 202 l 556 1013 l 701 1013 l 921 207 l 1133 1012 l 1263 1013 "},">":{x_min:18.0625,x_max:774,ha:792,o:"m 774 376 l 18 40 l 18 149 l 631 421 l 18 692 l 18 799 l 774 465 l 774 376 "},v:{x_min:0,x_max:675.15625,ha:761,o:"m 675 738 l 404 0 l 272 0 l 0 738 l 133 737 l 340 147 l 541 737 l 675 738 "},\u03C4:{x_min:.28125,x_max:644.5,ha:703,o:"m 644 628 l 382 628 l 382 179 q 388 120 382 137 q 436 91 401 91 q 474 94 447 91 q 504 97 501 97 l 504 0 q 454 -9 482 -5 q 401 -14 426 -14 q 278 67 308 -14 q 260 233 260 118 l 260 628 l 0 628 l 0 739 l 644 739 l 644 628 "},\u03BE:{x_min:0,x_max:624.9375,ha:699,o:"m 624 -37 q 608 -153 624 -96 q 563 -278 593 -211 l 454 -278 q 491 -183 486 -200 q 511 -83 511 -126 q 484 -23 511 -44 q 370 1 452 1 q 323 0 354 1 q 283 -1 293 -1 q 84 76 169 -1 q 0 266 0 154 q 56 431 0 358 q 197 538 108 498 q 94 613 134 562 q 54 730 54 665 q 77 823 54 780 q 143 901 101 867 l 27 901 l 27 1012 l 576 1012 l 576 901 l 380 901 q 244 863 303 901 q 178 745 178 820 q 312 600 178 636 q 532 582 380 582 l 532 479 q 276 455 361 479 q 118 281 118 410 q 165 173 118 217 q 274 120 208 133 q 494 101 384 110 q 624 -37 624 76 "},"&":{x_min:-3,x_max:894.25,ha:992,o:"m 894 0 l 725 0 l 624 123 q 471 0 553 40 q 306 -41 390 -41 q 168 -7 231 -41 q 62 92 105 26 q 14 187 31 139 q -3 276 -3 235 q 55 433 -3 358 q 248 581 114 508 q 170 689 196 640 q 137 817 137 751 q 214 985 137 922 q 384 1041 284 1041 q 548 988 483 1041 q 622 824 622 928 q 563 666 622 739 q 431 556 516 608 l 621 326 q 649 407 639 361 q 663 493 653 426 l 781 493 q 703 229 781 352 l 894 0 m 504 818 q 468 908 504 877 q 384 940 433 940 q 293 907 331 940 q 255 818 255 875 q 289 714 255 767 q 363 628 313 678 q 477 729 446 682 q 504 818 504 771 m 556 209 l 314 499 q 179 395 223 449 q 135 283 135 341 q 146 222 135 253 q 183 158 158 192 q 333 80 241 80 q 556 209 448 80 "},\u039B:{x_min:0,x_max:862.5,ha:942,o:"m 862 0 l 719 0 l 426 847 l 143 0 l 0 0 l 356 1013 l 501 1013 l 862 0 "},I:{x_min:41,x_max:180,ha:293,o:"m 180 0 l 41 0 l 41 1013 l 180 1013 l 180 0 "},G:{x_min:0,x_max:921,ha:1011,o:"m 921 0 l 832 0 l 801 136 q 655 15 741 58 q 470 -28 568 -28 q 126 133 259 -28 q 0 499 0 284 q 125 881 0 731 q 486 1043 259 1043 q 763 957 647 1043 q 905 709 890 864 l 772 709 q 668 866 747 807 q 486 926 589 926 q 228 795 322 926 q 142 507 142 677 q 228 224 142 342 q 483 94 323 94 q 712 195 625 94 q 796 435 796 291 l 477 435 l 477 549 l 921 549 l 921 0 "},\u03B0:{x_min:0,x_max:617,ha:725,o:"m 524 800 l 414 800 l 414 925 l 524 925 l 524 800 m 183 800 l 73 800 l 73 925 l 183 925 l 183 800 m 617 352 q 540 93 617 199 q 308 -24 455 -24 q 76 93 161 -24 q 0 352 0 199 l 0 738 l 126 738 l 126 354 q 169 185 126 257 q 312 98 220 98 q 451 185 402 98 q 492 354 492 257 l 492 738 l 617 738 l 617 352 m 489 1040 l 300 819 l 216 819 l 351 1040 l 489 1040 "},"`":{x_min:0,x_max:138.890625,ha:236,o:"m 138 699 l 0 699 l 0 861 q 36 974 0 929 q 138 1041 72 1020 l 138 977 q 82 931 95 969 q 69 839 69 893 l 138 839 l 138 699 "},"\xB7":{x_min:0,x_max:142,ha:239,o:"m 142 585 l 0 585 l 0 738 l 142 738 l 142 585 "},\u03A5:{x_min:.328125,x_max:819.515625,ha:889,o:"m 819 1013 l 482 416 l 482 0 l 342 0 l 342 416 l 0 1013 l 140 1013 l 411 533 l 679 1013 l 819 1013 "},r:{x_min:0,x_max:355.5625,ha:432,o:"m 355 621 l 343 621 q 179 569 236 621 q 122 411 122 518 l 122 0 l 0 0 l 0 737 l 117 737 l 117 604 q 204 719 146 686 q 355 753 262 753 l 355 621 "},x:{x_min:0,x_max:675,ha:764,o:"m 675 0 l 525 0 l 331 286 l 144 0 l 0 0 l 256 379 l 12 738 l 157 737 l 336 473 l 516 738 l 661 738 l 412 380 l 675 0 "},\u03BC:{x_min:0,x_max:696.609375,ha:747,o:"m 696 -4 q 628 -14 657 -14 q 498 97 513 -14 q 422 8 470 41 q 313 -24 374 -24 q 207 3 258 -24 q 120 80 157 31 l 120 -278 l 0 -278 l 0 738 l 124 738 l 124 343 q 165 172 124 246 q 308 82 216 82 q 451 177 402 82 q 492 358 492 254 l 492 738 l 616 738 l 616 214 q 623 136 616 160 q 673 92 636 92 q 696 95 684 92 l 696 -4 "},h:{x_min:0,x_max:615,ha:724,o:"m 615 472 l 615 0 l 490 0 l 490 454 q 456 590 490 535 q 338 654 416 654 q 186 588 251 654 q 122 436 122 522 l 122 0 l 0 0 l 0 1013 l 122 1013 l 122 633 q 218 727 149 694 q 362 760 287 760 q 552 676 484 760 q 615 472 615 600 "},".":{x_min:0,x_max:142,ha:239,o:"m 142 0 l 0 0 l 0 151 l 142 151 l 142 0 "},\u03C6:{x_min:-2,x_max:878,ha:974,o:"m 496 -279 l 378 -279 l 378 -17 q 101 88 204 -17 q -2 367 -2 194 q 68 626 -2 510 q 283 758 151 758 l 283 646 q 167 537 209 626 q 133 373 133 462 q 192 177 133 254 q 378 93 259 93 l 378 758 q 445 764 426 763 q 476 765 464 765 q 765 659 653 765 q 878 377 878 553 q 771 96 878 209 q 496 -17 665 -17 l 496 -279 m 496 93 l 514 93 q 687 183 623 93 q 746 380 746 265 q 691 569 746 491 q 522 658 629 658 l 496 656 l 496 93 "},";":{x_min:0,x_max:142,ha:239,o:"m 142 585 l 0 585 l 0 738 l 142 738 l 142 585 m 142 -12 q 105 -132 142 -82 q 0 -206 68 -182 l 0 -138 q 58 -82 43 -123 q 68 0 68 -56 l 0 0 l 0 151 l 142 151 l 142 -12 "},f:{x_min:0,x_max:378,ha:472,o:"m 378 638 l 246 638 l 246 0 l 121 0 l 121 638 l 0 638 l 0 738 l 121 738 q 137 935 121 887 q 290 1028 171 1028 q 320 1027 305 1028 q 378 1021 334 1026 l 378 908 q 323 918 346 918 q 257 870 273 918 q 246 780 246 840 l 246 738 l 378 738 l 378 638 "},"\u201C":{x_min:1,x_max:348.21875,ha:454,o:"m 140 670 l 1 670 l 1 830 q 37 943 1 897 q 140 1011 74 990 l 140 947 q 82 900 97 940 q 68 810 68 861 l 140 810 l 140 670 m 348 670 l 209 670 l 209 830 q 245 943 209 897 q 348 1011 282 990 l 348 947 q 290 900 305 940 q 276 810 276 861 l 348 810 l 348 670 "},A:{x_min:.03125,x_max:906.953125,ha:1008,o:"m 906 0 l 756 0 l 648 303 l 251 303 l 142 0 l 0 0 l 376 1013 l 529 1013 l 906 0 m 610 421 l 452 867 l 293 421 l 610 421 "},"6":{x_min:53,x_max:739,ha:792,o:"m 739 312 q 633 62 739 162 q 400 -31 534 -31 q 162 78 257 -31 q 53 439 53 206 q 178 859 53 712 q 441 986 284 986 q 643 912 559 986 q 732 713 732 833 l 601 713 q 544 830 594 786 q 426 875 494 875 q 268 793 331 875 q 193 517 193 697 q 301 597 240 570 q 427 624 362 624 q 643 540 552 624 q 739 312 739 451 m 603 298 q 540 461 603 400 q 404 516 484 516 q 268 461 323 516 q 207 300 207 401 q 269 137 207 198 q 405 83 325 83 q 541 137 486 83 q 603 298 603 197 "},"\u2018":{x_min:1,x_max:139.890625,ha:236,o:"m 139 670 l 1 670 l 1 830 q 37 943 1 897 q 139 1011 74 990 l 139 947 q 82 900 97 940 q 68 810 68 861 l 139 810 l 139 670 "},\u03CA:{x_min:-70,x_max:283,ha:361,o:"m 283 800 l 173 800 l 173 925 l 283 925 l 283 800 m 40 800 l -70 800 l -70 925 l 40 925 l 40 800 m 283 3 q 232 -10 257 -5 q 181 -15 206 -15 q 84 26 118 -15 q 41 200 41 79 l 41 737 l 166 737 l 167 215 q 171 141 167 157 q 225 101 182 101 q 247 103 238 101 q 283 112 256 104 l 283 3 "},\u03C0:{x_min:-.21875,x_max:773.21875,ha:857,o:"m 773 -7 l 707 -11 q 575 40 607 -11 q 552 174 552 77 l 552 226 l 552 626 l 222 626 l 222 0 l 97 0 l 97 626 l 0 626 l 0 737 l 773 737 l 773 626 l 676 626 l 676 171 q 695 103 676 117 q 773 90 714 90 l 773 -7 "},\u03AC:{x_min:0,x_max:765.5625,ha:809,o:"m 765 -4 q 698 -14 726 -14 q 564 97 586 -14 q 466 7 525 40 q 337 -26 407 -26 q 88 98 186 -26 q 0 369 0 212 q 88 637 0 525 q 337 760 184 760 q 465 727 407 760 q 563 637 524 695 l 563 738 l 685 738 l 685 222 q 693 141 685 168 q 748 94 708 94 q 765 95 760 94 l 765 -4 m 584 371 q 531 562 584 485 q 360 653 470 653 q 192 566 254 653 q 135 379 135 489 q 186 181 135 261 q 358 84 247 84 q 528 176 465 84 q 584 371 584 260 m 604 1040 l 415 819 l 332 819 l 466 1040 l 604 1040 "},O:{x_min:0,x_max:958,ha:1057,o:"m 485 1041 q 834 882 702 1041 q 958 512 958 734 q 834 136 958 287 q 481 -26 702 -26 q 126 130 261 -26 q 0 504 0 279 q 127 880 0 728 q 485 1041 263 1041 m 480 98 q 731 225 638 98 q 815 504 815 340 q 733 783 815 669 q 480 912 640 912 q 226 784 321 912 q 142 504 142 670 q 226 224 142 339 q 480 98 319 98 "},n:{x_min:0,x_max:615,ha:724,o:"m 615 463 l 615 0 l 490 0 l 490 454 q 453 592 490 537 q 331 656 410 656 q 178 585 240 656 q 117 421 117 514 l 117 0 l 0 0 l 0 738 l 117 738 l 117 630 q 218 728 150 693 q 359 764 286 764 q 552 675 484 764 q 615 463 615 593 "},"3":{x_min:54,x_max:737,ha:792,o:"m 737 284 q 635 55 737 141 q 399 -25 541 -25 q 156 52 248 -25 q 54 308 54 140 l 185 308 q 245 147 185 202 q 395 96 302 96 q 539 140 484 96 q 602 280 602 190 q 510 429 602 390 q 324 454 451 454 l 324 565 q 487 584 441 565 q 565 719 565 617 q 515 835 565 791 q 395 879 466 879 q 255 824 307 879 q 203 661 203 769 l 78 661 q 166 909 78 822 q 387 992 250 992 q 603 921 513 992 q 701 723 701 844 q 669 607 701 656 q 578 524 637 558 q 696 434 655 499 q 737 284 737 369 "},"9":{x_min:53,x_max:739,ha:792,o:"m 739 524 q 619 94 739 241 q 362 -32 516 -32 q 150 47 242 -32 q 59 244 59 126 l 191 244 q 246 129 191 176 q 373 82 301 82 q 526 161 466 82 q 597 440 597 255 q 363 334 501 334 q 130 432 216 334 q 53 650 53 521 q 134 880 53 786 q 383 986 226 986 q 659 841 566 986 q 739 524 739 719 m 388 449 q 535 514 480 449 q 585 658 585 573 q 535 805 585 744 q 388 873 480 873 q 242 809 294 873 q 191 658 191 745 q 239 514 191 572 q 388 449 292 449 "},l:{x_min:41,x_max:166,ha:279,o:"m 166 0 l 41 0 l 41 1013 l 166 1013 l 166 0 "},"\xA4":{x_min:40.09375,x_max:728.796875,ha:825,o:"m 728 304 l 649 224 l 512 363 q 383 331 458 331 q 256 363 310 331 l 119 224 l 40 304 l 177 441 q 150 553 150 493 q 184 673 150 621 l 40 818 l 119 898 l 267 749 q 321 766 291 759 q 384 773 351 773 q 447 766 417 773 q 501 749 477 759 l 649 898 l 728 818 l 585 675 q 612 618 604 648 q 621 553 621 587 q 591 441 621 491 l 728 304 m 384 682 q 280 643 318 682 q 243 551 243 604 q 279 461 243 499 q 383 423 316 423 q 487 461 449 423 q 525 553 525 500 q 490 641 525 605 q 384 682 451 682 "},\u03BA:{x_min:0,x_max:632.328125,ha:679,o:"m 632 0 l 482 0 l 225 384 l 124 288 l 124 0 l 0 0 l 0 738 l 124 738 l 124 446 l 433 738 l 596 738 l 312 466 l 632 0 "},"4":{x_min:48,x_max:742.453125,ha:792,o:"m 742 243 l 602 243 l 602 0 l 476 0 l 476 243 l 48 243 l 48 368 l 476 958 l 602 958 l 602 354 l 742 354 l 742 243 m 476 354 l 476 792 l 162 354 l 476 354 "},p:{x_min:0,x_max:685,ha:786,o:"m 685 364 q 598 96 685 205 q 350 -23 504 -23 q 121 89 205 -23 l 121 -278 l 0 -278 l 0 738 l 121 738 l 121 633 q 220 726 159 691 q 351 761 280 761 q 598 636 504 761 q 685 364 685 522 m 557 371 q 501 560 557 481 q 330 651 437 651 q 162 559 223 651 q 108 366 108 479 q 162 177 108 254 q 333 87 224 87 q 502 178 441 87 q 557 371 557 258 "},"\u2021":{x_min:0,x_max:777,ha:835,o:"m 458 238 l 458 0 l 319 0 l 319 238 l 0 238 l 0 360 l 319 360 l 319 681 l 0 683 l 0 804 l 319 804 l 319 1015 l 458 1013 l 458 804 l 777 804 l 777 683 l 458 683 l 458 360 l 777 360 l 777 238 l 458 238 "},\u03C8:{x_min:0,x_max:808,ha:907,o:"m 465 -278 l 341 -278 l 341 -15 q 87 102 180 -15 q 0 378 0 210 l 0 739 l 133 739 l 133 379 q 182 195 133 275 q 341 98 242 98 l 341 922 l 465 922 l 465 98 q 623 195 563 98 q 675 382 675 278 l 675 742 l 808 742 l 808 381 q 720 104 808 213 q 466 -13 627 -13 l 465 -278 "},\u03B7:{x_min:.78125,x_max:697,ha:810,o:"m 697 -278 l 572 -278 l 572 454 q 540 587 572 536 q 425 650 501 650 q 271 579 337 650 q 206 420 206 509 l 206 0 l 81 0 l 81 489 q 73 588 81 562 q 0 644 56 644 l 0 741 q 68 755 38 755 q 158 720 124 755 q 200 630 193 686 q 297 726 234 692 q 434 761 359 761 q 620 692 544 761 q 697 516 697 624 l 697 -278 "}},cssFontWeight:"normal",ascender:1189,underlinePosition:-100,cssFontStyle:"normal",boundingBox:{yMin:-334,xMin:-111,yMax:1189,xMax:1672},resolution:1e3,original_font_information:{postscript_name:"Helvetiker-Regular",version_string:"Version 1.00 2004 initial release",vendor_url:"http://www.magenta.gr/",full_font_name:"Helvetiker",font_family_name:"Helvetiker",copyright:"Copyright (c) \u039Cagenta ltd, 2004",description:"",trademark:"",designer:"",designer_url:"",unique_font_identifier:"\u039Cagenta ltd:Helvetiker:22-10-104",license_url:"http://www.ellak.gr/fonts/MgOpen/license.html",license_description:`Copyright (c) 2004 by MAGENTA Ltd. All Rights Reserved.\r
\r
Permission is hereby granted, free of charge, to any person obtaining a copy of the fonts accompanying this license ("Fonts") and associated documentation files (the "Font Software"), to reproduce and distribute the Font Software, including without limitation the rights to use, copy, merge, publish, distribute, and/or sell copies of the Font Software, and to permit persons to whom the Font Software is furnished to do so, subject to the following conditions: \r
\r
The above copyright and this permission notice shall be included in all copies of one or more of the Font Software typefaces.\r
\r
The Font Software may be modified, altered, or added to, and in particular the designs of glyphs or characters in the Fonts may be modified and additional glyphs or characters may be added to the Fonts, only if the fonts are renamed to names not containing the word "MgOpen", or if the modifications are accepted for inclusion in the Font Software itself by the each appointed Administrator.\r
\r
This License becomes null and void to the extent applicable to Fonts or Font Software that has been modified and is distributed under the "MgOpen" name.\r
\r
The Font Software may be sold as part of a larger software package but no copy of one or more of the Font Software typefaces may be sold by itself. \r
\r
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL MAGENTA OR PERSONS OR BODIES IN CHARGE OF ADMINISTRATION AND MAINTENANCE OF THE FONT SOFTWARE BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE FONT SOFTWARE.`,manufacturer_name:"\u039Cagenta ltd",font_sub_family_name:"Regular"},descender:-334,familyName:"Helvetiker",lineHeight:1522,underlineThickness:50};var d6=new nf(b0),p6={gold:"#e4b257",bronze:"#7c5735",glass:"#435d68",darkglass:"#233542",lightglass:"#77939a",warmglass:"#ab967a",ivory:"#ffefd1",neon:"#fff0a9",redneon:"#ff4737",tealneon:"#40ffe2",black:"#1c1e23",roof:"#817e77"},Md=new Vi(1,1,1),m6=new br(1,22,14),g6=new z(0,1,0),Lr=(...i)=>new z(...i);function x6(i,e,t,n){let s=new Float32Array(e*3),o=new Float32Array(e*3),r=n?new Float32Array(e*4):null,a=!1;if(e>=65536){let u=e;for(let m=i.length-1;m>=0&&u>65535&&!a;m--){let x=i[m].g;if(u-=x.attributes.position.count,!x.index)a=!0;else for(let g=x.index.array.length-1;g>=0;g--)if(u+x.index.array[g]>=65535){a=!0;break}}}let c=a?new Uint32Array(t):new Uint16Array(t),l=new Je,h=0,f=0;for(let u of i){let{g:m,m:x,w:g,h:p,d:b}=u,_=m===Md,S=m.attributes.position,A=m.attributes.normal,v=S.count,T=S.itemSize===3&&A.itemSize===3&&!S.normalized&&!A.normalized&&!S.isInterleavedBufferAttribute&&!A.isInterleavedBufferAttribute&&!S.isFloat16BufferAttribute&&!A.isFloat16BufferAttribute,C=S.array,y=A.array,M=x.elements,E=l.getNormalMatrix(x).elements;for(let U=0,I=3*h;U<v;U++,I+=3){let G=U*3,V=T?C[G]:S.getX(U),B=T?C[G+1]:S.getY(U),L=T?C[G+2]:S.getZ(U);if(s[I]=M[0]*V+M[4]*B+M[8]*L+M[12],s[I+1]=M[1]*V+M[5]*B+M[9]*L+M[13],s[I+2]=M[2]*V+M[6]*B+M[10]*L+M[14],_&&U&3)o[I]=o[I-3],o[I+1]=o[I-2],o[I+2]=o[I-1];else{let q=T?y[G]:A.getX(U),w=T?y[G+1]:A.getY(U),R=T?y[G+2]:A.getZ(U),P=E[0]*q+E[3]*w+E[6]*R,O=E[1]*q+E[4]*w+E[7]*R,k=E[2]*q+E[5]*w+E[8]*R,X=1/(Math.sqrt(P*P+O*O+k*k)||1);o[I]=P*X,o[I+1]=O*X,o[I+2]=k*X}}if(r&&_)for(let U=0,I=4*h;U<24;U++,I+=4){let G=U<8?b:g,V=U>=8&&U<16?b:p;r[I]=((U&1)-.5)*G,r[I+1]=(.5-(U>>1&1))*V,r[I+2]=G,r[I+3]=V}if(m.index){let U=m.index.array;for(let I=0;I<U.length;I++)c[f++]=h+U[I]}else for(let U=0;U<v;U++)c[f++]=h+U;h+=v}let d=new gt;return d.setAttribute("position",new Rt(s,3)),d.setAttribute("normal",new Rt(o,3)),d.setIndex(new Rt(c,1)),r&&d.setAttribute("edgeData",new Rt(r,4)),d}function Jo(i=!1){let e=new Map,t=new Map,n=new Map,s=new De,o=0,r=Lr(),a=Lr(),c=new ti,l=new vn,h=(u,m,x)=>l.setFromEuler(c.set(u,m,x,"YXZ"));function f(u,m,x,g,p,b,_,S,A){if(!S||!Number.isFinite(m)||!Number.isFinite(x)||!Number.isFinite(g)||!Number.isFinite(p)||!Number.isFinite(b)||!Number.isFinite(_))throw new Error("Invalid geometry "+JSON.stringify([S,m,x,g,p,b,_]));let v=e.get(S);v||(v={parts:[],vertices:0,indices:0},e.set(S,v)),p=Math.abs(p),b=Math.abs(b),_=Math.abs(_);let T=new De().compose(r.set(m,x,g),A,a.set(p||1e-4,b||1e-4,_||1e-4)).premultiply(s);v.parts.push({g:u,m:T,w:p,h:b,d:_}),v.vertices+=u.attributes.position.count,v.indices+=u.index?u.index.array.length:u.attributes.position.count,o++}return{mesh(u,m){let{position:x,normal:g}=u.attributes;f({attributes:{position:x.clone(),normal:g.clone()},index:u.index?.clone()},0,0,0,1,1,1,m,h(0,0,0))},box(u,m,x,g,p,b,_,S=0,A=0,v=0){f(Md,u,m,x,g,p,b,_,h(v,S,A))},cyl(u,m,x,g,p,b,_,S=32,A=0,v=0,T=0){let C=g+","+p+","+S,y=t.get(C);y||(y=new Mr(g,p,1,S),t.set(C,y)),f(y,u,m,x,1,b,1,_,h(A,T,v))},ball(u,m,x,g,p,b,_){f(m6,u,m,x,g,p,b,_,h(0,0,0))},beam(u,m,x,g,p){let b=Lr(...m).sub(Lr(...u)),_=Lr(...u).lerp(Lr(...m),.5),S=b.length();S&&f(Md,_.x,_.y,_.z,x,S,g,p,new vn().setFromUnitVectors(g6,b.normalize()))},text(u,m,x,g,p,b,_,S=0){if(!String(u).trim())return;let A=String(u),v=n.get(A);if(!v){let M=new Ri(d6.generateShapes(A,1),{depth:.03,bevelEnabled:!1,curveSegments:7});M.computeBoundingBox(),v={g:M,S:M.boundingBox.getSize(Lr())},M.center(),n.set(A,v)}let{g:T,S:C}=v,y=String(u)==="I"?Math.min(p,b*.175):p;f(T,m,x,g,y/C.x,b/C.y,Math.min(b,1),_,h(0,S,0))},group(u,m,x,g,p){let b=s;s=b.clone().multiply(new De().makeRotationY(g).setPosition(u,m,x)),p(),s=b},end(){let u=new mn;u.userData.pieces=o;for(let[m,x]of e){let g=x6(x.parts,x.vertices,x.indices,i),p=/glass/.test(m),b=m=="gold"||m=="bronze",_=/neon/.test(m),S=["#91999f","#c4c7c3"].includes(m),A=["#111519","#181d23","#242930"].includes(m),v=m.startsWith("neon#")?m.slice(4):p6[m]||m,T=new In({color:v,metalness:b?.68:p?.46:.04,roughness:p?.19:b?.29:.73,emissive:_?v:0,emissiveIntensity:_?.52:0});S&&(T.metalness=.64,T.roughness=.295),A&&(T.roughness=.19,T.metalness=.085),m==="#33424c"&&(T.roughness=.105,T.metalness=.53),T.name=String(m).replace("#","Finish_");let C=new At(g,T);C.name=T.name,C.castShadow=!0,C.receiveShadow=!0,u.add(C)}return u}}}var Qs={1:{w:13.4,d:35,h:14.15,focus:[0,8.4,18.96],year:1935,architect:"Henry Hohauser",source:"https://mdpl.org/building/colony-hotel/",detail:"Read the sign in two directions. The vertical COLONY meets the horizontal HOTEL above a pair of round entrance lamps."},2:{w:29.6,d:36,h:22.45,focus:[0,13.8,19.6],year:1939,architect:"Anton Skislewicz",source:"https://mdpl.org/building/breakwater-hotel/",detail:"Move off center to see how the two faces of the tall sign point toward people approaching from either end of Ocean Drive."},3:{w:19.8,d:35,h:14.1,focus:[0,4.61,18.93],year:1941,architect:"Kiehnel & Elliott",source:"https://digitalcollections.library.miami.edu/digital/collection/asm0299/id/814/",detail:"Follow the three fluted piers up past the window shades to their rounded caps above the roofline."},4:{w:21,d:35,h:14.9,focus:[0,4.48,19.25],year:1941,architect:"Albert Anis",source:"https://www.afishcalledavalon.com/about/",detail:"Look above the long bands of windows for the little squares high on the parapet and the taller corner tower."},5:{w:34,d:40,h:21,focus:[9.4,3.89,21.51],year:1938,architect:"Albert Anis",source:"https://digitalcollections.library.miami.edu/digital/collection/asm0299/id/711",detail:"Compare the narrow, stepped Ocean Drive facade with the long window shades facing the pool deck."},6:{w:28.4,d:35,h:12.5,focus:[0,4.2,18.87],year:1939,architect:"Henry Hohauser",source:"https://www.cardozohotel.com/south_beach_rooms/faqs/",detail:"Follow the curve of the windows around 13th Street, then look for the narrow fins framing the entrance."}},st=Math.PI,xt="#eee9d9",sn="#d3c5ac",oi="#141f30",Ue="#c4c7c3",jt="#f5f2e7",sf="#c7b48d",w0="#354940",zi="neon#32cdff",rf="neon#93cfff",Sd="neon#2752ff",af="neon#ffaf4b",vs="neon#ff498a",Nr="neon#27ffb6",mi="neon#ffe5b6",A0=["glass","darkglass","darkglass","glass","warmglass","lightglass","glass"],ze=(i,e)=>{for(let t=0;t<i;t++)e(t)},Bt=i=>{i(-1),i(1)},wd=(i,e)=>A0[Math.abs(Math.round(i*17+e*71))%A0.length],T0={A:"0,0 .04,.78 .13,.93 .29,1 .71,1 .87,.93 .96,.78 1,0|.03,.37 .97,.37",B:"0,0 0,1 .64,1 .81,.97 .94,.87 .94,.66 .77,.55 .56,.53 0,.53|.56,.53 .8,.49 .98,.36 .98,.18 .88,.06 .7,0 0,0",C:"1,.88 .84,.97 .62,1 .4,1 .19,.94 .06,.82 0,.62 0,.36 .06,.18 .21,.06 .4,0 .63,0 .83,.03 1,.12",D:"0,0 0,1 .48,1 .71,.96 .92,.8 1,.57 1,.39 .93,.19 .73,.05 .5,0 0,0",E:"1,1 0,1 0,0 1,0|0,.51 .84,.51",H:"0,0 0,1|1,0 1,1|0,.51 1,.51",K:"0,0 0,1|0,.43 1,1|.37,.64 1,0",L:"0,1 0,0 1,0",N:"0,0 0,1 1,0 1,1",O:Array.from({length:25},(i,e)=>[.5+.5*Math.cos(e*st/12),.5+.5*Math.sin(e*st/12)].join(",")).join(" "),R:"0,0 0,1 .61,1 .83,.97 .98,.84 .98,.7 .9,.59 .73,.51 .52,.5 0,.5|.44,.5 1,0",T:"0,1 1,1|.5,1 .5,0",V:"0,1 .5,0 1,1",W:"0,1 .23,0 .5,.79 .77,0 1,1",Y:"0,1 .5,.51 1,1|.5,.51 .5,0",Z:"0,1 1,1 0,0 1,0"};function bd(i,e,t,n,s,o,r,a,c){for(let l of e.split("|")){let h;for(let f of l.split(" ")){let[d,u]=f.split(",").map(Number),m=[t+(d-.5)*o,n+(u-.5)*r,s];if(h){let x=m[0]-h[0],g=m[1]-h[1],p=Math.hypot(x,g);if(p>1e-5){let b=a*.28/p;i.beam([h[0]-b*x,h[1]-b*g,s],[m[0]+b*x,m[1]+b*g,s],a,a,c)}}h=m}}}function lf(i,e,t,n,s,o,r,a,c=.055){let l=c*r*1.19;bd(i,T0[e],t,n,s,o,r,l*2.15,oi),bd(i,T0[e],t,n,s+l*1.1,o,r,l,a)}function Or(i,e,t,n,s,o,r,a,c=.053,l=.69){let h=o/e.length;ze(e.length,f=>{e[f]!==" "&&lf(i,e[f],t+(f-(e.length-1)/2)*h,n,s,h*l,r,a,c)})}function ht(i,e,t,n,s,o,r=3,a=2,c=Ue,l=null){let h=i.box;h(e,t,n+.024,s+.11,o+.12,.087,oi),h(e,t,n+.075,s,o,.04,l||wd(e,t)),ze(r+1,f=>h(e+s*(f/r-.5),t,n+.127,f===0||f===r?.074:.038,o+.07,.075,c)),ze(a+1,f=>h(e,t+o*(f/a-.5),n+.123,s+.045,f===0||f===a?.062:.036,.052,c)),h(e,t-o/2-.058,n+.114,s+.2,.082,.323,c),r>1&&a<3&&h(e,t+o*.31,n+.126,s,.032,.064,c)}function jo(i,e,t,n=2.54,s=.26,o=3.1){let r=i.box;r(e,s*.5,t+.43,n+1.95,s,.98,sn),r(e,s*.25,t+1.12,n+2.32,s/2,.42,xt),ht(i,e,(o+s)/2,t+.05,n,o-s,2,1,Ue,"warmglass"),r(e,s+.16,t+.28,n,.27,.042,Ue),Bt(a=>{let c=e+a*.138;r(c,s+1.22,t+.34,.029,.62,.043,"bronze");for(let l of[.96,1.48])r(c,s+l,t+.301,.024,.032,.116,"gold")})}function Vr(i,e,t,n,s,o,r,a=xt){i.box(e,t,n+.038,s,o,.09,"#465060"),ze(r,c=>i.box(e,t-o*.5+o/r*(c+.5),n+.112,s+.04,o/r*.4,.18,a,0,0,-.12))}function of(i,e,t,n,s,o=.94,r=Ue){ze(3,c=>i.box(e,t+o*(.15+.41*c),n,s,.038,.041,r));let a=Math.ceil(s/1.32);ze(a+1,c=>i.box(e+s*(c/a-.5),t+o*.5,n,.042,o,.047,r))}function Gr(i,e,t,n){i.cyl(e,t+.256,n,.349,.24,.52,"#945f48",14),i.cyl(e,t+.515,n,.38,.38,.072,sn,16),ze(12,s=>{let o=s*2.4;i.beam([e,t+.51,n],[e+.35*Math.cos(o),t+.82+s%4*.113,n+.35*Math.sin(o)],.126,.062,s%2?w0:"#507356")})}function cf(i,e,t,n,s,o=2.15){let r=i.box,a=.76,c=Math.ceil(n/2.16);r(e,.055,t+o*.5,n,.11,o+.732,sn),r(e,3.14,t+o*.5,n,.082,Math.hypot(a,o),s,0,0,Math.atan2(a,o)),r(e,2.65,t+o,n,.22,.078,s),r(e,2.56,t+o+.05,n,.026,.032,sn),ze(c+1,l=>{let h=e+n*(l/c-.5);i.beam([h,3.47,t],[h,2.7,t+o],.036,.051,"bronze"),i.beam([h,2.36,t],[h,2.7,t+o],.031,.05,"bronze")}),ze(c,l=>{let h=e+n*((l+.5)/c-.5);i.cyl(h,.133,t+1.58,.226,.239,.069,oi,10),i.cyl(h,2.927,t+1.15,.097,.081,.086,mi,10),i.cyl(h,.52,t+1.58,.042,.051,.76,oi,10),i.cyl(h,.9,t+1.58,.448,.448,.065,xt,24),i.cyl(h,.969,t+1.58,.052,.081,.14,mi,10),Bt(f=>{let d=h+.56*f;r(d,.564,t+1.58,.392,.062,.456,"bronze"),r(d+.21*f,.845,t+1.58,.039,.46,.45,w0),Bt(u=>Bt(m=>r(d+.163*m,.338,t+1.58+.192*u,.033,.477,.048,oi)))})})}function v6(i,e,t,n,s,o){let r=i.box;r(e,o+.044,t,n-.12,.086,s-.12,"roof"),Bt(a=>{r(e,o+.25,t+a*(s/2-.088),n,.5,.163,xt),r(e+a*(n/2-.11),o+.247,t,.17,.493,s-.38,xt),r(e+a*(n/2-.11),o+.512,t,.23,.054,s,sn)}),r(e,o+1.09,t-s*.21,4.28,2.09,3.65,xt),r(e,o+2.18,t-s*.21,4.6,.172,3.98,sn),Vr(i,e,o+1.21,t-s*.21+1.83,1.74,.84,6,Ue),ze(3,a=>{let c=e+(a-1)*2.31,l=t+s*.116;r(c,o+.552,l,1.87,.903,1.65,"#949da2"),Vr(i,c,o+.61,l+.825,1.54,.63,5,Ue),i.cyl(c,o+1.035,l,.541,.541,.118,oi,20),r(c,o+.395,l-1.06,.46,.585,1.03,Ue),i.cyl(c,o+1.118,l,.116,.128,.085,Ue,14);for(let f=-4;f<=4;f++)r(c+.116*f,o+1.112,l,.022,.024,2*Math.sqrt(.294-.01346*f*f),Ue);r(c,o+.126,l,1.99,.13,1.822,"#686364");let h=s*.326-2.078;r(c,o+.216,l-1.526-h*.5,.098,.117,h,Ue),a===0&&(i.cyl(c-.216,o+1.049,t-s*.186,.112,.112,2.012,Ue,10),i.cyl(c-.216,o+2.057,t-s*.186,.203,.211,.095,"#686364",10))})}function El(i,e,t,n,s,o,r=3.65,a=!1,c=0){let l=i.box,h=Math.floor((n-1)/r);l(e,.48,t,n,.88,.055,sn);for(let f of o)ze(h,d=>{let u=e+n*((d+.5)/h-.5);c&&u*c>n/2-3.73||(ht(i,u,f,t,1.48,1.48,2,2),n>=12&&(d+Math.floor(f))%3===1&&(l(u,f-1.107,t+.16,.861,.432,.448,"#909ea0"),ze(4,m=>l(u,f-1.225+m*.083,t+.381,.71,.031,.051,oi)),Bt(m=>l(u+.328*m,f-1.378,t+.144,.053,.116,.383,Ue))))}),a&&l(e,f+.94,t+.26,n,.121,.71,xt);if(l(e+n/2-.63,s*.492,t+.158,.084,s*.976,.085,Ue),ze(Math.floor(s/2.1),f=>l(e+n/2-.63,1.101+2.1*f,t+.099,.137,.076,.227,"#697176")),n>12){ze(h-1,f=>{let d=e+n*((f+1)/h-.5);l(d,s*.641,t+.008,.031,s*.696,.027,sn)}),l(e+n/2-2,2.33,t+.226,1.655,.088,.543,Ue),l(e+n/2-2,2.272,t+.416,.43,.036,.078,mi),l(e+n/2-2.482,1.078,t+.161,.043,.216,.092,"bronze");for(let f of[4.2,5.11])l(e+n/2-f,.934,t+.161,.644,.952,.321,"#697176")}ze(3,f=>Vr(i,e-n/2+1.41+f*1.91,2.59,t,1.23,.65,5,sn)),l(e+n/2-2,1.1,t+.046,1.38,2.19,.129,"#697176")}function kr(i,e,t,n,s,o,r=[6.6,9.77],a=!1,c=!1,l=!1){i.box(e,o*.5,t,n,o,s,xt),v6(i,e,t,n,s,o),Bt(h=>i.group(e+h*n*.5,0,t,h*st/2,()=>El(i,0,0,s,o,r,3.65,a,l?-h:0))),c||i.group(e,0,t-s/2,st,()=>El(i,0,0,n,o,r,3.21))}function js(i,e,t,n,s,o,r,a){i.box(e,t,n,s,.145,o,r),i.box(e,t+.029,n+o*.5-.058,s+.008,.069,.126,r),a&&i.box(e,t-.079,n+o*.5-.055,s-.175,.024,.039,a)}function pi(i,e,t,n,s,o,r,a,c,l=[-1,1]){let h=new Qn,f=s*.5,[d,u]=[l.includes(-1)?a:0,l.includes(1)?a:0];h.moveTo(-f,r),h.lineTo(-f,d),d&&h.absarc(-f+d,d,d,st,1.5*st,!1),h.lineTo(f-u,0),u&&h.absarc(f-u,u,u,1.5*st,2*st,!1),h.lineTo(f,r),h.closePath();let m=new Ri(h,{curveSegments:12,depth:o,bevelEnabled:!1});m.rotateX(-st/2),m.translate(e,t-o*.5,n),i.mesh(m,c),m.dispose()}function Ad(i,e,t,n,s,o,r,a,c,l,h=Ue){let f=st/(2*a);ze(a,d=>{let u=e*(d+.5)*f;i.group(t,n,s,u,()=>{let m=o+.061,x=2*Math.tan(f/2)*m;i.box(0,0,m,x+.012,r,.092,l),ze(c+1,g=>i.box(0,r*(g/c-.5),m+.068,x+.03,.04,.059,h)),i.box(e*x*.5,0,m+.067,.05,r+.036,.061,h)})})}function Td(i,e,t,n,s,o,r,a=24){ze(a,c=>{let l=2*st*c/a;i.box(e+s*Math.cos(l),t+s*Math.sin(l),n,o,s*2*Math.tan(st/a)*1.04,o,r,0,l)})}function _6(i){let e=i.box,t=17.5,n="#ecf1eb",s="#182d5d",o="#c1d0e1";kr(i,0,0,13.4,35,11.83,[6.64,9.79]),e(0,12.32,t-.76,13.39,1.24,1.53,n),e(0,12.99,t-.658,4.05,.24,1.33,o),e(0,12.809,t+.096,13.43,.168,.19,s),e(0,.465,t+.016,13.4,.93,.082,s);for(let r of[6.62,9.78])Bt(a=>{let c=r>7&&a===1?"warmglass":r>7?"lightglass":"darkglass";ht(i,a*4.658,r,t,3.011,1.613,4,1,Ue,c),ht(i,a*1.384,r,t,1.032,1.58,2,1,Ue,"glass");for(let l of[3.262,4.671,6.02])e(a*l,r,t+.176,.076,1.63,.114,o),e(a*(l+.038),r,t+.195,.018,1.43,.119,xt);e(a*4.659,r-.882,t+.109,3.194,.091,.307,s),i.group(a*6.7,0,t-.461,a*st/2,()=>ht(i,0,r,0,.77,1.52,1,1,Ue,c))}),pi(i,0,r+.979,t+.723,14.27,.151,1.79,.36,o),pi(i,0,r+.986,t+.741,14.301,.065,1.81,.39,s),Bt(a=>e(3.5*a,r+1.082,t+.501,5.88,.026,.045,Sd));for(let[r,a,c]of[[5.19,.71,5],[8.07,.78,6],[11.68,1.28,9]])Bt(l=>Vr(i,1.446*l,r,t,1.11,a,c,o));ze(25,r=>e((r-12)*.157,12.831,t+.194,.074,.623,.126,s)),Bt(r=>{let a=4.224*r;for(let l of[12.39,12.623])e(a,l,t+.233,4.18,.019,.032,rf);ze(8,l=>{let h=a-2.056+l*.514;i.beam([h,12.504+(l%2?-.094:.094),t+.241],[h+.51,12.504+(l%2?.094:-.094),t+.241],.029,.031,zi)}),ht(i,r*4.69,2.539,t,3.1,2.978,4,2,Ue,"warmglass"),e(r*4.69,2.758,t+.17,3.23,.157,.078,xt),ze(5,l=>e(r*4.69,3.093+l*.258,t+.331,3.23,.049,.317,Ue)),e(r*4.69,2.746,t+.696,4.24,.11,1.43,s),ze(4,l=>e(r*4.69,2.711,t+.263+l*.314,4.265,.029,.041,Ue)),e(r*6.426,1.845,t+.104,.36,1.716,.179,n),ze(3,l=>i.text("736"[l],r*6.426,2.179-l*.277,t+.209,.155,.207,oi));let c=r*2.426;i.cyl(c,2.277,t+.235,.249,.255,.14,oi,32,st/2),Td(i,c,2.277,t+.28,.261,.06,mi),i.cyl(c,2.277,t+.315,.121,.121,.031,Ue,24,st/2),ze(3,l=>e(c,2.197+l*.087,t+.347,.14,.024,.05,"bronze")),e(r*2.005,.7,t+1.021,.048,1.059,.048,Ue),e(r*2.005,.68,t+.449,.048,1.347,.048,Ue),i.beam([r*2.005,1.349,t+.408],[r*2.005,1.21,t+1.071],.05,.047,Ue)}),jo(i,0,t,2.076,.39,2.82),Bt(r=>ht(i,r*1.549,1.648,t,.883,2.317,1,1,Ue,"glass")),ht(i,0,3.019,t,3.93,.68,5,1,Ue,"warmglass"),e(0,2.806,t+.482,4.105,.135,.945,o),e(0,9.088,t+.237,1.265,9.846,.684,s),e(0,9.19,t+.971,1.104,9.855,.826,o),e(0,9.21,t+1.393,1.046,9.873,.055,s),e(0,9.189,t+1.442,.953,9.841,.052,o),e(0,4.118,t+.633,5.65,1.203,1.544,s),e(0,4.109,t+1.431,5.564,1.138,.068,o),ze(6,r=>{let a=13.526-r*1.411;lf(i,"COLONY"[r],0,a,t+1.553,.587,.901,rf,.06),Bt(c=>i.group(c*.591,a,t+.803,c*st/2,()=>lf(i,"COLONY"[r],0,0,.052,.534,.818,zi,.049)))}),Or(i,"HOTEL",0,4.116,t+1.527,5.292,.851,rf,.064,.622),Bt(r=>{e(.509*r,9.423,t+1.49,.033,9.358,.051,Sd),e(.672*r,9.423,t+.521,.04,9.274,.054,zi),e(r*1.919,3.624,t+.079,.134,.274,.594,"bronze"),ze(6,a=>{e(.626*r,5.755+a*1.377,t+.185,.124,.066,.81,Ue),e(2.24*r-a*.213*r,3.488,t+1.208,.112,.025,.113,mi)})})}function y6(i){let e=i.box,t=18,n="#133570",s="#f0e9d4",o="#edca82";kr(i,0,12.6,29.6,10.8,12.57,[6.698,9.852],!1,!0,!0),Bt(r=>kr(i,r*10.35,-5.405,8.89,25.19,12.554,[6.698,9.852])),i.group(0,0,7.2,st,()=>El(i,0,0,11.75,12.54,[6.698,9.852])),of(i,0,13.059,t-.165,29.44,.813,Ue),Bt(r=>{for(let c of[6.697,9.852]){let l=10.12*r;e(l,c,t+.082,9.277,2.234,.164,n);for(let h of[7.822,12.345])ht(i,h*r,c,t+.179,4.117,1.852,5,3,Ue,c>7&&h<11?"warmglass":"darkglass");e(l,c-1.111,t+.201,9.34,.093,.39,n),i.group(r*14.806,0,t-1.415,r*st/2,()=>{e(0,c,.176,2.84,2.226,.181,n),ht(i,0,c,.29,2.539,1.82,3,3,Ue,"darkglass")}),js(i,l,c+1.141,t+.41,9.872,.842,n,af),e(l,c-1.976,t+.267,9.126,.043,.069,af),ht(i,3.847*r,c,t+.074,2.156,1.94,3,4,Ue,"glass")}e(r*10.109,11.983,t+.064,9.554,.428,.21,n),e(r*5.262,9.291,t+.283,.706,10.064,.54,o),e(r*2.828,9.894,t+.416,.88,11.36,.744,s);for(let[c,l,h]of[[5.1,1.059,4],[8.263,1.09,4],[12.171,2.595,9]])Vr(i,4.126*r,c,t+.288,2.116,l,h,o);e(r*3.702,13.07,t-1.393,3.112,2.018,3.539,n),js(i,3.659*r,14.401,t-.64,4.515,4.33,s,zi),e(5.483*r,13.768,t+.496,.084,1.267,.074,Ue);let a=8.618*r;ht(i,a,2.335,t,11.288,3.42,10,2,Ue,"warmglass"),e(a,.347,t+.68,11.801,.664,1.442,sn),e(a,.724,t+1.387,11.919,.136,.32,n),e(a,.822,t+1.476,11.847,.057,.077,zi),ze(4,c=>e((2.98+c*3.764)*r,2.248,t+.368,.233,3.4,.489,s)),e(a,.082,t+1.326,11.698,.164,2.846,sn),cf(i,a,t+.405,11.603,"#466196",2.134),Gr(i,2.63*r,.733,t+1.027)}),jo(i,0,t,3.137,.636,3.448),js(i,0,3.88,t+.607,30.025,1.68,s,mi),ze(3,r=>e(0,3.836-r*.081,t+1.453,30.046,.047,.086,Ue)),e(0,11.683,t-.857,4.812,14.929,3.791,s),e(0,18.157,t-.532,3.605,3.243,2.89,s),ht(i,0,6.213,t+1.05,1.455,2.635,2,4,Ue,"darkglass"),ht(i,0,9.374,t+1.05,1.439,2.683,2,4,Ue,"darkglass"),e(0,4.534,t+.946,7.036,.978,1.599,n),Or(i,"BREAKWATER",0,4.535,t+1.809,6.635,.707,zi,.079,.673),e(0,15.945,t+1.45,.239,13.005,2.063,s),Bt(r=>{for(let a=0;a<3;a++){let c=14.655-a*.74;e(r*(1.79+a*.194),4.205+c/2,t+1.141,.151,c,.867,s),e(r*(1.79+a*.194),4.23+c/2,t+1.58,.029,c,.03,Ue)}e(1.62*r,11.94,t+1.483,.047,14.569,.089,zi),i.group(r*.869,15.929,t+1.873,r*.498,()=>{e(0,0,-.067,1.595,12.563,.287,n),e(0,0,.094,1.523,12.434,.068,"#174890"),ze(10,a=>lf(i,"BREAKWATER"[a],0,5.524-1.228*a,.201,.627,.79,zi,.077)),Bt(a=>e(.756*a,0,.155,.029,12.308,.056,Sd))})})}Qs[1].wash=[[-4.66,4.76,18.81,2318335,26],[4.66,4.76,18.81,2318335,26],[-3.92,11.17,19.42,2775807,37],[3.92,11.17,19.42,2775807,37],[0,7.4,20.22,3628031,21],[0,2.73,19.27,16764820,18]];Qs[2].wash=[[-9.77,5.07,19.37,16743716,62],[9.77,5.07,19.37,16743716,62],[-10.48,8.35,19.42,16747057,41],[10.48,8.35,19.42,16747057,41],[0,8.68,21.56,5012991,85],[0,15.23,22.44,3244031,70]];Qs[3].wash=[[-3.93,5.05,18.98,786353,39],[0,5.46,19.14,720832,32],[3.93,5.05,18.98,786353,39],[-5.4,10.81,19.46,2291643,58],[5.4,10.81,19.46,2291643,58],[0,3.33,19.96,16734600,32]];Qs[4].wash=[[-7.7,6.16,19.31,16758351,53],[-1.1,5.07,19.06,1833362,39],[4.6,5.07,19.08,1310617,39],[-1.51,8.33,19.2,2293675,43],[6.2,8.36,19.25,1245074,51],[2.1,11.56,19.5,2752422,69]];Qs[5].wash=[[9.4,4.56,22.45,16737946,71],[10.1,12.35,22.55,6732543,91],[-1.3,5.1,14.22,16731027,90],[-1.6,12.1,5.6,5541887,110],[-9.5,4.13,17.76,16730258,48],[-8.12,6,-4.7,16732311,105]];Qs[6].wash=[[-5.84,6.13,18.88,16725347,29],[5.84,6.13,18.88,16725347,29],[-2.51,9.68,18.98,16725590,39],[2.51,9.68,18.98,16725590,39],[-15.92,6.54,9.9,16728436,53],[0,3.08,19.95,16759919,37]];function C0(i,e){switch(i){case 1:return _6(e);case 2:return y6(e);case 3:return M6(e);case 4:return S6(e);case 5:return b6(e);case 6:return A6(e)}}function M6(i){let e=i.box,t=17.5,n=19.8,s="#efe8d6",o="#f4eee0",r="#90b4aa",a="#b95a2f";kr(i,0,-2.822,n,29.356,11.67),pi(i,0,6.074,t,n,12.148,5.644,1.1,s),pi(i,0,12.176,t+.05,n+.08,.111,5.705,1.124,o),e(0,8.797,t-.622,9.771,9.748,2.42,o),e(0,13.722,t-.631,9.779,.128,2.495,Ue);for(let l of[6.377,9.292])Bt(h=>{for(let f of[1.927,5.828]){let d=h*f,u=f<3?.616:0;ht(i,d,l,t+u,1.72,1.567,2,4,Ue,l>7&&f<3?"warmglass":"darkglass"),e(d,l,t+u+.158,.138,1.649,.112,o),f<3&&(i.cyl(d,l+.941,t+.673,1.028,1.028,.111,o,32),i.cyl(d,l+.873,t+.676,.975,.975,.038,Nr,32))}Ad(i,h,h*8.803,l,t-1.1,1.104,1.57,4,4,l>7?"glass":"darkglass"),i.group(h*9.9,0,t-1.71,h*st/2,()=>ht(i,0,l,0,1.204,1.575,2,4)),pi(i,6.977*h,l+.96,t+.687,7.188,.144,3.639,.991,o,h===1?[1]:[-1]),e(6.936*h,l+.875,t+.547,4.467,.028,.041,Nr)});for(let l=-1;l<=1;l++){let h=l*3.88;e(h,8.894,t+.431,1.816,9.697,.979,s),e(h,8.912,t+.918,1.011,9.791,.11,r),ze(9,f=>e(h+.092*(f-4),8.918,t+1.012,.042,9.653,.125,o)),i.cyl(h,13.317,t+.932,.814,.822,.179,o,36),i.cyl(h,13.193,t+.937,.761,.761,.073,Nr,36),e(h,13.861,t+.541,.791,.463,1.03,s),e(h,13.919,t+.542,.247,.371,1.166,o),l!==0&&ze(4,f=>e(h-.573+f*.382,4.622,t+1.126,.081,.397,.101,Nr))}Bt(l=>{for(let h of[1.94,5.83]){let f=h<3?.601:.021;ze(4,d=>e(l*h+(d-1.5)*.209,11.044,t+f,.155,.134,.151,r,0,st/4)),h<3&&(e(l*h,12.533,t+.612,.974,1.315,.131,r),ze(3,d=>e(l*h+(d-1)*.286,12.558,t+.726,.114,1.123,.117,o)))}e(5.6*l,.119,t+1.18,8.459,.238,2.65,sn),ht(i,5.51*l,2.111,t,6.484,3.237,5,2,Ue,"warmglass"),cf(i,5.613*l,t+.325,8.662,a,2.311);for(let h of[1.621,4.156,7.11,9.395])Gr(i,h*l,.226,t+2.434)}),jo(i,0,t,2.28,.279,3.62),pi(i,0,4.049,t+1.29,20.014,.201,2.94,1.253,s),e(0,4.077,t+1.316,17.845,.048,.069,"bronze"),e(0,4.591,t+1.286,5.183,.681,.067,oi),bd(i,"0,.78 .06,.96 .24,1 .51,.91 .76,.93 .95,1|.42,.93 .16,.13 .08,.08|.25,.04 .47,.61 .6,.98 .63,.9 .52,.56 .42,.33 .55,.49 .63,.47 .65,.35 .55,.11 .59,.04 .78,.2 .94,.42 .93,.53 .84,.52 .72,.34 .713,.16 .77,.063 .88,.047 1,.138",-1.754,4.604,t+1.375,1.118,.495,.052,vs),Or(i,"CARLYLE",.692,4.584,t+1.399,3.581,.441,vs,.092,.714),ze(3,l=>e(-1.435+l*1.451,4.241,t+1.194,.024,.393,.04,Ue))}function S6(i){let e=i.box,t=17.5,n="#379f8f",s="#f9da93",o="#53645c";kr(i,0,0,21,35,11.921,[6.46,9.644],!0),e(0,12.579,t-.72,21.009,1.18,1.464,jt),e(.16,13.375,t-.754,1.506,.442,1.5,jt),e(-7.769,9.04,t-.533,4.832,10.356,4.221,s),e(-7.769,2.035,t+.081,4.832,4.037,.209,jt),e(-7.751,14.309,t-.551,5.247,.176,4.65,xt),e(-7.75,13.817,t+1.602,4.882,.118,.298,n),e(-7.719,14.598,t-.382,4.469,.558,3.888,s),e(-7.725,14.833,t-.421,4.647,.133,4.152,xt);for(let r of[6.47,9.623]){ht(i,-9.398,r,t+1.589,1.72,1.588,2,3,Ue,"glass"),i.group(-10.248,r,t+.594,-st/2,()=>ht(i,0,0,0,1.909,1.577,2,3)),e(-9.452,r-.896,t+1.599,2.088,.132,.387,n);for(let a=0;a<5;a++){let c=-4.04+a*3.33;ht(i,c,r,t,1.775,1.565,2,2,Ue,[1,3,4].includes(a)&&r<8?"warmglass":wd(c,r)),e(c,r,t+.167,.128,1.622,.079,xt),Bt(l=>e(c+l*1.142,r,t+.042,.331,1.615,.14,"#d7e1d9"))}e(2.431,r-.876,t+.13,15.695,.09,.315,n),e(2.424,r+.999,t+.337,15.777,.138,.952,n),e(2.418,r+1.098,t+.698,15.476,.042,.051,Nr),e(-9.454,r+1.018,t+1.147,2.56,.127,2.334,n),e(-9.456,r+1.117,t+1.981,2.399,.023,.046,af)}for(let r=0;r<4;r++){let a=-3.546+r*3.363;e(a,12.583,t+.123,.957,.951,.296,s),Vr(i,a,12.581,t+.228,.576,.618,7,n),ze(5,c=>e(a-.378+.179*c,11.151,t+.049,.119,.064,.062,o))}ht(i,7.914,2.108,t,2.405,2.106,2,2,Ue,"warmglass"),js(i,7.906,3.676,t+.476,3.357,1.081,jt,mi),jo(i,1.321,t,1.939,.274,3.436),i.text("700",.016,1.772,t+.452,.428,.235,"bronze");for(let r of[-8.769,-5.941,-3.192,-1.033,3.827])ht(i,r,1.934,t+.23,r===-1.033?1.662:2.131,2.628,2,1,Ue,"warmglass");e(-2.657,3.917,t+.643,15.885,.163,2.154,xt),e(-2.659,4.022,t+1.729,15.896,.071,.047,n),e(-2.662,4.087,t+1.749,15.891,.027,.032,Nr);for(let r of[-9.992,-7.39,-4.562,-2.015,2.825,5.028])e(r,1.941,t+.653,.25,3.875,.366,jt),e(r,2.521,t+.876,.106,.23,.076,mi);e(-4.979,.22,t+.917,10.751,.442,2.19,sn),e(-5.146,1.159,t+2.121,10.263,.251,.227,jt),ze(17,r=>e(-10.174+r*.629,.74,t+2.109,.312,.652,.324,xt));for(let r of[-8.99,-6.15,-3.126])Gr(i,r,.463,t+1.676);for(let r of[3.27,6.48,9.35])Gr(i,r,0,t+.91);ze(6,r=>e(-2.453+r*.981,4.126,t+1.664,.068,.174,.11,n)),Or(i,"AVALON",0,4.482,t+1.695,5.891,.604,Nr,.078,.397),Vr(i,-9.397,8.084,t+1.557,1.733,1.091,6,xt),e(-9.489,11.457,t+1.598,2.181,1.482,.146,jt);for(let r of[5.031,8.128,11.332])e(-7.144,r,t+1.691,.497,.084,.271,af)}function b6(i){let e=i.box,t=i.cyl,n=9.46,s=15.078,o=20,r="#db8376",a="#a3b9bb",c=[5.655,8.845,12.035,15.225];kr(i,n,0,s,40,17.161,c,!0),kr(i,-7.567,-14.21,18.925,11.58,16.18,[5.626,8.718,11.81,14.902]),e(n,17.326,o-.554,s,.413,1.131,jt),e(n,17.676,o-.454,9.286,.825,1.04,jt),e(n,18.047,o-.308,4.04,.79,.918,jt),e(n,18.496,o-.337,1.36,.234,1.015,jt),e(n+4.612,18.94,-4.23,3.17,3.819,4.023,xt),e(n+4.612,20.919,-4.23,3.484,.163,4.276,sn);for(let f=-2;f<=2;f++)e(n+f*1.208,10.356,o+.05,.411,f===0?16.374:f%2===0?14.95:15.424,.26,sn),e(n+f*1.208,10.365,o+.128,.294,f===0?16.346:f%2===0?14.94:15.417,.334,jt);for(let f of c)for(let d=-1;d<=1;d++){let u=n+4.761*d;ht(i,u,f,o+.255,3.392,1.813,3,2,Ue,wd(u,f));for(let m of[-1,1])e(u+m*.56,f,o+.418,.126,1.813,.095,jt);js(i,u,f+1.097,o+.543,3.959,1.08,a),d===0&&f>6&&(e(u,f-1.541,o+.341,.49,.49,.133,sf,0,st/4),Bt(m=>e(u+1.142*m,f-1.54,o+.355,1.425,.469,.103,sn)))}ht(i,n,1.936,o,13.677,2.604,11,2,Ue,"warmglass"),jo(i,n,o+.297,2.517,.387,3.06),js(i,n,3.499,o+.647,15.643,2.016,jt,mi),Or(i,"CLEVELANDER",n,3.983,o+1.527,10.633,.653,rf,.049,.589),Bt(f=>{for(let d of[2.14,5.06,6.88])Gr(i,n+f*d,.13,o+.536);cf(i,n+f*4.582,o+.321,5.711,"#346873",1.934)}),i.group(1.912,0,0,-st/2,()=>{ht(i,5.997,1.815,0,27.32,2.662,22,2,Ue,"warmglass"),js(i,5.713,3.493,.721,28.541,2.014,jt,vs),Or(i,"CLEVELANDER",10.127,4.007,1.531,15.514,.735,vs,.074,.537),ze(7,f=>e(18.776-4.225*f,1.863,.829,.449,3.357,.513,xt))}),e(-7.588,.103,5.788,18.91,.206,28.449,sn),e(-7.619,.225,4.018,7.51,.225,13.252,xt),e(-7.621,.352,4.019,7.071,.076,12.818,"#216d8c");for(let f of[-1,1])e(-7.621+f*3.429,.393,4.029,.046,.045,12.688,zi);ze(6,f=>{let d=-5.26+f*4.31;for(let u of[-14.19,-1.489])e(u,.558,d,1.616,.13,.845,jt),e(u-.728,.858,d,.789,.146,.844,r,0,-.896),e(u,.315,d,1.33,.232,.515,a)}),ze(4,f=>{let d=-14.885+4.628*f;ht(i,d,2.03,-8.42,4.083,2.787,4,2,Ue,"warmglass");for(let u of[5.626,8.718,11.81,14.902])ht(i,d,u,-8.416,3.316,1.674,3,3,Ue),e(d,u+1.066,-7.972,4.673,.159,1.03,xt),e(d,u-1.146,-8.156,4.605,.099,.132,r)}),js(i,-7.49,3.974,-7.182,18.706,2.876,r,vs),i.text("South Beach",-7.467,4.564,-6.209,6.236,.725,vs),ze(6,f=>e(-10.481+f*1.168,4.241,-6.312,.048,.642,.053,oi));let l=-8.913,h=15.466;t(l,.678,h,2.644,2.644,1.035,a,48),t(l,1.224,h,2.955,2.955,.104,xt,48),ze(27,f=>{let d=f*2*st/27;i.group(l,0,h,d,()=>{ze(3,u=>e(0,.412+.287*u,2.632,.499,.215,.056,u%2?vs:"#eda29c"))})}),Bt(f=>{i.beam([l+f*.229,.846,h],[l+f*1.62,4.267,h],.491,.695,a),i.beam([l+f*.229,.846,h+.363],[l+f*1.62,4.267,h+.363],.06,.068,vs)}),t(l,4.259,h,3.968,3.222,.394,a,54),t(l,4.462,h,3.969,3.969,.159,zi,54),t(l,4.688,h,3.777,3.976,.299,"#377591",54),ze(12,f=>{let d=st*f/6;t(l+2.607*Math.cos(d),4.043,h+2.607*Math.sin(d),.089,.103,.058,mi,8)});for(let f of[-14.996,-3.541,-.267])Gr(i,f,.21,18.487);for(let f of[-12.76,-2.373])for(let d of[-3.15,3.15,8.97])t(f,1.588,d,.041,.054,2.811,Ue,10),t(f,3.03,d,.134,1.79,.573,"#216d8c",10),t(f,2.702,d,1.793,1.79,.099,"#346873",10),t(f,3.359,d,.066,.086,.12,Ue,10),ze(10,u=>i.beam([f,3.294,d],[f+1.789*Math.sin(st*u/5),2.766,d+1.789*Math.cos(st*u/5)],.026,.023,Ue));of(i,-13.399,.178,19.917,7.12,1.01),of(i,-.437,.178,19.917,4.46,1.01),i.group(-16.953,0,4.281,-st/2,()=>of(i,0,.176,0,26.969,1.034))}function A6(i){let e=i.box,t=17.5,n=3.225,s="#bc937b",o="#c3bba8",r="neon#ff3655",a=[6.323,9.676];e(0,5.764,-5.524,28.4,11.528,23.952,xt),e(0,11.528,-5.521,28.01,.096,23.941,"roof"),Bt(l=>e(l*14.081,11.81,-5.524,.225,.656,23.962,jt)),e(0,11.793,-17.379,28.372,.659,.245,jt);for(let l=-2;l<=2;l++){let h=l*2.87;e(h,11.872,-5.41,2.149,.602,1.98,Ue),i.cyl(h,12.211,-5.41,.76,.76,.092,oi,18),ze(8,f=>e(h,12.259,-5.41,1.557,.024,.019,Ue,f*st/8))}e(0,11.112,-10.49,4.316,2.48,3.683,xt),e(0,12.428,-10.5,4.41,.141,3.802,sn),i.group(0,0,-17.5,st,()=>El(i,0,0,28.4,10.551,a,3.12,!0)),pi(i,0,6.028,t,28.4,12.056,11.068,n,xt,[-1]),pi(i,0,12.109,t+.035,28.477,.129,11.101,n+.038,jt,[-1]),pi(i,0,3.701,t+1.16,30.661,.264,12.303,n+1.162,jt,[-1]),pi(i,0,3.796,t+1.194,30.72,.062,12.312,n+1.193,Ue,[-1]);let c=-14.201+n;for(let l of a){Ad(i,-1,c,l,t-n,n,1.963,9,4,"warmglass",Ue),pi(i,0,l+1.084,t+.439,29.281,.126,11.486,n+.441,xt,[-1]),pi(i,0,l-1.071,t+.176,28.753,.118,11.187,n+.175,jt,[-1]),e(-8.773,l,t+.039,.393,1.697,.154,oi),ht(i,-8.756,l,t+.102,.412,1.522,1,3,Ue,"warmglass");for(let h of[-4.611,-1.554,1.554,4.611,8.105,11.452])ht(i,h,l,t+.127,2.036,1.885,4,4,Ue,h<=1.556?"warmglass":"glass");ze(6,h=>e(c+.173*h,l+1.501,t+.115,.091,.051,.09,o))}for(let l of[-6.259,-3.101,0,3.101,6.259]){let h=Math.abs(l)===3.101?8.373:7.179,f=4.064+h/2;e(l,f,t+.243,.519,h,.559,xt),Bt(d=>e(l+d*.22,f,t+.521,.08,h-.211,.098,o)),e(l,f,t+.557,.056,h-.37,.055,r),ze(3,d=>e(l,f+h*.5-.451-d*.104,t+.553,.525,.054,.117,s)),e(l,4.621,t+.487,.133,.153,.222,vs)}for(let l of[-4.612,4.612]){i.cyl(l,11.438,t+.148,.629,.629,.163,s,32,st/2);for(let h of[.549,.441,.331])Td(i,l,11.438,t+.248,h,.037,sn);ze(6,h=>e(l,11.438,t+.267,.034,.665,.032,sf,0,st*h/6))}ze(3,l=>e((l-1)*.114,8.024,t+.322,.092,6.808,.021,s));for(let l of[-1.597,1.597])ze(7,h=>{ze(3,f=>e(l+(h-3)*.308,7.681+f*.312,t+.315,.271,.282,.095,(h+f)%4===0?sf:s))});i.group(-14.2,0,0,-st/2,()=>{e(-4.622,11.361,.012,22.104,1.686,.51,xt);for(let l of a){for(let h=0;h<9;h++){let f=12.807-h*3.391;ht(i,f,l,0,2.35,1.895,4,4,Ue,h<4?"warmglass":"glass")}e(-1.544,l+1.085,.186,30.138,.132,.5,xt),e(-1.531,l-1.072,.06,30.116,.101,.238,xt)}for(let l of[11.223,7.833,4.442])e(l,7.946,.296,.431,8.136,.564,xt),e(l,7.932,.608,.049,7.541,.064,r),ze(3,h=>e(l,11.548+h*.128,.583,.435,.058,.069,s));for(let l of[9.516,6.138])i.cyl(l,11.404,.302,.57,.57,.181,s,32,st/2),Td(i,l,11.404,.41,.516,.038,sf);for(let l=0;l<7;l++)ht(i,12.611-l*4.19,1.994,0,3.663,2.655,4,2,Ue,"warmglass");for(let l=0;l<5;l++)e(13.133-l*3.772,1.86,.941,.44,3.613,.422,s)}),i.group(14.2,0,-1.521,st/2,()=>El(i,0,0,31.917,10.57,a,3.242)),Ad(i,-1,c,1.934,t-n,n,2.88,8,2,"warmglass",Ue);for(let l=0;l<4;l++){let h=(l+.5)*st/8;e(c-Math.sin(h)*(n+.862),1.857,t-n+Math.cos(h)*(n+.862),.45,3.667,.424,s,-h)}ht(i,-6.764,1.943,t,8.216,2.831,8,2,Ue,"warmglass"),ht(i,7.613,1.943,t,9.877,2.831,9,2,Ue,"warmglass");for(let l of[-10.074,-6.145,-2.048,2.048,6.145,10.074,13.568])e(l,1.862,t+.892,.48,3.583,.451,s),e(l,.427,t+.883,.554,.824,.558,sn),e(l,3.212,t+1.144,.135,.238,.161,mi);jo(i,0,t,2.923,.251,3.531);for(let l of[-1,1]){e(l*6.535,.089,t+1.395,10.066,.178,2.779,o),cf(i,l*6.442,t+.825,9.875,"#cd6834",1.696),e(l*6.535,.457,t+2.689,10.066,.757,.277,xt);for(let h of[1.761,4.118,8.922,11.533])Gr(i,l*h,.172,t+2.034)}e(0,4.221,t+1.195,10.782,.731,.071,"#937963"),Or(i,"CARDOZO HOTEL",0,4.199,t+1.301,10.162,.537,mi,.073,.679)}var hf="https://www.miamibeachfl.gov/architecture/art-deco/",Cd="L. Murray Dixon",Ed={7:{w:27,d:32,h:35.75,focus:[0,9.93,17.54],year:1936,architect:Cd,source:hf,detail:"Three round windows punctuate the stone entrance. Above, the ribs between the windows carry the same three bays all the way up the tower."},8:{w:16.2,d:31,h:15.6,focus:[0,4.81,16.04],year:1937,architect:"Albert Anis",source:hf,detail:"Look up from the silver letters to the two banks of yellow fluting. They frame a shallow bay window with its own little sunshades."},9:{w:15.3,d:32,h:15.7,focus:[0,4.27,17.14],year:1940,architect:Cd,source:"https://homepages.bluffton.edu/~sullivanm/florida/miami/mcalpin/mcalpin.html",detail:"A slender turquoise fin rises above the roof terrace. Repeated coral bands and circular medallions balance it on either side."},10:{w:19.5,d:36,h:24.2,focus:[0,5.04,19.16],year:1937,architect:"Henry Hohauser",source:hf,detail:"Three octagonal windows sit in the blue band above the entrance. Follow the narrow blue channels up to the roofline."},11:{w:27.2,d:52,h:50.6,focus:[0,44.2,23.75],year:1947,architect:"B. Robert Swartburg",source:"https://mdpl.org/building/delano-hotel/",detail:"The tower turns on a diagonal, so its name faces both approaches along Collins Avenue. Curved fins rise above the twin signs."},12:{w:26,d:48,h:30.7,focus:[2.13,5.24,25.89],year:1940,architect:Cd,source:"https://mdpl.org/news/2020/09/new-renderings-of-the-raleigh-master-plan-proposal/",detail:"Continuous ribbons of windows wrap around the north corner. On the street side, smooth vertical piers interrupt the curve."},13:{w:29.1,d:55,h:44.9,focus:[0,5.32,30.16],year:1940,architect:"Roy F. France",source:hf,detail:"A red and ivory stripe between each pair of central windows leads up to the illuminated lantern. Look for the reliefs above the entry columns."}},ea=Math.PI,Yi=ea*.5,yt="#ede9dc",Ve="#f8f5eb",Rl="#41413e",Et="#c4c7c3",Fn="#242930",Xi="neon#fff2ce",Qo="neon#ffc17b",$o="neon#b7faff",Hr="neon#80ffcf",Il="neon#ffd4a0",rt=[-1,1],vt=(i,e)=>{for(let t=0;t<i;t++)e(t)},Dt=(i,e,t)=>vt(i,n=>t((n-(i-1)*.5)*e,n));function E0(i,e){let{w:t,d:n,h:s}=Ed[i],o=t*.5,r=n*.5,a=e.box,c=e.cyl,l=e.group,h=e.text,f=e.beam,d=3121+5483*i,u=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296;function m(w,R,P,O,k,X=n+O-r){a(w,P*.5,O-X*.5,R,P,X,k)}function x(w,R,P,O,k,X,K,D=.24,W="bronze"){let Z=[...w].map(de=>de==="I"?.13:de===" "?.42:/[MW]/.test(de)?1:/[LT]/.test(de)?.58:.72),j=k/(Z.reduce((de,Ae)=>de+Ae,0)+D*(Z.length-1)),te=R-k*.5;vt(w.length,de=>{let Ae=w[de],Y=Z[de]*j;Ae!==" "&&(h(Ae,te+Y*.5+.016,P-.023,O-.039,Y*1.04,X*1.035,W),h(Ae,te+Y*.5,P,O,Y,X,K)),te+=Y+D*j})}function g(w,R,P,O,k,X=24,K=.07){if(X===8){let D=new Mr(O,O,K,8,1,!1,ea/8);D.rotateX(Yi),D.translate(w,R,P),e.mesh(D,k)}else c(w,R,P,O,O,K,k,X,Yi)}function p(w,R,P,O,k=32,X=Ve,K="darkglass"){g(w,R,P+.035,O,X,k,.09),g(w,R,P+.085,O*.873,Et,k,.042),g(w,R,P+.118,O*.795,K,k,.036)}function b(w,R,P,O,k,X=2,K=3,D=yt,W=1,Z){let j=P+.031,te=Z??(u()<.19?"warmglass":u()<.14?"darkglass":"glass");if(a(w,R,j,O+.1,k+.11,.06,Rl),a(w,R,j+.035,O,k,.036,te),W)for(let de of rt)a(w+de*(O*.5+.011),R,j+.067,.067,k+.1,.126,D),a(w,R+de*(k*.5+.01),j+.068,O+.14,.065,de===1?.104:.165,D);for(let de=1;de<X;de++)a(w+O*(de/X-.5),R,j+.087,X<4?.079:.057,k,.071,D);for(let de=1;de<K;de++)a(w,R+k*(de/K-.5),j+.068,O,.024,.032,D)}function _(w,R,P,O,k,X=Et){b(w,R+k*.5,P,O,k,2,1,X,1,"darkglass"),a(w,R+k*.8,P+.144,O,.075,.084,X),a(w,R+.08,P+.145,O,.13,.08,X);for(let K of rt){a(w+K*.13,R+1.12,P+.26,.033,.59,.04,"gold");for(let D of[.856,1.38])a(w+K*.13,R+D,P+.2,.03,.033,.14,"gold")}}function S(w,R,P,O=4,k=yt,X=.295){vt(O,K=>{let D=(O-K)*X;a(w,.148*K+.074,R+D/2,P,.148,D,k),a(w,.148*K+.135,R+D+.004,P+.018,.021,.024,Et)});for(let K of rt){let D=w+K*(P/2-.19);for(let W of[.7,O-.4])c(D,.46+.148*(O-W),R+W*X,.021,.021,.92,Et,8);f([D,.92+.148*O,R],[D,.92,R+O*X],.045,.047,Et)}}function A(w,R,P,O,k=Fn){for(let K of[.15,.6,.91])a(w,R+K,P,O,.031,.031,k);let X=Math.ceil(O/1.4);vt(X+1,K=>a(w+O*(K/X-.5),R+.463,P,.045,.93,.045,k))}function v(w,R,P){a(w,R,P+.086,.17,.61,.16,"bronze"),a(w,R,P+.18,.148,.51,.084,Xi),a(w,R+.32,P+.11,.26,.064,.24,"bronze")}function T(w,R,P,O,k,X,K){a(w,R,P+k/2,O,.172,k,X),a(w,R+.07,P+k,O+.025,.067,.08,Ve),Dt(K,(O-.85)/K,D=>c(w+D,R-.095,P+k*.76,.069,.069,.035,Il,12))}function C(w,R,P,O,k,X,K=!1){let W=R-Math.sin(.23)*k;if(a(w,.5*(R+W),P+k*Math.cos(.23)*.5,O,.039,k,X,0,0,.23),a(w,W-.093,P+k*Math.cos(.23),O,.19,.042,X),K){let Z=Math.floor(O/.37);Dt(Z,O/Z,j=>{a(w+j,(R+W)*.5+.023,P+k*Math.cos(.23)*.5,O/Z*.47,.012,k,Ve,0,0,.23),a(w+j,W-.093,P+k*Math.cos(.23)+.023,O/Z*.47,.193,.008,Ve)})}for(let Z of rt){let j=w+Z*(O/2-.075);f([j,R-1.44,P],[j,W-.05,P+k*Math.cos(.23)],.032,.032,Et)}}function y(w,R,P,O){c(w,R+.382,P,.051,.068,.764,Fn,9),c(w,R+.76,P,.463,.463,.052,yt,18),c(w,R+.043,P,.294,.303,.079,Fn,16),O&&(c(w,R+1.26,P,.021,.024,2.52,Et,10),c(w,R+2.41,P,.06,1.38,.392,O,10),c(w,R+2.206,P,1.38,1.38,.06,O,10),c(w,R+2.642,P,.038,.038,.1,"bronze",8)),c(w+.21,R+.834,P,.062,.06,.12,Il,10);for(let k of rt){let X=w+k*.717;a(X,R+.45,P,.47,.066,.438,"bronze");for(let K of rt)for(let D of rt)a(X+K*.195,R+.224,P+D*.19,.029,.45,.029,Fn);a(X+k*.218,R+.657,P,.036,.43,.43,"bronze")}}function M(w,R,P){c(w,R+.284,P,.405,.288,.57,yt,20),c(w,R+.553,P,.426,.426,.114,Ve,20),c(w,R+.612,P,.375,.375,.018,Rl,18),vt(22,O=>{let k=O*2.4,X=Math.sin(k),K=Math.cos(k),D=.24+u()*.38,W=R+.73+u()*.45,Z=[w+X*.44*D,W,P+K*.44*D],j=["#385439","#748c44","#415f3c"][O%3];f([w+.056*X,R+.57,P+.056*K],Z,.047,.067,j),f(Z,[w+X*D,W+.29-.51*D,P+K*D],.095,.038,j)})}function E(w,R,P,O,k,X,K,D=9){let W=R-P;for(let j of rt)l(j*o,0,(R+P)*.5,j*Yi,()=>{Dt(D,W/(D+.54),(te,de)=>{j*te<0&&de===(j===1?0:D-1)&&(i===10||i===11)&&(te+=j*.89),vt(O,Ae=>b(te,k+X*Ae,0,de%4===0?.94:1.54,1.52,2,2,yt,0))});for(let te of rt){let de=te*(W/2-.44);a(de,w*.503,.043,.118,w*.994,.11,K),vt(O,Ae=>a(de,k+Ae*X,.098,.182,.071,.075,Et))}a(0,w-.19,.06,W,.17,.21,K),a(0,.26,.023,W,.51,.074,Rl),Dt(4,W/4.4,(te,de)=>{de===1?_(te,.013,0,1.68,2.69,Fn):b(te,2.17,0,1.92,1.48,3,3,yt,0)})});l(0,0,P,ea,()=>{let j=Math.round(t/3.59);Dt(j,t/j,(te,de)=>{vt(O,Ae=>b(te,k+X*Ae,0,1.71,1.46,2,2,yt,0)),de%2===1&&a(te,1.41,.054,2.43,2.67,.098,Rl)}),a(0,w-.215,.08,t+.164,.164,.24,yt),a(0,w*.487,.43,2.7,w*.974,1,K),_(0,.016,.94,1.73,2.61,Fn),vt(O,te=>b(0,k+X*te,.94,.85,.91,1,3,Et,0)),Dt(3,1.4,te=>c(te,1.06,1.72,.083,.083,2.12,"#a56448",9))}),a(0,w-.24,(R+P)*.5,t-.29,.54,W-.26,"roof");for(let j of rt)a(j*(o-.12),w+.25,(R+P)/2,.212,.56,W,yt),a(j*(o-.12),w+.54,(R+P)/2,.29,.069,W+.052,Ve);a(0,w+.28,P+.106,t-.4,.52,.212,K);let Z=w+.03;a(0,Z+1.02,P+5.8,5,2.04,4.2,K),a(0,Z+2.1,P+5.8,5.32,.134,4.53,yt),vt(8,j=>a(0,Z+1.21+j*.095,P+7.924,3.54,.054,.102,Et));for(let j of rt)Dt(3,2.68,te=>{let de=j*(o*.52),Ae=P+6+te;a(de,Z+.449,Ae,1.62,.887,1.96,Et),c(de,Z+.91,Ae,.69,.69,.074,Rl,22),vt(9,Y=>a(de+(Y-4)*.146,Z+.96,Ae,.026,.035,2*Math.sqrt(.47-Math.pow((Y-4)*.146,2)),Et))})}function U(){let w="#dfceba",R="#d3b49d",P="#eee2d1";m(0,t,29.98,r-.67,w),E(29.98,r-.67,-r,8,7.53,3.12,w),m(0,17.94,31.36,r-.38,P,12),m(0,11.62,35.1,r,w,10.6),a(7.59,32.17,r-3.21,3.53,5.14,4.31,w),a(7.61,34.84,r-3.2,3.81,.21,4.54,P),a(7.7,35.35,r-3.1,2.65,.79,2.95,"roof"),Dt(3,3.76,X=>{vt(9,K=>{let D=7.53+K*3.12;if(b(X,D,r,1.96,K===8?1.47:1.67,3,5,P),K>=1&&K<7){vt(4,W=>a(X,D+1.001+W*.307,r+.126,2.14,.139,.13,P));for(let W of rt)a(X+W*.374,D+1.532,r+.132,.046,1.38,.123,w)}}),a(X,33.46,r+.24,3.53,.126,.67,P)});for(let X of rt){for(let K of[1.88,5.62]){a(X*K,20.4,r+.115,1.53,21.11,.294,P);for(let D of rt)a(X*K+D*.689,20.664,r+.279,.046,20.355,.079,w)}vt(8,K=>{let D=7.53+3.12*K;b(X*7.24,D,r-.38,1.87,1.61,3,5,P),K<7&&b(X*12.01,D,r-.67,1.98,1.61,3,5,P),K<7&&a(X*10.97,D+1.31,r-.648,4.97,.034,.065,R)}),a(X*7.24,30.59,r-.163,3.52,.157,.56,P),a(X*10.07,4.93,r-.15,6.8,.154,1.28,P),b(X*9.29,2.75,r-.67,4.26,3.88,4,5,Ve),b(X*12.42,2.75,r-.67,1.51,3.88,2,5,P)}a(0,9.905,r+.764,13.24,1.37,1.39,w),a(0,11.967,r+.27,13.32,.143,.86,P);for(let X of[-5.92,-1.97,1.97,5.92]){let K=Math.abs(X)>3?1.38:.666;a(X,4.63,r+.747,K,9.24,1.426,w),vt(12,D=>a(X,.716*(D+1),r+1.46,K,.014,.013,R)),a(X,12.057,r+.585,.254,.127,.138,Il)}Dt(3,3.95,X=>{a(X,4.917,r+.203,3.23,3.11,.36,R),p(X,4.956,r+.417,.543,32,w),a(X,6.458,r+.713,3.37,.196,1.43,w),_(X,.595,r+.12,2.56,2.78,"bronze"),a(X,3.45,r+.76,3.37,.132,1.32,w)}),x("THE TIDES",0,9.924,r+1.54,4.94,.674,$o,.18),a(0,.29,r+1.22,13.06,.58,2.44,w),S(0,r+2.44,5.8),rt.forEach(X=>{M(X*4.13,.592,r+1.97);for(let K of[8.48,11.88])y(X*K,.025,r+1.38,"#e6a43e")})}function I(){let w="#f5bc28",R="#ce8d20",P="#fff1d1";m(0,t,11.77,r-.15,P),E(11.77,r-.15,-r,2,6.87,3.15,P,8),a(0,12.873,r-.32,16.01,2.22,.32,P),a(0,14.163,r-.368,14.73,.36,.42,P),a(0,12.723,r-.096,2.84,4.61,.36,Ve),a(0,15.21,r-.34,.051,.78,.051,Et);for(let O of rt){a(2.164*O,10.045,r+.009,1.61,9.01,.323,w),Dt(5,.305,k=>c(2.164*O+k,10.084,r+.156,.154,.154,9.087,w,16)),Dt(3,.132,k=>c(4.922*O+k,10.001,r-.114,.067,.067,8.733,w,10));for(let k of[6.87,10.02]){for(let X of[3.76,6.03])b(O*X,k,r-.15,.943,1.68,2,4,Ve);a(5.49*O,k+.989,r+.25,5.83,.151,1.031,P),a(5.49*O,k+1.025,r+.768,5.83,.076,.047,w),a(5.49*O,k+.913,r+.716,5.81,.017,.022,Qo)}a(O*5.723,2.356,r+.068,1.576,3.705,.514,Ve),Dt(8,.186,k=>c(O*5.723+k,2.376,r+.312,.094,.094,3.514,yt,10)),b(O*3.442,2.28,r-.15,2.79,2.86,3,5,P,1,"warmglass"),C(O*5.19,4.17,r+.34,5.13,1.77,"#c87633"),v(2.08*O,4.82,r+.015),a(4.67*O,.307,r+1.414,6.27,.61,3.22,"#7a5245"),a(4.67*O,1.411,r+2.921,6.32,.14,.213,w),Dt(16,.383,k=>a(4.67*O+k,.998,r+2.928,.106,.718,.12,w));for(let k of[3.15,6.18])y(O*k,.62,r+1.481,k<4?"#ffeecc":null)}for(let O of[6.87,10.02]){a(0,O,r+.026,1.1,2.95,.484,P),b(0,O,r+.27,.854,1.713,2,4,Ve);for(let k of rt)l(k*.87,0,r+.143,k*.36,()=>b(0,O,0,.537,1.713,1,4,Ve));a(0,O+.985,r+.39,2.681,.137,1.161,w),a(0,O+.922,r+.912,2.56,.021,.031,Qo)}for(let O of[-.9,.9])_(O,.598,r+.044,1.678,2.78,Ve);a(0,.299,r+.619,3.28,.591,1.545,"#605247"),S(0,r+1.39,3.1,4,"#605247"),C(0,4.17,r+.34,4.96,1.77,"#dd9c42"),a(0,4.175,r+.508,18.14,.156,1.515,w),a(0,4.054,r+1.211,17.81,.036,.037,Qo),vt(4,O=>a(0,5.19+.125*O,r+.109+O*.049,12.84+O*.2,.121,.539+.061*O,w)),a(0,4.789,r+.162,4.025,.914,.573,P),x("LESLIE",0,4.852,r+.542,2.67,.875,Xi,.18,Et)}function G(){let w="#6dd7be",R="#279f91",P="#f4987d",O="#edb098",k="#fff4e2";m(0,t,11.83,r-.48,k),E(11.83,r-.48,-r,2,6.684,3.18,k,8),m(0,6.76,12.85,r-.116,yt,4.12),a(0,9.036,r+.015,3.395,7.423,.304,k);for(let D of rt){a(D*2.15,8.435,r+.092,.371,8.324,.214,w),a(D*2.15,9.291,r+.241,.218,7.296,.101,Ve),vt(3,W=>a(D*2.15,11.527+.243*W,r+.308,.431,.13,.139,O)),a(D*5.45,12.106,r-.458,4.15,.577,.22,k),g(D*5.44,11.422,r-.378,.542,P,34,.141),g(D*5.44,11.422,r-.296,.428,O,26,.052);for(let W=0;W<8;W++){let Z=W*ea/4;a(D*5.44+.248*Math.sin(Z),11.422+.248*Math.cos(Z),r-.261,.037,.21,.019,P,0,-Z)}for(let W of[6.684,9.864])b(D*5.46,W,r-.48,3.015,1.786,4,4,Ve),a(D*5.425,W+.982,r-.019,4.03,.232,1.287,P),c(D*7.429,W+.982,r-.016,.649,.649,.232,P,26),a(D*5.429,W+.867,r+.522,3.921,.033,.034,D===1?$o:"neon#ffb1c8");b(5.101*D,2.212,r-.48,3.785,2.723,4,4,yt,1,"warmglass"),v(2.671*D,2.672,r-.406),C(4.79*D,3.703,r+.374,5.411,1.788,"#fff1cf"),a(D*4.661,.231,r+.956,5.928,.473,2.87,k);for(let W of[1.919,6.985])a(D*W,.895,r+2.324,.589,1.046,.411,w),Dt(3,.161,Z=>a(D*W+Z,.863,r+2.538,.076,.77,.053,Ve)),a(D*W,1.425,r+2.323,.687,.163,.506,Ve),c(D*W,1.606,r+2.323,.31,.211,.218,P,18);a(D*4.49,1.271,r+2.333,4.599,.149,.181,w),a(D*4.49,1.361,r+2.333,4.599,.048,.185,P),Dt(5,.914,W=>{let Z=D*4.49+W;for(let j of rt)f([Z+j*.441,1.22,r+2.33],[Z,.578,r+2.33],.106,.09,w);c(Z,.562,r+2.33,.172,.174,.281,w,10)}),y(4.29*D,.489,r+1.03,null)}for(let D of[6.684,9.864])b(0,D,r+.167,2.776,1.786,4,4,Ve),vt(D>8?5:4,W=>a(0,D+.989+W*.317,r+.253,3.28,.165,.234,O));a(0,7.7,r+.529,3.59,.245,1.167,P),a(0,7.558,r+1.043,3.466,.047,.032,"neon#ffb1c8"),a(0,13.516,r-1.649,4.637,1.333,2.942,Ve),a(0,14.244,r-1.172,5.683,.155,3.864,P),a(0,14.355,r-1.152,5.832,.075,3.934,Ve);for(let D of rt)a(D*2.052,13.488,r+.182,.093,1.42,.367,w);a(0,11.446,r+.574,.459,7.341,.828,w),a(0,11.583,r+1.002,.071,7.571,.049,Hr);let X=new Qn;X.moveTo(-.235,15.075),X.lineTo(.235,15.075),X.lineTo(0,15.66),X.closePath();let K=new Ri(X,{depth:.847,bevelEnabled:!1});K.translate(0,0,r+.151),e.mesh(K,w),a(0,3.762,r+.251,15.725,.165,1.554,P),a(0,4.202,r+.564,5.762,.776,.921,"#604640");for(let D of rt)vt(3,W=>a(D*2.485,4.192+.219*(W-1),r+1.04,1.215,.125,.139,O));l(0,4.212,r+1.134,0,()=>{let D=(W,Z=Hr)=>{let j=new Qn(W.map(([te,de])=>new oe(te,de)));e.mesh(new Ri(j,{depth:.028,bevelEnabled:!1}),Z)};D([[-1.702,-.21],[-1.702,.229],[-1.476,.027],[-1.251,.229],[-1.251,-.21]]),h("C",-1.099,.041,.013,.224,.279,Hr),D([[-.844,-.21],[-.598,.236],[-.353,-.21]]),D([[-.305,.221],[-.305,-.21],[.129,-.21],[.129,-.056],[-.097,-.056],[-.097,.221]]),a(.265,.005,.016,.175,.431,.028,Hr),g(.479,.072,.015,.149,Hr,18,.026),a(.386,.072,.018,.203,.298,.022,Hr),g(.47,.091,.043,.051,R,14,.015),a(.775,.005,.016,.189,.431,.028,Hr),D([[.991,-.21],[.991,.221],[1.134,.221],[1.435,.007],[1.435,.221],[1.662,.221],[1.662,-.21],[1.426,-.21],[1.199,-.042],[1.199,-.21]])}),_(0,.462,r+.124,2.346,3.052,Ve),a(0,.227,r+1.335,3.648,.45,2.099,yt),S(0,r+2.385,3.326,3)}function V(){let w="#21428c",R="#bed7cb",P="#1e375c",O="#f6f2e7";m(0,t,21.859,r-.46,yt),E(21.859,r-.46,-r,6,5.873,2.803,yt,10),m(0,9.861,22.721,r-.286,O,9.1),a(0,14.793,r-.124,5.929,15.544,.41,yt),a(0,5.846,r-.052,t-.095,2.702,.833,w);for(let k of rt){a(k*6.923,14.594,r-.014,5.632,14.86,.546,O),a(k*4.591,16.25,r+.304,.985,12.172,.106,w),a(k*6.874,22.271,r-.145,5.637,.529,.483,w),a(k*6.896,21.69,r+.157,5.638,.399,.709,Ve),Dt(3,.149,X=>a(k*4.594+X,16.345,r+.401,.047,12.177,.103,R)),a(k*4.609,10.843,r+.492,.628,1.264,.356,Et),vt(3,X=>a(k*4.609,10.553+.243*X,r+.679,.311,.118,.034,P)),vt(5,X=>{let K=8.676+2.802*X;b(k*8.315,K,r+.266,2.672,1.772,3,5,Ve),l(k*o,0,r-1.124,k*Yi,()=>b(0,K,0,2.395,1.766,3,5,Ve)),vt(3,D=>a(k*8.317,K+.991+.078*D,r+.324,2.75,.04,.062,R)),b(k*2.083,K,r+.087,.484,1.826,1,5,Ve),a(k*2.083,K+1.423,r+.176,.457,.888,.194,O),a(k*2.083,K+1.412,r+.285,.067,.795,.061,R)}),g(k*8.831,22.075,r+.206,.157,Ve,24),b(k*7.271,5.975,r+.366,4.684,1.742,5,5,Ve),T(k*7.159,7.098,r+.192,5.26,.669,R,4),b(k*6.49,2.184,r-.46,3.291,2.256,4,4,O);for(let X of[4.312,8.703])a(k*X,2.184,r+.173,1.211,4.437,1.131,Ve);a(k*5.686,.332,r+.951,7.98,.679,3.152,yt),A(k*5.845,.667,r+2.443,7.391),a(k*2.647,1.094,r+2.54,.613,1.012,.601,Ve),v(k*2.647,1.926,r+2.455),M(k*3.151,.697,r+1.358)}for(let k of[-1.86,0,1.86])p(k,6.096,r+.385,.566,8,Ve);vt(5,k=>{let X=8.676+k*2.802;b(0,X,r+.082,1.102,1.826,2,5,Ve),a(0,X+1.388,r+.168,1.03,.92,.19,O);for(let K of rt)a(.193*K,X+1.411,r+.278,.424,.126,.05,R,0,-K*.73),a(.205*K,X+1.195,r+.278,.441,.127,.05,R,0,-K*.73)}),a(0,22.31,r+.267,2.956,.13,.68,Et),c(0,23.1,r+.216,.024,.031,2.2,Et,12),a(0,4.454,r+.461,8.253,.181,1.414,Et),a(0,4.671,r+.753,7.241,.071,.043,Fn);for(let[k,X,K]of[["PARK",-3.682,1.783],["CENTRAL",-1.626,3.018],["HOTEL",1.678,2.026]]){let D=K/k.length;vt(k.length,W=>{let Z=W===0?.761:.624,j=X+D*(W+.5);h(k[W],j,4.678+Z*.5,r+1.089,D*.829,Z,Et),h(k[W],j,4.691+Z*.5,r+1.134,D*.781,Z,$o)})}a(0,4.297,r+1.082,8.012,.038,.054,$o),a(0,.363,r+.946,4.94,.741,3.11,O),S(0,r+2.364,4.671,5),_(0,.75,r-.252,2.223,3.108,Fn);for(let k of rt)b(k*1.885,2.281,r-.274,1.124,3.108,1,3,Fn)}function B(){let w="#e6e5dd",R="#becabe",P="#faf8f1",O=r-1.14;m(0,t,36.586,O,P),E(36.586,O,-r,10,8.19,2.884,P,13),m(0,19.428,37.732,r-.617,P,9.37),m(-7.18,6.958,38.334,r-.572,P,8.03),m(0,7.342,38.925,r-.548,P,15);for(let D of rt){m(D*8.482,3.67,37.74,r-.536,P,10.8),m(D*12.45,2.298,36.83,r-.836,P,6.78);let W=(Z,j,te,de,Ae,Y,fe)=>{l(D*Z,0,r+j,D*te,()=>{a(0,(Ae+5.22)/2,-.768,de,Ae-5.22,1.536,P),vt(11,ce=>b(D*Y,8.19+ce*2.884,0,fe,1.446,fe>.98?2:1,3,R))})};W(1.114,-.071,.123,2.281,38.547,.025,1.273),W(2.622,-.052,-.392,1.01,38.463,-.068,.622),W(4.239,.332,-.195,2.495,39.505,.159,1.859),W(5.744,-.019,1.032,1.445,39.468,-.104,.934),a(D*.237,22.314,r+.154,.098,32.543,.201,Ve),vt(10,Z=>{let j=8.19+Z*2.884;b(D*8.293,j,r-.524,1.987,1.526,2,4,R),b(D*12.29,j,r-.83,2.542,1.457,2,4,R),l(D*o,0,r-1.57,D*Yi,()=>b(0,j,0,1.266,1.459,1,4,R)),a(D*12.34,j-.816,r-.733,2.67,.083,.29,w)})}b(-8.23,37.033,r-.528,3.706,1.628,4,2,Ve);let k=r-6.375,X=5.64,K=X/Math.sqrt(2);a(0,42.274,k,X,10.609,X,Ve,ea*.25);for(let D=0;D<4;D++)l(0,0,k,(D+.5)*Yi,()=>{let W=X*.5;a(0,46.42,W+.105,X+.38,.219,.476,w),a(0,47.571,W+.065,X+.173,.096,.213,Ve),Dt(3,1.554,Z=>p(Z,46.943,W+.015,.154,8,Ve,w)),h("D",-1.944,44.358,W+.111,.684,2.179,Fn),h("D",-1.951,44.377,W+.158,.639,2.147,Xi),x("ELANO",.412,44.049,W+.137,3.578,1.571,Xi,.199,Fn),a(0,40.459,W+.11,.92,.09,.168,Xi)});for(let D of rt){let W=new Qn;W.moveTo(K-.18,38.09),W.lineTo(K+.64,38.09),W.lineTo(K+1.377,50.478),W.bezierCurveTo(K+.012,50.318,K-1.12,49.128,K-1.32,47.234),W.lineTo(K-.18,46.329),W.closePath();let Z=new Ri(W,{depth:.389,bevelEnabled:!0,bevelSize:.038,bevelThickness:.026,bevelSegments:2,curveSegments:14});D<0&&Z.rotateY(ea),Z.translate(0,0,k-D*.1945),e.mesh(Z,Ve);for(let j of[0,1,2,3,4]){let te=K-.151+j*.277;f([D*(te-.211),39.1,k+.206],[D*(te+.199),49.94-(4-j)*.244,k+.206],.053,.074,w)}}a(0,44.667,k+K,.28,11.873,.331,Ve),a(0,44.799,k+K+.174,.063,11.27,.027,"#dcd3bf"),a(0,49.944,k+K+.194,.059,.626,.022,Xi),a(0,36.632,-3,13.68,.086,13.67,"#9cc9cf");for(let D of rt)Dt(5,2.168,W=>{a(D*8.372,36.822,W-3,1.8,.301,.78,yt),a(D*9.291,37.111,W-3,.15,.855,.78,Ve,0,D*.498)});a(0,5.943,r+.434,19.62,1.215,3.46,w),a(0,6.584,r+.417,19.868,.198,3.64,Ve),a(0,5.437,r+1.791,10.183,.719,2.814,P),a(0,5.013,r+1.708,9.851,.141,2.823,Ve),a(0,4.931,r+3.077,9.693,.047,.031,Xi);for(let D of rt){f([D*4.655,7.146,r+1.924],[D*9.783,6.462,r+1.924],.288,.252,Ve);for(let W of[3.78,8.956])a(D*W,3.098,r+1.68,1.394,4.977,1.22,Ve),a(D*W,5.176,r+1.642,1.821,.368,1.622,w),a(D*W,.932,r+1.691,1.733,.354,1.568,w),Dt(7,.168,Z=>c(D*W+Z,3.044,r+2.275,.081,.088,4.024,P,12));a(D*6.43,3.142,r+1.603,.466,4.94,.527,w);for(let W of[4.961,8.053,11.514])b(D*W,3.013,r-.464,2.395,3.861,3,2,Ve);M(D*6.972,.751,r+2.222),v(D*2.522,2.678,r-.329)}a(0,.373,r+.712,19.738,.754,3.961,yt),_(0,.754,r-.521,3.984,4.287,Et),S(0,r+2.695,6.054,5,yt,.26),c(0,4.425,r+1.764,.049,.048,1.111,"bronze",10),c(0,3.993,r+1.764,.847,.087,.389,Il,28),c(0,4.143,r+1.764,.89,.89,.067,"gold",28)}function L(){let w="#f3e8d7",R="#dec8af",P="#efe9d9",X=r-3.646;m(0,t,23.816,X,w),E(23.816,X,-r,6,7.392,2.91,w,11),m(1.837,22.359,23.862,r-.274,w,7.715),m(.038,17.814,24.729,r-.49,w,8.341),c(-9.344,11.927,X,3.646,3.646,23.854,w,96);let K=(W,Z,j)=>{let te=Yi/j;vt(j,de=>{let Ae=-(de+.5)*te;l(-9.344+Math.sin(Ae)*3.646,0,X+Math.cos(Ae)*3.646,Ae,()=>{b(0,W,0,2*3.646*Math.tan(te/2)-.041,Z,1,4,Ve,0),a(-3.646*Math.tan(te/2),W,.086,.049,Z+.056,.071,P)})})};vt(6,W=>{let Z=7.392+2.91*W;K(Z,1.396,9),b(-8.374,Z,r,2.097,1.392,3,4,Ve,0),b(-7.092,Z,r-.274,1.085,1.392,1,4,Ve);for(let j of[-.417,3.081,6.587,10.278])b(j,Z,r-.271,1.716,1.405,2,2,yt);if(b(-4.256,Z,r-.17,2.152,1.443,3,2,Ve),W===5)for(let j of[-.417,3.081,6.587])a(j,Z+1.641,r-.178,.132,1.697,.198,R)}),a(-8.273,12.155,r-.154,2.198,23.425,.304,w),a(-4.258,13.114,r-.732,5.299,26.228,1.125,R);for(let W of rt)a(-4.256+W*1.824,13.118,r+.046,1.358,26.236,.478,P),a(-4.256+W*.454,14.369,r+.057,.162,18.811,.312,P),vt(10,Z=>a(-4.256+W*1.817,5.422+2.054*Z,r+.289,1.346,.012,.012,R));a(-4.256,24.89,r+.051,5.028,2.694,.492,P),a(-4.283,25.494,r-4.101,4.542,9.59,4.72,P),a(-4.283,30.396,r-4.1,4.981,.317,5.096,Ve),a(-4.283,30.618,r-4.1,5.208,.138,5.21,P);for(let W=0;W<4;W++)l(-4.283,0,r-4.101,W*Yi,()=>{a(0,28.414,2.382,3.835,3.561,.062,w),x("R",0,28.389,2.499,1.53,2.578,Xi,.18,"bronze")});K(2.971,3.064,9),b(-8.449,2.971,r,1.653,3.064,2,4,Ve);for(let W of[-6.369,-3.12,7.584,10.681])b(W,2.94,r+.021,2.765,3.089,3,4,Ve);let D=2.11;a(D,4.697,r+.682,10.776,.538,2.124,R),a(D,4.943,r+.818,10.925,.141,2.012,P),a(D,.373,r+1.034,21.364,.756,2.782,R),S(D,r+2.418,8.24,5,R);for(let W of rt){let Z=D+5.095*W;a(Z,2.626,r+.684,.597,4.41,2.069,R),a(Z,2.68,r+1.741,.436,4.14,.056,P),b(D+W*2.768,2.533,r-.12,2.098,3.573,3,4,Fn),M(D+W*4.222,.759,r+1.694),y(D+W*2.798,.757,r+1.172,null),A(D+W*7.917,.751,r+2.272,5.326,P),C(D+W*7.741,3.819,r+.051,4.193,2.192,Fn,!0),c(D+W*1.658,2.38,r+2.909,.024,.024,3.572,Et,10)}_(D,.76,r-.081,3.124,3.583,Fn),a(D,4.144,r+1.252,3.577,.151,3.676,Ve),Dt(17,.207,W=>c(D+W,4.014,r+3.097,.099,.1,.072,yt,8,Yi)),Dt(6,1.655,W=>c(D+W,4.388,r+1.078,.104,.104,.067,Qo,16)),l(D-2.173,5.181,r+1.884,0,()=>{let W=[[[-.693,.165],[-.352,.172]],[[-.365,.414],[-.586,-.171],[-.376,-.215],[-.247,-.087]],[[-.27,-.191],[-.009,.405],[.034,.308],[-.179,-.182],[.093,.084],[.188,.064],[.123,-.14],[.219,-.187],[.316,-.092]],[[.278,-.089],[.535,.102],[.546,.018],[.372,-.125],[.39,-.197],[.648,-.129]]];for(let Z of W){let j=new Vs(Z.map(([te,de])=>new z(te,de,0)));e.mesh(new Ar(j,Z.length*5,.033,6,!1),Xi)}}),x("RALEIGH",D+.736,5.244,r+1.889,3.889,.571,Xi,.198,Fn)}function q(){let w=n*.5-1.58,R="#f4efdf",P="#b9a28e",O="#773b3b",k="#b25747",X=2.929,K=6.893;m(0,t,34.566,w-.913,R),E(34.566,w-.913,-n*.5,10,K,X,R,14),m(0,12.84,37.411,w,P,9.766),a(0,33.307,w-.291,4.863,17.807,4.427,R),a(0,27.391,w+.981,5.612,20.113,2.073,P),m(0,12.797,37.427,w+2.145,P,2.238);let D=w+2.145;for(let Z of rt){m(Z*7.811,2.768,34.02,w-.437,R,4),a(11.906*Z,34.548,w-.988,5.197,.663,.28,R),a(Z*4.082,35.395,D+.005,.134,3.6,.087,O),a(Z*11.681,32.283,w-.883,.143,3.938,.14,k);let j=Z*11.681;g(j,31.336,w-.741,.56,k,32,.12),g(j,31.336,w-.669,.416,R,32,.054),a(j,31.494,w-.569,.091,.854,.061,k);for(let te of rt)a(j+te*.131,31.501,w-.567,.061,.573,.074,k,0,te*.47);vt(10,te=>{let de=K+te*X;b(Z*4.082,de,D,2.012,1.419,2,4,Ve),b(Z*7.838,de,w-.427,2.278,1.511,2,4,yt),b(Z*13.343,de,w-.907,2.122,1.448,2,4,yt),te===8&&a(Z*4.082,de+.968,D+.257,2.331,.248,.766,R)})}vt(10,Z=>{let j=K+Z*X;b(0,j,D,2.052,1.433,2,4,Ve),a(0,j+1.459,D+.063,2.147,1.376,.16,R);for(let te of[-.781,0,.781])a(te,j+1.454,D+.176,te===0?.362:.133,1.32,.086,k)});let W=w-.291;a(0,39.859,W,4.937,5.042,4.487,R),a(0,42.43,W,4.974,.168,4.556,yt);for(let Z=0;Z<4;Z++)l(0,0,W,Z*Yi,()=>{let j=Z%2===0?2.269:2.481;a(0,39.856,j,1.902,3.412,.195,k),a(0,39.851,j+.134,1.673,3.175,.112,O),a(0,39.719,j+.194,1.387,2.794,.09,Qo);for(let te of rt)a(te*.564,39.766,j+.259,.067,2.922,.086,"bronze");a(0,41.546,j+.14,2.313,.189,.419,k),Dt(18,.248,te=>a(te,42.365,j+.037,.082,.491,.122,R))});Dt(48,.259,Z=>a(Z,37.394,D+.061,.087,.491,.092,R)),c(0,43.66,W,.03,.034,2.48,Et,12),a(0,44.778,W,.098,.112,.098,Il),Dt(9,.413,Z=>a(Z,35.952,D+.224,.099,3.05,.443,R));for(let Z of[35.441,36.204])a(0,Z,D+.553,7.238,.065,.068,O);x("NATIONAL",0,35.799,D+.65,7.223,1.062,$o,.187,O),a(0,4.595,w+1.364,17.667,.411,5.711,yt),a(0,4.394,w+1.418,17.949,.153,5.782,O),a(0,4.528,w+4.192,17.876,.063,.159,k),a(0,4.883,w+4.119,8.161,.053,.049,Fn),x("NATIONAL",0,5.318,w+4.239,7.582,.922,$o,.268,Et);for(let Z of rt){let j=5.263*Z;a(j,2.546,w+3.526,.659,3.778,.706,yt),a(j,3.872,w+3.913,.757,.928,.117,Ve);for(let te of rt)a(j+te*.121,4.039,w+3.985,.167,.459,.033,O,0,te*.576),a(j+te*.091,3.787,w+3.981,.11,.269,.031,O,0,te*.56),a(j+te*.182,3.566,w+3.981,.138,.126,.027,k);a(j,3.749,w+3.982,.078,.516,.039,O),a(j,3.531,w+3.989,.582,.068,.056,O),v(Z*2.079,2.664,D+.025),x("NH",Z*4.071,2.58,D+.122,1.68,.951,O,.076,O);for(let te of[7.967,11.934])b(Z*te,2.445,w-.398,2.428,3.11,3,3,yt);y(Z*7.511,.736,w+1.025,null),M(Z*4.212,.75,w+3.17),A(Z*8.889,.743,w+3.829,6.467,Et)}Dt(9,1.722,Z=>c(Z,4.283,w+3.09,.107,.107,.081,Qo,15)),a(0,.37,w+1.539,24.675,.74,4.844,yt),_(0,.747,D+.061,3.344,3.349,Et),S(0,w+3.947,6.841,5,Ve,.299);for(let Z of rt){let j=1.201*Z;for(let te of[.7,4.6])c(j,.46+.148*(5-te),w+3.947+te*.299,.022,.022,.92,Et,9);f([j,1.66,w+3.947],[j,.92,w+5.442],.047,.049,Et)}}[U,I,G,V,B,L,q][i-7]()}var R0={14:{w:29,d:17,h:18.6,focus:[13.63,6.94,7.63],year:1938,architect:"Henry Hohauser",source:"https://mdpl.org/archives/2020/04/1950s-ad-for-the-essex-house-hotel/",detail:"Follow the bands of the rounded corner up past the portholes to the two faces of the Essex sign."},15:{w:14.5,d:36,h:15.83,focus:[0,4.66,19.32],year:1939,architect:"Henry Hohauser",source:"https://thewebster.com/pages/south-beach",detail:"Coral-colored reliefs frame two recessed windows above the curved canopy of this former hotel."},16:{w:26,d:40,h:13,focus:[0,4.89,24.03],year:1935,architect:"R. A. Benjamin",source:"https://mdpl.org/archives/2021/03/the-colony-theatre/",detail:"Look under the neon marquee for the projecting ticket booth. The theater opened as a Paramount movie house."},17:{w:31,d:41,h:15.4,focus:[0,6,24.34],year:1938,architect:"Robert E. Collins",source:"https://mdpl.org/archives/2022/10/the-cameo-theater/",detail:"A towering glass-block panel rises above the marquee. The former cinema later hosted punk concerts."},18:{w:43,d:35,h:15,focus:[7.55,7.73,17.73],year:1937,architect:"Howard Lovewell Cheney",source:"https://www.washavemb.com/history",detail:"The two low wings meet at a cylindrical lobby. A stone eagle sits over the entrance below the lantern."},19:{w:43,d:51,h:65.37,focus:[0,4.33,25.96],year:1939,architect:"Marsh & Saxelbye",source:"https://www.historicpreservationmiami.com/dupont.html",detail:"The extra-tall second-floor windows once lit the banking hall. The two highest stories step back from the street."},20:{w:20,d:32,h:23,focus:[2.376,5.31,20.16],year:1931,architect:"Robert Law Weed",source:"https://www.towertheatermiami.com/tower-theater-miami/",detail:"The theater opened in 1926. Its 1931 redesign gave Calle Ocho a fluted spire and triangular trim."}},bn=Math.PI,qt=bn/2,ft="#91999f",kt="#c4c7c3",Lt="#232a34",Qt="#f4eee1",Yt="#d2c6b2",ia="#887f75",Zi="darkglass",I0="#31586a",ai="gold",ys="neon#beefff",ta="neon#ffdc94",ff="neon#ff3948",T6="neon#ff71a4",uf="neon#fff9e8";function Nn(i,e){for(let t=0;t<i;t++)e(t)}function nt(i){i(-1),i(1)}function ot(i,e,t){Nn(i,n=>t((n-(i-1)*.5)*e,n))}function _s(i,e,t,n,s,o,r){i.group(e+s*Math.sin(o),t,n+s*Math.cos(o),o,r)}function B0(i,e,t,n,s,o,r,a,c,l){ot(e.length,a,(h,f)=>{e[f]!==" "&&_s(i,t,n,s,o,r+h/o,()=>i.text(e[f],0,0,0,a*.76,c,l))})}function Ii(i,e,t,n,s=.087){i.cyl(e,t,n,s*1.43,s*1.43,.034,Lt,12),i.cyl(e,t-.027,n,s,s,.028,ta,12)}function Xt(i,e,t,n,s,o,r="glass",a=2,c=3,l=kt,h=.05){let f=i.box;f(e,t,n+.023,s+.135,o+.135,.105,Lt),f(e,t,n+.068,s,o,.073,r);for(let d=0;d<=a;d++)f(e+s*(d/a-.5),t,n+.118,h*(d===0||d===a?1.5:1),o+.041,.061,l);for(let d=0;d<=c;d++)f(e,t+o*(d/c-.5),n+.111,s,h,.045,l);f(e,t-o/2-.078,n+.073,s+.29,.109,.265,Yt)}function $s(i,e,t,n=2.65,s=3.15,o=.09,r=ai){let a=i.box;Xt(i,e,o+s/2,t,n,s,"warmglass",2,1,r,.077),a(e,o+s*.766,t+.136,n,.119,.085,r),a(e,o+.116,t+.154,n,.2,.047,r),nt(c=>{for(let l of[.72,1.35])a(e+c*.156,o+l,t+.232,.04,.048,.17,r);i.cyl(e+c*.156,o+1.035,t+.31,.027,.027,.74,r,10)}),a(e,o,t+.208,n+.26,.095,.52,ia)}function df(i,e,t,n,s,o=3){ot(s,n/s,(r,a)=>{let c=n/s;Xt(i,e+r,o/2+.29,t,c-.31,o,a%3===2?"warmglass":"darkglass",2,1,ft,.069),i.box(e+r,o*.78+.29,t+.136,c-.31,.081,.09,kt),Ii(i,e+r,o+.64,t+.44,.112)})}function F0(i,e,t,n,s,o){i.box(e,t+.205,n,s,.41,o,Yt),i.box(e,t+.416,n,s+.04,.065,o+.04,Qt),i.box(e,t+.458,n,s-.06,.048,o-.06,"#544234");let r=Math.ceil(s*2.65);ot(r,s/r,(a,c)=>i.ball(e+a,t+.64+.05*Math.sin(c*8),n+.04*Math.cos(c*7),s/r*.76,.364,o*.466,["#3b5b38","#607846","#42613a"][c%3]))}function er(i,e,t,n,s=2.3){let o=i.box;o(e,t+.18,n,s+.16,.3,1.72,ia),o(e,t+.74,n,s,.96,1.53,"#aca9a0"),o(e,t+1.23,n,s+.08,.106,1.59,ft);for(let r=-1;r<2;r++)o(e,t+.71+r*.246,n+.771,s*.87,.17,.04,Lt),o(e,t+.73+r*.246,n+.828,s*.9,.046,.105,kt);nt(r=>{i.cyl(e+r*s*.245,t+1.29,n,.454,.454,.041,Lt,24);for(let a=0;a<6;a++)o(e+r*s*.245,t+1.322,n,.9,.012,.015,ft,a*bn/6)})}function Fl(i,e,t,n,s=0){let o=i.box;o(0,n-.206,s,e-.17,.087,t-.17,"roof"),nt(r=>{o(r*(e-.147)*.5,n-.073,s,.146,.316,t,Yt),o(0,n-.087,s+r*(t-.149)*.5,e-.31,.29,.15,Yt),o(0,n+.071,s+r*(t-.149)*.5,e,.064,.225,Qt)})}function pf(i,e,t,n,s=0){let o=i.box;i.group(0,0,-t/2,bn,()=>{for(let r=0;r<Math.floor(e/7);r++){let a=r*5-e*.36;o(a,1.22,.05,2.21,2.44,.16,"#4e5656"),o(a,1.22,.15,.074,2.44,.073,ft),o(a,2.67,.2,2.58,.14,.5,ia),Ii(i,a,2.594,.245)}s&&ot(5,e/6,r=>Nn(s,a=>Xt(i,r,5.5+a*3.05,0,1.32,1.67,a%2?"glass":"darkglass"))),nt(r=>{o(r*e*.422,n/2,.118,.132,n,.142,ft),Nn(4,a=>o(r*e*.422,1.12+a*n*.236,.118,.21,.094,.18,Lt))});for(let r=0;r<7;r++)o(e*.17,2.87+r*.093,.103,2.75,.056,.146,Lt)})}function na(i,e,t,n,s,o=ai){Nn(12,r=>{let a=bn*r/6;i.box(e+.53*s*Math.sin(a),t+.53*s*Math.cos(a),n,s*.103,s*.78,.055,o,0,-a)}),i.cyl(e,t,n+.018,s*.248,s*.248,.084,o,12,qt)}function Bl(i,e,t,n,s,o,r,a){i.box(e,t,n,s+.19,o+.19,.12,Lt),i.box(e,t,n+.077,s,o,.092,"neon#587b7b");for(let c=0;c<=r;c++)i.box(e+s*(c/r-.5),t,n+.146,.025,o,.044,kt);for(let c=0;c<=a;c++)i.box(e,t+o*(c/a-.5),n+.146,s,.027,.047,kt);Nn(r,c=>Nn(a,l=>{let h=c*41+l*17,f=Math.sin(h*h*1.03);f>.31&&i.box(e+s*((c+.5)/r-.5),t+o*((l+.5)/a-.5),n+.134,s/r-.044,o/a-.046,.029,f>.86?"neon#50676c":"neon#688687",f*.12,0,.13*Math.cos(h))}))}function w6(i,e,t){nt(n=>{i.group(e*n/2,0,0,n*qt,()=>{ot(9,(t-2.6)/9,(s,o)=>{for(let r=0;r<3;r++)Xt(i,s,2.48+3.55*r,0,1.46,1.94,["darkglass","glass","warmglass"][(o+3*r+r*r)%3],2,3)});for(let s of[4.3,11.7,11.91])i.box(0,s,.046,t,.069,.152,Qt)})})}function C6(i){let e=i.box,t=i.cyl,n=10.9,s=4.9,o=3.6,r="#f2e5d5",a="#aba69c";function c(l,h,f,d){e(-1.8,l,8.5+f*.5,25.4,h,f,d),e(14.5+f*.5,l,-1.8,f,h,13.4,d),t(n,l,s,o+f,o+f,h-.001,d,72)}e(-1.8,5.97,-.07,25.4,11.94,16.86,r),e(12.63,5.97,-1.8,3.46,11.94,13.4,r),t(n,7.74,s,3.598,3.598,8.43,r,72),t(n,1.81,s,3.02,3.02,3.62,Zi,64),e(-1.8,1.89,8.43,25.4,3.78,.14,r),e(14.43,1.89,-1.8,.14,3.78,13.4,r);for(let l=0;l<=5;l++)_s(i,n,0,s,3.03,qt*l/5,()=>{l===2||l===3?e(0,1.65,0,.07,3.3,.115,kt):t(0,1.803,.51,.167,.201,3.6,Qt,20),e(0,2.7,.013,.951,.083,.061,kt)});_s(i,n,0,s,3.04,bn/4,()=>$s(i,0,.01,1.83,3.05));for(let l=0;l<5;l++)_s(i,n,0,s,3.77,(l+.5)*bn/10,()=>Ii(i,0,3.526,0));c(3.684,.303,.739,r),c(4.165,.758,.072,r),c(7.146,1.33,.074,r),c(10.998,1.961,.075,r);for(let l of[3.938,4.093,4.247,6.63,7.576,10.265,10.416,10.57,11.42,11.57])c(l,.053,.108,a);for(let l of[6.53,9.81])c(l,.128,.493,r);for(let l of[5.482,8.781]){for(let h=0;h<6;h++)_s(i,n,0,s,3.6,(h+.5)*bn/12,()=>Xt(i,0,l,.002,.896,1.87,"glass",2,5,kt,.029));for(let h=0;h<7;h++)Xt(i,8.98-h*3.58,l,8.361,2.056,1.84,h%3===1?"warmglass":"glass",3,5,kt,.038);i.group(14.36,0,-1.8,qt,()=>ot(3,3.13,(h,f)=>Xt(i,h,l,0,1.93,1.84,f===1?"warmglass":"glass",3,5,kt,.036)))}for(let l=0;l<7;l++)for(let h of[4.9,8.1])Nn(9,f=>e(7.22-l*3.58,h+f*.162,8.51,.934,.067,.16,r));for(let l=0;l<7;l++)t(8.98-l*3.58,10.956,8.59,.43,.43,.082,Zi,32,qt);for(let l=0;l<3;l++)t(14.59,10.956,-1.8+l*2.18-2.18,.455,.455,.085,Zi,32,0,qt);df(i,-1.89,8.535,24.95,8,2.62),i.group(14.52,0,-1.8,qt,()=>df(i,0,0,12.83,4,2.6)),e(-3.46,3.31,8.975,9,.776,.53,r),i.text("ESSEX HOUSE",-3.46,3.33,9.28,5.8,.51,ys),B0(i,"ESSEX HOUSE",n,7.074,s,3.82,bn/4,.513,.5,ys),e(-1.78,11.975,-.137,25.2,.087,16.57,"roof"),t(n,12.065,s,3.11,3.11,.21,Yt,64),t(n,12.303,s,2.623,2.623,.258,Qt,64),t(n,12.567,s,1.57,1.68,.276,ft,32),e(n,15.414,s,1.06,6.189,1.06,"#38484c");for(let l of[0,qt,bn,-qt])i.group(n,0,s,l,()=>{nt(h=>e(.511*h,15.438,.519,.06,6.188,.073,ft));for(let h=0;h<5;h++)i.text("ESSEX"[h],0,17.895-1.051*h,.603,.65,.803,ys)});e(n,18.534,s,1.16,.125,1.16,ft),i.group(-14.5,0,0,-qt,()=>ot(4,3.4,l=>Nn(3,h=>Xt(i,l,2+h*3.34,0,1.56,1.85)))),pf(i,29,17,11.9,2),er(i,-9,12.06,-3),er(i,-5.9,12.06,-3)}function E6(i){let e=i.box,t="#e4a498",n="#ffe0cd",s="#b3dcd7",o="#f5ecdf";e(0,6.45,-.625,14.5,12.9,34.75,o),e(0,8.46,17.34,14.5,8.93,1.32,o),e(0,9.06,17.713,6.74,9.42,.961,Qt),e(0,4.366,17.303,14.5,1.33,1.66,o),e(0,3.695,17.316,14.5,.111,1.74,t),nt(r=>{e(r*6.899,1.854,17.381,.702,3.7,1.236,s),e(r*2.216,1.854,17.467,.57,3.711,1.451,s);for(let a=0;a<3;a++)e(r*6.875,2.93+a*.302,17.35,.833+a*.35,.3,1.272,s),e(r*2.235,2.93+a*.302,17.45,.691+a*.28,.3,1.523,s);Xt(i,r*4.471,2.036,16.785,2.6,2.893,"warmglass",3,5,Qt),Ii(i,r*4.5,3.592,17.52),F0(i,r*4.51,0,18.49,4.09,.61),e(r*4.53,1,18.971,4.81,.063,.063,kt),Nn(7,a=>e(r*4.53+(a-3)*.783,.498,18.97,.043,1,.041,ft));for(let a of[6.5,9.976])Xt(i,r*4.544,a,18.016,2.063,1.79,"glass",2,4,Qt,.047);for(let a of[7.793,11.232])Nn(3,c=>{e(r*6.34,a+.312*c,18.049,1.817,.073,.146,Qt),e(r*5.496,a+.312*c,18.121,.135,.135,.071,Yt,0,bn/4)});e(r*2.799,9.206,18.221,.683,7.934,.044,t);for(let a=0;a<12;a++){let c=5.51+.644*a;nt(l=>e(r*2.799+.145*l,c,18.261,.146,.366,.067,n,0,-l*.453)),e(r*2.799,c-.161,18.291,.131,.131,.069,"#c97778",0,bn/4)}}),e(0,13.036,18.223,6.187,.641,.053,t),ot(9,.649,r=>na(i,r,13.05,18.293,.29,n));for(let r=0;r<7;r++){let a=12.521-r*.111;nt(c=>e(c*(2.138-r*.11),(a+5)/2,18.303+.019*r,.115,a-5,.125,s)),e(0,a,18.302+.019*r,4.278-.221*r,.113,.114,s)}for(let r of[6.49,9.993])Xt(i,0,r,18.363,2.046,1.791,"darkglass",2,4,Qt,.048);nt(r=>{e(.555*r,8.22,18.285,1,1.492,.157,t);for(let a of[-1,1])na(i,.555*r,8.243+a*.33,18.406,.345,n)}),$s(i,0,16.831,1.87,2.893,.278,Qt),e(0,3.09,17,2,.546,.162,Lt),i.text("THE WEBSTER",0,3.093,17.11,1.63,.172,ai);for(let r=0;r<3;r++)e(0,.057+.098*r,17.974-.31*r,3.77,.118,2.15,Yt);e(0,4.627,18.435,4.257,1.787,1.581,o),nt(r=>i.cyl(2.124*r,4.624,18.533,.681,.681,1.771,o,48));for(let r of[3.806,5.46])e(0,r,19.247,4.394,.053,.061,t);i.text("THE",0,5.01,19.298,1.555,.465,ys),i.text("WEBSTER",0,4.287,19.303,4.078,.548,ys),i.text("1220",-1.463,2.117,16.828,.539,.154,ai),w6(i,14.5,35.5),pf(i,14.5,36,12.83,3),Fl(i,14.5,36,12.975),er(i,-2,12.9,-9),er(i,2,12.9,-9),i.cyl(0,14.46,17.19,.034,.051,2.745,kt,12)}function Rd(i,e,t,n,s,o=4){let r=i.box,a=t*.5-o;r(0,n/2,-o/2,e,n,t-o,s),Fl(i,e,t-o,n+.07,-o/2),nt(c=>{i.group(c*e/2,0,-o/2,c*qt,()=>{r(0,.41,.04,t-o,.798,.099,ia),r(0,n-.331,.065,t-o,.17,.165,Yt),ot(5,(t-o-2.25)/5,(l,h)=>{r(l,n*.489,.075,.465,n*.98,.211,Yt),h%2===1&&(r(l+1.62,1.21,.084,2.379,2.42,.118,I0),r(l+1.62,1.19,.172,.068,2.378,.066,kt),r(l+1.62,2.631,.31,2.844,.139,.69,Lt),Ii(i,l+1.62,2.554,.475));for(let f=0;f<9;f++)r(l+1.46,n-2.811+f*.147,.096,1.442,.083,.111,ft)})})}),pf(i,e,t,n);for(let c=-1;c<2;c++)er(i,e*.239*c,n,-t*.3)}function R6(i,e,t,n,s,o,r){let a=Math.round(s*4.6)|1;ot(a,s/a,(c,l)=>{let h=l%2?"#1a3b3c":"#efe8d4";i.box(e+c,t,n+r*.5,s/a+.002,.078,Math.hypot(r,o),h,0,0,Math.atan(o/r)),i.box(e+c,t-o*.5-.142,n+r,s/a+.003,.319,.06,h)}),nt(c=>i.beam([e+c*(s/2-.107),t-.746,n],[e+c*(s/2-.107),t-o/2,n+r],.042,.051,Lt))}function I6(i){let e=i.box,t=i.cyl,n="#ece1c9",s="#141d27",o=20;Rd(i,26,40,10.74,n,8),e(0,2.836,15.883,25.97,5.672,8.234,n),e(0,7.8,14.724,10.933,4.75,5.449,Qt),e(0,8.992,17.318,9.462,4.27,2.917,n);for(let a=0;a<3;a++)e(0,8.73+a*.51,19.128+.169*a,10.749-2.1*a,5.471+a*.457,.486,Qt),e(0,11.483+a*.733,19.128+.169*a,10.831-2.1*a,.132,.582,n);ot(19,.292,a=>e(a,9.668,19.746,.106,5.753,.147,n)),nt(a=>{e(a*4.784,8.483,19.596,.871,5.861,.502,n);for(let c=0;c<2;c++)na(i,a*4.793,10.14+c*.797,19.877,.397,Yt);for(let c of[5.071,5.282,5.488])e(9.013*a,c,20.031,7.963,.085,.073,s);df(i,9.018*a,o,7.579,3,3.08),e(9.018*a,.37,20.081,7.972,.732,.207,s),ot(28,.262,c=>e(9.018*a+c,.557,20.202,.18,.18,.033,Qt,0,bn/4)),R6(i,9.01*a,4.231,o,7.947,.379,1.713),e(4.341*a,1.999,20.081,.997,3.998,.281,s),nt(c=>e(4.341*a+.407*c,1.872,20.246,.04,3.393,.052,ai));for(let c of[.217,3.522])e(a*4.341,c,20.246,.81,.048,.052,ai);$s(i,a*2.44,o,2.55,3.044,.068,kt)}),e(0,.491,20.901,1.847,.982,1.737,s),e(0,2.619,20.901,1.972,.205,1.854,s),Xt(i,0,1.785,21.696,1.621,1.416,"warmglass",3,1,ai,.048),nt(a=>i.group(a*.876,1.765,20.897,qt*a,()=>Xt(i,0,0,0,1.624,1.513,"glass",2,1,ai))),ot(9,.182,a=>e(a,.467,21.79,.033,.846,.066,ai)),i.text("BOX OFFICE",0,2.604,21.872,1.332,.142,ta),e(0,1.037,21.81,2.051,.081,.391,kt),e(0,3.457,20.225,7.661,.814,.461,s),e(0,3.457,20.472,7.48,.685,.066,uf),i.text("MIAMI NEW DRAMA",0,3.582,20.546,3.74,.186,s),i.text("COLONY THEATRE",0,3.311,20.548,3.054,.173,s);let r=(a,c,l,h)=>{e(0,a,21.604,9.82+l*2,c,3.224,h),e(0,a,23.611+l*.5,8.21,c,.781+l,h),nt(f=>t(4.096*f,a,23.202,.801+l,.801+l,c-.001,h,48))};r(4.821,1.857,.002,s),Nn(9,a=>r(4.062+a*.19,.052,.053,"#49606a"));for(let a of[3.89,5.745])r(a,.193,.088,kt),r(a,.077,.112,ys);ot(6,1.455,(a,c)=>i.text("COLONY"[c],a,4.824,24.16,.779,1.021,uf)),nt(a=>i.group(5.113*a,4.841,21.673,a*qt,()=>{i.text("COLONY",0,.365,0,2.73,.483,uf),i.text("THEATRE",0,-.353,0,2.884,.522,uf)})),ot(5,1.819,a=>ot(2,1.217,c=>Ii(i,a,3.781,22.221+c,.139)))}function B6(i){let e=i.box,t=i.cyl,n="#ede1cf",s="#f2c5bf",o="#987652";Rd(i,31,41,12.44,n,6.85),e(0,6.23,14.369,28.51,12.443,1.458,n),e(0,7.394,17.313,9.24,14.788,6.059,n),nt(r=>{let a=r*12.49;e(a,6.11,17.106,5.74,5.861,4.68,s),t(a,6.114,17.588,2.901,2.901,5.873,s,56),e(8.86*r,6.193,17.544,7.235,5.763,5.904,s),t(6.02*r,6.316,17.67,2.981,2.981,5.762,s,56),e(r*9.62,1.796,16.443,11.192,3.592,5.756,I0),df(i,r*9.69,19.351,10.031,4,2.688),e(r*9.647,3.42,19.959,11.399,.27,1.972,n),e(r*9.647,3.404,20.973,11.481,.078,.081,T6);for(let c=0;c<6;c++)_s(i,a,6.133,17.588,2.903,r*(c+.5)*.257,()=>Bl(i,0,0,0,.753,1.889,3,7));Bl(i,r*10.841,6.133,20.515,3.208,1.889,12,7),e(r*4.782,11.195,17.886,1.572,7.183,4.281,n),t(4.78*r,11.192,20.023,.787,.787,7.185,n,32);for(let c=0;c<6;c++)_s(i,r*4.78,12.06,20.023,.793,(c-2.5)*.225,()=>e(0,0,0,.061,3.41,.036,Yt));for(let c=0;c<4;c++)e(r*(2.743+c*.229),9.763,20.534-c*.055,.205,6.953,.23,Qt);$s(i,r*2.53,20.373,1.898,2.753,.129,kt)}),Bl(i,0,9.687,20.414,5.1,7.221,18,25),e(0,14.181,20.412,8.398,2.115,.813,o),ot(12,.67,r=>{na(i,r,14.444,20.904,.344,"#c1a371"),nt(a=>e(r+a*.129,13.784,20.895,.157,.737,.085,Yt,0,a*.28))}),e(0,15.287,20.46,8.535,.163,1.003,Yt),$s(i,0,20.373,2.786,2.747,.104,kt),e(0,4.666,22.301,8.476,2.109,3.918,n);for(let r=0;r<4;r++)e(0,3.694+r*.651,24.298,8.632,.113,.156,Lt);for(let r=0;r<3;r++)e(0,4.02+r*.649,24.288,8.433,.507,.093,"neon#e6bc90"),i.text(["MIAMI BEACH","ESPANOLA WAY","THE CAMEO"][r],0,4.021+r*.65,24.369,[4.403,5.237,3.714][r],.322,Lt);for(let r of[3.493,5.829])e(0,r,22.348,8.969,.228,4.149,"#713438"),e(0,r,24.453,8.979,.066,.088,ff),nt(a=>e(a*4.534,r,22.346,.096,.073,4.056,ff));for(let r=-4;r<=4;r++)e(r*.936,3.36,22.249,.036,.035,3.948,ta);ot(5,1.043,(r,a)=>{e(r,6.337,24.264,.041,1,.044,ft),i.text("CAMEO"[a],r,6.394,24.432,.814,1.048,ff)}),nt(r=>i.group(4.263*r,4.694,22.354,qt*r,()=>{e(0,0,.024,3.762,1.871,.047,"neon#e6bc90");for(let a=-1;a<=1;a++)i.text(["MIAMI BEACH","NIGHT CLUB","CAMEO"][a+1],0,a*.61,.072,2.901,.324,Lt);for(let a of[-.313,.312])e(0,a,.061,3.701,.058,.051,Lt);i.text("CAMEO",0,1.653,.086,3.445,.966,ff)})),nt(r=>{for(let a of[3.806,5.522])e(r*4.254,a,24.401,.087,.41,.122,ta);ot(2,3.69,a=>F0(i,9.864*r+a,0,20.605,2.943,.613))})}function F6(i){let e=i.box,t=i.cyl,n="#eadfcf",s="#cab7a3",o="#557376",r=7.55,a=9.092,c=8.33;e(0,3.48,-5.812,43,6.96,23.376,n),Fl(i,43,23.376,7.054,-5.812),e(-6.509,3.43,7.604,29.981,6.858,5.194,n),e(-7.793,.351,9.436,27.356,.697,1.732,s),e(-6.488,6.828,10.214,30.132,.146,.224,Yt),ot(5,3.462,(h,f)=>{Xt(i,h-10.896,3.161,10.219,1.458,4.307,"darkglass",2,4,ft,.073),nt(d=>e(h-10.896+.886*d,3.17,10.311,.16,4.591,.237,s))}),i.group(-21.5,0,-3.68,-qt,()=>ot(7,3.41,(h,f)=>Xt(i,h,3.438,0,1.797,4.135,"glass",2,4,ft))),i.group(21.5,0,-5.839,qt,()=>ot(6,3.512,(h,f)=>Xt(i,h,3.376,0,1.696,4.03,"darkglass",2,4,ft))),e(18.327,2.48,7.237,6.278,4.968,3.81,n),Nn(3,h=>{let f=16.216+h*2.31;Xt(i,f,2.661,9.166,1.872,3.565,Zi,5,1,Lt),e(f-1.04,2.656,9.468,.365,4.401,.793,Yt)}),e(18.06,5.11,7.764,7.042,.181,3.933,o),t(r,5.296,a,c,c,10.583,n,128);for(let[h,f,d,u]of[[.476,.932,.067,s],[9.973,.069,.046,Yt],[10.499,.213,.11,s],[10.649,.076,.184,o]])t(r,h,a,c+d,c+d,f,u,128);t(r,11.043,a,1.461,8.47,.829,o,92),t(r,11.569,a,1.29,1.54,.243,Qt,60),t(r,13.047,a,.949,.949,2.797,Lt,40);for(let h=0;h<10;h++)_s(i,r,13.023,a,.989,h*bn/5,()=>{e(0,0,0,.284,2.734,.271,n),e(.294,0,-.047,.267,2.427,.061,"warmglass",.299),e(.276,.193,.007,.032,2.312,.039,ft)});t(r,14.416,a,1.091,1.094,.259,Qt,48),t(r,14.663,a,.858,1.135,.262,s,48),t(r,14.866,a,.148,.948,.173,o,48);let l=a+c;e(r,3.882,l+.041,3.442,6.148,.405,s),e(r,3.855,l+.207,2.813,5.969,.163,Lt),$s(i,r,l+.275,2.5,2.418,.806,"bronze"),Bl(i,r,4.943,l+.306,2.49,3.163,8,10),nt(h=>e(r+h*1.664,3.895,l+.233,.186,6.121,.442,Qt)),e(r,7.015,l+.224,3.918,.243,.65,Qt),i.ball(r,7.635,l+.218,.318,.461,.267,Yt),i.ball(r+.03,7.963,l+.341,.171,.151,.186,Qt),nt(h=>{for(let f=0;f<5;f++)e(r+h*(.304+.103*f),7.599+f*.031,l+.199,.128,.558+f*.071,.284,s,0,-h*.214);e(r+h*.127,7.326,l+.341,.12,.316,.145,ia)}),B0(i,"UNITED STATES POST OFFICE",r,9.835,a,c+.05,0,.533,.367,Lt);for(let h=0;h<5;h++)e(r,.081+h*.163,18.199-h*.237,5.711,.165,2.03,s);nt(h=>{e(r+h*3.65,.528,17.413,1.697,1.052,1.401,n),e(r+h*3.694,1.121,17.431,1.784,.136,1.408,s),e(r+h*3.693,.736,18.13,.426,.445,.053,Lt),Ii(i,r+h*1.473,6.881,l+.437,.089)}),ot(10,1.921,(h,f)=>{let d=h-10.691;e(d,1.601,11.361,1.913,.062,.061,Lt),e(d-.951,1.188,11.361,.071,.898,.068,Lt),nt(u=>i.beam([d-.945,1.183-.404*u,11.36],[d+.945,1.183+.404*u,11.36],.028,.035,Lt))}),e(-10.931,.334,10.928,21.124,.672,1.74,s),pf(i,43,35,6.953),er(i,10,7.066,-8.14),er(i,5,7.066,-8.14)}function P6(i){let e=i.box,t=i.cyl,n="#d0c4ae",s="#ded4bc",o="#365858",r="#111519",a="#d9b363";e(0,2.586,0,43,5.172,51,r),e(0,9.199,0,42.934,8.054,50.934,n),e(0,34.923,0,42.41,43.401,50.41,n);function c(h,f,d){let u=(h-2.18)/f;ot(f,u,(m,x)=>{Math.abs(m)>4.27&&(Xt(i,m,1.986,.018,u-.248,3.574,x%3===1?"warmglass":Zi,2,1,ft),e(m,3.568,.562,u-.118,.105,1.34,o,0,0,.282),e(m,3.329,1.19,u-.122,.177,.058,o)),Math.abs(m)>2.81&&(e(m,8.625,.033,u-.265,5.272,.238,Yt),Xt(i,m,8.65,.148,u-.643,4.971,Zi,3,4,ft,.066),ot(6,(u-.667)/6,g=>e(m+g,10.746,.337,.316,.316,.033,ft,0,bn/4)))});for(let m=-1;m<=1;m++)Xt(i,m*2.346,8.575,.055,1.896,4.865,"glass",3,4,ft,.071);for(let m of[5.142,11.856,12.578,13.034])e(0,m,.087,h+.19,.144,.282,m<5.4?ft:s);if(ot(f*3,(h-.163)/(f*3),m=>{nt(x=>e(m+x*.183,12.212,.096,.128,.613,.139,Yt,0,x*.541)),e(m,12.257,.165,.255,.256,.088,s,0,bn/4)}),!d){ot(2,3.84,m=>{e(m,1.714,.094,3.183,3.428,.179,o);for(let x=0;x<24;x++)e(m,.1+x*.139,.19,3.104,.036,.064,ft);e(m,3.744,.383,3.767,.166,.832,r),Ii(i,m,3.656,.389)});return}e(0,2.564,.078,8.153,5.051,.355,r),e(0,4.361,.246,8.178,1.523,.369,"#181d23"),i.text("ALFRED I  duPONT",0,4.559,.476,4.484,.328,a),i.text("BUILDING",0,4.054,.477,3.047,.308,a),nt(m=>{t(3.156*m,4.336,.457,.513,.513,.062,a,36,qt),t(3.156*m,4.336,.498,.424,.424,.051,r,36,qt),na(i,3.156*m,4.336,.542,.361,ai),t(3.317*m,2.47,.277,.496,.496,.08,ai,8,qt),t(3.317*m,2.47,.333,.427,.427,.054,Zi,8,qt),$s(i,m*1.137,.263,2.123,3.284,.113,ai),ot(7,.285,x=>e(x+m*1.137,3.033,.465,.029,.634,.025,ai));for(let x=-1;x<=1;x++)Ii(i,m*1.139+x*.676,3.582,.341)}),e(0,.084,.406,5.094,.168,1.029,ia)}function l(h,f,d,u=13,m=13.201){let x=(h-1.73)/f,g=3.319,p=u*g;ot(f,x,(b,_)=>{let S=_===0||_===f-1||d&&_>=4&&_<=9,A=S?1.286:2.348;_>0&&_<f-1&&e(b,m+p*.5,.062,A,p,.128,o),nt(v=>e(b+v*(A*.5+.072),m+p*.5,.094,.142,p,.193,s)),Nn(u,v=>{let T=m+(v+.492)*g,C=(v*41+_*17+2)%11;e(b,T,.15,A-.037,2.181,.085,C===0?"warmglass":C%3===1?"lightglass":Zi),e(b,T,.218,A,.066,.051,o),e(b,T-1.152,.176,A+.079,.088,.186,o),e(b,T,.233,S?.047:.114,2.228,.059,o),S||nt(y=>e(b+y*.58,T,.216,.037,2.204,.041,o))})}),e(0,m+p+.118,.063,h+.213,.181,.288,Yt)}for(let h=0;h<4;h++){let f=h%2,d=qt*h;i.group(0,0,0,d,()=>{i.group(0,0,f?21.5:25.5,0,()=>c(f?51:43,f?14:12,h<=1)),i.group(0,0,f?21.205:25.205,0,()=>l(f?50.41:42.41,f?14:12,!!f))})}Fl(i,42.41,50.41,56.734);for(let h=0;h<2;h++){let f=h?21.85:29.02,d=h?38.027:40.41,u=56.739+h*3.634,m=-7.959;e(0,u+1.816,m,d,3.633,f,n);for(let x=0;x<4;x++)i.group(0,0,m,x*qt,()=>i.group(0,0,x%2?d/2:f/2,0,()=>l(x%2?f:d,x%2?h?6:8:11,!1,1,u+.058)));Fl(i,d,f,u+3.716,m)}ot(4,4.043,h=>er(i,h,64.044,-12.739,2.965))}function U6(i){let e=i.box,t=i.cyl,n=2.376,s=16,o="#dfd3bd",r="#416591",a="#394658",c="#eee9dc";Rd(i,20,32,10.844,o,6.21),e(-6.561,5.301,12.448,6.879,10.602,5.336,o),e(-6.635,1.161,12.47,6.746,2.319,5.426,r),e(-6.54,3.957,12.731,6.818,3.228,5.379,"#e8daca"),Bl(i,-5.876,7.108,15.203,1.11,1.101,5,5),Xt(i,-9.024,2.509,15.408,1.594,1.46,Zi,3,3),e(-9.499,1.12,15.292,.075,2.23,.079,ft),i.group(n,0,s,0,()=>{let l="#ccc3b1";e(0,7.3,-3.093,15.248,5.329,6.186,o),nt(u=>{e(5.703*u,2.426,-3.094,3.819,4.848,6.188,o),e(3.222*u,1.904,-3.721,1.219,3.807,5.036,o),e(3.476*u,1.892,-.626,.753,3.769,1.469,l),Nn(10,m=>e(3.476*u+(m-4.5)*.071,1.909,.126,.034,3.69,.057,Yt)),Xt(i,5.976*u,7.527,0,1.218,2.056,"glass",3,4,ft,.047),$s(i,u*1.347,-1.173,2.31,2.845,.115,kt),e(u*5.423,1.996,.174,1.492,2.176,.327,ft),e(u*5.423,2.011,.35,1.33,1.902,.038,a),na(i,u*5.423,2.224,.388,.541,"#b58a5f"),i.text("TOWER",u*5.423,1.416,.416,1.009,.191,Qt),Ii(i,u*5.423,3.072,.31),e(u*6.658,2.479,.142,.226,.451,.208,D6),e(u*6.658,2.474,.256,.14,.312,.108,ta);for(let m of[1,2])for(let x of[-1,1]){let g=m===1?1.64:6.009;i.beam([u*(g+x*.363),6.664,.11],[u*(g+x*.723),5.403,3.219],.083,.087,ft)}}),e(0,3.859,-3.165,7.334,1.626,6.124,l),e(0,2.256,-3.635,5.347,4.477,4.866,a),t(0,1.354,-.345,.894,.894,2.626,ft,32),t(0,1.819,-.345,.91,.91,1.457,Zi,32),t(0,1.053,-.345,.978,.978,.081,kt,32),t(0,2.633,-.345,.964,.964,.198,ft,32);for(let u=0;u<9;u++)_s(i,0,1.81,-.345,.925,(u-4)*.346,()=>e(0,0,0,.033,1.45,.031,kt));e(0,10.431,-1.68,4.465,1.267,3.362,o),e(0,11.328,-.897,2.733,.799,1.782,o),e(0,11.805,-.882,1.853,.245,1.622,Yt);function h(u,m,x){ot(x,.419,g=>t(u+g,m,.134,.249,.249,.119,r,3,qt,0,0))}nt(u=>h(4.848*u,9.644,13)),nt(u=>Nn(3,m=>e(u*2.156,9.698+m*.423,.093,.28,.275,.099,r,0,bn/4))),h(0,10.743,10),t(0,17.372,-.886,.213,.879,10.971,a,16);for(let u=0;u<10;u++){let m=u*bn/5;i.beam([.881*Math.sin(m),11.897,-.886+.881*Math.cos(m)],[.211*Math.sin(m),22.9,-.886+.211*Math.cos(m)],.096,.115,kt)}t(0,22.952,-.886,.079,.226,.126,ft,16);let f=.758,d=3.11/Math.cos(f);nt(u=>i.group(u*1.56,7.459,1.611,u*f,()=>{e(0,0,0,d,2.652,.179,ft),e(0,0,.112,d-.232,2.215,.084,"neon#e6d0ac");for(let x=-2;x<=2;x++)e(0,.453*x,.16,d-.212,.026,.066,Lt);let m=["TOWER THEATER","MIAMI","LITTLE HAVANA","CALLE OCHO"];ot(4,.456,(x,g)=>i.text(m[g],0,-x,.202,[3.26,1.593,3.331,2.541][g],.251,a))})),e(0,7.884,3.214,.638,5.042,.57,ft),e(0,10.177,1.621,.638,.447,3.422,ft),e(0,10.181,.093,.672,.729,.339,ft);for(let u=0;u<21;u++)ot(3,.174,m=>t(m,5.633+.218*u,3.54,.049,.049,.049,ta,10,qt));ot(19,.489,u=>Ii(i,u,3.641,2.699,.073)),e(0,3.738,1.97,16.159,.191,4.178,"#8b725f"),e(0,4.516,3.883,16.096,1.429,.217,a),ot(139,.115,u=>e(u,4.517,4.016,.038,1.36,.064,ft));for(let u of[3.781,5.24])e(0,u,3.903,16.202,.076,.352,kt);ot(5,.936,(u,m)=>i.text("TOWER"[m],u,4.526,4.146,.776,.938,ys)),nt(u=>{for(let m=-1;m<=1;m++)e(u*4.793,4.54+m*.326,4.081,m===0?2.253:1.43,.078,.087,ys);e(u*8.03,4.531,1.976,.224,1.429,3.834,a),i.text("TOWER",u*8.196,4.533,1.959,3.46,.812,ys,u*qt)}),i.text("1508",-6.823,2.908,.142,.634,.201,Lt)})}var D6="#886449";function P0(i,e){let t=[C6,E6,I6,B6,F6,P6,U6][i-14];t&&t(e)}var q6={...Qs,...Ed,...R0},Pl=S0.map(i=>({...i,...q6[i.id]}));function Id(i){let e=Jo(!0),t=Pl[i-1];(i<=6?C0:i<=13?E0:P0)(i,e);let n=e.end();return n.name=t.name,n.userData.id=i,n.userData.size=new z(t.w,t.h,t.d),n}var Ul=new z;function gi(i,e,t,n,s,o){let r=2*Math.PI*s/4,a=Math.max(o-2*s,0),c=Math.PI/4;Ul.copy(e),Ul[n]=0,Ul.normalize();let l=.5*r/(r+a),h=1-Ul.angleTo(i)/c;return Math.sign(Ul[t])===1?h*l:a/(r+a)+l+l*(1-h)}var mf=class i extends Vi{constructor(e=1,t=1,n=1,s=2,o=.1){let r=s*2+1;if(o=Math.min(e/2,t/2,n/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:o},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,h=new z(e,t,n).divideScalar(2).subScalar(o),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=f.length/6,x=new z,g=.5/r;for(let p=0,b=0;p<f.length;p+=3,b+=2)switch(c.fromArray(f,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[p+0]=h.x*Math.sign(c.x)+l.x*o,f[p+1]=h.y*Math.sign(c.y)+l.y*o,f[p+2]=h.z*Math.sign(c.z)+l.z*o,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),u[b+0]=gi(x,l,"z","y",o,n),u[b+1]=1-gi(x,l,"y","z",o,t);break;case 1:x.set(-1,0,0),u[b+0]=1-gi(x,l,"z","y",o,n),u[b+1]=1-gi(x,l,"y","z",o,t);break;case 2:x.set(0,1,0),u[b+0]=1-gi(x,l,"x","z",o,e),u[b+1]=gi(x,l,"z","x",o,n);break;case 3:x.set(0,-1,0),u[b+0]=1-gi(x,l,"x","z",o,e),u[b+1]=1-gi(x,l,"z","x",o,n);break;case 4:x.set(0,0,1),u[b+0]=1-gi(x,l,"x","y",o,e),u[b+1]=1-gi(x,l,"y","x",o,t);break;case 5:x.set(0,0,-1),u[b+0]=gi(x,l,"x","y",o,e),u[b+1]=1-gi(x,l,"y","x",o,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Nt="#c4c7c3",xi="#91999f",Ud="#161719",Yr="#272a2b",tr="#090e10",xf="#eee8d5",Ss="#ffbb06",Ki="#fff9e8",U0="#b65232",Bd="#fcf0c6",Dd="#698f93",Dl="#711e17",{cos:Fd,sin:gf,PI:Xr,abs:sa,pow:ir,max:L6,min:N6}=Math,ql=Xr*2,L0=3.0988/484,_t=i=>(490-i)*L0,wt=i=>(431-i)*L0,hn=(i,e,t)=>i+(e-i)*t;function sr(i){let e=i.slice(1).map(([n,s],o)=>(s-i[o][1])/(n-i[o][0])),t=i.map((n,s)=>s===0?e[0]:s===e.length?e.at(-1):e[s]*e[s-1]<=0?0:2/(1/e[s]+1/e[s-1]));return n=>{if(n<=i[0][0])return i[0][1];let s=i.findIndex(h=>h[0]>=n);if(s<0)return i.at(-1)[1];let[o,r]=i[s-1],[a,c]=i[s],l=(n-o)/(a-o);return hn(r,c,l*l*(3-2*l))+(a-o)*l*(1-l)*((1-l)*t[s-1]-l*t[s])}}var Wr=sr([[110,286],[118,280],[146,275],[311,269],[389,269],[514,269],[546,270],[590,265],[744,263],[829,266],[856,272]]),O6=sr([[110,275],[130,268],[214,261],[330,258],[384,263],[555,267],[704,256],[755,257],[821,260],[856,273]]),nr=sr([[110,317],[227,316],[389,316],[517,319],[651,323],[737,326],[854,327]]),Pd=sr([[541,270],[549,273],[560,284],[575,296],[602,300],[665,305],[704,312],[728,321],[737,326]]),zr=sr([[110,366],[137,376],[151,376],[157,367],[162,345],[174,328],[195,320],[216,318],[236,320],[262,330],[289,350],[318,380],[335,392],[628,391],[634,380],[637,365],[644,354],[660,349],[700,348],[742,349],[757,353],[765,365],[771,384],[780,386],[854,380]]),V6=sr([[110,.748],[127,.876],[168,.952],[231,.969],[336,.956],[543,.955],[711,.97],[817,.949],[856,.826]]),D0=sr([[381,206],[386,198],[425,195],[500,194],[590,196],[626,199],[647,208],[697,254],[705,262]]),q0=sr([[381,210],[394,216],[497,216],[550,218],[572,223],[589,237],[615,263],[646,264],[705,262]]);function Ms(i,e,t,n=0){let s=sa((e-323)/72),o=V6(i)-.072*ir(s,2)-.021*ir(s,6);return[_t(i),wt(e),t*(o+n)]}function N0(i){i.name="Avalon \u2022 1955 touring convertible";for(let e of i.children){let t=e.material,n=t.name.replace("Finish_","#");n===Nt||n===xi?(t.metalness=.802,t.roughness=n===Nt?.164:.34,t.envMapIntensity=2.25):n===Ki||n===Ss?(t.roughness=.215,t.metalness=.2,t.envMapIntensity=1.58):n===Dd?(t.transparent=!0,t.opacity=.37,t.depthWrite=!1,t.side=It,t.roughness=.1,t.metalness=.48,t.envMapIntensity=2.55):(n===Ud||n===Yr||n===xf)&&(t.roughness=.9,t.metalness=0)}return i}function O0(i,e){let t=i.box,n=i.cyl,s=i.beam,o=A=>{A(-1),A(1)},r=A=>new z(...A),a=(A,v,T=Nt,C=0)=>{let y=new Vs(A.map(r)),M=new Ar(y,C||L6(5,A.length*2),v,6,!1);i.mesh(M,T),M.dispose()};function c(A,v,T,C,y,M,E,U,I=0){let G=new mf(C,y,M,E<.055?1:2,E);I&&G.rotateZ(I),G.translate(A,v,T),i.mesh(G,U),G.dispose()}function l(A,v,T,C,y,M=!1){let E=[],U=[],I=new gt,G=M?v:v+1;for(let q=0;q<=T;q++)for(let w=0;w<G;w++)E.push(...C(w/v,q/T,w,q));let V=Math.floor(T/2)*G+Math.floor(v/2),B=q=>new z().fromArray(E,3*q),L=B(V+1).sub(B(V)).cross(B(V+G).sub(B(V))).dot(r(y))>0;for(let q=0;q<T;q++)for(let w=0;w<v;w++){let R=q*G+w,P=q*G+(w+1)%G,O=P+G,k=R+G;L?U.push(R,P,O,R,O,k):U.push(R,O,P,R,k,O)}I.setAttribute("position",new tt(E,3)),I.setIndex(U),I.computeVertexNormals(),i.mesh(I,A),I.dispose()}function h(A,v,T,C,y,M,E=Nt){let U=Math.ceil((T-v)/9);a(Array.from({length:U+1},(I,G)=>{let V=hn(v,T,G/U);return Ms(V,C(V),A,y)}),M,E,U*2)}function f(A){let v=(T,C,y,M,E,U=70)=>l(T,U,8,(I,G)=>{let V=hn(C,y,I);return Ms(V,hn(M(V),E(V),G),A)},[0,0,A]);v(Ki,110,221,zr,nr,36),v(Ss,221,856,zr,nr,184),v(Ki,110,541,nr,Wr),v(Ki,541,737,nr,Pd,49),v(Ss,541,737,Pd,Wr,49),v(Ss,737,856,nr,Wr,24),l(Yr,228,2,(T,C)=>{let y=hn(110,856,T),M=zr(y);return Ms(y,M+1.8*C,A,-.166*C)},[0,-1,0]),h(A,146,737,nr,.006,.013,tr),h(A,146,737,nr,.014,.0116),h(A,755,853,nr,.007,.009),h(A,541,737,Pd,.006,.015),h(A,157,335,zr,.004,.008),h(A,634,769,zr,.004,.007),h(A,342,815,Wr,.003,.009),a([[366,270],[358,282],[357,300],[357,316],[357,331],[357,352],[358,371],[361,382],[371,384],[422,382],[492,380],[532,379],[543,376],[545,370],[546,355],[546,335],[546,317],[546,304],[545,293],[541,270]].map(([T,C])=>Ms(T,C,A,.003)),.0034,Dl,65),a([[511,284],[518,283],[531,284],[535,287],[535,290]].map(([T,C])=>Ms(T,C,A,.023)),.0118),n(_t(533),wt(303),A*.964,.016,.016,.013,Nt,16,Xr/2),n(_t(533),wt(303),A*.972,.008,.008,.007,tr,12,Xr/2),A<0&&a([[776,286],[799,286],[800,310],[776,311],[776,286]].map(([T,C])=>Ms(T,C,A,.003)),.003,Dl,12),a([[_t(383),wt(210),A*.707],[_t(396),wt(224),A*.734],[_t(404),wt(267),A*.83]],.016),a([[_t(411),wt(218),A*.73],[_t(427),wt(264),A*.844]],.008),a([[_t(537),wt(216),A*.745],[_t(537),wt(266),A*.836]],.011),a([[_t(393),wt(216),A*.725],[_t(548),wt(220),A*.747],[_t(583),wt(232),A*.771],[_t(609),wt(264),A*.819]],.009),a([[_t(425),wt(267),A*.883],[_t(425),wt(254),A*.964],[_t(417),wt(244),A*1.026]],.009),n(_t(417),wt(244),A*1.026,.061,.063,.034,Nt,20,0,Xr/2),n(_t(420),wt(244),A*1.026,.054,.055,.01,Dd,20,0,Xr/2)}function d(A,v){let T=sa(v),C=Wr(A),y=2.3*Math.exp(-ir((T-.649)*9,2))-4.25*Math.exp(-ir((T-.821)*10,2)),M=hn(O6(A),C,ir(T,5))+y*(1-ir(T,8));return[_t(A),wt(M),Ms(A,C,1)[2]*v]}function u(A,v,T){l(T,24,36,(C,y)=>d(hn(A,v,C),2*y-1),[0,1,0]),o(C=>a(Array.from({length:11},(y,M)=>d(hn(A,v,M/10),C*.63)),.0038,xi))}function m(A){let v=A?110:856,T=A?1:-1;l(A?Ki:Ss,34,13,(C,y)=>{let M=C*2-1,E=d(v,M),U=hn(Wr(v),zr(v),y);return[_t(v)+T*(1-M*M)*Math.sin(y*x)*.079,hn(E[1],wt(zr(v)),y),Ms(v,U,1)[2]*M]},[T,0,0])}let x=Xr;function g(A,v){let C=[[.18,.692],[.265,.703],[.327,.72],[.346,.744],[.354,.767],[.354,.874],[.341,.907],[.313,.929],[.286,.941],[.256,.945],[.218,.943],[.207,.936],[.197,.939],[.188,.946],[.177,.941],[.165,.945],[.157,.956],[.141,.958],[.131,.951],[.096,.971],[.072,.978],[.057,.983],[.011,.986]];function y(M,E,U){let I=E+Math.floor((U-E)/2),G=C[I+1][0]-C[I][0],V=C[I+1][1]-C[I][1];l(M,44,U-E,(B,L,q,w)=>{let[R,P]=C[E+w];return[A+R*Fd(ql*B),.354+R*gf(ql*B),v*P]},[-V,0,-v*G],!0)}y(Ud,0,8),y(Ki,8,10),y(Ud,10,11),y(Nt,11,14),y(xi,14,15),y(Nt,15,17),y(xi,17,18),y(Nt,18,22),n(A,.354,v*.746,.208,.208,.159,Yr,28,x/2),n(A,.354,v*.983,.04,.04,.011,"#8b1c14",18,x/2),t(A,.354,v*.991,.052,.009,.012,Nt,0,-.372);for(let M=0;M<16;M++){let E=M*ql/16;t(A+.162*Fd(E),.354+.162*gf(E),v*.957,.014,.027,.008,Yr,0,E)}for(let M=0;M<4;M++){let E=new Uo(.353,.0031,4,44);E.translate(A,.354,v*(.785+.023*M)),i.mesh(E,Yr),E.dispose()}}function p(A,v){return[_t(A),wt(D0(A)+(q0(A)-D0(A))*ir(sa(v),7)),v*(.715+.065*(A-381)/324)]}function b(A,v){let T=ir(sa(A),4);return[_t(hn(328+76*T,381+11*T,v)),wt(hn(258+10*T,210+6*T,v)),A*hn(.83,.714,v)]}function _(){o(v=>{for(let[T,C,y]of[[388,541,Ki],[541,680,Ss]])l(y,24,3,(M,E)=>{let U=hn(T,C,M),I=Wr(U);return[_t(U),wt(I)-.025*E,hn(Ms(U,I,v)[2],v*.765,E)]},[0,1,0]);t(-.281,.843,v*.754,1.906,.356,.077,U0),l(xf,22,8,(T,C)=>{let y=hn(548,705,T),M=p(y,v),E=q0(y);return[M[0],hn(M[1],wt(hn(E,266,N6(1,(y-548)/66))),C),hn(M[2],v*.826,C)]},[0,0,v]),a(Array.from({length:21},(T,C)=>p(381+324*C/20,v*.955)),.005,xf),a([b(v,0),b(v,.55),b(v,1)],.014),a([[_t(327),wt(256),v*.515],[_t(336),wt(251),v*.401],[_t(341),wt(243),v*.105]],.006,xi)}),l(xf,28,26,(v,T)=>p(381+324*v,2*T-1),[0,1,0]),l(tr,10,16,(v,T)=>{let[C,y,M]=p(644+48*v,1.33*(T-.5));return[C-.004,y+.004,M]},[-1,1,0]),l(Dd,30,9,(v,T)=>b(2*v-1,T),[1,1,0]);for(let v of[0,1])a(Array.from({length:29},(T,C)=>b(C/14-1,v)),.014);for(let v of[-.925,-.236]){c(v,.89,0,.142,.431,1.445,.067,U0,.16),c(v+.186,.686,0,.428,.154,1.433,.073,Bd);for(let T=-8;T<=8;T++)t(v+.072,.933,T*.078,.008,.307,.004,Dl,0,.16)}c(.608,.903,0,.233,.244,1.478,.052,Ss);let A=new Uo(.168,.011,7,32);A.rotateY(Xr/2),A.rotateZ(.51),A.translate(.391,.978,-.433),i.mesh(A,Bd),A.dispose(),s([.391,.978,-.433],[.582,.777,-.433],.03,.03,xi),t(.391,.978,-.433,.024,.022,.321,Nt),c(.639,1.266,0,.039,.056,.166,.016,xi)}function S(){for(let v of[-1,1])c(v*2.402,.379,0,.246,.189,1.764,.094,Nt),c(v*2.415,.418,0,.246,.066,1.781,.032,xi),o(T=>{c(v*2.312,.38,T*.845,.398,.164,.146,.067,Nt),c(v*2.518,.408,T*.415,.153,.21,.083,.041,Nt),a([[v*2.533,.43,T*.387],[v*2.533,.43,T*.78],[v*2.498,.43,T*.883],[v*2.406,.43,T*.916],[v*2.176,.43,T*.916]],.021),a([[v*2.512,.33,T*.33],[v*2.519,.33,T*.768],[v*2.467,.33,T*.861],[v*2.395,.33,T*.895]],.013,xi)});function A(v,T,C,y,M,E){n(v,T,C,y,y,M,E,36,0,x/2)}o(v=>{let T=v*.693;A(2.403,.866,T,.142,.144,Ki),A(2.477,.866,T,.134,.032,Nt),l(Nt,32,8,(C,y)=>[2.489+.019*gf(x*y),.866+(.116+.018*y)*Fd(ql*C),T+(.116+.018*y)*gf(ql*C)],[1,0,0],!0),A(2.496,.866,T,.114,.019,Yr),A(2.508,.866,T,.095,.013,xi),i.ball(2.508,.866,T,.021,.083,.083,"#c4d2ce");for(let C=-5;C<=5;C++)t(2.529,.866,T+C*.012,.003,.125-sa(C)*.009,.002,xi);A(2.458,.671,T,.043,.041,Nt),A(2.48,.671,T,.032,.012,"#dc964e"),a([[2.548,.56,v*.564],[2.524,.486,v*.625],[2.471,.474,v*.801],[2.408,.473,v*.855],[2.185,.475,v*.913]],.021),A(-2.318,.974,T,.11,.109,Ss),A(-2.366,.974,T,.091,.062,Nt),i.ball(-2.405,.974,T,.083,.074,.075,"#b31718"),A(-2.368,.225,v*.636,.044,.291,Nt),A(-2.516,.225,v*.636,.038,.012,tr)}),c(2.497,.54,0,.115,.2,1.128,.057,tr),a([[2.553,.459,-.529],[2.554,.542,-.584],[2.56,.632,-.494],[2.569,.664,0],[2.56,.632,.494],[2.554,.542,.584],[2.553,.459,.529]],.022,Nt,36);for(let v=-8;v<=8;v++)t(2.558,.547,v*.059,.029,.125-sa(v)*.004,.015,xi);a([[2.535,.44,-.769],[2.575,.492,0],[2.535,.44,.769]],.026),A(2.505,.875,0,.083,.057,Nt),A(2.536,.875,0,.061,.013,Dl),t(2.547,.875,0,.01,.11,.016,Nt,0,0,.32),t(2.502,.877,0,.011,.014,.303,Nt),a([[2.066,1.068,0],[2.176,1.111,0],[2.269,1.101,0]],.014),c(2.593,.366,0,.026,.156,.343,.012,tr),i.text("AVALON",2.609,.366,0,.297,.079,Bd,x/2),A(-2.442,.893,0,.067,.04,Nt),A(-2.466,.893,0,.041,.014,Dl),a([[-2.412,.871,-.61],[-2.444,.877,0],[-2.412,.871,.61]],.012),t(-2.453,.596,0,.019,.157,.333,Ki),i.text("FLORIDA",-2.467,.596,0,.26,.049,tr,-x/2)}i.group(-3.16,-.255,e,Math.PI+.055,()=>{t(0,.41,0,4.632,.394,1.504,tr);for(let A of[_t(216),_t(700)])n(A,.357,0,.109,.109,1.452,Yr,16,x/2);o(f),u(110,388,Ki),u(680,856,Ss),m(!0),m(!1),o(A=>{g(_t(216),A),g(_t(700),A)}),_(),S()})}var Bi="#efe4ca",G6="#1d494e",k6="#b95248",Pn="#91999f",Ji="#242930",H6=["#bdd2bf","#e5b69f","#d7bf90","#d3c5bb","#8db1b3","#c39594"],W6=["neon#6ddaca","neon#fb7978","neon#ffbd7a","neon#89b7ed"],qd="neon#ffdd9d";function vf(i,e,t,n,s,o){let r=i.box,a=i.cyl,c=i.group,l=Math.imul(o,2246822519)>>>0,h=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296,f=(o+Math.floor(o/5))%5,d=e!==0,u=d&&Math.abs(e)<52,m=H6[Math.floor(h()*6)],x=f===1?m:Bi,g=W6[Math.floor(h()*4)],p=h()<.48?k6:G6,b=n*.5,_=d?22+Math.floor(h()*6):21,S=Math.max(2,Math.round((s-4.2)/3.11)),A=(s-4.19)/S,v=n>=19?6:4,T=n/v,C=M=>4.08+(M+.5)*A,y=[-1,1];c(e,0,t,0,()=>{r(0,s/2,-_/2,n,s,_,m),r(0,s+.013,-_/2,n-.28,.044,_-.29,"roof");for(let L of y)r(L*(b-.09),s+.14,-_/2,.18,.39,_,x),r(0,s+.154,-_/2+L*(_/2-.088),n+.05,.413,.177,x);let M=n*.16*(o%2?1:-1),E=1.3+h()*1.72;r(M,s+E*.5,-_*.6,n*.41,E,5.7,m),r(M,s+E,-_*.6,n*.41+.22,.16,5.95,x);for(let L=0;L<3;L++)r(M,s+E*.6+L*.104,-_*.6+2.87,n*.24,.064,.07,Ji);for(let L=0;L<3;L++){let q=(L-1)*2.43-M*.6,w=-4.3-h()*.55;if(r(q,s+.44,w,1.75,.8,1.61,"roof"),r(q,s+.57,w+.8,1.52,.4,.064,Ji),a(q,s+.86,w,.57,.57,.063,Ji,12),d)for(let R=-2;R<=2;R++)r(q,s+.909,w+R*.17,1.11,.036,.041,Pn)}r(-M,s+.132,-_*.34,.32,.18,_*.415,Pn);function U(L,q,w,R,P){if(r(L,q,.04,w+.13,R+.146,.125,Ji),r(L,q,.116,w,R,.037,"glass"),P>0&&(r(L,q,.149,.055,R+.03,.052,Pn),r(L,q-R/2-.057,.117,w+.29,.104,.345,x)),P>1){r(L,q+R*.258,.158,w+.05,.05,.046,Pn);for(let O of y)r(L+O*(w*.5+.077),q,.095,.093,R+.17,.235,x),(f===0||f===4)&&r(L+O*w*.26,q,.147,.035,R,.043,Pn)}}for(let L of y)c(L*b,0,-_/2,L*Math.PI/2,()=>{for(let q=0;q<S;q++){let w=C(q);for(let R=0;R<6;R++){let P=(R-2.5)*_/6;U(P,w,R===2?1.12:1.78,1.68,u?1:0)}r(0,w+.98,.076,_+.01,.115,.292,x)}r(0,3.63,.037,_,.38,.164,x),r(0,.39,.071,_,.77,.21,"roof");for(let q=-2;q<3;q++)U(q*3.7,2.06,1.8,1.72,0);d&&(r(-L*_*.28,s/2,.101,.116,s,.15,Pn),r(L*_*.43,s/2,.101,.116,s,.15,Pn))});c(0,0,-_,Math.PI,()=>{for(let L=0;L<S;L++){let q=C(L);for(let w=0;w<v;w++)U((w+.5-v/2)*T,q,1.7,1.65,d?1:0);r(0,q-.991,.08,n,.099,.25,x)}r(0,1.52,.046,3.46,3.04,.17,Ji);for(let L=0;L<9;L++)r(0,.22+.31*L,.146,3.17,.235,.061,"roof");for(let L of y)U(L*n*.29,1.89,2.8,1.92,1);r(0,3.55,.34,n,.17,.89,x)});for(let L=0;L<S;L++){let q=C(L),w=Math.min(2.12,A-.71),R=f===1,P=f===3;(f===0||f===4)&&r(0,q,.031,n-.25,w+.22,.079,f===0?Bi:p);for(let O=0;O<v;O++){let k=(O+.5-v/2)*T;if(P&&(O===0||O===v-1)){for(let[X,K,D]of[[.91,.08,Bi],[.789,.145,"bronze"],[.714,.198,"darkglass"]])a(k,q,K,X,X,.075,D,24,Math.PI/2);r(k,q,.247,.047,1.39,.035,Pn),r(k,q,.246,1.39,.047,.035,Pn)}else{let X=f===4&&(O===0||O===v-1),K=f===2?T*.54:T*.713-(X?.69:0);U(k-(X?Math.sign(k)*.351:0),q-(R?.112:0),K,w+(R?.224:0),u?2:1),(f===2||P)&&r(k,q+w*.5+.11,.264,K+.58,.12,.68,x)}}if(!P&&f!==2&&(r(0,q+w/2+.121,.297,n+.18,.133,.735,x),f===0))for(let O of y)a(O*(b-.51),q+w*.5+.122,.08,.653,.653,.138,Bi,24),a(O*(b-.51),q+w*.5+.11,.08,.67,.67,.043,L===S-1?g:p,24),r(O*(b-.022),q+w*.5+.11,-1.05,.345,.136,2.27,Bi);if(R)for(let O of y){let k=O*n*.246,X=n*.47,K=q-w*.5-.286;r(k,K,.572,X,.204,1.43,Bi),r(k,K+.255,1.199,X,.44,.127,m);for(let D=0;D<3;D++)r(k,K+.59+D*.19,1.223,X,.045,.043,Pn);for(let D=-2;D<=2;D++)r(k+X*D*.246,K+.644,1.22,.04,.719,.047,Pn);for(let D of y)r(k+D*(X/2-.04),K+.49,.693,.1,.97,1.137,Bi)}(f===0||f===4)&&r(0,q+w*.5+.11,.673,n,.04,.036,L===S-1?g:p)}if(f===3)for(let L of y){let q=L*(b-.235);a(q,(s+4.19)/2,.032,.314,.314,s-3.22,x,20);for(let w of[4.01,s+.33,s+.59])a(q,w,.032,.339,.339,.094,p,20);a(q,s+.958,.032,.317,.317,.206,g,20),a(q,s+1.099,.032,.2,.328,.101,Ji,20)}if(f===2||f===4)for(let L of f===2?[0]:y){let q=L*(b-.47);for(let w=-1;w<=1;w++){let R=s+1.28-.59*Math.abs(w);r(q+w*.29,(R+3.72)/2,.353,.275,R-3.72,.78-Math.abs(w)*.26,Bi),r(q+w*.29,(R+3.98)/2,.758-Math.abs(w)*.13,.052,R-4.55,.038,w===0?g:p)}}else{let L=n*(f===1?.68:.36);r(0,s+.44,-.46,L,1.042,1.52,m),r(0,s+1.015,-.46,L+.2,.15,1.66,Bi);for(let q=0;q<3;q++)r(0,s+.384+.195*q,.332,L*.83-.34*q,.068,.088,p)}r(0,s+.077,.16,n+.22,.176,.411,Bi),(f===1||f===3)&&r(0,s+.079,.387,n+.22,.041,.053,g),r(0,1.722,.054,n-.16,3.44,.18,Ji);let I=v+1,G=n/I;for(let L=0;L<I;L++){let q=(L-v/2)*G,w=L===v/2;if(r(q,1.668,.161,G-.226,3.157,.064,"glass"),r(q,2.64,.218,G-.08,.088,.08,Pn),r(q,1.362,.234,.07,2.51,.07,Pn),r(q,.173,.225,G-.12,w?.12:.302,.138,w?Pn:Ji),w)for(let R of y){r(q+R*.151,1.212,.32,.047,.731,.055,"gold");for(let P of[.89,1.55])r(q+R*.151,P,.265,.04,.04,.133,"gold")}}for(let L=0;L<=I;L++){let q=(L-I/2)*(n-.32)/I;r(q,1.7,.231,.277,3.4,.417,x),d&&(r(q,.243,.295,.326,.475,.45,"bronze"),r(q,2.21,.464,.16,.682,.171,Ji),r(q,2.21,.558,.107,.567,.124,qd))}r(0,3.548,.254,n,.542,.664,x);let V=f===0||f===3;if(V){let L=d?Math.floor(n/.34):19,q=(n-.12)/L;for(let w=0;w<L;w++){let R=(w+.5-L/2)*q,P=w%2?Bi:p;r(R,3.089,1.165,q,.084,2.11,P,0,0,.286),r(R,2.709,2.161,q,.192,.062,P)}for(let w=0;w<=I;w++){let R=(w-I/2)*(n-.32)/I;i.beam([R,2.34,.32],[R,2.75,2.15],.038,.036,Pn)}}else{r(0,3.495,1.042,n+.123,.263,2.236,x);for(let L of[3.422,3.567])r(0,L,2.183,n+.107,.052,.056,L>3.5?g:p);for(let L=0;L<I;L++)r((L-v/2)*G,3.354,1.596,.274,.033,.213,qd)}let B=V?.599:2.211;V||r(0,3.691,B-.11,n*.94,.177,.183,p),r(0,3.669,B,n*.337,.688,.136,Ji);for(let L of y)r(L*n*.321,3.705,B,n*.296,.042,.051,g);if(u){let L=["C A F E","L O U N G E","B I S T R O","B A R","G E L A T O"][f];i.text(L,0,3.673,B+.094,Math.min(L.length*.326,n*.29),.393,qd)}else for(let L of[-1,0,1])r(0,3.668+L*.118,B+.084,n*.226-.33*Math.abs(L),.035,.036,L===0?g:Pn)})}var V0=`varying vec3 blockP,blockN;varying vec4 reveal;
`,z6=`
uniform float duskLevel;
float bayHash(vec3 at){
 at=fract(at*.1031); at+=dot(at,at.yzx+33.33);
 return fract((at.x+at.y)*at.z);
}
`,Y6=`
if(min(reveal.z,reveal.w)>.22 && abs(blockN.y)<.3){
 vec3 outN=normalize(blockN);
 vec3 across=vec3(outN.z,0.,-outN.x);
 vec3 eye=normalize(cameraPosition-blockP);
 vec2 aperture=reveal.zw;
 vec3 key=floor((blockP-across*reveal.x-vec3(0.,reveal.y,0.))*8.+.5);
 float variant=bayHash(key);
 float shop=1.-step(4.1,blockP.y-reveal.y);
 float occupied=step(.48,variant);
 vec2 pos=reveal.xy;
 vec3 dir=vec3(-dot(eye,across),-eye.y,max(.001,dot(eye,outN)));
 vec3 span=vec3(max(3.7,aperture.x*1.36),3.24,4.6);
 // The lower windows span a shared shop interior.
 if(shop>.5){
  float run=dot(blockP,across);
  pos=vec2(mod(run+5.5,11.)-5.5,blockP.y-1.83);
  span=vec3(12.6,4.8,8.5);
  variant=bayHash(vec3(floor((run+5.5)/11.),floor(dot(blockP,outN)),1.));
 }
 vec3 start=vec3(pos,-.499*span.z);
 vec3 travel=(mix(-.5*span,.5*span,step(vec3(0.),dir))-start)/(dir+vec3(.00001));
 vec3 ray=normalize(start+dir*min(min(travel.x,travel.y),travel.z));
 vec2 envUV=vec2(atan(ray.z,ray.x)*.15915494+.5+variant,asin(clamp(ray.y,-1.,1.))*.31830989+.5);
 vec3 room=shop>.5?texture2D(bistro,envUV).rgb:texture2D(suite,envUV).rgb;
 room=room/(1.+.42*room);
 float warm=step(.23,fract(variant*31.6));
 vec3 kelvin=mix(vec3(.62,.8,1.),vec3(1.,.79,.59),max(shop,warm));
 float watts=mix(.083,mix(mix(.046,.42+.37*variant,occupied),.319+.19*variant,shop),duskLevel);
 vec2 relative=reveal.xy/aperture;
 float folds=sin(reveal.x*36.+.35*sin(reveal.y*2.+variant*3.));
 float drape=.34+.105*folds*(1.-smoothstep(.022,.088,fwidth(reveal.x)));
 float pulled=smoothstep(.035+variant*.31,.12+variant*.31,abs(relative.x));
 float blind=step(.67,fract(variant*17.3))*step(.42-fract(variant*46.9)*.7,relative.y);
 float slat=.269+.082*sin(reveal.y*77.)*(1.-smoothstep(.023,.056,fwidth(reveal.y)));
 room=mix(room,vec3(drape),pulled*.91*(1.-shop));
 room=mix(room,vec3(slat),blind*.94*(1.-shop));
 vec2 edge=aperture*.5-abs(reveal.xy);
 float fresnel=.91-.68*pow(1.-clamp(dot(outN,eye),0.,1.),3.);
 outgoingLight+=room*kelvin*watts*fresnel;
 outgoingLight*=.4+.6*smoothstep(.005,.105,min(edge.x,edge.y));
}
`,X6=`
vec3 surfN=normalize(blockN);
vec2 run=abs(surfN.y)>.8?blockP.xz:vec2(dot(blockP.xz,vec2(surfN.z,-surfN.x)),blockP.y);
float grit=bayHash(vec3(floor(run*57.),3.));
float wear=bayHash(vec3(floor(run*2.04),8.));
vec2 joint=abs(fract((run+vec2(.3,.04))*vec2(.676,1.353))-.5);
float seam=max(joint.x,joint.y);
float footprint=max(fwidth(run.x),fwidth(run.y));
vec2 distanceToEdge=.5*reveal.zw-abs(reveal.xy);
float rim=1.-smoothstep(.003,.031,min(distanceToEdge.x,distanceToEdge.y));
float widthCut=1.-smoothstep(.025,.19,footprint);
float stone=1.+(grit-.5)*.131*widthCut+(wear-.5)*.043;
float grooved=smoothstep(.485,.499,seam)*step(2.,min(reveal.z,reveal.w));
float grime=1.-smoothstep(0.,.85,blockP.y);
outgoingLight*=stone*(1.-grooved*.24*widthCut-grime*.32+rim*.09*widthCut);
float pool=exp(-abs(blockP.y-3.68)*.86)*(.21+.79*pow(.5+.5*cos(run.x*1.86),3.));
outgoingLight+=diffuseColor.rgb*vec3(.24,.115,.073)*duskLevel*pool;
`;function G0(i,e){let t=xs[3],n=xs[6];for(let s of[t,n])s.mapping=Er,s.wrapS=gn,s.generateMipmaps=!0,s.minFilter=rn;for(let s of i.children){let o=s.material,r=o.name;if(r.includes("neon")){o.emissiveIntensity=e?r==="neonFinish_ffdd9d"?1.68:1.18:.12,s.castShadow=!1;continue}if(r==="darkglass"){o.roughness=.185,o.metalness=.43;continue}if(r==="glass")o.color.set(1319208),o.roughness=.194,o.metalness=.32;else if(o.metalness>.15||r==="Finish_242930")continue;if(!s.geometry.attributes.edgeData)continue;let a=r==="glass";o.customProgramCacheKey=()=>a?"block-rooms-v1":"block-stucco-v1",o.onBeforeCompile=c=>{c.uniforms.duskLevel={value:+e},a&&Object.assign(c.uniforms,{suite:{value:t},bistro:{value:n}}),c.vertexShader=V0+`attribute vec4 edgeData;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
blockP=position; blockN=normal; reveal=edgeData;`),c.fragmentShader=V0+z6+(a?`uniform sampler2D suite,bistro;
`:"")+c.fragmentShader.replace("#include <opaque_fragment>",(a?Y6:X6)+`
#include <opaque_fragment>`)}}return i}var Ht=(i,e,t)=>new z(i,e,t),kn=Ht(0,1,0),bs=Math.PI*2,Zr;function K6(){if(Zr)return Zr;let i=5282,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=document.createElement("canvas");t.width=t.height=1024;let n=t.getContext("2d");function s(r,a,c,l){n.save(),n.translate(r,a),n.rotate(c);let h=l*(.178+.144*e()),f=133+Math.floor(e()*114),d=e()<.062,u="rgb("+f+","+Math.floor(f*(d?.71:.96))+","+Math.floor(f*(d?.53:.87))+")";n.fillStyle=u,n.beginPath(),n.moveTo(0,0);let m=(e()-.5)*.33*l;n.bezierCurveTo(h,-l*.184,h+m,-l*.669,m,-l),n.bezierCurveTo(-h+m,-l*.84,-h,-l*.151,0,0),n.fill(),n.strokeStyle="rgba(58,59,35,.47)",n.lineWidth=.81,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(m*.29,-l*.37,m,-l*.91),n.stroke(),n.fillStyle="rgba(251,249,223,.23)",n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(h,-l*.184,h+m,-l*.669,m,-l),n.fill(),n.restore()}function o(r,a,c,l,h,f){n.save(),n.translate(r,a),n.rotate(c);let d=(e()-.5)*l*.36;n.lineWidth=f,n.strokeStyle="#846d50",n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(d,-l*.51,0,-l),n.stroke();for(let u=0;u<h;u++){let m=(u+.3)/h,x=u%2===0?1:-1,g=2*d*m*(1-m);s(g,-l*m,x*(e()*.89+.32),16+e()*18)}s(0,-l,e()*.39,19+e()*18),n.restore()}for(let r=0;r<4;r++){n.save(),n.translate(256+r%2*512,256+Math.floor(r/2)*512);let a=8+r;for(let c=0;c<a;c++){let l=c*2.4+.33*e(),h=130+e()*39;n.save(),n.rotate(l),n.scale(.92,1-.29*e()),n.beginPath(),n.moveTo(0,0),n.lineTo(0,-h),n.lineWidth=3.47,n.strokeStyle="#66533e",n.stroke();for(let f=0;f<8;f++){let d=.13+.087*f+e()*.106;o(0,-h*d,(f%2?-1:1)*(.38+.94*e()),47+e()*64,8+Math.floor(e()*5),1.41)}o(0,-h,e()*.48,42+e()*24,10,1.5),n.restore()}n.restore()}return Zr=new La(t),Zr.colorSpace=qn,Zr.anisotropy=4,Zr.userData.keep=!0,Zr}function Ll(){let e=[],t=[],n=[],s=0,o=0,r=0,a,c,l,h,f;function d(p,b,_,S=1){let A=s%16384*3;return A||(a=new Float32Array(16384*3),c=new Float32Array(16384*3),l=new Float32Array(16384*3),e.push([a,c,l])),a[A]=p.x,a[A+1]=p.y,a[A+2]=p.z,c[A]=b.x,c[A+1]=b.y,c[A+2]=b.z,l[A]=_.r*S,l[A+1]=_.g*S,l[A+2]=_.b*S,s++}function u(p,b){let _=r++%16384*2;_||(h=new Float32Array(16384*2),n.push(h)),h[_]=p,h[_+1]=b}function m(p,b,_){let S=o++%16384*3;S||(f=new Uint32Array(16384*3),t.push(f)),f[S]=p,f[S+1]=b,f[S+2]=_}function x(p,b,_,S){let A=new b(_*S),v=0;for(let T of p)A.set(T.subarray(0,A.length-v),v),v+=T.length;return new Rt(A,S)}function g(p,b,_=!0){if(!s)return null;let S=new gt;for(let[v,T]of["position","normal","color"].entries())S.setAttribute(T,x(e.map(C=>C[v]),Float32Array,s,3));r&&S.setAttribute("uv",x(n,Float32Array,r,2)),S.setIndex(x(t,s>65535?Uint32Array:Uint16Array,o*3,1));let A=new At(S,p);return A.castShadow=_,A.receiveShadow=!0,A.name=b,A}return{vertex:d,tri:m,coord:u,get triangles(){return o},mesh:g}}var ra=["#526934","#647943","#899445","#556d42","#596e41","#8c954e","#405a35","#a0a451"].map(i=>new Ie(i)),Ld=["#716459","#675448","#4a433a","#574e40","#a8977b"].map(i=>new Ie(i));function k0(i){let e=Ll(),t=Ll(),n=Ll(),s=Ll(),o=Ll();function r(m,x,g,p,b,_=6,S=null,A=1){let v=x.clone().sub(m).normalize(),T=Math.abs(v.x)>.95?Ht(0,1,0):Ht(1,0,0),C=v.clone().cross(T).normalize(),y=v.clone().cross(C),M=[];for(let E=0;E<_;E++){let U=bs*E/_,I=C.clone().multiplyScalar(Math.cos(U)).addScaledVector(y,Math.sin(U)),G=(.87+.26*Math.sin(E*43.721))*A,V=x.clone().addScaledVector(I,p*(.935+.14*i())),B=S?S[E].p:m.clone().addScaledVector(I,g*(.935+.14*i())),L=n.vertex(B,S?S[E].n:I,b,G*.88);n.vertex(V,I,b,G),M.push({p:V,n:I});let q=E===_-1?L-2*(_-1):L+2;n.tri(L,q,q+1),n.tri(L,q+1,L+1)}return M}function a(m,x,g,p,b,_=null,S=!1){let A=Ht(x.z,0,-x.x).normalize(),v=x.clone().cross(A),T=i()*bs,C=A.clone().multiplyScalar(Math.cos(T)*g).addScaledVector(v,Math.sin(T)*g),y=x.clone().cross(C).multiplyScalar(.69+i()*.37),M=x.clone().multiplyScalar(.52).addScaledVector(kn,.78).normalize(),E=Math.floor(4*T/bs),U=E%2*.5,I=Math.floor(E/2)*.5,G=m.clone().addScaledVector(x,g*.216);if(_&&!S){let L=G.clone().sub(_),q=.0038+L.length()*.009,w=n.vertex(G,x,Ld[3],.76);for(let R=0;R<3;R++){let P=bs*R/3,O=A.clone().multiplyScalar(Math.cos(P)).addScaledVector(v,Math.sin(P));n.vertex(_.clone().addScaledVector(O,q),O,Ld[1],.72)}n.tri(w,w+1,w+2),n.tri(w,w+2,w+3),n.tri(w,w+3,w+1)}let V=S||!_,B=V?0:t.vertex(G,M,p,b);V||t.coord(U+.25,I+.25);for(let[L,q]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let w=C.clone().multiplyScalar(L).addScaledVector(y,q),R=M.clone().addScaledVector(w,.33/g).normalize(),P=.937+.21*w.y/g,O=t.vertex(m.clone().add(w),R,p,b*P);V&&L===-1&&q===-1&&(B=O),t.coord(U+(L===1?.499:.001),I+(q===1?.499:.001))}t.tri(B,B+1,B+2),t.tri(B,B+2,B+3),V||(t.tri(B,B+3,B+4),t.tri(B,B+4,B+1))}function c(m,x,g,p=-.26,b=!1){let _=Ld[Math.floor(i()*4)],S=ra[Math.floor(i()*5)],A=Ht(m,p,x),v=A.clone().add(Ht(.07,g*.06,.086)),T=r(A,v,g*.032,g*.021,_,8),C=v.clone().add(Ht((i()-.5)*g*.055,g*.23,i()*.21));r(v,C,g*.021,g*.016,_,8,T);let y=.828+i()*.69,M=i()*6;for(let E=0;E<7;E++){let U=M+E*2.4,I=Ht(Math.cos(U),0,Math.sin(U)),G=Ht(I.z,0,-I.x),V=C.clone().addScaledVector(I,g*(.042+i()*.079)).addScaledVector(kn,g*(.082+i()*.088)),B=A.clone().addScaledVector(kn,g*(.522+i()*.15+E*.042)).addScaledVector(I,g*y*(.209+i()*.134)*(1-E*.122)),L=r(C,V,g*.013,g*.0091,_,5);r(V,B,g*.0091,g*.0033,_,5,L,.89);let q=b?2:3;for(let w=0;w<q;w++){let R=B.clone();if(w>0){let O=w===1?-1:1;R.addScaledVector(G,O*g*(.088+.055*i())).addScaledVector(kn,-g*.062);let k=V.clone().lerp(B,.44);r(k,R,g*.006,g*.0017,_,4)}let P=S.clone().lerp(ra[Math.floor(i()*7)],.37);for(let O=0;O<(b?6:10);O++){let k=Ht(i()-.5,i()-.37,i()-.5).normalize(),X=R.clone().addScaledVector(k,g*(.044+i()*(b?.076:.103))),K=P.clone().lerp(ra[Math.floor(i()*8)],.26),D=(.74+.43*i()+k.y*.44)*(.67+E*.139);a(X,k,g*(.091+i()*.082)*(b?1.32:1),K,D,R,b)}}}}function l(m,x,g,p=!1){let b=Ht((i()-.5)*.87,0,(i()-.5)*.66),_=Ht(m,-.022,x),S=P=>_.clone().addScaledVector(kn,g*P).addScaledVector(b,P*(2.07-P)),A=Math.floor((m*11.43+x*17.32+g*87.31)*23571)>>>0,v=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296,T=new Ie("#afa292"),C=new Ie("#624930"),y=Math.ceil(g/(p?.36:.114)),M=p?9:15,E=v()*.17+.93,U=(P,O,k,X)=>{let K=0;for(let D=0;D<=M;D++){let W=D*bs/M,Z=Ht(Math.cos(W),.06*(1-P),Math.sin(W)).normalize(),j=1+.021*Math.cos(W*3+P*4)+.017*Math.sin(W*5+P*9.2)+.024*Math.sin(W*7),te=S(P).addScaledVector(Z,O*j);te.y+=.012*Math.sin(W*2+28*P);let de=T.clone().lerp(C,Kt.smoothstep(P,.79,.97)),Ae=e.vertex(te,Z,de,k*E*(.95+.05*Math.sin(W*5)));e.coord(D/M,P*g),D===0&&(K=Ae),D&&X!=null&&(e.tri(X+D-1,Ae-1,Ae),e.tri(X+D-1,Ae,X+D))}return K},I=null;for(let P=0;P<=y;P++){let O=P/y,k=.149+.195*Math.exp(-24*O)+.017*Math.sin(O*5.3)+.106*O**8,X=1-.27*Kt.smoothstep(O,.85,1);!p&&P>0&&(I=U((P-.162)/y,k+.005+v()*.004,X,I)),I=U(O,k,X*(.79+v()*.135),I)}let G=S(1),V=p?36:54,B=v()*bs,L=.92+.14*v(),q=["#496532","#5c762f","#708439","#638238","#8e9349","#476834","#789143","#506c34"].map(P=>new Ie(P)),w=["#795a3d","#886336","#79522f","#ac8242"].map(P=>new Ie(P));function R(P,O,k,X,K){let D=O.clone().sub(P).normalize(),W=Ht(D.z,0,-D.x).normalize(),Z=D.clone().cross(W);for(let j=0;j<4;j++){let te=W.clone().multiplyScalar(Math.cos(j*bs/4)).addScaledVector(Z,Math.sin(j*bs/4)),de=n.vertex(P.clone().addScaledVector(te,k),te,K,.64);n.vertex(O.clone().addScaledVector(te,X),te,K,.93);let Ae=j<3?de+2:de-6;n.tri(de,Ae,Ae+1),n.tri(de,Ae+1,de+1)}}for(let P=0;P<V;P++){let F=function(le,ne){let Ee=ne*ae,pe=Me*le*(1-.31*ne*ne),Te=de(ye-ge*le*le*.72);return Y.clone().addScaledVector(Te,Math.cos(Ee)*pe).addScaledVector(Oe,Math.sin(Ee)*pe).addScaledVector(ke,-.124*pe*ne*ne-.058*pe*Math.cos(8*ne+P)).addScaledVector(kn,-.063*pe*ne*ne)},O=P/(V-1),k=O>.81,X=B+P*2.39997+v()*.45,K=Ht(Math.cos(X),0,Math.sin(X)),D=Ht(-K.z,0,K.x),W=1.49-2.92*O+(v()-.5)*.39,Z=k?w[P%4]:q[Math.floor(v()*8)],j=G.clone().addScaledVector(K,.145).addScaledVector(kn,.19-.627*O),te=(k?.45+v()*.51:.78+.447*v())*L,de=le=>K.clone().multiplyScalar(Math.cos(le)).addScaledVector(kn,Math.sin(le)),Ae=j.clone().addScaledVector(de(W+.175),te*.53),Y=Ae.clone().addScaledVector(de(W-.084),te*.47),fe=Z.clone().lerp(new Ie("#ad8b44"),.47);if(p)R(j,Y,.048,.017,fe);else if(R(j,Ae,.077,.033,fe),R(Ae,Y,.033,.016,fe),O>.47){let le=G.clone().addScaledVector(kn,-.45-(O-.47)*1.87);R(le.clone().addScaledVector(K,.14),le.clone().addScaledVector(K,.324).addScaledVector(kn,.28),.138,.061,w[P%4])}let ce=p?13:k?20:31,ae=(k?.73:1.07)+v()*.25,he=(v()-.5)*.75,Me=L*(k?.73+v()*.45:1.05+v()*.38),ge=.22+.23*v()+O*.36,ye=W-.161+(v()-.5)*.23,Oe=D.clone().multiplyScalar(Math.cos(he)).addScaledVector(D.clone().cross(de(ye)),Math.sin(he)),ke=Oe.clone().cross(de(ye)).normalize(),H=(k?.58:1.02-.47*O)*(.84+.34*v()),Q=(le,ne,Ee,pe,Te,Be)=>{let me=s.vertex(le,ne,Ee,pe);return s.coord(Te,Be),me},se=null;for(let le=0;le<ce;le++){let ne=le*2/ce-1,Ee=(le+1)*2/ce-1,pe=(ne+Ee)/2,Te=.492+.014*Math.sin(ne*11+O*8),Be=se||F(Te,ne),me=F(.492+.014*Math.sin(Ee*11+O*8),Ee);se=me;let we=Be.clone().lerp(me,.5),Ge=ke.clone().addScaledVector(Oe,pe*.57).normalize(),Le=Ge.clone().addScaledVector(Oe,-.29).normalize(),be=Ge.clone().addScaledVector(Oe,.29).normalize(),He=H*(.76+.38*v()),J=Q(Y,Ge,Z,He*.48,.5,0);Q(Be,Le,Z,He*.84,0,Te),Q(me,be,Z,He,1,Te),s.tri(J,J+2,J+1);let xe=1-Te,Se=F(Te+.032,pe).sub(we).normalize(),Fe=(v()-.5)*.158,ve=(v()-.5)*.23,ue=Me*xe*(.789+.34*v())*(1-.23*pe*pe),qe=.421+.54*O+v()*.5,Ke=Oe.clone().multiplyScalar(Fe),Mt=we,lt=Ge,Xn=p?2:3;for(let On=1;On<=Xn;On++){let ci=On/Xn,Di=Se.clone().addScaledVector(kn,-qe*ci*ci*1.7).addScaledVector(Ke,ci).normalize(),lr=Mt.clone().addScaledVector(Di,ue/Xn),io=Oe.clone().addScaledVector(ke,ci*ve).normalize(),Es=io.clone().cross(Di).normalize();Es.dot(lt)<0&&Es.negate();let cr=Be.distanceTo(me)*.5*(1-ci**2*.97)*(.86+.17*v()),es=Q(lr.clone().addScaledVector(io,-cr),Es.clone().addScaledVector(Oe,-.225).normalize(),Z,He*(.89+.143*ci),0,Te+xe*ci);Q(lr.clone().addScaledVector(io,cr),Es.clone().addScaledVector(Oe,.248).normalize(),Z,He*(1.12+.094*ci),1,Te+xe*ci),s.tri(es-2,es-1,es),s.tri(es-1,es+1,es),Mt=lr,lt=Es}}}}function h(m,x,g,p,b,_,S=20){for(let A=0;A<p*S;A++){let v=Ht(i()-.5,i()-.24,i()-.5).normalize(),T=Ht(m+(i()-.5)*(p-.31),g+i()*_,x+(i()-.5)*b);a(T,v,(.17+i()*.23)*(S<20?2:1),ra[Math.floor(i()*8)],.64+i()*.67)}}function f(m,x,g,p,b=1){let _=ra[Math.floor(i()*8)].clone().lerp(new Ie("#92804e"),.09+.36*i());for(let S=0;S<14;S++){let A=S*2.4+i()*.32,v=Math.cos(A),T=Math.sin(A),C=Math.sqrt(i())*.92,y=Math.sqrt(1-C*C),M=Ht(v*C,y-.17,T*C).normalize(),E=Ht(m+v*C*p,g+.05+(y-.2)*p*b,x+T*C*p);a(E,M,p*(.39+i()*.34),_,(.42+.84*y)*(.67+i()*.62))}}function d(m,x,g,p,b,_=18,S=0,A=0){let v=g*p*_;for(let T=0;T<v;T++){let C=m+(i()-.5)*g,y=x+(i()-.5)*p;if(S||A){let q=y<x?S:A,w=Math.max(0,Math.abs(C-m)-g/2+q),R=Math.max(0,Math.abs(y-x)-p/2+q);if(w*w+R*R>q*q||C*C+(y-59.5)**2<7.41**2)continue}let M=ra[Math.floor(i()*8)],E=i()*bs,U=.022+i()*.081,I=.013+i()*.031,G=Math.cos(E)*I,V=Math.sin(E)*I,B=.89+.21*Math.sin(y*1.1)+.12*Math.cos(C*2.22),L=o.vertex(Ht(C-G,b,y-V),kn,M,.53*B);o.vertex(Ht(C+G,b,y+V),kn,M,.72*B),o.vertex(Ht(C+V,b+U,y-G),kn,M,1.56*B),o.tri(L,L+1,L+2)}}function u(m){function x(p){p&&m.add(p)}let g=new In({roughness:.934,vertexColors:!0});if(g.onBeforeCompile=p=>{p.vertexShader=`varying vec3 bpos;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bpos=position;`),p.fragmentShader=`varying vec3 bpos;
    float woodHash(vec3 p){
     p=fract(p*.1031);p+=dot(p,p.zyx+33.33);return fract((p.x+p.y)*p.z);
    }
    float barkFlake(vec3 p){
     vec3 v=floor(p),f=fract(p);f=f*f*(3.-2.*f);
     return mix(mix(mix(woodHash(v),woodHash(v+vec3(1,0,0)),f.x),mix(woodHash(v+vec3(0,1,0)),woodHash(v+vec3(1,1,0)),f.x),f.y),
      mix(mix(woodHash(v+vec3(0,0,1)),woodHash(v+vec3(1,0,1)),f.x),mix(woodHash(v+vec3(0,1,1)),woodHash(v+1.),f.x),f.y),f.z);
    }
   `+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float nearWood=1.-smoothstep(.004,.085,length(fwidth(bpos)));
    float scaleWood=barkFlake(bpos*vec3(11.,6.,11.));
    vec3 grainP=bpos*vec3(55.,6.,55.)+.42*scaleWood;
    float knots=barkFlake(grainP);
    float barkGrain=barkFlake(bpos*vec3(155.,51.,155.));
    float fissure=1.-smoothstep(.221,.383,knots+.12*(barkGrain-.5));
    diffuseColor.rgb*=vec3(1.17,1.20,1.21)*(.652+.66*scaleWood);
    diffuseColor.rgb*=1.+nearWood*(.51*(barkGrain-.5)+.28*(knots-.5)-.415*fissure);
   `)},x(n.mesh(g,"Bark")),t.triangles){let p=new In({roughness:.74,vertexColors:!0,side:It,map:K6(),alphaTest:.229,alphaToCoverage:!0});p.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal*=faceDirection;`),_.fragmentShader=_.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight += diffuseColor.rgb * vec3(.133,.142,.109);
     #if NUM_DIR_LIGHTS > 0
      float forward=max(0.,-dot(directionalLights[0].direction,normalize(vViewPosition)));
      float backscatter=.21+.56*pow(forward,5.);
      outgoingLight+=diffuseColor.rgb*directionalLights[0].color*vec3(.133,.125,.061)*backscatter;
     #endif
     #include <opaque_fragment>`)};let b=t.mesh(p,"Evergreen canopy");b.userData.skipAO=!0,x(b)}if(e.triangles){let p=new In({vertexColors:!0,roughness:.89});p.onBeforeCompile=b=>{b.vertexShader=`varying vec2 barkUV;
`+b.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
barkUV=uv;`),b.fragmentShader=`varying vec2 barkUV;
    float barkHash(vec2 p){
     vec3 h=fract(p.xyx*.1031);h+=dot(h,h.yzx+33.31);return fract((h.x+h.y)*h.z);
    }
    float barkNoise(vec2 p){
     vec2 v=floor(p),f=fract(p);f=f*f*(3.-2.*f);
     return mix(mix(barkHash(v),barkHash(v+vec2(1,0)),f.x),mix(barkHash(v+vec2(0,1)),barkHash(v+vec2(1)),f.x),f.y);
    }
    `+b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
     vec2 pBark=barkUV;
     float macro=barkNoise(pBark*vec2(15.,4.));
     float fibra=barkNoise(pBark*vec2(172.,11.));
     float speck=barkNoise(pBark*vec2(272.,207.));
     float ribs=pBark.y*8.63+.28*macro+.104*fibra+.066*sin(pBark.x*43.983);
     float wave=abs(fract(ribs+.5)-.5);
     float mask=1.-smoothstep(.09,.26,length(fwidth(pBark))*8.);
     float scar=(1.-smoothstep(.012,.092,wave))*(1.-smoothstep(.05,.66,speck))*.73;
     float pit=smoothstep(.71,.96,fibra+.27*speck);
     diffuseColor.rgb*=mix(vec3(.57,.47,.37),vec3(1.24,1.28,1.25),macro);
     diffuseColor.rgb*=1.+mask*(.44*(speck-.52)+.44*(fibra-.5)-scar-.41*pit);
    `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
     float bumpHeight=mask*(.00178*fibra+.0009*speck-.00175*scar-.00151*pit);
     vec3 axB=dFdx(vViewPosition),ayB=dFdy(vViewPosition);
     vec3 aB=cross(ayB,normal),bB=cross(normal,axB);
     float vDet=dot(axB,aB);
     normal=normalize(normal+sign(vDet)*(dFdx(bumpHeight)*aB+dFdy(bumpHeight)*bB)/max(abs(vDet),1e-8));
    `)},x(e.mesh(p,"Weathered palm bark"))}if(s.triangles){let p=new In({roughness:.69,vertexColors:!0,side:It});p.onBeforeCompile=b=>{b.vertexShader=`varying vec2 ribUV;
`+b.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
ribUV=uv;`),b.fragmentShader=`varying vec2 ribUV;
`+b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
     float closeBlade=1.-smoothstep(.11,.59,fwidth(ribUV.x));
     float midrib=1.-smoothstep(.002,.076,abs(ribUV.x-.5));
     diffuseColor.rgb*=1.+closeBlade*(.29*midrib+.076*cos(ribUV.x*37.7));
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.148,.102,.036),smoothstep(.918,1.12,ribUV.y));
    `).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*vec3(.145,.148,.096);
     #if NUM_DIR_LIGHTS > 0
      vec3 sunDir=directionalLights[0].direction;
      float wrap=pow(max(0.,-dot(sunDir,normalize(vViewPosition))),3.);
      outgoingLight+=diffuseColor.rgb*directionalLights[0].color*vec3(.118,.123,.042)*(.37+wrap);
     #endif
     #include <opaque_fragment>`)},x(s.mesh(p,"Washingtonia \u2022 pleated fans"))}o.triangles&&x(o.mesh(new In({roughness:.86,vertexColors:!0,side:It}),"Grass",!1))}return{tree:c,palm:l,hedge:h,meadow:d,scrub:f,out:u}}var{sin:As,cos:Ts,PI:ca,abs:aa,max:J6,min:u9,sqrt:j6}=Math,Kr=2*ca,{lerp:fn,smoothstep:oa}=Kt,la=[1,-1],Wn=(i,e,t,n=0,s=0)=>[...new Ie(i).toArray(),e,t,n,s],rr=Wn(16777215,.29,.35,.91,1),H0=Wn(2503747,.1,.49,.55),Hn=Wn(13554392,.22,.83),Wt=Wn(1382170,.46,.18),yf=Wn(592909,.74,.06),Q6=Wn(2368294,.77,.02),Nd=Wn(11274248,.19,.22,.68,2),_f=Wn(8782855,.23,.12,.59,3),$6=Wn(14381344,.25,.22,.36,4),Od=Wn(15592928,.14,.18,.51,5),Vd=Wn(14803672,.35,.32),ev=Wn(2638697,.41,.24),Mf=Wn(10922414,.27,.76),ha=Wn(4407618,.5,.64);function W0(){let i=[],e=[],t=[],n=[],s=(c,l,h,f)=>{let d=i.length/3;for(let u=0;u<=h;u++)for(let m=0;m<=l;m++)i.push(...f(m/l,u/h,m,u)),e.push(c[0],c[1],c[2]),t.push(c[3],c[4],c[5],c[6]),u&&m&&n.push(d-l-2,d-l-1,d,d-l-2,d,d-1),d++},o=(c,l,h,f,d,u,m,x=8,g=5)=>s(c,x,g,(p,b)=>{let _=(b-.5)*ca;return[l+d*Ts(_)*Ts(p*Kr),h+u*As(_),f+m*Ts(_)*As(p*Kr)]}),r=(c,l,h,f)=>{let d=[];for(let u=0;u<=l;u++){let m=new z(...f(u/l)),g=new z(...f(u<l?(u+1)/l:(u-1)/l)).sub(m).normalize().multiplyScalar(u===l?-1:1),p=new z(0,1,0);aa(g.y)>.94&&p.set(0,0,1);let b=g.clone().cross(p).normalize(),_=g.clone().cross(b);d.push([[1,1],[-1,1],[-1,-1],[1,-1],[1,1]].map(([S,A])=>m.clone().addScaledVector(b,S*h*.5).addScaledVector(_,A*h*.5).toArray()))}s(c,l,4,(u,m,x,g)=>d[x][g])};function a(){let c=new gt;for(let[l,h,f]of[["position",i,3],["color",e,3],["coat",t,4]])c.setAttribute(l,new tt(h,f));return c.setIndex(n),c.computeVertexNormals(),c}return{patch:s,oval:o,rail:r,end:a}}var Sf=[[2.38,.91,1.391,.331,.969,1.47,-1.9,-.9,1.12,.265],[2.34,.936,1.37,.36,1.058,1.696,-2.22,-1.814,1.09,.318],[2.088,.865,1.264,.316,.932,1.456,-1.977,-1.466,.953,.205]];function z0(i){let[e,t,n,s,o,r,a,c,l,h]=Sf[i],f=i===1,d=i===0,{patch:u,oval:m,rail:x,end:g}=W0(),p=s+.047,b=I=>oa(aa(I),e-.574,e+.201),_=I=>t-.134*b(I)+.013*Math.cos((aa(I)-n)*3),S=I=>o-(I>0?.221:.055)*b(I)-I*.014,A=I=>{let G=aa(aa(I)-n);return G>p?(f?.214:.168)+.059*b(I):s+j6(J6(0,p*p-G*G))},v=[-e,-e+.054,-e+.126,-e+.221];for(let I of[-1,1]){for(let G=0;G<=16;G++)v.push(n*I-p*Ts(G*ca/16));v.push(I*n-p-.002,I*n+p+.002,I*n-p-.06,I*n+p+.06)}v.push(e-.22,e-.123,e-.05,e,-.74,-.33,0,.33,.74),v.sort((I,G)=>I-G);let T=(I,G)=>{let V=S(I),B=A(I),L=V-B,q=_(I);return[[B,q-.043],[B+.067*L,q-.013],[B+.156*L,q-.009],[B+.452*L,q-.017],[B+.755*L,q-.003],[B+.84*L,q+.001],[B+.86*L,q],[B+.982*L,q-.026],[V,q-.062],[V+.029,q-.15],[V+.053,q-.32],[V+.065,0]][G]},C=(I,G,V)=>{let B=aa(I),L=I>0?1:-1,q=_(L*e),w=.102*(1-V*V/(q*q)),R=.026*oa(G,.222,.326)-.017*oa(G,.361,.437)-.044*(1-oa(G,.196,.291)),P=.059*oa(G,S(I)-.049,S(I)+.059);return I+L*(w+R-P)*oa(B,e-.391,e)},y=(I,G,V)=>{let[B,L]=T(I,G);return[C(I,B,L),B,V*L]};for(let I of la){u(rr,v.length-1,11,(w,R,P,O)=>y(v[P],O,I)),u(Wt,v.length-1,1,(w,R,P)=>{let O=v[P],k=y(O,0,I);return[fn(k[0],O*.958,R),fn(k[1],.183,R),fn(k[2],I*(t-.304),R)]}),x(f?Wt:Hn,10,f?.065:.029,w=>[(2*w-1)*(n-p),f?.245:.223,I*(_((2*w-1)*(n-p))-.019)]);for(let w of la){let R=(P,O)=>{let k=ca*P,X=n*w-(p+O)*Ts(k),K=s+(p+O)*As(k);return[C(X,K,_(X)),K,I*(_(X)+.004)]};u(f?Wt:rr,16,1,(P,O)=>R(P,O*(f?.034:.022))),u(yf,16,1,(P,O)=>{let[k,X,K]=R(P,0);return[k,X,K-I*O*.295]}),u(yf,16,1,(P,O)=>{let[k,X,K]=R(P,0);return[k,fn(.194,X,O),K-I*.294]})}let G=w=>T(I*e,w),V=(w,R,P=0)=>[C(I*e,w,R)+I*P,w,R];for(let w of la){let R=[0,.14,.27,G(10)[1],.47,G(9)[1],G(8)[1]];u(rr,6,8,(P,O,k,X)=>{let[K,D]=G(X),W=R[k]/R[6];if(X===8){let Z=k<=3?[11,10,0,3]:k<=5?[10,9,3,5]:[9,8,5,6];K=fn(G(Z[0])[0],G(Z[1])[0],(R[k]-R[Z[2]])/(R[Z[3]]-R[Z[2]]))}return V(K,D*W*w)})}u(Wt,12,1,(w,R)=>{let P=2*w-1,O=V(G(0)[0],G(0)[1]*P);return[fn(O[0],I*e*.958,R),fn(O[1],.183,R),fn(O[2],P*(t-.304),R)]});let B=(w,R,P,O,k,X=.008,K=0,D=0)=>u(w,8,1,(W,Z)=>{let j=fn(O,k,W)*(1-K*(1-Z));return V(R+(Z-.5)*P+D*W,j,X)}),L=o-.309,q=o-.196;if(B(f?Wt:rr,.296,.121,-.725,.725,.012,.045),B(Wt,.243,.056,-.701,.701,.013,.061),B(f?ha:Hn,.273,.018,-.672,.672,.024,.012),I===1){B(Wt,.445,.273,-.487,.487,.009,f?-.1:.11);for(let w=0;w<5;w++)B(f?Hn:ha,.346+.047*w,.014,-.456,.456,.021);B(Wt,L,.135,-.32,.32,.012),B(Hn,L+.052,.018,-.47,.47,.021),m(Hn,e+.138,L,0,.021,.038,.051)}else B(Hn,q-.076,.021,-.58,.58,.015),m(Hn,-e-.124,q+.021,0,.018,.037,.056),d||B(Wt,.292,.079,-.687,.687,.011);for(let w of la){let R=I===1?L:q;if(B(I===1?Wt:_f,R,.126,.315*w,.755*w,.019,0,.021),B(I===1?Od:Nd,R+.036,.029,.34*w,.75*w,.023,0,.017),I===1){B(ha,R-.018,.055,.346*w,.708*w,.025);for(let O of[.417,.537,.645]){let k=V(R-.012,O,.036)[0];m(Od,k,R-.012,w*O,.022,.024,.043)}B(Wt,.389,.114,w*.56,w*.688,.014,.05),B(Hn,.357,.017,w*.548,w*.706,.02)}else B(Vd,R-.018,.026,.34*w,.476*w,.022),B(Nd,R-.033,.024,.51*w,.737*w,.032,0,.022),m(Hn,-e-.062,.238,w*.568,.056,.042,.075),m(yf,-e-.073,.238,w*.568,.055,.033,.064);let P=(O,k)=>{let X=I*(e-.341*O),K=R+.02+.074*O+k*(1-.75*O);return[C(X,K,_(X)),K,w*(_(X)+.002)]};u(I===1?Hn:_f,6,1,(O,k)=>P(O,.109*(k-.5))),u(I===1?Od:Nd,6,1,(O,k)=>{let[X,K,D]=P(O,.024*k+.019);return[X,K,D+w*.005]}),u($6,2,1,(O,k)=>{let[X,K,D]=P(.28+O*.35,.036*k-.035);return[X,K,D+w*.006]})}B(Wt,.488,.175,-.175,.175,.032),B(Vd,.488,.148,-.154,.154,.039),B(_f,.539,.012,-.068,.068,.043);for(let w=-3;w<=3;w++){let R=w*.036;B(ev,.477,.056,R-.012,R+.011,.042),B(Vd,.467+w%2*.018,.013,R-.007,R+.009,.044)}}u(Wt,1,1,(I,G)=>[(I*2-1)*e*.958,.183,(G*2-1)*(t-.304)]);let M=(I,G)=>I>0?fn(l,h,G):fn(a,c,G);function E(I,G,V){let B=fn(M(-1,G),M(1,G),I),L=As(ca*I),q=fn(S(B)-.018,r-.098+L*.047,G);return[B,q,V*(t-.073-.155*G+.022*As(G*ca)-.018*(1-L)-.106*b(B))]}let U=(I,G)=>{let[V,B,L]=E(I,1,1);return[V,B+.051*(1-G*G),L*G]};u(rr,12,8,(I,G)=>U(I,2*G-1));for(let I of la){let G=(R,P)=>{let[O,k,X]=E(I>0?1:0,P,1),K=2*R-1;return[O+I*.084*(1-P)*(1-K*K),k+(.067-.016*P)*(1-K*K),X*K]},V=[0,.101,.929,1];for(let R=1;R<V.length;R++)u(R===2?H0:Wt,9,R===2?5:1,(P,O)=>G(P,fn(V[R-1],V[R],O)));if(I===1)for(let R of[0,.42])x(Wt,6,.017,P=>{let O=G(.053+R+P*.416,.118+.038*P);return O[0]+=.009,O});I<0&&(x(_f,6,.024,R=>{let P=G(.407+.186*R,.884);return P[0]-=.009,P}),d||x(rr,7,.067,R=>{let P=G(.024+.952*R,.972);return P[0]-=.061,P}));let B=(R,P,O)=>{let k=E(R,P,I);return k[2]+=I*O,k},L=[0,d?.119:.075,d?.18:.233,d?.203:.255,.507,.56,.972,1];for(let R=1;R<L.length;R++){let P=R===1||R===7?rr:R%2?Wt:H0;u(P,R%2?2:5,5,(O,k)=>E(fn(L[R-1],L[R],O),k,I))}for(let R of[.035,.955])x(Hn,15,.021,P=>B(fn(L[1],.977,P),R,.005));if(f){x(Mf,10,.036,R=>{let P=U(R,I*.845);return P[1]+=.033,P});for(let R of[.06,.5,.94]){let P=U(R,I*.845);m(Wt,P[0],P[1]+.014,P[2],.102,.023,.025)}}for(let R of[L[3],.533,.96]){let P=E(R,0,I)[0],O=P<-n+p?5:1;if(u(Wt,1,8-O,(K,D,W,Z)=>{let j=y(P+.008*(K-.5),O+Z,I);return j[2]+=I*.005,j}),R===.96)continue;let k=P+.201,X=S(k)-.119;m(Wt,k,X,(_(k)-.003)*I,.111,.027,.009),m(Hn,k,X+.009,(_(k)+.009)*I,.093,.017,.018)}let q=l-.279,w=o+.093;x(Wt,3,.049,R=>[q-.025*R,o+.03+.059*R,I*(t-.124+.195*R)]),m(Wt,q,w,I*(t+.08),.109,.063,.124),m(rr,q+.017,w+.025,I*(t+.08),.098,.051,.115),m(Mf,q-.083,w+.013,I*(t+.08),.02,.042,.092)}return g()}function Y0(){let{patch:i,oval:e,end:t}=W0(),n=(o,r,a,c,l)=>i(o,24,1,(h,f)=>[Ts(Kr*h)*fn(r,a,f),As(Kr*h)*fn(r,a,f),fn(c,l,f)]),s=[[.645,-.327],[.921,-.288],[1,-.214],[1,-.092],[.981,-.086],[.981,-.059],[1,-.053],[1,.048],[.981,.054],[.981,.081],[1,.087],[1,.214],[.928,.297],[.76,.341],[.648,.323]];i(Q6,24,s.length-1,(o,r,a,c)=>[Ts(Kr*o)*s[c][0],As(Kr*o)*s[c][0],s[c][1]]),n(Hn,.665,.582,.331,.342),n(ha,.59,.586,.34,.17),n(yf,0,.667,.17,.17),n(ha,.182,.504,.204,.204);for(let o=0;o<5;o++){let r=Kr*o/5;for(let a of la){let c=(l,h,f)=>{let d=.132+h*.481,u=r+(a*.269+.057*(2*l-1))*h+.089*(2*l-1);return[d*Ts(u),d*As(u),.372-.047*h+f]};i(Mf,1,3,(l,h)=>c(l,h,0));for(let l of[0,1])i(ha,1,3,(h,f)=>c(l,f,-h*.067))}e(Wt,.117*Ts(r),.117*As(r),.379,.024,.024,.017,4,3)}return n(Hn,.163,.163,.219,.376),n(Mf,.163,0,.376,.376),n(Wt,.064,0,.381,.381),t()}var X0=[14671829,3293524,9935258,8135460,3422270,11510938,1912884,14145491,2898251,11911107,2433829,14934231,3489099,5725795,1590864];function tv(i){let e=new Za({side:It,vertexColors:!0,clearcoat:1,clearcoatRoughness:.18});return e.customProgramCacheKey=()=>"automotive-"+Number(i),e.onBeforeCompile=t=>{t.vertexShader=`attribute vec4 coat;
  attribute vec3 enamel, motor;
  varying vec4 vCoat;
  varying vec3 vLamp;
  `+t.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
    vCoat=coat;vLamp=vec3(0.);
    if(coat.w==1.) vColor.rgb*=enamel;
    bool blink=motor.y*position.z>0.;
    if(coat.w==2.||coat.w==3.){
     float running=coat.w==2.?${i?"2.25":".086"}:0.;
     vLamp=vec3(1.,.019,.007)*(running*motor.z+motor.x*(coat.w==2.?2.3:1.7));
     if(blink&&coat.w==2.)vLamp=vec3(3.85,1.17,.03);
    }
    if(coat.w==4.&&blink)vLamp=vec3(4.2,1.27,.019);
    if(coat.w==5.)vLamp=vec3(1.,.959,.927)*motor.z*${i?"5.58":".69"};
  `),t.fragmentShader=`varying vec4 vCoat;varying vec3 vLamp;
`+t.fragmentShader.replace("#include <roughnessmap_fragment>",`
    float roughnessFactor=vCoat.x;
    #ifdef USE_ROUGHNESSMAP
      float paintGrain=texture2D(roughnessMap,vRoughnessMapUv).g/${(e.userData.coatMean??1).toFixed(5)};
      roughnessFactor=clamp(roughnessFactor*paintGrain,.045,1.);
    #endif
   `).replace("#include <metalnessmap_fragment>","float metalnessFactor=vCoat.y;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vLamp;").replace("#include <lights_physical_fragment>",Qe.lights_physical_fragment.replace("material.clearcoat = clearcoat;","material.clearcoat = vCoat.z;"))},e}function nv(i){let e=new Ci({transparent:!0,depthWrite:!1,side:Ti,polygonOffset:!0,polygonOffsetFactor:-.7,polygonOffsetUnits:-2});return e.customProgramCacheKey=()=>"car-pools-"+Number(i),e.onBeforeCompile=t=>{t.vertexShader=`attribute vec3 motor;attribute vec4 dims;varying vec2 road;varying vec4 shape;varying vec3 lamps;varying vec2 carProjection;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    road=position.xz;shape=dims;lamps=motor;
    vec2 projected=vec2(1.47,-1.09)/${i?".57":"1.36"};
    carProjection=vec2(dot(instanceMatrix[0].xz,projected),dot(instanceMatrix[2].xz,projected))/dot(instanceMatrix[0].xz,instanceMatrix[0].xz);`),t.fragmentShader=`varying vec2 road;varying vec4 shape;varying vec3 lamps;varying vec2 carProjection;
   float sweptProfile(vec2 p,vec2 dim,vec2 d){
    vec2 q=abs(p)-dim-abs(d);
    vec2 norm=normalize(vec2(-d.y,d.x));
    float edge=abs(dot(p,norm))-dot(dim,abs(norm));
    float left=abs(p.x-p.y)-abs(d.x-d.y)-dim.x-dim.y+.215;
    float right=abs(p.x+p.y)-abs(d.x+d.y)-dim.x-dim.y+.215;
    return max(max(q.x,q.y),max(edge,.7071*max(left,right)));
   }
  `+t.fragmentShader.replace("#include <color_fragment>",`
    vec2 q=abs(road);
    vec2 b=q/shape.xy;
    float edge=length(pow(b,vec2(2.)));
    float body=.77*(1.-smoothstep(.62,1.318,edge))*(1.-smoothstep(.91,1.043,b.x));
    vec2 rubber=(q-shape.zw)/vec2(.386,.228);
    float contact=.91*exp(-dot(rubber,rubber));
    // Sweep each cross section analytically along the parallel sun rays.
    float bodyCast=sweptProfile(road-carProjection*.562,shape.xy-vec2(.073,.047),carProjection*.397);
    float topCast=sweptProfile(road+vec2(.349,0.)-carProjection*1.113,shape.xy-vec2(.985,.159),carProjection*.363);
    float projected=(1.-smoothstep(-.153,.213,min(bodyCast,topCast)))*${i?".165":".466"};
    diffuseColor=vec4(.002,.0025,.003,max(projected,max(contact,body)));
    if(lamps.z>.5){
     float ahead=road.x-shape.x,back=-road.x-shape.x;
     float wid=.44+.198*max(0.,ahead);
     vec2 offset=(road.y+vec2(-.537,.537))/wid;
     vec2 cones=exp(-offset*offset);
     float beam=(cones.x+cones.y)*smoothstep(.04,2.9,ahead)*(1.-smoothstep(3.,12.4,ahead));
     float small=exp(-pow(abs((q.y-.48)*1.27),2.))*smoothstep(.06,.74,back)*(1.-smoothstep(.6,3.1,back));
     ${i?`if(beam>.001)diffuseColor=mix(diffuseColor,vec4(.82,.83,.91,.15*beam),smoothstep(.01,.23,beam));
     if(small>.001)diffuseColor=mix(diffuseColor,vec4(.79,.029,.009,(.091+.132*lamps.x)*small),smoothstep(.01,.23,small));`:""}
    }
    if(diffuseColor.a<.002) discard;
   `)},e}function Z0(i,e,t=!1){let n=new mn;if(n.name="Curbside",e===16)return n;let{PI:s}=Math,o=i.x/2,r=i.z/2,a=[1,-1],c=[],l=[],h=[0,0,0],f=[],d=15711+e*2341;function u(){return(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296}function m(V,B,L,q=!1,w=-.26){let R=c.length,P=(R*7+e*3+Math.floor(u()*2))%3,O=new Ie(X0[(R*7+e*23+Math.floor(R/5)*2)%X0.length]),k=.974+u()*.059,[X,K,D,W]=Sf[P],Z={j:R,x:V,z:B,yaw:L,roadY:w,scale:k,color:O,length:X,width:K,axle:D*k,wheel:W*k,type:P,b:h[P]++,seed:u()*43,active:q};return c.push(Z),q||l.push(Z),Z}for(let V=-4;V<=4;V++)Math.abs(V)<2||Math.abs(V*7.4)<o*.49||u()>.25&&m(V*7.4,r+7.46,s);for(let V of a){if(e<=10&&V<0)continue;let B=V>0?5:4,L=[];for(let R=0;R<B;R++)L.push(m(0,0,0,!0));let q=4.1+u()*2.1,w=e===4?87:18+e*11+V*7;f.push({drive(R,P,O){for(let k=0;k<B;k++){let X=L[k],K=P*q,D=V*(94-(w+K+k*188/B+X.seed*.14)%188);O(X,D,r+(V>0?10.5:13.6),V>0?s:0,K/X.wheel,0,0,0)}}})}let x=tv(t);function g(V,B,L,q,w=!1){let R=new fs(B,L,q);return R.receiveShadow=!0,R.frustumCulled=!1,R.name=V,R.instanceMatrix.setUsage(Br),w&&B.setAttribute("enamel",new hs(new Float32Array(q*3),3)),B.setAttribute("motor",new hs(new Float32Array(q*3),3).setUsage(Br)),B.addEventListener("dispose",()=>R.dispose()),n.add(R),R}let p=h.map((V,B)=>V?g(["Sedans","Crossovers","Hatchbacks"][B],z0(B),x,V,!0):null),b=g("Wheels",Y0(),x,c.length*4,!0),_=new us(t?23:9.1,t?12:7).rotateX(-s/2).translate(t?4.84:0,.018,0);_.setAttribute("dims",new hs(new Float32Array(4*c.length),4));let S=g("Tire shadows and driving lights",_,nv(t),c.length);S.receiveShadow=!1,S.renderOrder=2,S.userData.skipAO=!0;for(let V of c){let{j:B,color:L,length:q,width:w,axle:R,scale:P,b:O,type:k}=V;p[k].geometry.attributes.enamel.setXYZ(O,L.r,L.g,L.b),_.attributes.dims.setXYZW(B,q,w,R/P,w-.073)}let A=new De,v=new De,T=new De,C=new z;function y(V,B,L,q,w=0,R=0,P=0,O=0){let{j:k,b:X,type:K,scale:D,active:W}=V,Z=p[K],[,,j,te]=Sf[K];A.makeRotationY(q).scale(C.setScalar(D)).setPosition(B,V.roadY,L),Z.setMatrixAt(X,A),S.setMatrixAt(k,A),Z.geometry.attributes.motor.setXYZ(X,P,O,+W),_.attributes.motor.setXYZ(k,P,O,+W);let de=4*k;for(let Ae of a)for(let Y of a){let fe=Ae===1?R:0;v.makeRotationY(fe+(Y<0?s:0)).setPosition(Ae*j,te,Y*(V.width-.077)),T.makeRotationZ(-Y*w).scale(C.setScalar(te)),b.setMatrixAt(de++,v.multiply(T).premultiply(A))}}for(let V of l)y(V,V.x,V.z,V.yaw);let M=0;function E(V){M+=V;for(let B of f)B.drive(V,M,y);for(let B of n.children)B.instanceMatrix.needsUpdate=!0,B.geometry.attributes.motor.needsUpdate=!0}E(0),n.userData.environment=V=>{x.envMap=V,x.envMapIntensity=t?.87:1.02,x.needsUpdate=!0};let U=new De,I=new Os,G=new ei(new z(-o-18,-.27,-r-18),new z(o+18,1.56,r+18));return n.userData.step=(V,B)=>!n.visible||B&&(G.distanceToPoint(B.position)>240||(B.updateMatrixWorld(),I.setFromProjectionMatrix(U.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse)),!I.intersectsBox(G)))?!1:(E(Math.max(0,Math.min(.17,V))),!0),n}var{sin:et,cos:un,sqrt:iv,PI:ua,abs:Gd,min:sv,max:fa,atan2:rv,acos:K0}=Math,kd=2*ua,{lerp:J0,clamp:jr,smoothstep:Jr}=Kt,or=[-1,1],zn=(i,e)=>new Ie(i).multiplyScalar(e),ji=3482656,bf=11768147,ov=2106155,Af=15262417,j0=[12088402,14787969,9131072,13470051,15646112,6897459,12353111,14130560],Q0=[[9922376,Af,3159617,ji],[2371903,13420718,4537911,15130058],[6957113,1710623,2368819,2104093],[13748398,6107686,5069412,7492154],[2443587,14537916,3289911,13284760],[5525058,13019793,3425108,2301984],[4081236,Af,2368812,2170401],[7754054,12891028,3223610,6044201],[3420729,9988172,4410201,2760992],[8409656,15459288,12891802,ji],[4610148,15854040,2303014,11708821],[3225915,13415838,7364946,2433317]],$0=[2169624,3548442,1512728,4335649,8872774,6971998,2826266,10517848];function av(){let i=[],e=0,t=0,n=32768,s=new Float32Array(n*3),o=new Float32Array(n*3),r=new Uint16Array(n*4),a=new Float32Array(n*4),c=new Uint32Array(n*6);function l(g,p){let b=new g.constructor(p);return b.set(g),b}function h(g,p,b,_=0){let S=new Io,A=g?.userData.origin;return S.position.set(p,b,_),S.userData.origin=S.position.clone(),g&&(g.add(S),S.position.sub(A)),S.userData.key=i.length,i.push(S),S}function f(g,p,b,_,S,A=S,v=!1){let T=e;T+g*(p+1)>n&&(n=Math.max(T+g*(p+1),2*n),s=l(s,3*n),o=l(o,3*n),r=l(r,4*n),a=l(a,4*n),c=l(c,6*n));let C=new Ie(b);for(let y=0;y<=p;y++)for(let M=0;M<g;M++){let[E,U,I,G=0,V=1]=_(M*kd/g,y/p,y),B=e*3,L=e++*4;if(s[B]=E,s[B+1]=U,s[B+2]=I,o[B]=C.r*V,o[B+1]=C.g*V,o[B+2]=C.b*V,r[L]=S.userData.key,r[L+1]=A.userData.key,a[L]=1-G,a[L+1]=G,y){let q=T+(y-1)*g+M,w=T+(y-1)*g+(M+1)%g;c[t++]=q,c[t++]=v?w+g:w,c[t++]=v?w:w+g,c[t++]=q,c[t++]=v?q+g:w+g,c[t++]=v?w+g:q+g}}}function d(g,p,b,_,S,A,v,T,C=8,y=5,M=0,E=0){f(C,y,p,(U,I)=>{let G=ua*(I-.5)*.983,V=un(G),B=A*V*et(U),L=v*et(G),q=T*V*un(U),w=L*un(E)-q*et(E);return[b+B*un(M)-w*et(M),_+w*un(M)+B*et(M),S+q*un(E)+L*et(E),0,.845+.155*et(G)]},g)}function u(g,p,b,_,S=g,A=12,v=0){f(A,_.length-1,p,(T,C,y)=>{let[M,E,U,I=0,G=0,V=1,B=0]=_[y],L=et(T*4+1.4*M)*.47+et(M*57+T*2+.4)*.29+et(125*M+et(T)*2)*.21,q=1+v*L;return[b+B+E*et(T)*q,M,U*un(T)*q+I,G,V*(1+v*1.55*L)]},g,S)}function m(g,p,b,_,S){let A=new z(...b),v=new z(..._),T=v.clone().sub(A).normalize(),C=T.clone().cross(new z(0,0,1));C.length()<.01&&C.copy(T).cross(new z(1,0,0)),C.normalize().multiplyScalar(S);let y=C.clone().cross(T);f(5,1,p,(M,E)=>A.clone().lerp(v,E).addScaledVector(C,et(M)).addScaledVector(y,un(M)).toArray(),g,g,!0)}function x(){let g=new gt;g.setIndex(new Rt(e<=65535?new Uint16Array(c.subarray(0,t)):c.subarray(0,t),1));for(let[_,S,A]of[["position",s,3],["color",o,3],["skinIndex",r,4],["skinWeight",a,4]])g.setAttribute(_,new Rt(S.subarray(0,e*A),A));g.computeVertexNormals();let p=new qa(i),b=new _r(g,new In({vertexColors:!0,roughness:.78,metalness:.018,side:It}));b.name="Passersby",b.frustumCulled=!1,b.receiveShadow=!0;for(let _ of i)_.parent||b.add(_);return b.bind(p),g.addEventListener("dispose",()=>p.dispose()),b}return{bone:h,grid:f,oval:d,loft:u,seam:m,end:x}}function lv(i,e,t){let{grid:n,oval:s,loft:o,seam:r}=i,{tone:a,hair:c,fem:l,style:h,eyewear:f,age:d}=t,u=zn(a,.54),m=zn(c,.38),x=l?10047302:zn(a,.644),g=.038,p=l?.96:1.024,b=[[1.532,.016,.022,.069,.52],[1.541,.038,.046,.048,.66],[1.56,.057,.072,.024,.81],[1.584,.067,.086,.011,.95],[1.604,.073,.091,.004,.91],[1.619,.077,.093,.001,.96],[1.634,.079,.094,.002,1],[1.651,.078,.096,.003,.92],[1.669,.078,.099,.003,1],[1.689,.081,.099,.002,1],[1.718,.079,.096,-.002,1],[1.747,.069,.081,-.003,1],[1.764,.047,.052,-.005,.94],[1.772,.022,.023,-.005,.93],[1.773,.002,.003,-.005,1]];n(22,b.length-1,a,(A,v,T)=>{let[C,y,M,E,U]=b[T],I=et(A)*y*p,G=un(A)*M+g+E;if(un(A)>.45){let V=Math.exp(-((Gd(I)-.031)**2)/192e-6-(C-1.65)**2/137e-6);G-=.009*V,U*=1-.247*V,!l&&T<=2&&h%2===1&&(U*=.64)}return[I,C,G,0,U]},e),o(e,a,0,[[1.602,.007,.004,.137,0,.6],[1.61,.012,.013,.145,0,.7],[1.618,.012,.011,.151],[1.628,.008,.011,.147],[1.652,.007,.008,.137],[1.672,.009,.006,.131]],e,8),s(e,x,0,1.582,.135,.02,.0046,.004,9,4),s(e,zn(x,1.29),0,1.577,.135,.018,.0035,.004,9,4);for(let A of or){s(e,a,.012*A,1.611,.144,.006,.005,.007,6,4),s(e,a,.077*A,1.624,.027,.009,.028,.014,8,5,-.116*A),s(e,u,.084*A,1.629,.028,.003,.014,.009,6,4),l&&h%3!==1&&s(e,bf,.082*A,1.597,.033,.004,.008,.004,6,4);let v=A*.031;s(e,u,v,1.648,.123,.017,.007,.006,8,4,0,0),s(e,14665646,v,1.649,.126,.015,.004,.005,8,4),s(e,2497559,v,1.649,.131,.005,.005,.0021,6,4),r(e,m,[A*.019,1.653,.132],[A*.047,1.654,.122],.0015),r(e,zn(c,.69),[A*.013,1.667,.141],[A*.039,1.673,.131],.003),r(e,zn(c,.69),[A*.039,1.673,.131],[A*.059,1.666,.111],.0023),f&&(s(e,1974307,v*1.14,1.648,.144,.035,.022,.0063,10,5),s(e,3095104,v*1.14,1.649,.146,.031,.018,.0051,10,5),r(e,m,[A*.068,1.656,.144],[A*.081,1.648,.033],.003))}f&&r(e,m,[-.02,1.652,.145],[.02,1.652,.145],.003);let _=l&&h%3!==1,S=h%3===1;if(n(24,11,c,(A,v)=>{let T=un(A),C=et(A),y=J0(_?1.499:1.571,S?1.721:1.704,Jr(T,-.33,.607))-.007*et(3*A)+.017*et(A)*et(A),M=J0(y,1.797,v),E=fa(0,(M-1.689)/.108),U=iv(fa(1e-4,1-E*E))*(1.036+.023*et(A*9+v*2)+.022*et(6*A-v*4))*(_?1:1-.191*(1-Jr(M,1.55,1.643))*(1-Jr(T,-.53,.24)));return[.091*C*U*p+.004*v,M,g-.004+U*.113*T,0,.78+.19*v+.081*un(A*10+v*2)]},e),_)for(let A of or)for(let v=0;v<4;v++){let T=1.33+v*.458;s(e,zn(c,.86+.097*v),A*.077*et(T),1.571-v*.012,g+.084*un(T)-.021,.027,.146,.035,7,6,A*.066,.206)}else l?s(e,c,0,1.691,-.072,.054,.059,.053,12,7):h%3===0?s(e,c,-.009,1.736,.076,.081,.044,.063,11,6,.125):d<.2&&s(e,zn(c,1.27),0,1.757,.014,.087,.052,.103,11,6)}function cv(i,e,t){let{bone:n,oval:s,loft:o,seam:r}=i,{style:a,idle:c}=t,[l,h,f,d]=Q0[a%Q0.length],u=t.fem,m=e(),x=j0[Math.floor(e()*j0.length)],g=$0[Math.floor(e()*$0.length)],p=(u?.896:.963)+e()*.092,b=a%3!==0,_=a%4===1,S=!t.dusk&&e()<.33,A=n(null,0,0),v=n(A,0,.923),T=n(v,0,1.074),C=n(T,0,1.517,.019),y=[],M=[],E=u?.166:.192,U=u?.097:.094,I=u?.908:1.008;lv(i,C,{tone:x,hair:g,fem:u,style:a,eyewear:S,age:m}),o(T,x,0,[[1.414,.068,.064,.013,0,.52],[1.485,.055,.061,.013],[1.546,.049,.058,.021,.61,.69],[1.589,.053,.056,.022,1,.44]],C);let G=b?.894:.946;if(o(v,f,0,[[.807,.092,.067,-.017,0,.44],[.856,.162,.11,-.022,0,.71],[.94,.17,.113,-.02,0,.78],[1.028,.142,.102,-.012,0,.48]],v,13,.045),o(v,l,0,[[G,.205,.141,-.009,0,.6],[G+.015,.21,.144,-.008,0,.78],[.985,.198,.135,-.009,.06],[1.05,.179*I,.129,-.01,.22,.8],[1.079,.182*I,.121,-.014,.48],[1.149,.162*I,.115,-.013,.81],[1.253,.184*I,.127,0,1],[1.337,.202*I,.136,.009,1],[1.398,.207*I,.123,.002,1],[1.443,.211*I,.097,-.003,1],[1.477,.133*I,.083,.008,1],[1.503,.064,.071,.014,1,.81],[1.488,.038,.051,.018,1,.51]],T,16,.041),b){o(T,h,0,[[1.106,.011,.014,.104],[1.214,.034,.025,.109],[1.331,.067,.032,.119],[1.412,.073,.021,.114],[1.487,.046,.026,.073]],T,10),r(T,zn(l,.716),[0,1.106,.113],[0,.871,.131],.004);for(let V of or)r(T,zn(l,1.18),[V*.011,1.136,.123],[V*.089,1.387,.137],.015),r(T,zn(l,.84),[V*.089,1.387,.137],[V*.061,1.478,.089],.019),r(v,zn(l,.54),[V*.083,1.001,.095],[V*.141,1.063,.06],.005);for(let V=0;V<3;V++)s(v,bf,.012,.941+V*.065,.127,.006,.006,.005,6,3)}else o(T,zn(l,.64),0,[[1.464,.093,.083,.008],[1.494,.093,.085,.012],[1.508,.069,.066,.013]],T);if(_){s(T,ji,0,1.23,-.163,.151,.224,.101,12,8),s(T,zn(ji,1.49),0,1.169,-.231,.136,.107,.058,10,6);for(let V of or){let B=V*.121;r(T,ji,[B,1.068,-.165],[B,1.484,-.053],.023),r(T,ji,[B,1.484,-.055],[B,1.438,.093],.022),r(T,ji,[B,1.438,.093],[B,1.304,.132],.021),r(T,ji,[B,1.304,.132],[B*1.3,1.124,-.066],.019)}}if(u&&a%2===0){let V=a===2?12624514:10570810;o(T,V,0,[[1.4,.104,.101,.034,0,.65],[1.453,.109,.106,.027],[1.481,.102,.108,.021,0,.82],[1.521,.082,.088,.011]],T,14,.079),s(T,V,.061,1.324,.14,.041,.159,.022,7,5,-.37,.082)}for(let V of or){let B=U*V,L=E*V,q=n(v,B,.923),w=n(q,B,.493),R=n(w,B,.075),P=n(T,L,1.408),O=n(P,L,1.122),k=n(O,L,.864);if(y.push({upper:P,elbow:O,hand:k,s:V}),M.push({thigh:q,knee:w,foot:R,s:V}),o(w,f,B,[[.092,.047,.048,-.003,0,.61],[.113,.063,.066,-.006],[.135,.069,.063,-.01,0,.76],[.147,.062,.064,-.004],[.197,.061,.059,-.009],[.332,.078*I,.086,-.022],[.414,.074*I,.067,-.013,0,.83],[.476,.073*I,.077,.004,.3],[.503,.072*I,.082,.006,.591],[.553,.078*I,.077,.003,.922],[.681,.087*I,.093,.005,1],[.805,.097*I,.106,.001,1,.929],[.878,.094*I,.114,-.014,1,.81],[.94,.074,.089,-.017,1,.61]],q,12,.075),o(R,d,B,[[.018,.059,.136,.056,0,.45],[.047,.061,.142,.056],[.067,.061,.134,.057],[.082,.053,.084,.012],[.111,.047,.062,-.005],[.136,.046,.049,-.009,0,.61]],R,12),o(R,d===Af?Af:ov,B,[[.001,.058,.134,.056,0,.4],[.016,.062,.145,.056],[.024,.061,.144,.056]],R,12),a%2===1)for(let X=0;X<3;X++)r(R,h,[B-.028,.109-.008*X,.058+X*.016],[B+.028,.109-.008*X,.058+X*.016],.0024);o(O,l,L,[[.855,.038,.041,0,0,.55],[.868,.048,.052],[.904,.047,.051,0,0,.7],[.929,.052,.055],[1.014,.058,.064,-.005],[1.085,.056,.063,-.003,.093,.81],[1.122,.059,.066,-.002,.481],[1.169,.061,.066,0,.872],[1.266,.072*I,.079,.002,1],[1.371,.074*I,.085,0,1],[1.422,.069*I,.081,0,1],[1.455,.046,.06,0,1],[1.466,.016,.023,0,1]],P,10,.073),o(k,x,L,[[.761,.023,.039],[.802,.026,.041],[.852,.027,.031],[.893,.031,.034]],k,8);for(let X=0;X<4;X++)s(k,x,L-.013*V,.745-(X===1||X===2?.006:0),-.029+.018*X,.012,.044,.011,5,4,-V*.26);if(s(k,x,L-.014*V,.802,.038,.014,.044,.014,6,4,V*.29,-.51),a%3===1&&V<0&&o(k,bf,L,[[.839,.033,.039],[.857,.033,.039]],k,8),V===1&&a%4===2){s(k,ji,L+.037,.496,.014,.064,.143,.172,11,7);for(let X of or)r(k,ji,[L+.036,.595,.121*X],[L,.753,0],.009);s(k,bf,L+.102,.534,.021,.005,.011,.027,6,4)}}return{root:A,hips:v,back:T,head:C,arms:y,legs:M,scale:p,slot:t}}function hv(i,e,t){function s(o,r){return[154/2-((o-i+1.45+154/2)%154+154)%154,e+t,-ua*.5+(r<0?ua:0)]}return{L:154,path:s}}function fv(i,e){let t=new us(1,1).rotateX(-ua/2),n=new Ci({color:591880,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});n.onBeforeCompile=l=>{l.vertexShader=`varying vec2 contact;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
contact=position.xz*2.;`),l.fragmentShader=`varying vec2 contact;
`+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   diffuseColor.a*=${e?".38":".49"}*(1.-smoothstep(.0,1.,dot(contact,contact)));`)},n.customProgramCacheKey=()=>"shoeprints"+Number(e);let s=new De,o=new z,r=new fs(t,n,i*3);r.name="Footfall",r.frustumCulled=!1,r.renderOrder=2,r.userData.skipAO=!0,t.addEventListener("dispose",()=>r.dispose());function a(l,h,f,d,u,m,x){s.makeRotationY(u).scale(o.set(m,1,x)).setPosition(h,f,d),r.setMatrixAt(l,s)}function c(l,h,f,d,u,m,x){let g=un(u),p=et(u);for(let _=0;_<2;_++){let{x:S,z:A,h:v}=x[_],T=m*jr(1-v*3.51,.21,1);a(3*l+_,h+m*(S*g+p*A),f+.009,d+m*(A*g-p*S),u,.29*T,.612*T)}let b=e?.214:.716;a(3*l+2,h+m*b*.72,f+.008,d-m*b*.53,-.93,.785*m,(1.13+2.19*b)*m)}return{o:r,feet:c}}function uv(i,e,t,n){let{root:s,hips:o,back:r,head:a,arms:c,legs:l,scale:h,slot:f}=i,{idle:d,phase:u,pace:m,dir:x}=f,g=e+u*7,p=d?0:m*e,[b,_,S]=d?[f.x,f.z,f.angle]:f.route.path(f.start+x*p,x);s.position.set(b,f.y,_),s.rotation.y=S,s.scale.setScalar(h);let A=.626+.039*et(u*11),v=(u+p/(2*A*h))%1,T=kd*v,C=et(g*1.648);o.position.y=d?.917+.0012*C:.902-.0195*un(T*2),o.position.x=d?.024*et(g*.57):.022*et(T),r.rotation.z=d?.025*et(g*.57):-.029*et(T),r.rotation.y=d?.086*et(g*.998):-.082*un(T),r.rotation.x=.032+.008*C,a.rotation.y=.18*et(g*.817)+.076*un(g*1.9)+.045*un(T),a.rotation.x=.028+.048*et(g*1.043)+.018*et(T*2);let y=[];for(let M=0;M<2;M++){let{s:E,thigh:U,knee:I,foot:G}=l[M],{upper:V,elbow:B,hand:L}=c[M],q=(v+M*.5)%1,w,R=0,P=0;if(d)w=E*(.044+.023*et(u*4));else{let Ae=(q-.59)/.41000000000000003,Y=Jr(q,.396,.59);w=A*(.478-2*q),P=.794*Y-.12*(1-Jr(q,0,.087)),R=.121*Y+.009*(1-Jr(q,0,.067)),q>.59&&(w+=2*A*Ae*Ae*(3-2*Ae),P=.794-.914*Jr(Ae,.113,.894),R=.121*(1-Ae)+.064*et(ua*Ae)+.009*Ae)}let O=o.position.y-.075-R,k=jr(Math.hypot(O,w),.15,.84799),X=.43,K=.418,D=rv(w,O)+K0(jr((X*X+k*k-K*K)/(2*X*k),-1,1)),W=K0(jr((k*k-X*X-K*K)/(2*X*K),-1,1));U.rotation.x=-D,I.rotation.x=W,G.rotation.x=P+D-W,U.rotation.z=E*(d?.038:-.021)-o.position.x*.919,G.rotation.y=E*.068,y.push({x:E*(d?.129:.079),z:w+.049,h:R});let Z=f.style%4===2&&E>0,j=d?.056*et(g*1.091+E):.326*un(kd*q-.31);if(V.rotation.x=Z?.084+.34*j:.118+j,V.rotation.z=E*(Z?.202:.116+.026*et(g*1.387+E)),B.rotation.x=Z?-.133:-.257-.153*fa(0,-j*3),d&&!Z&&(f.style+M)%3===1){let te=.5+.5*et(g*1.6+M);V.rotation.x=-.144*te,B.rotation.x=-.78-.607*te,B.rotation.y=-E*.639}L.rotation.x=.088*et(T+E)}t.feet(n,b,f.y,_,S,h,y)}function em(i,e,t=!1){let n=new mn;n.name="Sidewalk",n.userData.step=()=>!1;let s=i.x*.5,o=i.z*.5,r=e===5?9.4:0,a=[3,4,5,16,17,20].includes(e),c=31261+e*1287,l=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,h=av(),f=[];function d(_){let S=f.length;f.push(cv(h,l,{style:(e*7+S*5)%12,fem:(e+S)%2===1,dusk:t,y:-.004,phase:l(),..._}))}function u(_,S,A){for(let v of or)d({idle:!0,x:_+.561*v,z:S+.11*v,y:A,angle:-v*1.798+.19*l()})}let m=jr(r+4.31,-s+2,s-1.88);u(m,o+.798,-.004),a&&u(jr(r-4.19,-s+2,s-2),o+.826,-.004),s>13&&u(-s*.43,o+20.103,-.049);for(let _ of or){let S=hv(s,o,_>0?1.779:2.589),A=_>0?1.167+.08*l():1.287+.131*l(),v=S.L>360?6:4;for(let T=0;T<v;T++){let C=T===0?s-1.45-jr(r+_*(a?2.41:3.64),-s+2.5,s-2.5):s-1.45+S.L*((T+.33*(l()-.5))/v);d({route:S,dir:_,start:C,pace:A,fem:(e+T+ +(_>0))%2===1})}}let x=h.end(),g=fv(f.length,t);n.add(x,g.o);let p=0;function b(){for(let _=0;_<f.length;_++)uv(f[_],p,g,_);g.o.instanceMatrix.needsUpdate=!0}return b(),n.userData.step=(_,S)=>{if(!n.visible||_<=0)return!1;if(S){let{x:A,y:v,z:T}=S.position;if(Math.hypot(fa(0,Gd(A)-s-23),fa(0,v-2),fa(0,Gd(T)-o-23))>181)return!1}return p+=sv(.17,_),b(),!0},n}var dv=Math.PI*2,{sin:Tf,cos:tm,max:A9,min:pv}=Math,mv=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;var nm="#514438",Qr="#26313a",Hd="#b5a596",gv="#726e69";function Wd(i,e,t=1){for(let n of i.children){let s=n.material,o=s.name;o.includes("neon")&&(s.emissiveIntensity=e?2.42*t:.1),o.includes("glass")&&(s.roughness=.22,s.metalness=.48,(o==="warmglass"||o==="lightglass")&&(s.emissive.set(o==="warmglass"?16758381:11525887),s.emissiveIntensity=e?.68:.062))}return i}function zd(i,e,t,n,s,o=!1){let r=[],a=[],c=[],l=[],h=[],f=(s()-.5)*1.62,d=(s()-.5)*1.77;function u(y,M,E,U,I,G,V,B,L,q){return r.push(y,M,E),a.push(U,I,G),c.push(V.r*B,V.g*B,V.b*B),h.push(L,q),r.length/3-1}function m(y,M,E,U){l.push(y,M,E,y,E,U)}let x=o?7:12,g=Math.floor(n/(o?.58:.16)),p=new Ie("#ac9d89"),b=y=>e+f*(2*y-y*y),_=y=>t+d*y*y;for(let y=0;y<=g;y++){let M=y/g,E=.155+.156*Math.exp(-M*27)+.037*(1-M)+.021*s();for(let U=0;U<=x;U++){let I=U*dv/x,G=tm(I),V=Tf(I),B=u(b(M)+G*E,n*M-.02,_(M)+V*E,G,.06,V,p,(.72+s()*.32)*(.39+.61*pv(M*11,1)),U/x,M*n);U&&y&&m(B-x-2,B-1,B,B-x-1)}}let S=o?15:23,A=["#54823c","#2e693b","#94a249","#426a32","#66853d","#849749","#6b7430"].map(y=>new Ie(y));for(let y=0;y<S;y++){let M=y*2.399+s()*.32,E=tm(M),U=Tf(M),I=y/S,G=.85+s()*.25,V=(1.76+Tf(I*2.46)*1.98)*G,B=2.9-4.36*I,L=.9+1.42*I,q=o?11:29,w=A[Math.floor(s()*A.length)],R=O=>[b(1)+E*V*O,n+B*O+L*O*(1-O)-I*.19-.08,_(1)+U*V*O],P=(O,k,X,K,D)=>u(O[0],O[1],O[2],E*k-U*X,.75,U*k+E*X,w,D,K,X);for(let O=0;O<q;O++){let k=O/q,X=(O+1)/q,K=Tf(Math.PI*(k*.87+.076)),D=R(k),W=R(X),Z=P([D[0]-.026*U,D[1],D[2]+.026*E],0,0,k,.83);P([W[0]-.026*U,W[1],W[2]+.026*E],0,0,X,.94),P([W[0]+.026*U,W[1],W[2]-.026*E],0,0,X,.88),P([D[0]+.026*U,D[1],D[2]-.026*E],0,0,k,.79),m(Z,Z+1,Z+2,Z+3);for(let j of[-1,1]){let te=j*K*(.35+.29*s()),de=K*(.25+.33*s()),Ae=(.185+I*.37)*K*(.67+s()*.71),Y=[D[0]+E*de-U*te,D[1]-Ae,D[2]+U*de+E*te],fe=(.47+s()*.68)*(.59+I*.32),ce=.17+.34*s(),ae=P(D,.22,j*ce,k,fe);P(Y,.61,j*.47,X,fe*1.21),P([Y[0]+E*.058,Y[1]-.063,Y[2]+U*.058],.69,j*.5,X,fe*.83),P(W,.16,j*ce,X,fe*.79),m(ae,ae+1,ae+2,ae+3)}}}let v=new gt;for(let[y,M,E]of[["position",r,3],["color",c,3],["normal",a,3],["uv",h,2]])v.setAttribute(y,new tt(M,E));v.setIndex(l);let T=new In({vertexColors:!0,side:It,roughness:.84});T.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 if(abs(vUv.y)>1.)diffuseColor.rgb*=.77+.155*smoothstep(.11,.18,fract(vUv.y*6.1));`)},T.defines={USE_UV:""};let C=new At(v,T);C.castShadow=!o,C.receiveShadow=!0,C.name="Coconut palm",i.add(C)}function xv(i,e,t,n,s){let o=i.box,r=i.cyl,a=i.beam;for(let c=0;c<3;c++){let l=e+n*c*2.6;r(l,.727,t,.483,.47,.061,"#ceb8a1",18),r(l,.359,t,.051,.051,.697,nm,10),r(l,.03,t,.31,.33,.06,Qr,14),r(l,.817,t,.05,.068,.147,"neon#ffd192",8);for(let h of[-1,1]){let f=l+.734*h;o(f,.482,t,.46,.067,.439,"#b68250");for(let d of[-1,1])a([f-.161*h,0,t+d*.174],[f-.161*h,.48,t+d*.174],.031,.032,Qr),a([f+.145*h,0,t+d*.174],[f+.263*h,.91,t+d*.174],.031,.032,Qr);for(let d=0;d<4;d++)o(f+.229*h,.661+d*.078,t,.031,.055,.43,"#aa794e")}}}function vv(i,e,t){let n=i.cyl;n(e,2.29,t,.059,.103,4.59,Qr,12),n(e,.32,t,.141,.25,.714,Qr,12);for(let s of[3.8,4.1,4.54])n(e,s,t,.144,.144,.058,"bronze",12);i.ball(e,4.83,t,.563,.624,.563,"neon#ffdd9d"),n(e,5.14,t,.05,.197,.12,Qr,12)}function im(i,e){let t=new mn,n=Jo(),s=n.box,{id:o,w:r,d:a}=i,c=a/2,l=r/2,h=Jo(!0),f=o<=10,d=o===16,u=mv(o*191+83),m="#c3b7a9";s(0,-.45,0,560,.383,520,gv),s(0,-.1375,0,199,.275,a+12.24,Hd),s(0,-.1425,c+31.12,199,.232,26.4,Hd),d&&s(0,-.138,c+12,199,.269,18,Hd),f&&(s(0,-.14,c+59,230,.25,67,"#586c45"),s(0,-.14,c+101,280,.207,33,"#e5c99a"),s(0,-.168,c+178,900,.28,130,"#215365"));for(let v of[-1,1]){let T=v*c;for(let C=-36;C<=36;C++)s(C*2.48,.002,T+v*3.025,.009,.005,6.02,"#61534b"),s(C*2.48,-.038,c+20.72,.011,.024,5.5,"#61534b"),s(C*2.48,-.111,T+v*6.118,2.45,.247,.198,m),(v===-1||!d)&&(s(C*2.48,-.25,T+v*12.053,1.51,.006,.071,"#e6c98e"),s(C*2.48,-.248,T+v*8.679,2.27,.006,.073,"#e3dbca"));for(let C of[2.24,4.44,5.81])s(0,.003,T+v*C,177,.004,.011,"#715b4e")}for(let v=-5;v<=5;v++)s(l+8.54,-.247,c+12+v*.979,2.71,.014,.381,"#e7e2da");for(let v of[-1,1]){let T=l+(v<0&&[3,4,5,6,10,14,17,18,20].includes(o)||v>0&&[2,14,19].includes(o)?13.9:1.5);for(let C=0;C<4;C++){let y=14+Math.floor(u()*9);vf(h,v*(T+y/2),c-1.7-u()*2.6,y,9.8+u()*11.1,73+o*18+v*6+C),T+=y+.57}if(o!==16)for(let C=0;C<4;C++){let y=v*(15.8+C*21);h.group(y,0,-c-20,0,()=>vf(h,0,0,20,10+7*u(),o*327+C+v*7))}if(!f)for(let C=0;C<4;C++){let y=v*(Math.max(46.4,i.h*1.28)+C*21);h.group(y,0,c+52.8,Math.PI,()=>vf(h,0,0,18,9+u()*6,o*183+C+v*7))}f&&o!==5&&xv(n,v*(l+3.48),c+3.42,v,u);for(let C=0;C<5;C++){let y=v*(l+(o===14&&v>0?16:3.8)+C*13.62);vv(n,y,c+5.37),s(y,.021,c+5.41,1.48,.032,.776,Qr);for(let M=-4;M<=4;M++)s(y+M*.12,.048,c+5.4,.034,.019,.71,nm)}}let x=Wd(n.end(),e,.48),g=Wd(h.end(),e,.56);G0?.(g,e),t.add(x,g);let p=new mn,b=k0(u);for(let v of[-1,1])for(let T=0;T<6;T++){let C=v*(l+(o===14&&v>0?13:1.72)+10.47*T);zd(p,C,c+5.11,7+u()*4.9,u,T>2),zd(p,v*(l+(o===14&&v>0?32:9.17)+T*9.16),c+20.24,7+u()*6.4,u,T>1),b.hedge(v*(l+5.6+10.47*T),c+5.34,.124,2.21,.68,.91,9),T%2&&b.tree(v*(l+12+T*9.45),-c-2.3,8+u()*4,-.05,!0),f&&(zd(p,v*(21.45+T*9.63),c+35+u()*13,8+u()*6,u,!0),b.scrub(v*(l+9.12+T*9),c+25+u()*8,-.09,2.24,1.22))}if(b.out(p),t.add(p),o===4){let v=Jo();O0(v,c+7.46),t.add(N0(Wd(v.end(),e,.59)))}let _=new z(r,i.h,a),S=Z0(_,o,e),A=em(_,o,e);return t.add(S,A),{group:t,people:A,traffic:S}}function sm(i,e){let t=new ct({side:yn,fog:!1,depthWrite:!1,uniforms:{dark:{value:i?1:0},twilight:{value:e?1:0}},vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;
 uniform float dark,twilight;
 float hash(vec2 v){vec3 a=fract(v.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float value(vec2 uv){
  vec2 a=floor(uv),f=smoothstep(vec2(0.),vec2(1.),fract(uv));
  return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+1.),f.x),f.y);
 }
 void main(){
  vec3 v=normalize(ray),moon=normalize(vec3(-.31,.405,-1.));
  float h=max(.0,v.y),a=dot(moon,v);
  float horizon=exp(-h*6.2);
  vec3 top=mix(vec3(.052,.216,.517),mix(vec3(.0026,.005,.022),vec3(.012,.045,.171),twilight),dark);
  vec3 rim=mix(vec3(1.,.90,.746),mix(vec3(.105,.066,.126),vec3(.631,.218,.183),twilight),dark);
  vec3 sky=mix(top,rim,horizon)+vec3(.012,.084,.209)*pow(max(0.,a),6.)*(1.-horizon)*.644;
  vec2 q=(v.xz+.41)/(.08+h);
  float amp=.5,n=0.;
  for(int i=0;i<6;i++){n+=amp*value(q);amp*=.52;q=mat2(1.814,.879,-.879,1.814)*q;}
  float cloud=smoothstep(.39,.81,n)*smoothstep(0.,.16,h);
  sky=mix(sky,mix(vec3(1.4),vec3(.053,.049,.094),dark),cloud*.73);
  vec2 stars=v.xy*535.;
  float dotstar=pow(hash(floor(stars)),138.)*smoothstep(.25,.024,length(fract(stars)-.5));
  sky+=vec3(.41,.58,.79)*dotstar*dark*(1.-twilight)*smoothstep(.046,.25,h)*(1.-cloud);
  sky+=vec3(.48,.61,1.)*(.14*pow(max(0.,a),85.)+2.6*smoothstep(.999925,.999945,a))*(1.-.78*cloud);
  gl_FragColor=vec4(sky,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`}),n=new At(new br(2150,48,24),t);return n.renderOrder=-10,n.userData.skipAO=!0,n.name="Horizon",n}function rm(i,e,t){let n=[],s=[],o=[],r=[],a=i.id<=10||[15,18].includes(i.id)?1.405:i.id===19||i.id===20?Math.PI:i.id===16?0:-1.73,c=Math.cos(a),l=Math.sin(a);for(let u of e){let m=u[1]-i.x,x=u[2]-i.z,g=u[0];if(Math.abs(m)>1150||Math.abs(x)>1150)continue;let p=u.length-1,b=Math.hypot(m,x);if(b>1190||b<65||g<7&&b>347||g<13&&b>649)continue;let _=[],S=!1;for(let T=1;T<p;T+=2){let C=u[T]-i.x,y=u[T+1]-i.z,M=C*c-y*l,E=C*l+y*c;(Math.abs(M)<68&&Math.abs(E)<54+i.d/2||E>0&&E<i.d/2+Math.max(i.h*3.1,(i.w+2)*4.3)&&Math.abs(M)<Math.max(i.w*1.86,i.h*1.48))&&(S=!0),_.push(new oe(M,E))}if(S||_.length<3)continue;let A=Math.abs((u[1]*103+u[2]*197)%541)/541,v=n.length/3;for(let T of _)n.push(T.x,g,T.y),s.push(A,0,1),o.push(0,0);for(let T of Li.triangulateShape(_,[]))r.push(v+T[0],v+T[1],v+T[2]);for(let T=0;T<_.length;T++){let C=_[T],y=_[(T+1)%_.length],M=n.length/3,E=C.distanceTo(y);n.push(C.x,-.35,C.y,C.x,g,C.y,y.x,g,y.y,y.x,-.35,y.y);let U=Math.max(1,Math.round(E/3.25)),I=Math.max(1,Math.round(g/3.45));o.push(0,0,0,I,U,I,U,0);for(let G=0;G<4;G++)s.push(A,1,.38+.62*Math.abs(y.y-C.y)/(E||1));r.push(M,M+1,M+2,M,M+2,M+3)}}let h=new gt;h.setAttribute("position",new tt(n,3)),h.setAttribute("room",new tt(s,3)),h.setAttribute("uv",new tt(o,2)),h.setIndex(r);let f=new ct({side:It,uniforms:{night:{value:+t}},vertexShader:`
 varying vec3 rnd;attribute vec3 room;varying vec2 st;varying float dist;
 void main(){rnd=room;st=uv;dist=length(cameraPosition-position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 varying vec3 rnd;varying vec2 st;varying float dist;uniform float night;
 float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 void main(){
 vec2 x=abs(fract(st)-.5);float q=hash(floor(st)+vec2(rnd.x*231.,4.11));
 float windows=(1.-smoothstep(.23,.34,x.x))*(1.-smoothstep(.19,.33,x.y))*rnd.y;
 vec3 wall=vec3(.55,.57,.62)*(rnd.x*.68+.32)*rnd.z;
 wall*=mix(1.,.102,night)*(1.-windows*.72);
 vec3 lamp=mix(vec3(.52,.78,1.),vec3(1.1,.65,.29),step(.23,q));
 wall+=windows*lamp*pow(q,5.)*night*2.2;
 vec3 fog=mix(vec3(.59,.73,.82),vec3(.079,.065,.123),night);
 gl_FragColor=vec4(mix(wall,fog,1.-exp(-dist*.00186)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),d=new At(h,f);return d.userData.skipAO=!0,d.name="County building footprints",d}var Fi=(...i)=>new z(...i),vi=()=>performance.now(),to=location.search.includes("studio"),An,_i,$t,Vl,no=!1,Zd=0,Ui=!0,Ol=0,Nl=!0,eo=0,Gl,Yn=null,Qi=!1,ar=0,yi=7,dn,ws,$i,kl,li=new Set,Kd=[],Yd=[],cm=0,Xd=0,da=!1,wf=!matchMedia("(prefers-reduced-motion: reduce)").matches,Pi=new vr,pt=new Zt(42,1,.095,3600),Cs=new tl,Cf=new el,om=new oe,am=new il,Ef=()=>{Ui=!0},hm;function _v(i){hm=i}function yv(i){if(An)return;Vl=i,An=new Gh({canvas:Vl,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:to}),An.toneMapping=No,An.shadowMap.enabled=!0,An.shadowMap.autoUpdate=!1,An.shadowMap.type=Oc,Cs.castShadow=!0,Cs.shadow.mapSize.setScalar(to?4096:innerWidth<820?1536:2048),Pi.add(Cs,Cs.target,Cf),$t=new Wh(pt,i),$t.enableDamping=!1,$t.rotateSpeed=.697,$t.minDistance=.66,$t.zoomToCursor=!0,$t.screenSpacePanning=!0,$t.addEventListener("start",()=>{Yn=null,Qi=!1,eo=vi()+140}),$t.addEventListener("change",Ef),i.addEventListener("pointerdown",()=>{ar++,eo=vi()+140}),i.addEventListener("lostpointercapture",()=>{ar=Math.max(0,ar-1),eo=vi()+118,Ui=!0}),i.addEventListener("wheel",()=>{eo=vi()+135,Ui=!0},{passive:!0}),i.addEventListener("dblclick",n=>lm(n.clientX,n.clientY));let e,t;i.addEventListener("pointerdown",n=>t=n),i.addEventListener("pointerup",n=>{n.pointerType!=="touch"||!t||Math.hypot(n.clientX-t.clientX,n.clientY-t.clientY)>8||(e&&vi()-e.t<318&&Math.hypot(e.x-n.clientX,e.y-n.clientY)<30?(lm(n.clientX,n.clientY),e=null):e={t:vi(),x:n.clientX,y:n.clientY})}),window.addEventListener("blur",()=>{li.clear(),ar=0}),window.addEventListener("keydown",n=>{no&&/^[wasdqe]$/i.test(n.key)&&!n.metaKey&&!n.ctrlKey&&(li.add(n.key.toLowerCase()),Yn=null,Qi=!1)}),window.addEventListener("keyup",n=>li.delete(n.key.toLowerCase())),_i=d0(An,Pi,pt),ml.onStart=(n,s,o)=>Xd=o,ml.onProgress=(n,s,o)=>{Xd=o,cm=s},f0(Ef),window.addEventListener("resize",()=>{no&&um()})}function fm(i=7){return Yd=[i,2,3,4,6].map(e=>r0(e,Ef)),Promise.all(Yd)}async function Mv(){await Promise.all(Yd);for(let i=0;i<150&&Xd>cm;i++)await new Promise(e=>setTimeout(e,60))}function um(){let i=Vl.clientWidth||innerWidth,e=Vl.clientHeight||innerHeight;pt.aspect=i/e,pt.updateProjectionMatrix(),An.setPixelRatio(to?1:Math.min(1.65,devicePixelRatio)),An.setSize(i,e,!1),_i?.resize(i,e),Ef()}function Sv(){if(Gl?.dispose(),Gl=null,_d(),!ws)return;let i=new Set;ws.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&i.add(e.material),e.isSkinnedMesh&&e.skeleton.dispose()}),Kd.push(...i),Pi.remove(ws)}var $r=new Map;function bv(i){!An||i===dn?.id||!Pl[i-1]||$r.has(i)||($r.size>1&&$r.delete($r.keys().next().value),$r.set(i,Id(i)))}function Av(i){Sv(),dn=Pl[i-1],ws=new mn;let e=yi!==0,t=yi===1,n=$r.get(i)||Id(i);$r.delete(i);let s=n.userData.size;Xp(n,i),$i=im(dn,e),$i.subject=n;let{group:o,traffic:r}=$i,a=sm(e,t);a.rotation.y=i<=10?0:i===16?1.57:i===20?-.94:-2.94,ws.add(n,o,a);let c=rm(dn,hm?.lots||[],e);ws.add(c),u0(n,o,i,e),_0(n,o);let l=dn.h,h=dn.w/2,f=dn.d/2;if(e){let u=dn.wash||[[-h*.71,3.26,f+1.86,16760438,34],[h*.71,3.26,f+1.86,16764546,34],[dn.focus[0],dn.focus[1],dn.focus[2]+1.64,dn.tint,26],[0,2.05,f+2.53,16760944,25],[-h*.81,l*.67,f+2.11,dn.tint,41],[h*.81,l*.67,f+2.11,dn.tint,41]];for(let[m,x,g,p,b]of u){let _=new qo(p,b*([3,4,5,6].includes(i)?.207:i===1?.62:.54),12,2);_.position.set(m,x,g),ws.add(_)}for(let m of[-1,1]){let x=new qo(16763015,37,15,2);x.position.set(m*(h+3.68),4.87,f+5.44),ws.add(x)}}Pi.add(ws),Pi.environment=xs[yi],Pi.environmentRotation.y=1.87,Pi.environmentIntensity=e?t?.31:.195:.69,Pi.fog=new Da(e?t?7819626:3288137:11586518,e?.00435:.0035),Cf.color.set(e?10143231:13626879),Cf.groundColor.set(e?12224403:16764568),Cf.intensity=e?t?.688:.327:1.12,Cs.color.set(e?t?16756084:11324159:16768427),Cs.intensity=e?t?1.46:.59:4.6;let d=Math.max(dn.w,l,dn.d,46)*1.43;Cs.target.position.set(0,l*.34,0),Cs.position.set(-1.07*d,l*.34+d*.77,1.1*d),An.toneMappingExposure=e?t?.98:.937:1,y0(Cs,s,d),An.shadowMap.needsUpdate=!0,_i?.moon(yi===7),_i?.ground(o,i,e&&Nl?1.11:0),$t.maxDistance=1.95*Math.max(s.length(),36),$t.enabled=!0,Ui=!0,eo=vi()+310,da=!0,Ol=vi(),clearTimeout(kl),to||(kl=setTimeout(Rf,620))}function Rf(){if(!no)return;if(!to&&(ar||vi()<eo||Yn)){kl=setTimeout(Rf,440);return}if(!An.extensions.has("EXT_color_buffer_float"))return;let{subject:i,traffic:e}=$i;e.visible=!1;try{Gl?.dispose(),Gl=M0(An,Pi,i,i.userData.size,e,p0,!0)}finally{e.visible=!0}An.shadowMap.needsUpdate=!0,Ui=!0}var Tv={1:-.21,2:.28,3:-.41,4:-.33,5:-.41,6:-.56,7:.24,8:-.21,9:.19,10:.29,11:.32,12:-.37,13:.31,14:.47,15:-.24,16:.29,17:-.39,18:-.32,19:.24,20:-.25};function dm(i="overview"){let{id:e,w:t,h:n,d:s,focus:o}=dn,r=s/2,a=pt.aspect,c=Tv[e],l=a<.87,h=1/(2*Math.tan(pt.fov*Math.PI/360)),f=Math.max(22,n*(l?1.87:1.56),(t+(l?1.5:5))*(l?1.095:1.18)/a)*h;if(i==="detail"){let u=Fi(...o),m=(e===2?24:e===1?15:e===14?9:e===18?16:[5,6,10,16,17,20].includes(e)?11.25:8.4)*h/Math.min(1.17,a*.9);return[u.clone().add(Fi((e===14?.63:c)*m,-Math.min(u.y*.4,2.9),m)),u]}if(i==="street")return[Fi(c*1.46*t,1.64,r+Math.max(11,Math.min(24,.6*t))),Fi(o[0]*.37,Math.min(6,n*.34),r)];if(i==="roof")return[Fi(t*.63,n+Math.max(t,s)*1.33,r+Math.max(t,s)*.682),Fi(0,n*.72,0)];let d=Fi(0,n*(l?.335:.436),r-(e===11||e===13?4.3:1.4));return[Fi(c*f*(l?.23:.87),l?Math.max(1.92,n*.218):Math.max(2.53,n*.272),r+f),d]}function pm(i,e,t){Qi=!1,!t||!wf?(Yn=null,pt.position.copy(i),$t.target.copy(e),$t.update()):Yn={p:pt.position.clone(),q:$t.target.clone(),eye:i,tgt:e,start:vi()},Ui=!0}function mm(i,e=!0){pm(...dm(i),e)}function wv(){return Qi=!Qi,Yn=null,Qi}function Cv(){return Nl=!Nl,_i?.ground($i.group,dn.id,yi&&Nl?1.11:0),Ui=!0,Nl}function lm(i,e){if(!no)return;let t=Vl.getBoundingClientRect();om.set(2*(i-t.x)/t.width-1,1-2*(e-t.y)/t.height),am.setFromCamera(om,pt);let n=am.intersectObject($i.subject,!0)[0];if(!n)return;let s=n.point.clone().sub(pt.position);pm(n.point.clone().addScaledVector(s.normalize(),-Math.max(2.4,Math.min(10,n.distance*.38))),n.point,!0)}function Ev(i,e="overview",t=yi){let n=dn?.id!==i||t!==yi;yi=t,no=!0,ar=0,Qi=!1,li.clear(),um(),n?(Av(i),fm(yi)):(Ui=!0,da=!0,Ol=vi(),!to&&!Gl&&(kl=setTimeout(Rf,580))),e&&mm(e,!1),to||(cancelAnimationFrame(Zd),gm(vi()))}function Rv(){no=!1,cancelAnimationFrame(Zd),li.clear(),Qi=!1,ar=0,clearTimeout(kl)}function gm(i){if(!no||(Zd=requestAnimationFrame(gm),document.hidden||document.querySelector("dialog[open]")))return;let e=Math.min(.085,Math.max(0,(i-Ol)/1e3)),t=ar||li.size||Yn||Qi||i<eo;if(!(!Ui&&!t&&(!wf||i-Ol<(innerWidth<800?64:40)))){if(Ol=i,Yn){let n=Math.min(1,Math.max(0,(i-Yn.start)/780)),s=n*n*(3-2*n);pt.position.lerpVectors(Yn.p,Yn.eye,s),$t.target.lerpVectors(Yn.q,Yn.tgt,s),n===1&&(Yn=null)}if(Qi&&pt.position.sub($t.target).applyAxisAngle(Fi(0,1,0),e*.145).add($t.target),li.size){let n=pt.getWorldDirection(Fi());n.y=0,n.normalize();let s=n.clone().cross(pt.up),o=n.multiplyScalar(+li.has("w")-li.has("s")).addScaledVector(s,+li.has("d")-li.has("a"));o.y=+li.has("e")-li.has("q"),o.multiplyScalar(e*4.77),pt.position.add(o),$t.target.add(o)}pt.position.y=Math.max(.75,pt.position.y),$t.target.y=Math.max(.22,$t.target.y),$t.update(),pt.position.y<.75&&(pt.position.y=.75,pt.lookAt($t.target)),wf&&($i.people.userData.step?.(e,pt),$i.traffic.userData.step?.(e,pt)),Ui=!1,da&&_i?.prepare(),_i?da||t?_i.present(yi!==0,!da):_i.render(yi!==0,wf):An.render(Pi,pt),t&&(Ui=!0),da=!1;for(let n of Kd.splice(0))n.dispose()}}function Iv(i,e,t,n,s=0){pt.position.fromArray(i),pt.fov=t,pt.updateProjectionMatrix();let o=Fi(...e);pt.lookAt(o),pt.updateMatrixWorld(),$i.people.userData.step?.(n,pt),$i.traffic.userData.step?.(n,pt);for(let r of Kd.splice(0))r.dispose();_i?.lens(pt.position.distanceTo(o),s),_i?_i.render(yi!==0,!0):An.render(Pi,pt)}return Em(Bv);})();
