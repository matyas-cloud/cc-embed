var Bg=0,vf=1,kg=2;var Qc=1,zg=2,hs=3,qs=0,Jn=1,zi=2,Ws=0,ao=1,_f=2,Mf=3,Sf=4,Vg=5,pr=100,Hg=101,Gg=102,Wg=103,Xg=104,qg=200,Yg=201,Kg=202,Zg=203,Du=204,Uu=205,$g=206,Jg=207,jg=208,Qg=209,t0=210,e0=211,n0=212,i0=213,s0=214,Nu=0,Ou=1,Fu=2,ho=3,Bu=4,ku=5,zu=6,Vu=7,Cp=0,r0=1,o0=2,Xs=0,a0=1,c0=2,l0=3,$h=4,u0=5,h0=6,d0=7;var Pp=300,fo=301,po=302,Hu=303,Gu=304,tl=306,Wu=1e3,gr=1001,Xu=1002,Si=1003,f0=1004;var za=1005;var Ii=1006,iu=1007;var fs=1008;var xs=1009,Ip=1010,Lp=1011,jo=1012,Jh=1013,xr=1014,Zi=1015,sa=1016,jh=1017,Qh=1018,mo=1020,Dp=35902,Up=1021,Np=1022,Mi=1023,Op=1024,Fp=1025,co=1026,go=1027,td=1028,ed=1029,Bp=1030,nd=1031;var id=1033,mc=33776,gc=33777,xc=33778,yc=33779,qu=35840,Yu=35841,Ku=35842,Zu=35843,$u=36196,Ju=37492,ju=37496,Qu=37808,th=37809,eh=37810,nh=37811,ih=37812,sh=37813,rh=37814,oh=37815,ah=37816,ch=37817,lh=37818,uh=37819,hh=37820,dh=37821,vc=36492,fh=36494,ph=36495,kp=36283,mh=36284,gh=36285,xh=36286;var _c=2300,yh=2301,su=2302,bf=2400,Ef=2401,wf=2402;var p0=3200,m0=3201;var zp=0,g0=1,Vi="",Zn="srgb",vo="srgb-linear",el="linear",ln="srgb";var Vr=7680;var Tf=519,x0=512,y0=513,v0=514,Vp=515,_0=516,M0=517,S0=518,b0=519,vh=35044;var Af="300 es",ps=2e3,Mc=2001,Ys=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rf=1234567,Zo=Math.PI/180,Qo=180/Math.PI;function ms(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]+"-"+Yn[t&255]+Yn[t>>8&255]+"-"+Yn[t>>16&15|64]+Yn[t>>24&255]+"-"+Yn[e&63|128]+Yn[e>>8&255]+"-"+Yn[e>>16&255]+Yn[e>>24&255]+Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]).toLowerCase()}function $n(i,t,e){return Math.max(t,Math.min(e,i))}function sd(i,t){return(i%t+t)%t}function E0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function w0(i,t,e){return i!==t?(e-i)/(t-i):0}function $o(i,t,e){return(1-e)*i+e*t}function T0(i,t,e,n){return $o(i,t,1-Math.exp(-e*n))}function A0(i,t=1){return t-Math.abs(sd(i,t*2)-t)}function R0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function C0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function P0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function I0(i,t){return i+Math.random()*(t-i)}function L0(i){return i*(.5-Math.random())}function D0(i){i!==void 0&&(Rf=i);let t=Rf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function U0(i){return i*Zo}function N0(i){return i*Qo}function O0(i){return(i&i-1)===0&&i!==0}function F0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function B0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function k0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),g=r((n-t)/2),v=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*v,c*g,a*l);break;case"YXY":i.set(c*g,a*u,c*v,a*l);break;case"ZYZ":i.set(c*v,c*g,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function on(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Hp={DEG2RAD:Zo,RAD2DEG:Qo,generateUUID:ms,clamp:$n,euclideanModulo:sd,mapLinear:E0,inverseLerp:w0,lerp:$o,damp:T0,pingpong:A0,smoothstep:R0,smootherstep:C0,randInt:P0,randFloat:I0,randFloatSpread:L0,seededRandom:D0,degToRad:U0,radToDeg:N0,isPowerOfTwo:O0,ceilPowerOfTwo:F0,floorPowerOfTwo:B0,setQuaternionFromProperEuler:k0,normalize:on,denormalize:Hi},Te=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($n(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Re=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],g=n[5],v=n[8],E=s[0],x=s[3],d=s[6],I=s[1],P=s[4],w=s[7],X=s[2],N=s[5],F=s[8];return r[0]=o*E+a*I+c*X,r[3]=o*x+a*P+c*N,r[6]=o*d+a*w+c*F,r[1]=l*E+u*I+h*X,r[4]=l*x+u*P+h*N,r[7]=l*d+u*w+h*F,r[2]=f*E+g*I+v*X,r[5]=f*x+g*P+v*N,r[8]=f*d+g*w+v*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,g=l*r-o*c,v=e*h+n*f+s*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/v;return t[0]=h*E,t[1]=(s*l-u*n)*E,t[2]=(a*n-s*o)*E,t[3]=f*E,t[4]=(u*e-s*c)*E,t[5]=(s*r-a*e)*E,t[6]=g*E,t[7]=(n*c-l*e)*E,t[8]=(o*e-n*r)*E,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ru.makeScale(t,e)),this}rotate(t){return this.premultiply(ru.makeRotation(-t)),this}translate(t,e){return this.premultiply(ru.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ru=new Re;function Gp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Sc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function z0(){let i=Sc("canvas");return i.style.display="block",i}var Cf={};function Yo(i){i in Cf||(Cf[i]=!0,console.warn(i))}function V0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function H0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function G0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var qe={enabled:!0,workingColorSpace:vo,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ln&&(i.r=gs(i.r),i.g=gs(i.g),i.b=gs(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ln&&(i.r=lo(i.r),i.g=lo(i.g),i.b=lo(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vi?el:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pf=[.64,.33,.3,.6,.15,.06],If=[.2126,.7152,.0722],Lf=[.3127,.329],Df=new Re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uf=new Re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qe.define({[vo]:{primaries:Pf,whitePoint:Lf,transfer:el,toXYZ:Df,fromXYZ:Uf,luminanceCoefficients:If,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:Pf,whitePoint:Lf,transfer:ln,toXYZ:Df,fromXYZ:Uf,luminanceCoefficients:If,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}});var Hr,_h=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Hr===void 0&&(Hr=Sc("canvas")),Hr.width=t.width,Hr.height=t.height;let n=Hr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Hr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gs(e[n]/255)*255):e[n]=gs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},W0=0,bc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=ms(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ou(s[o].image)):r.push(ou(s[o]))}else r=ou(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ou(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_h.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var X0=0,jn=class i extends Ys{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=gr,s=gr,r=Ii,o=fs,a=Mi,c=xs,l=i.DEFAULT_ANISOTROPY,u=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=ms(),this.name="",this.source=new bc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wu:t.x=t.x-Math.floor(t.x);break;case gr:t.x=t.x<0?0:1;break;case Xu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wu:t.y=t.y-Math.floor(t.y);break;case gr:t.y=t.y<0?0:1;break;case Xu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Pp;jn.DEFAULT_ANISOTROPY=1;var Ye=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],g=c[5],v=c[9],E=c[2],x=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-E)<.01&&Math.abs(v-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+E)<.1&&Math.abs(v+x)<.1&&Math.abs(l+g+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(l+1)/2,w=(g+1)/2,X=(d+1)/2,N=(u+f)/4,F=(h+E)/4,z=(v+x)/4;return P>w&&P>X?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=N/n,r=F/n):w>X?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=N/s,r=z/s):X<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(X),n=F/r,s=z/r),this.set(n,s,r,e),this}let I=Math.sqrt((x-v)*(x-v)+(h-E)*(h-E)+(f-u)*(f-u));return Math.abs(I)<.001&&(I=1),this.x=(x-v)/I,this.y=(h-E)/I,this.z=(f-u)/I,this.w=Math.acos((l+g+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mh=class extends Ys{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new jn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new bc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gi=class extends Mh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ec=class extends jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Si,this.minFilter=Si,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sh=class extends jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Si,this.minFilter=Si,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ks=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],g=r[o+1],v=r[o+2],E=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=g,t[e+2]=v,t[e+3]=E;return}if(h!==E||c!==f||l!==g||u!==v){let x=1-a,d=c*f+l*g+u*v+h*E,I=d>=0?1:-1,P=1-d*d;if(P>Number.EPSILON){let X=Math.sqrt(P),N=Math.atan2(X,d*I);x=Math.sin(x*N)/X,a=Math.sin(a*N)/X}let w=a*I;if(c=c*x+f*w,l=l*x+g*w,u=u*x+v*w,h=h*x+E*w,x===1-a){let X=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=X,l*=X,u*=X,h*=X}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],g=r[o+2],v=r[o+3];return t[e]=a*v+u*h+c*g-l*f,t[e+1]=c*v+u*f+l*h-a*g,t[e+2]=l*v+u*g+a*f-c*h,t[e+3]=u*v-a*h-c*f-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),g=c(s/2),v=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*g*v,this._y=l*g*h-f*u*v,this._z=l*u*v+f*g*h,this._w=l*u*h-f*g*v;break;case"YXZ":this._x=f*u*h+l*g*v,this._y=l*g*h-f*u*v,this._z=l*u*v-f*g*h,this._w=l*u*h+f*g*v;break;case"ZXY":this._x=f*u*h-l*g*v,this._y=l*g*h+f*u*v,this._z=l*u*v+f*g*h,this._w=l*u*h-f*g*v;break;case"ZYX":this._x=f*u*h-l*g*v,this._y=l*g*h+f*u*v,this._z=l*u*v-f*g*h,this._w=l*u*h+f*g*v;break;case"YZX":this._x=f*u*h+l*g*v,this._y=l*g*h+f*u*v,this._z=l*u*v-f*g*h,this._w=l*u*h-f*g*v;break;case"XZY":this._x=f*u*h-l*g*v,this._y=l*g*h-f*u*v,this._z=l*u*v+f*g*h,this._w=l*u*h+f*g*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(u-c)*g,this._y=(r-l)*g,this._z=(o-s)*g}else if(n>a&&n>h){let g=2*Math.sqrt(1+n-a-h);this._w=(u-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+l)/g}else if(a>h){let g=2*Math.sqrt(1+a-n-h);this._w=(r-l)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+u)/g}else{let g=2*Math.sqrt(1+h-n-a);this._w=(o-s)/g,this._x=(r+l)/g,this._y=(c+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($n(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let g=1-e;return this._w=g*o+e*this._w,this._x=g*n+e*this._x,this._y=g*s+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return au.copy(this).projectOnVector(t),this.sub(au)}reflect(t){return this.sub(au.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($n(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},au=new V,Nf=new Ks,fi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fi):Fi.fromBufferAttribute(r,o),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(t.matrixWorld),this.union(Va)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bo),Ha.subVectors(this.max,Bo),Gr.subVectors(t.a,Bo),Wr.subVectors(t.b,Bo),Xr.subVectors(t.c,Bo),Os.subVectors(Wr,Gr),Fs.subVectors(Xr,Wr),ar.subVectors(Gr,Xr);let e=[0,-Os.z,Os.y,0,-Fs.z,Fs.y,0,-ar.z,ar.y,Os.z,0,-Os.x,Fs.z,0,-Fs.x,ar.z,0,-ar.x,-Os.y,Os.x,0,-Fs.y,Fs.x,0,-ar.y,ar.x,0];return!cu(e,Gr,Wr,Xr,Ha)||(e=[1,0,0,0,1,0,0,0,1],!cu(e,Gr,Wr,Xr,Ha))?!1:(Ga.crossVectors(Os,Fs),e=[Ga.x,Ga.y,Ga.z],cu(e,Gr,Wr,Xr,Ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(os),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},os=[new V,new V,new V,new V,new V,new V,new V,new V],Fi=new V,Va=new fi,Gr=new V,Wr=new V,Xr=new V,Os=new V,Fs=new V,ar=new V,Bo=new V,Ha=new V,Ga=new V,cr=new V;function cu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){cr.fromArray(i,r);let a=s.x*Math.abs(cr.x)+s.y*Math.abs(cr.y)+s.z*Math.abs(cr.z),c=t.dot(cr),l=e.dot(cr),u=n.dot(cr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var q0=new fi,ko=new V,lu=new V,pi=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):q0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ko.subVectors(t,this.center);let e=ko.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ko,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ko.copy(t.center).add(lu)),this.expandByPoint(ko.copy(t.center).sub(lu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},as=new V,uu=new V,Wa=new V,Bs=new V,hu=new V,Xa=new V,du=new V,wc=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=as.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,e),as.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uu.copy(t).add(e).multiplyScalar(.5),Wa.copy(e).sub(t).normalize(),Bs.copy(this.origin).sub(uu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Wa),a=Bs.dot(this.direction),c=-Bs.dot(Wa),l=Bs.lengthSq(),u=Math.abs(1-o*o),h,f,g,v;if(u>0)if(h=o*c-a,f=o*a-c,v=r*u,h>=0)if(f>=-v)if(f<=v){let E=1/u;h*=E,f*=E,g=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),g=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),g=-h*h+f*(f+2*c)+l;else f<=-v?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),g=-h*h+f*(f+2*c)+l):f<=v?(h=0,f=Math.min(Math.max(-r,-c),r),g=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),g=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),g=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(uu).addScaledVector(Wa,f),g}intersectSphere(t,e){as.subVectors(t.center,this.origin);let n=as.dot(this.direction),s=as.dot(as)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,e,n,s,r){hu.subVectors(e,t),Xa.subVectors(n,t),du.crossVectors(hu,Xa);let o=this.direction.dot(du),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bs.subVectors(this.origin,t);let c=a*this.direction.dot(Xa.crossVectors(Bs,Xa));if(c<0)return null;let l=a*this.direction.dot(hu.cross(Bs));if(l<0||c+l>o)return null;let u=-a*Bs.dot(du);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class i{constructor(t,e,n,s,r,o,a,c,l,u,h,f,g,v,E,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,f,g,v,E,x)}set(t,e,n,s,r,o,a,c,l,u,h,f,g,v,E,x){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=g,d[7]=v,d[11]=E,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/qr.setFromMatrixColumn(t,0).length(),r=1/qr.setFromMatrixColumn(t,1).length(),o=1/qr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,g=o*h,v=a*u,E=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=g+v*l,e[5]=f-E*l,e[9]=-a*c,e[2]=E-f*l,e[6]=v+g*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,g=c*h,v=l*u,E=l*h;e[0]=f+E*a,e[4]=v*a-g,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=g*a-v,e[6]=E+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,g=c*h,v=l*u,E=l*h;e[0]=f-E*a,e[4]=-o*h,e[8]=v+g*a,e[1]=g+v*a,e[5]=o*u,e[9]=E-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,g=o*h,v=a*u,E=a*h;e[0]=c*u,e[4]=v*l-g,e[8]=f*l+E,e[1]=c*h,e[5]=E*l+f,e[9]=g*l-v,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,g=o*l,v=a*c,E=a*l;e[0]=c*u,e[4]=E-f*h,e[8]=v*h+g,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=g*h+v,e[10]=f-E*h}else if(t.order==="XZY"){let f=o*c,g=o*l,v=a*c,E=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+E,e[5]=o*u,e[9]=g*h-v,e[2]=v*h-g,e[6]=a*u,e[10]=E*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Y0,t,K0)}lookAt(t,e,n){let s=this.elements;return vi.subVectors(t,e),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),ks.crossVectors(n,vi),ks.lengthSq()===0&&(Math.abs(n.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),ks.crossVectors(n,vi)),ks.normalize(),qa.crossVectors(vi,ks),s[0]=ks.x,s[4]=qa.x,s[8]=vi.x,s[1]=ks.y,s[5]=qa.y,s[9]=vi.y,s[2]=ks.z,s[6]=qa.z,s[10]=vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],g=n[13],v=n[2],E=n[6],x=n[10],d=n[14],I=n[3],P=n[7],w=n[11],X=n[15],N=s[0],F=s[4],z=s[8],A=s[12],b=s[1],C=s[5],j=s[9],Y=s[13],st=s[2],ft=s[6],lt=s[10],bt=s[14],K=s[3],Ut=s[7],Zt=s[11],oe=s[15];return r[0]=o*N+a*b+c*st+l*K,r[4]=o*F+a*C+c*ft+l*Ut,r[8]=o*z+a*j+c*lt+l*Zt,r[12]=o*A+a*Y+c*bt+l*oe,r[1]=u*N+h*b+f*st+g*K,r[5]=u*F+h*C+f*ft+g*Ut,r[9]=u*z+h*j+f*lt+g*Zt,r[13]=u*A+h*Y+f*bt+g*oe,r[2]=v*N+E*b+x*st+d*K,r[6]=v*F+E*C+x*ft+d*Ut,r[10]=v*z+E*j+x*lt+d*Zt,r[14]=v*A+E*Y+x*bt+d*oe,r[3]=I*N+P*b+w*st+X*K,r[7]=I*F+P*C+w*ft+X*Ut,r[11]=I*z+P*j+w*lt+X*Zt,r[15]=I*A+P*Y+w*bt+X*oe,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],g=t[14],v=t[3],E=t[7],x=t[11],d=t[15];return v*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*g-n*c*g)+E*(+e*c*g-e*l*f+r*o*f-s*o*g+s*l*u-r*c*u)+x*(+e*l*h-e*a*g-r*o*h+n*o*g+r*a*u-n*l*u)+d*(-s*a*u-e*c*h+e*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],g=t[11],v=t[12],E=t[13],x=t[14],d=t[15],I=h*x*l-E*f*l+E*c*g-a*x*g-h*c*d+a*f*d,P=v*f*l-u*x*l-v*c*g+o*x*g+u*c*d-o*f*d,w=u*E*l-v*h*l+v*a*g-o*E*g-u*a*d+o*h*d,X=v*h*c-u*E*c-v*a*f+o*E*f+u*a*x-o*h*x,N=e*I+n*P+s*w+r*X;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/N;return t[0]=I*F,t[1]=(E*f*r-h*x*r-E*s*g+n*x*g+h*s*d-n*f*d)*F,t[2]=(a*x*r-E*c*r+E*s*l-n*x*l-a*s*d+n*c*d)*F,t[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*g-n*c*g)*F,t[4]=P*F,t[5]=(u*x*r-v*f*r+v*s*g-e*x*g-u*s*d+e*f*d)*F,t[6]=(v*c*r-o*x*r-v*s*l+e*x*l+o*s*d-e*c*d)*F,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*g+e*c*g)*F,t[8]=w*F,t[9]=(v*h*r-u*E*r-v*n*g+e*E*g+u*n*d-e*h*d)*F,t[10]=(o*E*r-v*a*r+v*n*l-e*E*l-o*n*d+e*a*d)*F,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*g-e*a*g)*F,t[12]=X*F,t[13]=(u*E*s-v*h*s+v*n*f-e*E*f-u*n*x+e*h*x)*F,t[14]=(v*a*s-o*E*s-v*n*c+e*E*c+o*n*x-e*a*x)*F,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*f+e*a*f)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,g=r*u,v=r*h,E=o*u,x=o*h,d=a*h,I=c*l,P=c*u,w=c*h,X=n.x,N=n.y,F=n.z;return s[0]=(1-(E+d))*X,s[1]=(g+w)*X,s[2]=(v-P)*X,s[3]=0,s[4]=(g-w)*N,s[5]=(1-(f+d))*N,s[6]=(x+I)*N,s[7]=0,s[8]=(v+P)*F,s[9]=(x-I)*F,s[10]=(1-(f+E))*F,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=qr.set(s[0],s[1],s[2]).length(),o=qr.set(s[4],s[5],s[6]).length(),a=qr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Bi.copy(this);let l=1/r,u=1/o,h=1/a;return Bi.elements[0]*=l,Bi.elements[1]*=l,Bi.elements[2]*=l,Bi.elements[4]*=u,Bi.elements[5]*=u,Bi.elements[6]*=u,Bi.elements[8]*=h,Bi.elements[9]*=h,Bi.elements[10]*=h,e.setFromRotationMatrix(Bi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ps){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),g,v;if(a===ps)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Mc)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ps){let c=this.elements,l=1/(e-t),u=1/(n-s),h=1/(o-r),f=(e+t)*l,g=(n+s)*u,v,E;if(a===ps)v=(o+r)*h,E=-2*h;else if(a===Mc)v=r*h,E=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=E,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},qr=new V,Bi=new en,Y0=new V(0,0,0),K0=new V(1,1,1),ks=new V,qa=new V,vi=new V,Of=new en,Ff=new Ks,$i=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin($n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$n(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin($n(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$n(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($n(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-$n(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Of.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Of,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ff.setFromEuler(this),this.setFromQuaternion(Ff,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$i.DEFAULT_ORDER="XYZ";var Tc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Z0=0,Bf=new V,Yr=new Ks,cs=new en,Ya=new V,zo=new V,$0=new V,J0=new Ks,kf=new V(1,0,0),zf=new V(0,1,0),Vf=new V(0,0,1),Hf={type:"added"},j0={type:"removed"},Kr={type:"childadded",child:null},fu={type:"childremoved",child:null},kn=class i extends Ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new $i,n=new Ks,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new en},normalMatrix:{value:new Re}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yr.setFromAxisAngle(t,e),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(t,e){return Yr.setFromAxisAngle(t,e),this.quaternion.premultiply(Yr),this}rotateX(t){return this.rotateOnAxis(kf,t)}rotateY(t){return this.rotateOnAxis(zf,t)}rotateZ(t){return this.rotateOnAxis(Vf,t)}translateOnAxis(t,e){return Bf.copy(t).applyQuaternion(this.quaternion),this.position.add(Bf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kf,t)}translateY(t){return this.translateOnAxis(zf,t)}translateZ(t){return this.translateOnAxis(Vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ya.copy(t):Ya.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(zo,Ya,this.up):cs.lookAt(Ya,zo,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),Yr.setFromRotationMatrix(cs),this.quaternion.premultiply(Yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hf),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(j0),fu.child=t,this.dispatchEvent(fu),fu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cs.multiply(t.parent.matrixWorld)),t.applyMatrix4(cs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hf),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,t,$0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,J0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),g=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};kn.DEFAULT_UP=new V(0,1,0);kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ki=new V,ls=new V,pu=new V,us=new V,Zr=new V,$r=new V,Gf=new V,mu=new V,gu=new V,xu=new V,yu=new Ye,vu=new Ye,_u=new Ye,Hs=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ki.subVectors(t,e),s.cross(ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ki.subVectors(s,e),ls.subVectors(n,e),pu.subVectors(t,e);let o=ki.dot(ki),a=ki.dot(ls),c=ki.dot(pu),l=ls.dot(ls),u=ls.dot(pu),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,g=(l*c-a*u)*f,v=(o*u-a*c)*f;return r.set(1-g-v,v,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,us)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,us.x),c.addScaledVector(o,us.y),c.addScaledVector(a,us.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return yu.setScalar(0),vu.setScalar(0),_u.setScalar(0),yu.fromBufferAttribute(t,e),vu.fromBufferAttribute(t,n),_u.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yu,r.x),o.addScaledVector(vu,r.y),o.addScaledVector(_u,r.z),o}static isFrontFacing(t,e,n,s){return ki.subVectors(n,e),ls.subVectors(t,e),ki.cross(ls).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),ki.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Zr.subVectors(s,n),$r.subVectors(r,n),mu.subVectors(t,n);let c=Zr.dot(mu),l=$r.dot(mu);if(c<=0&&l<=0)return e.copy(n);gu.subVectors(t,s);let u=Zr.dot(gu),h=$r.dot(gu);if(u>=0&&h<=u)return e.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Zr,o);xu.subVectors(t,r);let g=Zr.dot(xu),v=$r.dot(xu);if(v>=0&&g<=v)return e.copy(r);let E=g*l-c*v;if(E<=0&&l>=0&&v<=0)return a=l/(l-v),e.copy(n).addScaledVector($r,a);let x=u*v-g*h;if(x<=0&&h-u>=0&&g-v>=0)return Gf.subVectors(r,s),a=(h-u)/(h-u+(g-v)),e.copy(s).addScaledVector(Gf,a);let d=1/(x+E+f);return o=E*d,a=f*d,e.copy(n).addScaledVector(Zr,o).addScaledVector($r,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},Ka={h:0,s:0,l:0};function Mu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Zn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=qe.workingColorSpace){return this.r=t,this.g=e,this.b=n,qe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=qe.workingColorSpace){if(t=sd(t,1),e=$n(e,0,1),n=$n(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Mu(o,r,t+1/3),this.g=Mu(o,r,t),this.b=Mu(o,r,t-1/3)}return qe.toWorkingColorSpace(this,s),this}setStyle(t,e=Zn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Zn){let n=Wp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}copyLinearToSRGB(t){return this.r=lo(t.r),this.g=lo(t.g),this.b=lo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Zn){return qe.fromWorkingColorSpace(Kn.copy(this),t),Math.round($n(Kn.r*255,0,255))*65536+Math.round($n(Kn.g*255,0,255))*256+Math.round($n(Kn.b*255,0,255))}getHexString(t=Zn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qe.workingColorSpace){qe.fromWorkingColorSpace(Kn.copy(this),e);let n=Kn.r,s=Kn.g,r=Kn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=qe.workingColorSpace){return qe.fromWorkingColorSpace(Kn.copy(this),e),t.r=Kn.r,t.g=Kn.g,t.b=Kn.b,t}getStyle(t=Zn){qe.fromWorkingColorSpace(Kn.copy(this),t);let e=Kn.r,n=Kn.g,s=Kn.b;return t!==Zn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zs),this.setHSL(zs.h+t,zs.s+e,zs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zs),t.getHSL(Ka);let n=$o(zs.h,Ka.h,e),s=$o(zs.s,Ka.s,e),r=$o(zs.l,Ka.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new me;me.NAMES=Wp;var Q0=0,ys=class extends Ys{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=ms(),this.name="",this.blending=ao,this.side=qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Du,this.blendDst=Uu,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vr,this.stencilZFail=Vr,this.stencilZPass=Vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ao&&(n.blending=this.blending),this.side!==qs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Du&&(n.blendSrc=this.blendSrc),this.blendDst!==Uu&&(n.blendDst=this.blendDst),this.blendEquation!==pr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ho&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},vs=class extends ys{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Cp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var An=new V,Za=new Te,Pn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vh,this.updateRanges=[],this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Za.fromBufferAttribute(this,e),Za.applyMatrix3(t),this.setXY(e,Za.x,Za.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyMatrix3(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=on(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array),s=on(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array),s=on(s,this.array),r=on(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vh&&(t.usage=this.usage),t}};var Ac=class extends Pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Rc=class extends Pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var En=class extends Pn{constructor(t,e,n){super(new Float32Array(t),e,n)}},tx=0,Pi=new en,Su=new kn,Jr=new V,_i=new fi,Vo=new fi,On=new V,zn=class i extends Ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gp(t)?Rc:Ac)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pi.makeRotationFromQuaternion(t),this.applyMatrix4(Pi),this}rotateX(t){return Pi.makeRotationX(t),this.applyMatrix4(Pi),this}rotateY(t){return Pi.makeRotationY(t),this.applyMatrix4(Pi),this}rotateZ(t){return Pi.makeRotationZ(t),this.applyMatrix4(Pi),this}translate(t,e,n){return Pi.makeTranslation(t,e,n),this.applyMatrix4(Pi),this}scale(t,e,n){return Pi.makeScale(t,e,n),this.applyMatrix4(Pi),this}lookAt(t){return Su.lookAt(t),Su.updateMatrix(),this.applyMatrix4(Su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new En(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];_i.setFromBufferAttribute(r),this.morphTargetsRelative?(On.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(On),On.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(On)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(_i.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vo.setFromBufferAttribute(a),this.morphTargetsRelative?(On.addVectors(_i.min,Vo.min),_i.expandByPoint(On),On.addVectors(_i.max,Vo.max),_i.expandByPoint(On)):(_i.expandByPoint(Vo.min),_i.expandByPoint(Vo.max))}_i.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)On.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(On));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)On.fromBufferAttribute(a,l),c&&(Jr.fromBufferAttribute(t,l),On.add(Jr)),s=Math.max(s,n.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let z=0;z<n.count;z++)a[z]=new V,c[z]=new V;let l=new V,u=new V,h=new V,f=new Te,g=new Te,v=new Te,E=new V,x=new V;function d(z,A,b){l.fromBufferAttribute(n,z),u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,z),g.fromBufferAttribute(r,A),v.fromBufferAttribute(r,b),u.sub(l),h.sub(l),g.sub(f),v.sub(f);let C=1/(g.x*v.y-v.x*g.y);isFinite(C)&&(E.copy(u).multiplyScalar(v.y).addScaledVector(h,-g.y).multiplyScalar(C),x.copy(h).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(C),a[z].add(E),a[A].add(E),a[b].add(E),c[z].add(x),c[A].add(x),c[b].add(x))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let z=0,A=I.length;z<A;++z){let b=I[z],C=b.start,j=b.count;for(let Y=C,st=C+j;Y<st;Y+=3)d(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let P=new V,w=new V,X=new V,N=new V;function F(z){X.fromBufferAttribute(s,z),N.copy(X);let A=a[z];P.copy(A),P.sub(X.multiplyScalar(X.dot(A))).normalize(),w.crossVectors(N,A);let C=w.dot(c[z])<0?-1:1;o.setXYZW(z,P.x,P.y,P.z,C)}for(let z=0,A=I.length;z<A;++z){let b=I[z],C=b.start,j=b.count;for(let Y=C,st=C+j;Y<st;Y+=3)F(t.getX(Y+0)),F(t.getX(Y+1)),F(t.getX(Y+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,u=new V,h=new V;if(t)for(let f=0,g=t.count;f<g;f+=3){let v=t.getX(f+0),E=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,E),o.fromBufferAttribute(e,x),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,E),l.fromBufferAttribute(n,x),a.add(u),c.add(u),l.add(u),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(E,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,g=e.count;f<g;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)On.fromBufferAttribute(t,e),On.normalize(),t.setXYZ(e,On.x,On.y,On.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),g=0,v=0;for(let E=0,x=c.length;E<x;E++){a.isInterleavedBufferAttribute?g=c[E]*a.data.stride+a.offset:g=c[E]*u;for(let d=0;d<u;d++)f[v++]=l[g++]}return new Pn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],g=t(f,n);c.push(g)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let g=l[h];u.push(g.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,g=h.length;f<g;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wf=new en,lr=new wc,$a=new pi,Xf=new V,Ja=new V,ja=new V,Qa=new V,bu=new V,tc=new V,qf=new V,ec=new V,_n=class extends kn{constructor(t=new zn,e=new vs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){tc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(bu.fromBufferAttribute(h,t),o?tc.addScaledVector(bu,u):tc.addScaledVector(bu.sub(e),u))}e.add(tc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),lr.copy(t.ray).recast(t.near),!($a.containsPoint(lr.origin)===!1&&(lr.intersectSphere($a,Xf)===null||lr.origin.distanceToSquared(Xf)>(t.far-t.near)**2))&&(Wf.copy(r).invert(),lr.copy(t.ray).applyMatrix4(Wf),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,lr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,E=f.length;v<E;v++){let x=f[v],d=o[x.materialIndex],I=Math.max(x.start,g.start),P=Math.min(a.count,Math.min(x.start+x.count,g.start+g.count));for(let w=I,X=P;w<X;w+=3){let N=a.getX(w),F=a.getX(w+1),z=a.getX(w+2);s=nc(this,d,t,n,l,u,h,N,F,z),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let v=Math.max(0,g.start),E=Math.min(a.count,g.start+g.count);for(let x=v,d=E;x<d;x+=3){let I=a.getX(x),P=a.getX(x+1),w=a.getX(x+2);s=nc(this,o,t,n,l,u,h,I,P,w),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,E=f.length;v<E;v++){let x=f[v],d=o[x.materialIndex],I=Math.max(x.start,g.start),P=Math.min(c.count,Math.min(x.start+x.count,g.start+g.count));for(let w=I,X=P;w<X;w+=3){let N=w,F=w+1,z=w+2;s=nc(this,d,t,n,l,u,h,N,F,z),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let v=Math.max(0,g.start),E=Math.min(c.count,g.start+g.count);for(let x=v,d=E;x<d;x+=3){let I=x,P=x+1,w=x+2;s=nc(this,o,t,n,l,u,h,I,P,w),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function ex(i,t,e,n,s,r,o,a){let c;if(t.side===Jn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===qs,a),c===null)return null;ec.copy(a),ec.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ec);return l<e.near||l>e.far?null:{distance:l,point:ec.clone(),object:i}}function nc(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ja),i.getVertexPosition(c,ja),i.getVertexPosition(l,Qa);let u=ex(i,t,e,n,Ja,ja,Qa,qf);if(u){let h=new V;Hs.getBarycoord(qf,Ja,ja,Qa,h),s&&(u.uv=Hs.getInterpolatedAttribute(s,a,c,l,h,new Te)),r&&(u.uv1=Hs.getInterpolatedAttribute(r,a,c,l,h,new Te)),o&&(u.normal=Hs.getInterpolatedAttribute(o,a,c,l,h,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new V,materialIndex:0};Hs.getNormal(Ja,ja,Qa,f.normal),u.face=f,u.barycoord=h}return u}var Zs=class i extends zn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,g=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new En(l,3)),this.setAttribute("normal",new En(u,3)),this.setAttribute("uv",new En(h,2));function v(E,x,d,I,P,w,X,N,F,z,A){let b=w/F,C=X/z,j=w/2,Y=X/2,st=N/2,ft=F+1,lt=z+1,bt=0,K=0,Ut=new V;for(let Zt=0;Zt<lt;Zt++){let oe=Zt*C-Y;for(let xe=0;xe<ft;xe++){let ce=xe*b-j;Ut[E]=ce*I,Ut[x]=oe*P,Ut[d]=st,l.push(Ut.x,Ut.y,Ut.z),Ut[E]=0,Ut[x]=0,Ut[d]=N>0?1:-1,u.push(Ut.x,Ut.y,Ut.z),h.push(xe/F),h.push(1-Zt/z),bt+=1}}for(let Zt=0;Zt<z;Zt++)for(let oe=0;oe<F;oe++){let xe=f+oe+ft*Zt,ce=f+oe+ft*(Zt+1),Q=f+(oe+1)+ft*(Zt+1),Ct=f+(oe+1)+ft*Zt;c.push(xe,ce,Ct),c.push(ce,Q,Ct),K+=6}a.addGroup(g,K,A),g+=K,f+=bt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xo(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ri(i){let t={};for(let e=0;e<i.length;e++){let n=xo(i[e]);for(let s in n)t[s]=n[s]}return t}function nx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xp(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qe.workingColorSpace}var nl={clone:xo,merge:ri},ix=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends ys{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ix,this.fragmentShader=sx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xo(t.uniforms),this.uniformsGroups=nx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Cc=class extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=ps}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vs=new V,Yf=new Te,Kf=new Te,oi=class extends Cc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qo*2*Math.atan(Math.tan(Zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z)}getViewSize(t,e){return this.getViewBounds(t,Yf,Kf),e.subVectors(Kf,Yf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},jr=-90,Qr=1,bh=class extends kn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new oi(jr,Qr,t,e);s.layers=this.layers,this.add(s);let r=new oi(jr,Qr,t,e);r.layers=this.layers,this.add(r);let o=new oi(jr,Qr,t,e);o.layers=this.layers,this.add(o);let a=new oi(jr,Qr,t,e);a.layers=this.layers,this.add(a);let c=new oi(jr,Qr,t,e);c.layers=this.layers,this.add(c);let l=new oi(jr,Qr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ps)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Mc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let E=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=E,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,g),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Pc=class extends jn{constructor(t,e,n,s,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:fo,super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Eh=class extends Gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Pc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ii}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zs(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:xo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jn,blending:Ws});r.uniforms.tEquirect.value=e;let o=new _n(s,r),a=e.minFilter;return e.minFilter===fs&&(e.minFilter=Ii),new bh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Eu=new V,rx=new V,ox=new Re,ds=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Eu.subVectors(n,e).cross(rx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Eu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ox.getNormalMatrix(t),s=this.coplanarPoint(Eu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ur=new pi,ic=new V,ta=class{constructor(t=new ds,e=new ds,n=new ds,s=new ds,r=new ds,o=new ds){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ps){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],f=s[7],g=s[8],v=s[9],E=s[10],x=s[11],d=s[12],I=s[13],P=s[14],w=s[15];if(n[0].setComponents(c-r,f-l,x-g,w-d).normalize(),n[1].setComponents(c+r,f+l,x+g,w+d).normalize(),n[2].setComponents(c+o,f+u,x+v,w+I).normalize(),n[3].setComponents(c-o,f-u,x-v,w-I).normalize(),n[4].setComponents(c-a,f-h,x-E,w-P).normalize(),e===ps)n[5].setComponents(c+a,f+h,x+E,w+P).normalize();else if(e===Mc)n[5].setComponents(a,h,E,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(t){return ur.center.set(0,0,0),ur.radius=.7071067811865476,ur.applyMatrix4(t.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ic.x=s.normal.x>0?t.max.x:t.min.x,ic.y=s.normal.y>0?t.max.y:t.min.y,ic.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ic)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function qp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ax(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let g;if(l instanceof Float32Array)g=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=i.SHORT;else if(l instanceof Uint32Array)g=i.UNSIGNED_INT;else if(l instanceof Int32Array)g=i.INT;else if(l instanceof Int8Array)g=i.BYTE;else if(l instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((g,v)=>g.start-v.start);let f=0;for(let g=1;g<h.length;g++){let v=h[f],E=h[g];E.start<=v.start+v.count+1?v.count=Math.max(v.count,E.start+E.count-v.start):(++f,h[f]=E)}h.length=f+1;for(let g=0,v=h.length;g<v;g++){let E=h[g];i.bufferSubData(l,E.start*u.BYTES_PER_ELEMENT,u,E.start,E.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ic=class i extends zn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,g=[],v=[],E=[],x=[];for(let d=0;d<u;d++){let I=d*f-o;for(let P=0;P<l;P++){let w=P*h-r;v.push(w,-I,0),E.push(0,0,1),x.push(P/a),x.push(1-d/c)}}for(let d=0;d<c;d++)for(let I=0;I<a;I++){let P=I+l*d,w=I+l*(d+1),X=I+1+l*(d+1),N=I+1+l*d;g.push(P,w,N),g.push(w,X,N)}this.setIndex(g),this.setAttribute("position",new En(v,3)),this.setAttribute("normal",new En(E,3)),this.setAttribute("uv",new En(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},cx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lx=`#ifdef USE_ALPHAHASH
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
#endif`,ux=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,px=`#ifdef USE_AOMAP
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
#endif`,mx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gx=`#ifdef USE_BATCHING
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
#endif`,xx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_x=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mx=`#ifdef USE_IRIDESCENCE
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
#endif`,Sx=`#ifdef USE_BUMPMAP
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
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ax=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Px=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ix=`#define PI 3.141592653589793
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
} // validated`,Lx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ox=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",kx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zx=`#ifdef USE_GRADIENTMAP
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
}`,$x=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qx=`uniform bool receiveShadow;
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
#endif`,ty=`#ifdef USE_ENVMAP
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
#endif`,ey=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ry=`PhysicalMaterial material;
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
#endif`,oy=`struct PhysicalMaterial {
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
}`,ay=`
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
#endif`,cy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ly=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,py=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,my=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xy=`#if defined( USE_POINTS_UV )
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
#endif`,yy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_y=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,My=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,by=`#ifdef USE_MORPHTARGETS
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
#endif`,Ey=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ty=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Py=`#ifdef USE_NORMALMAP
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
#endif`,Iy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ly=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ny=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Oy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,By=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ky=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qy=`float getShadowMask() {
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
}`,Yy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ky=`#ifdef USE_SKINNING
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
#endif`,Zy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$y=`#ifdef USE_SKINNING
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
#endif`,Jy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ev=`#ifdef USE_TRANSMISSION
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
#endif`,nv=`#ifdef USE_TRANSMISSION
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,av=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cv=`uniform sampler2D t2D;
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`#include <common>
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
}`,pv=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mv=`#define DISTANCE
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
}`,gv=`#define DISTANCE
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
}`,xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vv=`uniform float scale;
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
}`,_v=`uniform vec3 diffuse;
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
}`,Mv=`#include <common>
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
}`,Sv=`uniform vec3 diffuse;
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
}`,bv=`#define LAMBERT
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
}`,Ev=`#define LAMBERT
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
}`,wv=`#define MATCAP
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
}`,Tv=`#define MATCAP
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
}`,Av=`#define NORMAL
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
}`,Rv=`#define NORMAL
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
}`,Cv=`#define PHONG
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
}`,Pv=`#define PHONG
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
}`,Iv=`#define STANDARD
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
}`,Lv=`#define STANDARD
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
}`,Dv=`#define TOON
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
}`,Uv=`#define TOON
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
}`,Nv=`uniform float size;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Fv=`#include <common>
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
}`,Bv=`uniform vec3 color;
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
}`,kv=`uniform float rotation;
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
}`,zv=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:cx,alphahash_pars_fragment:lx,alphamap_fragment:ux,alphamap_pars_fragment:hx,alphatest_fragment:dx,alphatest_pars_fragment:fx,aomap_fragment:px,aomap_pars_fragment:mx,batching_pars_vertex:gx,batching_vertex:xx,begin_vertex:yx,beginnormal_vertex:vx,bsdfs:_x,iridescence_fragment:Mx,bumpmap_pars_fragment:Sx,clipping_planes_fragment:bx,clipping_planes_pars_fragment:Ex,clipping_planes_pars_vertex:wx,clipping_planes_vertex:Tx,color_fragment:Ax,color_pars_fragment:Rx,color_pars_vertex:Cx,color_vertex:Px,common:Ix,cube_uv_reflection_fragment:Lx,defaultnormal_vertex:Dx,displacementmap_pars_vertex:Ux,displacementmap_vertex:Nx,emissivemap_fragment:Ox,emissivemap_pars_fragment:Fx,colorspace_fragment:Bx,colorspace_pars_fragment:kx,envmap_fragment:zx,envmap_common_pars_fragment:Vx,envmap_pars_fragment:Hx,envmap_pars_vertex:Gx,envmap_physical_pars_fragment:ty,envmap_vertex:Wx,fog_vertex:Xx,fog_pars_vertex:qx,fog_fragment:Yx,fog_pars_fragment:Kx,gradientmap_pars_fragment:Zx,lightmap_pars_fragment:$x,lights_lambert_fragment:Jx,lights_lambert_pars_fragment:jx,lights_pars_begin:Qx,lights_toon_fragment:ey,lights_toon_pars_fragment:ny,lights_phong_fragment:iy,lights_phong_pars_fragment:sy,lights_physical_fragment:ry,lights_physical_pars_fragment:oy,lights_fragment_begin:ay,lights_fragment_maps:cy,lights_fragment_end:ly,logdepthbuf_fragment:uy,logdepthbuf_pars_fragment:hy,logdepthbuf_pars_vertex:dy,logdepthbuf_vertex:fy,map_fragment:py,map_pars_fragment:my,map_particle_fragment:gy,map_particle_pars_fragment:xy,metalnessmap_fragment:yy,metalnessmap_pars_fragment:vy,morphinstance_vertex:_y,morphcolor_vertex:My,morphnormal_vertex:Sy,morphtarget_pars_vertex:by,morphtarget_vertex:Ey,normal_fragment_begin:wy,normal_fragment_maps:Ty,normal_pars_fragment:Ay,normal_pars_vertex:Ry,normal_vertex:Cy,normalmap_pars_fragment:Py,clearcoat_normal_fragment_begin:Iy,clearcoat_normal_fragment_maps:Ly,clearcoat_pars_fragment:Dy,iridescence_pars_fragment:Uy,opaque_fragment:Ny,packing:Oy,premultiplied_alpha_fragment:Fy,project_vertex:By,dithering_fragment:ky,dithering_pars_fragment:zy,roughnessmap_fragment:Vy,roughnessmap_pars_fragment:Hy,shadowmap_pars_fragment:Gy,shadowmap_pars_vertex:Wy,shadowmap_vertex:Xy,shadowmask_pars_fragment:qy,skinbase_vertex:Yy,skinning_pars_vertex:Ky,skinning_vertex:Zy,skinnormal_vertex:$y,specularmap_fragment:Jy,specularmap_pars_fragment:jy,tonemapping_fragment:Qy,tonemapping_pars_fragment:tv,transmission_fragment:ev,transmission_pars_fragment:nv,uv_pars_fragment:iv,uv_pars_vertex:sv,uv_vertex:rv,worldpos_vertex:ov,background_vert:av,background_frag:cv,backgroundCube_vert:lv,backgroundCube_frag:uv,cube_vert:hv,cube_frag:dv,depth_vert:fv,depth_frag:pv,distanceRGBA_vert:mv,distanceRGBA_frag:gv,equirect_vert:xv,equirect_frag:yv,linedashed_vert:vv,linedashed_frag:_v,meshbasic_vert:Mv,meshbasic_frag:Sv,meshlambert_vert:bv,meshlambert_frag:Ev,meshmatcap_vert:wv,meshmatcap_frag:Tv,meshnormal_vert:Av,meshnormal_frag:Rv,meshphong_vert:Cv,meshphong_frag:Pv,meshphysical_vert:Iv,meshphysical_frag:Lv,meshtoon_vert:Dv,meshtoon_frag:Uv,points_vert:Nv,points_frag:Ov,shadow_vert:Fv,shadow_frag:Bv,sprite_vert:kv,sprite_frag:zv},Ot={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Re}},envmap:{envMap:{value:null},envMapRotation:{value:new Re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Re},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0},uvTransform:{value:new Re}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}}},ai={basic:{uniforms:ri([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:ri([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new me(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:ri([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:ri([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:ri([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new me(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:ri([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:ri([Ot.points,Ot.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:ri([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:ri([Ot.common,Ot.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:ri([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:ri([Ot.sprite,Ot.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Re}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:ri([Ot.common,Ot.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:ri([Ot.lights,Ot.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};ai.physical={uniforms:ri([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Re},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Re},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Re},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Re},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Re},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Re}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var sc={r:0,b:0,g:0},hr=new $i,Vv=new en;function Hv(i,t,e,n,s,r,o){let a=new me(0),c=r===!0?0:1,l,u,h=null,f=0,g=null;function v(I){let P=I.isScene===!0?I.background:null;return P&&P.isTexture&&(P=(I.backgroundBlurriness>0?e:t).get(P)),P}function E(I){let P=!1,w=v(I);w===null?d(a,c):w&&w.isColor&&(d(w,1),P=!0);let X=i.xr.getEnvironmentBlendMode();X==="additive"?n.buffers.color.setClear(0,0,0,1,o):X==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||P)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(I,P){let w=v(P);w&&(w.isCubeTexture||w.mapping===tl)?(u===void 0&&(u=new _n(new Zs(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:xo(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(X,N,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),hr.copy(P.backgroundRotation),hr.x*=-1,hr.y*=-1,hr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(hr)),u.material.toneMapped=qe.getTransfer(w.colorSpace)!==ln,(h!==w||f!==w.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,h=w,f=w.version,g=i.toneMapping),u.layers.enableAll(),I.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new _n(new Ic(2,2),new mi({name:"BackgroundMaterial",uniforms:xo(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:qs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=qe.getTransfer(w.colorSpace)!==ln,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||g!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,f=w.version,g=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function d(I,P){I.getRGB(sc,Xp(i)),n.buffers.color.setClear(sc.r,sc.g,sc.b,P,o)}return{getClearColor:function(){return a},setClearColor:function(I,P=1){a.set(I),c=P,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(I){c=I,d(a,c)},render:E,addToRenderList:x}}function Gv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,C,j,Y,st){let ft=!1,lt=h(Y,j,C);r!==lt&&(r=lt,l(r.object)),ft=g(b,Y,j,st),ft&&v(b,Y,j,st),st!==null&&t.update(st,i.ELEMENT_ARRAY_BUFFER),(ft||o)&&(o=!1,w(b,C,j,Y),st!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(st).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,C,j){let Y=j.wireframe===!0,st=n[b.id];st===void 0&&(st={},n[b.id]=st);let ft=st[C.id];ft===void 0&&(ft={},st[C.id]=ft);let lt=ft[Y];return lt===void 0&&(lt=f(c()),ft[Y]=lt),lt}function f(b){let C=[],j=[],Y=[];for(let st=0;st<e;st++)C[st]=0,j[st]=0,Y[st]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:j,attributeDivisors:Y,object:b,attributes:{},index:null}}function g(b,C,j,Y){let st=r.attributes,ft=C.attributes,lt=0,bt=j.getAttributes();for(let K in bt)if(bt[K].location>=0){let Zt=st[K],oe=ft[K];if(oe===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(oe=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(oe=b.instanceColor)),Zt===void 0||Zt.attribute!==oe||oe&&Zt.data!==oe.data)return!0;lt++}return r.attributesNum!==lt||r.index!==Y}function v(b,C,j,Y){let st={},ft=C.attributes,lt=0,bt=j.getAttributes();for(let K in bt)if(bt[K].location>=0){let Zt=ft[K];Zt===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(Zt=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(Zt=b.instanceColor));let oe={};oe.attribute=Zt,Zt&&Zt.data&&(oe.data=Zt.data),st[K]=oe,lt++}r.attributes=st,r.attributesNum=lt,r.index=Y}function E(){let b=r.newAttributes;for(let C=0,j=b.length;C<j;C++)b[C]=0}function x(b){d(b,0)}function d(b,C){let j=r.newAttributes,Y=r.enabledAttributes,st=r.attributeDivisors;j[b]=1,Y[b]===0&&(i.enableVertexAttribArray(b),Y[b]=1),st[b]!==C&&(i.vertexAttribDivisor(b,C),st[b]=C)}function I(){let b=r.newAttributes,C=r.enabledAttributes;for(let j=0,Y=C.length;j<Y;j++)C[j]!==b[j]&&(i.disableVertexAttribArray(j),C[j]=0)}function P(b,C,j,Y,st,ft,lt){lt===!0?i.vertexAttribIPointer(b,C,j,st,ft):i.vertexAttribPointer(b,C,j,Y,st,ft)}function w(b,C,j,Y){E();let st=Y.attributes,ft=j.getAttributes(),lt=C.defaultAttributeValues;for(let bt in ft){let K=ft[bt];if(K.location>=0){let Ut=st[bt];if(Ut===void 0&&(bt==="instanceMatrix"&&b.instanceMatrix&&(Ut=b.instanceMatrix),bt==="instanceColor"&&b.instanceColor&&(Ut=b.instanceColor)),Ut!==void 0){let Zt=Ut.normalized,oe=Ut.itemSize,xe=t.get(Ut);if(xe===void 0)continue;let ce=xe.buffer,Q=xe.type,Ct=xe.bytesPerElement,ne=Q===i.INT||Q===i.UNSIGNED_INT||Ut.gpuType===Jh;if(Ut.isInterleavedBufferAttribute){let zt=Ut.data,ue=zt.stride,ot=Ut.offset;if(zt.isInstancedInterleavedBuffer){for(let Mt=0;Mt<K.locationSize;Mt++)d(K.location+Mt,zt.meshPerAttribute);b.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=zt.meshPerAttribute*zt.count)}else for(let Mt=0;Mt<K.locationSize;Mt++)x(K.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let Mt=0;Mt<K.locationSize;Mt++)P(K.location+Mt,oe/K.locationSize,Q,Zt,ue*Ct,(ot+oe/K.locationSize*Mt)*Ct,ne)}else{if(Ut.isInstancedBufferAttribute){for(let zt=0;zt<K.locationSize;zt++)d(K.location+zt,Ut.meshPerAttribute);b.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let zt=0;zt<K.locationSize;zt++)x(K.location+zt);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let zt=0;zt<K.locationSize;zt++)P(K.location+zt,oe/K.locationSize,Q,Zt,oe*Ct,oe/K.locationSize*zt*Ct,ne)}}else if(lt!==void 0){let Zt=lt[bt];if(Zt!==void 0)switch(Zt.length){case 2:i.vertexAttrib2fv(K.location,Zt);break;case 3:i.vertexAttrib3fv(K.location,Zt);break;case 4:i.vertexAttrib4fv(K.location,Zt);break;default:i.vertexAttrib1fv(K.location,Zt)}}}}I()}function X(){z();for(let b in n){let C=n[b];for(let j in C){let Y=C[j];for(let st in Y)u(Y[st].object),delete Y[st];delete C[j]}delete n[b]}}function N(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let j in C){let Y=C[j];for(let st in Y)u(Y[st].object),delete Y[st];delete C[j]}delete n[b.id]}function F(b){for(let C in n){let j=n[C];if(j[b.id]===void 0)continue;let Y=j[b.id];for(let st in Y)u(Y[st].object),delete Y[st];delete j[b.id]}}function z(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:A,dispose:X,releaseStatesOfGeometry:N,releaseStatesOfProgram:F,initAttributes:E,enableAttribute:x,disableUnusedAttributes:I}}function Wv(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v];e.update(g,n,1)}function c(l,u,h,f){if(h===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let v=0;v<l.length;v++)o(l[v],u[v],f[v]);else{g.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let v=0;for(let E=0;E<h;E++)v+=u[E]*f[E];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Xv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let F=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(F){return!(F!==Mi&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(F){let z=F===sa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(F!==xs&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Zi&&!z)}function c(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),X=v>0,N=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:g,maxVertexTextures:v,maxTextureSize:E,maxCubemapSize:x,maxAttributes:d,maxVertexUniforms:I,maxVaryings:P,maxFragmentUniforms:w,vertexTextures:X,maxSamples:N}}function qv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ds,a=new Re,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let g=h.length!==0||f||n!==0||s;return s=f,n=h.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,g){let v=h.clippingPlanes,E=h.clipIntersection,x=h.clipShadows,d=i.get(h);if(!s||v===null||v.length===0||r&&!x)r?u(null):l();else{let I=r?0:n,P=I*4,w=d.clippingState||null;c.value=w,w=u(v,f,P,g);for(let X=0;X!==P;++X)w[X]=e[X];d.clippingState=w,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=I}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,g,v){let E=h!==null?h.length:0,x=null;if(E!==0){if(x=c.value,v!==!0||x===null){let d=g+E*4,I=f.matrixWorldInverse;a.getNormalMatrix(I),(x===null||x.length<d)&&(x=new Float32Array(d));for(let P=0,w=g;P!==E;++P,w+=4)o.copy(h[P]).applyMatrix4(I,a),o.normal.toArray(x,w),x[w+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,x}}function Yv(i){let t=new WeakMap;function e(o,a){return a===Hu?o.mapping=fo:a===Gu&&(o.mapping=po),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Hu||a===Gu)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Eh(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Lc=class extends Cc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},oo=4,Zf=[.125,.215,.35,.446,.526,.582],mr=20,wu=new Lc,$f=new me,Tu=null,Au=0,Ru=0,Cu=!1,fr=(1+Math.sqrt(5))/2,to=1/fr,Jf=[new V(-fr,to,0),new V(fr,to,0),new V(-to,0,fr),new V(to,0,fr),new V(0,fr,-to),new V(0,fr,to),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Dc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Tu=this._renderer.getRenderTarget(),Au=this._renderer.getActiveCubeFace(),Ru=this._renderer.getActiveMipmapLevel(),Cu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Tu,Au,Ru),this._renderer.xr.enabled=Cu,t.scissorTest=!1,rc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fo||t.mapping===po?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Tu=this._renderer.getRenderTarget(),Au=this._renderer.getActiveCubeFace(),Ru=this._renderer.getActiveMipmapLevel(),Cu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:sa,format:Mi,colorSpace:vo,depthBuffer:!1},s=jf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kv(r)),this._blurMaterial=Zv(r,t,e)}return s}_compileMaterial(t){let e=new _n(this._lodPlanes[0],t);this._renderer.compile(e,wu)}_sceneToCubeUV(t,e,n,s){let a=new oi(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor($f),u.toneMapping=Xs,u.autoClear=!1;let g=new vs({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),v=new _n(new Zs,g),E=!1,x=t.background;x?x.isColor&&(g.color.copy(x),t.background=null,E=!0):(g.color.copy($f),E=!0);for(let d=0;d<6;d++){let I=d%3;I===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):I===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let P=this._cubeSize;rc(s,I*P,d>2?P:0,P,P),u.setRenderTarget(s),E&&u.render(v,a),u.render(t,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===fo||t.mapping===po;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new _n(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;rc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,wu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jf[(s-r-1)%Jf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new _n(this._lodPlanes[s],l),f=l.uniforms,g=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*mr-1),E=r/v,x=isFinite(r)?1+Math.floor(u*E):mr;x>mr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${mr}`);let d=[],I=0;for(let F=0;F<mr;++F){let z=F/E,A=Math.exp(-z*z/2);d.push(A),F===0?I+=A:F<x&&(I+=2*A)}for(let F=0;F<d.length;F++)d[F]=d[F]/I;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:P}=this;f.dTheta.value=v,f.mipInt.value=P-n;let w=this._sizeLods[s],X=3*w*(s>P-oo?s-P+oo:0),N=4*(this._cubeSize-w);rc(e,X,N,3*w,2*w),c.setRenderTarget(e),c.render(h,wu)}};function Kv(i){let t=[],e=[],n=[],s=i,r=i-oo+1+Zf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-oo?c=Zf[o-i+oo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],g=6,v=6,E=3,x=2,d=1,I=new Float32Array(E*v*g),P=new Float32Array(x*v*g),w=new Float32Array(d*v*g);for(let N=0;N<g;N++){let F=N%3*2/3-1,z=N>2?0:-1,A=[F,z,0,F+2/3,z,0,F+2/3,z+1,0,F,z,0,F+2/3,z+1,0,F,z+1,0];I.set(A,E*v*N),P.set(f,x*v*N);let b=[N,N,N,N,N,N];w.set(b,d*v*N)}let X=new zn;X.setAttribute("position",new Pn(I,E)),X.setAttribute("uv",new Pn(P,x)),X.setAttribute("faceIndex",new Pn(w,d)),t.push(X),s>oo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jf(i,t,e){let n=new Gi(i,t,e);return n.texture.mapping=tl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Zv(i,t,e){let n=new Float32Array(mr),s=new V(0,1,0);return new mi({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rd(),fragmentShader:`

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
		`,blending:Ws,depthTest:!1,depthWrite:!1})}function Qf(){return new mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rd(),fragmentShader:`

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
		`,blending:Ws,depthTest:!1,depthWrite:!1})}function tp(){return new mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ws,depthTest:!1,depthWrite:!1})}function rd(){return`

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
	`}function $v(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Hu||c===Gu,u=c===fo||c===po;if(l||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Dc(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let g=a.image;return l&&g&&g.height>0||u&&g&&s(g)?(e===null&&(e=new Dc(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Jv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Yo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function jv(i,t,e,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let v in f.attributes)t.remove(f.attributes[v]);for(let v in f.morphAttributes){let E=f.morphAttributes[v];for(let x=0,d=E.length;x<d;x++)t.remove(E[x])}f.removeEventListener("dispose",o),delete s[f.id];let g=r.get(f);g&&(t.remove(g),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){let f=h.attributes;for(let v in f)t.update(f[v],i.ARRAY_BUFFER);let g=h.morphAttributes;for(let v in g){let E=g[v];for(let x=0,d=E.length;x<d;x++)t.update(E[x],i.ARRAY_BUFFER)}}function l(h){let f=[],g=h.index,v=h.attributes.position,E=0;if(g!==null){let I=g.array;E=g.version;for(let P=0,w=I.length;P<w;P+=3){let X=I[P+0],N=I[P+1],F=I[P+2];f.push(X,N,N,F,F,X)}}else if(v!==void 0){let I=v.array;E=v.version;for(let P=0,w=I.length/3-1;P<w;P+=3){let X=P+0,N=P+1,F=P+2;f.push(X,N,N,F,F,X)}}else return;let x=new(Gp(f)?Rc:Ac)(f,1);x.version=E;let d=r.get(h);d&&t.remove(d),r.set(h,x)}function u(h){let f=r.get(h);if(f){let g=h.index;g!==null&&f.version<g.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Qv(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,g){i.drawElements(n,g,r,f*o),e.update(g,n,1)}function l(f,g,v){v!==0&&(i.drawElementsInstanced(n,g,r,f*o,v),e.update(g,n,v))}function u(f,g,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,f,0,v);let x=0;for(let d=0;d<v;d++)x+=g[d];e.update(x,n,1)}function h(f,g,v,E){if(v===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let d=0;d<f.length;d++)l(f[d]/o,g[d],E[d]);else{x.multiDrawElementsInstancedWEBGL(n,g,0,r,f,0,E,0,v);let d=0;for(let I=0;I<v;I++)d+=g[I]*E[I];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function t_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function e_(i,t,e){let n=new WeakMap,s=new Ye;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let A=function(){F.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],I=a.morphAttributes.color||[],P=0;g===!0&&(P=1),v===!0&&(P=2),E===!0&&(P=3);let w=a.attributes.position.count*P,X=1;w>t.maxTextureSize&&(X=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let N=new Float32Array(w*X*4*h),F=new Ec(N,w,X,h);F.type=Zi,F.needsUpdate=!0;let z=P*4;for(let b=0;b<h;b++){let C=x[b],j=d[b],Y=I[b],st=w*X*4*b;for(let ft=0;ft<C.count;ft++){let lt=ft*z;g===!0&&(s.fromBufferAttribute(C,ft),N[st+lt+0]=s.x,N[st+lt+1]=s.y,N[st+lt+2]=s.z,N[st+lt+3]=0),v===!0&&(s.fromBufferAttribute(j,ft),N[st+lt+4]=s.x,N[st+lt+5]=s.y,N[st+lt+6]=s.z,N[st+lt+7]=0),E===!0&&(s.fromBufferAttribute(Y,ft),N[st+lt+8]=s.x,N[st+lt+9]=s.y,N[st+lt+10]=s.z,N[st+lt+11]=Y.itemSize===4?s.w:1)}}f={count:h,texture:F,size:new Te(w,X)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let E=0;E<l.length;E++)g+=l[E];let v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function n_(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Uc=class extends jn{constructor(t,e,n,s,r,o,a,c,l,u=co){if(u!==co&&u!==go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===co&&(n=xr),n===void 0&&u===go&&(n=mo),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Si,this.minFilter=c!==void 0?c:Si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Yp=new jn,ep=new Uc(1,1),Kp=new Ec,Zp=new Sh,$p=new Pc,np=[],ip=[],sp=new Float32Array(16),rp=new Float32Array(9),op=new Float32Array(4);function _o(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=np[s];if(r===void 0&&(r=new Float32Array(s),np[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function In(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function il(i,t){let e=ip[t];e===void 0&&(e=new Int32Array(t),ip[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function i_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2fv(this.addr,t),Ln(e,t)}}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(In(e,t))return;i.uniform3fv(this.addr,t),Ln(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4fv(this.addr,t),Ln(e,t)}}function a_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,n))return;op.set(n),i.uniformMatrix2fv(this.addr,!1,op),Ln(e,n)}}function c_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,n))return;rp.set(n),i.uniformMatrix3fv(this.addr,!1,rp),Ln(e,n)}}function l_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,n))return;sp.set(n),i.uniformMatrix4fv(this.addr,!1,sp),Ln(e,n)}}function u_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2iv(this.addr,t),Ln(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;i.uniform3iv(this.addr,t),Ln(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4iv(this.addr,t),Ln(e,t)}}function p_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2uiv(this.addr,t),Ln(e,t)}}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;i.uniform3uiv(this.addr,t),Ln(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4uiv(this.addr,t),Ln(e,t)}}function y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ep.compareFunction=Vp,r=ep):r=Yp,e.setTexture2D(t||r,s)}function v_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zp,s)}function __(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||$p,s)}function M_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Kp,s)}function S_(i){switch(i){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return o_;case 35674:return a_;case 35675:return c_;case 35676:return l_;case 5124:case 35670:return u_;case 35667:case 35671:return h_;case 35668:case 35672:return d_;case 35669:case 35673:return f_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return M_}}function b_(i,t){i.uniform1fv(this.addr,t)}function E_(i,t){let e=_o(t,this.size,2);i.uniform2fv(this.addr,e)}function w_(i,t){let e=_o(t,this.size,3);i.uniform3fv(this.addr,e)}function T_(i,t){let e=_o(t,this.size,4);i.uniform4fv(this.addr,e)}function A_(i,t){let e=_o(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function R_(i,t){let e=_o(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function C_(i,t){let e=_o(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function P_(i,t){i.uniform1iv(this.addr,t)}function I_(i,t){i.uniform2iv(this.addr,t)}function L_(i,t){i.uniform3iv(this.addr,t)}function D_(i,t){i.uniform4iv(this.addr,t)}function U_(i,t){i.uniform1uiv(this.addr,t)}function N_(i,t){i.uniform2uiv(this.addr,t)}function O_(i,t){i.uniform3uiv(this.addr,t)}function F_(i,t){i.uniform4uiv(this.addr,t)}function B_(i,t,e){let n=this.cache,s=t.length,r=il(e,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Yp,r[o])}function k_(i,t,e){let n=this.cache,s=t.length,r=il(e,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zp,r[o])}function z_(i,t,e){let n=this.cache,s=t.length,r=il(e,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||$p,r[o])}function V_(i,t,e){let n=this.cache,s=t.length,r=il(e,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Kp,r[o])}function H_(i){switch(i){case 5126:return b_;case 35664:return E_;case 35665:return w_;case 35666:return T_;case 35674:return A_;case 35675:return R_;case 35676:return C_;case 5124:case 35670:return P_;case 35667:case 35671:return I_;case 35668:case 35672:return L_;case 35669:case 35673:return D_;case 5125:return U_;case 36294:return N_;case 36295:return O_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return V_}}var wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=S_(e.type)}},Th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H_(e.type)}},Ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Pu=/(\w+)(\])?(\[|\.)?/g;function ap(i,t){i.seq.push(t),i.map[t.id]=t}function G_(i,t,e){let n=i.name,s=n.length;for(Pu.lastIndex=0;;){let r=Pu.exec(n),o=Pu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ap(e,l===void 0?new wh(a,i,t):new Th(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Ah(a),ap(e,h)),e=h}}}var uo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);G_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function cp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var W_=37297,X_=0;function q_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var lp=new Re;function Y_(i){qe._getMatrix(lp,qe.workingColorSpace,i);let t=`mat3( ${lp.elements.map(e=>e.toFixed(4))} )`;switch(qe.getTransfer(i)){case el:return[t,"LinearTransferOETF"];case ln:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function up(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+q_(i.getShaderSource(t),o)}else return s}function K_(i,t){let e=Y_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Z_(i,t){let e;switch(t){case a0:e="Linear";break;case c0:e="Reinhard";break;case l0:e="Cineon";break;case $h:e="ACESFilmic";break;case h0:e="AgX";break;case d0:e="Neutral";break;case u0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var oc=new V;function $_(){qe.getLuminanceCoefficients(oc);let i=oc.x.toFixed(4),t=oc.y.toFixed(4),e=oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function j_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Q_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ko(i){return i!==""}function hp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var tM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(i){return i.replace(tM,nM)}var eM=new Map;function nM(i,t){let e=Oe[t];if(e===void 0){let n=eM.get(t);if(n!==void 0)e=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rh(e)}var iM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fp(i){return i.replace(iM,sM)}function sM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pp(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function rM(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===zg?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hs&&(t="SHADOWMAP_TYPE_VSM"),t}function oM(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case fo:case po:t="ENVMAP_TYPE_CUBE";break;case tl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function aM(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===po&&(t="ENVMAP_MODE_REFRACTION"),t}function cM(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cp:t="ENVMAP_BLENDING_MULTIPLY";break;case r0:t="ENVMAP_BLENDING_MIX";break;case o0:t="ENVMAP_BLENDING_ADD";break}return t}function lM(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function uM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=rM(e),l=oM(e),u=aM(e),h=cM(e),f=lM(e),g=J_(e),v=j_(r),E=s.createProgram(),x,d,I=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ko).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ko).join(`
`),d.length>0&&(d+=`
`)):(x=[pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),d=[pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xs?"#define TONE_MAPPING":"",e.toneMapping!==Xs?Oe.tonemapping_pars_fragment:"",e.toneMapping!==Xs?Z_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,K_("linearToOutputTexel",e.outputColorSpace),$_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ko).join(`
`)),o=Rh(o),o=hp(o,e),o=dp(o,e),a=Rh(a),a=hp(a,e),a=dp(a,e),o=fp(o),a=fp(a),e.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,x=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===Af?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let P=I+x+o,w=I+d+a,X=cp(s,s.VERTEX_SHADER,P),N=cp(s,s.FRAGMENT_SHADER,w);s.attachShader(E,X),s.attachShader(E,N),e.index0AttributeName!==void 0?s.bindAttribLocation(E,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function F(C){if(i.debug.checkShaderErrors){let j=s.getProgramInfoLog(E).trim(),Y=s.getShaderInfoLog(X).trim(),st=s.getShaderInfoLog(N).trim(),ft=!0,lt=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(ft=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,E,X,N);else{let bt=up(s,X,"vertex"),K=up(s,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+j+`
`+bt+`
`+K)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(Y===""||st==="")&&(lt=!1);lt&&(C.diagnostics={runnable:ft,programLog:j,vertexShader:{log:Y,prefix:x},fragmentShader:{log:st,prefix:d}})}s.deleteShader(X),s.deleteShader(N),z=new uo(s,E),A=Q_(s,E)}let z;this.getUniforms=function(){return z===void 0&&F(this),z};let A;this.getAttributes=function(){return A===void 0&&F(this),A};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(E,W_)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=X_++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=X,this.fragmentShader=N,this}var hM=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ph(t),e.set(t,n)),n}},Ph=class{constructor(t){this.id=hM++,this.code=t,this.usedTimes=0}};function dM(i,t,e,n,s,r,o){let a=new Tc,c=new Ch,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,g=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(A){return l.add(A),A===0?"uv":`uv${A}`}function x(A,b,C,j,Y){let st=j.fog,ft=Y.geometry,lt=A.isMeshStandardMaterial?j.environment:null,bt=(A.isMeshStandardMaterial?e:t).get(A.envMap||lt),K=bt&&bt.mapping===tl?bt.image.height:null,Ut=v[A.type];A.precision!==null&&(g=s.getMaxPrecision(A.precision),g!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",g,"instead."));let Zt=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,oe=Zt!==void 0?Zt.length:0,xe=0;ft.morphAttributes.position!==void 0&&(xe=1),ft.morphAttributes.normal!==void 0&&(xe=2),ft.morphAttributes.color!==void 0&&(xe=3);let ce,Q,Ct,ne;if(Ut){let se=ai[Ut];ce=se.vertexShader,Q=se.fragmentShader}else ce=A.vertexShader,Q=A.fragmentShader,c.update(A),Ct=c.getVertexShaderID(A),ne=c.getFragmentShaderID(A);let zt=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),ot=Y.isInstancedMesh===!0,Mt=Y.isBatchedMesh===!0,_t=!!A.map,Ft=!!A.matcap,he=!!bt,O=!!A.aoMap,Pe=!!A.lightMap,be=!!A.bumpMap,Rt=!!A.normalMap,Lt=!!A.displacementMap,ye=!!A.emissiveMap,Wt=!!A.metalnessMap,R=!!A.roughnessMap,_=A.anisotropy>0,$=A.clearcoat>0,pt=A.dispersion>0,tt=A.iridescence>0,Z=A.sheen>0,Xt=A.transmission>0,Nt=_&&!!A.anisotropyMap,Dt=$&&!!A.clearcoatMap,ze=$&&!!A.clearcoatNormalMap,Pt=$&&!!A.clearcoatRoughnessMap,ee=tt&&!!A.iridescenceMap,pe=tt&&!!A.iridescenceThicknessMap,ve=Z&&!!A.sheenColorMap,te=Z&&!!A.sheenRoughnessMap,Be=!!A.specularMap,Ae=!!A.specularColorMap,an=!!A.specularIntensityMap,H=Xt&&!!A.transmissionMap,Ht=Xt&&!!A.thicknessMap,ut=!!A.gradientMap,xt=!!A.alphaMap,Yt=A.alphaTest>0,Gt=!!A.alphaHash,we=!!A.extensions,un=Xs;A.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(un=i.toneMapping);let Ie={shaderID:Ut,shaderType:A.type,shaderName:A.name,vertexShader:ce,fragmentShader:Q,defines:A.defines,customVertexShaderID:Ct,customFragmentShaderID:ne,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:g,batching:Mt,batchingColor:Mt&&Y._colorsTexture!==null,instancing:ot,instancingColor:ot&&Y.instanceColor!==null,instancingMorph:ot&&Y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:vo,alphaToCoverage:!!A.alphaToCoverage,map:_t,matcap:Ft,envMap:he,envMapMode:he&&bt.mapping,envMapCubeUVHeight:K,aoMap:O,lightMap:Pe,bumpMap:be,normalMap:Rt,displacementMap:f&&Lt,emissiveMap:ye,normalMapObjectSpace:Rt&&A.normalMapType===g0,normalMapTangentSpace:Rt&&A.normalMapType===zp,metalnessMap:Wt,roughnessMap:R,anisotropy:_,anisotropyMap:Nt,clearcoat:$,clearcoatMap:Dt,clearcoatNormalMap:ze,clearcoatRoughnessMap:Pt,dispersion:pt,iridescence:tt,iridescenceMap:ee,iridescenceThicknessMap:pe,sheen:Z,sheenColorMap:ve,sheenRoughnessMap:te,specularMap:Be,specularColorMap:Ae,specularIntensityMap:an,transmission:Xt,transmissionMap:H,thicknessMap:Ht,gradientMap:ut,opaque:A.transparent===!1&&A.blending===ao&&A.alphaToCoverage===!1,alphaMap:xt,alphaTest:Yt,alphaHash:Gt,combine:A.combine,mapUv:_t&&E(A.map.channel),aoMapUv:O&&E(A.aoMap.channel),lightMapUv:Pe&&E(A.lightMap.channel),bumpMapUv:be&&E(A.bumpMap.channel),normalMapUv:Rt&&E(A.normalMap.channel),displacementMapUv:Lt&&E(A.displacementMap.channel),emissiveMapUv:ye&&E(A.emissiveMap.channel),metalnessMapUv:Wt&&E(A.metalnessMap.channel),roughnessMapUv:R&&E(A.roughnessMap.channel),anisotropyMapUv:Nt&&E(A.anisotropyMap.channel),clearcoatMapUv:Dt&&E(A.clearcoatMap.channel),clearcoatNormalMapUv:ze&&E(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&E(A.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&E(A.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&E(A.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&E(A.sheenColorMap.channel),sheenRoughnessMapUv:te&&E(A.sheenRoughnessMap.channel),specularMapUv:Be&&E(A.specularMap.channel),specularColorMapUv:Ae&&E(A.specularColorMap.channel),specularIntensityMapUv:an&&E(A.specularIntensityMap.channel),transmissionMapUv:H&&E(A.transmissionMap.channel),thicknessMapUv:Ht&&E(A.thicknessMap.channel),alphaMapUv:xt&&E(A.alphaMap.channel),vertexTangents:!!ft.attributes.tangent&&(Rt||_),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!ft.attributes.uv&&(_t||xt),fog:!!st,useFog:A.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ue,skinning:Y.isSkinnedMesh===!0,morphTargets:ft.morphAttributes.position!==void 0,morphNormals:ft.morphAttributes.normal!==void 0,morphColors:ft.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:xe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:un,decodeVideoTexture:_t&&A.map.isVideoTexture===!0&&qe.getTransfer(A.map.colorSpace)===ln,decodeVideoTextureEmissive:ye&&A.emissiveMap.isVideoTexture===!0&&qe.getTransfer(A.emissiveMap.colorSpace)===ln,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===zi,flipSided:A.side===Jn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:we&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&A.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function d(A){let b=[];if(A.shaderID?b.push(A.shaderID):(b.push(A.customVertexShaderID),b.push(A.customFragmentShaderID)),A.defines!==void 0)for(let C in A.defines)b.push(C),b.push(A.defines[C]);return A.isRawShaderMaterial===!1&&(I(b,A),P(b,A),b.push(i.outputColorSpace)),b.push(A.customProgramCacheKey),b.join()}function I(A,b){A.push(b.precision),A.push(b.outputColorSpace),A.push(b.envMapMode),A.push(b.envMapCubeUVHeight),A.push(b.mapUv),A.push(b.alphaMapUv),A.push(b.lightMapUv),A.push(b.aoMapUv),A.push(b.bumpMapUv),A.push(b.normalMapUv),A.push(b.displacementMapUv),A.push(b.emissiveMapUv),A.push(b.metalnessMapUv),A.push(b.roughnessMapUv),A.push(b.anisotropyMapUv),A.push(b.clearcoatMapUv),A.push(b.clearcoatNormalMapUv),A.push(b.clearcoatRoughnessMapUv),A.push(b.iridescenceMapUv),A.push(b.iridescenceThicknessMapUv),A.push(b.sheenColorMapUv),A.push(b.sheenRoughnessMapUv),A.push(b.specularMapUv),A.push(b.specularColorMapUv),A.push(b.specularIntensityMapUv),A.push(b.transmissionMapUv),A.push(b.thicknessMapUv),A.push(b.combine),A.push(b.fogExp2),A.push(b.sizeAttenuation),A.push(b.morphTargetsCount),A.push(b.morphAttributeCount),A.push(b.numDirLights),A.push(b.numPointLights),A.push(b.numSpotLights),A.push(b.numSpotLightMaps),A.push(b.numHemiLights),A.push(b.numRectAreaLights),A.push(b.numDirLightShadows),A.push(b.numPointLightShadows),A.push(b.numSpotLightShadows),A.push(b.numSpotLightShadowsWithMaps),A.push(b.numLightProbes),A.push(b.shadowMapType),A.push(b.toneMapping),A.push(b.numClippingPlanes),A.push(b.numClipIntersection),A.push(b.depthPacking)}function P(A,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),A.push(a.mask)}function w(A){let b=v[A.type],C;if(b){let j=ai[b];C=nl.clone(j.uniforms)}else C=A.uniforms;return C}function X(A,b){let C;for(let j=0,Y=u.length;j<Y;j++){let st=u[j];if(st.cacheKey===b){C=st,++C.usedTimes;break}}return C===void 0&&(C=new uM(i,b,A,r),u.push(C)),C}function N(A){if(--A.usedTimes===0){let b=u.indexOf(A);u[b]=u[u.length-1],u.pop(),A.destroy()}}function F(A){c.remove(A)}function z(){c.dispose()}return{getParameters:x,getProgramCacheKey:d,getUniforms:w,acquireProgram:X,releaseProgram:N,releaseShaderCache:F,programs:u,dispose:z}}function fM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function pM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function mp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,g,v,E,x){let d=i[t];return d===void 0?(d={id:h.id,object:h,geometry:f,material:g,groupOrder:v,renderOrder:h.renderOrder,z:E,group:x},i[t]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=g,d.groupOrder=v,d.renderOrder=h.renderOrder,d.z=E,d.group=x),t++,d}function a(h,f,g,v,E,x){let d=o(h,f,g,v,E,x);g.transmission>0?n.push(d):g.transparent===!0?s.push(d):e.push(d)}function c(h,f,g,v,E,x){let d=o(h,f,g,v,E,x);g.transmission>0?n.unshift(d):g.transparent===!0?s.unshift(d):e.unshift(d)}function l(h,f){e.length>1&&e.sort(h||pM),n.length>1&&n.sort(f||mp),s.length>1&&s.sort(f||mp)}function u(){for(let h=t,f=i.length;h<f;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function mM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new gp,i.set(n,[o])):s>=r.length?(o=new gp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function gM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new me};break;case"SpotLight":e={position:new V,direction:new V,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new me,groundColor:new me};break;case"RectAreaLight":e={color:new me,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function xM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var yM=0;function vM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _M(i){let t=new gM,e=xM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let s=new V,r=new en,o=new en;function a(l){let u=0,h=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let g=0,v=0,E=0,x=0,d=0,I=0,P=0,w=0,X=0,N=0,F=0;l.sort(vM);for(let A=0,b=l.length;A<b;A++){let C=l[A],j=C.color,Y=C.intensity,st=C.distance,ft=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=j.r*Y,h+=j.g*Y,f+=j.b*Y;else if(C.isLightProbe){for(let lt=0;lt<9;lt++)n.probe[lt].addScaledVector(C.sh.coefficients[lt],Y);F++}else if(C.isDirectionalLight){let lt=t.get(C);if(lt.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let bt=C.shadow,K=e.get(C);K.shadowIntensity=bt.intensity,K.shadowBias=bt.bias,K.shadowNormalBias=bt.normalBias,K.shadowRadius=bt.radius,K.shadowMapSize=bt.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=ft,n.directionalShadowMatrix[g]=C.shadow.matrix,I++}n.directional[g]=lt,g++}else if(C.isSpotLight){let lt=t.get(C);lt.position.setFromMatrixPosition(C.matrixWorld),lt.color.copy(j).multiplyScalar(Y),lt.distance=st,lt.coneCos=Math.cos(C.angle),lt.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),lt.decay=C.decay,n.spot[E]=lt;let bt=C.shadow;if(C.map&&(n.spotLightMap[X]=C.map,X++,bt.updateMatrices(C),C.castShadow&&N++),n.spotLightMatrix[E]=bt.matrix,C.castShadow){let K=e.get(C);K.shadowIntensity=bt.intensity,K.shadowBias=bt.bias,K.shadowNormalBias=bt.normalBias,K.shadowRadius=bt.radius,K.shadowMapSize=bt.mapSize,n.spotShadow[E]=K,n.spotShadowMap[E]=ft,w++}E++}else if(C.isRectAreaLight){let lt=t.get(C);lt.color.copy(j).multiplyScalar(Y),lt.halfWidth.set(C.width*.5,0,0),lt.halfHeight.set(0,C.height*.5,0),n.rectArea[x]=lt,x++}else if(C.isPointLight){let lt=t.get(C);if(lt.color.copy(C.color).multiplyScalar(C.intensity),lt.distance=C.distance,lt.decay=C.decay,C.castShadow){let bt=C.shadow,K=e.get(C);K.shadowIntensity=bt.intensity,K.shadowBias=bt.bias,K.shadowNormalBias=bt.normalBias,K.shadowRadius=bt.radius,K.shadowMapSize=bt.mapSize,K.shadowCameraNear=bt.camera.near,K.shadowCameraFar=bt.camera.far,n.pointShadow[v]=K,n.pointShadowMap[v]=ft,n.pointShadowMatrix[v]=C.shadow.matrix,P++}n.point[v]=lt,v++}else if(C.isHemisphereLight){let lt=t.get(C);lt.skyColor.copy(C.color).multiplyScalar(Y),lt.groundColor.copy(C.groundColor).multiplyScalar(Y),n.hemi[d]=lt,d++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let z=n.hash;(z.directionalLength!==g||z.pointLength!==v||z.spotLength!==E||z.rectAreaLength!==x||z.hemiLength!==d||z.numDirectionalShadows!==I||z.numPointShadows!==P||z.numSpotShadows!==w||z.numSpotMaps!==X||z.numLightProbes!==F)&&(n.directional.length=g,n.spot.length=E,n.rectArea.length=x,n.point.length=v,n.hemi.length=d,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=P,n.pointShadowMap.length=P,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=P,n.spotLightMatrix.length=w+X-N,n.spotLightMap.length=X,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=F,z.directionalLength=g,z.pointLength=v,z.spotLength=E,z.rectAreaLength=x,z.hemiLength=d,z.numDirectionalShadows=I,z.numPointShadows=P,z.numSpotShadows=w,z.numSpotMaps=X,z.numLightProbes=F,n.version=yM++)}function c(l,u){let h=0,f=0,g=0,v=0,E=0,x=u.matrixWorldInverse;for(let d=0,I=l.length;d<I;d++){let P=l[d];if(P.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),h++}else if(P.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),g++}else if(P.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(x),o.identity(),r.copy(P.matrixWorld),r.premultiply(x),o.extractRotation(r),w.halfWidth.set(P.width*.5,0,0),w.halfHeight.set(0,P.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(P.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(x),f++}else if(P.isHemisphereLight){let w=n.hemi[E];w.direction.setFromMatrixPosition(P.matrixWorld),w.direction.transformDirection(x),E++}}}return{setup:a,setupView:c,state:n}}function xp(i){let t=new _M(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function MM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new xp(i),t.set(s,[a])):r>=o.length?(a=new xp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ih=class extends ys{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=p0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lh=class extends ys{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},SM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bM=`uniform sampler2D shadow_pass;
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
}`;function EM(i,t,e){let n=new ta,s=new Te,r=new Te,o=new Ye,a=new Ih({depthPacking:m0}),c=new Lh,l={},u=e.maxTextureSize,h={[qs]:Jn,[Jn]:qs,[zi]:zi},f=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:SM,fragmentShader:bM}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let v=new zn;v.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new _n(v,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qc;let d=this.type;this.render=function(N,F,z){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||N.length===0)return;let A=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),j=i.state;j.setBlending(Ws),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let Y=d!==hs&&this.type===hs,st=d===hs&&this.type!==hs;for(let ft=0,lt=N.length;ft<lt;ft++){let bt=N[ft],K=bt.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",bt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let Ut=K.getFrameExtents();if(s.multiply(Ut),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Ut.x),s.x=r.x*Ut.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Ut.y),s.y=r.y*Ut.y,K.mapSize.y=r.y)),K.map===null||Y===!0||st===!0){let oe=this.type!==hs?{minFilter:Si,magFilter:Si}:{};K.map!==null&&K.map.dispose(),K.map=new Gi(s.x,s.y,oe),K.map.texture.name=bt.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let Zt=K.getViewportCount();for(let oe=0;oe<Zt;oe++){let xe=K.getViewport(oe);o.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),j.viewport(o),K.updateMatrices(bt,oe),n=K.getFrustum(),w(F,z,K.camera,bt,this.type)}K.isPointLightShadow!==!0&&this.type===hs&&I(K,z),K.needsUpdate=!1}d=this.type,x.needsUpdate=!1,i.setRenderTarget(A,b,C)};function I(N,F){let z=t.update(E);f.defines.VSM_SAMPLES!==N.blurSamples&&(f.defines.VSM_SAMPLES=N.blurSamples,g.defines.VSM_SAMPLES=N.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new Gi(s.x,s.y)),f.uniforms.shadow_pass.value=N.map.texture,f.uniforms.resolution.value=N.mapSize,f.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(F,null,z,f,E,null),g.uniforms.shadow_pass.value=N.mapPass.texture,g.uniforms.resolution.value=N.mapSize,g.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(F,null,z,g,E,null)}function P(N,F,z,A){let b=null,C=z.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(C!==void 0)b=C;else if(b=z.isPointLight===!0?c:a,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let j=b.uuid,Y=F.uuid,st=l[j];st===void 0&&(st={},l[j]=st);let ft=st[Y];ft===void 0&&(ft=b.clone(),st[Y]=ft,F.addEventListener("dispose",X)),b=ft}if(b.visible=F.visible,b.wireframe=F.wireframe,A===hs?b.side=F.shadowSide!==null?F.shadowSide:F.side:b.side=F.shadowSide!==null?F.shadowSide:h[F.side],b.alphaMap=F.alphaMap,b.alphaTest=F.alphaTest,b.map=F.map,b.clipShadows=F.clipShadows,b.clippingPlanes=F.clippingPlanes,b.clipIntersection=F.clipIntersection,b.displacementMap=F.displacementMap,b.displacementScale=F.displacementScale,b.displacementBias=F.displacementBias,b.wireframeLinewidth=F.wireframeLinewidth,b.linewidth=F.linewidth,z.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let j=i.properties.get(b);j.light=z}return b}function w(N,F,z,A,b){if(N.visible===!1)return;if(N.layers.test(F.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&b===hs)&&(!N.frustumCulled||n.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,N.matrixWorld);let Y=t.update(N),st=N.material;if(Array.isArray(st)){let ft=Y.groups;for(let lt=0,bt=ft.length;lt<bt;lt++){let K=ft[lt],Ut=st[K.materialIndex];if(Ut&&Ut.visible){let Zt=P(N,Ut,A,b);N.onBeforeShadow(i,N,F,z,Y,Zt,K),i.renderBufferDirect(z,null,Y,Zt,N,K),N.onAfterShadow(i,N,F,z,Y,Zt,K)}}}else if(st.visible){let ft=P(N,st,A,b);N.onBeforeShadow(i,N,F,z,Y,ft,null),i.renderBufferDirect(z,null,Y,ft,N,null),N.onAfterShadow(i,N,F,z,Y,ft,null)}}let j=N.children;for(let Y=0,st=j.length;Y<st;Y++)w(j[Y],F,z,A,b)}function X(N){N.target.removeEventListener("dispose",X);for(let z in l){let A=l[z],b=N.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}var wM={[Nu]:Ou,[Fu]:zu,[Bu]:Vu,[ho]:ku,[Ou]:Nu,[zu]:Fu,[Vu]:Bu,[ku]:ho};function TM(i,t){function e(){let H=!1,Ht=new Ye,ut=null,xt=new Ye(0,0,0,0);return{setMask:function(Yt){ut!==Yt&&!H&&(i.colorMask(Yt,Yt,Yt,Yt),ut=Yt)},setLocked:function(Yt){H=Yt},setClear:function(Yt,Gt,we,un,Ie){Ie===!0&&(Yt*=un,Gt*=un,we*=un),Ht.set(Yt,Gt,we,un),xt.equals(Ht)===!1&&(i.clearColor(Yt,Gt,we,un),xt.copy(Ht))},reset:function(){H=!1,ut=null,xt.set(-1,0,0,0)}}}function n(){let H=!1,Ht=!1,ut=null,xt=null,Yt=null;return{setReversed:function(Gt){if(Ht!==Gt){let we=t.get("EXT_clip_control");Ht?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT);let un=Yt;Yt=null,this.setClear(un)}Ht=Gt},getReversed:function(){return Ht},setTest:function(Gt){Gt?zt(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(Gt){ut!==Gt&&!H&&(i.depthMask(Gt),ut=Gt)},setFunc:function(Gt){if(Ht&&(Gt=wM[Gt]),xt!==Gt){switch(Gt){case Nu:i.depthFunc(i.NEVER);break;case Ou:i.depthFunc(i.ALWAYS);break;case Fu:i.depthFunc(i.LESS);break;case ho:i.depthFunc(i.LEQUAL);break;case Bu:i.depthFunc(i.EQUAL);break;case ku:i.depthFunc(i.GEQUAL);break;case zu:i.depthFunc(i.GREATER);break;case Vu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Gt}},setLocked:function(Gt){H=Gt},setClear:function(Gt){Yt!==Gt&&(Ht&&(Gt=1-Gt),i.clearDepth(Gt),Yt=Gt)},reset:function(){H=!1,ut=null,xt=null,Yt=null,Ht=!1}}}function s(){let H=!1,Ht=null,ut=null,xt=null,Yt=null,Gt=null,we=null,un=null,Ie=null;return{setTest:function(se){H||(se?zt(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(se){Ht!==se&&!H&&(i.stencilMask(se),Ht=se)},setFunc:function(se,ie,ke){(ut!==se||xt!==ie||Yt!==ke)&&(i.stencilFunc(se,ie,ke),ut=se,xt=ie,Yt=ke)},setOp:function(se,ie,ke){(Gt!==se||we!==ie||un!==ke)&&(i.stencilOp(se,ie,ke),Gt=se,we=ie,un=ke)},setLocked:function(se){H=se},setClear:function(se){Ie!==se&&(i.clearStencil(se),Ie=se)},reset:function(){H=!1,Ht=null,ut=null,xt=null,Yt=null,Gt=null,we=null,un=null,Ie=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,g=[],v=null,E=!1,x=null,d=null,I=null,P=null,w=null,X=null,N=null,F=new me(0,0,0),z=0,A=!1,b=null,C=null,j=null,Y=null,st=null,ft=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),lt=!1,bt=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(bt=parseFloat(/^WebGL (\d)/.exec(K)[1]),lt=bt>=1):K.indexOf("OpenGL ES")!==-1&&(bt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),lt=bt>=2);let Ut=null,Zt={},oe=i.getParameter(i.SCISSOR_BOX),xe=i.getParameter(i.VIEWPORT),ce=new Ye().fromArray(oe),Q=new Ye().fromArray(xe);function Ct(H,Ht,ut,xt){let Yt=new Uint8Array(4),Gt=i.createTexture();i.bindTexture(H,Gt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<ut;we++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Ht,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Yt):i.texImage2D(Ht+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Yt);return Gt}let ne={};ne[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),zt(i.DEPTH_TEST),o.setFunc(ho),be(!1),Rt(vf),zt(i.CULL_FACE),O(Ws);function zt(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function ue(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function ot(H,Ht){return h[H]!==Ht?(i.bindFramebuffer(H,Ht),h[H]=Ht,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ht),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ht),!0):!1}function Mt(H,Ht){let ut=g,xt=!1;if(H){ut=f.get(Ht),ut===void 0&&(ut=[],f.set(Ht,ut));let Yt=H.textures;if(ut.length!==Yt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Gt=0,we=Yt.length;Gt<we;Gt++)ut[Gt]=i.COLOR_ATTACHMENT0+Gt;ut.length=Yt.length,xt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,xt=!0);xt&&i.drawBuffers(ut)}function _t(H){return v!==H?(i.useProgram(H),v=H,!0):!1}let Ft={[pr]:i.FUNC_ADD,[Hg]:i.FUNC_SUBTRACT,[Gg]:i.FUNC_REVERSE_SUBTRACT};Ft[Wg]=i.MIN,Ft[Xg]=i.MAX;let he={[qg]:i.ZERO,[Yg]:i.ONE,[Kg]:i.SRC_COLOR,[Du]:i.SRC_ALPHA,[t0]:i.SRC_ALPHA_SATURATE,[jg]:i.DST_COLOR,[$g]:i.DST_ALPHA,[Zg]:i.ONE_MINUS_SRC_COLOR,[Uu]:i.ONE_MINUS_SRC_ALPHA,[Qg]:i.ONE_MINUS_DST_COLOR,[Jg]:i.ONE_MINUS_DST_ALPHA,[e0]:i.CONSTANT_COLOR,[n0]:i.ONE_MINUS_CONSTANT_COLOR,[i0]:i.CONSTANT_ALPHA,[s0]:i.ONE_MINUS_CONSTANT_ALPHA};function O(H,Ht,ut,xt,Yt,Gt,we,un,Ie,se){if(H===Ws){E===!0&&(ue(i.BLEND),E=!1);return}if(E===!1&&(zt(i.BLEND),E=!0),H!==Vg){if(H!==x||se!==A){if((d!==pr||w!==pr)&&(i.blendEquation(i.FUNC_ADD),d=pr,w=pr),se)switch(H){case ao:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _f:i.blendFunc(i.ONE,i.ONE);break;case Mf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case ao:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _f:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Mf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}I=null,P=null,X=null,N=null,F.set(0,0,0),z=0,x=H,A=se}return}Yt=Yt||Ht,Gt=Gt||ut,we=we||xt,(Ht!==d||Yt!==w)&&(i.blendEquationSeparate(Ft[Ht],Ft[Yt]),d=Ht,w=Yt),(ut!==I||xt!==P||Gt!==X||we!==N)&&(i.blendFuncSeparate(he[ut],he[xt],he[Gt],he[we]),I=ut,P=xt,X=Gt,N=we),(un.equals(F)===!1||Ie!==z)&&(i.blendColor(un.r,un.g,un.b,Ie),F.copy(un),z=Ie),x=H,A=!1}function Pe(H,Ht){H.side===zi?ue(i.CULL_FACE):zt(i.CULL_FACE);let ut=H.side===Jn;Ht&&(ut=!ut),be(ut),H.blending===ao&&H.transparent===!1?O(Ws):O(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let xt=H.stencilWrite;a.setTest(xt),xt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ye(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?zt(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(H){b!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),b=H)}function Rt(H){H!==Bg?(zt(i.CULL_FACE),H!==C&&(H===vf?i.cullFace(i.BACK):H===kg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),C=H}function Lt(H){H!==j&&(lt&&i.lineWidth(H),j=H)}function ye(H,Ht,ut){H?(zt(i.POLYGON_OFFSET_FILL),(Y!==Ht||st!==ut)&&(i.polygonOffset(Ht,ut),Y=Ht,st=ut)):ue(i.POLYGON_OFFSET_FILL)}function Wt(H){H?zt(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function R(H){H===void 0&&(H=i.TEXTURE0+ft-1),Ut!==H&&(i.activeTexture(H),Ut=H)}function _(H,Ht,ut){ut===void 0&&(Ut===null?ut=i.TEXTURE0+ft-1:ut=Ut);let xt=Zt[ut];xt===void 0&&(xt={type:void 0,texture:void 0},Zt[ut]=xt),(xt.type!==H||xt.texture!==Ht)&&(Ut!==ut&&(i.activeTexture(ut),Ut=ut),i.bindTexture(H,Ht||ne[H]),xt.type=H,xt.texture=Ht)}function $(){let H=Zt[Ut];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function pt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Xt(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Nt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Dt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ze(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pt(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ee(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pe(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ve(H){ce.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),ce.copy(H))}function te(H){Q.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Q.copy(H))}function Be(H,Ht){let ut=l.get(Ht);ut===void 0&&(ut=new WeakMap,l.set(Ht,ut));let xt=ut.get(H);xt===void 0&&(xt=i.getUniformBlockIndex(Ht,H.name),ut.set(H,xt))}function Ae(H,Ht){let xt=l.get(Ht).get(H);c.get(Ht)!==xt&&(i.uniformBlockBinding(Ht,xt,H.__bindingPointIndex),c.set(Ht,xt))}function an(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Ut=null,Zt={},h={},f=new WeakMap,g=[],v=null,E=!1,x=null,d=null,I=null,P=null,w=null,X=null,N=null,F=new me(0,0,0),z=0,A=!1,b=null,C=null,j=null,Y=null,st=null,ce.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:zt,disable:ue,bindFramebuffer:ot,drawBuffers:Mt,useProgram:_t,setBlending:O,setMaterial:Pe,setFlipSided:be,setCullFace:Rt,setLineWidth:Lt,setPolygonOffset:ye,setScissorTest:Wt,activeTexture:R,bindTexture:_,unbindTexture:$,compressedTexImage2D:pt,compressedTexImage3D:tt,texImage2D:ee,texImage3D:pe,updateUBOMapping:Be,uniformBlockBinding:Ae,texStorage2D:ze,texStorage3D:Pt,texSubImage2D:Z,texSubImage3D:Xt,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Dt,scissor:ve,viewport:te,reset:an}}function yp(i,t,e,n){let s=AM(n);switch(e){case Up:return i*t;case Op:return i*t;case Fp:return i*t*2;case td:return i*t/s.components*s.byteLength;case ed:return i*t/s.components*s.byteLength;case Bp:return i*t*2/s.components*s.byteLength;case nd:return i*t*2/s.components*s.byteLength;case Np:return i*t*3/s.components*s.byteLength;case Mi:return i*t*4/s.components*s.byteLength;case id:return i*t*4/s.components*s.byteLength;case mc:case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xc:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yu:case Zu:return Math.max(i,16)*Math.max(t,8)/4;case qu:case Ku:return Math.max(i,8)*Math.max(t,8)/2;case $u:case Ju:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ju:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case th:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case eh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case nh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ih:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case rh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case oh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ah:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ch:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case lh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case uh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case hh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vc:case fh:case ph:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kp:case mh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case gh:case xh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function AM(i){switch(i){case xs:case Ip:return{byteLength:1,components:1};case jo:case Lp:case sa:return{byteLength:2,components:1};case jh:case Qh:return{byteLength:2,components:4};case xr:case Jh:case Zi:return{byteLength:4,components:1};case Dp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function RM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Te,u=new WeakMap,h,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,_){return g?new OffscreenCanvas(R,_):Sc("canvas")}function E(R,_,$){let pt=1,tt=Wt(R);if((tt.width>$||tt.height>$)&&(pt=$/Math.max(tt.width,tt.height)),pt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Z=Math.floor(pt*tt.width),Xt=Math.floor(pt*tt.height);h===void 0&&(h=v(Z,Xt));let Nt=_?v(Z,Xt):h;return Nt.width=Z,Nt.height=Xt,Nt.getContext("2d").drawImage(R,0,0,Z,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Z+"x"+Xt+")."),Nt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function x(R){return R.generateMipmaps}function d(R){i.generateMipmap(R)}function I(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(R,_,$,pt,tt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=_;if(_===i.RED&&($===i.FLOAT&&(Z=i.R32F),$===i.HALF_FLOAT&&(Z=i.R16F),$===i.UNSIGNED_BYTE&&(Z=i.R8)),_===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(Z=i.R8UI),$===i.UNSIGNED_SHORT&&(Z=i.R16UI),$===i.UNSIGNED_INT&&(Z=i.R32UI),$===i.BYTE&&(Z=i.R8I),$===i.SHORT&&(Z=i.R16I),$===i.INT&&(Z=i.R32I)),_===i.RG&&($===i.FLOAT&&(Z=i.RG32F),$===i.HALF_FLOAT&&(Z=i.RG16F),$===i.UNSIGNED_BYTE&&(Z=i.RG8)),_===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(Z=i.RG8UI),$===i.UNSIGNED_SHORT&&(Z=i.RG16UI),$===i.UNSIGNED_INT&&(Z=i.RG32UI),$===i.BYTE&&(Z=i.RG8I),$===i.SHORT&&(Z=i.RG16I),$===i.INT&&(Z=i.RG32I)),_===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),$===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),$===i.UNSIGNED_INT&&(Z=i.RGB32UI),$===i.BYTE&&(Z=i.RGB8I),$===i.SHORT&&(Z=i.RGB16I),$===i.INT&&(Z=i.RGB32I)),_===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),$===i.UNSIGNED_INT&&(Z=i.RGBA32UI),$===i.BYTE&&(Z=i.RGBA8I),$===i.SHORT&&(Z=i.RGBA16I),$===i.INT&&(Z=i.RGBA32I)),_===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),_===i.RGBA){let Xt=tt?el:qe.getTransfer(pt);$===i.FLOAT&&(Z=i.RGBA32F),$===i.HALF_FLOAT&&(Z=i.RGBA16F),$===i.UNSIGNED_BYTE&&(Z=Xt===ln?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function w(R,_){let $;return R?_===null||_===xr||_===mo?$=i.DEPTH24_STENCIL8:_===Zi?$=i.DEPTH32F_STENCIL8:_===jo&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===xr||_===mo?$=i.DEPTH_COMPONENT24:_===Zi?$=i.DEPTH_COMPONENT32F:_===jo&&($=i.DEPTH_COMPONENT16),$}function X(R,_){return x(R)===!0||R.isFramebufferTexture&&R.minFilter!==Si&&R.minFilter!==Ii?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function N(R){let _=R.target;_.removeEventListener("dispose",N),z(_),_.isVideoTexture&&u.delete(_)}function F(R){let _=R.target;_.removeEventListener("dispose",F),b(_)}function z(R){let _=n.get(R);if(_.__webglInit===void 0)return;let $=R.source,pt=f.get($);if(pt){let tt=pt[_.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&A(R),Object.keys(pt).length===0&&f.delete($)}n.remove(R)}function A(R){let _=n.get(R);i.deleteTexture(_.__webglTexture);let $=R.source,pt=f.get($);delete pt[_.__cacheKey],o.memory.textures--}function b(R){let _=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(_.__webglFramebuffer[pt]))for(let tt=0;tt<_.__webglFramebuffer[pt].length;tt++)i.deleteFramebuffer(_.__webglFramebuffer[pt][tt]);else i.deleteFramebuffer(_.__webglFramebuffer[pt]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[pt])}else{if(Array.isArray(_.__webglFramebuffer))for(let pt=0;pt<_.__webglFramebuffer.length;pt++)i.deleteFramebuffer(_.__webglFramebuffer[pt]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let pt=0;pt<_.__webglColorRenderbuffer.length;pt++)_.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[pt]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let $=R.textures;for(let pt=0,tt=$.length;pt<tt;pt++){let Z=n.get($[pt]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove($[pt])}n.remove(R)}let C=0;function j(){C=0}function Y(){let R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function st(R){let _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function ft(R,_){let $=n.get(R);if(R.isVideoTexture&&Lt(R),R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){let pt=R.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q($,R,_);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+_)}function lt(R,_){let $=n.get(R);if(R.version>0&&$.__version!==R.version){Q($,R,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+_)}function bt(R,_){let $=n.get(R);if(R.version>0&&$.__version!==R.version){Q($,R,_);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+_)}function K(R,_){let $=n.get(R);if(R.version>0&&$.__version!==R.version){Ct($,R,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+_)}let Ut={[Wu]:i.REPEAT,[gr]:i.CLAMP_TO_EDGE,[Xu]:i.MIRRORED_REPEAT},Zt={[Si]:i.NEAREST,[f0]:i.NEAREST_MIPMAP_NEAREST,[za]:i.NEAREST_MIPMAP_LINEAR,[Ii]:i.LINEAR,[iu]:i.LINEAR_MIPMAP_NEAREST,[fs]:i.LINEAR_MIPMAP_LINEAR},oe={[x0]:i.NEVER,[b0]:i.ALWAYS,[y0]:i.LESS,[Vp]:i.LEQUAL,[v0]:i.EQUAL,[S0]:i.GEQUAL,[_0]:i.GREATER,[M0]:i.NOTEQUAL};function xe(R,_){if(_.type===Zi&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Ii||_.magFilter===iu||_.magFilter===za||_.magFilter===fs||_.minFilter===Ii||_.minFilter===iu||_.minFilter===za||_.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ut[_.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ut[_.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ut[_.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Zt[_.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Zt[_.minFilter]),_.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,oe[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Si||_.minFilter!==za&&_.minFilter!==fs||_.type===Zi&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ce(R,_){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",N));let pt=_.source,tt=f.get(pt);tt===void 0&&(tt={},f.set(pt,tt));let Z=st(_);if(Z!==R.__cacheKey){tt[Z]===void 0&&(tt[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),tt[Z].usedTimes++;let Xt=tt[R.__cacheKey];Xt!==void 0&&(tt[R.__cacheKey].usedTimes--,Xt.usedTimes===0&&A(_)),R.__cacheKey=Z,R.__webglTexture=tt[Z].texture}return $}function Q(R,_,$){let pt=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(pt=i.TEXTURE_3D);let tt=ce(R,_),Z=_.source;e.bindTexture(pt,R.__webglTexture,i.TEXTURE0+$);let Xt=n.get(Z);if(Z.version!==Xt.__version||tt===!0){e.activeTexture(i.TEXTURE0+$);let Nt=qe.getPrimaries(qe.workingColorSpace),Dt=_.colorSpace===Vi?null:qe.getPrimaries(_.colorSpace),ze=_.colorSpace===Vi||Nt===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let Pt=E(_.image,!1,s.maxTextureSize);Pt=ye(_,Pt);let ee=r.convert(_.format,_.colorSpace),pe=r.convert(_.type),ve=P(_.internalFormat,ee,pe,_.colorSpace,_.isVideoTexture);xe(pt,_);let te,Be=_.mipmaps,Ae=_.isVideoTexture!==!0,an=Xt.__version===void 0||tt===!0,H=Z.dataReady,Ht=X(_,Pt);if(_.isDepthTexture)ve=w(_.format===go,_.type),an&&(Ae?e.texStorage2D(i.TEXTURE_2D,1,ve,Pt.width,Pt.height):e.texImage2D(i.TEXTURE_2D,0,ve,Pt.width,Pt.height,0,ee,pe,null));else if(_.isDataTexture)if(Be.length>0){Ae&&an&&e.texStorage2D(i.TEXTURE_2D,Ht,ve,Be[0].width,Be[0].height);for(let ut=0,xt=Be.length;ut<xt;ut++)te=Be[ut],Ae?H&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,te.width,te.height,ee,pe,te.data):e.texImage2D(i.TEXTURE_2D,ut,ve,te.width,te.height,0,ee,pe,te.data);_.generateMipmaps=!1}else Ae?(an&&e.texStorage2D(i.TEXTURE_2D,Ht,ve,Pt.width,Pt.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt.width,Pt.height,ee,pe,Pt.data)):e.texImage2D(i.TEXTURE_2D,0,ve,Pt.width,Pt.height,0,ee,pe,Pt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ae&&an&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,ve,Be[0].width,Be[0].height,Pt.depth);for(let ut=0,xt=Be.length;ut<xt;ut++)if(te=Be[ut],_.format!==Mi)if(ee!==null)if(Ae){if(H)if(_.layerUpdates.size>0){let Yt=yp(te.width,te.height,_.format,_.type);for(let Gt of _.layerUpdates){let we=te.data.subarray(Gt*Yt/te.data.BYTES_PER_ELEMENT,(Gt+1)*Yt/te.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Gt,te.width,te.height,1,ee,we)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,te.width,te.height,Pt.depth,ee,te.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,ve,te.width,te.height,Pt.depth,0,te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,te.width,te.height,Pt.depth,ee,pe,te.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,ve,te.width,te.height,Pt.depth,0,ee,pe,te.data)}else{Ae&&an&&e.texStorage2D(i.TEXTURE_2D,Ht,ve,Be[0].width,Be[0].height);for(let ut=0,xt=Be.length;ut<xt;ut++)te=Be[ut],_.format!==Mi?ee!==null?Ae?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,te.width,te.height,ee,te.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,ve,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?H&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,te.width,te.height,ee,pe,te.data):e.texImage2D(i.TEXTURE_2D,ut,ve,te.width,te.height,0,ee,pe,te.data)}else if(_.isDataArrayTexture)if(Ae){if(an&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,ve,Pt.width,Pt.height,Pt.depth),H)if(_.layerUpdates.size>0){let ut=yp(Pt.width,Pt.height,_.format,_.type);for(let xt of _.layerUpdates){let Yt=Pt.data.subarray(xt*ut/Pt.data.BYTES_PER_ELEMENT,(xt+1)*ut/Pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,Pt.width,Pt.height,1,ee,pe,Yt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Pt.width,Pt.height,Pt.depth,ee,pe,Pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,Pt.width,Pt.height,Pt.depth,0,ee,pe,Pt.data);else if(_.isData3DTexture)Ae?(an&&e.texStorage3D(i.TEXTURE_3D,Ht,ve,Pt.width,Pt.height,Pt.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Pt.width,Pt.height,Pt.depth,ee,pe,Pt.data)):e.texImage3D(i.TEXTURE_3D,0,ve,Pt.width,Pt.height,Pt.depth,0,ee,pe,Pt.data);else if(_.isFramebufferTexture){if(an)if(Ae)e.texStorage2D(i.TEXTURE_2D,Ht,ve,Pt.width,Pt.height);else{let ut=Pt.width,xt=Pt.height;for(let Yt=0;Yt<Ht;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,ve,ut,xt,0,ee,pe,null),ut>>=1,xt>>=1}}else if(Be.length>0){if(Ae&&an){let ut=Wt(Be[0]);e.texStorage2D(i.TEXTURE_2D,Ht,ve,ut.width,ut.height)}for(let ut=0,xt=Be.length;ut<xt;ut++)te=Be[ut],Ae?H&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,ee,pe,te):e.texImage2D(i.TEXTURE_2D,ut,ve,ee,pe,te);_.generateMipmaps=!1}else if(Ae){if(an){let ut=Wt(Pt);e.texStorage2D(i.TEXTURE_2D,Ht,ve,ut.width,ut.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ee,pe,Pt)}else e.texImage2D(i.TEXTURE_2D,0,ve,ee,pe,Pt);x(_)&&d(pt),Xt.__version=Z.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function Ct(R,_,$){if(_.image.length!==6)return;let pt=ce(R,_),tt=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+$);let Z=n.get(tt);if(tt.version!==Z.__version||pt===!0){e.activeTexture(i.TEXTURE0+$);let Xt=qe.getPrimaries(qe.workingColorSpace),Nt=_.colorSpace===Vi?null:qe.getPrimaries(_.colorSpace),Dt=_.colorSpace===Vi||Xt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let ze=_.isCompressedTexture||_.image[0].isCompressedTexture,Pt=_.image[0]&&_.image[0].isDataTexture,ee=[];for(let xt=0;xt<6;xt++)!ze&&!Pt?ee[xt]=E(_.image[xt],!0,s.maxCubemapSize):ee[xt]=Pt?_.image[xt].image:_.image[xt],ee[xt]=ye(_,ee[xt]);let pe=ee[0],ve=r.convert(_.format,_.colorSpace),te=r.convert(_.type),Be=P(_.internalFormat,ve,te,_.colorSpace),Ae=_.isVideoTexture!==!0,an=Z.__version===void 0||pt===!0,H=tt.dataReady,Ht=X(_,pe);xe(i.TEXTURE_CUBE_MAP,_);let ut;if(ze){Ae&&an&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,Be,pe.width,pe.height);for(let xt=0;xt<6;xt++){ut=ee[xt].mipmaps;for(let Yt=0;Yt<ut.length;Yt++){let Gt=ut[Yt];_.format!==Mi?ve!==null?Ae?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt,0,0,Gt.width,Gt.height,ve,Gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt,Be,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt,0,0,Gt.width,Gt.height,ve,te,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt,Be,Gt.width,Gt.height,0,ve,te,Gt.data)}}}else{if(ut=_.mipmaps,Ae&&an){ut.length>0&&Ht++;let xt=Wt(ee[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,Be,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Pt){Ae?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ee[xt].width,ee[xt].height,ve,te,ee[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Be,ee[xt].width,ee[xt].height,0,ve,te,ee[xt].data);for(let Yt=0;Yt<ut.length;Yt++){let we=ut[Yt].image[xt].image;Ae?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt+1,0,0,we.width,we.height,ve,te,we.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt+1,Be,we.width,we.height,0,ve,te,we.data)}}else{Ae?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ve,te,ee[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Be,ve,te,ee[xt]);for(let Yt=0;Yt<ut.length;Yt++){let Gt=ut[Yt];Ae?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt+1,0,0,ve,te,Gt.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt+1,Be,ve,te,Gt.image[xt])}}}x(_)&&d(i.TEXTURE_CUBE_MAP),Z.__version=tt.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function ne(R,_,$,pt,tt,Z){let Xt=r.convert($.format,$.colorSpace),Nt=r.convert($.type),Dt=P($.internalFormat,Xt,Nt,$.colorSpace),ze=n.get(_),Pt=n.get($);if(Pt.__renderTarget=_,!ze.__hasExternalTextures){let ee=Math.max(1,_.width>>Z),pe=Math.max(1,_.height>>Z);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,Z,Dt,ee,pe,_.depth,0,Xt,Nt,null):e.texImage2D(tt,Z,Dt,ee,pe,0,Xt,Nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Rt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,tt,Pt.__webglTexture,0,be(_)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,tt,Pt.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(R,_,$){if(i.bindRenderbuffer(i.RENDERBUFFER,R),_.depthBuffer){let pt=_.depthTexture,tt=pt&&pt.isDepthTexture?pt.type:null,Z=w(_.stencilBuffer,tt),Xt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=be(_);Rt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt,Z,_.width,_.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Z,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Z,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Xt,i.RENDERBUFFER,R)}else{let pt=_.textures;for(let tt=0;tt<pt.length;tt++){let Z=pt[tt],Xt=r.convert(Z.format,Z.colorSpace),Nt=r.convert(Z.type),Dt=P(Z.internalFormat,Xt,Nt,Z.colorSpace),ze=be(_);$&&Rt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,Dt,_.width,_.height):Rt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze,Dt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(R,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let pt=n.get(_.depthTexture);pt.__renderTarget=_,(!pt.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),ft(_.depthTexture,0);let tt=pt.__webglTexture,Z=be(_);if(_.depthTexture.format===co)Rt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(_.depthTexture.format===go)Rt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function ot(R){let _=n.get(R),$=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){let pt=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),pt){let tt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,pt.removeEventListener("dispose",tt)};pt.addEventListener("dispose",tt),_.__depthDisposeCallback=tt}_.__boundDepthTexture=pt}if(R.depthTexture&&!_.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");ue(_.__webglFramebuffer,R)}else if($){_.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[pt]),_.__webglDepthbuffer[pt]===void 0)_.__webglDepthbuffer[pt]=i.createRenderbuffer(),zt(_.__webglDepthbuffer[pt],R,!1);else{let tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),zt(_.__webglDepthbuffer,R,!1);else{let pt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(R,_,$){let pt=n.get(R);_!==void 0&&ne(pt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&ot(R)}function _t(R){let _=R.texture,$=n.get(R),pt=n.get(_);R.addEventListener("dispose",F);let tt=R.textures,Z=R.isWebGLCubeRenderTarget===!0,Xt=tt.length>1;if(Xt||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=_.version,o.memory.textures++),Z){$.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(_.mipmaps&&_.mipmaps.length>0){$.__webglFramebuffer[Nt]=[];for(let Dt=0;Dt<_.mipmaps.length;Dt++)$.__webglFramebuffer[Nt][Dt]=i.createFramebuffer()}else $.__webglFramebuffer[Nt]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){$.__webglFramebuffer=[];for(let Nt=0;Nt<_.mipmaps.length;Nt++)$.__webglFramebuffer[Nt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Xt)for(let Nt=0,Dt=tt.length;Nt<Dt;Nt++){let ze=n.get(tt[Nt]);ze.__webglTexture===void 0&&(ze.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Rt(R)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Nt=0;Nt<tt.length;Nt++){let Dt=tt[Nt];$.__webglColorRenderbuffer[Nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[Nt]);let ze=r.convert(Dt.format,Dt.colorSpace),Pt=r.convert(Dt.type),ee=P(Dt.internalFormat,ze,Pt,Dt.colorSpace,R.isXRRenderTarget===!0),pe=be(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,ee,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,$.__webglColorRenderbuffer[Nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),zt($.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),xe(i.TEXTURE_CUBE_MAP,_);for(let Nt=0;Nt<6;Nt++)if(_.mipmaps&&_.mipmaps.length>0)for(let Dt=0;Dt<_.mipmaps.length;Dt++)ne($.__webglFramebuffer[Nt][Dt],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Dt);else ne($.__webglFramebuffer[Nt],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);x(_)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Xt){for(let Nt=0,Dt=tt.length;Nt<Dt;Nt++){let ze=tt[Nt],Pt=n.get(ze);e.bindTexture(i.TEXTURE_2D,Pt.__webglTexture),xe(i.TEXTURE_2D,ze),ne($.__webglFramebuffer,R,ze,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,0),x(ze)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let Nt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Nt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Nt,pt.__webglTexture),xe(Nt,_),_.mipmaps&&_.mipmaps.length>0)for(let Dt=0;Dt<_.mipmaps.length;Dt++)ne($.__webglFramebuffer[Dt],R,_,i.COLOR_ATTACHMENT0,Nt,Dt);else ne($.__webglFramebuffer,R,_,i.COLOR_ATTACHMENT0,Nt,0);x(_)&&d(Nt),e.unbindTexture()}R.depthBuffer&&ot(R)}function Ft(R){let _=R.textures;for(let $=0,pt=_.length;$<pt;$++){let tt=_[$];if(x(tt)){let Z=I(R),Xt=n.get(tt).__webglTexture;e.bindTexture(Z,Xt),d(Z),e.unbindTexture()}}}let he=[],O=[];function Pe(R){if(R.samples>0){if(Rt(R)===!1){let _=R.textures,$=R.width,pt=R.height,tt=i.COLOR_BUFFER_BIT,Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xt=n.get(R),Nt=_.length>1;if(Nt)for(let Dt=0;Dt<_.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Dt=0;Dt<_.length;Dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),Nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Xt.__webglColorRenderbuffer[Dt]);let ze=n.get(_[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ze,0)}i.blitFramebuffer(0,0,$,pt,0,0,$,pt,tt,i.NEAREST),c===!0&&(he.length=0,O.length=0,he.push(i.COLOR_ATTACHMENT0+Dt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(he.push(Z),O.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Nt)for(let Dt=0;Dt<_.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Xt.__webglColorRenderbuffer[Dt]);let ze=n.get(_[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,ze,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let _=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function be(R){return Math.min(s.maxSamples,R.samples)}function Rt(R){let _=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Lt(R){let _=o.render.frame;u.get(R)!==_&&(u.set(R,_),R.update())}function ye(R,_){let $=R.colorSpace,pt=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==vo&&$!==Vi&&(qe.getTransfer($)===ln?(pt!==Mi||tt!==xs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),_}function Wt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Y,this.resetTextureUnits=j,this.setTexture2D=ft,this.setTexture2DArray=lt,this.setTexture3D=bt,this.setTextureCube=K,this.rebindTextures=Mt,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=Ft,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Rt}function CM(i,t){function e(n,s=Vi){let r,o=qe.getTransfer(s);if(n===xs)return i.UNSIGNED_BYTE;if(n===jh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ip)return i.BYTE;if(n===Lp)return i.SHORT;if(n===jo)return i.UNSIGNED_SHORT;if(n===Jh)return i.INT;if(n===xr)return i.UNSIGNED_INT;if(n===Zi)return i.FLOAT;if(n===sa)return i.HALF_FLOAT;if(n===Up)return i.ALPHA;if(n===Np)return i.RGB;if(n===Mi)return i.RGBA;if(n===Op)return i.LUMINANCE;if(n===Fp)return i.LUMINANCE_ALPHA;if(n===co)return i.DEPTH_COMPONENT;if(n===go)return i.DEPTH_STENCIL;if(n===td)return i.RED;if(n===ed)return i.RED_INTEGER;if(n===Bp)return i.RG;if(n===nd)return i.RG_INTEGER;if(n===id)return i.RGBA_INTEGER;if(n===mc||n===gc||n===xc||n===yc)if(o===ln)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qu||n===Yu||n===Ku||n===Zu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ku)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$u||n===Ju||n===ju)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$u||n===Ju)return o===ln?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ju)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qu||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===ch||n===lh||n===uh||n===hh||n===dh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qu)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===th)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===eh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ih)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ah)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ch)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vc||n===fh||n===ph)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vc)return o===ln?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kp||n===mh||n===gh||n===xh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Dh=class extends oi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Gs=class extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},PM={type:"move"},Jo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let E of t.hand.values()){let x=e.getJointPose(E,n),d=this._getHandJoint(l,E);x!==null&&(d.matrix.fromArray(x.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=x.radius),d.visible=x!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),g=.02,v=.005;l.inputState.pinching&&f>g+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=g-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(PM)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Gs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},IM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LM=`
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

}`,Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new jn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mi({vertexShader:IM,fragmentShader:LM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _n(new Ic(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends Ys{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,g=null,v=null,E=new Uh,x=e.getContextAttributes(),d=null,I=null,P=[],w=[],X=new Te,N=null,F=new oi;F.viewport=new Ye;let z=new oi;z.viewport=new Ye;let A=[F,z],b=new Dh,C=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let Ct=P[Q];return Ct===void 0&&(Ct=new Jo,P[Q]=Ct),Ct.getTargetRaySpace()},this.getControllerGrip=function(Q){let Ct=P[Q];return Ct===void 0&&(Ct=new Jo,P[Q]=Ct),Ct.getGripSpace()},this.getHand=function(Q){let Ct=P[Q];return Ct===void 0&&(Ct=new Jo,P[Q]=Ct),Ct.getHandSpace()};function Y(Q){let Ct=w.indexOf(Q.inputSource);if(Ct===-1)return;let ne=P[Ct];ne!==void 0&&(ne.update(Q.inputSource,Q.frame,l||o),ne.dispatchEvent({type:Q.type,data:Q.inputSource}))}function st(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",st),s.removeEventListener("inputsourceschange",ft);for(let Q=0;Q<P.length;Q++){let Ct=w[Q];Ct!==null&&(w[Q]=null,P[Q].disconnect(Ct))}C=null,j=null,E.reset(),t.setRenderTarget(d),g=null,f=null,h=null,s=null,I=null,ce.stop(),n.isPresenting=!1,t.setPixelRatio(N),t.setSize(X.width,X.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",st),s.addEventListener("inputsourceschange",ft),x.xrCompatible!==!0&&await e.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(X),s.renderState.layers===void 0){let Ct={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),I=new Gi(g.framebufferWidth,g.framebufferHeight,{format:Mi,type:xs,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let Ct=null,ne=null,zt=null;x.depth&&(zt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=x.stencil?go:co,ne=x.stencil?mo:xr);let ue={colorFormat:e.RGBA8,depthFormat:zt,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(ue),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),I=new Gi(f.textureWidth,f.textureHeight,{format:Mi,type:xs,depthTexture:new Uc(f.textureWidth,f.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function ft(Q){for(let Ct=0;Ct<Q.removed.length;Ct++){let ne=Q.removed[Ct],zt=w.indexOf(ne);zt>=0&&(w[zt]=null,P[zt].disconnect(ne))}for(let Ct=0;Ct<Q.added.length;Ct++){let ne=Q.added[Ct],zt=w.indexOf(ne);if(zt===-1){for(let ot=0;ot<P.length;ot++)if(ot>=w.length){w.push(ne),zt=ot;break}else if(w[ot]===null){w[ot]=ne,zt=ot;break}if(zt===-1)break}let ue=P[zt];ue&&ue.connect(ne)}}let lt=new V,bt=new V;function K(Q,Ct,ne){lt.setFromMatrixPosition(Ct.matrixWorld),bt.setFromMatrixPosition(ne.matrixWorld);let zt=lt.distanceTo(bt),ue=Ct.projectionMatrix.elements,ot=ne.projectionMatrix.elements,Mt=ue[14]/(ue[10]-1),_t=ue[14]/(ue[10]+1),Ft=(ue[9]+1)/ue[5],he=(ue[9]-1)/ue[5],O=(ue[8]-1)/ue[0],Pe=(ot[8]+1)/ot[0],be=Mt*O,Rt=Mt*Pe,Lt=zt/(-O+Pe),ye=Lt*-O;if(Ct.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(ye),Q.translateZ(Lt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ue[10]===-1)Q.projectionMatrix.copy(Ct.projectionMatrix),Q.projectionMatrixInverse.copy(Ct.projectionMatrixInverse);else{let Wt=Mt+Lt,R=_t+Lt,_=be-ye,$=Rt+(zt-ye),pt=Ft*_t/R*Wt,tt=he*_t/R*Wt;Q.projectionMatrix.makePerspective(_,$,pt,tt,Wt,R),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Ut(Q,Ct){Ct===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(Ct.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let Ct=Q.near,ne=Q.far;E.texture!==null&&(E.depthNear>0&&(Ct=E.depthNear),E.depthFar>0&&(ne=E.depthFar)),b.near=z.near=F.near=Ct,b.far=z.far=F.far=ne,(C!==b.near||j!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,j=b.far),F.layers.mask=Q.layers.mask|2,z.layers.mask=Q.layers.mask|4,b.layers.mask=F.layers.mask|z.layers.mask;let zt=Q.parent,ue=b.cameras;Ut(b,zt);for(let ot=0;ot<ue.length;ot++)Ut(ue[ot],zt);ue.length===2?K(b,F,z):b.projectionMatrix.copy(F.projectionMatrix),Zt(Q,b,zt)};function Zt(Q,Ct,ne){ne===null?Q.matrix.copy(Ct.matrixWorld):(Q.matrix.copy(ne.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(Ct.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(Ct.projectionMatrix),Q.projectionMatrixInverse.copy(Ct.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Qo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&g===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Q)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(b)};let oe=null;function xe(Q,Ct){if(u=Ct.getViewerPose(l||o),v=Ct,u!==null){let ne=u.views;g!==null&&(t.setRenderTargetFramebuffer(I,g.framebuffer),t.setRenderTarget(I));let zt=!1;ne.length!==b.cameras.length&&(b.cameras.length=0,zt=!0);for(let ot=0;ot<ne.length;ot++){let Mt=ne[ot],_t=null;if(g!==null)_t=g.getViewport(Mt);else{let he=h.getViewSubImage(f,Mt);_t=he.viewport,ot===0&&(t.setRenderTargetTextures(I,he.colorTexture,f.ignoreDepthValues?void 0:he.depthStencilTexture),t.setRenderTarget(I))}let Ft=A[ot];Ft===void 0&&(Ft=new oi,Ft.layers.enable(ot),Ft.viewport=new Ye,A[ot]=Ft),Ft.matrix.fromArray(Mt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Mt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(_t.x,_t.y,_t.width,_t.height),ot===0&&(b.matrix.copy(Ft.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),zt===!0&&b.cameras.push(Ft)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")){let ot=h.getDepthInformation(ne[0]);ot&&ot.isValid&&ot.texture&&E.init(t,ot,s.renderState)}}for(let ne=0;ne<P.length;ne++){let zt=w[ne],ue=P[ne];zt!==null&&ue!==void 0&&ue.update(zt,Ct,l||o)}oe&&oe(Q,Ct),Ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ct}),v=null}let ce=new qp;ce.setAnimationLoop(xe),this.setAnimationLoop=function(Q){oe=Q},this.dispose=function(){}}},dr=new $i,DM=new en;function UM(i,t){function e(x,d){x.matrixAutoUpdate===!0&&x.updateMatrix(),d.value.copy(x.matrix)}function n(x,d){d.color.getRGB(x.fogColor.value,Xp(i)),d.isFog?(x.fogNear.value=d.near,x.fogFar.value=d.far):d.isFogExp2&&(x.fogDensity.value=d.density)}function s(x,d,I,P,w){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(x,d):d.isMeshToonMaterial?(r(x,d),h(x,d)):d.isMeshPhongMaterial?(r(x,d),u(x,d)):d.isMeshStandardMaterial?(r(x,d),f(x,d),d.isMeshPhysicalMaterial&&g(x,d,w)):d.isMeshMatcapMaterial?(r(x,d),v(x,d)):d.isMeshDepthMaterial?r(x,d):d.isMeshDistanceMaterial?(r(x,d),E(x,d)):d.isMeshNormalMaterial?r(x,d):d.isLineBasicMaterial?(o(x,d),d.isLineDashedMaterial&&a(x,d)):d.isPointsMaterial?c(x,d,I,P):d.isSpriteMaterial?l(x,d):d.isShadowMaterial?(x.color.value.copy(d.color),x.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(x,d){x.opacity.value=d.opacity,d.color&&x.diffuse.value.copy(d.color),d.emissive&&x.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(x.map.value=d.map,e(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.bumpMap&&(x.bumpMap.value=d.bumpMap,e(d.bumpMap,x.bumpMapTransform),x.bumpScale.value=d.bumpScale,d.side===Jn&&(x.bumpScale.value*=-1)),d.normalMap&&(x.normalMap.value=d.normalMap,e(d.normalMap,x.normalMapTransform),x.normalScale.value.copy(d.normalScale),d.side===Jn&&x.normalScale.value.negate()),d.displacementMap&&(x.displacementMap.value=d.displacementMap,e(d.displacementMap,x.displacementMapTransform),x.displacementScale.value=d.displacementScale,x.displacementBias.value=d.displacementBias),d.emissiveMap&&(x.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,x.emissiveMapTransform)),d.specularMap&&(x.specularMap.value=d.specularMap,e(d.specularMap,x.specularMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest);let I=t.get(d),P=I.envMap,w=I.envMapRotation;P&&(x.envMap.value=P,dr.copy(w),dr.x*=-1,dr.y*=-1,dr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),x.envMapRotation.value.setFromMatrix4(DM.makeRotationFromEuler(dr)),x.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=d.reflectivity,x.ior.value=d.ior,x.refractionRatio.value=d.refractionRatio),d.lightMap&&(x.lightMap.value=d.lightMap,x.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,x.lightMapTransform)),d.aoMap&&(x.aoMap.value=d.aoMap,x.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,x.aoMapTransform))}function o(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,d.map&&(x.map.value=d.map,e(d.map,x.mapTransform))}function a(x,d){x.dashSize.value=d.dashSize,x.totalSize.value=d.dashSize+d.gapSize,x.scale.value=d.scale}function c(x,d,I,P){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.size.value=d.size*I,x.scale.value=P*.5,d.map&&(x.map.value=d.map,e(d.map,x.uvTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function l(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.rotation.value=d.rotation,d.map&&(x.map.value=d.map,e(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function u(x,d){x.specular.value.copy(d.specular),x.shininess.value=Math.max(d.shininess,1e-4)}function h(x,d){d.gradientMap&&(x.gradientMap.value=d.gradientMap)}function f(x,d){x.metalness.value=d.metalness,d.metalnessMap&&(x.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,x.metalnessMapTransform)),x.roughness.value=d.roughness,d.roughnessMap&&(x.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,x.roughnessMapTransform)),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)}function g(x,d,I){x.ior.value=d.ior,d.sheen>0&&(x.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),x.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(x.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,x.sheenColorMapTransform)),d.sheenRoughnessMap&&(x.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,x.sheenRoughnessMapTransform))),d.clearcoat>0&&(x.clearcoat.value=d.clearcoat,x.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(x.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,x.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(x.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Jn&&x.clearcoatNormalScale.value.negate())),d.dispersion>0&&(x.dispersion.value=d.dispersion),d.iridescence>0&&(x.iridescence.value=d.iridescence,x.iridescenceIOR.value=d.iridescenceIOR,x.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(x.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,x.iridescenceMapTransform)),d.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),d.transmission>0&&(x.transmission.value=d.transmission,x.transmissionSamplerMap.value=I.texture,x.transmissionSamplerSize.value.set(I.width,I.height),d.transmissionMap&&(x.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,x.transmissionMapTransform)),x.thickness.value=d.thickness,d.thicknessMap&&(x.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=d.attenuationDistance,x.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(x.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(x.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=d.specularIntensity,x.specularColor.value.copy(d.specularColor),d.specularColorMap&&(x.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,x.specularColorMapTransform)),d.specularIntensityMap&&(x.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,d){d.matcap&&(x.matcap.value=d.matcap)}function E(x,d){let I=t.get(d).light;x.referencePosition.value.setFromMatrixPosition(I.matrixWorld),x.nearDistance.value=I.shadow.camera.near,x.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function NM(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(I,P){let w=P.program;n.uniformBlockBinding(I,w)}function l(I,P){let w=s[I.id];w===void 0&&(v(I),w=u(I),s[I.id]=w,I.addEventListener("dispose",x));let X=P.program;n.updateUBOMapping(I,X);let N=t.render.frame;r[I.id]!==N&&(f(I),r[I.id]=N)}function u(I){let P=h();I.__bindingPointIndex=P;let w=i.createBuffer(),X=I.__size,N=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,X,N),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,P,w),w}function h(){for(let I=0;I<a;I++)if(o.indexOf(I)===-1)return o.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(I){let P=s[I.id],w=I.uniforms,X=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let N=0,F=w.length;N<F;N++){let z=Array.isArray(w[N])?w[N]:[w[N]];for(let A=0,b=z.length;A<b;A++){let C=z[A];if(g(C,N,A,X)===!0){let j=C.__offset,Y=Array.isArray(C.value)?C.value:[C.value],st=0;for(let ft=0;ft<Y.length;ft++){let lt=Y[ft],bt=E(lt);typeof lt=="number"||typeof lt=="boolean"?(C.__data[0]=lt,i.bufferSubData(i.UNIFORM_BUFFER,j+st,C.__data)):lt.isMatrix3?(C.__data[0]=lt.elements[0],C.__data[1]=lt.elements[1],C.__data[2]=lt.elements[2],C.__data[3]=0,C.__data[4]=lt.elements[3],C.__data[5]=lt.elements[4],C.__data[6]=lt.elements[5],C.__data[7]=0,C.__data[8]=lt.elements[6],C.__data[9]=lt.elements[7],C.__data[10]=lt.elements[8],C.__data[11]=0):(lt.toArray(C.__data,st),st+=bt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,j,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(I,P,w,X){let N=I.value,F=P+"_"+w;if(X[F]===void 0)return typeof N=="number"||typeof N=="boolean"?X[F]=N:X[F]=N.clone(),!0;{let z=X[F];if(typeof N=="number"||typeof N=="boolean"){if(z!==N)return X[F]=N,!0}else if(z.equals(N)===!1)return z.copy(N),!0}return!1}function v(I){let P=I.uniforms,w=0,X=16;for(let F=0,z=P.length;F<z;F++){let A=Array.isArray(P[F])?P[F]:[P[F]];for(let b=0,C=A.length;b<C;b++){let j=A[b],Y=Array.isArray(j.value)?j.value:[j.value];for(let st=0,ft=Y.length;st<ft;st++){let lt=Y[st],bt=E(lt),K=w%X,Ut=K%bt.boundary,Zt=K+Ut;w+=Ut,Zt!==0&&X-Zt<bt.storage&&(w+=X-Zt),j.__data=new Float32Array(bt.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=w,w+=bt.storage}}}let N=w%X;return N>0&&(w+=X-N),I.__size=w,I.__cache={},this}function E(I){let P={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(P.boundary=4,P.storage=4):I.isVector2?(P.boundary=8,P.storage=8):I.isVector3||I.isColor?(P.boundary=16,P.storage=12):I.isVector4?(P.boundary=16,P.storage=16):I.isMatrix3?(P.boundary=48,P.storage=48):I.isMatrix4?(P.boundary=64,P.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),P}function x(I){let P=I.target;P.removeEventListener("dispose",x);let w=o.indexOf(P.__bindingPointIndex);o.splice(w,1),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function d(){for(let I in s)i.deleteBuffer(s[I]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Nc=class{constructor(t={}){let{canvas:e=z0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=new Uint32Array(4),E=new Int32Array(4),x=null,d=null,I=[],P=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Zn,this.toneMapping=Xs,this.toneMappingExposure=1;let w=this,X=!1,N=0,F=0,z=null,A=-1,b=null,C=new Ye,j=new Ye,Y=null,st=new me(0),ft=0,lt=e.width,bt=e.height,K=1,Ut=null,Zt=null,oe=new Ye(0,0,lt,bt),xe=new Ye(0,0,lt,bt),ce=!1,Q=new ta,Ct=!1,ne=!1,zt=new en,ue=new en,ot=new V,Mt=new Ye,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function he(){return z===null?K:1}let O=n;function Pe(T,G){return e.getContext(T,G)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),O===null){let G="webgl2";if(O=Pe(G,T),O===null)throw Pe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let be,Rt,Lt,ye,Wt,R,_,$,pt,tt,Z,Xt,Nt,Dt,ze,Pt,ee,pe,ve,te,Be,Ae,an,H;function Ht(){be=new Jv(O),be.init(),Ae=new CM(O,be),Rt=new Xv(O,be,t,Ae),Lt=new TM(O,be),Rt.reverseDepthBuffer&&f&&Lt.buffers.depth.setReversed(!0),ye=new t_(O),Wt=new fM,R=new RM(O,be,Lt,Wt,Rt,Ae,ye),_=new Yv(w),$=new $v(w),pt=new ax(O),an=new Gv(O,pt),tt=new jv(O,pt,ye,an),Z=new n_(O,tt,pt,ye),ve=new e_(O,Rt,R),Pt=new qv(Wt),Xt=new dM(w,_,$,be,Rt,an,Pt),Nt=new UM(w,Wt),Dt=new mM,ze=new MM(be),pe=new Hv(w,_,$,Lt,Z,g,c),ee=new EM(w,Z,Rt),H=new NM(O,ye,Rt,Lt),te=new Wv(O,be,ye),Be=new Qv(O,be,ye),ye.programs=Xt.programs,w.capabilities=Rt,w.extensions=be,w.properties=Wt,w.renderLists=Dt,w.shadowMap=ee,w.state=Lt,w.info=ye}Ht();let ut=new Nh(w,O);this.xr=ut,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=be.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=be.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(T){T!==void 0&&(K=T,this.setSize(lt,bt,!1))},this.getSize=function(T){return T.set(lt,bt)},this.setSize=function(T,G,et=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}lt=T,bt=G,e.width=Math.floor(T*K),e.height=Math.floor(G*K),et===!0&&(e.style.width=T+"px",e.style.height=G+"px"),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(lt*K,bt*K).floor()},this.setDrawingBufferSize=function(T,G,et){lt=T,bt=G,K=et,e.width=Math.floor(T*et),e.height=Math.floor(G*et),this.setViewport(0,0,T,G)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(oe)},this.setViewport=function(T,G,et,nt){T.isVector4?oe.set(T.x,T.y,T.z,T.w):oe.set(T,G,et,nt),Lt.viewport(C.copy(oe).multiplyScalar(K).round())},this.getScissor=function(T){return T.copy(xe)},this.setScissor=function(T,G,et,nt){T.isVector4?xe.set(T.x,T.y,T.z,T.w):xe.set(T,G,et,nt),Lt.scissor(j.copy(xe).multiplyScalar(K).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(T){Lt.setScissorTest(ce=T)},this.setOpaqueSort=function(T){Ut=T},this.setTransparentSort=function(T){Zt=T},this.getClearColor=function(T){return T.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor.apply(pe,arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha.apply(pe,arguments)},this.clear=function(T=!0,G=!0,et=!0){let nt=0;if(T){let W=!1;if(z!==null){let It=z.texture.format;W=It===id||It===nd||It===ed}if(W){let It=z.texture.type,qt=It===xs||It===xr||It===jo||It===mo||It===jh||It===Qh,ae=pe.getClearColor(),$t=pe.getClearAlpha(),_e=ae.r,Kt=ae.g,jt=ae.b;qt?(v[0]=_e,v[1]=Kt,v[2]=jt,v[3]=$t,O.clearBufferuiv(O.COLOR,0,v)):(E[0]=_e,E[1]=Kt,E[2]=jt,E[3]=$t,O.clearBufferiv(O.COLOR,0,E))}else nt|=O.COLOR_BUFFER_BIT}G&&(nt|=O.DEPTH_BUFFER_BIT),et&&(nt|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),Dt.dispose(),ze.dispose(),Wt.dispose(),_.dispose(),$.dispose(),Z.dispose(),an.dispose(),H.dispose(),Xt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Fn),ut.removeEventListener("sessionend",Di),bn.stop()};function xt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),X=!0}function Yt(){console.log("THREE.WebGLRenderer: Context Restored."),X=!1;let T=ye.autoReset,G=ee.enabled,et=ee.autoUpdate,nt=ee.needsUpdate,W=ee.type;Ht(),ye.autoReset=T,ee.enabled=G,ee.autoUpdate=et,ee.needsUpdate=nt,ee.type=W}function Gt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function we(T){let G=T.target;G.removeEventListener("dispose",we),un(G)}function un(T){Ie(T),Wt.remove(T)}function Ie(T){let G=Wt.get(T).programs;G!==void 0&&(G.forEach(function(et){Xt.releaseProgram(et)}),T.isShaderMaterial&&Xt.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,et,nt,W,It){G===null&&(G=_t);let qt=W.isMesh&&W.matrixWorld.determinant()<0,ae=Eo(T,G,et,nt,W);Lt.setMaterial(nt,qt);let $t=et.index,_e=1;if(nt.wireframe===!0){if($t=tt.getWireframeAttribute(et),$t===void 0)return;_e=2}let Kt=et.drawRange,jt=et.attributes.position,We=Kt.start*_e,Ke=(Kt.start+Kt.count)*_e;It!==null&&(We=Math.max(We,It.start*_e),Ke=Math.min(Ke,(It.start+It.count)*_e)),$t!==null?(We=Math.max(We,0),Ke=Math.min(Ke,$t.count)):jt!=null&&(We=Math.max(We,0),Ke=Math.min(Ke,jt.count));let cn=Ke-We;if(cn<0||cn===1/0)return;an.setup(W,nt,ae,et,$t);let $e,Ge=te;if($t!==null&&($e=pt.get($t),Ge=Be,Ge.setIndex($e)),W.isMesh)nt.wireframe===!0?(Lt.setLineWidth(nt.wireframeLinewidth*he()),Ge.setMode(O.LINES)):Ge.setMode(O.TRIANGLES);else if(W.isLine){let re=nt.linewidth;re===void 0&&(re=1),Lt.setLineWidth(re*he()),W.isLineSegments?Ge.setMode(O.LINES):W.isLineLoop?Ge.setMode(O.LINE_LOOP):Ge.setMode(O.LINE_STRIP)}else W.isPoints?Ge.setMode(O.POINTS):W.isSprite&&Ge.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Ge.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))Ge.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let re=W._multiDrawStarts,Qn=W._multiDrawCounts,Ze=W._multiDrawCount,li=$t?pt.get($t).bytesPerElement:1,Ss=Wt.get(nt).currentProgram.getUniforms();for(let Wn=0;Wn<Ze;Wn++)Ss.setValue(O,"_gl_DrawID",Wn),Ge.render(re[Wn]/li,Qn[Wn])}else if(W.isInstancedMesh)Ge.renderInstances(We,cn,W.count);else if(et.isInstancedBufferGeometry){let re=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Qn=Math.min(et.instanceCount,re);Ge.renderInstances(We,cn,Qn)}else Ge.render(We,cn)};function se(T,G,et){T.transparent===!0&&T.side===zi&&T.forceSinglePass===!1?(T.side=Jn,T.needsUpdate=!0,ts(T,G,et),T.side=qs,T.needsUpdate=!0,ts(T,G,et),T.side=zi):ts(T,G,et)}this.compile=function(T,G,et=null){et===null&&(et=T),d=ze.get(et),d.init(G),P.push(d),et.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),T!==et&&T.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();let nt=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let It=W.material;if(It)if(Array.isArray(It))for(let qt=0;qt<It.length;qt++){let ae=It[qt];se(ae,et,W),nt.add(ae)}else se(It,et,W),nt.add(It)}),P.pop(),d=null,nt},this.compileAsync=function(T,G,et=null){let nt=this.compile(T,G,et);return new Promise(W=>{function It(){if(nt.forEach(function(qt){Wt.get(qt).currentProgram.isReady()&&nt.delete(qt)}),nt.size===0){W(T);return}setTimeout(It,10)}be.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let ie=null;function ke(T){ie&&ie(T)}function Fn(){bn.stop()}function Di(){bn.start()}let bn=new qp;bn.setAnimationLoop(ke),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(T){ie=T,ut.setAnimationLoop(T),T===null?bn.stop():bn.start()},ut.addEventListener("sessionstart",Fn),ut.addEventListener("sessionend",Di),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(G),G=ut.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,G,z),d=ze.get(T,P.length),d.init(G),P.push(d),ue.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Q.setFromProjectionMatrix(ue),ne=this.localClippingEnabled,Ct=Pt.init(this.clippingPlanes,ne),x=Dt.get(T,I.length),x.init(),I.push(x),ut.enabled===!0&&ut.isPresenting===!0){let It=w.xr.getDepthSensingMesh();It!==null&&Ui(It,G,-1/0,w.sortObjects)}Ui(T,G,0,w.sortObjects),x.finish(),w.sortObjects===!0&&x.sort(Ut,Zt),Ft=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Ft&&pe.addToRenderList(x,T),this.info.render.frame++,Ct===!0&&Pt.beginShadows();let et=d.state.shadowsArray;ee.render(et,T,G),Ct===!0&&Pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let nt=x.opaque,W=x.transmissive;if(d.setupLights(),G.isArrayCamera){let It=G.cameras;if(W.length>0)for(let qt=0,ae=It.length;qt<ae;qt++){let $t=It[qt];ci(nt,W,T,$t)}Ft&&pe.render(T);for(let qt=0,ae=It.length;qt<ae;qt++){let $t=It[qt];Ni(x,T,$t,$t.viewport)}}else W.length>0&&ci(nt,W,T,G),Ft&&pe.render(T),Ni(x,T,G);z!==null&&(R.updateMultisampleRenderTarget(z),R.updateRenderTargetMipmap(z)),T.isScene===!0&&T.onAfterRender(w,T,G),an.resetDefaultState(),A=-1,b=null,P.pop(),P.length>0?(d=P[P.length-1],Ct===!0&&Pt.setGlobalState(w.clippingPlanes,d.state.camera)):d=null,I.pop(),I.length>0?x=I[I.length-1]:x=null};function Ui(T,G,et,nt){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)et=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Q.intersectsSprite(T)){nt&&Mt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ue);let qt=Z.update(T),ae=T.material;ae.visible&&x.push(T,qt,ae,et,Mt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Q.intersectsObject(T))){let qt=Z.update(T),ae=T.material;if(nt&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Mt.copy(T.boundingSphere.center)):(qt.boundingSphere===null&&qt.computeBoundingSphere(),Mt.copy(qt.boundingSphere.center)),Mt.applyMatrix4(T.matrixWorld).applyMatrix4(ue)),Array.isArray(ae)){let $t=qt.groups;for(let _e=0,Kt=$t.length;_e<Kt;_e++){let jt=$t[_e],We=ae[jt.materialIndex];We&&We.visible&&x.push(T,qt,We,et,Mt.z,jt)}}else ae.visible&&x.push(T,qt,ae,et,Mt.z,null)}}let It=T.children;for(let qt=0,ae=It.length;qt<ae;qt++)Ui(It[qt],G,et,nt)}function Ni(T,G,et,nt){let W=T.opaque,It=T.transmissive,qt=T.transparent;d.setupLightsView(et),Ct===!0&&Pt.setGlobalState(w.clippingPlanes,et),nt&&Lt.viewport(C.copy(nt)),W.length>0&&dn(W,G,et),It.length>0&&dn(It,G,et),qt.length>0&&dn(qt,G,et),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function ci(T,G,et,nt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[nt.id]===void 0&&(d.state.transmissionRenderTarget[nt.id]=new Gi(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?sa:xs,minFilter:fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let It=d.state.transmissionRenderTarget[nt.id],qt=nt.viewport||C;It.setSize(qt.z,qt.w);let ae=w.getRenderTarget();w.setRenderTarget(It),w.getClearColor(st),ft=w.getClearAlpha(),ft<1&&w.setClearColor(16777215,.5),w.clear(),Ft&&pe.render(et);let $t=w.toneMapping;w.toneMapping=Xs;let _e=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),d.setupLightsView(nt),Ct===!0&&Pt.setGlobalState(w.clippingPlanes,nt),dn(T,et,nt),R.updateMultisampleRenderTarget(It),R.updateRenderTargetMipmap(It),be.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let jt=0,We=G.length;jt<We;jt++){let Ke=G[jt],cn=Ke.object,$e=Ke.geometry,Ge=Ke.material,re=Ke.group;if(Ge.side===zi&&cn.layers.test(nt.layers)){let Qn=Ge.side;Ge.side=Jn,Ge.needsUpdate=!0,xn(cn,et,nt,$e,Ge,re),Ge.side=Qn,Ge.needsUpdate=!0,Kt=!0}}Kt===!0&&(R.updateMultisampleRenderTarget(It),R.updateRenderTargetMipmap(It))}w.setRenderTarget(ae),w.setClearColor(st,ft),_e!==void 0&&(nt.viewport=_e),w.toneMapping=$t}function dn(T,G,et){let nt=G.isScene===!0?G.overrideMaterial:null;for(let W=0,It=T.length;W<It;W++){let qt=T[W],ae=qt.object,$t=qt.geometry,_e=nt===null?qt.material:nt,Kt=qt.group;ae.layers.test(et.layers)&&xn(ae,G,et,$t,_e,Kt)}}function xn(T,G,et,nt,W,It){T.onBeforeRender(w,G,et,nt,W,It),T.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(w,G,et,nt,T,It),W.transparent===!0&&W.side===zi&&W.forceSinglePass===!1?(W.side=Jn,W.needsUpdate=!0,w.renderBufferDirect(et,G,nt,W,T,It),W.side=qs,W.needsUpdate=!0,w.renderBufferDirect(et,G,nt,W,T,It),W.side=zi):w.renderBufferDirect(et,G,nt,W,T,It),T.onAfterRender(w,G,et,nt,W,It)}function ts(T,G,et){G.isScene!==!0&&(G=_t);let nt=Wt.get(T),W=d.state.lights,It=d.state.shadowsArray,qt=W.state.version,ae=Xt.getParameters(T,W.state,It,G,et),$t=Xt.getProgramCacheKey(ae),_e=nt.programs;nt.environment=T.isMeshStandardMaterial?G.environment:null,nt.fog=G.fog,nt.envMap=(T.isMeshStandardMaterial?$:_).get(T.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,_e===void 0&&(T.addEventListener("dispose",we),_e=new Map,nt.programs=_e);let Kt=_e.get($t);if(Kt!==void 0){if(nt.currentProgram===Kt&&nt.lightsStateVersion===qt)return pa(T,ae),Kt}else ae.uniforms=Xt.getUniforms(T),T.onBeforeCompile(ae,w),Kt=Xt.acquireProgram(ae,$t),_e.set($t,Kt),nt.uniforms=ae.uniforms;let jt=nt.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(jt.clippingPlanes=Pt.uniform),pa(T,ae),nt.needsLights=ma(T),nt.lightsStateVersion=qt,nt.needsLights&&(jt.ambientLightColor.value=W.state.ambient,jt.lightProbe.value=W.state.probe,jt.directionalLights.value=W.state.directional,jt.directionalLightShadows.value=W.state.directionalShadow,jt.spotLights.value=W.state.spot,jt.spotLightShadows.value=W.state.spotShadow,jt.rectAreaLights.value=W.state.rectArea,jt.ltc_1.value=W.state.rectAreaLTC1,jt.ltc_2.value=W.state.rectAreaLTC2,jt.pointLights.value=W.state.point,jt.pointLightShadows.value=W.state.pointShadow,jt.hemisphereLights.value=W.state.hemi,jt.directionalShadowMap.value=W.state.directionalShadowMap,jt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,jt.spotShadowMap.value=W.state.spotShadowMap,jt.spotLightMatrix.value=W.state.spotLightMatrix,jt.spotLightMap.value=W.state.spotLightMap,jt.pointShadowMap.value=W.state.pointShadowMap,jt.pointShadowMatrix.value=W.state.pointShadowMatrix),nt.currentProgram=Kt,nt.uniformsList=null,Kt}function Qs(T){if(T.uniformsList===null){let G=T.currentProgram.getUniforms();T.uniformsList=uo.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function pa(T,G){let et=Wt.get(T);et.outputColorSpace=G.outputColorSpace,et.batching=G.batching,et.batchingColor=G.batchingColor,et.instancing=G.instancing,et.instancingColor=G.instancingColor,et.instancingMorph=G.instancingMorph,et.skinning=G.skinning,et.morphTargets=G.morphTargets,et.morphNormals=G.morphNormals,et.morphColors=G.morphColors,et.morphTargetsCount=G.morphTargetsCount,et.numClippingPlanes=G.numClippingPlanes,et.numIntersection=G.numClipIntersection,et.vertexAlphas=G.vertexAlphas,et.vertexTangents=G.vertexTangents,et.toneMapping=G.toneMapping}function Eo(T,G,et,nt,W){G.isScene!==!0&&(G=_t),R.resetTextureUnits();let It=G.fog,qt=nt.isMeshStandardMaterial?G.environment:null,ae=z===null?w.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:vo,$t=(nt.isMeshStandardMaterial?$:_).get(nt.envMap||qt),_e=nt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Kt=!!et.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),jt=!!et.morphAttributes.position,We=!!et.morphAttributes.normal,Ke=!!et.morphAttributes.color,cn=Xs;nt.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(cn=w.toneMapping);let $e=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Ge=$e!==void 0?$e.length:0,re=Wt.get(nt),Qn=d.state.lights;if(Ct===!0&&(ne===!0||T!==b)){let Dn=T===b&&nt.id===A;Pt.setState(nt,T,Dn)}let Ze=!1;nt.version===re.__version?(re.needsLights&&re.lightsStateVersion!==Qn.state.version||re.outputColorSpace!==ae||W.isBatchedMesh&&re.batching===!1||!W.isBatchedMesh&&re.batching===!0||W.isBatchedMesh&&re.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&re.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&re.instancing===!1||!W.isInstancedMesh&&re.instancing===!0||W.isSkinnedMesh&&re.skinning===!1||!W.isSkinnedMesh&&re.skinning===!0||W.isInstancedMesh&&re.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&re.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&re.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&re.instancingMorph===!1&&W.morphTexture!==null||re.envMap!==$t||nt.fog===!0&&re.fog!==It||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==Pt.numPlanes||re.numIntersection!==Pt.numIntersection)||re.vertexAlphas!==_e||re.vertexTangents!==Kt||re.morphTargets!==jt||re.morphNormals!==We||re.morphColors!==Ke||re.toneMapping!==cn||re.morphTargetsCount!==Ge)&&(Ze=!0):(Ze=!0,re.__version=nt.version);let li=re.currentProgram;Ze===!0&&(li=ts(nt,G,W));let Ss=!1,Wn=!1,bs=!1,nn=li.getUniforms(),ti=re.uniforms;if(Lt.useProgram(li.program)&&(Ss=!0,Wn=!0,bs=!0),nt.id!==A&&(A=nt.id,Wn=!0),Ss||b!==T){Lt.buffers.depth.getReversed()?(zt.copy(T.projectionMatrix),H0(zt),G0(zt),nn.setValue(O,"projectionMatrix",zt)):nn.setValue(O,"projectionMatrix",T.projectionMatrix),nn.setValue(O,"viewMatrix",T.matrixWorldInverse);let Ei=nn.map.cameraPosition;Ei!==void 0&&Ei.setValue(O,ot.setFromMatrixPosition(T.matrixWorld)),Rt.logarithmicDepthBuffer&&nn.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&nn.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,Wn=!0,bs=!0)}if(W.isSkinnedMesh){nn.setOptional(O,W,"bindMatrix"),nn.setOptional(O,W,"bindMatrixInverse");let Dn=W.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),nn.setValue(O,"boneTexture",Dn.boneTexture,R))}W.isBatchedMesh&&(nn.setOptional(O,W,"batchingTexture"),nn.setValue(O,"batchingTexture",W._matricesTexture,R),nn.setOptional(O,W,"batchingIdTexture"),nn.setValue(O,"batchingIdTexture",W._indirectTexture,R),nn.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&nn.setValue(O,"batchingColorTexture",W._colorsTexture,R));let Es=et.morphAttributes;if((Es.position!==void 0||Es.normal!==void 0||Es.color!==void 0)&&ve.update(W,et,li),(Wn||re.receiveShadow!==W.receiveShadow)&&(re.receiveShadow=W.receiveShadow,nn.setValue(O,"receiveShadow",W.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(ti.envMap.value=$t,ti.flipEnvMap.value=$t.isCubeTexture&&$t.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&G.environment!==null&&(ti.envMapIntensity.value=G.environmentIntensity),Wn&&(nn.setValue(O,"toneMappingExposure",w.toneMappingExposure),re.needsLights&&pl(ti,bs),It&&nt.fog===!0&&Nt.refreshFogUniforms(ti,It),Nt.refreshMaterialUniforms(ti,nt,K,bt,d.state.transmissionRenderTarget[T.id]),uo.upload(O,Qs(re),ti,R)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(uo.upload(O,Qs(re),ti,R),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&nn.setValue(O,"center",W.center),nn.setValue(O,"modelViewMatrix",W.modelViewMatrix),nn.setValue(O,"normalMatrix",W.normalMatrix),nn.setValue(O,"modelMatrix",W.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let Dn=nt.uniformsGroups;for(let Ei=0,wi=Dn.length;Ei<wi;Ei++){let wo=Dn[Ei];H.update(wo,li),H.bind(wo,li)}}return li}function pl(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function ma(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(T,G,et){Wt.get(T.texture).__webglTexture=G,Wt.get(T.depthTexture).__webglTexture=et;let nt=Wt.get(T);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=et===void 0,nt.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,G){let et=Wt.get(T);et.__webglFramebuffer=G,et.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(T,G=0,et=0){z=T,N=G,F=et;let nt=!0,W=null,It=!1,qt=!1;if(T){let $t=Wt.get(T);if($t.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(O.FRAMEBUFFER,null),nt=!1;else if($t.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if($t.__hasExternalTextures)R.rebindTextures(T,Wt.get(T.texture).__webglTexture,Wt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let jt=T.depthTexture;if($t.__boundDepthTexture!==jt){if(jt!==null&&Wt.has(jt)&&(T.width!==jt.image.width||T.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}let _e=T.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(qt=!0);let Kt=Wt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Kt[G])?W=Kt[G][et]:W=Kt[G],It=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?W=Wt.get(T).__webglMultisampledFramebuffer:Array.isArray(Kt)?W=Kt[et]:W=Kt,C.copy(T.viewport),j.copy(T.scissor),Y=T.scissorTest}else C.copy(oe).multiplyScalar(K).floor(),j.copy(xe).multiplyScalar(K).floor(),Y=ce;if(Lt.bindFramebuffer(O.FRAMEBUFFER,W)&&nt&&Lt.drawBuffers(T,W),Lt.viewport(C),Lt.scissor(j),Lt.setScissorTest(Y),It){let $t=Wt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,$t.__webglTexture,et)}else if(qt){let $t=Wt.get(T.texture),_e=G||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,$t.__webglTexture,et||0,_e)}A=-1},this.readRenderTargetPixels=function(T,G,et,nt,W,It,qt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ae=Wt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&qt!==void 0&&(ae=ae[qt]),ae){Lt.bindFramebuffer(O.FRAMEBUFFER,ae);try{let $t=T.texture,_e=$t.format,Kt=$t.type;if(!Rt.textureFormatReadable(_e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-nt&&et>=0&&et<=T.height-W&&O.readPixels(G,et,nt,W,Ae.convert(_e),Ae.convert(Kt),It)}finally{let $t=z!==null?Wt.get(z).__webglFramebuffer:null;Lt.bindFramebuffer(O.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(T,G,et,nt,W,It,qt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ae=Wt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&qt!==void 0&&(ae=ae[qt]),ae){let $t=T.texture,_e=$t.format,Kt=$t.type;if(!Rt.textureFormatReadable(_e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=T.width-nt&&et>=0&&et<=T.height-W){Lt.bindFramebuffer(O.FRAMEBUFFER,ae);let jt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,jt),O.bufferData(O.PIXEL_PACK_BUFFER,It.byteLength,O.STREAM_READ),O.readPixels(G,et,nt,W,Ae.convert(_e),Ae.convert(Kt),0);let We=z!==null?Wt.get(z).__webglFramebuffer:null;Lt.bindFramebuffer(O.FRAMEBUFFER,We);let Ke=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await V0(O,Ke,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,jt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,It),O.deleteBuffer(jt),O.deleteSync(Ke),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,G=null,et=0){T.isTexture!==!0&&(Yo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1]);let nt=Math.pow(2,-et),W=Math.floor(T.image.width*nt),It=Math.floor(T.image.height*nt),qt=G!==null?G.x:0,ae=G!==null?G.y:0;R.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,et,0,0,qt,ae,W,It),Lt.unbindTexture()},this.copyTextureToTexture=function(T,G,et=null,nt=null,W=0){T.isTexture!==!0&&(Yo("WebGLRenderer: copyTextureToTexture function signature has changed."),nt=arguments[0]||null,T=arguments[1],G=arguments[2],W=arguments[3]||0,et=null);let It,qt,ae,$t,_e,Kt,jt,We,Ke,cn=T.isCompressedTexture?T.mipmaps[W]:T.image;et!==null?(It=et.max.x-et.min.x,qt=et.max.y-et.min.y,ae=et.isBox3?et.max.z-et.min.z:1,$t=et.min.x,_e=et.min.y,Kt=et.isBox3?et.min.z:0):(It=cn.width,qt=cn.height,ae=cn.depth||1,$t=0,_e=0,Kt=0),nt!==null?(jt=nt.x,We=nt.y,Ke=nt.z):(jt=0,We=0,Ke=0);let $e=Ae.convert(G.format),Ge=Ae.convert(G.type),re;G.isData3DTexture?(R.setTexture3D(G,0),re=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(R.setTexture2DArray(G,0),re=O.TEXTURE_2D_ARRAY):(R.setTexture2D(G,0),re=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);let Qn=O.getParameter(O.UNPACK_ROW_LENGTH),Ze=O.getParameter(O.UNPACK_IMAGE_HEIGHT),li=O.getParameter(O.UNPACK_SKIP_PIXELS),Ss=O.getParameter(O.UNPACK_SKIP_ROWS),Wn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,cn.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,cn.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,$t),O.pixelStorei(O.UNPACK_SKIP_ROWS,_e),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Kt);let bs=T.isDataArrayTexture||T.isData3DTexture,nn=G.isDataArrayTexture||G.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let ti=Wt.get(T),Es=Wt.get(G),Dn=Wt.get(ti.__renderTarget),Ei=Wt.get(Es.__renderTarget);Lt.bindFramebuffer(O.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let wi=0;wi<ae;wi++)bs&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Wt.get(T).__webglTexture,W,Kt+wi),T.isDepthTexture?(nn&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Wt.get(G).__webglTexture,W,Ke+wi),O.blitFramebuffer($t,_e,It,qt,jt,We,It,qt,O.DEPTH_BUFFER_BIT,O.NEAREST)):nn?O.copyTexSubImage3D(re,W,jt,We,Ke+wi,$t,_e,It,qt):O.copyTexSubImage2D(re,W,jt,We,Ke+wi,$t,_e,It,qt);Lt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else nn?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(re,W,jt,We,Ke,It,qt,ae,$e,Ge,cn.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(re,W,jt,We,Ke,It,qt,ae,$e,cn.data):O.texSubImage3D(re,W,jt,We,Ke,It,qt,ae,$e,Ge,cn):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,W,jt,We,It,qt,$e,Ge,cn.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,W,jt,We,cn.width,cn.height,$e,cn.data):O.texSubImage2D(O.TEXTURE_2D,W,jt,We,It,qt,$e,Ge,cn);O.pixelStorei(O.UNPACK_ROW_LENGTH,Qn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ze),O.pixelStorei(O.UNPACK_SKIP_PIXELS,li),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ss),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Wn),W===0&&G.generateMipmaps&&O.generateMipmap(re),Lt.unbindTexture()},this.copyTextureToTexture3D=function(T,G,et=null,nt=null,W=0){return T.isTexture!==!0&&(Yo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),et=arguments[0]||null,nt=arguments[1]||null,T=arguments[2],G=arguments[3],W=arguments[4]||0),Yo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,G,et,nt,W)},this.initRenderTarget=function(T){Wt.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),Lt.unbindTexture()},this.resetState=function(){N=0,F=0,z=null,Lt.reset(),an.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ps}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=qe._getDrawingBufferColorSpace(t),e.unpackColorSpace=qe._getUnpackColorSpace()}};var Oc=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new me(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ea=class extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vh,this.updateRanges=[],this.version=0,this.uuid=ms()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ms()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ms()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},si=new V,Li=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)si.fromBufferAttribute(this,e),si.applyMatrix4(t),this.setXYZ(e,si.x,si.y,si.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)si.fromBufferAttribute(this,e),si.applyNormalMatrix(t),this.setXYZ(e,si.x,si.y,si.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)si.fromBufferAttribute(this,e),si.transformDirection(t),this.setXYZ(e,si.x,si.y,si.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=on(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Hi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Hi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Hi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Hi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=on(e,this.array),n=on(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=on(e,this.array),n=on(n,this.array),s=on(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=on(e,this.array),n=on(n,this.array),s=on(s,this.array),r=on(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Pn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},na=class extends ys{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},eo,Ho=new V,no=new V,io=new V,so=new Te,Go=new Te,Jp=new en,ac=new V,Wo=new V,cc=new V,vp=new Te,Iu=new Te,_p=new Te,Bc=class extends kn{constructor(t=new na){if(super(),this.isSprite=!0,this.type="Sprite",eo===void 0){eo=new zn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fc(e,5);eo.setIndex([0,1,2,0,2,3]),eo.setAttribute("position",new Li(n,3,0,!1)),eo.setAttribute("uv",new Li(n,2,3,!1))}this.geometry=eo,this.material=t,this.center=new Te(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),no.setFromMatrixScale(this.matrixWorld),Jp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),io.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&no.multiplyScalar(-io.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;lc(ac.set(-.5,-.5,0),io,o,no,s,r),lc(Wo.set(.5,-.5,0),io,o,no,s,r),lc(cc.set(.5,.5,0),io,o,no,s,r),vp.set(0,0),Iu.set(1,0),_p.set(1,1);let a=t.ray.intersectTriangle(ac,Wo,cc,!1,Ho);if(a===null&&(lc(Wo.set(-.5,.5,0),io,o,no,s,r),Iu.set(0,1),a=t.ray.intersectTriangle(ac,cc,Wo,!1,Ho),a===null))return;let c=t.ray.origin.distanceTo(Ho);c<t.near||c>t.far||e.push({distance:c,point:Ho.clone(),uv:Hs.getInterpolation(Ho,ac,Wo,cc,vp,Iu,_p,new Te),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function lc(i,t,e,n,s,r){so.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Go.x=r*so.x-s*so.y,Go.y=s*so.x+r*so.y):Go.copy(so),i.copy(t),i.x+=Go.x,i.y+=Go.y,i.applyMatrix4(Jp)}var ia=class extends jn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Si,u=Si,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kc=class extends Pn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ro=new en,Mp=new en,uc=[],Sp=new fi,OM=new en,Xo=new _n,qo=new pi,zc=class extends _n{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,OM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ro),Sp.copy(t.boundingBox).applyMatrix4(ro),this.boundingBox.union(Sp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ro),qo.copy(t.boundingSphere).applyMatrix4(ro),this.boundingSphere.union(qo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Xo.geometry=this.geometry,Xo.material=this.material,Xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qo.copy(this.boundingSphere),qo.applyMatrix4(n),t.ray.intersectsSphere(qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ro),Mp.multiplyMatrices(n,ro),Xo.matrixWorld=Mp,Xo.raycast(t,uc);for(let o=0,a=uc.length;o<a;o++){let c=uc[o];c.instanceId=r,c.object=this,e.push(c)}uc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new kc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ia(new Float32Array(s*this.count),s,this.count,td,Zi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Oh=class extends ys{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bp=new en,Fh=new wc,hc=new pi,dc=new V,Vc=class extends kn{constructor(t=new zn,e=new Oh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(s),hc.radius+=r,t.ray.intersectsSphere(hc)===!1)return;bp.copy(s).invert(),Fh.copy(t.ray).applyMatrix4(bp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let v=f,E=g;v<E;v++){let x=l.getX(v);dc.fromBufferAttribute(h,x),Ep(dc,x,c,s,t,e,this)}}else{let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,E=g;v<E;v++)dc.fromBufferAttribute(h,v),Ep(dc,v,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ep(i,t,e,n,s,r,o){let a=Fh.distanceSqToPoint(i);if(a<e){let c=new V;Fh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Hc=class extends jn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gc=class i extends zn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],g=[],v=0,E=[],x=n/2,d=0;I(),o===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(u),this.setAttribute("position",new En(h,3)),this.setAttribute("normal",new En(f,3)),this.setAttribute("uv",new En(g,2));function I(){let w=new V,X=new V,N=0,F=(e-t)/n;for(let z=0;z<=r;z++){let A=[],b=z/r,C=b*(e-t)+t;for(let j=0;j<=s;j++){let Y=j/s,st=Y*c+a,ft=Math.sin(st),lt=Math.cos(st);X.x=C*ft,X.y=-b*n+x,X.z=C*lt,h.push(X.x,X.y,X.z),w.set(ft,F,lt).normalize(),f.push(w.x,w.y,w.z),g.push(Y,1-b),A.push(v++)}E.push(A)}for(let z=0;z<s;z++)for(let A=0;A<r;A++){let b=E[A][z],C=E[A+1][z],j=E[A+1][z+1],Y=E[A][z+1];(t>0||A!==0)&&(u.push(b,C,Y),N+=3),(e>0||A!==r-1)&&(u.push(C,j,Y),N+=3)}l.addGroup(d,N,0),d+=N}function P(w){let X=v,N=new Te,F=new V,z=0,A=w===!0?t:e,b=w===!0?1:-1;for(let j=1;j<=s;j++)h.push(0,x*b,0),f.push(0,b,0),g.push(.5,.5),v++;let C=v;for(let j=0;j<=s;j++){let st=j/s*c+a,ft=Math.cos(st),lt=Math.sin(st);F.x=A*lt,F.y=x*b,F.z=A*ft,h.push(F.x,F.y,F.z),f.push(0,b,0),N.x=ft*.5+.5,N.y=lt*.5*b+.5,g.push(N.x,N.y),v++}for(let j=0;j<s;j++){let Y=X+j,st=C+j;w===!0?u.push(st,st+1,Y):u.push(st+1,st,Y),z+=3}l.addGroup(d,z,w===!0?1:2),d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Wc=class i extends zn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new V,f=new V,g=[],v=[],E=[],x=[];for(let d=0;d<=n;d++){let I=[],P=d/n,w=0;d===0&&o===0?w=.5/e:d===n&&c===Math.PI&&(w=-.5/e);for(let X=0;X<=e;X++){let N=X/e;h.x=-t*Math.cos(s+N*r)*Math.sin(o+P*a),h.y=t*Math.cos(o+P*a),h.z=t*Math.sin(s+N*r)*Math.sin(o+P*a),v.push(h.x,h.y,h.z),f.copy(h).normalize(),E.push(f.x,f.y,f.z),x.push(N+w,1-P),I.push(l++)}u.push(I)}for(let d=0;d<n;d++)for(let I=0;I<e;I++){let P=u[d][I+1],w=u[d][I],X=u[d+1][I],N=u[d+1][I+1];(d!==0||o>0)&&g.push(P,w,N),(d!==n-1||c<Math.PI)&&g.push(w,X,N)}this.setIndex(g),this.setAttribute("position",new En(v,3)),this.setAttribute("normal",new En(E,3)),this.setAttribute("uv",new En(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xc=class extends zn{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new V,r=new V;if(t.index!==null){let o=t.attributes.position,a=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,u=c.length;l<u;++l){let h=c[l],f=h.start,g=h.count;for(let v=f,E=f+g;v<E;v+=3)for(let x=0;x<3;x++){let d=a.getX(v+x),I=a.getX(v+(x+1)%3);s.fromBufferAttribute(o,d),r.fromBufferAttribute(o,I),wp(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let u=3*a+l,h=3*a+(l+1)%3;s.fromBufferAttribute(o,u),r.fromBufferAttribute(o,h),wp(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new En(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function wp(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}var qc=class extends ys{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zp,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function fc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function FM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var yo=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bh=class extends yo{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bf,endingEnd:bf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ef:r=t,a=2*e-n;break;case wf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ef:o=t,c=2*n-e;break;case wf:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,g=this._weightNext,v=(n-e)/(s-e),E=v*v,x=E*v,d=-f*x+2*f*E-f*v,I=(1+f)*x+(-1.5-2*f)*E+(-.5+f)*v+1,P=(-1-g)*x+(1.5+g)*E+.5*v,w=g*x-g*E;for(let X=0;X!==a;++X)r[X]=d*o[u+X]+I*o[l+X]+P*o[c+X]+w*o[h+X];return r}},kh=class extends yo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},zh=class extends yo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fc(e,this.TimeBufferType),this.values=fc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fc(t.times,Array),values:fc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case _c:e=this.InterpolantFactoryMethodDiscrete;break;case yh:e=this.InterpolantFactoryMethodLinear;break;case su:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _c;case this.InterpolantFactoryMethodLinear:return yh;case this.InterpolantFactoryMethodSmooth:return su}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&FM(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===su,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,f=h-n,g=h+n;for(let v=0;v!==n;++v){let E=e[h+v];if(E!==e[f+v]||E!==e[g+v]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let g=0;g!==n;++g)e[f+g]=e[h+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Wi.prototype.TimeBufferType=Float32Array;Wi.prototype.ValueBufferType=Float32Array;Wi.prototype.DefaultInterpolation=yh;var yr=class extends Wi{constructor(t,e,n){super(t,e,n)}};yr.prototype.ValueTypeName="bool";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=_c;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vh=class extends Wi{};Vh.prototype.ValueTypeName="color";var Hh=class extends Wi{};Hh.prototype.ValueTypeName="number";var Gh=class extends yo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)Ks.slerpFlat(r,0,o,l-a,o,l,c);return r}},Yc=class extends Wi{InterpolantFactoryMethodLinear(t){return new Gh(this.times,this.values,this.getValueSize(),t)}};Yc.prototype.ValueTypeName="quaternion";Yc.prototype.InterpolantFactoryMethodSmooth=void 0;var vr=class extends Wi{constructor(t,e,n){super(t,e,n)}};vr.prototype.ValueTypeName="string";vr.prototype.ValueBufferType=Array;vr.prototype.DefaultInterpolation=_c;vr.prototype.InterpolantFactoryMethodLinear=void 0;vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wh=class extends Wi{};Wh.prototype.ValueTypeName="vector";var Xh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let g=l[h],v=l[h+1];if(g.global&&(g.lastIndex=0),g.test(u))return v}return null}}},BM=new Xh,qh=class{constructor(t){this.manager=t!==void 0?t:BM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};qh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kc=class extends kn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new me(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Zc=class extends Kc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Lu=new en,Tp=new V,Ap=new V,Yh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ta,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Tp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tp),Ap.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ap),e.updateMatrixWorld(),Lu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Kh=class extends Yh{constructor(){super(new Lc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$c=class extends Kc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new Kh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Jc=class extends zn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var od="\\[\\]\\.:\\/",kM=new RegExp("["+od+"]","g"),ad="[^"+od+"]",zM="[^"+od.replace("\\.","")+"]",VM=/((?:WC+[\/:])*)/.source.replace("WC",ad),HM=/(WCOD+)?/.source.replace("WCOD",zM),GM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ad),WM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ad),XM=new RegExp("^"+VM+HM+GM+WM+"$"),qM=["material","materials","bones","map"],Zh=class{constructor(t,e,n){let s=n||gn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},gn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(kM,"")}static parseTrackName(t){let e=XM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gn.Composite=Zh;gn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gn.prototype.GetterByBindingType=[gn.prototype._getValue_direct,gn.prototype._getValue_array,gn.prototype._getValue_arrayElement,gn.prototype._getValue_toArray];gn.prototype.SetterByBindingTypeAndVersioning=[[gn.prototype._setValue_direct,gn.prototype._setValue_direct_setNeedsUpdate,gn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_array,gn.prototype._setValue_array_setNeedsUpdate,gn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_arrayElement,gn.prototype._setValue_arrayElement_setNeedsUpdate,gn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_fromArray,gn.prototype._setValue_fromArray_setNeedsUpdate,gn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var SS=new Float32Array(1);var _r=class extends Fc{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Rp=new V,pc=new V,jc=class{constructor(t=new V,e=new V){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Rp.subVectors(t,this.start),pc.subVectors(this.end,this.start);let n=pc.dot(pc),r=pc.dot(Rp)/n;return e&&(r=$n(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));var jp=new fi,rl=new V,Mo=class extends Jc{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new En(t,3)),this.setAttribute("uv",new En(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new _r(e,6,1);return this.setAttribute("instanceStart",new Li(n,3,0)),this.setAttribute("instanceEnd",new Li(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new _r(e,6,1);return this.setAttribute("instanceColorStart",new Li(n,3,0)),this.setAttribute("instanceColorEnd",new Li(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Xc(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),jp.setFromBufferAttribute(e),this.boundingBox.union(jp))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)rl.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(rl)),rl.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(rl));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};Ot.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Te(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};ai.line={uniforms:nl.merge([Ot.common,Ot.fog,Ot.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var _s=class extends mi{static get type(){return"LineMaterial"}constructor(t){super({uniforms:nl.clone(ai.line.uniforms),vertexShader:ai.line.vertexShader,fragmentShader:ai.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var cd=new Ye,Qp=new V,tm=new V,Vn=new Ye,Hn=new Ye,Ji=new Ye,ld=new V,ud=new en,Gn=new jc,em=new V,ol=new fi,al=new pi,ji=new Ye,Qi,Mr;function nm(i,t,e){return ji.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),ji.multiplyScalar(1/ji.w),ji.x=Mr/e.width,ji.y=Mr/e.height,ji.applyMatrix4(i.projectionMatrixInverse),ji.multiplyScalar(1/ji.w),Math.abs(Math.max(ji.x,ji.y))}function YM(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,c=o;a<c;a++){Gn.start.fromBufferAttribute(s,a),Gn.end.fromBufferAttribute(r,a),Gn.applyMatrix4(e);let l=new V,u=new V;Qi.distanceSqToSegment(Gn.start,Gn.end,u,l),u.distanceTo(l)<Mr*.5&&t.push({point:u,pointOnLine:l,distance:Qi.origin.distanceTo(u),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function KM(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,c=a.attributes.instanceStart,l=a.attributes.instanceEnd,u=Math.min(a.instanceCount,c.count),h=-t.near;Qi.at(1,Ji),Ji.w=1,Ji.applyMatrix4(t.matrixWorldInverse),Ji.applyMatrix4(n),Ji.multiplyScalar(1/Ji.w),Ji.x*=r.x/2,Ji.y*=r.y/2,Ji.z=0,ld.copy(Ji),ud.multiplyMatrices(t.matrixWorldInverse,o);for(let f=0,g=u;f<g;f++){if(Vn.fromBufferAttribute(c,f),Hn.fromBufferAttribute(l,f),Vn.w=1,Hn.w=1,Vn.applyMatrix4(ud),Hn.applyMatrix4(ud),Vn.z>h&&Hn.z>h)continue;if(Vn.z>h){let P=Vn.z-Hn.z,w=(Vn.z-h)/P;Vn.lerp(Hn,w)}else if(Hn.z>h){let P=Hn.z-Vn.z,w=(Hn.z-h)/P;Hn.lerp(Vn,w)}Vn.applyMatrix4(n),Hn.applyMatrix4(n),Vn.multiplyScalar(1/Vn.w),Hn.multiplyScalar(1/Hn.w),Vn.x*=r.x/2,Vn.y*=r.y/2,Hn.x*=r.x/2,Hn.y*=r.y/2,Gn.start.copy(Vn),Gn.start.z=0,Gn.end.copy(Hn),Gn.end.z=0;let E=Gn.closestPointToPointParameter(ld,!0);Gn.at(E,em);let x=Hp.lerp(Vn.z,Hn.z,E),d=x>=-1&&x<=1,I=ld.distanceTo(em)<Mr*.5;if(d&&I){Gn.start.fromBufferAttribute(c,f),Gn.end.fromBufferAttribute(l,f),Gn.start.applyMatrix4(o),Gn.end.applyMatrix4(o);let P=new V,w=new V;Qi.distanceSqToSegment(Gn.start,Gn.end,w,P),e.push({point:w,pointOnLine:P,distance:Qi.origin.distanceTo(w),object:i,face:null,faceIndex:f,uv:null,uv1:null})}}}var cl=class extends _n{constructor(t=new Mo,e=new _s({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,c=e.count;o<c;o++,a+=2)Qp.fromBufferAttribute(e,o),tm.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Qp.distanceTo(tm);let r=new _r(s,2,1);return t.setAttribute("instanceDistanceStart",new Li(r,1,0)),t.setAttribute("instanceDistanceEnd",new Li(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Qi=t.ray;let o=this.matrixWorld,a=this.geometry,c=this.material;Mr=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),al.copy(a.boundingSphere).applyMatrix4(o);let l;if(n)l=Mr*.5;else{let h=Math.max(s.near,al.distanceToPoint(Qi.origin));l=nm(s,h,c.resolution)}if(al.radius+=l,Qi.intersectsSphere(al)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),ol.copy(a.boundingBox).applyMatrix4(o);let u;if(n)u=Mr*.5;else{let h=Math.max(s.near,ol.distanceToPoint(Qi.origin));u=nm(s,h,c.resolution)}ol.expandByScalar(u),Qi.intersectsBox(ol)!==!1&&(n?YM(this,e):KM(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(cd),this.material.uniforms.resolution.value.set(cd.z,cd.w))}};var Sr=class extends Mo{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var ra=class extends cl{constructor(t=new Sr,e=new _s({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};var fe=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ge=(i,t,e)=>{let n=fe((e-i)/(t-i));return n*n*(3-2*n)},$s=i=>(i=fe(i),i*i*i*(i*(i*6-15)+10)),Mn=(i,t,e)=>i+(t-i)*e,br=(i,t,e)=>i+(((t-i)%360+540)%360-180)*e,bi=Math.PI/180,Ms=1.45;function Ce(i,t={},...e){let n=document.createElement(i);for(let[s,r]of Object.entries(t))s==="class"?n.className=r:s==="html"?n.innerHTML=r:n.setAttribute(s,r);for(let s of e)s!=null&&n.append(typeof s=="string"?document.createTextNode(s):s);return n}var ZM={bed:'<path d="M3 18V7"/><path d="M3 14h18v4"/><path d="M21 14v-2.5A2.5 2.5 0 0 0 18.5 9H11v5"/><circle cx="7" cy="11.5" r="1.8"/>',arr:'<path d="M5 12h13"/><path d="M13 6l6 6-6 6"/>',dolu:'<path d="M6 9l6 6 6-6"/>',pin:'<path d="M12 21s-6.5-5.7-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 15.3 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.4"/>'},oa=(i,t,e,n=1.7)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="${e}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none">${ZM[i]}</svg>`,im=i=>i?[...i.childNodes].filter(t=>t.nodeType===3).map(t=>t.textContent).join("").trim():"";function*aa({H:i,w:t,h:e,res:n,EX:s,ulohy:r}){let o=(l,u,h)=>{let f=Math.min(1,Math.max(0,(h-l)/(u-l)));return f*f*(3-2*f)},c=[];for(let l of r){if(l.typ==="povrch"){let u=i;if(l.soft){u=new Float32Array(t*e);for(let g=0;g<e;g++){for(let v=0;v<t;v++){let E=0,x=0;for(let d=-1;d<=1;d++){let I=g+d;if(!(I<0||I>=e))for(let P=-1;P<=1;P++){let w=v+P;if(w<0||w>=t)continue;let X=P===0&&d===0?4:P===0||d===0?2:1;E+=i[I*t+w]*X,x+=X}}u[g*t+v]=E/x}g%48===47&&(yield)}}let h=new Uint8Array(t*e*4),f=new Uint8Array(t*e*4);for(let g=0;g<e;g++){let v=Math.max(g-1,0),E=Math.min(g+1,e-1);for(let x=0;x<t;x++){let d=Math.max(x-1,0),I=Math.min(x+1,t-1),P=g*t+x,w=(u[g*t+I]-u[g*t+d])/((I-d)*n),X=(u[E*t+x]-u[v*t+x])/((E-v)*n),N=-w*s,F=-X*s,z=Math.hypot(N,1,F);f[P*4]=(N/z*.5+.5)*255,f[P*4+1]=(1/z*.5+.5)*255,f[P*4+2]=(F/z*.5+.5)*255,f[P*4+3]=255;let A=Math.atan(Math.hypot(w,X)*l.kS)*57.2958,b=u[P];h[P*4]=255*o(700,950,b)*(1-o(1550,1850,b))*o(9,20,A)*.62,h[P*4+1]=255*o(33,46,A)*.7,h[P*4+2]=255*(1-o(950,1250,b))*(1-o(4,10,A))*.8,h[P*4+3]=255}g%48===47&&(yield)}c.push({col:h,nrm:f})}else{let u=l.step,h=Math.ceil((t-1)/u)+1,f=Math.ceil((e-1)/u)+1,g=new Float32Array(h*f*3),v=new Float32Array(h*f*3),E=new Float32Array(h*f*2),x=[1/0,1/0,1/0],d=[-1/0,-1/0,-1/0];for(let N=0;N<f;N++){let F=Math.min(N*u,e-1),z=l.z0+F*n/1e3;for(let A=0;A<h;A++){let b=Math.min(A*u,t-1),C=N*h+A,j=l.x0+b*n/1e3,Y=i[F*t+b]/1e3*s;g[C*3]=j,g[C*3+1]=Y,g[C*3+2]=z,Y<x[1]&&(x[1]=Y),Y>d[1]&&(d[1]=Y),j<x[0]&&(x[0]=j),j>d[0]&&(d[0]=j),z<x[2]&&(x[2]=z),z>d[2]&&(d[2]=z);let st=(i[F*t+Math.min(b+1,t-1)]-i[F*t+Math.max(b-1,0)])/(2*n),ft=(i[Math.min(F+1,e-1)*t+b]-i[Math.max(F-1,0)*t+b])/(2*n),lt=Math.hypot(st*s,1,ft*s);v[C*3]=-st*s/lt,v[C*3+1]=1/lt,v[C*3+2]=-ft*s/lt,E[C*2]=(b+.5)/t,E[C*2+1]=(F+.5)/e}N%48===47&&(yield)}let I=new Uint32Array((h-1)*(f-1)*6),P=0;for(let N=0;N<f-1;N++){for(let F=0;F<h-1;F++){let z=N*h+F,A=z+1,b=z+h,C=b+1;I[P++]=z,I[P++]=b,I[P++]=A,I[P++]=A,I[P++]=b,I[P++]=C}N%192===191&&(yield)}let w=x.map((N,F)=>(N+d[F])/2),X=0;for(let N=0;N<g.length;N+=3){let F=g[N]-w[0],z=g[N+1]-w[1],A=g[N+2]-w[2],b=F*F+z*z+A*A;b>X&&(X=b)}c.push({pos:g,nor:v,uv:E,idx:I,sf:[...w,Math.sqrt(X)]})}yield}return c}function ca(i,t=parseFloat(getComputedStyle(i).getPropertyValue("--cc-header-h"))||0){let e=i.querySelector(".ccs-uvod"),n=i.querySelector(".ccs")||i;if(!e)return;let s=e.getBoundingClientRect().top+scrollY,r=s<innerHeight*.4?innerHeight-Math.max(s,t):innerHeight-t,o=Math.round(Math.max(matchMedia("(max-width: 719px)").matches?400:480,r))+"px";n.style.getPropertyValue("--ccs-uvod-h")!==o&&n.style.setProperty("--ccs-uvod-h",o)}var Js=()=>new Promise(i=>{let t=!1,e=()=>{t||(t=!0,i())};requestAnimationFrame(()=>setTimeout(e,0)),setTimeout(e,120)}),$M=10;async function Er(i){let t=performance.now();for(;;){let e=i.next();if(e.done)return e.value;performance.now()-t>$M&&(await Js(),t=performance.now())}}function la(i){for(;;){let t=i.next();if(t.done)return t.value}}var hd=i=>new URL("./"+i,import.meta.url),JM={colorSpaceConversion:"none",premultiplyAlpha:"none"},jM=2e4,ll=6e3,wr={worker:0,hlavni:0,nahradni:0},ua=(i,t,e)=>new Promise((n,s)=>{let r=setTimeout(()=>s(new Error(e+": vypr\u0161el \u010Das")),t);i.then(o=>{clearTimeout(r),n(o)},o=>{clearTimeout(r),s(o)})});function QM(){let i={colorSpaceConversion:"none",premultiplyAlpha:"none"},t=async e=>{let n=await fetch(e);if(!n.ok)throw new Error(e+": "+n.status);let s=await n.blob();try{return await createImageBitmap(s,i)}catch{return createImageBitmap(s)}};addEventListener("message",async e=>{let{id:n,typ:s,url:r,pasy:o,w:a,hh:c}=e.data;try{if(s==="gl"){let u=new OffscreenCanvas(1,1).getContext("webgl2");postMessage({id:n,gl:!!u});return}if(s==="relief"){let u=SPOCTI(e.data.z),h;do h=u.next();while(!h.done);postMessage({id:n,o:h.value},h.value.flatMap(f=>Object.values(f).filter(ArrayBuffer.isView).map(g=>g.buffer)));return}if(s==="maska"){let u=await t(r);postMessage({id:n,b:u},[u]);return}let l=new Float32Array(a*c);await Promise.all(o.map(async u=>{let h=await t(u.url),f=new OffscreenCanvas(a,u.h),g=f.getContext("2d",{willReadFrequently:!0});g.drawImage(h,0,0),h.close();let v=g.getImageData(0,0,a,u.h).data,E=u.y*a;for(let x=0,d=a*u.h;x<d;x++)l[E+x]=v[x*4]*256+v[x*4+1]})),postMessage({id:n,H:l},[l.buffer])}catch(l){postMessage({id:n,chyba:String(l&&l.message||l)})}})}var js=null,tS=0,So=new Map;function eS(){if(js!==null||(js=!1,typeof Worker>"u"||typeof Blob>"u"))return js;try{let i=URL.createObjectURL(new Blob(["const SPOCTI="+aa.toString()+";("+QM.toString()+")()"],{type:"text/javascript"})),t=new Worker(i),e=!0;t.addEventListener("message",n=>{e&&(e=!1,URL.revokeObjectURL(i));let s=So.get(n.data.id);s&&(So.delete(n.data.id),clearTimeout(s.t),n.data.chyba?s.ne(new Error(n.data.chyba)):s.ano(n.data))}),t.addEventListener("error",n=>{n.preventDefault(),js=!1;for(let s of So.values())clearTimeout(s.t),s.ne(new Error("worker: "+(n.message||"chyba")));So.clear();try{t.terminate()}catch{}}),js=t}catch{js=!1}return js}function ul(i){let t=(i.typ==="relief"||typeof OffscreenCanvas<"u")&&eS();return t?new Promise((e,n)=>{let s=++tS,r=setTimeout(()=>{So.delete(s),n(new Error("worker: vypr\u0161el \u010Das"))},jM);So.set(s,{ano:e,ne:n,t:r}),t.postMessage({id:s,...i})}):Promise.reject(new Error("bez workeru"))}async function nS(i){try{return await ua(createImageBitmap(i,JM),ll,"createImageBitmap s volbami")}catch{}wr.nahradni++;try{return await ua(createImageBitmap(i),ll,"createImageBitmap")}catch{}let t=URL.createObjectURL(i);try{let e=new Image;return e.src=t,await ua(e.decode(),ll,"img.decode"),await ua(createImageBitmap(e),ll,"createImageBitmap z img")}finally{URL.revokeObjectURL(t)}}async function sm(i,t=0){try{let e=await fetch(hd(i));if(!e.ok)throw new Error(`${i}: ${e.status}`);return await e.blob()}catch(e){if(t>=1)throw e;return sm(i,t+1)}}var rm=async i=>nS(await sm(i));async function iS(i,t,e){let n=new Float32Array(t*e);return await Promise.all(i.map(async s=>{let r=await rm(s.src),a=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(t,s.h):Object.assign(document.createElement("canvas"),{width:t,height:s.h})).getContext("2d",{willReadFrequently:!0});a.drawImage(r,0,0),r.close();let c=a.getImageData(0,0,t,s.h).data,l=s.y*t;for(let u=0,h=t*s.h;u<h;u++)n[l+u]=c[u*4]*256+c[u*4+1]})),n}async function dd(i,t,e){try{let{H:n}=await ul({typ:"vysky",w:t,hh:e,pasy:i.map(s=>({url:hd(s.src).href,y:s.y,h:s.h}))});return wr.worker++,n}catch{return wr.hlavni++,iS(i,t,e)}}async function fd(i){try{let{b:t}=await ul({typ:"maska",url:hd(i).href});return wr.worker++,t}catch{return wr.hlavni++,rm(i)}}async function pd(i){try{let{o:t}=await ul({typ:"relief",z:i});return wr.worker++,t}catch{return wr.hlavni++,Er(aa(i))}}var om=()=>ua(ul({typ:"gl"}),3e3,"webgl2").then(i=>!!i.gl,()=>!1),md=i=>JSON.parse(i.dataset.mapa);function gd({col:i,nrm:t},e,n){let s=r=>{let o=new ia(r,e,n,Mi);return o.colorSpace=Vi,o.generateMipmaps=!0,o.minFilter=fs,o.magFilter=Ii,o.anisotropy=8,o.needsUpdate=!0,o};return{col:s(i),nrm:s(t)}}function hl({pos:i,nor:t,uv:e,idx:n,sf:s}){let r=new zn;return r.setAttribute("position",new Pn(i,3)),r.setAttribute("normal",new Pn(t,3)),r.setAttribute("uv",new Pn(e,2)),r.setIndex(new Pn(n,1)),r.boundingSphere=new pi(new V(s[0],s[1],s[2]),s[3]),r}function xd(i,t,e){let n=new jn(t);n.flipY=!1,n.colorSpace=Vi,n.needsUpdate=!0;let s=new qc({map:i.col,roughness:.95,metalness:0,transparent:e===1});s.defines={MODE:e};let r=s.userData.u={uNrm:{value:i.nrm},uMask:{value:n},uFocus:{value:0},uOutside:{value:new me("#15233b")},uLine:{value:new me("#ffe2c4")},uLineA:{value:.72},uHole:{value:new Ye(1e9,1e9,-1e9,-1e9)},uTerm:{value:0},uSnow:{value:new me},uForest:{value:new me},uRock:{value:new me},uValley:{value:new me},uDimK:{value:.55},uFk:{value:1},uLit:{value:0},uOvDim:{value:0},uRegLn:{value:1},uFill:{value:1},uGone:{value:0},uEdge:{value:new Te(.16,.16)},uKd:{value:0},uOrg:{value:new Te},uGold:{value:new me().setRGB(1,.812,.541)}};return s.onBeforeCompile=o=>{Object.assign(o.uniforms,r),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uNrm;
uniform sampler2D uMask;
uniform float uFocus;
uniform float uLineA;
uniform vec3 uOutside;
uniform vec3 uLine;
uniform vec4 uHole;
uniform float uTerm;
uniform vec3 uSnow;
uniform vec3 uForest;
uniform vec3 uRock;
uniform vec3 uValley;
uniform float uDimK;
uniform float uFk;
uniform float uLit;
uniform float uOvDim;
uniform float uRegLn;
uniform float uFill;
uniform float uGone;
uniform vec2 uEdge;
uniform float uKd;
uniform vec3 uGold;
uniform vec2 uOrg;
varying vec3 vW;
float bayer2(vec2 a) { a = floor(a); return fract(dot(a, vec2(0.5, a.y * 0.75))); }
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a) + 0.03125; }   // 16 prah\u016F rozprost\u0159en\xFDch po \u010Dtverci 4 \xD7 4 px
float iso(float v, float t, float w) { float d = abs(v - t) / max(fwidth(v), 1e-4); return 1.0 - smoothstep(w, w + 1.0, d); }
`).replace("#include <map_fragment>",`
#if MODE == 0   // p\u0159echod mezi regiony: podrobn\xFD reli\xE9f miz\xED po pixelech (rastr), pod n\xEDm je mapa Rakouska stejn\xE1 ve v\u0161ech regionech
  if (uGone > 0.0 && bayer4(gl_FragCoord.xy) < uGone) discard;
#endif
  {
    vec3 wt = texture2D(map, vMapUv).rgb;
    vec3 pc = uSnow; pc = mix(pc, uForest, min(1.0, wt.r * uFk)); pc = mix(pc, uRock, wt.g); pc = mix(pc, uValley, wt.b);
    diffuseColor.rgb = pc;
  }
#if MODE == 1
  if (vW.x > uHole.x && vW.x < uHole.z && vW.z > uHole.y && vW.z < uHole.w) discard;
#endif
  float mk = texture2D(uMask, vMapUv).r;
  vec3 cc = diffuseColor.rgb;
#if MODE == 0
  cc = mix(cc, vec3(0.17, 0.40, 0.66), texture2D(uMask, vMapUv).b * 0.9);
  float dim = (1.0 - mk) * uFocus;
  float lineA = iso(mk, 0.5, 1.9) * uLineA * uRegLn;
  float fillA = smoothstep(0.42, 0.58, mk) * 0.36 * uFill;
#else
  float dim = max(1.0 - smoothstep(0.1, 0.4, mk), uOvDim);
  float lineA = max(iso(mk, 0.24, 0.8) * 0.55 * (1.0 - uOvDim), iso(mk, 0.73, 2.1) * uFill) * uLineA;
  float fillA = smoothstep(0.66, 0.8, mk) * 0.36 * uFill;
#endif
  float gg = dot(cc, vec3(0.3333));
  cc = mix(cc, vec3(gg), dim * 0.6); cc = mix(cc, uOutside, dim * uDimK);
  diffuseColor.rgb = cc;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
  {
    float tt = smoothstep(-95.0, 140.0, dot(vW.xz + uOrg, vec2(0.966, 0.259)));   // uOrg: v sou\u0159adnic\xEDch prvn\xEDho regionu, ve v\u0161ech regionech stejn\u011B (10. 12.)
    vec3 tint = mix(vec3(1.02, 0.93, 0.82), vec3(0.34, 0.42, 0.74), tt);
    gl_FragColor.rgb *= mix(vec3(1.0), tint, uTerm);
#if MODE == 0
    gl_FragColor.rgb *= 1.0 + uLit * smoothstep(0.35, 0.65, mk) * vec3(0.34, 0.3, 0.24);
#endif
  }
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uLine * 0.95, max(lineA, fillA));`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  normal = normalize((viewMatrix * vec4(texture2D(uNrm, vMapUv).xyz * 2.0 - 1.0, 0.0)).xyz);
`).replace("#include <fog_fragment>",`#include <fog_fragment>
#if MODE == 1
  { float ed = min(min(vMapUv.x, 1.0 - vMapUv.x) / uEdge.x, min(vMapUv.y, 1.0 - vMapUv.y) / uEdge.y); gl_FragColor.a *= smoothstep(0.0, 1.0, ed); }   // m\u011Bkk\xFD okraj: \u0161\xED\u0159ka v pod\xEDlu mapy, zvl\xE1\u0161\u0165 do stran a nahoru/dol\u016F
#endif
  // Kam d\xE1l (Matt 9. 12. ve\u010Der: region \u201Etakovej zhaslej\u201C): mimo region mapa ztmavne (i za mlhou), region z\u016Fstane sv\u011Btl\xFD se zlat\xFDm obrysem.
  // D\u0159\xEDv ztmavoval cel\xE9 pl\xE1tno z\xE1voj v CSS. uKd 0\u20131 nastavuje mapa.js podle p\u0159ejezdu kamery na cel\xFD region.
  if (uKd > 0.0) {
#if MODE == 0
    float ven = 1.0 - smoothstep(0.42, 0.58, mk);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, uGold, iso(mk, 0.5, 2.4) * uKd * 0.95);
#else
    float ven = 1.0;
#endif
    gl_FragColor.rgb *= 1.0 - uKd * 0.58 * ven;
  }`)},s}var sS=([i,t],[e,n],[s,r])=>{let o=s-e,a=r-n,c=o*o+a*a||1e-9,l=fe(((i-e)*o+(t-n)*a)/c);return Math.hypot(i-e-l*o,t-n-l*a)},rS=(i,t)=>{if(i.length<3)return i.slice();let e=new Uint8Array(i.length);e[0]=e[i.length-1]=1;let n=[[0,i.length-1]];for(;n.length;){let[s,r]=n.pop(),o=-1,a=0;for(let c=s+1;c<r;c++){let l=sS(i[c],i[s],i[r]);l>a&&(a=l,o=c)}a>t&&(e[o]=1,n.push([s,o],[o,r]))}return i.filter((s,r)=>e[r])},oS=(i,t)=>{for(let e=0;e<t;e++){let n=[i[0]];for(let s=0;s<i.length-1;s++){let[r,o]=i[s],[a,c]=i[s+1];n.push([r*.75+a*.25,o*.75+c*.25],[r*.25+a*.75,o*.25+c*.75])}n.push(i.at(-1)),i=n}return i},aS=(i,t)=>{let e=[];for(let n=0;n<i.length-1;n++){let[s,r]=i[n],[o,a]=i[n+1],c=Math.max(1,Math.ceil(Math.hypot(o-s,a-r)/t));for(let l=0;l<c;l++)e.push([s+(o-s)*l/c,r+(a-r)*l/c])}return e.push(i.at(-1)),e},Tr=(i,t)=>{let e=null,n=1e9;for(let s=0;s<t.length-1;s++){let[r,o]=t[s],[a,c]=t[s+1],l=a-r,u=c-o,h=l*l+u*u||1e-9,f=fe(((i[0]-r)*l+(i[1]-o)*u)/h),g=[r+f*l,o+f*u],v=Math.hypot(i[0]-g[0],i[1]-g[1]);v<n&&(n=v,e=g)}return[e,n]},bo=(i,t,e)=>aS(oS(rS(i.map(n=>[n[0],n[1]]),t),3),e),yd=i=>{let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+i[e].distanceTo(i[e-1]));return t},dl=(i,t)=>{let e=t*i.len,n=i.cum.findIndex(a=>a>=e);n<=0&&(n=1);let s=i.path[n-1],r=i.path[n],o=(e-i.cum[n-1])/Math.max(1e-6,i.cum[n]-i.cum[n-1]);return s.clone().lerp(r,o)};function am(i,t){let e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d");n.beginPath(),n.arc(64,64,54,0,7),n.fillStyle="#0f1b2e",n.fill(),n.lineWidth=8,n.strokeStyle=t,n.stroke(),n.strokeStyle=n.fillStyle=t,n.lineWidth=7,n.lineCap=n.lineJoin="round",i((...a)=>{n.beginPath(),n.moveTo(a[0],a[1]);for(let c=2;c<a.length;c+=2)n.lineTo(a[c],a[c+1]);n.stroke()},(a,c,l,u)=>{n.beginPath(),n.arc(a,c,l,0,7),u?n.fill():n.stroke()});let o=new Hc(e);return o.colorSpace=Zn,o.anisotropy=4,o}var vd={skialp:(i,t)=>{i(28,94,100,76),t(72,34,9,!0),i(68,45,60,66),i(60,66,50,86),i(60,66,72,84),i(66,52,80,60,84,86),i(64,52,52,60,46,88)},mountaincart:(i,t)=>{t(38,84,10),t(90,84,10),i(38,84,64,76,90,84),i(48,70,66,70),i(84,50,90,84),i(76,50,90,50),t(58,42,8,!0),i(58,52,60,70),i(60,58,80,54)},bezky:(i,t)=>{i(22,92,106,92),t(70,32,9,!0),i(66,43,58,64),i(58,64,44,90),i(58,64,78,90),i(64,50,84,58,96,88),i(62,50,44,60,30,86)},pesky:(i,t)=>{t(64,30,9,!0),i(64,41,62,66),i(62,66,50,94),i(62,66,76,94),i(64,48,80,60,84,92),i(63,48,50,62)}},ha={lw:1.3,off:3.2,col:"#4f8fc2"},fl={size:3,sp:.06},cm="uniform float uSize, uDpr; void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_PointSize = uSize * uDpr; }",lm=`uniform vec3 uColor; uniform float uOp;
void main() { float r = length(gl_PointCoord * 2.0 - 1.0), aa = fwidth(r), a = 1.0 - smoothstep(1.0 - 1.5 * aa, 1.0, r); if (a < 0.01) discard;
  gl_FragColor = vec4(uColor, a * uOp);
  #include <colorspace_fragment>
}`;var um={b1:{sun:[252,8],sc:"#ffb07c",si:4,sky:"#7193cc",gnd:"#1a2740",hi:1.55,fog:"#26395e",bg:["#08111f","#132139","#24375a"]},b2:{sun:[238,17],sc:"#ffc888",si:3.4,sky:"#8fb1e0",gnd:"#2c3955",hi:1.5,fog:"#3a5078",bg:["#142540","#2a4570","#485f86"]},b3:{sun:[258,3.2],sc:"#ff8f86",si:5.2,sky:"#5873ad",gnd:"#101a2c",hi:1.3,fog:"#1c2a48",bg:["#08111f","#132139","#24375a"]},d1:{sun:[228,24],sc:"#fff0d8",si:3,sky:"#9cbbe6",gnd:"#34425f",hi:1.6,fog:"#42587e",bg:["#1b3150","#3a5a88","#617fa8"]},d2:{sun:[236,18],sc:"#ffd49a",si:3.3,sky:"#90b2e0",gnd:"#2e3b58",hi:1.5,fog:"#3c5379",bg:["#162a47","#304e7c","#526f99"]},d3:{sun:[244,12],sc:"#ffbd84",si:3.7,sky:"#7fa0d6",gnd:"#233150",hi:1.5,fog:"#2f4569",bg:["#101e36","#233c62","#3c567f"]}};function hm(i){let t={fk:1,pal:["#f3f5fa","#5a6b74","#80808a","#c9cfda"],out:"#15233b",dk:.55,line:"#ffe2c4",route:i,cas:"#0b1424",casA:.3},e={};for(let r in um)e[r]={...um[r],...t};e.d4=e.b1,e.d5=e.b3;let n=r=>typeof r=="string"?new me(r):Array.isArray(r)?r.map(n):r,s={};for(let[r,o]of Object.entries(e)){s[r]={};for(let[a,c]of Object.entries(o))a!=="sun"&&(s[r][a]=n(c));s[r].az=o.sun[0],s[r].el=o.sun[1]}return s}var dm=(i,t,e)=>typeof i=="number"?Mn(i,t,e):i.isColor?i.clone().lerp(t,e):Array.isArray(i)?i.map((n,s)=>dm(n,t[s],e)):i,_d=(i,t,e)=>{let n={};for(let s in i)n[s]=dm(i[s],t[s],e);return n};var fm=450;function da(i,t,e){let n=()=>[Ce("canvas",{class:"ccs-krystaly-platno","aria-hidden":"true"}),Ce("canvas",{class:"ccs-krystaly-platno","aria-hidden":"true"})],[s,r]=n();e?e.append(s,r):t.after(s,r);let o=s.getContext("2d"),a=r.getContext("2d"),c=document.createElement("canvas"),l=c.getContext("2d"),u=0,h=0,f=1,g=[],v=!1,E=!0,x=-1,d=performance.now(),I=0,P=0,w=(()=>{let ot=11;return()=>(ot=ot*16807%2147483647)/2147483647})(),X=(ot,Mt)=>{let _t=document.createElement("canvas");return _t.width=_t.height=ot,Mt(_t.getContext("2d"),ot),_t},N=X(64,(ot,Mt)=>{let _t=Mt/2,Ft=ot.createRadialGradient(_t,_t,0,_t,_t,_t);Ft.addColorStop(0,"rgba(255,255,255,1)"),Ft.addColorStop(.45,"rgba(255,255,255,.85)"),Ft.addColorStop(1,"rgba(255,255,255,0)"),ot.fillStyle=Ft,ot.fillRect(0,0,Mt,Mt)}),F=X(128,(ot,Mt)=>{let _t=Mt/2,Ft=ot.createRadialGradient(_t,_t,0,_t,_t,_t);Ft.addColorStop(0,"rgba(255,253,246,.55)"),Ft.addColorStop(.7,"rgba(255,251,240,.42)"),Ft.addColorStop(.86,"rgba(255,248,232,.5)"),Ft.addColorStop(1,"rgba(255,248,232,0)"),ot.fillStyle=Ft,ot.fillRect(0,0,Mt,Mt)}),z=X(64,(ot,Mt)=>{let _t=Mt/2;ot.translate(_t,_t),ot.strokeStyle="rgba(255,255,255,.95)",ot.lineCap="round",ot.shadowColor="rgba(255,255,255,.9)",ot.shadowBlur=3;for(let Ft=0;Ft<6;Ft++){ot.save(),ot.rotate(Ft*Math.PI/3),ot.lineWidth=2.4,ot.beginPath(),ot.moveTo(0,0),ot.lineTo(0,-_t*.82),ot.stroke(),ot.lineWidth=1.6;for(let he of[.42,.64])ot.beginPath(),ot.moveTo(0,-_t*he),ot.lineTo(_t*.2,-_t*(he+.16)),ot.moveTo(0,-_t*he),ot.lineTo(-_t*.2,-_t*(he+.16)),ot.stroke();ot.restore()}ot.fillStyle="#fff",ot.beginPath(),ot.arc(0,0,_t*.12,0,6.283),ot.fill()}),A=X(64,(ot,Mt)=>{let _t=Mt/2,Ft=ot.createRadialGradient(_t,_t,0,_t,_t,_t*.5);Ft.addColorStop(0,"rgba(255,250,235,.9)"),Ft.addColorStop(1,"rgba(255,250,235,0)"),ot.fillStyle=Ft,ot.fillRect(0,0,Mt,Mt),ot.translate(_t,_t),ot.fillStyle="rgba(255,255,255,.95)";for(let[he,O]of[[1.6,_t*.95],[_t*.95,1.6]])ot.beginPath(),ot.moveTo(-he,0),ot.lineTo(0,-O),ot.lineTo(he,0),ot.lineTo(0,O),ot.closePath(),ot.fill()}),b=[],C={x:-999,y:-999,vx:0,vy:0,t:0,on:!1},j=(ot,Mt)=>({L:ot,x:w()*u,y:Mt?w()*h:-30-w()*80,r:ot===0?.8+w()*1.2:ot===1?1.8+w()*3:6+w()*10,vx:0,vy:0,fall:(ot===0?16:ot===1?34:62)*(.75+w()*.5),sway:6+w()*20,ph:w()*6.28,phs:.5+w()*1.1,rot:w()*6.28,rs:(w()-.5)*1.4,tw:w()<(ot===1?.3:ot===2?.45:.08),twp:w()*6.28,tws:1.4+w()*1.6,x6:ot===1&&w()<.2,a:ot===0?.5+w()*.35:ot===1?.75+w()*.25:.5+w()*.3});function Y(){if(!u||!v)return;c.width=Math.round(u*f),c.height=Math.round(h*f),l.setTransform(f,0,0,f,0,0),l.fillStyle="#0b1424",l.fillRect(0,0,u,h);let ot=t.naturalWidth,Mt=t.naturalHeight,_t=Math.max(u/ot,h/Mt),Ft=getComputedStyle(t.parentElement),he=(R,_)=>{let $=parseFloat(Ft.getPropertyValue(R));return Number.isFinite($)?$:_},O=he("--ccs-uz",1),Pe=he("--ccs-ux",.5)*u,be=he("--ccs-uy",.5)*h,Rt=ot*_t*O,Lt=Mt*_t*O,ye=Pe+((u-ot*_t)/2-Pe)*O,Wt=be+((h-Mt*_t)/2-be)*O;l.drawImage(t,ye,Wt,Rt,Lt)}function st(ot,Mt){let _t=u,Ft=h;u=ot,h=Mt,f=Math.min(devicePixelRatio||1,1.5);for(let Rt of[s,r])Rt.width=Math.round(u*f),Rt.height=Math.round(h*f),Rt.getContext("2d").setTransform(f,0,0,f,0,0);if(Y(),b.length&&_t&&Ft&&Math.abs(u*h/(_t*Ft)-1)<.35)for(let Rt of b)Rt.x*=u/_t,Rt.y*=h/Ft;else{b.length=0;let Rt=Math.max(.35,u*h/(1440*900));for(let[Lt,ye]of[[300,0],[210,1],[26,2]])for(let Wt=0;Wt<Math.round(Lt*(ye===2?Math.sqrt(Rt):Rt));Wt++)b.push(j(ye,!0))}let O=34,Pe=O*Math.sqrt(3);g=[];for(let Rt=0,Lt=-O;Lt<h+O*2;Rt++,Lt+=O*1.5)for(let ye=(Rt&1?Pe/2:0)-Pe;ye<u+Pe;ye+=Pe)g.push({x:ye,y:Lt,s:O,j:w(),r:w()*1.2});let be=x;x=-1,E=!1,v&&bt(be<0?0:be)}(t.decode?t.decode():Promise.resolve()).catch(()=>{}).then(()=>{t.naturalWidth&&(v=!0,P=performance.now(),Y(),x=-1)});function ft(ot){let Mt=s.getBoundingClientRect(),_t=ot.clientX-Mt.left,Ft=ot.clientY-Mt.top,he=performance.now();if(C.on&&he>C.t){let O=Math.max(8,he-C.t)/1e3;C.vx=Mn(C.vx,(_t-C.x)/O,.5),C.vy=Mn(C.vy,(Ft-C.y)/O,.5)}C.x=_t,C.y=Ft,C.t=he,C.on=!0}i.addEventListener("pointermove",ft,{passive:!0}),i.addEventListener("pointerdown",ft,{passive:!0});function lt(ot,Mt,_t,Ft){let he=Mt.tw?Math.pow(Math.max(0,Math.sin(Ft*Mt.tws+Mt.twp)),10):0;if(ot.globalAlpha=Math.min(1,Mt.a*_t*(1+he*.6)),Mt.L===2){let O=Mt.r*2.4;ot.drawImage(F,Mt.x-O/2,Mt.y-O/2,O,O)}else if(Mt.x6){let O=Mt.r*4.2;ot.save(),ot.translate(Mt.x,Mt.y),ot.rotate(Mt.rot),ot.drawImage(z,-O/2,-O/2,O,O),ot.restore()}else{let O=Mt.r*2.6;ot.drawImage(N,Mt.x-O/2,Mt.y-O/2,O,O)}if(he>.05){let O=(Mt.L===2?26:16+Mt.r*4)*he;ot.globalAlpha=_t*he,ot.drawImage(A,Mt.x-O/2,Mt.y-O/2,O,O)}}function bt(ot){let Mt=performance.now(),_t=Math.min(.05,(Mt-d)/1e3),Ft=Mt/1e3;if(d=Mt,ot>=1||!u||!v)return E||(o.clearRect(0,0,u,h),a.clearRect(0,0,u,h),E=!0),x=ot,!1;E=!1,I=fe((Mt-P)/fm);let he=I<1?ge(0,1,I):1,O=(1-ge(.35,.85,ot))*he;Mt-C.t>120&&(C.vx*=Math.exp(-_t*8),C.vy*=Math.exp(-_t*8));let Pe=7+5*Math.sin(Ft*.11),be=Math.exp(-_t*1.6);if(O>.01)for(let Rt of b){if(C.on){let Lt=Rt.L===2?190:Rt.L===1?140:100,ye=Rt.x-C.x,Wt=Rt.y-C.y,R=ye*ye+Wt*Wt;if(R<Lt*Lt){let _=Math.sqrt(R)+.01,$=1-_/Lt,pt=$*$*(Rt.L===2?700:1100)*_t;Rt.vx+=ye/_*pt*6+C.vx*$*_t*2.2,Rt.vy+=Wt/_*pt*6+C.vy*$*_t*2.2}}Rt.vx*=be,Rt.vy*=be,Rt.ph+=_t*Rt.phs,Rt.rot+=Rt.rs*_t,Rt.x+=(Pe*(.4+Rt.L*.35)+Math.sin(Rt.ph)*Rt.sway*.6+Rt.vx)*_t,Rt.y+=(Rt.fall+Rt.vy)*_t,(Rt.y>h+40||Rt.y<-200)&&Object.assign(Rt,j(Rt.L,!1)),Rt.x>u+40?Rt.x-=u+80:Rt.x<-40&&(Rt.x+=u+80)}if(o.clearRect(0,0,u,h),a.clearRect(0,0,u,h),o.globalAlpha=he,o.drawImage(c,0,0,u,h),O>.01)for(let Rt of b)Rt.L===0&&lt(o,Rt,O,Ft);if(ot>.001){o.globalAlpha=1,o.globalCompositeOperation="destination-out",o.fillStyle="#000";let Rt=[];for(let Lt of g){let ye=.06+.78*fe(1-Lt.y/h)+Lt.j*.08,Wt=ge(ye-.1,ye+.08,ot);if(Wt<=0)continue;let R=Lt.s*1.18*Wt;o.beginPath();for(let _=0;_<6;_++){let $=Lt.r+_*Math.PI/3;o.lineTo(Lt.x+Math.cos($)*R,Lt.y+Math.sin($)*R)}o.fill(),Wt>.05&&Wt<.7&&!((Lt.x*7+Lt.y*13|0)%3)&&Rt.push([Lt.x,Lt.y,Math.sin(Wt/.7*Math.PI)])}o.globalCompositeOperation="source-over";for(let[Lt,ye,Wt]of Rt){let R=18*Wt;a.globalAlpha=Wt*.9,a.drawImage(A,Lt-R/2,ye-R/2,R,R)}}if(O>.01)for(let Rt of b)Rt.L>0&&lt(a,Rt,O,Ft);return o.globalAlpha=a.globalAlpha=1,x=ot,!0}let K=!1,Ut=0,Zt=!0,oe=null,xe=null,ce=()=>{Ut=0,!(!K||!Zt||document.hidden)&&(bt(0),I>=1&&u>0&&!i.classList.contains("ccs-krystaly")&&i.classList.add("ccs-krystaly"),Ut=requestAnimationFrame(ce))},Q=()=>{K&&Zt&&!document.hidden&&!Ut&&(Ut=requestAnimationFrame(ce))};function Ct(){let ot=t.parentElement;K=!0;let Mt=()=>{let _t=t.offsetWidth,Ft=t.offsetHeight;if(!(!K||!_t||!Ft||_t===u&&Ft===h)){for(let he of[s,r])he.style.height=Ft+"px",he.style.bottom="auto";st(_t,Ft)}};Mt(),oe=new ResizeObserver(Mt),oe.observe(t),xe=new IntersectionObserver(_t=>{Zt=_t[_t.length-1].isIntersecting,Q()}),xe.observe(ot),document.addEventListener("visibilitychange",Q),Q()}function ne(){K=!1,Ut&&cancelAnimationFrame(Ut),Ut=0,oe&&oe.disconnect(),xe&&xe.disconnect(),oe=xe=null,document.removeEventListener("visibilitychange",Q)}function zt(ot){if(!K){ot.append(s,r);return}ne();let Mt=[s,r];[s,r]=n(),ot.append(s,r),o=s.getContext("2d"),a=r.getContext("2d");for(let _t of Mt){let Ft=_t.animate?_t.animate([{opacity:1},{opacity:0}],{duration:fm,easing:"ease",fill:"forwards"}):null;Ft?Ft.finished.then(()=>_t.remove(),()=>_t.remove()):_t.remove()}}function ue(){ne(),s.remove(),r.remove(),i.classList.remove("ccs-krystaly")}return{layout:st,step:bt,samostatne:Ct,presun:zt,zastav:ue,get ready(){return v&&u>0&&I>=1}}}var Md=matchMedia("(pointer: coarse)").matches,fa=(i,t,e)=>fe((i-t)/Math.max(1e-6,e-t)),Sd=()=>matchMedia("(max-width: 719px)").matches;async function pm(i,t=null,e=null){let n=p=>p?p.textContent.trim():"",s=i.querySelector('.ccs-mapa-data [data-popisek="cil"]'),r=s&&s.closest(".ccs-mapa-data"),o=i.querySelector(".ccs-prehled"),a=i.querySelector(".ccs-uvod"),c=a&&a.querySelector(".ccs-uvod-foto img"),l=a?[...a.querySelectorAll(".ccs-uvod-box, .ccs-vyrazime")]:[],u=i.querySelector(".ccs-menu"),h=i.querySelector(".ccs")||i;if(!r||!o)throw new Error("mapa: v content.html chyb\xED data mapy");let f=md(r),g=f.ov,v=n(s),E=n(r.querySelector('[data-popisek="ubytovani"]')),x=getComputedStyle(i).getPropertyValue("--acc").trim()||"#ffcf8a",d=[...i.querySelectorAll("section.ccs-region[data-region]")],I=[];for(let p of d){let M=p.querySelector(":scope > .ccs-mapa-data"),L=p.querySelector(".ccs-karta-region");if(!M||!L)continue;let k=md(M),rt=p.dataset.region,ct=[...p.querySelectorAll("section.ccs-cesta[data-cesta]")].filter(vt=>k.cesty[vt.dataset.cesta]).map(vt=>{let de=[...vt.querySelectorAll("li.ccs-karta-misto[data-misto]")].filter(De=>k.cesty[vt.dataset.cesta].stops[De.dataset.misto]);return{id:vt.dataset.cesta,typ:vt.dataset.typ,sec:vt,karta:vt.querySelector(".ccs-karta-cesta"),mista:de,zastavky:de.map(De=>({id:De.dataset.misto,cislo:n(De.querySelector(".ccs-no")),nazev:n(De.querySelector(".ccs-h")),co:n(De.querySelector(".ccs-co"))}))}}).filter(vt=>vt.karta&&vt.mista.length);ct.length&&I.push({id:rt,idx:I.length,sec:p,regEl:M,RS:k,CESTY:ct,karta:L,kamdal:p.querySelector(".ccs-kamdal"),KARTY:[L,...ct.flatMap(vt=>[vt.karta,...vt.mista])],n:Math.max(1,f.regiony.findIndex(vt=>vt.id===rt)+1),chyba:0})}if(!I.length)throw new Error("mapa: v content.html nejsou regiony s daty mapy");let P=null,w=null,X=Promise.all([dd(f.vysky,g.w,g.h),fd(f.maska)]).then(([p,M])=>{P=p,w=M}),N=(p,M)=>[g.bounds[0]+p*g.res_m,g.bounds[3]-M*g.res_m];function F(p,M){let L=(p-g.bounds[0])/g.res_m,k=(g.bounds[3]-M)/g.res_m,rt=Math.floor(L),ct=Math.floor(k),vt=L-rt,de=k-ct,De=(Sn,Ve)=>P[fe(Ve,0,g.h-1)*g.w+fe(Sn,0,g.w-1)];return De(rt,ct)*(1-vt)*(1-de)+De(rt+1,ct)*vt*(1-de)+De(rt,ct+1)*(1-vt)*de+De(rt+1,ct+1)*vt*de}let z=92;function A(p,M){for(let L=0;L<M.h;L++)for(let k=0;k<M.w;k++){k===z&&L>=z&&L<M.h-z&&(k=Math.max(z,M.w-z));let rt=Math.min(k,M.w-1-k,L,M.h-1-L);if(rt>=z)continue;let ct=ge(3,z,rt),vt=L*M.w+k;p[vt]=F(M.bounds[0]+k*M.res_m,M.bounds[3]-L*M.res_m)*(1-ct)+p[vt]*ct}}let b=new Map;function C(p){let M=b.get(p.id);if(!M){let L=p.RS.tile;M=Promise.all([dd(p.RS.vysky,L.w,L.h),fd(p.RS.maska),X]).then(([k,rt])=>(A(k,L),{HT:k,mT:rt})),b.set(p.id,M),M.catch(()=>{b.get(p.id)===M&&b.delete(p.id)})}return M}let j=(p,M)=>({H:M,w:p.w,h:p.h,res:p.res_m,EX:Ms,ulohy:[{typ:"povrch",kS:1,soft:!0},...[_t,4].map(L=>({typ:"mriz",step:L,x0:(p.bounds[0]-p.bounds[2])/2e3,z0:(p.bounds[1]-p.bounds[3])/2e3}))]}),Y=p=>C(p).then(M=>M.rel?M:(M.ceka=M.ceka||pd(j(p.RS.tile,M.HT)).then(L=>{M.rel=L,M.ceka=null},L=>{throw M.ceka=null,L})).then(()=>M));function st(p){for(let M of I){let L=b.get(M.id);L&&Math.abs(M.idx-p)>1&&(b.delete(M.id),L.then(k=>k.mT.close(),()=>{}))}}let ft=p=>typeof requestIdleCallback=="function"?requestIdleCallback(p,{timeout:3e3}):setTimeout(p,300),lt=p=>ft(()=>{if(!bl()){setTimeout(()=>lt(p),400);return}for(let M of[p+1,p-1])I[M]&&!b.has(I[M].id)&&C(I[M]).catch(()=>{})}),bt=parseFloat(getComputedStyle(i).getPropertyValue("--cc-header-h"))||0,K=Sd(),Ut=0,Zt=()=>K?bt+Ut+.25*(innerHeight-bt-Ut):bt+.55*(innerHeight-bt),oe=p=>{let M=0;for(let L=1;L<I.length&&I[L].sec.getBoundingClientRect().top<=p;L++)M=L;return M},xe=Ce("canvas",{class:"ccs-mapa-platno"}),ce=!0;xe.addEventListener("webglcontextlost",p=>p.preventDefault()),xe.addEventListener("webglcontextrestored",()=>{Q.shadowMap.needsUpdate=!0,ce=!0});let Q=new Nc({canvas:xe,antialias:!0,alpha:!0,powerPreference:"high-performance"});Q.setClearColor(0,0),Q.outputColorSpace=Zn,Q.toneMapping=$h,Q.toneMappingExposure=1,Q.shadowMap.enabled=!0,Q.shadowMap.type=Qc,Q.shadowMap.autoUpdate=!1;let Ct="";try{let p=Q.getContext(),M=p.getExtension("WEBGL_debug_renderer_info");M&&(Ct=String(p.getParameter(M.UNMASKED_RENDERER_WEBGL)))}catch{}let ne=Md||/Intel|Iris|UHD|Mali|Adreno|PowerVR|Apple|SwiftShader|llvmpipe/i.test(Ct),zt=!1,ue=16,ot=()=>Math.min(ue,zt?1e3:50),Mt=zt?.35:Math.min(devicePixelRatio,ne?1.25:1.5);Q.setPixelRatio(Mt);let _t=Md?3:2;await Js();let Ft=oe(Zt()),he=await Y(I[Ft]),O=Ce("div",{class:"ccs-svet"}),Pe=Ce("div",{class:"ccs-mapa"}),be=Ce("div",{class:"ccs-mapa-nebe"}),Rt=Ce("div",{class:"ccs-mapa-zare"}),Lt=Ce("canvas",{class:"ccs-mapa-snimek",width:1,height:1}),ye=Ce("div",{class:"ccs-mapa-znacky"}),Wt=Ce("div",{class:"ccs-mapa-vrstva","aria-hidden":"true"},be,Rt,xe,Lt,ye);Pe.append(Wt);let R=e;R&&(K||!c)&&(R.zastav(),R=null);let _=c&&!K&&!R?da(i,c,Wt):null,$=r.querySelector(".ccs-mapa-zdroje");$&&Pe.append($);let pt=r.querySelector(".ccs-swipe"),tt=1440,Z=900,Xt=28,Nt=null,Dt=32,ze=p=>Math.round(fe(p*.45,560,680)),Pt=1760,ee=p=>Math.round(Math.max(32,(p-Pt)/2)),[pe,ve]=await pd({H:P,w:g.w,h:g.h,res:g.res_m,EX:Ms,ulohy:[{typ:"povrch",kS:1.7},{typ:"mriz",step:ne?4:3,x0:(g.bounds[0]-g.bounds[2])/2e3,z0:(g.bounds[1]-g.bounds[3])/2e3}]}),te=gd(pe,g.w,g.h),Be=hl(ve),Ae=(g.bounds[0]+g.bounds[2])/2,an=(g.bounds[1]+g.bounds[3])/2,H=new me(x),Ht=new Wc(.045,12,8),ut=new Zs(.085,.07,.06),xt=new Zs(.088,.022,.064),Yt=new Gc(.004,.004,.055,6),Gt={};for(let p in vd)Gt[p]=am(vd[p],x);let we=hm(x),un=new Set([te.col,te.nrm,Be,...Object.values(Gt),Ht,ut,xt,Yt]),Ie=p=>"ccs-m-"+p,se=new V,ie={on:!1,t0:0,dur:1.1,v0:null,v1:null,k:0,k0:0,zpet:0,snap:0,busy:!1,inside:!1,ceka:!1,el:0},ke=null,Fn=null,Di=!1,bn=0,Ui=0,Ni=!1,ci=!0,dn=-1,xn=!1,ts=!1,Qs=!1,pa=(p,M)=>la(Eo(p,M));function*Eo(p,M){let{RS:L,regEl:k,CESTY:rt}=p,ct=L.tile,vt=M.HT,de=M.mT,De=m=>n(k.querySelector(`[data-mesto="${m}"]`)),Sn=[],Ve=(...m)=>{for(let y of m)ye.append(y),Sn.push(y)},sn=(ct.bounds[0]+ct.bounds[2])/2,Ti=(ct.bounds[1]+ct.bounds[3])/2,pn=(m,y)=>[ct.bounds[0]+m*ct.res_m,ct.bounds[3]-y*ct.res_m],wn=(m,y)=>[(m-sn)/1e3,(Ti-y)/1e3],xi=(m,y)=>vt[fe(Math.round(y),0,ct.h-1)*ct.w+fe(Math.round(m),0,ct.w-1)],mn=(m,y,S=0)=>{let[D,U]=pn(m,y),[q,at]=wn(D,U);return new V(q,xi(m,y)/1e3*Ms+S,at)},ei=(m,y,S=0)=>{let[D,U]=N(m,y),[q,at]=wn(D,U);return new V(q,F(D,U)/1e3*Ms+S,at)},tn=new ea;tn.fog=new Oc("#26395e",10,30);let Tl=M.rel||la(aa(j(ct,vt)));M.rel=null;let Om=gd(Tl[0],ct.w,ct.h),Oi=xd(Om,de,0),Cs=xd(te,w,1),Al=[Oi,Cs];{let m=I[0].RS.tile.bounds;for(let y of Al)y.userData.u.uOrg.value.set((sn-(m[0]+m[2])/2)/1e3,((m[1]+m[3])/2-Ti)/1e3)}Oi.polygonOffset=!0,Oi.polygonOffsetFactor=-2,Oi.polygonOffsetUnits=-2;let wa=new _n(hl(Tl[1]),Oi);wa.receiveShadow=!0,tn.add(wa);let Io=new _n(hl(Tl[2]),new vs({side:Jn,colorWrite:!1,depthWrite:!1}));Io.material.shadowSide=zi,Io.position.y=-.02,Io.castShadow=!0,tn.add(Io);let Lo=new _n(Be,Cs);Lo.position.set((Ae-sn)/1e3,0,(Ti-an)/1e3),Lo.renderOrder=-1,tn.add(Lo);let Hd=(()=>{let[m,y]=wn(ct.bounds[0],ct.bounds[3]),[S,D]=wn(ct.bounds[2],ct.bounds[1]),U=1.2;return new Ye(m+U,y+U,S-U,D-U)})(),Fm=new Ye(1e9,1e9,-1e9,-1e9);Cs.userData.u.uHole.value.copy(Hd);let Ta=new Zc,ui=new $c;tn.add(Ta,ui,ui.target),ui.castShadow=!0;{let m=zt?512:ne?2048:4096;ui.shadow.mapSize.set(m,m)}ui.shadow.bias=-4e-4,ui.shadow.radius=2;let Je=new oi(32,1,.05,5e3);Q.shadowMap.needsUpdate=!0;let Gd=(m,y)=>{let S=_t,D=Math.floor(fe(m,0,ct.w-1.001)/S),U=Math.floor(fe(y,0,ct.h-1.001)/S),q=Se=>Math.min(Se*S,ct.w-1),at=Se=>Math.min(Se*S,ct.h-1),yt=(Se,Fe)=>vt[at(Fe)*ct.w+q(Se)],dt=fe((m-q(D))/Math.max(1e-6,q(D+1)-q(D))),At=fe((y-at(U))/Math.max(1e-6,at(U+1)-at(U))),Qt=yt(D,U),mt=yt(D+1,U),Tt=yt(D,U+1),Vt=yt(D+1,U+1);return dt+At<=1?Qt+dt*(mt-Qt)+At*(Tt-Qt):Vt+(1-dt)*(Tt-Vt)+(1-At)*(mt-Vt)},Aa=(m,y)=>{let S=m.map(([at,yt])=>Gd(at,yt)),D=S.length,U=3,q=S.map((at,yt)=>{let dt=-1e9;for(let At=Math.max(0,yt-U);At<=Math.min(D-1,yt+U);At++)dt=Math.max(dt,S[At]);return dt});return m.map(([at,yt],dt)=>{let At=0,Qt=0;for(let Tt=Math.max(0,dt-U);Tt<=Math.min(D-1,dt+U);Tt++)At+=q[Tt],Qt++;let mt=mn(at,yt);return mt.y=Math.max(At/Qt,S[dt])/1e3*Ms+y,mt})},Rl=[],Ai=(m,y)=>{let S=new Sr;S.setPositions(y);let D=new _s({worldUnits:!1,transparent:!0,depthWrite:!1,...m}),U=new ra(S,D);return U.computeLineDistances(),U.frustumCulled=!1,tn.add(U),Rl.push(D),U},Bm=(m,y)=>m>ct.bounds[0]&&m<ct.bounds[2]&&y>ct.bounds[1]&&y<ct.bounds[3];function km(m,y){if(Bm(m,y)){let S=(m-ct.bounds[0])/ct.res_m,D=(ct.bounds[3]-y)/ct.res_m,U=0;for(let[q,at]of[[0,0],[2,0],[-2,0],[0,2],[0,-2]])U=Math.max(U,xi(S+q,D+at));return Math.max(U,F(m,y))}return F(m,y)}let Wd=(L.silnice||[]).map((m,y)=>{let S=[];for(let yt=0;yt<m.ov.length-1;yt++){let[dt,At]=m.ov[yt],[Qt,mt]=m.ov[yt+1],Tt=Math.max(1,Math.ceil(Math.hypot(Qt-dt,mt-At)*1.5));for(let Vt=0;Vt<Tt;Vt++)S.push([dt+(Qt-dt)*Vt/Tt,At+(mt-At)*Vt/Tt])}S.push(m.ov.at(-1));let D=S.map(([yt,dt])=>{let[At,Qt]=N(yt,dt),[mt,Tt]=wn(At,Qt);return new V(mt,km(At,Qt)/1e3*Ms+.09,Tt)}),U=D.flatMap(yt=>[yt.x,yt.y,yt.z]),q=Ai({color:"#0b1424",linewidth:4.2,opacity:0},U);q.renderOrder=1;let at=Ai({color:"#f1f4f9",linewidth:1.9,opacity:0},U);return at.renderOrder=2,{src:m,stitek:m.stitek?n(k.querySelector(`[data-silnice="${y}"]`)):"",W:D,cs:q,ln:at}}),zm=m=>{let y=new Sr;y.setPositions(m);let S=q=>{let at=new _s({worldUnits:!1,transparent:!0,depthWrite:!1,depthTest:!1,linewidth:ha.lw,color:ha.col});at.onBeforeCompile=dt=>{dt.uniforms.uShift={value:q},dt.vertexShader=dt.vertexShader.replace("uniform float linewidth;",`uniform float linewidth;
uniform float uShift;`).replace("// sign flip",`vec2 shiftV = offset * uShift;
// sign flip`).replace("offset /= resolution.y;",`offset /= resolution.y;
offset += shiftV / resolution.y;`)},at.customProgramCacheKey=()=>"railshift";let yt=new ra(y,at);return yt.computeLineDistances(),yt.frustumCulled=!1,yt.renderOrder=6,tn.add(yt),Rl.push(at),yt},D=S(-ha.off),U=S(ha.off);return{get visible(){return D.visible},set visible(q){D.visible=U.visible=q},geometry:y,mats:[D.material,U.material]}},Cl=[];function Vm(m,y){let S=y.at(-1),D=Math.max(2,Math.floor(S/fl.sp)+1),U={path:m,cum:y,len:S},q=[];for(let At=0;At<D;At++){let Qt=dl(U,Math.min(1,At*fl.sp/S));q.push(Qt.x,Qt.y,Qt.z)}let at=new zn;at.setAttribute("position",new En(q,3));let yt=new mi({uniforms:{uSize:{value:fl.size},uDpr:{value:1},uColor:{value:new me("#6ccbff")},uOp:{value:1}},vertexShader:cm,fragmentShader:lm,transparent:!0,depthTest:!1,depthWrite:!1}),dt=new Vc(at,yt);return dt.frustumCulled=!1,dt.renderOrder=6.5,dt.visible=!1,tn.add(dt),Cl.push(yt),{mat:yt,reveal(At){at.setDrawRange(0,Math.round(D*At)),dt.visible=At>0}}}let Hm=[195,39,17.5];function Gm(m){let y=m.length,S=1/ct.res_m,D=70*S,U=40,q=50,at=150*S,yt=8,dt=new Map,At=new Uint8Array(y),Qt=(mt,Tt)=>Math.floor(mt/D)+","+Math.floor(Tt/D);for(let mt=0;mt<y;mt++){if(mt>=U){let Xe=Qt(...m[mt-U]);dt.has(Xe)||dt.set(Xe,[]),dt.get(Xe).push(mt-U)}let[Tt,Vt]=m[mt],Se=Math.floor(Tt/D),Fe=Math.floor(Vt/D);t:for(let Xe=-1;Xe<=1;Xe++)for(let Rn=-1;Rn<=1;Rn++)for(let le of dt.get(Se+Xe+","+(Fe+Rn))||[])if(Math.hypot(m[le][0]-Tt,m[le][1]-Vt)<D){At[mt]=1;break t}}for(let mt=0;mt<y;){if(!At[mt]){mt++;continue}let Tt=mt;for(;Tt<y&&At[Tt];)Tt++;Tt-mt<q&&At.fill(0,mt,Tt),mt=Tt}return At.includes(1)?m.map(([mt,Tt],Vt)=>{let Se=0;for(let Ee=Vt-yt;Ee<=Vt+yt;Ee++)Se+=Ee>=0&&Ee<y?At[Ee]:0;if(Se/=2*yt+1,!Se)return[mt,Tt];let Fe=m[Math.max(0,Vt-3)],Xe=m[Math.min(y-1,Vt+3)],Rn=Xe[0]-Fe[0],le=Xe[1]-Fe[1],hn=Math.hypot(Rn,le)||1;return[mt-le/hn*at*Se,Tt+Rn/hn*at*Se]}):m}function Wm(m){let y={...L,...L.cesty[m.id]},S=y.cara!==!1,D=S?Gm(bo(y.trasa,1.6,20/ct.res_m)):bo(y.trasa,1.6,20/ct.res_m),U=Aa(D,.028),q={};for(let[J,ht]of Object.entries(y.odbocky||{})){let B=0;for(let Et=0;Et<ht.length*.5;Et++)Tr(ht[Et],y.trasa)[1]<2&&(B=Et);let gt=bo([Tr(ht[B],y.trasa)[0],...ht.slice(B+1)],.8,20/ct.res_m);gt[0]=Tr(gt[0],D)[0],q[J]=gt}let at=U.flatMap(J=>[J.x,J.y,J.z]),yt=Ai({color:x,linewidth:2.6,dashed:!0,dashSize:.22,gapSize:.16,opacity:.8},at);yt.renderOrder=3;let dt=Ai({color:"#1d140c",linewidth:9,opacity:.55},at);dt.renderOrder=4;let At=Ai({color:x,linewidth:4.6},at);At.renderOrder=5;let Qt=(J,ht,B=0)=>{let gt=B,Et=1e9;for(let kt=B;kt<D.length;kt++){let St=Math.hypot(D[kt][0]-J,D[kt][1]-ht);St<Et&&(Et=St,gt=kt)}return gt},mt=m.zastavky.map(J=>J.id),Tt=y.pristup||{},Vt=mt.map(J=>!S&&Tt[J]&&Tt[J].typ==="lanovka"?mn(...Tt[J].px.at(-1).slice(0,2),.03):mn(...y.stops[J],.03)),Se=0,Fe=mt.map(J=>{let ht=q[J]?q[J][0]:Tt[J]?Tt[J].px[0]:y.stops[J];return Se=Qt(ht[0],ht[1],Se),Se});Fe[Fe.length-1]=D.length-1;let Xe=y.pohledy||{},Rn=mt.map((J,ht)=>{if(!Tt[J])return Vt[ht].clone();let[B,gt]=Tt[J].px[0],[Et,kt]=Tt[J].px.at(-1);return mn(B,gt).lerp(mn(Et,kt),.5)}),le=(y.nocleh||[]).map((J,ht)=>({...J,nazev:n(k.querySelector(`[data-nocleh="${m.id}"][data-i="${ht}"]`))})),hn=le.map(J=>mn(...J.px,.03)),Ee=Object.keys(q).map(J=>{let ht=mt.indexOf(J);if(ht<0)return null;let B=q[J],gt=Aa(B,.028),Et=gt.flatMap(Ne=>[Ne.x,Ne.y,Ne.z]),kt=Ai({color:x,linewidth:2.6,dashed:!0,dashSize:.22,gapSize:.16,opacity:.8},Et);kt.renderOrder=3;let St=Ai({color:"#1d140c",linewidth:9,opacity:.55},Et);St.renderOrder=4;let Jt=Ai({color:x,linewidth:4.6},Et);return Jt.renderOrder=5,{si:ht,T:ht+3,W:gt,P:B,gh:kt,cs:St,rt:Jt}}).filter(Boolean);if(y.paprsky){let J=[];mt.forEach((ht,B)=>{let gt=y.paprsky[ht];if(!gt||gt.length<2)return;let Et=bo(gt,2,20/ct.res_m),kt=0;for(let Qe=0;Qe<Et.length;Qe++)J.some(di=>Tr(Et[Qe],di)[1]<1.2)&&(kt=Qe);kt=Math.min(kt,Et.length-2),J.push(Et);let St=Aa(Et,.028),Jt=St.flatMap(Qe=>[Qe.x,Qe.y,Qe.z]),Ne=Ai({color:x,linewidth:2.6,dashed:!0,dashSize:.22,gapSize:.16,opacity:.8},St.slice(kt).flatMap(Qe=>[Qe.x,Qe.y,Qe.z]));Ne.renderOrder=3;let je=Ai({color:"#1d140c",linewidth:9,opacity:.55},Jt);je.renderOrder=4;let He=Ai({color:x,linewidth:4.6},Jt);He.renderOrder=5,Ee.push({si:B,T:B+3,W:St,P:Et,gh:Ne,cs:je,rt:He,ray:!0})})}let Ue=(S?[D]:[]).concat(Ee.map(J=>J.P)),Nn=(J,ht)=>{let B=null,gt=ht;for(let Et of Ue){let[kt,St]=Tr(J,Et);St<gt&&(gt=St,B=kt)}return B},Cn=mt.map((J,ht)=>{let B=null;if(!S)return Vt[ht];if(Tt[J]){let Et=Tt[J].px[0];B=Nn(Et,4)||[Et[0],Et[1]]}else q[J]||(B=Nn(y.stops[J],1e9));if(!B)return Vt[ht];let gt=mn(B[0],B[1],.03);return gt.distanceTo(Vt[ht])>.12?gt:Vt[ht]}),qn=mt.map((J,ht)=>{let B=Tt[J]&&Tt[J].typ==="lanovka"?mn(...Tt[J].px.at(-1).slice(0,2),.03):Vt[ht];return Cn[ht].distanceTo(B)>.3?B:null}),hi=[],vn=[];{let J=new vs({color:H,toneMapped:!1,fog:!1,depthTest:!1,transparent:!0}),ht=new vs({color:"#13213a",toneMapped:!1,fog:!1,depthTest:!1,transparent:!0});mt.forEach((B,gt)=>{if(!Tt[B]||Tt[B].typ!=="lanovka")return;let Et=Tt[B].px.map(([St,Jt,Ne])=>{let je=mn(St,Jt);return je.y=Ne/1e3*Ms+.02,je});{let St=null,Jt=4;for(let Ne of(S||y.hvezda?[D]:[]).concat(Ee.map(je=>je.P))){let[je,He]=Tr(Tt[B].px[0],Ne);He<Jt&&(Jt=He,St=je)}St&&(Et[0]=mn(St[0],St[1]),Et[0].y=Gd(St[0],St[1])/1e3*Ms+.028)}let kt=[];{let St=0;for(let Jt of Tt[B].mezera||[])kt.push(Et.slice(St,Jt+1)),St=Jt+1;kt.push(Et.slice(St))}kt.forEach((St,Jt)=>{let Ne=[];for(let fn=0;fn<St.length-1;fn++){let Ns=St[fn],or=St[fn+1],zr=Math.ceil(Ns.distanceTo(or)/.07);for(let Fo=0;Fo<zr;Fo++)Ne.push(Ns.clone().lerp(or,Fo/zr))}Ne.push(St.at(-1));let je=new en,He=Ai({color:x,linewidth:3,dashed:!0,dashSize:.045,gapSize:.04,depthTest:!1},Ne.flatMap(fn=>[fn.x,fn.y,fn.z]));He.renderOrder=4.5,He.geometry.instanceCount=0;let Qe=new zc(Ht,J,St.length);St.forEach((fn,Ns)=>Qe.setMatrixAt(Ns,je.makeTranslation(fn.x,fn.y,fn.z))),Qe.visible=!1,Qe.renderOrder=6,tn.add(Qe);let di=yd(Ne),rs=[0,1].map(()=>{let fn=new Gs,Ns=new _n(ut,J),or=new _n(xt,ht),zr=new _n(Yt,J);return Ns.position.y=or.position.y=-.075,or.position.y+=.008,zr.position.y=-.0275,[Ns,or,zr].forEach((Fo,Fg)=>{Fo.renderOrder=7+Fg}),fn.add(Ns,or,zr),fn.visible=!1,tn.add(fn),fn});hi.push({si:gt,T:gt+3,path:Ne,cum:di,len:di.at(-1),line:He,sts:Qe,cabins:rs,dil:Jt,dilu:kt.length})})})}for(let[J,ht]of Object.entries(y.aktivity||{})){let B=mt.indexOf(J);if(B<0)continue;let gt=Aa(bo(ht.px,3,15/ct.res_m),.022),Et=yd(gt),kt=zm(gt.flatMap(He=>[He.x,He.y,He.z]));kt.geometry.instanceCount=0;let St=Vm(gt,Et),Jt=ht.typ==="skialp"?3:2,Ne={skialp:20,pesky:26,bezky:15}[ht.typ]||9,je=Array.from({length:Jt},()=>{let He=new Bc(new na({map:Gt[ht.typ],depthTest:!1,sizeAttenuation:!1,transparent:!0,toneMapped:!1,fog:!1}));return He.visible=!1,He.renderOrder=9,tn.add(He),He});vn.push({si:B,T:B+3,mezi:!!(Tt[J]&&Tt[J].mezera),typ:ht.typ,path:gt,cum:Et,len:Et.at(-1),line:kt,dots:St,sprites:je,period:Ne})}mt.forEach((J,ht)=>{let B=hi.filter(St=>St.si===ht);if(B.length<2)return;let gt=[B[0],...vn.filter(St=>St.si===ht&&St.mezi),...B.slice(1)],Et=gt.reduce((St,Jt)=>St+Jt.len,0),kt=0;for(let St of gt)St.cas=[kt/Et,(kt+St.len)/Et],kt+=St.len});let it=[...new Set([At,dt,yt,...Ee.flatMap(J=>[J.rt,J.cs,J.gh]),...hi.flatMap(J=>[J.line,J.sts,...J.cabins.flatMap(ht=>ht.children)]),...vn.flatMap(J=>J.sprites)].map(J=>J.material).concat(vn.flatMap(J=>[...J.line.mats,J.dots.mat])))],wt=mt.map((J,ht)=>{let B=ht===0?.3:0,gt=hi.some(je=>je.si===ht)||vn.some(je=>je.si===ht),Et=Ee.some(je=>je.si===ht&&!je.ray),kt=Ee.some(je=>je.si===ht),St=gt?.72:.97,Jt=S?Et?B+(St-B)*.55:St:Math.max(B,.38),Ne=gt?S||kt?.72:Jt:.97;return{f0:B,E:Ne,r0:Jt,j:S&&Et?Jt:Ne}});return{id:m.id,ce:m,SC:y,CARA:S,RP:D,RW:U,route:At,casing:dt,ghost:yt,STOPS:mt,PR:Tt,stopWorld:Vt,mkWorld:Cn,goalWorld:qn,stopIdx:Fe,VIEW:Xe,stopTarget:Rn,NOCLEH:le,bedWorld:hn,SPUR:Ee,CAB:hi,AKT:vn,RMATS:it,OKNA:wt,N:2+mt.length}}function Pl(m){for(let y of[m.route,m.casing,m.ghost,...m.SPUR.flatMap(S=>[S.rt,S.cs,S.gh]),...m.CAB.flatMap(S=>[S.line,S.sts,...S.cabins]),...m.AKT.flatMap(S=>[S.line,...S.sprites])])y.visible=!1;m.AKT.forEach(y=>y.dots.reveal(0))}yield;let es=[];for(let m of rt)es.push(Wm(m)),yield;let ns,Xm,Ps,Ir,qm,Il,Ra,Ca,Ll,Ym,Km,Xd,qd,Dl,Zm,Yd,Kd,Ul,Nl,Zd,Do,$d,Jd;function Ol(m){ns=m,{SC:Xm,N:Ps,CARA:Ir,RP:qm,RW:Il,route:Ra,casing:Ca,ghost:Ll,STOPS:Ym,stopWorld:Km,mkWorld:Xd,goalWorld:qd,stopIdx:Dl,NOCLEH:Zm,bedWorld:Yd,SPUR:Kd,CAB:Ul,AKT:Nl,RMATS:Zd,OKNA:Do,MK:$d,BEDS:Jd}=m,m.KV&&(yn=m.KV,Yi=m.SEG)}let $m=m=>({road:[m.route,3.4],cas:[m.cas,6,m.casA],ahead:[m.route,2.4,.8,.22,.16],cab:["#ffffff",3,1,.05,.035],cabM:"#ffffff",akt:"#6ccbff"}),Fl=.8,Bl=.55,Pa=(m,[y,S,D,U,q])=>{m.color.set(y),m.linewidth=S,D!==void 0&&(m.opacity=D);let at=U!==void 0;m.dashed!==at&&(m.dashed=at,m.needsUpdate=!0),at&&(m.dashSize=U,m.gapSize=q)};function Jm(m){let y=$m(m);for(let S of es){for(let[D,U,q]of[[S.route,S.casing,S.ghost],...S.SPUR.map(at=>[at.rt,at.cs,at.gh])])Pa(D.material,y.road),Pa(U.material,y.cas),Pa(q.material,y.ahead);S.CAB.forEach(D=>{Pa(D.line.material,y.cab),D.sts.material.color.set(y.cabM),D.cabins.forEach(U=>U.children.forEach((q,at)=>{at!==1&&q.material.color.set(y.cabM)}))}),S.AKT.forEach(D=>D.dots.mat.uniforms.uColor.value.set(y.akt))}Fl=y.ahead[2],Bl=y.cas[2],ce=!0}function jm(m,y=Zd){for(let S of y){let D=S.uniforms&&S.uniforms.uOp,U=D?D.value:S.opacity,q=S.userData,at=q.fw!==void 0&&U===q.fw?q.fb:U,yt=at*m;q.fb=at,q.fw=yt,D?D.value=yt:S.opacity=yt}}let yi={ro:null,t0:0,base:null},jd=m=>m.uniforms&&m.uniforms.uOp?m.uniforms.uOp.value:m.opacity,Qd=(m,y)=>{m.uniforms&&m.uniforms.uOp?m.uniforms.uOp.value=y:m.opacity=y};function Qm(m,y){yi.ro&&kl(!0),yi.ro=m,yi.t0=y,yi.base=m.RMATS.map(S=>{let D=S.userData;return D.fw!==void 0&&jd(S)===D.fw?D.fb:jd(S)})}function kl(m){let y=yi.ro;y&&(y.RMATS.forEach((S,D)=>{Qd(S,yi.base[D]),S.userData.fw=void 0}),m&&Pl(y),yi.ro=null)}function tg(m){if(!yi.ro)return!1;let y=fe((m-yi.t0)/380);return yi.ro.RMATS.forEach((S,D)=>Qd(S,yi.base[D]*(1-y))),y>=1&&kl(!0),!0}let tf=m=>_d(we.d3,we["d"+p.n],ge(.15,.85,m)),Lr=null,ef=!1,nf=-1,Uo=null,zl=0,Ia=!1;function eg(m){Ta.color.copy(m.sky),Ta.groundColor.copy(m.gnd),Ta.intensity=m.hi,ui.color.copy(m.sc),ui.intensity=m.si,tn.fog.color.copy(m.fog);for(let y of Al){let S=y.userData.u;S.uSnow.value.copy(m.pal[0]),S.uForest.value.copy(m.pal[1]),S.uRock.value.copy(m.pal[2]),S.uValley.value.copy(m.pal[3]),S.uOutside.value.copy(m.out),S.uDimK.value=m.dk,S.uFk.value=m.fk,S.uLine.value.copy(m.line)}for(let y of es)y.route.material.color.copy(m.route),y.ghost.material.color.copy(m.route),y.casing.material.color.copy(m.cas),y.casing.material.opacity=m.casA,y.SPUR.forEach(S=>{S.rt.material.color.copy(m.route),S.gh.material.color.copy(m.route),S.cs.material.color.copy(m.cas),S.cs.material.opacity=m.casA}),y.CAB.forEach(S=>S.line.material.color.copy(m.route));Jm(m),be.style.background=`linear-gradient(#${m.bg[0].getHexString()},#${m.bg[1].getHexString()} 48%,#${m.bg[2].getHexString()})`}es.forEach(m=>{let y=m.ce.zastavky;m.MK=m.STOPS.map((S,D)=>{let U=Ce("div",{class:Ie("mk")+" next","data-ccs-misto":S},y[D].cislo),q=Ce("div",{class:Ie("ml")},Ce("b",{},y[D].nazev),y[D].co?Ce("i",{},y[D].co):null),at=m.goalWorld[D]?Ce("div",{class:Ie("mg"),title:v,html:oa("pin",15,x,2.2)}):null;at&&(at.style.opacity=0,Ve(at));let yt=Ce("div",{class:Ie("mll")});return U.style.opacity=q.style.opacity=yt.style.opacity=0,Ve(yt,U,q),{a:U,b:q,g:at,l:yt}}),m.BEDS=m.NOCLEH.map(S=>{let D=Ce("div",{class:Ie("bed")+(m.SC.hvezda?" base":""),html:`<span>${oa("bed",m.SC.hvezda?20:15,x,2)}</span>`},Ce("em",{},Ce("i",{},E),S.nazev?Ce("b",{},S.nazev):null)),U=Ce("div",{class:Ie("bdp")});return D.style.opacity=U.style.opacity=0,Ve(U,D),{el:D,pin:U}}),Pl(m)});let Vl=es.map(m=>{let y=p.karta.querySelector(`a.ccs-dlazdice[data-cesta="${m.id}"]`);if(!y)return null;let S=Ce("a",{class:Ie("bod"),href:y.getAttribute("href"),tabindex:"-1","aria-hidden":"true",draggable:"false"},Ce("span",{class:Ie("bod-i")}),Ce("span",{class:Ie("bod-t")},Ce("i",{},n(y.querySelector(".ccs-dl-k"))),Ce("b",{},n(y.querySelector(".ccs-dl-nm"))))),D=y.querySelector(".ccs-dl-ic svg");D&&S.firstChild.append(D.cloneNode(!0));let U=Ce("div",{class:Ie("mll")}),q=Ce("div",{class:Ie("bdp")});return S.style.opacity=U.style.opacity=q.style.opacity=0,Ve(U,q,S),{el:S,l:U,pin:q,w:m.CARA?m.mkWorld[0]:m.SC.hvezda?mn(...m.SC.hvezda,.03):null}}).filter(Boolean),Hl=L.mesta.map((m,y)=>{let S=Ce("div",{class:Ie("ct")+(m.smer?" big":""),html:"<i></i>"},De(y));return S.style.opacity=0,Ve(S),{m,el:S,vo:ei(...m.ov,.2),vt:m.tile?mn(...m.tile,.02):null}}),La=L.mesta.map((m,y)=>[m,y]).filter(([m])=>m.smer).map(([m,y])=>{let S=Ce("div",{class:Ie("dir"),html:oa("arr",12,"currentColor",2)},De(y));return S.style.opacity=0,Ve(S),{el:S,svg:S.querySelector("svg"),v:ei(...m.ov,0),w:0,h:0}}),Dr=Wd.find(m=>m.stitek),Bn=Dr?{el:Ce("div",{class:Ie("shd")},Dr.stitek),v:Dr.W.reduce((m,y)=>{let S=Ti-y.z*1e3;return Math.abs(S-Dr.src.stitek_y)<Math.abs(m[1]-Dr.src.stitek_y)?[y,S]:m},[Dr.W[0],0])[0]}:null;Bn&&(Bn.el.style.opacity=0,Ve(Bn.el));let Is=f.regiony.map(m=>{let y=i.querySelector(`.ccs-reg[data-region="${m.id}"] .ccs-reg-nm`),S=Ce("div",{class:Ie("rp"),"data-ccs-region":m.id},Ce("span",{class:"ccs-n"},n(y&&y.querySelector(".ccs-n"))),Ce("span",{class:"ccs-rp-nm"},im(y))),D=Ce("div",{class:Ie("rd")}),U=Ce("div",{class:Ie("mll")});return S.style.opacity=D.style.opacity=U.style.opacity=0,Ve(D,U,S),{id:m.id,el:S,dot:D,l:U,v:ei(...m.px,.6),rad:m.r||50}});yield;let Da=()=>Je.aspect<.8?44:32;function Xi(m){let y=m.h*bi,S=m.p*bi,D=new V(Math.sin(y)*Math.cos(S),-Math.sin(S),-Math.cos(y)*Math.cos(S));Je.fov=2*Math.atan(2*Math.tan(Da()*bi/2))/bi,Je.position.copy(m.t).addScaledVector(D,-m.d),Je.lookAt(m.t),Je.updateMatrixWorld(),Je.near=Math.max(.02,m.d*.004),Je.far=m.d*7+50,Je.setViewOffset(tt*2,Z*2,tt-m.ax*tt,Z-m.ay*Z,tt,Z),Je.updateProjectionMatrix()}let Gl=()=>ze(tt),Wl=Gl,Ua=(m=Gl())=>K?[Dt,Xt,tt-Dt,Z-Dt]:[Dt+m+36,Xt,tt-Dt+4,Z-28];function qi(m,y,S,D,U){let q=new V;U?q.copy(U):(m.forEach(Qt=>q.add(Qt)),q.multiplyScalar(1/m.length));let at=(D[0]+D[2])/2/tt,yt=(D[1]+D[3])/2/Z,dt=.3,At=3e3;for(let Qt=0;Qt<26;Qt++){let mt=Math.sqrt(dt*At);Xi({t:q,h:y,p:S,d:mt,ax:at,ay:yt});let Tt=!0;for(let Vt of m){se.copy(Vt).project(Je);let Se=(se.x+1)/2*tt,Fe=(1-se.y)/2*Z;if(se.z>1||Se<D[0]||Se>D[2]||Fe<D[1]||Fe>D[3]){Tt=!1;break}}Tt?At=mt:dt=mt}return{t:q,h:y,p:S,d:At,ax:at,ay:yt}}let ng=L.hranice.map(([m,y])=>mn(m,y)),ig=L.mesta.filter((m,y)=>(L.ramec||[]).includes(y)).map(m=>ei(...m.ov)),Ur=f.regiony.map(m=>ei(...m.px)).concat(L.mesta.filter(m=>m.kde==="ov").map(m=>ei(...m.ov))),Nr=(m,y)=>m.CAB.filter(S=>S.si===y).flatMap(S=>[S.path[0],S.path.at(-1)]).concat(m.AKT.filter(S=>S.si===y).flatMap(S=>[S.path[0],S.path.at(-1)])),Or=(m,y)=>m.SPUR.filter(S=>S.si===y).flatMap(S=>S.W.filter((D,U)=>U%6===0)),sg=m=>m.RW.filter((y,S)=>S%8===0).concat(m.bedWorld,m.stopWorld,m.STOPS.flatMap((y,S)=>Nr(m,S).concat(Or(m,S)))),yn=[],Yi=[],Ls=null,Xl=!1;function rg(){let m=o.getBoundingClientRect(),y=Pe.getBoundingClientRect();return[m.left-y.left,Xt,m.right-y.left,Xt+o.offsetHeight]}function ql(m,y){Xi(m);let S=0,D=-1e9;for(let U of Is){se.copy(U.v).project(Je);let q=(se.x+1)/2*tt,at=(1-se.y)/2*Z;if(se.z>1||q<Dt+16||q+170>tt-Dt||at<Xt+30)return null;q+170>y[0]-16&&(S=Math.max(S,y[3]+44-at)),D=Math.max(D,at)}return S>Z-72-D?null:{...m,ay:m.ay+S/Z}}function og(){if(K){let dt=Is.map(Se=>Se.v),At=Math.max(...dt.map(Se=>Se.x)),Qt=dt.concat(Ur.filter(Se=>Se.x<=At+30)),mt=new V;Qt.forEach(Se=>mt.add(Se)),mt.multiplyScalar(1/Qt.length),mt.y=1;let Tt=tt*.15,Vt=Z*.16;return{v:qi(Qt,0,64,[Dt+Tt,Xt+Vt,tt-Dt-Tt,Z-Dt-Vt],mt),box:null,kryt:!1}}let m=rg(),y=ei(g.w/2,g.h/2);if(y.y=1,Je.aspect>=.8){let dt=ei(0,0),At=ei(g.w-1,0),Qt=Xe=>(se.copy(Xe).project(Je),(se.x+1)/2*tt),mt=matchMedia("(min-width: 1921px) and (min-aspect-ratio: 181/100)").matches?Math.max(96,Dt-40)*.5:0,Tt={t:y,h:0,p:64,d:1,ax:mt?.5:.475,ay:.5},Vt=.3,Se=3e3;for(let Xe=0;Xe<26;Xe++)Tt.d=Math.sqrt(Vt*Se),Xi(Tt),Qt(dt)<=mt&&Qt(At)>=tt-Math.max(mt,tt*.025)?Vt=Tt.d:Se=Tt.d;Tt.d=Vt;let Fe=ql(Tt,m);if(Fe)return{v:Fe,box:m,kryt:!0}}let S=tt*.03,D=Z*.08,U=new V;Ur.forEach(dt=>U.add(dt)),U.multiplyScalar(1/Ur.length),U.y=1;{let dt=ql(qi(Ur,0,64,[Dt+S,Xt+D,tt-Dt-S,Z-28-D],U),m);if(dt)return{v:dt,box:m,kryt:!1}}{let dt=Is.map(Vt=>Vt.v),At=Math.max(...dt.map(Vt=>Vt.x)),Qt=dt.concat(Ur.filter(Vt=>Vt.x<=At+30)),mt=new V;Qt.forEach(Vt=>mt.add(Vt)),mt.multiplyScalar(1/Qt.length),mt.y=1;let Tt=ql(qi(Qt,0,64,[Dt+S,Xt+Z*.14,m[0]-36-160,Z-28-Z*.1],mt),m);if(Tt)return{v:Tt,box:m,kryt:!1}}let q=[Dt,Xt,m[0]-36,Z-28],at=(q[2]-q[0])*.06,yt=(q[3]-q[1])*.1;return{v:qi(Ur,0,64,[q[0]+at,q[1]+yt,q[2]-at,q[3]-yt],U),box:m,kryt:!1}}function ag(){let m=Ua();{let y=og();yn[0]=y.v,Ls=y.box,Xl=y.kryt,Cs.userData.u.uEdge.value.set(Xl?.05:.16,Xl?.1:.16)}{let y=Ua(Wl()),S=ng.concat(ig),D=[y[0],Xt-4,y[2],y[3]],U=qi(S,0,52,D);for(let q=0;q<5;q++){Xi(U);let at=1e9,yt=-1e9,dt=1e9,At=-1e9;for(let Vt of S){se.copy(Vt).project(Je);let Se=(se.x+1)/2*tt,Fe=(1-se.y)/2*Z;at=Math.min(at,Se),yt=Math.max(yt,Se),dt=Math.min(dt,Fe),At=Math.max(At,Fe)}let Qt=2*U.d*Math.tan(Da()*bi/2)/Z,mt=(at+yt-(D[0]+D[2]))/2,Tt=(dt+At-(D[1]+D[3]))/2;U=qi(S,0,52,D,U.t.clone().add(new V(mt*Qt*.8,0,Tt*Qt*.8/Math.sin(52*bi))))}yn[1]=U}for(let y of es){let S=y.KV=[yn[0],yn[1]],D=y.SEG=[];{let U=(m[2]-m[0])*.08,q=(m[3]-m[1])*.1;S[2]=qi(sg(y),y.SC.smer??193,50,[m[0]+U,m[1]+q,m[2]-U*1.4,m[3]-q]),y.SC.oddalit&&(S[2].d*=y.SC.oddalit)}if(y.STOPS.forEach((U,q)=>{let[at,yt,dt]=y.VIEW[U]||Hm;S[3+q]={t:y.stopTarget[q].clone(),h:at,p:yt,d:dt*(y.CARA?1:1.15),ax:(m[0]+m[2])/2/tt,ay:(m[1]+m[3])/2/Z}}),y.CARA)for(let U=3;U<y.N;U++){let q=y.stopIdx[U-3],at=y.stopIdx[U-2],yt=S[U],dt=S[U+1],At=y.RW.slice(q,at+1).filter((mt,Tt)=>Tt%4===0).concat([yt.t,dt.t],Nr(y,U-3),Nr(y,U-2),Or(y,U-3),Or(y,U-2)),Qt=qi(At,br(yt.h,dt.h,.5),(yt.p+dt.p)/2+3,m);Qt.d=Math.min(Math.max(Qt.d*1.05,yt.d,dt.d),Math.max(yt.d,dt.d)*1.35),D[U]=Qt}else for(let U=3;U<y.N;U++){let q=S[U],at=S[U+1],yt=[q.t,at.t,...y.bedWorld,...Or(y,U-3),...Or(y,U-2),...Nr(y,U-3),...Nr(y,U-2)],dt=qi(yt,br(q.h,at.h,.5),(q.p+at.p)/2+3,m);dt.d=Math.min(Math.max(dt.d*1.12,q.d,at.d),Math.max(q.d,at.d)*2.2),D[U]=dt}{let U=S[2],q=S[3],at=(y.CARA?y.RW.slice(0,y.stopIdx[0]+1).filter((dt,At)=>At%4===0):y.bedWorld.slice()).concat([q.t],Or(y,0),Nr(y,0)),yt=qi(at,br(U.h,q.h,.6),Mn(U.p,q.p,.6),m);yt.d=fe(yt.d*1.15,Math.min(U.d,q.d),Math.max(U.d,q.d)),yt.pres=!0,D[2]=yt}}yn=ns.KV,Yi=ns.SEG}function sf(m,y){let S=Is.find(dt=>dt.id===m),D=Is.find(dt=>dt.id===y);if(!S||!D)return null;let U=S.v.distanceTo(D.v),q=2*Math.atan(Math.tan(Da()*bi/2)*Je.aspect),at=Da()*bi,yt=S.v.clone().lerp(D.v,.5);return yt.y=1,{t:yt,h:0,p:64,d:Math.min(yn[0].d,Math.max(70,(U/2+26)/Math.tan(q/2)*1.25,(U/2+26)/Math.tan(at/2)*1.1)),ax:.5,ay:yn[0].ay}}let rr=null;function cg(m){let y=rr||yn[0],S=yn[1],D=ge(0,.45,m),U=ge(.3,1,m);return{t:y.t.clone().lerp(S.t,D),h:br(y.h,S.h,U),p:Mn(y.p,S.p,U),d:y.d*Math.pow(S.d/y.d,U),ax:Mn(y.ax,S.ax,D),ay:Mn(y.ay,S.ay,D)}}let Ds=(m,y,S,D)=>{let U=2*y-(m+S)/2;return(1-D)*(1-D)*m+2*D*(1-D)*U+D*D*S},Na=(m,y)=>((y-m)%360+540)%360-180;function lg(m,y,S,D){let U=m.h+Na(m.h,y.h),q=U+Na(y.h,S.h);return{t:new V(Ds(m.t.x,y.t.x,S.t.x,D),Ds(m.t.y,y.t.y,S.t.y,D),Ds(m.t.z,y.t.z,S.t.z,D)),h:Ds(m.h,U,q,D),p:Ds(m.p,y.p,S.p,D),d:Math.exp(Ds(Math.log(m.d),Math.log(y.d),Math.log(S.d),D)),ax:Ds(m.ax,y.ax,S.ax,D),ay:Ds(m.ay,y.ay,S.ay,D)}}function rf(m){if(m<=1)return cg(m);let y=Math.min(Math.floor(m),Ps-1),S=m-y,D=yn[y],U=yn[y+1];if(Yi[y]&&Yi[y].pres)return lg(D,Yi[y],U,S);let q={t:D.t.clone().lerp(U.t,S),h:br(D.h,U.h,S),p:Mn(D.p,U.p,S),d:D.d*Math.pow(U.d/D.d,S),ax:Mn(D.ax,U.ax,S),ay:Mn(D.ay,U.ay,S)},at=Math.sin(Math.PI*S);if(Yi[y]){let yt=Yi[y],dt=D.t.clone().lerp(U.t,.5),At=U.t.clone().sub(D.t).setY(0),Qt=At.lengthSq()||1,mt=yt.t.clone().sub(dt);mt.addScaledVector(At,-mt.clone().setY(0).dot(At)/Qt),q.t.addScaledVector(mt,at),q.d*=Math.pow(Math.max(1,yt.d/Math.max(D.d,U.d)),at),q.p+=3*at}else q.d*=1+.12*at;return q}let Un={on:!1,t0:0,dur:1.35,v:null},Xn=null,of=(m,y)=>fe((m.t.distanceTo(y.t)/Math.max(m.d,y.d)-.3)*.3,0,.32);function Yl(m,y,S,D=of(m,y),U=null){let q=Math.log(y.d/m.d),at=1+fe(Math.abs(q)/1.4),yt=q<0?1-Math.pow(1-S,at):Math.pow(S,at),dt={t:m.t.clone().lerp(y.t,yt),h:br(m.h,y.h,S),p:Mn(m.p,y.p,S),d:m.d*Math.pow(y.d/m.d,S)*(1+D*Math.sin(Math.PI*S)),ax:Mn(m.ax,y.ax,S),ay:Mn(m.ay,y.ay,S)};return U&&dt.t.addScaledVector(U,Math.sin(Math.PI*S)),dt}let Kl=(m,y=1.35)=>{m&&Object.assign(Un,{on:!0,t0:is,dur:y,v:{...m,t:m.t.clone()}})},af=es.flatMap(m=>[{ro:m,T:2},...m.STOPS.map((y,S)=>({ro:m,T:3+S}))]),cf=m=>m<2?{T:Math.max(0,m)}:af[Math.min(m,af.length+1)-2],Me={u:0,from:0,to:0,t0:0,dur:1,tw:!1},is=0,ni={on:!1,t0:0,n:0,p:0,d:0};function ug(m,y){Math.abs(m-Me.to)<1e-4||(Math.abs(m-Me.u)>.12||Me.tw?(Me.from=Me.u,Me.to=m,Me.t0=y,Me.dur=(rr&&m>Me.u?1.5:m>Me.u?1.1+1.5*Math.abs(m-Me.u):.9+1.1*Math.abs(m-Me.u))*1,Me.tw=!0):Me.to=m)}function hg(m,y){if(Me.tw){let S=fe((m-Me.t0)/(Me.dur*1e3));Me.u=Mn(Me.from,Me.to,$s(S)),S>=1&&(Me.tw=!1)}else Me.u+=(Me.to-Me.u)*(1-Math.exp(-y*6))}let Fr={t0:0},Zl={on:!1},Tn={k:0,tg:0,k0:0,t0:0},Oa=1;function dg(m,y){if(!m||m===ns)return;let S=ns;S.MK.forEach(D=>{D.a.style.opacity=D.b.style.opacity=D.l.style.opacity=0,D.b._on=!1,D.g&&(D.g.style.opacity=0)}),S.BEDS.forEach(D=>{D.el.style.opacity=D.pin.style.opacity=0,D.el._on=!1}),yi.ro===m&&kl(!1),Qm(S,y),Ol(m),Fr.t0=y,Oa=0,ce=!0}let rn={on:!1,t0:0,D:1,v0:null,w0:null,T0:1,T1:1,A:0,bok:null},Ri=0,ii=0,lf=null,uf=1/60,hf=m=>ge(0,1,m),fg=m=>m*(1-m)*(1-m);function pg(m,y){let S=m.t.distanceTo(y.t)/Math.min(m.d,y.d),D=Math.abs(Math.log(y.d/m.d)),U=Math.abs(Na(m.h,y.h))/90;return fe(.7+.22*S+.3*D+.3*U,.75,1.6)}function mg(m,y,S,D){let U=Math.min(m,y);return Math.abs(y-m)===1&&Number.isInteger(U)&&Yi[U]?fe(Yi[U].d/Math.sqrt(S.d*D.d)-1,0,.45):of(S,D)}function gg(m,y,S,D){let U=Math.min(m,y),q=Math.abs(y-m)===1&&Number.isInteger(U)&&Yi[U];if(!q)return null;let at=D.t.clone().sub(S.t).setY(0),yt=at.lengthSq(),dt=q.t.clone().sub(S.t.clone().lerp(D.t,.5)).setY(0);return yt>1e-9&&dt.addScaledVector(at,-dt.dot(at)/yt),dt.lengthSq()>1e-6?dt.multiplyScalar(.8):null}function xg(m,y,S){return!m||!y||!(S>0)?null:{t:y.t.clone().sub(m.t).multiplyScalar(1/S),h:Na(m.h,y.h)/S,p:(y.p-m.p)/S,ld:Math.log(y.d/m.d)/S,ax:(y.ax-m.ax)/S,ay:(y.ay-m.ay)/S}}function $l(m,y,S=Ri){let D=Xn||yn[y],U=yn[y],q=rn.on||Un.on;Object.assign(rn,{on:!0,t0:m,v0:{...D,t:D.t.clone()},w0:q?xg(lf,Xn,uf):null,T0:S,T1:y,A:mg(S,y,D,U),bok:gg(S,y,D,U)}),rn.D=pg(D,U)*1,Tn.tg||(Un.on=!1),ce=!0}function yg(m){let y=fe((m-rn.t0)/(rn.D*1e3)),S=Yl(rn.v0,yn[rn.T1],hf(y),rn.A,rn.bok),D=rn.w0;if(D){let U=fg(y)*rn.D;S.t.addScaledVector(D.t,U),S.h+=D.h*U,S.p+=D.p*U,S.d*=Math.exp(D.ld*U),S.ax+=D.ax*U,S.ay+=D.ay*U}return S}function df(m,y){if((y!==rn.T1||!rn.on&&Math.abs(Ri-y)>1e-6)&&$l(m,y),!rn.on){Ri=y;return}let S=fe((m-rn.t0)/(rn.D*1e3));Ri=Mn(rn.T0,rn.T1,hf(S)),S>=1&&(rn.on=!1,Ri=rn.T1)}let ff=m=>{Ri=m,rn.on=!1,rn.T1=m},No={t:new V(1e9,0,0),b:0},Ci={n:0,acc:0,fps:0},ss={n:0,acc:0,rate:60},Fa=0;function Jl(m,y,S=0,D=0){se.copy(y).project(Je);let U=se.z<1&&se.z>-1,q=(se.x+1)/2*tt+S,at=(1-se.y)/2*Z+D;return m.style.transform=`translate3d(${q.toFixed(1)}px,${at.toFixed(1)}px,0)`,U&&q>-80&&q<tt+80&&at>-40&&at<Z+40}let Br=new V,Ba=new V,jl=new V,vg=new V(0,1,0),Ql=new V;function _g(m,y){if(ss.acc+=y,ss.n++,ss.acc>1&&(ss.rate=ss.n/ss.acc,ss.n=0,ss.acc=0),is+=ot(),ni.on){let B=ni.p?m-ni.p:1e9;ni.p=m,ni.n=Fa>0&&(B<45||ni.d&&B<ni.d*1.25)?ni.n+1:0,ni.d=B,ni.n>=3&&!Lt.classList.contains("ccs-on")&&m-et>220||m-ni.t0>1200?ni.on=!1:(Un.on&&(Un.t0=is),zl=m),ce=!0}let S=p.idx>0||Ui>=1?1:0,D=Math.max(1,Ui),U=Fr.t0?fe((m-Fr.t0)/450):1;Fr.t0&&U>=1&&(Fr.t0=0),(U<1||yi.ro)&&(ce=!0);let q=0;if(ie.on){let B=ie.ceka?0:ie.dur>0?fe(ie.el/(ie.dur*1e3)):1;ie.k=q=$s(B),B>=1&&!ie.snap&&(ie.snap=1),ce=!0}else if(ie.zpet){let B=fe((m-ie.zpet)/600);q=ie.k0*(1-$s(B)),B>=1&&(ie.zpet=0),ce=!0}let at=ge(.35,.9,q);if(Zl.on){let B=ka?Me.u:Un.on?fe((is-Un.t0)/(Un.dur*1e3)):1,gt=1-ge(.02,.3,B);gt<=0&&(Zl.on=!1),at=Math.max(at,gt),ce=!0}{let B=Ni&&Me.u>.999&&!ie.on?1:0;if(B!==Tn.tg&&(Tn.tg=B,Tn.k0=Tn.k,Tn.t0=m,Kl(Xn,B?1.6:1.2),ce=!0),Tn.k!==B){let gt=(B?1200:450)*Math.abs(B-Tn.k0);Tn.k=gt<=0?B:Mn(Tn.k0,B,fe((m-Tn.t0)/gt)),ce=!0}}let yt=ge(0,.55,Tn.k),dt=ge(.6,1,Tn.k),At=$s(U)*(1-q)*(1-yt)*(1-at),Qt=S<1&&Me.u>.999&&(Ri>1.002||rn.on&&rn.T1>1);!Qt&&!ni.on&&ug(S,is);let mt=Me.u;hg(is,y),rr&&Me.u>.985&&(rr=null);let Tt=ii,Vt;{let B=cf(D);B.ro&&B.ro!==ns&&Me.u>.999&&(dg(B.ro,m),Ri=ii=B.T,$l(m,B.T,B.T)),Vt=B.ro&&B.ro!==ns?rn.T1:fe(B.T,1,Ps),Qs&&(Qs=!1,Me.u>.999&&!Qt&&(!B.ro||B.ro===ns)&&Math.abs(Vt-Ri)>1.05&&(Ri=ii=Vt,$l(m,Vt,Vt),Fr.t0=m,Oa=0,ce=!0))}Qt?(df(m,1),ii=Math.max(1,Ri)):Me.u<.999?(ff(1),ii=Me.u):(df(m,Vt),ii=Math.max(1,Ri)),Ia&&Me.u>=.999&&(Ia=!1);let Se=Ia?1:fe(ii),Fe=Math.abs(Se-nf)>1e-4||!!Uo,Xe=Tt!==ii||mt!==Me.u,Rn=Ul.some(B=>B.p>=1&&Math.abs(ii-B.T)<.9)||Nl.some(B=>B.p>=1&&Math.abs(ii-B.T)<.9);if(!(Xe||Fe||Rn||ce)){Ci.n=0,Ci.acc=0;return}if(ce=!1,Fe||!ef){let B=tf(Se);if(Uo){let gt=$s(fe((m-zl)/1200));Lr=_d(Uo,B,gt),gt>=1&&(Uo=null)}else Lr=B;eg(Lr),ef=!0,nf=Se}tg(m);let le=Tn.tg?yn[1]:rn.on?yg(m):rf(fe(ii,0,Ps));if(rn.on&&(ce=!0),Un.on){let B=fe((is-Un.t0)/(Un.dur*1e3));B>=1?Un.on=!1:(le=Yl(Un.v,le,$s(B)),ce=!0)}ie.on&&(le=Yl(ie.v0,ie.v1,q)),lf=Xn,uf=y,Xn=le,Xi(le);let hn=ge(60,220,le.d);Al.forEach(B=>{B.userData.u.uTerm.value=hn}),Rt.style.opacity=(hn*.9).toFixed(3);let Ee=Math.pow(2,Math.ceil(Math.log2(le.d*1.7)*4)/4);if(No.t.distanceTo(le.t)>Ee*.002||Ee!==No.b||Fe){let B=Lr.az*bi,gt=Lr.el*bi,Et=Math.max(Ee*3,60),kt=2*Ee/ui.shadow.mapSize.x;Br.set(Math.sin(B)*Math.cos(gt),Math.sin(gt),-Math.cos(B)*Math.cos(gt)).normalize(),Ba.crossVectors(vg,Br).normalize(),jl.crossVectors(Br,Ba),Ql.copy(Ba).multiplyScalar(Math.round(le.t.dot(Ba)/kt)*kt).addScaledVector(jl,Math.round(le.t.dot(jl)/kt)*kt).addScaledVector(Br,le.t.dot(Br)),ui.target.position.copy(Ql),ui.position.copy(Ql).addScaledVector(Br,Et),Object.assign(ui.shadow.camera,{left:-Ee,right:Ee,top:Ee,bottom:-Ee,near:1,far:Et*2.5}),ui.shadow.camera.updateProjectionMatrix(),ui.shadow.normalBias=Ee*.0015,Q.shadowMap.needsUpdate=!0,No.t.copy(le.t),No.b=Ee}{let B=ge(60,300,le.d);tn.fog.near=le.d*(1.05+.7*B),tn.fog.far=le.d*(2.6+2*B)}let Ue=ii;{let B=Me.tw?fe((is-Me.t0)/(Me.dur*1e3)):1,gt=(Me.to>=1?Math.max(ge(.8,1,Ue),Me.tw?ge(0,.16,B):1):ge(.8,1,Ue))*(1-q)*(1-at),Et=gt*(1-.45*ge(1.4,2.2,Ue)*At),kt=Math.max(at,1-Math.max(ge(.2,.55,Ue),gt));Oi.userData.u.uGone.value=kt,wa.visible=kt<1,Cs.userData.u.uHole.value.copy(kt>0?Fm:Hd),Oi.userData.u.uRegLn.value=Math.max(1-ge(1.25,1.85,Ue),yt,q),Oi.userData.u.uFill.value=Cs.userData.u.uFill.value=1-gt,Oi.userData.u.uFocus.value=Math.max(1-ge(40,150,le.d),gt),Oi.userData.u.uLit.value=Et,Cs.userData.u.uOvDim.value=gt*.85,Oi.userData.u.uKd.value=Cs.userData.u.uKd.value=ge(.1,1,Tn.k)*(1-q)*(1-at);let St=Math.max(ge(.85,1,Ue)*(1-ge(1.02,1.28,Ue)),dt)*(1-q)*(1-at);for(let Jt of Wd)Jt.ln.material.opacity=.85*St,Jt.cs.material.opacity=.45*St,Jt.ln.visible=Jt.cs.visible=St>.01;if(Bn){let Jt=Jl(Bn.el,Bn.v);Bn.el.style.opacity=Jt?St.toFixed(3):0}}Lo.visible=le.d>24;let Nn=Math.min(Math.floor(Ue),Ps-1),Cn=Ue-Nn,qn=Ue>=Ps?Il.length-1:Nn>=2?Mn(Nn===2?0:Dl[Nn-3],Dl[Nn-2],fa(Cn,Do[Nn-2].f0,Do[Nn-2].j)):0,hi=Math.max(0,Math.floor(qn)),vn=Ue<3?ge(1.55,2,Ue)*(1-ge(2.05,2.3,Ue)):0,it=vn>.004,wt=it?vn:1;Ra.geometry.instanceCount=Ca.geometry.instanceCount=it?Il.length-1:hi,Ra.visible=Ca.visible=Ir&&(it||hi>0),Ra.material.opacity=wt,Ca.material.opacity=Bl*wt,Ll.material.opacity=Fl*ge(1.4,2,Ue)*(1-vn),Ll.visible=Ir&&Ue>1.4;for(let B of Kd){let gt=Do[B.si],Et=fa(Ue-B.T+1,gt.r0,gt.E)*(B.ray?1-fa(Ue-B.T,.02,.45):1),kt=it?B.W.length-1:Math.round((B.W.length-1)*Et);B.rt.geometry.instanceCount=B.cs.geometry.instanceCount=kt,B.rt.visible=B.cs.visible=kt>0,B.rt.material.opacity=wt,B.cs.material.opacity=Bl*wt,B.gh.material.opacity=Fl*ge(1.4,2,Ue)*(1-vn),B.gh.visible=Ue>1.4}let J=B=>{let gt=Do[B.si].E,Et=B.cas||[0,1];return B.p=Math.max(fa(Ue-B.T+1,Mn(gt,.985,Et[0]),Mn(gt,.985,Et[1])),!Ir&&B.dots?ge(1.5,2,Ue):0)*(Ir?1:1-fa(Ue-B.T,.02,.45)),B.line.geometry.instanceCount=Math.round((B.path.length-1)*B.p),B.line.visible=B.p>0,B.dots&&B.dots.reveal(B.p),B.p>=1&&Math.abs(Ue-B.T)<.9};for(let B of Ul){let gt=J(B);B.sts.visible=B.p>0,B.cabins.forEach((Et,kt)=>{Et.visible=gt,gt&&Et.position.copy(dl(B,(m/1e3/(B.len/.12)+kt*.5)%1))})}let ht=(K?22:28)*2/(Z*Je.projectionMatrix.elements[5]);for(let B of Nl){let gt=J(B);B.sprites.forEach((Et,kt)=>{if(Et.visible=gt,!gt)return;let St=(m/1e3/B.period+kt/B.sprites.length)%1;Et.position.copy(dl(B,St)),Et.scale.set(ht,ht,1),Et.material.opacity=ge(0,.06,St)*(1-ge(.94,1,St))})}(At<1||Oa<1)&&(jm(At),Oa=At),Rg(le,Ue,At,dt);{let B=Q.getPixelRatio();Cl.forEach(gt=>{gt.uniforms.uDpr.value=B})}if(Q.render(tn,Je),Fa++,Ci.n++,Ci.acc+=y,Ci.acc>1&&(Ci.fps=Math.round(Ci.n/Ci.acc),Ci.n=0,Ci.acc=0,Ci.fps<42&&Ci.fps<ss.rate*.8&&Mt>.8&&!Me.tw&&!Un.on&&!rn.on&&!ie.on)){Mt=Math.max(.8,Mt-.15),Q.setPixelRatio(Mt),Q.setSize(tt,Z,!1);{let B=Q.getPixelRatio();Cl.forEach(gt=>{gt.uniforms.uDpr.value=B})}Q.render(tn,Je),ce=!0}}let Ki=m=>{let y=m.className+document.fonts.status;return m._k!==y&&(m._k=y,m._w=m.offsetWidth,m._h=m.offsetHeight),[m._w,m._h]},pf=(m,y)=>{m.className!==y&&(m.className=y)},Us=(m,y,S)=>{m.style.transform=`translate3d(${y.toFixed(1)}px,${S.toFixed(1)}px,0)`},Oo=m=>[y=>[m+8+y/2,0],y=>[-(m+8+y/2),0],(y,S)=>[0,-(m+6+S/2)],(y,S)=>[0,m+6+S/2],(y,S)=>[m*.7+6+y/2,-(m*.7+4+S/2)],(y,S)=>[m*.7+6+y/2,m*.7+4+S/2],(y,S)=>[-(m*.7+6+y/2),-(m*.7+4+S/2)],(y,S)=>[-(m*.7+6+y/2),m*.7+4+S/2],(y,S)=>[y/2-12,-(m+6+S/2)],(y,S)=>[y/2-12,m+6+S/2],(y,S)=>[12-y/2,-(m+6+S/2)],(y,S)=>[12-y/2,m+6+S/2]],mf=12,Mg={innsbruck:[6,10,1],achensee:[8,4,2],"alpbachtal-a-wildschonau":[0,4,5],gastein:[3,9,5],nassfeld:[0,5,9]},tu={},Sg=300;function bg(m){if(tu[m])return tu[m];let y=Mg[m]||[],S=[],D=(U,q)=>{let at=Oo(7+[0,22,50,84][U])[q],yt=(dt,At)=>at(dt,At);yt.ring=U,S.push(yt)};for(let U=0;U<4;U++)for(let q of y)D(U,q);for(let U=0;U<4;U++)for(let q=0;q<mf;q++)y.includes(q)||D(U,q);return tu[m]=S}let Eg=m=>Oo(m).concat(Oo(m+22),Oo(m+50),Oo(m+84)),gf=m=>[(y,S)=>[0,-(m+9+S/2)],(y,S)=>[0,m+9+S/2],y=>[m+9+y/2,0],y=>[-(m+9+y/2),0]],wg=m=>gf(m).concat(gf(m+20)),Tg=["tb","tt","tl","tr"];function Ag(){if(!o||K)return 1;let m=o.getBoundingClientRect().top-Pe.getBoundingClientRect().top;return 1-ge(Z*.04,Z*.22,Xt-m)}function Rg(m,y,S,D){let U=ge(1.3,1.9,y)*(1-ge(90,140,m.d))*S,q=y<3?ge(1.55,2,y)*(1-ge(2.25,2.85,y)):0,at=q>.5,yt=!Ir,dt=ge(1.5,2,y)*(1-ge(90,140,m.d))*S,At=K?[4,4,tt-4,Z-4]:[Dt+Gl()+50,12,tt-12,Z-12],Qt=it=>(se.copy(it).project(Je),se.z<1&&se.z>-1?[(se.x+1)/2*tt,(1-se.y)/2*Z]:null),mt=(it,wt=0)=>it&&it[0]>At[0]-wt&&it[0]<At[2]+wt&&it[1]>At[1]-wt&&it[1]<At[3]+wt,Tt=Nt?[Nt]:[],Vt=6,Se=(it,wt=Vt)=>Tt.some(J=>it[0]<J[2]+wt&&it[2]>J[0]-wt&&it[1]<J[3]+wt&&it[3]>J[1]-wt),Fe=it=>Tt.reduce((wt,J)=>wt+Math.max(0,Math.min(it[2],J[2]+Vt)-Math.max(it[0],J[0]-Vt))*Math.max(0,Math.min(it[3],J[3]+Vt)-Math.max(it[1],J[1]-Vt)),0),Xe=(it,wt,J,ht,B)=>{let[gt,Et]=Ki(it),kt=it._c!=null&&it._c<ht.length?[it._c,...ht.keys()]:[...ht.keys()],St=He=>{let[Qe,di]=ht[He](gt,Et),rs=wt[0]+Qe-gt/2,fn=wt[1]+di-Et/2;return[rs,fn,rs+gt,fn+Et]},Jt=He=>He[0]>=At[0]&&He[2]<=At[2]&&He[1]>=At[1]&&He[3]<=At[3]+12,Ne=-1,je=null;for(let He of kt){let Qe=St(He),di=it._on&&He===it._c;if(Jt(Qe)&&!Se(Qe,di?0:Vt+(it._on?0:4))){Ne=He,je=Qe;break}}if(Ne<0&&B){let He=1e18;for(let Qe of kt){let di=St(Qe),rs=Fe(di)+(Jt(di)?0:1e9);rs<He&&(He=rs,Ne=Qe,je=di)}}return it._on=Ne>=0,Ne<0?!1:(it._c=Ne,Tt.push(je),Us(it,je[0],je[1]),!0)},Rn=(it,wt,J,ht)=>{let B=Tt.at(-1),gt=fe(wt[0],B[0],B[2]),Et=fe(wt[1],B[1],B[3]),kt=gt-wt[0],St=Et-wt[1],Jt=Math.hypot(kt,St)||1;it.style.opacity=ht,it.style.width=Math.max(0,Jt-J-5).toFixed(1)+"px",it.style.transform=`translate3d(${(wt[0]+kt/Jt*(J+2)).toFixed(1)}px,${(wt[1]+St/Jt*(J+2)).toFixed(1)}px,0) rotate(${Math.atan2(St,kt).toFixed(3)}rad)`},le=$d.map((it,wt)=>{let J=Qt(Xd[wt]),ht=Math.abs(y-(wt+3))<.5,B=mt(J,30)&&U>.01,gt=at||y>=wt+3-.02,Et=ht?17:11;return{m:it,q:J&&[J[0],J[1]],cur:ht,on:B,r:Et,reached:gt}});for(let it=0;it<6;it++)for(let wt=0;wt<le.length;wt++)for(let J=wt+1;J<le.length;J++){let ht=le[wt],B=le[J];if(!ht.on||!B.on)continue;let gt=B.q[0]-ht.q[0],Et=B.q[1]-ht.q[1],kt=Math.hypot(gt,Et),St=ht.r+B.r+2;if(kt>=St)continue;kt<.01&&(gt=0,Et=1,kt=1);let Jt=(St-kt)/2/kt;ht.q[0]-=gt*Jt,ht.q[1]-=Et*Jt,B.q[0]+=gt*Jt,B.q[1]+=Et*Jt}le.forEach(({m:it,q:wt,cur:J,on:ht,r:B,reached:gt})=>{it.a.style.opacity=ht?U:0,pf(it.a,Ie("mk")+(J?" cur":gt?"":" next"));{let Et=ht&&ts&&U>.5?"auto":"";it.a.style.pointerEvents!==Et&&(it.a.style.pointerEvents=Et)}ht&&(Us(it.a,wt[0],wt[1]),Tt.push([wt[0]-B,wt[1]-B,wt[0]+B,wt[1]+B]))}),le.forEach(({m:it,cur:wt},J)=>{if(!it.g)return;let ht=wt&&!at?Qt(qd[J]):null,B=mt(ht,20);if(it.g.style.opacity=B?U:0,B){let[gt,Et]=Ki(it.g);Us(it.g,ht[0]-gt/2,ht[1]-Et/2),Tt.push([ht[0]-gt/2,ht[1]-Et/2,ht[0]+gt/2,ht[1]+Et/2])}}),Jd.forEach((it,wt)=>{let J=Qt(Yd[wt]),ht=mt(J,20)&&dt>.01,B=ht&&le.some(St=>St.on&&Math.hypot(St.q[0]-J[0],St.q[1]-J[1])<14),gt=B?13:5;it.pin.style.opacity=ht&&!B?dt:0,ht&&(Us(it.pin,J[0],J[1]),B||Tt.push([J[0]-5,J[1]-5,J[0]+5,J[1]+5])),it.el._ik!==!at&&(it.el._ik=!at,it.el.classList.toggle("ik",!at));let Et=ht&&Xe(it.el,J,gt,wg(gt),!0);it.el.style.opacity=Et?dt:0;let kt=Ie("bed")+(yt?" base":"")+(at?" hl":" ik")+(Et?" "+Tg[it.el._c%4]:"");if(it.el.className!==kt){let St=it.el._c,Jt=it.el._k;it.el.className=kt,it.el._k=Jt,it.el._c=St}});let hn=it=>it.on&&yt&&at;[...le.filter(it=>it.cur),...le.filter(it=>!it.cur)].forEach(it=>{let{m:wt,q:J,cur:ht,r:B}=it;if(!hn(it)){wt.b.style.opacity=wt.l.style.opacity=0,wt.b._on=!1;return}pf(wt.b,Ie("ml")+(ht?" cur":yt?" co":""));let gt=Xe(wt.b,J,B,Eg(B),ht);wt.b.style.opacity=gt?U:0,gt&&wt.b._c>=mf?Rn(wt.l,J,B,U*.9):wt.l.style.opacity=0});let Ee=ge(110,260,m.d)*(1-ge(.02,.2,Me.u))*Ag(),Ue=Math.max(ge(.9,1,y)*(1-ge(1.02,1.22,y)),D),Nn=Math.max(Ee,Ue);Hl.forEach(it=>{if(it.m.kde==="ov"){let wt=Jl(it.el,it.vo);if(wt&&Ls&&Ee>.5){let J=Qt(it.vo);J&&J[0]>Ls[0]-90&&J[0]<Ls[2]+10&&J[1]>Ls[1]-10&&J[1]<Ls[3]+16&&(wt=!1)}if(it.el.style.opacity=wt?(Nn*.95).toFixed(3):0,wt&&Ee>.01){let J=Qt(it.vo),[ht,B]=Ki(it.el);J&&Tt.push([J[0]-4,J[1]-4,J[0]-4+ht,J[1]-4+B])}}else{let wt=Jl(it.el,it.vt||it.vo);it.el.style.opacity=wt?Ue.toFixed(3):0}}),At=K?[4,4,tt-4,Z-4]:[Dt,Xt,tt-12,Z-12],Ls&&Ee>.01&&Tt.push(Ls);let Cn=Is.map(it=>{let wt=Ee>.01?Qt(it.v):null;return[it,wt,mt(wt,0)]}),qn=Cn.filter(it=>it[2]).map(it=>it[1]),vn=(qn.length>1?Math.hypot(Math.max(...qn.map(it=>it[0]))-Math.min(...qn.map(it=>it[0])),Math.max(...qn.map(it=>it[1]))-Math.min(...qn.map(it=>it[1]))):1e9)<Sg;if(Cn.forEach(([it])=>{let wt=Ie("rp")+(vn?" k":"");it.el.className!==wt&&(it.el.className=wt,it.el._c=null)}),vn){let it=Cn.map(([,J,ht])=>ht?[J[0],J[1]]:null),wt=Math.max(...Cn.map(([J])=>Ki(J.el)[0]))+3;for(let J=0;J<16;J++)for(let ht=0;ht<it.length;ht++)for(let B=ht+1;B<it.length;B++){let gt=it[ht],Et=it[B];if(!gt||!Et)continue;let kt=Et[0]-gt[0],St=Et[1]-gt[1],Jt=Math.hypot(kt,St);if(Jt>=wt)continue;Jt<.01&&(kt=1,St=0,Jt=1);let Ne=(wt-Jt)/2/Jt;gt[0]-=kt*Ne,gt[1]-=St*Ne,Et[0]+=kt*Ne,Et[1]+=St*Ne}Cn.forEach(([J,,ht],B)=>{if(J.dot.style.opacity=0,J.l.style.opacity=0,J.el._on=!1,!ht){J.el.style.opacity=0,J.el.style.pointerEvents="";return}let[gt,Et]=Ki(J.el),kt=it[B][0]-gt/2,St=it[B][1]-Et/2;Us(J.el,kt,St),Tt.push([kt,St,kt+gt,St+Et]),J.el.style.opacity=Ee.toFixed(3),J.el.style.pointerEvents=Ee>.5?"auto":""})}else Cn.forEach(([it,wt,J])=>{it.dot.style.opacity=J?(Ee*.9).toFixed(3):0,J&&(Us(it.dot,wt[0],wt[1]),Tt.push([wt[0]-7,wt[1]-7,wt[0]+7,wt[1]+7]))}),Cn.forEach(([it,wt,J])=>{let ht=bg(it.id),B=J&&Xe(it.el,wt,7,ht,!0);it.el.style.opacity=B?Ee.toFixed(3):0,it.el.style.pointerEvents=B&&Ee>.5?"auto":"",B&&ht[it.el._c].ring>0?Rn(it.l,wt,7,(Ee*.9).toFixed(3)):it.l.style.opacity=0});{let it=Ua(Wl()),wt=(it[0]+it[2])/2,J=(it[1]+it[3])/2,ht=Math.max(ge(.9,1,y)*(1-ge(1.02,1.2,y)),D);for(let B of La){if(ht<.002){B.el.style.opacity=0;continue}se.copy(B.v).project(Je);let gt=(se.x+1)/2*tt,Et=(1-se.y)/2*Z,kt=se.z<1&&gt>10&&gt<tt-10&&Et>10&&Et<Z-10,St=m.t.clone().lerp(B.v,Math.min(1,m.d*.5/Math.max(.001,m.t.distanceTo(B.v))));St.y=m.t.y,se.copy(St).project(Je);let Jt=(se.x+1)/2*tt-wt,Ne=(1-se.y)/2*Z-J,je=Math.hypot(Jt,Ne)||1;Jt/=je,Ne/=je,B.w||(B.w=B.el.offsetWidth,B.h=B.el.offsetHeight);let He=B.w/2+6,Qe=B.h/2+6,di=(it[2]-it[0])/2-He,rs=(it[3]-it[1])/2-Qe,fn=Math.min(di/Math.max(1e-4,Math.abs(Jt)),rs/Math.max(1e-4,Math.abs(Ne)));B.el.style.transform=`translate3d(${(wt+Jt*fn-He+6).toFixed(1)}px,${(J+Ne*fn-Qe+6).toFixed(1)}px,0)`,B.svg.style.transform=`rotate(${(Math.atan2(Ne,Jt)*57.2958).toFixed(1)}deg)`,B.el.style.opacity=kt?0:ht.toFixed(3),B._x=wt+Jt*fn-He+6,B._y=J+Ne*fn-Qe+6,B._on=!kt}if(K&&Pg(ht,Qt),ht>.002){let B=xf(Qt),gt=(St,Jt)=>St[0]<Jt[2]+3&&St[2]>Jt[0]-3&&St[1]<Jt[3]+2&&St[3]>Jt[1]-2,Et=B.filter(St=>St[5]==="dir"),kt=B.filter(St=>St[5]==="ct");for(let St of kt)Et.some(Jt=>gt(St,Jt))&&(St[4].style.opacity=0);for(let St of B)St[5]==="shd"&&(Et.some(Jt=>gt(St,Jt))||kt.some(Jt=>+Jt[4].style.opacity>.05&&gt(St,Jt)))&&(St[4].style.opacity=0)}}{let it=xn?Kt[dn]:null,wt=!!it&&it.typ==="region"&&it.R.id===p.id,J=wt?ge(.9,1,y)*(1-ge(1.02,1.2,y))*(1-D)*S:0;J>.01?Cg(J,Qt):Vl.forEach(ht=>{ht.el.style.opacity=ht.l.style.opacity=ht.pin.style.opacity=0,ht.el.style.pointerEvents="",wt||(ht.el.classList.remove(Ie("pul")),ht.pul=!1)})}}function xf(m){let y=[];for(let S of Hl)if(+S.el.style.opacity>.05){let D=m(S.m.kde==="ov"?S.vo:S.vt||S.vo),[U,q]=Ki(S.el);D&&y.push([D[0]-6,D[1]-q/2-2,D[0]+U,D[1]+q/2+2,S.el,"ct"])}for(let S of La)+S.el.style.opacity>.05&&y.push([S._x,S._y,S._x+S.w,S._y+S.h,S.el,"dir"]);if(Bn&&+Bn.el.style.opacity>.05){let S=m(Bn.v),[D,U]=Ki(Bn.el);S&&y.push([S[0]-16,S[1]-9,S[0]-16+D,S[1]-9+U,Bn.el,"shd"])}return y}function Cg(m,y){let S=K?22:20,D=Ua(Wl()),U=K?[6,6,tt-6,Z-6]:[D[0]-12,12,tt-12,Z-12],q=xf(y),at=Nt?[Nt]:[];$&&at.push([tt-46,Z-46,tt,Z]);let yt=(mt,Tt,Vt)=>Math.max(0,Math.min(mt[2],Tt[2]+Vt)-Math.max(mt[0],Tt[0]-Vt))*Math.max(0,Math.min(mt[3],Tt[3]+Vt)-Math.max(mt[1],Tt[1]-Vt)),dt=Vl.map(mt=>mt.w&&y(mt.w));dt.forEach(mt=>{mt&&at.push([mt[0]-7,mt[1]-7,mt[0]+7,mt[1]+7])});let At=[...at],Qt=null;Vl.forEach((mt,Tt)=>{let Vt=dt[Tt],[Se,Fe]=Ki(mt.el),Xe=Vt||Qt;if(!Xe){mt.el.style.opacity=0;return}let Rn=Vt?(K?[38,58,82]:[38,62,92,126]).flatMap((hn,Ee)=>[-90,-50,-130,0,180,50,130,90].map((Ue,Nn)=>[Math.cos(Ue*bi)*hn,Math.sin(Ue*bi)*hn,Ee*2600+Nn*60])):[[0,Fe+10,0],[0,-Fe-10,60],[0,2*Fe+20,900],[0,-2*Fe-20,960]],le=null;Rn.forEach(([hn,Ee,Ue],Nn)=>{for(let Cn of[!1,!0]){let qn=Xe[0]+hn,hi=Xe[1]+Ee,vn=[Cn?qn+S-Se:qn-S,hi-Fe/2,Cn?qn+S:qn-S+Se,hi+Fe/2],it=Math.max(0,U[0]-vn[0])+Math.max(0,vn[2]-U[2])+Math.max(0,U[1]-vn[1])+Math.max(0,vn[3]-U[3]),wt=Nn*2+Cn,J=Ue+Cn*40+it*1e4+At.reduce((ht,B)=>ht+yt(vn,B,6),0)*20+q.reduce((ht,B)=>ht+yt(vn,B,4),0)-(mt._k===wt?400:0);(!le||J<le.cena)&&(le={cena:J,id:wt,A:vn,x:qn,y:hi,vlevo:Cn})}}),mt._k=le.id,At.push(le.A),Qt||(Qt=[le.x,le.y]),mt.el.classList.toggle("l",le.vlevo),Us(mt.el,le.A[0],le.A[1]),mt.el.style.opacity=m.toFixed(3);{let hn=m>.5?"auto":"";mt.el.style.pointerEvents!==hn&&(mt.el.style.pointerEvents=hn)}if(Vt){let hn=le.x-Vt[0],Ee=le.y-Vt[1],Ue=Math.hypot(hn,Ee)||1;Us(mt.pin,Vt[0],Vt[1]),mt.pin.style.opacity=m.toFixed(3),mt.l.style.opacity=m.toFixed(3),mt.l.style.width=Math.max(0,Ue-S-5).toFixed(1)+"px",mt.l.style.transform=`translate3d(${(Vt[0]+hn/Ue*5).toFixed(1)}px,${(Vt[1]+Ee/Ue*5).toFixed(1)}px,0) rotate(${Math.atan2(Ee,hn).toFixed(3)}rad)`}for(let hn of q)yt(le.A,hn,2)>0&&(hn[4].style.opacity=0);m>.97&&!mt.pul&&(mt.pul=!0,mt.el.classList.add(Ie("pul")))})}function Pg(m,y){let S=m<.002?[]:La.filter(D=>D._on).sort((D,U)=>D._y-U._y);for(let D=1;D<S.length;D++){let U=S[D-1],q=S[D];q._x<U._x+U.w&&q._x+q.w>U._x&&q._y<U._y+U.h+4&&(q._y=U._y+U.h+4)}for(let D of S)D.el.style.transform=`translate3d(${D._x.toFixed(1)}px,${D._y.toFixed(1)}px,0)`;for(let D of Hl){if(!(+D.el.style.opacity>0))continue;let U=y(D.m.kde==="ov"?D.vo:D.vt||D.vo);if(!U)continue;let[q,at]=Ki(D.el),yt=U[0]-4,dt=U[1]-4;(yt<4||dt<4||yt+q>tt-4||dt+at>Z-4||S.some(At=>yt<At._x+At.w+4&&yt+q>At._x-4&&dt<At._y+At.h+4&&dt+at>At._y-4))&&(D.el.style.opacity=0)}if(Bn&&+Bn.el.style.opacity>0){let D=y(Bn.v),[U,q]=Ki(Bn.el),at=D?D[0]-16:0,yt=D?D[1]-9:0;(!D||S.some(dt=>at<dt._x+dt.w+4&&at+U>dt._x-4&&yt<dt._y+dt.h+4&&yt+q>dt._y-4))&&(Bn.el.style.opacity=0)}}function eu(){Je.aspect=tt/Z,Je.updateProjectionMatrix();for(let m of Rl)m.resolution.set(tt,Z);ag(),Is.forEach(m=>{m.el._k="",m.el._c=null}),La.forEach(m=>{m.w=0}),ce=!0}Ol(es[0]),yield,eu();let yf=m=>{for(let y of Sn)y.style.display=m?"":"none"},Ig=()=>la(nu());function*nu(){let m=new Gi(1,1),y=new ea,S=new vs,D=new Set;tn.traverse(U=>{for(let q of[].concat(U.material||[])){for(let at of Object.values(q))at&&at.isTexture&&D.add(at);for(let at of Object.values(q.userData&&q.userData.u||{}))at&&at.value&&at.value.isTexture&&D.add(at.value)}});for(let U of D)if(Q.initTexture(U),yield,kr)return;try{for(let U of new Set([Lo.geometry,wa.geometry,Io.geometry])){let q=new _n(U,S),at=Q.shadowMap.needsUpdate;if(q.frustumCulled=!1,y.add(q),Q.setRenderTarget(m),Q.render(y,Je),Q.setRenderTarget(null),y.remove(q),Q.shadowMap.needsUpdate=at,yield,kr)return}}finally{m.dispose(),S.dispose()}Lg()}function Lg(){let m=[];tn.traverse(y=>{m.push([y,y.visible,y.frustumCulled]),y.visible=!0,y.frustumCulled=!1}),Xi(yn[1]||yn[0]);try{Q.compile(tn,Je),Q.shadowMap.needsUpdate=!0,Q.render(tn,Je)}finally{for(let[y,S,D]of m)y.visible=S,y.frustumCulled=D;Q.setRenderTarget(null),Q.clear(),Q.shadowMap.needsUpdate=!0,No.b=0,ce=!0,Xn&&Xi(Xn)}}let kr=!1;function Dg(){if(!Q.extensions.has("KHR_parallel_shader_compile"))return Js().then(()=>Er(nu())).then(()=>!kr);let m=[];tn.traverse(S=>{m.push([S,S.visible,S.frustumCulled]),S.visible=!0,S.frustumCulled=!1});let y;try{Xi(yn[1]||yn[0]),y=Q.compileAsync(tn,Je)}finally{for(let[S,D,U]of m)S.visible=D,S.frustumCulled=U;Xn&&Xi(Xn)}return y.then(()=>kr?!1:Er(nu()).then(()=>!kr))}function Ug(){Xn&&(Xi(Xn),Q.shadowMap.needsUpdate=!0,Q.render(tn,Je))}let ka=!1;function Ng(m){yf(!0),eu();let y=Ui,S=p.idx>0||y>=1?1:0,D=cf(Math.max(1,y)),U=()=>{D.ro&&Ol(D.ro),Me.u=Me.to=S,S&&(ii=fe(D.T,1,Ps),ff(ii))};m?(Zl.on=!0,Object.assign(ni,{on:!0,t0:performance.now(),n:0,p:0,d:0}),rr=m.inside?sf(m.from,p.id):null,Uo=m.svetlo||tf(0),zl=performance.now(),Ia=!!S,S&&y<=1?ka=!0:(U(),Kl(rr||yn[0],1.5),rr=null)):U(),Ni&&S&&!ka&&(Tn.k=Tn.tg=1),es.forEach(q=>{q!==ns&&Pl(q)}),Xn=Tn.tg?yn[1]:rf(fe(ii,0,Ps))}function Og(){kr=!0,tn.traverse(m=>{m.geometry&&!un.has(m.geometry)&&m.geometry.dispose(),m.isLight&&m.shadow&&m.shadow.dispose();for(let y of[].concat(m.material||[])){for(let S of Object.values(y))S&&S.isTexture&&!un.has(S)&&S.dispose();for(let S of Object.values(y.uniforms||{}))S&&S.value&&S.value.isTexture&&!un.has(S.value)&&S.value.dispose();for(let S of Object.values(y.userData&&y.userData.u||{}))S&&S.value&&S.value.isTexture&&!un.has(S.value)&&S.value.dispose();y.dispose()}}),Q.renderLists.dispose();for(let m of Sn)m.remove()}return{R:p,idx:p.idx,frame:_g,measure:eu,hopView:sf,dispose:Og,start:Ng,ukaz:yf,zahrat:Ig,zahratAsync:Dg,prekresli:Ug,zpet(){Kl(Xn,.9),ce=!0},regionNa(m,y){let S=K?1:Math.min(tt/1440,Z/900),D=null,U=1;for(let q of Is){se.copy(q.v).project(Je);let at=Math.hypot((se.x+1)/2*tt-m,(1-se.y)/2*Z-y)/(q.rad*S+12);at<U&&(U=at,D=q.id)}return D},poloha:()=>[...Je.position.toArray().map(m=>+m.toFixed(4)),+(Xn?Xn.d:0).toFixed(3),Fa],get prilet(){return ka},get VLAST(){return Xn},get svetlo(){return Lr},get KV0(){return yn[0]},get flyU(){return Me.u},get drew(){return Fa},get kd(){return Tn.k},get klid(){return Tn.k>=1&&!Un.on&&!Me.tw&&is-Un.t0>Un.dur*1e3+150},get stoji(){return!ni.on&&!Me.tw&&!Un.on&&!rn.on}}}function pl(p){let M=ke,L=I[bn],k=M.flyU>.5,rt=k?M.hopView(M.R.id,L.id):null,ct=(ie.tok||0)+1;Object.assign(ie,{on:!0,t0:p,dur:(k?1.1:.3)*1,v0:{...M.VLAST,t:M.VLAST.t.clone()},v1:k?rt||M.KV0:M.VLAST,k:0,k0:0,zpet:0,snap:0,inside:!!rt,ceka:!0,el:0,tok:ct}),i.classList.remove("ccs-unhop"),i.classList.add("ccs-hop");let vt=()=>{ie.on&&ie.tok===ct&&ie.ceka&&(ie.ceka=!1,ie.el=0,ce=!0)};Y(L).then(vt,vt)}function ma(p){ie.on=!1,ie.k0=ie.k,ie.zpet=p,ie.snap=0,ke.zpet(),T()}function T(){i.classList.contains("ccs-hop")&&(i.classList.replace("ccs-hop","ccs-unhop"),setTimeout(()=>i.classList.remove("ccs-unhop"),600))}function G(){let p=Q.domElement;Lt.width=p.width,Lt.height=p.height,Lt.getContext("2d").drawImage(p,0,0),Lt.classList.add("ccs-on")}let et=0;function nt(){et=performance.now(),Lt.classList.remove("ccs-on"),setTimeout(()=>{Lt.classList.contains("ccs-on")||(Lt.width=Lt.height=1)},600)}async function W(){let p=ke;ie.busy=!0;let M=I[bn],L=null,k=null;if(Fn&&Fn.R===M){k=Fn,Fn=null,p.dispose(),cn(M);try{qt("start "+M.id,()=>k.start({from:p.R.id,inside:ie.inside,svetlo:p.svetlo}))}catch(rt){_e(rt);return}return It(k)}for(;M!==p.R;){try{L=await Y(M)}catch(rt){console.error("Vzh\u016Fru do Rakouska: data regionu se nena\u010Detla",rt),M.chyba=performance.now()+8e3,L=null;break}if(I[bn]===M)break;M=I[bn],L=null}if(!L||M===p.R){ie.busy=!1,nt(),ma(performance.now());return}p.dispose(),Fn&&(Fn.dispose(),Fn=null),cn(M);try{k=qt("stavba+start "+M.id,()=>{let rt=pa(M,L);return rt.zahrat(),rt.start({from:p.R.id,inside:ie.inside,svetlo:p.svetlo}),rt})}catch(rt){_e(rt);return}It(k)}function It(p){let M=p.R;Object.assign(ie,{on:!1,k:0,k0:0,zpet:0,snap:0,busy:!1}),ke=p,ce=!0,ci=!0,st(M.idx),lt(M.idx);let L=()=>{if(ke!==p)return;if(p.drew<2){requestAnimationFrame(L);return}if(nt(),!p.prilet){setTimeout(()=>{ke===p&&!ie.on&&T()},200);return}let k=()=>{ke!==p||ie.on||(p.flyU>.12?T():requestAnimationFrame(k))};requestAnimationFrame(k)};requestAnimationFrame(L)}let qt=(p,M)=>M();function ae(){let p=ke.idx+1,M=I[p];!M||Fn&&Fn.R===M||Di||M.chyba>performance.now()||(Di=!0,Y(M).then(L=>ft(async()=>{let k=()=>$t||ie.on||ie.busy||ke.idx!==p-1||!Ni;if(k()){Di=!1;return}Fn&&(Fn.dispose(),Fn=null);let rt=null;try{let ct=Eo(M,L),vt=performance.now(),de,De=vt;for(;!(de=ct.next()).done;)performance.now()-vt>10&&(await Js(),vt=performance.now());if(rt=de.value,rt.ukaz(!1),k()){Di=!1,rt.dispose();return}}catch(ct){Di=!1,console.error("Vzh\u016Fru do Rakouska: dal\u0161\xED region se p\u0159edem nepostavil",ct);return}rt.zahratAsync().then(ct=>{if(Di=!1,!!ct){if($t||ie.on||ie.busy||ke.idx!==p-1||Fn){rt.dispose();return}ke.prekresli(),Fn=rt,ce=!0}}).catch(ct=>{Di=!1,rt.dispose(),console.error("Vzh\u016Fru do Rakouska: dal\u0161\xED region se p\u0159edem nepostavil",ct)})}),()=>{Di=!1}))}let $t=!1;function _e(p){console.error("Vzh\u016Fru do Rakouska: mapa skon\u010Dila",p),$t=!0,Rs=!1,cancelAnimationFrame(Ea),i.classList.remove("ccs-mapa-on","ccs-hop","ccs-unhop","ccs-krystaly","ccs-v-uvodu","ccs-v-kamdal","ccs-mapa-stoji"),i.classList.add("ccs-bez-mapy"),ga(-1),ti(!1);for(let M of l)M.style.opacity=M.style.visibility=""}let Kt=[],jt=[],We=new Map;function Ke(p){if(p&&p.typ==="region")return{reg:p.R.idx,SQ:1,KD:!1};if(p&&p.typ==="cesta")return{reg:p.R.idx,SQ:2+p.c.base+p.c.i,KD:!1};if(p&&p.typ==="kamdal")return{reg:p.R.idx,SQ:p.R.BANDN+1,KD:!0};if(p&&p.typ==="zaver"){let M=I[I.length-1];return{reg:M.idx,SQ:M.BANDN+1,KD:!!M.kamdal}}return{reg:0,SQ:0,KD:!1}}function cn(p){let M=Ke(Kt[dn]);M.reg===p.idx?(Ui=M.SQ,Ni=M.KD):(Ui=p.idx>0?1:0,Ni=!1)}function $e(){let p=Math.max(0,document.documentElement.scrollHeight-innerHeight);return Kt.map(M=>{let L=M.el.getBoundingClientRect(),k=fe(Math.round(L.top+scrollY-bt),0,p),rt=fe(Math.round(L.bottom+scrollY-innerHeight),0,p);return{F:M,A:k,B:rt,lo:Math.min(k,rt),hi:Math.max(k,rt)}})}function Ge(p,M){let L=ya();for(let rt=0;rt<p.length;rt++)if(M>=p[rt].lo-L&&M<=p[rt].hi+L)return{i:rt,ve:!0};let k=0;for(;k<p.length&&p[k].lo<=M;)k++;return{i:k,ve:!1}}let re=(p,M)=>{let L=0,k=1/0;return p.forEach((rt,ct)=>{let vt=M<rt.lo?rt.lo-M:M>rt.hi?M-rt.hi:0;vt<k&&(k=vt,L=ct)}),L};function Qn(p,M,L){let k=p[M]&&p[M].F.typ,rt=p[L]&&p[L].F.typ,ct=(vt,de)=>k===vt&&rt===de||k===de&&rt===vt;return ct("uvod","prehled")?L>M?1.5:1.4:ct("prehled","region")?L>M?1.1:1.2:ct("kamdal","region")?1.3:1}let Ze=36,li=()=>Math.max(160,Z-Xt-16),Ss=()=>K?Math.max(160,innerHeight-bt-Z-24-Ze):li(),Wn=()=>la(bs());function*bs(){if(xn){for(let{sec:k}of jt)k.classList.add("ccs-mer"),k.style.setProperty("--ccs-hd","0px");let p=jt.map(k=>Math.max(0,...k.karty.map(rt=>{let ct=rt.querySelector(".ccs-misto-hd");return ct?ct.offsetHeight:0})));yield,jt.forEach((k,rt)=>k.sec.style.setProperty("--ccs-hd",p[rt]+"px"));let M=jt.map(k=>Math.max(...k.karty.map(rt=>rt.offsetHeight))),L=Ss();jt.forEach((k,rt)=>{k.sec.classList.remove("ccs-mer"),k.sec.style.setProperty("--ccs-dh",Math.round(Math.min(M[rt],L))+"px")}),yield}Sm()}function nn(p){let M=p.karty.length,L=document.activeElement;p.sec.dataset.ccsIndex=String(p.i),p.sec.classList.toggle("ccs-posledni",xn&&p.i===M-1),p.karty.forEach((k,rt)=>{let ct=rt-p.i;ct===0?k.removeAttribute("data-ccs-za"):k.dataset.ccsZa=ct<0?"-1":String(Math.min(ct,4)),k.classList.toggle("ccs-aktivni",ct===0),k.inert=ct!==0}),p.sipL&&(p.sipL.disabled=p.i===0,p.sipR.disabled=p.i===M-1,L===p.sipL&&p.sipL.disabled?p.sipR.focus({preventScroll:!0}):L===p.sipR&&p.sipR.disabled&&p.sipL.focus({preventScroll:!0}))}function ti(p){xn=p;for(let M of jt)if(M.ovl&&(M.ovl.hidden=!p),p)nn(M);else{M.sec.classList.remove("ccs-posledni"),ml(M),M.sec.classList.remove("ccs-napoveda");for(let L of M.karty)L.removeAttribute("data-ccs-za"),L.inert=!1;M.sec.style.removeProperty("--ccs-dh"),M.sec.style.removeProperty("--ccs-hd")}}let Es=matchMedia("(prefers-reduced-motion: reduce)"),Dn={D:420,E:"cubic-bezier(.22, .68, .26, 1)"},Ei=(p,M)=>`translate(${p.toFixed(1)}px, 0px) scale(${M.toFixed(4)})`,wi=Ei(0,1),wo=p=>Ei(-.5*p.karty[0].offsetWidth,.92);function xm(p,M){let L=getComputedStyle(p.sec),k=fe(M,1,3),rt=parseFloat(L.getPropertyValue("--ccs-zx"+k))||0,ct=parseFloat(L.getPropertyValue("--ccs-zs"+k))||1,vt=p.karty[0].offsetWidth;return Ei(rt+(1-ct)*vt,ct)}let tr=new Map;function ml(p){let M=tr.get(p);if(tr.delete(p),M)for(let L of M)L.cancel()}function ym(p,M,L){let k=L>M,rt=p.karty[M],ct=p.karty[L],vt=new Map;for(let pn of tr.get(p)||[]){let wn=pn.effect&&pn.effect.target;if(wn&&!vt.has(wn)){let xi=getComputedStyle(wn);vt.set(wn,[xi.transform,+xi.opacity])}}let de=pn=>pn===0?wi:pn<0?wo(p):xm(p,pn),De=p.karty.map((pn,wn)=>de(wn-M));if(ml(p),p.sec.classList.contains("ccs-napoveda")&&p.sec.classList.remove("ccs-napoveda"),p.i=L,nn(p),Es.matches||!ct.animate)return;let Sn=[],Ve="visible",sn=(pn,wn,xi)=>{let mn=vt.get(pn);return mn?[mn[0]!=="none"?mn[0]:wi,mn[1]]:[De[wn],xi]},Ti=(pn,wn,xi)=>{Sn.push(pn.animate(wn,{duration:Dn.D,easing:Dn.E,fill:"backwards",...xi}))};p.karty.forEach((pn,wn)=>{let xi=wn-M,mn=wn-L;if(xi<0&&mn<0)return;let[ei,tn]=sn(pn,wn,xi<0?0:1);pn===rt&&k?Ti(pn,[{transform:ei,opacity:tn,visibility:Ve},{opacity:tn,offset:.4,visibility:Ve},{transform:wo(p),opacity:0,visibility:Ve}]):pn===ct&&!k?Ti(pn,[{transform:ei,opacity:tn,visibility:Ve},{opacity:1,offset:.5},{transform:wi,opacity:1}]):mn<0?Ti(pn,[{transform:ei,opacity:tn,visibility:Ve},{transform:ei,opacity:0,visibility:Ve}],{duration:Dn.D*.5,easing:"linear"}):xi<0?Ti(pn,[{transform:de(mn),opacity:0},{transform:de(mn),opacity:1}],{duration:Dn.D*.6,delay:Dn.D*.25,easing:"linear"}):Ti(pn,[{transform:ei,opacity:tn},{transform:de(mn),opacity:1}])}),tr.set(p,Sn),Promise.all(Sn.map(pn=>pn.finished)).then(()=>{tr.get(p)===Sn&&tr.delete(p)},()=>{})}let er={c:null,t:0};function vm(p){let M=er.c;if(!M)return;let L=Kt[dn];if(!L||L.c!==M||M.i!==0||!xn){er.c=null;return}if(!bl()||tr.has(M)){er.t=p;return}p-er.t<350||(er.c=null,!Es.matches&&(M.sec.classList.contains("ccs-napoveda")&&(M.sec.classList.remove("ccs-napoveda"),M.sec.offsetWidth),M.sec.classList.add("ccs-napoveda"),clearTimeout(M.napT),M.napT=setTimeout(()=>M.sec.classList.remove("ccs-napoveda"),1600)))}function ws(p,M,{anim:L=!0}={}){if(M=fe(M,0,p.karty.length-1),M===p.i)return!1;let k=p.karty[p.i],rt=k.contains(document.activeElement);L&&xn?ym(p,p.i,M):(ml(p),p.sec.classList.contains("ccs-napoveda")&&p.sec.classList.remove("ccs-napoveda"),p.i=M,nn(p)),L&&K&&Cd();let ct=p.karty[M];if(rt&&(ct.hasAttribute("tabindex")||ct.setAttribute("tabindex","-1"),ct.focus({preventScroll:!0})),ct.scrollTop&&(ct.scrollTop=0),Ar(ct),xn&&!K&&!Bt.on&&Rs){let vt=Kt.findIndex(de=>de.c===p);if(vt===dn){let de=$e()[vt];scrollY>de.lo+2&&gi(de.lo,.45,!0)}}return ci=!0,ce=!0,!0}function ga(p){let M=Kt[dn],L=Kt[p];return dn=p,M&&M.akt&&M.akt.classList.remove("ccs-aktivni"),L&&L.akt&&L.akt.classList.add("ccs-aktivni"),i.classList.toggle("ccs-v-kamdal",!!L&&L.typ==="kamdal"),M}let To={n:-1,z:-1,i:0};function _m(p){let M=p&&p.R?"#"+p.R.sec.id:"",L=location.hash;if(!(L===M||L&&!L.startsWith("#ccs-")))try{history.replaceState(history.state,"",location.pathname+location.search+M)}catch{}}function bd(p){let M=dn,L=ga(p),k=Kt[p];if(_m(k),ts=!!k&&k.typ==="cesta",ts){let vt=To.n===p&&To.z===M&&Math.abs(p-M)===1?To.i:0,de=k.c.vstup??vt;k.c.vstup=null,ws(k.c,de,{anim:!1}),de===0&&(er.c=k.c,er.t=performance.now())}if(L&&L.typ==="cesta"&&L.c.i>0?Object.assign(To,{n:M,z:p,i:L.c.i}):To.n=-1,k)for(let vt of k.el.querySelectorAll(".ccs-karta"))vt.scrollTop&&(vt.scrollTop=0),Ar(vt);let rt=L&&Ke(L),ct=Ke(k);rt&&rt.reg===ct.reg&&Math.abs(ct.SQ-rt.SQ)>1&&(Qs=!0)}i.addEventListener("click",p=>{let M=p.target instanceof Element&&p.target.closest(".ccs-dal");if(M&&xn&&!$t){let rt=Kt.findIndex(vt=>vt.c&&vt.c.ovl&&vt.c.ovl.contains(M)),ct=$e();rt>=0&&ct[rt+1]&&(Le.used=!0,gi(ct[rt+1].lo,Qn(ct,rt,rt+1),!1));return}let L=p.target instanceof Element&&p.target.closest(".ccs-sip");if(!L||!xn||$t)return;let k=jt.find(rt=>rt.ovl&&rt.ovl.contains(L));k&&ws(k,k.i+(L.classList.contains("ccs-sip-l")?-1:1))}),ye.addEventListener("click",p=>{let M=p.target instanceof Element&&p.target.closest("[data-ccs-misto]"),L=Kt[dn];if(!M||!xn||!L||L.typ!=="cesta")return;let k=L.c.karty.findIndex(rt=>rt.dataset.misto===M.dataset.ccsMisto);k>0&&ws(L.c,k)});let Ed=()=>{let p=Kt[dn];return!$t&&!!ke&&!!p&&p.typ==="prehled"&&ke.flyU<.2&&!ie.on},wd=p=>{let M=p.target instanceof Element&&p.target.closest(".ccs-m-rp[data-ccs-region]");if(M)return M.dataset.ccsRegion;let L=Pe.getBoundingClientRect();return ke.regionNa(p.clientX-L.left,p.clientY-L.top)};Pe.addEventListener("click",p=>{if(p.button!==0||!Ed())return;let M=I.find(L=>L.id===wd(p));M&&(i.dispatchEvent(new CustomEvent("ccs-akce")),xn?yl(M.karta):xl(M.karta))}),Pe.addEventListener("mousemove",p=>{let M=Ed()&&wd(p)?"pointer":"";Pe.style.cursor!==M&&(Pe.style.cursor=M)},{passive:!0});let Mm=n(r.querySelector('[data-popisek="cist"]')),Ao=[...i.querySelectorAll(".ccs-region .ccs-karta")],Td=24,Sm=()=>Ao.forEach(Ar);function Ar(p){let M=xn&&!p.dataset.ccsZa&&p.scrollHeight-p.scrollTop-p.clientHeight>Td;M!==p.classList.contains("ccs-vic")&&p.classList.toggle("ccs-vic",M);let L=M&&p.querySelector(":scope > .ccs-rg-hlava"),k=!!L&&L.getBoundingClientRect().bottom>p.getBoundingClientRect().bottom-30;k!==p.classList.contains("ccs-cist-tma")&&p.classList.toggle("ccs-cist-tma",k)}for(let p of Ao){let M=Ce("button",{type:"button",class:"ccs-cist","aria-label":Mm,html:"<span>"+oa("dolu",14,"currentColor",2.4)+"</span>"});M.addEventListener("click",L=>{L.stopPropagation(),p.scrollBy({top:p.clientHeight*.75,behavior:"smooth"})}),p.append(M),p.addEventListener("scroll",()=>{p._st=performance.now(),Ar(p)},{passive:!0})}i.addEventListener("click",()=>{xn&&(requestAnimationFrame(()=>Ao.forEach(Ar)),setTimeout(()=>Ao.forEach(Ar),450))});let Ad=p=>xn&&p instanceof Element?p.closest(".ccs-svet .ccs-karta:not([data-ccs-za])"):null,gl=(p,M)=>!!p&&(M>0?p.scrollHeight-p.scrollTop-p.clientHeight>Td:p.scrollTop>2),bm=()=>{let p=Kt[dn];return!p||!xn?null:p.typ==="cesta"?p.c.karty[p.c.i]:p.akt&&p.akt.matches(".ccs-karta")?p.akt:null},Rd=!1,Cd=()=>{Rd||(Rd=!0,i.classList.add("ccs-swiped"))},nr=null,Ro=!1,xa=-1,Em=(p,M,L)=>{let{i:k,ve:rt}=Ge(p,M),ct=p.length;if(rt){let vt=k+L;return vt>=0&&vt<ct}return L>0?k<ct:k>0};function wm(p){if(Bt.on){p===Bt.dir&&(performance.now()-Bt.t0)/Bt.D>.5&&(Bt.fronta=p);return}_a(p,scrollY,$e(),!0,0)}i.addEventListener("touchstart",p=>{if(nr=null,!K||!xn||!Co()||p.touches.length!==1||!(p.target instanceof Element))return;let M=p.touches[0];nr={x:M.clientX,y:M.clientY,t0:performance.now(),sc:Ad(p.target),druh:"",hotovo:!1}},{passive:!0}),i.addEventListener("touchmove",p=>{let M=nr;if(!M)return;if(p.touches.length!==1){nr=null;return}let L=p.touches[0],k=L.clientX-M.x,rt=L.clientY-M.y,ct=Math.abs(k),vt=Math.abs(rt);if(!M.druh){if(Math.max(ct,vt)<6)return;ct>vt?M.druh="strana":(M.dir=rt<0?1:-1,M.druh=gl(M.sc,M.dir)?"text":Em($e(),Bt.on?Bt.p1:scrollY,M.dir)?"patro":"web")}if(!(M.druh==="text"||M.druh==="web")&&(p.cancelable&&p.preventDefault(),!M.hotovo))if(M.druh==="strana"&&ct>=50&&ct>1.3*vt){M.hotovo=!0;let de=Kt[dn];de&&de.typ==="cesta"&&ws(de.c,de.c.i+(k<0?1:-1))!==!1&&Cd()}else M.druh==="patro"&&vt>=50&&vt>1.3*ct&&(M.hotovo=!0,Ro=!0,M.sc&&M.sc._st>M.t0-450||wm(M.dir))},{passive:!1}),i.addEventListener("touchend",()=>{nr=null,Ro=!1},{passive:!0}),i.addEventListener("touchcancel",()=>{nr=null},{passive:!0});let Ts=null;i.addEventListener("touchstart",p=>{let M=xn&&!K&&p.touches.length===1&&p.target instanceof Element&&p.target.closest("section.ccs-cesta"),L=M&&jt.find(k=>k.sec===M);Ts=L?{c:L,x:p.touches[0].clientX,y:p.touches[0].clientY}:null},{passive:!0}),i.addEventListener("touchend",p=>{if(!Ts)return;let M=p.changedTouches[0],L=M.clientX-Ts.x,k=M.clientY-Ts.y;Math.abs(L)>50&&Math.abs(L)>1.6*Math.abs(k)&&ws(Ts.c,Ts.c.i+(L<0?1:-1)),Ts=null},{passive:!0});let Rr=u&&{domu:u.querySelector(".ccs-menu-domu"),domuOn:!1,pol:I.map(p=>{let M=u.querySelector(`li[data-region="${p.id}"]`),L=M&&M.querySelector(".ccs-menu-b");return L?{R:p,a:L,bar:M.querySelector(".ccs-menu-pr i"),on:!1,p:-1}:null}).filter(Boolean)},Pd=(p,M)=>{M?p.setAttribute("aria-current","true"):p.removeAttribute("aria-current")};function Tm(p){if(!Rr)return;let M=I[bn],L=bn===0&&p===0;Rr.domu&&L!==Rr.domuOn&&(Rr.domuOn=L,Pd(Rr.domu,L));for(let k of Rr.pol){let rt=!L&&k.R===M;if(rt!==k.on&&(k.on=rt,Pd(k.a,rt)),rt&&k.bar){let ct=fe((p-1)/Math.max(1,M.KARTY.length-1));Math.abs(ct-k.p)>.001&&(k.p=ct,k.bar.style.transform=`scaleX(${ct.toFixed(3)})`)}}}let Id=p=>{let M=p&&i.querySelector("#"+CSS.escape(p));return M&&M.matches(".ccs-region")&&M.querySelector(".ccs-karta-region")||M},Ld=p=>{p.hasAttribute("tabindex")||p.setAttribute("tabindex","-1"),p.focus({preventScroll:!0})};function xl(p){Bt.on=!1,Bt.fronta=0,ir(Am(p,parseFloat(getComputedStyle(p).scrollMarginTop)||0)),Bt.st=null,Bt.yk=-1,Ld(p)}function yl(p,M=!1){let L=Kt.findIndex(vt=>vt.el.contains(p));if(L<0){xl(p);return}let k=Kt[L],rt=$e(),ct=re(rt,Bt.on?Bt.p1:scrollY);if(Bt.fronta=0,k.typ==="cesta"){let vt=Math.max(0,k.c.karty.indexOf(p));L===dn?ws(k.c,vt):k.c.vstup=vt}L===ct?!Bt.on&&(scrollY<rt[L].lo-2||scrollY>rt[L].hi+2)&&gi(rt[L].lo,.5,!0):!M&&Math.abs(L-ct)===1&&Co()&&(K||!Cr)?(Le.used=!0,gi(rt[L].lo,Qn(rt,ct,L),!1)):(Bt.on=!1,ir(rt[L].lo),Bt.st=rt[L].lo,Bt.yk=-1),ci=!0,requestAnimationFrame(()=>requestAnimationFrame(()=>Ld(p.inert&&k.typ==="cesta"?k.el:p)))}if(i.addEventListener("click",p=>{if($t||p.defaultPrevented||p.button!==0||p.metaKey||p.ctrlKey||p.shiftKey||p.altKey)return;let M=p.target.closest('a[href^="#ccs-"]');if(!M||!i.contains(M))return;let L=Id(decodeURIComponent(M.getAttribute("href").slice(1)));if(!L)return;p.preventDefault(),xn?yl(L):xl(L);let k=M.closest(".ccs-menu-reg");k&&k.classList.add("ccs-menu-zavri")}),u)for(let p of u.querySelectorAll(".ccs-menu-reg"))p.addEventListener("mouseleave",()=>p.classList.remove("ccs-menu-zavri")),p.addEventListener("focusout",M=>{p.contains(M.relatedTarget)||p.classList.remove("ccs-menu-zavri")});let Bt={on:!1,p0:0,p1:0,t0:0,D:1,dobeh:!1,set:0,end:0,st:null,ts:0,yk:-1,est:0,dir:0,fronta:0},Le={t:-1e9,dir:0,r:[],peak:0,pad:!1,t0:0,used:!0,pix:!1},As={od:-1e9,do:-1e9},Am=(p,M)=>Math.round(scrollY+p.getBoundingClientRect().top-M),ya=()=>Math.max(12,.03*innerHeight);function Dd(p,M){let L=Math.abs(p),k=Math.sign(p),rt=M-Le.t,ct=L/Math.max(8,Math.min(rt,100)),vt=Le.r,de=Le.t<As.do&&M>As.od&&As.od-Le.t<250,De=rt>200&&!de||k!==Le.dir;if(!De&&Le.pad&&M-Le.t0>250&&L>=10){let Sn=vt[vt.length-1]||0,Ve=vt[vt.length-2]||0,sn=vt[vt.length-3]||Ve;ct>Sn&&Sn>Ve&&ct>=1.8*Math.min(Sn,Ve,sn)&&(De=!0)}return De&&(Le.r=[],Le.peak=0,Le.pad=!1,Le.t0=M,Le.used=!1,Le.pix=!1),Le.t=M,Le.dir=k,Le.r.push(ct),Le.r.length>6&&Le.r.shift(),ct>Le.peak?Le.peak=ct:ct<.6*Le.peak&&(Le.pad=!0),De}let Cr=Md&&!matchMedia("(any-pointer: fine)").matches,va=p=>{Cr=p,i.classList.contains("ccs-ruka")!==p&&i.classList.toggle("ccs-ruka",p)};va(Cr),addEventListener("touchstart",()=>{va(!0),Ro=!1},{passive:!0,capture:!0}),addEventListener("pointerdown",p=>va(p.pointerType==="touch"),{passive:!0,capture:!0});for(let p of["wheel","keydown"])addEventListener(p,()=>va(!1),{passive:!0,capture:!0});let Co=()=>Rs&&!$t,ir=p=>{try{scrollTo({top:p,behavior:"instant"})}catch{scrollTo(0,p)}};function gi(p,M,L){let k=scrollY;if(p=Math.round(p),Bt.dir=Math.sign(p-k),Math.abs(p-k)<2){ir(p),Bt.on=!1,Bt.end=performance.now(),Bt.st=p;return}Object.assign(Bt,{on:!0,p0:k,p1:p,t0:performance.now(),D:M*1e3,dobeh:L,set:k}),ci=!0}function Rm(p){if(Math.abs(scrollY-Bt.set)>60&&!(Cr&&Ro)){Bt.on=!1,Bt.fronta=0,ci=!0;return}let M=fe((p-Bt.t0)/Bt.D),L=Bt.dobeh?1-(1-M)**3:$s(M);if(Bt.set=Math.round(Mn(Bt.p0,Bt.p1,L)),ir(Bt.set),ci=!0,M>=1){Bt.on=!1,Bt.end=p,Bt.st=Bt.p1;let k=Bt.fronta;Bt.fronta=0,k&&Co()&&_a(k,scrollY,$e(),!0,0)}}function vl(p,M,L){return M?(Bt.est=(Le.r.length<=1?p:M>0?Math.max(Bt.est,p):Math.min(Bt.est,p))+M,(M>0?Bt.est<L:Bt.est>L)?(Le.pix=!0,!1):(Le.used=!0,gi(L,fe(.2+.5*Math.abs(L-p)/innerHeight,.25,.6),!0),!0)):!1}function _a(p,M,L,k,rt,ct=!1){if(!k)return!0;let vt=ya(),de=L.length,{i:De,ve:Sn}=Ge(L,M);if(Sn){let Ve=L[De];if(p>0?M>=Ve.B-vt:M<=Ve.A+vt){let sn=De+p;return sn<0||sn>=de?!1:ct&&Le.pix?(Le.used=!0,gi(p>0?Ve.B:Ve.A,.25,!0),!0):(Le.used=!0,gi(L[sn].lo,Qn(L,De,sn),!1),!0)}return vl(M,rt,p>0?Ve.B:Ve.A)}if(p>0){if(De>=de)return!1;if(De===0)return vl(M,rt,L[0].lo)}else{if(De===0)return!1;if(De>=de)return vl(M,rt,L[de-1].hi)}return Le.used=!0,gi(p>0?L[De].lo:L[De-1].hi,.6,!0),!0}let Ma={t:-1e9,dir:0,r:[],peak:0,pad:!1,t0:0,used:!0,pix:!1},Sa=0;function Cm(p,M){let L={...Le};Object.assign(Le,Ma);try{return Dd(p,M)}finally{Object.assign(Ma,Le),Object.assign(Le,L)}}function Pm(p){let M=Kt[dn];if(!xn||!M||M.typ!=="cesta")return!1;p.preventDefault();let L=p.deltaX*(p.deltaMode===1?33:p.deltaMode===2?innerWidth:1);return Cm(L,p.timeStamp||performance.now())&&(Sa=0),Sa+=L,!Ma.used&&!Bt.on&&Math.abs(Sa)>=24&&(Ma.used=!0,ws(M.c,M.c.i+Math.sign(Sa))),!0}i.addEventListener("wheel",p=>{if(!Co()||p.ctrlKey)return;if(Math.abs(p.deltaX)>Math.abs(p.deltaY)){Pm(p);return}let M=p.deltaY*(p.deltaMode===1?33:p.deltaMode===2?innerHeight:1),L=Math.sign(M);if(!L)return;let k=performance.now();k-sr>250&&k-As.do>50&&(As.od=sr,As.do=k);let rt=Dd(M,p.timeStamp||k);if(Bt.ts=k,Bt.on){p.preventDefault(),rt&&(Le.used=!0,L===Bt.dir&&(k-Bt.t0)/Bt.D>.5&&(Bt.fronta=L));return}if(!Le.used&&gl(Ad(p.target),L)){Le.pix=!0;return}_a(L,scrollY,$e(),!Le.used,M,!0)&&p.preventDefault()},{passive:!1}),document.addEventListener("keydown",p=>{if(!Co()||p.defaultPrevented||p.altKey||p.ctrlKey||p.metaKey)return;let M=p.key,L=p.target instanceof Element?p.target:null;if(L&&L.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])'))return;let k=0,rt=0;if(M==="ArrowDown"||M==="PageDown"||M===" "&&!p.shiftKey)k=1;else if(M==="ArrowUp"||M==="PageUp"||M===" "&&p.shiftKey)k=-1;else if(M==="ArrowRight"||M==="ArrowLeft")rt=M==="ArrowRight"?1:-1;else return;if(M===" "&&L&&L.closest('button, summary, [role="button"]'))return;let ct=$e(),vt=Bt.on?Bt.p1:scrollY,de=ya();if(vt<ct[0].lo-de||vt>ct[ct.length-1].hi+de)return;if(rt){let sn=Kt[dn];xn&&sn&&sn.typ==="cesta"&&(p.preventDefault(),ws(sn.c,sn.c.i+rt));return}if(Bt.on){p.preventDefault(),k===Bt.dir&&(performance.now()-Bt.t0)/Bt.D>.5&&(Bt.fronta=k);return}{let sn=bm();if(gl(sn,k)){p.preventDefault(),sn.scrollBy({top:k*(M==="ArrowDown"||M==="ArrowUp"?100:sn.clientHeight*.75),behavior:"smooth"});return}}let{i:De,ve:Sn}=Ge(ct,vt),Ve=ct[De];if(Sn&&(k>0?vt<Ve.B-de:vt>Ve.A+de)){p.preventDefault();let sn=M==="ArrowDown"||M==="ArrowUp"?100:.85*(innerHeight-bt);gi(k>0?Math.min(Ve.B,vt+sn):Math.max(Ve.A,vt-sn),.35,!0);return}_a(k,vt,ct,!0,0)&&p.preventDefault()});function Im(p){if(p-Bt.ts<180)return;let M=Math.round(scrollY);if(M===Bt.yk)return;Bt.yk=M;let L=$e(),k=ya(),{i:rt,ve:ct}=Ge(L,M);if(Cr&&Ro&&Bt.st!==null){let sn=L[re(L,Bt.st)];if(M<sn.lo-k||M>sn.hi+k){gi(sn.lo,.5,!0);return}}if(ct||rt===0||rt>=L.length){Bt.st=M;return}let vt=L[rt-1],de=L[rt],De=Bt.st,Sn=De!==null&&De<=vt.hi+k,Ve=De!==null&&De>=de.lo-k;Sn||Ve?gi(Sn?de.lo:vt.hi,Qn(L,rt-1,rt),!1):gi(M-vt.hi<de.lo-M?vt.hi:de.lo,.5,!0)}let ba=0,_l=null,Ml=!1,Sl=-1;function Lm(){_.step(ba),!Ml&&_.ready&&(Ml=!0,i.classList.add("ccs-krystaly"));let p=ba<.9;p!==_l&&(_l=p,i.classList.toggle("ccs-v-uvodu",p));let M=+(1-ge(.04,.3,ba)).toFixed(3);if(M!==Sl){Sl=M;for(let L of l)L.style.opacity=M,L.style.visibility=M>0?"":"hidden"}}let bl=()=>!Bt.on&&!ie.on&&!ie.busy&&!!ke&&ke.stoji,Ud=!1;function Dm(p){let M=t;if(M.pust(!0),M.dir<=0||Bt.on)return;let L=$e(),k=re(L,scrollY);!Kt[k]||Kt[k].typ!=="uvod"||!L[k+1]||(Object.assign(Le,{t:M.t||p,t0:M.t0||p,dir:1,r:[],peak:0,pad:!1,used:!0,pix:!1}),gi(L[k+1].lo,Qn(L,k,k+1),!1))}let Rs=!1,Ea=0,sr=performance.now();function Nd(p){if(!Rs)return;Ea=requestAnimationFrame(Nd),p-sr>250&&(As.od=sr,As.do=p),ue=p-sr;let M=Math.min(.05,ue/1e3);sr=p,ie.on&&!ie.ceka&&!ie.busy&&(ie.el+=ot()),Bt.on?Rm(p):(K||!Cr)&&Im(p),vm(p),t&&!t.hotovo&&Dm(p);{let rt=bl();rt!==Ud&&(Ud=rt,i.classList.toggle("ccs-mapa-stoji",rt))}if(ci){ci=!1;{let rt=$e(),ct=re(rt,Bt.on?Bt.p1:scrollY);ct!==dn&&bd(ct);let vt=Ke(Kt[ct]);bn=vt.reg,bn===ke.idx&&(Ui=vt.SQ,Ni=vt.KD),Tm(vt.SQ),_&&!K&&Kt[0].typ==="uvod"&&rt.length>1&&(ba=fe((scrollY-rt[0].lo)/Math.max(1,rt[1].lo-rt[0].lo)))}ke&&ke.flyU<.2&&(ce=!0)}if(_&&!K&&Lm(),ie.busy)return;ie.on?bn===ke.idx&&ma(p):bn!==ke.idx&&!(I[bn].chyba>p)&&pl(p);let L=0;ke.frame(p,M);let k=0;Ni&&!ie.on&&ke.klid&&p-Bt.ts>600&&ae(),ie.snap===1&&(ie.snap=2,G(),setTimeout(W,0))}let Pr=(()=>{let p=location.hash&&decodeURIComponent(location.hash.slice(1)),M=p&&p.startsWith("ccs-")?Id(p):null;if(M){let k=M.getBoundingClientRect();if(k.bottom>bt&&k.top<innerHeight)return{el:M,odkaz:!0}}if(scrollY<4)return null;let L=[...i.querySelectorAll(".ccs-uvod, .ccs-prehled, .ccs-karta")].find(k=>k.getBoundingClientRect().bottom>bt+1);return L?{el:L,y:L.getBoundingClientRect().top}:null})(),El=Ce("div",{class:"ccs-svet-obsah"});(a||o).before(O);let wl=(p,M)=>{let L=Ce("div",{class:"ccs-patro ccs-patro-"+M});return p.before(L),L.append(p),L},Od=wl(o,"prehled");a&&Kt.push({el:a,akt:a,typ:"uvod"}),Kt.push({el:Od,akt:o,typ:"prehled"});for(let p of I){Kt.push({el:wl(p.karta,"region"),akt:p.karta,typ:"region",R:p});let M=0;for(let L of p.CESTY){let k=L.sec.querySelector(".ccs-balicek-ovl");Object.assign(L,{R:p,base:M,karty:[L.karta,...L.mista],i:0,vstup:null,ovl:k,sipL:k&&k.querySelector(".ccs-sip-l"),sipR:k&&k.querySelector(".ccs-sip-r")}),M+=L.karty.length,jt.push(L);for(let rt of L.karty)We.set(rt,L);pt&&L.sec.append(pt.cloneNode(!0)),Kt.push({el:L.sec,akt:L.sec,typ:"cesta",R:p,c:L})}p.BANDN=M,p.kamdal&&Kt.push({el:wl(p.kamdal,"kamdal"),akt:p.kamdal,typ:"kamdal",R:p})}{let p=i.querySelector(".ccs-zaver");p&&Kt.push({el:p,akt:p,typ:"zaver"})}El.append(...a?[a]:[],Od,r,...d),u&&O.append(u),O.append(Pe,El),K&&a&&O.before(a),(_||R)&&i.classList.add("ccs-v-uvodu"),i.classList.add("ccs-mapa-on");function Um(p){if(K=p,Bt.on=!1,Bt.fronta=0,a&&(p?O.before(a):El.prepend(a)),p&&R&&(R.zastav(),R=null),p){i.classList.remove("ccs-krystaly","ccs-v-uvodu"),_l=null,Ml=!1,Sl=-1;for(let M of l)M.style.opacity=M.style.visibility="";_&&_.step(1)}else!_&&!R&&c&&(_=da(i,c,Wt));for(let M of Ao)M.scrollTop&&(M.scrollTop=0),M.classList.remove("ccs-vic","ccs-cist-tma");nr=Ts=null,xa=dn,ga(-1),ti(!0),ts=!1}let Fd="",Nm=()=>[Math.max(1,Pe.clientWidth),Math.max(1,Pe.clientHeight),Nt?u.getBoundingClientRect().height:-1].join();function Po(p=!1){if($t)return;Sd()!==K&&Um(!K),tt=Math.max(1,Pe.clientWidth),Z=Math.max(1,Pe.clientHeight),bt=parseFloat(getComputedStyle(Pe).top)||0,Dt=K?8:ee(tt),O.style.setProperty("--ccs-ol",Dt+"px");let M=!K||dn>=0&&(()=>{let L=$e()[dn];return!!L&&scrollY>=L.lo-2&&scrollY<=L.hi+2})();if(h.style.setProperty("--ccs-vh",innerHeight+"px"),ca(i,bt),K)Nt=null,Xt=8;else if(u){let L=u.getBoundingClientRect(),k=Pe.getBoundingClientRect(),rt=(parseFloat(getComputedStyle(u).top)||bt)-bt;Nt=[L.left-k.left,rt,L.right-k.left,rt+L.height],Xt=Math.round(Nt[3]+10)}if(Ut=K?Z:0,O.style.setProperty("--ccs-sl",ze(tt)+"px"),O.style.setProperty("--ccs-top",Xt+"px"),O.style.setProperty("--ccs-volno",li()+"px"),Q.setSize(tt,Z,!1),_&&!K&&_.layout(tt,Z),ke&&ke.measure(),p!==!0&&Wn(),Fd=[tt,Z,Nt?Nt[3]-Nt[1]:-1].join(),M&&Rs&&!Bt.on&&dn>=0){let L=$e()[dn];L&&(scrollY<L.lo-2||scrollY>L.hi+2)&&(ir(L.lo),Bt.st=L.lo)}if(xa>=0){let L=$e(),k=Rs&&L[xa];xa=-1,k&&scrollY>=L[0].lo-2&&scrollY<=L[L.length-1].hi+2&&(ir(k.lo),Bt.st=k.lo)}ci=!0,ce=!0}ti(!0),Pr?Po():(Po(!0),await Js(),await Er(bs()));let Bd=new ResizeObserver(()=>{Nm()!==Fd&&Po()});if(Bd.observe(Pe),u&&Bd.observe(u),Pr)if(Pr.odkaz)yl(Pr.el,!0);else{scrollBy(0,Pr.el.getBoundingClientRect().top-Pr.y);let p=$e(),M=re(p,scrollY);t&&Kt[M]&&Kt[M].typ==="uvod"&&scrollY>p[M].lo+4?t.dir=1:ir(p[M].lo)}{{let M=$e(),L=re(M,scrollY);bd(L);let k=Ke(Kt[L]);bn=k.reg,Ui=k.SQ,Ni=k.KD,Qs=!1}let p=bn;try{await Js();let M=p===Ft?he:await Y(I[p]),L=await Er(Eo(I[p],M));await L.zahratAsync(),await Js(),ke=L,ke.start(null)}catch(M){throw ga(-1),ti(!1),i.classList.remove("ccs-v-kamdal","ccs-krystaly","ccs-v-uvodu"),M}st(p),lt(p)}let kd=()=>{ci=!0,Bt.ts=performance.now()};addEventListener("scroll",kd,{passive:!0}),addEventListener("resize",()=>{kd(),Sd()!==K?Po():requestAnimationFrame(Po)},{passive:!0}),document.fonts&&document.fonts.status!=="loaded"&&document.fonts.ready.then(()=>{ce=!0,Wn()}),R&&(K?R.zastav():(_=R,_.presun(Wt),_.layout(tt,Z)),R=null);let zd=!1,Vd=()=>{let p=zd&&!document.hidden&&!$t;p!==Rs&&(Rs=p,p?(sr=performance.now(),ce=!0,ci=!0,Ea=requestAnimationFrame(Nd)):cancelAnimationFrame(Ea))};new IntersectionObserver(p=>{zd=p[p.length-1].isIntersecting,Vd()},{rootMargin:"100px 0px"}).observe(O),document.addEventListener("visibilitychange",Vd)}var cS="vzhuru-do-rakouska";var lS='a[href], button, summary, [role="button"], input, select, textarea, [data-ccs-misto]';function mm(i){let t=i.dataset.embedId||cS,e=[...i.querySelectorAll(".ccs-prehled, .ccs-karta-region, .ccs-cesta, .ccs-kamdal")],n=e.length,s={},r=new Set,o=0,a=0,c=-1,l=0,u=!1,h=!1,f=()=>performance.now(),g=C=>Math.max(0,Math.round((f()-C)/100)/10),v=C=>{try{let j=window.dataLayer;j&&typeof j.push=="function"&&j.push({...C,embed_id:t})}catch{}},E=()=>{s.v||(s.v=1,o=f(),v({event:"cc_embed_view"}))},x=()=>{if(s.i)return;s.i=1,a=f();let C={event:"cc_embed_interact"};s.v&&(C.seconds_to_interact=g(o)),v(C)},d=()=>{if(s.c)return;s.c=1;let C={event:"cc_embed_complete"};s.i?C.seconds=g(a):s.v&&(C.seconds=g(o)),v(C)},I=()=>parseFloat(getComputedStyle(i).getPropertyValue("--cc-header-h"))||0;function P(C){let j=i.querySelector(".ccs-aktivni:is(.ccs-uvod, .ccs-prehled, .ccs-karta-region, .ccs-cesta, .ccs-kamdal, .ccs-zaver)");if(j)return e.indexOf(j);let Y=C+(innerHeight-C)/2;for(let st=0;st<n;st++){let ft=e[st].getBoundingClientRect();if(ft.height>0&&ft.top<=Y&&ft.bottom>Y)return st}return-1}function w(){l=0;let C=P(I());if(C!==c){X(C);return}C<0||r.has(C)||(r.add(C),v({event:"cc_embed_step",step:C+1,steps_total:n}),C===n-1&&(u=!0),u&&r.size>=3&&d())}function X(C){c=C,clearTimeout(l),l=C>=0&&!r.has(C)?setTimeout(w,700):0}function N(){h=!1;let C=I(),j=innerHeight-C;if(j<=0)return;if(!s.v){let st=i.getBoundingClientRect();Math.min(st.bottom,innerHeight)-Math.max(st.top,C)>=.3*Math.min(j,st.height)&&E()}let Y=P(C);Y!==c&&X(Y)}let F=()=>{h||(h=!0,requestAnimationFrame(N))};addEventListener("scroll",F,{passive:!0}),addEventListener("resize",F,{passive:!0}),document.readyState==="complete"?F():addEventListener("load",F,{once:!0}),F();let z=null,A=C=>{if(C.type==="pointerdown"&&(z=C.pointerType==="mouse"?null:[C.clientX,C.clientY]),s.i||!(C.target instanceof Element))return;let j=C.target.closest(lS);!j||!i.contains(j)||C.type==="keydown"&&!(C.key==="Enter"||C.key===" "&&!j.matches("a[href]"))||C.type==="pointerdown"&&(C.pointerType!=="mouse"||C.button)||C.type==="pointerup"&&C.pointerType!=="mouse"&&z&&Math.hypot(C.clientX-z[0],C.clientY-z[1])>10||x()};for(let C of["pointerdown","pointerup","click","keydown"])i.addEventListener(C,A,!0);i.addEventListener("ccs-akce",x);let b=C=>{if(C.type==="auxclick"&&C.button!==1)return;let j=C.target instanceof Element&&C.target.closest("a[href]");if(!j||!i.contains(j))return;let Y;try{Y=new URL(j.href,location.href)}catch{return}!/^https?:$/.test(Y.protocol)||Y.host===location.host||(x(),v({event:"cc_embed_link",link_url:Y.href}))};i.addEventListener("click",b,!0),i.addEventListener("auxclick",b,!0)}var gm=document.querySelector(".cc-special");gm&&uS(gm);function uS(i){i.classList.add("ccs-js"),ca(i);{let n=innerWidth;addEventListener("resize",()=>{i.classList.contains("ccs-mapa-on")||innerWidth===n&&matchMedia("(max-width: 719px)").matches||(n=innerWidth,ca(i))},{passive:!0})}xS(i),yS(i),gS(i),vS(i),_S(i);try{mm(i)}catch(n){console.error("Vzh\u016Fru do Rakouska: m\u011B\u0159en\xED se nespustilo",n)}let t=dS(i),e=pS(i);fS(async()=>{if(!await mS()){t.pust(!1),i.classList.add("ccs-bez-mapy");return}pm(i,t,e).catch(n=>{t.pust(!1),console.error("Vzh\u016Fru do Rakouska: mapa se nespustila",n),i.classList.remove("ccs-mapa-on"),i.classList.add("ccs-bez-mapy")})})}var hS=1500;function dS(i){let t=i.querySelector(".ccs-uvod"),e={dir:0,dy:0,t:0,t0:0,hotovo:!1,cas:0,pust(){}};if(!t||matchMedia("(prefers-reduced-motion: reduce)").matches)return e.hotovo=!0,e;let n=()=>{let a=t.getBoundingClientRect();return a.top>-4&&a.top<innerHeight*.5},s=(a,c)=>{a.preventDefault(),e.dir=1,e.dy+=c,e.cas||(e.cas=setTimeout(()=>e.pust(!1),hS));let l=a.timeStamp||performance.now();e.t0||(e.t0=l),e.t=l},r=a=>{e.hotovo||a.ctrlKey||a.deltaY<=0||Math.abs(a.deltaX)>Math.abs(a.deltaY)||!n()||s(a,a.deltaY*(a.deltaMode===1?33:a.deltaMode===2?innerHeight:1))},o=a=>{e.hotovo||a.defaultPrevented||a.altKey||a.ctrlKey||a.metaKey||a.target instanceof Element&&a.target.closest("input, textarea, select, button, summary, [contenteditable]")||(a.key==="ArrowDown"||a.key==="PageDown"||a.key===" "&&!a.shiftKey)&&n()&&s(a,innerHeight*.8)};return i.addEventListener("wheel",r,{passive:!1}),document.addEventListener("keydown",o),e.pust=a=>{e.hotovo||(e.hotovo=!0,clearTimeout(e.cas),i.removeEventListener("wheel",r),document.removeEventListener("keydown",o),!a&&e.dy&&(scrollBy(0,e.dy),e.dir=0,e.dy=0))},e}function fS(i){let t=!1,e=()=>{t||(t=!0,i())},n=()=>{requestAnimationFrame(()=>setTimeout(e,0)),setTimeout(e,500)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",n,{once:!0}):n()}function pS(i){let t=i.querySelector(".ccs-uvod .ccs-uvod-foto img");if(!t||matchMedia("(prefers-reduced-motion: reduce)").matches||matchMedia("(max-width: 719px)").matches)return null;try{let e=da(i,t,null);return e.samostatne(),e}catch(e){return console.error("Vzh\u016Fru do Rakouska: sn\xEDh v \xFAvodu se nespustil",e),null}}async function mS(){if(matchMedia("(prefers-reduced-motion: reduce)").matches||typeof createImageBitmap!="function")return!1;if(await om())return!0;try{let i=document.createElement("canvas").getContext("webgl2");if(!i)return!1;let t=i.getExtension("WEBGL_lose_context");return t&&t.loseContext(),!0}catch{return!1}}function gS(i){let t=[...i.querySelectorAll(".ccs-cisla")];if(!t.length)return;let e=s=>{s.classList.remove("ccs-cisla-2");let r=[...s.querySelectorAll("li > span")].some(o=>o.offsetHeight>parseFloat(getComputedStyle(o).lineHeight)*1.5);s.classList.toggle("ccs-cisla-2",r)},n=()=>t.forEach(e);if(n(),document.fonts&&document.fonts.ready.then(n),"ResizeObserver"in window){let s=new WeakMap,r=new ResizeObserver(o=>{for(let a of o){let c=Math.round(a.contentRect.width);s.get(a.target)!==c&&(s.set(a.target,c),e(a.target))}});t.forEach(o=>r.observe(o))}else addEventListener("resize",n,{passive:!0})}function xS(i){for(let t of i.querySelectorAll("[data-ccs-sbalit]")){let e=t.querySelector(".ccs-box-t"),n=t.querySelector(".ccs-sbal-tx");if(!e||!n||!n.id)continue;let s=document.createElement("span");s.className="ccs-sbal-sip",s.setAttribute("aria-hidden","true"),s.innerHTML='<svg class="ccs-ik" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6"/></svg>',t.append(s),t.classList.add("ccs-sbal"),e.tabIndex=0,e.setAttribute("role","button"),e.setAttribute("aria-expanded","false"),e.setAttribute("aria-controls",n.id);let r=()=>{let o=!t.classList.contains("ccs-otevreno");n.style.maxHeight=n.offsetHeight+"px",t.classList.toggle("ccs-otevreno",o),e.setAttribute("aria-expanded",String(o)),n.offsetHeight,n.style.maxHeight=o?n.scrollHeight+"px":""};t.addEventListener("click",o=>{o.target.closest("a")||r()}),e.addEventListener("keydown",o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),o.stopPropagation(),r())})}}function yS(i){for(let t of i.querySelectorAll("a[data-ccs-video]"))t.setAttribute("aria-expanded","false"),t.addEventListener("click",e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;e.preventDefault();let n=t.nextElementSibling;if(n&&n.classList.contains("ccs-video")){n.remove(),t.setAttribute("aria-expanded","false");return}let s=document.createElement("div");s.className="ccs-video";let r=document.createElement("iframe");r.src=t.dataset.ccsVideo,r.title=t.textContent.trim(),r.loading="lazy",r.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",r.allowFullscreen=!0,r.referrerPolicy="strict-origin-when-cross-origin",s.append(r),t.after(s),t.setAttribute("aria-expanded","true");let o=t.closest(".ccs-karta");if(o&&o.scrollHeight>o.clientHeight+1){let a=o.getBoundingClientRect(),c=s.getBoundingClientRect(),l=c.bottom-a.bottom+60;l>0&&o.scrollBy({top:Math.min(l,c.top-a.top-8),behavior:"smooth"})}})}function vS(i){if(!("MutationObserver"in window)||!("IntersectionObserver"in window))return;let t=matchMedia("(prefers-reduced-motion: reduce)"),e=new WeakMap,n=new WeakSet,s=c=>c.classList.contains("ccs-aktivni"),r=c=>{if(n.has(c)||c.classList.contains("ccs-dl-hop")||!s(c)||!e.get(c)||t.matches)return;let l=c.querySelector(".ccs-dve"),u=performance.now(),h=null,f=0,g=u;n.add(c);let v=E=>{if(!s(c)||!e.get(c)){n.delete(c);return}let x=l.getBoundingClientRect().top;h!==null&&Math.abs(x-h)<.5?f++:(f=0,g=E),h=x;let d=!i.classList.contains("ccs-mapa-on")||i.classList.contains("ccs-mapa-stoji");if((f<2||E-g<120||!d)&&E-u<8e3){requestAnimationFrame(v);return}n.delete(c),c.classList.add("ccs-dl-hop")};requestAnimationFrame(v)},o=new IntersectionObserver(c=>{for(let l of c){let u=l.target.closest(".ccs-karta-region");e.set(u,l.intersectionRatio>=.95),r(u)}},{threshold:[0,.95]}),a=new MutationObserver(c=>{for(let l of c){let u=l.target;s(u)?r(u):u.classList.contains("ccs-dl-hop")&&u.classList.remove("ccs-dl-hop")}});for(let c of i.querySelectorAll("article.ccs-karta-region")){let l=c.querySelector(".ccs-dve");!l||!l.querySelector("a.ccs-dlazdice")||(o.observe(l),a.observe(c,{attributes:!0,attributeFilter:["class"]}))}}function _S(i){let t=i.querySelector(".ccs-uvod-foto"),e=i.querySelector(".ccs-uvod-box"),n=i.querySelector(".ccs-uvod");if(!t||!e||!n||!t.querySelector(".ccs-kredit")||!("ResizeObserver"in window))return;let s=matchMedia("(max-width: 719px)"),r=()=>{if(!s.matches){t.style.removeProperty("--ccs-kr-b");return}let a=t.getBoundingClientRect(),c=e.getBoundingClientRect();a.height&&t.style.setProperty("--ccs-kr-b",Math.round(Math.max(10,Math.min(a.height-32,a.bottom-c.top+10)))+"px")},o=new ResizeObserver(r);o.observe(n),o.observe(e),s.addEventListener&&s.addEventListener("change",r),r()}
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
