var ug=0,tf=1,dg=2;var Oc=1,fg=2,is=3,Ds=0,Xn=1,Li=2,Is=0,Yr=1,ef=2,nf=3,sf=4,pg=5,rr=100,mg=101,gg=102,xg=103,vg=104,_g=200,yg=201,Mg=202,Sg=203,mh=204,gh=205,bg=206,Eg=207,wg=208,Tg=209,Ag=210,Rg=211,Cg=212,Pg=213,Ig=214,xh=0,vh=1,_h=2,Jr=3,yh=4,Mh=5,Sh=6,bh=7,up=0,Lg=1,Dg=2,Ls=0,Ug=1,Ng=2,Og=3,Lu=4,Fg=5,Bg=6,kg=7;var dp=300,jr=301,Qr=302,Eh=303,wh=304,Fc=306,Th=1e3,ar=1001,Ah=1002,mi=1003,zg=1004;var Sa=1005;var bi=1006,kl=1007;var rs=1008;var ls=1009,fp=1010,pp=1011,Oo=1012,Du=1013,cr=1014,Gi=1015,Vo=1016,Uu=1017,Nu=1018,to=1020,mp=35902,gp=1021,xp=1022,pi=1023,vp=1024,_p=1025,Kr=1026,eo=1027,Ou=1028,Fu=1029,yp=1030,Bu=1031;var ku=1033,Ja=33776,ja=33777,Qa=33778,tc=33779,Rh=35840,Ch=35841,Ph=35842,Ih=35843,Lh=36196,Dh=37492,Uh=37496,Nh=37808,Oh=37809,Fh=37810,Bh=37811,kh=37812,zh=37813,Vh=37814,Hh=37815,Gh=37816,Wh=37817,Xh=37818,qh=37819,Yh=37820,Kh=37821,ec=36492,Zh=36494,$h=36495,Mp=36283,Jh=36284,jh=36285,Qh=36286;var nc=2300,tu=2301,zl=2302,rf=2400,of=2401,af=2402;var Vg=3200,Hg=3201;var Sp=0,Gg=1,Di="",Gn="srgb",so="srgb-linear",Bc="linear",on="srgb";var Ar=7680;var cf=519,Wg=512,Xg=513,qg=514,bp=515,Yg=516,Kg=517,Zg=518,$g=519,eu=35044;var lf="300 es",os=2e3,ic=2001,Us=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hf=1234567,Do=Math.PI/180,Fo=180/Math.PI;function as(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]+"-"+Vn[t&255]+Vn[t>>8&255]+"-"+Vn[t>>16&15|64]+Vn[t>>24&255]+"-"+Vn[e&63|128]+Vn[e>>8&255]+"-"+Vn[e>>16&255]+Vn[e>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function Wn(i,t,e){return Math.max(t,Math.min(e,i))}function zu(i,t){return(i%t+t)%t}function Jg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function jg(i,t,e){return i!==t?(e-i)/(t-i):0}function Uo(i,t,e){return(1-e)*i+e*t}function Qg(i,t,e,n){return Uo(i,t,1-Math.exp(-e*n))}function t0(i,t=1){return t-Math.abs(zu(i,t*2)-t)}function e0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function n0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function i0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function s0(i,t){return i+Math.random()*(t-i)}function r0(i){return i*(.5-Math.random())}function o0(i){i!==void 0&&(hf=i);let t=hf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function a0(i){return i*Do}function c0(i){return i*Fo}function l0(i){return(i&i-1)===0&&i!==0}function h0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function u0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function d0(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),x=r((n-t)/2),v=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*v,c*x,o*l);break;case"YXY":i.set(c*x,o*h,c*v,o*l);break;case"ZYZ":i.set(c*v,c*x,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ui(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ep={DEG2RAD:Do,RAD2DEG:Fo,generateUUID:as,clamp:Wn,euclideanModulo:zu,mapLinear:Jg,inverseLerp:jg,lerp:Uo,damp:Qg,pingpong:t0,smoothstep:e0,smootherstep:n0,randInt:i0,randFloat:s0,randFloatSpread:r0,seededRandom:o0,degToRad:a0,radToDeg:c0,isPowerOfTwo:l0,ceilPowerOfTwo:h0,floorPowerOfTwo:u0,setQuaternionFromProperEuler:d0,normalize:en,denormalize:Ui},we=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Te=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],x=n[5],v=n[8],S=s[0],p=s[3],d=s[6],R=s[1],L=s[4],T=s[7],Y=s[2],O=s[5],F=s[8];return r[0]=a*S+o*R+c*Y,r[3]=a*p+o*L+c*O,r[6]=a*d+o*T+c*F,r[1]=l*S+h*R+u*Y,r[4]=l*p+h*L+u*O,r[7]=l*d+h*T+u*F,r[2]=f*S+x*R+v*Y,r[5]=f*p+x*L+v*O,r[8]=f*d+x*T+v*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,x=l*r-a*c,v=e*u+n*f+s*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/v;return t[0]=u*S,t[1]=(s*l-h*n)*S,t[2]=(o*n-s*a)*S,t[3]=f*S,t[4]=(h*e-s*c)*S,t[5]=(s*r-o*e)*S,t[6]=x*S,t[7]=(n*c-l*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Vl.makeScale(t,e)),this}rotate(t){return this.premultiply(Vl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vl=new Te;function wp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function sc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function f0(){let i=sc("canvas");return i.style.display="block",i}var uf={};function Io(i){i in uf||(uf[i]=!0,console.warn(i))}function p0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function m0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function g0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ge={enabled:!0,workingColorSpace:so,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===on&&(i.r=cs(i.r),i.g=cs(i.g),i.b=cs(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===on&&(i.r=Zr(i.r),i.g=Zr(i.g),i.b=Zr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Di?Bc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var df=[.64,.33,.3,.6,.15,.06],ff=[.2126,.7152,.0722],pf=[.3127,.329],mf=new Te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gf=new Te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ge.define({[so]:{primaries:df,whitePoint:pf,transfer:Bc,toXYZ:mf,fromXYZ:gf,luminanceCoefficients:ff,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:df,whitePoint:pf,transfer:on,toXYZ:mf,fromXYZ:gf,luminanceCoefficients:ff,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}});var Rr,nu=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Rr===void 0&&(Rr=sc("canvas")),Rr.width=t.width,Rr.height=t.height;let n=Rr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Rr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=cs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(cs(e[n]/255)*255):e[n]=cs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},x0=0,rc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=as(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hl(s[a].image)):r.push(Hl(s[a]))}else r=Hl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var v0=0,qn=class i extends Us{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ar,s=ar,r=bi,a=rs,o=pi,c=ls,l=i.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=as(),this.name="",this.source=new rc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Th:t.x=t.x-Math.floor(t.x);break;case ar:t.x=t.x<0?0:1;break;case Ah:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Th:t.y=t.y-Math.floor(t.y);break;case ar:t.y=t.y<0?0:1;break;case Ah:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=dp;qn.DEFAULT_ANISOTROPY=1;var We=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],x=c[5],v=c[9],S=c[2],p=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-S)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+S)<.1&&Math.abs(v+p)<.1&&Math.abs(l+x+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(l+1)/2,T=(x+1)/2,Y=(d+1)/2,O=(h+f)/4,F=(u+S)/4,G=(v+p)/4;return L>T&&L>Y?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=O/n,r=F/n):T>Y?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=O/s,r=G/s):Y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(Y),n=F/r,s=G/r),this.set(n,s,r,e),this}let R=Math.sqrt((p-v)*(p-v)+(u-S)*(u-S)+(f-h)*(f-h));return Math.abs(R)<.001&&(R=1),this.x=(p-v)/R,this.y=(u-S)/R,this.z=(f-h)/R,this.w=Math.acos((l+x+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},iu=class extends Us{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new qn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new rc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hs=class extends iu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},oc=class extends qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mi,this.minFilter=mi,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var su=class extends qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mi,this.minFilter=mi,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ns=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],x=r[a+1],v=r[a+2],S=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=x,t[e+2]=v,t[e+3]=S;return}if(u!==S||c!==f||l!==x||h!==v){let p=1-o,d=c*f+l*x+h*v+u*S,R=d>=0?1:-1,L=1-d*d;if(L>Number.EPSILON){let Y=Math.sqrt(L),O=Math.atan2(Y,d*R);p=Math.sin(p*O)/Y,o=Math.sin(o*O)/Y}let T=o*R;if(c=c*p+f*T,l=l*p+x*T,h=h*p+v*T,u=u*p+S*T,p===1-o){let Y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=Y,l*=Y,h*=Y,u*=Y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],x=r[a+2],v=r[a+3];return t[e]=o*v+h*u+c*x-l*f,t[e+1]=c*v+h*f+l*u-o*x,t[e+2]=l*v+h*x+o*f-c*u,t[e+3]=h*v-o*u-c*f-l*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),x=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*x*v,this._y=l*x*u-f*h*v,this._z=l*h*v+f*x*u,this._w=l*h*u-f*x*v;break;case"YXZ":this._x=f*h*u+l*x*v,this._y=l*x*u-f*h*v,this._z=l*h*v-f*x*u,this._w=l*h*u+f*x*v;break;case"ZXY":this._x=f*h*u-l*x*v,this._y=l*x*u+f*h*v,this._z=l*h*v+f*x*u,this._w=l*h*u-f*x*v;break;case"ZYX":this._x=f*h*u-l*x*v,this._y=l*x*u+f*h*v,this._z=l*h*v-f*x*u,this._w=l*h*u+f*x*v;break;case"YZX":this._x=f*h*u+l*x*v,this._y=l*x*u+f*h*v,this._z=l*h*v-f*x*u,this._w=l*h*u-f*x*v;break;case"XZY":this._x=f*h*u-l*x*v,this._y=l*x*u-f*h*v,this._z=l*h*v+f*x*u,this._w=l*h*u+f*x*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let x=.5/Math.sqrt(f+1);this._w=.25/x,this._x=(h-c)*x,this._y=(r-l)*x,this._z=(a-s)*x}else if(n>o&&n>u){let x=2*Math.sqrt(1+n-o-u);this._w=(h-c)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+l)/x}else if(o>u){let x=2*Math.sqrt(1+o-n-u);this._w=(r-l)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(c+h)/x}else{let x=2*Math.sqrt(1+u-n-o);this._w=(a-s)/x,this._x=(r+l)/x,this._y=(c+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let x=1-e;return this._w=x*a+e*this._w,this._x=x*n+e*this._x,this._y=x*s+e*this._y,this._z=x*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gl.copy(this).projectOnVector(t),this.sub(Gl)}reflect(t){return this.sub(Gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gl=new V,xf=new Ns,oi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ci):Ci.fromBufferAttribute(r,a),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)),ba.applyMatrix4(t.matrixWorld),this.union(ba)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(So),Ea.subVectors(this.max,So),Cr.subVectors(t.a,So),Pr.subVectors(t.b,So),Ir.subVectors(t.c,So),bs.subVectors(Pr,Cr),Es.subVectors(Ir,Pr),js.subVectors(Cr,Ir);let e=[0,-bs.z,bs.y,0,-Es.z,Es.y,0,-js.z,js.y,bs.z,0,-bs.x,Es.z,0,-Es.x,js.z,0,-js.x,-bs.y,bs.x,0,-Es.y,Es.x,0,-js.y,js.x,0];return!Wl(e,Cr,Pr,Ir,Ea)||(e=[1,0,0,0,1,0,0,0,1],!Wl(e,Cr,Pr,Ir,Ea))?!1:(wa.crossVectors(bs,Es),e=[wa.x,wa.y,wa.z],Wl(e,Cr,Pr,Ir,Ea))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ji=[new V,new V,new V,new V,new V,new V,new V,new V],Ci=new V,ba=new oi,Cr=new V,Pr=new V,Ir=new V,bs=new V,Es=new V,js=new V,So=new V,Ea=new V,wa=new V,Qs=new V;function Wl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qs.fromArray(i,r);let o=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),c=t.dot(Qs),l=e.dot(Qs),h=n.dot(Qs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var _0=new oi,bo=new V,Xl=new V,Ei=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bo.subVectors(t,this.center);let e=bo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(bo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bo.copy(t.center).add(Xl)),this.expandByPoint(bo.copy(t.center).sub(Xl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qi=new V,ql=new V,Ta=new V,ws=new V,Yl=new V,Aa=new V,Kl=new V,ac=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ql.copy(t).add(e).multiplyScalar(.5),Ta.copy(e).sub(t).normalize(),ws.copy(this.origin).sub(ql);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ta),o=ws.dot(this.direction),c=-ws.dot(Ta),l=ws.lengthSq(),h=Math.abs(1-a*a),u,f,x,v;if(h>0)if(u=a*c-o,f=a*o-c,v=r*h,u>=0)if(f>=-v)if(f<=v){let S=1/h;u*=S,f*=S,x=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),x=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),x=-u*u+f*(f+2*c)+l;else f<=-v?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),x=-u*u+f*(f+2*c)+l):f<=v?(u=0,f=Math.min(Math.max(-r,-c),r),x=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),x=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),x=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ql).addScaledVector(Ta,f),x}intersectSphere(t,e){Qi.subVectors(t.center,this.origin);let n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,n,s,r){Yl.subVectors(e,t),Aa.subVectors(n,t),Kl.crossVectors(Yl,Aa);let a=this.direction.dot(Kl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ws.subVectors(this.origin,t);let c=o*this.direction.dot(Aa.crossVectors(ws,Aa));if(c<0)return null;let l=o*this.direction.dot(Yl.cross(ws));if(l<0||c+l>a)return null;let h=-o*ws.dot(Kl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class i{constructor(t,e,n,s,r,a,o,c,l,h,u,f,x,v,S,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,x,v,S,p)}set(t,e,n,s,r,a,o,c,l,h,u,f,x,v,S,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=x,d[7]=v,d[11]=S,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Lr.setFromMatrixColumn(t,0).length(),r=1/Lr.setFromMatrixColumn(t,1).length(),a=1/Lr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,x=a*u,v=o*h,S=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=x+v*l,e[5]=f-S*l,e[9]=-o*c,e[2]=S-f*l,e[6]=v+x*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,x=c*u,v=l*h,S=l*u;e[0]=f+S*o,e[4]=v*o-x,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=x*o-v,e[6]=S+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,x=c*u,v=l*h,S=l*u;e[0]=f-S*o,e[4]=-a*u,e[8]=v+x*o,e[1]=x+v*o,e[5]=a*h,e[9]=S-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,x=a*u,v=o*h,S=o*u;e[0]=c*h,e[4]=v*l-x,e[8]=f*l+S,e[1]=c*u,e[5]=S*l+f,e[9]=x*l-v,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,x=a*l,v=o*c,S=o*l;e[0]=c*h,e[4]=S-f*u,e[8]=v*u+x,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=x*u+v,e[10]=f-S*u}else if(t.order==="XZY"){let f=a*c,x=a*l,v=o*c,S=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+S,e[5]=a*h,e[9]=x*u-v,e[2]=v*u-x,e[6]=o*h,e[10]=S*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(y0,t,M0)}lookAt(t,e,n){let s=this.elements;return di.subVectors(t,e),di.lengthSq()===0&&(di.z=1),di.normalize(),Ts.crossVectors(n,di),Ts.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Ts.crossVectors(n,di)),Ts.normalize(),Ra.crossVectors(di,Ts),s[0]=Ts.x,s[4]=Ra.x,s[8]=di.x,s[1]=Ts.y,s[5]=Ra.y,s[9]=di.y,s[2]=Ts.z,s[6]=Ra.z,s[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],x=n[13],v=n[2],S=n[6],p=n[10],d=n[14],R=n[3],L=n[7],T=n[11],Y=n[15],O=s[0],F=s[4],G=s[8],A=s[12],w=s[1],P=s[5],j=s[9],$=s[13],it=s[2],lt=s[6],J=s[10],wt=s[14],ot=s[3],Nt=s[7],Wt=s[11],Qt=s[15];return r[0]=a*O+o*w+c*it+l*ot,r[4]=a*F+o*P+c*lt+l*Nt,r[8]=a*G+o*j+c*J+l*Wt,r[12]=a*A+o*$+c*wt+l*Qt,r[1]=h*O+u*w+f*it+x*ot,r[5]=h*F+u*P+f*lt+x*Nt,r[9]=h*G+u*j+f*J+x*Wt,r[13]=h*A+u*$+f*wt+x*Qt,r[2]=v*O+S*w+p*it+d*ot,r[6]=v*F+S*P+p*lt+d*Nt,r[10]=v*G+S*j+p*J+d*Wt,r[14]=v*A+S*$+p*wt+d*Qt,r[3]=R*O+L*w+T*it+Y*ot,r[7]=R*F+L*P+T*lt+Y*Nt,r[11]=R*G+L*j+T*J+Y*Wt,r[15]=R*A+L*$+T*wt+Y*Qt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],x=t[14],v=t[3],S=t[7],p=t[11],d=t[15];return v*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*x-n*c*x)+S*(+e*c*x-e*l*f+r*a*f-s*a*x+s*l*h-r*c*h)+p*(+e*l*u-e*o*x-r*a*u+n*a*x+r*o*h-n*l*h)+d*(-s*o*h-e*c*u+e*o*f+s*a*u-n*a*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],x=t[11],v=t[12],S=t[13],p=t[14],d=t[15],R=u*p*l-S*f*l+S*c*x-o*p*x-u*c*d+o*f*d,L=v*f*l-h*p*l-v*c*x+a*p*x+h*c*d-a*f*d,T=h*S*l-v*u*l+v*o*x-a*S*x-h*o*d+a*u*d,Y=v*u*c-h*S*c-v*o*f+a*S*f+h*o*p-a*u*p,O=e*R+n*L+s*T+r*Y;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/O;return t[0]=R*F,t[1]=(S*f*r-u*p*r-S*s*x+n*p*x+u*s*d-n*f*d)*F,t[2]=(o*p*r-S*c*r+S*s*l-n*p*l-o*s*d+n*c*d)*F,t[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*x-n*c*x)*F,t[4]=L*F,t[5]=(h*p*r-v*f*r+v*s*x-e*p*x-h*s*d+e*f*d)*F,t[6]=(v*c*r-a*p*r-v*s*l+e*p*l+a*s*d-e*c*d)*F,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*x+e*c*x)*F,t[8]=T*F,t[9]=(v*u*r-h*S*r-v*n*x+e*S*x+h*n*d-e*u*d)*F,t[10]=(a*S*r-v*o*r+v*n*l-e*S*l-a*n*d+e*o*d)*F,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*x-e*o*x)*F,t[12]=Y*F,t[13]=(h*S*s-v*u*s+v*n*f-e*S*f-h*n*p+e*u*p)*F,t[14]=(v*o*s-a*S*s-v*n*c+e*S*c+a*n*p-e*o*p)*F,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*f+e*o*f)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,x=r*h,v=r*u,S=a*h,p=a*u,d=o*u,R=c*l,L=c*h,T=c*u,Y=n.x,O=n.y,F=n.z;return s[0]=(1-(S+d))*Y,s[1]=(x+T)*Y,s[2]=(v-L)*Y,s[3]=0,s[4]=(x-T)*O,s[5]=(1-(f+d))*O,s[6]=(p+R)*O,s[7]=0,s[8]=(v+L)*F,s[9]=(p-R)*F,s[10]=(1-(f+S))*F,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Lr.set(s[0],s[1],s[2]).length(),a=Lr.set(s[4],s[5],s[6]).length(),o=Lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pi.copy(this);let l=1/r,h=1/a,u=1/o;return Pi.elements[0]*=l,Pi.elements[1]*=l,Pi.elements[2]*=l,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=u,Pi.elements[9]*=u,Pi.elements[10]*=u,e.setFromRotationMatrix(Pi),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=os){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),x,v;if(o===os)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ic)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=os){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*l,x=(n+s)*h,v,S;if(o===os)v=(a+r)*u,S=-2*u;else if(o===ic)v=r*u,S=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-x,c[2]=0,c[6]=0,c[10]=S,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Lr=new V,Pi=new Je,y0=new V(0,0,0),M0=new V(1,1,1),Ts=new V,Ra=new V,di=new V,vf=new Je,_f=new Ns,Wi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(Wn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Wn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,x),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Wn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,x),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Wn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-Wn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _f.setFromEuler(this),this.setFromQuaternion(_f,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";var cc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},S0=0,yf=new V,Dr=new Ns,ts=new Je,Ca=new V,Eo=new V,b0=new V,E0=new Ns,Mf=new V(1,0,0),Sf=new V(0,1,0),bf=new V(0,0,1),Ef={type:"added"},w0={type:"removed"},Ur={type:"childadded",child:null},Zl={type:"childremoved",child:null},Dn=class i extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new Wi,n=new Ns,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new Te}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.premultiply(Dr),this}rotateX(t){return this.rotateOnAxis(Mf,t)}rotateY(t){return this.rotateOnAxis(Sf,t)}rotateZ(t){return this.rotateOnAxis(bf,t)}translateOnAxis(t,e){return yf.copy(t).applyQuaternion(this.quaternion),this.position.add(yf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mf,t)}translateY(t){return this.translateOnAxis(Sf,t)}translateZ(t){return this.translateOnAxis(bf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ca.copy(t):Ca.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(Eo,Ca,this.up):ts.lookAt(Ca,Eo,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),Dr.setFromRotationMatrix(ts),this.quaternion.premultiply(Dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ef),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(w0),Zl.child=t,this.dispatchEvent(Zl),Zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ef),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,t,b0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,E0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),x=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),x.length>0&&(n.animations=x),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Dn.DEFAULT_UP=new V(0,1,0);Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=new V,es=new V,$l=new V,ns=new V,Nr=new V,Or=new V,wf=new V,Jl=new V,jl=new V,Ql=new V,th=new We,eh=new We,nh=new We,Cs=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ii.subVectors(t,e),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ii.subVectors(s,e),es.subVectors(n,e),$l.subVectors(t,e);let a=Ii.dot(Ii),o=Ii.dot(es),c=Ii.dot($l),l=es.dot(es),h=es.dot($l),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,x=(l*c-o*h)*f,v=(a*h-o*c)*f;return r.set(1-x-v,v,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ns)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ns.x),c.addScaledVector(a,ns.y),c.addScaledVector(o,ns.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return th.setScalar(0),eh.setScalar(0),nh.setScalar(0),th.fromBufferAttribute(t,e),eh.fromBufferAttribute(t,n),nh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(th,r.x),a.addScaledVector(eh,r.y),a.addScaledVector(nh,r.z),a}static isFrontFacing(t,e,n,s){return Ii.subVectors(n,e),es.subVectors(t,e),Ii.cross(es).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),es.subVectors(this.a,this.b),Ii.cross(es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Nr.subVectors(s,n),Or.subVectors(r,n),Jl.subVectors(t,n);let c=Nr.dot(Jl),l=Or.dot(Jl);if(c<=0&&l<=0)return e.copy(n);jl.subVectors(t,s);let h=Nr.dot(jl),u=Or.dot(jl);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Nr,a);Ql.subVectors(t,r);let x=Nr.dot(Ql),v=Or.dot(Ql);if(v>=0&&x<=v)return e.copy(r);let S=x*l-c*v;if(S<=0&&l>=0&&v<=0)return o=l/(l-v),e.copy(n).addScaledVector(Or,o);let p=h*v-x*u;if(p<=0&&u-h>=0&&x-v>=0)return wf.subVectors(r,s),o=(u-h)/(u-h+(x-v)),e.copy(s).addScaledVector(wf,o);let d=1/(p+S+f);return a=S*d,o=f*d,e.copy(n).addScaledVector(Nr,a).addScaledVector(Or,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function ih(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var fe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ge.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ge.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ge.workingColorSpace){if(t=zu(t,1),e=Wn(e,0,1),n=Wn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ih(a,r,t+1/3),this.g=ih(a,r,t),this.b=ih(a,r,t-1/3)}return Ge.toWorkingColorSpace(this,s),this}setStyle(t,e=Gn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Gn){let n=Tp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}copyLinearToSRGB(t){return this.r=Zr(t.r),this.g=Zr(t.g),this.b=Zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Gn){return Ge.fromWorkingColorSpace(Hn.copy(this),t),Math.round(Wn(Hn.r*255,0,255))*65536+Math.round(Wn(Hn.g*255,0,255))*256+Math.round(Wn(Hn.b*255,0,255))}getHexString(t=Gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ge.workingColorSpace){Ge.fromWorkingColorSpace(Hn.copy(this),e);let n=Hn.r,s=Hn.g,r=Hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ge.workingColorSpace){return Ge.fromWorkingColorSpace(Hn.copy(this),e),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=Gn){Ge.fromWorkingColorSpace(Hn.copy(this),t);let e=Hn.r,n=Hn.g,s=Hn.b;return t!==Gn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(As),this.setHSL(As.h+t,As.s+e,As.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(As),t.getHSL(Pa);let n=Uo(As.h,Pa.h,e),s=Uo(As.s,Pa.s,e),r=Uo(As.l,Pa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new fe;fe.NAMES=Tp;var T0=0,us=class extends Us{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=as(),this.name="",this.blending=Yr,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mh,this.blendDst=gh,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ar,this.stencilZFail=Ar,this.stencilZPass=Ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yr&&(n.blending=this.blending),this.side!==Ds&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mh&&(n.blendSrc=this.blendSrc),this.blendDst!==gh&&(n.blendDst=this.blendDst),this.blendEquation!==rr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Jr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Os=class extends us{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=up,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var En=new V,Ia=new we,Tn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=eu,this.updateRanges=[],this.gpuType=Gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ia.fromBufferAttribute(this,e),Ia.applyMatrix3(t),this.setXY(e,Ia.x,Ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix3(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==eu&&(t.usage=this.usage),t}};var lc=class extends Tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var hc=class extends Tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var yn=class extends Tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},A0=0,Si=new Je,sh=new Dn,Fr=new V,fi=new oi,wo=new oi,Pn=new V,Un=class i extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wp(t)?hc:lc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,e,n){return Si.makeTranslation(t,e,n),this.applyMatrix4(Si),this}scale(t,e,n){return Si.makeScale(t,e,n),this.applyMatrix4(Si),this}lookAt(t){return sh.lookAt(t),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yn(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];wo.setFromBufferAttribute(o),this.morphTargetsRelative?(Pn.addVectors(fi.min,wo.min),fi.expandByPoint(Pn),Pn.addVectors(fi.max,wo.max),fi.expandByPoint(Pn)):(fi.expandByPoint(wo.min),fi.expandByPoint(wo.max))}fi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Pn.fromBufferAttribute(o,l),c&&(Fr.fromBufferAttribute(t,l),Pn.add(Fr)),s=Math.max(s,n.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let G=0;G<n.count;G++)o[G]=new V,c[G]=new V;let l=new V,h=new V,u=new V,f=new we,x=new we,v=new we,S=new V,p=new V;function d(G,A,w){l.fromBufferAttribute(n,G),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,G),x.fromBufferAttribute(r,A),v.fromBufferAttribute(r,w),h.sub(l),u.sub(l),x.sub(f),v.sub(f);let P=1/(x.x*v.y-v.x*x.y);isFinite(P)&&(S.copy(h).multiplyScalar(v.y).addScaledVector(u,-x.y).multiplyScalar(P),p.copy(u).multiplyScalar(x.x).addScaledVector(h,-v.x).multiplyScalar(P),o[G].add(S),o[A].add(S),o[w].add(S),c[G].add(p),c[A].add(p),c[w].add(p))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let G=0,A=R.length;G<A;++G){let w=R[G],P=w.start,j=w.count;for(let $=P,it=P+j;$<it;$+=3)d(t.getX($+0),t.getX($+1),t.getX($+2))}let L=new V,T=new V,Y=new V,O=new V;function F(G){Y.fromBufferAttribute(s,G),O.copy(Y);let A=o[G];L.copy(A),L.sub(Y.multiplyScalar(Y.dot(A))).normalize(),T.crossVectors(O,A);let P=T.dot(c[G])<0?-1:1;a.setXYZW(G,L.x,L.y,L.z,P)}for(let G=0,A=R.length;G<A;++G){let w=R[G],P=w.start,j=w.count;for(let $=P,it=P+j;$<it;$+=3)F(t.getX($+0)),F(t.getX($+1)),F(t.getX($+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,x=n.count;f<x;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,a=new V,o=new V,c=new V,l=new V,h=new V,u=new V;if(t)for(let f=0,x=t.count;f<x;f+=3){let v=t.getX(f+0),S=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,x=e.count;f<x;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pn.fromBufferAttribute(t,e),Pn.normalize(),t.setXYZ(e,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),x=0,v=0;for(let S=0,p=c.length;S<p;S++){o.isInterleavedBufferAttribute?x=c[S]*o.data.stride+o.offset:x=c[S]*h;for(let d=0;d<h;d++)f[v++]=l[x++]}return new Tn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],x=t(f,n);c.push(x)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let x=l[u];h.push(x.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,x=u.length;f<x;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tf=new Je,tr=new ac,La=new Ei,Af=new V,Da=new V,Ua=new V,Na=new V,rh=new V,Oa=new V,Rf=new V,Fa=new V,vn=class extends Dn{constructor(t=new Un,e=new Os){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Oa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(rh.fromBufferAttribute(u,t),a?Oa.addScaledVector(rh,h):Oa.addScaledVector(rh.sub(e),h))}e.add(Oa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(r),tr.copy(t.ray).recast(t.near),!(La.containsPoint(tr.origin)===!1&&(tr.intersectSphere(La,Af)===null||tr.origin.distanceToSquared(Af)>(t.far-t.near)**2))&&(Tf.copy(r).invert(),tr.copy(t.ray).applyMatrix4(Tf),!(n.boundingBox!==null&&tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,tr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,S=f.length;v<S;v++){let p=f[v],d=a[p.materialIndex],R=Math.max(p.start,x.start),L=Math.min(o.count,Math.min(p.start+p.count,x.start+x.count));for(let T=R,Y=L;T<Y;T+=3){let O=o.getX(T),F=o.getX(T+1),G=o.getX(T+2);s=Ba(this,d,t,n,l,h,u,O,F,G),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,x.start),S=Math.min(o.count,x.start+x.count);for(let p=v,d=S;p<d;p+=3){let R=o.getX(p),L=o.getX(p+1),T=o.getX(p+2);s=Ba(this,a,t,n,l,h,u,R,L,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,S=f.length;v<S;v++){let p=f[v],d=a[p.materialIndex],R=Math.max(p.start,x.start),L=Math.min(c.count,Math.min(p.start+p.count,x.start+x.count));for(let T=R,Y=L;T<Y;T+=3){let O=T,F=T+1,G=T+2;s=Ba(this,d,t,n,l,h,u,O,F,G),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,x.start),S=Math.min(c.count,x.start+x.count);for(let p=v,d=S;p<d;p+=3){let R=p,L=p+1,T=p+2;s=Ba(this,a,t,n,l,h,u,R,L,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function R0(i,t,e,n,s,r,a,o){let c;if(t.side===Xn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ds,o),c===null)return null;Fa.copy(o),Fa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Fa);return l<e.near||l>e.far?null:{distance:l,point:Fa.clone(),object:i}}function Ba(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Da),i.getVertexPosition(c,Ua),i.getVertexPosition(l,Na);let h=R0(i,t,e,n,Da,Ua,Na,Rf);if(h){let u=new V;Cs.getBarycoord(Rf,Da,Ua,Na,u),s&&(h.uv=Cs.getInterpolatedAttribute(s,o,c,l,u,new we)),r&&(h.uv1=Cs.getInterpolatedAttribute(r,o,c,l,u,new we)),a&&(h.normal=Cs.getInterpolatedAttribute(a,o,c,l,u,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new V,materialIndex:0};Cs.getNormal(Da,Ua,Na,f.normal),h.face=f,h.barycoord=u}return h}var Fs=class i extends Un{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,x=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new yn(l,3)),this.setAttribute("normal",new yn(h,3)),this.setAttribute("uv",new yn(u,2));function v(S,p,d,R,L,T,Y,O,F,G,A){let w=T/F,P=Y/G,j=T/2,$=Y/2,it=O/2,lt=F+1,J=G+1,wt=0,ot=0,Nt=new V;for(let Wt=0;Wt<J;Wt++){let Qt=Wt*P-$;for(let oe=0;oe<lt;oe++){let Me=oe*w-j;Nt[S]=Me*R,Nt[p]=Qt*L,Nt[d]=it,l.push(Nt.x,Nt.y,Nt.z),Nt[S]=0,Nt[p]=0,Nt[d]=O>0?1:-1,h.push(Nt.x,Nt.y,Nt.z),u.push(oe/F),u.push(1-Wt/G),wt+=1}}for(let Wt=0;Wt<G;Wt++)for(let Qt=0;Qt<F;Qt++){let oe=f+Qt+lt*Wt,Me=f+Qt+lt*(Wt+1),ht=f+(Qt+1)+lt*(Wt+1),Pt=f+(Qt+1)+lt*Wt;c.push(oe,Me,Pt),c.push(Me,ht,Pt),ot+=6}o.addGroup(x,ot,A),x+=ot,f+=wt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function no(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function jn(i){let t={};for(let e=0;e<i.length;e++){let n=no(i[e]);for(let s in n)t[s]=n[s]}return t}function C0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ap(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ge.workingColorSpace}var kc={clone:no,merge:jn},P0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends us{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P0,this.fragmentShader=I0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=no(t.uniforms),this.uniformsGroups=C0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},uc=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=os}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rs=new V,Cf=new we,Pf=new we,Qn=class extends uc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fo*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,e){return this.getViewBounds(t,Cf,Pf),e.subVectors(Pf,Cf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Do*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Br=-90,kr=1,ru=class extends Dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qn(Br,kr,t,e);s.layers=this.layers,this.add(s);let r=new Qn(Br,kr,t,e);r.layers=this.layers,this.add(r);let a=new Qn(Br,kr,t,e);a.layers=this.layers,this.add(a);let o=new Qn(Br,kr,t,e);o.layers=this.layers,this.add(o);let c=new Qn(Br,kr,t,e);c.layers=this.layers,this.add(c);let l=new Qn(Br,kr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===os)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ic)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,x),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},dc=class extends qn{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:jr,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ou=class extends hs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new dc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fs(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:no(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:Is});r.uniforms.tEquirect.value=e;let a=new vn(s,r),o=e.minFilter;return e.minFilter===rs&&(e.minFilter=bi),new ru(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},oh=new V,L0=new V,D0=new Te,ss=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=oh.subVectors(n,e).cross(L0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(oh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||D0.getNormalMatrix(t),s=this.coplanarPoint(oh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},er=new Ei,ka=new V,Bo=class{constructor(t=new ss,e=new ss,n=new ss,s=new ss,r=new ss,a=new ss){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=os){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],x=s[8],v=s[9],S=s[10],p=s[11],d=s[12],R=s[13],L=s[14],T=s[15];if(n[0].setComponents(c-r,f-l,p-x,T-d).normalize(),n[1].setComponents(c+r,f+l,p+x,T+d).normalize(),n[2].setComponents(c+a,f+h,p+v,T+R).normalize(),n[3].setComponents(c-a,f-h,p-v,T-R).normalize(),n[4].setComponents(c-o,f-u,p-S,T-L).normalize(),e===os)n[5].setComponents(c+o,f+u,p+S,T+L).normalize();else if(e===ic)n[5].setComponents(o,u,S,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(t){return er.center.set(0,0,0),er.radius=.7071067811865476,er.applyMatrix4(t.matrixWorld),this.intersectsSphere(er)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ka.x=s.normal.x>0?t.max.x:t.min.x,ka.y=s.normal.y>0?t.max.y:t.min.y,ka.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ka)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Rp(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function U0(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let x;if(l instanceof Float32Array)x=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)x=i.SHORT;else if(l instanceof Uint32Array)x=i.UNSIGNED_INT;else if(l instanceof Int32Array)x=i.INT;else if(l instanceof Int8Array)x=i.BYTE;else if(l instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:x,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((x,v)=>x.start-v.start);let f=0;for(let x=1;x<u.length;x++){let v=u[f],S=u[x];S.start<=v.start+v.count+1?v.count=Math.max(v.count,S.start+S.count-v.start):(++f,u[f]=S)}u.length=f+1;for(let x=0,v=u.length;x<v;x++){let S=u[x];i.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var fc=class i extends Un{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,x=[],v=[],S=[],p=[];for(let d=0;d<h;d++){let R=d*f-a;for(let L=0;L<l;L++){let T=L*u-r;v.push(T,-R,0),S.push(0,0,1),p.push(L/o),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let R=0;R<o;R++){let L=R+l*d,T=R+l*(d+1),Y=R+1+l*(d+1),O=R+1+l*d;x.push(L,T,O),x.push(T,Y,O)}this.setIndex(x),this.setAttribute("position",new yn(v,3)),this.setAttribute("normal",new yn(S,3)),this.setAttribute("uv",new yn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},N0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O0=`#ifdef USE_ALPHAHASH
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
#endif`,F0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V0=`#ifdef USE_AOMAP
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
#endif`,H0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G0=`#ifdef USE_BATCHING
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
#endif`,W0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K0=`#ifdef USE_IRIDESCENCE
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
#endif`,Z0=`#ifdef USE_BUMPMAP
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ex=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ix=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sx=`#define PI 3.141592653589793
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
} // validated`,rx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ox=`vec3 transformedNormal = objectNormal;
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
#endif`,ax=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",dx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sx=`#ifdef USE_GRADIENTMAP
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
}`,bx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tx=`uniform bool receiveShadow;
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
#endif`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Px=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lx=`PhysicalMaterial material;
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
#endif`,Dx=`struct PhysicalMaterial {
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
}`,Ux=`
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
#endif`,Nx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wx=`#if defined( USE_POINTS_UV )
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
#endif`,Xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`#ifdef USE_MORPHTARGETS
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
#endif`,Jx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,iv=`#ifdef USE_NORMALMAP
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
#endif`,sv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ov=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,av=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_v=`float getShadowMask() {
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
}`,yv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mv=`#ifdef USE_SKINNING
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
#endif`,Sv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bv=`#ifdef USE_SKINNING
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
#endif`,Ev=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Av=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rv=`#ifdef USE_TRANSMISSION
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
#endif`,Cv=`#ifdef USE_TRANSMISSION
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
#endif`,Pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Uv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nv=`uniform sampler2D t2D;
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
}`,Ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zv=`#include <common>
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
}`,Vv=`#if DEPTH_PACKING == 3200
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
}`,Hv=`#define DISTANCE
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
}`,Gv=`#define DISTANCE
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
}`,Wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qv=`uniform float scale;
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
}`,Yv=`uniform vec3 diffuse;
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
}`,Kv=`#include <common>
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
}`,Zv=`uniform vec3 diffuse;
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
}`,$v=`#define LAMBERT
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
}`,Jv=`#define LAMBERT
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
}`,jv=`#define MATCAP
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
}`,Qv=`#define MATCAP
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
}`,t_=`#define NORMAL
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
}`,e_=`#define NORMAL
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
}`,n_=`#define PHONG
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
}`,i_=`#define PHONG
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
}`,s_=`#define STANDARD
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
}`,r_=`#define STANDARD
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
}`,o_=`#define TOON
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
}`,a_=`#define TOON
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
}`,c_=`uniform float size;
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
}`,l_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,u_=`uniform vec3 color;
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
}`,d_=`uniform float rotation;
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
}`,f_=`uniform vec3 diffuse;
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
}`,Ce={alphahash_fragment:N0,alphahash_pars_fragment:O0,alphamap_fragment:F0,alphamap_pars_fragment:B0,alphatest_fragment:k0,alphatest_pars_fragment:z0,aomap_fragment:V0,aomap_pars_fragment:H0,batching_pars_vertex:G0,batching_vertex:W0,begin_vertex:X0,beginnormal_vertex:q0,bsdfs:Y0,iridescence_fragment:K0,bumpmap_pars_fragment:Z0,clipping_planes_fragment:$0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:j0,clipping_planes_vertex:Q0,color_fragment:tx,color_pars_fragment:ex,color_pars_vertex:nx,color_vertex:ix,common:sx,cube_uv_reflection_fragment:rx,defaultnormal_vertex:ox,displacementmap_pars_vertex:ax,displacementmap_vertex:cx,emissivemap_fragment:lx,emissivemap_pars_fragment:hx,colorspace_fragment:ux,colorspace_pars_fragment:dx,envmap_fragment:fx,envmap_common_pars_fragment:px,envmap_pars_fragment:mx,envmap_pars_vertex:gx,envmap_physical_pars_fragment:Ax,envmap_vertex:xx,fog_vertex:vx,fog_pars_vertex:_x,fog_fragment:yx,fog_pars_fragment:Mx,gradientmap_pars_fragment:Sx,lightmap_pars_fragment:bx,lights_lambert_fragment:Ex,lights_lambert_pars_fragment:wx,lights_pars_begin:Tx,lights_toon_fragment:Rx,lights_toon_pars_fragment:Cx,lights_phong_fragment:Px,lights_phong_pars_fragment:Ix,lights_physical_fragment:Lx,lights_physical_pars_fragment:Dx,lights_fragment_begin:Ux,lights_fragment_maps:Nx,lights_fragment_end:Ox,logdepthbuf_fragment:Fx,logdepthbuf_pars_fragment:Bx,logdepthbuf_pars_vertex:kx,logdepthbuf_vertex:zx,map_fragment:Vx,map_pars_fragment:Hx,map_particle_fragment:Gx,map_particle_pars_fragment:Wx,metalnessmap_fragment:Xx,metalnessmap_pars_fragment:qx,morphinstance_vertex:Yx,morphcolor_vertex:Kx,morphnormal_vertex:Zx,morphtarget_pars_vertex:$x,morphtarget_vertex:Jx,normal_fragment_begin:jx,normal_fragment_maps:Qx,normal_pars_fragment:tv,normal_pars_vertex:ev,normal_vertex:nv,normalmap_pars_fragment:iv,clearcoat_normal_fragment_begin:sv,clearcoat_normal_fragment_maps:rv,clearcoat_pars_fragment:ov,iridescence_pars_fragment:av,opaque_fragment:cv,packing:lv,premultiplied_alpha_fragment:hv,project_vertex:uv,dithering_fragment:dv,dithering_pars_fragment:fv,roughnessmap_fragment:pv,roughnessmap_pars_fragment:mv,shadowmap_pars_fragment:gv,shadowmap_pars_vertex:xv,shadowmap_vertex:vv,shadowmask_pars_fragment:_v,skinbase_vertex:yv,skinning_pars_vertex:Mv,skinning_vertex:Sv,skinnormal_vertex:bv,specularmap_fragment:Ev,specularmap_pars_fragment:wv,tonemapping_fragment:Tv,tonemapping_pars_fragment:Av,transmission_fragment:Rv,transmission_pars_fragment:Cv,uv_pars_fragment:Pv,uv_pars_vertex:Iv,uv_vertex:Lv,worldpos_vertex:Dv,background_vert:Uv,background_frag:Nv,backgroundCube_vert:Ov,backgroundCube_frag:Fv,cube_vert:Bv,cube_frag:kv,depth_vert:zv,depth_frag:Vv,distanceRGBA_vert:Hv,distanceRGBA_frag:Gv,equirect_vert:Wv,equirect_frag:Xv,linedashed_vert:qv,linedashed_frag:Yv,meshbasic_vert:Kv,meshbasic_frag:Zv,meshlambert_vert:$v,meshlambert_frag:Jv,meshmatcap_vert:jv,meshmatcap_frag:Qv,meshnormal_vert:t_,meshnormal_frag:e_,meshphong_vert:n_,meshphong_frag:i_,meshphysical_vert:s_,meshphysical_frag:r_,meshtoon_vert:o_,meshtoon_frag:a_,points_vert:c_,points_frag:l_,shadow_vert:h_,shadow_frag:u_,sprite_vert:d_,sprite_frag:f_},Ot={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Te}},envmap:{envMap:{value:null},envMapRotation:{value:new Te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Te},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0},uvTransform:{value:new Te}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}}},ti={basic:{uniforms:jn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:jn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new fe(0)}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:jn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:jn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:jn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new fe(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:jn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:jn([Ot.points,Ot.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:jn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:jn([Ot.common,Ot.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:jn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:jn([Ot.sprite,Ot.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new Te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Te}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distanceRGBA:{uniforms:jn([Ot.common,Ot.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distanceRGBA_vert,fragmentShader:Ce.distanceRGBA_frag},shadow:{uniforms:jn([Ot.lights,Ot.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};ti.physical={uniforms:jn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Te},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Te},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Te},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Te},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Te},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Te}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};var za={r:0,b:0,g:0},nr=new Wi,p_=new Je;function m_(i,t,e,n,s,r,a){let o=new fe(0),c=r===!0?0:1,l,h,u=null,f=0,x=null;function v(R){let L=R.isScene===!0?R.background:null;return L&&L.isTexture&&(L=(R.backgroundBlurriness>0?e:t).get(L)),L}function S(R){let L=!1,T=v(R);T===null?d(o,c):T&&T.isColor&&(d(T,1),L=!0);let Y=i.xr.getEnvironmentBlendMode();Y==="additive"?n.buffers.color.setClear(0,0,0,1,a):Y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||L)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(R,L){let T=v(L);T&&(T.isCubeTexture||T.mapping===Fc)?(h===void 0&&(h=new vn(new Fs(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:no(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(Y,O,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),nr.copy(L.backgroundRotation),nr.x*=-1,nr.y*=-1,nr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(p_.makeRotationFromEuler(nr)),h.material.toneMapped=Ge.getTransfer(T.colorSpace)!==on,(u!==T||f!==T.version||x!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,x=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new vn(new fc(2,2),new ai({name:"BackgroundMaterial",uniforms:no(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.toneMapped=Ge.getTransfer(T.colorSpace)!==on,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||x!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,x=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function d(R,L){R.getRGB(za,Ap(i)),n.buffers.color.setClear(za.r,za.g,za.b,L,a)}return{getClearColor:function(){return o},setClearColor:function(R,L=1){o.set(R),c=L,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(R){c=R,d(o,c)},render:S,addToRenderList:p}}function g_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(w,P,j,$,it){let lt=!1,J=u($,j,P);r!==J&&(r=J,l(r.object)),lt=x(w,$,j,it),lt&&v(w,$,j,it),it!==null&&t.update(it,i.ELEMENT_ARRAY_BUFFER),(lt||a)&&(a=!1,T(w,P,j,$),it!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(it).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,P,j){let $=j.wireframe===!0,it=n[w.id];it===void 0&&(it={},n[w.id]=it);let lt=it[P.id];lt===void 0&&(lt={},it[P.id]=lt);let J=lt[$];return J===void 0&&(J=f(c()),lt[$]=J),J}function f(w){let P=[],j=[],$=[];for(let it=0;it<e;it++)P[it]=0,j[it]=0,$[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:j,attributeDivisors:$,object:w,attributes:{},index:null}}function x(w,P,j,$){let it=r.attributes,lt=P.attributes,J=0,wt=j.getAttributes();for(let ot in wt)if(wt[ot].location>=0){let Wt=it[ot],Qt=lt[ot];if(Qt===void 0&&(ot==="instanceMatrix"&&w.instanceMatrix&&(Qt=w.instanceMatrix),ot==="instanceColor"&&w.instanceColor&&(Qt=w.instanceColor)),Wt===void 0||Wt.attribute!==Qt||Qt&&Wt.data!==Qt.data)return!0;J++}return r.attributesNum!==J||r.index!==$}function v(w,P,j,$){let it={},lt=P.attributes,J=0,wt=j.getAttributes();for(let ot in wt)if(wt[ot].location>=0){let Wt=lt[ot];Wt===void 0&&(ot==="instanceMatrix"&&w.instanceMatrix&&(Wt=w.instanceMatrix),ot==="instanceColor"&&w.instanceColor&&(Wt=w.instanceColor));let Qt={};Qt.attribute=Wt,Wt&&Wt.data&&(Qt.data=Wt.data),it[ot]=Qt,J++}r.attributes=it,r.attributesNum=J,r.index=$}function S(){let w=r.newAttributes;for(let P=0,j=w.length;P<j;P++)w[P]=0}function p(w){d(w,0)}function d(w,P){let j=r.newAttributes,$=r.enabledAttributes,it=r.attributeDivisors;j[w]=1,$[w]===0&&(i.enableVertexAttribArray(w),$[w]=1),it[w]!==P&&(i.vertexAttribDivisor(w,P),it[w]=P)}function R(){let w=r.newAttributes,P=r.enabledAttributes;for(let j=0,$=P.length;j<$;j++)P[j]!==w[j]&&(i.disableVertexAttribArray(j),P[j]=0)}function L(w,P,j,$,it,lt,J){J===!0?i.vertexAttribIPointer(w,P,j,it,lt):i.vertexAttribPointer(w,P,j,$,it,lt)}function T(w,P,j,$){S();let it=$.attributes,lt=j.getAttributes(),J=P.defaultAttributeValues;for(let wt in lt){let ot=lt[wt];if(ot.location>=0){let Nt=it[wt];if(Nt===void 0&&(wt==="instanceMatrix"&&w.instanceMatrix&&(Nt=w.instanceMatrix),wt==="instanceColor"&&w.instanceColor&&(Nt=w.instanceColor)),Nt!==void 0){let Wt=Nt.normalized,Qt=Nt.itemSize,oe=t.get(Nt);if(oe===void 0)continue;let Me=oe.buffer,ht=oe.type,Pt=oe.bytesPerElement,Zt=ht===i.INT||ht===i.UNSIGNED_INT||Nt.gpuType===Du;if(Nt.isInterleavedBufferAttribute){let Dt=Nt.data,ce=Dt.stride,et=Nt.offset;if(Dt.isInstancedInterleavedBuffer){for(let pt=0;pt<ot.locationSize;pt++)d(ot.location+pt,Dt.meshPerAttribute);w.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let pt=0;pt<ot.locationSize;pt++)p(ot.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let pt=0;pt<ot.locationSize;pt++)L(ot.location+pt,Qt/ot.locationSize,ht,Wt,ce*Pt,(et+Qt/ot.locationSize*pt)*Pt,Zt)}else{if(Nt.isInstancedBufferAttribute){for(let Dt=0;Dt<ot.locationSize;Dt++)d(ot.location+Dt,Nt.meshPerAttribute);w.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Nt.meshPerAttribute*Nt.count)}else for(let Dt=0;Dt<ot.locationSize;Dt++)p(ot.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let Dt=0;Dt<ot.locationSize;Dt++)L(ot.location+Dt,Qt/ot.locationSize,ht,Wt,Qt*Pt,Qt/ot.locationSize*Dt*Pt,Zt)}}else if(J!==void 0){let Wt=J[wt];if(Wt!==void 0)switch(Wt.length){case 2:i.vertexAttrib2fv(ot.location,Wt);break;case 3:i.vertexAttrib3fv(ot.location,Wt);break;case 4:i.vertexAttrib4fv(ot.location,Wt);break;default:i.vertexAttrib1fv(ot.location,Wt)}}}}R()}function Y(){G();for(let w in n){let P=n[w];for(let j in P){let $=P[j];for(let it in $)h($[it].object),delete $[it];delete P[j]}delete n[w]}}function O(w){if(n[w.id]===void 0)return;let P=n[w.id];for(let j in P){let $=P[j];for(let it in $)h($[it].object),delete $[it];delete P[j]}delete n[w.id]}function F(w){for(let P in n){let j=n[P];if(j[w.id]===void 0)continue;let $=j[w.id];for(let it in $)h($[it].object),delete $[it];delete j[w.id]}}function G(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:G,resetDefaultState:A,dispose:Y,releaseStatesOfGeometry:O,releaseStatesOfProgram:F,initAttributes:S,enableAttribute:p,disableUnusedAttributes:R}}function x_(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let x=0;for(let v=0;v<u;v++)x+=h[v];e.update(x,n,1)}function c(l,h,u,f){if(u===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let v=0;v<l.length;v++)a(l[v],h[v],f[v]);else{x.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let v=0;for(let S=0;S<u;S++)v+=h[S]*f[S];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function v_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let F=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(F){return!(F!==pi&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(F){let G=F===Vo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(F!==ls&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Gi&&!G)}function c(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),Y=v>0,O=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:x,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:R,maxVaryings:L,maxFragmentUniforms:T,vertexTextures:Y,maxSamples:O}}function __(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ss,o=new Te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let x=u.length!==0||f||n!==0||s;return s=f,n=u.length,x},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,x){let v=u.clippingPlanes,S=u.clipIntersection,p=u.clipShadows,d=i.get(u);if(!s||v===null||v.length===0||r&&!p)r?h(null):l();else{let R=r?0:n,L=R*4,T=d.clippingState||null;c.value=T,T=h(v,f,L,x);for(let Y=0;Y!==L;++Y)T[Y]=e[Y];d.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=R}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,x,v){let S=u!==null?u.length:0,p=null;if(S!==0){if(p=c.value,v!==!0||p===null){let d=x+S*4,R=f.matrixWorldInverse;o.getNormalMatrix(R),(p===null||p.length<d)&&(p=new Float32Array(d));for(let L=0,T=x;L!==S;++L,T+=4)a.copy(u[L]).applyMatrix4(R,o),a.normal.toArray(p,T),p[T+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,p}}function y_(i){let t=new WeakMap;function e(a,o){return o===Eh?a.mapping=jr:o===wh&&(a.mapping=Qr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Eh||o===wh)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ou(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var pc=class extends uc{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qr=4,If=[.125,.215,.35,.446,.526,.582],or=20,ah=new pc,Lf=new fe,ch=null,lh=0,hh=0,uh=!1,sr=(1+Math.sqrt(5))/2,zr=1/sr,Df=[new V(-sr,zr,0),new V(sr,zr,0),new V(-zr,0,sr),new V(zr,0,sr),new V(0,sr,-zr),new V(0,sr,zr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],mc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ch=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ch,lh,hh),this._renderer.xr.enabled=uh,t.scissorTest=!1,Va(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===jr||t.mapping===Qr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ch=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bi,minFilter:bi,generateMipmaps:!1,type:Vo,format:pi,colorSpace:so,depthBuffer:!1},s=Uf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=M_(r)),this._blurMaterial=S_(r,t,e)}return s}_compileMaterial(t){let e=new vn(this._lodPlanes[0],t);this._renderer.compile(e,ah)}_sceneToCubeUV(t,e,n,s){let o=new Qn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Lf),h.toneMapping=Ls,h.autoClear=!1;let x=new Os({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),v=new vn(new Fs,x),S=!1,p=t.background;p?p.isColor&&(x.color.copy(p),t.background=null,S=!0):(x.color.copy(Lf),S=!0);for(let d=0;d<6;d++){let R=d%3;R===0?(o.up.set(0,c[d],0),o.lookAt(l[d],0,0)):R===1?(o.up.set(0,0,c[d]),o.lookAt(0,l[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,l[d]));let L=this._cubeSize;Va(s,R*L,d>2?L:0,L,L),h.setRenderTarget(s),S&&h.render(v,o),h.render(t,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===jr||t.mapping===Qr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Of()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new vn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Va(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,ah)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Df[(s-r-1)%Df.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new vn(this._lodPlanes[s],l),f=l.uniforms,x=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*x):2*Math.PI/(2*or-1),S=r/v,p=isFinite(r)?1+Math.floor(h*S):or;p>or&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${or}`);let d=[],R=0;for(let F=0;F<or;++F){let G=F/S,A=Math.exp(-G*G/2);d.push(A),F===0?R+=A:F<p&&(R+=2*A)}for(let F=0;F<d.length;F++)d[F]=d[F]/R;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:L}=this;f.dTheta.value=v,f.mipInt.value=L-n;let T=this._sizeLods[s],Y=3*T*(s>L-qr?s-L+qr:0),O=4*(this._cubeSize-T);Va(e,Y,O,3*T,2*T),c.setRenderTarget(e),c.render(u,ah)}};function M_(i){let t=[],e=[],n=[],s=i,r=i-qr+1+If.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-qr?c=If[a-i+qr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],x=6,v=6,S=3,p=2,d=1,R=new Float32Array(S*v*x),L=new Float32Array(p*v*x),T=new Float32Array(d*v*x);for(let O=0;O<x;O++){let F=O%3*2/3-1,G=O>2?0:-1,A=[F,G,0,F+2/3,G,0,F+2/3,G+1,0,F,G,0,F+2/3,G+1,0,F,G+1,0];R.set(A,S*v*O),L.set(f,p*v*O);let w=[O,O,O,O,O,O];T.set(w,d*v*O)}let Y=new Un;Y.setAttribute("position",new Tn(R,S)),Y.setAttribute("uv",new Tn(L,p)),Y.setAttribute("faceIndex",new Tn(T,d)),t.push(Y),s>qr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Uf(i,t,e){let n=new hs(i,t,e);return n.texture.mapping=Fc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Va(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function S_(i,t,e){let n=new Float32Array(or),s=new V(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vu(),fragmentShader:`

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
		`,blending:Is,depthTest:!1,depthWrite:!1})}function Nf(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vu(),fragmentShader:`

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
		`,blending:Is,depthTest:!1,depthWrite:!1})}function Of(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Is,depthTest:!1,depthWrite:!1})}function Vu(){return`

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
	`}function b_(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Eh||c===wh,h=c===jr||c===Qr;if(l||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new mc(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let x=o.image;return l&&x&&x.height>0||h&&x&&s(x)?(e===null&&(e=new mc(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function E_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Io("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function w_(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let v in f.attributes)t.remove(f.attributes[v]);for(let v in f.morphAttributes){let S=f.morphAttributes[v];for(let p=0,d=S.length;p<d;p++)t.remove(S[p])}f.removeEventListener("dispose",a),delete s[f.id];let x=r.get(f);x&&(t.remove(x),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let v in f)t.update(f[v],i.ARRAY_BUFFER);let x=u.morphAttributes;for(let v in x){let S=x[v];for(let p=0,d=S.length;p<d;p++)t.update(S[p],i.ARRAY_BUFFER)}}function l(u){let f=[],x=u.index,v=u.attributes.position,S=0;if(x!==null){let R=x.array;S=x.version;for(let L=0,T=R.length;L<T;L+=3){let Y=R[L+0],O=R[L+1],F=R[L+2];f.push(Y,O,O,F,F,Y)}}else if(v!==void 0){let R=v.array;S=v.version;for(let L=0,T=R.length/3-1;L<T;L+=3){let Y=L+0,O=L+1,F=L+2;f.push(Y,O,O,F,F,Y)}}else return;let p=new(wp(f)?hc:lc)(f,1);p.version=S;let d=r.get(u);d&&t.remove(d),r.set(u,p)}function h(u){let f=r.get(u);if(f){let x=u.index;x!==null&&f.version<x.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function T_(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,x){i.drawElements(n,x,r,f*a),e.update(x,n,1)}function l(f,x,v){v!==0&&(i.drawElementsInstanced(n,x,r,f*a,v),e.update(x,n,v))}function h(f,x,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,r,f,0,v);let p=0;for(let d=0;d<v;d++)p+=x[d];e.update(p,n,1)}function u(f,x,v,S){if(v===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)l(f[d]/a,x[d],S[d]);else{p.multiDrawElementsInstancedWEBGL(n,x,0,r,f,0,S,0,v);let d=0;for(let R=0;R<v;R++)d+=x[R]*S[R];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function A_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function R_(i,t,e){let n=new WeakMap,s=new We;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let A=function(){F.dispose(),n.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let x=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],L=0;x===!0&&(L=1),v===!0&&(L=2),S===!0&&(L=3);let T=o.attributes.position.count*L,Y=1;T>t.maxTextureSize&&(Y=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let O=new Float32Array(T*Y*4*u),F=new oc(O,T,Y,u);F.type=Gi,F.needsUpdate=!0;let G=L*4;for(let w=0;w<u;w++){let P=p[w],j=d[w],$=R[w],it=T*Y*4*w;for(let lt=0;lt<P.count;lt++){let J=lt*G;x===!0&&(s.fromBufferAttribute(P,lt),O[it+J+0]=s.x,O[it+J+1]=s.y,O[it+J+2]=s.z,O[it+J+3]=0),v===!0&&(s.fromBufferAttribute(j,lt),O[it+J+4]=s.x,O[it+J+5]=s.y,O[it+J+6]=s.z,O[it+J+7]=0),S===!0&&(s.fromBufferAttribute($,lt),O[it+J+8]=s.x,O[it+J+9]=s.y,O[it+J+10]=s.z,O[it+J+11]=$.itemSize===4?s.w:1)}}f={count:u,texture:F,size:new we(T,Y)},n.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let x=0;for(let S=0;S<l.length;S++)x+=l[S];let v=o.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function C_(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var gc=class extends qn{constructor(t,e,n,s,r,a,o,c,l,h=Kr){if(h!==Kr&&h!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Kr&&(n=cr),n===void 0&&h===eo&&(n=to),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:mi,this.minFilter=c!==void 0?c:mi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Cp=new qn,Ff=new gc(1,1),Pp=new oc,Ip=new su,Lp=new dc,Bf=[],kf=[],zf=new Float32Array(16),Vf=new Float32Array(9),Hf=new Float32Array(4);function ro(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bf[s];if(r===void 0&&(r=new Float32Array(s),Bf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function An(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zc(i,t){let e=kf[t];e===void 0&&(e=new Int32Array(t),kf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function P_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2fv(this.addr,t),Rn(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(An(e,t))return;i.uniform3fv(this.addr,t),Rn(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4fv(this.addr,t),Rn(e,t)}}function U_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Rn(e,t)}else{if(An(e,n))return;Hf.set(n),i.uniformMatrix2fv(this.addr,!1,Hf),Rn(e,n)}}function N_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Rn(e,t)}else{if(An(e,n))return;Vf.set(n),i.uniformMatrix3fv(this.addr,!1,Vf),Rn(e,n)}}function O_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Rn(e,t)}else{if(An(e,n))return;zf.set(n),i.uniformMatrix4fv(this.addr,!1,zf),Rn(e,n)}}function F_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2iv(this.addr,t),Rn(e,t)}}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;i.uniform3iv(this.addr,t),Rn(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4iv(this.addr,t),Rn(e,t)}}function V_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2uiv(this.addr,t),Rn(e,t)}}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;i.uniform3uiv(this.addr,t),Rn(e,t)}}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4uiv(this.addr,t),Rn(e,t)}}function X_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ff.compareFunction=bp,r=Ff):r=Cp,e.setTexture2D(t||r,s)}function q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ip,s)}function Y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Lp,s)}function K_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pp,s)}function Z_(i){switch(i){case 5126:return P_;case 35664:return I_;case 35665:return L_;case 35666:return D_;case 35674:return U_;case 35675:return N_;case 35676:return O_;case 5124:case 35670:return F_;case 35667:case 35671:return B_;case 35668:case 35672:return k_;case 35669:case 35673:return z_;case 5125:return V_;case 36294:return H_;case 36295:return G_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return Y_;case 36289:case 36303:case 36311:case 36292:return K_}}function $_(i,t){i.uniform1fv(this.addr,t)}function J_(i,t){let e=ro(t,this.size,2);i.uniform2fv(this.addr,e)}function j_(i,t){let e=ro(t,this.size,3);i.uniform3fv(this.addr,e)}function Q_(i,t){let e=ro(t,this.size,4);i.uniform4fv(this.addr,e)}function ty(i,t){let e=ro(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ey(i,t){let e=ro(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ny(i,t){let e=ro(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function iy(i,t){i.uniform1iv(this.addr,t)}function sy(i,t){i.uniform2iv(this.addr,t)}function ry(i,t){i.uniform3iv(this.addr,t)}function oy(i,t){i.uniform4iv(this.addr,t)}function ay(i,t){i.uniform1uiv(this.addr,t)}function cy(i,t){i.uniform2uiv(this.addr,t)}function ly(i,t){i.uniform3uiv(this.addr,t)}function hy(i,t){i.uniform4uiv(this.addr,t)}function uy(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Cp,r[a])}function dy(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ip,r[a])}function fy(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Lp,r[a])}function py(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Pp,r[a])}function my(i){switch(i){case 5126:return $_;case 35664:return J_;case 35665:return j_;case 35666:return Q_;case 35674:return ty;case 35675:return ey;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return oy;case 5125:return ay;case 36294:return cy;case 36295:return ly;case 36296:return hy;case 35678:case 36198:case 36298:case 36306:case 35682:return uy;case 35679:case 36299:case 36307:return dy;case 35680:case 36300:case 36308:case 36293:return fy;case 36289:case 36303:case 36311:case 36292:return py}}var au=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Z_(e.type)}},cu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=my(e.type)}},lu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},dh=/(\w+)(\])?(\[|\.)?/g;function Gf(i,t){i.seq.push(t),i.map[t.id]=t}function gy(i,t,e){let n=i.name,s=n.length;for(dh.lastIndex=0;;){let r=dh.exec(n),a=dh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Gf(e,l===void 0?new au(o,i,t):new cu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new lu(o),Gf(e,u)),e=u}}}var $r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);gy(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Wf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var xy=37297,vy=0;function _y(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Xf=new Te;function yy(i){Ge._getMatrix(Xf,Ge.workingColorSpace,i);let t=`mat3( ${Xf.elements.map(e=>e.toFixed(4))} )`;switch(Ge.getTransfer(i)){case Bc:return[t,"LinearTransferOETF"];case on:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+_y(i.getShaderSource(t),a)}else return s}function My(i,t){let e=yy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Sy(i,t){let e;switch(t){case Ug:e="Linear";break;case Ng:e="Reinhard";break;case Og:e="Cineon";break;case Lu:e="ACESFilmic";break;case Bg:e="AgX";break;case kg:e="Neutral";break;case Fg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ha=new V;function by(){Ge.getLuminanceCoefficients(Ha);let i=Ha.x.toFixed(4),t=Ha.y.toFixed(4),e=Ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ey(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function wy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ty(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Lo(i){return i!==""}function Yf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function hu(i){return i.replace(Ay,Cy)}var Ry=new Map;function Cy(i,t){let e=Ce[t];if(e===void 0){let n=Ry.get(t);if(n!==void 0)e=Ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hu(e)}var Py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(i){return i.replace(Py,Iy)}function Iy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $f(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ly(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Oc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===fg?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===is&&(t="SHADOWMAP_TYPE_VSM"),t}function Dy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case jr:case Qr:t="ENVMAP_TYPE_CUBE";break;case Fc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Uy(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Qr&&(t="ENVMAP_MODE_REFRACTION"),t}function Ny(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case up:t="ENVMAP_BLENDING_MULTIPLY";break;case Lg:t="ENVMAP_BLENDING_MIX";break;case Dg:t="ENVMAP_BLENDING_ADD";break}return t}function Oy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Fy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Ly(e),l=Dy(e),h=Uy(e),u=Ny(e),f=Oy(e),x=Ey(e),v=wy(r),S=s.createProgram(),p,d,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Lo).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Lo).join(`
`),d.length>0&&(d+=`
`)):(p=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),d=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ls?"#define TONE_MAPPING":"",e.toneMapping!==Ls?Ce.tonemapping_pars_fragment:"",e.toneMapping!==Ls?Sy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,My("linearToOutputTexel",e.outputColorSpace),by(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lo).join(`
`)),a=hu(a),a=Yf(a,e),a=Kf(a,e),o=hu(o),o=Yf(o,e),o=Kf(o,e),a=Zf(a),o=Zf(o),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,p=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let L=R+p+a,T=R+d+o,Y=Wf(s,s.VERTEX_SHADER,L),O=Wf(s,s.FRAGMENT_SHADER,T);s.attachShader(S,Y),s.attachShader(S,O),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function F(P){if(i.debug.checkShaderErrors){let j=s.getProgramInfoLog(S).trim(),$=s.getShaderInfoLog(Y).trim(),it=s.getShaderInfoLog(O).trim(),lt=!0,J=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(lt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,Y,O);else{let wt=qf(s,Y,"vertex"),ot=qf(s,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+j+`
`+wt+`
`+ot)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):($===""||it==="")&&(J=!1);J&&(P.diagnostics={runnable:lt,programLog:j,vertexShader:{log:$,prefix:p},fragmentShader:{log:it,prefix:d}})}s.deleteShader(Y),s.deleteShader(O),G=new $r(s,S),A=Ty(s,S)}let G;this.getUniforms=function(){return G===void 0&&F(this),G};let A;this.getAttributes=function(){return A===void 0&&F(this),A};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(S,xy)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vy++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=Y,this.fragmentShader=O,this}var By=0,uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new du(t),e.set(t,n)),n}},du=class{constructor(t){this.id=By++,this.code=t,this.usedTimes=0}};function ky(i,t,e,n,s,r,a){let o=new cc,c=new uu,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,x=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(A){return l.add(A),A===0?"uv":`uv${A}`}function p(A,w,P,j,$){let it=j.fog,lt=$.geometry,J=A.isMeshStandardMaterial?j.environment:null,wt=(A.isMeshStandardMaterial?e:t).get(A.envMap||J),ot=wt&&wt.mapping===Fc?wt.image.height:null,Nt=v[A.type];A.precision!==null&&(x=s.getMaxPrecision(A.precision),x!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",x,"instead."));let Wt=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Qt=Wt!==void 0?Wt.length:0,oe=0;lt.morphAttributes.position!==void 0&&(oe=1),lt.morphAttributes.normal!==void 0&&(oe=2),lt.morphAttributes.color!==void 0&&(oe=3);let Me,ht,Pt,Zt;if(Nt){let Ie=ti[Nt];Me=Ie.vertexShader,ht=Ie.fragmentShader}else Me=A.vertexShader,ht=A.fragmentShader,c.update(A),Pt=c.getVertexShaderID(A),Zt=c.getFragmentShaderID(A);let Dt=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),et=$.isInstancedMesh===!0,pt=$.isBatchedMesh===!0,ft=!!A.map,Vt=!!A.matcap,pe=!!wt,D=!!A.aoMap,Xt=!!A.lightMap,ne=!!A.bumpMap,St=!!A.normalMap,bt=!!A.displacementMap,Se=!!A.emissiveMap,qt=!!A.metalnessMap,C=!!A.roughnessMap,_=A.anisotropy>0,k=A.clearcoat>0,dt=A.dispersion>0,_t=A.iridescence>0,ut=A.sheen>0,ie=A.transmission>0,zt=_&&!!A.anisotropyMap,Yt=k&&!!A.clearcoatMap,Ue=k&&!!A.clearcoatNormalMap,At=k&&!!A.clearcoatRoughnessMap,$t=_t&&!!A.iridescenceMap,he=_t&&!!A.iridescenceThicknessMap,xe=ut&&!!A.sheenColorMap,Kt=ut&&!!A.sheenRoughnessMap,De=!!A.specularMap,be=!!A.specularColorMap,je=!!A.specularIntensityMap,H=ie&&!!A.transmissionMap,Rt=ie&&!!A.thicknessMap,K=!!A.gradientMap,Z=!!A.alphaMap,Mt=A.alphaTest>0,Lt=!!A.alphaHash,me=!!A.extensions,Ne=Ls;A.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(Ne=i.toneMapping);let hn={shaderID:Nt,shaderType:A.type,shaderName:A.name,vertexShader:Me,fragmentShader:ht,defines:A.defines,customVertexShaderID:Pt,customFragmentShaderID:Zt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:x,batching:pt,batchingColor:pt&&$._colorsTexture!==null,instancing:et,instancingColor:et&&$.instanceColor!==null,instancingMorph:et&&$.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:so,alphaToCoverage:!!A.alphaToCoverage,map:ft,matcap:Vt,envMap:pe,envMapMode:pe&&wt.mapping,envMapCubeUVHeight:ot,aoMap:D,lightMap:Xt,bumpMap:ne,normalMap:St,displacementMap:f&&bt,emissiveMap:Se,normalMapObjectSpace:St&&A.normalMapType===Gg,normalMapTangentSpace:St&&A.normalMapType===Sp,metalnessMap:qt,roughnessMap:C,anisotropy:_,anisotropyMap:zt,clearcoat:k,clearcoatMap:Yt,clearcoatNormalMap:Ue,clearcoatRoughnessMap:At,dispersion:dt,iridescence:_t,iridescenceMap:$t,iridescenceThicknessMap:he,sheen:ut,sheenColorMap:xe,sheenRoughnessMap:Kt,specularMap:De,specularColorMap:be,specularIntensityMap:je,transmission:ie,transmissionMap:H,thicknessMap:Rt,gradientMap:K,opaque:A.transparent===!1&&A.blending===Yr&&A.alphaToCoverage===!1,alphaMap:Z,alphaTest:Mt,alphaHash:Lt,combine:A.combine,mapUv:ft&&S(A.map.channel),aoMapUv:D&&S(A.aoMap.channel),lightMapUv:Xt&&S(A.lightMap.channel),bumpMapUv:ne&&S(A.bumpMap.channel),normalMapUv:St&&S(A.normalMap.channel),displacementMapUv:bt&&S(A.displacementMap.channel),emissiveMapUv:Se&&S(A.emissiveMap.channel),metalnessMapUv:qt&&S(A.metalnessMap.channel),roughnessMapUv:C&&S(A.roughnessMap.channel),anisotropyMapUv:zt&&S(A.anisotropyMap.channel),clearcoatMapUv:Yt&&S(A.clearcoatMap.channel),clearcoatNormalMapUv:Ue&&S(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&S(A.clearcoatRoughnessMap.channel),iridescenceMapUv:$t&&S(A.iridescenceMap.channel),iridescenceThicknessMapUv:he&&S(A.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&S(A.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&S(A.sheenRoughnessMap.channel),specularMapUv:De&&S(A.specularMap.channel),specularColorMapUv:be&&S(A.specularColorMap.channel),specularIntensityMapUv:je&&S(A.specularIntensityMap.channel),transmissionMapUv:H&&S(A.transmissionMap.channel),thicknessMapUv:Rt&&S(A.thicknessMap.channel),alphaMapUv:Z&&S(A.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(St||_),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!lt.attributes.uv&&(ft||Z),fog:!!it,useFog:A.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ce,skinning:$.isSkinnedMesh===!0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:Qt,morphTextureStride:oe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ne,decodeVideoTexture:ft&&A.map.isVideoTexture===!0&&Ge.getTransfer(A.map.colorSpace)===on,decodeVideoTextureEmissive:Se&&A.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(A.emissiveMap.colorSpace)===on,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Li,flipSided:A.side===Xn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:me&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&A.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return hn.vertexUv1s=l.has(1),hn.vertexUv2s=l.has(2),hn.vertexUv3s=l.has(3),l.clear(),hn}function d(A){let w=[];if(A.shaderID?w.push(A.shaderID):(w.push(A.customVertexShaderID),w.push(A.customFragmentShaderID)),A.defines!==void 0)for(let P in A.defines)w.push(P),w.push(A.defines[P]);return A.isRawShaderMaterial===!1&&(R(w,A),L(w,A),w.push(i.outputColorSpace)),w.push(A.customProgramCacheKey),w.join()}function R(A,w){A.push(w.precision),A.push(w.outputColorSpace),A.push(w.envMapMode),A.push(w.envMapCubeUVHeight),A.push(w.mapUv),A.push(w.alphaMapUv),A.push(w.lightMapUv),A.push(w.aoMapUv),A.push(w.bumpMapUv),A.push(w.normalMapUv),A.push(w.displacementMapUv),A.push(w.emissiveMapUv),A.push(w.metalnessMapUv),A.push(w.roughnessMapUv),A.push(w.anisotropyMapUv),A.push(w.clearcoatMapUv),A.push(w.clearcoatNormalMapUv),A.push(w.clearcoatRoughnessMapUv),A.push(w.iridescenceMapUv),A.push(w.iridescenceThicknessMapUv),A.push(w.sheenColorMapUv),A.push(w.sheenRoughnessMapUv),A.push(w.specularMapUv),A.push(w.specularColorMapUv),A.push(w.specularIntensityMapUv),A.push(w.transmissionMapUv),A.push(w.thicknessMapUv),A.push(w.combine),A.push(w.fogExp2),A.push(w.sizeAttenuation),A.push(w.morphTargetsCount),A.push(w.morphAttributeCount),A.push(w.numDirLights),A.push(w.numPointLights),A.push(w.numSpotLights),A.push(w.numSpotLightMaps),A.push(w.numHemiLights),A.push(w.numRectAreaLights),A.push(w.numDirLightShadows),A.push(w.numPointLightShadows),A.push(w.numSpotLightShadows),A.push(w.numSpotLightShadowsWithMaps),A.push(w.numLightProbes),A.push(w.shadowMapType),A.push(w.toneMapping),A.push(w.numClippingPlanes),A.push(w.numClipIntersection),A.push(w.depthPacking)}function L(A,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),A.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),A.push(o.mask)}function T(A){let w=v[A.type],P;if(w){let j=ti[w];P=kc.clone(j.uniforms)}else P=A.uniforms;return P}function Y(A,w){let P;for(let j=0,$=h.length;j<$;j++){let it=h[j];if(it.cacheKey===w){P=it,++P.usedTimes;break}}return P===void 0&&(P=new Fy(i,w,A,r),h.push(P)),P}function O(A){if(--A.usedTimes===0){let w=h.indexOf(A);h[w]=h[h.length-1],h.pop(),A.destroy()}}function F(A){c.remove(A)}function G(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:T,acquireProgram:Y,releaseProgram:O,releaseShaderCache:F,programs:h,dispose:G}}function zy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Vy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Jf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,x,v,S,p){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:x,groupOrder:v,renderOrder:u.renderOrder,z:S,group:p},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=x,d.groupOrder=v,d.renderOrder=u.renderOrder,d.z=S,d.group=p),t++,d}function o(u,f,x,v,S,p){let d=a(u,f,x,v,S,p);x.transmission>0?n.push(d):x.transparent===!0?s.push(d):e.push(d)}function c(u,f,x,v,S,p){let d=a(u,f,x,v,S,p);x.transmission>0?n.unshift(d):x.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||Vy),n.length>1&&n.sort(f||Jf),s.length>1&&s.sort(f||Jf)}function h(){for(let u=t,f=i.length;u<f;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Hy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new jf,i.set(n,[a])):s>=r.length?(a=new jf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Gy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new fe};break;case"SpotLight":e={position:new V,direction:new V,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Wy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xy=0;function qy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Yy(i){let t=new Gy,e=Wy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let s=new V,r=new Je,a=new Je;function o(l){let h=0,u=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let x=0,v=0,S=0,p=0,d=0,R=0,L=0,T=0,Y=0,O=0,F=0;l.sort(qy);for(let A=0,w=l.length;A<w;A++){let P=l[A],j=P.color,$=P.intensity,it=P.distance,lt=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=j.r*$,u+=j.g*$,f+=j.b*$;else if(P.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(P.sh.coefficients[J],$);F++}else if(P.isDirectionalLight){let J=t.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let wt=P.shadow,ot=e.get(P);ot.shadowIntensity=wt.intensity,ot.shadowBias=wt.bias,ot.shadowNormalBias=wt.normalBias,ot.shadowRadius=wt.radius,ot.shadowMapSize=wt.mapSize,n.directionalShadow[x]=ot,n.directionalShadowMap[x]=lt,n.directionalShadowMatrix[x]=P.shadow.matrix,R++}n.directional[x]=J,x++}else if(P.isSpotLight){let J=t.get(P);J.position.setFromMatrixPosition(P.matrixWorld),J.color.copy(j).multiplyScalar($),J.distance=it,J.coneCos=Math.cos(P.angle),J.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),J.decay=P.decay,n.spot[S]=J;let wt=P.shadow;if(P.map&&(n.spotLightMap[Y]=P.map,Y++,wt.updateMatrices(P),P.castShadow&&O++),n.spotLightMatrix[S]=wt.matrix,P.castShadow){let ot=e.get(P);ot.shadowIntensity=wt.intensity,ot.shadowBias=wt.bias,ot.shadowNormalBias=wt.normalBias,ot.shadowRadius=wt.radius,ot.shadowMapSize=wt.mapSize,n.spotShadow[S]=ot,n.spotShadowMap[S]=lt,T++}S++}else if(P.isRectAreaLight){let J=t.get(P);J.color.copy(j).multiplyScalar($),J.halfWidth.set(P.width*.5,0,0),J.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=J,p++}else if(P.isPointLight){let J=t.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),J.distance=P.distance,J.decay=P.decay,P.castShadow){let wt=P.shadow,ot=e.get(P);ot.shadowIntensity=wt.intensity,ot.shadowBias=wt.bias,ot.shadowNormalBias=wt.normalBias,ot.shadowRadius=wt.radius,ot.shadowMapSize=wt.mapSize,ot.shadowCameraNear=wt.camera.near,ot.shadowCameraFar=wt.camera.far,n.pointShadow[v]=ot,n.pointShadowMap[v]=lt,n.pointShadowMatrix[v]=P.shadow.matrix,L++}n.point[v]=J,v++}else if(P.isHemisphereLight){let J=t.get(P);J.skyColor.copy(P.color).multiplyScalar($),J.groundColor.copy(P.groundColor).multiplyScalar($),n.hemi[d]=J,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let G=n.hash;(G.directionalLength!==x||G.pointLength!==v||G.spotLength!==S||G.rectAreaLength!==p||G.hemiLength!==d||G.numDirectionalShadows!==R||G.numPointShadows!==L||G.numSpotShadows!==T||G.numSpotMaps!==Y||G.numLightProbes!==F)&&(n.directional.length=x,n.spot.length=S,n.rectArea.length=p,n.point.length=v,n.hemi.length=d,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=L,n.pointShadowMap.length=L,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=L,n.spotLightMatrix.length=T+Y-O,n.spotLightMap.length=Y,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=F,G.directionalLength=x,G.pointLength=v,G.spotLength=S,G.rectAreaLength=p,G.hemiLength=d,G.numDirectionalShadows=R,G.numPointShadows=L,G.numSpotShadows=T,G.numSpotMaps=Y,G.numLightProbes=F,n.version=Xy++)}function c(l,h){let u=0,f=0,x=0,v=0,S=0,p=h.matrixWorldInverse;for(let d=0,R=l.length;d<R;d++){let L=l[d];if(L.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),u++}else if(L.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(L.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),x++}else if(L.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(L.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(L.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(L.width*.5,0,0),T.halfHeight.set(0,L.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(L.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(L.matrixWorld),T.position.applyMatrix4(p),f++}else if(L.isHemisphereLight){let T=n.hemi[S];T.direction.setFromMatrixPosition(L.matrixWorld),T.direction.transformDirection(p),S++}}}return{setup:o,setupView:c,state:n}}function Qf(i){let t=new Yy(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Ky(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Qf(i),t.set(s,[o])):r>=a.length?(o=new Qf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var fu=class extends us{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Vg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pu=class extends us{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$y=`uniform sampler2D shadow_pass;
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
}`;function Jy(i,t,e){let n=new Bo,s=new we,r=new we,a=new We,o=new fu({depthPacking:Hg}),c=new pu,l={},h=e.maxTextureSize,u={[Ds]:Xn,[Xn]:Ds,[Li]:Li},f=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:Zy,fragmentShader:$y}),x=f.clone();x.defines.HORIZONTAL_PASS=1;let v=new Un;v.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new vn(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oc;let d=this.type;this.render=function(O,F,G){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||O.length===0)return;let A=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),j=i.state;j.setBlending(Is),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let $=d!==is&&this.type===is,it=d===is&&this.type!==is;for(let lt=0,J=O.length;lt<J;lt++){let wt=O[lt],ot=wt.shadow;if(ot===void 0){console.warn("THREE.WebGLShadowMap:",wt,"has no shadow.");continue}if(ot.autoUpdate===!1&&ot.needsUpdate===!1)continue;s.copy(ot.mapSize);let Nt=ot.getFrameExtents();if(s.multiply(Nt),r.copy(ot.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Nt.x),s.x=r.x*Nt.x,ot.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Nt.y),s.y=r.y*Nt.y,ot.mapSize.y=r.y)),ot.map===null||$===!0||it===!0){let Qt=this.type!==is?{minFilter:mi,magFilter:mi}:{};ot.map!==null&&ot.map.dispose(),ot.map=new hs(s.x,s.y,Qt),ot.map.texture.name=wt.name+".shadowMap",ot.camera.updateProjectionMatrix()}i.setRenderTarget(ot.map),i.clear();let Wt=ot.getViewportCount();for(let Qt=0;Qt<Wt;Qt++){let oe=ot.getViewport(Qt);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),j.viewport(a),ot.updateMatrices(wt,Qt),n=ot.getFrustum(),T(F,G,ot.camera,wt,this.type)}ot.isPointLightShadow!==!0&&this.type===is&&R(ot,G),ot.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(A,w,P)};function R(O,F){let G=t.update(S);f.defines.VSM_SAMPLES!==O.blurSamples&&(f.defines.VSM_SAMPLES=O.blurSamples,x.defines.VSM_SAMPLES=O.blurSamples,f.needsUpdate=!0,x.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new hs(s.x,s.y)),f.uniforms.shadow_pass.value=O.map.texture,f.uniforms.resolution.value=O.mapSize,f.uniforms.radius.value=O.radius,i.setRenderTarget(O.mapPass),i.clear(),i.renderBufferDirect(F,null,G,f,S,null),x.uniforms.shadow_pass.value=O.mapPass.texture,x.uniforms.resolution.value=O.mapSize,x.uniforms.radius.value=O.radius,i.setRenderTarget(O.map),i.clear(),i.renderBufferDirect(F,null,G,x,S,null)}function L(O,F,G,A){let w=null,P=G.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(P!==void 0)w=P;else if(w=G.isPointLight===!0?c:o,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let j=w.uuid,$=F.uuid,it=l[j];it===void 0&&(it={},l[j]=it);let lt=it[$];lt===void 0&&(lt=w.clone(),it[$]=lt,F.addEventListener("dispose",Y)),w=lt}if(w.visible=F.visible,w.wireframe=F.wireframe,A===is?w.side=F.shadowSide!==null?F.shadowSide:F.side:w.side=F.shadowSide!==null?F.shadowSide:u[F.side],w.alphaMap=F.alphaMap,w.alphaTest=F.alphaTest,w.map=F.map,w.clipShadows=F.clipShadows,w.clippingPlanes=F.clippingPlanes,w.clipIntersection=F.clipIntersection,w.displacementMap=F.displacementMap,w.displacementScale=F.displacementScale,w.displacementBias=F.displacementBias,w.wireframeLinewidth=F.wireframeLinewidth,w.linewidth=F.linewidth,G.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let j=i.properties.get(w);j.light=G}return w}function T(O,F,G,A,w){if(O.visible===!1)return;if(O.layers.test(F.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&w===is)&&(!O.frustumCulled||n.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,O.matrixWorld);let $=t.update(O),it=O.material;if(Array.isArray(it)){let lt=$.groups;for(let J=0,wt=lt.length;J<wt;J++){let ot=lt[J],Nt=it[ot.materialIndex];if(Nt&&Nt.visible){let Wt=L(O,Nt,A,w);O.onBeforeShadow(i,O,F,G,$,Wt,ot),i.renderBufferDirect(G,null,$,Wt,O,ot),O.onAfterShadow(i,O,F,G,$,Wt,ot)}}}else if(it.visible){let lt=L(O,it,A,w);O.onBeforeShadow(i,O,F,G,$,lt,null),i.renderBufferDirect(G,null,$,lt,O,null),O.onAfterShadow(i,O,F,G,$,lt,null)}}let j=O.children;for(let $=0,it=j.length;$<it;$++)T(j[$],F,G,A,w)}function Y(O){O.target.removeEventListener("dispose",Y);for(let G in l){let A=l[G],w=O.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}var jy={[xh]:vh,[_h]:Sh,[yh]:bh,[Jr]:Mh,[vh]:xh,[Sh]:_h,[bh]:yh,[Mh]:Jr};function Qy(i,t){function e(){let H=!1,Rt=new We,K=null,Z=new We(0,0,0,0);return{setMask:function(Mt){K!==Mt&&!H&&(i.colorMask(Mt,Mt,Mt,Mt),K=Mt)},setLocked:function(Mt){H=Mt},setClear:function(Mt,Lt,me,Ne,hn){hn===!0&&(Mt*=Ne,Lt*=Ne,me*=Ne),Rt.set(Mt,Lt,me,Ne),Z.equals(Rt)===!1&&(i.clearColor(Mt,Lt,me,Ne),Z.copy(Rt))},reset:function(){H=!1,K=null,Z.set(-1,0,0,0)}}}function n(){let H=!1,Rt=!1,K=null,Z=null,Mt=null;return{setReversed:function(Lt){if(Rt!==Lt){let me=t.get("EXT_clip_control");Rt?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT);let Ne=Mt;Mt=null,this.setClear(Ne)}Rt=Lt},getReversed:function(){return Rt},setTest:function(Lt){Lt?Dt(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(Lt){K!==Lt&&!H&&(i.depthMask(Lt),K=Lt)},setFunc:function(Lt){if(Rt&&(Lt=jy[Lt]),Z!==Lt){switch(Lt){case xh:i.depthFunc(i.NEVER);break;case vh:i.depthFunc(i.ALWAYS);break;case _h:i.depthFunc(i.LESS);break;case Jr:i.depthFunc(i.LEQUAL);break;case yh:i.depthFunc(i.EQUAL);break;case Mh:i.depthFunc(i.GEQUAL);break;case Sh:i.depthFunc(i.GREATER);break;case bh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=Lt}},setLocked:function(Lt){H=Lt},setClear:function(Lt){Mt!==Lt&&(Rt&&(Lt=1-Lt),i.clearDepth(Lt),Mt=Lt)},reset:function(){H=!1,K=null,Z=null,Mt=null,Rt=!1}}}function s(){let H=!1,Rt=null,K=null,Z=null,Mt=null,Lt=null,me=null,Ne=null,hn=null;return{setTest:function(Ie){H||(Ie?Dt(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(Ie){Rt!==Ie&&!H&&(i.stencilMask(Ie),Rt=Ie)},setFunc:function(Ie,dn,Qe){(K!==Ie||Z!==dn||Mt!==Qe)&&(i.stencilFunc(Ie,dn,Qe),K=Ie,Z=dn,Mt=Qe)},setOp:function(Ie,dn,Qe){(Lt!==Ie||me!==dn||Ne!==Qe)&&(i.stencilOp(Ie,dn,Qe),Lt=Ie,me=dn,Ne=Qe)},setLocked:function(Ie){H=Ie},setClear:function(Ie){hn!==Ie&&(i.clearStencil(Ie),hn=Ie)},reset:function(){H=!1,Rt=null,K=null,Z=null,Mt=null,Lt=null,me=null,Ne=null,hn=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,x=[],v=null,S=!1,p=null,d=null,R=null,L=null,T=null,Y=null,O=null,F=new fe(0,0,0),G=0,A=!1,w=null,P=null,j=null,$=null,it=null,lt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,wt=0,ot=i.getParameter(i.VERSION);ot.indexOf("WebGL")!==-1?(wt=parseFloat(/^WebGL (\d)/.exec(ot)[1]),J=wt>=1):ot.indexOf("OpenGL ES")!==-1&&(wt=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),J=wt>=2);let Nt=null,Wt={},Qt=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),Me=new We().fromArray(Qt),ht=new We().fromArray(oe);function Pt(H,Rt,K,Z){let Mt=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(H,Lt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<K;me++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(Rt+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return Lt}let Zt={};Zt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Zt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Zt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Zt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Dt(i.DEPTH_TEST),a.setFunc(Jr),ne(!1),St(tf),Dt(i.CULL_FACE),D(Is);function Dt(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function ce(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function et(H,Rt){return u[H]!==Rt?(i.bindFramebuffer(H,Rt),u[H]=Rt,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Rt),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function pt(H,Rt){let K=x,Z=!1;if(H){K=f.get(Rt),K===void 0&&(K=[],f.set(Rt,K));let Mt=H.textures;if(K.length!==Mt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,me=Mt.length;Lt<me;Lt++)K[Lt]=i.COLOR_ATTACHMENT0+Lt;K.length=Mt.length,Z=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,Z=!0);Z&&i.drawBuffers(K)}function ft(H){return v!==H?(i.useProgram(H),v=H,!0):!1}let Vt={[rr]:i.FUNC_ADD,[mg]:i.FUNC_SUBTRACT,[gg]:i.FUNC_REVERSE_SUBTRACT};Vt[xg]=i.MIN,Vt[vg]=i.MAX;let pe={[_g]:i.ZERO,[yg]:i.ONE,[Mg]:i.SRC_COLOR,[mh]:i.SRC_ALPHA,[Ag]:i.SRC_ALPHA_SATURATE,[wg]:i.DST_COLOR,[bg]:i.DST_ALPHA,[Sg]:i.ONE_MINUS_SRC_COLOR,[gh]:i.ONE_MINUS_SRC_ALPHA,[Tg]:i.ONE_MINUS_DST_COLOR,[Eg]:i.ONE_MINUS_DST_ALPHA,[Rg]:i.CONSTANT_COLOR,[Cg]:i.ONE_MINUS_CONSTANT_COLOR,[Pg]:i.CONSTANT_ALPHA,[Ig]:i.ONE_MINUS_CONSTANT_ALPHA};function D(H,Rt,K,Z,Mt,Lt,me,Ne,hn,Ie){if(H===Is){S===!0&&(ce(i.BLEND),S=!1);return}if(S===!1&&(Dt(i.BLEND),S=!0),H!==pg){if(H!==p||Ie!==A){if((d!==rr||T!==rr)&&(i.blendEquation(i.FUNC_ADD),d=rr,T=rr),Ie)switch(H){case Yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ef:i.blendFunc(i.ONE,i.ONE);break;case nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ef:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}R=null,L=null,Y=null,O=null,F.set(0,0,0),G=0,p=H,A=Ie}return}Mt=Mt||Rt,Lt=Lt||K,me=me||Z,(Rt!==d||Mt!==T)&&(i.blendEquationSeparate(Vt[Rt],Vt[Mt]),d=Rt,T=Mt),(K!==R||Z!==L||Lt!==Y||me!==O)&&(i.blendFuncSeparate(pe[K],pe[Z],pe[Lt],pe[me]),R=K,L=Z,Y=Lt,O=me),(Ne.equals(F)===!1||hn!==G)&&(i.blendColor(Ne.r,Ne.g,Ne.b,hn),F.copy(Ne),G=hn),p=H,A=!1}function Xt(H,Rt){H.side===Li?ce(i.CULL_FACE):Dt(i.CULL_FACE);let K=H.side===Xn;Rt&&(K=!K),ne(K),H.blending===Yr&&H.transparent===!1?D(Is):D(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let Z=H.stencilWrite;o.setTest(Z),Z&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Se(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Dt(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(H){w!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),w=H)}function St(H){H!==ug?(Dt(i.CULL_FACE),H!==P&&(H===tf?i.cullFace(i.BACK):H===dg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),P=H}function bt(H){H!==j&&(J&&i.lineWidth(H),j=H)}function Se(H,Rt,K){H?(Dt(i.POLYGON_OFFSET_FILL),($!==Rt||it!==K)&&(i.polygonOffset(Rt,K),$=Rt,it=K)):ce(i.POLYGON_OFFSET_FILL)}function qt(H){H?Dt(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function C(H){H===void 0&&(H=i.TEXTURE0+lt-1),Nt!==H&&(i.activeTexture(H),Nt=H)}function _(H,Rt,K){K===void 0&&(Nt===null?K=i.TEXTURE0+lt-1:K=Nt);let Z=Wt[K];Z===void 0&&(Z={type:void 0,texture:void 0},Wt[K]=Z),(Z.type!==H||Z.texture!==Rt)&&(Nt!==K&&(i.activeTexture(K),Nt=K),i.bindTexture(H,Rt||Zt[H]),Z.type=H,Z.texture=Rt)}function k(){let H=Wt[Nt];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function dt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _t(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ut(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ie(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function zt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ue(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function At(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $t(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function he(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xe(H){Me.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Me.copy(H))}function Kt(H){ht.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),ht.copy(H))}function De(H,Rt){let K=l.get(Rt);K===void 0&&(K=new WeakMap,l.set(Rt,K));let Z=K.get(H);Z===void 0&&(Z=i.getUniformBlockIndex(Rt,H.name),K.set(H,Z))}function be(H,Rt){let Z=l.get(Rt).get(H);c.get(Rt)!==Z&&(i.uniformBlockBinding(Rt,Z,H.__bindingPointIndex),c.set(Rt,Z))}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Nt=null,Wt={},u={},f=new WeakMap,x=[],v=null,S=!1,p=null,d=null,R=null,L=null,T=null,Y=null,O=null,F=new fe(0,0,0),G=0,A=!1,w=null,P=null,j=null,$=null,it=null,Me.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Dt,disable:ce,bindFramebuffer:et,drawBuffers:pt,useProgram:ft,setBlending:D,setMaterial:Xt,setFlipSided:ne,setCullFace:St,setLineWidth:bt,setPolygonOffset:Se,setScissorTest:qt,activeTexture:C,bindTexture:_,unbindTexture:k,compressedTexImage2D:dt,compressedTexImage3D:_t,texImage2D:$t,texImage3D:he,updateUBOMapping:De,uniformBlockBinding:be,texStorage2D:Ue,texStorage3D:At,texSubImage2D:ut,texSubImage3D:ie,compressedTexSubImage2D:zt,compressedTexSubImage3D:Yt,scissor:xe,viewport:Kt,reset:je}}function tp(i,t,e,n){let s=tM(n);switch(e){case gp:return i*t;case vp:return i*t;case _p:return i*t*2;case Ou:return i*t/s.components*s.byteLength;case Fu:return i*t/s.components*s.byteLength;case yp:return i*t*2/s.components*s.byteLength;case Bu:return i*t*2/s.components*s.byteLength;case xp:return i*t*3/s.components*s.byteLength;case pi:return i*t*4/s.components*s.byteLength;case ku:return i*t*4/s.components*s.byteLength;case Ja:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qa:case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ch:case Ih:return Math.max(i,16)*Math.max(t,8)/4;case Rh:case Ph:return Math.max(i,8)*Math.max(t,8)/2;case Lh:case Dh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case kh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Hh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Gh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Kh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ec:case Zh:case $h:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mp:case Jh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case jh:case Qh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tM(i){switch(i){case ls:case fp:return{byteLength:1,components:1};case Oo:case pp:case Vo:return{byteLength:2,components:1};case Uu:case Nu:return{byteLength:2,components:4};case cr:case Du:case Gi:return{byteLength:4,components:1};case mp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function eM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new we,h=new WeakMap,u,f=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,_){return x?new OffscreenCanvas(C,_):sc("canvas")}function S(C,_,k){let dt=1,_t=qt(C);if((_t.width>k||_t.height>k)&&(dt=k/Math.max(_t.width,_t.height)),dt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ut=Math.floor(dt*_t.width),ie=Math.floor(dt*_t.height);u===void 0&&(u=v(ut,ie));let zt=_?v(ut,ie):u;return zt.width=ut,zt.height=ie,zt.getContext("2d").drawImage(C,0,0,ut,ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+ut+"x"+ie+")."),zt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),C;return C}function p(C){return C.generateMipmaps}function d(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function L(C,_,k,dt,_t=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ut=_;if(_===i.RED&&(k===i.FLOAT&&(ut=i.R32F),k===i.HALF_FLOAT&&(ut=i.R16F),k===i.UNSIGNED_BYTE&&(ut=i.R8)),_===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(ut=i.R8UI),k===i.UNSIGNED_SHORT&&(ut=i.R16UI),k===i.UNSIGNED_INT&&(ut=i.R32UI),k===i.BYTE&&(ut=i.R8I),k===i.SHORT&&(ut=i.R16I),k===i.INT&&(ut=i.R32I)),_===i.RG&&(k===i.FLOAT&&(ut=i.RG32F),k===i.HALF_FLOAT&&(ut=i.RG16F),k===i.UNSIGNED_BYTE&&(ut=i.RG8)),_===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(ut=i.RG8UI),k===i.UNSIGNED_SHORT&&(ut=i.RG16UI),k===i.UNSIGNED_INT&&(ut=i.RG32UI),k===i.BYTE&&(ut=i.RG8I),k===i.SHORT&&(ut=i.RG16I),k===i.INT&&(ut=i.RG32I)),_===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),k===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),k===i.UNSIGNED_INT&&(ut=i.RGB32UI),k===i.BYTE&&(ut=i.RGB8I),k===i.SHORT&&(ut=i.RGB16I),k===i.INT&&(ut=i.RGB32I)),_===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),k===i.UNSIGNED_INT&&(ut=i.RGBA32UI),k===i.BYTE&&(ut=i.RGBA8I),k===i.SHORT&&(ut=i.RGBA16I),k===i.INT&&(ut=i.RGBA32I)),_===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),_===i.RGBA){let ie=_t?Bc:Ge.getTransfer(dt);k===i.FLOAT&&(ut=i.RGBA32F),k===i.HALF_FLOAT&&(ut=i.RGBA16F),k===i.UNSIGNED_BYTE&&(ut=ie===on?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function T(C,_){let k;return C?_===null||_===cr||_===to?k=i.DEPTH24_STENCIL8:_===Gi?k=i.DEPTH32F_STENCIL8:_===Oo&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===cr||_===to?k=i.DEPTH_COMPONENT24:_===Gi?k=i.DEPTH_COMPONENT32F:_===Oo&&(k=i.DEPTH_COMPONENT16),k}function Y(C,_){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==mi&&C.minFilter!==bi?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function O(C){let _=C.target;_.removeEventListener("dispose",O),G(_),_.isVideoTexture&&h.delete(_)}function F(C){let _=C.target;_.removeEventListener("dispose",F),w(_)}function G(C){let _=n.get(C);if(_.__webglInit===void 0)return;let k=C.source,dt=f.get(k);if(dt){let _t=dt[_.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&A(C),Object.keys(dt).length===0&&f.delete(k)}n.remove(C)}function A(C){let _=n.get(C);i.deleteTexture(_.__webglTexture);let k=C.source,dt=f.get(k);delete dt[_.__cacheKey],a.memory.textures--}function w(C){let _=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(_.__webglFramebuffer[dt]))for(let _t=0;_t<_.__webglFramebuffer[dt].length;_t++)i.deleteFramebuffer(_.__webglFramebuffer[dt][_t]);else i.deleteFramebuffer(_.__webglFramebuffer[dt]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[dt])}else{if(Array.isArray(_.__webglFramebuffer))for(let dt=0;dt<_.__webglFramebuffer.length;dt++)i.deleteFramebuffer(_.__webglFramebuffer[dt]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let dt=0;dt<_.__webglColorRenderbuffer.length;dt++)_.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[dt]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let k=C.textures;for(let dt=0,_t=k.length;dt<_t;dt++){let ut=n.get(k[dt]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(k[dt])}n.remove(C)}let P=0;function j(){P=0}function $(){let C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function it(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function lt(C,_){let k=n.get(C);if(C.isVideoTexture&&bt(C),C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){let dt=C.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ht(k,C,_);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+_)}function J(C,_){let k=n.get(C);if(C.version>0&&k.__version!==C.version){ht(k,C,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+_)}function wt(C,_){let k=n.get(C);if(C.version>0&&k.__version!==C.version){ht(k,C,_);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+_)}function ot(C,_){let k=n.get(C);if(C.version>0&&k.__version!==C.version){Pt(k,C,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+_)}let Nt={[Th]:i.REPEAT,[ar]:i.CLAMP_TO_EDGE,[Ah]:i.MIRRORED_REPEAT},Wt={[mi]:i.NEAREST,[zg]:i.NEAREST_MIPMAP_NEAREST,[Sa]:i.NEAREST_MIPMAP_LINEAR,[bi]:i.LINEAR,[kl]:i.LINEAR_MIPMAP_NEAREST,[rs]:i.LINEAR_MIPMAP_LINEAR},Qt={[Wg]:i.NEVER,[$g]:i.ALWAYS,[Xg]:i.LESS,[bp]:i.LEQUAL,[qg]:i.EQUAL,[Zg]:i.GEQUAL,[Yg]:i.GREATER,[Kg]:i.NOTEQUAL};function oe(C,_){if(_.type===Gi&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===bi||_.magFilter===kl||_.magFilter===Sa||_.magFilter===rs||_.minFilter===bi||_.minFilter===kl||_.minFilter===Sa||_.minFilter===rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Nt[_.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Nt[_.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Nt[_.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Wt[_.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Wt[_.minFilter]),_.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Qt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===mi||_.minFilter!==Sa&&_.minFilter!==rs||_.type===Gi&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Me(C,_){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",O));let dt=_.source,_t=f.get(dt);_t===void 0&&(_t={},f.set(dt,_t));let ut=it(_);if(ut!==C.__cacheKey){_t[ut]===void 0&&(_t[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),_t[ut].usedTimes++;let ie=_t[C.__cacheKey];ie!==void 0&&(_t[C.__cacheKey].usedTimes--,ie.usedTimes===0&&A(_)),C.__cacheKey=ut,C.__webglTexture=_t[ut].texture}return k}function ht(C,_,k){let dt=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(dt=i.TEXTURE_3D);let _t=Me(C,_),ut=_.source;e.bindTexture(dt,C.__webglTexture,i.TEXTURE0+k);let ie=n.get(ut);if(ut.version!==ie.__version||_t===!0){e.activeTexture(i.TEXTURE0+k);let zt=Ge.getPrimaries(Ge.workingColorSpace),Yt=_.colorSpace===Di?null:Ge.getPrimaries(_.colorSpace),Ue=_.colorSpace===Di||zt===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let At=S(_.image,!1,s.maxTextureSize);At=Se(_,At);let $t=r.convert(_.format,_.colorSpace),he=r.convert(_.type),xe=L(_.internalFormat,$t,he,_.colorSpace,_.isVideoTexture);oe(dt,_);let Kt,De=_.mipmaps,be=_.isVideoTexture!==!0,je=ie.__version===void 0||_t===!0,H=ut.dataReady,Rt=Y(_,At);if(_.isDepthTexture)xe=T(_.format===eo,_.type),je&&(be?e.texStorage2D(i.TEXTURE_2D,1,xe,At.width,At.height):e.texImage2D(i.TEXTURE_2D,0,xe,At.width,At.height,0,$t,he,null));else if(_.isDataTexture)if(De.length>0){be&&je&&e.texStorage2D(i.TEXTURE_2D,Rt,xe,De[0].width,De[0].height);for(let K=0,Z=De.length;K<Z;K++)Kt=De[K],be?H&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Kt.width,Kt.height,$t,he,Kt.data):e.texImage2D(i.TEXTURE_2D,K,xe,Kt.width,Kt.height,0,$t,he,Kt.data);_.generateMipmaps=!1}else be?(je&&e.texStorage2D(i.TEXTURE_2D,Rt,xe,At.width,At.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At.width,At.height,$t,he,At.data)):e.texImage2D(i.TEXTURE_2D,0,xe,At.width,At.height,0,$t,he,At.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){be&&je&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,xe,De[0].width,De[0].height,At.depth);for(let K=0,Z=De.length;K<Z;K++)if(Kt=De[K],_.format!==pi)if($t!==null)if(be){if(H)if(_.layerUpdates.size>0){let Mt=tp(Kt.width,Kt.height,_.format,_.type);for(let Lt of _.layerUpdates){let me=Kt.data.subarray(Lt*Mt/Kt.data.BYTES_PER_ELEMENT,(Lt+1)*Mt/Kt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,Lt,Kt.width,Kt.height,1,$t,me)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Kt.width,Kt.height,At.depth,$t,Kt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,xe,Kt.width,Kt.height,At.depth,0,Kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Kt.width,Kt.height,At.depth,$t,he,Kt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,xe,Kt.width,Kt.height,At.depth,0,$t,he,Kt.data)}else{be&&je&&e.texStorage2D(i.TEXTURE_2D,Rt,xe,De[0].width,De[0].height);for(let K=0,Z=De.length;K<Z;K++)Kt=De[K],_.format!==pi?$t!==null?be?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Kt.width,Kt.height,$t,Kt.data):e.compressedTexImage2D(i.TEXTURE_2D,K,xe,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?H&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Kt.width,Kt.height,$t,he,Kt.data):e.texImage2D(i.TEXTURE_2D,K,xe,Kt.width,Kt.height,0,$t,he,Kt.data)}else if(_.isDataArrayTexture)if(be){if(je&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,xe,At.width,At.height,At.depth),H)if(_.layerUpdates.size>0){let K=tp(At.width,At.height,_.format,_.type);for(let Z of _.layerUpdates){let Mt=At.data.subarray(Z*K/At.data.BYTES_PER_ELEMENT,(Z+1)*K/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,At.width,At.height,1,$t,he,Mt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,$t,he,At.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xe,At.width,At.height,At.depth,0,$t,he,At.data);else if(_.isData3DTexture)be?(je&&e.texStorage3D(i.TEXTURE_3D,Rt,xe,At.width,At.height,At.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,$t,he,At.data)):e.texImage3D(i.TEXTURE_3D,0,xe,At.width,At.height,At.depth,0,$t,he,At.data);else if(_.isFramebufferTexture){if(je)if(be)e.texStorage2D(i.TEXTURE_2D,Rt,xe,At.width,At.height);else{let K=At.width,Z=At.height;for(let Mt=0;Mt<Rt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,xe,K,Z,0,$t,he,null),K>>=1,Z>>=1}}else if(De.length>0){if(be&&je){let K=qt(De[0]);e.texStorage2D(i.TEXTURE_2D,Rt,xe,K.width,K.height)}for(let K=0,Z=De.length;K<Z;K++)Kt=De[K],be?H&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,$t,he,Kt):e.texImage2D(i.TEXTURE_2D,K,xe,$t,he,Kt);_.generateMipmaps=!1}else if(be){if(je){let K=qt(At);e.texStorage2D(i.TEXTURE_2D,Rt,xe,K.width,K.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,$t,he,At)}else e.texImage2D(i.TEXTURE_2D,0,xe,$t,he,At);p(_)&&d(dt),ie.__version=ut.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function Pt(C,_,k){if(_.image.length!==6)return;let dt=Me(C,_),_t=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);let ut=n.get(_t);if(_t.version!==ut.__version||dt===!0){e.activeTexture(i.TEXTURE0+k);let ie=Ge.getPrimaries(Ge.workingColorSpace),zt=_.colorSpace===Di?null:Ge.getPrimaries(_.colorSpace),Yt=_.colorSpace===Di||ie===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let Ue=_.isCompressedTexture||_.image[0].isCompressedTexture,At=_.image[0]&&_.image[0].isDataTexture,$t=[];for(let Z=0;Z<6;Z++)!Ue&&!At?$t[Z]=S(_.image[Z],!0,s.maxCubemapSize):$t[Z]=At?_.image[Z].image:_.image[Z],$t[Z]=Se(_,$t[Z]);let he=$t[0],xe=r.convert(_.format,_.colorSpace),Kt=r.convert(_.type),De=L(_.internalFormat,xe,Kt,_.colorSpace),be=_.isVideoTexture!==!0,je=ut.__version===void 0||dt===!0,H=_t.dataReady,Rt=Y(_,he);oe(i.TEXTURE_CUBE_MAP,_);let K;if(Ue){be&&je&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,De,he.width,he.height);for(let Z=0;Z<6;Z++){K=$t[Z].mipmaps;for(let Mt=0;Mt<K.length;Mt++){let Lt=K[Mt];_.format!==pi?xe!==null?be?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt,0,0,Lt.width,Lt.height,xe,Lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt,De,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt,0,0,Lt.width,Lt.height,xe,Kt,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt,De,Lt.width,Lt.height,0,xe,Kt,Lt.data)}}}else{if(K=_.mipmaps,be&&je){K.length>0&&Rt++;let Z=qt($t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,De,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(At){be?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,$t[Z].width,$t[Z].height,xe,Kt,$t[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,De,$t[Z].width,$t[Z].height,0,xe,Kt,$t[Z].data);for(let Mt=0;Mt<K.length;Mt++){let me=K[Mt].image[Z].image;be?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt+1,0,0,me.width,me.height,xe,Kt,me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt+1,De,me.width,me.height,0,xe,Kt,me.data)}}else{be?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,xe,Kt,$t[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,De,xe,Kt,$t[Z]);for(let Mt=0;Mt<K.length;Mt++){let Lt=K[Mt];be?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt+1,0,0,xe,Kt,Lt.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt+1,De,xe,Kt,Lt.image[Z])}}}p(_)&&d(i.TEXTURE_CUBE_MAP),ut.__version=_t.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function Zt(C,_,k,dt,_t,ut){let ie=r.convert(k.format,k.colorSpace),zt=r.convert(k.type),Yt=L(k.internalFormat,ie,zt,k.colorSpace),Ue=n.get(_),At=n.get(k);if(At.__renderTarget=_,!Ue.__hasExternalTextures){let $t=Math.max(1,_.width>>ut),he=Math.max(1,_.height>>ut);_t===i.TEXTURE_3D||_t===i.TEXTURE_2D_ARRAY?e.texImage3D(_t,ut,Yt,$t,he,_.depth,0,ie,zt,null):e.texImage2D(_t,ut,Yt,$t,he,0,ie,zt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),St(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,_t,At.__webglTexture,0,ne(_)):(_t===i.TEXTURE_2D||_t>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,_t,At.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(C,_,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),_.depthBuffer){let dt=_.depthTexture,_t=dt&&dt.isDepthTexture?dt.type:null,ut=T(_.stencilBuffer,_t),ie=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=ne(_);St(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,ut,_.width,_.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,ut,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ut,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,C)}else{let dt=_.textures;for(let _t=0;_t<dt.length;_t++){let ut=dt[_t],ie=r.convert(ut.format,ut.colorSpace),zt=r.convert(ut.type),Yt=L(ut.internalFormat,ie,zt,ut.colorSpace),Ue=ne(_);k&&St(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,Yt,_.width,_.height):St(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue,Yt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Yt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(C,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let dt=n.get(_.depthTexture);dt.__renderTarget=_,(!dt.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),lt(_.depthTexture,0);let _t=dt.__webglTexture,ut=ne(_);if(_.depthTexture.format===Kr)St(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_t,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_t,0);else if(_.depthTexture.format===eo)St(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_t,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_t,0);else throw new Error("Unknown depthTexture format")}function et(C){let _=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let dt=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),dt){let _t=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,dt.removeEventListener("dispose",_t)};dt.addEventListener("dispose",_t),_.__depthDisposeCallback=_t}_.__boundDepthTexture=dt}if(C.depthTexture&&!_.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");ce(_.__webglFramebuffer,C)}else if(k){_.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[dt]),_.__webglDepthbuffer[dt]===void 0)_.__webglDepthbuffer[dt]=i.createRenderbuffer(),Dt(_.__webglDepthbuffer[dt],C,!1);else{let _t=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=_.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,ut)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Dt(_.__webglDepthbuffer,C,!1);else{let dt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,_t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(C,_,k){let dt=n.get(C);_!==void 0&&Zt(dt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&et(C)}function ft(C){let _=C.texture,k=n.get(C),dt=n.get(_);C.addEventListener("dispose",F);let _t=C.textures,ut=C.isWebGLCubeRenderTarget===!0,ie=_t.length>1;if(ie||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=_.version,a.memory.textures++),ut){k.__webglFramebuffer=[];for(let zt=0;zt<6;zt++)if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer[zt]=[];for(let Yt=0;Yt<_.mipmaps.length;Yt++)k.__webglFramebuffer[zt][Yt]=i.createFramebuffer()}else k.__webglFramebuffer[zt]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer=[];for(let zt=0;zt<_.mipmaps.length;zt++)k.__webglFramebuffer[zt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ie)for(let zt=0,Yt=_t.length;zt<Yt;zt++){let Ue=n.get(_t[zt]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&St(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let zt=0;zt<_t.length;zt++){let Yt=_t[zt];k.__webglColorRenderbuffer[zt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[zt]);let Ue=r.convert(Yt.format,Yt.colorSpace),At=r.convert(Yt.type),$t=L(Yt.internalFormat,Ue,At,Yt.colorSpace,C.isXRRenderTarget===!0),he=ne(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,he,$t,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,k.__webglColorRenderbuffer[zt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),oe(i.TEXTURE_CUBE_MAP,_);for(let zt=0;zt<6;zt++)if(_.mipmaps&&_.mipmaps.length>0)for(let Yt=0;Yt<_.mipmaps.length;Yt++)Zt(k.__webglFramebuffer[zt][Yt],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Yt);else Zt(k.__webglFramebuffer[zt],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0);p(_)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ie){for(let zt=0,Yt=_t.length;zt<Yt;zt++){let Ue=_t[zt],At=n.get(Ue);e.bindTexture(i.TEXTURE_2D,At.__webglTexture),oe(i.TEXTURE_2D,Ue),Zt(k.__webglFramebuffer,C,Ue,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,0),p(Ue)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let zt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(zt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(zt,dt.__webglTexture),oe(zt,_),_.mipmaps&&_.mipmaps.length>0)for(let Yt=0;Yt<_.mipmaps.length;Yt++)Zt(k.__webglFramebuffer[Yt],C,_,i.COLOR_ATTACHMENT0,zt,Yt);else Zt(k.__webglFramebuffer,C,_,i.COLOR_ATTACHMENT0,zt,0);p(_)&&d(zt),e.unbindTexture()}C.depthBuffer&&et(C)}function Vt(C){let _=C.textures;for(let k=0,dt=_.length;k<dt;k++){let _t=_[k];if(p(_t)){let ut=R(C),ie=n.get(_t).__webglTexture;e.bindTexture(ut,ie),d(ut),e.unbindTexture()}}}let pe=[],D=[];function Xt(C){if(C.samples>0){if(St(C)===!1){let _=C.textures,k=C.width,dt=C.height,_t=i.COLOR_BUFFER_BIT,ut=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(C),zt=_.length>1;if(zt)for(let Yt=0;Yt<_.length;Yt++)e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let Yt=0;Yt<_.length;Yt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(_t|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(_t|=i.STENCIL_BUFFER_BIT)),zt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[Yt]);let Ue=n.get(_[Yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ue,0)}i.blitFramebuffer(0,0,k,dt,0,0,k,dt,_t,i.NEAREST),c===!0&&(pe.length=0,D.length=0,pe.push(i.COLOR_ATTACHMENT0+Yt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(pe.push(ut),D.push(ut),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),zt)for(let Yt=0;Yt<_.length;Yt++){e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,ie.__webglColorRenderbuffer[Yt]);let Ue=n.get(_[Yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,Ue,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let _=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function ne(C){return Math.min(s.maxSamples,C.samples)}function St(C){let _=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function bt(C){let _=a.render.frame;h.get(C)!==_&&(h.set(C,_),C.update())}function Se(C,_){let k=C.colorSpace,dt=C.format,_t=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==so&&k!==Di&&(Ge.getTransfer(k)===on?(dt!==pi||_t!==ls)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),_}function qt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=$,this.resetTextureUnits=j,this.setTexture2D=lt,this.setTexture2DArray=J,this.setTexture3D=wt,this.setTextureCube=ot,this.rebindTextures=pt,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Zt,this.useMultisampledRTT=St}function nM(i,t){function e(n,s=Di){let r,a=Ge.getTransfer(s);if(n===ls)return i.UNSIGNED_BYTE;if(n===Uu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fp)return i.BYTE;if(n===pp)return i.SHORT;if(n===Oo)return i.UNSIGNED_SHORT;if(n===Du)return i.INT;if(n===cr)return i.UNSIGNED_INT;if(n===Gi)return i.FLOAT;if(n===Vo)return i.HALF_FLOAT;if(n===gp)return i.ALPHA;if(n===xp)return i.RGB;if(n===pi)return i.RGBA;if(n===vp)return i.LUMINANCE;if(n===_p)return i.LUMINANCE_ALPHA;if(n===Kr)return i.DEPTH_COMPONENT;if(n===eo)return i.DEPTH_STENCIL;if(n===Ou)return i.RED;if(n===Fu)return i.RED_INTEGER;if(n===yp)return i.RG;if(n===Bu)return i.RG_INTEGER;if(n===ku)return i.RGBA_INTEGER;if(n===Ja||n===ja||n===Qa||n===tc)if(a===on)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rh||n===Ch||n===Ph||n===Ih)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ch)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ph)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ih)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lh||n===Dh||n===Uh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lh||n===Dh)return a===on?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uh)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nh||n===Oh||n===Fh||n===Bh||n===kh||n===zh||n===Vh||n===Hh||n===Gh||n===Wh||n===Xh||n===qh||n===Yh||n===Kh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nh)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oh)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fh)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bh)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kh)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zh)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vh)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hh)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gh)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wh)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xh)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qh)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yh)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kh)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ec||n===Zh||n===$h)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ec)return a===on?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$h)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mp||n===Jh||n===jh||n===Qh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===to?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var mu=class extends Qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ps=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},iM={type:"move"},No=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let S of t.hand.values()){let p=e.getJointPose(S,n),d=this._getHandJoint(l,S);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),x=.02,v=.005;l.inputState.pinching&&f>x+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=x-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(iM)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ps;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},sM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rM=`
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

}`,gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new qn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ai({vertexShader:sM,fragmentShader:rM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new vn(new fc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends Us{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,x=null,v=null,S=new gu,p=e.getContextAttributes(),d=null,R=null,L=[],T=[],Y=new we,O=null,F=new Qn;F.viewport=new We;let G=new Qn;G.viewport=new We;let A=[F,G],w=new mu,P=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ht){let Pt=L[ht];return Pt===void 0&&(Pt=new No,L[ht]=Pt),Pt.getTargetRaySpace()},this.getControllerGrip=function(ht){let Pt=L[ht];return Pt===void 0&&(Pt=new No,L[ht]=Pt),Pt.getGripSpace()},this.getHand=function(ht){let Pt=L[ht];return Pt===void 0&&(Pt=new No,L[ht]=Pt),Pt.getHandSpace()};function $(ht){let Pt=T.indexOf(ht.inputSource);if(Pt===-1)return;let Zt=L[Pt];Zt!==void 0&&(Zt.update(ht.inputSource,ht.frame,l||a),Zt.dispatchEvent({type:ht.type,data:ht.inputSource}))}function it(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",it),s.removeEventListener("inputsourceschange",lt);for(let ht=0;ht<L.length;ht++){let Pt=T[ht];Pt!==null&&(T[ht]=null,L[ht].disconnect(Pt))}P=null,j=null,S.reset(),t.setRenderTarget(d),x=null,f=null,u=null,s=null,R=null,Me.stop(),n.isPresenting=!1,t.setPixelRatio(O),t.setSize(Y.width,Y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ht){r=ht,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ht){o=ht,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ht){l=ht},this.getBaseLayer=function(){return f!==null?f:x},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(ht){if(s=ht,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",it),s.addEventListener("inputsourceschange",lt),p.xrCompatible!==!0&&await e.makeXRCompatible(),O=t.getPixelRatio(),t.getSize(Y),s.renderState.layers===void 0){let Pt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),R=new hs(x.framebufferWidth,x.framebufferHeight,{format:pi,type:ls,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let Pt=null,Zt=null,Dt=null;p.depth&&(Dt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=p.stencil?eo:Kr,Zt=p.stencil?to:cr);let ce={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(ce),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),R=new hs(f.textureWidth,f.textureHeight,{format:pi,type:ls,depthTexture:new gc(f.textureWidth,f.textureHeight,Zt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Me.setContext(s),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function lt(ht){for(let Pt=0;Pt<ht.removed.length;Pt++){let Zt=ht.removed[Pt],Dt=T.indexOf(Zt);Dt>=0&&(T[Dt]=null,L[Dt].disconnect(Zt))}for(let Pt=0;Pt<ht.added.length;Pt++){let Zt=ht.added[Pt],Dt=T.indexOf(Zt);if(Dt===-1){for(let et=0;et<L.length;et++)if(et>=T.length){T.push(Zt),Dt=et;break}else if(T[et]===null){T[et]=Zt,Dt=et;break}if(Dt===-1)break}let ce=L[Dt];ce&&ce.connect(Zt)}}let J=new V,wt=new V;function ot(ht,Pt,Zt){J.setFromMatrixPosition(Pt.matrixWorld),wt.setFromMatrixPosition(Zt.matrixWorld);let Dt=J.distanceTo(wt),ce=Pt.projectionMatrix.elements,et=Zt.projectionMatrix.elements,pt=ce[14]/(ce[10]-1),ft=ce[14]/(ce[10]+1),Vt=(ce[9]+1)/ce[5],pe=(ce[9]-1)/ce[5],D=(ce[8]-1)/ce[0],Xt=(et[8]+1)/et[0],ne=pt*D,St=pt*Xt,bt=Dt/(-D+Xt),Se=bt*-D;if(Pt.matrixWorld.decompose(ht.position,ht.quaternion,ht.scale),ht.translateX(Se),ht.translateZ(bt),ht.matrixWorld.compose(ht.position,ht.quaternion,ht.scale),ht.matrixWorldInverse.copy(ht.matrixWorld).invert(),ce[10]===-1)ht.projectionMatrix.copy(Pt.projectionMatrix),ht.projectionMatrixInverse.copy(Pt.projectionMatrixInverse);else{let qt=pt+bt,C=ft+bt,_=ne-Se,k=St+(Dt-Se),dt=Vt*ft/C*qt,_t=pe*ft/C*qt;ht.projectionMatrix.makePerspective(_,k,dt,_t,qt,C),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert()}}function Nt(ht,Pt){Pt===null?ht.matrixWorld.copy(ht.matrix):ht.matrixWorld.multiplyMatrices(Pt.matrixWorld,ht.matrix),ht.matrixWorldInverse.copy(ht.matrixWorld).invert()}this.updateCamera=function(ht){if(s===null)return;let Pt=ht.near,Zt=ht.far;S.texture!==null&&(S.depthNear>0&&(Pt=S.depthNear),S.depthFar>0&&(Zt=S.depthFar)),w.near=G.near=F.near=Pt,w.far=G.far=F.far=Zt,(P!==w.near||j!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),P=w.near,j=w.far),F.layers.mask=ht.layers.mask|2,G.layers.mask=ht.layers.mask|4,w.layers.mask=F.layers.mask|G.layers.mask;let Dt=ht.parent,ce=w.cameras;Nt(w,Dt);for(let et=0;et<ce.length;et++)Nt(ce[et],Dt);ce.length===2?ot(w,F,G):w.projectionMatrix.copy(F.projectionMatrix),Wt(ht,w,Dt)};function Wt(ht,Pt,Zt){Zt===null?ht.matrix.copy(Pt.matrixWorld):(ht.matrix.copy(Zt.matrixWorld),ht.matrix.invert(),ht.matrix.multiply(Pt.matrixWorld)),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.updateMatrixWorld(!0),ht.projectionMatrix.copy(Pt.projectionMatrix),ht.projectionMatrixInverse.copy(Pt.projectionMatrixInverse),ht.isPerspectiveCamera&&(ht.fov=Fo*2*Math.atan(1/ht.projectionMatrix.elements[5]),ht.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&x===null))return c},this.setFoveation=function(ht){c=ht,f!==null&&(f.fixedFoveation=ht),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ht)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(w)};let Qt=null;function oe(ht,Pt){if(h=Pt.getViewerPose(l||a),v=Pt,h!==null){let Zt=h.views;x!==null&&(t.setRenderTargetFramebuffer(R,x.framebuffer),t.setRenderTarget(R));let Dt=!1;Zt.length!==w.cameras.length&&(w.cameras.length=0,Dt=!0);for(let et=0;et<Zt.length;et++){let pt=Zt[et],ft=null;if(x!==null)ft=x.getViewport(pt);else{let pe=u.getViewSubImage(f,pt);ft=pe.viewport,et===0&&(t.setRenderTargetTextures(R,pe.colorTexture,f.ignoreDepthValues?void 0:pe.depthStencilTexture),t.setRenderTarget(R))}let Vt=A[et];Vt===void 0&&(Vt=new Qn,Vt.layers.enable(et),Vt.viewport=new We,A[et]=Vt),Vt.matrix.fromArray(pt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(pt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(ft.x,ft.y,ft.width,ft.height),et===0&&(w.matrix.copy(Vt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Dt===!0&&w.cameras.push(Vt)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")){let et=u.getDepthInformation(Zt[0]);et&&et.isValid&&et.texture&&S.init(t,et,s.renderState)}}for(let Zt=0;Zt<L.length;Zt++){let Dt=T[Zt],ce=L[Zt];Dt!==null&&ce!==void 0&&ce.update(Dt,Pt,l||a)}Qt&&Qt(ht,Pt),Pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Pt}),v=null}let Me=new Rp;Me.setAnimationLoop(oe),this.setAnimationLoop=function(ht){Qt=ht},this.dispose=function(){}}},ir=new Wi,oM=new Je;function aM(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Ap(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,R,L,T){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&x(p,d,T)):d.isMeshMatcapMaterial?(r(p,d),v(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),S(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?c(p,d,R,L):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Xn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Xn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let R=t.get(d),L=R.envMap,T=R.envMapRotation;L&&(p.envMap.value=L,ir.copy(T),ir.x*=-1,ir.y*=-1,ir.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),p.envMapRotation.value.setFromMatrix4(oM.makeRotationFromEuler(ir)),p.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,R,L){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*R,p.scale.value=L*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function x(p,d,R){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Xn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=R.texture,p.transmissionSamplerSize.value.set(R.width,R.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,d){d.matcap&&(p.matcap.value=d.matcap)}function S(p,d){let R=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(R.matrixWorld),p.nearDistance.value=R.shadow.camera.near,p.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cM(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(R,L){let T=L.program;n.uniformBlockBinding(R,T)}function l(R,L){let T=s[R.id];T===void 0&&(v(R),T=h(R),s[R.id]=T,R.addEventListener("dispose",p));let Y=L.program;n.updateUBOMapping(R,Y);let O=t.render.frame;r[R.id]!==O&&(f(R),r[R.id]=O)}function h(R){let L=u();R.__bindingPointIndex=L;let T=i.createBuffer(),Y=R.__size,O=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,Y,O),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,L,T),T}function u(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(R){let L=s[R.id],T=R.uniforms,Y=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let O=0,F=T.length;O<F;O++){let G=Array.isArray(T[O])?T[O]:[T[O]];for(let A=0,w=G.length;A<w;A++){let P=G[A];if(x(P,O,A,Y)===!0){let j=P.__offset,$=Array.isArray(P.value)?P.value:[P.value],it=0;for(let lt=0;lt<$.length;lt++){let J=$[lt],wt=S(J);typeof J=="number"||typeof J=="boolean"?(P.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,j+it,P.__data)):J.isMatrix3?(P.__data[0]=J.elements[0],P.__data[1]=J.elements[1],P.__data[2]=J.elements[2],P.__data[3]=0,P.__data[4]=J.elements[3],P.__data[5]=J.elements[4],P.__data[6]=J.elements[5],P.__data[7]=0,P.__data[8]=J.elements[6],P.__data[9]=J.elements[7],P.__data[10]=J.elements[8],P.__data[11]=0):(J.toArray(P.__data,it),it+=wt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,j,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function x(R,L,T,Y){let O=R.value,F=L+"_"+T;if(Y[F]===void 0)return typeof O=="number"||typeof O=="boolean"?Y[F]=O:Y[F]=O.clone(),!0;{let G=Y[F];if(typeof O=="number"||typeof O=="boolean"){if(G!==O)return Y[F]=O,!0}else if(G.equals(O)===!1)return G.copy(O),!0}return!1}function v(R){let L=R.uniforms,T=0,Y=16;for(let F=0,G=L.length;F<G;F++){let A=Array.isArray(L[F])?L[F]:[L[F]];for(let w=0,P=A.length;w<P;w++){let j=A[w],$=Array.isArray(j.value)?j.value:[j.value];for(let it=0,lt=$.length;it<lt;it++){let J=$[it],wt=S(J),ot=T%Y,Nt=ot%wt.boundary,Wt=ot+Nt;T+=Nt,Wt!==0&&Y-Wt<wt.storage&&(T+=Y-Wt),j.__data=new Float32Array(wt.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=T,T+=wt.storage}}}let O=T%Y;return O>0&&(T+=Y-O),R.__size=T,R.__cache={},this}function S(R){let L={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(L.boundary=4,L.storage=4):R.isVector2?(L.boundary=8,L.storage=8):R.isVector3||R.isColor?(L.boundary=16,L.storage=12):R.isVector4?(L.boundary=16,L.storage=16):R.isMatrix3?(L.boundary=48,L.storage=48):R.isMatrix4?(L.boundary=64,L.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),L}function p(R){let L=R.target;L.removeEventListener("dispose",p);let T=a.indexOf(L.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function d(){for(let R in s)i.deleteBuffer(s[R]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}var xc=class{constructor(t={}){let{canvas:e=f0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let v=new Uint32Array(4),S=new Int32Array(4),p=null,d=null,R=[],L=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gn,this.toneMapping=Ls,this.toneMappingExposure=1;let T=this,Y=!1,O=0,F=0,G=null,A=-1,w=null,P=new We,j=new We,$=null,it=new fe(0),lt=0,J=e.width,wt=e.height,ot=1,Nt=null,Wt=null,Qt=new We(0,0,J,wt),oe=new We(0,0,J,wt),Me=!1,ht=new Bo,Pt=!1,Zt=!1,Dt=new Je,ce=new Je,et=new V,pt=new We,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function pe(){return G===null?ot:1}let D=n;function Xt(E,W){return e.getContext(E,W)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),D===null){let W="webgl2";if(D=Xt(W,E),D===null)throw Xt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ne,St,bt,Se,qt,C,_,k,dt,_t,ut,ie,zt,Yt,Ue,At,$t,he,xe,Kt,De,be,je,H;function Rt(){ne=new E_(D),ne.init(),be=new nM(D,ne),St=new v_(D,ne,t,be),bt=new Qy(D,ne),St.reverseDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),Se=new A_(D),qt=new zy,C=new eM(D,ne,bt,qt,St,be,Se),_=new y_(T),k=new b_(T),dt=new U0(D),je=new g_(D,dt),_t=new w_(D,dt,Se,je),ut=new C_(D,_t,dt,Se),xe=new R_(D,St,C),At=new __(qt),ie=new ky(T,_,k,ne,St,je,At),zt=new aM(T,qt),Yt=new Hy,Ue=new Ky(ne),he=new m_(T,_,k,bt,ut,x,c),$t=new Jy(T,ut,St),H=new cM(D,Se,St,bt),Kt=new x_(D,ne,Se),De=new T_(D,ne,Se),Se.programs=ie.programs,T.capabilities=St,T.extensions=ne,T.properties=qt,T.renderLists=Yt,T.shadowMap=$t,T.state=bt,T.info=Se}Rt();let K=new xu(T,D);this.xr=K,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=ne.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ne.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(E){E!==void 0&&(ot=E,this.setSize(J,wt,!1))},this.getSize=function(E){return E.set(J,wt)},this.setSize=function(E,W,q=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=E,wt=W,e.width=Math.floor(E*ot),e.height=Math.floor(W*ot),q===!0&&(e.style.width=E+"px",e.style.height=W+"px"),this.setViewport(0,0,E,W)},this.getDrawingBufferSize=function(E){return E.set(J*ot,wt*ot).floor()},this.setDrawingBufferSize=function(E,W,q){J=E,wt=W,ot=q,e.width=Math.floor(E*q),e.height=Math.floor(W*q),this.setViewport(0,0,E,W)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(Qt)},this.setViewport=function(E,W,q,nt){E.isVector4?Qt.set(E.x,E.y,E.z,E.w):Qt.set(E,W,q,nt),bt.viewport(P.copy(Qt).multiplyScalar(ot).round())},this.getScissor=function(E){return E.copy(oe)},this.setScissor=function(E,W,q,nt){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,W,q,nt),bt.scissor(j.copy(oe).multiplyScalar(ot).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(E){bt.setScissorTest(Me=E)},this.setOpaqueSort=function(E){Nt=E},this.setTransparentSort=function(E){Wt=E},this.getClearColor=function(E){return E.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor.apply(he,arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha.apply(he,arguments)},this.clear=function(E=!0,W=!0,q=!0){let nt=0;if(E){let X=!1;if(G!==null){let Tt=G.texture.format;X=Tt===ku||Tt===Bu||Tt===Fu}if(X){let Tt=G.texture.type,Ht=Tt===ls||Tt===cr||Tt===Oo||Tt===to||Tt===Uu||Tt===Nu,kt=he.getClearColor(),Jt=he.getClearAlpha(),ue=kt.r,_e=kt.g,se=kt.b;Ht?(v[0]=ue,v[1]=_e,v[2]=se,v[3]=Jt,D.clearBufferuiv(D.COLOR,0,v)):(S[0]=ue,S[1]=_e,S[2]=se,S[3]=Jt,D.clearBufferiv(D.COLOR,0,S))}else nt|=D.COLOR_BUFFER_BIT}W&&(nt|=D.DEPTH_BUFFER_BIT),q&&(nt|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),Yt.dispose(),Ue.dispose(),qt.dispose(),_.dispose(),k.dispose(),ut.dispose(),je.dispose(),H.dispose(),ie.dispose(),K.dispose(),K.removeEventListener("sessionstart",gn),K.removeEventListener("sessionend",zs),gi.stop()};function Z(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Y=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),Y=!1;let E=Se.autoReset,W=$t.enabled,q=$t.autoUpdate,nt=$t.needsUpdate,X=$t.type;Rt(),Se.autoReset=E,$t.enabled=W,$t.autoUpdate=q,$t.needsUpdate=nt,$t.type=X}function Lt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function me(E){let W=E.target;W.removeEventListener("dispose",me),Ne(W)}function Ne(E){hn(E),qt.remove(E)}function hn(E){let W=qt.get(E).programs;W!==void 0&&(W.forEach(function(q){ie.releaseProgram(q)}),E.isShaderMaterial&&ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,W,q,nt,X,Tt){W===null&&(W=ft);let Ht=X.isMesh&&X.matrixWorld.determinant()<0,kt=Jo(E,W,q,nt,X);bt.setMaterial(nt,Ht);let Jt=q.index,ue=1;if(nt.wireframe===!0){if(Jt=_t.getWireframeAttribute(q),Jt===void 0)return;ue=2}let _e=q.drawRange,se=q.attributes.position,Be=_e.start*ue,nn=(_e.start+_e.count)*ue;Tt!==null&&(Be=Math.max(Be,Tt.start*ue),nn=Math.min(nn,(Tt.start+Tt.count)*ue)),Jt!==null?(Be=Math.max(Be,0),nn=Math.min(nn,Jt.count)):se!=null&&(Be=Math.max(Be,0),nn=Math.min(nn,se.count));let sn=nn-Be;if(sn<0||sn===1/0)return;je.setup(X,nt,kt,q,Jt);let In,ze=Kt;if(Jt!==null&&(In=dt.get(Jt),ze=De,ze.setIndex(In)),X.isMesh)nt.wireframe===!0?(bt.setLineWidth(nt.wireframeLinewidth*pe()),ze.setMode(D.LINES)):ze.setMode(D.TRIANGLES);else if(X.isLine){let te=nt.linewidth;te===void 0&&(te=1),bt.setLineWidth(te*pe()),X.isLineSegments?ze.setMode(D.LINES):X.isLineLoop?ze.setMode(D.LINE_LOOP):ze.setMode(D.LINE_STRIP)}else X.isPoints?ze.setMode(D.POINTS):X.isSprite&&ze.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ze.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))ze.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let te=X._multiDrawStarts,xi=X._multiDrawCounts,Oe=X._multiDrawCount,Yn=Jt?dt.get(Jt).bytesPerElement:1,Fi=qt.get(nt).currentProgram.getUniforms();for(let Bn=0;Bn<Oe;Bn++)Fi.setValue(D,"_gl_DrawID",Bn),ze.render(te[Bn]/Yn,xi[Bn])}else if(X.isInstancedMesh)ze.renderInstances(Be,sn,X.count);else if(q.isInstancedBufferGeometry){let te=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,xi=Math.min(q.instanceCount,te);ze.renderInstances(Be,sn,xi)}else ze.render(Be,sn)};function Ie(E,W,q){E.transparent===!0&&E.side===Li&&E.forceSinglePass===!1?(E.side=Xn,E.needsUpdate=!0,Hs(E,W,q),E.side=Ds,E.needsUpdate=!0,Hs(E,W,q),E.side=Li):Hs(E,W,q)}this.compile=function(E,W,q=null){q===null&&(q=E),d=Ue.get(q),d.init(W),L.push(d),q.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),E!==q&&E.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),d.setupLights();let nt=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Tt=X.material;if(Tt)if(Array.isArray(Tt))for(let Ht=0;Ht<Tt.length;Ht++){let kt=Tt[Ht];Ie(kt,q,X),nt.add(kt)}else Ie(Tt,q,X),nt.add(Tt)}),L.pop(),d=null,nt},this.compileAsync=function(E,W,q=null){let nt=this.compile(E,W,q);return new Promise(X=>{function Tt(){if(nt.forEach(function(Ht){qt.get(Ht).currentProgram.isReady()&&nt.delete(Ht)}),nt.size===0){X(E);return}setTimeout(Tt,10)}ne.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let dn=null;function Qe(E){dn&&dn(E)}function gn(){gi.stop()}function zs(){gi.start()}let gi=new Rp;gi.setAnimationLoop(Qe),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(E){dn=E,K.setAnimationLoop(E),E===null?gi.stop():gi.start()},K.addEventListener("sessionstart",gn),K.addEventListener("sessionend",zs),this.render=function(E,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(W),W=K.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,W,G),d=Ue.get(E,L.length),d.init(W),L.push(d),ce.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ht.setFromProjectionMatrix(ce),Zt=this.localClippingEnabled,Pt=At.init(this.clippingPlanes,Zt),p=Yt.get(E,R.length),p.init(),R.push(p),K.enabled===!0&&K.isPresenting===!0){let Tt=T.xr.getDepthSensingMesh();Tt!==null&&Vs(Tt,W,-1/0,T.sortObjects)}Vs(E,W,0,T.sortObjects),p.finish(),T.sortObjects===!0&&p.sort(Nt,Wt),Vt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Vt&&he.addToRenderList(p,E),this.info.render.frame++,Pt===!0&&At.beginShadows();let q=d.state.shadowsArray;$t.render(q,E,W),Pt===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();let nt=p.opaque,X=p.transmissive;if(d.setupLights(),W.isArrayCamera){let Tt=W.cameras;if(X.length>0)for(let Ht=0,kt=Tt.length;Ht<kt;Ht++){let Jt=Tt[Ht];lo(nt,X,E,Jt)}Vt&&he.render(E);for(let Ht=0,kt=Tt.length;Ht<kt;Ht++){let Jt=Tt[Ht];Ko(p,E,Jt,Jt.viewport)}}else X.length>0&&lo(nt,X,E,W),Vt&&he.render(E),Ko(p,E,W);G!==null&&(C.updateMultisampleRenderTarget(G),C.updateRenderTargetMipmap(G)),E.isScene===!0&&E.onAfterRender(T,E,W),je.resetDefaultState(),A=-1,w=null,L.pop(),L.length>0?(d=L[L.length-1],Pt===!0&&At.setGlobalState(T.clippingPlanes,d.state.camera)):d=null,R.pop(),R.length>0?p=R[R.length-1]:p=null};function Vs(E,W,q,nt){if(E.visible===!1)return;if(E.layers.test(W.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(W);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ht.intersectsSprite(E)){nt&&pt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ce);let Ht=ut.update(E),kt=E.material;kt.visible&&p.push(E,Ht,kt,q,pt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ht.intersectsObject(E))){let Ht=ut.update(E),kt=E.material;if(nt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),pt.copy(E.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),pt.copy(Ht.boundingSphere.center)),pt.applyMatrix4(E.matrixWorld).applyMatrix4(ce)),Array.isArray(kt)){let Jt=Ht.groups;for(let ue=0,_e=Jt.length;ue<_e;ue++){let se=Jt[ue],Be=kt[se.materialIndex];Be&&Be.visible&&p.push(E,Ht,Be,q,pt.z,se)}}else kt.visible&&p.push(E,Ht,kt,q,pt.z,null)}}let Tt=E.children;for(let Ht=0,kt=Tt.length;Ht<kt;Ht++)Vs(Tt[Ht],W,q,nt)}function Ko(E,W,q,nt){let X=E.opaque,Tt=E.transmissive,Ht=E.transparent;d.setupLightsView(q),Pt===!0&&At.setGlobalState(T.clippingPlanes,q),nt&&bt.viewport(P.copy(nt)),X.length>0&&fs(X,W,q),Tt.length>0&&fs(Tt,W,q),Ht.length>0&&fs(Ht,W,q),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function lo(E,W,q,nt){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[nt.id]===void 0&&(d.state.transmissionRenderTarget[nt.id]=new hs(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?Vo:ls,minFilter:rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ge.workingColorSpace}));let Tt=d.state.transmissionRenderTarget[nt.id],Ht=nt.viewport||P;Tt.setSize(Ht.z,Ht.w);let kt=T.getRenderTarget();T.setRenderTarget(Tt),T.getClearColor(it),lt=T.getClearAlpha(),lt<1&&T.setClearColor(16777215,.5),T.clear(),Vt&&he.render(q);let Jt=T.toneMapping;T.toneMapping=Ls;let ue=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),d.setupLightsView(nt),Pt===!0&&At.setGlobalState(T.clippingPlanes,nt),fs(E,q,nt),C.updateMultisampleRenderTarget(Tt),C.updateRenderTargetMipmap(Tt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let se=0,Be=W.length;se<Be;se++){let nn=W[se],sn=nn.object,In=nn.geometry,ze=nn.material,te=nn.group;if(ze.side===Li&&sn.layers.test(nt.layers)){let xi=ze.side;ze.side=Xn,ze.needsUpdate=!0,Zo(sn,q,nt,In,ze,te),ze.side=xi,ze.needsUpdate=!0,_e=!0}}_e===!0&&(C.updateMultisampleRenderTarget(Tt),C.updateRenderTargetMipmap(Tt))}T.setRenderTarget(kt),T.setClearColor(it,lt),ue!==void 0&&(nt.viewport=ue),T.toneMapping=Jt}function fs(E,W,q){let nt=W.isScene===!0?W.overrideMaterial:null;for(let X=0,Tt=E.length;X<Tt;X++){let Ht=E[X],kt=Ht.object,Jt=Ht.geometry,ue=nt===null?Ht.material:nt,_e=Ht.group;kt.layers.test(q.layers)&&Zo(kt,W,q,Jt,ue,_e)}}function Zo(E,W,q,nt,X,Tt){E.onBeforeRender(T,W,q,nt,X,Tt),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(T,W,q,nt,E,Tt),X.transparent===!0&&X.side===Li&&X.forceSinglePass===!1?(X.side=Xn,X.needsUpdate=!0,T.renderBufferDirect(q,W,nt,X,E,Tt),X.side=Ds,X.needsUpdate=!0,T.renderBufferDirect(q,W,nt,X,E,Tt),X.side=Li):T.renderBufferDirect(q,W,nt,X,E,Tt),E.onAfterRender(T,W,q,nt,X,Tt)}function Hs(E,W,q){W.isScene!==!0&&(W=ft);let nt=qt.get(E),X=d.state.lights,Tt=d.state.shadowsArray,Ht=X.state.version,kt=ie.getParameters(E,X.state,Tt,W,q),Jt=ie.getProgramCacheKey(kt),ue=nt.programs;nt.environment=E.isMeshStandardMaterial?W.environment:null,nt.fog=W.fog,nt.envMap=(E.isMeshStandardMaterial?k:_).get(E.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&E.envMap===null?W.environmentRotation:E.envMapRotation,ue===void 0&&(E.addEventListener("dispose",me),ue=new Map,nt.programs=ue);let _e=ue.get(Jt);if(_e!==void 0){if(nt.currentProgram===_e&&nt.lightsStateVersion===Ht)return $o(E,kt),_e}else kt.uniforms=ie.getUniforms(E),E.onBeforeCompile(kt,T),_e=ie.acquireProgram(kt,Jt),ue.set(Jt,_e),nt.uniforms=kt.uniforms;let se=nt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(se.clippingPlanes=At.uniform),$o(E,kt),nt.needsLights=Jc(E),nt.lightsStateVersion=Ht,nt.needsLights&&(se.ambientLightColor.value=X.state.ambient,se.lightProbe.value=X.state.probe,se.directionalLights.value=X.state.directional,se.directionalLightShadows.value=X.state.directionalShadow,se.spotLights.value=X.state.spot,se.spotLightShadows.value=X.state.spotShadow,se.rectAreaLights.value=X.state.rectArea,se.ltc_1.value=X.state.rectAreaLTC1,se.ltc_2.value=X.state.rectAreaLTC2,se.pointLights.value=X.state.point,se.pointLightShadows.value=X.state.pointShadow,se.hemisphereLights.value=X.state.hemi,se.directionalShadowMap.value=X.state.directionalShadowMap,se.directionalShadowMatrix.value=X.state.directionalShadowMatrix,se.spotShadowMap.value=X.state.spotShadowMap,se.spotLightMatrix.value=X.state.spotLightMatrix,se.spotLightMap.value=X.state.spotLightMap,se.pointShadowMap.value=X.state.pointShadowMap,se.pointShadowMatrix.value=X.state.pointShadowMatrix),nt.currentProgram=_e,nt.uniformsList=null,_e}function ho(E){if(E.uniformsList===null){let W=E.currentProgram.getUniforms();E.uniformsList=$r.seqWithValue(W.seq,E.uniforms)}return E.uniformsList}function $o(E,W){let q=qt.get(E);q.outputColorSpace=W.outputColorSpace,q.batching=W.batching,q.batchingColor=W.batchingColor,q.instancing=W.instancing,q.instancingColor=W.instancingColor,q.instancingMorph=W.instancingMorph,q.skinning=W.skinning,q.morphTargets=W.morphTargets,q.morphNormals=W.morphNormals,q.morphColors=W.morphColors,q.morphTargetsCount=W.morphTargetsCount,q.numClippingPlanes=W.numClippingPlanes,q.numIntersection=W.numClipIntersection,q.vertexAlphas=W.vertexAlphas,q.vertexTangents=W.vertexTangents,q.toneMapping=W.toneMapping}function Jo(E,W,q,nt,X){W.isScene!==!0&&(W=ft),C.resetTextureUnits();let Tt=W.fog,Ht=nt.isMeshStandardMaterial?W.environment:null,kt=G===null?T.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:so,Jt=(nt.isMeshStandardMaterial?k:_).get(nt.envMap||Ht),ue=nt.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,_e=!!q.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),se=!!q.morphAttributes.position,Be=!!q.morphAttributes.normal,nn=!!q.morphAttributes.color,sn=Ls;nt.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(sn=T.toneMapping);let In=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ze=In!==void 0?In.length:0,te=qt.get(nt),xi=d.state.lights;if(Pt===!0&&(Zt===!0||E!==w)){let Sn=E===w&&nt.id===A;At.setState(nt,E,Sn)}let Oe=!1;nt.version===te.__version?(te.needsLights&&te.lightsStateVersion!==xi.state.version||te.outputColorSpace!==kt||X.isBatchedMesh&&te.batching===!1||!X.isBatchedMesh&&te.batching===!0||X.isBatchedMesh&&te.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&te.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&te.instancing===!1||!X.isInstancedMesh&&te.instancing===!0||X.isSkinnedMesh&&te.skinning===!1||!X.isSkinnedMesh&&te.skinning===!0||X.isInstancedMesh&&te.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&te.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&te.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&te.instancingMorph===!1&&X.morphTexture!==null||te.envMap!==Jt||nt.fog===!0&&te.fog!==Tt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==At.numPlanes||te.numIntersection!==At.numIntersection)||te.vertexAlphas!==ue||te.vertexTangents!==_e||te.morphTargets!==se||te.morphNormals!==Be||te.morphColors!==nn||te.toneMapping!==sn||te.morphTargetsCount!==ze)&&(Oe=!0):(Oe=!0,te.__version=nt.version);let Yn=te.currentProgram;Oe===!0&&(Yn=Hs(nt,W,X));let Fi=!1,Bn=!1,Gs=!1,He=Yn.getUniforms(),ni=te.uniforms;if(bt.useProgram(Yn.program)&&(Fi=!0,Bn=!0,Gs=!0),nt.id!==A&&(A=nt.id,Bn=!0),Fi||w!==E){bt.buffers.depth.getReversed()?(Dt.copy(E.projectionMatrix),m0(Dt),g0(Dt),He.setValue(D,"projectionMatrix",Dt)):He.setValue(D,"projectionMatrix",E.projectionMatrix),He.setValue(D,"viewMatrix",E.matrixWorldInverse);let Bi=He.map.cameraPosition;Bi!==void 0&&Bi.setValue(D,et.setFromMatrixPosition(E.matrixWorld)),St.logarithmicDepthBuffer&&He.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&He.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,Bn=!0,Gs=!0)}if(X.isSkinnedMesh){He.setOptional(D,X,"bindMatrix"),He.setOptional(D,X,"bindMatrixInverse");let Sn=X.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),He.setValue(D,"boneTexture",Sn.boneTexture,C))}X.isBatchedMesh&&(He.setOptional(D,X,"batchingTexture"),He.setValue(D,"batchingTexture",X._matricesTexture,C),He.setOptional(D,X,"batchingIdTexture"),He.setValue(D,"batchingIdTexture",X._indirectTexture,C),He.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&He.setValue(D,"batchingColorTexture",X._colorsTexture,C));let Ws=q.morphAttributes;if((Ws.position!==void 0||Ws.normal!==void 0||Ws.color!==void 0)&&xe.update(X,q,Yn),(Bn||te.receiveShadow!==X.receiveShadow)&&(te.receiveShadow=X.receiveShadow,He.setValue(D,"receiveShadow",X.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(ni.envMap.value=Jt,ni.flipEnvMap.value=Jt.isCubeTexture&&Jt.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&W.environment!==null&&(ni.envMapIntensity.value=W.environmentIntensity),Bn&&(He.setValue(D,"toneMappingExposure",T.toneMappingExposure),te.needsLights&&uo(ni,Gs),Tt&&nt.fog===!0&&zt.refreshFogUniforms(ni,Tt),zt.refreshMaterialUniforms(ni,nt,ot,wt,d.state.transmissionRenderTarget[E.id]),$r.upload(D,ho(te),ni,C)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&($r.upload(D,ho(te),ni,C),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&He.setValue(D,"center",X.center),He.setValue(D,"modelViewMatrix",X.modelViewMatrix),He.setValue(D,"normalMatrix",X.normalMatrix),He.setValue(D,"modelMatrix",X.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let Sn=nt.uniformsGroups;for(let Bi=0,Ln=Sn.length;Bi<Ln;Bi++){let Xs=Sn[Bi];H.update(Xs,Yn),H.bind(Xs,Yn)}}return Yn}function uo(E,W){E.ambientLightColor.needsUpdate=W,E.lightProbe.needsUpdate=W,E.directionalLights.needsUpdate=W,E.directionalLightShadows.needsUpdate=W,E.pointLights.needsUpdate=W,E.pointLightShadows.needsUpdate=W,E.spotLights.needsUpdate=W,E.spotLightShadows.needsUpdate=W,E.rectAreaLights.needsUpdate=W,E.hemisphereLights.needsUpdate=W}function Jc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(E,W,q){qt.get(E.texture).__webglTexture=W,qt.get(E.depthTexture).__webglTexture=q;let nt=qt.get(E);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=q===void 0,nt.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,W){let q=qt.get(E);q.__webglFramebuffer=W,q.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(E,W=0,q=0){G=E,O=W,F=q;let nt=!0,X=null,Tt=!1,Ht=!1;if(E){let Jt=qt.get(E);if(Jt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(D.FRAMEBUFFER,null),nt=!1;else if(Jt.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Jt.__hasExternalTextures)C.rebindTextures(E,qt.get(E.texture).__webglTexture,qt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let se=E.depthTexture;if(Jt.__boundDepthTexture!==se){if(se!==null&&qt.has(se)&&(E.width!==se.image.width||E.height!==se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}let ue=E.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&(Ht=!0);let _e=qt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(_e[W])?X=_e[W][q]:X=_e[W],Tt=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?X=qt.get(E).__webglMultisampledFramebuffer:Array.isArray(_e)?X=_e[q]:X=_e,P.copy(E.viewport),j.copy(E.scissor),$=E.scissorTest}else P.copy(Qt).multiplyScalar(ot).floor(),j.copy(oe).multiplyScalar(ot).floor(),$=Me;if(bt.bindFramebuffer(D.FRAMEBUFFER,X)&&nt&&bt.drawBuffers(E,X),bt.viewport(P),bt.scissor(j),bt.setScissorTest($),Tt){let Jt=qt.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+W,Jt.__webglTexture,q)}else if(Ht){let Jt=qt.get(E.texture),ue=W||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Jt.__webglTexture,q||0,ue)}A=-1},this.readRenderTargetPixels=function(E,W,q,nt,X,Tt,Ht){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=qt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ht!==void 0&&(kt=kt[Ht]),kt){bt.bindFramebuffer(D.FRAMEBUFFER,kt);try{let Jt=E.texture,ue=Jt.format,_e=Jt.type;if(!St.textureFormatReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(_e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=E.width-nt&&q>=0&&q<=E.height-X&&D.readPixels(W,q,nt,X,be.convert(ue),be.convert(_e),Tt)}finally{let Jt=G!==null?qt.get(G).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(E,W,q,nt,X,Tt,Ht){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=qt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ht!==void 0&&(kt=kt[Ht]),kt){let Jt=E.texture,ue=Jt.format,_e=Jt.type;if(!St.textureFormatReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(_e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=E.width-nt&&q>=0&&q<=E.height-X){bt.bindFramebuffer(D.FRAMEBUFFER,kt);let se=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,se),D.bufferData(D.PIXEL_PACK_BUFFER,Tt.byteLength,D.STREAM_READ),D.readPixels(W,q,nt,X,be.convert(ue),be.convert(_e),0);let Be=G!==null?qt.get(G).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,Be);let nn=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await p0(D,nn,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,se),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Tt),D.deleteBuffer(se),D.deleteSync(nn),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,W=null,q=0){E.isTexture!==!0&&(Io("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1]);let nt=Math.pow(2,-q),X=Math.floor(E.image.width*nt),Tt=Math.floor(E.image.height*nt),Ht=W!==null?W.x:0,kt=W!==null?W.y:0;C.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,Ht,kt,X,Tt),bt.unbindTexture()},this.copyTextureToTexture=function(E,W,q=null,nt=null,X=0){E.isTexture!==!0&&(Io("WebGLRenderer: copyTextureToTexture function signature has changed."),nt=arguments[0]||null,E=arguments[1],W=arguments[2],X=arguments[3]||0,q=null);let Tt,Ht,kt,Jt,ue,_e,se,Be,nn,sn=E.isCompressedTexture?E.mipmaps[X]:E.image;q!==null?(Tt=q.max.x-q.min.x,Ht=q.max.y-q.min.y,kt=q.isBox3?q.max.z-q.min.z:1,Jt=q.min.x,ue=q.min.y,_e=q.isBox3?q.min.z:0):(Tt=sn.width,Ht=sn.height,kt=sn.depth||1,Jt=0,ue=0,_e=0),nt!==null?(se=nt.x,Be=nt.y,nn=nt.z):(se=0,Be=0,nn=0);let In=be.convert(W.format),ze=be.convert(W.type),te;W.isData3DTexture?(C.setTexture3D(W,0),te=D.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(C.setTexture2DArray(W,0),te=D.TEXTURE_2D_ARRAY):(C.setTexture2D(W,0),te=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,W.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,W.unpackAlignment);let xi=D.getParameter(D.UNPACK_ROW_LENGTH),Oe=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Yn=D.getParameter(D.UNPACK_SKIP_PIXELS),Fi=D.getParameter(D.UNPACK_SKIP_ROWS),Bn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,sn.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,sn.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Jt),D.pixelStorei(D.UNPACK_SKIP_ROWS,ue),D.pixelStorei(D.UNPACK_SKIP_IMAGES,_e);let Gs=E.isDataArrayTexture||E.isData3DTexture,He=W.isDataArrayTexture||W.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let ni=qt.get(E),Ws=qt.get(W),Sn=qt.get(ni.__renderTarget),Bi=qt.get(Ws.__renderTarget);bt.bindFramebuffer(D.READ_FRAMEBUFFER,Sn.__webglFramebuffer),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Bi.__webglFramebuffer);for(let Ln=0;Ln<kt;Ln++)Gs&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qt.get(E).__webglTexture,X,_e+Ln),E.isDepthTexture?(He&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qt.get(W).__webglTexture,X,nn+Ln),D.blitFramebuffer(Jt,ue,Tt,Ht,se,Be,Tt,Ht,D.DEPTH_BUFFER_BIT,D.NEAREST)):He?D.copyTexSubImage3D(te,X,se,Be,nn+Ln,Jt,ue,Tt,Ht):D.copyTexSubImage2D(te,X,se,Be,nn+Ln,Jt,ue,Tt,Ht);bt.bindFramebuffer(D.READ_FRAMEBUFFER,null),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else He?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(te,X,se,Be,nn,Tt,Ht,kt,In,ze,sn.data):W.isCompressedArrayTexture?D.compressedTexSubImage3D(te,X,se,Be,nn,Tt,Ht,kt,In,sn.data):D.texSubImage3D(te,X,se,Be,nn,Tt,Ht,kt,In,ze,sn):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,X,se,Be,Tt,Ht,In,ze,sn.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,X,se,Be,sn.width,sn.height,In,sn.data):D.texSubImage2D(D.TEXTURE_2D,X,se,Be,Tt,Ht,In,ze,sn);D.pixelStorei(D.UNPACK_ROW_LENGTH,xi),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Oe),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Yn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Fi),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Bn),X===0&&W.generateMipmaps&&D.generateMipmap(te),bt.unbindTexture()},this.copyTextureToTexture3D=function(E,W,q=null,nt=null,X=0){return E.isTexture!==!0&&(Io("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,nt=arguments[1]||null,E=arguments[2],W=arguments[3],X=arguments[4]||0),Io('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,W,q,nt,X)},this.initRenderTarget=function(E){qt.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),bt.unbindTexture()},this.resetState=function(){O=0,F=0,G=null,bt.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return os}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ge._getUnpackColorSpace()}};var vc=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new fe(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_c=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},yc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=eu,this.updateRanges=[],this.version=0,this.uuid=as()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=as()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=as()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Jn=new V,wi=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Jn.fromBufferAttribute(this,e),Jn.applyMatrix4(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Jn.fromBufferAttribute(this,e),Jn.applyNormalMatrix(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Jn.fromBufferAttribute(this,e),Jn.transformDirection(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ui(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array),r=en(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ko=class extends us{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vr,To=new V,Hr=new V,Gr=new V,Wr=new we,Ao=new we,Dp=new Je,Ga=new V,Ro=new V,Wa=new V,ep=new we,fh=new we,np=new we,Mc=class extends Dn{constructor(t=new ko){if(super(),this.isSprite=!0,this.type="Sprite",Vr===void 0){Vr=new Un;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new yc(e,5);Vr.setIndex([0,1,2,0,2,3]),Vr.setAttribute("position",new wi(n,3,0,!1)),Vr.setAttribute("uv",new wi(n,2,3,!1))}this.geometry=Vr,this.material=t,this.center=new we(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hr.setFromMatrixScale(this.matrixWorld),Dp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hr.multiplyScalar(-Gr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Xa(Ga.set(-.5,-.5,0),Gr,a,Hr,s,r),Xa(Ro.set(.5,-.5,0),Gr,a,Hr,s,r),Xa(Wa.set(.5,.5,0),Gr,a,Hr,s,r),ep.set(0,0),fh.set(1,0),np.set(1,1);let o=t.ray.intersectTriangle(Ga,Ro,Wa,!1,To);if(o===null&&(Xa(Ro.set(-.5,.5,0),Gr,a,Hr,s,r),fh.set(0,1),o=t.ray.intersectTriangle(Ga,Wa,Ro,!1,To),o===null))return;let c=t.ray.origin.distanceTo(To);c<t.near||c>t.far||e.push({distance:c,point:To.clone(),uv:Cs.getInterpolation(To,Ga,Ro,Wa,ep,fh,np,new we),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Xa(i,t,e,n,s,r){Wr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ao.x=r*Wr.x-s*Wr.y,Ao.y=s*Wr.x+r*Wr.y):Ao.copy(Wr),i.copy(t),i.x+=Ao.x,i.y+=Ao.y,i.applyMatrix4(Dp)}var zo=class extends qn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=mi,h=mi,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sc=class extends Tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xr=new Je,ip=new Je,qa=[],sp=new oi,lM=new Je,Co=new vn,Po=new Ei,bc=class extends vn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xr),sp.copy(t.boundingBox).applyMatrix4(Xr),this.boundingBox.union(sp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xr),Po.copy(t.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(n),t.ray.intersectsSphere(Po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xr),ip.multiplyMatrices(n,Xr),Co.matrixWorld=ip,Co.raycast(t,qa);for(let a=0,o=qa.length;a<o;a++){let c=qa[a];c.instanceId=r,c.object=this,e.push(c)}qa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Sc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zo(new Float32Array(s*this.count),s,this.count,Ou,Gi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var vu=class extends us{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rp=new Je,_u=new ac,Ya=new Ei,Ka=new V,Ec=class extends Dn{constructor(t=new Un,e=new vu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(s),Ya.radius+=r,t.ray.intersectsSphere(Ya)===!1)return;rp.copy(s).invert(),_u.copy(t.ray).applyMatrix4(rp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),x=Math.min(l.count,a.start+a.count);for(let v=f,S=x;v<S;v++){let p=l.getX(v);Ka.fromBufferAttribute(u,p),op(Ka,p,c,s,t,e,this)}}else{let f=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let v=f,S=x;v<S;v++)Ka.fromBufferAttribute(u,v),op(Ka,v,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function op(i,t,e,n,s,r,a){let o=_u.distanceSqToPoint(i);if(o<e){let c=new V;_u.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var wc=class extends qn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Tc=class i extends Un{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],x=[],v=0,S=[],p=n/2,d=0;R(),a===!1&&(t>0&&L(!0),e>0&&L(!1)),this.setIndex(h),this.setAttribute("position",new yn(u,3)),this.setAttribute("normal",new yn(f,3)),this.setAttribute("uv",new yn(x,2));function R(){let T=new V,Y=new V,O=0,F=(e-t)/n;for(let G=0;G<=r;G++){let A=[],w=G/r,P=w*(e-t)+t;for(let j=0;j<=s;j++){let $=j/s,it=$*c+o,lt=Math.sin(it),J=Math.cos(it);Y.x=P*lt,Y.y=-w*n+p,Y.z=P*J,u.push(Y.x,Y.y,Y.z),T.set(lt,F,J).normalize(),f.push(T.x,T.y,T.z),x.push($,1-w),A.push(v++)}S.push(A)}for(let G=0;G<s;G++)for(let A=0;A<r;A++){let w=S[A][G],P=S[A+1][G],j=S[A+1][G+1],$=S[A][G+1];(t>0||A!==0)&&(h.push(w,P,$),O+=3),(e>0||A!==r-1)&&(h.push(P,j,$),O+=3)}l.addGroup(d,O,0),d+=O}function L(T){let Y=v,O=new we,F=new V,G=0,A=T===!0?t:e,w=T===!0?1:-1;for(let j=1;j<=s;j++)u.push(0,p*w,0),f.push(0,w,0),x.push(.5,.5),v++;let P=v;for(let j=0;j<=s;j++){let it=j/s*c+o,lt=Math.cos(it),J=Math.sin(it);F.x=A*J,F.y=p*w,F.z=A*lt,u.push(F.x,F.y,F.z),f.push(0,w,0),O.x=lt*.5+.5,O.y=J*.5*w+.5,x.push(O.x,O.y),v++}for(let j=0;j<s;j++){let $=Y+j,it=P+j;T===!0?h.push(it,it+1,$):h.push(it+1,it,$),G+=3}l.addGroup(d,G,T===!0?1:2),d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ac=class i extends Un{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new V,f=new V,x=[],v=[],S=[],p=[];for(let d=0;d<=n;d++){let R=[],L=d/n,T=0;d===0&&a===0?T=.5/e:d===n&&c===Math.PI&&(T=-.5/e);for(let Y=0;Y<=e;Y++){let O=Y/e;u.x=-t*Math.cos(s+O*r)*Math.sin(a+L*o),u.y=t*Math.cos(a+L*o),u.z=t*Math.sin(s+O*r)*Math.sin(a+L*o),v.push(u.x,u.y,u.z),f.copy(u).normalize(),S.push(f.x,f.y,f.z),p.push(O+T,1-L),R.push(l++)}h.push(R)}for(let d=0;d<n;d++)for(let R=0;R<e;R++){let L=h[d][R+1],T=h[d][R],Y=h[d+1][R],O=h[d+1][R+1];(d!==0||a>0)&&x.push(L,T,O),(d!==n-1||c<Math.PI)&&x.push(T,Y,O)}this.setIndex(x),this.setAttribute("position",new yn(v,3)),this.setAttribute("normal",new yn(S,3)),this.setAttribute("uv",new yn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Rc=class extends Un{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new V,r=new V;if(t.index!==null){let a=t.attributes.position,o=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],f=u.start,x=u.count;for(let v=f,S=f+x;v<S;v+=3)for(let p=0;p<3;p++){let d=o.getX(v+p),R=o.getX(v+(p+1)%3);s.fromBufferAttribute(a,d),r.fromBufferAttribute(a,R),ap(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),ap(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new yn(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function ap(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}var Cc=class extends us{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sp,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Za(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function hM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var io=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yu=class extends io{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rf,endingEnd:rf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case of:r=t,o=2*e-n;break;case af:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case of:a=t,c=2*n-e;break;case af:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,x=this._weightNext,v=(n-e)/(s-e),S=v*v,p=S*v,d=-f*p+2*f*S-f*v,R=(1+f)*p+(-1.5-2*f)*S+(-.5+f)*v+1,L=(-1-x)*p+(1.5+x)*S+.5*v,T=x*p-x*S;for(let Y=0;Y!==o;++Y)r[Y]=d*a[h+Y]+R*a[l+Y]+L*a[c+Y]+T*a[u+Y];return r}},Mu=class extends io{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Su=class extends io{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ni=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Za(e,this.TimeBufferType),this.values=Za(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Za(t.times,Array),values:Za(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Su(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case nc:e=this.InterpolantFactoryMethodDiscrete;break;case tu:e=this.InterpolantFactoryMethodLinear;break;case zl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nc;case this.InterpolantFactoryMethodLinear:return tu;case this.InterpolantFactoryMethodSmooth:return zl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&hM(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zl,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,f=u-n,x=u+n;for(let v=0;v!==n;++v){let S=e[u+v];if(S!==e[f+v]||S!==e[x+v]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let x=0;x!==n;++x)e[f+x]=e[u+x]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=tu;var lr=class extends Ni{constructor(t,e,n){super(t,e,n)}};lr.prototype.ValueTypeName="bool";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=nc;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var bu=class extends Ni{};bu.prototype.ValueTypeName="color";var Eu=class extends Ni{};Eu.prototype.ValueTypeName="number";var wu=class extends io{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Ns.slerpFlat(r,0,a,l-o,a,l,c);return r}},Pc=class extends Ni{InterpolantFactoryMethodLinear(t){return new wu(this.times,this.values,this.getValueSize(),t)}};Pc.prototype.ValueTypeName="quaternion";Pc.prototype.InterpolantFactoryMethodSmooth=void 0;var hr=class extends Ni{constructor(t,e,n){super(t,e,n)}};hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=nc;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Tu=class extends Ni{};Tu.prototype.ValueTypeName="vector";var Au=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let x=l[u],v=l[u+1];if(x.global&&(x.lastIndex=0),x.test(h))return v}return null}}},uM=new Au,Ru=class{constructor(t){this.manager=t!==void 0?t:uM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ru.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ic=class extends Dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Lc=class extends Ic{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ph=new Je,cp=new V,lp=new V,Cu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bo,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;cp.setFromMatrixPosition(t.matrixWorld),e.position.copy(cp),lp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lp),e.updateMatrixWorld(),ph.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ph),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ph)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Pu=class extends Cu{constructor(){super(new pc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dc=class extends Ic{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new Pu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Uc=class extends Un{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Hu="\\[\\]\\.:\\/",dM=new RegExp("["+Hu+"]","g"),Gu="[^"+Hu+"]",fM="[^"+Hu.replace("\\.","")+"]",pM=/((?:WC+[\/:])*)/.source.replace("WC",Gu),mM=/(WCOD+)?/.source.replace("WCOD",fM),gM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gu),xM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gu),vM=new RegExp("^"+pM+mM+gM+xM+"$"),_M=["material","materials","bones","map"],Iu=class{constructor(t,e,n){let s=n||un.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},un=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dM,"")}static parseTrackName(t){let e=vM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_M.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};un.Composite=Iu;un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};un.prototype.GetterByBindingType=[un.prototype._getValue_direct,un.prototype._getValue_array,un.prototype._getValue_arrayElement,un.prototype._getValue_toArray];un.prototype.SetterByBindingTypeAndVersioning=[[un.prototype._setValue_direct,un.prototype._setValue_direct_setNeedsUpdate,un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[un.prototype._setValue_array,un.prototype._setValue_array_setNeedsUpdate,un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[un.prototype._setValue_arrayElement,un.prototype._setValue_arrayElement_setNeedsUpdate,un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[un.prototype._setValue_fromArray,un.prototype._setValue_fromArray_setNeedsUpdate,un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ZM=new Float32Array(1);var ur=class extends yc{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var hp=new V,$a=new V,Nc=class{constructor(t=new V,e=new V){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){hp.subVectors(t,this.start),$a.subVectors(this.end,this.start);let n=$a.dot($a),r=$a.dot(hp)/n;return e&&(r=Wn(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));var Up=new oi,Hc=new V,oo=class extends Uc{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new yn(t,3)),this.setAttribute("uv",new yn(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new ur(e,6,1);return this.setAttribute("instanceStart",new wi(n,3,0)),this.setAttribute("instanceEnd",new wi(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new ur(e,6,1);return this.setAttribute("instanceColorStart",new wi(n,3,0)),this.setAttribute("instanceColorEnd",new wi(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Rc(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Up.setFromBufferAttribute(e),this.boundingBox.union(Up))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Hc.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Hc)),Hc.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Hc));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};Ot.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new we(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};ti.line={uniforms:kc.merge([Ot.common,Ot.fog,Ot.line]),vertexShader:`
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
		`};var ds=class extends ai{static get type(){return"LineMaterial"}constructor(t){super({uniforms:kc.clone(ti.line.uniforms),vertexShader:ti.line.vertexShader,fragmentShader:ti.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Wu=new We,Np=new V,Op=new V,Nn=new We,On=new We,Xi=new We,Xu=new V,qu=new Je,Fn=new Nc,Fp=new V,Gc=new oi,Wc=new Ei,qi=new We,Yi,dr;function Bp(i,t,e){return qi.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),qi.multiplyScalar(1/qi.w),qi.x=dr/e.width,qi.y=dr/e.height,qi.applyMatrix4(i.projectionMatrixInverse),qi.multiplyScalar(1/qi.w),Math.abs(Math.max(qi.x,qi.y))}function yM(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let o=0,c=a;o<c;o++){Fn.start.fromBufferAttribute(s,o),Fn.end.fromBufferAttribute(r,o),Fn.applyMatrix4(e);let l=new V,h=new V;Yi.distanceSqToSegment(Fn.start,Fn.end,h,l),h.distanceTo(l)<dr*.5&&t.push({point:h,pointOnLine:l,distance:Yi.origin.distanceTo(h),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function MM(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,o=i.geometry,c=o.attributes.instanceStart,l=o.attributes.instanceEnd,h=Math.min(o.instanceCount,c.count),u=-t.near;Yi.at(1,Xi),Xi.w=1,Xi.applyMatrix4(t.matrixWorldInverse),Xi.applyMatrix4(n),Xi.multiplyScalar(1/Xi.w),Xi.x*=r.x/2,Xi.y*=r.y/2,Xi.z=0,Xu.copy(Xi),qu.multiplyMatrices(t.matrixWorldInverse,a);for(let f=0,x=h;f<x;f++){if(Nn.fromBufferAttribute(c,f),On.fromBufferAttribute(l,f),Nn.w=1,On.w=1,Nn.applyMatrix4(qu),On.applyMatrix4(qu),Nn.z>u&&On.z>u)continue;if(Nn.z>u){let L=Nn.z-On.z,T=(Nn.z-u)/L;Nn.lerp(On,T)}else if(On.z>u){let L=On.z-Nn.z,T=(On.z-u)/L;On.lerp(Nn,T)}Nn.applyMatrix4(n),On.applyMatrix4(n),Nn.multiplyScalar(1/Nn.w),On.multiplyScalar(1/On.w),Nn.x*=r.x/2,Nn.y*=r.y/2,On.x*=r.x/2,On.y*=r.y/2,Fn.start.copy(Nn),Fn.start.z=0,Fn.end.copy(On),Fn.end.z=0;let S=Fn.closestPointToPointParameter(Xu,!0);Fn.at(S,Fp);let p=Ep.lerp(Nn.z,On.z,S),d=p>=-1&&p<=1,R=Xu.distanceTo(Fp)<dr*.5;if(d&&R){Fn.start.fromBufferAttribute(c,f),Fn.end.fromBufferAttribute(l,f),Fn.start.applyMatrix4(a),Fn.end.applyMatrix4(a);let L=new V,T=new V;Yi.distanceSqToSegment(Fn.start,Fn.end,T,L),e.push({point:T,pointOnLine:L,distance:Yi.origin.distanceTo(T),object:i,face:null,faceIndex:f,uv:null,uv1:null})}}}var Xc=class extends vn{constructor(t=new oo,e=new ds({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,c=e.count;a<c;a++,o+=2)Np.fromBufferAttribute(e,a),Op.fromBufferAttribute(n,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+Np.distanceTo(Op);let r=new ur(s,2,1);return t.setAttribute("instanceDistanceStart",new wi(r,1,0)),t.setAttribute("instanceDistanceEnd",new wi(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Yi=t.ray;let a=this.matrixWorld,o=this.geometry,c=this.material;dr=c.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),Wc.copy(o.boundingSphere).applyMatrix4(a);let l;if(n)l=dr*.5;else{let u=Math.max(s.near,Wc.distanceToPoint(Yi.origin));l=Bp(s,u,c.resolution)}if(Wc.radius+=l,Yi.intersectsSphere(Wc)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Gc.copy(o.boundingBox).applyMatrix4(a);let h;if(n)h=dr*.5;else{let u=Math.max(s.near,Gc.distanceToPoint(Yi.origin));h=Bp(s,u,c.resolution)}Gc.expandByScalar(h),Yi.intersectsBox(Gc)!==!1&&(n?yM(this,e):MM(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Wu),this.material.uniforms.resolution.value.set(Wu.z,Wu.w))}};var fr=class extends oo{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var Ho=class extends Xc{constructor(t=new fr,e=new ds({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};var de=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ae=(i,t,e)=>{let n=de((e-i)/(t-i));return n*n*(3-2*n)},Bs=i=>(i=de(i),i*i*i*(i*(i*6-15)+10)),Mn=(i,t,e)=>i+(t-i)*e,pr=(i,t,e)=>i+(((t-i)%360+540)%360-180)*e,Oi=Math.PI/180,ei=1.45;function Ve(i,t={},...e){let n=document.createElement(i);for(let[s,r]of Object.entries(t))s==="class"?n.className=r:s==="html"?n.innerHTML=r:n.setAttribute(s,r);for(let s of e)s!=null&&n.append(typeof s=="string"?document.createTextNode(s):s);return n}var SM={bed:'<path d="M3 18V7"/><path d="M3 14h18v4"/><path d="M21 14v-2.5A2.5 2.5 0 0 0 18.5 9H11v5"/><circle cx="7" cy="11.5" r="1.8"/>',arr:'<path d="M5 12h13"/><path d="M13 6l6 6-6 6"/>',dolu:'<path d="M6 9l6 6 6-6"/>',pin:'<path d="M12 21s-6.5-5.7-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 15.3 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.4"/>'},Go=(i,t,e,n=1.7)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="${e}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none">${SM[i]}</svg>`,kp=i=>i?[...i.childNodes].filter(t=>t.nodeType===3).map(t=>t.textContent).join("").trim():"";var Yu=i=>new URL("./"+i,import.meta.url),bM={colorSpaceConversion:"none",premultiplyAlpha:"none"},EM=2e4,qc=6e3,Wo={worker:0,hlavni:0,nahradni:0},Yc=(i,t,e)=>new Promise((n,s)=>{let r=setTimeout(()=>s(new Error(e+": vypr\u0161el \u010Das")),t);i.then(a=>{clearTimeout(r),n(a)},a=>{clearTimeout(r),s(a)})});function wM(){let i={colorSpaceConversion:"none",premultiplyAlpha:"none"},t=async e=>{let n=await fetch(e);if(!n.ok)throw new Error(e+": "+n.status);let s=await n.blob();try{return await createImageBitmap(s,i)}catch{return createImageBitmap(s)}};addEventListener("message",async e=>{let{id:n,typ:s,url:r,pasy:a,w:o,hh:c}=e.data;try{if(s==="maska"){let h=await t(r);postMessage({id:n,b:h},[h]);return}let l=new Float32Array(o*c);await Promise.all(a.map(async h=>{let u=await t(h.url),f=new OffscreenCanvas(o,h.h),x=f.getContext("2d",{willReadFrequently:!0});x.drawImage(u,0,0),u.close();let v=x.getImageData(0,0,o,h.h).data,S=h.y*o;for(let p=0,d=o*h.h;p<d;p++)l[S+p]=v[p*4]*256+v[p*4+1]})),postMessage({id:n,H:l},[l.buffer])}catch(l){postMessage({id:n,chyba:String(l&&l.message||l)})}})}var ks=null,TM=0,ao=new Map;function AM(){if(ks!==null||(ks=!1,typeof Worker>"u"||typeof OffscreenCanvas>"u"||typeof Blob>"u"))return ks;try{let i=URL.createObjectURL(new Blob(["("+wM.toString()+")()"],{type:"text/javascript"})),t=new Worker(i),e=!0;t.addEventListener("message",n=>{e&&(e=!1,URL.revokeObjectURL(i));let s=ao.get(n.data.id);s&&(ao.delete(n.data.id),clearTimeout(s.t),n.data.chyba?s.ne(new Error(n.data.chyba)):s.ano(n.data))}),t.addEventListener("error",n=>{n.preventDefault(),ks=!1;for(let s of ao.values())clearTimeout(s.t),s.ne(new Error("worker: "+(n.message||"chyba")));ao.clear();try{t.terminate()}catch{}}),ks=t}catch{ks=!1}return ks}function zp(i){let t=AM();return t?new Promise((e,n)=>{let s=++TM,r=setTimeout(()=>{ao.delete(s),n(new Error("worker: vypr\u0161el \u010Das"))},EM);ao.set(s,{ano:e,ne:n,t:r}),t.postMessage({id:s,...i})}):Promise.reject(new Error("bez workeru"))}async function RM(i){try{return await Yc(createImageBitmap(i,bM),qc,"createImageBitmap s volbami")}catch{}Wo.nahradni++;try{return await Yc(createImageBitmap(i),qc,"createImageBitmap")}catch{}let t=URL.createObjectURL(i);try{let e=new Image;return e.src=t,await Yc(e.decode(),qc,"img.decode"),await Yc(createImageBitmap(e),qc,"createImageBitmap z img")}finally{URL.revokeObjectURL(t)}}async function Vp(i,t=0){try{let e=await fetch(Yu(i));if(!e.ok)throw new Error(`${i}: ${e.status}`);return await e.blob()}catch(e){if(t>=1)throw e;return Vp(i,t+1)}}var Hp=async i=>RM(await Vp(i));async function CM(i,t,e){let n=new Float32Array(t*e);return await Promise.all(i.map(async s=>{let r=await Hp(s.src),o=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(t,s.h):Object.assign(document.createElement("canvas"),{width:t,height:s.h})).getContext("2d",{willReadFrequently:!0});o.drawImage(r,0,0),r.close();let c=o.getImageData(0,0,t,s.h).data,l=s.y*t;for(let h=0,u=t*s.h;h<u;h++)n[l+h]=c[h*4]*256+c[h*4+1]})),n}async function Ku(i,t,e){try{let{H:n}=await zp({typ:"vysky",w:t,hh:e,pasy:i.map(s=>({url:Yu(s.src).href,y:s.y,h:s.h}))});return Wo.worker++,n}catch{return Wo.hlavni++,CM(i,t,e)}}async function Zu(i){try{let{b:t}=await zp({typ:"maska",url:Yu(i).href});return Wo.worker++,t}catch{return Wo.hlavni++,Hp(i)}}var $u=i=>JSON.parse(i.dataset.mapa);function PM(i,t,e){let n=new Float32Array(t*e);for(let s=0;s<e;s++)for(let r=0;r<t;r++){let a=0,o=0;for(let c=-1;c<=1;c++){let l=s+c;if(!(l<0||l>=e))for(let h=-1;h<=1;h++){let u=r+h;if(u<0||u>=t)continue;let f=h===0&&c===0?4:h===0||c===0?2:1;a+=i[l*t+u]*f,o+=f}}n[s*t+r]=a/o}return n}function Ju(i,t,e,n,s,r){let a=new Uint8Array(t*e*4),o=new Uint8Array(t*e*4),c=r?PM(i,t,e):i;for(let h=0;h<e;h++){let u=Math.max(h-1,0),f=Math.min(h+1,e-1);for(let x=0;x<t;x++){let v=Math.max(x-1,0),S=Math.min(x+1,t-1),p=h*t+x,d=(c[h*t+S]-c[h*t+v])/((S-v)*n),R=(c[f*t+x]-c[u*t+x])/((f-u)*n),L=-d*ei,T=-R*ei,Y=Math.hypot(L,1,T);o[p*4]=(L/Y*.5+.5)*255,o[p*4+1]=(1/Y*.5+.5)*255,o[p*4+2]=(T/Y*.5+.5)*255,o[p*4+3]=255;let O=Math.atan(Math.hypot(d,R)*s)*57.2958,F=c[p];a[p*4]=255*ae(700,950,F)*(1-ae(1550,1850,F))*ae(9,20,O)*.62,a[p*4+1]=255*ae(33,46,O)*.7,a[p*4+2]=255*(1-ae(950,1250,F))*(1-ae(4,10,O))*.8,a[p*4+3]=255}}let l=h=>{let u=new zo(h,t,e,pi);return u.colorSpace=Di,u.generateMipmaps=!0,u.minFilter=rs,u.magFilter=bi,u.anisotropy=8,u.needsUpdate=!0,u};return{col:l(a),nrm:l(o)}}function Kc(i,t,e,n,s,r){let a=Math.ceil((i-1)/e)+1,o=Math.ceil((t-1)/e)+1,c=new Float32Array(a*o*3),l=new Float32Array(a*o*3),h=new Float32Array(a*o*2);for(let v=0;v<o;v++){let S=Math.min(v*e,t-1);for(let p=0;p<a;p++){let d=Math.min(p*e,i-1),R=v*a+p,[L,T]=r(d,S),Y=n[S*i+d];c[R*3]=L,c[R*3+1]=Y/1e3*ei,c[R*3+2]=T;let O=(n[S*i+Math.min(d+1,i-1)]-n[S*i+Math.max(d-1,0)])/(2*s),F=(n[Math.min(S+1,t-1)*i+d]-n[Math.max(S-1,0)*i+d])/(2*s),G=Math.hypot(O*ei,1,F*ei);l[R*3]=-O*ei/G,l[R*3+1]=1/G,l[R*3+2]=-F*ei/G,h[R*2]=(d+.5)/i,h[R*2+1]=(S+.5)/t}}let u=new Uint32Array((a-1)*(o-1)*6),f=0;for(let v=0;v<o-1;v++)for(let S=0;S<a-1;S++){let p=v*a+S,d=p+1,R=p+a,L=R+1;u[f++]=p,u[f++]=R,u[f++]=d,u[f++]=d,u[f++]=R,u[f++]=L}let x=new Un;return x.setAttribute("position",new Tn(c,3)),x.setAttribute("normal",new Tn(l,3)),x.setAttribute("uv",new Tn(h,2)),x.setIndex(new Tn(u,1)),x.computeBoundingSphere(),x}function ju(i,t,e){let n=new qn(t);n.flipY=!1,n.colorSpace=Di,n.needsUpdate=!0;let s=new Cc({map:i.col,roughness:.95,metalness:0,transparent:e===1});s.defines={MODE:e};let r=s.userData.u={uNrm:{value:i.nrm},uMask:{value:n},uFocus:{value:0},uOutside:{value:new fe("#15233b")},uLine:{value:new fe("#ffe2c4")},uLineA:{value:.72},uHole:{value:new We(1e9,1e9,-1e9,-1e9)},uTerm:{value:0},uSnow:{value:new fe},uForest:{value:new fe},uRock:{value:new fe},uValley:{value:new fe},uDimK:{value:.55},uFk:{value:1},uLit:{value:0},uOvDim:{value:0},uRegLn:{value:1},uFill:{value:1},uGone:{value:0},uEdge:{value:new we(.16,.16)},uKd:{value:0},uOrg:{value:new we},uGold:{value:new fe().setRGB(1,.812,.541)}};return s.onBeforeCompile=a=>{Object.assign(a.uniforms,r),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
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
  }`)},s}var IM=([i,t],[e,n],[s,r])=>{let a=s-e,o=r-n,c=a*a+o*o||1e-9,l=de(((i-e)*a+(t-n)*o)/c);return Math.hypot(i-e-l*a,t-n-l*o)},LM=(i,t)=>{if(i.length<3)return i.slice();let e=new Uint8Array(i.length);e[0]=e[i.length-1]=1;let n=[[0,i.length-1]];for(;n.length;){let[s,r]=n.pop(),a=-1,o=0;for(let c=s+1;c<r;c++){let l=IM(i[c],i[s],i[r]);l>o&&(o=l,a=c)}o>t&&(e[a]=1,n.push([s,a],[a,r]))}return i.filter((s,r)=>e[r])},DM=(i,t)=>{for(let e=0;e<t;e++){let n=[i[0]];for(let s=0;s<i.length-1;s++){let[r,a]=i[s],[o,c]=i[s+1];n.push([r*.75+o*.25,a*.75+c*.25],[r*.25+o*.75,a*.25+c*.75])}n.push(i.at(-1)),i=n}return i},UM=(i,t)=>{let e=[];for(let n=0;n<i.length-1;n++){let[s,r]=i[n],[a,o]=i[n+1],c=Math.max(1,Math.ceil(Math.hypot(a-s,o-r)/t));for(let l=0;l<c;l++)e.push([s+(a-s)*l/c,r+(o-r)*l/c])}return e.push(i.at(-1)),e},mr=(i,t)=>{let e=null,n=1e9;for(let s=0;s<t.length-1;s++){let[r,a]=t[s],[o,c]=t[s+1],l=o-r,h=c-a,u=l*l+h*h||1e-9,f=de(((i[0]-r)*l+(i[1]-a)*h)/u),x=[r+f*l,a+f*h],v=Math.hypot(i[0]-x[0],i[1]-x[1]);v<n&&(n=v,e=x)}return[e,n]},co=(i,t,e)=>UM(DM(LM(i.map(n=>[n[0],n[1]]),t),3),e),Qu=i=>{let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+i[e].distanceTo(i[e-1]));return t},Zc=(i,t)=>{let e=t*i.len,n=i.cum.findIndex(o=>o>=e);n<=0&&(n=1);let s=i.path[n-1],r=i.path[n],a=(e-i.cum[n-1])/Math.max(1e-6,i.cum[n]-i.cum[n-1]);return s.clone().lerp(r,a)};function Gp(i,t){let e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d");n.beginPath(),n.arc(64,64,54,0,7),n.fillStyle="#0f1b2e",n.fill(),n.lineWidth=8,n.strokeStyle=t,n.stroke(),n.strokeStyle=n.fillStyle=t,n.lineWidth=7,n.lineCap=n.lineJoin="round",i((...o)=>{n.beginPath(),n.moveTo(o[0],o[1]);for(let c=2;c<o.length;c+=2)n.lineTo(o[c],o[c+1]);n.stroke()},(o,c,l,h)=>{n.beginPath(),n.arc(o,c,l,0,7),h?n.fill():n.stroke()});let a=new wc(e);return a.colorSpace=Gn,a.anisotropy=4,a}var td={skialp:(i,t)=>{i(28,94,100,76),t(72,34,9,!0),i(68,45,60,66),i(60,66,50,86),i(60,66,72,84),i(66,52,80,60,84,86),i(64,52,52,60,46,88)},mountaincart:(i,t)=>{t(38,84,10),t(90,84,10),i(38,84,64,76,90,84),i(48,70,66,70),i(84,50,90,84),i(76,50,90,50),t(58,42,8,!0),i(58,52,60,70),i(60,58,80,54)},bezky:(i,t)=>{i(22,92,106,92),t(70,32,9,!0),i(66,43,58,64),i(58,64,44,90),i(58,64,78,90),i(64,50,84,58,96,88),i(62,50,44,60,30,86)},pesky:(i,t)=>{t(64,30,9,!0),i(64,41,62,66),i(62,66,50,94),i(62,66,76,94),i(64,48,80,60,84,92),i(63,48,50,62)}},Xo={lw:1.3,off:3.2,col:"#4f8fc2"},$c={size:3,sp:.06},Wp="uniform float uSize, uDpr; void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_PointSize = uSize * uDpr; }",Xp=`uniform vec3 uColor; uniform float uOp;
void main() { float r = length(gl_PointCoord * 2.0 - 1.0), aa = fwidth(r), a = 1.0 - smoothstep(1.0 - 1.5 * aa, 1.0, r); if (a < 0.01) discard;
  gl_FragColor = vec4(uColor, a * uOp);
  #include <colorspace_fragment>
}`;var qp={b1:{sun:[252,8],sc:"#ffb07c",si:4,sky:"#7193cc",gnd:"#1a2740",hi:1.55,fog:"#26395e",bg:["#08111f","#132139","#24375a"]},b2:{sun:[238,17],sc:"#ffc888",si:3.4,sky:"#8fb1e0",gnd:"#2c3955",hi:1.5,fog:"#3a5078",bg:["#142540","#2a4570","#485f86"]},b3:{sun:[258,3.2],sc:"#ff8f86",si:5.2,sky:"#5873ad",gnd:"#101a2c",hi:1.3,fog:"#1c2a48",bg:["#08111f","#132139","#24375a"]},d1:{sun:[228,24],sc:"#fff0d8",si:3,sky:"#9cbbe6",gnd:"#34425f",hi:1.6,fog:"#42587e",bg:["#1b3150","#3a5a88","#617fa8"]},d2:{sun:[236,18],sc:"#ffd49a",si:3.3,sky:"#90b2e0",gnd:"#2e3b58",hi:1.5,fog:"#3c5379",bg:["#162a47","#304e7c","#526f99"]},d3:{sun:[244,12],sc:"#ffbd84",si:3.7,sky:"#7fa0d6",gnd:"#233150",hi:1.5,fog:"#2f4569",bg:["#101e36","#233c62","#3c567f"]}};function Yp(i){let t={fk:1,pal:["#f3f5fa","#5a6b74","#80808a","#c9cfda"],out:"#15233b",dk:.55,line:"#ffe2c4",route:i,cas:"#0b1424",casA:.3},e={};for(let r in qp)e[r]={...qp[r],...t};e.d4=e.b1,e.d5=e.b3;let n=r=>typeof r=="string"?new fe(r):Array.isArray(r)?r.map(n):r,s={};for(let[r,a]of Object.entries(e)){s[r]={};for(let[o,c]of Object.entries(a))o!=="sun"&&(s[r][o]=n(c));s[r].az=a.sun[0],s[r].el=a.sun[1]}return s}var Kp=(i,t,e)=>typeof i=="number"?Mn(i,t,e):i.isColor?i.clone().lerp(t,e):Array.isArray(i)?i.map((n,s)=>Kp(n,t[s],e)):i,ed=(i,t,e)=>{let n={};for(let s in i)n[s]=Kp(i[s],t[s],e);return n};var Zp=450;function qo(i,t,e){let n=()=>[Ve("canvas",{class:"ccs-krystaly-platno","aria-hidden":"true"}),Ve("canvas",{class:"ccs-krystaly-platno","aria-hidden":"true"})],[s,r]=n();e?e.append(s,r):t.after(s,r);let a=s.getContext("2d"),o=r.getContext("2d"),c=document.createElement("canvas"),l=c.getContext("2d"),h=0,u=0,f=1,x=[],v=!1,S=!0,p=-1,d=performance.now(),R=0,L=0,T=(()=>{let et=11;return()=>(et=et*16807%2147483647)/2147483647})(),Y=(et,pt)=>{let ft=document.createElement("canvas");return ft.width=ft.height=et,pt(ft.getContext("2d"),et),ft},O=Y(64,(et,pt)=>{let ft=pt/2,Vt=et.createRadialGradient(ft,ft,0,ft,ft,ft);Vt.addColorStop(0,"rgba(255,255,255,1)"),Vt.addColorStop(.45,"rgba(255,255,255,.85)"),Vt.addColorStop(1,"rgba(255,255,255,0)"),et.fillStyle=Vt,et.fillRect(0,0,pt,pt)}),F=Y(128,(et,pt)=>{let ft=pt/2,Vt=et.createRadialGradient(ft,ft,0,ft,ft,ft);Vt.addColorStop(0,"rgba(255,253,246,.55)"),Vt.addColorStop(.7,"rgba(255,251,240,.42)"),Vt.addColorStop(.86,"rgba(255,248,232,.5)"),Vt.addColorStop(1,"rgba(255,248,232,0)"),et.fillStyle=Vt,et.fillRect(0,0,pt,pt)}),G=Y(64,(et,pt)=>{let ft=pt/2;et.translate(ft,ft),et.strokeStyle="rgba(255,255,255,.95)",et.lineCap="round",et.shadowColor="rgba(255,255,255,.9)",et.shadowBlur=3;for(let Vt=0;Vt<6;Vt++){et.save(),et.rotate(Vt*Math.PI/3),et.lineWidth=2.4,et.beginPath(),et.moveTo(0,0),et.lineTo(0,-ft*.82),et.stroke(),et.lineWidth=1.6;for(let pe of[.42,.64])et.beginPath(),et.moveTo(0,-ft*pe),et.lineTo(ft*.2,-ft*(pe+.16)),et.moveTo(0,-ft*pe),et.lineTo(-ft*.2,-ft*(pe+.16)),et.stroke();et.restore()}et.fillStyle="#fff",et.beginPath(),et.arc(0,0,ft*.12,0,6.283),et.fill()}),A=Y(64,(et,pt)=>{let ft=pt/2,Vt=et.createRadialGradient(ft,ft,0,ft,ft,ft*.5);Vt.addColorStop(0,"rgba(255,250,235,.9)"),Vt.addColorStop(1,"rgba(255,250,235,0)"),et.fillStyle=Vt,et.fillRect(0,0,pt,pt),et.translate(ft,ft),et.fillStyle="rgba(255,255,255,.95)";for(let[pe,D]of[[1.6,ft*.95],[ft*.95,1.6]])et.beginPath(),et.moveTo(-pe,0),et.lineTo(0,-D),et.lineTo(pe,0),et.lineTo(0,D),et.closePath(),et.fill()}),w=[],P={x:-999,y:-999,vx:0,vy:0,t:0,on:!1},j=(et,pt)=>({L:et,x:T()*h,y:pt?T()*u:-30-T()*80,r:et===0?.8+T()*1.2:et===1?1.8+T()*3:6+T()*10,vx:0,vy:0,fall:(et===0?16:et===1?34:62)*(.75+T()*.5),sway:6+T()*20,ph:T()*6.28,phs:.5+T()*1.1,rot:T()*6.28,rs:(T()-.5)*1.4,tw:T()<(et===1?.3:et===2?.45:.08),twp:T()*6.28,tws:1.4+T()*1.6,x6:et===1&&T()<.2,a:et===0?.5+T()*.35:et===1?.75+T()*.25:.5+T()*.3});function $(){if(!h||!v)return;c.width=Math.round(h*f),c.height=Math.round(u*f),l.setTransform(f,0,0,f,0,0),l.fillStyle="#0b1424",l.fillRect(0,0,h,u);let et=t.naturalWidth,pt=t.naturalHeight,ft=Math.max(h/et,u/pt),Vt=getComputedStyle(t.parentElement),pe=(C,_)=>{let k=parseFloat(Vt.getPropertyValue(C));return Number.isFinite(k)?k:_},D=pe("--ccs-uz",1),Xt=pe("--ccs-ux",.5)*h,ne=pe("--ccs-uy",.5)*u,St=et*ft*D,bt=pt*ft*D,Se=Xt+((h-et*ft)/2-Xt)*D,qt=ne+((u-pt*ft)/2-ne)*D;l.drawImage(t,Se,qt,St,bt)}function it(et,pt){let ft=h,Vt=u;h=et,u=pt,f=Math.min(devicePixelRatio||1,1.5);for(let St of[s,r])St.width=Math.round(h*f),St.height=Math.round(u*f),St.getContext("2d").setTransform(f,0,0,f,0,0);if($(),w.length&&ft&&Vt&&Math.abs(h*u/(ft*Vt)-1)<.35)for(let St of w)St.x*=h/ft,St.y*=u/Vt;else{w.length=0;let St=Math.max(.35,h*u/(1440*900));for(let[bt,Se]of[[300,0],[210,1],[26,2]])for(let qt=0;qt<Math.round(bt*(Se===2?Math.sqrt(St):St));qt++)w.push(j(Se,!0))}let D=34,Xt=D*Math.sqrt(3);x=[];for(let St=0,bt=-D;bt<u+D*2;St++,bt+=D*1.5)for(let Se=(St&1?Xt/2:0)-Xt;Se<h+Xt;Se+=Xt)x.push({x:Se,y:bt,s:D,j:T(),r:T()*1.2});let ne=p;p=-1,S=!1,v&&wt(ne<0?0:ne)}(t.decode?t.decode():Promise.resolve()).catch(()=>{}).then(()=>{t.naturalWidth&&(v=!0,L=performance.now(),$(),p=-1)});function lt(et){let pt=s.getBoundingClientRect(),ft=et.clientX-pt.left,Vt=et.clientY-pt.top,pe=performance.now();if(P.on&&pe>P.t){let D=Math.max(8,pe-P.t)/1e3;P.vx=Mn(P.vx,(ft-P.x)/D,.5),P.vy=Mn(P.vy,(Vt-P.y)/D,.5)}P.x=ft,P.y=Vt,P.t=pe,P.on=!0}i.addEventListener("pointermove",lt,{passive:!0}),i.addEventListener("pointerdown",lt,{passive:!0});function J(et,pt,ft,Vt){let pe=pt.tw?Math.pow(Math.max(0,Math.sin(Vt*pt.tws+pt.twp)),10):0;if(et.globalAlpha=Math.min(1,pt.a*ft*(1+pe*.6)),pt.L===2){let D=pt.r*2.4;et.drawImage(F,pt.x-D/2,pt.y-D/2,D,D)}else if(pt.x6){let D=pt.r*4.2;et.save(),et.translate(pt.x,pt.y),et.rotate(pt.rot),et.drawImage(G,-D/2,-D/2,D,D),et.restore()}else{let D=pt.r*2.6;et.drawImage(O,pt.x-D/2,pt.y-D/2,D,D)}if(pe>.05){let D=(pt.L===2?26:16+pt.r*4)*pe;et.globalAlpha=ft*pe,et.drawImage(A,pt.x-D/2,pt.y-D/2,D,D)}}function wt(et){let pt=performance.now(),ft=Math.min(.05,(pt-d)/1e3),Vt=pt/1e3;if(d=pt,et>=1||!h||!v)return S||(a.clearRect(0,0,h,u),o.clearRect(0,0,h,u),S=!0),p=et,!1;S=!1,R=de((pt-L)/Zp);let pe=R<1?ae(0,1,R):1,D=(1-ae(.35,.85,et))*pe;pt-P.t>120&&(P.vx*=Math.exp(-ft*8),P.vy*=Math.exp(-ft*8));let Xt=7+5*Math.sin(Vt*.11),ne=Math.exp(-ft*1.6);if(D>.01)for(let St of w){if(P.on){let bt=St.L===2?190:St.L===1?140:100,Se=St.x-P.x,qt=St.y-P.y,C=Se*Se+qt*qt;if(C<bt*bt){let _=Math.sqrt(C)+.01,k=1-_/bt,dt=k*k*(St.L===2?700:1100)*ft;St.vx+=Se/_*dt*6+P.vx*k*ft*2.2,St.vy+=qt/_*dt*6+P.vy*k*ft*2.2}}St.vx*=ne,St.vy*=ne,St.ph+=ft*St.phs,St.rot+=St.rs*ft,St.x+=(Xt*(.4+St.L*.35)+Math.sin(St.ph)*St.sway*.6+St.vx)*ft,St.y+=(St.fall+St.vy)*ft,(St.y>u+40||St.y<-200)&&Object.assign(St,j(St.L,!1)),St.x>h+40?St.x-=h+80:St.x<-40&&(St.x+=h+80)}if(a.clearRect(0,0,h,u),o.clearRect(0,0,h,u),a.globalAlpha=pe,a.drawImage(c,0,0,h,u),D>.01)for(let St of w)St.L===0&&J(a,St,D,Vt);if(et>.001){a.globalAlpha=1,a.globalCompositeOperation="destination-out",a.fillStyle="#000";let St=[];for(let bt of x){let Se=.06+.78*de(1-bt.y/u)+bt.j*.08,qt=ae(Se-.1,Se+.08,et);if(qt<=0)continue;let C=bt.s*1.18*qt;a.beginPath();for(let _=0;_<6;_++){let k=bt.r+_*Math.PI/3;a.lineTo(bt.x+Math.cos(k)*C,bt.y+Math.sin(k)*C)}a.fill(),qt>.05&&qt<.7&&!((bt.x*7+bt.y*13|0)%3)&&St.push([bt.x,bt.y,Math.sin(qt/.7*Math.PI)])}a.globalCompositeOperation="source-over";for(let[bt,Se,qt]of St){let C=18*qt;o.globalAlpha=qt*.9,o.drawImage(A,bt-C/2,Se-C/2,C,C)}}if(D>.01)for(let St of w)St.L>0&&J(o,St,D,Vt);return a.globalAlpha=o.globalAlpha=1,p=et,!0}let ot=!1,Nt=0,Wt=!0,Qt=null,oe=null,Me=()=>{Nt=0,!(!ot||!Wt||document.hidden)&&(wt(0),R>=1&&h>0&&!i.classList.contains("ccs-krystaly")&&i.classList.add("ccs-krystaly"),Nt=requestAnimationFrame(Me))},ht=()=>{ot&&Wt&&!document.hidden&&!Nt&&(Nt=requestAnimationFrame(Me))};function Pt(){let et=t.parentElement;ot=!0;let pt=()=>{ot&&et.clientWidth&&et.clientHeight&&(et.clientWidth!==h||et.clientHeight!==u)&&it(et.clientWidth,et.clientHeight)};pt(),Qt=new ResizeObserver(pt),Qt.observe(et),oe=new IntersectionObserver(ft=>{Wt=ft[ft.length-1].isIntersecting,ht()}),oe.observe(et),document.addEventListener("visibilitychange",ht),ht()}function Zt(){ot=!1,Nt&&cancelAnimationFrame(Nt),Nt=0,Qt&&Qt.disconnect(),oe&&oe.disconnect(),Qt=oe=null,document.removeEventListener("visibilitychange",ht)}function Dt(et){if(!ot){et.append(s,r);return}Zt();let pt=[s,r];[s,r]=n(),et.append(s,r),a=s.getContext("2d"),o=r.getContext("2d");for(let ft of pt){let Vt=ft.animate?ft.animate([{opacity:1},{opacity:0}],{duration:Zp,easing:"ease",fill:"forwards"}):null;Vt?Vt.finished.then(()=>ft.remove(),()=>ft.remove()):ft.remove()}}function ce(){Zt(),s.remove(),r.remove(),i.classList.remove("ccs-krystaly")}return{layout:it,step:wt,samostatne:Pt,presun:Dt,zastav:ce,get ready(){return v&&h>0&&R>=1}}}var nd=matchMedia("(pointer: coarse)").matches,Yo=(i,t,e)=>de((i-t)/Math.max(1e-6,e-t)),id=()=>matchMedia("(max-width: 719px)").matches;async function $p(i,t=null,e=null){let n=m=>m?m.textContent.trim():"",s=i.querySelector('.ccs-mapa-data [data-popisek="cil"]'),r=s&&s.closest(".ccs-mapa-data"),a=i.querySelector(".ccs-prehled"),o=i.querySelector(".ccs-uvod"),c=o&&o.querySelector(".ccs-uvod-foto img"),l=o?[...o.querySelectorAll(".ccs-uvod-box, .ccs-vyrazime")]:[],h=i.querySelector(".ccs-menu"),u=i.querySelector(".ccs")||i;if(!r||!a)throw new Error("mapa: v content.html chyb\xED data mapy");let f=$u(r),x=f.ov,v=n(s),S=n(r.querySelector('[data-popisek="ubytovani"]')),p=getComputedStyle(i).getPropertyValue("--acc").trim()||"#ffcf8a",d=[...i.querySelectorAll("section.ccs-region[data-region]")],R=[];for(let m of d){let y=m.querySelector(":scope > .ccs-mapa-data"),I=m.querySelector(".ccs-karta-region");if(!y||!I)continue;let z=$u(y),at=m.dataset.region,rt=[...m.querySelectorAll("section.ccs-cesta[data-cesta]")].filter(gt=>z.cesty[gt.dataset.cesta]).map(gt=>{let ve=[...gt.querySelectorAll("li.ccs-karta-misto[data-misto]")].filter(Pe=>z.cesty[gt.dataset.cesta].stops[Pe.dataset.misto]);return{id:gt.dataset.cesta,typ:gt.dataset.typ,sec:gt,karta:gt.querySelector(".ccs-karta-cesta"),mista:ve,zastavky:ve.map(Pe=>({id:Pe.dataset.misto,cislo:n(Pe.querySelector(".ccs-no")),nazev:n(Pe.querySelector(".ccs-h")),co:n(Pe.querySelector(".ccs-co"))}))}}).filter(gt=>gt.karta&&gt.mista.length);rt.length&&R.push({id:at,idx:R.length,sec:m,regEl:y,RS:z,CESTY:rt,karta:I,kamdal:m.querySelector(".ccs-kamdal"),KARTY:[I,...rt.flatMap(gt=>[gt.karta,...gt.mista])],n:Math.max(1,f.regiony.findIndex(gt=>gt.id===at)+1),chyba:0})}if(!R.length)throw new Error("mapa: v content.html nejsou regiony s daty mapy");let L=null,T=null,Y=Promise.all([Ku(f.vysky,x.w,x.h),Zu(f.maska)]).then(([m,y])=>{L=m,T=y}),O=(m,y)=>[x.bounds[0]+m*x.res_m,x.bounds[3]-y*x.res_m];function F(m,y){let I=(m-x.bounds[0])/x.res_m,z=(x.bounds[3]-y)/x.res_m,at=Math.floor(I),rt=Math.floor(z),gt=I-at,ve=z-rt,Pe=(xn,ke)=>L[de(ke,0,x.h-1)*x.w+de(xn,0,x.w-1)];return Pe(at,rt)*(1-gt)*(1-ve)+Pe(at+1,rt)*gt*(1-ve)+Pe(at,rt+1)*(1-gt)*ve+Pe(at+1,rt+1)*gt*ve}let G=92;function A(m,y){for(let I=0;I<y.h;I++)for(let z=0;z<y.w;z++){z===G&&I>=G&&I<y.h-G&&(z=Math.max(G,y.w-G));let at=Math.min(z,y.w-1-z,I,y.h-1-I);if(at>=G)continue;let rt=ae(3,G,at),gt=I*y.w+z;m[gt]=F(y.bounds[0]+z*y.res_m,y.bounds[3]-I*y.res_m)*(1-rt)+m[gt]*rt}}let w=new Map;function P(m){let y=w.get(m.id);if(!y){let I=m.RS.tile;y=Promise.all([Ku(m.RS.vysky,I.w,I.h),Zu(m.RS.maska),Y]).then(([z,at])=>(A(z,I),{HT:z,mT:at})),w.set(m.id,y),y.catch(()=>{w.get(m.id)===y&&w.delete(m.id)})}return y}function j(m){for(let y of R){let I=w.get(y.id);I&&Math.abs(y.idx-m)>1&&(w.delete(y.id),I.then(z=>z.mT.close(),()=>{}))}}let $=m=>typeof requestIdleCallback=="function"?requestIdleCallback(m,{timeout:3e3}):setTimeout(m,300),it=m=>$(()=>{if(!rl()){setTimeout(()=>it(m),400);return}for(let y of[m+1,m-1])R[y]&&!w.has(R[y].id)&&P(R[y]).catch(()=>{})}),lt=parseFloat(getComputedStyle(i).getPropertyValue("--cc-header-h"))||0,J=id(),wt=0,Wt=(m=>{let y=0;for(let I=1;I<R.length&&R[I].sec.getBoundingClientRect().top<=m;I++)y=I;return y})(J?lt+wt+.25*(innerHeight-lt-wt):lt+.55*(innerHeight-lt)),Qt=await P(R[Wt]),oe=Ve("div",{class:"ccs-svet"}),Me=Ve("div",{class:"ccs-mapa"}),ht=Ve("div",{class:"ccs-mapa-nebe"}),Pt=Ve("div",{class:"ccs-mapa-zare"}),Zt=Ve("canvas",{class:"ccs-mapa-platno"}),Dt=Ve("canvas",{class:"ccs-mapa-snimek",width:1,height:1}),ce=Ve("div",{class:"ccs-mapa-znacky"}),et=Ve("div",{class:"ccs-mapa-vrstva","aria-hidden":"true"},ht,Pt,Zt,Dt,ce);Me.append(et);let pt=e;pt&&(J||!c)&&(pt.zastav(),pt=null);let ft=c&&!J&&!pt?qo(i,c,et):null,Vt=r.querySelector(".ccs-mapa-zdroje");Vt&&Me.append(Vt);let pe=r.querySelector(".ccs-swipe"),D=1440,Xt=900,ne=28,St=null,bt=32,Se=m=>Math.round(de(m*.45,560,680)),qt=1760,C=m=>Math.round(Math.max(32,(m-qt)/2)),_=!0;Zt.addEventListener("webglcontextlost",m=>m.preventDefault()),Zt.addEventListener("webglcontextrestored",()=>{k.shadowMap.needsUpdate=!0,_=!0});let k=new xc({canvas:Zt,antialias:!0,alpha:!0,powerPreference:"high-performance"});k.setClearColor(0,0),k.outputColorSpace=Gn,k.toneMapping=Lu,k.toneMappingExposure=1,k.shadowMap.enabled=!0,k.shadowMap.type=Oc,k.shadowMap.autoUpdate=!1;let dt="";try{let m=k.getContext(),y=m.getExtension("WEBGL_debug_renderer_info");y&&(dt=String(m.getParameter(y.UNMASKED_RENDERER_WEBGL)))}catch{}let _t=nd||/Intel|Iris|UHD|Mali|Adreno|PowerVR|Apple|SwiftShader|llvmpipe/i.test(dt),ut=!1,ie=16,zt=()=>Math.min(ie,ut?1e3:50),Yt=ut?.35:Math.min(devicePixelRatio,_t?1.25:1.5);k.setPixelRatio(Yt);let Ue=nd?3:2,At=Ju(L,x.w,x.h,x.res_m,1.7),$t=new fe(p),he=new Ac(.045,12,8),xe=new Fs(.085,.07,.06),Kt=new Fs(.088,.022,.064),De=new Tc(.004,.004,.055,6),be={};for(let m in td)be[m]=Gp(td[m],p);let je=Yp(p),H=new Set([At.col,At.nrm,...Object.values(be),he,xe,Kt,De]),Rt=m=>"ccs-m-"+m,K=new V,Z={on:!1,t0:0,dur:1.1,v0:null,v1:null,k:0,k0:0,zpet:0,snap:0,busy:!1,inside:!1,ceka:!1,el:0},Mt=null,Lt=null,me=!1,Ne=0,hn=0,Ie=!1,dn=!0,Qe=-1,gn=!1,zs=!1,gi=!1;function Vs(m,y){let{RS:I,regEl:z,CESTY:at}=m,rt=I.tile,gt=y.HT,ve=y.mT,Pe=g=>n(z.querySelector(`[data-mesto="${g}"]`)),xn=[],ke=(...g)=>{for(let M of g)ce.append(M),xn.push(M)},rn=(rt.bounds[0]+rt.bounds[2])/2,Ti=(rt.bounds[1]+rt.bounds[3])/2,an=(g,M)=>[rt.bounds[0]+g*rt.res_m,rt.bounds[3]-M*rt.res_m],fn=(g,M)=>[(g-rn)/1e3,(Ti-M)/1e3],li=(g,M)=>gt[de(Math.round(M),0,rt.h-1)*rt.w+de(Math.round(g),0,rt.w-1)],pn=(g,M,b=0)=>{let[U,N]=an(g,M),[tt,ct]=fn(U,N);return new V(tt,li(g,M)/1e3*ei+b,ct)},Kn=(g,M,b=0)=>{let[U,N]=O(g,M),[tt,ct]=fn(U,N);return new V(tt,F(U,N)/1e3*ei+b,ct)},Ke=new _c;Ke.fog=new vc("#26395e",10,30);let fm=Ju(gt,rt.w,rt.h,rt.res_m,1,!0),Ai=ju(fm,ve,0),xs=ju(At,T,1),cl=[Ai,xs];{let g=R[0].RS.tile.bounds;for(let M of cl)M.userData.u.uOrg.value.set((rn-(g[0]+g[2])/2)/1e3,((g[1]+g[3])/2-Ti)/1e3)}Ai.polygonOffset=!0,Ai.polygonOffsetFactor=-2,Ai.polygonOffsetUnits=-2;let ll=new vn(Kc(rt.w,rt.h,Ue,gt,rt.res_m,(g,M)=>fn(...an(g,M))),Ai);ll.receiveShadow=!0,Ke.add(ll);let aa=new vn(Kc(rt.w,rt.h,4,gt,rt.res_m,(g,M)=>fn(...an(g,M))),new Os({side:Xn,colorWrite:!1,depthWrite:!1}));aa.material.shadowSide=Li,aa.position.y=-.02,aa.castShadow=!0,Ke.add(aa);let hl=new vn(Kc(x.w,x.h,_t?4:3,L,x.res_m,(g,M)=>fn(...O(g,M))),xs);hl.renderOrder=-1,Ke.add(hl);let Sd=(()=>{let[g,M]=fn(rt.bounds[0],rt.bounds[3]),[b,U]=fn(rt.bounds[2],rt.bounds[1]),N=1.2;return new We(g+N,M+N,b-N,U-N)})(),pm=new We(1e9,1e9,-1e9,-1e9);xs.userData.u.uHole.value.copy(Sd);let ca=new Lc,ii=new Dc;Ke.add(ca,ii,ii.target),ii.castShadow=!0;{let g=ut?512:_t?2048:4096;ii.shadow.mapSize.set(g,g)}ii.shadow.bias=-4e-4,ii.shadow.radius=2;let Ze=new Qn(32,1,.05,5e3);k.shadowMap.needsUpdate=!0;let bd=(g,M)=>{let b=Ue,U=Math.floor(de(g,0,rt.w-1.001)/b),N=Math.floor(de(M,0,rt.h-1.001)/b),tt=Ee=>Math.min(Ee*b,rt.w-1),ct=Ee=>Math.min(Ee*b,rt.h-1),xt=(Ee,Xe)=>gt[ct(Xe)*rt.w+tt(Ee)],mt=de((g-tt(U))/Math.max(1e-6,tt(U+1)-tt(U))),Ct=de((M-ct(N))/Math.max(1e-6,ct(N+1)-ct(N))),jt=xt(U,N),Ft=xt(U+1,N),Ut=xt(U,N+1),ee=xt(U+1,N+1);return mt+Ct<=1?jt+mt*(Ft-jt)+Ct*(Ut-jt):ee+(1-mt)*(Ut-ee)+(1-Ct)*(Ft-ee)},la=(g,M)=>{let b=g.map(([ct,xt])=>bd(ct,xt)),U=b.length,N=3,tt=b.map((ct,xt)=>{let mt=-1e9;for(let Ct=Math.max(0,xt-N);Ct<=Math.min(U-1,xt+N);Ct++)mt=Math.max(mt,b[Ct]);return mt});return g.map(([ct,xt],mt)=>{let Ct=0,jt=0;for(let Ut=Math.max(0,mt-N);Ut<=Math.min(U-1,mt+N);Ut++)Ct+=tt[Ut],jt++;let Ft=pn(ct,xt);return Ft.y=Math.max(Ct/jt,b[mt])/1e3*ei+M,Ft})},ul=[],vi=(g,M)=>{let b=new fr;b.setPositions(M);let U=new ds({worldUnits:!1,transparent:!0,depthWrite:!1,...g}),N=new Ho(b,U);return N.computeLineDistances(),N.frustumCulled=!1,Ke.add(N),ul.push(U),N},mm=(g,M)=>g>rt.bounds[0]&&g<rt.bounds[2]&&M>rt.bounds[1]&&M<rt.bounds[3];function gm(g,M){if(mm(g,M)){let b=(g-rt.bounds[0])/rt.res_m,U=(rt.bounds[3]-M)/rt.res_m,N=0;for(let[tt,ct]of[[0,0],[2,0],[-2,0],[0,2],[0,-2]])N=Math.max(N,li(b+tt,U+ct));return Math.max(N,F(g,M))}return F(g,M)}let Ed=(I.silnice||[]).map((g,M)=>{let b=[];for(let xt=0;xt<g.ov.length-1;xt++){let[mt,Ct]=g.ov[xt],[jt,Ft]=g.ov[xt+1],Ut=Math.max(1,Math.ceil(Math.hypot(jt-mt,Ft-Ct)*1.5));for(let ee=0;ee<Ut;ee++)b.push([mt+(jt-mt)*ee/Ut,Ct+(Ft-Ct)*ee/Ut])}b.push(g.ov.at(-1));let U=b.map(([xt,mt])=>{let[Ct,jt]=O(xt,mt),[Ft,Ut]=fn(Ct,jt);return new V(Ft,gm(Ct,jt)/1e3*ei+.09,Ut)}),N=U.flatMap(xt=>[xt.x,xt.y,xt.z]),tt=vi({color:"#0b1424",linewidth:4.2,opacity:0},N);tt.renderOrder=1;let ct=vi({color:"#f1f4f9",linewidth:1.9,opacity:0},N);return ct.renderOrder=2,{src:g,stitek:g.stitek?n(z.querySelector(`[data-silnice="${M}"]`)):"",W:U,cs:tt,ln:ct}}),xm=g=>{let M=new fr;M.setPositions(g);let b=tt=>{let ct=new ds({worldUnits:!1,transparent:!0,depthWrite:!1,depthTest:!1,linewidth:Xo.lw,color:Xo.col});ct.onBeforeCompile=mt=>{mt.uniforms.uShift={value:tt},mt.vertexShader=mt.vertexShader.replace("uniform float linewidth;",`uniform float linewidth;
uniform float uShift;`).replace("// sign flip",`vec2 shiftV = offset * uShift;
// sign flip`).replace("offset /= resolution.y;",`offset /= resolution.y;
offset += shiftV / resolution.y;`)},ct.customProgramCacheKey=()=>"railshift";let xt=new Ho(M,ct);return xt.computeLineDistances(),xt.frustumCulled=!1,xt.renderOrder=6,Ke.add(xt),ul.push(ct),xt},U=b(-Xo.off),N=b(Xo.off);return{get visible(){return U.visible},set visible(tt){U.visible=N.visible=tt},geometry:M,mats:[U.material,N.material]}},dl=[];function vm(g,M){let b=M.at(-1),U=Math.max(2,Math.floor(b/$c.sp)+1),N={path:g,cum:M,len:b},tt=[];for(let Ct=0;Ct<U;Ct++){let jt=Zc(N,Math.min(1,Ct*$c.sp/b));tt.push(jt.x,jt.y,jt.z)}let ct=new Un;ct.setAttribute("position",new yn(tt,3));let xt=new ai({uniforms:{uSize:{value:$c.size},uDpr:{value:1},uColor:{value:new fe("#6ccbff")},uOp:{value:1}},vertexShader:Wp,fragmentShader:Xp,transparent:!0,depthTest:!1,depthWrite:!1}),mt=new Ec(ct,xt);return mt.frustumCulled=!1,mt.renderOrder=6.5,mt.visible=!1,Ke.add(mt),dl.push(xt),{mat:xt,reveal(Ct){ct.setDrawRange(0,Math.round(U*Ct)),mt.visible=Ct>0}}}let _m=[195,39,17.5];function ym(g){let M=g.length,b=1/rt.res_m,U=70*b,N=40,tt=50,ct=150*b,xt=8,mt=new Map,Ct=new Uint8Array(M),jt=(Ft,Ut)=>Math.floor(Ft/U)+","+Math.floor(Ut/U);for(let Ft=0;Ft<M;Ft++){if(Ft>=N){let $e=jt(...g[Ft-N]);mt.has($e)||mt.set($e,[]),mt.get($e).push(Ft-N)}let[Ut,ee]=g[Ft],Ee=Math.floor(Ut/U),Xe=Math.floor(ee/U);t:for(let $e=-1;$e<=1;$e++)for(let zn=-1;zn<=1;zn++)for(let Re of mt.get(Ee+$e+","+(Xe+zn))||[])if(Math.hypot(g[Re][0]-Ut,g[Re][1]-ee)<U){Ct[Ft]=1;break t}}for(let Ft=0;Ft<M;){if(!Ct[Ft]){Ft++;continue}let Ut=Ft;for(;Ut<M&&Ct[Ut];)Ut++;Ut-Ft<tt&&Ct.fill(0,Ft,Ut),Ft=Ut}return Ct.includes(1)?g.map(([Ft,Ut],ee)=>{let Ee=0;for(let Le=ee-xt;Le<=ee+xt;Le++)Ee+=Le>=0&&Le<M?Ct[Le]:0;if(Ee/=2*xt+1,!Ee)return[Ft,Ut];let Xe=g[Math.max(0,ee-3)],$e=g[Math.min(M-1,ee+3)],zn=$e[0]-Xe[0],Re=$e[1]-Xe[1],Ri=Math.hypot(zn,Re)||1;return[Ft-Re/Ri*ct*Ee,Ut+zn/Ri*ct*Ee]}):g}function Mm(g){let M={...I,...I.cesty[g.id]},b=M.cara!==!1,U=b?ym(co(M.trasa,1.6,20/rt.res_m)):co(M.trasa,1.6,20/rt.res_m),N=la(U,.028),tt={};for(let[Q,vt]of Object.entries(M.odbocky||{})){let B=0;for(let Et=0;Et<vt.length*.5;Et++)mr(vt[Et],M.trasa)[1]<2&&(B=Et);let yt=co([mr(vt[B],M.trasa)[0],...vt.slice(B+1)],.8,20/rt.res_m);yt[0]=mr(yt[0],U)[0],tt[Q]=yt}let ct=N.flatMap(Q=>[Q.x,Q.y,Q.z]),xt=vi({color:p,linewidth:2.6,dashed:!0,dashSize:.22,gapSize:.16,opacity:.8},ct);xt.renderOrder=3;let mt=vi({color:"#1d140c",linewidth:9,opacity:.55},ct);mt.renderOrder=4;let Ct=vi({color:p,linewidth:4.6},ct);Ct.renderOrder=5;let jt=(Q,vt,B=0)=>{let yt=B,Et=1e9;for(let Gt=B;Gt<U.length;Gt++){let re=Math.hypot(U[Gt][0]-Q,U[Gt][1]-vt);re<Et&&(Et=re,yt=Gt)}return yt},Ft=g.zastavky.map(Q=>Q.id),Ut=M.pristup||{},ee=Ft.map(Q=>!b&&Ut[Q]&&Ut[Q].typ==="lanovka"?pn(...Ut[Q].px.at(-1).slice(0,2),.03):pn(...M.stops[Q],.03)),Ee=0,Xe=Ft.map(Q=>{let vt=tt[Q]?tt[Q][0]:Ut[Q]?Ut[Q].px[0]:M.stops[Q];return Ee=jt(vt[0],vt[1],Ee),Ee});Xe[Xe.length-1]=U.length-1;let $e=M.pohledy||{},zn=Ft.map((Q,vt)=>{if(!Ut[Q])return ee[vt].clone();let[B,yt]=Ut[Q].px[0],[Et,Gt]=Ut[Q].px.at(-1);return pn(B,yt).lerp(pn(Et,Gt),.5)}),Re=(M.nocleh||[]).map((Q,vt)=>({...Q,nazev:n(z.querySelector(`[data-nocleh="${g.id}"][data-i="${vt}"]`))})),Ri=Re.map(Q=>pn(...Q.px,.03)),Le=Object.keys(tt).map(Q=>{let vt=Ft.indexOf(Q);if(vt<0)return null;let B=tt[Q],yt=la(B,.028),Et=yt.flatMap(Fe=>[Fe.x,Fe.y,Fe.z]),Gt=vi({color:p,linewidth:2.6,dashed:!0,dashSize:.22,gapSize:.16,opacity:.8},Et);Gt.renderOrder=3;let re=vi({color:"#1d140c",linewidth:9,opacity:.55},Et);re.renderOrder=4;let ge=vi({color:p,linewidth:4.6},Et);return ge.renderOrder=5,{si:vt,T:vt+3,W:yt,P:B,gh:Gt,cs:re,rt:ge}}).filter(Boolean);if(M.paprsky){let Q=[];Ft.forEach((vt,B)=>{let yt=M.paprsky[vt];if(!yt||yt.length<2)return;let Et=co(yt,2,20/rt.res_m),Gt=0;for(let le=0;le<Et.length;le++)Q.some(ln=>mr(Et[le],ln)[1]<1.2)&&(Gt=le);Gt=Math.min(Gt,Et.length-2),Q.push(Et);let re=la(Et,.028),ge=re.flatMap(le=>[le.x,le.y,le.z]),Fe=vi({color:p,linewidth:2.6,dashed:!0,dashSize:.22,gapSize:.16,opacity:.8},re.slice(Gt).flatMap(le=>[le.x,le.y,le.z]));Fe.renderOrder=3;let cn=vi({color:"#1d140c",linewidth:9,opacity:.55},ge);cn.renderOrder=4;let Ye=vi({color:p,linewidth:4.6},ge);Ye.renderOrder=5,Le.push({si:B,T:B+3,W:re,P:Et,gh:Fe,cs:cn,rt:Ye,ray:!0})})}let qe=(b?[U]:[]).concat(Le.map(Q=>Q.P)),si=(Q,vt)=>{let B=null,yt=vt;for(let Et of qe){let[Gt,re]=mr(Q,Et);re<yt&&(yt=re,B=Gt)}return B},ui=Ft.map((Q,vt)=>{let B=null;if(!b)return ee[vt];if(Ut[Q]){let Et=Ut[Q].px[0];B=si(Et,4)||[Et[0],Et[1]]}else tt[Q]||(B=si(M.stops[Q],1e9));if(!B)return ee[vt];let yt=pn(B[0],B[1],.03);return yt.distanceTo(ee[vt])>.12?yt:ee[vt]}),Hi=Ft.map((Q,vt)=>{let B=Ut[Q]&&Ut[Q].typ==="lanovka"?pn(...Ut[Q].px.at(-1).slice(0,2),.03):ee[vt];return ui[vt].distanceTo(B)>.3?B:null}),Ji=[],ri=[];{let Q=new Os({color:$t,toneMapped:!1,fog:!1,depthTest:!1,transparent:!0}),vt=new Os({color:"#13213a",toneMapped:!1,fog:!1,depthTest:!1,transparent:!0});Ft.forEach((B,yt)=>{if(!Ut[B]||Ut[B].typ!=="lanovka")return;let Et=Ut[B].px.map(([le,ln,wn])=>{let _n=pn(le,ln);return _n.y=wn/1e3*ei+.02,_n});{let le=null,ln=4;for(let wn of[U,...Le.map(_n=>_n.P)]){let[_n,Ss]=mr(Ut[B].px[0],wn);Ss<ln&&(ln=Ss,le=_n)}le&&(Et[0]=pn(le[0],le[1]),Et[0].y=bd(le[0],le[1])/1e3*ei+.028)}let Gt=[];for(let le=0;le<Et.length-1;le++){let ln=Et[le],wn=Et[le+1],_n=Math.ceil(ln.distanceTo(wn)/.07);for(let Ss=0;Ss<_n;Ss++)Gt.push(ln.clone().lerp(wn,Ss/_n))}Gt.push(Et.at(-1));let re=new Je,ge=vi({color:p,linewidth:3,dashed:!0,dashSize:.045,gapSize:.04,depthTest:!1},Gt.flatMap(le=>[le.x,le.y,le.z]));ge.renderOrder=4.5,ge.geometry.instanceCount=0;let Fe=new bc(he,Q,Et.length);Et.forEach((le,ln)=>Fe.setMatrixAt(ln,re.makeTranslation(le.x,le.y,le.z))),Fe.visible=!1,Fe.renderOrder=6,Ke.add(Fe);let cn=Qu(Gt),Ye=[0,1].map(()=>{let le=new Ps,ln=new vn(xe,Q),wn=new vn(Kt,vt),_n=new vn(De,Q);return ln.position.y=wn.position.y=-.075,wn.position.y+=.008,_n.position.y=-.0275,[ln,wn,_n].forEach((Ss,hg)=>{Ss.renderOrder=7+hg}),le.add(ln,wn,_n),le.visible=!1,Ke.add(le),le});Ji.push({si:yt,T:yt+3,path:Gt,cum:cn,len:cn.at(-1),line:ge,sts:Fe,cabins:Ye})})}for(let[Q,vt]of Object.entries(M.aktivity||{})){let B=Ft.indexOf(Q);if(B<0)continue;let yt=la(co(vt.px,3,15/rt.res_m),.022),Et=Qu(yt),Gt=xm(yt.flatMap(Ye=>[Ye.x,Ye.y,Ye.z]));Gt.geometry.instanceCount=0;let re=vm(yt,Et),ge=vt.typ==="skialp"?3:2,Fe={skialp:20,pesky:26,bezky:15}[vt.typ]||9,cn=Array.from({length:ge},()=>{let Ye=new Mc(new ko({map:be[vt.typ],depthTest:!1,sizeAttenuation:!1,transparent:!0,toneMapped:!1,fog:!1}));return Ye.visible=!1,Ye.renderOrder=9,Ke.add(Ye),Ye});ri.push({si:B,T:B+3,typ:vt.typ,path:yt,cum:Et,len:Et.at(-1),line:Gt,dots:re,sprites:cn,period:Fe})}let st=[...new Set([Ct,mt,xt,...Le.flatMap(Q=>[Q.rt,Q.cs,Q.gh]),...Ji.flatMap(Q=>[Q.line,Q.sts,...Q.cabins.flatMap(vt=>vt.children)]),...ri.flatMap(Q=>Q.sprites)].map(Q=>Q.material).concat(ri.flatMap(Q=>[...Q.line.mats,Q.dots.mat])))],It=Ft.map((Q,vt)=>{let B=vt===0?.3:0,yt=Ji.some(cn=>cn.si===vt)||ri.some(cn=>cn.si===vt),Et=Le.some(cn=>cn.si===vt&&!cn.ray),Gt=Le.some(cn=>cn.si===vt),re=yt?.72:.97,ge=b?Et?B+(re-B)*.55:re:Math.max(B,.38),Fe=yt?b||Gt?.72:ge:.97;return{f0:B,E:Fe,r0:ge,j:b&&Et?ge:Fe}});return{id:g.id,ce:g,SC:M,CARA:b,RP:U,RW:N,route:Ct,casing:mt,ghost:xt,STOPS:Ft,PR:Ut,stopWorld:ee,mkWorld:ui,goalWorld:Hi,stopIdx:Xe,VIEW:$e,stopTarget:zn,NOCLEH:Re,bedWorld:Ri,SPUR:Le,CAB:Ji,AKT:ri,RMATS:st,OKNA:It,N:2+Ft.length}}function fl(g){for(let M of[g.route,g.casing,g.ghost,...g.SPUR.flatMap(b=>[b.rt,b.cs,b.gh]),...g.CAB.flatMap(b=>[b.line,b.sts,...b.cabins]),...g.AKT.flatMap(b=>[b.line,...b.sprites])])M.visible=!1;g.AKT.forEach(M=>M.dots.reveal(0))}let Zs=at.map(Mm),Ki,pl,vs,ha,Sm,ml,ua,da,gl,bm,Em,wd,Td,xl,wm,Ad,Rd,vl,_l,Cd,vo,Pd,Id;function yl(g){Ki=g,{SC:pl,N:vs,CARA:ha,RP:Sm,RW:ml,route:ua,casing:da,ghost:gl,STOPS:bm,stopWorld:Em,mkWorld:wd,goalWorld:Td,stopIdx:xl,NOCLEH:wm,bedWorld:Ad,SPUR:Rd,CAB:vl,AKT:_l,RMATS:Cd,OKNA:vo,MK:Pd,BEDS:Id}=g,g.KV&&(mn=g.KV,Vi=g.SEG)}let Tm=g=>({road:[g.route,3.4],cas:[g.cas,6,g.casA],ahead:[g.route,2.4,.8,.22,.16],cab:["#ffffff",3,1,.05,.035],cabM:"#ffffff",akt:"#6ccbff"}),Ml=.8,Sl=.55,fa=(g,[M,b,U,N,tt])=>{g.color.set(M),g.linewidth=b,U!==void 0&&(g.opacity=U);let ct=N!==void 0;g.dashed!==ct&&(g.dashed=ct,g.needsUpdate=!0),ct&&(g.dashSize=N,g.gapSize=tt)};function Am(g){let M=Tm(g);for(let b of Zs){for(let[U,N,tt]of[[b.route,b.casing,b.ghost],...b.SPUR.map(ct=>[ct.rt,ct.cs,ct.gh])])fa(U.material,M.road),fa(N.material,M.cas),fa(tt.material,M.ahead);b.CAB.forEach(U=>{fa(U.line.material,M.cab),U.sts.material.color.set(M.cabM),U.cabins.forEach(N=>N.children.forEach((tt,ct)=>{ct!==1&&tt.material.color.set(M.cabM)}))}),b.AKT.forEach(U=>U.dots.mat.uniforms.uColor.value.set(M.akt))}Ml=M.ahead[2],Sl=M.cas[2],_=!0}function Rm(g,M=Cd){for(let b of M){let U=b.uniforms&&b.uniforms.uOp,N=U?U.value:b.opacity,tt=b.userData,ct=tt.fw!==void 0&&N===tt.fw?tt.fb:N,xt=ct*g;tt.fb=ct,tt.fw=xt,U?U.value=xt:b.opacity=xt}}let hi={ro:null,t0:0,base:null},Ld=g=>g.uniforms&&g.uniforms.uOp?g.uniforms.uOp.value:g.opacity,Dd=(g,M)=>{g.uniforms&&g.uniforms.uOp?g.uniforms.uOp.value=M:g.opacity=M};function Cm(g,M){hi.ro&&bl(!0),hi.ro=g,hi.t0=M,hi.base=g.RMATS.map(b=>{let U=b.userData;return U.fw!==void 0&&Ld(b)===U.fw?U.fb:Ld(b)})}function bl(g){let M=hi.ro;M&&(M.RMATS.forEach((b,U)=>{Dd(b,hi.base[U]),b.userData.fw=void 0}),g&&fl(M),hi.ro=null)}function Pm(g){if(!hi.ro)return!1;let M=de((g-hi.t0)/380);return hi.ro.RMATS.forEach((b,U)=>Dd(b,hi.base[U]*(1-M))),M>=1&&bl(!0),!0}let Ud=g=>ed(je.d3,je["d"+m.n],ae(.15,.85,g)),_r=null,Nd=!1,Od=-1,_o=null,El=0,pa=!1;function Im(g){ca.color.copy(g.sky),ca.groundColor.copy(g.gnd),ca.intensity=g.hi,ii.color.copy(g.sc),ii.intensity=g.si,Ke.fog.color.copy(g.fog);for(let M of cl){let b=M.userData.u;b.uSnow.value.copy(g.pal[0]),b.uForest.value.copy(g.pal[1]),b.uRock.value.copy(g.pal[2]),b.uValley.value.copy(g.pal[3]),b.uOutside.value.copy(g.out),b.uDimK.value=g.dk,b.uFk.value=g.fk,b.uLine.value.copy(g.line)}for(let M of Zs)M.route.material.color.copy(g.route),M.ghost.material.color.copy(g.route),M.casing.material.color.copy(g.cas),M.casing.material.opacity=g.casA,M.SPUR.forEach(b=>{b.rt.material.color.copy(g.route),b.gh.material.color.copy(g.route),b.cs.material.color.copy(g.cas),b.cs.material.opacity=g.casA}),M.CAB.forEach(b=>b.line.material.color.copy(g.route));Am(g),ht.style.background=`linear-gradient(#${g.bg[0].getHexString()},#${g.bg[1].getHexString()} 48%,#${g.bg[2].getHexString()})`}Zs.forEach(g=>{let M=g.ce.zastavky;g.MK=g.STOPS.map((b,U)=>{let N=Ve("div",{class:Rt("mk")+" next","data-ccs-misto":b},M[U].cislo),tt=Ve("div",{class:Rt("ml")},Ve("b",{},M[U].nazev),M[U].co?Ve("i",{},M[U].co):null),ct=g.goalWorld[U]?Ve("div",{class:Rt("mg"),title:v,html:Go("pin",15,p,2.2)}):null;ct&&(ct.style.opacity=0,ke(ct));let xt=Ve("div",{class:Rt("mll")});return N.style.opacity=tt.style.opacity=xt.style.opacity=0,ke(xt,N,tt),{a:N,b:tt,g:ct,l:xt}}),g.BEDS=g.NOCLEH.map(b=>{let U=Ve("div",{class:Rt("bed")+(g.SC.hvezda?" base":""),html:`<span>${Go("bed",g.SC.hvezda?20:15,p,2)}</span>`},Ve("em",{},Ve("i",{},S),b.nazev?Ve("b",{},b.nazev):null)),N=Ve("div",{class:Rt("bdp")});return U.style.opacity=N.style.opacity=0,ke(N,U),{el:U,pin:N}}),fl(g)});let Fd=I.mesta.map((g,M)=>{let b=Ve("div",{class:Rt("ct")+(g.smer?" big":""),html:"<i></i>"},Pe(M));return b.style.opacity=0,ke(b),{m:g,el:b,vo:Kn(...g.ov,.2),vt:g.tile?pn(...g.tile,.02):null}}),wl=I.mesta.map((g,M)=>[g,M]).filter(([g])=>g.smer).map(([g,M])=>{let b=Ve("div",{class:Rt("dir"),html:Go("arr",15,p,2.4)},Pe(M));return b.style.opacity=0,ke(b),{el:b,svg:b.querySelector("svg"),v:Kn(...g.ov,0),w:0,h:0}}),yr=Ed.find(g=>g.stitek),_i=yr?{el:Ve("div",{class:Rt("shd")},yr.stitek),v:yr.W.reduce((g,M)=>{let b=Ti-M.z*1e3;return Math.abs(b-yr.src.stitek_y)<Math.abs(g[1]-yr.src.stitek_y)?[M,b]:g},[yr.W[0],0])[0]}:null;_i&&(_i.el.style.opacity=0,ke(_i.el));let _s=f.regiony.map(g=>{let M=i.querySelector(`.ccs-reg[data-region="${g.id}"] .ccs-reg-nm`),b=Ve("div",{class:Rt("rp"),"data-ccs-region":g.id},Ve("span",{class:"ccs-n"},n(M&&M.querySelector(".ccs-n"))),Ve("span",{class:"ccs-rp-nm"},kp(M))),U=Ve("div",{class:Rt("ct")+" big",html:"<i></i>"}),N=Ve("div",{class:Rt("mll")});return b.style.opacity=U.style.opacity=N.style.opacity=0,ke(U,N,b),{id:g.id,el:b,dot:U,l:N,v:Kn(...g.px,.6),rad:g.r||50}}),ma=()=>Ze.aspect<.8?44:32;function ki(g){let M=g.h*Oi,b=g.p*Oi,U=new V(Math.sin(M)*Math.cos(b),-Math.sin(b),-Math.cos(M)*Math.cos(b));Ze.fov=2*Math.atan(2*Math.tan(ma()*Oi/2))/Oi,Ze.position.copy(g.t).addScaledVector(U,-g.d),Ze.lookAt(g.t),Ze.updateMatrixWorld(),Ze.near=Math.max(.02,g.d*.004),Ze.far=g.d*7+50,Ze.setViewOffset(D*2,Xt*2,D-g.ax*D,Xt-g.ay*Xt,D,Xt),Ze.updateProjectionMatrix()}let Bd=()=>Se(D),kd=Bd,ga=(g=Bd())=>J?[bt,ne,D-bt,Xt-bt]:[bt+g+36,ne,D-bt+4,Xt-28];function zi(g,M,b,U,N){let tt=new V;N?tt.copy(N):(g.forEach(jt=>tt.add(jt)),tt.multiplyScalar(1/g.length));let ct=(U[0]+U[2])/2/D,xt=(U[1]+U[3])/2/Xt,mt=.3,Ct=3e3;for(let jt=0;jt<26;jt++){let Ft=Math.sqrt(mt*Ct);ki({t:tt,h:M,p:b,d:Ft,ax:ct,ay:xt});let Ut=!0;for(let ee of g){K.copy(ee).project(Ze);let Ee=(K.x+1)/2*D,Xe=(1-K.y)/2*Xt;if(K.z>1||Ee<U[0]||Ee>U[2]||Xe<U[1]||Xe>U[3]){Ut=!1;break}}Ut?Ct=Ft:mt=Ft}return{t:tt,h:M,p:b,d:Ct,ax:ct,ay:xt}}let Lm=I.hranice.map(([g,M])=>pn(g,M)),Dm=I.mesta.filter((g,M)=>(I.ramec||[]).includes(M)).map(g=>Kn(...g.ov)),Mr=f.regiony.map(g=>Kn(...g.px)).concat(I.mesta.filter(g=>g.kde==="ov").map(g=>Kn(...g.ov))),Sr=(g,M)=>g.CAB.filter(b=>b.si===M).flatMap(b=>[b.path[0],b.path.at(-1)]).concat(g.AKT.filter(b=>b.si===M).flatMap(b=>[b.path[0],b.path.at(-1)])),br=(g,M)=>g.SPUR.filter(b=>b.si===M).flatMap(b=>b.W.filter((U,N)=>N%6===0)),Um=g=>g.RW.filter((M,b)=>b%8===0).concat(g.bedWorld,g.stopWorld,g.STOPS.flatMap((M,b)=>Sr(g,b).concat(br(g,b)))),mn=[],Vi=[],ys=null,Tl=!1;function Nm(){let g=a.getBoundingClientRect(),M=Me.getBoundingClientRect();return[g.left-M.left,ne,g.right-M.left,ne+a.offsetHeight]}function Al(g,M){ki(g);let b=0,U=-1e9;for(let N of _s){K.copy(N.v).project(Ze);let tt=(K.x+1)/2*D,ct=(1-K.y)/2*Xt;if(K.z>1||tt<bt+16||tt+170>D-bt||ct<ne+30)return null;tt+170>M[0]-16&&(b=Math.max(b,M[3]+44-ct)),U=Math.max(U,ct)}return b>Xt-72-U?null:{...g,ay:g.ay+b/Xt}}function Om(){if(J){let mt=_s.map(Ee=>Ee.v),Ct=Math.max(...mt.map(Ee=>Ee.x)),jt=mt.concat(Mr.filter(Ee=>Ee.x<=Ct+30)),Ft=new V;jt.forEach(Ee=>Ft.add(Ee)),Ft.multiplyScalar(1/jt.length),Ft.y=1;let Ut=D*.15,ee=Xt*.16;return{v:zi(jt,0,64,[bt+Ut,ne+ee,D-bt-Ut,Xt-bt-ee],Ft),box:null,kryt:!1}}let g=Nm(),M=Kn(x.w/2,x.h/2);if(M.y=1,Ze.aspect>=.8){let mt=Kn(0,0),Ct=Kn(x.w-1,0),jt=$e=>(K.copy($e).project(Ze),(K.x+1)/2*D),Ft=matchMedia("(min-width: 1921px) and (min-aspect-ratio: 181/100)").matches?Math.max(96,bt-40)*.5:0,Ut={t:M,h:0,p:64,d:1,ax:Ft?.5:.475,ay:.5},ee=.3,Ee=3e3;for(let $e=0;$e<26;$e++)Ut.d=Math.sqrt(ee*Ee),ki(Ut),jt(mt)<=Ft&&jt(Ct)>=D-Math.max(Ft,D*.025)?ee=Ut.d:Ee=Ut.d;Ut.d=ee;let Xe=Al(Ut,g);if(Xe)return{v:Xe,box:g,kryt:!0}}let b=D*.03,U=Xt*.08,N=new V;Mr.forEach(mt=>N.add(mt)),N.multiplyScalar(1/Mr.length),N.y=1;{let mt=Al(zi(Mr,0,64,[bt+b,ne+U,D-bt-b,Xt-28-U],N),g);if(mt)return{v:mt,box:g,kryt:!1}}{let mt=_s.map(ee=>ee.v),Ct=Math.max(...mt.map(ee=>ee.x)),jt=mt.concat(Mr.filter(ee=>ee.x<=Ct+30)),Ft=new V;jt.forEach(ee=>Ft.add(ee)),Ft.multiplyScalar(1/jt.length),Ft.y=1;let Ut=Al(zi(jt,0,64,[bt+b,ne+Xt*.14,g[0]-36-160,Xt-28-Xt*.1],Ft),g);if(Ut)return{v:Ut,box:g,kryt:!1}}let tt=[bt,ne,g[0]-36,Xt-28],ct=(tt[2]-tt[0])*.06,xt=(tt[3]-tt[1])*.1;return{v:zi(Mr,0,64,[tt[0]+ct,tt[1]+xt,tt[2]-ct,tt[3]-xt],N),box:g,kryt:!1}}function Fm(){let g=ga();{let M=Om();mn[0]=M.v,ys=M.box,Tl=M.kryt,xs.userData.u.uEdge.value.set(Tl?.05:.16,Tl?.1:.16)}{let M=ga(kd()),b=Lm.concat(Dm),U=[M[0],ne-4,M[2],M[3]],N=zi(b,0,52,U);for(let tt=0;tt<5;tt++){ki(N);let ct=1e9,xt=-1e9,mt=1e9,Ct=-1e9;for(let ee of b){K.copy(ee).project(Ze);let Ee=(K.x+1)/2*D,Xe=(1-K.y)/2*Xt;ct=Math.min(ct,Ee),xt=Math.max(xt,Ee),mt=Math.min(mt,Xe),Ct=Math.max(Ct,Xe)}let jt=2*N.d*Math.tan(ma()*Oi/2)/Xt,Ft=(ct+xt-(U[0]+U[2]))/2,Ut=(mt+Ct-(U[1]+U[3]))/2;N=zi(b,0,52,U,N.t.clone().add(new V(Ft*jt*.8,0,Ut*jt*.8/Math.sin(52*Oi))))}mn[1]=N}for(let M of Zs){let b=M.KV=[mn[0],mn[1]],U=M.SEG=[];{let N=(g[2]-g[0])*.08,tt=(g[3]-g[1])*.1;b[2]=zi(Um(M),M.SC.smer??193,50,[g[0]+N,g[1]+tt,g[2]-N*1.4,g[3]-tt]),M.SC.oddalit&&(b[2].d*=M.SC.oddalit)}if(M.STOPS.forEach((N,tt)=>{let[ct,xt,mt]=M.VIEW[N]||_m;b[3+tt]={t:M.stopTarget[tt].clone(),h:ct,p:xt,d:mt*(M.CARA?1:1.15),ax:(g[0]+g[2])/2/D,ay:(g[1]+g[3])/2/Xt}}),M.CARA)for(let N=3;N<M.N;N++){let tt=M.stopIdx[N-3],ct=M.stopIdx[N-2],xt=b[N],mt=b[N+1],Ct=M.RW.slice(tt,ct+1).filter((Ft,Ut)=>Ut%4===0).concat([xt.t,mt.t],Sr(M,N-3),Sr(M,N-2),br(M,N-3),br(M,N-2)),jt=zi(Ct,pr(xt.h,mt.h,.5),(xt.p+mt.p)/2+3,g);jt.d=Math.min(Math.max(jt.d*1.05,xt.d,mt.d),Math.max(xt.d,mt.d)*1.35),U[N]=jt}else for(let N=3;N<M.N;N++){let tt=b[N],ct=b[N+1],xt=[tt.t,ct.t,...M.bedWorld,...br(M,N-3),...br(M,N-2),...Sr(M,N-3),...Sr(M,N-2)],mt=zi(xt,pr(tt.h,ct.h,.5),(tt.p+ct.p)/2+3,g);mt.d=Math.min(Math.max(mt.d*1.12,tt.d,ct.d),Math.max(tt.d,ct.d)*2.2),U[N]=mt}{let N=b[2],tt=b[3],ct=(M.CARA?M.RW.slice(0,M.stopIdx[0]+1).filter((mt,Ct)=>Ct%4===0):M.bedWorld.slice()).concat([tt.t],br(M,0),Sr(M,0)),xt=zi(ct,pr(N.h,tt.h,.6),Mn(N.p,tt.p,.6),g);xt.d=de(xt.d*1.15,Math.min(N.d,tt.d),Math.max(N.d,tt.d)),xt.pres=!0,U[2]=xt}}mn=Ki.KV,Vi=Ki.SEG}function zd(g,M){let b=_s.find(mt=>mt.id===g),U=_s.find(mt=>mt.id===M);if(!b||!U)return null;let N=b.v.distanceTo(U.v),tt=2*Math.atan(Math.tan(ma()*Oi/2)*Ze.aspect),ct=ma()*Oi,xt=b.v.clone().lerp(U.v,.5);return xt.y=1,{t:xt,h:0,p:64,d:Math.min(mn[0].d,Math.max(70,(N/2+26)/Math.tan(tt/2)*1.25,(N/2+26)/Math.tan(ct/2)*1.1)),ax:.5,ay:mn[0].ay}}let $s=null;function Bm(g){let M=$s||mn[0],b=mn[1],U=ae(0,.45,g),N=ae(.3,1,g);return{t:M.t.clone().lerp(b.t,U),h:pr(M.h,b.h,N),p:Mn(M.p,b.p,N),d:M.d*Math.pow(b.d/M.d,N),ax:Mn(M.ax,b.ax,U),ay:Mn(M.ay,b.ay,U)}}let Ms=(g,M,b,U)=>{let N=2*M-(g+b)/2;return(1-U)*(1-U)*g+2*U*(1-U)*N+U*U*b},xa=(g,M)=>((M-g)%360+540)%360-180;function km(g,M,b,U){let N=g.h+xa(g.h,M.h),tt=N+xa(M.h,b.h);return{t:new V(Ms(g.t.x,M.t.x,b.t.x,U),Ms(g.t.y,M.t.y,b.t.y,U),Ms(g.t.z,M.t.z,b.t.z,U)),h:Ms(g.h,N,tt,U),p:Ms(g.p,M.p,b.p,U),d:Math.exp(Ms(Math.log(g.d),Math.log(M.d),Math.log(b.d),U)),ax:Ms(g.ax,M.ax,b.ax,U),ay:Ms(g.ay,M.ay,b.ay,U)}}function Vd(g){if(g<=1)return Bm(g);let M=Math.min(Math.floor(g),vs-1),b=g-M,U=mn[M],N=mn[M+1];if(Vi[M]&&Vi[M].pres)return km(U,Vi[M],N,b);let tt={t:U.t.clone().lerp(N.t,b),h:pr(U.h,N.h,b),p:Mn(U.p,N.p,b),d:U.d*Math.pow(N.d/U.d,b),ax:Mn(U.ax,N.ax,b),ay:Mn(U.ay,N.ay,b)},ct=Math.sin(Math.PI*b);if(Vi[M]){let xt=Vi[M],mt=U.t.clone().lerp(N.t,.5),Ct=N.t.clone().sub(U.t).setY(0),jt=Ct.lengthSq()||1,Ft=xt.t.clone().sub(mt);Ft.addScaledVector(Ct,-Ft.clone().setY(0).dot(Ct)/jt),tt.t.addScaledVector(Ft,ct),tt.d*=Math.pow(Math.max(1,xt.d/Math.max(U.d,N.d)),ct),tt.p+=3*ct}else tt.d*=1+.12*ct;return tt}let Cn={on:!1,t0:0,dur:1.35,v:null},kn=null,Hd=(g,M)=>de((g.t.distanceTo(M.t)/Math.max(g.d,M.d)-.3)*.3,0,.32);function Rl(g,M,b,U=Hd(g,M),N=null){let tt=Math.log(M.d/g.d),ct=1+de(Math.abs(tt)/1.4),xt=tt<0?1-Math.pow(1-b,ct):Math.pow(b,ct),mt={t:g.t.clone().lerp(M.t,xt),h:pr(g.h,M.h,b),p:Mn(g.p,M.p,b),d:g.d*Math.pow(M.d/g.d,b)*(1+U*Math.sin(Math.PI*b)),ax:Mn(g.ax,M.ax,b),ay:Mn(g.ay,M.ay,b)};return N&&mt.t.addScaledVector(N,Math.sin(Math.PI*b)),mt}let Cl=(g,M=1.35)=>{g&&Object.assign(Cn,{on:!0,t0:Zi,dur:M,v:{...g,t:g.t.clone()}})},Gd=Zs.flatMap(g=>[{ro:g,T:2},...g.STOPS.map((M,b)=>({ro:g,T:3+b}))]),Wd=g=>g<2?{T:Math.max(0,g)}:Gd[Math.min(g,Gd.length+1)-2],ye={u:0,from:0,to:0,t0:0,dur:1,tw:!1},Zi=0,Zn={on:!1,t0:0,n:0,p:0,d:0};function zm(g,M){Math.abs(g-ye.to)<1e-4||(Math.abs(g-ye.u)>.12||ye.tw?(ye.from=ye.u,ye.to=g,ye.t0=M,ye.dur=($s&&g>ye.u?1.5:g>ye.u?1.1+1.5*Math.abs(g-ye.u):.9+1.1*Math.abs(g-ye.u))*1,ye.tw=!0):ye.to=g)}function Vm(g,M){if(ye.tw){let b=de((g-ye.t0)/(ye.dur*1e3));ye.u=Mn(ye.from,ye.to,Bs(b)),b>=1&&(ye.tw=!1)}else ye.u+=(ye.to-ye.u)*(1-Math.exp(-M*6))}let Er={t0:0},Pl={on:!1},bn={k:0,tg:0,k0:0,t0:0},va=1;function Hm(g,M){if(!g||g===Ki)return;let b=Ki;b.MK.forEach(U=>{U.a.style.opacity=U.b.style.opacity=U.l.style.opacity=0,U.b._on=!1,U.g&&(U.g.style.opacity=0)}),b.BEDS.forEach(U=>{U.el.style.opacity=U.pin.style.opacity=0,U.el._on=!1}),hi.ro===g&&bl(!1),Cm(b,M),yl(g),Er.t0=M,va=0,_=!0}let tn={on:!1,t0:0,D:1,v0:null,w0:null,T0:1,T1:1,A:0,bok:null},yi=0,$n=0,Xd=null,qd=1/60,Yd=g=>ae(0,1,g),Gm=g=>g*(1-g)*(1-g);function Wm(g,M){let b=g.t.distanceTo(M.t)/Math.min(g.d,M.d),U=Math.abs(Math.log(M.d/g.d)),N=Math.abs(xa(g.h,M.h))/90;return de(.7+.22*b+.3*U+.3*N,.75,1.6)}function Xm(g,M,b,U){let N=Math.min(g,M);return Math.abs(M-g)===1&&Number.isInteger(N)&&Vi[N]?de(Vi[N].d/Math.sqrt(b.d*U.d)-1,0,.45):Hd(b,U)}function qm(g,M,b,U){let N=Math.min(g,M),tt=Math.abs(M-g)===1&&Number.isInteger(N)&&Vi[N];if(!tt)return null;let ct=U.t.clone().sub(b.t).setY(0),xt=ct.lengthSq(),mt=tt.t.clone().sub(b.t.clone().lerp(U.t,.5)).setY(0);return xt>1e-9&&mt.addScaledVector(ct,-mt.dot(ct)/xt),mt.lengthSq()>1e-6?mt.multiplyScalar(.8):null}function Ym(g,M,b){return!g||!M||!(b>0)?null:{t:M.t.clone().sub(g.t).multiplyScalar(1/b),h:xa(g.h,M.h)/b,p:(M.p-g.p)/b,ld:Math.log(M.d/g.d)/b,ax:(M.ax-g.ax)/b,ay:(M.ay-g.ay)/b}}function Il(g,M,b=yi){let U=kn||mn[M],N=mn[M],tt=tn.on||Cn.on;Object.assign(tn,{on:!0,t0:g,v0:{...U,t:U.t.clone()},w0:tt?Ym(Xd,kn,qd):null,T0:b,T1:M,A:Xm(b,M,U,N),bok:qm(b,M,U,N)}),tn.D=Wm(U,N)*1,bn.tg||(Cn.on=!1),_=!0}function Km(g){let M=de((g-tn.t0)/(tn.D*1e3)),b=Rl(tn.v0,mn[tn.T1],Yd(M),tn.A,tn.bok),U=tn.w0;if(U){let N=Gm(M)*tn.D;b.t.addScaledVector(U.t,N),b.h+=U.h*N,b.p+=U.p*N,b.d*=Math.exp(U.ld*N),b.ax+=U.ax*N,b.ay+=U.ay*N}return b}function Kd(g,M){if((M!==tn.T1||!tn.on&&Math.abs(yi-M)>1e-6)&&Il(g,M),!tn.on){yi=M;return}let b=de((g-tn.t0)/(tn.D*1e3));yi=Mn(tn.T0,tn.T1,Yd(b)),b>=1&&(tn.on=!1,yi=tn.T1)}let Zd=g=>{yi=g,tn.on=!1,tn.T1=g},yo={t:new V(1e9,0,0),b:0},Mi={n:0,acc:0,fps:0},$i={n:0,acc:0,rate:60},_a=0;function Ll(g,M,b=0,U=0){K.copy(M).project(Ze);let N=K.z<1&&K.z>-1,tt=(K.x+1)/2*D+b,ct=(1-K.y)/2*Xt+U;return g.style.transform=`translate3d(${tt.toFixed(1)}px,${ct.toFixed(1)}px,0)`,N&&tt>-80&&tt<D+80&&ct>-40&&ct<Xt+40}let wr=new V,ya=new V,Dl=new V,Zm=new V(0,1,0),Ul=new V;function $m(g,M){if($i.acc+=M,$i.n++,$i.acc>1&&($i.rate=$i.n/$i.acc,$i.n=0,$i.acc=0),Zi+=zt(),Zn.on){let B=Zn.p?g-Zn.p:1e9;Zn.p=g,Zn.n=_a>0&&(B<45||Zn.d&&B<Zn.d*1.25)?Zn.n+1:0,Zn.d=B,Zn.n>=3&&!Dt.classList.contains("ccs-on")&&g-Hs>220||g-Zn.t0>1200?Zn.on=!1:(Cn.on&&(Cn.t0=Zi),El=g),_=!0}let b=m.idx>0||hn>=1?1:0,U=Math.max(1,hn),N=Er.t0?de((g-Er.t0)/450):1;Er.t0&&N>=1&&(Er.t0=0),(N<1||hi.ro)&&(_=!0);let tt=0;if(Z.on){let B=Z.ceka?0:Z.dur>0?de(Z.el/(Z.dur*1e3)):1;Z.k=tt=Bs(B),B>=1&&!Z.snap&&(Z.snap=1),_=!0}else if(Z.zpet){let B=de((g-Z.zpet)/600);tt=Z.k0*(1-Bs(B)),B>=1&&(Z.zpet=0),_=!0}let ct=ae(.35,.9,tt);if(Pl.on){let B=Ma?ye.u:Cn.on?de((Zi-Cn.t0)/(Cn.dur*1e3)):1,yt=1-ae(.02,.3,B);yt<=0&&(Pl.on=!1),ct=Math.max(ct,yt),_=!0}{let B=Ie&&ye.u>.999&&!Z.on?1:0;if(B!==bn.tg&&(bn.tg=B,bn.k0=bn.k,bn.t0=g,Cl(kn,B?1.6:1.2),_=!0),bn.k!==B){let yt=(B?1200:450)*Math.abs(B-bn.k0);bn.k=yt<=0?B:Mn(bn.k0,B,de((g-bn.t0)/yt)),_=!0}}let xt=ae(0,.55,bn.k),mt=ae(.6,1,bn.k),Ct=Bs(N)*(1-tt)*(1-xt)*(1-ct),jt=b<1&&ye.u>.999&&(yi>1.002||tn.on&&tn.T1>1);!jt&&!Zn.on&&zm(b,Zi);let Ft=ye.u;Vm(Zi,M),$s&&ye.u>.985&&($s=null);let Ut=$n,ee;{let B=Wd(U);B.ro&&B.ro!==Ki&&ye.u>.999&&(Hm(B.ro,g),yi=$n=B.T,Il(g,B.T,B.T)),ee=B.ro&&B.ro!==Ki?tn.T1:de(B.T,1,vs),gi&&(gi=!1,ye.u>.999&&!jt&&(!B.ro||B.ro===Ki)&&Math.abs(ee-yi)>1.05&&(yi=$n=ee,Il(g,ee,ee),Er.t0=g,va=0,_=!0))}jt?(Kd(g,1),$n=Math.max(1,yi)):ye.u<.999?(Zd(1),$n=ye.u):(Kd(g,ee),$n=Math.max(1,yi)),pa&&ye.u>=.999&&(pa=!1);let Ee=pa?1:de($n),Xe=Math.abs(Ee-Od)>1e-4||!!_o,$e=Ut!==$n||Ft!==ye.u,zn=vl.some(B=>B.p>=1&&Math.abs($n-B.T)<.9)||_l.some(B=>B.p>=1&&Math.abs($n-B.T)<.9);if(!($e||Xe||zn||_)){Mi.n=0,Mi.acc=0;return}if(_=!1,Xe||!Nd){let B=Ud(Ee);if(_o){let yt=Bs(de((g-El)/1200));_r=ed(_o,B,yt),yt>=1&&(_o=null)}else _r=B;Im(_r),Nd=!0,Od=Ee}Pm(g);let Re=bn.tg?mn[1]:tn.on?Km(g):Vd(de($n,0,vs));if(tn.on&&(_=!0),Cn.on){let B=de((Zi-Cn.t0)/(Cn.dur*1e3));B>=1?Cn.on=!1:(Re=Rl(Cn.v,Re,Bs(B)),_=!0)}Z.on&&(Re=Rl(Z.v0,Z.v1,tt)),Xd=kn,qd=M,kn=Re,ki(Re);let Ri=ae(60,220,Re.d);cl.forEach(B=>{B.userData.u.uTerm.value=Ri}),Pt.style.opacity=(Ri*.9).toFixed(3);let Le=Math.pow(2,Math.ceil(Math.log2(Re.d*1.7)*4)/4);if(yo.t.distanceTo(Re.t)>Le*.002||Le!==yo.b||Xe){let B=_r.az*Oi,yt=_r.el*Oi,Et=Math.max(Le*3,60),Gt=2*Le/ii.shadow.mapSize.x;wr.set(Math.sin(B)*Math.cos(yt),Math.sin(yt),-Math.cos(B)*Math.cos(yt)).normalize(),ya.crossVectors(Zm,wr).normalize(),Dl.crossVectors(wr,ya),Ul.copy(ya).multiplyScalar(Math.round(Re.t.dot(ya)/Gt)*Gt).addScaledVector(Dl,Math.round(Re.t.dot(Dl)/Gt)*Gt).addScaledVector(wr,Re.t.dot(wr)),ii.target.position.copy(Ul),ii.position.copy(Ul).addScaledVector(wr,Et),Object.assign(ii.shadow.camera,{left:-Le,right:Le,top:Le,bottom:-Le,near:1,far:Et*2.5}),ii.shadow.camera.updateProjectionMatrix(),ii.shadow.normalBias=Le*.0015,k.shadowMap.needsUpdate=!0,yo.t.copy(Re.t),yo.b=Le}{let B=ae(60,300,Re.d);Ke.fog.near=Re.d*(1.05+.7*B),Ke.fog.far=Re.d*(2.6+2*B)}let qe=$n;{let B=ye.tw?de((Zi-ye.t0)/(ye.dur*1e3)):1,yt=(ye.to>=1?Math.max(ae(.8,1,qe),ye.tw?ae(0,.16,B):1):ae(.8,1,qe))*(1-tt)*(1-ct),Et=yt*(1-.45*ae(1.4,2.2,qe)*Ct),Gt=Math.max(ct,1-Math.max(ae(.2,.55,qe),yt));Ai.userData.u.uGone.value=Gt,ll.visible=Gt<1,xs.userData.u.uHole.value.copy(Gt>0?pm:Sd),Ai.userData.u.uRegLn.value=Math.max(1-ae(1.25,1.85,qe),xt,tt),Ai.userData.u.uFill.value=xs.userData.u.uFill.value=1-yt,Ai.userData.u.uFocus.value=Math.max(1-ae(40,150,Re.d),yt),Ai.userData.u.uLit.value=Et,xs.userData.u.uOvDim.value=yt*.85,Ai.userData.u.uKd.value=xs.userData.u.uKd.value=ae(.1,1,bn.k)*(1-tt)*(1-ct);let re=Math.max(ae(.85,1,qe)*(1-ae(1.02,1.28,qe)),mt)*(1-tt)*(1-ct);for(let ge of Ed)ge.ln.material.opacity=.85*re,ge.cs.material.opacity=.45*re,ge.ln.visible=ge.cs.visible=re>.01;if(_i){let ge=Ll(_i.el,_i.v);_i.el.style.opacity=ge?re.toFixed(3):0}}hl.visible=Re.d>24;let si=Math.min(Math.floor(qe),vs-1),ui=qe-si,Hi=qe>=vs?ml.length-1:si>=2?Mn(si===2?0:xl[si-3],xl[si-2],Yo(ui,vo[si-2].f0,vo[si-2].j)):0,Ji=Math.max(0,Math.floor(Hi)),ri=qe<3?ae(1.55,2,qe)*(1-ae(2.05,2.3,qe)):0,st=ri>.004,It=st?ri:1;ua.geometry.instanceCount=da.geometry.instanceCount=st?ml.length-1:Ji,ua.visible=da.visible=ha&&(st||Ji>0),ua.material.opacity=It,da.material.opacity=Sl*It,gl.material.opacity=Ml*ae(1.4,2,qe)*(1-ri),gl.visible=ha&&qe>1.4;for(let B of Rd){let yt=vo[B.si],Et=Yo(qe-B.T+1,yt.r0,yt.E)*(B.ray?1-Yo(qe-B.T,.02,.45):1),Gt=st?B.W.length-1:Math.round((B.W.length-1)*Et);B.rt.geometry.instanceCount=B.cs.geometry.instanceCount=Gt,B.rt.visible=B.cs.visible=Gt>0,B.rt.material.opacity=It,B.cs.material.opacity=Sl*It,B.gh.material.opacity=Ml*ae(1.4,2,qe)*(1-ri),B.gh.visible=qe>1.4}let Q=B=>(B.p=Math.max(Yo(qe-B.T+1,vo[B.si].E,.985),pl.hvezda&&B.dots?ae(1.5,2,qe):0)*(ha?1:1-Yo(qe-B.T,.02,.45)),B.line.geometry.instanceCount=Math.round((B.path.length-1)*B.p),B.line.visible=B.p>0,B.dots&&B.dots.reveal(B.p),B.p>=1&&Math.abs(qe-B.T)<.9);for(let B of vl){let yt=Q(B);B.sts.visible=B.p>0,B.cabins.forEach((Et,Gt)=>{Et.visible=yt,yt&&Et.position.copy(Zc(B,(g/1e3/(B.len/.12)+Gt*.5)%1))})}let vt=(J?22:28)*2/(Xt*Ze.projectionMatrix.elements[5]);for(let B of _l){let yt=Q(B);B.sprites.forEach((Et,Gt)=>{if(Et.visible=yt,!yt)return;let re=(g/1e3/B.period+Gt/B.sprites.length)%1;Et.position.copy(Zc(B,re)),Et.scale.set(vt,vt,1),Et.material.opacity=ae(0,.06,re)*(1-ae(.94,1,re))})}(Ct<1||va<1)&&(Rm(Ct),va=Ct),sg(Re,qe,Ct,mt);{let B=k.getPixelRatio();dl.forEach(yt=>{yt.uniforms.uDpr.value=B})}if(k.render(Ke,Ze),_a++,Mi.n++,Mi.acc+=M,Mi.acc>1&&(Mi.fps=Math.round(Mi.n/Mi.acc),Mi.n=0,Mi.acc=0,Mi.fps<42&&Mi.fps<$i.rate*.8&&Yt>.8&&!ye.tw&&!Cn.on&&!tn.on&&!Z.on)){Yt=Math.max(.8,Yt-.15),k.setPixelRatio(Yt),k.setSize(D,Xt,!1);{let B=k.getPixelRatio();dl.forEach(yt=>{yt.uniforms.uDpr.value=B})}k.render(Ke,Ze),_=!0}}let Js=g=>{let M=g.className+document.fonts.status;return g._k!==M&&(g._k=M,g._w=g.offsetWidth,g._h=g.offsetHeight),[g._w,g._h]},$d=(g,M)=>{g.className!==M&&(g.className=M)},Tr=(g,M,b)=>{g.style.transform=`translate3d(${M.toFixed(1)}px,${b.toFixed(1)}px,0)`},Mo=g=>[M=>[g+8+M/2,0],M=>[-(g+8+M/2),0],(M,b)=>[0,-(g+6+b/2)],(M,b)=>[0,g+6+b/2],(M,b)=>[g*.7+6+M/2,-(g*.7+4+b/2)],(M,b)=>[g*.7+6+M/2,g*.7+4+b/2],(M,b)=>[-(g*.7+6+M/2),-(g*.7+4+b/2)],(M,b)=>[-(g*.7+6+M/2),g*.7+4+b/2],(M,b)=>[M/2-12,-(g+6+b/2)],(M,b)=>[M/2-12,g+6+b/2],(M,b)=>[12-M/2,-(g+6+b/2)],(M,b)=>[12-M/2,g+6+b/2]],Jd=12,Jm={innsbruck:[6,10,1],achensee:[8,4,2],"alpbachtal-a-wildschonau":[0,4,5],gastein:[3,9,5],nassfeld:[0,5,9]},Nl={},jm=300;function Qm(g){if(Nl[g])return Nl[g];let M=Jm[g]||[],b=[],U=(N,tt)=>{let ct=Mo(7+[0,22,50,84][N])[tt],xt=(mt,Ct)=>ct(mt,Ct);xt.ring=N,b.push(xt)};for(let N=0;N<4;N++)for(let tt of M)U(N,tt);for(let N=0;N<4;N++)for(let tt=0;tt<Jd;tt++)M.includes(tt)||U(N,tt);return Nl[g]=b}let tg=g=>Mo(g).concat(Mo(g+22),Mo(g+50),Mo(g+84)),jd=g=>[(M,b)=>[0,-(g+9+b/2)],(M,b)=>[0,g+9+b/2],M=>[g+9+M/2,0],M=>[-(g+9+M/2),0]],eg=g=>jd(g).concat(jd(g+20)),ng=["tb","tt","tl","tr"];function ig(){if(!a||J)return 1;let g=a.getBoundingClientRect().top-Me.getBoundingClientRect().top;return 1-ae(Xt*.04,Xt*.22,ne-g)}function sg(g,M,b,U){let N=ae(1.3,1.9,M)*(1-ae(90,140,g.d))*b,tt=M<3?ae(1.55,2,M)*(1-ae(2.25,2.85,M)):0,ct=tt>.5,xt=!!pl.hvezda,mt=ae(1.5,2,M)*(1-ae(90,140,g.d))*b,Ct=J?[4,4,D-4,Xt-4]:[ga()[0]-24,12,D-12,Xt-12],jt=st=>(K.copy(st).project(Ze),K.z<1&&K.z>-1?[(K.x+1)/2*D,(1-K.y)/2*Xt]:null),Ft=(st,It=0)=>st&&st[0]>Ct[0]-It&&st[0]<Ct[2]+It&&st[1]>Ct[1]-It&&st[1]<Ct[3]+It,Ut=St?[St]:[],ee=6,Ee=(st,It=ee)=>Ut.some(Q=>st[0]<Q[2]+It&&st[2]>Q[0]-It&&st[1]<Q[3]+It&&st[3]>Q[1]-It),Xe=st=>Ut.reduce((It,Q)=>It+Math.max(0,Math.min(st[2],Q[2]+ee)-Math.max(st[0],Q[0]-ee))*Math.max(0,Math.min(st[3],Q[3]+ee)-Math.max(st[1],Q[1]-ee)),0),$e=(st,It,Q,vt,B)=>{let[yt,Et]=Js(st),Gt=st._c!=null&&st._c<vt.length?[st._c,...vt.keys()]:[...vt.keys()],re=Ye=>{let[le,ln]=vt[Ye](yt,Et),wn=It[0]+le-yt/2,_n=It[1]+ln-Et/2;return[wn,_n,wn+yt,_n+Et]},ge=Ye=>Ye[0]>=Ct[0]&&Ye[2]<=Ct[2]&&Ye[1]>=Ct[1]&&Ye[3]<=Ct[3]+12,Fe=-1,cn=null;for(let Ye of Gt){let le=re(Ye),ln=st._on&&Ye===st._c;if(ge(le)&&!Ee(le,ln?0:ee+(st._on?0:4))){Fe=Ye,cn=le;break}}if(Fe<0&&B){let Ye=1e18;for(let le of Gt){let ln=re(le),wn=Xe(ln)+(ge(ln)?0:1e9);wn<Ye&&(Ye=wn,Fe=le,cn=ln)}}return st._on=Fe>=0,Fe<0?!1:(st._c=Fe,Ut.push(cn),Tr(st,cn[0],cn[1]),!0)},zn=(st,It,Q,vt)=>{let B=Ut.at(-1),yt=de(It[0],B[0],B[2]),Et=de(It[1],B[1],B[3]),Gt=yt-It[0],re=Et-It[1],ge=Math.hypot(Gt,re)||1;st.style.opacity=vt,st.style.width=Math.max(0,ge-Q-5).toFixed(1)+"px",st.style.transform=`translate3d(${(It[0]+Gt/ge*(Q+2)).toFixed(1)}px,${(It[1]+re/ge*(Q+2)).toFixed(1)}px,0) rotate(${Math.atan2(re,Gt).toFixed(3)}rad)`},Re=Pd.map((st,It)=>{let Q=jt(wd[It]),vt=Math.abs(M-(It+3))<.5,B=Ft(Q,30)&&N>.01,yt=ct||M>=It+3-.02,Et=vt?17:11;return{m:st,q:Q&&[Q[0],Q[1]],cur:vt,on:B,r:Et,reached:yt}});for(let st=0;st<6;st++)for(let It=0;It<Re.length;It++)for(let Q=It+1;Q<Re.length;Q++){let vt=Re[It],B=Re[Q];if(!vt.on||!B.on)continue;let yt=B.q[0]-vt.q[0],Et=B.q[1]-vt.q[1],Gt=Math.hypot(yt,Et),re=vt.r+B.r+2;if(Gt>=re)continue;Gt<.01&&(yt=0,Et=1,Gt=1);let ge=(re-Gt)/2/Gt;vt.q[0]-=yt*ge,vt.q[1]-=Et*ge,B.q[0]+=yt*ge,B.q[1]+=Et*ge}Re.forEach(({m:st,q:It,cur:Q,on:vt,r:B,reached:yt})=>{st.a.style.opacity=vt?N:0,$d(st.a,Rt("mk")+(Q?" cur":yt?"":" next"));{let Et=vt&&zs&&N>.5?"auto":"";st.a.style.pointerEvents!==Et&&(st.a.style.pointerEvents=Et)}vt&&(Tr(st.a,It[0],It[1]),Ut.push([It[0]-B,It[1]-B,It[0]+B,It[1]+B]))}),Re.forEach(({m:st,cur:It},Q)=>{if(!st.g)return;let vt=It&&!ct?jt(Td[Q]):null,B=Ft(vt,20);if(st.g.style.opacity=B?N:0,B){let[yt,Et]=Js(st.g);Tr(st.g,vt[0]-yt/2,vt[1]-Et/2),Ut.push([vt[0]-yt/2,vt[1]-Et/2,vt[0]+yt/2,vt[1]+Et/2])}}),Id.forEach((st,It)=>{let Q=jt(Ad[It]),vt=Ft(Q,20)&&mt>.01,B=vt&&Re.some(re=>re.on&&Math.hypot(re.q[0]-Q[0],re.q[1]-Q[1])<14),yt=B?13:5;st.pin.style.opacity=vt&&!B?mt:0,vt&&(Tr(st.pin,Q[0],Q[1]),B||Ut.push([Q[0]-5,Q[1]-5,Q[0]+5,Q[1]+5])),st.el._ik!==!ct&&(st.el._ik=!ct,st.el.classList.toggle("ik",!ct));let Et=vt&&$e(st.el,Q,yt,eg(yt),!0);st.el.style.opacity=Et?mt:0;let Gt=Rt("bed")+(xt?" base":"")+(ct?" hl":" ik")+(Et?" "+ng[st.el._c%4]:"");if(st.el.className!==Gt){let re=st.el._c,ge=st.el._k;st.el.className=Gt,st.el._k=ge,st.el._c=re}});let Ri=st=>st.on&&xt&&ct;[...Re.filter(st=>st.cur),...Re.filter(st=>!st.cur)].forEach(st=>{let{m:It,q:Q,cur:vt,r:B}=st;if(!Ri(st)){It.b.style.opacity=It.l.style.opacity=0,It.b._on=!1;return}$d(It.b,Rt("ml")+(vt?" cur":xt?" co":""));let yt=$e(It.b,Q,B,tg(B),vt);It.b.style.opacity=yt?N:0,yt&&It.b._c>=Jd?zn(It.l,Q,B,N*.9):It.l.style.opacity=0});let Le=ae(110,260,g.d)*(1-ae(.02,.2,ye.u))*ig(),qe=Math.max(ae(.9,1,M)*(1-ae(1.02,1.22,M)),U),si=Math.max(Le,qe);Fd.forEach(st=>{if(st.m.kde==="ov"){let It=Ll(st.el,st.vo);if(It&&ys&&Le>.5){let Q=jt(st.vo);Q&&Q[0]>ys[0]-90&&Q[0]<ys[2]+10&&Q[1]>ys[1]-10&&Q[1]<ys[3]+16&&(It=!1)}if(st.el.style.opacity=It?(si*.95).toFixed(3):0,It&&Le>.01){let Q=jt(st.vo),[vt,B]=Js(st.el);Q&&Ut.push([Q[0]-4,Q[1]-4,Q[0]-4+vt,Q[1]-4+B])}}else{let It=Ll(st.el,st.vt||st.vo);st.el.style.opacity=It?qe.toFixed(3):0}}),Ct=J?[4,4,D-4,Xt-4]:[bt,ne,D-12,Xt-12],ys&&Le>.01&&Ut.push(ys);let ui=_s.map(st=>{let It=Le>.01?jt(st.v):null;return[st,It,Ft(It,0)]}),Hi=ui.filter(st=>st[2]).map(st=>st[1]),ri=(Hi.length>1?Math.hypot(Math.max(...Hi.map(st=>st[0]))-Math.min(...Hi.map(st=>st[0])),Math.max(...Hi.map(st=>st[1]))-Math.min(...Hi.map(st=>st[1]))):1e9)<jm;if(ui.forEach(([st])=>{let It=Rt("rp")+(ri?" k":"");st.el.className!==It&&(st.el.className=It,st.el._c=null)}),ri){let st=ui.map(([,Q,vt])=>vt?[Q[0],Q[1]]:null),It=Math.max(...ui.map(([Q])=>Js(Q.el)[0]))+3;for(let Q=0;Q<16;Q++)for(let vt=0;vt<st.length;vt++)for(let B=vt+1;B<st.length;B++){let yt=st[vt],Et=st[B];if(!yt||!Et)continue;let Gt=Et[0]-yt[0],re=Et[1]-yt[1],ge=Math.hypot(Gt,re);if(ge>=It)continue;ge<.01&&(Gt=1,re=0,ge=1);let Fe=(It-ge)/2/ge;yt[0]-=Gt*Fe,yt[1]-=re*Fe,Et[0]+=Gt*Fe,Et[1]+=re*Fe}ui.forEach(([Q,,vt],B)=>{if(Q.dot.style.opacity=0,Q.l.style.opacity=0,Q.el._on=!1,!vt){Q.el.style.opacity=0,Q.el.style.pointerEvents="";return}let[yt,Et]=Js(Q.el),Gt=st[B][0]-yt/2,re=st[B][1]-Et/2;Tr(Q.el,Gt,re),Ut.push([Gt,re,Gt+yt,re+Et]),Q.el.style.opacity=Le.toFixed(3),Q.el.style.pointerEvents=Le>.5?"auto":""})}else ui.forEach(([st,It,Q])=>{st.dot.style.opacity=Q?(Le*.9).toFixed(3):0,Q&&(Tr(st.dot,It[0],It[1]),Ut.push([It[0]-7,It[1]-7,It[0]+7,It[1]+7]))}),ui.forEach(([st,It,Q])=>{let vt=Qm(st.id),B=Q&&$e(st.el,It,7,vt,!0);st.el.style.opacity=B?Le.toFixed(3):0,st.el.style.pointerEvents=B&&Le>.5?"auto":"",B&&vt[st.el._c].ring>0?zn(st.l,It,7,(Le*.9).toFixed(3)):st.l.style.opacity=0});{let st=ga(kd()),It=(st[0]+st[2])/2,Q=(st[1]+st[3])/2,vt=Math.max(ae(.9,1,M)*(1-ae(1.02,1.2,M)),U);for(let B of wl){if(vt<.002){B.el.style.opacity=0;continue}K.copy(B.v).project(Ze);let yt=(K.x+1)/2*D,Et=(1-K.y)/2*Xt,Gt=K.z<1&&yt>10&&yt<D-10&&Et>10&&Et<Xt-10,re=g.t.clone().lerp(B.v,Math.min(1,g.d*.5/Math.max(.001,g.t.distanceTo(B.v))));re.y=g.t.y,K.copy(re).project(Ze);let ge=(K.x+1)/2*D-It,Fe=(1-K.y)/2*Xt-Q,cn=Math.hypot(ge,Fe)||1;ge/=cn,Fe/=cn,B.w||(B.w=B.el.offsetWidth,B.h=B.el.offsetHeight);let Ye=B.w/2+6,le=B.h/2+6,ln=(st[2]-st[0])/2-Ye,wn=(st[3]-st[1])/2-le,_n=Math.min(ln/Math.max(1e-4,Math.abs(ge)),wn/Math.max(1e-4,Math.abs(Fe)));B.el.style.transform=`translate3d(${(It+ge*_n-Ye+6).toFixed(1)}px,${(Q+Fe*_n-le+6).toFixed(1)}px,0)`,B.svg.style.transform=`rotate(${(Math.atan2(Fe,ge)*57.2958).toFixed(1)}deg)`,B.el.style.opacity=Gt?0:vt.toFixed(3),B._x=It+ge*_n-Ye+6,B._y=Q+Fe*_n-le+6,B._on=!Gt}J&&rg(vt,jt)}}function rg(g,M){let b=g<.002?[]:wl.filter(U=>U._on).sort((U,N)=>U._y-N._y);for(let U=1;U<b.length;U++){let N=b[U-1],tt=b[U];tt._x<N._x+N.w&&tt._x+tt.w>N._x&&tt._y<N._y+N.h+4&&(tt._y=N._y+N.h+4)}for(let U of b)U.el.style.transform=`translate3d(${U._x.toFixed(1)}px,${U._y.toFixed(1)}px,0)`;for(let U of Fd){if(!(+U.el.style.opacity>0))continue;let N=M(U.m.kde==="ov"?U.vo:U.vt||U.vo);if(!N)continue;let[tt,ct]=Js(U.el),xt=N[0]-4,mt=N[1]-4;(xt<4||mt<4||xt+tt>D-4||mt+ct>Xt-4||b.some(Ct=>xt<Ct._x+Ct.w+4&&xt+tt>Ct._x-4&&mt<Ct._y+Ct.h+4&&mt+ct>Ct._y-4))&&(U.el.style.opacity=0)}if(_i&&+_i.el.style.opacity>0){let U=M(_i.v),[N,tt]=Js(_i.el),ct=U?U[0]-16:0,xt=U?U[1]-9:0;(!U||b.some(mt=>ct<mt._x+mt.w+4&&ct+N>mt._x-4&&xt<mt._y+mt.h+4&&xt+tt>mt._y-4))&&(_i.el.style.opacity=0)}}function Ol(){Ze.aspect=D/Xt,Ze.updateProjectionMatrix();for(let g of ul)g.resolution.set(D,Xt);Fm(),_s.forEach(g=>{g.el._k="",g.el._c=null}),wl.forEach(g=>{g.w=0}),_=!0}yl(Zs[0]),Ol();let Qd=g=>{for(let M of xn)M.style.display=g?"":"none"};function Fl(){let g=[];Ke.traverse(M=>{g.push([M,M.visible,M.frustumCulled]),M.visible=!0,M.frustumCulled=!1}),ki(mn[1]||mn[0]);try{k.compile(Ke,Ze),Ke.traverse(M=>{for(let b of[].concat(M.material||[])){for(let U of Object.values(b))U&&U.isTexture&&k.initTexture(U);for(let U of Object.values(b.userData&&b.userData.u||{}))U&&U.value&&U.value.isTexture&&k.initTexture(U.value)}}),k.shadowMap.needsUpdate=!0,k.render(Ke,Ze)}finally{for(let[M,b,U]of g)M.visible=b,M.frustumCulled=U;k.setRenderTarget(null),k.clear(),k.shadowMap.needsUpdate=!0,yo.b=0,_=!0,kn&&ki(kn)}}let Bl=!1;function og(){if(!k.extensions.has("KHR_parallel_shader_compile"))return new Promise(b=>setTimeout(b,0)).then(()=>Bl?!1:(Fl(),!0));let g=[];Ke.traverse(b=>{g.push([b,b.visible,b.frustumCulled]),b.visible=!0,b.frustumCulled=!1});let M;try{ki(mn[1]||mn[0]),M=k.compileAsync(Ke,Ze)}finally{for(let[b,U,N]of g)b.visible=U,b.frustumCulled=N;kn&&ki(kn)}return M.then(()=>Bl?!1:(Fl(),!0))}function ag(){kn&&(ki(kn),k.shadowMap.needsUpdate=!0,k.render(Ke,Ze))}let Ma=!1;function cg(g){Qd(!0),Ol();let M=hn,b=m.idx>0||M>=1?1:0,U=Wd(Math.max(1,M)),N=()=>{U.ro&&yl(U.ro),ye.u=ye.to=b,b&&($n=de(U.T,1,vs),Zd($n))};g?(Pl.on=!0,Object.assign(Zn,{on:!0,t0:performance.now(),n:0,p:0,d:0}),$s=g.inside?zd(g.from,m.id):null,_o=g.svetlo||Ud(0),El=performance.now(),pa=!!b,b&&M<=1?Ma=!0:(N(),Cl($s||mn[0],1.5),$s=null)):N(),Ie&&b&&!Ma&&(bn.k=bn.tg=1),Zs.forEach(tt=>{tt!==Ki&&fl(tt)}),kn=bn.tg?mn[1]:Vd(de($n,0,vs))}function lg(){Bl=!0,Ke.traverse(g=>{g.geometry&&!H.has(g.geometry)&&g.geometry.dispose(),g.isLight&&g.shadow&&g.shadow.dispose();for(let M of[].concat(g.material||[])){for(let b of Object.values(M))b&&b.isTexture&&!H.has(b)&&b.dispose();for(let b of Object.values(M.uniforms||{}))b&&b.value&&b.value.isTexture&&!H.has(b.value)&&b.value.dispose();for(let b of Object.values(M.userData&&M.userData.u||{}))b&&b.value&&b.value.isTexture&&!H.has(b.value)&&b.value.dispose();M.dispose()}}),k.renderLists.dispose();for(let g of xn)g.remove()}return{R:m,idx:m.idx,frame:$m,measure:Ol,hopView:zd,dispose:lg,start:cg,ukaz:Qd,zahrat:Fl,zahratAsync:og,prekresli:ag,zpet(){Cl(kn,.9),_=!0},regionNa(g,M){let b=J?1:Math.min(D/1440,Xt/900),U=null,N=1;for(let tt of _s){K.copy(tt.v).project(Ze);let ct=Math.hypot((K.x+1)/2*D-g,(1-K.y)/2*Xt-M)/(tt.rad*b+12);ct<N&&(N=ct,U=tt.id)}return U},poloha:()=>[...Ze.position.toArray().map(g=>+g.toFixed(4)),+(kn?kn.d:0).toFixed(3),_a],get prilet(){return Ma},get VLAST(){return kn},get svetlo(){return _r},get KV0(){return mn[0]},get flyU(){return ye.u},get drew(){return _a},get kd(){return bn.k},get klid(){return bn.k>=1&&!Cn.on&&!ye.tw&&Zi-Cn.t0>Cn.dur*1e3+150},get stoji(){return!Zn.on&&!ye.tw&&!Cn.on&&!tn.on}}}function Ko(m){let y=Mt,I=R[Ne],z=y.flyU>.5,at=z?y.hopView(y.R.id,I.id):null,rt=(Z.tok||0)+1;Object.assign(Z,{on:!0,t0:m,dur:(z?1.1:.3)*1,v0:{...y.VLAST,t:y.VLAST.t.clone()},v1:z?at||y.KV0:y.VLAST,k:0,k0:0,zpet:0,snap:0,inside:!!at,ceka:!0,el:0,tok:rt}),i.classList.remove("ccs-unhop"),i.classList.add("ccs-hop");let gt=()=>{Z.on&&Z.tok===rt&&Z.ceka&&(Z.ceka=!1,Z.el=0,_=!0)};P(I).then(gt,gt)}function lo(m){Z.on=!1,Z.k0=Z.k,Z.zpet=m,Z.snap=0,Mt.zpet(),fs()}function fs(){i.classList.contains("ccs-hop")&&(i.classList.replace("ccs-hop","ccs-unhop"),setTimeout(()=>i.classList.remove("ccs-unhop"),600))}function Zo(){let m=k.domElement;Dt.width=m.width,Dt.height=m.height,Dt.getContext("2d").drawImage(m,0,0),Dt.classList.add("ccs-on")}let Hs=0;function ho(){Hs=performance.now(),Dt.classList.remove("ccs-on"),setTimeout(()=>{Dt.classList.contains("ccs-on")||(Dt.width=Dt.height=1)},600)}async function $o(){let m=Mt;Z.busy=!0;let y=R[Ne],I=null,z=null;if(Lt&&Lt.R===y){z=Lt,Lt=null,m.dispose(),Ht(y);try{uo("start "+y.id,()=>z.start({from:m.R.id,inside:Z.inside,svetlo:m.svetlo}))}catch(at){W(at);return}return Jo(z)}for(;y!==m.R;){try{I=await P(y)}catch(at){console.error("Vzh\u016Fru do Rakouska: data regionu se nena\u010Detla",at),y.chyba=performance.now()+8e3,I=null;break}if(R[Ne]===y)break;y=R[Ne],I=null}if(!I||y===m.R){Z.busy=!1,ho(),lo(performance.now());return}m.dispose(),Lt&&(Lt.dispose(),Lt=null),Ht(y);try{z=uo("stavba+start "+y.id,()=>{let at=Vs(y,I);return at.zahrat(),at.start({from:m.R.id,inside:Z.inside,svetlo:m.svetlo}),at})}catch(at){W(at);return}Jo(z)}function Jo(m){let y=m.R;Object.assign(Z,{on:!1,k:0,k0:0,zpet:0,snap:0,busy:!1}),Mt=m,_=!0,dn=!0,j(y.idx),it(y.idx);let I=()=>{if(Mt!==m)return;if(m.drew<2){requestAnimationFrame(I);return}if(ho(),!m.prilet){setTimeout(()=>{Mt===m&&!Z.on&&fs()},200);return}let z=()=>{Mt!==m||Z.on||(m.flyU>.12?fs():requestAnimationFrame(z))};requestAnimationFrame(z)};requestAnimationFrame(I)}let uo=(m,y)=>y();function Jc(){let m=Mt.idx+1,y=R[m];!y||Lt&&Lt.R===y||me||y.chyba>performance.now()||(me=!0,P(y).then(I=>$(()=>{if(me=!1,E||Z.on||Z.busy||Mt.idx!==m-1||!Ie)return;Lt&&(Lt.dispose(),Lt=null);let z=null;try{z=uo("stavba "+y.id,()=>Vs(y,I)),z.ukaz(!1)}catch(at){console.error("Vzh\u016Fru do Rakouska: dal\u0161\xED region se p\u0159edem nepostavil",at);return}me=!0,z.zahratAsync().then(at=>{if(me=!1,!!at){if(E||Z.on||Z.busy||Mt.idx!==m-1||Lt){z.dispose();return}Mt.prekresli(),Lt=z,_=!0}}).catch(at=>{me=!1,z.dispose(),console.error("Vzh\u016Fru do Rakouska: dal\u0161\xED region se p\u0159edem nepostavil",at)})}),()=>{me=!1}))}let E=!1;function W(m){console.error("Vzh\u016Fru do Rakouska: mapa skon\u010Dila",m),E=!0,gs=!1,cancelAnimationFrame(ra),i.classList.remove("ccs-mapa-on","ccs-hop","ccs-unhop","ccs-krystaly","ccs-v-uvodu","ccs-v-kamdal","ccs-mapa-stoji"),i.classList.add("ccs-bez-mapy"),Xs(-1),te(!1);for(let y of l)y.style.opacity=y.style.visibility=""}let q=[],nt=[],X=new Map;function Tt(m){if(m&&m.typ==="region")return{reg:m.R.idx,SQ:1,KD:!1};if(m&&m.typ==="cesta")return{reg:m.R.idx,SQ:2+m.c.base+m.c.i,KD:!1};if(m&&m.typ==="kamdal")return{reg:m.R.idx,SQ:m.R.BANDN+1,KD:!0};if(m&&m.typ==="zaver"){let y=R[R.length-1];return{reg:y.idx,SQ:y.BANDN+1,KD:!!y.kamdal}}return{reg:0,SQ:0,KD:!1}}function Ht(m){let y=Tt(q[Qe]);y.reg===m.idx?(hn=y.SQ,Ie=y.KD):(hn=m.idx>0?1:0,Ie=!1)}function kt(){let m=Math.max(0,document.documentElement.scrollHeight-innerHeight);return q.map(y=>{let I=y.el.getBoundingClientRect(),z=de(Math.round(I.top+scrollY-lt),0,m),at=de(Math.round(I.bottom+scrollY-innerHeight),0,m);return{F:y,A:z,B:at,lo:Math.min(z,at),hi:Math.max(z,at)}})}function Jt(m,y){let I=Qo();for(let at=0;at<m.length;at++)if(y>=m[at].lo-I&&y<=m[at].hi+I)return{i:at,ve:!0};let z=0;for(;z<m.length&&m[z].lo<=y;)z++;return{i:z,ve:!1}}let ue=(m,y)=>{let I=0,z=1/0;return m.forEach((at,rt)=>{let gt=y<at.lo?at.lo-y:y>at.hi?y-at.hi:0;gt<z&&(z=gt,I=rt)}),I};function _e(m,y,I){let z=m[y]&&m[y].F.typ,at=m[I]&&m[I].F.typ,rt=(gt,ve)=>z===gt&&at===ve||z===ve&&at===gt;return rt("uvod","prehled")?I>y?1.5:1.4:rt("prehled","region")?I>y?1.1:1.2:rt("kamdal","region")?1.3:1}let se=36,Be=()=>Math.max(160,Xt-ne-16),nn=()=>J?Math.max(160,innerHeight-lt-Xt-24-se):Be();function sn(m){let y=m.karty,I=m.sec;I.classList.add("ccs-mer"),I.style.setProperty("--ccs-hd","0px");let z=Math.max(0,...y.map(rt=>{let gt=rt.querySelector(".ccs-misto-hd");return gt?gt.offsetHeight:0}));I.style.setProperty("--ccs-hd",z+"px");let at=Math.max(...y.map(rt=>rt.offsetHeight));I.classList.remove("ccs-mer"),I.style.setProperty("--ccs-dh",Math.round(Math.min(at,nn()))+"px")}let In=()=>{if(gn)for(let m of nt)sn(m);po.forEach(gr)};function ze(m){let y=m.karty.length,I=document.activeElement;m.sec.dataset.ccsIndex=String(m.i),m.sec.classList.toggle("ccs-posledni",gn&&m.i===y-1),m.karty.forEach((z,at)=>{let rt=at-m.i;rt===0?z.removeAttribute("data-ccs-za"):z.dataset.ccsZa=rt<0?"-1":String(Math.min(rt,4)),z.classList.toggle("ccs-aktivni",rt===0),z.inert=rt!==0}),m.sipL&&(m.sipL.disabled=m.i===0,m.sipR.disabled=m.i===y-1,I===m.sipL&&m.sipL.disabled?m.sipR.focus({preventScroll:!0}):I===m.sipR&&m.sipR.disabled&&m.sipL.focus({preventScroll:!0}))}function te(m){gn=m;for(let y of nt)if(y.ovl&&(y.ovl.hidden=!m),m)ze(y),sn(y);else{y.sec.classList.remove("ccs-posledni"),ni(y),y.sec.classList.remove("ccs-napoveda");for(let I of y.karty)I.removeAttribute("data-ccs-za"),I.inert=!1;y.sec.style.removeProperty("--ccs-dh"),y.sec.style.removeProperty("--ccs-hd")}}let xi=matchMedia("(prefers-reduced-motion: reduce)"),Oe={D:420,E:"cubic-bezier(.22, .68, .26, 1)"},Yn=(m,y)=>`translate(${m.toFixed(1)}px, 0px) scale(${y.toFixed(4)})`,Fi=Yn(0,1),Bn=m=>Yn(-.5*m.karty[0].offsetWidth,.92);function Gs(m,y){let I=getComputedStyle(m.sec),z=de(y,1,3),at=parseFloat(I.getPropertyValue("--ccs-zx"+z))||0,rt=parseFloat(I.getPropertyValue("--ccs-zs"+z))||1,gt=m.karty[0].offsetWidth;return Yn(at+(1-rt)*gt,rt)}let He=new Map;function ni(m){let y=He.get(m);if(He.delete(m),y)for(let I of y)I.cancel()}function Ws(m,y,I){let z=I>y,at=m.karty[y],rt=m.karty[I],gt=new Map;for(let an of He.get(m)||[]){let fn=an.effect&&an.effect.target;if(fn&&!gt.has(fn)){let li=getComputedStyle(fn);gt.set(fn,[li.transform,+li.opacity])}}let ve=an=>an===0?Fi:an<0?Bn(m):Gs(m,an),Pe=m.karty.map((an,fn)=>ve(fn-y));if(ni(m),m.sec.classList.contains("ccs-napoveda")&&m.sec.classList.remove("ccs-napoveda"),m.i=I,ze(m),xi.matches||!rt.animate)return;let xn=[],ke="visible",rn=(an,fn,li)=>{let pn=gt.get(an);return pn?[pn[0]!=="none"?pn[0]:Fi,pn[1]]:[Pe[fn],li]},Ti=(an,fn,li)=>{xn.push(an.animate(fn,{duration:Oe.D,easing:Oe.E,fill:"backwards",...li}))};m.karty.forEach((an,fn)=>{let li=fn-y,pn=fn-I;if(li<0&&pn<0)return;let[Kn,Ke]=rn(an,fn,li<0?0:1);an===at&&z?Ti(an,[{transform:Kn,opacity:Ke,visibility:ke},{opacity:Ke,offset:.4,visibility:ke},{transform:Bn(m),opacity:0,visibility:ke}]):an===rt&&!z?Ti(an,[{transform:Kn,opacity:Ke,visibility:ke},{opacity:1,offset:.5},{transform:Fi,opacity:1}]):pn<0?Ti(an,[{transform:Kn,opacity:Ke,visibility:ke},{transform:Kn,opacity:0,visibility:ke}],{duration:Oe.D*.5,easing:"linear"}):li<0?Ti(an,[{transform:ve(pn),opacity:0},{transform:ve(pn),opacity:1}],{duration:Oe.D*.6,delay:Oe.D*.25,easing:"linear"}):Ti(an,[{transform:Kn,opacity:Ke},{transform:ve(pn),opacity:1}])}),He.set(m,xn),Promise.all(xn.map(an=>an.finished)).then(()=>{He.get(m)===xn&&He.delete(m)},()=>{})}let Sn={c:null,t:0};function Bi(m){let y=Sn.c;if(!y)return;let I=q[Qe];if(!I||I.c!==y||y.i!==0||!gn){Sn.c=null;return}if(!rl()||He.has(y)){Sn.t=m;return}m-Sn.t<350||(Sn.c=null,!xi.matches&&(y.sec.classList.contains("ccs-napoveda")&&(y.sec.classList.remove("ccs-napoveda"),y.sec.offsetWidth),y.sec.classList.add("ccs-napoveda"),clearTimeout(y.napT),y.napT=setTimeout(()=>y.sec.classList.remove("ccs-napoveda"),1600)))}function Ln(m,y,{anim:I=!0}={}){if(y=de(y,0,m.karty.length-1),y===m.i)return!1;let z=m.karty[m.i],at=z.contains(document.activeElement);I&&gn?Ws(m,m.i,y):(ni(m),m.sec.classList.contains("ccs-napoveda")&&m.sec.classList.remove("ccs-napoveda"),m.i=y,ze(m)),I&&J&&hd();let rt=m.karty[y];if(at&&(rt.hasAttribute("tabindex")||rt.setAttribute("tabindex","-1"),rt.focus({preventScroll:!0})),rt.scrollTop&&(rt.scrollTop=0),gr(rt),gn&&!J&&!Bt.on&&gs){let gt=q.findIndex(ve=>ve.c===m);if(gt===Qe){let ve=kt()[gt];scrollY>ve.lo+2&&ci(ve.lo,.45,!0)}}return dn=!0,_=!0,!0}function Xs(m){let y=q[Qe],I=q[m];return Qe=m,y&&y.akt&&y.akt.classList.remove("ccs-aktivni"),I&&I.akt&&I.akt.classList.add("ccs-aktivni"),i.classList.toggle("ccs-v-kamdal",!!I&&I.typ==="kamdal"),y}let fo={n:-1,z:-1,i:0};function Qp(m){let y=m&&m.R?"#"+m.R.sec.id:"",I=location.hash;if(!(I===y||I&&!I.startsWith("#ccs-")))try{history.replaceState(history.state,"",location.pathname+location.search+y)}catch{}}function sd(m){let y=Qe,I=Xs(m),z=q[m];if(Qp(z),zs=!!z&&z.typ==="cesta",zs){let gt=fo.n===m&&fo.z===y&&Math.abs(m-y)===1?fo.i:0,ve=z.c.vstup??gt;z.c.vstup=null,Ln(z.c,ve,{anim:!1}),ve===0&&(Sn.c=z.c,Sn.t=performance.now())}if(I&&I.typ==="cesta"&&I.c.i>0?Object.assign(fo,{n:y,z:m,i:I.c.i}):fo.n=-1,z)for(let gt of z.el.querySelectorAll(".ccs-karta"))gt.scrollTop&&(gt.scrollTop=0),gr(gt);let at=I&&Tt(I),rt=Tt(z);at&&at.reg===rt.reg&&Math.abs(rt.SQ-at.SQ)>1&&(gi=!0)}i.addEventListener("click",m=>{let y=m.target instanceof Element&&m.target.closest(".ccs-dal");if(y&&gn&&!E){let at=q.findIndex(gt=>gt.c&&gt.c.ovl&&gt.c.ovl.contains(y)),rt=kt();at>=0&&rt[at+1]&&(Ae.used=!0,ci(rt[at+1].lo,_e(rt,at,at+1),!1));return}let I=m.target instanceof Element&&m.target.closest(".ccs-sip");if(!I||!gn||E)return;let z=nt.find(at=>at.ovl&&at.ovl.contains(I));z&&Ln(z,z.i+(I.classList.contains("ccs-sip-l")?-1:1))}),ce.addEventListener("click",m=>{let y=m.target instanceof Element&&m.target.closest("[data-ccs-misto]"),I=q[Qe];if(!y||!gn||!I||I.typ!=="cesta")return;let z=I.c.karty.findIndex(at=>at.dataset.misto===y.dataset.ccsMisto);z>0&&Ln(I.c,z)});let rd=()=>{let m=q[Qe];return!E&&!!Mt&&!!m&&m.typ==="prehled"&&Mt.flyU<.2&&!Z.on},od=m=>{let y=m.target instanceof Element&&m.target.closest(".ccs-m-rp[data-ccs-region]");if(y)return y.dataset.ccsRegion;let I=Me.getBoundingClientRect();return Mt.regionNa(m.clientX-I.left,m.clientY-I.top)};Me.addEventListener("click",m=>{if(m.button!==0||!rd())return;let y=R.find(I=>I.id===od(m));y&&(i.dispatchEvent(new CustomEvent("ccs-akce")),gn?tl(y.karta):Qc(y.karta))}),Me.addEventListener("mousemove",m=>{let y=rd()&&od(m)?"pointer":"";Me.style.cursor!==y&&(Me.style.cursor=y)},{passive:!0});let tm=n(r.querySelector('[data-popisek="cist"]')),po=[...i.querySelectorAll(".ccs-region .ccs-karta")],ad=24;function gr(m){let y=gn&&!m.dataset.ccsZa&&m.scrollHeight-m.scrollTop-m.clientHeight>ad;y!==m.classList.contains("ccs-vic")&&m.classList.toggle("ccs-vic",y);let I=y&&m.querySelector(":scope > .ccs-rg-hlava"),z=!!I&&I.getBoundingClientRect().bottom>m.getBoundingClientRect().bottom-30;z!==m.classList.contains("ccs-cist-tma")&&m.classList.toggle("ccs-cist-tma",z)}for(let m of po){let y=Ve("button",{type:"button",class:"ccs-cist","aria-label":tm,html:"<span>"+Go("dolu",14,"currentColor",2.4)+"</span>"});y.addEventListener("click",I=>{I.stopPropagation(),m.scrollBy({top:m.clientHeight*.75,behavior:"smooth"})}),m.append(y),m.addEventListener("scroll",()=>{m._st=performance.now(),gr(m)},{passive:!0})}i.addEventListener("click",()=>{gn&&(requestAnimationFrame(()=>po.forEach(gr)),setTimeout(()=>po.forEach(gr),450))});let cd=m=>gn&&m instanceof Element?m.closest(".ccs-svet .ccs-karta:not([data-ccs-za])"):null,jc=(m,y)=>!!m&&(y>0?m.scrollHeight-m.scrollTop-m.clientHeight>ad:m.scrollTop>2),em=()=>{let m=q[Qe];return!m||!gn?null:m.typ==="cesta"?m.c.karty[m.c.i]:m.akt&&m.akt.matches(".ccs-karta")?m.akt:null},ld=!1,hd=()=>{ld||(ld=!0,i.classList.add("ccs-swiped"))},qs=null,mo=!1,jo=-1,nm=(m,y,I)=>{let{i:z,ve:at}=Jt(m,y),rt=m.length;if(at){let gt=z+I;return gt>=0&&gt<rt}return I>0?z<rt:z>0};function im(m){if(Bt.on){m===Bt.dir&&(performance.now()-Bt.t0)/Bt.D>.5&&(Bt.fronta=m);return}ea(m,scrollY,kt(),!0,0)}i.addEventListener("touchstart",m=>{if(qs=null,!J||!gn||!go()||m.touches.length!==1||!(m.target instanceof Element))return;let y=m.touches[0];qs={x:y.clientX,y:y.clientY,t0:performance.now(),sc:cd(m.target),druh:"",hotovo:!1}},{passive:!0}),i.addEventListener("touchmove",m=>{let y=qs;if(!y)return;if(m.touches.length!==1){qs=null;return}let I=m.touches[0],z=I.clientX-y.x,at=I.clientY-y.y,rt=Math.abs(z),gt=Math.abs(at);if(!y.druh){if(Math.max(rt,gt)<6)return;rt>gt?y.druh="strana":(y.dir=at<0?1:-1,y.druh=jc(y.sc,y.dir)?"text":nm(kt(),Bt.on?Bt.p1:scrollY,y.dir)?"patro":"web")}if(!(y.druh==="text"||y.druh==="web")&&(m.cancelable&&m.preventDefault(),!y.hotovo))if(y.druh==="strana"&&rt>=50&&rt>1.3*gt){y.hotovo=!0;let ve=q[Qe];ve&&ve.typ==="cesta"&&Ln(ve.c,ve.c.i+(z<0?1:-1))!==!1&&hd()}else y.druh==="patro"&&gt>=50&&gt>1.3*rt&&(y.hotovo=!0,mo=!0,y.sc&&y.sc._st>y.t0-450||im(y.dir))},{passive:!1}),i.addEventListener("touchend",()=>{qs=null,mo=!1},{passive:!0}),i.addEventListener("touchcancel",()=>{qs=null},{passive:!0});let ps=null;i.addEventListener("touchstart",m=>{let y=gn&&!J&&m.touches.length===1&&m.target instanceof Element&&m.target.closest("section.ccs-cesta"),I=y&&nt.find(z=>z.sec===y);ps=I?{c:I,x:m.touches[0].clientX,y:m.touches[0].clientY}:null},{passive:!0}),i.addEventListener("touchend",m=>{if(!ps)return;let y=m.changedTouches[0],I=y.clientX-ps.x,z=y.clientY-ps.y;Math.abs(I)>50&&Math.abs(I)>1.6*Math.abs(z)&&Ln(ps.c,ps.c.i+(I<0?1:-1)),ps=null},{passive:!0});let xr=h&&{domu:h.querySelector(".ccs-menu-domu"),domuOn:!1,pol:R.map(m=>{let y=h.querySelector(`li[data-region="${m.id}"]`),I=y&&y.querySelector(".ccs-menu-b");return I?{R:m,a:I,bar:y.querySelector(".ccs-menu-pr i"),on:!1,p:-1}:null}).filter(Boolean)},ud=(m,y)=>{y?m.setAttribute("aria-current","true"):m.removeAttribute("aria-current")};function sm(m){if(!xr)return;let y=R[Ne],I=Ne===0&&m===0;xr.domu&&I!==xr.domuOn&&(xr.domuOn=I,ud(xr.domu,I));for(let z of xr.pol){let at=!I&&z.R===y;if(at!==z.on&&(z.on=at,ud(z.a,at)),at&&z.bar){let rt=de((m-1)/Math.max(1,y.KARTY.length-1));Math.abs(rt-z.p)>.001&&(z.p=rt,z.bar.style.transform=`scaleX(${rt.toFixed(3)})`)}}}let dd=m=>{let y=m&&i.querySelector("#"+CSS.escape(m));return y&&y.matches(".ccs-region")&&y.querySelector(".ccs-karta-region")||y},fd=m=>{m.hasAttribute("tabindex")||m.setAttribute("tabindex","-1"),m.focus({preventScroll:!0})};function Qc(m){Bt.on=!1,Bt.fronta=0,Ys(rm(m,parseFloat(getComputedStyle(m).scrollMarginTop)||0)),Bt.st=null,Bt.yk=-1,fd(m)}function tl(m,y=!1){let I=q.findIndex(gt=>gt.el.contains(m));if(I<0){Qc(m);return}let z=q[I],at=kt(),rt=ue(at,Bt.on?Bt.p1:scrollY);if(Bt.fronta=0,z.typ==="cesta"){let gt=Math.max(0,z.c.karty.indexOf(m));I===Qe?Ln(z.c,gt):z.c.vstup=gt}I===rt?!Bt.on&&(scrollY<at[I].lo-2||scrollY>at[I].hi+2)&&ci(at[I].lo,.5,!0):!y&&Math.abs(I-rt)===1&&go()&&(J||!vr)?(Ae.used=!0,ci(at[I].lo,_e(at,rt,I),!1)):(Bt.on=!1,Ys(at[I].lo),Bt.st=at[I].lo,Bt.yk=-1),dn=!0,requestAnimationFrame(()=>requestAnimationFrame(()=>fd(m.inert&&z.typ==="cesta"?z.el:m)))}if(i.addEventListener("click",m=>{if(E||m.defaultPrevented||m.button!==0||m.metaKey||m.ctrlKey||m.shiftKey||m.altKey)return;let y=m.target.closest('a[href^="#ccs-"]');if(!y||!i.contains(y))return;let I=dd(decodeURIComponent(y.getAttribute("href").slice(1)));if(!I)return;m.preventDefault(),gn?tl(I):Qc(I);let z=y.closest(".ccs-menu-reg");z&&z.classList.add("ccs-menu-zavri")}),h)for(let m of h.querySelectorAll(".ccs-menu-reg"))m.addEventListener("mouseleave",()=>m.classList.remove("ccs-menu-zavri")),m.addEventListener("focusout",y=>{m.contains(y.relatedTarget)||m.classList.remove("ccs-menu-zavri")});let Bt={on:!1,p0:0,p1:0,t0:0,D:1,dobeh:!1,set:0,end:0,st:null,ts:0,yk:-1,est:0,dir:0,fronta:0},Ae={t:-1e9,dir:0,r:[],peak:0,pad:!1,t0:0,used:!0,pix:!1},ms={od:-1e9,do:-1e9},rm=(m,y)=>Math.round(scrollY+m.getBoundingClientRect().top-y),Qo=()=>Math.max(12,.03*innerHeight);function pd(m,y){let I=Math.abs(m),z=Math.sign(m),at=y-Ae.t,rt=I/Math.max(8,Math.min(at,100)),gt=Ae.r,ve=Ae.t<ms.do&&y>ms.od&&ms.od-Ae.t<250,Pe=at>200&&!ve||z!==Ae.dir;if(!Pe&&Ae.pad&&y-Ae.t0>250&&I>=10){let xn=gt[gt.length-1]||0,ke=gt[gt.length-2]||0,rn=gt[gt.length-3]||ke;rt>xn&&xn>ke&&rt>=1.8*Math.min(xn,ke,rn)&&(Pe=!0)}return Pe&&(Ae.r=[],Ae.peak=0,Ae.pad=!1,Ae.t0=y,Ae.used=!1,Ae.pix=!1),Ae.t=y,Ae.dir=z,Ae.r.push(rt),Ae.r.length>6&&Ae.r.shift(),rt>Ae.peak?Ae.peak=rt:rt<.6*Ae.peak&&(Ae.pad=!0),Pe}let vr=nd&&!matchMedia("(any-pointer: fine)").matches,ta=m=>{vr=m,i.classList.contains("ccs-ruka")!==m&&i.classList.toggle("ccs-ruka",m)};ta(vr),addEventListener("touchstart",()=>{ta(!0),mo=!1},{passive:!0,capture:!0}),addEventListener("pointerdown",m=>ta(m.pointerType==="touch"),{passive:!0,capture:!0});for(let m of["wheel","keydown"])addEventListener(m,()=>ta(!1),{passive:!0,capture:!0});let go=()=>gs&&!E,Ys=m=>{try{scrollTo({top:m,behavior:"instant"})}catch{scrollTo(0,m)}};function ci(m,y,I){let z=scrollY;if(m=Math.round(m),Bt.dir=Math.sign(m-z),Math.abs(m-z)<2){Ys(m),Bt.on=!1,Bt.end=performance.now(),Bt.st=m;return}Object.assign(Bt,{on:!0,p0:z,p1:m,t0:performance.now(),D:y*1e3,dobeh:I,set:z}),dn=!0}function om(m){if(Math.abs(scrollY-Bt.set)>60&&!(vr&&mo)){Bt.on=!1,Bt.fronta=0,dn=!0;return}let y=de((m-Bt.t0)/Bt.D),I=Bt.dobeh?1-(1-y)**3:Bs(y);if(Bt.set=Math.round(Mn(Bt.p0,Bt.p1,I)),Ys(Bt.set),dn=!0,y>=1){Bt.on=!1,Bt.end=m,Bt.st=Bt.p1;let z=Bt.fronta;Bt.fronta=0,z&&go()&&ea(z,scrollY,kt(),!0,0)}}function el(m,y,I){return y?(Bt.est=(Ae.r.length<=1?m:y>0?Math.max(Bt.est,m):Math.min(Bt.est,m))+y,(y>0?Bt.est<I:Bt.est>I)?(Ae.pix=!0,!1):(Ae.used=!0,ci(I,de(.2+.5*Math.abs(I-m)/innerHeight,.25,.6),!0),!0)):!1}function ea(m,y,I,z,at,rt=!1){if(!z)return!0;let gt=Qo(),ve=I.length,{i:Pe,ve:xn}=Jt(I,y);if(xn){let ke=I[Pe];if(m>0?y>=ke.B-gt:y<=ke.A+gt){let rn=Pe+m;return rn<0||rn>=ve?!1:rt&&Ae.pix?(Ae.used=!0,ci(m>0?ke.B:ke.A,.25,!0),!0):(Ae.used=!0,ci(I[rn].lo,_e(I,Pe,rn),!1),!0)}return el(y,at,m>0?ke.B:ke.A)}if(m>0){if(Pe>=ve)return!1;if(Pe===0)return el(y,at,I[0].lo)}else{if(Pe===0)return!1;if(Pe>=ve)return el(y,at,I[ve-1].hi)}return Ae.used=!0,ci(m>0?I[Pe].lo:I[Pe-1].hi,.6,!0),!0}let na={t:-1e9,dir:0,r:[],peak:0,pad:!1,t0:0,used:!0,pix:!1},ia=0;function am(m,y){let I={...Ae};Object.assign(Ae,na);try{return pd(m,y)}finally{Object.assign(na,Ae),Object.assign(Ae,I)}}function cm(m){let y=q[Qe];if(!gn||!y||y.typ!=="cesta")return!1;m.preventDefault();let I=m.deltaX*(m.deltaMode===1?33:m.deltaMode===2?innerWidth:1);return am(I,m.timeStamp||performance.now())&&(ia=0),ia+=I,!na.used&&!Bt.on&&Math.abs(ia)>=24&&(na.used=!0,Ln(y.c,y.c.i+Math.sign(ia))),!0}i.addEventListener("wheel",m=>{if(!go()||m.ctrlKey)return;if(Math.abs(m.deltaX)>Math.abs(m.deltaY)){cm(m);return}let y=m.deltaY*(m.deltaMode===1?33:m.deltaMode===2?innerHeight:1),I=Math.sign(y);if(!I)return;let z=performance.now();z-Ks>250&&z-ms.do>50&&(ms.od=Ks,ms.do=z);let at=pd(y,m.timeStamp||z);if(Bt.ts=z,Bt.on){m.preventDefault(),at&&(Ae.used=!0,I===Bt.dir&&(z-Bt.t0)/Bt.D>.5&&(Bt.fronta=I));return}if(!Ae.used&&jc(cd(m.target),I)){Ae.pix=!0;return}ea(I,scrollY,kt(),!Ae.used,y,!0)&&m.preventDefault()},{passive:!1}),document.addEventListener("keydown",m=>{if(!go()||m.defaultPrevented||m.altKey||m.ctrlKey||m.metaKey)return;let y=m.key,I=m.target instanceof Element?m.target:null;if(I&&I.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])'))return;let z=0,at=0;if(y==="ArrowDown"||y==="PageDown"||y===" "&&!m.shiftKey)z=1;else if(y==="ArrowUp"||y==="PageUp"||y===" "&&m.shiftKey)z=-1;else if(y==="ArrowRight"||y==="ArrowLeft")at=y==="ArrowRight"?1:-1;else return;if(y===" "&&I&&I.closest('button, summary, [role="button"]'))return;let rt=kt(),gt=Bt.on?Bt.p1:scrollY,ve=Qo();if(gt<rt[0].lo-ve||gt>rt[rt.length-1].hi+ve)return;if(at){let rn=q[Qe];gn&&rn&&rn.typ==="cesta"&&(m.preventDefault(),Ln(rn.c,rn.c.i+at));return}if(Bt.on){m.preventDefault(),z===Bt.dir&&(performance.now()-Bt.t0)/Bt.D>.5&&(Bt.fronta=z);return}{let rn=em();if(jc(rn,z)){m.preventDefault(),rn.scrollBy({top:z*(y==="ArrowDown"||y==="ArrowUp"?100:rn.clientHeight*.75),behavior:"smooth"});return}}let{i:Pe,ve:xn}=Jt(rt,gt),ke=rt[Pe];if(xn&&(z>0?gt<ke.B-ve:gt>ke.A+ve)){m.preventDefault();let rn=y==="ArrowDown"||y==="ArrowUp"?100:.85*(innerHeight-lt);ci(z>0?Math.min(ke.B,gt+rn):Math.max(ke.A,gt-rn),.35,!0);return}ea(z,gt,rt,!0,0)&&m.preventDefault()});function lm(m){if(m-Bt.ts<180)return;let y=Math.round(scrollY);if(y===Bt.yk)return;Bt.yk=y;let I=kt(),z=Qo(),{i:at,ve:rt}=Jt(I,y);if(vr&&mo&&Bt.st!==null){let rn=I[ue(I,Bt.st)];if(y<rn.lo-z||y>rn.hi+z){ci(rn.lo,.5,!0);return}}if(rt||at===0||at>=I.length){Bt.st=y;return}let gt=I[at-1],ve=I[at],Pe=Bt.st,xn=Pe!==null&&Pe<=gt.hi+z,ke=Pe!==null&&Pe>=ve.lo-z;xn||ke?ci(xn?ve.lo:gt.hi,_e(I,at-1,at),!1):ci(y-gt.hi<ve.lo-y?gt.hi:ve.lo,.5,!0)}let sa=0,nl=null,il=!1,sl=-1;function hm(){ft.step(sa),!il&&ft.ready&&(il=!0,i.classList.add("ccs-krystaly"));let m=sa<.9;m!==nl&&(nl=m,i.classList.toggle("ccs-v-uvodu",m));let y=+(1-ae(.04,.3,sa)).toFixed(3);if(y!==sl){sl=y;for(let I of l)I.style.opacity=y,I.style.visibility=y>0?"":"hidden"}}let rl=()=>!Bt.on&&!Z.on&&!Z.busy&&!!Mt&&Mt.stoji,md=!1;function um(m){let y=t;if(y.pust(!0),y.dir<=0||Bt.on)return;let I=kt(),z=ue(I,scrollY);!q[z]||q[z].typ!=="uvod"||!I[z+1]||(Object.assign(Ae,{t:y.t||m,t0:y.t0||m,dir:1,r:[],peak:0,pad:!1,used:!0,pix:!1}),ci(I[z+1].lo,_e(I,z,z+1),!1))}let gs=!1,ra=0,Ks=performance.now();function gd(m){if(!gs)return;ra=requestAnimationFrame(gd),m-Ks>250&&(ms.od=Ks,ms.do=m),ie=m-Ks;let y=Math.min(.05,ie/1e3);Ks=m,Z.on&&!Z.ceka&&!Z.busy&&(Z.el+=zt()),Bt.on?om(m):(J||!vr)&&lm(m),Bi(m),t&&!t.hotovo&&um(m);{let at=rl();at!==md&&(md=at,i.classList.toggle("ccs-mapa-stoji",at))}if(dn){dn=!1;{let at=kt(),rt=ue(at,Bt.on?Bt.p1:scrollY);rt!==Qe&&sd(rt);let gt=Tt(q[rt]);Ne=gt.reg,Ne===Mt.idx&&(hn=gt.SQ,Ie=gt.KD),sm(gt.SQ),ft&&!J&&q[0].typ==="uvod"&&at.length>1&&(sa=de((scrollY-at[0].lo)/Math.max(1,at[1].lo-at[0].lo)))}Mt&&Mt.flyU<.2&&(_=!0)}if(ft&&!J&&hm(),Z.busy)return;Z.on?Ne===Mt.idx&&lo(m):Ne!==Mt.idx&&!(R[Ne].chyba>m)&&Ko(m);let I=0;Mt.frame(m,y);let z=0;Ie&&!Z.on&&Mt.klid&&m-Bt.ts>600&&Jc(),Z.snap===1&&(Z.snap=2,Zo(),setTimeout($o,0))}let xo=(()=>{let m=location.hash&&decodeURIComponent(location.hash.slice(1)),y=m&&m.startsWith("ccs-")?dd(m):null;if(y){let z=y.getBoundingClientRect();if(z.bottom>lt&&z.top<innerHeight)return{el:y,odkaz:!0}}if(scrollY<4)return null;let I=[...i.querySelectorAll(".ccs-uvod, .ccs-prehled, .ccs-karta")].find(z=>z.getBoundingClientRect().bottom>lt+1);return I?{el:I,y:I.getBoundingClientRect().top}:null})(),ol=Ve("div",{class:"ccs-svet-obsah"});(o||a).before(oe);let al=(m,y)=>{let I=Ve("div",{class:"ccs-patro ccs-patro-"+y});return m.before(I),I.append(m),I},xd=al(a,"prehled");o&&q.push({el:o,akt:o,typ:"uvod"}),q.push({el:xd,akt:a,typ:"prehled"});for(let m of R){q.push({el:al(m.karta,"region"),akt:m.karta,typ:"region",R:m});let y=0;for(let I of m.CESTY){let z=I.sec.querySelector(".ccs-balicek-ovl");Object.assign(I,{R:m,base:y,karty:[I.karta,...I.mista],i:0,vstup:null,ovl:z,sipL:z&&z.querySelector(".ccs-sip-l"),sipR:z&&z.querySelector(".ccs-sip-r")}),y+=I.karty.length,nt.push(I);for(let at of I.karty)X.set(at,I);pe&&I.sec.append(pe.cloneNode(!0)),q.push({el:I.sec,akt:I.sec,typ:"cesta",R:m,c:I})}m.BANDN=y,m.kamdal&&q.push({el:al(m.kamdal,"kamdal"),akt:m.kamdal,typ:"kamdal",R:m})}{let m=i.querySelector(".ccs-zaver");m&&q.push({el:m,akt:m,typ:"zaver"})}ol.append(...o?[o]:[],xd,r,...d),h&&oe.append(h),oe.append(Me,ol),J&&o&&oe.before(o),(ft||pt)&&i.classList.add("ccs-v-uvodu"),i.classList.add("ccs-mapa-on");function dm(m){if(J=m,Bt.on=!1,Bt.fronta=0,o&&(m?oe.before(o):ol.prepend(o)),m&&pt&&(pt.zastav(),pt=null),m){i.classList.remove("ccs-krystaly","ccs-v-uvodu"),nl=null,il=!1,sl=-1;for(let y of l)y.style.opacity=y.style.visibility="";ft&&ft.step(1)}else!ft&&!pt&&c&&(ft=qo(i,c,et));for(let y of po)y.scrollTop&&(y.scrollTop=0),y.classList.remove("ccs-vic","ccs-cist-tma");qs=ps=null,jo=Qe,Xs(-1),te(!0),zs=!1}function oa(){if(E)return;id()!==J&&dm(!J),D=Math.max(1,Me.clientWidth),Xt=Math.max(1,Me.clientHeight),lt=parseFloat(getComputedStyle(Me).top)||0,bt=J?8:C(D),oe.style.setProperty("--ccs-ol",bt+"px");let m=!J||Qe>=0&&(()=>{let y=kt()[Qe];return!!y&&scrollY>=y.lo-2&&scrollY<=y.hi+2})();if(u.style.setProperty("--ccs-vh",innerHeight+"px"),o){let y=o.getBoundingClientRect().top+scrollY,I=y<innerHeight*.4?innerHeight-Math.max(y,lt):innerHeight-lt;u.style.setProperty("--ccs-uvod-h",Math.round(Math.max(J?400:480,I))+"px")}if(J)St=null,ne=8;else if(h){let y=h.getBoundingClientRect(),I=Me.getBoundingClientRect(),z=(parseFloat(getComputedStyle(h).top)||lt)-lt;St=[y.left-I.left,z,y.right-I.left,z+y.height],ne=Math.round(St[3]+10)}if(wt=J?Xt:0,oe.style.setProperty("--ccs-sl",Se(D)+"px"),oe.style.setProperty("--ccs-top",ne+"px"),oe.style.setProperty("--ccs-volno",Be()+"px"),k.setSize(D,Xt,!1),ft&&!J&&ft.layout(D,Xt),Mt&&Mt.measure(),In(),m&&gs&&!Bt.on&&Qe>=0){let y=kt()[Qe];y&&(scrollY<y.lo-2||scrollY>y.hi+2)&&(Ys(y.lo),Bt.st=y.lo)}if(jo>=0){let y=kt(),I=gs&&y[jo];jo=-1,I&&scrollY>=y[0].lo-2&&scrollY<=y[y.length-1].hi+2&&(Ys(I.lo),Bt.st=I.lo)}dn=!0,_=!0}let vd=new ResizeObserver(oa);if(vd.observe(Me),h&&vd.observe(h),te(!0),oa(),xo)if(xo.odkaz)tl(xo.el,!0);else{scrollBy(0,xo.el.getBoundingClientRect().top-xo.y);let m=kt(),y=ue(m,scrollY);t&&q[y]&&q[y].typ==="uvod"&&scrollY>m[y].lo+4?t.dir=1:Ys(m[y].lo)}{{let y=kt(),I=ue(y,scrollY);sd(I);let z=Tt(q[I]);Ne=z.reg,hn=z.SQ,Ie=z.KD,gi=!1}let m=Ne;try{let y=m===Wt?Qt:await P(R[m]),I=Vs(R[m],y);await I.zahratAsync(),Mt=I,Mt.measure(),Mt.start(null)}catch(y){throw Xs(-1),te(!1),i.classList.remove("ccs-v-kamdal","ccs-krystaly","ccs-v-uvodu"),y}j(m),it(m)}let _d=()=>{dn=!0,Bt.ts=performance.now()};addEventListener("scroll",_d,{passive:!0}),addEventListener("resize",()=>{_d(),id()!==J?oa():requestAnimationFrame(oa)},{passive:!0}),document.fonts&&document.fonts.ready.then(()=>{_=!0,In()}),pt&&(J?pt.zastav():(ft=pt,ft.presun(et),ft.layout(D,Xt)),pt=null);let yd=!1,Md=()=>{let m=yd&&!document.hidden&&!E;m!==gs&&(gs=m,m?(Ks=performance.now(),_=!0,dn=!0,ra=requestAnimationFrame(gd)):cancelAnimationFrame(ra))};new IntersectionObserver(m=>{yd=m[m.length-1].isIntersecting,Md()},{rootMargin:"100px 0px"}).observe(oe),document.addEventListener("visibilitychange",Md)}var NM="vzhuru-do-rakouska";var OM='a[href], button, summary, [role="button"], input, select, textarea, [data-ccs-misto]';function Jp(i){let t=i.dataset.embedId||NM,e=[...i.querySelectorAll(".ccs-prehled, .ccs-karta-region, .ccs-cesta, .ccs-kamdal")],n=e.length,s={},r=new Set,a=0,o=0,c=-1,l=0,h=!1,u=!1,f=()=>performance.now(),x=P=>Math.max(0,Math.round((f()-P)/100)/10),v=P=>{try{let j=window.dataLayer;j&&typeof j.push=="function"&&j.push({...P,embed_id:t})}catch{}},S=()=>{s.v||(s.v=1,a=f(),v({event:"cc_embed_view"}))},p=()=>{if(s.i)return;s.i=1,o=f();let P={event:"cc_embed_interact"};s.v&&(P.seconds_to_interact=x(a)),v(P)},d=()=>{if(s.c)return;s.c=1;let P={event:"cc_embed_complete"};s.i?P.seconds=x(o):s.v&&(P.seconds=x(a)),v(P)},R=()=>parseFloat(getComputedStyle(i).getPropertyValue("--cc-header-h"))||0;function L(P){let j=i.querySelector(".ccs-aktivni:is(.ccs-uvod, .ccs-prehled, .ccs-karta-region, .ccs-cesta, .ccs-kamdal, .ccs-zaver)");if(j)return e.indexOf(j);let $=P+(innerHeight-P)/2;for(let it=0;it<n;it++){let lt=e[it].getBoundingClientRect();if(lt.height>0&&lt.top<=$&&lt.bottom>$)return it}return-1}function T(){l=0;let P=L(R());if(P!==c){Y(P);return}P<0||r.has(P)||(r.add(P),v({event:"cc_embed_step",step:P+1,steps_total:n}),P===n-1&&(h=!0),h&&r.size>=3&&d())}function Y(P){c=P,clearTimeout(l),l=P>=0&&!r.has(P)?setTimeout(T,700):0}function O(){u=!1;let P=R(),j=innerHeight-P;if(j<=0)return;if(!s.v){let it=i.getBoundingClientRect();Math.min(it.bottom,innerHeight)-Math.max(it.top,P)>=.3*Math.min(j,it.height)&&S()}let $=L(P);$!==c&&Y($)}let F=()=>{u||(u=!0,requestAnimationFrame(O))};addEventListener("scroll",F,{passive:!0}),addEventListener("resize",F,{passive:!0}),document.readyState==="complete"?F():addEventListener("load",F,{once:!0}),F();let G=null,A=P=>{if(P.type==="pointerdown"&&(G=P.pointerType==="mouse"?null:[P.clientX,P.clientY]),s.i||!(P.target instanceof Element))return;let j=P.target.closest(OM);!j||!i.contains(j)||P.type==="keydown"&&!(P.key==="Enter"||P.key===" "&&!j.matches("a[href]"))||P.type==="pointerdown"&&(P.pointerType!=="mouse"||P.button)||P.type==="pointerup"&&P.pointerType!=="mouse"&&G&&Math.hypot(P.clientX-G[0],P.clientY-G[1])>10||p()};for(let P of["pointerdown","pointerup","click","keydown"])i.addEventListener(P,A,!0);i.addEventListener("ccs-akce",p);let w=P=>{if(P.type==="auxclick"&&P.button!==1)return;let j=P.target instanceof Element&&P.target.closest("a[href]");if(!j||!i.contains(j))return;let $;try{$=new URL(j.href,location.href)}catch{return}!/^https?:$/.test($.protocol)||$.host===location.host||(p(),v({event:"cc_embed_link",link_url:$.href}))};i.addEventListener("click",w,!0),i.addEventListener("auxclick",w,!0)}var jp=document.querySelector(".cc-special");jp&&FM(jp);function FM(i){i.classList.add("ccs-js"),WM(i),XM(i),GM(i),qM(i),YM(i);try{Jp(i)}catch(n){console.error("Vzh\u016Fru do Rakouska: m\u011B\u0159en\xED se nespustilo",n)}let t=kM(i),e=VM(i);zM(()=>{if(!HM()){t.pust(!1),i.classList.add("ccs-bez-mapy");return}$p(i,t,e).catch(n=>{t.pust(!1),console.error("Vzh\u016Fru do Rakouska: mapa se nespustila",n),i.classList.remove("ccs-mapa-on"),i.classList.add("ccs-bez-mapy")})})}var BM=1500;function kM(i){let t=i.querySelector(".ccs-uvod"),e={dir:0,dy:0,t:0,t0:0,hotovo:!1,cas:0,pust(){}};if(!t||matchMedia("(prefers-reduced-motion: reduce)").matches)return e.hotovo=!0,e;let n=()=>{let o=t.getBoundingClientRect();return o.top>-4&&o.top<innerHeight*.5},s=(o,c)=>{o.preventDefault(),e.dir=1,e.dy+=c,e.cas||(e.cas=setTimeout(()=>e.pust(!1),BM));let l=o.timeStamp||performance.now();e.t0||(e.t0=l),e.t=l},r=o=>{e.hotovo||o.ctrlKey||o.deltaY<=0||Math.abs(o.deltaX)>Math.abs(o.deltaY)||!n()||s(o,o.deltaY*(o.deltaMode===1?33:o.deltaMode===2?innerHeight:1))},a=o=>{e.hotovo||o.defaultPrevented||o.altKey||o.ctrlKey||o.metaKey||o.target instanceof Element&&o.target.closest("input, textarea, select, button, summary, [contenteditable]")||(o.key==="ArrowDown"||o.key==="PageDown"||o.key===" "&&!o.shiftKey)&&n()&&s(o,innerHeight*.8)};return i.addEventListener("wheel",r,{passive:!1}),document.addEventListener("keydown",a),e.pust=o=>{e.hotovo||(e.hotovo=!0,clearTimeout(e.cas),i.removeEventListener("wheel",r),document.removeEventListener("keydown",a),!o&&e.dy&&(scrollBy(0,e.dy),e.dir=0,e.dy=0))},e}function zM(i){let t=!1,e=()=>{t||(t=!0,i())},n=()=>{requestAnimationFrame(()=>setTimeout(e,0)),setTimeout(e,500)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",n,{once:!0}):n()}function VM(i){let t=i.querySelector(".ccs-uvod .ccs-uvod-foto img");if(!t||matchMedia("(prefers-reduced-motion: reduce)").matches||matchMedia("(max-width: 719px)").matches)return null;try{let e=qo(i,t,null);return e.samostatne(),e}catch(e){return console.error("Vzh\u016Fru do Rakouska: sn\xEDh v \xFAvodu se nespustil",e),null}}function HM(){if(matchMedia("(prefers-reduced-motion: reduce)").matches||typeof createImageBitmap!="function")return!1;try{let i=document.createElement("canvas").getContext("webgl2");if(!i)return!1;let t=i.getExtension("WEBGL_lose_context");return t&&t.loseContext(),!0}catch{return!1}}function GM(i){let t=[...i.querySelectorAll(".ccs-cisla")];if(!t.length)return;let e=s=>{s.classList.remove("ccs-cisla-2");let r=[...s.querySelectorAll("li > span")].some(a=>a.offsetHeight>parseFloat(getComputedStyle(a).lineHeight)*1.5);s.classList.toggle("ccs-cisla-2",r)},n=()=>t.forEach(e);if(n(),document.fonts&&document.fonts.ready.then(n),"ResizeObserver"in window){let s=new WeakMap,r=new ResizeObserver(a=>{for(let o of a){let c=Math.round(o.contentRect.width);s.get(o.target)!==c&&(s.set(o.target,c),e(o.target))}});t.forEach(a=>r.observe(a))}else addEventListener("resize",n,{passive:!0})}function WM(i){for(let t of i.querySelectorAll("[data-ccs-sbalit]")){let e=t.querySelector(".ccs-box-t"),n=t.querySelector(".ccs-sbal-tx");if(!e||!n||!n.id)continue;let s=document.createElement("span");s.className="ccs-sbal-sip",s.setAttribute("aria-hidden","true"),s.innerHTML='<svg class="ccs-ik" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6"/></svg>',t.append(s),t.classList.add("ccs-sbal"),e.tabIndex=0,e.setAttribute("role","button"),e.setAttribute("aria-expanded","false"),e.setAttribute("aria-controls",n.id);let r=()=>{let a=!t.classList.contains("ccs-otevreno");n.style.maxHeight=n.offsetHeight+"px",t.classList.toggle("ccs-otevreno",a),e.setAttribute("aria-expanded",String(a)),n.offsetHeight,n.style.maxHeight=a?n.scrollHeight+"px":""};t.addEventListener("click",a=>{a.target.closest("a")||r()}),e.addEventListener("keydown",a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),a.stopPropagation(),r())})}}function XM(i){for(let t of i.querySelectorAll("a[data-ccs-video]"))t.setAttribute("aria-expanded","false"),t.addEventListener("click",e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;e.preventDefault();let n=t.nextElementSibling;if(n&&n.classList.contains("ccs-video")){n.remove(),t.setAttribute("aria-expanded","false");return}let s=document.createElement("div");s.className="ccs-video";let r=document.createElement("iframe");r.src=t.dataset.ccsVideo,r.title=t.textContent.trim(),r.loading="lazy",r.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",r.allowFullscreen=!0,r.referrerPolicy="strict-origin-when-cross-origin",s.append(r),t.after(s),t.setAttribute("aria-expanded","true");let a=t.closest(".ccs-karta");if(a&&a.scrollHeight>a.clientHeight+1){let o=a.getBoundingClientRect(),c=s.getBoundingClientRect(),l=c.bottom-o.bottom+60;l>0&&a.scrollBy({top:Math.min(l,c.top-o.top-8),behavior:"smooth"})}})}function qM(i){if(!("MutationObserver"in window)||!("IntersectionObserver"in window))return;let t=matchMedia("(prefers-reduced-motion: reduce)"),e=new WeakMap,n=new WeakSet,s=c=>c.classList.contains("ccs-aktivni"),r=c=>{if(n.has(c)||c.classList.contains("ccs-dl-hop")||!s(c)||!e.get(c)||t.matches)return;let l=c.querySelector(".ccs-dve"),h=performance.now(),u=null,f=0,x=h;n.add(c);let v=S=>{if(!s(c)||!e.get(c)){n.delete(c);return}let p=l.getBoundingClientRect().top;u!==null&&Math.abs(p-u)<.5?f++:(f=0,x=S),u=p;let d=!i.classList.contains("ccs-mapa-on")||i.classList.contains("ccs-mapa-stoji");if((f<2||S-x<120||!d)&&S-h<8e3){requestAnimationFrame(v);return}n.delete(c),c.classList.add("ccs-dl-hop")};requestAnimationFrame(v)},a=new IntersectionObserver(c=>{for(let l of c){let h=l.target.closest(".ccs-karta-region");e.set(h,l.intersectionRatio>=.95),r(h)}},{threshold:[0,.95]}),o=new MutationObserver(c=>{for(let l of c){let h=l.target;s(h)?r(h):h.classList.contains("ccs-dl-hop")&&h.classList.remove("ccs-dl-hop")}});for(let c of i.querySelectorAll("article.ccs-karta-region")){let l=c.querySelector(".ccs-dve");!l||!l.querySelector("a.ccs-dlazdice")||(a.observe(l),o.observe(c,{attributes:!0,attributeFilter:["class"]}))}}function YM(i){let t=i.querySelector(".ccs-uvod-foto"),e=i.querySelector(".ccs-uvod-box"),n=i.querySelector(".ccs-uvod");if(!t||!e||!n||!t.querySelector(".ccs-kredit")||!("ResizeObserver"in window))return;let s=matchMedia("(max-width: 719px)"),r=()=>{if(!s.matches){t.style.removeProperty("--ccs-kr-b");return}let o=t.getBoundingClientRect(),c=e.getBoundingClientRect();o.height&&t.style.setProperty("--ccs-kr-b",Math.round(Math.max(10,Math.min(o.height-32,o.bottom-c.top+10)))+"px")},a=new ResizeObserver(r);a.observe(n),a.observe(e),s.addEventListener&&s.addEventListener("change",r),r()}
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
