var Gg=0,Ef=1,Wg=2;var tl=1,Xg=2,ps=3,Ys=0,ti=1,Vi=2,Xs=0,ho=1,wf=2,Tf=3,Af=4,qg=5,gr=100,Yg=101,Kg=102,Zg=103,$g=104,Jg=200,jg=201,Qg=202,t0=203,Nu=204,Ou=205,e0=206,n0=207,i0=208,s0=209,r0=210,o0=211,a0=212,c0=213,l0=214,Fu=0,Bu=1,ku=2,go=3,zu=4,Vu=5,Hu=6,Gu=7,Up=0,u0=1,h0=2,qs=0,d0=1,f0=2,p0=3,jh=4,m0=5,g0=6,x0=7;var Np=300,xo=301,yo=302,Wu=303,Xu=304,el=306,qu=1e3,yr=1001,Yu=1002,Ti=1003,y0=1004;var Va=1005;var Ui=1006,ru=1007;var gs=1008;var _s=1009,Op=1010,Fp=1011,na=1012,Qh=1013,vr=1014,Ji=1015,ca=1016,td=1017,ed=1018,vo=1020,Bp=35902,kp=1021,zp=1022,wi=1023,Vp=1024,Hp=1025,fo=1026,_o=1027,nd=1028,id=1029,Gp=1030,sd=1031;var rd=1033,gc=33776,xc=33777,yc=33778,vc=33779,Ku=35840,Zu=35841,$u=35842,Ju=35843,ju=36196,Qu=37492,th=37496,eh=37808,nh=37809,ih=37810,sh=37811,rh=37812,oh=37813,ah=37814,ch=37815,lh=37816,uh=37817,hh=37818,dh=37819,fh=37820,ph=37821,_c=36492,mh=36494,gh=36495,Wp=36283,xh=36284,yh=36285,vh=36286;var Mc=2300,_h=2301,ou=2302,Rf=2400,Cf=2401,Pf=2402;var v0=3200,_0=3201;var Xp=0,M0=1,Hi="",jn="srgb",bo="srgb-linear",nl="linear",an="srgb";var Xr=7680;var If=519,S0=512,b0=513,E0=514,qp=515,w0=516,T0=517,A0=518,R0=519,Mh=35044;var Lf="300 es",xs=2e3,Sc=2001,Ks=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Df=1234567,Qo=Math.PI/180,ia=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]+"-"+$n[t&255]+$n[t>>8&255]+"-"+$n[t>>16&15|64]+$n[t>>24&255]+"-"+$n[e&63|128]+$n[e>>8&255]+"-"+$n[e>>16&255]+$n[e>>24&255]+$n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]).toLowerCase()}function Qn(i,t,e){return Math.max(t,Math.min(e,i))}function od(i,t){return(i%t+t)%t}function C0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function P0(i,t,e){return i!==t?(e-i)/(t-i):0}function ta(i,t,e){return(1-e)*i+e*t}function I0(i,t,e,n){return ta(i,t,1-Math.exp(-e*n))}function L0(i,t=1){return t-Math.abs(od(i,t*2)-t)}function D0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function U0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function N0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function O0(i,t){return i+Math.random()*(t-i)}function F0(i){return i*(.5-Math.random())}function B0(i){i!==void 0&&(Df=i);let t=Df+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function k0(i){return i*Qo}function z0(i){return i*ia}function V0(i){return(i&i-1)===0&&i!==0}function H0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function G0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function W0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),g=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*_,c*g,a*l);break;case"YXY":i.set(c*g,a*u,c*_,a*l);break;case"ZYZ":i.set(c*_,c*g,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Yp={DEG2RAD:Qo,RAD2DEG:ia,generateUUID:ys,clamp:Qn,euclideanModulo:od,mapLinear:C0,inverseLerp:P0,lerp:ta,damp:I0,pingpong:L0,smoothstep:D0,smootherstep:U0,randInt:N0,randFloat:O0,randFloatSpread:F0,seededRandom:B0,degToRad:k0,radToDeg:z0,isPowerOfTwo:V0,ceilPowerOfTwo:H0,floorPowerOfTwo:G0,setQuaternionFromProperEuler:W0,normalize:rn,denormalize:Gi},Ce=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ie=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],g=n[5],_=n[8],E=s[0],x=s[3],d=s[6],I=s[1],L=s[4],w=s[7],X=s[2],O=s[5],F=s[8];return r[0]=o*E+a*I+c*X,r[3]=o*x+a*L+c*O,r[6]=o*d+a*w+c*F,r[1]=l*E+u*I+h*X,r[4]=l*x+u*L+h*O,r[7]=l*d+u*w+h*F,r[2]=f*E+g*I+_*X,r[5]=f*x+g*L+_*O,r[8]=f*d+g*w+_*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,g=l*r-o*c,_=e*h+n*f+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/_;return t[0]=h*E,t[1]=(s*l-u*n)*E,t[2]=(a*n-s*o)*E,t[3]=f*E,t[4]=(u*e-s*c)*E,t[5]=(s*r-a*e)*E,t[6]=g*E,t[7]=(n*c-l*e)*E,t[8]=(o*e-n*r)*E,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(au.makeScale(t,e)),this}rotate(t){return this.premultiply(au.makeRotation(-t)),this}translate(t,e){return this.premultiply(au.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},au=new Ie;function Kp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function bc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function X0(){let i=bc("canvas");return i.style.display="block",i}var Uf={};function Jo(i){i in Uf||(Uf[i]=!0,console.warn(i))}function q0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Y0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function K0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ke={enabled:!0,workingColorSpace:bo,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===an&&(i.r=vs(i.r),i.g=vs(i.g),i.b=vs(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===an&&(i.r=po(i.r),i.g=po(i.g),i.b=po(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hi?nl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function vs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function po(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nf=[.64,.33,.3,.6,.15,.06],Of=[.2126,.7152,.0722],Ff=[.3127,.329],Bf=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kf=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ke.define({[bo]:{primaries:Nf,whitePoint:Ff,transfer:nl,toXYZ:Bf,fromXYZ:kf,luminanceCoefficients:Of,workingColorSpaceConfig:{unpackColorSpace:jn},outputColorSpaceConfig:{drawingBufferColorSpace:jn}},[jn]:{primaries:Nf,whitePoint:Ff,transfer:an,toXYZ:Bf,fromXYZ:kf,luminanceCoefficients:Of,outputColorSpaceConfig:{drawingBufferColorSpace:jn}}});var qr,Sh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qr===void 0&&(qr=bc("canvas")),qr.width=t.width,qr.height=t.height;let n=qr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=qr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=bc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vs(e[n]/255)*255):e[n]=vs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Z0=0,Ec=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=ys(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cu(s[o].image)):r.push(cu(s[o]))}else r=cu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function cu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $0=0,ei=class i extends Ks{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=yr,s=yr,r=Ui,o=gs,a=wi,c=_s,l=i.DEFAULT_ANISOTROPY,u=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=ys(),this.name="",this.source=new Ec(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Np)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qu:t.x=t.x-Math.floor(t.x);break;case yr:t.x=t.x<0?0:1;break;case Yu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qu:t.y=t.y-Math.floor(t.y);break;case yr:t.y=t.y<0?0:1;break;case Yu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=Np;ei.DEFAULT_ANISOTROPY=1;var Ze=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],g=c[5],_=c[9],E=c[2],x=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-E)<.01&&Math.abs(_-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+E)<.1&&Math.abs(_+x)<.1&&Math.abs(l+g+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(l+1)/2,w=(g+1)/2,X=(d+1)/2,O=(u+f)/4,F=(h+E)/4,z=(_+x)/4;return L>w&&L>X?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=O/n,r=F/n):w>X?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=O/s,r=z/s):X<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(X),n=F/r,s=z/r),this.set(n,s,r,e),this}let I=Math.sqrt((x-_)*(x-_)+(h-E)*(h-E)+(f-u)*(f-u));return Math.abs(I)<.001&&(I=1),this.x=(x-_)/I,this.y=(h-E)/I,this.z=(f-u)/I,this.w=Math.acos((l+g+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bh=class extends Ks{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ei(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ec(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wi=class extends bh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},wc=class extends ei{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eh=class extends ei{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zs=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],g=r[o+1],_=r[o+2],E=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=g,t[e+2]=_,t[e+3]=E;return}if(h!==E||c!==f||l!==g||u!==_){let x=1-a,d=c*f+l*g+u*_+h*E,I=d>=0?1:-1,L=1-d*d;if(L>Number.EPSILON){let X=Math.sqrt(L),O=Math.atan2(X,d*I);x=Math.sin(x*O)/X,a=Math.sin(a*O)/X}let w=a*I;if(c=c*x+f*w,l=l*x+g*w,u=u*x+_*w,h=h*x+E*w,x===1-a){let X=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=X,l*=X,u*=X,h*=X}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],g=r[o+2],_=r[o+3];return t[e]=a*_+u*h+c*g-l*f,t[e+1]=c*_+u*f+l*h-a*g,t[e+2]=l*_+u*g+a*f-c*h,t[e+3]=u*_-a*h-c*f-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),g=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*g*_,this._y=l*g*h-f*u*_,this._z=l*u*_+f*g*h,this._w=l*u*h-f*g*_;break;case"YXZ":this._x=f*u*h+l*g*_,this._y=l*g*h-f*u*_,this._z=l*u*_-f*g*h,this._w=l*u*h+f*g*_;break;case"ZXY":this._x=f*u*h-l*g*_,this._y=l*g*h+f*u*_,this._z=l*u*_+f*g*h,this._w=l*u*h-f*g*_;break;case"ZYX":this._x=f*u*h-l*g*_,this._y=l*g*h+f*u*_,this._z=l*u*_-f*g*h,this._w=l*u*h+f*g*_;break;case"YZX":this._x=f*u*h+l*g*_,this._y=l*g*h+f*u*_,this._z=l*u*_-f*g*h,this._w=l*u*h-f*g*_;break;case"XZY":this._x=f*u*h-l*g*_,this._y=l*g*h-f*u*_,this._z=l*u*_+f*g*h,this._w=l*u*h+f*g*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(u-c)*g,this._y=(r-l)*g,this._z=(o-s)*g}else if(n>a&&n>h){let g=2*Math.sqrt(1+n-a-h);this._w=(u-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+l)/g}else if(a>h){let g=2*Math.sqrt(1+a-n-h);this._w=(r-l)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+u)/g}else{let g=2*Math.sqrt(1+h-n-a);this._w=(o-s)/g,this._x=(r+l)/g,this._y=(c+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let g=1-e;return this._w=g*o+e*this._w,this._x=g*n+e*this._x,this._y=g*s+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lu.copy(this).projectOnVector(t),this.sub(lu)}reflect(t){return this.sub(lu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lu=new V,zf=new Zs,mi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bi):Bi.fromBufferAttribute(r,o),Bi.applyMatrix4(t.matrixWorld),this.expandByPoint(Bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(t.matrixWorld),this.union(Ha)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bi),Bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ho),Ga.subVectors(this.max,Ho),Yr.subVectors(t.a,Ho),Kr.subVectors(t.b,Ho),Zr.subVectors(t.c,Ho),Fs.subVectors(Kr,Yr),Bs.subVectors(Zr,Kr),lr.subVectors(Yr,Zr);let e=[0,-Fs.z,Fs.y,0,-Bs.z,Bs.y,0,-lr.z,lr.y,Fs.z,0,-Fs.x,Bs.z,0,-Bs.x,lr.z,0,-lr.x,-Fs.y,Fs.x,0,-Bs.y,Bs.x,0,-lr.y,lr.x,0];return!uu(e,Yr,Kr,Zr,Ga)||(e=[1,0,0,0,1,0,0,0,1],!uu(e,Yr,Kr,Zr,Ga))?!1:(Wa.crossVectors(Fs,Bs),e=[Wa.x,Wa.y,Wa.z],uu(e,Yr,Kr,Zr,Ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ls=[new V,new V,new V,new V,new V,new V,new V,new V],Bi=new V,Ha=new mi,Yr=new V,Kr=new V,Zr=new V,Fs=new V,Bs=new V,lr=new V,Ho=new V,Ga=new V,Wa=new V,ur=new V;function uu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ur.fromArray(i,r);let a=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),c=t.dot(ur),l=e.dot(ur),u=n.dot(ur);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var J0=new mi,Go=new V,hu=new V,gi=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):J0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Go.subVectors(t,this.center);let e=Go.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Go,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Go.copy(t.center).add(hu)),this.expandByPoint(Go.copy(t.center).sub(hu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},us=new V,du=new V,Xa=new V,ks=new V,fu=new V,qa=new V,pu=new V,Tc=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){du.copy(t).add(e).multiplyScalar(.5),Xa.copy(e).sub(t).normalize(),ks.copy(this.origin).sub(du);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Xa),a=ks.dot(this.direction),c=-ks.dot(Xa),l=ks.lengthSq(),u=Math.abs(1-o*o),h,f,g,_;if(u>0)if(h=o*c-a,f=o*a-c,_=r*u,h>=0)if(f>=-_)if(f<=_){let E=1/u;h*=E,f*=E,g=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),g=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),g=-h*h+f*(f+2*c)+l;else f<=-_?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),g=-h*h+f*(f+2*c)+l):f<=_?(h=0,f=Math.min(Math.max(-r,-c),r),g=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),g=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),g=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(du).addScaledVector(Xa,f),g}intersectSphere(t,e){us.subVectors(t.center,this.origin);let n=us.dot(this.direction),s=us.dot(us)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,n,s,r){fu.subVectors(e,t),qa.subVectors(n,t),pu.crossVectors(fu,qa);let o=this.direction.dot(pu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ks.subVectors(this.origin,t);let c=a*this.direction.dot(qa.crossVectors(ks,qa));if(c<0)return null;let l=a*this.direction.dot(fu.cross(ks));if(l<0||c+l>o)return null;let u=-a*ks.dot(pu);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class i{constructor(t,e,n,s,r,o,a,c,l,u,h,f,g,_,E,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,f,g,_,E,x)}set(t,e,n,s,r,o,a,c,l,u,h,f,g,_,E,x){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=g,d[7]=_,d[11]=E,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/$r.setFromMatrixColumn(t,0).length(),r=1/$r.setFromMatrixColumn(t,1).length(),o=1/$r.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,g=o*h,_=a*u,E=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=g+_*l,e[5]=f-E*l,e[9]=-a*c,e[2]=E-f*l,e[6]=_+g*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,g=c*h,_=l*u,E=l*h;e[0]=f+E*a,e[4]=_*a-g,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=g*a-_,e[6]=E+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,g=c*h,_=l*u,E=l*h;e[0]=f-E*a,e[4]=-o*h,e[8]=_+g*a,e[1]=g+_*a,e[5]=o*u,e[9]=E-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,g=o*h,_=a*u,E=a*h;e[0]=c*u,e[4]=_*l-g,e[8]=f*l+E,e[1]=c*h,e[5]=E*l+f,e[9]=g*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,g=o*l,_=a*c,E=a*l;e[0]=c*u,e[4]=E-f*h,e[8]=_*h+g,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=g*h+_,e[10]=f-E*h}else if(t.order==="XZY"){let f=o*c,g=o*l,_=a*c,E=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+E,e[5]=o*u,e[9]=g*h-_,e[2]=_*h-g,e[6]=a*u,e[10]=E*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(j0,t,Q0)}lookAt(t,e,n){let s=this.elements;return bi.subVectors(t,e),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),zs.crossVectors(n,bi),zs.lengthSq()===0&&(Math.abs(n.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),zs.crossVectors(n,bi)),zs.normalize(),Ya.crossVectors(bi,zs),s[0]=zs.x,s[4]=Ya.x,s[8]=bi.x,s[1]=zs.y,s[5]=Ya.y,s[9]=bi.y,s[2]=zs.z,s[6]=Ya.z,s[10]=bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],g=n[13],_=n[2],E=n[6],x=n[10],d=n[14],I=n[3],L=n[7],w=n[11],X=n[15],O=s[0],F=s[4],z=s[8],A=s[12],b=s[1],C=s[5],J=s[9],Y=s[13],nt=s[2],gt=s[6],at=s[10],bt=s[14],K=s[3],Nt=s[7],Zt=s[11],ee=s[15];return r[0]=o*O+a*b+c*nt+l*K,r[4]=o*F+a*C+c*gt+l*Nt,r[8]=o*z+a*J+c*at+l*Zt,r[12]=o*A+a*Y+c*bt+l*ee,r[1]=u*O+h*b+f*nt+g*K,r[5]=u*F+h*C+f*gt+g*Nt,r[9]=u*z+h*J+f*at+g*Zt,r[13]=u*A+h*Y+f*bt+g*ee,r[2]=_*O+E*b+x*nt+d*K,r[6]=_*F+E*C+x*gt+d*Nt,r[10]=_*z+E*J+x*at+d*Zt,r[14]=_*A+E*Y+x*bt+d*ee,r[3]=I*O+L*b+w*nt+X*K,r[7]=I*F+L*C+w*gt+X*Nt,r[11]=I*z+L*J+w*at+X*Zt,r[15]=I*A+L*Y+w*bt+X*ee,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],g=t[14],_=t[3],E=t[7],x=t[11],d=t[15];return _*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*g-n*c*g)+E*(+e*c*g-e*l*f+r*o*f-s*o*g+s*l*u-r*c*u)+x*(+e*l*h-e*a*g-r*o*h+n*o*g+r*a*u-n*l*u)+d*(-s*a*u-e*c*h+e*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],g=t[11],_=t[12],E=t[13],x=t[14],d=t[15],I=h*x*l-E*f*l+E*c*g-a*x*g-h*c*d+a*f*d,L=_*f*l-u*x*l-_*c*g+o*x*g+u*c*d-o*f*d,w=u*E*l-_*h*l+_*a*g-o*E*g-u*a*d+o*h*d,X=_*h*c-u*E*c-_*a*f+o*E*f+u*a*x-o*h*x,O=e*I+n*L+s*w+r*X;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/O;return t[0]=I*F,t[1]=(E*f*r-h*x*r-E*s*g+n*x*g+h*s*d-n*f*d)*F,t[2]=(a*x*r-E*c*r+E*s*l-n*x*l-a*s*d+n*c*d)*F,t[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*g-n*c*g)*F,t[4]=L*F,t[5]=(u*x*r-_*f*r+_*s*g-e*x*g-u*s*d+e*f*d)*F,t[6]=(_*c*r-o*x*r-_*s*l+e*x*l+o*s*d-e*c*d)*F,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*g+e*c*g)*F,t[8]=w*F,t[9]=(_*h*r-u*E*r-_*n*g+e*E*g+u*n*d-e*h*d)*F,t[10]=(o*E*r-_*a*r+_*n*l-e*E*l-o*n*d+e*a*d)*F,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*g-e*a*g)*F,t[12]=X*F,t[13]=(u*E*s-_*h*s+_*n*f-e*E*f-u*n*x+e*h*x)*F,t[14]=(_*a*s-o*E*s-_*n*c+e*E*c+o*n*x-e*a*x)*F,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*f+e*a*f)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,g=r*u,_=r*h,E=o*u,x=o*h,d=a*h,I=c*l,L=c*u,w=c*h,X=n.x,O=n.y,F=n.z;return s[0]=(1-(E+d))*X,s[1]=(g+w)*X,s[2]=(_-L)*X,s[3]=0,s[4]=(g-w)*O,s[5]=(1-(f+d))*O,s[6]=(x+I)*O,s[7]=0,s[8]=(_+L)*F,s[9]=(x-I)*F,s[10]=(1-(f+E))*F,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=$r.set(s[0],s[1],s[2]).length(),o=$r.set(s[4],s[5],s[6]).length(),a=$r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ki.copy(this);let l=1/r,u=1/o,h=1/a;return ki.elements[0]*=l,ki.elements[1]*=l,ki.elements[2]*=l,ki.elements[4]*=u,ki.elements[5]*=u,ki.elements[6]*=u,ki.elements[8]*=h,ki.elements[9]*=h,ki.elements[10]*=h,e.setFromRotationMatrix(ki),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=xs){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),g,_;if(a===xs)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Sc)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=xs){let c=this.elements,l=1/(e-t),u=1/(n-s),h=1/(o-r),f=(e+t)*l,g=(n+s)*u,_,E;if(a===xs)_=(o+r)*h,E=-2*h;else if(a===Sc)_=r*h,E=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=E,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$r=new V,ki=new en,j0=new V(0,0,0),Q0=new V(1,1,1),zs=new V,Ya=new V,bi=new V,Vf=new en,Hf=new Zs,ji=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Qn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Qn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hf.setFromEuler(this),this.setFromQuaternion(Hf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ji.DEFAULT_ORDER="XYZ";var Ac=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tx=0,Gf=new V,Jr=new Zs,hs=new en,Ka=new V,Wo=new V,ex=new V,nx=new Zs,Wf=new V(1,0,0),Xf=new V(0,1,0),qf=new V(0,0,1),Yf={type:"added"},ix={type:"removed"},jr={type:"childadded",child:null},mu={type:"childremoved",child:null},Hn=class i extends Ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new ji,n=new Zs,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new en},normalMatrix:{value:new Ie}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ac,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.premultiply(Jr),this}rotateX(t){return this.rotateOnAxis(Wf,t)}rotateY(t){return this.rotateOnAxis(Xf,t)}rotateZ(t){return this.rotateOnAxis(qf,t)}translateOnAxis(t,e){return Gf.copy(t).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wf,t)}translateY(t){return this.translateOnAxis(Xf,t)}translateZ(t){return this.translateOnAxis(qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ka.copy(t):Ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(Wo,Ka,this.up):hs.lookAt(Ka,Wo,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),Jr.setFromRotationMatrix(hs),this.quaternion.premultiply(Jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yf),jr.child=t,this.dispatchEvent(jr),jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ix),mu.child=t,this.dispatchEvent(mu),mu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hs.multiply(t.parent.matrixWorld)),t.applyMatrix4(hs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yf),jr.child=t,this.dispatchEvent(jr),jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,t,ex),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,nx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),g=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Hn.DEFAULT_UP=new V(0,1,0);Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zi=new V,ds=new V,gu=new V,fs=new V,Qr=new V,to=new V,Kf=new V,xu=new V,yu=new V,vu=new V,_u=new Ze,Mu=new Ze,Su=new Ze,Gs=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zi.subVectors(t,e),s.cross(zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zi.subVectors(s,e),ds.subVectors(n,e),gu.subVectors(t,e);let o=zi.dot(zi),a=zi.dot(ds),c=zi.dot(gu),l=ds.dot(ds),u=ds.dot(gu),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,g=(l*c-a*u)*f,_=(o*u-a*c)*f;return r.set(1-g-_,_,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,fs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fs.x),c.addScaledVector(o,fs.y),c.addScaledVector(a,fs.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return _u.setScalar(0),Mu.setScalar(0),Su.setScalar(0),_u.fromBufferAttribute(t,e),Mu.fromBufferAttribute(t,n),Su.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(_u,r.x),o.addScaledVector(Mu,r.y),o.addScaledVector(Su,r.z),o}static isFrontFacing(t,e,n,s){return zi.subVectors(n,e),ds.subVectors(t,e),zi.cross(ds).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zi.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),zi.cross(ds).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Qr.subVectors(s,n),to.subVectors(r,n),xu.subVectors(t,n);let c=Qr.dot(xu),l=to.dot(xu);if(c<=0&&l<=0)return e.copy(n);yu.subVectors(t,s);let u=Qr.dot(yu),h=to.dot(yu);if(u>=0&&h<=u)return e.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Qr,o);vu.subVectors(t,r);let g=Qr.dot(vu),_=to.dot(vu);if(_>=0&&g<=_)return e.copy(r);let E=g*l-c*_;if(E<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(to,a);let x=u*_-g*h;if(x<=0&&h-u>=0&&g-_>=0)return Kf.subVectors(r,s),a=(h-u)/(h-u+(g-_)),e.copy(s).addScaledVector(Kf,a);let d=1/(x+E+f);return o=E*d,a=f*d,e.copy(n).addScaledVector(Qr,o).addScaledVector(to,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vs={h:0,s:0,l:0},Za={h:0,s:0,l:0};function bu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ge=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=jn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ke.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ke.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ke.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ke.workingColorSpace){if(t=od(t,1),e=Qn(e,0,1),n=Qn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=bu(o,r,t+1/3),this.g=bu(o,r,t),this.b=bu(o,r,t-1/3)}return Ke.toWorkingColorSpace(this,s),this}setStyle(t,e=jn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=jn){let n=Zp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}copyLinearToSRGB(t){return this.r=po(t.r),this.g=po(t.g),this.b=po(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=jn){return Ke.fromWorkingColorSpace(Jn.copy(this),t),Math.round(Qn(Jn.r*255,0,255))*65536+Math.round(Qn(Jn.g*255,0,255))*256+Math.round(Qn(Jn.b*255,0,255))}getHexString(t=jn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ke.workingColorSpace){Ke.fromWorkingColorSpace(Jn.copy(this),e);let n=Jn.r,s=Jn.g,r=Jn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(Jn.copy(this),e),t.r=Jn.r,t.g=Jn.g,t.b=Jn.b,t}getStyle(t=jn){Ke.fromWorkingColorSpace(Jn.copy(this),t);let e=Jn.r,n=Jn.g,s=Jn.b;return t!==jn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vs),this.setHSL(Vs.h+t,Vs.s+e,Vs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vs),t.getHSL(Za);let n=ta(Vs.h,Za.h,e),s=ta(Vs.s,Za.s,e),r=ta(Vs.l,Za.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new ge;ge.NAMES=Zp;var sx=0,Ms=class extends Ks{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=ys(),this.name="",this.blending=ho,this.side=Ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nu,this.blendDst=Ou,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=If,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ho&&(n.blending=this.blending),this.side!==Ys&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nu&&(n.blendSrc=this.blendSrc),this.blendDst!==Ou&&(n.blendDst=this.blendDst),this.blendEquation!==gr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==go&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==If&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ss=class extends Ms{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=Up,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Rn=new V,$a=new Ce,Ln=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mh,this.updateRanges=[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$a.fromBufferAttribute(this,e),$a.applyMatrix3(t),this.setXY(e,$a.x,$a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix3(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Gi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=rn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gi(e,this.array)),e}setX(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gi(e,this.array)),e}setY(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gi(e,this.array)),e}setW(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array),s=rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Mh&&(t.usage=this.usage),t}};var Rc=class extends Ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Cc=class extends Ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var En=class extends Ln{constructor(t,e,n){super(new Float32Array(t),e,n)}},rx=0,Di=new en,Eu=new Hn,eo=new V,Ei=new mi,Xo=new mi,Fn=new V,Gn=class i extends Ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kp(t)?Cc:Rc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Di.makeRotationFromQuaternion(t),this.applyMatrix4(Di),this}rotateX(t){return Di.makeRotationX(t),this.applyMatrix4(Di),this}rotateY(t){return Di.makeRotationY(t),this.applyMatrix4(Di),this}rotateZ(t){return Di.makeRotationZ(t),this.applyMatrix4(Di),this}translate(t,e,n){return Di.makeTranslation(t,e,n),this.applyMatrix4(Di),this}scale(t,e,n){return Di.makeScale(t,e,n),this.applyMatrix4(Di),this}lookAt(t){return Eu.lookAt(t),Eu.updateMatrix(),this.applyMatrix4(Eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new En(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Fn.addVectors(this.boundingBox.min,Ei.min),this.boundingBox.expandByPoint(Fn),Fn.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Fn)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Ei.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(Fn.addVectors(Ei.min,Xo.min),Ei.expandByPoint(Fn),Fn.addVectors(Ei.max,Xo.max),Ei.expandByPoint(Fn)):(Ei.expandByPoint(Xo.min),Ei.expandByPoint(Xo.max))}Ei.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Fn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Fn.fromBufferAttribute(a,l),c&&(eo.fromBufferAttribute(t,l),Fn.add(eo)),s=Math.max(s,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ln(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let z=0;z<n.count;z++)a[z]=new V,c[z]=new V;let l=new V,u=new V,h=new V,f=new Ce,g=new Ce,_=new Ce,E=new V,x=new V;function d(z,A,b){l.fromBufferAttribute(n,z),u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,z),g.fromBufferAttribute(r,A),_.fromBufferAttribute(r,b),u.sub(l),h.sub(l),g.sub(f),_.sub(f);let C=1/(g.x*_.y-_.x*g.y);isFinite(C)&&(E.copy(u).multiplyScalar(_.y).addScaledVector(h,-g.y).multiplyScalar(C),x.copy(h).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(C),a[z].add(E),a[A].add(E),a[b].add(E),c[z].add(x),c[A].add(x),c[b].add(x))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let z=0,A=I.length;z<A;++z){let b=I[z],C=b.start,J=b.count;for(let Y=C,nt=C+J;Y<nt;Y+=3)d(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let L=new V,w=new V,X=new V,O=new V;function F(z){X.fromBufferAttribute(s,z),O.copy(X);let A=a[z];L.copy(A),L.sub(X.multiplyScalar(X.dot(A))).normalize(),w.crossVectors(O,A);let C=w.dot(c[z])<0?-1:1;o.setXYZW(z,L.x,L.y,L.z,C)}for(let z=0,A=I.length;z<A;++z){let b=I[z],C=b.start,J=b.count;for(let Y=C,nt=C+J;Y<nt;Y+=3)F(t.getX(Y+0)),F(t.getX(Y+1)),F(t.getX(Y+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,u=new V,h=new V;if(t)for(let f=0,g=t.count;f<g;f+=3){let _=t.getX(f+0),E=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,E),o.fromBufferAttribute(e,x),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,E),l.fromBufferAttribute(n,x),a.add(u),c.add(u),l.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(E,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,g=e.count;f<g;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fn.fromBufferAttribute(t,e),Fn.normalize(),t.setXYZ(e,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),g=0,_=0;for(let E=0,x=c.length;E<x;E++){a.isInterleavedBufferAttribute?g=c[E]*a.data.stride+a.offset:g=c[E]*u;for(let d=0;d<u;d++)f[_++]=l[g++]}return new Ln(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],g=t(f,n);c.push(g)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let g=l[h];u.push(g.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,g=h.length;f<g;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zf=new en,hr=new Tc,Ja=new gi,$f=new V,ja=new V,Qa=new V,tc=new V,wu=new V,ec=new V,Jf=new V,nc=new V,_n=class extends Hn{constructor(t=new Gn,e=new Ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ec.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(wu.fromBufferAttribute(h,t),o?ec.addScaledVector(wu,u):ec.addScaledVector(wu.sub(e),u))}e.add(ec)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),hr.copy(t.ray).recast(t.near),!(Ja.containsPoint(hr.origin)===!1&&(hr.intersectSphere(Ja,$f)===null||hr.origin.distanceToSquared($f)>(t.far-t.near)**2))&&(Zf.copy(r).invert(),hr.copy(t.ray).applyMatrix4(Zf),!(n.boundingBox!==null&&hr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,E=f.length;_<E;_++){let x=f[_],d=o[x.materialIndex],I=Math.max(x.start,g.start),L=Math.min(a.count,Math.min(x.start+x.count,g.start+g.count));for(let w=I,X=L;w<X;w+=3){let O=a.getX(w),F=a.getX(w+1),z=a.getX(w+2);s=ic(this,d,t,n,l,u,h,O,F,z),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),E=Math.min(a.count,g.start+g.count);for(let x=_,d=E;x<d;x+=3){let I=a.getX(x),L=a.getX(x+1),w=a.getX(x+2);s=ic(this,o,t,n,l,u,h,I,L,w),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,E=f.length;_<E;_++){let x=f[_],d=o[x.materialIndex],I=Math.max(x.start,g.start),L=Math.min(c.count,Math.min(x.start+x.count,g.start+g.count));for(let w=I,X=L;w<X;w+=3){let O=w,F=w+1,z=w+2;s=ic(this,d,t,n,l,u,h,O,F,z),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),E=Math.min(c.count,g.start+g.count);for(let x=_,d=E;x<d;x+=3){let I=x,L=x+1,w=x+2;s=ic(this,o,t,n,l,u,h,I,L,w),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function ox(i,t,e,n,s,r,o,a){let c;if(t.side===ti?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ys,a),c===null)return null;nc.copy(a),nc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(nc);return l<e.near||l>e.far?null:{distance:l,point:nc.clone(),object:i}}function ic(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ja),i.getVertexPosition(c,Qa),i.getVertexPosition(l,tc);let u=ox(i,t,e,n,ja,Qa,tc,Jf);if(u){let h=new V;Gs.getBarycoord(Jf,ja,Qa,tc,h),s&&(u.uv=Gs.getInterpolatedAttribute(s,a,c,l,h,new Ce)),r&&(u.uv1=Gs.getInterpolatedAttribute(r,a,c,l,h,new Ce)),o&&(u.normal=Gs.getInterpolatedAttribute(o,a,c,l,h,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new V,materialIndex:0};Gs.getNormal(ja,Qa,tc,f.normal),u.face=f,u.barycoord=h}return u}var $s=class i extends Gn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,g=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new En(l,3)),this.setAttribute("normal",new En(u,3)),this.setAttribute("uv",new En(h,2));function _(E,x,d,I,L,w,X,O,F,z,A){let b=w/F,C=X/z,J=w/2,Y=X/2,nt=O/2,gt=F+1,at=z+1,bt=0,K=0,Nt=new V;for(let Zt=0;Zt<at;Zt++){let ee=Zt*C-Y;for(let ye=0;ye<gt;ye++){let re=ye*b-J;Nt[E]=re*I,Nt[x]=ee*L,Nt[d]=nt,l.push(Nt.x,Nt.y,Nt.z),Nt[E]=0,Nt[x]=0,Nt[d]=O>0?1:-1,u.push(Nt.x,Nt.y,Nt.z),h.push(ye/F),h.push(1-Zt/z),bt+=1}}for(let Zt=0;Zt<z;Zt++)for(let ee=0;ee<F;ee++){let ye=f+ee+gt*Zt,re=f+ee+gt*(Zt+1),j=f+(ee+1)+gt*(Zt+1),Dt=f+(ee+1)+gt*Zt;c.push(ye,re,Dt),c.push(re,j,Dt),K+=6}a.addGroup(g,K,A),g+=K,f+=bt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Mo(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ai(i){let t={};for(let e=0;e<i.length;e++){let n=Mo(i[e]);for(let s in n)t[s]=n[s]}return t}function ax(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $p(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ke.workingColorSpace}var il={clone:Mo,merge:ai},cx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xi=class extends Ms{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cx,this.fragmentShader=lx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mo(t.uniforms),this.uniformsGroups=ax(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Pc=class extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=xs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hs=new V,jf=new Ce,Qf=new Ce,ci=class extends Pc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ia*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ia*2*Math.atan(Math.tan(Qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z)}getViewSize(t,e){return this.getViewBounds(t,jf,Qf),e.subVectors(Qf,jf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},no=-90,io=1,wh=class extends Hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ci(no,io,t,e);s.layers=this.layers,this.add(s);let r=new ci(no,io,t,e);r.layers=this.layers,this.add(r);let o=new ci(no,io,t,e);o.layers=this.layers,this.add(o);let a=new ci(no,io,t,e);a.layers=this.layers,this.add(a);let c=new ci(no,io,t,e);c.layers=this.layers,this.add(c);let l=new ci(no,io,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===xs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Sc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let E=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=E,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ic=class extends ei{constructor(t,e,n,s,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:xo,super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Th=class extends Wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ic(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ui}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $s(5,5,5),r=new xi({name:"CubemapFromEquirect",uniforms:Mo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ti,blending:Xs});r.uniforms.tEquirect.value=e;let o=new _n(s,r),a=e.minFilter;return e.minFilter===gs&&(e.minFilter=Ui),new wh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Tu=new V,ux=new V,hx=new Ie,ms=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Tu.subVectors(n,e).cross(ux.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Tu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hx.getNormalMatrix(t),s=this.coplanarPoint(Tu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},dr=new gi,sc=new V,sa=class{constructor(t=new ms,e=new ms,n=new ms,s=new ms,r=new ms,o=new ms){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xs){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],f=s[7],g=s[8],_=s[9],E=s[10],x=s[11],d=s[12],I=s[13],L=s[14],w=s[15];if(n[0].setComponents(c-r,f-l,x-g,w-d).normalize(),n[1].setComponents(c+r,f+l,x+g,w+d).normalize(),n[2].setComponents(c+o,f+u,x+_,w+I).normalize(),n[3].setComponents(c-o,f-u,x-_,w-I).normalize(),n[4].setComponents(c-a,f-h,x-E,w-L).normalize(),e===xs)n[5].setComponents(c+a,f+h,x+E,w+L).normalize();else if(e===Sc)n[5].setComponents(a,h,E,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(t){return dr.center.set(0,0,0),dr.radius=.7071067811865476,dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(sc.x=s.normal.x>0?t.max.x:t.min.x,sc.y=s.normal.y>0?t.max.y:t.min.y,sc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Jp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function dx(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let g;if(l instanceof Float32Array)g=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=i.SHORT;else if(l instanceof Uint32Array)g=i.UNSIGNED_INT;else if(l instanceof Int32Array)g=i.INT;else if(l instanceof Int8Array)g=i.BYTE;else if(l instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((g,_)=>g.start-_.start);let f=0;for(let g=1;g<h.length;g++){let _=h[f],E=h[g];E.start<=_.start+_.count+1?_.count=Math.max(_.count,E.start+E.count-_.start):(++f,h[f]=E)}h.length=f+1;for(let g=0,_=h.length;g<_;g++){let E=h[g];i.bufferSubData(l,E.start*u.BYTES_PER_ELEMENT,u,E.start,E.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Lc=class i extends Gn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,g=[],_=[],E=[],x=[];for(let d=0;d<u;d++){let I=d*f-o;for(let L=0;L<l;L++){let w=L*h-r;_.push(w,-I,0),E.push(0,0,1),x.push(L/a),x.push(1-d/c)}}for(let d=0;d<c;d++)for(let I=0;I<a;I++){let L=I+l*d,w=I+l*(d+1),X=I+1+l*(d+1),O=I+1+l*d;g.push(L,w,O),g.push(w,X,O)}this.setIndex(g),this.setAttribute("position",new En(_,3)),this.setAttribute("normal",new En(E,3)),this.setAttribute("uv",new En(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},fx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,px=`#ifdef USE_ALPHAHASH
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
#endif`,mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vx=`#ifdef USE_AOMAP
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
#endif`,_x=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mx=`#ifdef USE_BATCHING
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
#endif`,Sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ex=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tx=`#ifdef USE_IRIDESCENCE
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
#endif`,Ax=`#ifdef USE_BUMPMAP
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
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ux=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ox=`#define PI 3.141592653589793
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
} // validated`,Fx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bx=`vec3 transformedNormal = objectNormal;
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
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,$x=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ty=`#ifdef USE_GRADIENTMAP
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
}`,ey=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ny=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sy=`uniform bool receiveShadow;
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
#endif`,ry=`#ifdef USE_ENVMAP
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
#endif`,oy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uy=`PhysicalMaterial material;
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
#endif`,hy=`struct PhysicalMaterial {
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
}`,dy=`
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
#endif`,fy=`#if defined( RE_IndirectDiffuse )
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
#endif`,py=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,my=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_y=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,My=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sy=`#if defined( USE_POINTS_UV )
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
#endif`,by=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ey=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ty=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ay=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ry=`#ifdef USE_MORPHTARGETS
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
#endif`,Cy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Py=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Iy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ny=`#ifdef USE_NORMALMAP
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
#endif`,Oy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,By=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ky=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$y=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jy=`float getShadowMask() {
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
}`,jy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qy=`#ifdef USE_SKINNING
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
#endif`,tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ev=`#ifdef USE_SKINNING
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
#endif`,nv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ov=`#ifdef USE_TRANSMISSION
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
#endif`,av=`#ifdef USE_TRANSMISSION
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fv=`uniform sampler2D t2D;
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`#include <common>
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
}`,vv=`#if DEPTH_PACKING == 3200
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
}`,_v=`#define DISTANCE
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
}`,Mv=`#define DISTANCE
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`uniform float scale;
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
}`,wv=`uniform vec3 diffuse;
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
}`,Tv=`#include <common>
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
}`,Av=`uniform vec3 diffuse;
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
}`,Rv=`#define LAMBERT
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
}`,Cv=`#define LAMBERT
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
}`,Pv=`#define MATCAP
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
}`,Iv=`#define MATCAP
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
}`,Lv=`#define NORMAL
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
}`,Dv=`#define NORMAL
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
}`,Uv=`#define PHONG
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
}`,Nv=`#define PHONG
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
}`,Ov=`#define STANDARD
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
}`,Fv=`#define STANDARD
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
}`,Bv=`#define TOON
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
}`,kv=`#define TOON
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
}`,zv=`uniform float size;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Hv=`#include <common>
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
}`,Gv=`uniform vec3 color;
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
}`,Wv=`uniform float rotation;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:fx,alphahash_pars_fragment:px,alphamap_fragment:mx,alphamap_pars_fragment:gx,alphatest_fragment:xx,alphatest_pars_fragment:yx,aomap_fragment:vx,aomap_pars_fragment:_x,batching_pars_vertex:Mx,batching_vertex:Sx,begin_vertex:bx,beginnormal_vertex:Ex,bsdfs:wx,iridescence_fragment:Tx,bumpmap_pars_fragment:Ax,clipping_planes_fragment:Rx,clipping_planes_pars_fragment:Cx,clipping_planes_pars_vertex:Px,clipping_planes_vertex:Ix,color_fragment:Lx,color_pars_fragment:Dx,color_pars_vertex:Ux,color_vertex:Nx,common:Ox,cube_uv_reflection_fragment:Fx,defaultnormal_vertex:Bx,displacementmap_pars_vertex:kx,displacementmap_vertex:zx,emissivemap_fragment:Vx,emissivemap_pars_fragment:Hx,colorspace_fragment:Gx,colorspace_pars_fragment:Wx,envmap_fragment:Xx,envmap_common_pars_fragment:qx,envmap_pars_fragment:Yx,envmap_pars_vertex:Kx,envmap_physical_pars_fragment:ry,envmap_vertex:Zx,fog_vertex:$x,fog_pars_vertex:Jx,fog_fragment:jx,fog_pars_fragment:Qx,gradientmap_pars_fragment:ty,lightmap_pars_fragment:ey,lights_lambert_fragment:ny,lights_lambert_pars_fragment:iy,lights_pars_begin:sy,lights_toon_fragment:oy,lights_toon_pars_fragment:ay,lights_phong_fragment:cy,lights_phong_pars_fragment:ly,lights_physical_fragment:uy,lights_physical_pars_fragment:hy,lights_fragment_begin:dy,lights_fragment_maps:fy,lights_fragment_end:py,logdepthbuf_fragment:my,logdepthbuf_pars_fragment:gy,logdepthbuf_pars_vertex:xy,logdepthbuf_vertex:yy,map_fragment:vy,map_pars_fragment:_y,map_particle_fragment:My,map_particle_pars_fragment:Sy,metalnessmap_fragment:by,metalnessmap_pars_fragment:Ey,morphinstance_vertex:wy,morphcolor_vertex:Ty,morphnormal_vertex:Ay,morphtarget_pars_vertex:Ry,morphtarget_vertex:Cy,normal_fragment_begin:Py,normal_fragment_maps:Iy,normal_pars_fragment:Ly,normal_pars_vertex:Dy,normal_vertex:Uy,normalmap_pars_fragment:Ny,clearcoat_normal_fragment_begin:Oy,clearcoat_normal_fragment_maps:Fy,clearcoat_pars_fragment:By,iridescence_pars_fragment:ky,opaque_fragment:zy,packing:Vy,premultiplied_alpha_fragment:Hy,project_vertex:Gy,dithering_fragment:Wy,dithering_pars_fragment:Xy,roughnessmap_fragment:qy,roughnessmap_pars_fragment:Yy,shadowmap_pars_fragment:Ky,shadowmap_pars_vertex:Zy,shadowmap_vertex:$y,shadowmask_pars_fragment:Jy,skinbase_vertex:jy,skinning_pars_vertex:Qy,skinning_vertex:tv,skinnormal_vertex:ev,specularmap_fragment:nv,specularmap_pars_fragment:iv,tonemapping_fragment:sv,tonemapping_pars_fragment:rv,transmission_fragment:ov,transmission_pars_fragment:av,uv_pars_fragment:cv,uv_pars_vertex:lv,uv_vertex:uv,worldpos_vertex:hv,background_vert:dv,background_frag:fv,backgroundCube_vert:pv,backgroundCube_frag:mv,cube_vert:gv,cube_frag:xv,depth_vert:yv,depth_frag:vv,distanceRGBA_vert:_v,distanceRGBA_frag:Mv,equirect_vert:Sv,equirect_frag:bv,linedashed_vert:Ev,linedashed_frag:wv,meshbasic_vert:Tv,meshbasic_frag:Av,meshlambert_vert:Rv,meshlambert_frag:Cv,meshmatcap_vert:Pv,meshmatcap_frag:Iv,meshnormal_vert:Lv,meshnormal_frag:Dv,meshphong_vert:Uv,meshphong_frag:Nv,meshphysical_vert:Ov,meshphysical_frag:Fv,meshtoon_vert:Bv,meshtoon_frag:kv,points_vert:zv,points_frag:Vv,shadow_vert:Hv,shadow_frag:Gv,sprite_vert:Wv,sprite_frag:Xv},Ft={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},li={basic:{uniforms:ai([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:ai([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ge(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:ai([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:ai([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:ai([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new ge(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:ai([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:ai([Ft.points,Ft.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:ai([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:ai([Ft.common,Ft.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:ai([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:ai([Ft.sprite,Ft.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:ai([Ft.common,Ft.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:ai([Ft.lights,Ft.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};li.physical={uniforms:ai([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var rc={r:0,b:0,g:0},fr=new ji,qv=new en;function Yv(i,t,e,n,s,r,o){let a=new ge(0),c=r===!0?0:1,l,u,h=null,f=0,g=null;function _(I){let L=I.isScene===!0?I.background:null;return L&&L.isTexture&&(L=(I.backgroundBlurriness>0?e:t).get(L)),L}function E(I){let L=!1,w=_(I);w===null?d(a,c):w&&w.isColor&&(d(w,1),L=!0);let X=i.xr.getEnvironmentBlendMode();X==="additive"?n.buffers.color.setClear(0,0,0,1,o):X==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||L)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(I,L){let w=_(L);w&&(w.isCubeTexture||w.mapping===el)?(u===void 0&&(u=new _n(new $s(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:Mo(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(X,O,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),fr.copy(L.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qv.makeRotationFromEuler(fr)),u.material.toneMapped=Ke.getTransfer(w.colorSpace)!==an,(h!==w||f!==w.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,h=w,f=w.version,g=i.toneMapping),u.layers.enableAll(),I.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new _n(new Lc(2,2),new xi({name:"BackgroundMaterial",uniforms:Mo(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Ys,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(w.colorSpace)!==an,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||g!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,f=w.version,g=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function d(I,L){I.getRGB(rc,$p(i)),n.buffers.color.setClear(rc.r,rc.g,rc.b,L,o)}return{getClearColor:function(){return a},setClearColor:function(I,L=1){a.set(I),c=L,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(I){c=I,d(a,c)},render:E,addToRenderList:x}}function Kv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,C,J,Y,nt){let gt=!1,at=h(Y,J,C);r!==at&&(r=at,l(r.object)),gt=g(b,Y,J,nt),gt&&_(b,Y,J,nt),nt!==null&&t.update(nt,i.ELEMENT_ARRAY_BUFFER),(gt||o)&&(o=!1,w(b,C,J,Y),nt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,C,J){let Y=J.wireframe===!0,nt=n[b.id];nt===void 0&&(nt={},n[b.id]=nt);let gt=nt[C.id];gt===void 0&&(gt={},nt[C.id]=gt);let at=gt[Y];return at===void 0&&(at=f(c()),gt[Y]=at),at}function f(b){let C=[],J=[],Y=[];for(let nt=0;nt<e;nt++)C[nt]=0,J[nt]=0,Y[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:J,attributeDivisors:Y,object:b,attributes:{},index:null}}function g(b,C,J,Y){let nt=r.attributes,gt=C.attributes,at=0,bt=J.getAttributes();for(let K in bt)if(bt[K].location>=0){let Zt=nt[K],ee=gt[K];if(ee===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor)),Zt===void 0||Zt.attribute!==ee||ee&&Zt.data!==ee.data)return!0;at++}return r.attributesNum!==at||r.index!==Y}function _(b,C,J,Y){let nt={},gt=C.attributes,at=0,bt=J.getAttributes();for(let K in bt)if(bt[K].location>=0){let Zt=gt[K];Zt===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(Zt=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(Zt=b.instanceColor));let ee={};ee.attribute=Zt,Zt&&Zt.data&&(ee.data=Zt.data),nt[K]=ee,at++}r.attributes=nt,r.attributesNum=at,r.index=Y}function E(){let b=r.newAttributes;for(let C=0,J=b.length;C<J;C++)b[C]=0}function x(b){d(b,0)}function d(b,C){let J=r.newAttributes,Y=r.enabledAttributes,nt=r.attributeDivisors;J[b]=1,Y[b]===0&&(i.enableVertexAttribArray(b),Y[b]=1),nt[b]!==C&&(i.vertexAttribDivisor(b,C),nt[b]=C)}function I(){let b=r.newAttributes,C=r.enabledAttributes;for(let J=0,Y=C.length;J<Y;J++)C[J]!==b[J]&&(i.disableVertexAttribArray(J),C[J]=0)}function L(b,C,J,Y,nt,gt,at){at===!0?i.vertexAttribIPointer(b,C,J,nt,gt):i.vertexAttribPointer(b,C,J,Y,nt,gt)}function w(b,C,J,Y){E();let nt=Y.attributes,gt=J.getAttributes(),at=C.defaultAttributeValues;for(let bt in gt){let K=gt[bt];if(K.location>=0){let Nt=nt[bt];if(Nt===void 0&&(bt==="instanceMatrix"&&b.instanceMatrix&&(Nt=b.instanceMatrix),bt==="instanceColor"&&b.instanceColor&&(Nt=b.instanceColor)),Nt!==void 0){let Zt=Nt.normalized,ee=Nt.itemSize,ye=t.get(Nt);if(ye===void 0)continue;let re=ye.buffer,j=ye.type,Dt=ye.bytesPerElement,Qt=j===i.INT||j===i.UNSIGNED_INT||Nt.gpuType===Qh;if(Nt.isInterleavedBufferAttribute){let Vt=Nt.data,ue=Vt.stride,st=Nt.offset;if(Vt.isInstancedInterleavedBuffer){for(let Et=0;Et<K.locationSize;Et++)d(K.location+Et,Vt.meshPerAttribute);b.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Vt.meshPerAttribute*Vt.count)}else for(let Et=0;Et<K.locationSize;Et++)x(K.location+Et);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Et=0;Et<K.locationSize;Et++)L(K.location+Et,ee/K.locationSize,j,Zt,ue*Dt,(st+ee/K.locationSize*Et)*Dt,Qt)}else{if(Nt.isInstancedBufferAttribute){for(let Vt=0;Vt<K.locationSize;Vt++)d(K.location+Vt,Nt.meshPerAttribute);b.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Nt.meshPerAttribute*Nt.count)}else for(let Vt=0;Vt<K.locationSize;Vt++)x(K.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Vt=0;Vt<K.locationSize;Vt++)L(K.location+Vt,ee/K.locationSize,j,Zt,ee*Dt,ee/K.locationSize*Vt*Dt,Qt)}}else if(at!==void 0){let Zt=at[bt];if(Zt!==void 0)switch(Zt.length){case 2:i.vertexAttrib2fv(K.location,Zt);break;case 3:i.vertexAttrib3fv(K.location,Zt);break;case 4:i.vertexAttrib4fv(K.location,Zt);break;default:i.vertexAttrib1fv(K.location,Zt)}}}}I()}function X(){z();for(let b in n){let C=n[b];for(let J in C){let Y=C[J];for(let nt in Y)u(Y[nt].object),delete Y[nt];delete C[J]}delete n[b]}}function O(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let J in C){let Y=C[J];for(let nt in Y)u(Y[nt].object),delete Y[nt];delete C[J]}delete n[b.id]}function F(b){for(let C in n){let J=n[C];if(J[b.id]===void 0)continue;let Y=J[b.id];for(let nt in Y)u(Y[nt].object),delete Y[nt];delete J[b.id]}}function z(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:A,dispose:X,releaseStatesOfGeometry:O,releaseStatesOfProgram:F,initAttributes:E,enableAttribute:x,disableUnusedAttributes:I}}function Zv(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_];e.update(g,n,1)}function c(l,u,h,f){if(h===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let _=0;_<l.length;_++)o(l[_],u[_],f[_]);else{g.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let _=0;for(let E=0;E<h;E++)_+=u[E]*f[E];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function $v(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let F=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(F){return!(F!==wi&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(F){let z=F===ca&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(F!==_s&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Ji&&!z)}function c(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),X=_>0,O=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:g,maxVertexTextures:_,maxTextureSize:E,maxCubemapSize:x,maxAttributes:d,maxVertexUniforms:I,maxVaryings:L,maxFragmentUniforms:w,vertexTextures:X,maxSamples:O}}function Jv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ms,a=new Ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let g=h.length!==0||f||n!==0||s;return s=f,n=h.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,g){let _=h.clippingPlanes,E=h.clipIntersection,x=h.clipShadows,d=i.get(h);if(!s||_===null||_.length===0||r&&!x)r?u(null):l();else{let I=r?0:n,L=I*4,w=d.clippingState||null;c.value=w,w=u(_,f,L,g);for(let X=0;X!==L;++X)w[X]=e[X];d.clippingState=w,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=I}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,g,_){let E=h!==null?h.length:0,x=null;if(E!==0){if(x=c.value,_!==!0||x===null){let d=g+E*4,I=f.matrixWorldInverse;a.getNormalMatrix(I),(x===null||x.length<d)&&(x=new Float32Array(d));for(let L=0,w=g;L!==E;++L,w+=4)o.copy(h[L]).applyMatrix4(I,a),o.normal.toArray(x,w),x[w+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,x}}function jv(i){let t=new WeakMap;function e(o,a){return a===Wu?o.mapping=xo:a===Xu&&(o.mapping=yo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wu||a===Xu)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Th(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Dc=class extends Pc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uo=4,tp=[.125,.215,.35,.446,.526,.582],xr=20,Au=new Dc,ep=new ge,Ru=null,Cu=0,Pu=0,Iu=!1,mr=(1+Math.sqrt(5))/2,so=1/mr,np=[new V(-mr,so,0),new V(mr,so,0),new V(-so,0,mr),new V(so,0,mr),new V(0,mr,-so),new V(0,mr,so),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Uc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ru=this._renderer.getRenderTarget(),Cu=this._renderer.getActiveCubeFace(),Pu=this._renderer.getActiveMipmapLevel(),Iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ru,Cu,Pu),this._renderer.xr.enabled=Iu,t.scissorTest=!1,oc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xo||t.mapping===yo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ru=this._renderer.getRenderTarget(),Cu=this._renderer.getActiveCubeFace(),Pu=this._renderer.getActiveMipmapLevel(),Iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ui,minFilter:Ui,generateMipmaps:!1,type:ca,format:wi,colorSpace:bo,depthBuffer:!1},s=ip(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ip(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qv(r)),this._blurMaterial=t_(r,t,e)}return s}_compileMaterial(t){let e=new _n(this._lodPlanes[0],t);this._renderer.compile(e,Au)}_sceneToCubeUV(t,e,n,s){let a=new ci(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(ep),u.toneMapping=qs,u.autoClear=!1;let g=new Ss({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),_=new _n(new $s,g),E=!1,x=t.background;x?x.isColor&&(g.color.copy(x),t.background=null,E=!0):(g.color.copy(ep),E=!0);for(let d=0;d<6;d++){let I=d%3;I===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):I===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let L=this._cubeSize;oc(s,I*L,d>2?L:0,L,L),u.setRenderTarget(s),E&&u.render(_,a),u.render(t,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===xo||t.mapping===yo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new _n(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;oc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Au)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=np[(s-r-1)%np.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new _n(this._lodPlanes[s],l),f=l.uniforms,g=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*xr-1),E=r/_,x=isFinite(r)?1+Math.floor(u*E):xr;x>xr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${xr}`);let d=[],I=0;for(let F=0;F<xr;++F){let z=F/E,A=Math.exp(-z*z/2);d.push(A),F===0?I+=A:F<x&&(I+=2*A)}for(let F=0;F<d.length;F++)d[F]=d[F]/I;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:L}=this;f.dTheta.value=_,f.mipInt.value=L-n;let w=this._sizeLods[s],X=3*w*(s>L-uo?s-L+uo:0),O=4*(this._cubeSize-w);oc(e,X,O,3*w,2*w),c.setRenderTarget(e),c.render(h,Au)}};function Qv(i){let t=[],e=[],n=[],s=i,r=i-uo+1+tp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-uo?c=tp[o-i+uo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],g=6,_=6,E=3,x=2,d=1,I=new Float32Array(E*_*g),L=new Float32Array(x*_*g),w=new Float32Array(d*_*g);for(let O=0;O<g;O++){let F=O%3*2/3-1,z=O>2?0:-1,A=[F,z,0,F+2/3,z,0,F+2/3,z+1,0,F,z,0,F+2/3,z+1,0,F,z+1,0];I.set(A,E*_*O),L.set(f,x*_*O);let b=[O,O,O,O,O,O];w.set(b,d*_*O)}let X=new Gn;X.setAttribute("position",new Ln(I,E)),X.setAttribute("uv",new Ln(L,x)),X.setAttribute("faceIndex",new Ln(w,d)),t.push(X),s>uo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ip(i,t,e){let n=new Wi(i,t,e);return n.texture.mapping=el,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function t_(i,t,e){let n=new Float32Array(xr),s=new V(0,1,0);return new xi({name:"SphericalGaussianBlur",defines:{n:xr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ad(),fragmentShader:`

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
		`,blending:Xs,depthTest:!1,depthWrite:!1})}function sp(){return new xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ad(),fragmentShader:`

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
		`,blending:Xs,depthTest:!1,depthWrite:!1})}function rp(){return new xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ad(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xs,depthTest:!1,depthWrite:!1})}function ad(){return`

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
	`}function e_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Wu||c===Xu,u=c===xo||c===yo;if(l||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Uc(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let g=a.image;return l&&g&&g.height>0||u&&g&&s(g)?(e===null&&(e=new Uc(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function n_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Jo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function i_(i,t,e,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let _ in f.attributes)t.remove(f.attributes[_]);for(let _ in f.morphAttributes){let E=f.morphAttributes[_];for(let x=0,d=E.length;x<d;x++)t.remove(E[x])}f.removeEventListener("dispose",o),delete s[f.id];let g=r.get(f);g&&(t.remove(g),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){let f=h.attributes;for(let _ in f)t.update(f[_],i.ARRAY_BUFFER);let g=h.morphAttributes;for(let _ in g){let E=g[_];for(let x=0,d=E.length;x<d;x++)t.update(E[x],i.ARRAY_BUFFER)}}function l(h){let f=[],g=h.index,_=h.attributes.position,E=0;if(g!==null){let I=g.array;E=g.version;for(let L=0,w=I.length;L<w;L+=3){let X=I[L+0],O=I[L+1],F=I[L+2];f.push(X,O,O,F,F,X)}}else if(_!==void 0){let I=_.array;E=_.version;for(let L=0,w=I.length/3-1;L<w;L+=3){let X=L+0,O=L+1,F=L+2;f.push(X,O,O,F,F,X)}}else return;let x=new(Kp(f)?Cc:Rc)(f,1);x.version=E;let d=r.get(h);d&&t.remove(d),r.set(h,x)}function u(h){let f=r.get(h);if(f){let g=h.index;g!==null&&f.version<g.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function s_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,g){i.drawElements(n,g,r,f*o),e.update(g,n,1)}function l(f,g,_){_!==0&&(i.drawElementsInstanced(n,g,r,f*o,_),e.update(g,n,_))}function u(f,g,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,f,0,_);let x=0;for(let d=0;d<_;d++)x+=g[d];e.update(x,n,1)}function h(f,g,_,E){if(_===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let d=0;d<f.length;d++)l(f[d]/o,g[d],E[d]);else{x.multiDrawElementsInstancedWEBGL(n,g,0,r,f,0,E,0,_);let d=0;for(let I=0;I<_;I++)d+=g[I]*E[I];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function r_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function o_(i,t,e){let n=new WeakMap,s=new Ze;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let A=function(){F.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],I=a.morphAttributes.color||[],L=0;g===!0&&(L=1),_===!0&&(L=2),E===!0&&(L=3);let w=a.attributes.position.count*L,X=1;w>t.maxTextureSize&&(X=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let O=new Float32Array(w*X*4*h),F=new wc(O,w,X,h);F.type=Ji,F.needsUpdate=!0;let z=L*4;for(let b=0;b<h;b++){let C=x[b],J=d[b],Y=I[b],nt=w*X*4*b;for(let gt=0;gt<C.count;gt++){let at=gt*z;g===!0&&(s.fromBufferAttribute(C,gt),O[nt+at+0]=s.x,O[nt+at+1]=s.y,O[nt+at+2]=s.z,O[nt+at+3]=0),_===!0&&(s.fromBufferAttribute(J,gt),O[nt+at+4]=s.x,O[nt+at+5]=s.y,O[nt+at+6]=s.z,O[nt+at+7]=0),E===!0&&(s.fromBufferAttribute(Y,gt),O[nt+at+8]=s.x,O[nt+at+9]=s.y,O[nt+at+10]=s.z,O[nt+at+11]=Y.itemSize===4?s.w:1)}}f={count:h,texture:F,size:new Ce(w,X)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let E=0;E<l.length;E++)g+=l[E];let _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function a_(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Nc=class extends ei{constructor(t,e,n,s,r,o,a,c,l,u=fo){if(u!==fo&&u!==_o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===fo&&(n=vr),n===void 0&&u===_o&&(n=vo),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ti,this.minFilter=c!==void 0?c:Ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},jp=new ei,op=new Nc(1,1),Qp=new wc,tm=new Eh,em=new Ic,ap=[],cp=[],lp=new Float32Array(16),up=new Float32Array(9),hp=new Float32Array(4);function Eo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ap[s];if(r===void 0&&(r=new Float32Array(s),ap[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Dn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sl(i,t){let e=cp[t];e===void 0&&(e=new Int32Array(t),cp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function c_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;i.uniform2fv(this.addr,t),Un(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Dn(e,t))return;i.uniform3fv(this.addr,t),Un(e,t)}}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;i.uniform4fv(this.addr,t),Un(e,t)}}function d_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Dn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Un(e,t)}else{if(Dn(e,n))return;hp.set(n),i.uniformMatrix2fv(this.addr,!1,hp),Un(e,n)}}function f_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Dn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Un(e,t)}else{if(Dn(e,n))return;up.set(n),i.uniformMatrix3fv(this.addr,!1,up),Un(e,n)}}function p_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Dn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Un(e,t)}else{if(Dn(e,n))return;lp.set(n),i.uniformMatrix4fv(this.addr,!1,lp),Un(e,n)}}function m_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;i.uniform2iv(this.addr,t),Un(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Dn(e,t))return;i.uniform3iv(this.addr,t),Un(e,t)}}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;i.uniform4iv(this.addr,t),Un(e,t)}}function v_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;i.uniform2uiv(this.addr,t),Un(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Dn(e,t))return;i.uniform3uiv(this.addr,t),Un(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;i.uniform4uiv(this.addr,t),Un(e,t)}}function b_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(op.compareFunction=qp,r=op):r=jp,e.setTexture2D(t||r,s)}function E_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||tm,s)}function w_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||em,s)}function T_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qp,s)}function A_(i){switch(i){case 5126:return c_;case 35664:return l_;case 35665:return u_;case 35666:return h_;case 35674:return d_;case 35675:return f_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return x_;case 35669:case 35673:return y_;case 5125:return v_;case 36294:return __;case 36295:return M_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return T_}}function R_(i,t){i.uniform1fv(this.addr,t)}function C_(i,t){let e=Eo(t,this.size,2);i.uniform2fv(this.addr,e)}function P_(i,t){let e=Eo(t,this.size,3);i.uniform3fv(this.addr,e)}function I_(i,t){let e=Eo(t,this.size,4);i.uniform4fv(this.addr,e)}function L_(i,t){let e=Eo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function D_(i,t){let e=Eo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function U_(i,t){let e=Eo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function N_(i,t){i.uniform1iv(this.addr,t)}function O_(i,t){i.uniform2iv(this.addr,t)}function F_(i,t){i.uniform3iv(this.addr,t)}function B_(i,t){i.uniform4iv(this.addr,t)}function k_(i,t){i.uniform1uiv(this.addr,t)}function z_(i,t){i.uniform2uiv(this.addr,t)}function V_(i,t){i.uniform3uiv(this.addr,t)}function H_(i,t){i.uniform4uiv(this.addr,t)}function G_(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);Dn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||jp,r[o])}function W_(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);Dn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||tm,r[o])}function X_(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);Dn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||em,r[o])}function q_(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);Dn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qp,r[o])}function Y_(i){switch(i){case 5126:return R_;case 35664:return C_;case 35665:return P_;case 35666:return I_;case 35674:return L_;case 35675:return D_;case 35676:return U_;case 5124:case 35670:return N_;case 35667:case 35671:return O_;case 35668:case 35672:return F_;case 35669:case 35673:return B_;case 5125:return k_;case 36294:return z_;case 36295:return V_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return q_}}var Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=A_(e.type)}},Rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y_(e.type)}},Ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Lu=/(\w+)(\])?(\[|\.)?/g;function dp(i,t){i.seq.push(t),i.map[t.id]=t}function K_(i,t,e){let n=i.name,s=n.length;for(Lu.lastIndex=0;;){let r=Lu.exec(n),o=Lu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){dp(e,l===void 0?new Ah(a,i,t):new Rh(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Ch(a),dp(e,h)),e=h}}}var mo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);K_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function fp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Z_=37297,$_=0;function J_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var pp=new Ie;function j_(i){Ke._getMatrix(pp,Ke.workingColorSpace,i);let t=`mat3( ${pp.elements.map(e=>e.toFixed(4))} )`;switch(Ke.getTransfer(i)){case nl:return[t,"LinearTransferOETF"];case an:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+J_(i.getShaderSource(t),o)}else return s}function Q_(i,t){let e=j_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tM(i,t){let e;switch(t){case d0:e="Linear";break;case f0:e="Reinhard";break;case p0:e="Cineon";break;case jh:e="ACESFilmic";break;case g0:e="AgX";break;case x0:e="Neutral";break;case m0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ac=new V;function eM(){Ke.getLuminanceCoefficients(ac);let i=ac.x.toFixed(4),t=ac.y.toFixed(4),e=ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function iM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function jo(i){return i!==""}function gp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(i){return i.replace(rM,aM)}var oM=new Map;function aM(i,t){let e=Oe[t];if(e===void 0){let n=oM.get(t);if(n!==void 0)e=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ph(e)}var cM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yp(i){return i.replace(cM,lM)}function lM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function uM(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===tl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xg?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ps&&(t="SHADOWMAP_TYPE_VSM"),t}function hM(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xo:case yo:t="ENVMAP_TYPE_CUBE";break;case el:t="ENVMAP_TYPE_CUBE_UV";break}return t}function dM(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===yo&&(t="ENVMAP_MODE_REFRACTION"),t}function fM(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Up:t="ENVMAP_BLENDING_MULTIPLY";break;case u0:t="ENVMAP_BLENDING_MIX";break;case h0:t="ENVMAP_BLENDING_ADD";break}return t}function pM(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function mM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=uM(e),l=hM(e),u=dM(e),h=fM(e),f=pM(e),g=nM(e),_=iM(r),E=s.createProgram(),x,d,I=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(jo).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(jo).join(`
`),d.length>0&&(d+=`
`)):(x=[vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),d=[vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qs?"#define TONE_MAPPING":"",e.toneMapping!==qs?Oe.tonemapping_pars_fragment:"",e.toneMapping!==qs?tM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,Q_("linearToOutputTexel",e.outputColorSpace),eM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jo).join(`
`)),o=Ph(o),o=gp(o,e),o=xp(o,e),a=Ph(a),a=gp(a,e),a=xp(a,e),o=yp(o),a=yp(a),e.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,x=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===Lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let L=I+x+o,w=I+d+a,X=fp(s,s.VERTEX_SHADER,L),O=fp(s,s.FRAGMENT_SHADER,w);s.attachShader(E,X),s.attachShader(E,O),e.index0AttributeName!==void 0?s.bindAttribLocation(E,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function F(C){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(E).trim(),Y=s.getShaderInfoLog(X).trim(),nt=s.getShaderInfoLog(O).trim(),gt=!0,at=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(gt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,E,X,O);else{let bt=mp(s,X,"vertex"),K=mp(s,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+J+`
`+bt+`
`+K)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(Y===""||nt==="")&&(at=!1);at&&(C.diagnostics={runnable:gt,programLog:J,vertexShader:{log:Y,prefix:x},fragmentShader:{log:nt,prefix:d}})}s.deleteShader(X),s.deleteShader(O),z=new mo(s,E),A=sM(s,E)}let z;this.getUniforms=function(){return z===void 0&&F(this),z};let A;this.getAttributes=function(){return A===void 0&&F(this),A};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(E,Z_)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$_++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=X,this.fragmentShader=O,this}var gM=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lh(t),e.set(t,n)),n}},Lh=class{constructor(t){this.id=gM++,this.code=t,this.usedTimes=0}};function xM(i,t,e,n,s,r,o){let a=new Ac,c=new Ih,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,g=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(A){return l.add(A),A===0?"uv":`uv${A}`}function x(A,b,C,J,Y){let nt=J.fog,gt=Y.geometry,at=A.isMeshStandardMaterial?J.environment:null,bt=(A.isMeshStandardMaterial?e:t).get(A.envMap||at),K=bt&&bt.mapping===el?bt.image.height:null,Nt=_[A.type];A.precision!==null&&(g=s.getMaxPrecision(A.precision),g!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",g,"instead."));let Zt=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,ee=Zt!==void 0?Zt.length:0,ye=0;gt.morphAttributes.position!==void 0&&(ye=1),gt.morphAttributes.normal!==void 0&&(ye=2),gt.morphAttributes.color!==void 0&&(ye=3);let re,j,Dt,Qt;if(Nt){let Ge=li[Nt];re=Ge.vertexShader,j=Ge.fragmentShader}else re=A.vertexShader,j=A.fragmentShader,c.update(A),Dt=c.getVertexShaderID(A),Qt=c.getFragmentShaderID(A);let Vt=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),st=Y.isInstancedMesh===!0,Et=Y.isBatchedMesh===!0,St=!!A.map,Bt=!!A.matcap,he=!!bt,N=!!A.aoMap,hn=!!A.lightMap,ve=!!A.bumpMap,Tt=!!A.normalMap,It=!!A.displacementMap,be=!!A.emissiveMap,Kt=!!A.metalnessMap,R=!!A.roughnessMap,S=A.anisotropy>0,Z=A.clearcoat>0,lt=A.dispersion>0,pt=A.iridescence>0,ft=A.sheen>0,oe=A.transmission>0,ut=S&&!!A.anisotropyMap,ht=Z&&!!A.clearcoatMap,me=Z&&!!A.clearcoatNormalMap,At=Z&&!!A.clearcoatRoughnessMap,Ot=pt&&!!A.iridescenceMap,de=pt&&!!A.iridescenceThicknessMap,_e=ft&&!!A.sheenColorMap,jt=ft&&!!A.sheenRoughnessMap,Fe=!!A.specularMap,Te=!!A.specularColorMap,Qe=!!A.specularIntensityMap,H=oe&&!!A.transmissionMap,Gt=oe&&!!A.thicknessMap,ct=!!A.gradientMap,vt=!!A.alphaMap,qt=A.alphaTest>0,Wt=!!A.alphaHash,Ae=!!A.extensions,ln=qs;A.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(ln=i.toneMapping);let Cn={shaderID:Nt,shaderType:A.type,shaderName:A.name,vertexShader:re,fragmentShader:j,defines:A.defines,customVertexShaderID:Dt,customFragmentShaderID:Qt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:g,batching:Et,batchingColor:Et&&Y._colorsTexture!==null,instancing:st,instancingColor:st&&Y.instanceColor!==null,instancingMorph:st&&Y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Vt===null?i.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:bo,alphaToCoverage:!!A.alphaToCoverage,map:St,matcap:Bt,envMap:he,envMapMode:he&&bt.mapping,envMapCubeUVHeight:K,aoMap:N,lightMap:hn,bumpMap:ve,normalMap:Tt,displacementMap:f&&It,emissiveMap:be,normalMapObjectSpace:Tt&&A.normalMapType===M0,normalMapTangentSpace:Tt&&A.normalMapType===Xp,metalnessMap:Kt,roughnessMap:R,anisotropy:S,anisotropyMap:ut,clearcoat:Z,clearcoatMap:ht,clearcoatNormalMap:me,clearcoatRoughnessMap:At,dispersion:lt,iridescence:pt,iridescenceMap:Ot,iridescenceThicknessMap:de,sheen:ft,sheenColorMap:_e,sheenRoughnessMap:jt,specularMap:Fe,specularColorMap:Te,specularIntensityMap:Qe,transmission:oe,transmissionMap:H,thicknessMap:Gt,gradientMap:ct,opaque:A.transparent===!1&&A.blending===ho&&A.alphaToCoverage===!1,alphaMap:vt,alphaTest:qt,alphaHash:Wt,combine:A.combine,mapUv:St&&E(A.map.channel),aoMapUv:N&&E(A.aoMap.channel),lightMapUv:hn&&E(A.lightMap.channel),bumpMapUv:ve&&E(A.bumpMap.channel),normalMapUv:Tt&&E(A.normalMap.channel),displacementMapUv:It&&E(A.displacementMap.channel),emissiveMapUv:be&&E(A.emissiveMap.channel),metalnessMapUv:Kt&&E(A.metalnessMap.channel),roughnessMapUv:R&&E(A.roughnessMap.channel),anisotropyMapUv:ut&&E(A.anisotropyMap.channel),clearcoatMapUv:ht&&E(A.clearcoatMap.channel),clearcoatNormalMapUv:me&&E(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&E(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&E(A.iridescenceMap.channel),iridescenceThicknessMapUv:de&&E(A.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&E(A.sheenColorMap.channel),sheenRoughnessMapUv:jt&&E(A.sheenRoughnessMap.channel),specularMapUv:Fe&&E(A.specularMap.channel),specularColorMapUv:Te&&E(A.specularColorMap.channel),specularIntensityMapUv:Qe&&E(A.specularIntensityMap.channel),transmissionMapUv:H&&E(A.transmissionMap.channel),thicknessMapUv:Gt&&E(A.thicknessMap.channel),alphaMapUv:vt&&E(A.alphaMap.channel),vertexTangents:!!gt.attributes.tangent&&(Tt||S),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!gt.attributes.uv&&(St||vt),fog:!!nt,useFog:A.fog===!0,fogExp2:!!nt&&nt.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ue,skinning:Y.isSkinnedMesh===!0,morphTargets:gt.morphAttributes.position!==void 0,morphNormals:gt.morphAttributes.normal!==void 0,morphColors:gt.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ye,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ln,decodeVideoTexture:St&&A.map.isVideoTexture===!0&&Ke.getTransfer(A.map.colorSpace)===an,decodeVideoTextureEmissive:be&&A.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(A.emissiveMap.colorSpace)===an,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Vi,flipSided:A.side===ti,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Ae&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&A.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Cn.vertexUv1s=l.has(1),Cn.vertexUv2s=l.has(2),Cn.vertexUv3s=l.has(3),l.clear(),Cn}function d(A){let b=[];if(A.shaderID?b.push(A.shaderID):(b.push(A.customVertexShaderID),b.push(A.customFragmentShaderID)),A.defines!==void 0)for(let C in A.defines)b.push(C),b.push(A.defines[C]);return A.isRawShaderMaterial===!1&&(I(b,A),L(b,A),b.push(i.outputColorSpace)),b.push(A.customProgramCacheKey),b.join()}function I(A,b){A.push(b.precision),A.push(b.outputColorSpace),A.push(b.envMapMode),A.push(b.envMapCubeUVHeight),A.push(b.mapUv),A.push(b.alphaMapUv),A.push(b.lightMapUv),A.push(b.aoMapUv),A.push(b.bumpMapUv),A.push(b.normalMapUv),A.push(b.displacementMapUv),A.push(b.emissiveMapUv),A.push(b.metalnessMapUv),A.push(b.roughnessMapUv),A.push(b.anisotropyMapUv),A.push(b.clearcoatMapUv),A.push(b.clearcoatNormalMapUv),A.push(b.clearcoatRoughnessMapUv),A.push(b.iridescenceMapUv),A.push(b.iridescenceThicknessMapUv),A.push(b.sheenColorMapUv),A.push(b.sheenRoughnessMapUv),A.push(b.specularMapUv),A.push(b.specularColorMapUv),A.push(b.specularIntensityMapUv),A.push(b.transmissionMapUv),A.push(b.thicknessMapUv),A.push(b.combine),A.push(b.fogExp2),A.push(b.sizeAttenuation),A.push(b.morphTargetsCount),A.push(b.morphAttributeCount),A.push(b.numDirLights),A.push(b.numPointLights),A.push(b.numSpotLights),A.push(b.numSpotLightMaps),A.push(b.numHemiLights),A.push(b.numRectAreaLights),A.push(b.numDirLightShadows),A.push(b.numPointLightShadows),A.push(b.numSpotLightShadows),A.push(b.numSpotLightShadowsWithMaps),A.push(b.numLightProbes),A.push(b.shadowMapType),A.push(b.toneMapping),A.push(b.numClippingPlanes),A.push(b.numClipIntersection),A.push(b.depthPacking)}function L(A,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),A.push(a.mask)}function w(A){let b=_[A.type],C;if(b){let J=li[b];C=il.clone(J.uniforms)}else C=A.uniforms;return C}function X(A,b){let C;for(let J=0,Y=u.length;J<Y;J++){let nt=u[J];if(nt.cacheKey===b){C=nt,++C.usedTimes;break}}return C===void 0&&(C=new mM(i,b,A,r),u.push(C)),C}function O(A){if(--A.usedTimes===0){let b=u.indexOf(A);u[b]=u[u.length-1],u.pop(),A.destroy()}}function F(A){c.remove(A)}function z(){c.dispose()}return{getParameters:x,getProgramCacheKey:d,getUniforms:w,acquireProgram:X,releaseProgram:O,releaseShaderCache:F,programs:u,dispose:z}}function yM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function vM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _p(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,g,_,E,x){let d=i[t];return d===void 0?(d={id:h.id,object:h,geometry:f,material:g,groupOrder:_,renderOrder:h.renderOrder,z:E,group:x},i[t]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=g,d.groupOrder=_,d.renderOrder=h.renderOrder,d.z=E,d.group=x),t++,d}function a(h,f,g,_,E,x){let d=o(h,f,g,_,E,x);g.transmission>0?n.push(d):g.transparent===!0?s.push(d):e.push(d)}function c(h,f,g,_,E,x){let d=o(h,f,g,_,E,x);g.transmission>0?n.unshift(d):g.transparent===!0?s.unshift(d):e.unshift(d)}function l(h,f){e.length>1&&e.sort(h||vM),n.length>1&&n.sort(f||_p),s.length>1&&s.sort(f||_p)}function u(){for(let h=t,f=i.length;h<f;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function _M(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Mp,i.set(n,[o])):s>=r.length?(o=new Mp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function MM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new ge};break;case"SpotLight":e={position:new V,direction:new V,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function SM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var bM=0;function EM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wM(i){let t=new MM,e=SM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let s=new V,r=new en,o=new en;function a(l){let u=0,h=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let g=0,_=0,E=0,x=0,d=0,I=0,L=0,w=0,X=0,O=0,F=0;l.sort(EM);for(let A=0,b=l.length;A<b;A++){let C=l[A],J=C.color,Y=C.intensity,nt=C.distance,gt=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=J.r*Y,h+=J.g*Y,f+=J.b*Y;else if(C.isLightProbe){for(let at=0;at<9;at++)n.probe[at].addScaledVector(C.sh.coefficients[at],Y);F++}else if(C.isDirectionalLight){let at=t.get(C);if(at.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let bt=C.shadow,K=e.get(C);K.shadowIntensity=bt.intensity,K.shadowBias=bt.bias,K.shadowNormalBias=bt.normalBias,K.shadowRadius=bt.radius,K.shadowMapSize=bt.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=gt,n.directionalShadowMatrix[g]=C.shadow.matrix,I++}n.directional[g]=at,g++}else if(C.isSpotLight){let at=t.get(C);at.position.setFromMatrixPosition(C.matrixWorld),at.color.copy(J).multiplyScalar(Y),at.distance=nt,at.coneCos=Math.cos(C.angle),at.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),at.decay=C.decay,n.spot[E]=at;let bt=C.shadow;if(C.map&&(n.spotLightMap[X]=C.map,X++,bt.updateMatrices(C),C.castShadow&&O++),n.spotLightMatrix[E]=bt.matrix,C.castShadow){let K=e.get(C);K.shadowIntensity=bt.intensity,K.shadowBias=bt.bias,K.shadowNormalBias=bt.normalBias,K.shadowRadius=bt.radius,K.shadowMapSize=bt.mapSize,n.spotShadow[E]=K,n.spotShadowMap[E]=gt,w++}E++}else if(C.isRectAreaLight){let at=t.get(C);at.color.copy(J).multiplyScalar(Y),at.halfWidth.set(C.width*.5,0,0),at.halfHeight.set(0,C.height*.5,0),n.rectArea[x]=at,x++}else if(C.isPointLight){let at=t.get(C);if(at.color.copy(C.color).multiplyScalar(C.intensity),at.distance=C.distance,at.decay=C.decay,C.castShadow){let bt=C.shadow,K=e.get(C);K.shadowIntensity=bt.intensity,K.shadowBias=bt.bias,K.shadowNormalBias=bt.normalBias,K.shadowRadius=bt.radius,K.shadowMapSize=bt.mapSize,K.shadowCameraNear=bt.camera.near,K.shadowCameraFar=bt.camera.far,n.pointShadow[_]=K,n.pointShadowMap[_]=gt,n.pointShadowMatrix[_]=C.shadow.matrix,L++}n.point[_]=at,_++}else if(C.isHemisphereLight){let at=t.get(C);at.skyColor.copy(C.color).multiplyScalar(Y),at.groundColor.copy(C.groundColor).multiplyScalar(Y),n.hemi[d]=at,d++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let z=n.hash;(z.directionalLength!==g||z.pointLength!==_||z.spotLength!==E||z.rectAreaLength!==x||z.hemiLength!==d||z.numDirectionalShadows!==I||z.numPointShadows!==L||z.numSpotShadows!==w||z.numSpotMaps!==X||z.numLightProbes!==F)&&(n.directional.length=g,n.spot.length=E,n.rectArea.length=x,n.point.length=_,n.hemi.length=d,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=L,n.pointShadowMap.length=L,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=L,n.spotLightMatrix.length=w+X-O,n.spotLightMap.length=X,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=F,z.directionalLength=g,z.pointLength=_,z.spotLength=E,z.rectAreaLength=x,z.hemiLength=d,z.numDirectionalShadows=I,z.numPointShadows=L,z.numSpotShadows=w,z.numSpotMaps=X,z.numLightProbes=F,n.version=bM++)}function c(l,u){let h=0,f=0,g=0,_=0,E=0,x=u.matrixWorldInverse;for(let d=0,I=l.length;d<I;d++){let L=l[d];if(L.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),h++}else if(L.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),g++}else if(L.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(x),o.identity(),r.copy(L.matrixWorld),r.premultiply(x),o.extractRotation(r),w.halfWidth.set(L.width*.5,0,0),w.halfHeight.set(0,L.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(L.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(x),f++}else if(L.isHemisphereLight){let w=n.hemi[E];w.direction.setFromMatrixPosition(L.matrixWorld),w.direction.transformDirection(x),E++}}}return{setup:a,setupView:c,state:n}}function Sp(i){let t=new wM(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function TM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Sp(i),t.set(s,[a])):r>=o.length?(a=new Sp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Dh=class extends Ms{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=v0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uh=class extends Ms{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},AM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RM=`uniform sampler2D shadow_pass;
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
}`;function CM(i,t,e){let n=new sa,s=new Ce,r=new Ce,o=new Ze,a=new Dh({depthPacking:_0}),c=new Uh,l={},u=e.maxTextureSize,h={[Ys]:ti,[ti]:Ys,[Vi]:Vi},f=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:AM,fragmentShader:RM}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let _=new Gn;_.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new _n(_,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tl;let d=this.type;this.render=function(O,F,z){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||O.length===0)return;let A=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),J=i.state;J.setBlending(Xs),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let Y=d!==ps&&this.type===ps,nt=d===ps&&this.type!==ps;for(let gt=0,at=O.length;gt<at;gt++){let bt=O[gt],K=bt.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",bt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let Nt=K.getFrameExtents();if(s.multiply(Nt),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Nt.x),s.x=r.x*Nt.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Nt.y),s.y=r.y*Nt.y,K.mapSize.y=r.y)),K.map===null||Y===!0||nt===!0){let ee=this.type!==ps?{minFilter:Ti,magFilter:Ti}:{};K.map!==null&&K.map.dispose(),K.map=new Wi(s.x,s.y,ee),K.map.texture.name=bt.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let Zt=K.getViewportCount();for(let ee=0;ee<Zt;ee++){let ye=K.getViewport(ee);o.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),J.viewport(o),K.updateMatrices(bt,ee),n=K.getFrustum(),w(F,z,K.camera,bt,this.type)}K.isPointLightShadow!==!0&&this.type===ps&&I(K,z),K.needsUpdate=!1}d=this.type,x.needsUpdate=!1,i.setRenderTarget(A,b,C)};function I(O,F){let z=t.update(E);f.defines.VSM_SAMPLES!==O.blurSamples&&(f.defines.VSM_SAMPLES=O.blurSamples,g.defines.VSM_SAMPLES=O.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new Wi(s.x,s.y)),f.uniforms.shadow_pass.value=O.map.texture,f.uniforms.resolution.value=O.mapSize,f.uniforms.radius.value=O.radius,i.setRenderTarget(O.mapPass),i.clear(),i.renderBufferDirect(F,null,z,f,E,null),g.uniforms.shadow_pass.value=O.mapPass.texture,g.uniforms.resolution.value=O.mapSize,g.uniforms.radius.value=O.radius,i.setRenderTarget(O.map),i.clear(),i.renderBufferDirect(F,null,z,g,E,null)}function L(O,F,z,A){let b=null,C=z.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(C!==void 0)b=C;else if(b=z.isPointLight===!0?c:a,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let J=b.uuid,Y=F.uuid,nt=l[J];nt===void 0&&(nt={},l[J]=nt);let gt=nt[Y];gt===void 0&&(gt=b.clone(),nt[Y]=gt,F.addEventListener("dispose",X)),b=gt}if(b.visible=F.visible,b.wireframe=F.wireframe,A===ps?b.side=F.shadowSide!==null?F.shadowSide:F.side:b.side=F.shadowSide!==null?F.shadowSide:h[F.side],b.alphaMap=F.alphaMap,b.alphaTest=F.alphaTest,b.map=F.map,b.clipShadows=F.clipShadows,b.clippingPlanes=F.clippingPlanes,b.clipIntersection=F.clipIntersection,b.displacementMap=F.displacementMap,b.displacementScale=F.displacementScale,b.displacementBias=F.displacementBias,b.wireframeLinewidth=F.wireframeLinewidth,b.linewidth=F.linewidth,z.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let J=i.properties.get(b);J.light=z}return b}function w(O,F,z,A,b){if(O.visible===!1)return;if(O.layers.test(F.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&b===ps)&&(!O.frustumCulled||n.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,O.matrixWorld);let Y=t.update(O),nt=O.material;if(Array.isArray(nt)){let gt=Y.groups;for(let at=0,bt=gt.length;at<bt;at++){let K=gt[at],Nt=nt[K.materialIndex];if(Nt&&Nt.visible){let Zt=L(O,Nt,A,b);O.onBeforeShadow(i,O,F,z,Y,Zt,K),i.renderBufferDirect(z,null,Y,Zt,O,K),O.onAfterShadow(i,O,F,z,Y,Zt,K)}}}else if(nt.visible){let gt=L(O,nt,A,b);O.onBeforeShadow(i,O,F,z,Y,gt,null),i.renderBufferDirect(z,null,Y,gt,O,null),O.onAfterShadow(i,O,F,z,Y,gt,null)}}let J=O.children;for(let Y=0,nt=J.length;Y<nt;Y++)w(J[Y],F,z,A,b)}function X(O){O.target.removeEventListener("dispose",X);for(let z in l){let A=l[z],b=O.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}var PM={[Fu]:Bu,[ku]:Hu,[zu]:Gu,[go]:Vu,[Bu]:Fu,[Hu]:ku,[Gu]:zu,[Vu]:go};function IM(i,t){function e(){let H=!1,Gt=new Ze,ct=null,vt=new Ze(0,0,0,0);return{setMask:function(qt){ct!==qt&&!H&&(i.colorMask(qt,qt,qt,qt),ct=qt)},setLocked:function(qt){H=qt},setClear:function(qt,Wt,Ae,ln,Cn){Cn===!0&&(qt*=ln,Wt*=ln,Ae*=ln),Gt.set(qt,Wt,Ae,ln),vt.equals(Gt)===!1&&(i.clearColor(qt,Wt,Ae,ln),vt.copy(Gt))},reset:function(){H=!1,ct=null,vt.set(-1,0,0,0)}}}function n(){let H=!1,Gt=!1,ct=null,vt=null,qt=null;return{setReversed:function(Wt){if(Gt!==Wt){let Ae=t.get("EXT_clip_control");Gt?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT);let ln=qt;qt=null,this.setClear(ln)}Gt=Wt},getReversed:function(){return Gt},setTest:function(Wt){Wt?Vt(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(Wt){ct!==Wt&&!H&&(i.depthMask(Wt),ct=Wt)},setFunc:function(Wt){if(Gt&&(Wt=PM[Wt]),vt!==Wt){switch(Wt){case Fu:i.depthFunc(i.NEVER);break;case Bu:i.depthFunc(i.ALWAYS);break;case ku:i.depthFunc(i.LESS);break;case go:i.depthFunc(i.LEQUAL);break;case zu:i.depthFunc(i.EQUAL);break;case Vu:i.depthFunc(i.GEQUAL);break;case Hu:i.depthFunc(i.GREATER);break;case Gu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Wt}},setLocked:function(Wt){H=Wt},setClear:function(Wt){qt!==Wt&&(Gt&&(Wt=1-Wt),i.clearDepth(Wt),qt=Wt)},reset:function(){H=!1,ct=null,vt=null,qt=null,Gt=!1}}}function s(){let H=!1,Gt=null,ct=null,vt=null,qt=null,Wt=null,Ae=null,ln=null,Cn=null;return{setTest:function(Ge){H||(Ge?Vt(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(Ge){Gt!==Ge&&!H&&(i.stencilMask(Ge),Gt=Ge)},setFunc:function(Ge,We,Re){(ct!==Ge||vt!==We||qt!==Re)&&(i.stencilFunc(Ge,We,Re),ct=Ge,vt=We,qt=Re)},setOp:function(Ge,We,Re){(Wt!==Ge||Ae!==We||ln!==Re)&&(i.stencilOp(Ge,We,Re),Wt=Ge,Ae=We,ln=Re)},setLocked:function(Ge){H=Ge},setClear:function(Ge){Cn!==Ge&&(i.clearStencil(Ge),Cn=Ge)},reset:function(){H=!1,Gt=null,ct=null,vt=null,qt=null,Wt=null,Ae=null,ln=null,Cn=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,g=[],_=null,E=!1,x=null,d=null,I=null,L=null,w=null,X=null,O=null,F=new ge(0,0,0),z=0,A=!1,b=null,C=null,J=null,Y=null,nt=null,gt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),at=!1,bt=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(bt=parseFloat(/^WebGL (\d)/.exec(K)[1]),at=bt>=1):K.indexOf("OpenGL ES")!==-1&&(bt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),at=bt>=2);let Nt=null,Zt={},ee=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),re=new Ze().fromArray(ee),j=new Ze().fromArray(ye);function Dt(H,Gt,ct,vt){let qt=new Uint8Array(4),Wt=i.createTexture();i.bindTexture(H,Wt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<ct;Ae++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Gt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,qt):i.texImage2D(Gt+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,qt);return Wt}let Qt={};Qt[i.TEXTURE_2D]=Dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Qt[i.TEXTURE_CUBE_MAP]=Dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Qt[i.TEXTURE_2D_ARRAY]=Dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Qt[i.TEXTURE_3D]=Dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Vt(i.DEPTH_TEST),o.setFunc(go),ve(!1),Tt(Ef),Vt(i.CULL_FACE),N(Xs);function Vt(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function ue(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function st(H,Gt){return h[H]!==Gt?(i.bindFramebuffer(H,Gt),h[H]=Gt,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Gt),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Gt),!0):!1}function Et(H,Gt){let ct=g,vt=!1;if(H){ct=f.get(Gt),ct===void 0&&(ct=[],f.set(Gt,ct));let qt=H.textures;if(ct.length!==qt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Wt=0,Ae=qt.length;Wt<Ae;Wt++)ct[Wt]=i.COLOR_ATTACHMENT0+Wt;ct.length=qt.length,vt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,vt=!0);vt&&i.drawBuffers(ct)}function St(H){return _!==H?(i.useProgram(H),_=H,!0):!1}let Bt={[gr]:i.FUNC_ADD,[Yg]:i.FUNC_SUBTRACT,[Kg]:i.FUNC_REVERSE_SUBTRACT};Bt[Zg]=i.MIN,Bt[$g]=i.MAX;let he={[Jg]:i.ZERO,[jg]:i.ONE,[Qg]:i.SRC_COLOR,[Nu]:i.SRC_ALPHA,[r0]:i.SRC_ALPHA_SATURATE,[i0]:i.DST_COLOR,[e0]:i.DST_ALPHA,[t0]:i.ONE_MINUS_SRC_COLOR,[Ou]:i.ONE_MINUS_SRC_ALPHA,[s0]:i.ONE_MINUS_DST_COLOR,[n0]:i.ONE_MINUS_DST_ALPHA,[o0]:i.CONSTANT_COLOR,[a0]:i.ONE_MINUS_CONSTANT_COLOR,[c0]:i.CONSTANT_ALPHA,[l0]:i.ONE_MINUS_CONSTANT_ALPHA};function N(H,Gt,ct,vt,qt,Wt,Ae,ln,Cn,Ge){if(H===Xs){E===!0&&(ue(i.BLEND),E=!1);return}if(E===!1&&(Vt(i.BLEND),E=!0),H!==qg){if(H!==x||Ge!==A){if((d!==gr||w!==gr)&&(i.blendEquation(i.FUNC_ADD),d=gr,w=gr),Ge)switch(H){case ho:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wf:i.blendFunc(i.ONE,i.ONE);break;case Tf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Af:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case ho:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wf:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Tf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Af:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}I=null,L=null,X=null,O=null,F.set(0,0,0),z=0,x=H,A=Ge}return}qt=qt||Gt,Wt=Wt||ct,Ae=Ae||vt,(Gt!==d||qt!==w)&&(i.blendEquationSeparate(Bt[Gt],Bt[qt]),d=Gt,w=qt),(ct!==I||vt!==L||Wt!==X||Ae!==O)&&(i.blendFuncSeparate(he[ct],he[vt],he[Wt],he[Ae]),I=ct,L=vt,X=Wt,O=Ae),(ln.equals(F)===!1||Cn!==z)&&(i.blendColor(ln.r,ln.g,ln.b,Cn),F.copy(ln),z=Cn),x=H,A=!1}function hn(H,Gt){H.side===Vi?ue(i.CULL_FACE):Vt(i.CULL_FACE);let ct=H.side===ti;Gt&&(ct=!ct),ve(ct),H.blending===ho&&H.transparent===!1?N(Xs):N(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let vt=H.stencilWrite;a.setTest(vt),vt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),be(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Vt(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(H){b!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),b=H)}function Tt(H){H!==Gg?(Vt(i.CULL_FACE),H!==C&&(H===Ef?i.cullFace(i.BACK):H===Wg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),C=H}function It(H){H!==J&&(at&&i.lineWidth(H),J=H)}function be(H,Gt,ct){H?(Vt(i.POLYGON_OFFSET_FILL),(Y!==Gt||nt!==ct)&&(i.polygonOffset(Gt,ct),Y=Gt,nt=ct)):ue(i.POLYGON_OFFSET_FILL)}function Kt(H){H?Vt(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function R(H){H===void 0&&(H=i.TEXTURE0+gt-1),Nt!==H&&(i.activeTexture(H),Nt=H)}function S(H,Gt,ct){ct===void 0&&(Nt===null?ct=i.TEXTURE0+gt-1:ct=Nt);let vt=Zt[ct];vt===void 0&&(vt={type:void 0,texture:void 0},Zt[ct]=vt),(vt.type!==H||vt.texture!==Gt)&&(Nt!==ct&&(i.activeTexture(ct),Nt=ct),i.bindTexture(H,Gt||Qt[H]),vt.type=H,vt.texture=Gt)}function Z(){let H=Zt[Nt];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function lt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ft(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function oe(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ht(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function me(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function At(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ot(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function de(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _e(H){re.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),re.copy(H))}function jt(H){j.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),j.copy(H))}function Fe(H,Gt){let ct=l.get(Gt);ct===void 0&&(ct=new WeakMap,l.set(Gt,ct));let vt=ct.get(H);vt===void 0&&(vt=i.getUniformBlockIndex(Gt,H.name),ct.set(H,vt))}function Te(H,Gt){let vt=l.get(Gt).get(H);c.get(Gt)!==vt&&(i.uniformBlockBinding(Gt,vt,H.__bindingPointIndex),c.set(Gt,vt))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Nt=null,Zt={},h={},f=new WeakMap,g=[],_=null,E=!1,x=null,d=null,I=null,L=null,w=null,X=null,O=null,F=new ge(0,0,0),z=0,A=!1,b=null,C=null,J=null,Y=null,nt=null,re.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Vt,disable:ue,bindFramebuffer:st,drawBuffers:Et,useProgram:St,setBlending:N,setMaterial:hn,setFlipSided:ve,setCullFace:Tt,setLineWidth:It,setPolygonOffset:be,setScissorTest:Kt,activeTexture:R,bindTexture:S,unbindTexture:Z,compressedTexImage2D:lt,compressedTexImage3D:pt,texImage2D:Ot,texImage3D:de,updateUBOMapping:Fe,uniformBlockBinding:Te,texStorage2D:me,texStorage3D:At,texSubImage2D:ft,texSubImage3D:oe,compressedTexSubImage2D:ut,compressedTexSubImage3D:ht,scissor:_e,viewport:jt,reset:Qe}}function bp(i,t,e,n){let s=LM(n);switch(e){case kp:return i*t;case Vp:return i*t;case Hp:return i*t*2;case nd:return i*t/s.components*s.byteLength;case id:return i*t/s.components*s.byteLength;case Gp:return i*t*2/s.components*s.byteLength;case sd:return i*t*2/s.components*s.byteLength;case zp:return i*t*3/s.components*s.byteLength;case wi:return i*t*4/s.components*s.byteLength;case rd:return i*t*4/s.components*s.byteLength;case gc:case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yc:case vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zu:case Ju:return Math.max(i,16)*Math.max(t,8)/4;case Ku:case $u:return Math.max(i,8)*Math.max(t,8)/2;case ju:case Qu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case th:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ih:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ah:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ch:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case lh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case uh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case dh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ph:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _c:case mh:case gh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wp:case xh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case yh:case vh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function LM(i){switch(i){case _s:case Op:return{byteLength:1,components:1};case na:case Fp:case ca:return{byteLength:2,components:1};case td:case ed:return{byteLength:2,components:4};case vr:case Qh:case Ji:return{byteLength:4,components:1};case Bp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function DM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ce,u=new WeakMap,h,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,S){return g?new OffscreenCanvas(R,S):bc("canvas")}function E(R,S,Z){let lt=1,pt=Kt(R);if((pt.width>Z||pt.height>Z)&&(lt=Z/Math.max(pt.width,pt.height)),lt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ft=Math.floor(lt*pt.width),oe=Math.floor(lt*pt.height);h===void 0&&(h=_(ft,oe));let ut=S?_(ft,oe):h;return ut.width=ft,ut.height=oe,ut.getContext("2d").drawImage(R,0,0,ft,oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+ft+"x"+oe+")."),ut}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),R;return R}function x(R){return R.generateMipmaps}function d(R){i.generateMipmap(R)}function I(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function L(R,S,Z,lt,pt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ft=S;if(S===i.RED&&(Z===i.FLOAT&&(ft=i.R32F),Z===i.HALF_FLOAT&&(ft=i.R16F),Z===i.UNSIGNED_BYTE&&(ft=i.R8)),S===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ft=i.R8UI),Z===i.UNSIGNED_SHORT&&(ft=i.R16UI),Z===i.UNSIGNED_INT&&(ft=i.R32UI),Z===i.BYTE&&(ft=i.R8I),Z===i.SHORT&&(ft=i.R16I),Z===i.INT&&(ft=i.R32I)),S===i.RG&&(Z===i.FLOAT&&(ft=i.RG32F),Z===i.HALF_FLOAT&&(ft=i.RG16F),Z===i.UNSIGNED_BYTE&&(ft=i.RG8)),S===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ft=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ft=i.RG16UI),Z===i.UNSIGNED_INT&&(ft=i.RG32UI),Z===i.BYTE&&(ft=i.RG8I),Z===i.SHORT&&(ft=i.RG16I),Z===i.INT&&(ft=i.RG32I)),S===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),Z===i.UNSIGNED_INT&&(ft=i.RGB32UI),Z===i.BYTE&&(ft=i.RGB8I),Z===i.SHORT&&(ft=i.RGB16I),Z===i.INT&&(ft=i.RGB32I)),S===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ft=i.RGBA32UI),Z===i.BYTE&&(ft=i.RGBA8I),Z===i.SHORT&&(ft=i.RGBA16I),Z===i.INT&&(ft=i.RGBA32I)),S===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),S===i.RGBA){let oe=pt?nl:Ke.getTransfer(lt);Z===i.FLOAT&&(ft=i.RGBA32F),Z===i.HALF_FLOAT&&(ft=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ft=oe===an?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function w(R,S){let Z;return R?S===null||S===vr||S===vo?Z=i.DEPTH24_STENCIL8:S===Ji?Z=i.DEPTH32F_STENCIL8:S===na&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===vr||S===vo?Z=i.DEPTH_COMPONENT24:S===Ji?Z=i.DEPTH_COMPONENT32F:S===na&&(Z=i.DEPTH_COMPONENT16),Z}function X(R,S){return x(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ti&&R.minFilter!==Ui?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function O(R){let S=R.target;S.removeEventListener("dispose",O),z(S),S.isVideoTexture&&u.delete(S)}function F(R){let S=R.target;S.removeEventListener("dispose",F),b(S)}function z(R){let S=n.get(R);if(S.__webglInit===void 0)return;let Z=R.source,lt=f.get(Z);if(lt){let pt=lt[S.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&A(R),Object.keys(lt).length===0&&f.delete(Z)}n.remove(R)}function A(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let Z=R.source,lt=f.get(Z);delete lt[S.__cacheKey],o.memory.textures--}function b(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(S.__webglFramebuffer[lt]))for(let pt=0;pt<S.__webglFramebuffer[lt].length;pt++)i.deleteFramebuffer(S.__webglFramebuffer[lt][pt]);else i.deleteFramebuffer(S.__webglFramebuffer[lt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[lt])}else{if(Array.isArray(S.__webglFramebuffer))for(let lt=0;lt<S.__webglFramebuffer.length;lt++)i.deleteFramebuffer(S.__webglFramebuffer[lt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let lt=0;lt<S.__webglColorRenderbuffer.length;lt++)S.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[lt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Z=R.textures;for(let lt=0,pt=Z.length;lt<pt;lt++){let ft=n.get(Z[lt]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),o.memory.textures--),n.remove(Z[lt])}n.remove(R)}let C=0;function J(){C=0}function Y(){let R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function nt(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function gt(R,S){let Z=n.get(R);if(R.isVideoTexture&&It(R),R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){let lt=R.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(Z,R,S);return}}e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+S)}function at(R,S){let Z=n.get(R);if(R.version>0&&Z.__version!==R.version){j(Z,R,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+S)}function bt(R,S){let Z=n.get(R);if(R.version>0&&Z.__version!==R.version){j(Z,R,S);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+S)}function K(R,S){let Z=n.get(R);if(R.version>0&&Z.__version!==R.version){Dt(Z,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+S)}let Nt={[qu]:i.REPEAT,[yr]:i.CLAMP_TO_EDGE,[Yu]:i.MIRRORED_REPEAT},Zt={[Ti]:i.NEAREST,[y0]:i.NEAREST_MIPMAP_NEAREST,[Va]:i.NEAREST_MIPMAP_LINEAR,[Ui]:i.LINEAR,[ru]:i.LINEAR_MIPMAP_NEAREST,[gs]:i.LINEAR_MIPMAP_LINEAR},ee={[S0]:i.NEVER,[R0]:i.ALWAYS,[b0]:i.LESS,[qp]:i.LEQUAL,[E0]:i.EQUAL,[A0]:i.GEQUAL,[w0]:i.GREATER,[T0]:i.NOTEQUAL};function ye(R,S){if(S.type===Ji&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ui||S.magFilter===ru||S.magFilter===Va||S.magFilter===gs||S.minFilter===Ui||S.minFilter===ru||S.minFilter===Va||S.minFilter===gs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Nt[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Nt[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Nt[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Zt[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Zt[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ee[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ti||S.minFilter!==Va&&S.minFilter!==gs||S.type===Ji&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function re(R,S){let Z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",O));let lt=S.source,pt=f.get(lt);pt===void 0&&(pt={},f.set(lt,pt));let ft=nt(S);if(ft!==R.__cacheKey){pt[ft]===void 0&&(pt[ft]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),pt[ft].usedTimes++;let oe=pt[R.__cacheKey];oe!==void 0&&(pt[R.__cacheKey].usedTimes--,oe.usedTimes===0&&A(S)),R.__cacheKey=ft,R.__webglTexture=pt[ft].texture}return Z}function j(R,S,Z){let lt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(lt=i.TEXTURE_3D);let pt=re(R,S),ft=S.source;e.bindTexture(lt,R.__webglTexture,i.TEXTURE0+Z);let oe=n.get(ft);if(ft.version!==oe.__version||pt===!0){e.activeTexture(i.TEXTURE0+Z);let ut=Ke.getPrimaries(Ke.workingColorSpace),ht=S.colorSpace===Hi?null:Ke.getPrimaries(S.colorSpace),me=S.colorSpace===Hi||ut===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let At=E(S.image,!1,s.maxTextureSize);At=be(S,At);let Ot=r.convert(S.format,S.colorSpace),de=r.convert(S.type),_e=L(S.internalFormat,Ot,de,S.colorSpace,S.isVideoTexture);ye(lt,S);let jt,Fe=S.mipmaps,Te=S.isVideoTexture!==!0,Qe=oe.__version===void 0||pt===!0,H=ft.dataReady,Gt=X(S,At);if(S.isDepthTexture)_e=w(S.format===_o,S.type),Qe&&(Te?e.texStorage2D(i.TEXTURE_2D,1,_e,At.width,At.height):e.texImage2D(i.TEXTURE_2D,0,_e,At.width,At.height,0,Ot,de,null));else if(S.isDataTexture)if(Fe.length>0){Te&&Qe&&e.texStorage2D(i.TEXTURE_2D,Gt,_e,Fe[0].width,Fe[0].height);for(let ct=0,vt=Fe.length;ct<vt;ct++)jt=Fe[ct],Te?H&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,jt.width,jt.height,Ot,de,jt.data):e.texImage2D(i.TEXTURE_2D,ct,_e,jt.width,jt.height,0,Ot,de,jt.data);S.generateMipmaps=!1}else Te?(Qe&&e.texStorage2D(i.TEXTURE_2D,Gt,_e,At.width,At.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At.width,At.height,Ot,de,At.data)):e.texImage2D(i.TEXTURE_2D,0,_e,At.width,At.height,0,Ot,de,At.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Te&&Qe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,_e,Fe[0].width,Fe[0].height,At.depth);for(let ct=0,vt=Fe.length;ct<vt;ct++)if(jt=Fe[ct],S.format!==wi)if(Ot!==null)if(Te){if(H)if(S.layerUpdates.size>0){let qt=bp(jt.width,jt.height,S.format,S.type);for(let Wt of S.layerUpdates){let Ae=jt.data.subarray(Wt*qt/jt.data.BYTES_PER_ELEMENT,(Wt+1)*qt/jt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Wt,jt.width,jt.height,1,Ot,Ae)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,jt.width,jt.height,At.depth,Ot,jt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,_e,jt.width,jt.height,At.depth,0,jt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,jt.width,jt.height,At.depth,Ot,de,jt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,_e,jt.width,jt.height,At.depth,0,Ot,de,jt.data)}else{Te&&Qe&&e.texStorage2D(i.TEXTURE_2D,Gt,_e,Fe[0].width,Fe[0].height);for(let ct=0,vt=Fe.length;ct<vt;ct++)jt=Fe[ct],S.format!==wi?Ot!==null?Te?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,jt.width,jt.height,Ot,jt.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,_e,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?H&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,jt.width,jt.height,Ot,de,jt.data):e.texImage2D(i.TEXTURE_2D,ct,_e,jt.width,jt.height,0,Ot,de,jt.data)}else if(S.isDataArrayTexture)if(Te){if(Qe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,_e,At.width,At.height,At.depth),H)if(S.layerUpdates.size>0){let ct=bp(At.width,At.height,S.format,S.type);for(let vt of S.layerUpdates){let qt=At.data.subarray(vt*ct/At.data.BYTES_PER_ELEMENT,(vt+1)*ct/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,vt,At.width,At.height,1,Ot,de,qt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Ot,de,At.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,_e,At.width,At.height,At.depth,0,Ot,de,At.data);else if(S.isData3DTexture)Te?(Qe&&e.texStorage3D(i.TEXTURE_3D,Gt,_e,At.width,At.height,At.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Ot,de,At.data)):e.texImage3D(i.TEXTURE_3D,0,_e,At.width,At.height,At.depth,0,Ot,de,At.data);else if(S.isFramebufferTexture){if(Qe)if(Te)e.texStorage2D(i.TEXTURE_2D,Gt,_e,At.width,At.height);else{let ct=At.width,vt=At.height;for(let qt=0;qt<Gt;qt++)e.texImage2D(i.TEXTURE_2D,qt,_e,ct,vt,0,Ot,de,null),ct>>=1,vt>>=1}}else if(Fe.length>0){if(Te&&Qe){let ct=Kt(Fe[0]);e.texStorage2D(i.TEXTURE_2D,Gt,_e,ct.width,ct.height)}for(let ct=0,vt=Fe.length;ct<vt;ct++)jt=Fe[ct],Te?H&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Ot,de,jt):e.texImage2D(i.TEXTURE_2D,ct,_e,Ot,de,jt);S.generateMipmaps=!1}else if(Te){if(Qe){let ct=Kt(At);e.texStorage2D(i.TEXTURE_2D,Gt,_e,ct.width,ct.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot,de,At)}else e.texImage2D(i.TEXTURE_2D,0,_e,Ot,de,At);x(S)&&d(lt),oe.__version=ft.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Dt(R,S,Z){if(S.image.length!==6)return;let lt=re(R,S),pt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+Z);let ft=n.get(pt);if(pt.version!==ft.__version||lt===!0){e.activeTexture(i.TEXTURE0+Z);let oe=Ke.getPrimaries(Ke.workingColorSpace),ut=S.colorSpace===Hi?null:Ke.getPrimaries(S.colorSpace),ht=S.colorSpace===Hi||oe===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let me=S.isCompressedTexture||S.image[0].isCompressedTexture,At=S.image[0]&&S.image[0].isDataTexture,Ot=[];for(let vt=0;vt<6;vt++)!me&&!At?Ot[vt]=E(S.image[vt],!0,s.maxCubemapSize):Ot[vt]=At?S.image[vt].image:S.image[vt],Ot[vt]=be(S,Ot[vt]);let de=Ot[0],_e=r.convert(S.format,S.colorSpace),jt=r.convert(S.type),Fe=L(S.internalFormat,_e,jt,S.colorSpace),Te=S.isVideoTexture!==!0,Qe=ft.__version===void 0||lt===!0,H=pt.dataReady,Gt=X(S,de);ye(i.TEXTURE_CUBE_MAP,S);let ct;if(me){Te&&Qe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,Fe,de.width,de.height);for(let vt=0;vt<6;vt++){ct=Ot[vt].mipmaps;for(let qt=0;qt<ct.length;qt++){let Wt=ct[qt];S.format!==wi?_e!==null?Te?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt,0,0,Wt.width,Wt.height,_e,Wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt,Fe,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt,0,0,Wt.width,Wt.height,_e,jt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt,Fe,Wt.width,Wt.height,0,_e,jt,Wt.data)}}}else{if(ct=S.mipmaps,Te&&Qe){ct.length>0&&Gt++;let vt=Kt(Ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,Fe,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(At){Te?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Ot[vt].width,Ot[vt].height,_e,jt,Ot[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Fe,Ot[vt].width,Ot[vt].height,0,_e,jt,Ot[vt].data);for(let qt=0;qt<ct.length;qt++){let Ae=ct[qt].image[vt].image;Te?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt+1,0,0,Ae.width,Ae.height,_e,jt,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt+1,Fe,Ae.width,Ae.height,0,_e,jt,Ae.data)}}else{Te?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,_e,jt,Ot[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Fe,_e,jt,Ot[vt]);for(let qt=0;qt<ct.length;qt++){let Wt=ct[qt];Te?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt+1,0,0,_e,jt,Wt.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt+1,Fe,_e,jt,Wt.image[vt])}}}x(S)&&d(i.TEXTURE_CUBE_MAP),ft.__version=pt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Qt(R,S,Z,lt,pt,ft){let oe=r.convert(Z.format,Z.colorSpace),ut=r.convert(Z.type),ht=L(Z.internalFormat,oe,ut,Z.colorSpace),me=n.get(S),At=n.get(Z);if(At.__renderTarget=S,!me.__hasExternalTextures){let Ot=Math.max(1,S.width>>ft),de=Math.max(1,S.height>>ft);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,ft,ht,Ot,de,S.depth,0,oe,ut,null):e.texImage2D(pt,ft,ht,Ot,de,0,oe,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,pt,At.__webglTexture,0,ve(S)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,pt,At.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(R,S,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let lt=S.depthTexture,pt=lt&&lt.isDepthTexture?lt.type:null,ft=w(S.stencilBuffer,pt),oe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=ve(S);Tt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,ft,S.width,S.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,ft,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ft,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,R)}else{let lt=S.textures;for(let pt=0;pt<lt.length;pt++){let ft=lt[pt],oe=r.convert(ft.format,ft.colorSpace),ut=r.convert(ft.type),ht=L(ft.internalFormat,oe,ut,ft.colorSpace),me=ve(S);Z&&Tt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,ht,S.width,S.height):Tt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,ht,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ht,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let lt=n.get(S.depthTexture);lt.__renderTarget=S,(!lt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),gt(S.depthTexture,0);let pt=lt.__webglTexture,ft=ve(S);if(S.depthTexture.format===fo)Tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0);else if(S.depthTexture.format===_o)Tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function st(R){let S=n.get(R),Z=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let lt=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),lt){let pt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,lt.removeEventListener("dispose",pt)};lt.addEventListener("dispose",pt),S.__depthDisposeCallback=pt}S.__boundDepthTexture=lt}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");ue(S.__webglFramebuffer,R)}else if(Z){S.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[lt]),S.__webglDepthbuffer[lt]===void 0)S.__webglDepthbuffer[lt]=i.createRenderbuffer(),Vt(S.__webglDepthbuffer[lt],R,!1);else{let pt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,ft)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Vt(S.__webglDepthbuffer,R,!1);else{let lt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(R,S,Z){let lt=n.get(R);S!==void 0&&Qt(lt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&st(R)}function St(R){let S=R.texture,Z=n.get(R),lt=n.get(S);R.addEventListener("dispose",F);let pt=R.textures,ft=R.isWebGLCubeRenderTarget===!0,oe=pt.length>1;if(oe||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=S.version,o.memory.textures++),ft){Z.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer[ut]=[];for(let ht=0;ht<S.mipmaps.length;ht++)Z.__webglFramebuffer[ut][ht]=i.createFramebuffer()}else Z.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ut=0;ut<S.mipmaps.length;ut++)Z.__webglFramebuffer[ut]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(oe)for(let ut=0,ht=pt.length;ut<ht;ut++){let me=n.get(pt[ut]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Tt(R)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ut=0;ut<pt.length;ut++){let ht=pt[ut];Z.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ut]);let me=r.convert(ht.format,ht.colorSpace),At=r.convert(ht.type),Ot=L(ht.internalFormat,me,At,ht.colorSpace,R.isXRRenderTarget===!0),de=ve(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Ot,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Vt(Z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),ye(i.TEXTURE_CUBE_MAP,S);for(let ut=0;ut<6;ut++)if(S.mipmaps&&S.mipmaps.length>0)for(let ht=0;ht<S.mipmaps.length;ht++)Qt(Z.__webglFramebuffer[ut][ht],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ht);else Qt(Z.__webglFramebuffer[ut],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);x(S)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(oe){for(let ut=0,ht=pt.length;ut<ht;ut++){let me=pt[ut],At=n.get(me);e.bindTexture(i.TEXTURE_2D,At.__webglTexture),ye(i.TEXTURE_2D,me),Qt(Z.__webglFramebuffer,R,me,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),x(me)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ut=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,lt.__webglTexture),ye(ut,S),S.mipmaps&&S.mipmaps.length>0)for(let ht=0;ht<S.mipmaps.length;ht++)Qt(Z.__webglFramebuffer[ht],R,S,i.COLOR_ATTACHMENT0,ut,ht);else Qt(Z.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,ut,0);x(S)&&d(ut),e.unbindTexture()}R.depthBuffer&&st(R)}function Bt(R){let S=R.textures;for(let Z=0,lt=S.length;Z<lt;Z++){let pt=S[Z];if(x(pt)){let ft=I(R),oe=n.get(pt).__webglTexture;e.bindTexture(ft,oe),d(ft),e.unbindTexture()}}}let he=[],N=[];function hn(R){if(R.samples>0){if(Tt(R)===!1){let S=R.textures,Z=R.width,lt=R.height,pt=i.COLOR_BUFFER_BIT,ft=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(R),ut=S.length>1;if(ut)for(let ht=0;ht<S.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ht=0;ht<S.length;ht++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[ht]);let me=n.get(S[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,Z,lt,0,0,Z,lt,pt,i.NEAREST),c===!0&&(he.length=0,N.length=0,he.push(i.COLOR_ATTACHMENT0+ht),R.depthBuffer&&R.resolveDepthBuffer===!1&&(he.push(ft),N.push(ft),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let ht=0;ht<S.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,oe.__webglColorRenderbuffer[ht]);let me=n.get(S[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,me,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ve(R){return Math.min(s.maxSamples,R.samples)}function Tt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function It(R){let S=o.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function be(R,S){let Z=R.colorSpace,lt=R.format,pt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Z!==bo&&Z!==Hi&&(Ke.getTransfer(Z)===an?(lt!==wi||pt!==_s)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),S}function Kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Y,this.resetTextureUnits=J,this.setTexture2D=gt,this.setTexture2DArray=at,this.setTexture3D=bt,this.setTextureCube=K,this.rebindTextures=Et,this.setupRenderTarget=St,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=hn,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Qt,this.useMultisampledRTT=Tt}function UM(i,t){function e(n,s=Hi){let r,o=Ke.getTransfer(s);if(n===_s)return i.UNSIGNED_BYTE;if(n===td)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ed)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Op)return i.BYTE;if(n===Fp)return i.SHORT;if(n===na)return i.UNSIGNED_SHORT;if(n===Qh)return i.INT;if(n===vr)return i.UNSIGNED_INT;if(n===Ji)return i.FLOAT;if(n===ca)return i.HALF_FLOAT;if(n===kp)return i.ALPHA;if(n===zp)return i.RGB;if(n===wi)return i.RGBA;if(n===Vp)return i.LUMINANCE;if(n===Hp)return i.LUMINANCE_ALPHA;if(n===fo)return i.DEPTH_COMPONENT;if(n===_o)return i.DEPTH_STENCIL;if(n===nd)return i.RED;if(n===id)return i.RED_INTEGER;if(n===Gp)return i.RG;if(n===sd)return i.RG_INTEGER;if(n===rd)return i.RGBA_INTEGER;if(n===gc||n===xc||n===yc||n===vc)if(o===an)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ku||n===Zu||n===$u||n===Ju)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ku)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$u)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ju)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ju||n===Qu||n===th)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ju||n===Qu)return o===an?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===th)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===eh||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===ch||n===lh||n===uh||n===hh||n===dh||n===fh||n===ph)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===eh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ih)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ah)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ch)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fh)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ph)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_c||n===mh||n===gh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_c)return o===an?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wp||n===xh||n===yh||n===vh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Nh=class extends ci{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ws=class extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},NM={type:"move"},ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ws,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ws,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ws,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let E of t.hand.values()){let x=e.getJointPose(E,n),d=this._getHandJoint(l,E);x!==null&&(d.matrix.fromArray(x.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=x.radius),d.visible=x!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),g=.02,_=.005;l.inputState.pinching&&f>g+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=g-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(NM)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ws;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},OM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FM=`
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

}`,Oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ei,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xi({vertexShader:OM,fragmentShader:FM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _n(new Lc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fh=class extends Ks{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,g=null,_=null,E=new Oh,x=e.getContextAttributes(),d=null,I=null,L=[],w=[],X=new Ce,O=null,F=new ci;F.viewport=new Ze;let z=new ci;z.viewport=new Ze;let A=[F,z],b=new Nh,C=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Dt=L[j];return Dt===void 0&&(Dt=new ea,L[j]=Dt),Dt.getTargetRaySpace()},this.getControllerGrip=function(j){let Dt=L[j];return Dt===void 0&&(Dt=new ea,L[j]=Dt),Dt.getGripSpace()},this.getHand=function(j){let Dt=L[j];return Dt===void 0&&(Dt=new ea,L[j]=Dt),Dt.getHandSpace()};function Y(j){let Dt=w.indexOf(j.inputSource);if(Dt===-1)return;let Qt=L[Dt];Qt!==void 0&&(Qt.update(j.inputSource,j.frame,l||o),Qt.dispatchEvent({type:j.type,data:j.inputSource}))}function nt(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",gt);for(let j=0;j<L.length;j++){let Dt=w[j];Dt!==null&&(w[j]=null,L[j].disconnect(Dt))}C=null,J=null,E.reset(),t.setRenderTarget(d),g=null,f=null,h=null,s=null,I=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(O),t.setSize(X.width,X.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",gt),x.xrCompatible!==!0&&await e.makeXRCompatible(),O=t.getPixelRatio(),t.getSize(X),s.renderState.layers===void 0){let Dt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),I=new Wi(g.framebufferWidth,g.framebufferHeight,{format:wi,type:_s,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let Dt=null,Qt=null,Vt=null;x.depth&&(Vt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=x.stencil?_o:fo,Qt=x.stencil?vo:vr);let ue={colorFormat:e.RGBA8,depthFormat:Vt,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(ue),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),I=new Wi(f.textureWidth,f.textureHeight,{format:wi,type:_s,depthTexture:new Nc(f.textureWidth,f.textureHeight,Qt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function gt(j){for(let Dt=0;Dt<j.removed.length;Dt++){let Qt=j.removed[Dt],Vt=w.indexOf(Qt);Vt>=0&&(w[Vt]=null,L[Vt].disconnect(Qt))}for(let Dt=0;Dt<j.added.length;Dt++){let Qt=j.added[Dt],Vt=w.indexOf(Qt);if(Vt===-1){for(let st=0;st<L.length;st++)if(st>=w.length){w.push(Qt),Vt=st;break}else if(w[st]===null){w[st]=Qt,Vt=st;break}if(Vt===-1)break}let ue=L[Vt];ue&&ue.connect(Qt)}}let at=new V,bt=new V;function K(j,Dt,Qt){at.setFromMatrixPosition(Dt.matrixWorld),bt.setFromMatrixPosition(Qt.matrixWorld);let Vt=at.distanceTo(bt),ue=Dt.projectionMatrix.elements,st=Qt.projectionMatrix.elements,Et=ue[14]/(ue[10]-1),St=ue[14]/(ue[10]+1),Bt=(ue[9]+1)/ue[5],he=(ue[9]-1)/ue[5],N=(ue[8]-1)/ue[0],hn=(st[8]+1)/st[0],ve=Et*N,Tt=Et*hn,It=Vt/(-N+hn),be=It*-N;if(Dt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(be),j.translateZ(It),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ue[10]===-1)j.projectionMatrix.copy(Dt.projectionMatrix),j.projectionMatrixInverse.copy(Dt.projectionMatrixInverse);else{let Kt=Et+It,R=St+It,S=ve-be,Z=Tt+(Vt-be),lt=Bt*St/R*Kt,pt=he*St/R*Kt;j.projectionMatrix.makePerspective(S,Z,lt,pt,Kt,R),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Nt(j,Dt){Dt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Dt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Dt=j.near,Qt=j.far;E.texture!==null&&(E.depthNear>0&&(Dt=E.depthNear),E.depthFar>0&&(Qt=E.depthFar)),b.near=z.near=F.near=Dt,b.far=z.far=F.far=Qt,(C!==b.near||J!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,J=b.far),F.layers.mask=j.layers.mask|2,z.layers.mask=j.layers.mask|4,b.layers.mask=F.layers.mask|z.layers.mask;let Vt=j.parent,ue=b.cameras;Nt(b,Vt);for(let st=0;st<ue.length;st++)Nt(ue[st],Vt);ue.length===2?K(b,F,z):b.projectionMatrix.copy(F.projectionMatrix),Zt(j,b,Vt)};function Zt(j,Dt,Qt){Qt===null?j.matrix.copy(Dt.matrixWorld):(j.matrix.copy(Qt.matrixWorld),j.matrix.invert(),j.matrix.multiply(Dt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Dt.projectionMatrix),j.projectionMatrixInverse.copy(Dt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ia*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&g===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=j)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(b)};let ee=null;function ye(j,Dt){if(u=Dt.getViewerPose(l||o),_=Dt,u!==null){let Qt=u.views;g!==null&&(t.setRenderTargetFramebuffer(I,g.framebuffer),t.setRenderTarget(I));let Vt=!1;Qt.length!==b.cameras.length&&(b.cameras.length=0,Vt=!0);for(let st=0;st<Qt.length;st++){let Et=Qt[st],St=null;if(g!==null)St=g.getViewport(Et);else{let he=h.getViewSubImage(f,Et);St=he.viewport,st===0&&(t.setRenderTargetTextures(I,he.colorTexture,f.ignoreDepthValues?void 0:he.depthStencilTexture),t.setRenderTarget(I))}let Bt=A[st];Bt===void 0&&(Bt=new ci,Bt.layers.enable(st),Bt.viewport=new Ze,A[st]=Bt),Bt.matrix.fromArray(Et.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(Et.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(St.x,St.y,St.width,St.height),st===0&&(b.matrix.copy(Bt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Vt===!0&&b.cameras.push(Bt)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")){let st=h.getDepthInformation(Qt[0]);st&&st.isValid&&st.texture&&E.init(t,st,s.renderState)}}for(let Qt=0;Qt<L.length;Qt++){let Vt=w[Qt],ue=L[Qt];Vt!==null&&ue!==void 0&&ue.update(Vt,Dt,l||o)}ee&&ee(j,Dt),Dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Dt}),_=null}let re=new Jp;re.setAnimationLoop(ye),this.setAnimationLoop=function(j){ee=j},this.dispose=function(){}}},pr=new ji,BM=new en;function kM(i,t){function e(x,d){x.matrixAutoUpdate===!0&&x.updateMatrix(),d.value.copy(x.matrix)}function n(x,d){d.color.getRGB(x.fogColor.value,$p(i)),d.isFog?(x.fogNear.value=d.near,x.fogFar.value=d.far):d.isFogExp2&&(x.fogDensity.value=d.density)}function s(x,d,I,L,w){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(x,d):d.isMeshToonMaterial?(r(x,d),h(x,d)):d.isMeshPhongMaterial?(r(x,d),u(x,d)):d.isMeshStandardMaterial?(r(x,d),f(x,d),d.isMeshPhysicalMaterial&&g(x,d,w)):d.isMeshMatcapMaterial?(r(x,d),_(x,d)):d.isMeshDepthMaterial?r(x,d):d.isMeshDistanceMaterial?(r(x,d),E(x,d)):d.isMeshNormalMaterial?r(x,d):d.isLineBasicMaterial?(o(x,d),d.isLineDashedMaterial&&a(x,d)):d.isPointsMaterial?c(x,d,I,L):d.isSpriteMaterial?l(x,d):d.isShadowMaterial?(x.color.value.copy(d.color),x.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(x,d){x.opacity.value=d.opacity,d.color&&x.diffuse.value.copy(d.color),d.emissive&&x.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(x.map.value=d.map,e(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.bumpMap&&(x.bumpMap.value=d.bumpMap,e(d.bumpMap,x.bumpMapTransform),x.bumpScale.value=d.bumpScale,d.side===ti&&(x.bumpScale.value*=-1)),d.normalMap&&(x.normalMap.value=d.normalMap,e(d.normalMap,x.normalMapTransform),x.normalScale.value.copy(d.normalScale),d.side===ti&&x.normalScale.value.negate()),d.displacementMap&&(x.displacementMap.value=d.displacementMap,e(d.displacementMap,x.displacementMapTransform),x.displacementScale.value=d.displacementScale,x.displacementBias.value=d.displacementBias),d.emissiveMap&&(x.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,x.emissiveMapTransform)),d.specularMap&&(x.specularMap.value=d.specularMap,e(d.specularMap,x.specularMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest);let I=t.get(d),L=I.envMap,w=I.envMapRotation;L&&(x.envMap.value=L,pr.copy(w),pr.x*=-1,pr.y*=-1,pr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),x.envMapRotation.value.setFromMatrix4(BM.makeRotationFromEuler(pr)),x.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=d.reflectivity,x.ior.value=d.ior,x.refractionRatio.value=d.refractionRatio),d.lightMap&&(x.lightMap.value=d.lightMap,x.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,x.lightMapTransform)),d.aoMap&&(x.aoMap.value=d.aoMap,x.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,x.aoMapTransform))}function o(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,d.map&&(x.map.value=d.map,e(d.map,x.mapTransform))}function a(x,d){x.dashSize.value=d.dashSize,x.totalSize.value=d.dashSize+d.gapSize,x.scale.value=d.scale}function c(x,d,I,L){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.size.value=d.size*I,x.scale.value=L*.5,d.map&&(x.map.value=d.map,e(d.map,x.uvTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function l(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.rotation.value=d.rotation,d.map&&(x.map.value=d.map,e(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function u(x,d){x.specular.value.copy(d.specular),x.shininess.value=Math.max(d.shininess,1e-4)}function h(x,d){d.gradientMap&&(x.gradientMap.value=d.gradientMap)}function f(x,d){x.metalness.value=d.metalness,d.metalnessMap&&(x.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,x.metalnessMapTransform)),x.roughness.value=d.roughness,d.roughnessMap&&(x.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,x.roughnessMapTransform)),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)}function g(x,d,I){x.ior.value=d.ior,d.sheen>0&&(x.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),x.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(x.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,x.sheenColorMapTransform)),d.sheenRoughnessMap&&(x.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,x.sheenRoughnessMapTransform))),d.clearcoat>0&&(x.clearcoat.value=d.clearcoat,x.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(x.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,x.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(x.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ti&&x.clearcoatNormalScale.value.negate())),d.dispersion>0&&(x.dispersion.value=d.dispersion),d.iridescence>0&&(x.iridescence.value=d.iridescence,x.iridescenceIOR.value=d.iridescenceIOR,x.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(x.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,x.iridescenceMapTransform)),d.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),d.transmission>0&&(x.transmission.value=d.transmission,x.transmissionSamplerMap.value=I.texture,x.transmissionSamplerSize.value.set(I.width,I.height),d.transmissionMap&&(x.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,x.transmissionMapTransform)),x.thickness.value=d.thickness,d.thicknessMap&&(x.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=d.attenuationDistance,x.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(x.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(x.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=d.specularIntensity,x.specularColor.value.copy(d.specularColor),d.specularColorMap&&(x.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,x.specularColorMapTransform)),d.specularIntensityMap&&(x.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,d){d.matcap&&(x.matcap.value=d.matcap)}function E(x,d){let I=t.get(d).light;x.referencePosition.value.setFromMatrixPosition(I.matrixWorld),x.nearDistance.value=I.shadow.camera.near,x.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zM(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(I,L){let w=L.program;n.uniformBlockBinding(I,w)}function l(I,L){let w=s[I.id];w===void 0&&(_(I),w=u(I),s[I.id]=w,I.addEventListener("dispose",x));let X=L.program;n.updateUBOMapping(I,X);let O=t.render.frame;r[I.id]!==O&&(f(I),r[I.id]=O)}function u(I){let L=h();I.__bindingPointIndex=L;let w=i.createBuffer(),X=I.__size,O=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,X,O),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,L,w),w}function h(){for(let I=0;I<a;I++)if(o.indexOf(I)===-1)return o.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(I){let L=s[I.id],w=I.uniforms,X=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let O=0,F=w.length;O<F;O++){let z=Array.isArray(w[O])?w[O]:[w[O]];for(let A=0,b=z.length;A<b;A++){let C=z[A];if(g(C,O,A,X)===!0){let J=C.__offset,Y=Array.isArray(C.value)?C.value:[C.value],nt=0;for(let gt=0;gt<Y.length;gt++){let at=Y[gt],bt=E(at);typeof at=="number"||typeof at=="boolean"?(C.__data[0]=at,i.bufferSubData(i.UNIFORM_BUFFER,J+nt,C.__data)):at.isMatrix3?(C.__data[0]=at.elements[0],C.__data[1]=at.elements[1],C.__data[2]=at.elements[2],C.__data[3]=0,C.__data[4]=at.elements[3],C.__data[5]=at.elements[4],C.__data[6]=at.elements[5],C.__data[7]=0,C.__data[8]=at.elements[6],C.__data[9]=at.elements[7],C.__data[10]=at.elements[8],C.__data[11]=0):(at.toArray(C.__data,nt),nt+=bt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,J,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(I,L,w,X){let O=I.value,F=L+"_"+w;if(X[F]===void 0)return typeof O=="number"||typeof O=="boolean"?X[F]=O:X[F]=O.clone(),!0;{let z=X[F];if(typeof O=="number"||typeof O=="boolean"){if(z!==O)return X[F]=O,!0}else if(z.equals(O)===!1)return z.copy(O),!0}return!1}function _(I){let L=I.uniforms,w=0,X=16;for(let F=0,z=L.length;F<z;F++){let A=Array.isArray(L[F])?L[F]:[L[F]];for(let b=0,C=A.length;b<C;b++){let J=A[b],Y=Array.isArray(J.value)?J.value:[J.value];for(let nt=0,gt=Y.length;nt<gt;nt++){let at=Y[nt],bt=E(at),K=w%X,Nt=K%bt.boundary,Zt=K+Nt;w+=Nt,Zt!==0&&X-Zt<bt.storage&&(w+=X-Zt),J.__data=new Float32Array(bt.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=w,w+=bt.storage}}}let O=w%X;return O>0&&(w+=X-O),I.__size=w,I.__cache={},this}function E(I){let L={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(L.boundary=4,L.storage=4):I.isVector2?(L.boundary=8,L.storage=8):I.isVector3||I.isColor?(L.boundary=16,L.storage=12):I.isVector4?(L.boundary=16,L.storage=16):I.isMatrix3?(L.boundary=48,L.storage=48):I.isMatrix4?(L.boundary=64,L.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),L}function x(I){let L=I.target;L.removeEventListener("dispose",x);let w=o.indexOf(L.__bindingPointIndex);o.splice(w,1),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function d(){for(let I in s)i.deleteBuffer(s[I]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Oc=class{constructor(t={}){let{canvas:e=X0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=new Uint32Array(4),E=new Int32Array(4),x=null,d=null,I=[],L=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=jn,this.toneMapping=qs,this.toneMappingExposure=1;let w=this,X=!1,O=0,F=0,z=null,A=-1,b=null,C=new Ze,J=new Ze,Y=null,nt=new ge(0),gt=0,at=e.width,bt=e.height,K=1,Nt=null,Zt=null,ee=new Ze(0,0,at,bt),ye=new Ze(0,0,at,bt),re=!1,j=new sa,Dt=!1,Qt=!1,Vt=new en,ue=new en,st=new V,Et=new Ze,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function he(){return z===null?K:1}let N=n;function hn(T,G){return e.getContext(T,G)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Wt,!1),N===null){let G="webgl2";if(N=hn(G,T),N===null)throw hn(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ve,Tt,It,be,Kt,R,S,Z,lt,pt,ft,oe,ut,ht,me,At,Ot,de,_e,jt,Fe,Te,Qe,H;function Gt(){ve=new n_(N),ve.init(),Te=new UM(N,ve),Tt=new $v(N,ve,t,Te),It=new IM(N,ve),Tt.reverseDepthBuffer&&f&&It.buffers.depth.setReversed(!0),be=new r_(N),Kt=new yM,R=new DM(N,ve,It,Kt,Tt,Te,be),S=new jv(w),Z=new e_(w),lt=new dx(N),Qe=new Kv(N,lt),pt=new i_(N,lt,be,Qe),ft=new a_(N,pt,lt,be),_e=new o_(N,Tt,R),At=new Jv(Kt),oe=new xM(w,S,Z,ve,Tt,Qe,At),ut=new kM(w,Kt),ht=new _M,me=new TM(ve),de=new Yv(w,S,Z,It,ft,g,c),Ot=new CM(w,ft,Tt),H=new zM(N,be,Tt,It),jt=new Zv(N,ve,be),Fe=new s_(N,ve,be),be.programs=oe.programs,w.capabilities=Tt,w.extensions=ve,w.properties=Kt,w.renderLists=ht,w.shadowMap=Ot,w.state=It,w.info=be}Gt();let ct=new Fh(w,N);this.xr=ct,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=ve.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ve.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(T){T!==void 0&&(K=T,this.setSize(at,bt,!1))},this.getSize=function(T){return T.set(at,bt)},this.setSize=function(T,G,Q=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}at=T,bt=G,e.width=Math.floor(T*K),e.height=Math.floor(G*K),Q===!0&&(e.style.width=T+"px",e.style.height=G+"px"),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(at*K,bt*K).floor()},this.setDrawingBufferSize=function(T,G,Q){at=T,bt=G,K=Q,e.width=Math.floor(T*Q),e.height=Math.floor(G*Q),this.setViewport(0,0,T,G)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(ee)},this.setViewport=function(T,G,Q,tt){T.isVector4?ee.set(T.x,T.y,T.z,T.w):ee.set(T,G,Q,tt),It.viewport(C.copy(ee).multiplyScalar(K).round())},this.getScissor=function(T){return T.copy(ye)},this.setScissor=function(T,G,Q,tt){T.isVector4?ye.set(T.x,T.y,T.z,T.w):ye.set(T,G,Q,tt),It.scissor(J.copy(ye).multiplyScalar(K).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(T){It.setScissorTest(re=T)},this.setOpaqueSort=function(T){Nt=T},this.setTransparentSort=function(T){Zt=T},this.getClearColor=function(T){return T.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor.apply(de,arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha.apply(de,arguments)},this.clear=function(T=!0,G=!0,Q=!0){let tt=0;if(T){let W=!1;if(z!==null){let Ut=z.texture.format;W=Ut===rd||Ut===sd||Ut===id}if(W){let Ut=z.texture.type,Yt=Ut===_s||Ut===vr||Ut===na||Ut===vo||Ut===td||Ut===ed,ne=de.getClearColor(),ie=de.getClearAlpha(),Ee=ne.r,ce=ne.g,se=ne.b;Yt?(_[0]=Ee,_[1]=ce,_[2]=se,_[3]=ie,N.clearBufferuiv(N.COLOR,0,_)):(E[0]=Ee,E[1]=ce,E[2]=se,E[3]=ie,N.clearBufferiv(N.COLOR,0,E))}else tt|=N.COLOR_BUFFER_BIT}G&&(tt|=N.DEPTH_BUFFER_BIT),Q&&(tt|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),ht.dispose(),me.dispose(),Kt.dispose(),S.dispose(),Z.dispose(),ft.dispose(),Qe.dispose(),H.dispose(),oe.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",ae),ct.removeEventListener("sessionend",Xe),Sn.stop()};function vt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),X=!0}function qt(){console.log("THREE.WebGLRenderer: Context Restored."),X=!1;let T=be.autoReset,G=Ot.enabled,Q=Ot.autoUpdate,tt=Ot.needsUpdate,W=Ot.type;Gt(),be.autoReset=T,Ot.enabled=G,Ot.autoUpdate=Q,Ot.needsUpdate=tt,Ot.type=W}function Wt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ae(T){let G=T.target;G.removeEventListener("dispose",Ae),ln(G)}function ln(T){Cn(T),Kt.remove(T)}function Cn(T){let G=Kt.get(T).programs;G!==void 0&&(G.forEach(function(Q){oe.releaseProgram(Q)}),T.isShaderMaterial&&oe.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,Q,tt,W,Ut){G===null&&(G=St);let Yt=W.isMesh&&W.matrixWorld.determinant()<0,ne=Cr(T,G,Q,tt,W);It.setMaterial(tt,Yt);let ie=Q.index,Ee=1;if(tt.wireframe===!0){if(ie=pt.getWireframeAttribute(Q),ie===void 0)return;Ee=2}let ce=Q.drawRange,se=Q.attributes.position,te=ce.start*Ee,ze=(ce.start+ce.count)*Ee;Ut!==null&&(te=Math.max(te,Ut.start*Ee),ze=Math.min(ze,(Ut.start+Ut.count)*Ee)),ie!==null?(te=Math.max(te,0),ze=Math.min(ze,ie.count)):se!=null&&(te=Math.max(te,0),ze=Math.min(ze,se.count));let cn=ze-te;if(cn<0||cn===1/0)return;Qe.setup(W,tt,ne,Q,ie);let wn,qe=jt;if(ie!==null&&(wn=lt.get(ie),qe=Fe,qe.setIndex(wn)),W.isMesh)tt.wireframe===!0?(It.setLineWidth(tt.wireframeLinewidth*he()),qe.setMode(N.LINES)):qe.setMode(N.TRIANGLES);else if(W.isLine){let Xt=tt.linewidth;Xt===void 0&&(Xt=1),It.setLineWidth(Xt*he()),W.isLineSegments?qe.setMode(N.LINES):W.isLineLoop?qe.setMode(N.LINE_LOOP):qe.setMode(N.LINE_STRIP)}else W.isPoints?qe.setMode(N.POINTS):W.isSprite&&qe.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)qe.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ve.get("WEBGL_multi_draw"))qe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Xt=W._multiDrawStarts,ui=W._multiDrawCounts,ke=W._multiDrawCount,kn=ie?lt.get(ie).bytesPerElement:1,ws=Kt.get(tt).currentProgram.getUniforms();for(let Yn=0;Yn<ke;Yn++)ws.setValue(N,"_gl_DrawID",Yn),qe.render(Xt[Yn]/kn,ui[Yn])}else if(W.isInstancedMesh)qe.renderInstances(te,cn,W.count);else if(Q.isInstancedBufferGeometry){let Xt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ui=Math.min(Q.instanceCount,Xt);qe.renderInstances(te,cn,ui)}else qe.render(te,cn)};function Ge(T,G,Q){T.transparent===!0&&T.side===Vi&&T.forceSinglePass===!1?(T.side=ti,T.needsUpdate=!0,dn(T,G,Q),T.side=Ys,T.needsUpdate=!0,dn(T,G,Q),T.side=Vi):dn(T,G,Q)}this.compile=function(T,G,Q=null){Q===null&&(Q=T),d=me.get(Q),d.init(G),L.push(d),Q.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),T!==Q&&T.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();let tt=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Ut=W.material;if(Ut)if(Array.isArray(Ut))for(let Yt=0;Yt<Ut.length;Yt++){let ne=Ut[Yt];Ge(ne,Q,W),tt.add(ne)}else Ge(Ut,Q,W),tt.add(Ut)}),L.pop(),d=null,tt},this.compileAsync=function(T,G,Q=null){let tt=this.compile(T,G,Q);return new Promise(W=>{function Ut(){if(tt.forEach(function(Yt){Kt.get(Yt).currentProgram.isReady()&&tt.delete(Yt)}),tt.size===0){W(T);return}setTimeout(Ut,10)}ve.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let We=null;function Re(T){We&&We(T)}function ae(){Sn.stop()}function Xe(){Sn.start()}let Sn=new Jp;Sn.setAnimationLoop(Re),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(T){We=T,ct.setAnimationLoop(T),T===null?Sn.stop():Sn.start()},ct.addEventListener("sessionstart",ae),ct.addEventListener("sessionend",Xe),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(G),G=ct.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,G,z),d=me.get(T,L.length),d.init(G),L.push(d),ue.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),j.setFromProjectionMatrix(ue),Qt=this.localClippingEnabled,Dt=At.init(this.clippingPlanes,Qt),x=ht.get(T,I.length),x.init(),I.push(x),ct.enabled===!0&&ct.isPresenting===!0){let Ut=w.xr.getDepthSensingMesh();Ut!==null&&Ri(Ut,G,-1/0,w.sortObjects)}Ri(T,G,0,w.sortObjects),x.finish(),w.sortObjects===!0&&x.sort(Nt,Zt),Bt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Bt&&de.addToRenderList(x,T),this.info.render.frame++,Dt===!0&&At.beginShadows();let Q=d.state.shadowsArray;Ot.render(Q,T,G),Dt===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=x.opaque,W=x.transmissive;if(d.setupLights(),G.isArrayCamera){let Ut=G.cameras;if(W.length>0)for(let Yt=0,ne=Ut.length;Yt<ne;Yt++){let ie=Ut[Yt];qi(tt,W,T,ie)}Bt&&de.render(T);for(let Yt=0,ne=Ut.length;Yt<ne;Yt++){let ie=Ut[Yt];Bn(x,T,ie,ie.viewport)}}else W.length>0&&qi(tt,W,T,G),Bt&&de.render(T),Bn(x,T,G);z!==null&&(R.updateMultisampleRenderTarget(z),R.updateRenderTargetMipmap(z)),T.isScene===!0&&T.onAfterRender(w,T,G),Qe.resetDefaultState(),A=-1,b=null,L.pop(),L.length>0?(d=L[L.length-1],Dt===!0&&At.setGlobalState(w.clippingPlanes,d.state.camera)):d=null,I.pop(),I.length>0?x=I[I.length-1]:x=null};function Ri(T,G,Q,tt){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||j.intersectsSprite(T)){tt&&Et.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ue);let Yt=ft.update(T),ne=T.material;ne.visible&&x.push(T,Yt,ne,Q,Et.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||j.intersectsObject(T))){let Yt=ft.update(T),ne=T.material;if(tt&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Et.copy(T.boundingSphere.center)):(Yt.boundingSphere===null&&Yt.computeBoundingSphere(),Et.copy(Yt.boundingSphere.center)),Et.applyMatrix4(T.matrixWorld).applyMatrix4(ue)),Array.isArray(ne)){let ie=Yt.groups;for(let Ee=0,ce=ie.length;Ee<ce;Ee++){let se=ie[Ee],te=ne[se.materialIndex];te&&te.visible&&x.push(T,Yt,te,Q,Et.z,se)}}else ne.visible&&x.push(T,Yt,ne,Q,Et.z,null)}}let Ut=T.children;for(let Yt=0,ne=Ut.length;Yt<ne;Yt++)Ri(Ut[Yt],G,Q,tt)}function Bn(T,G,Q,tt){let W=T.opaque,Ut=T.transmissive,Yt=T.transparent;d.setupLightsView(Q),Dt===!0&&At.setGlobalState(w.clippingPlanes,Q),tt&&It.viewport(C.copy(tt)),W.length>0&&yi(W,G,Q),Ut.length>0&&yi(Ut,G,Q),Yt.length>0&&yi(Yt,G,Q),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function qi(T,G,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[tt.id]===void 0&&(d.state.transmissionRenderTarget[tt.id]=new Wi(1,1,{generateMipmaps:!0,type:ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float")?ca:_s,minFilter:gs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let Ut=d.state.transmissionRenderTarget[tt.id],Yt=tt.viewport||C;Ut.setSize(Yt.z,Yt.w);let ne=w.getRenderTarget();w.setRenderTarget(Ut),w.getClearColor(nt),gt=w.getClearAlpha(),gt<1&&w.setClearColor(16777215,.5),w.clear(),Bt&&de.render(Q);let ie=w.toneMapping;w.toneMapping=qs;let Ee=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),d.setupLightsView(tt),Dt===!0&&At.setGlobalState(w.clippingPlanes,tt),yi(T,Q,tt),R.updateMultisampleRenderTarget(Ut),R.updateRenderTargetMipmap(Ut),ve.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let se=0,te=G.length;se<te;se++){let ze=G[se],cn=ze.object,wn=ze.geometry,qe=ze.material,Xt=ze.group;if(qe.side===Vi&&cn.layers.test(tt.layers)){let ui=qe.side;qe.side=ti,qe.needsUpdate=!0,ni(cn,Q,tt,wn,qe,Xt),qe.side=ui,qe.needsUpdate=!0,ce=!0}}ce===!0&&(R.updateMultisampleRenderTarget(Ut),R.updateRenderTargetMipmap(Ut))}w.setRenderTarget(ne),w.setClearColor(nt,gt),Ee!==void 0&&(tt.viewport=Ee),w.toneMapping=ie}function yi(T,G,Q){let tt=G.isScene===!0?G.overrideMaterial:null;for(let W=0,Ut=T.length;W<Ut;W++){let Yt=T[W],ne=Yt.object,ie=Yt.geometry,Ee=tt===null?Yt.material:tt,ce=Yt.group;ne.layers.test(Q.layers)&&ni(ne,G,Q,ie,Ee,ce)}}function ni(T,G,Q,tt,W,Ut){T.onBeforeRender(w,G,Q,tt,W,Ut),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(w,G,Q,tt,T,Ut),W.transparent===!0&&W.side===Vi&&W.forceSinglePass===!1?(W.side=ti,W.needsUpdate=!0,w.renderBufferDirect(Q,G,tt,W,T,Ut),W.side=Ys,W.needsUpdate=!0,w.renderBufferDirect(Q,G,tt,W,T,Ut),W.side=Vi):w.renderBufferDirect(Q,G,tt,W,T,Ut),T.onAfterRender(w,G,Q,tt,W,Ut)}function dn(T,G,Q){G.isScene!==!0&&(G=St);let tt=Kt.get(T),W=d.state.lights,Ut=d.state.shadowsArray,Yt=W.state.version,ne=oe.getParameters(T,W.state,Ut,G,Q),ie=oe.getProgramCacheKey(ne),Ee=tt.programs;tt.environment=T.isMeshStandardMaterial?G.environment:null,tt.fog=G.fog,tt.envMap=(T.isMeshStandardMaterial?Z:S).get(T.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,Ee===void 0&&(T.addEventListener("dispose",Ae),Ee=new Map,tt.programs=Ee);let ce=Ee.get(ie);if(ce!==void 0){if(tt.currentProgram===ce&&tt.lightsStateVersion===Yt)return tr(T,ne),ce}else ne.uniforms=oe.getUniforms(T),T.onBeforeCompile(ne,w),ce=oe.acquireProgram(ne,ie),Ee.set(ie,ce),tt.uniforms=ne.uniforms;let se=tt.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(se.clippingPlanes=At.uniform),tr(T,ne),tt.needsLights=Ro(T),tt.lightsStateVersion=Yt,tt.needsLights&&(se.ambientLightColor.value=W.state.ambient,se.lightProbe.value=W.state.probe,se.directionalLights.value=W.state.directional,se.directionalLightShadows.value=W.state.directionalShadow,se.spotLights.value=W.state.spot,se.spotLightShadows.value=W.state.spotShadow,se.rectAreaLights.value=W.state.rectArea,se.ltc_1.value=W.state.rectAreaLTC1,se.ltc_2.value=W.state.rectAreaLTC2,se.pointLights.value=W.state.point,se.pointLightShadows.value=W.state.pointShadow,se.hemisphereLights.value=W.state.hemi,se.directionalShadowMap.value=W.state.directionalShadowMap,se.directionalShadowMatrix.value=W.state.directionalShadowMatrix,se.spotShadowMap.value=W.state.spotShadowMap,se.spotLightMatrix.value=W.state.spotLightMatrix,se.spotLightMap.value=W.state.spotLightMap,se.pointShadowMap.value=W.state.pointShadowMap,se.pointShadowMatrix.value=W.state.pointShadowMatrix),tt.currentProgram=ce,tt.uniformsList=null,ce}function xn(T){if(T.uniformsList===null){let G=T.currentProgram.getUniforms();T.uniformsList=mo.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function tr(T,G){let Q=Kt.get(T);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function Cr(T,G,Q,tt,W){G.isScene!==!0&&(G=St),R.resetTextureUnits();let Ut=G.fog,Yt=tt.isMeshStandardMaterial?G.environment:null,ne=z===null?w.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:bo,ie=(tt.isMeshStandardMaterial?Z:S).get(tt.envMap||Yt),Ee=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ce=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),se=!!Q.morphAttributes.position,te=!!Q.morphAttributes.normal,ze=!!Q.morphAttributes.color,cn=qs;tt.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(cn=w.toneMapping);let wn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,qe=wn!==void 0?wn.length:0,Xt=Kt.get(tt),ui=d.state.lights;if(Dt===!0&&(Qt===!0||T!==b)){let zn=T===b&&tt.id===A;At.setState(tt,T,zn)}let ke=!1;tt.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==ui.state.version||Xt.outputColorSpace!==ne||W.isBatchedMesh&&Xt.batching===!1||!W.isBatchedMesh&&Xt.batching===!0||W.isBatchedMesh&&Xt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Xt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Xt.instancing===!1||!W.isInstancedMesh&&Xt.instancing===!0||W.isSkinnedMesh&&Xt.skinning===!1||!W.isSkinnedMesh&&Xt.skinning===!0||W.isInstancedMesh&&Xt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Xt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Xt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Xt.instancingMorph===!1&&W.morphTexture!==null||Xt.envMap!==ie||tt.fog===!0&&Xt.fog!==Ut||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==At.numPlanes||Xt.numIntersection!==At.numIntersection)||Xt.vertexAlphas!==Ee||Xt.vertexTangents!==ce||Xt.morphTargets!==se||Xt.morphNormals!==te||Xt.morphColors!==ze||Xt.toneMapping!==cn||Xt.morphTargetsCount!==qe)&&(ke=!0):(ke=!0,Xt.__version=tt.version);let kn=Xt.currentProgram;ke===!0&&(kn=dn(tt,G,W));let ws=!1,Yn=!1,er=!1,on=kn.getUniforms(),vi=Xt.uniforms;if(It.useProgram(kn.program)&&(ws=!0,Yn=!0,er=!0),tt.id!==A&&(A=tt.id,Yn=!0),ws||b!==T){It.buffers.depth.getReversed()?(Vt.copy(T.projectionMatrix),Y0(Vt),K0(Vt),on.setValue(N,"projectionMatrix",Vt)):on.setValue(N,"projectionMatrix",T.projectionMatrix),on.setValue(N,"viewMatrix",T.matrixWorldInverse);let Oi=on.map.cameraPosition;Oi!==void 0&&Oi.setValue(N,st.setFromMatrixPosition(T.matrixWorld)),Tt.logarithmicDepthBuffer&&on.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&on.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,Yn=!0,er=!0)}if(W.isSkinnedMesh){on.setOptional(N,W,"bindMatrix"),on.setOptional(N,W,"bindMatrixInverse");let zn=W.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),on.setValue(N,"boneTexture",zn.boneTexture,R))}W.isBatchedMesh&&(on.setOptional(N,W,"batchingTexture"),on.setValue(N,"batchingTexture",W._matricesTexture,R),on.setOptional(N,W,"batchingIdTexture"),on.setValue(N,"batchingIdTexture",W._indirectTexture,R),on.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&on.setValue(N,"batchingColorTexture",W._colorsTexture,R));let ns=Q.morphAttributes;if((ns.position!==void 0||ns.normal!==void 0||ns.color!==void 0)&&_e.update(W,Q,kn),(Yn||Xt.receiveShadow!==W.receiveShadow)&&(Xt.receiveShadow=W.receiveShadow,on.setValue(N,"receiveShadow",W.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(vi.envMap.value=ie,vi.flipEnvMap.value=ie.isCubeTexture&&ie.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&G.environment!==null&&(vi.envMapIntensity.value=G.environmentIntensity),Yn&&(on.setValue(N,"toneMappingExposure",w.toneMappingExposure),Xt.needsLights&&ml(vi,er),Ut&&tt.fog===!0&&ut.refreshFogUniforms(vi,Ut),ut.refreshMaterialUniforms(vi,tt,K,bt,d.state.transmissionRenderTarget[T.id]),mo.upload(N,xn(Xt),vi,R)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(mo.upload(N,xn(Xt),vi,R),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&on.setValue(N,"center",W.center),on.setValue(N,"modelViewMatrix",W.modelViewMatrix),on.setValue(N,"normalMatrix",W.normalMatrix),on.setValue(N,"modelMatrix",W.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let zn=tt.uniformsGroups;for(let Oi=0,hi=zn.length;Oi<hi;Oi++){let Pr=zn[Oi];H.update(Pr,kn),H.bind(Pr,kn)}}return kn}function ml(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function Ro(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(T,G,Q){Kt.get(T.texture).__webglTexture=G,Kt.get(T.depthTexture).__webglTexture=Q;let tt=Kt.get(T);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=Q===void 0,tt.__autoAllocateDepthBuffer||ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,G){let Q=Kt.get(T);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(T,G=0,Q=0){z=T,O=G,F=Q;let tt=!0,W=null,Ut=!1,Yt=!1;if(T){let ie=Kt.get(T);if(ie.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(N.FRAMEBUFFER,null),tt=!1;else if(ie.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(ie.__hasExternalTextures)R.rebindTextures(T,Kt.get(T.texture).__webglTexture,Kt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let se=T.depthTexture;if(ie.__boundDepthTexture!==se){if(se!==null&&Kt.has(se)&&(T.width!==se.image.width||T.height!==se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}let Ee=T.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(Yt=!0);let ce=Kt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ce[G])?W=ce[G][Q]:W=ce[G],Ut=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?W=Kt.get(T).__webglMultisampledFramebuffer:Array.isArray(ce)?W=ce[Q]:W=ce,C.copy(T.viewport),J.copy(T.scissor),Y=T.scissorTest}else C.copy(ee).multiplyScalar(K).floor(),J.copy(ye).multiplyScalar(K).floor(),Y=re;if(It.bindFramebuffer(N.FRAMEBUFFER,W)&&tt&&It.drawBuffers(T,W),It.viewport(C),It.scissor(J),It.setScissorTest(Y),Ut){let ie=Kt.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,ie.__webglTexture,Q)}else if(Yt){let ie=Kt.get(T.texture),Ee=G||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,ie.__webglTexture,Q||0,Ee)}A=-1},this.readRenderTargetPixels=function(T,G,Q,tt,W,Ut,Yt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ne=Kt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Yt!==void 0&&(ne=ne[Yt]),ne){It.bindFramebuffer(N.FRAMEBUFFER,ne);try{let ie=T.texture,Ee=ie.format,ce=ie.type;if(!Tt.textureFormatReadable(Ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-tt&&Q>=0&&Q<=T.height-W&&N.readPixels(G,Q,tt,W,Te.convert(Ee),Te.convert(ce),Ut)}finally{let ie=z!==null?Kt.get(z).__webglFramebuffer:null;It.bindFramebuffer(N.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(T,G,Q,tt,W,Ut,Yt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ne=Kt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Yt!==void 0&&(ne=ne[Yt]),ne){let ie=T.texture,Ee=ie.format,ce=ie.type;if(!Tt.textureFormatReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=T.width-tt&&Q>=0&&Q<=T.height-W){It.bindFramebuffer(N.FRAMEBUFFER,ne);let se=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,se),N.bufferData(N.PIXEL_PACK_BUFFER,Ut.byteLength,N.STREAM_READ),N.readPixels(G,Q,tt,W,Te.convert(Ee),Te.convert(ce),0);let te=z!==null?Kt.get(z).__webglFramebuffer:null;It.bindFramebuffer(N.FRAMEBUFFER,te);let ze=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await q0(N,ze,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,se),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ut),N.deleteBuffer(se),N.deleteSync(ze),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,G=null,Q=0){T.isTexture!==!0&&(Jo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1]);let tt=Math.pow(2,-Q),W=Math.floor(T.image.width*tt),Ut=Math.floor(T.image.height*tt),Yt=G!==null?G.x:0,ne=G!==null?G.y:0;R.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,Q,0,0,Yt,ne,W,Ut),It.unbindTexture()},this.copyTextureToTexture=function(T,G,Q=null,tt=null,W=0){T.isTexture!==!0&&(Jo("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,T=arguments[1],G=arguments[2],W=arguments[3]||0,Q=null);let Ut,Yt,ne,ie,Ee,ce,se,te,ze,cn=T.isCompressedTexture?T.mipmaps[W]:T.image;Q!==null?(Ut=Q.max.x-Q.min.x,Yt=Q.max.y-Q.min.y,ne=Q.isBox3?Q.max.z-Q.min.z:1,ie=Q.min.x,Ee=Q.min.y,ce=Q.isBox3?Q.min.z:0):(Ut=cn.width,Yt=cn.height,ne=cn.depth||1,ie=0,Ee=0,ce=0),tt!==null?(se=tt.x,te=tt.y,ze=tt.z):(se=0,te=0,ze=0);let wn=Te.convert(G.format),qe=Te.convert(G.type),Xt;G.isData3DTexture?(R.setTexture3D(G,0),Xt=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(R.setTexture2DArray(G,0),Xt=N.TEXTURE_2D_ARRAY):(R.setTexture2D(G,0),Xt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);let ui=N.getParameter(N.UNPACK_ROW_LENGTH),ke=N.getParameter(N.UNPACK_IMAGE_HEIGHT),kn=N.getParameter(N.UNPACK_SKIP_PIXELS),ws=N.getParameter(N.UNPACK_SKIP_ROWS),Yn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,cn.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,cn.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ie),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ee),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ce);let er=T.isDataArrayTexture||T.isData3DTexture,on=G.isDataArrayTexture||G.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let vi=Kt.get(T),ns=Kt.get(G),zn=Kt.get(vi.__renderTarget),Oi=Kt.get(ns.__renderTarget);It.bindFramebuffer(N.READ_FRAMEBUFFER,zn.__webglFramebuffer),It.bindFramebuffer(N.DRAW_FRAMEBUFFER,Oi.__webglFramebuffer);for(let hi=0;hi<ne;hi++)er&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Kt.get(T).__webglTexture,W,ce+hi),T.isDepthTexture?(on&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Kt.get(G).__webglTexture,W,ze+hi),N.blitFramebuffer(ie,Ee,Ut,Yt,se,te,Ut,Yt,N.DEPTH_BUFFER_BIT,N.NEAREST)):on?N.copyTexSubImage3D(Xt,W,se,te,ze+hi,ie,Ee,Ut,Yt):N.copyTexSubImage2D(Xt,W,se,te,ze+hi,ie,Ee,Ut,Yt);It.bindFramebuffer(N.READ_FRAMEBUFFER,null),It.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else on?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Xt,W,se,te,ze,Ut,Yt,ne,wn,qe,cn.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(Xt,W,se,te,ze,Ut,Yt,ne,wn,cn.data):N.texSubImage3D(Xt,W,se,te,ze,Ut,Yt,ne,wn,qe,cn):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,W,se,te,Ut,Yt,wn,qe,cn.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,W,se,te,cn.width,cn.height,wn,cn.data):N.texSubImage2D(N.TEXTURE_2D,W,se,te,Ut,Yt,wn,qe,cn);N.pixelStorei(N.UNPACK_ROW_LENGTH,ui),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ke),N.pixelStorei(N.UNPACK_SKIP_PIXELS,kn),N.pixelStorei(N.UNPACK_SKIP_ROWS,ws),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Yn),W===0&&G.generateMipmaps&&N.generateMipmap(Xt),It.unbindTexture()},this.copyTextureToTexture3D=function(T,G,Q=null,tt=null,W=0){return T.isTexture!==!0&&(Jo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,tt=arguments[1]||null,T=arguments[2],G=arguments[3],W=arguments[4]||0),Jo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,G,Q,tt,W)},this.initRenderTarget=function(T){Kt.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),It.unbindTexture()},this.resetState=function(){O=0,F=0,z=null,It.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ke._getUnpackColorSpace()}};var Fc=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ge(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ra=class extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Mh,this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ys()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ys()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},oi=new V,Ni=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)oi.fromBufferAttribute(this,e),oi.applyMatrix4(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)oi.fromBufferAttribute(this,e),oi.applyNormalMatrix(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)oi.fromBufferAttribute(this,e),oi.transformDirection(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Gi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=rn(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=rn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=rn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=rn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=rn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Gi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Gi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Gi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Gi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array),s=rn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},oa=class extends Ms{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ro,qo=new V,oo=new V,ao=new V,co=new Ce,Yo=new Ce,nm=new en,cc=new V,Ko=new V,lc=new V,Ep=new Ce,Du=new Ce,wp=new Ce,kc=class extends Hn{constructor(t=new oa){if(super(),this.isSprite=!0,this.type="Sprite",ro===void 0){ro=new Gn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bc(e,5);ro.setIndex([0,1,2,0,2,3]),ro.setAttribute("position",new Ni(n,3,0,!1)),ro.setAttribute("uv",new Ni(n,2,3,!1))}this.geometry=ro,this.material=t,this.center=new Ce(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),oo.setFromMatrixScale(this.matrixWorld),nm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ao.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&oo.multiplyScalar(-ao.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;uc(cc.set(-.5,-.5,0),ao,o,oo,s,r),uc(Ko.set(.5,-.5,0),ao,o,oo,s,r),uc(lc.set(.5,.5,0),ao,o,oo,s,r),Ep.set(0,0),Du.set(1,0),wp.set(1,1);let a=t.ray.intersectTriangle(cc,Ko,lc,!1,qo);if(a===null&&(uc(Ko.set(-.5,.5,0),ao,o,oo,s,r),Du.set(0,1),a=t.ray.intersectTriangle(cc,lc,Ko,!1,qo),a===null))return;let c=t.ray.origin.distanceTo(qo);c<t.near||c>t.far||e.push({distance:c,point:qo.clone(),uv:Gs.getInterpolation(qo,cc,Ko,lc,Ep,Du,wp,new Ce),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function uc(i,t,e,n,s,r){co.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Yo.x=r*co.x-s*co.y,Yo.y=s*co.x+r*co.y):Yo.copy(co),i.copy(t),i.x+=Yo.x,i.y+=Yo.y,i.applyMatrix4(nm)}var aa=class extends ei{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ti,u=Ti,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zc=class extends Ln{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},lo=new en,Tp=new en,hc=[],Ap=new mi,VM=new en,Zo=new _n,$o=new gi,Vc=class extends _n{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,VM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lo),Ap.copy(t.boundingBox).applyMatrix4(lo),this.boundingBox.union(Ap)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lo),$o.copy(t.boundingSphere).applyMatrix4(lo),this.boundingSphere.union($o)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,Zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$o.copy(this.boundingSphere),$o.applyMatrix4(n),t.ray.intersectsSphere($o)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lo),Tp.multiplyMatrices(n,lo),Zo.matrixWorld=Tp,Zo.raycast(t,hc);for(let o=0,a=hc.length;o<a;o++){let c=hc[o];c.instanceId=r,c.object=this,e.push(c)}hc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new aa(new Float32Array(s*this.count),s,this.count,nd,Ji));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Bh=class extends Ms{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rp=new en,kh=new Tc,dc=new gi,fc=new V,Hc=class extends Hn{constructor(t=new Gn,e=new Bh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(s),dc.radius+=r,t.ray.intersectsSphere(dc)===!1)return;Rp.copy(s).invert(),kh.copy(t.ray).applyMatrix4(Rp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let _=f,E=g;_<E;_++){let x=l.getX(_);fc.fromBufferAttribute(h,x),Cp(fc,x,c,s,t,e,this)}}else{let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,E=g;_<E;_++)fc.fromBufferAttribute(h,_),Cp(fc,_,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cp(i,t,e,n,s,r,o){let a=kh.distanceSqToPoint(i);if(a<e){let c=new V;kh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Gc=class extends ei{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wc=class i extends Gn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],g=[],_=0,E=[],x=n/2,d=0;I(),o===!1&&(t>0&&L(!0),e>0&&L(!1)),this.setIndex(u),this.setAttribute("position",new En(h,3)),this.setAttribute("normal",new En(f,3)),this.setAttribute("uv",new En(g,2));function I(){let w=new V,X=new V,O=0,F=(e-t)/n;for(let z=0;z<=r;z++){let A=[],b=z/r,C=b*(e-t)+t;for(let J=0;J<=s;J++){let Y=J/s,nt=Y*c+a,gt=Math.sin(nt),at=Math.cos(nt);X.x=C*gt,X.y=-b*n+x,X.z=C*at,h.push(X.x,X.y,X.z),w.set(gt,F,at).normalize(),f.push(w.x,w.y,w.z),g.push(Y,1-b),A.push(_++)}E.push(A)}for(let z=0;z<s;z++)for(let A=0;A<r;A++){let b=E[A][z],C=E[A+1][z],J=E[A+1][z+1],Y=E[A][z+1];(t>0||A!==0)&&(u.push(b,C,Y),O+=3),(e>0||A!==r-1)&&(u.push(C,J,Y),O+=3)}l.addGroup(d,O,0),d+=O}function L(w){let X=_,O=new Ce,F=new V,z=0,A=w===!0?t:e,b=w===!0?1:-1;for(let J=1;J<=s;J++)h.push(0,x*b,0),f.push(0,b,0),g.push(.5,.5),_++;let C=_;for(let J=0;J<=s;J++){let nt=J/s*c+a,gt=Math.cos(nt),at=Math.sin(nt);F.x=A*at,F.y=x*b,F.z=A*gt,h.push(F.x,F.y,F.z),f.push(0,b,0),O.x=gt*.5+.5,O.y=at*.5*b+.5,g.push(O.x,O.y),_++}for(let J=0;J<s;J++){let Y=X+J,nt=C+J;w===!0?u.push(nt,nt+1,Y):u.push(nt+1,nt,Y),z+=3}l.addGroup(d,z,w===!0?1:2),d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Xc=class i extends Gn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new V,f=new V,g=[],_=[],E=[],x=[];for(let d=0;d<=n;d++){let I=[],L=d/n,w=0;d===0&&o===0?w=.5/e:d===n&&c===Math.PI&&(w=-.5/e);for(let X=0;X<=e;X++){let O=X/e;h.x=-t*Math.cos(s+O*r)*Math.sin(o+L*a),h.y=t*Math.cos(o+L*a),h.z=t*Math.sin(s+O*r)*Math.sin(o+L*a),_.push(h.x,h.y,h.z),f.copy(h).normalize(),E.push(f.x,f.y,f.z),x.push(O+w,1-L),I.push(l++)}u.push(I)}for(let d=0;d<n;d++)for(let I=0;I<e;I++){let L=u[d][I+1],w=u[d][I],X=u[d+1][I],O=u[d+1][I+1];(d!==0||o>0)&&g.push(L,w,O),(d!==n-1||c<Math.PI)&&g.push(w,X,O)}this.setIndex(g),this.setAttribute("position",new En(_,3)),this.setAttribute("normal",new En(E,3)),this.setAttribute("uv",new En(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qc=class extends Gn{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new V,r=new V;if(t.index!==null){let o=t.attributes.position,a=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,u=c.length;l<u;++l){let h=c[l],f=h.start,g=h.count;for(let _=f,E=f+g;_<E;_+=3)for(let x=0;x<3;x++){let d=a.getX(_+x),I=a.getX(_+(x+1)%3);s.fromBufferAttribute(o,d),r.fromBufferAttribute(o,I),Pp(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let u=3*a+l,h=3*a+(l+1)%3;s.fromBufferAttribute(o,u),r.fromBufferAttribute(o,h),Pp(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new En(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Pp(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}var Yc=class extends Ms{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xp,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function pc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function HM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var So=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zh=class extends So{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rf,endingEnd:Rf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cf:r=t,a=2*e-n;break;case Pf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Cf:o=t,c=2*n-e;break;case Pf:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,g=this._weightNext,_=(n-e)/(s-e),E=_*_,x=E*_,d=-f*x+2*f*E-f*_,I=(1+f)*x+(-1.5-2*f)*E+(-.5+f)*_+1,L=(-1-g)*x+(1.5+g)*E+.5*_,w=g*x-g*E;for(let X=0;X!==a;++X)r[X]=d*o[u+X]+I*o[l+X]+L*o[c+X]+w*o[h+X];return r}},Vh=class extends So{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Hh=class extends So{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=pc(e,this.TimeBufferType),this.values=pc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:pc(t.times,Array),values:pc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Hh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Mc:e=this.InterpolantFactoryMethodDiscrete;break;case _h:e=this.InterpolantFactoryMethodLinear;break;case ou:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mc;case this.InterpolantFactoryMethodLinear:return _h;case this.InterpolantFactoryMethodSmooth:return ou}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&HM(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ou,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,f=h-n,g=h+n;for(let _=0;_!==n;++_){let E=e[h+_];if(E!==e[f+_]||E!==e[g+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let g=0;g!==n;++g)e[f+g]=e[h+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xi.prototype.TimeBufferType=Float32Array;Xi.prototype.ValueBufferType=Float32Array;Xi.prototype.DefaultInterpolation=_h;var _r=class extends Xi{constructor(t,e,n){super(t,e,n)}};_r.prototype.ValueTypeName="bool";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=Mc;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var Gh=class extends Xi{};Gh.prototype.ValueTypeName="color";var Wh=class extends Xi{};Wh.prototype.ValueTypeName="number";var Xh=class extends So{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)Zs.slerpFlat(r,0,o,l-a,o,l,c);return r}},Kc=class extends Xi{InterpolantFactoryMethodLinear(t){return new Xh(this.times,this.values,this.getValueSize(),t)}};Kc.prototype.ValueTypeName="quaternion";Kc.prototype.InterpolantFactoryMethodSmooth=void 0;var Mr=class extends Xi{constructor(t,e,n){super(t,e,n)}};Mr.prototype.ValueTypeName="string";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=Mc;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var qh=class extends Xi{};qh.prototype.ValueTypeName="vector";var Yh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let g=l[h],_=l[h+1];if(g.global&&(g.lastIndex=0),g.test(u))return _}return null}}},GM=new Yh,Kh=class{constructor(t){this.manager=t!==void 0?t:GM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Kh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zc=class extends Hn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},$c=class extends Zc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Uu=new en,Ip=new V,Lp=new V,Zh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sa,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ip.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ip),Lp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lp),e.updateMatrixWorld(),Uu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $h=class extends Zh{constructor(){super(new Dc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jc=class extends Zc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new $h}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var jc=class extends Gn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var cd="\\[\\]\\.:\\/",WM=new RegExp("["+cd+"]","g"),ld="[^"+cd+"]",XM="[^"+cd.replace("\\.","")+"]",qM=/((?:WC+[\/:])*)/.source.replace("WC",ld),YM=/(WCOD+)?/.source.replace("WCOD",XM),KM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ld),ZM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ld),$M=new RegExp("^"+qM+YM+KM+ZM+"$"),JM=["material","materials","bones","map"],Jh=class{constructor(t,e,n){let s=n||gn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},gn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(WM,"")}static parseTrackName(t){let e=$M.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);JM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gn.Composite=Jh;gn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gn.prototype.GetterByBindingType=[gn.prototype._getValue_direct,gn.prototype._getValue_array,gn.prototype._getValue_arrayElement,gn.prototype._getValue_toArray];gn.prototype.SetterByBindingTypeAndVersioning=[[gn.prototype._setValue_direct,gn.prototype._setValue_direct_setNeedsUpdate,gn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_array,gn.prototype._setValue_array_setNeedsUpdate,gn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_arrayElement,gn.prototype._setValue_arrayElement_setNeedsUpdate,gn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_fromArray,gn.prototype._setValue_fromArray_setNeedsUpdate,gn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var RS=new Float32Array(1);var Sr=class extends Bc{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Dp=new V,mc=new V,Qc=class{constructor(t=new V,e=new V){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Dp.subVectors(t,this.start),mc.subVectors(this.end,this.start);let n=mc.dot(mc),r=mc.dot(Dp)/n;return e&&(r=Qn(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));var im=new mi,ol=new V,wo=class extends jc{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new En(t,3)),this.setAttribute("uv",new En(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Sr(e,6,1);return this.setAttribute("instanceStart",new Ni(n,3,0)),this.setAttribute("instanceEnd",new Ni(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Sr(e,6,1);return this.setAttribute("instanceColorStart",new Ni(n,3,0)),this.setAttribute("instanceColorEnd",new Ni(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new qc(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),im.setFromBufferAttribute(e),this.boundingBox.union(im))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ol.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ol)),ol.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ol));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};Ft.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ce(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};li.line={uniforms:il.merge([Ft.common,Ft.fog,Ft.line]),vertexShader:`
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
		`};var bs=class extends xi{static get type(){return"LineMaterial"}constructor(t){super({uniforms:il.clone(li.line.uniforms),vertexShader:li.line.vertexShader,fragmentShader:li.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var ud=new Ze,sm=new V,rm=new V,Wn=new Ze,Xn=new Ze,Qi=new Ze,hd=new V,dd=new en,qn=new Qc,om=new V,al=new mi,cl=new gi,ts=new Ze,es,br;function am(i,t,e){return ts.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),ts.multiplyScalar(1/ts.w),ts.x=br/e.width,ts.y=br/e.height,ts.applyMatrix4(i.projectionMatrixInverse),ts.multiplyScalar(1/ts.w),Math.abs(Math.max(ts.x,ts.y))}function jM(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,c=o;a<c;a++){qn.start.fromBufferAttribute(s,a),qn.end.fromBufferAttribute(r,a),qn.applyMatrix4(e);let l=new V,u=new V;es.distanceSqToSegment(qn.start,qn.end,u,l),u.distanceTo(l)<br*.5&&t.push({point:u,pointOnLine:l,distance:es.origin.distanceTo(u),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function QM(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,c=a.attributes.instanceStart,l=a.attributes.instanceEnd,u=Math.min(a.instanceCount,c.count),h=-t.near;es.at(1,Qi),Qi.w=1,Qi.applyMatrix4(t.matrixWorldInverse),Qi.applyMatrix4(n),Qi.multiplyScalar(1/Qi.w),Qi.x*=r.x/2,Qi.y*=r.y/2,Qi.z=0,hd.copy(Qi),dd.multiplyMatrices(t.matrixWorldInverse,o);for(let f=0,g=u;f<g;f++){if(Wn.fromBufferAttribute(c,f),Xn.fromBufferAttribute(l,f),Wn.w=1,Xn.w=1,Wn.applyMatrix4(dd),Xn.applyMatrix4(dd),Wn.z>h&&Xn.z>h)continue;if(Wn.z>h){let L=Wn.z-Xn.z,w=(Wn.z-h)/L;Wn.lerp(Xn,w)}else if(Xn.z>h){let L=Xn.z-Wn.z,w=(Xn.z-h)/L;Xn.lerp(Wn,w)}Wn.applyMatrix4(n),Xn.applyMatrix4(n),Wn.multiplyScalar(1/Wn.w),Xn.multiplyScalar(1/Xn.w),Wn.x*=r.x/2,Wn.y*=r.y/2,Xn.x*=r.x/2,Xn.y*=r.y/2,qn.start.copy(Wn),qn.start.z=0,qn.end.copy(Xn),qn.end.z=0;let E=qn.closestPointToPointParameter(hd,!0);qn.at(E,om);let x=Yp.lerp(Wn.z,Xn.z,E),d=x>=-1&&x<=1,I=hd.distanceTo(om)<br*.5;if(d&&I){qn.start.fromBufferAttribute(c,f),qn.end.fromBufferAttribute(l,f),qn.start.applyMatrix4(o),qn.end.applyMatrix4(o);let L=new V,w=new V;es.distanceSqToSegment(qn.start,qn.end,w,L),e.push({point:w,pointOnLine:L,distance:es.origin.distanceTo(w),object:i,face:null,faceIndex:f,uv:null,uv1:null})}}}var ll=class extends _n{constructor(t=new wo,e=new bs({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,c=e.count;o<c;o++,a+=2)sm.fromBufferAttribute(e,o),rm.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+sm.distanceTo(rm);let r=new Sr(s,2,1);return t.setAttribute("instanceDistanceStart",new Ni(r,1,0)),t.setAttribute("instanceDistanceEnd",new Ni(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;es=t.ray;let o=this.matrixWorld,a=this.geometry,c=this.material;br=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),cl.copy(a.boundingSphere).applyMatrix4(o);let l;if(n)l=br*.5;else{let h=Math.max(s.near,cl.distanceToPoint(es.origin));l=am(s,h,c.resolution)}if(cl.radius+=l,es.intersectsSphere(cl)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),al.copy(a.boundingBox).applyMatrix4(o);let u;if(n)u=br*.5;else{let h=Math.max(s.near,al.distanceToPoint(es.origin));u=am(s,h,c.resolution)}al.expandByScalar(u),es.intersectsBox(al)!==!1&&(n?jM(this,e):QM(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(ud),this.material.uniforms.resolution.value.set(ud.z,ud.w))}};var Er=class extends wo{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var la=class extends ll{constructor(t=new Er,e=new bs({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};var pe=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),xe=(i,t,e)=>{let n=pe((e-i)/(t-i));return n*n*(3-2*n)},Js=i=>(i=pe(i),i*i*i*(i*(i*6-15)+10)),Mn=(i,t,e)=>i+(t-i)*e,wr=(i,t,e)=>i+(((t-i)%360+540)%360-180)*e,Ai=Math.PI/180,Es=1.45;function Pe(i,t={},...e){let n=document.createElement(i);for(let[s,r]of Object.entries(t))s==="class"?n.className=r:s==="html"?n.innerHTML=r:n.setAttribute(s,r);for(let s of e)s!=null&&n.append(typeof s=="string"?document.createTextNode(s):s);return n}var tS={bed:'<path d="M3 18V7"/><path d="M3 14h18v4"/><path d="M21 14v-2.5A2.5 2.5 0 0 0 18.5 9H11v5"/><circle cx="7" cy="11.5" r="1.8"/>',arr:'<path d="M5 12h13"/><path d="M13 6l6 6-6 6"/>',dolu:'<path d="M6 9l6 6 6-6"/>',pin:'<path d="M12 21s-6.5-5.7-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 15.3 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.4"/>'},ua=(i,t,e,n=1.7)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="${e}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none">${tS[i]}</svg>`,cm=i=>i?[...i.childNodes].filter(t=>t.nodeType===3).map(t=>t.textContent).join("").trim():"";function*ha({H:i,w:t,h:e,res:n,EX:s,ulohy:r}){let o=(l,u,h)=>{let f=Math.min(1,Math.max(0,(h-l)/(u-l)));return f*f*(3-2*f)},c=[];for(let l of r){if(l.typ==="povrch"){let u=i;if(l.soft){u=new Float32Array(t*e);for(let g=0;g<e;g++){for(let _=0;_<t;_++){let E=0,x=0;for(let d=-1;d<=1;d++){let I=g+d;if(!(I<0||I>=e))for(let L=-1;L<=1;L++){let w=_+L;if(w<0||w>=t)continue;let X=L===0&&d===0?4:L===0||d===0?2:1;E+=i[I*t+w]*X,x+=X}}u[g*t+_]=E/x}g%48===47&&(yield)}}let h=new Uint8Array(t*e*4),f=new Uint8Array(t*e*4);for(let g=0;g<e;g++){let _=Math.max(g-1,0),E=Math.min(g+1,e-1);for(let x=0;x<t;x++){let d=Math.max(x-1,0),I=Math.min(x+1,t-1),L=g*t+x,w=(u[g*t+I]-u[g*t+d])/((I-d)*n),X=(u[E*t+x]-u[_*t+x])/((E-_)*n),O=-w*s,F=-X*s,z=Math.hypot(O,1,F);f[L*4]=(O/z*.5+.5)*255,f[L*4+1]=(1/z*.5+.5)*255,f[L*4+2]=(F/z*.5+.5)*255,f[L*4+3]=255;let A=Math.atan(Math.hypot(w,X)*l.kS)*57.2958,b=u[L];h[L*4]=255*o(700,950,b)*(1-o(1550,1850,b))*o(9,20,A)*.62,h[L*4+1]=255*o(33,46,A)*.7,h[L*4+2]=255*(1-o(950,1250,b))*(1-o(4,10,A))*.8,h[L*4+3]=255}g%48===47&&(yield)}c.push({col:h,nrm:f})}else{let u=l.step,h=Math.ceil((t-1)/u)+1,f=Math.ceil((e-1)/u)+1,g=new Float32Array(h*f*3),_=new Float32Array(h*f*3),E=new Float32Array(h*f*2),x=[1/0,1/0,1/0],d=[-1/0,-1/0,-1/0];for(let O=0;O<f;O++){let F=Math.min(O*u,e-1),z=l.z0+F*n/1e3;for(let A=0;A<h;A++){let b=Math.min(A*u,t-1),C=O*h+A,J=l.x0+b*n/1e3,Y=i[F*t+b]/1e3*s;g[C*3]=J,g[C*3+1]=Y,g[C*3+2]=z,Y<x[1]&&(x[1]=Y),Y>d[1]&&(d[1]=Y),J<x[0]&&(x[0]=J),J>d[0]&&(d[0]=J),z<x[2]&&(x[2]=z),z>d[2]&&(d[2]=z);let nt=(i[F*t+Math.min(b+1,t-1)]-i[F*t+Math.max(b-1,0)])/(2*n),gt=(i[Math.min(F+1,e-1)*t+b]-i[Math.max(F-1,0)*t+b])/(2*n),at=Math.hypot(nt*s,1,gt*s);_[C*3]=-nt*s/at,_[C*3+1]=1/at,_[C*3+2]=-gt*s/at,E[C*2]=(b+.5)/t,E[C*2+1]=(F+.5)/e}O%48===47&&(yield)}let I=new Uint32Array((h-1)*(f-1)*6),L=0;for(let O=0;O<f-1;O++){for(let F=0;F<h-1;F++){let z=O*h+F,A=z+1,b=z+h,C=b+1;I[L++]=z,I[L++]=b,I[L++]=A,I[L++]=A,I[L++]=b,I[L++]=C}O%192===191&&(yield)}let w=x.map((O,F)=>(O+d[F])/2),X=0;for(let O=0;O<g.length;O+=3){let F=g[O]-w[0],z=g[O+1]-w[1],A=g[O+2]-w[2],b=F*F+z*z+A*A;b>X&&(X=b)}c.push({pos:g,nor:_,uv:E,idx:I,sf:[...w,Math.sqrt(X)]})}yield}return c}function da(i,t=parseFloat(getComputedStyle(i).getPropertyValue("--cc-header-h"))||0){let e=i.querySelector(".ccs-uvod"),n=i.querySelector(".ccs")||i;if(!e)return;let s=e.getBoundingClientRect().top+scrollY,r=s<innerHeight*.4?innerHeight-Math.max(s,t):innerHeight-t,o=Math.round(Math.max(matchMedia("(max-width: 719px)").matches?400:480,r))+"px";n.style.getPropertyValue("--ccs-uvod-h")!==o&&n.style.setProperty("--ccs-uvod-h",o)}var js=()=>new Promise(i=>{let t=!1,e=()=>{t||(t=!0,i())};requestAnimationFrame(()=>setTimeout(e,0)),setTimeout(e,120)}),eS=10;async function Tr(i){let t=performance.now();for(;;){let e=i.next();if(e.done)return e.value;performance.now()-t>eS&&(await js(),t=performance.now())}}function fa(i){for(;;){let t=i.next();if(t.done)return t.value}}var fd=i=>new URL("./"+i,import.meta.url),nS={colorSpaceConversion:"none",premultiplyAlpha:"none"},iS=2e4,ul=6e3,Ar={worker:0,hlavni:0,nahradni:0},pa=(i,t,e)=>new Promise((n,s)=>{let r=setTimeout(()=>s(new Error(e+": vypr\u0161el \u010Das")),t);i.then(o=>{clearTimeout(r),n(o)},o=>{clearTimeout(r),s(o)})});function sS(){let i={colorSpaceConversion:"none",premultiplyAlpha:"none"},t=async e=>{let n=await fetch(e);if(!n.ok)throw new Error(e+": "+n.status);let s=await n.blob();try{return await createImageBitmap(s,i)}catch{return createImageBitmap(s)}};addEventListener("message",async e=>{let{id:n,typ:s,url:r,pasy:o,w:a,hh:c}=e.data;try{if(s==="gl"){let u=new OffscreenCanvas(1,1).getContext("webgl2");postMessage({id:n,gl:!!u});return}if(s==="relief"){let u=SPOCTI(e.data.z),h;do h=u.next();while(!h.done);postMessage({id:n,o:h.value},h.value.flatMap(f=>Object.values(f).filter(ArrayBuffer.isView).map(g=>g.buffer)));return}if(s==="maska"){let u=await t(r);postMessage({id:n,b:u},[u]);return}let l=new Float32Array(a*c);await Promise.all(o.map(async u=>{let h=await t(u.url),f=new OffscreenCanvas(a,u.h),g=f.getContext("2d",{willReadFrequently:!0});g.drawImage(h,0,0),h.close();let _=g.getImageData(0,0,a,u.h).data,E=u.y*a;for(let x=0,d=a*u.h;x<d;x++)l[E+x]=_[x*4]*256+_[x*4+1]})),postMessage({id:n,H:l},[l.buffer])}catch(l){postMessage({id:n,chyba:String(l&&l.message||l)})}})}var Qs=null,rS=0,To=new Map;function oS(){if(Qs!==null||(Qs=!1,typeof Worker>"u"||typeof Blob>"u"))return Qs;try{let i=URL.createObjectURL(new Blob(["const SPOCTI="+ha.toString()+";("+sS.toString()+")()"],{type:"text/javascript"})),t=new Worker(i),e=!0;t.addEventListener("message",n=>{e&&(e=!1,URL.revokeObjectURL(i));let s=To.get(n.data.id);s&&(To.delete(n.data.id),clearTimeout(s.t),n.data.chyba?s.ne(new Error(n.data.chyba)):s.ano(n.data))}),t.addEventListener("error",n=>{n.preventDefault(),Qs=!1;for(let s of To.values())clearTimeout(s.t),s.ne(new Error("worker: "+(n.message||"chyba")));To.clear();try{t.terminate()}catch{}}),Qs=t}catch{Qs=!1}return Qs}function hl(i){let t=(i.typ==="relief"||typeof OffscreenCanvas<"u")&&oS();return t?new Promise((e,n)=>{let s=++rS,r=setTimeout(()=>{To.delete(s),n(new Error("worker: vypr\u0161el \u010Das"))},iS);To.set(s,{ano:e,ne:n,t:r}),t.postMessage({id:s,...i})}):Promise.reject(new Error("bez workeru"))}async function aS(i){try{return await pa(createImageBitmap(i,nS),ul,"createImageBitmap s volbami")}catch{}Ar.nahradni++;try{return await pa(createImageBitmap(i),ul,"createImageBitmap")}catch{}let t=URL.createObjectURL(i);try{let e=new Image;return e.src=t,await pa(e.decode(),ul,"img.decode"),await pa(createImageBitmap(e),ul,"createImageBitmap z img")}finally{URL.revokeObjectURL(t)}}async function lm(i,t=0){try{let e=await fetch(fd(i));if(!e.ok)throw new Error(`${i}: ${e.status}`);return await e.blob()}catch(e){if(t>=1)throw e;return lm(i,t+1)}}var um=async i=>aS(await lm(i));async function cS(i,t,e){let n=new Float32Array(t*e);return await Promise.all(i.map(async s=>{let r=await um(s.src),a=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(t,s.h):Object.assign(document.createElement("canvas"),{width:t,height:s.h})).getContext("2d",{willReadFrequently:!0});a.drawImage(r,0,0),r.close();let c=a.getImageData(0,0,t,s.h).data,l=s.y*t;for(let u=0,h=t*s.h;u<h;u++)n[l+u]=c[u*4]*256+c[u*4+1]})),n}async function pd(i,t,e){try{let{H:n}=await hl({typ:"vysky",w:t,hh:e,pasy:i.map(s=>({url:fd(s.src).href,y:s.y,h:s.h}))});return Ar.worker++,n}catch{return Ar.hlavni++,cS(i,t,e)}}async function md(i){try{let{b:t}=await hl({typ:"maska",url:fd(i).href});return Ar.worker++,t}catch{return Ar.hlavni++,um(i)}}async function gd(i){try{let{o:t}=await hl({typ:"relief",z:i});return Ar.worker++,t}catch{return Ar.hlavni++,Tr(ha(i))}}var hm=()=>pa(hl({typ:"gl"}),3e3,"webgl2").then(i=>!!i.gl,()=>!1),xd=i=>JSON.parse(i.dataset.mapa);function yd({col:i,nrm:t},e,n){let s=r=>{let o=new aa(r,e,n,wi);return o.colorSpace=Hi,o.generateMipmaps=!0,o.minFilter=gs,o.magFilter=Ui,o.anisotropy=8,o.needsUpdate=!0,o};return{col:s(i),nrm:s(t)}}function dl({pos:i,nor:t,uv:e,idx:n,sf:s}){let r=new Gn;return r.setAttribute("position",new Ln(i,3)),r.setAttribute("normal",new Ln(t,3)),r.setAttribute("uv",new Ln(e,2)),r.setIndex(new Ln(n,1)),r.boundingSphere=new gi(new V(s[0],s[1],s[2]),s[3]),r}function vd(i,t,e){let n=new ei(t);n.flipY=!1,n.colorSpace=Hi,n.needsUpdate=!0;let s=new Yc({map:i.col,roughness:.95,metalness:0,transparent:e===1});s.defines={MODE:e};let r=s.userData.u={uNrm:{value:i.nrm},uMask:{value:n},uFocus:{value:0},uOutside:{value:new ge("#15233b")},uLine:{value:new ge("#ffe2c4")},uLineA:{value:.72},uHole:{value:new Ze(1e9,1e9,-1e9,-1e9)},uTerm:{value:0},uSnow:{value:new ge},uForest:{value:new ge},uRock:{value:new ge},uValley:{value:new ge},uDimK:{value:.55},uFk:{value:1},uLit:{value:0},uOvDim:{value:0},uRegLn:{value:1},uFill:{value:1},uGone:{value:0},uEdge:{value:new Ce(.16,.16)},uKd:{value:0},uOrg:{value:new Ce},uGold:{value:new ge().setRGB(1,.812,.541)}};return s.onBeforeCompile=o=>{Object.assign(o.uniforms,r),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
  }`)},s}var lS=([i,t],[e,n],[s,r])=>{let o=s-e,a=r-n,c=o*o+a*a||1e-9,l=pe(((i-e)*o+(t-n)*a)/c);return Math.hypot(i-e-l*o,t-n-l*a)},uS=(i,t)=>{if(i.length<3)return i.slice();let e=new Uint8Array(i.length);e[0]=e[i.length-1]=1;let n=[[0,i.length-1]];for(;n.length;){let[s,r]=n.pop(),o=-1,a=0;for(let c=s+1;c<r;c++){let l=lS(i[c],i[s],i[r]);l>a&&(a=l,o=c)}a>t&&(e[o]=1,n.push([s,o],[o,r]))}return i.filter((s,r)=>e[r])},hS=(i,t)=>{for(let e=0;e<t;e++){let n=[i[0]];for(let s=0;s<i.length-1;s++){let[r,o]=i[s],[a,c]=i[s+1];n.push([r*.75+a*.25,o*.75+c*.25],[r*.25+a*.75,o*.25+c*.75])}n.push(i.at(-1)),i=n}return i},dS=(i,t)=>{let e=[];for(let n=0;n<i.length-1;n++){let[s,r]=i[n],[o,a]=i[n+1],c=Math.max(1,Math.ceil(Math.hypot(o-s,a-r)/t));for(let l=0;l<c;l++)e.push([s+(o-s)*l/c,r+(a-r)*l/c])}return e.push(i.at(-1)),e},Rr=(i,t)=>{let e=null,n=1e9;for(let s=0;s<t.length-1;s++){let[r,o]=t[s],[a,c]=t[s+1],l=a-r,u=c-o,h=l*l+u*u||1e-9,f=pe(((i[0]-r)*l+(i[1]-o)*u)/h),g=[r+f*l,o+f*u],_=Math.hypot(i[0]-g[0],i[1]-g[1]);_<n&&(n=_,e=g)}return[e,n]},Ao=(i,t,e)=>dS(hS(uS(i.map(n=>[n[0],n[1]]),t),3),e),_d=i=>{let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+i[e].distanceTo(i[e-1]));return t},fl=(i,t)=>{let e=t*i.len,n=i.cum.findIndex(a=>a>=e);n<=0&&(n=1);let s=i.path[n-1],r=i.path[n],o=(e-i.cum[n-1])/Math.max(1e-6,i.cum[n]-i.cum[n-1]);return s.clone().lerp(r,o)};function dm(i,t){let e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d");n.beginPath(),n.arc(64,64,54,0,7),n.fillStyle="#0f1b2e",n.fill(),n.lineWidth=8,n.strokeStyle=t,n.stroke(),n.strokeStyle=n.fillStyle=t,n.lineWidth=7,n.lineCap=n.lineJoin="round",i((...a)=>{n.beginPath(),n.moveTo(a[0],a[1]);for(let c=2;c<a.length;c+=2)n.lineTo(a[c],a[c+1]);n.stroke()},(a,c,l,u)=>{n.beginPath(),n.arc(a,c,l,0,7),u?n.fill():n.stroke()});let o=new Gc(e);return o.colorSpace=jn,o.anisotropy=4,o}var Md={skialp:(i,t)=>{i(28,94,100,76),t(72,34,9,!0),i(68,45,60,66),i(60,66,50,86),i(60,66,72,84),i(66,52,80,60,84,86),i(64,52,52,60,46,88)},mountaincart:(i,t)=>{t(38,84,10),t(90,84,10),i(38,84,64,76,90,84),i(48,70,66,70),i(84,50,90,84),i(76,50,90,50),t(58,42,8,!0),i(58,52,60,70),i(60,58,80,54)},bezky:(i,t)=>{i(22,92,106,92),t(70,32,9,!0),i(66,43,58,64),i(58,64,44,90),i(58,64,78,90),i(64,50,84,58,96,88),i(62,50,44,60,30,86)},pesky:(i,t)=>{t(64,30,9,!0),i(64,41,62,66),i(62,66,50,94),i(62,66,76,94),i(64,48,80,60,84,92),i(63,48,50,62)}},ma={lw:1.3,off:3.2,col:"#4f8fc2"},pl={size:3,sp:.06},fm="uniform float uSize, uDpr; void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_PointSize = uSize * uDpr; }",pm=`uniform vec3 uColor; uniform float uOp;
void main() { float r = length(gl_PointCoord * 2.0 - 1.0), aa = fwidth(r), a = 1.0 - smoothstep(1.0 - 1.5 * aa, 1.0, r); if (a < 0.01) discard;
  gl_FragColor = vec4(uColor, a * uOp);
  #include <colorspace_fragment>
}`;var mm={b1:{sun:[252,8],sc:"#ffb07c",si:4,sky:"#7193cc",gnd:"#1a2740",hi:1.55,fog:"#26395e",bg:["#08111f","#132139","#24375a"]},b2:{sun:[238,17],sc:"#ffc888",si:3.4,sky:"#8fb1e0",gnd:"#2c3955",hi:1.5,fog:"#3a5078",bg:["#142540","#2a4570","#485f86"]},b3:{sun:[258,3.2],sc:"#ff8f86",si:5.2,sky:"#5873ad",gnd:"#101a2c",hi:1.3,fog:"#1c2a48",bg:["#08111f","#132139","#24375a"]},d1:{sun:[228,24],sc:"#fff0d8",si:3,sky:"#9cbbe6",gnd:"#34425f",hi:1.6,fog:"#42587e",bg:["#1b3150","#3a5a88","#617fa8"]},d2:{sun:[236,18],sc:"#ffd49a",si:3.3,sky:"#90b2e0",gnd:"#2e3b58",hi:1.5,fog:"#3c5379",bg:["#162a47","#304e7c","#526f99"]},d3:{sun:[244,12],sc:"#ffbd84",si:3.7,sky:"#7fa0d6",gnd:"#233150",hi:1.5,fog:"#2f4569",bg:["#101e36","#233c62","#3c567f"]}};function gm(i){let t={fk:1,pal:["#f3f5fa","#5a6b74","#80808a","#c9cfda"],out:"#15233b",dk:.55,line:"#ffe2c4",route:i,cas:"#0b1424",casA:.3},e={};for(let r in mm)e[r]={...mm[r],...t};e.d4=e.b1,e.d5=e.b3;let n=r=>typeof r=="string"?new ge(r):Array.isArray(r)?r.map(n):r,s={};for(let[r,o]of Object.entries(e)){s[r]={};for(let[a,c]of Object.entries(o))a!=="sun"&&(s[r][a]=n(c));s[r].az=o.sun[0],s[r].el=o.sun[1]}return s}var xm=(i,t,e)=>typeof i=="number"?Mn(i,t,e):i.isColor?i.clone().lerp(t,e):Array.isArray(i)?i.map((n,s)=>xm(n,t[s],e)):i,Sd=(i,t,e)=>{let n={};for(let s in i)n[s]=xm(i[s],t[s],e);return n};var ym=450;function ga(i,t,e){let n=()=>[Pe("canvas",{class:"ccs-krystaly-platno","aria-hidden":"true"}),Pe("canvas",{class:"ccs-krystaly-platno","aria-hidden":"true"})],[s,r]=n();e?e.append(s,r):t.after(s,r);let o=s.getContext("2d"),a=r.getContext("2d"),c=document.createElement("canvas"),l=c.getContext("2d"),u=0,h=0,f=1,g=[],_=!1,E=!0,x=-1,d=performance.now(),I=0,L=0,w=(()=>{let st=11;return()=>(st=st*16807%2147483647)/2147483647})(),X=(st,Et)=>{let St=document.createElement("canvas");return St.width=St.height=st,Et(St.getContext("2d"),st),St},O=X(64,(st,Et)=>{let St=Et/2,Bt=st.createRadialGradient(St,St,0,St,St,St);Bt.addColorStop(0,"rgba(255,255,255,1)"),Bt.addColorStop(.45,"rgba(255,255,255,.85)"),Bt.addColorStop(1,"rgba(255,255,255,0)"),st.fillStyle=Bt,st.fillRect(0,0,Et,Et)}),F=X(128,(st,Et)=>{let St=Et/2,Bt=st.createRadialGradient(St,St,0,St,St,St);Bt.addColorStop(0,"rgba(255,253,246,.55)"),Bt.addColorStop(.7,"rgba(255,251,240,.42)"),Bt.addColorStop(.86,"rgba(255,248,232,.5)"),Bt.addColorStop(1,"rgba(255,248,232,0)"),st.fillStyle=Bt,st.fillRect(0,0,Et,Et)}),z=X(64,(st,Et)=>{let St=Et/2;st.translate(St,St),st.strokeStyle="rgba(255,255,255,.95)",st.lineCap="round",st.shadowColor="rgba(255,255,255,.9)",st.shadowBlur=3;for(let Bt=0;Bt<6;Bt++){st.save(),st.rotate(Bt*Math.PI/3),st.lineWidth=2.4,st.beginPath(),st.moveTo(0,0),st.lineTo(0,-St*.82),st.stroke(),st.lineWidth=1.6;for(let he of[.42,.64])st.beginPath(),st.moveTo(0,-St*he),st.lineTo(St*.2,-St*(he+.16)),st.moveTo(0,-St*he),st.lineTo(-St*.2,-St*(he+.16)),st.stroke();st.restore()}st.fillStyle="#fff",st.beginPath(),st.arc(0,0,St*.12,0,6.283),st.fill()}),A=X(64,(st,Et)=>{let St=Et/2,Bt=st.createRadialGradient(St,St,0,St,St,St*.5);Bt.addColorStop(0,"rgba(255,250,235,.9)"),Bt.addColorStop(1,"rgba(255,250,235,0)"),st.fillStyle=Bt,st.fillRect(0,0,Et,Et),st.translate(St,St),st.fillStyle="rgba(255,255,255,.95)";for(let[he,N]of[[1.6,St*.95],[St*.95,1.6]])st.beginPath(),st.moveTo(-he,0),st.lineTo(0,-N),st.lineTo(he,0),st.lineTo(0,N),st.closePath(),st.fill()}),b=[],C={x:-999,y:-999,vx:0,vy:0,t:0,on:!1},J=(st,Et)=>({L:st,x:w()*u,y:Et?w()*h:-30-w()*80,r:st===0?.8+w()*1.2:st===1?1.8+w()*3:6+w()*10,vx:0,vy:0,fall:(st===0?16:st===1?34:62)*(.75+w()*.5),sway:6+w()*20,ph:w()*6.28,phs:.5+w()*1.1,rot:w()*6.28,rs:(w()-.5)*1.4,tw:w()<(st===1?.3:st===2?.45:.08),twp:w()*6.28,tws:1.4+w()*1.6,x6:st===1&&w()<.2,a:st===0?.5+w()*.35:st===1?.75+w()*.25:.5+w()*.3});function Y(){if(!u||!_)return;c.width=Math.round(u*f),c.height=Math.round(h*f),l.setTransform(f,0,0,f,0,0),l.fillStyle="#0b1424",l.fillRect(0,0,u,h);let st=t.naturalWidth,Et=t.naturalHeight,St=Math.max(u/st,h/Et),Bt=getComputedStyle(t.parentElement),he=(R,S)=>{let Z=parseFloat(Bt.getPropertyValue(R));return Number.isFinite(Z)?Z:S},N=he("--ccs-uz",1),hn=he("--ccs-ux",.5)*u,ve=he("--ccs-uy",.5)*h,Tt=st*St*N,It=Et*St*N,be=hn+((u-st*St)/2-hn)*N,Kt=ve+((h-Et*St)/2-ve)*N;l.drawImage(t,be,Kt,Tt,It)}function nt(st,Et){let St=u,Bt=h;u=st,h=Et,f=Math.min(devicePixelRatio||1,1.5);for(let Tt of[s,r])Tt.width=Math.round(u*f),Tt.height=Math.round(h*f),Tt.getContext("2d").setTransform(f,0,0,f,0,0);if(Y(),b.length&&St&&Bt&&Math.abs(u*h/(St*Bt)-1)<.35)for(let Tt of b)Tt.x*=u/St,Tt.y*=h/Bt;else{b.length=0;let Tt=Math.max(.35,u*h/(1440*900));for(let[It,be]of[[300,0],[210,1],[26,2]])for(let Kt=0;Kt<Math.round(It*(be===2?Math.sqrt(Tt):Tt));Kt++)b.push(J(be,!0))}let N=34,hn=N*Math.sqrt(3);g=[];for(let Tt=0,It=-N;It<h+N*2;Tt++,It+=N*1.5)for(let be=(Tt&1?hn/2:0)-hn;be<u+hn;be+=hn)g.push({x:be,y:It,s:N,j:w(),r:w()*1.2});let ve=x;x=-1,E=!1,_&&bt(ve<0?0:ve)}(t.decode?t.decode():Promise.resolve()).catch(()=>{}).then(()=>{t.naturalWidth&&(_=!0,L=performance.now(),Y(),x=-1)});function gt(st){let Et=s.getBoundingClientRect(),St=st.clientX-Et.left,Bt=st.clientY-Et.top,he=performance.now();if(C.on&&he>C.t){let N=Math.max(8,he-C.t)/1e3;C.vx=Mn(C.vx,(St-C.x)/N,.5),C.vy=Mn(C.vy,(Bt-C.y)/N,.5)}C.x=St,C.y=Bt,C.t=he,C.on=!0}i.addEventListener("pointermove",gt,{passive:!0}),i.addEventListener("pointerdown",gt,{passive:!0});function at(st,Et,St,Bt){let he=Et.tw?Math.pow(Math.max(0,Math.sin(Bt*Et.tws+Et.twp)),10):0;if(st.globalAlpha=Math.min(1,Et.a*St*(1+he*.6)),Et.L===2){let N=Et.r*2.4;st.drawImage(F,Et.x-N/2,Et.y-N/2,N,N)}else if(Et.x6){let N=Et.r*4.2;st.save(),st.translate(Et.x,Et.y),st.rotate(Et.rot),st.drawImage(z,-N/2,-N/2,N,N),st.restore()}else{let N=Et.r*2.6;st.drawImage(O,Et.x-N/2,Et.y-N/2,N,N)}if(he>.05){let N=(Et.L===2?26:16+Et.r*4)*he;st.globalAlpha=St*he,st.drawImage(A,Et.x-N/2,Et.y-N/2,N,N)}}function bt(st){let Et=performance.now(),St=Math.min(.05,(Et-d)/1e3),Bt=Et/1e3;if(d=Et,st>=1||!u||!_)return E||(o.clearRect(0,0,u,h),a.clearRect(0,0,u,h),E=!0),x=st,!1;E=!1,I=pe((Et-L)/ym);let he=I<1?xe(0,1,I):1,N=(1-xe(.35,.85,st))*he;Et-C.t>120&&(C.vx*=Math.exp(-St*8),C.vy*=Math.exp(-St*8));let hn=7+5*Math.sin(Bt*.11),ve=Math.exp(-St*1.6);if(N>.01)for(let Tt of b){if(C.on){let It=Tt.L===2?190:Tt.L===1?140:100,be=Tt.x-C.x,Kt=Tt.y-C.y,R=be*be+Kt*Kt;if(R<It*It){let S=Math.sqrt(R)+.01,Z=1-S/It,lt=Z*Z*(Tt.L===2?700:1100)*St;Tt.vx+=be/S*lt*6+C.vx*Z*St*2.2,Tt.vy+=Kt/S*lt*6+C.vy*Z*St*2.2}}Tt.vx*=ve,Tt.vy*=ve,Tt.ph+=St*Tt.phs,Tt.rot+=Tt.rs*St,Tt.x+=(hn*(.4+Tt.L*.35)+Math.sin(Tt.ph)*Tt.sway*.6+Tt.vx)*St,Tt.y+=(Tt.fall+Tt.vy)*St,(Tt.y>h+40||Tt.y<-200)&&Object.assign(Tt,J(Tt.L,!1)),Tt.x>u+40?Tt.x-=u+80:Tt.x<-40&&(Tt.x+=u+80)}if(o.clearRect(0,0,u,h),a.clearRect(0,0,u,h),o.globalAlpha=he,o.drawImage(c,0,0,u,h),N>.01)for(let Tt of b)Tt.L===0&&at(o,Tt,N,Bt);if(st>.001){o.globalAlpha=1,o.globalCompositeOperation="destination-out",o.fillStyle="#000";let Tt=[];for(let It of g){let be=.06+.78*pe(1-It.y/h)+It.j*.08,Kt=xe(be-.1,be+.08,st);if(Kt<=0)continue;let R=It.s*1.18*Kt;o.beginPath();for(let S=0;S<6;S++){let Z=It.r+S*Math.PI/3;o.lineTo(It.x+Math.cos(Z)*R,It.y+Math.sin(Z)*R)}o.fill(),Kt>.05&&Kt<.7&&!((It.x*7+It.y*13|0)%3)&&Tt.push([It.x,It.y,Math.sin(Kt/.7*Math.PI)])}o.globalCompositeOperation="source-over";for(let[It,be,Kt]of Tt){let R=18*Kt;a.globalAlpha=Kt*.9,a.drawImage(A,It-R/2,be-R/2,R,R)}}if(N>.01)for(let Tt of b)Tt.L>0&&at(a,Tt,N,Bt);return o.globalAlpha=a.globalAlpha=1,x=st,!0}let K=!1,Nt=0,Zt=!0,ee=null,ye=null,re=()=>{Nt=0,!(!K||!Zt||document.hidden)&&(bt(0),I>=1&&u>0&&!i.classList.contains("ccs-krystaly")&&i.classList.add("ccs-krystaly"),Nt=requestAnimationFrame(re))},j=()=>{K&&Zt&&!document.hidden&&!Nt&&(Nt=requestAnimationFrame(re))};function Dt(){let st=t.parentElement;K=!0;let Et=()=>{let St=t.offsetWidth,Bt=t.offsetHeight;if(!(!K||!St||!Bt||St===u&&Bt===h)){for(let he of[s,r])he.style.height=Bt+"px",he.style.bottom="auto";nt(St,Bt)}};Et(),ee=new ResizeObserver(Et),ee.observe(t),ye=new IntersectionObserver(St=>{Zt=St[St.length-1].isIntersecting,j()}),ye.observe(st),document.addEventListener("visibilitychange",j),j()}function Qt(){K=!1,Nt&&cancelAnimationFrame(Nt),Nt=0,ee&&ee.disconnect(),ye&&ye.disconnect(),ee=ye=null,document.removeEventListener("visibilitychange",j)}function Vt(st){if(!K){st.append(s,r);return}Qt();let Et=[s,r];[s,r]=n(),st.append(s,r),o=s.getContext("2d"),a=r.getContext("2d");for(let St of Et){let Bt=St.animate?St.animate([{opacity:1},{opacity:0}],{duration:ym,easing:"ease",fill:"forwards"}):null;Bt?Bt.finished.then(()=>St.remove(),()=>St.remove()):St.remove()}}function ue(){Qt(),s.remove(),r.remove(),i.classList.remove("ccs-krystaly")}return{layout:nt,step:bt,samostatne:Dt,presun:Vt,zastav:ue,get ready(){return _&&u>0&&I>=1}}}var bd=matchMedia("(pointer: coarse)").matches,xa=(i,t,e)=>pe((i-t)/Math.max(1e-6,e-t)),Ed=()=>matchMedia("(max-width: 719px)").matches;async function vm(i,t=null,e=null){let n=p=>p?p.textContent.trim():"",s=i.querySelector('.ccs-mapa-data [data-popisek="cil"]'),r=s&&s.closest(".ccs-mapa-data"),o=i.querySelector(".ccs-prehled"),a=i.querySelector(".ccs-uvod"),c=a&&a.querySelector(".ccs-uvod-foto img"),l=a?[...a.querySelectorAll(".ccs-uvod-box, .ccs-vyrazime")]:[],u=i.querySelector(".ccs-menu"),h=i.querySelector(".ccs")||i;if(!r||!o)throw new Error("mapa: v content.html chyb\xED data mapy");let f=xd(r),g=f.ov,_=n(s),E=n(r.querySelector('[data-popisek="ubytovani"]')),x=getComputedStyle(i).getPropertyValue("--acc").trim()||"#ffcf8a",d=[...i.querySelectorAll("section.ccs-region[data-region]")],I=[];for(let p of d){let v=p.querySelector(":scope > .ccs-mapa-data"),P=p.querySelector(".ccs-karta-region");if(!v||!P)continue;let k=xd(v),it=p.dataset.region,ot=[...p.querySelectorAll("section.ccs-cesta[data-cesta]")].filter(Mt=>k.cesty[Mt.dataset.cesta]).map(Mt=>{let fe=[...Mt.querySelectorAll("li.ccs-karta-misto[data-misto]")].filter(De=>k.cesty[Mt.dataset.cesta].stops[De.dataset.misto]);return{id:Mt.dataset.cesta,typ:Mt.dataset.typ,sec:Mt,karta:Mt.querySelector(".ccs-karta-cesta"),mista:fe,zastavky:fe.map(De=>({id:De.dataset.misto,cislo:n(De.querySelector(".ccs-no")),nazev:n(De.querySelector(".ccs-h")),co:n(De.querySelector(".ccs-co"))}))}}).filter(Mt=>Mt.karta&&Mt.mista.length);ot.length&&I.push({id:it,idx:I.length,sec:p,regEl:v,RS:k,CESTY:ot,karta:P,kamdal:p.querySelector(".ccs-kamdal"),KARTY:[P,...ot.flatMap(Mt=>[Mt.karta,...Mt.mista])],n:Math.max(1,f.regiony.findIndex(Mt=>Mt.id===it)+1),chyba:0})}if(!I.length)throw new Error("mapa: v content.html nejsou regiony s daty mapy");let L=null,w=null,X=Promise.all([pd(f.vysky,g.w,g.h),md(f.maska)]).then(([p,v])=>{L=p,w=v}),O=(p,v)=>[g.bounds[0]+p*g.res_m,g.bounds[3]-v*g.res_m];function F(p,v){let P=(p-g.bounds[0])/g.res_m,k=(g.bounds[3]-v)/g.res_m,it=Math.floor(P),ot=Math.floor(k),Mt=P-it,fe=k-ot,De=(bn,Ve)=>L[pe(Ve,0,g.h-1)*g.w+pe(bn,0,g.w-1)];return De(it,ot)*(1-Mt)*(1-fe)+De(it+1,ot)*Mt*(1-fe)+De(it,ot+1)*(1-Mt)*fe+De(it+1,ot+1)*Mt*fe}let z=92;function A(p,v){for(let P=0;P<v.h;P++)for(let k=0;k<v.w;k++){k===z&&P>=z&&P<v.h-z&&(k=Math.max(z,v.w-z));let it=Math.min(k,v.w-1-k,P,v.h-1-P);if(it>=z)continue;let ot=xe(3,z,it),Mt=P*v.w+k;p[Mt]=F(v.bounds[0]+k*v.res_m,v.bounds[3]-P*v.res_m)*(1-ot)+p[Mt]*ot}}let b=new Map;function C(p){let v=b.get(p.id);if(!v){let P=p.RS.tile;v=Promise.all([pd(p.RS.vysky,P.w,P.h),md(p.RS.maska),X]).then(([k,it])=>(A(k,P),{HT:k,mT:it})),b.set(p.id,v),v.catch(()=>{b.get(p.id)===v&&b.delete(p.id)})}return v}let J=(p,v)=>({H:v,w:p.w,h:p.h,res:p.res_m,EX:Es,ulohy:[{typ:"povrch",kS:1,soft:!0},...[St,4].map(P=>({typ:"mriz",step:P,x0:(p.bounds[0]-p.bounds[2])/2e3,z0:(p.bounds[1]-p.bounds[3])/2e3}))]}),Y=p=>C(p).then(v=>v.rel?v:(v.ceka=v.ceka||gd(J(p.RS.tile,v.HT)).then(P=>{v.rel=P,v.ceka=null},P=>{throw v.ceka=null,P})).then(()=>v));function nt(p){for(let v of I){let P=b.get(v.id);P&&Math.abs(v.idx-p)>1&&(b.delete(v.id),P.then(k=>k.mT.close(),()=>{}))}}let gt=p=>typeof requestIdleCallback=="function"?requestIdleCallback(p,{timeout:3e3}):setTimeout(p,300),at=p=>gt(()=>{if(!wl()){setTimeout(()=>at(p),400);return}for(let v of[p+1,p-1])I[v]&&!b.has(I[v].id)&&C(I[v]).catch(()=>{})}),bt=parseFloat(getComputedStyle(i).getPropertyValue("--cc-header-h"))||0,K=Ed(),Nt=0,Zt=()=>K?bt+Nt+.25*(innerHeight-bt-Nt):bt+.55*(innerHeight-bt),ee=p=>{let v=0;for(let P=1;P<I.length&&I[P].sec.getBoundingClientRect().top<=p;P++)v=P;return v},ye=Pe("canvas",{class:"ccs-mapa-platno"}),re=!0;ye.addEventListener("webglcontextlost",p=>p.preventDefault()),ye.addEventListener("webglcontextrestored",()=>{j.shadowMap.needsUpdate=!0,re=!0});let j=new Oc({canvas:ye,antialias:!0,alpha:!0,powerPreference:"high-performance"});j.setClearColor(0,0),j.outputColorSpace=jn,j.toneMapping=jh,j.toneMappingExposure=1,j.shadowMap.enabled=!0,j.shadowMap.type=tl,j.shadowMap.autoUpdate=!1;let Dt="";try{let p=j.getContext(),v=p.getExtension("WEBGL_debug_renderer_info");v&&(Dt=String(p.getParameter(v.UNMASKED_RENDERER_WEBGL)))}catch{}let Qt=bd||/Intel|Iris|UHD|Mali|Adreno|PowerVR|Apple|SwiftShader|llvmpipe/i.test(Dt),Vt=!1,ue=16,st=()=>Math.min(ue,Vt?1e3:50),Et=Vt?.35:Math.min(devicePixelRatio,Qt?1.25:1.5);j.setPixelRatio(Et);let St=bd?3:2;await js();let Bt=i.classList.contains("ccs-prijezd")?i.querySelector("#"+CSS.escape(decodeURIComponent(location.hash.slice(1)))):null,he=Bt?I.findIndex(p=>p.sec.contains(Bt)):-1,N=he>=0,hn=N?he:ee(Zt()),ve=Y(I[hn]);N?ve.catch(()=>{}):await ve;let Tt=Pe("div",{class:"ccs-svet"}),It=Pe("div",{class:"ccs-mapa"}),be=Pe("div",{class:"ccs-mapa-nebe"}),Kt=Pe("div",{class:"ccs-mapa-zare"}),R=Pe("canvas",{class:"ccs-mapa-snimek",width:1,height:1}),S=Pe("div",{class:"ccs-mapa-znacky"}),Z=Pe("div",{class:"ccs-mapa-vrstva","aria-hidden":"true"},be,Kt,ye,R,S);It.append(Z);let lt=e;lt&&(K||!c)&&(lt.zastav(),lt=null);let pt=c&&!K&&!lt?ga(i,c,Z):null,ft=r.querySelector(".ccs-mapa-zdroje");ft&&It.append(ft);let oe=r.querySelector(".ccs-swipe"),ut=1440,ht=900,me=28,At=null,Ot=32,de=p=>Math.round(pe(p*.45,560,680)),_e=1760,jt=p=>Math.round(Math.max(32,(p-_e)/2)),Fe,Te,Qe=ve.then(()=>gd({H:L,w:g.w,h:g.h,res:g.res_m,EX:Es,ulohy:[{typ:"povrch",kS:1.7},{typ:"mriz",step:Qt?4:3,x0:(g.bounds[0]-g.bounds[2])/2e3,z0:(g.bounds[1]-g.bounds[3])/2e3}]})).then(([p,v])=>{Fe=yd(p,g.w,g.h),Te=dl(v);for(let P of[Fe.col,Fe.nrm,Te])Ge.add(P)}),H=(g.bounds[0]+g.bounds[2])/2,Gt=(g.bounds[1]+g.bounds[3])/2,ct=new ge(x),vt=new Xc(.045,12,8),qt=new $s(.085,.07,.06),Wt=new $s(.088,.022,.064),Ae=new Wc(.004,.004,.055,6),ln={};for(let p in Md)ln[p]=dm(Md[p],x);let Cn=gm(x),Ge=new Set([...Object.values(ln),vt,qt,Wt,Ae]);N?Qe.catch(()=>{}):await Qe;let We=p=>"ccs-m-"+p,Re=new V,ae={on:!1,t0:0,dur:1.1,v0:null,v1:null,k:0,k0:0,zpet:0,snap:0,busy:!1,inside:!1,ceka:!1,el:0},Xe=null,Sn=null,Ri=!1,Bn=0,qi=0,yi=!1,ni=!0,dn=-1,xn=!1,tr=!1,Cr=!1,ml=(p,v)=>fa(Ro(p,v));function*Ro(p,v){let{RS:P,regEl:k,CESTY:it}=p,ot=P.tile,Mt=v.HT,fe=v.mT,De=m=>n(k.querySelector(`[data-mesto="${m}"]`)),bn=[],Ve=(...m)=>{for(let y of m)S.append(y),bn.push(y)},nn=(ot.bounds[0]+ot.bounds[2])/2,Ci=(ot.bounds[1]+ot.bounds[3])/2,pn=(m,y)=>[ot.bounds[0]+m*ot.res_m,ot.bounds[3]-y*ot.res_m],Tn=(m,y)=>[(m-nn)/1e3,(Ci-y)/1e3],Mi=(m,y)=>Mt[pe(Math.round(y),0,ot.h-1)*ot.w+pe(Math.round(m),0,ot.w-1)],mn=(m,y,M=0)=>{let[D,U]=pn(m,y),[q,rt]=Tn(D,U);return new V(q,Mi(m,y)/1e3*Es+M,rt)},ii=(m,y,M=0)=>{let[D,U]=O(m,y),[q,rt]=Tn(D,U);return new V(q,F(D,U)/1e3*Es+M,rt)},tn=new ra;tn.fog=new Fc("#26395e",10,30);let Rl=v.rel||fa(ha(J(ot,Mt)));v.rel=null;let Vm=yd(Rl[0],ot.w,ot.h),Fi=vd(Vm,fe,0),Ps=vd(Fe,w,1),Cl=[Fi,Ps];{let m=I[0].RS.tile.bounds;for(let y of Cl)y.userData.u.uOrg.value.set((nn-(m[0]+m[2])/2)/1e3,((m[1]+m[3])/2-Ci)/1e3)}Fi.polygonOffset=!0,Fi.polygonOffsetFactor=-2,Fi.polygonOffsetUnits=-2;let Ta=new _n(dl(Rl[1]),Fi);Ta.receiveShadow=!0,tn.add(Ta);let No=new _n(dl(Rl[2]),new Ss({side:ti,colorWrite:!1,depthWrite:!1}));No.material.shadowSide=Vi,No.position.y=-.02,No.castShadow=!0,tn.add(No);let Oo=new _n(Te,Ps);Oo.position.set((H-nn)/1e3,0,(Ci-Gt)/1e3),Oo.renderOrder=-1,tn.add(Oo);let Yd=(()=>{let[m,y]=Tn(ot.bounds[0],ot.bounds[3]),[M,D]=Tn(ot.bounds[2],ot.bounds[1]),U=1.2;return new Ze(m+U,y+U,M-U,D-U)})(),Hm=new Ze(1e9,1e9,-1e9,-1e9);Ps.userData.u.uHole.value.copy(Yd);let Aa=new $c,di=new Jc;tn.add(Aa,di,di.target),di.castShadow=!0;{let m=Vt?512:Qt?2048:4096;di.shadow.mapSize.set(m,m)}di.shadow.bias=-4e-4,di.shadow.radius=2;let $e=new ci(32,1,.05,5e3);j.shadowMap.needsUpdate=!0;let Kd=(m,y)=>{let M=St,D=Math.floor(pe(m,0,ot.w-1.001)/M),U=Math.floor(pe(y,0,ot.h-1.001)/M),q=Se=>Math.min(Se*M,ot.w-1),rt=Se=>Math.min(Se*M,ot.h-1),_t=(Se,Be)=>Mt[rt(Be)*ot.w+q(Se)],mt=pe((m-q(D))/Math.max(1e-6,q(D+1)-q(D))),Lt=pe((y-rt(U))/Math.max(1e-6,rt(U+1)-rt(U))),Jt=_t(D,U),xt=_t(D+1,U),Pt=_t(D,U+1),Ht=_t(D+1,U+1);return mt+Lt<=1?Jt+mt*(xt-Jt)+Lt*(Pt-Jt):Ht+(1-mt)*(Pt-Ht)+(1-Lt)*(xt-Ht)},Ra=(m,y)=>{let M=m.map(([rt,_t])=>Kd(rt,_t)),D=M.length,U=3,q=M.map((rt,_t)=>{let mt=-1e9;for(let Lt=Math.max(0,_t-U);Lt<=Math.min(D-1,_t+U);Lt++)mt=Math.max(mt,M[Lt]);return mt});return m.map(([rt,_t],mt)=>{let Lt=0,Jt=0;for(let Pt=Math.max(0,mt-U);Pt<=Math.min(D-1,mt+U);Pt++)Lt+=q[Pt],Jt++;let xt=mn(rt,_t);return xt.y=Math.max(Lt/Jt,M[mt])/1e3*Es+y,xt})},Pl=[],Pi=(m,y)=>{let M=new Er;M.setPositions(y);let D=new bs({worldUnits:!1,transparent:!0,depthWrite:!1,...m}),U=new la(M,D);return U.computeLineDistances(),U.frustumCulled=!1,tn.add(U),Pl.push(D),U},Gm=(m,y)=>m>ot.bounds[0]&&m<ot.bounds[2]&&y>ot.bounds[1]&&y<ot.bounds[3];function Wm(m,y){if(Gm(m,y)){let M=(m-ot.bounds[0])/ot.res_m,D=(ot.bounds[3]-y)/ot.res_m,U=0;for(let[q,rt]of[[0,0],[2,0],[-2,0],[0,2],[0,-2]])U=Math.max(U,Mi(M+q,D+rt));return Math.max(U,F(m,y))}return F(m,y)}let Zd=(P.silnice||[]).map((m,y)=>{let M=[];for(let _t=0;_t<m.ov.length-1;_t++){let[mt,Lt]=m.ov[_t],[Jt,xt]=m.ov[_t+1],Pt=Math.max(1,Math.ceil(Math.hypot(Jt-mt,xt-Lt)*1.5));for(let Ht=0;Ht<Pt;Ht++)M.push([mt+(Jt-mt)*Ht/Pt,Lt+(xt-Lt)*Ht/Pt])}M.push(m.ov.at(-1));let D=M.map(([_t,mt])=>{let[Lt,Jt]=O(_t,mt),[xt,Pt]=Tn(Lt,Jt);return new V(xt,Wm(Lt,Jt)/1e3*Es+.09,Pt)}),U=D.flatMap(_t=>[_t.x,_t.y,_t.z]),q=Pi({color:"#0b1424",linewidth:4.2,opacity:0},U);q.renderOrder=1;let rt=Pi({color:"#f1f4f9",linewidth:1.9,opacity:0},U);return rt.renderOrder=2,{src:m,stitek:m.stitek?n(k.querySelector(`[data-silnice="${y}"]`)):"",W:D,cs:q,ln:rt}}),Xm=m=>{let y=new Er;y.setPositions(m);let M=q=>{let rt=new bs({worldUnits:!1,transparent:!0,depthWrite:!1,depthTest:!1,linewidth:ma.lw,color:ma.col});rt.onBeforeCompile=mt=>{mt.uniforms.uShift={value:q},mt.vertexShader=mt.vertexShader.replace("uniform float linewidth;",`uniform float linewidth;
uniform float uShift;`).replace("// sign flip",`vec2 shiftV = offset * uShift;
// sign flip`).replace("offset /= resolution.y;",`offset /= resolution.y;
offset += shiftV / resolution.y;`)},rt.customProgramCacheKey=()=>"railshift";let _t=new la(y,rt);return _t.computeLineDistances(),_t.frustumCulled=!1,_t.renderOrder=6,tn.add(_t),Pl.push(rt),_t},D=M(-ma.off),U=M(ma.off);return{get visible(){return D.visible},set visible(q){D.visible=U.visible=q},geometry:y,mats:[D.material,U.material]}},Il=[];function qm(m,y){let M=y.at(-1),D=Math.max(2,Math.floor(M/pl.sp)+1),U={path:m,cum:y,len:M},q=[];for(let Lt=0;Lt<D;Lt++){let Jt=fl(U,Math.min(1,Lt*pl.sp/M));q.push(Jt.x,Jt.y,Jt.z)}let rt=new Gn;rt.setAttribute("position",new En(q,3));let _t=new xi({uniforms:{uSize:{value:pl.size},uDpr:{value:1},uColor:{value:new ge("#6ccbff")},uOp:{value:1}},vertexShader:fm,fragmentShader:pm,transparent:!0,depthTest:!1,depthWrite:!1}),mt=new Hc(rt,_t);return mt.frustumCulled=!1,mt.renderOrder=6.5,mt.visible=!1,tn.add(mt),Il.push(_t),{mat:_t,reveal(Lt){rt.setDrawRange(0,Math.round(D*Lt)),mt.visible=Lt>0}}}let Ym=[195,39,17.5];function Km(m){let y=m.length,M=1/ot.res_m,D=70*M,U=40,q=50,rt=150*M,_t=8,mt=new Map,Lt=new Uint8Array(y),Jt=(xt,Pt)=>Math.floor(xt/D)+","+Math.floor(Pt/D);for(let xt=0;xt<y;xt++){if(xt>=U){let Ye=Jt(...m[xt-U]);mt.has(Ye)||mt.set(Ye,[]),mt.get(Ye).push(xt-U)}let[Pt,Ht]=m[xt],Se=Math.floor(Pt/D),Be=Math.floor(Ht/D);t:for(let Ye=-1;Ye<=1;Ye++)for(let Pn=-1;Pn<=1;Pn++)for(let le of mt.get(Se+Ye+","+(Be+Pn))||[])if(Math.hypot(m[le][0]-Pt,m[le][1]-Ht)<D){Lt[xt]=1;break t}}for(let xt=0;xt<y;){if(!Lt[xt]){xt++;continue}let Pt=xt;for(;Pt<y&&Lt[Pt];)Pt++;Pt-xt<q&&Lt.fill(0,xt,Pt),xt=Pt}return Lt.includes(1)?m.map(([xt,Pt],Ht)=>{let Se=0;for(let we=Ht-_t;we<=Ht+_t;we++)Se+=we>=0&&we<y?Lt[we]:0;if(Se/=2*_t+1,!Se)return[xt,Pt];let Be=m[Math.max(0,Ht-3)],Ye=m[Math.min(y-1,Ht+3)],Pn=Ye[0]-Be[0],le=Ye[1]-Be[1],un=Math.hypot(Pn,le)||1;return[xt-le/un*rt*Se,Pt+Pn/un*rt*Se]}):m}function Zm(m){let y={...P,...P.cesty[m.id]},M=y.cara!==!1,D=M?Km(Ao(y.trasa,1.6,20/ot.res_m)):Ao(y.trasa,1.6,20/ot.res_m),U=Ra(D,.028),q={};for(let[$,dt]of Object.entries(y.odbocky||{})){let B=0;for(let Rt=0;Rt<dt.length*.5;Rt++)Rr(dt[Rt],y.trasa)[1]<2&&(B=Rt);let yt=Ao([Rr(dt[B],y.trasa)[0],...dt.slice(B+1)],.8,20/ot.res_m);yt[0]=Rr(yt[0],D)[0],q[$]=yt}let rt=U.flatMap($=>[$.x,$.y,$.z]),_t=Pi({color:x,linewidth:2.6,dashed:!0,dashSize:.22,gapSize:.16,opacity:.8},rt);_t.renderOrder=3;let mt=Pi({color:"#1d140c",linewidth:9,opacity:.55},rt);mt.renderOrder=4;let Lt=Pi({color:x,linewidth:4.6},rt);Lt.renderOrder=5;let Jt=($,dt,B=0)=>{let yt=B,Rt=1e9;for(let zt=B;zt<D.length;zt++){let wt=Math.hypot(D[zt][0]-$,D[zt][1]-dt);wt<Rt&&(Rt=wt,yt=zt)}return yt},xt=m.zastavky.map($=>$.id),Pt=y.pristup||{},Ht=xt.map($=>!M&&Pt[$]&&Pt[$].typ==="lanovka"?mn(...Pt[$].px.at(-1).slice(0,2),.03):mn(...y.stops[$],.03)),Se=0,Be=xt.map($=>{let dt=q[$]?q[$][0]:Pt[$]?Pt[$].px[0]:y.stops[$];return Se=Jt(dt[0],dt[1],Se),Se});Be[Be.length-1]=D.length-1;let Ye=y.pohledy||{},Pn=xt.map(($,dt)=>{if(!Pt[$])return Ht[dt].clone();let[B,yt]=Pt[$].px[0],[Rt,zt]=Pt[$].px.at(-1);return mn(B,yt).lerp(mn(Rt,zt),.5)}),le=(y.nocleh||[]).map(($,dt)=>({...$,nazev:n(k.querySelector(`[data-nocleh="${m.id}"][data-i="${dt}"]`))})),un=le.map($=>mn(...$.px,.03)),we=Object.keys(q).map($=>{let dt=xt.indexOf($);if(dt<0)return null;let B=q[$],yt=Ra(B,.028),Rt=yt.flatMap(Ne=>[Ne.x,Ne.y,Ne.z]),zt=Pi({color:x,linewidth:2.6,dashed:!0,dashSize:.22,gapSize:.16,opacity:.8},Rt);zt.renderOrder=3;let wt=Pi({color:"#1d140c",linewidth:9,opacity:.55},Rt);wt.renderOrder=4;let $t=Pi({color:x,linewidth:4.6},Rt);return $t.renderOrder=5,{si:dt,T:dt+3,W:yt,P:B,gh:zt,cs:wt,rt:$t}}).filter(Boolean);if(y.paprsky){let $=[];xt.forEach((dt,B)=>{let yt=y.paprsky[dt];if(!yt||yt.length<2)return;let Rt=Ao(yt,2,20/ot.res_m),zt=0;for(let je=0;je<Rt.length;je++)$.some(pi=>Rr(Rt[je],pi)[1]<1.2)&&(zt=je);zt=Math.min(zt,Rt.length-2),$.push(Rt);let wt=Ra(Rt,.028),$t=wt.flatMap(je=>[je.x,je.y,je.z]),Ne=Pi({color:x,linewidth:2.6,dashed:!0,dashSize:.22,gapSize:.16,opacity:.8},wt.slice(zt).flatMap(je=>[je.x,je.y,je.z]));Ne.renderOrder=3;let Je=Pi({color:"#1d140c",linewidth:9,opacity:.55},$t);Je.renderOrder=4;let He=Pi({color:x,linewidth:4.6},$t);He.renderOrder=5,we.push({si:B,T:B+3,W:wt,P:Rt,gh:Ne,cs:Je,rt:He,ray:!0})})}let Ue=(M?[D]:[]).concat(we.map($=>$.P)),On=($,dt)=>{let B=null,yt=dt;for(let Rt of Ue){let[zt,wt]=Rr($,Rt);wt<yt&&(yt=wt,B=zt)}return B},In=xt.map(($,dt)=>{let B=null;if(!M)return Ht[dt];if(Pt[$]){let Rt=Pt[$].px[0];B=On(Rt,4)||[Rt[0],Rt[1]]}else q[$]||(B=On(y.stops[$],1e9));if(!B)return Ht[dt];let yt=mn(B[0],B[1],.03);return yt.distanceTo(Ht[dt])>.12?yt:Ht[dt]}),Zn=xt.map(($,dt)=>{let B=Pt[$]&&Pt[$].typ==="lanovka"?mn(...Pt[$].px.at(-1).slice(0,2),.03):Ht[dt];return In[dt].distanceTo(B)>.3?B:null}),fi=[],vn=[];{let $=new Ss({color:ct,toneMapped:!1,fog:!1,depthTest:!1,transparent:!0}),dt=new Ss({color:"#13213a",toneMapped:!1,fog:!1,depthTest:!1,transparent:!0});xt.forEach((B,yt)=>{if(!Pt[B]||Pt[B].typ!=="lanovka")return;let Rt=Pt[B].px.map(([wt,$t,Ne])=>{let Je=mn(wt,$t);return Je.y=Ne/1e3*Es+.02,Je});{let wt=null,$t=4;for(let Ne of(M||y.hvezda?[D]:[]).concat(we.map(Je=>Je.P))){let[Je,He]=Rr(Pt[B].px[0],Ne);He<$t&&($t=He,wt=Je)}wt&&(Rt[0]=mn(wt[0],wt[1]),Rt[0].y=Kd(wt[0],wt[1])/1e3*Es+.028)}let zt=[];{let wt=0;for(let $t of Pt[B].mezera||[])zt.push(Rt.slice(wt,$t+1)),wt=$t+1;zt.push(Rt.slice(wt))}zt.forEach((wt,$t)=>{let Ne=[];for(let fn=0;fn<wt.length-1;fn++){let Os=wt[fn],cr=wt[fn+1],Wr=Math.ceil(Os.distanceTo(cr)/.07);for(let Vo=0;Vo<Wr;Vo++)Ne.push(Os.clone().lerp(cr,Vo/Wr))}Ne.push(wt.at(-1));let Je=new en,He=Pi({color:x,linewidth:3,dashed:!0,dashSize:.045,gapSize:.04,depthTest:!1},Ne.flatMap(fn=>[fn.x,fn.y,fn.z]));He.renderOrder=4.5,He.geometry.instanceCount=0;let je=new Vc(vt,$,wt.length);wt.forEach((fn,Os)=>je.setMatrixAt(Os,Je.makeTranslation(fn.x,fn.y,fn.z))),je.visible=!1,je.renderOrder=6,tn.add(je);let pi=_d(Ne),cs=[0,1].map(()=>{let fn=new Ws,Os=new _n(qt,$),cr=new _n(Wt,dt),Wr=new _n(Ae,$);return Os.position.y=cr.position.y=-.075,cr.position.y+=.008,Wr.position.y=-.0275,[Os,cr,Wr].forEach((Vo,Hg)=>{Vo.renderOrder=7+Hg}),fn.add(Os,cr,Wr),fn.visible=!1,tn.add(fn),fn});fi.push({si:yt,T:yt+3,path:Ne,cum:pi,len:pi.at(-1),line:He,sts:je,cabins:cs,dil:$t,dilu:zt.length})})})}for(let[$,dt]of Object.entries(y.aktivity||{})){let B=xt.indexOf($);if(B<0)continue;let yt=Ra(Ao(dt.px,3,15/ot.res_m),.022),Rt=_d(yt),zt=Xm(yt.flatMap(He=>[He.x,He.y,He.z]));zt.geometry.instanceCount=0;let wt=qm(yt,Rt),$t=dt.typ==="skialp"?3:2,Ne={skialp:20,pesky:26,bezky:15}[dt.typ]||9,Je=Array.from({length:$t},()=>{let He=new kc(new oa({map:ln[dt.typ],depthTest:!1,sizeAttenuation:!1,transparent:!0,toneMapped:!1,fog:!1}));return He.visible=!1,He.renderOrder=9,tn.add(He),He});vn.push({si:B,T:B+3,mezi:!!(Pt[$]&&Pt[$].mezera),typ:dt.typ,path:yt,cum:Rt,len:Rt.at(-1),line:zt,dots:wt,sprites:Je,period:Ne})}xt.forEach(($,dt)=>{let B=fi.filter(wt=>wt.si===dt);if(B.length<2)return;let yt=[B[0],...vn.filter(wt=>wt.si===dt&&wt.mezi),...B.slice(1)],Rt=yt.reduce((wt,$t)=>wt+$t.len,0),zt=0;for(let wt of yt)wt.cas=[zt/Rt,(zt+wt.len)/Rt],zt+=wt.len});let et=[...new Set([Lt,mt,_t,...we.flatMap($=>[$.rt,$.cs,$.gh]),...fi.flatMap($=>[$.line,$.sts,...$.cabins.flatMap(dt=>dt.children)]),...vn.flatMap($=>$.sprites)].map($=>$.material).concat(vn.flatMap($=>[...$.line.mats,$.dots.mat])))],Ct=xt.map(($,dt)=>{let B=dt===0?.3:0,yt=fi.some(Je=>Je.si===dt)||vn.some(Je=>Je.si===dt),Rt=we.some(Je=>Je.si===dt&&!Je.ray),zt=we.some(Je=>Je.si===dt),wt=yt?.72:.97,$t=M?Rt?B+(wt-B)*.55:wt:Math.max(B,.38),Ne=yt?M||zt?.72:$t:.97;return{f0:B,E:Ne,r0:$t,j:M&&Rt?$t:Ne}});return{id:m.id,ce:m,SC:y,CARA:M,RP:D,RW:U,route:Lt,casing:mt,ghost:_t,STOPS:xt,PR:Pt,stopWorld:Ht,mkWorld:In,goalWorld:Zn,stopIdx:Be,VIEW:Ye,stopTarget:Pn,NOCLEH:le,bedWorld:un,SPUR:we,CAB:fi,AKT:vn,RMATS:et,OKNA:Ct,N:2+xt.length}}function Ll(m){for(let y of[m.route,m.casing,m.ghost,...m.SPUR.flatMap(M=>[M.rt,M.cs,M.gh]),...m.CAB.flatMap(M=>[M.line,M.sts,...M.cabins]),...m.AKT.flatMap(M=>[M.line,...M.sprites])])y.visible=!1;m.AKT.forEach(y=>y.dots.reveal(0))}yield;let ss=[];for(let m of it)ss.push(Zm(m)),yield;let rs,$m,Is,Nr,Jm,Dl,Ca,Pa,Ul,jm,Qm,$d,Jd,Nl,tg,jd,Qd,Ol,Fl,tf,Fo,ef,nf;function Bl(m){rs=m,{SC:$m,N:Is,CARA:Nr,RP:Jm,RW:Dl,route:Ca,casing:Pa,ghost:Ul,STOPS:jm,stopWorld:Qm,mkWorld:$d,goalWorld:Jd,stopIdx:Nl,NOCLEH:tg,bedWorld:jd,SPUR:Qd,CAB:Ol,AKT:Fl,RMATS:tf,OKNA:Fo,MK:ef,BEDS:nf}=m,m.KV&&(yn=m.KV,Zi=m.SEG)}let eg=m=>({road:[m.route,3.4],cas:[m.cas,6,m.casA],ahead:[m.route,2.4,.8,.22,.16],cab:["#ffffff",3,1,.05,.035],cabM:"#ffffff",akt:"#6ccbff"}),kl=.8,zl=.55,Ia=(m,[y,M,D,U,q])=>{m.color.set(y),m.linewidth=M,D!==void 0&&(m.opacity=D);let rt=U!==void 0;m.dashed!==rt&&(m.dashed=rt,m.needsUpdate=!0),rt&&(m.dashSize=U,m.gapSize=q)};function ng(m){let y=eg(m);for(let M of ss){for(let[D,U,q]of[[M.route,M.casing,M.ghost],...M.SPUR.map(rt=>[rt.rt,rt.cs,rt.gh])])Ia(D.material,y.road),Ia(U.material,y.cas),Ia(q.material,y.ahead);M.CAB.forEach(D=>{Ia(D.line.material,y.cab),D.sts.material.color.set(y.cabM),D.cabins.forEach(U=>U.children.forEach((q,rt)=>{rt!==1&&q.material.color.set(y.cabM)}))}),M.AKT.forEach(D=>D.dots.mat.uniforms.uColor.value.set(y.akt))}kl=y.ahead[2],zl=y.cas[2],re=!0}function ig(m,y=tf){for(let M of y){let D=M.uniforms&&M.uniforms.uOp,U=D?D.value:M.opacity,q=M.userData,rt=q.fw!==void 0&&U===q.fw?q.fb:U,_t=rt*m;q.fb=rt,q.fw=_t,D?D.value=_t:M.opacity=_t}}let Si={ro:null,t0:0,base:null},sf=m=>m.uniforms&&m.uniforms.uOp?m.uniforms.uOp.value:m.opacity,rf=(m,y)=>{m.uniforms&&m.uniforms.uOp?m.uniforms.uOp.value=y:m.opacity=y};function sg(m,y){Si.ro&&Vl(!0),Si.ro=m,Si.t0=y,Si.base=m.RMATS.map(M=>{let D=M.userData;return D.fw!==void 0&&sf(M)===D.fw?D.fb:sf(M)})}function Vl(m){let y=Si.ro;y&&(y.RMATS.forEach((M,D)=>{rf(M,Si.base[D]),M.userData.fw=void 0}),m&&Ll(y),Si.ro=null)}function rg(m){if(!Si.ro)return!1;let y=pe((m-Si.t0)/380);return Si.ro.RMATS.forEach((M,D)=>rf(M,Si.base[D]*(1-y))),y>=1&&Vl(!0),!0}let of=m=>Sd(Cn.d3,Cn["d"+p.n],xe(.15,.85,m)),Or=null,af=!1,cf=-1,Bo=null,Hl=0,La=!1;function og(m){Aa.color.copy(m.sky),Aa.groundColor.copy(m.gnd),Aa.intensity=m.hi,di.color.copy(m.sc),di.intensity=m.si,tn.fog.color.copy(m.fog);for(let y of Cl){let M=y.userData.u;M.uSnow.value.copy(m.pal[0]),M.uForest.value.copy(m.pal[1]),M.uRock.value.copy(m.pal[2]),M.uValley.value.copy(m.pal[3]),M.uOutside.value.copy(m.out),M.uDimK.value=m.dk,M.uFk.value=m.fk,M.uLine.value.copy(m.line)}for(let y of ss)y.route.material.color.copy(m.route),y.ghost.material.color.copy(m.route),y.casing.material.color.copy(m.cas),y.casing.material.opacity=m.casA,y.SPUR.forEach(M=>{M.rt.material.color.copy(m.route),M.gh.material.color.copy(m.route),M.cs.material.color.copy(m.cas),M.cs.material.opacity=m.casA}),y.CAB.forEach(M=>M.line.material.color.copy(m.route));ng(m),be.style.background=`linear-gradient(#${m.bg[0].getHexString()},#${m.bg[1].getHexString()} 48%,#${m.bg[2].getHexString()})`}ss.forEach(m=>{let y=m.ce.zastavky;m.MK=m.STOPS.map((M,D)=>{let U=Pe("div",{class:We("mk")+" next","data-ccs-misto":M},y[D].cislo),q=Pe("div",{class:We("ml")},Pe("b",{},y[D].nazev),y[D].co?Pe("i",{},y[D].co):null),rt=m.goalWorld[D]?Pe("div",{class:We("mg"),title:_,html:ua("pin",15,x,2.2)}):null;rt&&(rt.style.opacity=0,Ve(rt));let _t=Pe("div",{class:We("mll")});return U.style.opacity=q.style.opacity=_t.style.opacity=0,Ve(_t,U,q),{a:U,b:q,g:rt,l:_t}}),m.BEDS=m.NOCLEH.map(M=>{let D=Pe("div",{class:We("bed")+(m.SC.hvezda?" base":""),html:`<span>${ua("bed",m.SC.hvezda?20:15,x,2)}</span>`},Pe("em",{},Pe("i",{},E),M.nazev?Pe("b",{},M.nazev):null)),U=Pe("div",{class:We("bdp")});return D.style.opacity=U.style.opacity=0,Ve(U,D),{el:D,pin:U}}),Ll(m)});let Gl=ss.map(m=>{let y=p.karta.querySelector(`a.ccs-dlazdice[data-cesta="${m.id}"]`);if(!y)return null;let M=Pe("a",{class:We("bod"),href:y.getAttribute("href"),tabindex:"-1","aria-hidden":"true",draggable:"false"},Pe("span",{class:We("bod-i")}),Pe("span",{class:We("bod-t")},Pe("i",{},n(y.querySelector(".ccs-dl-k"))),Pe("b",{},n(y.querySelector(".ccs-dl-nm"))))),D=y.querySelector(".ccs-dl-ic svg");D&&M.firstChild.append(D.cloneNode(!0));let U=Pe("div",{class:We("mll")}),q=Pe("div",{class:We("bdp")});return M.style.opacity=U.style.opacity=q.style.opacity=0,Ve(U,q,M),{el:M,l:U,pin:q,w:m.CARA?m.mkWorld[0]:m.SC.hvezda?mn(...m.SC.hvezda,.03):null}}).filter(Boolean),Wl=P.mesta.map((m,y)=>{let M=Pe("div",{class:We("ct")+(m.smer?" big":""),html:"<i></i>"},De(y));return M.style.opacity=0,Ve(M),{m,el:M,vo:ii(...m.ov,.2),vt:m.tile?mn(...m.tile,.02):null}}),Da=P.mesta.map((m,y)=>[m,y]).filter(([m])=>m.smer).map(([m,y])=>{let M=Pe("div",{class:We("dir"),html:ua("arr",12,"currentColor",2)},De(y));return M.style.opacity=0,Ve(M),{el:M,svg:M.querySelector("svg"),v:ii(...m.ov,0),w:0,h:0}}),Fr=Zd.find(m=>m.stitek),Vn=Fr?{el:Pe("div",{class:We("shd")},Fr.stitek),v:Fr.W.reduce((m,y)=>{let M=Ci-y.z*1e3;return Math.abs(M-Fr.src.stitek_y)<Math.abs(m[1]-Fr.src.stitek_y)?[y,M]:m},[Fr.W[0],0])[0]}:null;Vn&&(Vn.el.style.opacity=0,Ve(Vn.el));let Ls=f.regiony.map(m=>{let y=i.querySelector(`.ccs-reg[data-region="${m.id}"] .ccs-reg-nm`),M=Pe("div",{class:We("rp"),"data-ccs-region":m.id},Pe("span",{class:"ccs-n"},n(y&&y.querySelector(".ccs-n"))),Pe("span",{class:"ccs-rp-nm"},cm(y))),D=Pe("div",{class:We("rd")}),U=Pe("div",{class:We("mll")});return M.style.opacity=D.style.opacity=U.style.opacity=0,Ve(D,U,M),{id:m.id,el:M,dot:D,l:U,v:ii(...m.px,.6),rad:m.r||50}});yield;let Ua=()=>$e.aspect<.8?44:32;function Yi(m){let y=m.h*Ai,M=m.p*Ai,D=new V(Math.sin(y)*Math.cos(M),-Math.sin(M),-Math.cos(y)*Math.cos(M));$e.fov=2*Math.atan(2*Math.tan(Ua()*Ai/2))/Ai,$e.position.copy(m.t).addScaledVector(D,-m.d),$e.lookAt(m.t),$e.updateMatrixWorld(),$e.near=Math.max(.02,m.d*.004),$e.far=m.d*7+50,$e.setViewOffset(ut*2,ht*2,ut-m.ax*ut,ht-m.ay*ht,ut,ht),$e.updateProjectionMatrix()}let Xl=()=>de(ut),ql=Xl,Na=(m=Xl())=>K?[Ot,me,ut-Ot,ht-Ot]:[Ot+m+36,me,ut-Ot+4,ht-28];function Ki(m,y,M,D,U){let q=new V;U?q.copy(U):(m.forEach(Jt=>q.add(Jt)),q.multiplyScalar(1/m.length));let rt=(D[0]+D[2])/2/ut,_t=(D[1]+D[3])/2/ht,mt=.3,Lt=3e3;for(let Jt=0;Jt<26;Jt++){let xt=Math.sqrt(mt*Lt);Yi({t:q,h:y,p:M,d:xt,ax:rt,ay:_t});let Pt=!0;for(let Ht of m){Re.copy(Ht).project($e);let Se=(Re.x+1)/2*ut,Be=(1-Re.y)/2*ht;if(Re.z>1||Se<D[0]||Se>D[2]||Be<D[1]||Be>D[3]){Pt=!1;break}}Pt?Lt=xt:mt=xt}return{t:q,h:y,p:M,d:Lt,ax:rt,ay:_t}}let ag=P.hranice.map(([m,y])=>mn(m,y)),cg=P.mesta.filter((m,y)=>(P.ramec||[]).includes(y)).map(m=>ii(...m.ov)),Br=f.regiony.map(m=>ii(...m.px)).concat(P.mesta.filter(m=>m.kde==="ov").map(m=>ii(...m.ov))),kr=(m,y)=>m.CAB.filter(M=>M.si===y).flatMap(M=>[M.path[0],M.path.at(-1)]).concat(m.AKT.filter(M=>M.si===y).flatMap(M=>[M.path[0],M.path.at(-1)])),zr=(m,y)=>m.SPUR.filter(M=>M.si===y).flatMap(M=>M.W.filter((D,U)=>U%6===0)),lg=m=>m.RW.filter((y,M)=>M%8===0).concat(m.bedWorld,m.stopWorld,m.STOPS.flatMap((y,M)=>kr(m,M).concat(zr(m,M)))),yn=[],Zi=[],Ds=null,Yl=!1;function ug(){let m=o.getBoundingClientRect(),y=It.getBoundingClientRect();return[m.left-y.left,me,m.right-y.left,me+o.offsetHeight]}function Kl(m,y){Yi(m);let M=0,D=-1e9;for(let U of Ls){Re.copy(U.v).project($e);let q=(Re.x+1)/2*ut,rt=(1-Re.y)/2*ht;if(Re.z>1||q<Ot+16||q+170>ut-Ot||rt<me+30)return null;q+170>y[0]-16&&(M=Math.max(M,y[3]+44-rt)),D=Math.max(D,rt)}return M>ht-72-D?null:{...m,ay:m.ay+M/ht}}function hg(){if(K){let mt=Ls.map(Se=>Se.v),Lt=Math.max(...mt.map(Se=>Se.x)),Jt=mt.concat(Br.filter(Se=>Se.x<=Lt+30)),xt=new V;Jt.forEach(Se=>xt.add(Se)),xt.multiplyScalar(1/Jt.length),xt.y=1;let Pt=ut*.15,Ht=ht*.16;return{v:Ki(Jt,0,64,[Ot+Pt,me+Ht,ut-Ot-Pt,ht-Ot-Ht],xt),box:null,kryt:!1}}let m=ug(),y=ii(g.w/2,g.h/2);if(y.y=1,$e.aspect>=.8){let mt=ii(0,0),Lt=ii(g.w-1,0),Jt=Ye=>(Re.copy(Ye).project($e),(Re.x+1)/2*ut),xt=matchMedia("(min-width: 1921px) and (min-aspect-ratio: 181/100)").matches?Math.max(96,Ot-40)*.5:0,Pt={t:y,h:0,p:64,d:1,ax:xt?.5:.475,ay:.5},Ht=.3,Se=3e3;for(let Ye=0;Ye<26;Ye++)Pt.d=Math.sqrt(Ht*Se),Yi(Pt),Jt(mt)<=xt&&Jt(Lt)>=ut-Math.max(xt,ut*.025)?Ht=Pt.d:Se=Pt.d;Pt.d=Ht;let Be=Kl(Pt,m);if(Be)return{v:Be,box:m,kryt:!0}}let M=ut*.03,D=ht*.08,U=new V;Br.forEach(mt=>U.add(mt)),U.multiplyScalar(1/Br.length),U.y=1;{let mt=Kl(Ki(Br,0,64,[Ot+M,me+D,ut-Ot-M,ht-28-D],U),m);if(mt)return{v:mt,box:m,kryt:!1}}{let mt=Ls.map(Ht=>Ht.v),Lt=Math.max(...mt.map(Ht=>Ht.x)),Jt=mt.concat(Br.filter(Ht=>Ht.x<=Lt+30)),xt=new V;Jt.forEach(Ht=>xt.add(Ht)),xt.multiplyScalar(1/Jt.length),xt.y=1;let Pt=Kl(Ki(Jt,0,64,[Ot+M,me+ht*.14,m[0]-36-160,ht-28-ht*.1],xt),m);if(Pt)return{v:Pt,box:m,kryt:!1}}let q=[Ot,me,m[0]-36,ht-28],rt=(q[2]-q[0])*.06,_t=(q[3]-q[1])*.1;return{v:Ki(Br,0,64,[q[0]+rt,q[1]+_t,q[2]-rt,q[3]-_t],U),box:m,kryt:!1}}function dg(){let m=Na();{let y=hg();yn[0]=y.v,Ds=y.box,Yl=y.kryt,Ps.userData.u.uEdge.value.set(Yl?.05:.16,Yl?.1:.16)}{let y=Na(ql()),M=ag.concat(cg),D=[y[0],me-4,y[2],y[3]],U=Ki(M,0,52,D);for(let q=0;q<5;q++){Yi(U);let rt=1e9,_t=-1e9,mt=1e9,Lt=-1e9;for(let Ht of M){Re.copy(Ht).project($e);let Se=(Re.x+1)/2*ut,Be=(1-Re.y)/2*ht;rt=Math.min(rt,Se),_t=Math.max(_t,Se),mt=Math.min(mt,Be),Lt=Math.max(Lt,Be)}let Jt=2*U.d*Math.tan(Ua()*Ai/2)/ht,xt=(rt+_t-(D[0]+D[2]))/2,Pt=(mt+Lt-(D[1]+D[3]))/2;U=Ki(M,0,52,D,U.t.clone().add(new V(xt*Jt*.8,0,Pt*Jt*.8/Math.sin(52*Ai))))}yn[1]=U}for(let y of ss){let M=y.KV=[yn[0],yn[1]],D=y.SEG=[];{let U=(m[2]-m[0])*.08,q=(m[3]-m[1])*.1;M[2]=Ki(lg(y),y.SC.smer??193,50,[m[0]+U,m[1]+q,m[2]-U*1.4,m[3]-q]),y.SC.oddalit&&(M[2].d*=y.SC.oddalit)}if(y.STOPS.forEach((U,q)=>{let[rt,_t,mt]=y.VIEW[U]||Ym;M[3+q]={t:y.stopTarget[q].clone(),h:rt,p:_t,d:mt*(y.CARA?1:1.15),ax:(m[0]+m[2])/2/ut,ay:(m[1]+m[3])/2/ht}}),y.CARA)for(let U=3;U<y.N;U++){let q=y.stopIdx[U-3],rt=y.stopIdx[U-2],_t=M[U],mt=M[U+1],Lt=y.RW.slice(q,rt+1).filter((xt,Pt)=>Pt%4===0).concat([_t.t,mt.t],kr(y,U-3),kr(y,U-2),zr(y,U-3),zr(y,U-2)),Jt=Ki(Lt,wr(_t.h,mt.h,.5),(_t.p+mt.p)/2+3,m);Jt.d=Math.min(Math.max(Jt.d*1.05,_t.d,mt.d),Math.max(_t.d,mt.d)*1.35),D[U]=Jt}else for(let U=3;U<y.N;U++){let q=M[U],rt=M[U+1],_t=[q.t,rt.t,...y.bedWorld,...zr(y,U-3),...zr(y,U-2),...kr(y,U-3),...kr(y,U-2)],mt=Ki(_t,wr(q.h,rt.h,.5),(q.p+rt.p)/2+3,m);mt.d=Math.min(Math.max(mt.d*1.12,q.d,rt.d),Math.max(q.d,rt.d)*2.2),D[U]=mt}{let U=M[2],q=M[3],rt=(y.CARA?y.RW.slice(0,y.stopIdx[0]+1).filter((mt,Lt)=>Lt%4===0):y.bedWorld.slice()).concat([q.t],zr(y,0),kr(y,0)),_t=Ki(rt,wr(U.h,q.h,.6),Mn(U.p,q.p,.6),m);_t.d=pe(_t.d*1.15,Math.min(U.d,q.d),Math.max(U.d,q.d)),_t.pres=!0,D[2]=_t}}yn=rs.KV,Zi=rs.SEG}function lf(m,y){let M=Ls.find(mt=>mt.id===m),D=Ls.find(mt=>mt.id===y);if(!M||!D)return null;let U=M.v.distanceTo(D.v),q=2*Math.atan(Math.tan(Ua()*Ai/2)*$e.aspect),rt=Ua()*Ai,_t=M.v.clone().lerp(D.v,.5);return _t.y=1,{t:_t,h:0,p:64,d:Math.min(yn[0].d,Math.max(70,(U/2+26)/Math.tan(q/2)*1.25,(U/2+26)/Math.tan(rt/2)*1.1)),ax:.5,ay:yn[0].ay}}let ar=null;function fg(m){let y=ar||yn[0],M=yn[1],D=xe(0,.45,m),U=xe(.3,1,m);return{t:y.t.clone().lerp(M.t,D),h:wr(y.h,M.h,U),p:Mn(y.p,M.p,U),d:y.d*Math.pow(M.d/y.d,U),ax:Mn(y.ax,M.ax,D),ay:Mn(y.ay,M.ay,D)}}let Us=(m,y,M,D)=>{let U=2*y-(m+M)/2;return(1-D)*(1-D)*m+2*D*(1-D)*U+D*D*M},Oa=(m,y)=>((y-m)%360+540)%360-180;function pg(m,y,M,D){let U=m.h+Oa(m.h,y.h),q=U+Oa(y.h,M.h);return{t:new V(Us(m.t.x,y.t.x,M.t.x,D),Us(m.t.y,y.t.y,M.t.y,D),Us(m.t.z,y.t.z,M.t.z,D)),h:Us(m.h,U,q,D),p:Us(m.p,y.p,M.p,D),d:Math.exp(Us(Math.log(m.d),Math.log(y.d),Math.log(M.d),D)),ax:Us(m.ax,y.ax,M.ax,D),ay:Us(m.ay,y.ay,M.ay,D)}}function uf(m){if(m<=1)return fg(m);let y=Math.min(Math.floor(m),Is-1),M=m-y,D=yn[y],U=yn[y+1];if(Zi[y]&&Zi[y].pres)return pg(D,Zi[y],U,M);let q={t:D.t.clone().lerp(U.t,M),h:wr(D.h,U.h,M),p:Mn(D.p,U.p,M),d:D.d*Math.pow(U.d/D.d,M),ax:Mn(D.ax,U.ax,M),ay:Mn(D.ay,U.ay,M)},rt=Math.sin(Math.PI*M);if(Zi[y]){let _t=Zi[y],mt=D.t.clone().lerp(U.t,.5),Lt=U.t.clone().sub(D.t).setY(0),Jt=Lt.lengthSq()||1,xt=_t.t.clone().sub(mt);xt.addScaledVector(Lt,-xt.clone().setY(0).dot(Lt)/Jt),q.t.addScaledVector(xt,rt),q.d*=Math.pow(Math.max(1,_t.d/Math.max(D.d,U.d)),rt),q.p+=3*rt}else q.d*=1+.12*rt;return q}let Nn={on:!1,t0:0,dur:1.35,v:null},Kn=null,hf=(m,y)=>pe((m.t.distanceTo(y.t)/Math.max(m.d,y.d)-.3)*.3,0,.32);function Zl(m,y,M,D=hf(m,y),U=null){let q=Math.log(y.d/m.d),rt=1+pe(Math.abs(q)/1.4),_t=q<0?1-Math.pow(1-M,rt):Math.pow(M,rt),mt={t:m.t.clone().lerp(y.t,_t),h:wr(m.h,y.h,M),p:Mn(m.p,y.p,M),d:m.d*Math.pow(y.d/m.d,M)*(1+D*Math.sin(Math.PI*M)),ax:Mn(m.ax,y.ax,M),ay:Mn(m.ay,y.ay,M)};return U&&mt.t.addScaledVector(U,Math.sin(Math.PI*M)),mt}let $l=(m,y=1.35)=>{m&&Object.assign(Nn,{on:!0,t0:os,dur:y,v:{...m,t:m.t.clone()}})},df=ss.flatMap(m=>[{ro:m,T:2},...m.STOPS.map((y,M)=>({ro:m,T:3+M}))]),ff=m=>m<2?{T:Math.max(0,m)}:df[Math.min(m,df.length+1)-2],Me={u:0,from:0,to:0,t0:0,dur:1,tw:!1},os=0,si={on:!1,t0:0,n:0,p:0,d:0};function mg(m,y){Math.abs(m-Me.to)<1e-4||(Math.abs(m-Me.u)>.12||Me.tw?(Me.from=Me.u,Me.to=m,Me.t0=y,Me.dur=(ar&&m>Me.u?1.5:m>Me.u?1.1+1.5*Math.abs(m-Me.u):.9+1.1*Math.abs(m-Me.u))*1,Me.tw=!0):Me.to=m)}function gg(m,y){if(Me.tw){let M=pe((m-Me.t0)/(Me.dur*1e3));Me.u=Mn(Me.from,Me.to,Js(M)),M>=1&&(Me.tw=!1)}else Me.u+=(Me.to-Me.u)*(1-Math.exp(-y*6))}let Vr={t0:0},Jl={on:!1},An={k:0,tg:0,k0:0,t0:0},Fa=1;function xg(m,y){if(!m||m===rs)return;let M=rs;M.MK.forEach(D=>{D.a.style.opacity=D.b.style.opacity=D.l.style.opacity=0,D.b._on=!1,D.g&&(D.g.style.opacity=0)}),M.BEDS.forEach(D=>{D.el.style.opacity=D.pin.style.opacity=0,D.el._on=!1}),Si.ro===m&&Vl(!1),sg(M,y),Bl(m),Vr.t0=y,Fa=0,re=!0}let sn={on:!1,t0:0,D:1,v0:null,w0:null,T0:1,T1:1,A:0,bok:null},Ii=0,ri=0,pf=null,mf=1/60,gf=m=>xe(0,1,m),yg=m=>m*(1-m)*(1-m);function vg(m,y){let M=m.t.distanceTo(y.t)/Math.min(m.d,y.d),D=Math.abs(Math.log(y.d/m.d)),U=Math.abs(Oa(m.h,y.h))/90;return pe(.7+.22*M+.3*D+.3*U,.75,1.6)}function _g(m,y,M,D){let U=Math.min(m,y);return Math.abs(y-m)===1&&Number.isInteger(U)&&Zi[U]?pe(Zi[U].d/Math.sqrt(M.d*D.d)-1,0,.45):hf(M,D)}function Mg(m,y,M,D){let U=Math.min(m,y),q=Math.abs(y-m)===1&&Number.isInteger(U)&&Zi[U];if(!q)return null;let rt=D.t.clone().sub(M.t).setY(0),_t=rt.lengthSq(),mt=q.t.clone().sub(M.t.clone().lerp(D.t,.5)).setY(0);return _t>1e-9&&mt.addScaledVector(rt,-mt.dot(rt)/_t),mt.lengthSq()>1e-6?mt.multiplyScalar(.8):null}function Sg(m,y,M){return!m||!y||!(M>0)?null:{t:y.t.clone().sub(m.t).multiplyScalar(1/M),h:Oa(m.h,y.h)/M,p:(y.p-m.p)/M,ld:Math.log(y.d/m.d)/M,ax:(y.ax-m.ax)/M,ay:(y.ay-m.ay)/M}}function jl(m,y,M=Ii){let D=Kn||yn[y],U=yn[y],q=sn.on||Nn.on;Object.assign(sn,{on:!0,t0:m,v0:{...D,t:D.t.clone()},w0:q?Sg(pf,Kn,mf):null,T0:M,T1:y,A:_g(M,y,D,U),bok:Mg(M,y,D,U)}),sn.D=vg(D,U)*1,An.tg||(Nn.on=!1),re=!0}function bg(m){let y=pe((m-sn.t0)/(sn.D*1e3)),M=Zl(sn.v0,yn[sn.T1],gf(y),sn.A,sn.bok),D=sn.w0;if(D){let U=yg(y)*sn.D;M.t.addScaledVector(D.t,U),M.h+=D.h*U,M.p+=D.p*U,M.d*=Math.exp(D.ld*U),M.ax+=D.ax*U,M.ay+=D.ay*U}return M}function xf(m,y){if((y!==sn.T1||!sn.on&&Math.abs(Ii-y)>1e-6)&&jl(m,y),!sn.on){Ii=y;return}let M=pe((m-sn.t0)/(sn.D*1e3));Ii=Mn(sn.T0,sn.T1,gf(M)),M>=1&&(sn.on=!1,Ii=sn.T1)}let yf=m=>{Ii=m,sn.on=!1,sn.T1=m},ko={t:new V(1e9,0,0),b:0},Li={n:0,acc:0,fps:0},as={n:0,acc:0,rate:60},Ba=0;function Ql(m,y,M=0,D=0){Re.copy(y).project($e);let U=Re.z<1&&Re.z>-1,q=(Re.x+1)/2*ut+M,rt=(1-Re.y)/2*ht+D;return m.style.transform=`translate3d(${q.toFixed(1)}px,${rt.toFixed(1)}px,0)`,U&&q>-80&&q<ut+80&&rt>-40&&rt<ht+40}let Hr=new V,ka=new V,tu=new V,Eg=new V(0,1,0),eu=new V;function wg(m,y){if(as.acc+=y,as.n++,as.acc>1&&(as.rate=as.n/as.acc,as.n=0,as.acc=0),os+=st(),si.on){let B=si.p?m-si.p:1e9;si.p=m,si.n=Ba>0&&(B<45||si.d&&B<si.d*1.25)?si.n+1:0,si.d=B,si.n>=3&&!R.classList.contains("ccs-on")&&m-W>220||m-si.t0>1200?si.on=!1:(Nn.on&&(Nn.t0=os),Hl=m),re=!0}let M=p.idx>0||qi>=1?1:0,D=Math.max(1,qi),U=Vr.t0?pe((m-Vr.t0)/450):1;Vr.t0&&U>=1&&(Vr.t0=0),(U<1||Si.ro)&&(re=!0);let q=0;if(ae.on){let B=ae.ceka?0:ae.dur>0?pe(ae.el/(ae.dur*1e3)):1;ae.k=q=Js(B),B>=1&&!ae.snap&&(ae.snap=1),re=!0}else if(ae.zpet){let B=pe((m-ae.zpet)/600);q=ae.k0*(1-Js(B)),B>=1&&(ae.zpet=0),re=!0}let rt=xe(.35,.9,q);if(Jl.on){let B=za?Me.u:Nn.on?pe((os-Nn.t0)/(Nn.dur*1e3)):1,yt=1-xe(.02,.3,B);yt<=0&&(Jl.on=!1),rt=Math.max(rt,yt),re=!0}{let B=yi&&Me.u>.999&&!ae.on?1:0;if(B!==An.tg&&(An.tg=B,An.k0=An.k,An.t0=m,$l(Kn,B?1.6:1.2),re=!0),An.k!==B){let yt=(B?1200:450)*Math.abs(B-An.k0);An.k=yt<=0?B:Mn(An.k0,B,pe((m-An.t0)/yt)),re=!0}}let _t=xe(0,.55,An.k),mt=xe(.6,1,An.k),Lt=Js(U)*(1-q)*(1-_t)*(1-rt),Jt=M<1&&Me.u>.999&&(Ii>1.002||sn.on&&sn.T1>1);!Jt&&!si.on&&mg(M,os);let xt=Me.u;gg(os,y),ar&&Me.u>.985&&(ar=null);let Pt=ri,Ht;{let B=ff(D);B.ro&&B.ro!==rs&&Me.u>.999&&(xg(B.ro,m),Ii=ri=B.T,jl(m,B.T,B.T)),Ht=B.ro&&B.ro!==rs?sn.T1:pe(B.T,1,Is),Cr&&(Cr=!1,Me.u>.999&&!Jt&&(!B.ro||B.ro===rs)&&Math.abs(Ht-Ii)>1.05&&(Ii=ri=Ht,jl(m,Ht,Ht),Vr.t0=m,Fa=0,re=!0))}Jt?(xf(m,1),ri=Math.max(1,Ii)):Me.u<.999?(yf(1),ri=Me.u):(xf(m,Ht),ri=Math.max(1,Ii)),La&&Me.u>=.999&&(La=!1);let Se=La?1:pe(ri),Be=Math.abs(Se-cf)>1e-4||!!Bo,Ye=Pt!==ri||xt!==Me.u,Pn=Ol.some(B=>B.p>=1&&Math.abs(ri-B.T)<.9)||Fl.some(B=>B.p>=1&&Math.abs(ri-B.T)<.9);if(!(Ye||Be||Pn||re)){Li.n=0,Li.acc=0;return}if(re=!1,Be||!af){let B=of(Se);if(Bo){let yt=Js(pe((m-Hl)/1200));Or=Sd(Bo,B,yt),yt>=1&&(Bo=null)}else Or=B;og(Or),af=!0,cf=Se}rg(m);let le=An.tg?yn[1]:sn.on?bg(m):uf(pe(ri,0,Is));if(sn.on&&(re=!0),Nn.on){let B=pe((os-Nn.t0)/(Nn.dur*1e3));B>=1?Nn.on=!1:(le=Zl(Nn.v,le,Js(B)),re=!0)}ae.on&&(le=Zl(ae.v0,ae.v1,q)),pf=Kn,mf=y,Kn=le,Yi(le);let un=xe(60,220,le.d);Cl.forEach(B=>{B.userData.u.uTerm.value=un}),Kt.style.opacity=(un*.9).toFixed(3);let we=Math.pow(2,Math.ceil(Math.log2(le.d*1.7)*4)/4);if(ko.t.distanceTo(le.t)>we*.002||we!==ko.b||Be){let B=Or.az*Ai,yt=Or.el*Ai,Rt=Math.max(we*3,60),zt=2*we/di.shadow.mapSize.x;Hr.set(Math.sin(B)*Math.cos(yt),Math.sin(yt),-Math.cos(B)*Math.cos(yt)).normalize(),ka.crossVectors(Eg,Hr).normalize(),tu.crossVectors(Hr,ka),eu.copy(ka).multiplyScalar(Math.round(le.t.dot(ka)/zt)*zt).addScaledVector(tu,Math.round(le.t.dot(tu)/zt)*zt).addScaledVector(Hr,le.t.dot(Hr)),di.target.position.copy(eu),di.position.copy(eu).addScaledVector(Hr,Rt),Object.assign(di.shadow.camera,{left:-we,right:we,top:we,bottom:-we,near:1,far:Rt*2.5}),di.shadow.camera.updateProjectionMatrix(),di.shadow.normalBias=we*.0015,j.shadowMap.needsUpdate=!0,ko.t.copy(le.t),ko.b=we}{let B=xe(60,300,le.d);tn.fog.near=le.d*(1.05+.7*B),tn.fog.far=le.d*(2.6+2*B)}let Ue=ri;{let B=Me.tw?pe((os-Me.t0)/(Me.dur*1e3)):1,yt=(Me.to>=1?Math.max(xe(.8,1,Ue),Me.tw?xe(0,.16,B):1):xe(.8,1,Ue))*(1-q)*(1-rt),Rt=yt*(1-.45*xe(1.4,2.2,Ue)*Lt),zt=Math.max(rt,1-Math.max(xe(.2,.55,Ue),yt));Fi.userData.u.uGone.value=zt,Ta.visible=zt<1,Ps.userData.u.uHole.value.copy(zt>0?Hm:Yd),Fi.userData.u.uRegLn.value=Math.max(1-xe(1.25,1.85,Ue),_t,q),Fi.userData.u.uFill.value=Ps.userData.u.uFill.value=1-yt,Fi.userData.u.uFocus.value=Math.max(1-xe(40,150,le.d),yt),Fi.userData.u.uLit.value=Rt,Ps.userData.u.uOvDim.value=yt*.85,Fi.userData.u.uKd.value=Ps.userData.u.uKd.value=xe(.1,1,An.k)*(1-q)*(1-rt);let wt=Math.max(xe(.85,1,Ue)*(1-xe(1.02,1.28,Ue)),mt)*(1-q)*(1-rt);for(let $t of Zd)$t.ln.material.opacity=.85*wt,$t.cs.material.opacity=.45*wt,$t.ln.visible=$t.cs.visible=wt>.01;if(Vn){let $t=Ql(Vn.el,Vn.v);Vn.el.style.opacity=$t?wt.toFixed(3):0}}Oo.visible=le.d>24;let On=Math.min(Math.floor(Ue),Is-1),In=Ue-On,Zn=Ue>=Is?Dl.length-1:On>=2?Mn(On===2?0:Nl[On-3],Nl[On-2],xa(In,Fo[On-2].f0,Fo[On-2].j)):0,fi=Math.max(0,Math.floor(Zn)),vn=Ue<3?xe(1.55,2,Ue)*(1-xe(2.05,2.3,Ue)):0,et=vn>.004,Ct=et?vn:1;Ca.geometry.instanceCount=Pa.geometry.instanceCount=et?Dl.length-1:fi,Ca.visible=Pa.visible=Nr&&(et||fi>0),Ca.material.opacity=Ct,Pa.material.opacity=zl*Ct,Ul.material.opacity=kl*xe(1.4,2,Ue)*(1-vn),Ul.visible=Nr&&Ue>1.4;for(let B of Qd){let yt=Fo[B.si],Rt=xa(Ue-B.T+1,yt.r0,yt.E)*(B.ray?1-xa(Ue-B.T,.02,.45):1),zt=et?B.W.length-1:Math.round((B.W.length-1)*Rt);B.rt.geometry.instanceCount=B.cs.geometry.instanceCount=zt,B.rt.visible=B.cs.visible=zt>0,B.rt.material.opacity=Ct,B.cs.material.opacity=zl*Ct,B.gh.material.opacity=kl*xe(1.4,2,Ue)*(1-vn),B.gh.visible=Ue>1.4}let $=B=>{let yt=Fo[B.si].E,Rt=B.cas||[0,1];return B.p=Math.max(xa(Ue-B.T+1,Mn(yt,.985,Rt[0]),Mn(yt,.985,Rt[1])),!Nr&&B.dots?xe(1.5,2,Ue):0)*(Nr?1:1-xa(Ue-B.T,.02,.45)),B.line.geometry.instanceCount=Math.round((B.path.length-1)*B.p),B.line.visible=B.p>0,B.dots&&B.dots.reveal(B.p),B.p>=1&&Math.abs(Ue-B.T)<.9};for(let B of Ol){let yt=$(B);B.sts.visible=B.p>0,B.cabins.forEach((Rt,zt)=>{Rt.visible=yt,yt&&Rt.position.copy(fl(B,(m/1e3/(B.len/.12)+zt*.5)%1))})}let dt=(K?22:28)*2/(ht*$e.projectionMatrix.elements[5]);for(let B of Fl){let yt=$(B);B.sprites.forEach((Rt,zt)=>{if(Rt.visible=yt,!yt)return;let wt=(m/1e3/B.period+zt/B.sprites.length)%1;Rt.position.copy(fl(B,wt)),Rt.scale.set(dt,dt,1),Rt.material.opacity=xe(0,.06,wt)*(1-xe(.94,1,wt))})}(Lt<1||Fa<1)&&(ig(Lt),Fa=Lt),Dg(le,Ue,Lt,mt);{let B=j.getPixelRatio();Il.forEach(yt=>{yt.uniforms.uDpr.value=B})}if(j.render(tn,$e),Ba++,Li.n++,Li.acc+=y,Li.acc>1&&(Li.fps=Math.round(Li.n/Li.acc),Li.n=0,Li.acc=0,Li.fps<42&&Li.fps<as.rate*.8&&Et>.8&&!Me.tw&&!Nn.on&&!sn.on&&!ae.on)){Et=Math.max(.8,Et-.15),j.setPixelRatio(Et),j.setSize(ut,ht,!1);{let B=j.getPixelRatio();Il.forEach(yt=>{yt.uniforms.uDpr.value=B})}j.render(tn,$e),re=!0}}let $i=m=>{let y=m.className+document.fonts.status;return m._k!==y&&(m._k=y,m._w=m.offsetWidth,m._h=m.offsetHeight),[m._w,m._h]},vf=(m,y)=>{m.className!==y&&(m.className=y)},Ns=(m,y,M)=>{m.style.transform=`translate3d(${y.toFixed(1)}px,${M.toFixed(1)}px,0)`},zo=m=>[y=>[m+8+y/2,0],y=>[-(m+8+y/2),0],(y,M)=>[0,-(m+6+M/2)],(y,M)=>[0,m+6+M/2],(y,M)=>[m*.7+6+y/2,-(m*.7+4+M/2)],(y,M)=>[m*.7+6+y/2,m*.7+4+M/2],(y,M)=>[-(m*.7+6+y/2),-(m*.7+4+M/2)],(y,M)=>[-(m*.7+6+y/2),m*.7+4+M/2],(y,M)=>[y/2-12,-(m+6+M/2)],(y,M)=>[y/2-12,m+6+M/2],(y,M)=>[12-y/2,-(m+6+M/2)],(y,M)=>[12-y/2,m+6+M/2]],_f=12,Tg={innsbruck:[6,10,1],achensee:[8,4,2],"alpbachtal-a-wildschonau":[0,4,5],gastein:[3,9,5],nassfeld:[0,5,9]},nu={},Ag=300;function Rg(m){if(nu[m])return nu[m];let y=Tg[m]||[],M=[],D=(U,q)=>{let rt=zo(7+[0,22,50,84][U])[q],_t=(mt,Lt)=>rt(mt,Lt);_t.ring=U,M.push(_t)};for(let U=0;U<4;U++)for(let q of y)D(U,q);for(let U=0;U<4;U++)for(let q=0;q<_f;q++)y.includes(q)||D(U,q);return nu[m]=M}let Cg=m=>zo(m).concat(zo(m+22),zo(m+50),zo(m+84)),Mf=m=>[(y,M)=>[0,-(m+9+M/2)],(y,M)=>[0,m+9+M/2],y=>[m+9+y/2,0],y=>[-(m+9+y/2),0]],Pg=m=>Mf(m).concat(Mf(m+20)),Ig=["tb","tt","tl","tr"];function Lg(){if(!o||K)return 1;let m=o.getBoundingClientRect().top-It.getBoundingClientRect().top;return 1-xe(ht*.04,ht*.22,me-m)}function Dg(m,y,M,D){let U=xe(1.3,1.9,y)*(1-xe(90,140,m.d))*M,q=y<3?xe(1.55,2,y)*(1-xe(2.25,2.85,y)):0,rt=q>.5,_t=!Nr,mt=xe(1.5,2,y)*(1-xe(90,140,m.d))*M,Lt=K?[4,4,ut-4,ht-4]:[Ot+Xl()+50,12,ut-12,ht-12],Jt=et=>(Re.copy(et).project($e),Re.z<1&&Re.z>-1?[(Re.x+1)/2*ut,(1-Re.y)/2*ht]:null),xt=(et,Ct=0)=>et&&et[0]>Lt[0]-Ct&&et[0]<Lt[2]+Ct&&et[1]>Lt[1]-Ct&&et[1]<Lt[3]+Ct,Pt=At?[At]:[],Ht=6,Se=(et,Ct=Ht)=>Pt.some($=>et[0]<$[2]+Ct&&et[2]>$[0]-Ct&&et[1]<$[3]+Ct&&et[3]>$[1]-Ct),Be=et=>Pt.reduce((Ct,$)=>Ct+Math.max(0,Math.min(et[2],$[2]+Ht)-Math.max(et[0],$[0]-Ht))*Math.max(0,Math.min(et[3],$[3]+Ht)-Math.max(et[1],$[1]-Ht)),0),Ye=(et,Ct,$,dt,B)=>{let[yt,Rt]=$i(et),zt=et._c!=null&&et._c<dt.length?[et._c,...dt.keys()]:[...dt.keys()],wt=He=>{let[je,pi]=dt[He](yt,Rt),cs=Ct[0]+je-yt/2,fn=Ct[1]+pi-Rt/2;return[cs,fn,cs+yt,fn+Rt]},$t=He=>He[0]>=Lt[0]&&He[2]<=Lt[2]&&He[1]>=Lt[1]&&He[3]<=Lt[3]+12,Ne=-1,Je=null;for(let He of zt){let je=wt(He),pi=et._on&&He===et._c;if($t(je)&&!Se(je,pi?0:Ht+(et._on?0:4))){Ne=He,Je=je;break}}if(Ne<0&&B){let He=1e18;for(let je of zt){let pi=wt(je),cs=Be(pi)+($t(pi)?0:1e9);cs<He&&(He=cs,Ne=je,Je=pi)}}return et._on=Ne>=0,Ne<0?!1:(et._c=Ne,Pt.push(Je),Ns(et,Je[0],Je[1]),!0)},Pn=(et,Ct,$,dt)=>{let B=Pt.at(-1),yt=pe(Ct[0],B[0],B[2]),Rt=pe(Ct[1],B[1],B[3]),zt=yt-Ct[0],wt=Rt-Ct[1],$t=Math.hypot(zt,wt)||1;et.style.opacity=dt,et.style.width=Math.max(0,$t-$-5).toFixed(1)+"px",et.style.transform=`translate3d(${(Ct[0]+zt/$t*($+2)).toFixed(1)}px,${(Ct[1]+wt/$t*($+2)).toFixed(1)}px,0) rotate(${Math.atan2(wt,zt).toFixed(3)}rad)`},le=ef.map((et,Ct)=>{let $=Jt($d[Ct]),dt=Math.abs(y-(Ct+3))<.5,B=xt($,30)&&U>.01,yt=rt||y>=Ct+3-.02,Rt=dt?17:11;return{m:et,q:$&&[$[0],$[1]],cur:dt,on:B,r:Rt,reached:yt}});for(let et=0;et<6;et++)for(let Ct=0;Ct<le.length;Ct++)for(let $=Ct+1;$<le.length;$++){let dt=le[Ct],B=le[$];if(!dt.on||!B.on)continue;let yt=B.q[0]-dt.q[0],Rt=B.q[1]-dt.q[1],zt=Math.hypot(yt,Rt),wt=dt.r+B.r+2;if(zt>=wt)continue;zt<.01&&(yt=0,Rt=1,zt=1);let $t=(wt-zt)/2/zt;dt.q[0]-=yt*$t,dt.q[1]-=Rt*$t,B.q[0]+=yt*$t,B.q[1]+=Rt*$t}le.forEach(({m:et,q:Ct,cur:$,on:dt,r:B,reached:yt})=>{et.a.style.opacity=dt?U:0,vf(et.a,We("mk")+($?" cur":yt?"":" next"));{let Rt=dt&&tr&&U>.5?"auto":"";et.a.style.pointerEvents!==Rt&&(et.a.style.pointerEvents=Rt)}dt&&(Ns(et.a,Ct[0],Ct[1]),Pt.push([Ct[0]-B,Ct[1]-B,Ct[0]+B,Ct[1]+B]))}),le.forEach(({m:et,cur:Ct},$)=>{if(!et.g)return;let dt=Ct&&!rt?Jt(Jd[$]):null,B=xt(dt,20);if(et.g.style.opacity=B?U:0,B){let[yt,Rt]=$i(et.g);Ns(et.g,dt[0]-yt/2,dt[1]-Rt/2),Pt.push([dt[0]-yt/2,dt[1]-Rt/2,dt[0]+yt/2,dt[1]+Rt/2])}}),nf.forEach((et,Ct)=>{let $=Jt(jd[Ct]),dt=xt($,20)&&mt>.01,B=dt&&le.some(wt=>wt.on&&Math.hypot(wt.q[0]-$[0],wt.q[1]-$[1])<14),yt=B?13:5;et.pin.style.opacity=dt&&!B?mt:0,dt&&(Ns(et.pin,$[0],$[1]),B||Pt.push([$[0]-5,$[1]-5,$[0]+5,$[1]+5])),et.el._ik!==!rt&&(et.el._ik=!rt,et.el.classList.toggle("ik",!rt));let Rt=dt&&Ye(et.el,$,yt,Pg(yt),!0);et.el.style.opacity=Rt?mt:0;let zt=We("bed")+(_t?" base":"")+(rt?" hl":" ik")+(Rt?" "+Ig[et.el._c%4]:"");if(et.el.className!==zt){let wt=et.el._c,$t=et.el._k;et.el.className=zt,et.el._k=$t,et.el._c=wt}});let un=et=>et.on&&_t&&rt;[...le.filter(et=>et.cur),...le.filter(et=>!et.cur)].forEach(et=>{let{m:Ct,q:$,cur:dt,r:B}=et;if(!un(et)){Ct.b.style.opacity=Ct.l.style.opacity=0,Ct.b._on=!1;return}vf(Ct.b,We("ml")+(dt?" cur":_t?" co":""));let yt=Ye(Ct.b,$,B,Cg(B),dt);Ct.b.style.opacity=yt?U:0,yt&&Ct.b._c>=_f?Pn(Ct.l,$,B,U*.9):Ct.l.style.opacity=0});let we=xe(110,260,m.d)*(1-xe(.02,.2,Me.u))*Lg(),Ue=Math.max(xe(.9,1,y)*(1-xe(1.02,1.22,y)),D),On=Math.max(we,Ue);Wl.forEach(et=>{if(et.m.kde==="ov"){let Ct=Ql(et.el,et.vo);if(Ct&&Ds&&we>.5){let $=Jt(et.vo);$&&$[0]>Ds[0]-90&&$[0]<Ds[2]+10&&$[1]>Ds[1]-10&&$[1]<Ds[3]+16&&(Ct=!1)}if(et.el.style.opacity=Ct?(On*.95).toFixed(3):0,Ct&&we>.01){let $=Jt(et.vo),[dt,B]=$i(et.el);$&&Pt.push([$[0]-4,$[1]-4,$[0]-4+dt,$[1]-4+B])}}else{let Ct=Ql(et.el,et.vt||et.vo);et.el.style.opacity=Ct?Ue.toFixed(3):0}}),Lt=K?[4,4,ut-4,ht-4]:[Ot,me,ut-12,ht-12],Ds&&we>.01&&Pt.push(Ds);let In=Ls.map(et=>{let Ct=we>.01?Jt(et.v):null;return[et,Ct,xt(Ct,0)]}),Zn=In.filter(et=>et[2]).map(et=>et[1]),vn=(Zn.length>1?Math.hypot(Math.max(...Zn.map(et=>et[0]))-Math.min(...Zn.map(et=>et[0])),Math.max(...Zn.map(et=>et[1]))-Math.min(...Zn.map(et=>et[1]))):1e9)<Ag;if(In.forEach(([et])=>{let Ct=We("rp")+(vn?" k":"");et.el.className!==Ct&&(et.el.className=Ct,et.el._c=null)}),vn){let et=In.map(([,$,dt])=>dt?[$[0],$[1]]:null),Ct=Math.max(...In.map(([$])=>$i($.el)[0]))+3;for(let $=0;$<16;$++)for(let dt=0;dt<et.length;dt++)for(let B=dt+1;B<et.length;B++){let yt=et[dt],Rt=et[B];if(!yt||!Rt)continue;let zt=Rt[0]-yt[0],wt=Rt[1]-yt[1],$t=Math.hypot(zt,wt);if($t>=Ct)continue;$t<.01&&(zt=1,wt=0,$t=1);let Ne=(Ct-$t)/2/$t;yt[0]-=zt*Ne,yt[1]-=wt*Ne,Rt[0]+=zt*Ne,Rt[1]+=wt*Ne}In.forEach(([$,,dt],B)=>{if($.dot.style.opacity=0,$.l.style.opacity=0,$.el._on=!1,!dt){$.el.style.opacity=0,$.el.style.pointerEvents="";return}let[yt,Rt]=$i($.el),zt=et[B][0]-yt/2,wt=et[B][1]-Rt/2;Ns($.el,zt,wt),Pt.push([zt,wt,zt+yt,wt+Rt]),$.el.style.opacity=we.toFixed(3),$.el.style.pointerEvents=we>.5?"auto":""})}else In.forEach(([et,Ct,$])=>{et.dot.style.opacity=$?(we*.9).toFixed(3):0,$&&(Ns(et.dot,Ct[0],Ct[1]),Pt.push([Ct[0]-7,Ct[1]-7,Ct[0]+7,Ct[1]+7]))}),In.forEach(([et,Ct,$])=>{let dt=Rg(et.id),B=$&&Ye(et.el,Ct,7,dt,!0);et.el.style.opacity=B?we.toFixed(3):0,et.el.style.pointerEvents=B&&we>.5?"auto":"",B&&dt[et.el._c].ring>0?Pn(et.l,Ct,7,(we*.9).toFixed(3)):et.l.style.opacity=0});{let et=Na(ql()),Ct=(et[0]+et[2])/2,$=(et[1]+et[3])/2,dt=Math.max(xe(.9,1,y)*(1-xe(1.02,1.2,y)),D);for(let B of Da){if(dt<.002){B.el.style.opacity=0;continue}Re.copy(B.v).project($e);let yt=(Re.x+1)/2*ut,Rt=(1-Re.y)/2*ht,zt=Re.z<1&&yt>10&&yt<ut-10&&Rt>10&&Rt<ht-10,wt=m.t.clone().lerp(B.v,Math.min(1,m.d*.5/Math.max(.001,m.t.distanceTo(B.v))));wt.y=m.t.y,Re.copy(wt).project($e);let $t=(Re.x+1)/2*ut-Ct,Ne=(1-Re.y)/2*ht-$,Je=Math.hypot($t,Ne)||1;$t/=Je,Ne/=Je,B.w||(B.w=B.el.offsetWidth,B.h=B.el.offsetHeight);let He=B.w/2+6,je=B.h/2+6,pi=(et[2]-et[0])/2-He,cs=(et[3]-et[1])/2-je,fn=Math.min(pi/Math.max(1e-4,Math.abs($t)),cs/Math.max(1e-4,Math.abs(Ne)));B.el.style.transform=`translate3d(${(Ct+$t*fn-He+6).toFixed(1)}px,${($+Ne*fn-je+6).toFixed(1)}px,0)`,B.svg.style.transform=`rotate(${(Math.atan2(Ne,$t)*57.2958).toFixed(1)}deg)`,B.el.style.opacity=zt?0:dt.toFixed(3),B._x=Ct+$t*fn-He+6,B._y=$+Ne*fn-je+6,B._on=!zt}if(K&&Ng(dt,Jt),dt>.002){let B=Sf(Jt),yt=(wt,$t)=>wt[0]<$t[2]+3&&wt[2]>$t[0]-3&&wt[1]<$t[3]+2&&wt[3]>$t[1]-2,Rt=B.filter(wt=>wt[5]==="dir"),zt=B.filter(wt=>wt[5]==="ct");for(let wt of zt)Rt.some($t=>yt(wt,$t))&&(wt[4].style.opacity=0);for(let wt of B)wt[5]==="shd"&&(Rt.some($t=>yt(wt,$t))||zt.some($t=>+$t[4].style.opacity>.05&&yt(wt,$t)))&&(wt[4].style.opacity=0)}}{let et=xn?te[dn]:null,Ct=!!et&&et.typ==="region"&&et.R.id===p.id,$=Ct?xe(.9,1,y)*(1-xe(1.02,1.2,y))*(1-D)*M:0;$>.01?Ug($,Jt):Gl.forEach(dt=>{dt.el.style.opacity=dt.l.style.opacity=dt.pin.style.opacity=0,dt.el.style.pointerEvents="",Ct||(dt.el.classList.remove(We("pul")),dt.pul=!1)})}}function Sf(m){let y=[];for(let M of Wl)if(+M.el.style.opacity>.05){let D=m(M.m.kde==="ov"?M.vo:M.vt||M.vo),[U,q]=$i(M.el);D&&y.push([D[0]-6,D[1]-q/2-2,D[0]+U,D[1]+q/2+2,M.el,"ct"])}for(let M of Da)+M.el.style.opacity>.05&&y.push([M._x,M._y,M._x+M.w,M._y+M.h,M.el,"dir"]);if(Vn&&+Vn.el.style.opacity>.05){let M=m(Vn.v),[D,U]=$i(Vn.el);M&&y.push([M[0]-16,M[1]-9,M[0]-16+D,M[1]-9+U,Vn.el,"shd"])}return y}function Ug(m,y){let M=K?22:20,D=Na(ql()),U=K?[6,6,ut-6,ht-6]:[D[0]-12,12,ut-12,ht-12],q=Sf(y),rt=At?[At]:[];ft&&rt.push([ut-46,ht-46,ut,ht]);let _t=(xt,Pt,Ht)=>Math.max(0,Math.min(xt[2],Pt[2]+Ht)-Math.max(xt[0],Pt[0]-Ht))*Math.max(0,Math.min(xt[3],Pt[3]+Ht)-Math.max(xt[1],Pt[1]-Ht)),mt=Gl.map(xt=>xt.w&&y(xt.w));mt.forEach(xt=>{xt&&rt.push([xt[0]-7,xt[1]-7,xt[0]+7,xt[1]+7])});let Lt=[...rt],Jt=null;Gl.forEach((xt,Pt)=>{let Ht=mt[Pt],[Se,Be]=$i(xt.el),Ye=Ht||Jt;if(!Ye){xt.el.style.opacity=0;return}let Pn=Ht?(K?[38,58,82]:[38,62,92,126]).flatMap((un,we)=>[-90,-50,-130,0,180,50,130,90].map((Ue,On)=>[Math.cos(Ue*Ai)*un,Math.sin(Ue*Ai)*un,we*2600+On*60])):[[0,Be+10,0],[0,-Be-10,60],[0,2*Be+20,900],[0,-2*Be-20,960]],le=null;Pn.forEach(([un,we,Ue],On)=>{for(let In of[!1,!0]){let Zn=Ye[0]+un,fi=Ye[1]+we,vn=[In?Zn+M-Se:Zn-M,fi-Be/2,In?Zn+M:Zn-M+Se,fi+Be/2],et=Math.max(0,U[0]-vn[0])+Math.max(0,vn[2]-U[2])+Math.max(0,U[1]-vn[1])+Math.max(0,vn[3]-U[3]),Ct=On*2+In,$=Ue+In*40+et*1e4+Lt.reduce((dt,B)=>dt+_t(vn,B,6),0)*20+q.reduce((dt,B)=>dt+_t(vn,B,4),0)-(xt._k===Ct?400:0);(!le||$<le.cena)&&(le={cena:$,id:Ct,A:vn,x:Zn,y:fi,vlevo:In})}}),xt._k=le.id,Lt.push(le.A),Jt||(Jt=[le.x,le.y]),xt.el.classList.toggle("l",le.vlevo),Ns(xt.el,le.A[0],le.A[1]),xt.el.style.opacity=m.toFixed(3);{let un=m>.5?"auto":"";xt.el.style.pointerEvents!==un&&(xt.el.style.pointerEvents=un)}if(Ht){let un=le.x-Ht[0],we=le.y-Ht[1],Ue=Math.hypot(un,we)||1;Ns(xt.pin,Ht[0],Ht[1]),xt.pin.style.opacity=m.toFixed(3),xt.l.style.opacity=m.toFixed(3),xt.l.style.width=Math.max(0,Ue-M-5).toFixed(1)+"px",xt.l.style.transform=`translate3d(${(Ht[0]+un/Ue*5).toFixed(1)}px,${(Ht[1]+we/Ue*5).toFixed(1)}px,0) rotate(${Math.atan2(we,un).toFixed(3)}rad)`}for(let un of q)_t(le.A,un,2)>0&&(un[4].style.opacity=0);m>.97&&!xt.pul&&(xt.pul=!0,xt.el.classList.add(We("pul")))})}function Ng(m,y){let M=m<.002?[]:Da.filter(D=>D._on).sort((D,U)=>D._y-U._y);for(let D=1;D<M.length;D++){let U=M[D-1],q=M[D];q._x<U._x+U.w&&q._x+q.w>U._x&&q._y<U._y+U.h+4&&(q._y=U._y+U.h+4)}for(let D of M)D.el.style.transform=`translate3d(${D._x.toFixed(1)}px,${D._y.toFixed(1)}px,0)`;for(let D of Wl){if(!(+D.el.style.opacity>0))continue;let U=y(D.m.kde==="ov"?D.vo:D.vt||D.vo);if(!U)continue;let[q,rt]=$i(D.el),_t=U[0]-4,mt=U[1]-4;(_t<4||mt<4||_t+q>ut-4||mt+rt>ht-4||M.some(Lt=>_t<Lt._x+Lt.w+4&&_t+q>Lt._x-4&&mt<Lt._y+Lt.h+4&&mt+rt>Lt._y-4))&&(D.el.style.opacity=0)}if(Vn&&+Vn.el.style.opacity>0){let D=y(Vn.v),[U,q]=$i(Vn.el),rt=D?D[0]-16:0,_t=D?D[1]-9:0;(!D||M.some(mt=>rt<mt._x+mt.w+4&&rt+U>mt._x-4&&_t<mt._y+mt.h+4&&_t+q>mt._y-4))&&(Vn.el.style.opacity=0)}}function iu(){$e.aspect=ut/ht,$e.updateProjectionMatrix();for(let m of Pl)m.resolution.set(ut,ht);dg(),Ls.forEach(m=>{m.el._k="",m.el._c=null}),Da.forEach(m=>{m.w=0}),re=!0}Bl(ss[0]),yield,iu();let bf=m=>{for(let y of bn)y.style.display=m?"":"none"},Og=()=>fa(su());function*su(){let m=new Wi(1,1),y=new ra,M=new Ss,D=new Set;tn.traverse(U=>{for(let q of[].concat(U.material||[])){for(let rt of Object.values(q))rt&&rt.isTexture&&D.add(rt);for(let rt of Object.values(q.userData&&q.userData.u||{}))rt&&rt.value&&rt.value.isTexture&&D.add(rt.value)}});for(let U of D)if(j.initTexture(U),yield,Gr)return;try{for(let U of new Set([Oo.geometry,Ta.geometry,No.geometry])){let q=new _n(U,M),rt=j.shadowMap.needsUpdate;if(q.frustumCulled=!1,y.add(q),j.setRenderTarget(m),j.render(y,$e),j.setRenderTarget(null),y.remove(q),j.shadowMap.needsUpdate=rt,yield,Gr)return}}finally{m.dispose(),M.dispose()}Fg()}function Fg(){let m=[];tn.traverse(y=>{m.push([y,y.visible,y.frustumCulled]),y.visible=!0,y.frustumCulled=!1}),Yi(yn[1]||yn[0]);try{j.compile(tn,$e),j.shadowMap.needsUpdate=!0,j.render(tn,$e)}finally{for(let[y,M,D]of m)y.visible=M,y.frustumCulled=D;j.setRenderTarget(null),j.clear(),j.shadowMap.needsUpdate=!0,ko.b=0,re=!0,Kn&&Yi(Kn)}}let Gr=!1;function Bg(){if(!j.extensions.has("KHR_parallel_shader_compile"))return js().then(()=>Tr(su())).then(()=>!Gr);let m=[];tn.traverse(M=>{m.push([M,M.visible,M.frustumCulled]),M.visible=!0,M.frustumCulled=!1});let y;try{Yi(yn[1]||yn[0]),y=j.compileAsync(tn,$e)}finally{for(let[M,D,U]of m)M.visible=D,M.frustumCulled=U;Kn&&Yi(Kn)}return y.then(()=>Gr?!1:Tr(su()).then(()=>!Gr))}function kg(){Kn&&(Yi(Kn),j.shadowMap.needsUpdate=!0,j.render(tn,$e))}let za=!1;function zg(m){bf(!0),iu();let y=qi,M=p.idx>0||y>=1?1:0,D=ff(Math.max(1,y)),U=()=>{D.ro&&Bl(D.ro),Me.u=Me.to=M,M&&(ri=pe(D.T,1,Is),yf(ri))};m?(Jl.on=!0,Object.assign(si,{on:!0,t0:performance.now(),n:0,p:0,d:0}),ar=m.inside?lf(m.from,p.id):null,Bo=m.svetlo||of(0),Hl=performance.now(),La=!!M,M&&y<=1?za=!0:(U(),$l(ar||yn[0],1.5),ar=null)):U(),yi&&M&&!za&&(An.k=An.tg=1),ss.forEach(q=>{q!==rs&&Ll(q)}),Kn=An.tg?yn[1]:uf(pe(ri,0,Is))}function Vg(){Gr=!0,tn.traverse(m=>{m.geometry&&!Ge.has(m.geometry)&&m.geometry.dispose(),m.isLight&&m.shadow&&m.shadow.dispose();for(let y of[].concat(m.material||[])){for(let M of Object.values(y))M&&M.isTexture&&!Ge.has(M)&&M.dispose();for(let M of Object.values(y.uniforms||{}))M&&M.value&&M.value.isTexture&&!Ge.has(M.value)&&M.value.dispose();for(let M of Object.values(y.userData&&y.userData.u||{}))M&&M.value&&M.value.isTexture&&!Ge.has(M.value)&&M.value.dispose();y.dispose()}}),j.renderLists.dispose();for(let m of bn)m.remove()}return{R:p,idx:p.idx,frame:wg,measure:iu,hopView:lf,dispose:Vg,start:zg,ukaz:bf,zahrat:Og,zahratAsync:Bg,prekresli:kg,zpet(){$l(Kn,.9),re=!0},regionNa(m,y){let M=K?1:Math.min(ut/1440,ht/900),D=null,U=1;for(let q of Ls){Re.copy(q.v).project($e);let rt=Math.hypot((Re.x+1)/2*ut-m,(1-Re.y)/2*ht-y)/(q.rad*M+12);rt<U&&(U=rt,D=q.id)}return D},poloha:()=>[...$e.position.toArray().map(m=>+m.toFixed(4)),+(Kn?Kn.d:0).toFixed(3),Ba],get prilet(){return za},get VLAST(){return Kn},get svetlo(){return Or},get KV0(){return yn[0]},get flyU(){return Me.u},get drew(){return Ba},get kd(){return An.k},get klid(){return An.k>=1&&!Nn.on&&!Me.tw&&os-Nn.t0>Nn.dur*1e3+150},get stoji(){return!si.on&&!Me.tw&&!Nn.on&&!sn.on}}}function T(p){let v=Xe,P=I[Bn],k=v.flyU>.5,it=k?v.hopView(v.R.id,P.id):null,ot=(ae.tok||0)+1;Object.assign(ae,{on:!0,t0:p,dur:(k?1.1:.3)*1,v0:{...v.VLAST,t:v.VLAST.t.clone()},v1:k?it||v.KV0:v.VLAST,k:0,k0:0,zpet:0,snap:0,inside:!!it,ceka:!0,el:0,tok:ot}),i.classList.remove("ccs-unhop"),i.classList.add("ccs-hop");let Mt=()=>{ae.on&&ae.tok===ot&&ae.ceka&&(ae.ceka=!1,ae.el=0,re=!0)};Y(P).then(Mt,Mt)}function G(p){ae.on=!1,ae.k0=ae.k,ae.zpet=p,ae.snap=0,Xe.zpet(),Q()}function Q(){i.classList.contains("ccs-hop")&&(i.classList.replace("ccs-hop","ccs-unhop"),setTimeout(()=>i.classList.remove("ccs-unhop"),600))}function tt(){let p=j.domElement;R.width=p.width,R.height=p.height,R.getContext("2d").drawImage(p,0,0),R.classList.add("ccs-on")}let W=0;function Ut(){W=performance.now(),R.classList.remove("ccs-on"),setTimeout(()=>{R.classList.contains("ccs-on")||(R.width=R.height=1)},600)}async function Yt(){let p=Xe;ae.busy=!0;let v=I[Bn],P=null,k=null;if(Sn&&Sn.R===v){k=Sn,Sn=null,p.dispose(),qe(v);try{ie("start "+v.id,()=>k.start({from:p.R.id,inside:ae.inside,svetlo:p.svetlo}))}catch(it){se(it);return}return ne(k)}for(;v!==p.R;){try{P=await Y(v)}catch(it){console.error("Vzh\u016Fru do Rakouska: data regionu se nena\u010Detla",it),v.chyba=performance.now()+8e3,P=null;break}if(I[Bn]===v)break;v=I[Bn],P=null}if(!P||v===p.R){ae.busy=!1,Ut(),G(performance.now());return}p.dispose(),Sn&&(Sn.dispose(),Sn=null),qe(v);try{k=ie("stavba+start "+v.id,()=>{let it=ml(v,P);return it.zahrat(),it.start({from:p.R.id,inside:ae.inside,svetlo:p.svetlo}),it})}catch(it){se(it);return}ne(k)}function ne(p){let v=p.R;Object.assign(ae,{on:!1,k:0,k0:0,zpet:0,snap:0,busy:!1}),Xe=p,re=!0,ni=!0,nt(v.idx),at(v.idx);let P=()=>{if(Xe!==p)return;if(p.drew<2){requestAnimationFrame(P);return}if(Ut(),!p.prilet){setTimeout(()=>{Xe===p&&!ae.on&&Q()},200);return}let k=()=>{Xe!==p||ae.on||(p.flyU>.12?Q():requestAnimationFrame(k))};requestAnimationFrame(k)};requestAnimationFrame(P)}let ie=(p,v)=>v();function Ee(){let p=Xe.idx+1,v=I[p];!v||Sn&&Sn.R===v||Ri||v.chyba>performance.now()||(Ri=!0,Y(v).then(P=>gt(async()=>{let k=()=>ce||ae.on||ae.busy||Xe.idx!==p-1||!yi;if(k()){Ri=!1;return}Sn&&(Sn.dispose(),Sn=null);let it=null;try{let ot=Ro(v,P),Mt=performance.now(),fe,De=Mt;for(;!(fe=ot.next()).done;)performance.now()-Mt>10&&(await js(),Mt=performance.now());if(it=fe.value,it.ukaz(!1),k()){Ri=!1,it.dispose();return}}catch(ot){Ri=!1,console.error("Vzh\u016Fru do Rakouska: dal\u0161\xED region se p\u0159edem nepostavil",ot);return}it.zahratAsync().then(ot=>{if(Ri=!1,!!ot){if(ce||ae.on||ae.busy||Xe.idx!==p-1||Sn){it.dispose();return}Xe.prekresli(),Sn=it,re=!0}}).catch(ot=>{Ri=!1,it.dispose(),console.error("Vzh\u016Fru do Rakouska: dal\u0161\xED region se p\u0159edem nepostavil",ot)})}),()=>{Ri=!1}))}let ce=!1;function se(p){console.error("Vzh\u016Fru do Rakouska: mapa skon\u010Dila",p),ce=!0,is=!1,cancelAnimationFrame(Do),i.classList.remove("ccs-mapa-on","ccs-hop","ccs-unhop","ccs-krystaly","ccs-v-uvodu","ccs-v-kamdal","ccs-mapa-stoji"),i.classList.add("ccs-bez-mapy"),ya(-1),zn(!1);for(let v of l)v.style.opacity=v.style.visibility=""}let te=[],ze=[],cn=new Map;function wn(p){if(p&&p.typ==="region")return{reg:p.R.idx,SQ:1,KD:!1};if(p&&p.typ==="cesta")return{reg:p.R.idx,SQ:2+p.c.base+p.c.i,KD:!1};if(p&&p.typ==="kamdal")return{reg:p.R.idx,SQ:p.R.BANDN+1,KD:!0};if(p&&p.typ==="zaver"){let v=I[I.length-1];return{reg:v.idx,SQ:v.BANDN+1,KD:!!v.kamdal}}return{reg:0,SQ:0,KD:!1}}function qe(p){let v=wn(te[dn]);v.reg===p.idx?(qi=v.SQ,yi=v.KD):(qi=p.idx>0?1:0,yi=!1)}function Xt(){let p=Math.max(0,document.documentElement.scrollHeight-innerHeight);return te.map(v=>{let P=v.el.getBoundingClientRect(),k=pe(Math.round(P.top+scrollY-bt),0,p),it=pe(Math.round(P.bottom+scrollY-innerHeight),0,p);return{F:v,A:k,B:it,lo:Math.min(k,it),hi:Math.max(k,it)}})}function ui(p,v){let P=_a();for(let it=0;it<p.length;it++)if(v>=p[it].lo-P&&v<=p[it].hi+P)return{i:it,ve:!0};let k=0;for(;k<p.length&&p[k].lo<=v;)k++;return{i:k,ve:!1}}let ke=(p,v)=>{let P=0,k=1/0;return p.forEach((it,ot)=>{let Mt=v<it.lo?it.lo-v:v>it.hi?v-it.hi:0;Mt<k&&(k=Mt,P=ot)}),P};function kn(p,v,P){let k=p[v]&&p[v].F.typ,it=p[P]&&p[P].F.typ,ot=(Mt,fe)=>k===Mt&&it===fe||k===fe&&it===Mt;return ot("uvod","prehled")?P>v?1.5:1.4:ot("prehled","region")?P>v?1.1:1.2:ot("kamdal","region")?1.3:1}let ws=36,Yn=()=>Math.max(160,ht-me-16),er=()=>K?Math.max(160,innerHeight-bt-ht-24-ws):Yn(),on=()=>fa(vi());function*vi(){if(xn){for(let{sec:k}of ze)k.classList.add("ccs-mer"),k.style.setProperty("--ccs-hd","0px");let p=ze.map(k=>Math.max(0,...k.karty.map(it=>{let ot=it.querySelector(".ccs-misto-hd");return ot?ot.offsetHeight:0})));yield,ze.forEach((k,it)=>k.sec.style.setProperty("--ccs-hd",p[it]+"px"));let v=ze.map(k=>Math.max(...k.karty.map(it=>it.offsetHeight))),P=er();ze.forEach((k,it)=>{k.sec.classList.remove("ccs-mer"),k.sec.style.setProperty("--ccs-dh",Math.round(Math.min(v[it],P))+"px")}),yield}Am()}function ns(p){let v=p.karty.length,P=document.activeElement;p.sec.dataset.ccsIndex=String(p.i),p.sec.classList.toggle("ccs-posledni",xn&&p.i===v-1),p.karty.forEach((k,it)=>{let ot=it-p.i;ot===0?k.removeAttribute("data-ccs-za"):k.dataset.ccsZa=ot<0?"-1":String(Math.min(ot,4)),k.classList.toggle("ccs-aktivni",ot===0),k.inert=ot!==0}),p.sipL&&(p.sipL.disabled=p.i===0,p.sipR.disabled=p.i===v-1,P===p.sipL&&p.sipL.disabled?p.sipR.focus({preventScroll:!0}):P===p.sipR&&p.sipR.disabled&&p.sipL.focus({preventScroll:!0}))}function zn(p){xn=p;for(let v of ze)if(v.ovl&&(v.ovl.hidden=!p),p)ns(v);else{v.sec.classList.remove("ccs-posledni"),xl(v),v.sec.classList.remove("ccs-napoveda");for(let P of v.karty)P.removeAttribute("data-ccs-za"),P.inert=!1;v.sec.style.removeProperty("--ccs-dh"),v.sec.style.removeProperty("--ccs-hd")}}let Oi=matchMedia("(prefers-reduced-motion: reduce)"),hi={D:420,E:"cubic-bezier(.22, .68, .26, 1)"},Pr=(p,v)=>`translate(${p.toFixed(1)}px, 0px) scale(${v.toFixed(4)})`,gl=Pr(0,1),wd=p=>Pr(-.5*p.karty[0].offsetWidth,.92);function Sm(p,v){let P=getComputedStyle(p.sec),k=pe(v,1,3),it=parseFloat(P.getPropertyValue("--ccs-zx"+k))||0,ot=parseFloat(P.getPropertyValue("--ccs-zs"+k))||1,Mt=p.karty[0].offsetWidth;return Pr(it+(1-ot)*Mt,ot)}let nr=new Map;function xl(p){let v=nr.get(p);if(nr.delete(p),v)for(let P of v)P.cancel()}function bm(p,v,P){let k=P>v,it=p.karty[v],ot=p.karty[P],Mt=new Map;for(let pn of nr.get(p)||[]){let Tn=pn.effect&&pn.effect.target;if(Tn&&!Mt.has(Tn)){let Mi=getComputedStyle(Tn);Mt.set(Tn,[Mi.transform,+Mi.opacity])}}let fe=pn=>pn===0?gl:pn<0?wd(p):Sm(p,pn),De=p.karty.map((pn,Tn)=>fe(Tn-v));if(xl(p),p.sec.classList.contains("ccs-napoveda")&&p.sec.classList.remove("ccs-napoveda"),p.i=P,ns(p),Oi.matches||!ot.animate)return;let bn=[],Ve="visible",nn=(pn,Tn,Mi)=>{let mn=Mt.get(pn);return mn?[mn[0]!=="none"?mn[0]:gl,mn[1]]:[De[Tn],Mi]},Ci=(pn,Tn,Mi)=>{bn.push(pn.animate(Tn,{duration:hi.D,easing:hi.E,fill:"backwards",...Mi}))};p.karty.forEach((pn,Tn)=>{let Mi=Tn-v,mn=Tn-P;if(Mi<0&&mn<0)return;let[ii,tn]=nn(pn,Tn,Mi<0?0:1);pn===it&&k?Ci(pn,[{transform:ii,opacity:tn,visibility:Ve},{opacity:tn,offset:.4,visibility:Ve},{transform:wd(p),opacity:0,visibility:Ve}]):pn===ot&&!k?Ci(pn,[{transform:ii,opacity:tn,visibility:Ve},{opacity:1,offset:.5},{transform:gl,opacity:1}]):mn<0?Ci(pn,[{transform:ii,opacity:tn,visibility:Ve},{transform:ii,opacity:0,visibility:Ve}],{duration:hi.D*.5,easing:"linear"}):Mi<0?Ci(pn,[{transform:fe(mn),opacity:0},{transform:fe(mn),opacity:1}],{duration:hi.D*.6,delay:hi.D*.25,easing:"linear"}):Ci(pn,[{transform:ii,opacity:tn},{transform:fe(mn),opacity:1}])}),nr.set(p,bn),Promise.all(bn.map(pn=>pn.finished)).then(()=>{nr.get(p)===bn&&nr.delete(p)},()=>{})}let ir={c:null,t:0};function Em(p){let v=ir.c;if(!v)return;let P=te[dn];if(!P||P.c!==v||v.i!==0||!xn){ir.c=null;return}if(!wl()||nr.has(v)){ir.t=p;return}p-ir.t<350||(ir.c=null,!Oi.matches&&(v.sec.classList.contains("ccs-napoveda")&&(v.sec.classList.remove("ccs-napoveda"),v.sec.offsetWidth),v.sec.classList.add("ccs-napoveda"),clearTimeout(v.napT),v.napT=setTimeout(()=>v.sec.classList.remove("ccs-napoveda"),1600)))}function Ts(p,v,{anim:P=!0}={}){if(v=pe(v,0,p.karty.length-1),v===p.i)return!1;let k=p.karty[p.i],it=k.contains(document.activeElement);P&&xn?bm(p,p.i,v):(xl(p),p.sec.classList.contains("ccs-napoveda")&&p.sec.classList.remove("ccs-napoveda"),p.i=v,ns(p)),P&&K&&Ld();let ot=p.karty[v];if(it&&(ot.hasAttribute("tabindex")||ot.setAttribute("tabindex","-1"),ot.focus({preventScroll:!0})),ot.scrollTop&&(ot.scrollTop=0),Ir(ot),xn&&!K&&!kt.on&&is){let Mt=te.findIndex(fe=>fe.c===p);if(Mt===dn){let fe=Xt()[Mt];scrollY>fe.lo+2&&_i(fe.lo,.45,!0)}}return ni=!0,re=!0,!0}function ya(p){let v=te[dn],P=te[p];return dn=p,v&&v.akt&&v.akt.classList.remove("ccs-aktivni"),P&&P.akt&&P.akt.classList.add("ccs-aktivni"),i.classList.toggle("ccs-v-kamdal",!!P&&P.typ==="kamdal"),v}let Co={n:-1,z:-1,i:0};function wm(p){let v=p&&p.R?"#"+p.R.sec.id:"",P=location.hash;if(!(P===v||P&&!P.startsWith("#ccs-")))try{history.replaceState(history.state,"",location.pathname+location.search+v)}catch{}}function Td(p){let v=dn,P=ya(p),k=te[p];if(wm(k),tr=!!k&&k.typ==="cesta",tr){let Mt=Co.n===p&&Co.z===v&&Math.abs(p-v)===1?Co.i:0,fe=k.c.vstup??Mt;k.c.vstup=null,Ts(k.c,fe,{anim:!1}),fe===0&&(ir.c=k.c,ir.t=performance.now())}if(P&&P.typ==="cesta"&&P.c.i>0?Object.assign(Co,{n:v,z:p,i:P.c.i}):Co.n=-1,k)for(let Mt of k.el.querySelectorAll(".ccs-karta"))Mt.scrollTop&&(Mt.scrollTop=0),Ir(Mt);let it=P&&wn(P),ot=wn(k);it&&it.reg===ot.reg&&Math.abs(ot.SQ-it.SQ)>1&&(Cr=!0)}i.addEventListener("click",p=>{let v=p.target instanceof Element&&p.target.closest(".ccs-dal");if(v&&xn&&!ce){let it=te.findIndex(Mt=>Mt.c&&Mt.c.ovl&&Mt.c.ovl.contains(v)),ot=Xt();it>=0&&ot[it+1]&&(Le.used=!0,_i(ot[it+1].lo,kn(ot,it,it+1),!1));return}let P=p.target instanceof Element&&p.target.closest(".ccs-sip");if(!P||!xn||ce)return;let k=ze.find(it=>it.ovl&&it.ovl.contains(P));k&&Ts(k,k.i+(P.classList.contains("ccs-sip-l")?-1:1))}),S.addEventListener("click",p=>{let v=p.target instanceof Element&&p.target.closest("[data-ccs-misto]"),P=te[dn];if(!v||!xn||!P||P.typ!=="cesta")return;let k=P.c.karty.findIndex(it=>it.dataset.misto===v.dataset.ccsMisto);k>0&&Ts(P.c,k)});let Ad=()=>{let p=te[dn];return!ce&&!!Xe&&!!p&&p.typ==="prehled"&&Xe.flyU<.2&&!ae.on},Rd=p=>{let v=p.target instanceof Element&&p.target.closest(".ccs-m-rp[data-ccs-region]");if(v)return v.dataset.ccsRegion;let P=It.getBoundingClientRect();return Xe.regionNa(p.clientX-P.left,p.clientY-P.top)};It.addEventListener("click",p=>{if(p.button!==0||!Ad())return;let v=I.find(P=>P.id===Rd(p));v&&(i.dispatchEvent(new CustomEvent("ccs-akce")),xn?_l(v.karta):vl(v.karta))}),It.addEventListener("mousemove",p=>{let v=Ad()&&Rd(p)?"pointer":"";It.style.cursor!==v&&(It.style.cursor=v)},{passive:!0});let Tm=n(r.querySelector('[data-popisek="cist"]')),Po=[...i.querySelectorAll(".ccs-region .ccs-karta")],Cd=24,Am=()=>Po.forEach(Ir);function Ir(p){let v=xn&&!p.dataset.ccsZa&&p.scrollHeight-p.scrollTop-p.clientHeight>Cd;v!==p.classList.contains("ccs-vic")&&p.classList.toggle("ccs-vic",v);let P=v&&p.querySelector(":scope > .ccs-rg-hlava"),k=!!P&&P.getBoundingClientRect().bottom>p.getBoundingClientRect().bottom-30;k!==p.classList.contains("ccs-cist-tma")&&p.classList.toggle("ccs-cist-tma",k)}for(let p of Po){let v=Pe("button",{type:"button",class:"ccs-cist","aria-label":Tm,html:"<span>"+ua("dolu",14,"currentColor",2.4)+"</span>"});v.addEventListener("click",P=>{P.stopPropagation(),p.scrollBy({top:p.clientHeight*.75,behavior:"smooth"})}),p.append(v),p.addEventListener("scroll",()=>{p._st=performance.now(),Ir(p)},{passive:!0})}i.addEventListener("click",()=>{xn&&(requestAnimationFrame(()=>Po.forEach(Ir)),setTimeout(()=>Po.forEach(Ir),450))});let Pd=p=>xn&&p instanceof Element?p.closest(".ccs-svet .ccs-karta:not([data-ccs-za])"):null,yl=(p,v)=>!!p&&(v>0?p.scrollHeight-p.scrollTop-p.clientHeight>Cd:p.scrollTop>2),Rm=()=>{let p=te[dn];return!p||!xn?null:p.typ==="cesta"?p.c.karty[p.c.i]:p.akt&&p.akt.matches(".ccs-karta")?p.akt:null},Id=!1,Ld=()=>{Id||(Id=!0,i.classList.add("ccs-swiped"))},sr=null,Io=!1,va=-1,Cm=(p,v,P)=>{let{i:k,ve:it}=ui(p,v),ot=p.length;if(it){let Mt=k+P;return Mt>=0&&Mt<ot}return P>0?k<ot:k>0};function Pm(p){if(kt.on){p===kt.dir&&(performance.now()-kt.t0)/kt.D>.5&&(kt.fronta=p);return}Sa(p,scrollY,Xt(),!0,0)}i.addEventListener("touchstart",p=>{if(sr=null,!K||!xn||!Lo()||p.touches.length!==1||!(p.target instanceof Element))return;let v=p.touches[0];sr={x:v.clientX,y:v.clientY,t0:performance.now(),sc:Pd(p.target),druh:"",hotovo:!1}},{passive:!0}),i.addEventListener("touchmove",p=>{let v=sr;if(!v)return;if(p.touches.length!==1){sr=null;return}let P=p.touches[0],k=P.clientX-v.x,it=P.clientY-v.y,ot=Math.abs(k),Mt=Math.abs(it);if(!v.druh){if(Math.max(ot,Mt)<6)return;ot>Mt?v.druh="strana":(v.dir=it<0?1:-1,v.druh=yl(v.sc,v.dir)?"text":Cm(Xt(),kt.on?kt.p1:scrollY,v.dir)?"patro":"web")}if(!(v.druh==="text"||v.druh==="web")&&(p.cancelable&&p.preventDefault(),!v.hotovo))if(v.druh==="strana"&&ot>=50&&ot>1.3*Mt){v.hotovo=!0;let fe=te[dn];fe&&fe.typ==="cesta"&&Ts(fe.c,fe.c.i+(k<0?1:-1))!==!1&&Ld()}else v.druh==="patro"&&Mt>=50&&Mt>1.3*ot&&(v.hotovo=!0,Io=!0,v.sc&&v.sc._st>v.t0-450||Pm(v.dir))},{passive:!1}),i.addEventListener("touchend",()=>{sr=null,Io=!1},{passive:!0}),i.addEventListener("touchcancel",()=>{sr=null},{passive:!0});let As=null;i.addEventListener("touchstart",p=>{let v=xn&&!K&&p.touches.length===1&&p.target instanceof Element&&p.target.closest("section.ccs-cesta"),P=v&&ze.find(k=>k.sec===v);As=P?{c:P,x:p.touches[0].clientX,y:p.touches[0].clientY}:null},{passive:!0}),i.addEventListener("touchend",p=>{if(!As)return;let v=p.changedTouches[0],P=v.clientX-As.x,k=v.clientY-As.y;Math.abs(P)>50&&Math.abs(P)>1.6*Math.abs(k)&&Ts(As.c,As.c.i+(P<0?1:-1)),As=null},{passive:!0});let Lr=u&&{domu:u.querySelector(".ccs-menu-domu"),domuOn:!1,pol:I.map(p=>{let v=u.querySelector(`li[data-region="${p.id}"]`),P=v&&v.querySelector(".ccs-menu-b");return P?{R:p,a:P,bar:v.querySelector(".ccs-menu-pr i"),on:!1,p:-1}:null}).filter(Boolean)},Dd=(p,v)=>{v?p.setAttribute("aria-current","true"):p.removeAttribute("aria-current")};function Im(p){if(!Lr)return;let v=I[Bn],P=Bn===0&&p===0;Lr.domu&&P!==Lr.domuOn&&(Lr.domuOn=P,Dd(Lr.domu,P));for(let k of Lr.pol){let it=!P&&k.R===v;if(it!==k.on&&(k.on=it,Dd(k.a,it)),it&&k.bar){let ot=pe((p-1)/Math.max(1,v.KARTY.length-1));Math.abs(ot-k.p)>.001&&(k.p=ot,k.bar.style.transform=`scaleX(${ot.toFixed(3)})`)}}}let Ud=p=>{let v=p&&i.querySelector("#"+CSS.escape(p));return v&&v.matches(".ccs-region")&&v.querySelector(".ccs-karta-region")||v},Nd=p=>{p.hasAttribute("tabindex")||p.setAttribute("tabindex","-1"),p.focus({preventScroll:!0})};function vl(p){kt.on=!1,kt.fronta=0,Cs(Od(p,parseFloat(getComputedStyle(p).scrollMarginTop)||0)),kt.st=null,kt.yk=-1,Nd(p)}function _l(p,v=!1){let P=te.findIndex(Mt=>Mt.el.contains(p));if(P<0){vl(p);return}let k=te[P],it=Xt(),ot=ke(it,kt.on?kt.p1:scrollY);if(kt.fronta=0,k.typ==="cesta"){let Mt=Math.max(0,k.c.karty.indexOf(p));P===dn?Ts(k.c,Mt):k.c.vstup=Mt}P===ot&&!v?!kt.on&&(scrollY<it[P].lo-2||scrollY>it[P].hi+2)&&_i(it[P].lo,.5,!0):!v&&Math.abs(P-ot)===1&&Lo()&&(K||!Dr)?(Le.used=!0,_i(it[P].lo,kn(it,ot,P),!1)):(kt.on=!1,Cs(it[P].lo),kt.st=it[P].lo,kt.yk=-1),ni=!0,requestAnimationFrame(()=>requestAnimationFrame(()=>Nd(p.inert&&k.typ==="cesta"?k.el:p)))}if(i.addEventListener("click",p=>{if(ce||p.defaultPrevented||p.button!==0||p.metaKey||p.ctrlKey||p.shiftKey||p.altKey)return;let v=p.target.closest('a[href^="#ccs-"]');if(!v||!i.contains(v))return;let P=Ud(decodeURIComponent(v.getAttribute("href").slice(1)));if(!P)return;p.preventDefault(),xn?_l(P):vl(P);let k=v.closest(".ccs-menu-reg");k&&k.classList.add("ccs-menu-zavri")}),u)for(let p of u.querySelectorAll(".ccs-menu-reg"))p.addEventListener("mouseleave",()=>p.classList.remove("ccs-menu-zavri")),p.addEventListener("focusout",v=>{p.contains(v.relatedTarget)||p.classList.remove("ccs-menu-zavri")});let kt={on:!1,p0:0,p1:0,t0:0,D:1,dobeh:!1,set:0,end:0,st:null,ts:0,yk:-1,est:0,dir:0,fronta:0},Le={t:-1e9,dir:0,r:[],peak:0,pad:!1,t0:0,used:!0,pix:!1},Rs={od:-1e9,do:-1e9},Od=(p,v)=>Math.round(scrollY+p.getBoundingClientRect().top-v),_a=()=>Math.max(12,.03*innerHeight);function Fd(p,v){let P=Math.abs(p),k=Math.sign(p),it=v-Le.t,ot=P/Math.max(8,Math.min(it,100)),Mt=Le.r,fe=Le.t<Rs.do&&v>Rs.od&&Rs.od-Le.t<250,De=it>200&&!fe||k!==Le.dir;if(!De&&Le.pad&&v-Le.t0>250&&P>=10){let bn=Mt[Mt.length-1]||0,Ve=Mt[Mt.length-2]||0,nn=Mt[Mt.length-3]||Ve;ot>bn&&bn>Ve&&ot>=1.8*Math.min(bn,Ve,nn)&&(De=!0)}return De&&(Le.r=[],Le.peak=0,Le.pad=!1,Le.t0=v,Le.used=!1,Le.pix=!1),Le.t=v,Le.dir=k,Le.r.push(ot),Le.r.length>6&&Le.r.shift(),ot>Le.peak?Le.peak=ot:ot<.6*Le.peak&&(Le.pad=!0),De}let Dr=bd&&!matchMedia("(any-pointer: fine)").matches,Ma=p=>{Dr=p,i.classList.contains("ccs-ruka")!==p&&i.classList.toggle("ccs-ruka",p)};Ma(Dr),addEventListener("touchstart",()=>{Ma(!0),Io=!1},{passive:!0,capture:!0}),addEventListener("pointerdown",p=>Ma(p.pointerType==="touch"),{passive:!0,capture:!0});for(let p of["wheel","keydown"])addEventListener(p,()=>Ma(!1),{passive:!0,capture:!0});let Lo=()=>is&&!ce,Cs=p=>{try{scrollTo({top:p,behavior:"instant"})}catch{scrollTo(0,p)}};function _i(p,v,P){let k=scrollY;if(p=Math.round(p),kt.dir=Math.sign(p-k),Math.abs(p-k)<2){Cs(p),kt.on=!1,kt.end=performance.now(),kt.st=p;return}Object.assign(kt,{on:!0,p0:k,p1:p,t0:performance.now(),D:v*1e3,dobeh:P,set:k}),ni=!0}function Lm(p){if(Math.abs(scrollY-kt.set)>60&&!(Dr&&Io)){kt.on=!1,kt.fronta=0,ni=!0;return}let v=pe((p-kt.t0)/kt.D),P=kt.dobeh?1-(1-v)**3:Js(v);if(kt.set=Math.round(Mn(kt.p0,kt.p1,P)),Cs(kt.set),ni=!0,v>=1){kt.on=!1,kt.end=p,kt.st=kt.p1;let k=kt.fronta;kt.fronta=0,k&&Lo()&&Sa(k,scrollY,Xt(),!0,0)}}function Ml(p,v,P){return v?(kt.est=(Le.r.length<=1?p:v>0?Math.max(kt.est,p):Math.min(kt.est,p))+v,(v>0?kt.est<P:kt.est>P)?(Le.pix=!0,!1):(Le.used=!0,_i(P,pe(.2+.5*Math.abs(P-p)/innerHeight,.25,.6),!0),!0)):!1}function Sa(p,v,P,k,it,ot=!1){if(!k)return!0;let Mt=_a(),fe=P.length,{i:De,ve:bn}=ui(P,v);if(bn){let Ve=P[De];if(p>0?v>=Ve.B-Mt:v<=Ve.A+Mt){let nn=De+p;return nn<0||nn>=fe?!1:ot&&Le.pix?(Le.used=!0,_i(p>0?Ve.B:Ve.A,.25,!0),!0):(Le.used=!0,_i(P[nn].lo,kn(P,De,nn),!1),!0)}return Ml(v,it,p>0?Ve.B:Ve.A)}if(p>0){if(De>=fe)return!1;if(De===0)return Ml(v,it,P[0].lo)}else{if(De===0)return!1;if(De>=fe)return Ml(v,it,P[fe-1].hi)}return Le.used=!0,_i(p>0?P[De].lo:P[De-1].hi,.6,!0),!0}let ba={t:-1e9,dir:0,r:[],peak:0,pad:!1,t0:0,used:!0,pix:!1},Ea=0;function Dm(p,v){let P={...Le};Object.assign(Le,ba);try{return Fd(p,v)}finally{Object.assign(ba,Le),Object.assign(Le,P)}}function Um(p){let v=te[dn];if(!xn||!v||v.typ!=="cesta")return!1;p.preventDefault();let P=p.deltaX*(p.deltaMode===1?33:p.deltaMode===2?innerWidth:1);return Dm(P,p.timeStamp||performance.now())&&(Ea=0),Ea+=P,!ba.used&&!kt.on&&Math.abs(Ea)>=24&&(ba.used=!0,Ts(v.c,v.c.i+Math.sign(Ea))),!0}i.addEventListener("wheel",p=>{if(!Lo()||p.ctrlKey)return;if(Math.abs(p.deltaX)>Math.abs(p.deltaY)){Um(p);return}let v=p.deltaY*(p.deltaMode===1?33:p.deltaMode===2?innerHeight:1),P=Math.sign(v);if(!P)return;let k=performance.now();k-rr>250&&k-Rs.do>50&&(Rs.od=rr,Rs.do=k);let it=Fd(v,p.timeStamp||k);if(kt.ts=k,kt.on){p.preventDefault(),it&&(Le.used=!0,P===kt.dir&&(k-kt.t0)/kt.D>.5&&(kt.fronta=P));return}if(!Le.used&&yl(Pd(p.target),P)){Le.pix=!0;return}Sa(P,scrollY,Xt(),!Le.used,v,!0)&&p.preventDefault()},{passive:!1}),document.addEventListener("keydown",p=>{if(!Lo()||p.defaultPrevented||p.altKey||p.ctrlKey||p.metaKey)return;let v=p.key,P=p.target instanceof Element?p.target:null;if(P&&P.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])'))return;let k=0,it=0;if(v==="ArrowDown"||v==="PageDown"||v===" "&&!p.shiftKey)k=1;else if(v==="ArrowUp"||v==="PageUp"||v===" "&&p.shiftKey)k=-1;else if(v==="ArrowRight"||v==="ArrowLeft")it=v==="ArrowRight"?1:-1;else return;if(v===" "&&P&&P.closest('button, summary, [role="button"]'))return;let ot=Xt(),Mt=kt.on?kt.p1:scrollY,fe=_a();if(Mt<ot[0].lo-fe||Mt>ot[ot.length-1].hi+fe)return;if(it){let nn=te[dn];xn&&nn&&nn.typ==="cesta"&&(p.preventDefault(),Ts(nn.c,nn.c.i+it));return}if(kt.on){p.preventDefault(),k===kt.dir&&(performance.now()-kt.t0)/kt.D>.5&&(kt.fronta=k);return}{let nn=Rm();if(yl(nn,k)){p.preventDefault(),nn.scrollBy({top:k*(v==="ArrowDown"||v==="ArrowUp"?100:nn.clientHeight*.75),behavior:"smooth"});return}}let{i:De,ve:bn}=ui(ot,Mt),Ve=ot[De];if(bn&&(k>0?Mt<Ve.B-fe:Mt>Ve.A+fe)){p.preventDefault();let nn=v==="ArrowDown"||v==="ArrowUp"?100:.85*(innerHeight-bt);_i(k>0?Math.min(Ve.B,Mt+nn):Math.max(Ve.A,Mt-nn),.35,!0);return}Sa(k,Mt,ot,!0,0)&&p.preventDefault()});function Nm(p){if(p-kt.ts<180)return;let v=Math.round(scrollY);if(v===kt.yk)return;kt.yk=v;let P=Xt(),k=_a(),{i:it,ve:ot}=ui(P,v);if(Dr&&Io&&kt.st!==null){let nn=P[ke(P,kt.st)];if(v<nn.lo-k||v>nn.hi+k){_i(nn.lo,.5,!0);return}}if(ot||it===0||it>=P.length){kt.st=v;return}let Mt=P[it-1],fe=P[it],De=kt.st,bn=De!==null&&De<=Mt.hi+k,Ve=De!==null&&De>=fe.lo-k;bn||Ve?_i(bn?fe.lo:Mt.hi,kn(P,it-1,it),!1):_i(v-Mt.hi<fe.lo-v?Mt.hi:fe.lo,.5,!0)}let wa=0,Sl=null,bl=!1,El=-1;function Om(){pt.step(wa),!bl&&pt.ready&&(bl=!0,i.classList.add("ccs-krystaly"));let p=wa<.9;p!==Sl&&(Sl=p,i.classList.toggle("ccs-v-uvodu",p));let v=+(1-xe(.04,.3,wa)).toFixed(3);if(v!==El){El=v;for(let P of l)P.style.opacity=v,P.style.visibility=v>0?"":"hidden"}}let wl=()=>!kt.on&&!ae.on&&!ae.busy&&!!Xe&&Xe.stoji,Bd=!1;function Fm(p){let v=t;if(v.pust(!0),v.dir<=0||kt.on)return;let P=Xt(),k=ke(P,scrollY);!te[k]||te[k].typ!=="uvod"||!P[k+1]||(Object.assign(Le,{t:v.t||p,t0:v.t0||p,dir:1,r:[],peak:0,pad:!1,used:!0,pix:!1}),_i(P[k+1].lo,kn(P,k,k+1),!1))}let is=!1,Do=0,rr=performance.now(),kd=!1,zd=!1;function Vd(p){if(!is)return;Do=requestAnimationFrame(Vd),p-rr>250&&(Rs.od=rr,Rs.do=p),ue=p-rr;let v=Math.min(.05,ue/1e3);rr=p,ae.on&&!ae.ceka&&!ae.busy&&(ae.el+=st()),kt.on?Lm(p):(K||!Dr)&&Nm(p),Em(p),t&&!t.hotovo&&Fm(p);{let it=wl();it!==Bd&&(Bd=it,i.classList.toggle("ccs-mapa-stoji",it))}if(ni){ni=!1;{let it=Xt(),ot=ke(it,kt.on?kt.p1:scrollY);ot!==dn&&Td(ot);let Mt=wn(te[ot]);Bn=Mt.reg,(!Xe||Bn===Xe.idx)&&(qi=Mt.SQ,yi=Mt.KD),Im(Mt.SQ),pt&&!K&&te[0].typ==="uvod"&&it.length>1&&(wa=pe((scrollY-it[0].lo)/Math.max(1,it[1].lo-it[0].lo)))}Xe&&Xe.flyU<.2&&(re=!0)}if(pt&&!K&&Om(),!Xe||ae.busy)return;ae.on?Bn===Xe.idx&&G(p):Bn!==Xe.idx&&!(I[Bn].chyba>p)&&T(p);let P=0;Xe.frame(p,v);let k=0;yi&&!ae.on&&Xe.klid&&p-kt.ts>600&&Ee(),ae.snap===1&&(ae.snap=2,tt(),setTimeout(Yt,0))}let or=(()=>{let p=location.hash&&decodeURIComponent(location.hash.slice(1)),v=p&&p.startsWith("ccs-")?Ud(p):null;if(v){let k=v.getBoundingClientRect();if(N||k.bottom>bt&&k.top<innerHeight)return{el:v,odkaz:!0}}if(scrollY<4)return null;let P=[...i.querySelectorAll(".ccs-uvod, .ccs-prehled, .ccs-karta")].find(k=>k.getBoundingClientRect().bottom>bt+1);return P?{el:P,y:P.getBoundingClientRect().top}:null})(),Tl=Pe("div",{class:"ccs-svet-obsah"});(a||o).before(Tt);let Al=(p,v)=>{let P=Pe("div",{class:"ccs-patro ccs-patro-"+v});return p.before(P),P.append(p),P},Hd=Al(o,"prehled");a&&te.push({el:a,akt:a,typ:"uvod"}),te.push({el:Hd,akt:o,typ:"prehled"});for(let p of I){te.push({el:Al(p.karta,"region"),akt:p.karta,typ:"region",R:p});let v=0;for(let P of p.CESTY){let k=P.sec.querySelector(".ccs-balicek-ovl");Object.assign(P,{R:p,base:v,karty:[P.karta,...P.mista],i:0,vstup:null,ovl:k,sipL:k&&k.querySelector(".ccs-sip-l"),sipR:k&&k.querySelector(".ccs-sip-r")}),v+=P.karty.length,ze.push(P);for(let it of P.karty)cn.set(it,P);oe&&P.sec.append(oe.cloneNode(!0)),te.push({el:P.sec,akt:P.sec,typ:"cesta",R:p,c:P})}p.BANDN=v,p.kamdal&&te.push({el:Al(p.kamdal,"kamdal"),akt:p.kamdal,typ:"kamdal",R:p})}{let p=i.querySelector(".ccs-zaver");p&&te.push({el:p,akt:p,typ:"zaver"})}Tl.append(...a?[a]:[],Hd,r,...d),u&&Tt.append(u),Tt.append(It,Tl),K&&a&&Tt.before(a),(pt||lt)&&!N&&i.classList.add("ccs-v-uvodu");let Ur=N?Pe("div",{class:"ccs-predobraz"}):null;if(Ur){let p=i.querySelector(".ccs-prehled .ccs-mapa-staticka img");if(p){let v=Pe("img",{alt:"",src:p.src});v.onload=()=>v.classList.add("ccs-on"),Ur.append(v)}S.before(Ur),i.classList.add("ccs-hop")}function Bm(p){let v=performance.now(),P=()=>{if(ce)return;if(Xe===p&&p.drew<2&&performance.now()-v<4e3){requestAnimationFrame(P);return}Ur.classList.add("ccs-pryc"),W=performance.now()+250,setTimeout(()=>{Ur.remove(),i.classList.remove("ccs-prijezd")},1e3);let k=()=>{Xe!==p||ae.on||ce||(!p.prilet||p.flyU>.12?Q():requestAnimationFrame(k))};requestAnimationFrame(k)};requestAnimationFrame(P)}i.classList.add("ccs-mapa-on");function km(p){if(K=p,kt.on=!1,kt.fronta=0,a&&(p?Tt.before(a):Tl.prepend(a)),p&&lt&&(lt.zastav(),lt=null),p){i.classList.remove("ccs-krystaly","ccs-v-uvodu"),Sl=null,bl=!1,El=-1;for(let v of l)v.style.opacity=v.style.visibility="";pt&&pt.step(1)}else!pt&&!lt&&c&&(pt=ga(i,c,Z));for(let v of Po)v.scrollTop&&(v.scrollTop=0),v.classList.remove("ccs-vic","ccs-cist-tma");sr=As=null,va=dn,ya(-1),zn(!0),tr=!1}let Gd="",zm=()=>[Math.max(1,It.clientWidth),Math.max(1,It.clientHeight),At?u.getBoundingClientRect().height:-1].join();function Uo(p=!1){if(ce)return;Ed()!==K&&km(!K),ut=Math.max(1,It.clientWidth),ht=Math.max(1,It.clientHeight),bt=parseFloat(getComputedStyle(It).top)||0,Ot=K?8:jt(ut),Tt.style.setProperty("--ccs-ol",Ot+"px");let v=!K||dn>=0&&(()=>{let P=Xt()[dn];return!!P&&scrollY>=P.lo-2&&scrollY<=P.hi+2})();if(h.style.setProperty("--ccs-vh",innerHeight+"px"),da(i,bt),K)At=null,me=8;else if(u){let P=u.getBoundingClientRect(),k=It.getBoundingClientRect(),it=(parseFloat(getComputedStyle(u).top)||bt)-bt;At=[P.left-k.left,it,P.right-k.left,it+P.height],me=Math.round(At[3]+10)}if(Nt=K?ht:0,Tt.style.setProperty("--ccs-sl",de(ut)+"px"),Tt.style.setProperty("--ccs-top",me+"px"),Tt.style.setProperty("--ccs-volno",Yn()+"px"),j.setSize(ut,ht,!1),pt&&!K&&pt.layout(ut,ht),Xe&&Xe.measure(),p!==!0&&on(),Gd=[ut,ht,At?At[3]-At[1]:-1].join(),v&&is&&!kt.on&&dn>=0){let P=Xt()[dn];P&&(scrollY<P.lo-2||scrollY>P.hi+2)&&(Cs(P.lo),kt.st=P.lo)}if(va>=0){let P=Xt(),k=is&&P[va];va=-1,k&&scrollY>=P[0].lo-2&&scrollY<=P[P.length-1].hi+2&&(Cs(k.lo),kt.st=k.lo)}ni=!0,re=!0}zn(!0),or?Uo():(Uo(!0),await js(),await Tr(vi()));let Wd=new ResizeObserver(()=>{zm()!==Gd&&Uo()});if(Wd.observe(It),u&&Wd.observe(u),or)if(or.odkaz)_l(or.el,!0);else{scrollBy(0,or.el.getBoundingClientRect().top-or.y);let p=Xt(),v=ke(p,scrollY);t&&te[v]&&te[v].typ==="uvod"&&scrollY>p[v].lo+4?t.dir=1:Cs(p[v].lo)}{{let v=Xt(),P=ke(v,scrollY);Td(P);let k=wn(te[P]);Bn=k.reg,qi=k.SQ,yi=k.KD,Cr=!1}let p=Bn;try{N&&(qd(),await Qe,p=Bn),await js();let v=await(p===hn?ve:Y(I[p])),P=await Tr(Ro(I[p],v));await P.zahratAsync(),await js(),N&&qe(I[p]),Xe=P,Xe.start(N?{from:null,inside:!1}:null),re=ni=!0,N&&Bm(P)}catch(v){throw ce=!0,is=!1,cancelAnimationFrame(Do),ya(-1),zn(!1),i.classList.remove("ccs-v-kamdal","ccs-krystaly","ccs-v-uvodu","ccs-hop"),N&&(Ur.remove(),i.classList.remove("ccs-mapa-on","ccs-prijezd"),i.classList.add("ccs-bez-mapy"),Cs(Od(or.el,bt+16))),v}nt(p),at(p)}function Xd(){ni=!0,kt.ts=performance.now()}function qd(){if(zd)return;zd=!0,addEventListener("scroll",Xd,{passive:!0}),addEventListener("resize",()=>{Xd(),Ed()!==K?Uo():requestAnimationFrame(Uo)},{passive:!0}),document.fonts&&document.fonts.status!=="loaded"&&document.fonts.ready.then(()=>{re=!0,on()});let p=()=>{let v=kd&&!document.hidden&&!ce;v!==is&&(is=v,v?(rr=performance.now(),re=!0,ni=!0,Do=requestAnimationFrame(Vd)):cancelAnimationFrame(Do))};new IntersectionObserver(v=>{kd=v[v.length-1].isIntersecting,p()},{rootMargin:"100px 0px"}).observe(Tt),document.addEventListener("visibilitychange",p)}lt&&(K?lt.zastav():(pt=lt,pt.presun(Z),pt.layout(ut,ht)),lt=null),qd()}var fS="vzhuru-do-rakouska";var pS='a[href], button, summary, [role="button"], input, select, textarea, [data-ccs-misto]';function _m(i){let t=i.dataset.embedId||fS,e=[...i.querySelectorAll(".ccs-prehled, .ccs-karta-region, .ccs-cesta, .ccs-kamdal")],n=e.length,s={},r=new Set,o=0,a=0,c=-1,l=0,u=!1,h=!1,f=()=>performance.now(),g=C=>Math.max(0,Math.round((f()-C)/100)/10),_=C=>{try{let J=window.dataLayer;J&&typeof J.push=="function"&&J.push({...C,embed_id:t})}catch{}},E=()=>{s.v||(s.v=1,o=f(),_({event:"cc_embed_view"}))},x=()=>{if(s.i)return;s.i=1,a=f();let C={event:"cc_embed_interact"};s.v&&(C.seconds_to_interact=g(o)),_(C)},d=()=>{if(s.c)return;s.c=1;let C={event:"cc_embed_complete"};s.i?C.seconds=g(a):s.v&&(C.seconds=g(o)),_(C)},I=()=>parseFloat(getComputedStyle(i).getPropertyValue("--cc-header-h"))||0;function L(C){let J=i.querySelector(".ccs-aktivni:is(.ccs-uvod, .ccs-prehled, .ccs-karta-region, .ccs-cesta, .ccs-kamdal, .ccs-zaver)");if(J)return e.indexOf(J);let Y=C+(innerHeight-C)/2;for(let nt=0;nt<n;nt++){let gt=e[nt].getBoundingClientRect();if(gt.height>0&&gt.top<=Y&&gt.bottom>Y)return nt}return-1}function w(){l=0;let C=L(I());if(C!==c){X(C);return}C<0||r.has(C)||(r.add(C),_({event:"cc_embed_step",step:C+1,steps_total:n}),C===n-1&&(u=!0),u&&r.size>=3&&d())}function X(C){c=C,clearTimeout(l),l=C>=0&&!r.has(C)?setTimeout(w,700):0}function O(){h=!1;let C=I(),J=innerHeight-C;if(J<=0)return;if(!s.v){let nt=i.getBoundingClientRect();Math.min(nt.bottom,innerHeight)-Math.max(nt.top,C)>=.3*Math.min(J,nt.height)&&E()}let Y=L(C);Y!==c&&X(Y)}let F=()=>{h||(h=!0,requestAnimationFrame(O))};addEventListener("scroll",F,{passive:!0}),addEventListener("resize",F,{passive:!0}),document.readyState==="complete"?F():addEventListener("load",F,{once:!0}),F();let z=null,A=C=>{if(C.type==="pointerdown"&&(z=C.pointerType==="mouse"?null:[C.clientX,C.clientY]),s.i||!(C.target instanceof Element))return;let J=C.target.closest(pS);!J||!i.contains(J)||C.type==="keydown"&&!(C.key==="Enter"||C.key===" "&&!J.matches("a[href]"))||C.type==="pointerdown"&&(C.pointerType!=="mouse"||C.button)||C.type==="pointerup"&&C.pointerType!=="mouse"&&z&&Math.hypot(C.clientX-z[0],C.clientY-z[1])>10||x()};for(let C of["pointerdown","pointerup","click","keydown"])i.addEventListener(C,A,!0);i.addEventListener("ccs-akce",x);let b=C=>{if(C.type==="auxclick"&&C.button!==1)return;let J=C.target instanceof Element&&C.target.closest("a[href]");if(!J||!i.contains(J))return;let Y;try{Y=new URL(J.href,location.href)}catch{return}!/^https?:$/.test(Y.protocol)||Y.host===location.host||(x(),_({event:"cc_embed_link",link_url:Y.href}))};i.addEventListener("click",b,!0),i.addEventListener("auxclick",b,!0)}var Mm=document.querySelector(".cc-special");Mm&&mS(Mm);function mS(i){i.classList.add("ccs-js"),gS(i),da(i);{let n=innerWidth;addEventListener("resize",()=>{i.classList.contains("ccs-mapa-on")||innerWidth===n&&matchMedia("(max-width: 719px)").matches||(n=innerWidth,da(i))},{passive:!0})}bS(i),ES(i),SS(i),wS(i),TS(i);try{_m(i)}catch(n){console.error("Vzh\u016Fru do Rakouska: m\u011B\u0159en\xED se nespustilo",n)}let t=yS(i),e=_S(i);vS(async()=>{if(!await MS()){t.pust(!1),i.classList.remove("ccs-prijezd"),i.classList.add("ccs-bez-mapy");return}vm(i,t,e).catch(n=>{t.pust(!1),console.error("Vzh\u016Fru do Rakouska: mapa se nespustila",n),i.classList.remove("ccs-mapa-on","ccs-prijezd"),i.classList.add("ccs-bez-mapy")})})}function gS(i){let t=decodeURIComponent(location.hash.slice(1)),e=t.startsWith("ccs-")&&i.querySelector("#"+CSS.escape(t));if(!e||!e.closest(".ccs-region")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let n=e.getBoundingClientRect(),s=performance.getEntriesByType&&performance.getEntriesByType("navigation")[0];(n.bottom>0&&n.top<innerHeight||scrollY<4||s&&s.type==="reload")&&i.classList.add("ccs-prijezd")}var xS=1500;function yS(i){let t=i.querySelector(".ccs-uvod"),e={dir:0,dy:0,t:0,t0:0,hotovo:!1,cas:0,pust(){}};if(!t||matchMedia("(prefers-reduced-motion: reduce)").matches)return e.hotovo=!0,e;let n=()=>{let a=t.getBoundingClientRect();return a.top>-4&&a.top<innerHeight*.5},s=(a,c)=>{a.preventDefault(),e.dir=1,e.dy+=c,e.cas||(e.cas=setTimeout(()=>e.pust(!1),xS));let l=a.timeStamp||performance.now();e.t0||(e.t0=l),e.t=l},r=a=>{e.hotovo||a.ctrlKey||a.deltaY<=0||Math.abs(a.deltaX)>Math.abs(a.deltaY)||!n()||s(a,a.deltaY*(a.deltaMode===1?33:a.deltaMode===2?innerHeight:1))},o=a=>{e.hotovo||a.defaultPrevented||a.altKey||a.ctrlKey||a.metaKey||a.target instanceof Element&&a.target.closest("input, textarea, select, button, summary, [contenteditable]")||(a.key==="ArrowDown"||a.key==="PageDown"||a.key===" "&&!a.shiftKey)&&n()&&s(a,innerHeight*.8)};return i.addEventListener("wheel",r,{passive:!1}),document.addEventListener("keydown",o),e.pust=a=>{e.hotovo||(e.hotovo=!0,clearTimeout(e.cas),i.removeEventListener("wheel",r),document.removeEventListener("keydown",o),!a&&e.dy&&(scrollBy(0,e.dy),e.dir=0,e.dy=0))},e}function vS(i){let t=!1,e=()=>{t||(t=!0,i())},n=()=>{requestAnimationFrame(()=>setTimeout(e,0)),setTimeout(e,500)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",n,{once:!0}):n()}function _S(i){let t=i.querySelector(".ccs-uvod .ccs-uvod-foto img");if(!t||matchMedia("(prefers-reduced-motion: reduce)").matches||matchMedia("(max-width: 719px)").matches)return null;try{let e=ga(i,t,null);return e.samostatne(),e}catch(e){return console.error("Vzh\u016Fru do Rakouska: sn\xEDh v \xFAvodu se nespustil",e),null}}async function MS(){if(matchMedia("(prefers-reduced-motion: reduce)").matches||typeof createImageBitmap!="function")return!1;if(await hm())return!0;try{let i=document.createElement("canvas").getContext("webgl2");if(!i)return!1;let t=i.getExtension("WEBGL_lose_context");return t&&t.loseContext(),!0}catch{return!1}}function SS(i){let t=[...i.querySelectorAll(".ccs-cisla")];if(!t.length)return;let e=s=>{s.classList.remove("ccs-cisla-2");let r=[...s.querySelectorAll("li > span")].some(o=>o.offsetHeight>parseFloat(getComputedStyle(o).lineHeight)*1.5);s.classList.toggle("ccs-cisla-2",r)},n=()=>t.forEach(e);if(n(),document.fonts&&document.fonts.ready.then(n),"ResizeObserver"in window){let s=new WeakMap,r=new ResizeObserver(o=>{for(let a of o){let c=Math.round(a.contentRect.width);s.get(a.target)!==c&&(s.set(a.target,c),e(a.target))}});t.forEach(o=>r.observe(o))}else addEventListener("resize",n,{passive:!0})}function bS(i){for(let t of i.querySelectorAll("[data-ccs-sbalit]")){let e=t.querySelector(".ccs-box-t"),n=t.querySelector(".ccs-sbal-tx");if(!e||!n||!n.id)continue;let s=document.createElement("span");s.className="ccs-sbal-sip",s.setAttribute("aria-hidden","true"),s.innerHTML='<svg class="ccs-ik" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6"/></svg>',t.append(s),t.classList.add("ccs-sbal"),e.tabIndex=0,e.setAttribute("role","button"),e.setAttribute("aria-expanded","false"),e.setAttribute("aria-controls",n.id);let r=()=>{let o=!t.classList.contains("ccs-otevreno");n.style.maxHeight=n.offsetHeight+"px",t.classList.toggle("ccs-otevreno",o),e.setAttribute("aria-expanded",String(o)),n.offsetHeight,n.style.maxHeight=o?n.scrollHeight+"px":""};t.addEventListener("click",o=>{o.target.closest("a")||r()}),e.addEventListener("keydown",o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),o.stopPropagation(),r())})}}function ES(i){for(let t of i.querySelectorAll("a[data-ccs-video]"))t.setAttribute("aria-expanded","false"),t.addEventListener("click",e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;e.preventDefault();let n=t.nextElementSibling;if(n&&n.classList.contains("ccs-video")){n.remove(),t.setAttribute("aria-expanded","false");return}let s=document.createElement("div");s.className="ccs-video";let r=document.createElement("iframe");r.src=t.dataset.ccsVideo,r.title=t.textContent.trim(),r.loading="lazy",r.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",r.allowFullscreen=!0,r.referrerPolicy="strict-origin-when-cross-origin",s.append(r),t.after(s),t.setAttribute("aria-expanded","true");let o=t.closest(".ccs-karta");if(o&&o.scrollHeight>o.clientHeight+1){let a=o.getBoundingClientRect(),c=s.getBoundingClientRect(),l=c.bottom-a.bottom+60;l>0&&o.scrollBy({top:Math.min(l,c.top-a.top-8),behavior:"smooth"})}})}function wS(i){if(!("MutationObserver"in window)||!("IntersectionObserver"in window))return;let t=matchMedia("(prefers-reduced-motion: reduce)"),e=new WeakMap,n=new WeakSet,s=c=>c.classList.contains("ccs-aktivni"),r=c=>{if(n.has(c)||c.classList.contains("ccs-dl-hop")||!s(c)||!e.get(c)||t.matches)return;let l=c.querySelector(".ccs-dve"),u=performance.now(),h=null,f=0,g=u;n.add(c);let _=E=>{if(!s(c)||!e.get(c)){n.delete(c);return}let x=l.getBoundingClientRect().top;h!==null&&Math.abs(x-h)<.5?f++:(f=0,g=E),h=x;let d=!i.classList.contains("ccs-mapa-on")||i.classList.contains("ccs-mapa-stoji");if((f<2||E-g<120||!d)&&E-u<8e3){requestAnimationFrame(_);return}n.delete(c),c.classList.add("ccs-dl-hop")};requestAnimationFrame(_)},o=new IntersectionObserver(c=>{for(let l of c){let u=l.target.closest(".ccs-karta-region");e.set(u,l.intersectionRatio>=.95),r(u)}},{threshold:[0,.95]}),a=new MutationObserver(c=>{for(let l of c){let u=l.target;s(u)?r(u):u.classList.contains("ccs-dl-hop")&&u.classList.remove("ccs-dl-hop")}});for(let c of i.querySelectorAll("article.ccs-karta-region")){let l=c.querySelector(".ccs-dve");!l||!l.querySelector("a.ccs-dlazdice")||(o.observe(l),a.observe(c,{attributes:!0,attributeFilter:["class"]}))}}function TS(i){let t=i.querySelector(".ccs-uvod-foto"),e=i.querySelector(".ccs-uvod-box"),n=i.querySelector(".ccs-uvod");if(!t||!e||!n||!t.querySelector(".ccs-kredit")||!("ResizeObserver"in window))return;let s=matchMedia("(max-width: 719px)"),r=()=>{if(!s.matches){t.style.removeProperty("--ccs-kr-b");return}let a=t.getBoundingClientRect(),c=e.getBoundingClientRect();a.height&&t.style.setProperty("--ccs-kr-b",Math.round(Math.max(10,Math.min(a.height-32,a.bottom-c.top+10)))+"px")},o=new ResizeObserver(r);o.observe(n),o.observe(e),s.addEventListener&&s.addEventListener("change",r),r()}
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
