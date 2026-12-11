var tg=0,Yd=1,eg=2;var Lc=1,ng=2,ns=3,Ds=0,Wn=1,Li=2,Is=0,Yr=1,Kd=2,Zd=3,$d=4,ig=5,sr=100,sg=101,rg=102,og=103,ag=104,cg=200,lg=201,hg=202,ug=203,ah=204,ch=205,dg=206,fg=207,pg=208,mg=209,gg=210,xg=211,_g=212,vg=213,yg=214,lh=0,hh=1,uh=2,Jr=3,dh=4,fh=5,ph=6,mh=7,sp=0,Mg=1,Sg=2,Ls=0,bg=1,Eg=2,wg=3,Eu=4,Tg=5,Ag=6,Rg=7;var rp=300,jr=301,Qr=302,gh=303,xh=304,Dc=306,_h=1e3,or=1001,vh=1002,mi=1003,Cg=1004;var _a=1005;var bi=1006,Il=1007;var ss=1008;var cs=1009,op=1010,ap=1011,Uo=1012,wu=1013,ar=1014,Hi=1015,ko=1016,Tu=1017,Au=1018,to=1020,cp=35902,lp=1021,hp=1022,pi=1023,up=1024,dp=1025,Kr=1026,eo=1027,Ru=1028,Cu=1029,fp=1030,Pu=1031;var Iu=1033,Ya=33776,Ka=33777,Za=33778,$a=33779,yh=35840,Mh=35841,Sh=35842,bh=35843,Eh=36196,wh=37492,Th=37496,Ah=37808,Rh=37809,Ch=37810,Ph=37811,Ih=37812,Lh=37813,Dh=37814,Uh=37815,Nh=37816,Oh=37817,Fh=37818,Bh=37819,kh=37820,zh=37821,Ja=36492,Vh=36494,Hh=36495,pp=36283,Gh=36284,Wh=36285,Xh=36286;var ja=2300,qh=2301,Ll=2302,Jd=2400,jd=2401,Qd=2402;var Pg=3200,Ig=3201;var mp=0,Lg=1,Di="",Hn="srgb",so="srgb-linear",Uc="linear",rn="srgb";var Ar=7680;var tf=519,Dg=512,Ug=513,Ng=514,gp=515,Og=516,Fg=517,Bg=518,kg=519,Yh=35044;var ef="300 es",rs=2e3,Qa=2001,Us=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nf=1234567,Io=Math.PI/180,No=180/Math.PI;function os(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]+"-"+zn[t&255]+zn[t>>8&255]+"-"+zn[t>>16&15|64]+zn[t>>24&255]+"-"+zn[e&63|128]+zn[e>>8&255]+"-"+zn[e>>16&255]+zn[e>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function Gn(i,t,e){return Math.max(t,Math.min(e,i))}function Lu(i,t){return(i%t+t)%t}function zg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Vg(i,t,e){return i!==t?(e-i)/(t-i):0}function Lo(i,t,e){return(1-e)*i+e*t}function Hg(i,t,e,n){return Lo(i,t,1-Math.exp(-e*n))}function Gg(i,t=1){return t-Math.abs(Lu(i,t*2)-t)}function Wg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Xg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function qg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Yg(i,t){return i+Math.random()*(t-i)}function Kg(i){return i*(.5-Math.random())}function Zg(i){i!==void 0&&(nf=i);let t=nf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $g(i){return i*Io}function Jg(i){return i*No}function jg(i){return(i&i-1)===0&&i!==0}function Qg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function t0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function e0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),x=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*d,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*d,a*l);break;case"ZXZ":i.set(c*d,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*_,c*x,a*l);break;case"YXY":i.set(c*x,a*h,c*_,a*l);break;case"ZYZ":i.set(c*_,c*x,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ui(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var xp={DEG2RAD:Io,RAD2DEG:No,generateUUID:os,clamp:Gn,euclideanModulo:Lu,mapLinear:zg,inverseLerp:Vg,lerp:Lo,damp:Hg,pingpong:Gg,smoothstep:Wg,smootherstep:Xg,randInt:qg,randFloat:Yg,randFloatSpread:Kg,seededRandom:Zg,degToRad:$g,radToDeg:Jg,isPowerOfTwo:jg,ceilPowerOfTwo:Qg,floorPowerOfTwo:t0,setQuaternionFromProperEuler:e0,normalize:je,denormalize:Ui},ve=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Me=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],x=n[5],_=n[8],S=s[0],g=s[3],u=s[6],I=s[1],P=s[4],T=s[7],Z=s[2],N=s[5],O=s[8];return r[0]=o*S+a*I+c*Z,r[3]=o*g+a*P+c*N,r[6]=o*u+a*T+c*O,r[1]=l*S+h*I+d*Z,r[4]=l*g+h*P+d*N,r[7]=l*u+h*T+d*O,r[2]=f*S+x*I+_*Z,r[5]=f*g+x*P+_*N,r[8]=f*u+x*T+_*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,f=a*c-h*r,x=l*r-o*c,_=e*d+n*f+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=d*S,t[1]=(s*l-h*n)*S,t[2]=(a*n-s*o)*S,t[3]=f*S,t[4]=(h*e-s*c)*S,t[5]=(s*r-a*e)*S,t[6]=x*S,t[7]=(n*c-l*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Dl.makeScale(t,e)),this}rotate(t){return this.premultiply(Dl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Dl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dl=new Me;function _p(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function tc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function n0(){let i=tc("canvas");return i.style.display="block",i}var sf={};function Co(i){i in sf||(sf[i]=!0,console.warn(i))}function i0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function s0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function r0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ve={enabled:!0,workingColorSpace:so,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===rn&&(i.r=as(i.r),i.g=as(i.g),i.b=as(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===rn&&(i.r=Zr(i.r),i.g=Zr(i.g),i.b=Zr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Di?Uc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rf=[.64,.33,.3,.6,.15,.06],of=[.2126,.7152,.0722],af=[.3127,.329],cf=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lf=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ve.define({[so]:{primaries:rf,whitePoint:af,transfer:Uc,toXYZ:cf,fromXYZ:lf,luminanceCoefficients:of,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:rf,whitePoint:af,transfer:rn,toXYZ:cf,fromXYZ:lf,luminanceCoefficients:of,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}});var Rr,Kh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Rr===void 0&&(Rr=tc("canvas")),Rr.width=t.width,Rr.height=t.height;let n=Rr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Rr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=as(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(as(e[n]/255)*255):e[n]=as(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},o0=0,ec=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=os(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ul(s[o].image)):r.push(Ul(s[o]))}else r=Ul(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var a0=0,Xn=class i extends Us{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=or,s=or,r=bi,o=ss,a=pi,c=cs,l=i.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=os(),this.name="",this.source=new ec(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _h:t.x=t.x-Math.floor(t.x);break;case or:t.x=t.x<0?0:1;break;case vh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _h:t.y=t.y-Math.floor(t.y);break;case or:t.y=t.y<0?0:1;break;case vh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=rp;Xn.DEFAULT_ANISOTROPY=1;var He=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],x=c[5],_=c[9],S=c[2],g=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-S)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+S)<.1&&Math.abs(_+g)<.1&&Math.abs(l+x+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(l+1)/2,T=(x+1)/2,Z=(u+1)/2,N=(h+f)/4,O=(d+S)/4,z=(_+g)/4;return P>T&&P>Z?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=N/n,r=O/n):T>Z?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=N/s,r=z/s):Z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(Z),n=O/r,s=z/r),this.set(n,s,r,e),this}let I=Math.sqrt((g-_)*(g-_)+(d-S)*(d-S)+(f-h)*(f-h));return Math.abs(I)<.001&&(I=1),this.x=(g-_)/I,this.y=(d-S)/I,this.z=(f-h)/I,this.w=Math.acos((l+x+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zh=class extends Us{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Xn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ec(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ls=class extends Zh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},nc=class extends Xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mi,this.minFilter=mi,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $h=class extends Xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mi,this.minFilter=mi,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ns=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],x=r[o+1],_=r[o+2],S=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=x,t[e+2]=_,t[e+3]=S;return}if(d!==S||c!==f||l!==x||h!==_){let g=1-a,u=c*f+l*x+h*_+d*S,I=u>=0?1:-1,P=1-u*u;if(P>Number.EPSILON){let Z=Math.sqrt(P),N=Math.atan2(Z,u*I);g=Math.sin(g*N)/Z,a=Math.sin(a*N)/Z}let T=a*I;if(c=c*g+f*T,l=l*g+x*T,h=h*g+_*T,d=d*g+S*T,g===1-a){let Z=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=Z,l*=Z,h*=Z,d*=Z}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],f=r[o+1],x=r[o+2],_=r[o+3];return t[e]=a*_+h*d+c*x-l*f,t[e+1]=c*_+h*f+l*d-a*x,t[e+2]=l*_+h*x+a*f-c*d,t[e+3]=h*_-a*d-c*f-l*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),f=c(n/2),x=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=f*h*d+l*x*_,this._y=l*x*d-f*h*_,this._z=l*h*_+f*x*d,this._w=l*h*d-f*x*_;break;case"YXZ":this._x=f*h*d+l*x*_,this._y=l*x*d-f*h*_,this._z=l*h*_-f*x*d,this._w=l*h*d+f*x*_;break;case"ZXY":this._x=f*h*d-l*x*_,this._y=l*x*d+f*h*_,this._z=l*h*_+f*x*d,this._w=l*h*d-f*x*_;break;case"ZYX":this._x=f*h*d-l*x*_,this._y=l*x*d+f*h*_,this._z=l*h*_-f*x*d,this._w=l*h*d+f*x*_;break;case"YZX":this._x=f*h*d+l*x*_,this._y=l*x*d+f*h*_,this._z=l*h*_-f*x*d,this._w=l*h*d-f*x*_;break;case"XZY":this._x=f*h*d-l*x*_,this._y=l*x*d-f*h*_,this._z=l*h*_+f*x*d,this._w=l*h*d+f*x*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let x=.5/Math.sqrt(f+1);this._w=.25/x,this._x=(h-c)*x,this._y=(r-l)*x,this._z=(o-s)*x}else if(n>a&&n>d){let x=2*Math.sqrt(1+n-a-d);this._w=(h-c)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+l)/x}else if(a>d){let x=2*Math.sqrt(1+a-n-d);this._w=(r-l)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(c+h)/x}else{let x=2*Math.sqrt(1+d-n-a);this._w=(o-s)/x,this._x=(r+l)/x,this._y=(c+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let x=1-e;return this._w=x*o+e*this._w,this._x=x*n+e*this._x,this._y=x*s+e*this._y,this._z=x*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nl.copy(this).projectOnVector(t),this.sub(Nl)}reflect(t){return this.sub(Nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nl=new H,hf=new Ns,oi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ci):Ci.fromBufferAttribute(r,o),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yo),ya.subVectors(this.max,yo),Cr.subVectors(t.a,yo),Pr.subVectors(t.b,yo),Ir.subVectors(t.c,yo),bs.subVectors(Pr,Cr),Es.subVectors(Ir,Pr),Js.subVectors(Cr,Ir);let e=[0,-bs.z,bs.y,0,-Es.z,Es.y,0,-Js.z,Js.y,bs.z,0,-bs.x,Es.z,0,-Es.x,Js.z,0,-Js.x,-bs.y,bs.x,0,-Es.y,Es.x,0,-Js.y,Js.x,0];return!Ol(e,Cr,Pr,Ir,ya)||(e=[1,0,0,0,1,0,0,0,1],!Ol(e,Cr,Pr,Ir,ya))?!1:(Ma.crossVectors(bs,Es),e=[Ma.x,Ma.y,Ma.z],Ol(e,Cr,Pr,Ir,ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ji=[new H,new H,new H,new H,new H,new H,new H,new H],Ci=new H,va=new oi,Cr=new H,Pr=new H,Ir=new H,bs=new H,Es=new H,Js=new H,yo=new H,ya=new H,Ma=new H,js=new H;function Ol(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){js.fromArray(i,r);let a=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),c=t.dot(js),l=e.dot(js),h=n.dot(js);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var c0=new oi,Mo=new H,Fl=new H,Ei=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):c0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mo.subVectors(t,this.center);let e=Mo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Mo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mo.copy(t.center).add(Fl)),this.expandByPoint(Mo.copy(t.center).sub(Fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ji=new H,Bl=new H,Sa=new H,ws=new H,kl=new H,ba=new H,zl=new H,ic=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Bl.copy(t).add(e).multiplyScalar(.5),Sa.copy(e).sub(t).normalize(),ws.copy(this.origin).sub(Bl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Sa),a=ws.dot(this.direction),c=-ws.dot(Sa),l=ws.lengthSq(),h=Math.abs(1-o*o),d,f,x,_;if(h>0)if(d=o*c-a,f=o*a-c,_=r*h,d>=0)if(f>=-_)if(f<=_){let S=1/h;d*=S,f*=S,x=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),x=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),x=-d*d+f*(f+2*c)+l;else f<=-_?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),x=-d*d+f*(f+2*c)+l):f<=_?(d=0,f=Math.min(Math.max(-r,-c),r),x=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),x=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),x=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Bl).addScaledVector(Sa,f),x}intersectSphere(t,e){ji.subVectors(t.center,this.origin);let n=ji.dot(this.direction),s=ji.dot(ji)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,n,s,r){kl.subVectors(e,t),ba.subVectors(n,t),zl.crossVectors(kl,ba);let o=this.direction.dot(zl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ws.subVectors(this.origin,t);let c=a*this.direction.dot(ba.crossVectors(ws,ba));if(c<0)return null;let l=a*this.direction.dot(kl.cross(ws));if(l<0||c+l>o)return null;let h=-a*ws.dot(zl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class i{constructor(t,e,n,s,r,o,a,c,l,h,d,f,x,_,S,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,f,x,_,S,g)}set(t,e,n,s,r,o,a,c,l,h,d,f,x,_,S,g){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=x,u[7]=_,u[11]=S,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Lr.setFromMatrixColumn(t,0).length(),r=1/Lr.setFromMatrixColumn(t,1).length(),o=1/Lr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,x=o*d,_=a*h,S=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=x+_*l,e[5]=f-S*l,e[9]=-a*c,e[2]=S-f*l,e[6]=_+x*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,x=c*d,_=l*h,S=l*d;e[0]=f+S*a,e[4]=_*a-x,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=x*a-_,e[6]=S+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,x=c*d,_=l*h,S=l*d;e[0]=f-S*a,e[4]=-o*d,e[8]=_+x*a,e[1]=x+_*a,e[5]=o*h,e[9]=S-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,x=o*d,_=a*h,S=a*d;e[0]=c*h,e[4]=_*l-x,e[8]=f*l+S,e[1]=c*d,e[5]=S*l+f,e[9]=x*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,x=o*l,_=a*c,S=a*l;e[0]=c*h,e[4]=S-f*d,e[8]=_*d+x,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=x*d+_,e[10]=f-S*d}else if(t.order==="XZY"){let f=o*c,x=o*l,_=a*c,S=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+S,e[5]=o*h,e[9]=x*d-_,e[2]=_*d-x,e[6]=a*h,e[10]=S*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(l0,t,h0)}lookAt(t,e,n){let s=this.elements;return di.subVectors(t,e),di.lengthSq()===0&&(di.z=1),di.normalize(),Ts.crossVectors(n,di),Ts.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Ts.crossVectors(n,di)),Ts.normalize(),Ea.crossVectors(di,Ts),s[0]=Ts.x,s[4]=Ea.x,s[8]=di.x,s[1]=Ts.y,s[5]=Ea.y,s[9]=di.y,s[2]=Ts.z,s[6]=Ea.z,s[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],x=n[13],_=n[2],S=n[6],g=n[10],u=n[14],I=n[3],P=n[7],T=n[11],Z=n[15],N=s[0],O=s[4],z=s[8],A=s[12],E=s[1],L=s[5],tt=s[9],j=s[13],it=s[2],U=s[6],q=s[10],st=s[14],$=s[3],Mt=s[7],mt=s[11],Wt=s[15];return r[0]=o*N+a*E+c*it+l*$,r[4]=o*O+a*L+c*U+l*Mt,r[8]=o*z+a*tt+c*q+l*mt,r[12]=o*A+a*j+c*st+l*Wt,r[1]=h*N+d*E+f*it+x*$,r[5]=h*O+d*L+f*U+x*Mt,r[9]=h*z+d*tt+f*q+x*mt,r[13]=h*A+d*j+f*st+x*Wt,r[2]=_*N+S*E+g*it+u*$,r[6]=_*O+S*L+g*U+u*Mt,r[10]=_*z+S*tt+g*q+u*mt,r[14]=_*A+S*j+g*st+u*Wt,r[3]=I*N+P*E+T*it+Z*$,r[7]=I*O+P*L+T*U+Z*Mt,r[11]=I*z+P*tt+T*q+Z*mt,r[15]=I*A+P*j+T*st+Z*Wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],x=t[14],_=t[3],S=t[7],g=t[11],u=t[15];return _*(+r*c*d-s*l*d-r*a*f+n*l*f+s*a*x-n*c*x)+S*(+e*c*x-e*l*f+r*o*f-s*o*x+s*l*h-r*c*h)+g*(+e*l*d-e*a*x-r*o*d+n*o*x+r*a*h-n*l*h)+u*(-s*a*h-e*c*d+e*a*f+s*o*d-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],x=t[11],_=t[12],S=t[13],g=t[14],u=t[15],I=d*g*l-S*f*l+S*c*x-a*g*x-d*c*u+a*f*u,P=_*f*l-h*g*l-_*c*x+o*g*x+h*c*u-o*f*u,T=h*S*l-_*d*l+_*a*x-o*S*x-h*a*u+o*d*u,Z=_*d*c-h*S*c-_*a*f+o*S*f+h*a*g-o*d*g,N=e*I+n*P+s*T+r*Z;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/N;return t[0]=I*O,t[1]=(S*f*r-d*g*r-S*s*x+n*g*x+d*s*u-n*f*u)*O,t[2]=(a*g*r-S*c*r+S*s*l-n*g*l-a*s*u+n*c*u)*O,t[3]=(d*c*r-a*f*r-d*s*l+n*f*l+a*s*x-n*c*x)*O,t[4]=P*O,t[5]=(h*g*r-_*f*r+_*s*x-e*g*x-h*s*u+e*f*u)*O,t[6]=(_*c*r-o*g*r-_*s*l+e*g*l+o*s*u-e*c*u)*O,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*x+e*c*x)*O,t[8]=T*O,t[9]=(_*d*r-h*S*r-_*n*x+e*S*x+h*n*u-e*d*u)*O,t[10]=(o*S*r-_*a*r+_*n*l-e*S*l-o*n*u+e*a*u)*O,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*x-e*a*x)*O,t[12]=Z*O,t[13]=(h*S*s-_*d*s+_*n*f-e*S*f-h*n*g+e*d*g)*O,t[14]=(_*a*s-o*S*s-_*n*c+e*S*c+o*n*g-e*a*g)*O,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*f+e*a*f)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,f=r*l,x=r*h,_=r*d,S=o*h,g=o*d,u=a*d,I=c*l,P=c*h,T=c*d,Z=n.x,N=n.y,O=n.z;return s[0]=(1-(S+u))*Z,s[1]=(x+T)*Z,s[2]=(_-P)*Z,s[3]=0,s[4]=(x-T)*N,s[5]=(1-(f+u))*N,s[6]=(g+I)*N,s[7]=0,s[8]=(_+P)*O,s[9]=(g-I)*O,s[10]=(1-(f+S))*O,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Lr.set(s[0],s[1],s[2]).length(),o=Lr.set(s[4],s[5],s[6]).length(),a=Lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pi.copy(this);let l=1/r,h=1/o,d=1/a;return Pi.elements[0]*=l,Pi.elements[1]*=l,Pi.elements[2]*=l,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=d,Pi.elements[9]*=d,Pi.elements[10]*=d,e.setFromRotationMatrix(Pi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=rs){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),x,_;if(a===rs)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Qa)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=rs){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(o-r),f=(e+t)*l,x=(n+s)*h,_,S;if(a===rs)_=(o+r)*d,S=-2*d;else if(a===Qa)_=r*d,S=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-x,c[2]=0,c[6]=0,c[10]=S,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Lr=new H,Pi=new Ye,l0=new H(0,0,0),h0=new H(1,1,1),Ts=new H,Ea=new H,di=new H,uf=new Ye,df=new Ns,Gi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(Gn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Gn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,x),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,x),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Gn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,x),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Gn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,x));break;case"XZY":this._z=Math.asin(-Gn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return df.setFromEuler(this),this.setFromQuaternion(df,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var sc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},u0=0,ff=new H,Dr=new Ns,Qi=new Ye,wa=new H,So=new H,d0=new H,f0=new Ns,pf=new H(1,0,0),mf=new H(0,1,0),gf=new H(0,0,1),xf={type:"added"},p0={type:"removed"},Ur={type:"childadded",child:null},Vl={type:"childremoved",child:null},Dn=class i extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Gi,n=new Ns,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Me}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.premultiply(Dr),this}rotateX(t){return this.rotateOnAxis(pf,t)}rotateY(t){return this.rotateOnAxis(mf,t)}rotateZ(t){return this.rotateOnAxis(gf,t)}translateOnAxis(t,e){return ff.copy(t).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pf,t)}translateY(t){return this.translateOnAxis(mf,t)}translateZ(t){return this.translateOnAxis(gf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wa.copy(t):wa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(So,wa,this.up):Qi.lookAt(wa,So,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Dr.setFromRotationMatrix(Qi),this.quaternion.premultiply(Dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xf),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(p0),Vl.child=t,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xf),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,t,d0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,f0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),x=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),x.length>0&&(n.animations=x),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Dn.DEFAULT_UP=new H(0,1,0);Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=new H,ts=new H,Hl=new H,es=new H,Nr=new H,Or=new H,_f=new H,Gl=new H,Wl=new H,Xl=new H,ql=new He,Yl=new He,Kl=new He,Cs=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ii.subVectors(t,e),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ii.subVectors(s,e),ts.subVectors(n,e),Hl.subVectors(t,e);let o=Ii.dot(Ii),a=Ii.dot(ts),c=Ii.dot(Hl),l=ts.dot(ts),h=ts.dot(Hl),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,x=(l*c-a*h)*f,_=(o*h-a*c)*f;return r.set(1-x-_,_,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,es)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,es.x),c.addScaledVector(o,es.y),c.addScaledVector(a,es.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ql.setScalar(0),Yl.setScalar(0),Kl.setScalar(0),ql.fromBufferAttribute(t,e),Yl.fromBufferAttribute(t,n),Kl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ql,r.x),o.addScaledVector(Yl,r.y),o.addScaledVector(Kl,r.z),o}static isFrontFacing(t,e,n,s){return Ii.subVectors(n,e),ts.subVectors(t,e),Ii.cross(ts).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),Ii.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Nr.subVectors(s,n),Or.subVectors(r,n),Gl.subVectors(t,n);let c=Nr.dot(Gl),l=Or.dot(Gl);if(c<=0&&l<=0)return e.copy(n);Wl.subVectors(t,s);let h=Nr.dot(Wl),d=Or.dot(Wl);if(h>=0&&d<=h)return e.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Nr,o);Xl.subVectors(t,r);let x=Nr.dot(Xl),_=Or.dot(Xl);if(_>=0&&x<=_)return e.copy(r);let S=x*l-c*_;if(S<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(Or,a);let g=h*_-x*d;if(g<=0&&d-h>=0&&x-_>=0)return _f.subVectors(r,s),a=(d-h)/(d-h+(x-_)),e.copy(s).addScaledVector(_f,a);let u=1/(g+S+f);return o=S*u,a=f*u,e.copy(n).addScaledVector(Nr,o).addScaledVector(Or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function Zl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var le=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ve.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ve.workingColorSpace){if(t=Lu(t,1),e=Gn(e,0,1),n=Gn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Zl(o,r,t+1/3),this.g=Zl(o,r,t),this.b=Zl(o,r,t-1/3)}return Ve.toWorkingColorSpace(this,s),this}setStyle(t,e=Hn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Hn){let n=vp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=Zr(t.r),this.g=Zr(t.g),this.b=Zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Hn){return Ve.fromWorkingColorSpace(Vn.copy(this),t),Math.round(Gn(Vn.r*255,0,255))*65536+Math.round(Gn(Vn.g*255,0,255))*256+Math.round(Gn(Vn.b*255,0,255))}getHexString(t=Hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ve.workingColorSpace){Ve.fromWorkingColorSpace(Vn.copy(this),e);let n=Vn.r,s=Vn.g,r=Vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ve.workingColorSpace){return Ve.fromWorkingColorSpace(Vn.copy(this),e),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=Hn){Ve.fromWorkingColorSpace(Vn.copy(this),t);let e=Vn.r,n=Vn.g,s=Vn.b;return t!==Hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(As),this.setHSL(As.h+t,As.s+e,As.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(As),t.getHSL(Ta);let n=Lo(As.h,Ta.h,e),s=Lo(As.s,Ta.s,e),r=Lo(As.l,Ta.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new le;le.NAMES=vp;var m0=0,hs=class extends Us{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=os(),this.name="",this.blending=Yr,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ah,this.blendDst=ch,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ar,this.stencilZFail=Ar,this.stencilZPass=Ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yr&&(n.blending=this.blending),this.side!==Ds&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ah&&(n.blendSrc=this.blendSrc),this.blendDst!==ch&&(n.blendDst=this.blendDst),this.blendEquation!==sr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Jr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Os=class extends hs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=sp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var En=new H,Aa=new ve,Tn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yh,this.updateRanges=[],this.gpuType=Hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Aa.fromBufferAttribute(this,e),Aa.applyMatrix3(t),this.setXY(e,Aa.x,Aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix3(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yh&&(t.usage=this.usage),t}};var rc=class extends Tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var oc=class extends Tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var yn=class extends Tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},g0=0,Si=new Ye,$l=new Dn,Fr=new H,fi=new oi,bo=new oi,Pn=new H,Un=class i extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_p(t)?oc:rc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,e,n){return Si.makeTranslation(t,e,n),this.applyMatrix4(Si),this}scale(t,e,n){return Si.makeScale(t,e,n),this.applyMatrix4(Si),this}lookAt(t){return $l.lookAt(t),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yn(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(Pn.addVectors(fi.min,bo.min),fi.expandByPoint(Pn),Pn.addVectors(fi.max,bo.max),fi.expandByPoint(Pn)):(fi.expandByPoint(bo.min),fi.expandByPoint(bo.max))}fi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Pn.fromBufferAttribute(a,l),c&&(Fr.fromBufferAttribute(t,l),Pn.add(Fr)),s=Math.max(s,n.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let z=0;z<n.count;z++)a[z]=new H,c[z]=new H;let l=new H,h=new H,d=new H,f=new ve,x=new ve,_=new ve,S=new H,g=new H;function u(z,A,E){l.fromBufferAttribute(n,z),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,E),f.fromBufferAttribute(r,z),x.fromBufferAttribute(r,A),_.fromBufferAttribute(r,E),h.sub(l),d.sub(l),x.sub(f),_.sub(f);let L=1/(x.x*_.y-_.x*x.y);isFinite(L)&&(S.copy(h).multiplyScalar(_.y).addScaledVector(d,-x.y).multiplyScalar(L),g.copy(d).multiplyScalar(x.x).addScaledVector(h,-_.x).multiplyScalar(L),a[z].add(S),a[A].add(S),a[E].add(S),c[z].add(g),c[A].add(g),c[E].add(g))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let z=0,A=I.length;z<A;++z){let E=I[z],L=E.start,tt=E.count;for(let j=L,it=L+tt;j<it;j+=3)u(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let P=new H,T=new H,Z=new H,N=new H;function O(z){Z.fromBufferAttribute(s,z),N.copy(Z);let A=a[z];P.copy(A),P.sub(Z.multiplyScalar(Z.dot(A))).normalize(),T.crossVectors(N,A);let L=T.dot(c[z])<0?-1:1;o.setXYZW(z,P.x,P.y,P.z,L)}for(let z=0,A=I.length;z<A;++z){let E=I[z],L=E.start,tt=E.count;for(let j=L,it=L+tt;j<it;j+=3)O(t.getX(j+0)),O(t.getX(j+1)),O(t.getX(j+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,x=n.count;f<x;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,d=new H;if(t)for(let f=0,x=t.count;f<x;f+=3){let _=t.getX(f+0),S=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,x=e.count;f<x;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pn.fromBufferAttribute(t,e),Pn.normalize(),t.setXYZ(e,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h),x=0,_=0;for(let S=0,g=c.length;S<g;S++){a.isInterleavedBufferAttribute?x=c[S]*a.data.stride+a.offset:x=c[S]*h;for(let u=0;u<h;u++)f[_++]=l[x++]}return new Tn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let f=l[h],x=t(f,n);c.push(x)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let x=l[d];h.push(x.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,x=d.length;f<x;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vf=new Ye,Qs=new ic,Ra=new Ei,yf=new H,Ca=new H,Pa=new H,Ia=new H,Jl=new H,La=new H,Mf=new H,Da=new H,xn=class extends Dn{constructor(t=new Un,e=new Os){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){La.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Jl.fromBufferAttribute(d,t),o?La.addScaledVector(Jl,h):La.addScaledVector(Jl.sub(e),h))}e.add(La)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(r),Qs.copy(t.ray).recast(t.near),!(Ra.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(Ra,yf)===null||Qs.origin.distanceToSquared(yf)>(t.far-t.near)**2))&&(vf.copy(r).invert(),Qs.copy(t.ray).applyMatrix4(vf),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,x=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,S=f.length;_<S;_++){let g=f[_],u=o[g.materialIndex],I=Math.max(g.start,x.start),P=Math.min(a.count,Math.min(g.start+g.count,x.start+x.count));for(let T=I,Z=P;T<Z;T+=3){let N=a.getX(T),O=a.getX(T+1),z=a.getX(T+2);s=Ua(this,u,t,n,l,h,d,N,O,z),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,x.start),S=Math.min(a.count,x.start+x.count);for(let g=_,u=S;g<u;g+=3){let I=a.getX(g),P=a.getX(g+1),T=a.getX(g+2);s=Ua(this,o,t,n,l,h,d,I,P,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,S=f.length;_<S;_++){let g=f[_],u=o[g.materialIndex],I=Math.max(g.start,x.start),P=Math.min(c.count,Math.min(g.start+g.count,x.start+x.count));for(let T=I,Z=P;T<Z;T+=3){let N=T,O=T+1,z=T+2;s=Ua(this,u,t,n,l,h,d,N,O,z),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,x.start),S=Math.min(c.count,x.start+x.count);for(let g=_,u=S;g<u;g+=3){let I=g,P=g+1,T=g+2;s=Ua(this,o,t,n,l,h,d,I,P,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function x0(i,t,e,n,s,r,o,a){let c;if(t.side===Wn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ds,a),c===null)return null;Da.copy(a),Da.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Da);return l<e.near||l>e.far?null:{distance:l,point:Da.clone(),object:i}}function Ua(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ca),i.getVertexPosition(c,Pa),i.getVertexPosition(l,Ia);let h=x0(i,t,e,n,Ca,Pa,Ia,Mf);if(h){let d=new H;Cs.getBarycoord(Mf,Ca,Pa,Ia,d),s&&(h.uv=Cs.getInterpolatedAttribute(s,a,c,l,d,new ve)),r&&(h.uv1=Cs.getInterpolatedAttribute(r,a,c,l,d,new ve)),o&&(h.normal=Cs.getInterpolatedAttribute(o,a,c,l,d,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new H,materialIndex:0};Cs.getNormal(Ca,Pa,Ia,f.normal),h.face=f,h.barycoord=d}return h}var Fs=class i extends Un{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],f=0,x=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new yn(l,3)),this.setAttribute("normal",new yn(h,3)),this.setAttribute("uv",new yn(d,2));function _(S,g,u,I,P,T,Z,N,O,z,A){let E=T/O,L=Z/z,tt=T/2,j=Z/2,it=N/2,U=O+1,q=z+1,st=0,$=0,Mt=new H;for(let mt=0;mt<q;mt++){let Wt=mt*L-j;for(let bt=0;bt<U;bt++){let Yt=bt*E-tt;Mt[S]=Yt*I,Mt[g]=Wt*P,Mt[u]=it,l.push(Mt.x,Mt.y,Mt.z),Mt[S]=0,Mt[g]=0,Mt[u]=N>0?1:-1,h.push(Mt.x,Mt.y,Mt.z),d.push(bt/O),d.push(1-mt/z),st+=1}}for(let mt=0;mt<z;mt++)for(let Wt=0;Wt<O;Wt++){let bt=f+Wt+U*mt,Yt=f+Wt+U*(mt+1),ot=f+(Wt+1)+U*(mt+1),gt=f+(Wt+1)+U*mt;c.push(bt,Yt,gt),c.push(Yt,ot,gt),$+=6}a.addGroup(x,$,A),x+=$,f+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function no(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Jn(i){let t={};for(let e=0;e<i.length;e++){let n=no(i[e]);for(let s in n)t[s]=n[s]}return t}function _0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yp(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ve.workingColorSpace}var Nc={clone:no,merge:Jn},v0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends hs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v0,this.fragmentShader=y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=no(t.uniforms),this.uniformsGroups=_0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ac=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=rs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rs=new H,Sf=new ve,bf=new ve,jn=class extends ac{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=No*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return No*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,e){return this.getViewBounds(t,Sf,bf),e.subVectors(bf,Sf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Io*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Br=-90,kr=1,Jh=class extends Dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jn(Br,kr,t,e);s.layers=this.layers,this.add(s);let r=new jn(Br,kr,t,e);r.layers=this.layers,this.add(r);let o=new jn(Br,kr,t,e);o.layers=this.layers,this.add(o);let a=new jn(Br,kr,t,e);a.layers=this.layers,this.add(a);let c=new jn(Br,kr,t,e);c.layers=this.layers,this.add(c);let l=new jn(Br,kr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===rs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,x),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},cc=class extends Xn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:jr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jh=class extends ls{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new cc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fs(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:no(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:Is});r.uniforms.tEquirect.value=e;let o=new xn(s,r),a=e.minFilter;return e.minFilter===ss&&(e.minFilter=bi),new Jh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},jl=new H,M0=new H,S0=new Me,is=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jl.subVectors(n,e).cross(M0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(jl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||S0.getNormalMatrix(t),s=this.coplanarPoint(jl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},tr=new Ei,Na=new H,Oo=class{constructor(t=new is,e=new is,n=new is,s=new is,r=new is,o=new is){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=rs){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],x=s[8],_=s[9],S=s[10],g=s[11],u=s[12],I=s[13],P=s[14],T=s[15];if(n[0].setComponents(c-r,f-l,g-x,T-u).normalize(),n[1].setComponents(c+r,f+l,g+x,T+u).normalize(),n[2].setComponents(c+o,f+h,g+_,T+I).normalize(),n[3].setComponents(c-o,f-h,g-_,T-I).normalize(),n[4].setComponents(c-a,f-d,g-S,T-P).normalize(),e===rs)n[5].setComponents(c+a,f+d,g+S,T+P).normalize();else if(e===Qa)n[5].setComponents(a,d,S,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(t){return tr.center.set(0,0,0),tr.radius=.7071067811865476,tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Na.x=s.normal.x>0?t.max.x:t.min.x,Na.y=s.normal.y>0?t.max.y:t.min.y,Na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Mp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function b0(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let x;if(l instanceof Float32Array)x=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)x=i.SHORT;else if(l instanceof Uint32Array)x=i.UNSIGNED_INT;else if(l instanceof Int32Array)x=i.INT;else if(l instanceof Int8Array)x=i.BYTE;else if(l instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:x,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((x,_)=>x.start-_.start);let f=0;for(let x=1;x<d.length;x++){let _=d[f],S=d[x];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++f,d[f]=S)}d.length=f+1;for(let x=0,_=d.length;x<_;x++){let S=d[x];i.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var lc=class i extends Un{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,f=e/c,x=[],_=[],S=[],g=[];for(let u=0;u<h;u++){let I=u*f-o;for(let P=0;P<l;P++){let T=P*d-r;_.push(T,-I,0),S.push(0,0,1),g.push(P/a),g.push(1-u/c)}}for(let u=0;u<c;u++)for(let I=0;I<a;I++){let P=I+l*u,T=I+l*(u+1),Z=I+1+l*(u+1),N=I+1+l*u;x.push(P,T,N),x.push(T,Z,N)}this.setIndex(x),this.setAttribute("position",new yn(_,3)),this.setAttribute("normal",new yn(S,3)),this.setAttribute("uv",new yn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},E0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w0=`#ifdef USE_ALPHAHASH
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
#endif`,T0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P0=`#ifdef USE_AOMAP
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
#endif`,I0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L0=`#ifdef USE_BATCHING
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
#endif`,D0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F0=`#ifdef USE_IRIDESCENCE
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
#endif`,B0=`#ifdef USE_BUMPMAP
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Y0=`#define PI 3.141592653589793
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
} // validated`,K0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Z0=`vec3 transformedNormal = objectNormal;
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
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ex=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ox=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ux=`#ifdef USE_GRADIENTMAP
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
}`,dx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mx=`uniform bool receiveShadow;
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
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,xx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mx=`PhysicalMaterial material;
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
#endif`,Sx=`struct PhysicalMaterial {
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
}`,bx=`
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
#endif`,Ex=`#if defined( RE_IndirectDiffuse )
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
#endif`,wx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ax=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dx=`#if defined( USE_POINTS_UV )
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
#endif`,Ux=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`#ifdef USE_MORPHTARGETS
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
#endif`,zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qx=`#ifdef USE_NORMALMAP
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
#endif`,Yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c_=`float getShadowMask() {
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
}`,l_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h_=`#ifdef USE_SKINNING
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
#endif`,u_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d_=`#ifdef USE_SKINNING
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
#endif`,f_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x_=`#ifdef USE_TRANSMISSION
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
#endif`,__=`#ifdef USE_TRANSMISSION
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E_=`uniform sampler2D t2D;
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`#include <common>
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
}`,P_=`#if DEPTH_PACKING == 3200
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
}`,I_=`#define DISTANCE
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
}`,L_=`#define DISTANCE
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N_=`uniform float scale;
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
}`,O_=`uniform vec3 diffuse;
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
}`,F_=`#include <common>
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
}`,B_=`uniform vec3 diffuse;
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
}`,k_=`#define LAMBERT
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
}`,z_=`#define LAMBERT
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
}`,V_=`#define MATCAP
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
}`,H_=`#define MATCAP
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
}`,G_=`#define NORMAL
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
}`,W_=`#define NORMAL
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
}`,X_=`#define PHONG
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
}`,q_=`#define PHONG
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
}`,Y_=`#define STANDARD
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
}`,K_=`#define STANDARD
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
}`,Z_=`#define TOON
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
}`,$_=`#define TOON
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
}`,J_=`uniform float size;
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
}`,j_=`uniform vec3 diffuse;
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
}`,Q_=`#include <common>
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
}`,tv=`uniform vec3 color;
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
}`,ev=`uniform float rotation;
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
}`,nv=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:E0,alphahash_pars_fragment:w0,alphamap_fragment:T0,alphamap_pars_fragment:A0,alphatest_fragment:R0,alphatest_pars_fragment:C0,aomap_fragment:P0,aomap_pars_fragment:I0,batching_pars_vertex:L0,batching_vertex:D0,begin_vertex:U0,beginnormal_vertex:N0,bsdfs:O0,iridescence_fragment:F0,bumpmap_pars_fragment:B0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:z0,clipping_planes_pars_vertex:V0,clipping_planes_vertex:H0,color_fragment:G0,color_pars_fragment:W0,color_pars_vertex:X0,color_vertex:q0,common:Y0,cube_uv_reflection_fragment:K0,defaultnormal_vertex:Z0,displacementmap_pars_vertex:$0,displacementmap_vertex:J0,emissivemap_fragment:j0,emissivemap_pars_fragment:Q0,colorspace_fragment:tx,colorspace_pars_fragment:ex,envmap_fragment:nx,envmap_common_pars_fragment:ix,envmap_pars_fragment:sx,envmap_pars_vertex:rx,envmap_physical_pars_fragment:gx,envmap_vertex:ox,fog_vertex:ax,fog_pars_vertex:cx,fog_fragment:lx,fog_pars_fragment:hx,gradientmap_pars_fragment:ux,lightmap_pars_fragment:dx,lights_lambert_fragment:fx,lights_lambert_pars_fragment:px,lights_pars_begin:mx,lights_toon_fragment:xx,lights_toon_pars_fragment:_x,lights_phong_fragment:vx,lights_phong_pars_fragment:yx,lights_physical_fragment:Mx,lights_physical_pars_fragment:Sx,lights_fragment_begin:bx,lights_fragment_maps:Ex,lights_fragment_end:wx,logdepthbuf_fragment:Tx,logdepthbuf_pars_fragment:Ax,logdepthbuf_pars_vertex:Rx,logdepthbuf_vertex:Cx,map_fragment:Px,map_pars_fragment:Ix,map_particle_fragment:Lx,map_particle_pars_fragment:Dx,metalnessmap_fragment:Ux,metalnessmap_pars_fragment:Nx,morphinstance_vertex:Ox,morphcolor_vertex:Fx,morphnormal_vertex:Bx,morphtarget_pars_vertex:kx,morphtarget_vertex:zx,normal_fragment_begin:Vx,normal_fragment_maps:Hx,normal_pars_fragment:Gx,normal_pars_vertex:Wx,normal_vertex:Xx,normalmap_pars_fragment:qx,clearcoat_normal_fragment_begin:Yx,clearcoat_normal_fragment_maps:Kx,clearcoat_pars_fragment:Zx,iridescence_pars_fragment:$x,opaque_fragment:Jx,packing:jx,premultiplied_alpha_fragment:Qx,project_vertex:t_,dithering_fragment:e_,dithering_pars_fragment:n_,roughnessmap_fragment:i_,roughnessmap_pars_fragment:s_,shadowmap_pars_fragment:r_,shadowmap_pars_vertex:o_,shadowmap_vertex:a_,shadowmask_pars_fragment:c_,skinbase_vertex:l_,skinning_pars_vertex:h_,skinning_vertex:u_,skinnormal_vertex:d_,specularmap_fragment:f_,specularmap_pars_fragment:p_,tonemapping_fragment:m_,tonemapping_pars_fragment:g_,transmission_fragment:x_,transmission_pars_fragment:__,uv_pars_fragment:v_,uv_pars_vertex:y_,uv_vertex:M_,worldpos_vertex:S_,background_vert:b_,background_frag:E_,backgroundCube_vert:w_,backgroundCube_frag:T_,cube_vert:A_,cube_frag:R_,depth_vert:C_,depth_frag:P_,distanceRGBA_vert:I_,distanceRGBA_frag:L_,equirect_vert:D_,equirect_frag:U_,linedashed_vert:N_,linedashed_frag:O_,meshbasic_vert:F_,meshbasic_frag:B_,meshlambert_vert:k_,meshlambert_frag:z_,meshmatcap_vert:V_,meshmatcap_frag:H_,meshnormal_vert:G_,meshnormal_frag:W_,meshphong_vert:X_,meshphong_frag:q_,meshphysical_vert:Y_,meshphysical_frag:K_,meshtoon_vert:Z_,meshtoon_frag:$_,points_vert:J_,points_frag:j_,shadow_vert:Q_,shadow_frag:tv,sprite_vert:ev,sprite_frag:nv},Dt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},Qn={basic:{uniforms:Jn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:Jn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new le(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:Jn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:Jn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:Jn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new le(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:Jn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:Jn([Dt.points,Dt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:Jn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:Jn([Dt.common,Dt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:Jn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:Jn([Dt.sprite,Dt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distanceRGBA:{uniforms:Jn([Dt.common,Dt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distanceRGBA_vert,fragmentShader:we.distanceRGBA_frag},shadow:{uniforms:Jn([Dt.lights,Dt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Qn.physical={uniforms:Jn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var Oa={r:0,b:0,g:0},er=new Gi,iv=new Ye;function sv(i,t,e,n,s,r,o){let a=new le(0),c=r===!0?0:1,l,h,d=null,f=0,x=null;function _(I){let P=I.isScene===!0?I.background:null;return P&&P.isTexture&&(P=(I.backgroundBlurriness>0?e:t).get(P)),P}function S(I){let P=!1,T=_(I);T===null?u(a,c):T&&T.isColor&&(u(T,1),P=!0);let Z=i.xr.getEnvironmentBlendMode();Z==="additive"?n.buffers.color.setClear(0,0,0,1,o):Z==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||P)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(I,P){let T=_(P);T&&(T.isCubeTexture||T.mapping===Dc)?(h===void 0&&(h=new xn(new Fs(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:no(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(Z,N,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),er.copy(P.backgroundRotation),er.x*=-1,er.y*=-1,er.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(iv.makeRotationFromEuler(er)),h.material.toneMapped=Ve.getTransfer(T.colorSpace)!==rn,(d!==T||f!==T.version||x!==i.toneMapping)&&(h.material.needsUpdate=!0,d=T,f=T.version,x=i.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new xn(new lc(2,2),new ai({name:"BackgroundMaterial",uniforms:no(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=Ve.getTransfer(T.colorSpace)!==rn,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||f!==T.version||x!==i.toneMapping)&&(l.material.needsUpdate=!0,d=T,f=T.version,x=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function u(I,P){I.getRGB(Oa,yp(i)),n.buffers.color.setClear(Oa.r,Oa.g,Oa.b,P,o)}return{getClearColor:function(){return a},setClearColor:function(I,P=1){a.set(I),c=P,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(I){c=I,u(a,c)},render:S,addToRenderList:g}}function rv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(E,L,tt,j,it){let U=!1,q=d(j,tt,L);r!==q&&(r=q,l(r.object)),U=x(E,j,tt,it),U&&_(E,j,tt,it),it!==null&&t.update(it,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,T(E,L,tt,j),it!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(it).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function d(E,L,tt){let j=tt.wireframe===!0,it=n[E.id];it===void 0&&(it={},n[E.id]=it);let U=it[L.id];U===void 0&&(U={},it[L.id]=U);let q=U[j];return q===void 0&&(q=f(c()),U[j]=q),q}function f(E){let L=[],tt=[],j=[];for(let it=0;it<e;it++)L[it]=0,tt[it]=0,j[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:tt,attributeDivisors:j,object:E,attributes:{},index:null}}function x(E,L,tt,j){let it=r.attributes,U=L.attributes,q=0,st=tt.getAttributes();for(let $ in st)if(st[$].location>=0){let mt=it[$],Wt=U[$];if(Wt===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(Wt=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(Wt=E.instanceColor)),mt===void 0||mt.attribute!==Wt||Wt&&mt.data!==Wt.data)return!0;q++}return r.attributesNum!==q||r.index!==j}function _(E,L,tt,j){let it={},U=L.attributes,q=0,st=tt.getAttributes();for(let $ in st)if(st[$].location>=0){let mt=U[$];mt===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(mt=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(mt=E.instanceColor));let Wt={};Wt.attribute=mt,mt&&mt.data&&(Wt.data=mt.data),it[$]=Wt,q++}r.attributes=it,r.attributesNum=q,r.index=j}function S(){let E=r.newAttributes;for(let L=0,tt=E.length;L<tt;L++)E[L]=0}function g(E){u(E,0)}function u(E,L){let tt=r.newAttributes,j=r.enabledAttributes,it=r.attributeDivisors;tt[E]=1,j[E]===0&&(i.enableVertexAttribArray(E),j[E]=1),it[E]!==L&&(i.vertexAttribDivisor(E,L),it[E]=L)}function I(){let E=r.newAttributes,L=r.enabledAttributes;for(let tt=0,j=L.length;tt<j;tt++)L[tt]!==E[tt]&&(i.disableVertexAttribArray(tt),L[tt]=0)}function P(E,L,tt,j,it,U,q){q===!0?i.vertexAttribIPointer(E,L,tt,it,U):i.vertexAttribPointer(E,L,tt,j,it,U)}function T(E,L,tt,j){S();let it=j.attributes,U=tt.getAttributes(),q=L.defaultAttributeValues;for(let st in U){let $=U[st];if($.location>=0){let Mt=it[st];if(Mt===void 0&&(st==="instanceMatrix"&&E.instanceMatrix&&(Mt=E.instanceMatrix),st==="instanceColor"&&E.instanceColor&&(Mt=E.instanceColor)),Mt!==void 0){let mt=Mt.normalized,Wt=Mt.itemSize,bt=t.get(Mt);if(bt===void 0)continue;let Yt=bt.buffer,ot=bt.type,gt=bt.bytesPerElement,Bt=ot===i.INT||ot===i.UNSIGNED_INT||Mt.gpuType===wu;if(Mt.isInterleavedBufferAttribute){let Pt=Mt.data,Ht=Pt.stride,ie=Mt.offset;if(Pt.isInstancedInterleavedBuffer){for(let ye=0;ye<$.locationSize;ye++)u($.location+ye,Pt.meshPerAttribute);E.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let ye=0;ye<$.locationSize;ye++)g($.location+ye);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let ye=0;ye<$.locationSize;ye++)P($.location+ye,Wt/$.locationSize,ot,mt,Ht*gt,(ie+Wt/$.locationSize*ye)*gt,Bt)}else{if(Mt.isInstancedBufferAttribute){for(let Pt=0;Pt<$.locationSize;Pt++)u($.location+Pt,Mt.meshPerAttribute);E.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Pt=0;Pt<$.locationSize;Pt++)g($.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let Pt=0;Pt<$.locationSize;Pt++)P($.location+Pt,Wt/$.locationSize,ot,mt,Wt*gt,Wt/$.locationSize*Pt*gt,Bt)}}else if(q!==void 0){let mt=q[st];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv($.location,mt);break;case 3:i.vertexAttrib3fv($.location,mt);break;case 4:i.vertexAttrib4fv($.location,mt);break;default:i.vertexAttrib1fv($.location,mt)}}}}I()}function Z(){z();for(let E in n){let L=n[E];for(let tt in L){let j=L[tt];for(let it in j)h(j[it].object),delete j[it];delete L[tt]}delete n[E]}}function N(E){if(n[E.id]===void 0)return;let L=n[E.id];for(let tt in L){let j=L[tt];for(let it in j)h(j[it].object),delete j[it];delete L[tt]}delete n[E.id]}function O(E){for(let L in n){let tt=n[L];if(tt[E.id]===void 0)continue;let j=tt[E.id];for(let it in j)h(j[it].object),delete j[it];delete tt[E.id]}}function z(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:A,dispose:Z,releaseStatesOfGeometry:N,releaseStatesOfProgram:O,initAttributes:S,enableAttribute:g,disableUnusedAttributes:I}}function ov(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let x=0;for(let _=0;_<d;_++)x+=h[_];e.update(x,n,1)}function c(l,h,d,f){if(d===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let _=0;_<l.length;_++)o(l[_],h[_],f[_]);else{x.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let _=0;for(let S=0;S<d;S++)_+=h[S]*f[S];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function av(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let O=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(O){return!(O!==pi&&n.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(O){let z=O===ko&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(O!==cs&&n.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Hi&&!z)}function c(O){if(O==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),Z=_>0,N=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:x,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:I,maxVaryings:P,maxFragmentUniforms:T,vertexTextures:Z,maxSamples:N}}function cv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new is,a=new Me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let x=d.length!==0||f||n!==0||s;return s=f,n=d.length,x},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,x){let _=d.clippingPlanes,S=d.clipIntersection,g=d.clipShadows,u=i.get(d);if(!s||_===null||_.length===0||r&&!g)r?h(null):l();else{let I=r?0:n,P=I*4,T=u.clippingState||null;c.value=T,T=h(_,f,P,x);for(let Z=0;Z!==P;++Z)T[Z]=e[Z];u.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=I}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,x,_){let S=d!==null?d.length:0,g=null;if(S!==0){if(g=c.value,_!==!0||g===null){let u=x+S*4,I=f.matrixWorldInverse;a.getNormalMatrix(I),(g===null||g.length<u)&&(g=new Float32Array(u));for(let P=0,T=x;P!==S;++P,T+=4)o.copy(d[P]).applyMatrix4(I,a),o.normal.toArray(g,T),g[T+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}function lv(i){let t=new WeakMap;function e(o,a){return a===gh?o.mapping=jr:a===xh&&(o.mapping=Qr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===gh||a===xh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new jh(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var hc=class extends ac{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qr=4,Ef=[.125,.215,.35,.446,.526,.582],rr=20,Ql=new hc,wf=new le,th=null,eh=0,nh=0,ih=!1,ir=(1+Math.sqrt(5))/2,zr=1/ir,Tf=[new H(-ir,zr,0),new H(ir,zr,0),new H(-zr,0,ir),new H(zr,0,ir),new H(0,ir,-zr),new H(0,ir,zr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],uc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){th=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(th,eh,nh),this._renderer.xr.enabled=ih,t.scissorTest=!1,Fa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===jr||t.mapping===Qr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),th=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bi,minFilter:bi,generateMipmaps:!1,type:ko,format:pi,colorSpace:so,depthBuffer:!1},s=Af(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Af(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hv(r)),this._blurMaterial=uv(r,t,e)}return s}_compileMaterial(t){let e=new xn(this._lodPlanes[0],t);this._renderer.compile(e,Ql)}_sceneToCubeUV(t,e,n,s){let a=new jn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(wf),h.toneMapping=Ls,h.autoClear=!1;let x=new Os({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),_=new xn(new Fs,x),S=!1,g=t.background;g?g.isColor&&(x.color.copy(g),t.background=null,S=!0):(x.color.copy(wf),S=!0);for(let u=0;u<6;u++){let I=u%3;I===0?(a.up.set(0,c[u],0),a.lookAt(l[u],0,0)):I===1?(a.up.set(0,0,c[u]),a.lookAt(0,l[u],0)):(a.up.set(0,c[u],0),a.lookAt(0,0,l[u]));let P=this._cubeSize;Fa(s,I*P,u>2?P:0,P,P),h.setRenderTarget(s),S&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===jr||t.mapping===Qr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new xn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Fa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ql)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Tf[(s-r-1)%Tf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new xn(this._lodPlanes[s],l),f=l.uniforms,x=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*x):2*Math.PI/(2*rr-1),S=r/_,g=isFinite(r)?1+Math.floor(h*S):rr;g>rr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${rr}`);let u=[],I=0;for(let O=0;O<rr;++O){let z=O/S,A=Math.exp(-z*z/2);u.push(A),O===0?I+=A:O<g&&(I+=2*A)}for(let O=0;O<u.length;O++)u[O]=u[O]/I;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:P}=this;f.dTheta.value=_,f.mipInt.value=P-n;let T=this._sizeLods[s],Z=3*T*(s>P-qr?s-P+qr:0),N=4*(this._cubeSize-T);Fa(e,Z,N,3*T,2*T),c.setRenderTarget(e),c.render(d,Ql)}};function hv(i){let t=[],e=[],n=[],s=i,r=i-qr+1+Ef.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-qr?c=Ef[o-i+qr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],x=6,_=6,S=3,g=2,u=1,I=new Float32Array(S*_*x),P=new Float32Array(g*_*x),T=new Float32Array(u*_*x);for(let N=0;N<x;N++){let O=N%3*2/3-1,z=N>2?0:-1,A=[O,z,0,O+2/3,z,0,O+2/3,z+1,0,O,z,0,O+2/3,z+1,0,O,z+1,0];I.set(A,S*_*N),P.set(f,g*_*N);let E=[N,N,N,N,N,N];T.set(E,u*_*N)}let Z=new Un;Z.setAttribute("position",new Tn(I,S)),Z.setAttribute("uv",new Tn(P,g)),Z.setAttribute("faceIndex",new Tn(T,u)),t.push(Z),s>qr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Af(i,t,e){let n=new ls(i,t,e);return n.texture.mapping=Dc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function uv(i,t,e){let n=new Float32Array(rr),s=new H(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Du(),fragmentShader:`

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
		`,blending:Is,depthTest:!1,depthWrite:!1})}function Rf(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Du(),fragmentShader:`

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
		`,blending:Is,depthTest:!1,depthWrite:!1})}function Cf(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Is,depthTest:!1,depthWrite:!1})}function Du(){return`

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
	`}function dv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===gh||c===xh,h=c===jr||c===Qr;if(l||h){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new uc(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let x=a.image;return l&&x&&x.height>0||h&&x&&s(x)?(e===null&&(e=new uc(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function fv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Co("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function pv(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let _ in f.attributes)t.remove(f.attributes[_]);for(let _ in f.morphAttributes){let S=f.morphAttributes[_];for(let g=0,u=S.length;g<u;g++)t.remove(S[g])}f.removeEventListener("dispose",o),delete s[f.id];let x=r.get(f);x&&(t.remove(x),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let _ in f)t.update(f[_],i.ARRAY_BUFFER);let x=d.morphAttributes;for(let _ in x){let S=x[_];for(let g=0,u=S.length;g<u;g++)t.update(S[g],i.ARRAY_BUFFER)}}function l(d){let f=[],x=d.index,_=d.attributes.position,S=0;if(x!==null){let I=x.array;S=x.version;for(let P=0,T=I.length;P<T;P+=3){let Z=I[P+0],N=I[P+1],O=I[P+2];f.push(Z,N,N,O,O,Z)}}else if(_!==void 0){let I=_.array;S=_.version;for(let P=0,T=I.length/3-1;P<T;P+=3){let Z=P+0,N=P+1,O=P+2;f.push(Z,N,N,O,O,Z)}}else return;let g=new(_p(f)?oc:rc)(f,1);g.version=S;let u=r.get(d);u&&t.remove(u),r.set(d,g)}function h(d){let f=r.get(d);if(f){let x=d.index;x!==null&&f.version<x.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function mv(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,x){i.drawElements(n,x,r,f*o),e.update(x,n,1)}function l(f,x,_){_!==0&&(i.drawElementsInstanced(n,x,r,f*o,_),e.update(x,n,_))}function h(f,x,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,r,f,0,_);let g=0;for(let u=0;u<_;u++)g+=x[u];e.update(g,n,1)}function d(f,x,_,S){if(_===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<f.length;u++)l(f[u]/o,x[u],S[u]);else{g.multiDrawElementsInstancedWEBGL(n,x,0,r,f,0,S,0,_);let u=0;for(let I=0;I<_;I++)u+=x[I]*S[I];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function gv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function xv(i,t,e){let n=new WeakMap,s=new He;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let A=function(){O.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let x=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],I=a.morphAttributes.color||[],P=0;x===!0&&(P=1),_===!0&&(P=2),S===!0&&(P=3);let T=a.attributes.position.count*P,Z=1;T>t.maxTextureSize&&(Z=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let N=new Float32Array(T*Z*4*d),O=new nc(N,T,Z,d);O.type=Hi,O.needsUpdate=!0;let z=P*4;for(let E=0;E<d;E++){let L=g[E],tt=u[E],j=I[E],it=T*Z*4*E;for(let U=0;U<L.count;U++){let q=U*z;x===!0&&(s.fromBufferAttribute(L,U),N[it+q+0]=s.x,N[it+q+1]=s.y,N[it+q+2]=s.z,N[it+q+3]=0),_===!0&&(s.fromBufferAttribute(tt,U),N[it+q+4]=s.x,N[it+q+5]=s.y,N[it+q+6]=s.z,N[it+q+7]=0),S===!0&&(s.fromBufferAttribute(j,U),N[it+q+8]=s.x,N[it+q+9]=s.y,N[it+q+10]=s.z,N[it+q+11]=j.itemSize===4?s.w:1)}}f={count:d,texture:O,size:new ve(T,Z)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let x=0;for(let S=0;S<l.length;S++)x+=l[S];let _=a.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function _v(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var dc=class extends Xn{constructor(t,e,n,s,r,o,a,c,l,h=Kr){if(h!==Kr&&h!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Kr&&(n=ar),n===void 0&&h===eo&&(n=to),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:mi,this.minFilter=c!==void 0?c:mi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Sp=new Xn,Pf=new dc(1,1),bp=new nc,Ep=new $h,wp=new cc,If=[],Lf=[],Df=new Float32Array(16),Uf=new Float32Array(9),Nf=new Float32Array(4);function ro(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=If[s];if(r===void 0&&(r=new Float32Array(s),If[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function An(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oc(i,t){let e=Lf[t];e===void 0&&(e=new Int32Array(t),Lf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2fv(this.addr,t),Rn(e,t)}}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(An(e,t))return;i.uniform3fv(this.addr,t),Rn(e,t)}}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4fv(this.addr,t),Rn(e,t)}}function bv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Rn(e,t)}else{if(An(e,n))return;Nf.set(n),i.uniformMatrix2fv(this.addr,!1,Nf),Rn(e,n)}}function Ev(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Rn(e,t)}else{if(An(e,n))return;Uf.set(n),i.uniformMatrix3fv(this.addr,!1,Uf),Rn(e,n)}}function wv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Rn(e,t)}else{if(An(e,n))return;Df.set(n),i.uniformMatrix4fv(this.addr,!1,Df),Rn(e,n)}}function Tv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2iv(this.addr,t),Rn(e,t)}}function Rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;i.uniform3iv(this.addr,t),Rn(e,t)}}function Cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4iv(this.addr,t),Rn(e,t)}}function Pv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2uiv(this.addr,t),Rn(e,t)}}function Lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;i.uniform3uiv(this.addr,t),Rn(e,t)}}function Dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4uiv(this.addr,t),Rn(e,t)}}function Uv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Pf.compareFunction=gp,r=Pf):r=Sp,e.setTexture2D(t||r,s)}function Nv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ep,s)}function Ov(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||wp,s)}function Fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bp,s)}function Bv(i){switch(i){case 5126:return vv;case 35664:return yv;case 35665:return Mv;case 35666:return Sv;case 35674:return bv;case 35675:return Ev;case 35676:return wv;case 5124:case 35670:return Tv;case 35667:case 35671:return Av;case 35668:case 35672:return Rv;case 35669:case 35673:return Cv;case 5125:return Pv;case 36294:return Iv;case 36295:return Lv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Uv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return Fv}}function kv(i,t){i.uniform1fv(this.addr,t)}function zv(i,t){let e=ro(t,this.size,2);i.uniform2fv(this.addr,e)}function Vv(i,t){let e=ro(t,this.size,3);i.uniform3fv(this.addr,e)}function Hv(i,t){let e=ro(t,this.size,4);i.uniform4fv(this.addr,e)}function Gv(i,t){let e=ro(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wv(i,t){let e=ro(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xv(i,t){let e=ro(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qv(i,t){i.uniform1iv(this.addr,t)}function Yv(i,t){i.uniform2iv(this.addr,t)}function Kv(i,t){i.uniform3iv(this.addr,t)}function Zv(i,t){i.uniform4iv(this.addr,t)}function $v(i,t){i.uniform1uiv(this.addr,t)}function Jv(i,t){i.uniform2uiv(this.addr,t)}function jv(i,t){i.uniform3uiv(this.addr,t)}function Qv(i,t){i.uniform4uiv(this.addr,t)}function ty(i,t,e){let n=this.cache,s=t.length,r=Oc(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Sp,r[o])}function ey(i,t,e){let n=this.cache,s=t.length,r=Oc(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ep,r[o])}function ny(i,t,e){let n=this.cache,s=t.length,r=Oc(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||wp,r[o])}function iy(i,t,e){let n=this.cache,s=t.length,r=Oc(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||bp,r[o])}function sy(i){switch(i){case 5126:return kv;case 35664:return zv;case 35665:return Vv;case 35666:return Hv;case 35674:return Gv;case 35675:return Wv;case 35676:return Xv;case 5124:case 35670:return qv;case 35667:case 35671:return Yv;case 35668:case 35672:return Kv;case 35669:case 35673:return Zv;case 5125:return $v;case 36294:return Jv;case 36295:return jv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ey;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return iy}}var Qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bv(e.type)}},tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sy(e.type)}},eu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},sh=/(\w+)(\])?(\[|\.)?/g;function Of(i,t){i.seq.push(t),i.map[t.id]=t}function ry(i,t,e){let n=i.name,s=n.length;for(sh.lastIndex=0;;){let r=sh.exec(n),o=sh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Of(e,l===void 0?new Qh(a,i,t):new tu(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new eu(a),Of(e,d)),e=d}}}var $r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ry(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ff(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var oy=37297,ay=0;function cy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Bf=new Me;function ly(i){Ve._getMatrix(Bf,Ve.workingColorSpace,i);let t=`mat3( ${Bf.elements.map(e=>e.toFixed(4))} )`;switch(Ve.getTransfer(i)){case Uc:return[t,"LinearTransferOETF"];case rn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+cy(i.getShaderSource(t),o)}else return s}function hy(i,t){let e=ly(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function uy(i,t){let e;switch(t){case bg:e="Linear";break;case Eg:e="Reinhard";break;case wg:e="Cineon";break;case Eu:e="ACESFilmic";break;case Ag:e="AgX";break;case Rg:e="Neutral";break;case Tg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ba=new H;function dy(){Ve.getLuminanceCoefficients(Ba);let i=Ba.x.toFixed(4),t=Ba.y.toFixed(4),e=Ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function py(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function my(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Po(i){return i!==""}function zf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gy=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(i){return i.replace(gy,_y)}var xy=new Map;function _y(i,t){let e=we[t];if(e===void 0){let n=xy.get(t);if(n!==void 0)e=we[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return nu(e)}var vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(i){return i.replace(vy,yy)}function yy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function My(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Lc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ng?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ns&&(t="SHADOWMAP_TYPE_VSM"),t}function Sy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case jr:case Qr:t="ENVMAP_TYPE_CUBE";break;case Dc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function by(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Qr&&(t="ENVMAP_MODE_REFRACTION"),t}function Ey(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sp:t="ENVMAP_BLENDING_MULTIPLY";break;case Mg:t="ENVMAP_BLENDING_MIX";break;case Sg:t="ENVMAP_BLENDING_ADD";break}return t}function wy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ty(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=My(e),l=Sy(e),h=by(e),d=Ey(e),f=wy(e),x=fy(e),_=py(r),S=s.createProgram(),g,u,I=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Po).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Po).join(`
`),u.length>0&&(u+=`
`)):(g=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),u=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ls?"#define TONE_MAPPING":"",e.toneMapping!==Ls?we.tonemapping_pars_fragment:"",e.toneMapping!==Ls?uy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,hy("linearToOutputTexel",e.outputColorSpace),dy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Po).join(`
`)),o=nu(o),o=zf(o,e),o=Vf(o,e),a=nu(a),a=zf(a,e),a=Vf(a,e),o=Hf(o),a=Hf(a),e.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,g=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",e.glslVersion===ef?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ef?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let P=I+g+o,T=I+u+a,Z=Ff(s,s.VERTEX_SHADER,P),N=Ff(s,s.FRAGMENT_SHADER,T);s.attachShader(S,Z),s.attachShader(S,N),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function O(L){if(i.debug.checkShaderErrors){let tt=s.getProgramInfoLog(S).trim(),j=s.getShaderInfoLog(Z).trim(),it=s.getShaderInfoLog(N).trim(),U=!0,q=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,Z,N);else{let st=kf(s,Z,"vertex"),$=kf(s,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+tt+`
`+st+`
`+$)}else tt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",tt):(j===""||it==="")&&(q=!1);q&&(L.diagnostics={runnable:U,programLog:tt,vertexShader:{log:j,prefix:g},fragmentShader:{log:it,prefix:u}})}s.deleteShader(Z),s.deleteShader(N),z=new $r(s,S),A=my(s,S)}let z;this.getUniforms=function(){return z===void 0&&O(this),z};let A;this.getAttributes=function(){return A===void 0&&O(this),A};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(S,oy)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ay++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=Z,this.fragmentShader=N,this}var Ay=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new su(t),e.set(t,n)),n}},su=class{constructor(t){this.id=Ay++,this.code=t,this.usedTimes=0}};function Ry(i,t,e,n,s,r,o){let a=new sc,c=new iu,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,x=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(A){return l.add(A),A===0?"uv":`uv${A}`}function g(A,E,L,tt,j){let it=tt.fog,U=j.geometry,q=A.isMeshStandardMaterial?tt.environment:null,st=(A.isMeshStandardMaterial?e:t).get(A.envMap||q),$=st&&st.mapping===Dc?st.image.height:null,Mt=_[A.type];A.precision!==null&&(x=s.getMaxPrecision(A.precision),x!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",x,"instead."));let mt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Wt=mt!==void 0?mt.length:0,bt=0;U.morphAttributes.position!==void 0&&(bt=1),U.morphAttributes.normal!==void 0&&(bt=2),U.morphAttributes.color!==void 0&&(bt=3);let Yt,ot,gt,Bt;if(Mt){let Ae=Qn[Mt];Yt=Ae.vertexShader,ot=Ae.fragmentShader}else Yt=A.vertexShader,ot=A.fragmentShader,c.update(A),gt=c.getVertexShaderID(A),Bt=c.getFragmentShaderID(A);let Pt=i.getRenderTarget(),Ht=i.state.buffers.depth.getReversed(),ie=j.isInstancedMesh===!0,ye=j.isBatchedMesh===!0,Ne=!!A.map,Pe=!!A.matcap,ln=!!st,F=!!A.aoMap,jt=!!A.lightMap,oe=!!A.bumpMap,Se=!!A.normalMap,Gt=!!A.displacementMap,Qe=!!A.emissiveMap,se=!!A.metalnessMap,R=!!A.roughnessMap,y=A.anisotropy>0,W=A.clearcoat>0,ft=A.dispersion>0,vt=A.iridescence>0,ut=A.sheen>0,Qt=A.transmission>0,Ft=y&&!!A.anisotropyMap,Vt=W&&!!A.clearcoatMap,Ie=W&&!!A.clearcoatNormalMap,Tt=W&&!!A.clearcoatRoughnessMap,qt=vt&&!!A.iridescenceMap,ae=vt&&!!A.iridescenceThicknessMap,de=ut&&!!A.sheenColorMap,Xt=ut&&!!A.sheenRoughnessMap,Ce=!!A.specularMap,xe=!!A.specularColorMap,Ke=!!A.specularIntensityMap,G=Qt&&!!A.transmissionMap,At=Qt&&!!A.thicknessMap,J=!!A.gradientMap,Q=!!A.alphaMap,St=A.alphaTest>0,It=!!A.alphaHash,ge=!!A.extensions,Le=Ls;A.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(Le=i.toneMapping);let hn={shaderID:Mt,shaderType:A.type,shaderName:A.name,vertexShader:Yt,fragmentShader:ot,defines:A.defines,customVertexShaderID:gt,customFragmentShaderID:Bt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:x,batching:ye,batchingColor:ye&&j._colorsTexture!==null,instancing:ie,instancingColor:ie&&j.instanceColor!==null,instancingMorph:ie&&j.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:so,alphaToCoverage:!!A.alphaToCoverage,map:Ne,matcap:Pe,envMap:ln,envMapMode:ln&&st.mapping,envMapCubeUVHeight:$,aoMap:F,lightMap:jt,bumpMap:oe,normalMap:Se,displacementMap:f&&Gt,emissiveMap:Qe,normalMapObjectSpace:Se&&A.normalMapType===Lg,normalMapTangentSpace:Se&&A.normalMapType===mp,metalnessMap:se,roughnessMap:R,anisotropy:y,anisotropyMap:Ft,clearcoat:W,clearcoatMap:Vt,clearcoatNormalMap:Ie,clearcoatRoughnessMap:Tt,dispersion:ft,iridescence:vt,iridescenceMap:qt,iridescenceThicknessMap:ae,sheen:ut,sheenColorMap:de,sheenRoughnessMap:Xt,specularMap:Ce,specularColorMap:xe,specularIntensityMap:Ke,transmission:Qt,transmissionMap:G,thicknessMap:At,gradientMap:J,opaque:A.transparent===!1&&A.blending===Yr&&A.alphaToCoverage===!1,alphaMap:Q,alphaTest:St,alphaHash:It,combine:A.combine,mapUv:Ne&&S(A.map.channel),aoMapUv:F&&S(A.aoMap.channel),lightMapUv:jt&&S(A.lightMap.channel),bumpMapUv:oe&&S(A.bumpMap.channel),normalMapUv:Se&&S(A.normalMap.channel),displacementMapUv:Gt&&S(A.displacementMap.channel),emissiveMapUv:Qe&&S(A.emissiveMap.channel),metalnessMapUv:se&&S(A.metalnessMap.channel),roughnessMapUv:R&&S(A.roughnessMap.channel),anisotropyMapUv:Ft&&S(A.anisotropyMap.channel),clearcoatMapUv:Vt&&S(A.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&S(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&S(A.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&S(A.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&S(A.iridescenceThicknessMap.channel),sheenColorMapUv:de&&S(A.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&S(A.sheenRoughnessMap.channel),specularMapUv:Ce&&S(A.specularMap.channel),specularColorMapUv:xe&&S(A.specularColorMap.channel),specularIntensityMapUv:Ke&&S(A.specularIntensityMap.channel),transmissionMapUv:G&&S(A.transmissionMap.channel),thicknessMapUv:At&&S(A.thicknessMap.channel),alphaMapUv:Q&&S(A.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Se||y),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!U.attributes.uv&&(Ne||Q),fog:!!it,useFog:A.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ht,skinning:j.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Wt,morphTextureStride:bt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:Ne&&A.map.isVideoTexture===!0&&Ve.getTransfer(A.map.colorSpace)===rn,decodeVideoTextureEmissive:Qe&&A.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(A.emissiveMap.colorSpace)===rn,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Li,flipSided:A.side===Wn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:ge&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&A.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return hn.vertexUv1s=l.has(1),hn.vertexUv2s=l.has(2),hn.vertexUv3s=l.has(3),l.clear(),hn}function u(A){let E=[];if(A.shaderID?E.push(A.shaderID):(E.push(A.customVertexShaderID),E.push(A.customFragmentShaderID)),A.defines!==void 0)for(let L in A.defines)E.push(L),E.push(A.defines[L]);return A.isRawShaderMaterial===!1&&(I(E,A),P(E,A),E.push(i.outputColorSpace)),E.push(A.customProgramCacheKey),E.join()}function I(A,E){A.push(E.precision),A.push(E.outputColorSpace),A.push(E.envMapMode),A.push(E.envMapCubeUVHeight),A.push(E.mapUv),A.push(E.alphaMapUv),A.push(E.lightMapUv),A.push(E.aoMapUv),A.push(E.bumpMapUv),A.push(E.normalMapUv),A.push(E.displacementMapUv),A.push(E.emissiveMapUv),A.push(E.metalnessMapUv),A.push(E.roughnessMapUv),A.push(E.anisotropyMapUv),A.push(E.clearcoatMapUv),A.push(E.clearcoatNormalMapUv),A.push(E.clearcoatRoughnessMapUv),A.push(E.iridescenceMapUv),A.push(E.iridescenceThicknessMapUv),A.push(E.sheenColorMapUv),A.push(E.sheenRoughnessMapUv),A.push(E.specularMapUv),A.push(E.specularColorMapUv),A.push(E.specularIntensityMapUv),A.push(E.transmissionMapUv),A.push(E.thicknessMapUv),A.push(E.combine),A.push(E.fogExp2),A.push(E.sizeAttenuation),A.push(E.morphTargetsCount),A.push(E.morphAttributeCount),A.push(E.numDirLights),A.push(E.numPointLights),A.push(E.numSpotLights),A.push(E.numSpotLightMaps),A.push(E.numHemiLights),A.push(E.numRectAreaLights),A.push(E.numDirLightShadows),A.push(E.numPointLightShadows),A.push(E.numSpotLightShadows),A.push(E.numSpotLightShadowsWithMaps),A.push(E.numLightProbes),A.push(E.shadowMapType),A.push(E.toneMapping),A.push(E.numClippingPlanes),A.push(E.numClipIntersection),A.push(E.depthPacking)}function P(A,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),A.push(a.mask)}function T(A){let E=_[A.type],L;if(E){let tt=Qn[E];L=Nc.clone(tt.uniforms)}else L=A.uniforms;return L}function Z(A,E){let L;for(let tt=0,j=h.length;tt<j;tt++){let it=h[tt];if(it.cacheKey===E){L=it,++L.usedTimes;break}}return L===void 0&&(L=new Ty(i,E,A,r),h.push(L)),L}function N(A){if(--A.usedTimes===0){let E=h.indexOf(A);h[E]=h[h.length-1],h.pop(),A.destroy()}}function O(A){c.remove(A)}function z(){c.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:T,acquireProgram:Z,releaseProgram:N,releaseShaderCache:O,programs:h,dispose:z}}function Cy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Py(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Wf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,x,_,S,g){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:x,groupOrder:_,renderOrder:d.renderOrder,z:S,group:g},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=x,u.groupOrder=_,u.renderOrder=d.renderOrder,u.z=S,u.group=g),t++,u}function a(d,f,x,_,S,g){let u=o(d,f,x,_,S,g);x.transmission>0?n.push(u):x.transparent===!0?s.push(u):e.push(u)}function c(d,f,x,_,S,g){let u=o(d,f,x,_,S,g);x.transmission>0?n.unshift(u):x.transparent===!0?s.unshift(u):e.unshift(u)}function l(d,f){e.length>1&&e.sort(d||Py),n.length>1&&n.sort(f||Wf),s.length>1&&s.sort(f||Wf)}function h(){for(let d=t,f=i.length;d<f;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Iy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Xf,i.set(n,[o])):s>=r.length?(o=new Xf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ly(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new le};break;case"SpotLight":e={position:new H,direction:new H,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Dy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Uy=0;function Ny(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Oy(i){let t=new Ly,e=Dy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new Ye,o=new Ye;function a(l){let h=0,d=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let x=0,_=0,S=0,g=0,u=0,I=0,P=0,T=0,Z=0,N=0,O=0;l.sort(Ny);for(let A=0,E=l.length;A<E;A++){let L=l[A],tt=L.color,j=L.intensity,it=L.distance,U=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=tt.r*j,d+=tt.g*j,f+=tt.b*j;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],j);O++}else if(L.isDirectionalLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let st=L.shadow,$=e.get(L);$.shadowIntensity=st.intensity,$.shadowBias=st.bias,$.shadowNormalBias=st.normalBias,$.shadowRadius=st.radius,$.shadowMapSize=st.mapSize,n.directionalShadow[x]=$,n.directionalShadowMap[x]=U,n.directionalShadowMatrix[x]=L.shadow.matrix,I++}n.directional[x]=q,x++}else if(L.isSpotLight){let q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(tt).multiplyScalar(j),q.distance=it,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[S]=q;let st=L.shadow;if(L.map&&(n.spotLightMap[Z]=L.map,Z++,st.updateMatrices(L),L.castShadow&&N++),n.spotLightMatrix[S]=st.matrix,L.castShadow){let $=e.get(L);$.shadowIntensity=st.intensity,$.shadowBias=st.bias,$.shadowNormalBias=st.normalBias,$.shadowRadius=st.radius,$.shadowMapSize=st.mapSize,n.spotShadow[S]=$,n.spotShadowMap[S]=U,T++}S++}else if(L.isRectAreaLight){let q=t.get(L);q.color.copy(tt).multiplyScalar(j),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=q,g++}else if(L.isPointLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let st=L.shadow,$=e.get(L);$.shadowIntensity=st.intensity,$.shadowBias=st.bias,$.shadowNormalBias=st.normalBias,$.shadowRadius=st.radius,$.shadowMapSize=st.mapSize,$.shadowCameraNear=st.camera.near,$.shadowCameraFar=st.camera.far,n.pointShadow[_]=$,n.pointShadowMap[_]=U,n.pointShadowMatrix[_]=L.shadow.matrix,P++}n.point[_]=q,_++}else if(L.isHemisphereLight){let q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(j),q.groundColor.copy(L.groundColor).multiplyScalar(j),n.hemi[u]=q,u++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let z=n.hash;(z.directionalLength!==x||z.pointLength!==_||z.spotLength!==S||z.rectAreaLength!==g||z.hemiLength!==u||z.numDirectionalShadows!==I||z.numPointShadows!==P||z.numSpotShadows!==T||z.numSpotMaps!==Z||z.numLightProbes!==O)&&(n.directional.length=x,n.spot.length=S,n.rectArea.length=g,n.point.length=_,n.hemi.length=u,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=P,n.pointShadowMap.length=P,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=P,n.spotLightMatrix.length=T+Z-N,n.spotLightMap.length=Z,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=O,z.directionalLength=x,z.pointLength=_,z.spotLength=S,z.rectAreaLength=g,z.hemiLength=u,z.numDirectionalShadows=I,z.numPointShadows=P,z.numSpotShadows=T,z.numSpotMaps=Z,z.numLightProbes=O,n.version=Uy++)}function c(l,h){let d=0,f=0,x=0,_=0,S=0,g=h.matrixWorldInverse;for(let u=0,I=l.length;u<I;u++){let P=l[u];if(P.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(P.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(P.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),x++}else if(P.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(P.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(P.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(P.width*.5,0,0),T.halfHeight.set(0,P.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(P.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(P.matrixWorld),T.position.applyMatrix4(g),f++}else if(P.isHemisphereLight){let T=n.hemi[S];T.direction.setFromMatrixPosition(P.matrixWorld),T.direction.transformDirection(g),S++}}}return{setup:a,setupView:c,state:n}}function qf(i){let t=new Oy(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Fy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new qf(i),t.set(s,[a])):r>=o.length?(a=new qf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ru=class extends hs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Pg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ou=class extends hs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},By=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ky=`uniform sampler2D shadow_pass;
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
}`;function zy(i,t,e){let n=new Oo,s=new ve,r=new ve,o=new He,a=new ru({depthPacking:Ig}),c=new ou,l={},h=e.maxTextureSize,d={[Ds]:Wn,[Wn]:Ds,[Li]:Li},f=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:By,fragmentShader:ky}),x=f.clone();x.defines.HORIZONTAL_PASS=1;let _=new Un;_.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new xn(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lc;let u=this.type;this.render=function(N,O,z){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||N.length===0)return;let A=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),tt=i.state;tt.setBlending(Is),tt.buffers.color.setClear(1,1,1,1),tt.buffers.depth.setTest(!0),tt.setScissorTest(!1);let j=u!==ns&&this.type===ns,it=u===ns&&this.type!==ns;for(let U=0,q=N.length;U<q;U++){let st=N[U],$=st.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let Mt=$.getFrameExtents();if(s.multiply(Mt),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Mt.x),s.x=r.x*Mt.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Mt.y),s.y=r.y*Mt.y,$.mapSize.y=r.y)),$.map===null||j===!0||it===!0){let Wt=this.type!==ns?{minFilter:mi,magFilter:mi}:{};$.map!==null&&$.map.dispose(),$.map=new ls(s.x,s.y,Wt),$.map.texture.name=st.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let mt=$.getViewportCount();for(let Wt=0;Wt<mt;Wt++){let bt=$.getViewport(Wt);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),tt.viewport(o),$.updateMatrices(st,Wt),n=$.getFrustum(),T(O,z,$.camera,st,this.type)}$.isPointLightShadow!==!0&&this.type===ns&&I($,z),$.needsUpdate=!1}u=this.type,g.needsUpdate=!1,i.setRenderTarget(A,E,L)};function I(N,O){let z=t.update(S);f.defines.VSM_SAMPLES!==N.blurSamples&&(f.defines.VSM_SAMPLES=N.blurSamples,x.defines.VSM_SAMPLES=N.blurSamples,f.needsUpdate=!0,x.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new ls(s.x,s.y)),f.uniforms.shadow_pass.value=N.map.texture,f.uniforms.resolution.value=N.mapSize,f.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(O,null,z,f,S,null),x.uniforms.shadow_pass.value=N.mapPass.texture,x.uniforms.resolution.value=N.mapSize,x.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(O,null,z,x,S,null)}function P(N,O,z,A){let E=null,L=z.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(L!==void 0)E=L;else if(E=z.isPointLight===!0?c:a,i.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){let tt=E.uuid,j=O.uuid,it=l[tt];it===void 0&&(it={},l[tt]=it);let U=it[j];U===void 0&&(U=E.clone(),it[j]=U,O.addEventListener("dispose",Z)),E=U}if(E.visible=O.visible,E.wireframe=O.wireframe,A===ns?E.side=O.shadowSide!==null?O.shadowSide:O.side:E.side=O.shadowSide!==null?O.shadowSide:d[O.side],E.alphaMap=O.alphaMap,E.alphaTest=O.alphaTest,E.map=O.map,E.clipShadows=O.clipShadows,E.clippingPlanes=O.clippingPlanes,E.clipIntersection=O.clipIntersection,E.displacementMap=O.displacementMap,E.displacementScale=O.displacementScale,E.displacementBias=O.displacementBias,E.wireframeLinewidth=O.wireframeLinewidth,E.linewidth=O.linewidth,z.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let tt=i.properties.get(E);tt.light=z}return E}function T(N,O,z,A,E){if(N.visible===!1)return;if(N.layers.test(O.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&E===ns)&&(!N.frustumCulled||n.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,N.matrixWorld);let j=t.update(N),it=N.material;if(Array.isArray(it)){let U=j.groups;for(let q=0,st=U.length;q<st;q++){let $=U[q],Mt=it[$.materialIndex];if(Mt&&Mt.visible){let mt=P(N,Mt,A,E);N.onBeforeShadow(i,N,O,z,j,mt,$),i.renderBufferDirect(z,null,j,mt,N,$),N.onAfterShadow(i,N,O,z,j,mt,$)}}}else if(it.visible){let U=P(N,it,A,E);N.onBeforeShadow(i,N,O,z,j,U,null),i.renderBufferDirect(z,null,j,U,N,null),N.onAfterShadow(i,N,O,z,j,U,null)}}let tt=N.children;for(let j=0,it=tt.length;j<it;j++)T(tt[j],O,z,A,E)}function Z(N){N.target.removeEventListener("dispose",Z);for(let z in l){let A=l[z],E=N.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}var Vy={[lh]:hh,[uh]:ph,[dh]:mh,[Jr]:fh,[hh]:lh,[ph]:uh,[mh]:dh,[fh]:Jr};function Hy(i,t){function e(){let G=!1,At=new He,J=null,Q=new He(0,0,0,0);return{setMask:function(St){J!==St&&!G&&(i.colorMask(St,St,St,St),J=St)},setLocked:function(St){G=St},setClear:function(St,It,ge,Le,hn){hn===!0&&(St*=Le,It*=Le,ge*=Le),At.set(St,It,ge,Le),Q.equals(At)===!1&&(i.clearColor(St,It,ge,Le),Q.copy(At))},reset:function(){G=!1,J=null,Q.set(-1,0,0,0)}}}function n(){let G=!1,At=!1,J=null,Q=null,St=null;return{setReversed:function(It){if(At!==It){let ge=t.get("EXT_clip_control");At?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT);let Le=St;St=null,this.setClear(Le)}At=It},getReversed:function(){return At},setTest:function(It){It?Pt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(It){J!==It&&!G&&(i.depthMask(It),J=It)},setFunc:function(It){if(At&&(It=Vy[It]),Q!==It){switch(It){case lh:i.depthFunc(i.NEVER);break;case hh:i.depthFunc(i.ALWAYS);break;case uh:i.depthFunc(i.LESS);break;case Jr:i.depthFunc(i.LEQUAL);break;case dh:i.depthFunc(i.EQUAL);break;case fh:i.depthFunc(i.GEQUAL);break;case ph:i.depthFunc(i.GREATER);break;case mh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=It}},setLocked:function(It){G=It},setClear:function(It){St!==It&&(At&&(It=1-It),i.clearDepth(It),St=It)},reset:function(){G=!1,J=null,Q=null,St=null,At=!1}}}function s(){let G=!1,At=null,J=null,Q=null,St=null,It=null,ge=null,Le=null,hn=null;return{setTest:function(Ae){G||(Ae?Pt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(Ae){At!==Ae&&!G&&(i.stencilMask(Ae),At=Ae)},setFunc:function(Ae,dn,Ze){(J!==Ae||Q!==dn||St!==Ze)&&(i.stencilFunc(Ae,dn,Ze),J=Ae,Q=dn,St=Ze)},setOp:function(Ae,dn,Ze){(It!==Ae||ge!==dn||Le!==Ze)&&(i.stencilOp(Ae,dn,Ze),It=Ae,ge=dn,Le=Ze)},setLocked:function(Ae){G=Ae},setClear:function(Ae){hn!==Ae&&(i.clearStencil(Ae),hn=Ae)},reset:function(){G=!1,At=null,J=null,Q=null,St=null,It=null,ge=null,Le=null,hn=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},d={},f=new WeakMap,x=[],_=null,S=!1,g=null,u=null,I=null,P=null,T=null,Z=null,N=null,O=new le(0,0,0),z=0,A=!1,E=null,L=null,tt=null,j=null,it=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,st=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec($)[1]),q=st>=1):$.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),q=st>=2);let Mt=null,mt={},Wt=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),Yt=new He().fromArray(Wt),ot=new He().fromArray(bt);function gt(G,At,J,Q){let St=new Uint8Array(4),It=i.createTexture();i.bindTexture(G,It),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<J;ge++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(At+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return It}let Bt={};Bt[i.TEXTURE_2D]=gt(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Pt(i.DEPTH_TEST),o.setFunc(Jr),oe(!1),Se(Yd),Pt(i.CULL_FACE),F(Is);function Pt(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function Ht(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function ie(G,At){return d[G]!==At?(i.bindFramebuffer(G,At),d[G]=At,G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=At),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=At),!0):!1}function ye(G,At){let J=x,Q=!1;if(G){J=f.get(At),J===void 0&&(J=[],f.set(At,J));let St=G.textures;if(J.length!==St.length||J[0]!==i.COLOR_ATTACHMENT0){for(let It=0,ge=St.length;It<ge;It++)J[It]=i.COLOR_ATTACHMENT0+It;J.length=St.length,Q=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,Q=!0);Q&&i.drawBuffers(J)}function Ne(G){return _!==G?(i.useProgram(G),_=G,!0):!1}let Pe={[sr]:i.FUNC_ADD,[sg]:i.FUNC_SUBTRACT,[rg]:i.FUNC_REVERSE_SUBTRACT};Pe[og]=i.MIN,Pe[ag]=i.MAX;let ln={[cg]:i.ZERO,[lg]:i.ONE,[hg]:i.SRC_COLOR,[ah]:i.SRC_ALPHA,[gg]:i.SRC_ALPHA_SATURATE,[pg]:i.DST_COLOR,[dg]:i.DST_ALPHA,[ug]:i.ONE_MINUS_SRC_COLOR,[ch]:i.ONE_MINUS_SRC_ALPHA,[mg]:i.ONE_MINUS_DST_COLOR,[fg]:i.ONE_MINUS_DST_ALPHA,[xg]:i.CONSTANT_COLOR,[_g]:i.ONE_MINUS_CONSTANT_COLOR,[vg]:i.CONSTANT_ALPHA,[yg]:i.ONE_MINUS_CONSTANT_ALPHA};function F(G,At,J,Q,St,It,ge,Le,hn,Ae){if(G===Is){S===!0&&(Ht(i.BLEND),S=!1);return}if(S===!1&&(Pt(i.BLEND),S=!0),G!==ig){if(G!==g||Ae!==A){if((u!==sr||T!==sr)&&(i.blendEquation(i.FUNC_ADD),u=sr,T=sr),Ae)switch(G){case Yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kd:i.blendFunc(i.ONE,i.ONE);break;case Zd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $d:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kd:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $d:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}I=null,P=null,Z=null,N=null,O.set(0,0,0),z=0,g=G,A=Ae}return}St=St||At,It=It||J,ge=ge||Q,(At!==u||St!==T)&&(i.blendEquationSeparate(Pe[At],Pe[St]),u=At,T=St),(J!==I||Q!==P||It!==Z||ge!==N)&&(i.blendFuncSeparate(ln[J],ln[Q],ln[It],ln[ge]),I=J,P=Q,Z=It,N=ge),(Le.equals(O)===!1||hn!==z)&&(i.blendColor(Le.r,Le.g,Le.b,hn),O.copy(Le),z=hn),g=G,A=!1}function jt(G,At){G.side===Li?Ht(i.CULL_FACE):Pt(i.CULL_FACE);let J=G.side===Wn;At&&(J=!J),oe(J),G.blending===Yr&&G.transparent===!1?F(Is):F(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Q=G.stencilWrite;a.setTest(Q),Q&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Qe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Pt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(G){E!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),E=G)}function Se(G){G!==tg?(Pt(i.CULL_FACE),G!==L&&(G===Yd?i.cullFace(i.BACK):G===eg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),L=G}function Gt(G){G!==tt&&(q&&i.lineWidth(G),tt=G)}function Qe(G,At,J){G?(Pt(i.POLYGON_OFFSET_FILL),(j!==At||it!==J)&&(i.polygonOffset(At,J),j=At,it=J)):Ht(i.POLYGON_OFFSET_FILL)}function se(G){G?Pt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function R(G){G===void 0&&(G=i.TEXTURE0+U-1),Mt!==G&&(i.activeTexture(G),Mt=G)}function y(G,At,J){J===void 0&&(Mt===null?J=i.TEXTURE0+U-1:J=Mt);let Q=mt[J];Q===void 0&&(Q={type:void 0,texture:void 0},mt[J]=Q),(Q.type!==G||Q.texture!==At)&&(Mt!==J&&(i.activeTexture(J),Mt=J),i.bindTexture(G,At||Bt[G]),Q.type=G,Q.texture=At)}function W(){let G=mt[Mt];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ft(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function vt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ut(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Qt(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ie(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Tt(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qt(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ae(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(G){Yt.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Yt.copy(G))}function Xt(G){ot.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),ot.copy(G))}function Ce(G,At){let J=l.get(At);J===void 0&&(J=new WeakMap,l.set(At,J));let Q=J.get(G);Q===void 0&&(Q=i.getUniformBlockIndex(At,G.name),J.set(G,Q))}function xe(G,At){let Q=l.get(At).get(G);c.get(At)!==Q&&(i.uniformBlockBinding(At,Q,G.__bindingPointIndex),c.set(At,Q))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Mt=null,mt={},d={},f=new WeakMap,x=[],_=null,S=!1,g=null,u=null,I=null,P=null,T=null,Z=null,N=null,O=new le(0,0,0),z=0,A=!1,E=null,L=null,tt=null,j=null,it=null,Yt.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Pt,disable:Ht,bindFramebuffer:ie,drawBuffers:ye,useProgram:Ne,setBlending:F,setMaterial:jt,setFlipSided:oe,setCullFace:Se,setLineWidth:Gt,setPolygonOffset:Qe,setScissorTest:se,activeTexture:R,bindTexture:y,unbindTexture:W,compressedTexImage2D:ft,compressedTexImage3D:vt,texImage2D:qt,texImage3D:ae,updateUBOMapping:Ce,uniformBlockBinding:xe,texStorage2D:Ie,texStorage3D:Tt,texSubImage2D:ut,texSubImage3D:Qt,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Vt,scissor:de,viewport:Xt,reset:Ke}}function Yf(i,t,e,n){let s=Gy(n);switch(e){case lp:return i*t;case up:return i*t;case dp:return i*t*2;case Ru:return i*t/s.components*s.byteLength;case Cu:return i*t/s.components*s.byteLength;case fp:return i*t*2/s.components*s.byteLength;case Pu:return i*t*2/s.components*s.byteLength;case hp:return i*t*3/s.components*s.byteLength;case pi:return i*t*4/s.components*s.byteLength;case Iu:return i*t*4/s.components*s.byteLength;case Ya:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Za:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mh:case bh:return Math.max(i,16)*Math.max(t,8)/4;case yh:case Sh:return Math.max(i,8)*Math.max(t,8)/2;case Eh:case wh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Th:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ch:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ph:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Uh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ja:case Vh:case Hh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pp:case Gh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wh:case Xh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gy(i){switch(i){case cs:case op:return{byteLength:1,components:1};case Uo:case ap:case ko:return{byteLength:2,components:1};case Tu:case Au:return{byteLength:2,components:4};case ar:case wu:case Hi:return{byteLength:4,components:1};case cp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Wy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ve,h=new WeakMap,d,f=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,y){return x?new OffscreenCanvas(R,y):tc("canvas")}function S(R,y,W){let ft=1,vt=se(R);if((vt.width>W||vt.height>W)&&(ft=W/Math.max(vt.width,vt.height)),ft<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ut=Math.floor(ft*vt.width),Qt=Math.floor(ft*vt.height);d===void 0&&(d=_(ut,Qt));let Ft=y?_(ut,Qt):d;return Ft.width=ut,Ft.height=Qt,Ft.getContext("2d").drawImage(R,0,0,ut,Qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+ut+"x"+Qt+")."),Ft}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),R;return R}function g(R){return R.generateMipmaps}function u(R){i.generateMipmap(R)}function I(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(R,y,W,ft,vt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ut=y;if(y===i.RED&&(W===i.FLOAT&&(ut=i.R32F),W===i.HALF_FLOAT&&(ut=i.R16F),W===i.UNSIGNED_BYTE&&(ut=i.R8)),y===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ut=i.R8UI),W===i.UNSIGNED_SHORT&&(ut=i.R16UI),W===i.UNSIGNED_INT&&(ut=i.R32UI),W===i.BYTE&&(ut=i.R8I),W===i.SHORT&&(ut=i.R16I),W===i.INT&&(ut=i.R32I)),y===i.RG&&(W===i.FLOAT&&(ut=i.RG32F),W===i.HALF_FLOAT&&(ut=i.RG16F),W===i.UNSIGNED_BYTE&&(ut=i.RG8)),y===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ut=i.RG8UI),W===i.UNSIGNED_SHORT&&(ut=i.RG16UI),W===i.UNSIGNED_INT&&(ut=i.RG32UI),W===i.BYTE&&(ut=i.RG8I),W===i.SHORT&&(ut=i.RG16I),W===i.INT&&(ut=i.RG32I)),y===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),W===i.UNSIGNED_INT&&(ut=i.RGB32UI),W===i.BYTE&&(ut=i.RGB8I),W===i.SHORT&&(ut=i.RGB16I),W===i.INT&&(ut=i.RGB32I)),y===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),W===i.UNSIGNED_INT&&(ut=i.RGBA32UI),W===i.BYTE&&(ut=i.RGBA8I),W===i.SHORT&&(ut=i.RGBA16I),W===i.INT&&(ut=i.RGBA32I)),y===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),y===i.RGBA){let Qt=vt?Uc:Ve.getTransfer(ft);W===i.FLOAT&&(ut=i.RGBA32F),W===i.HALF_FLOAT&&(ut=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ut=Qt===rn?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function T(R,y){let W;return R?y===null||y===ar||y===to?W=i.DEPTH24_STENCIL8:y===Hi?W=i.DEPTH32F_STENCIL8:y===Uo&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ar||y===to?W=i.DEPTH_COMPONENT24:y===Hi?W=i.DEPTH_COMPONENT32F:y===Uo&&(W=i.DEPTH_COMPONENT16),W}function Z(R,y){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==mi&&R.minFilter!==bi?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function N(R){let y=R.target;y.removeEventListener("dispose",N),z(y),y.isVideoTexture&&h.delete(y)}function O(R){let y=R.target;y.removeEventListener("dispose",O),E(y)}function z(R){let y=n.get(R);if(y.__webglInit===void 0)return;let W=R.source,ft=f.get(W);if(ft){let vt=ft[y.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&A(R),Object.keys(ft).length===0&&f.delete(W)}n.remove(R)}function A(R){let y=n.get(R);i.deleteTexture(y.__webglTexture);let W=R.source,ft=f.get(W);delete ft[y.__cacheKey],o.memory.textures--}function E(R){let y=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(y.__webglFramebuffer[ft]))for(let vt=0;vt<y.__webglFramebuffer[ft].length;vt++)i.deleteFramebuffer(y.__webglFramebuffer[ft][vt]);else i.deleteFramebuffer(y.__webglFramebuffer[ft]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ft])}else{if(Array.isArray(y.__webglFramebuffer))for(let ft=0;ft<y.__webglFramebuffer.length;ft++)i.deleteFramebuffer(y.__webglFramebuffer[ft]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ft=0;ft<y.__webglColorRenderbuffer.length;ft++)y.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ft]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let W=R.textures;for(let ft=0,vt=W.length;ft<vt;ft++){let ut=n.get(W[ft]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(W[ft])}n.remove(R)}let L=0;function tt(){L=0}function j(){let R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function it(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function U(R,y){let W=n.get(R);if(R.isVideoTexture&&Gt(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){let ft=R.image;if(ft===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ot(W,R,y);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+y)}function q(R,y){let W=n.get(R);if(R.version>0&&W.__version!==R.version){ot(W,R,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+y)}function st(R,y){let W=n.get(R);if(R.version>0&&W.__version!==R.version){ot(W,R,y);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+y)}function $(R,y){let W=n.get(R);if(R.version>0&&W.__version!==R.version){gt(W,R,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+y)}let Mt={[_h]:i.REPEAT,[or]:i.CLAMP_TO_EDGE,[vh]:i.MIRRORED_REPEAT},mt={[mi]:i.NEAREST,[Cg]:i.NEAREST_MIPMAP_NEAREST,[_a]:i.NEAREST_MIPMAP_LINEAR,[bi]:i.LINEAR,[Il]:i.LINEAR_MIPMAP_NEAREST,[ss]:i.LINEAR_MIPMAP_LINEAR},Wt={[Dg]:i.NEVER,[kg]:i.ALWAYS,[Ug]:i.LESS,[gp]:i.LEQUAL,[Ng]:i.EQUAL,[Bg]:i.GEQUAL,[Og]:i.GREATER,[Fg]:i.NOTEQUAL};function bt(R,y){if(y.type===Hi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===bi||y.magFilter===Il||y.magFilter===_a||y.magFilter===ss||y.minFilter===bi||y.minFilter===Il||y.minFilter===_a||y.minFilter===ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Mt[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Mt[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Mt[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,mt[y.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,mt[y.minFilter]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Wt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===mi||y.minFilter!==_a&&y.minFilter!==ss||y.type===Hi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Yt(R,y){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",N));let ft=y.source,vt=f.get(ft);vt===void 0&&(vt={},f.set(ft,vt));let ut=it(y);if(ut!==R.__cacheKey){vt[ut]===void 0&&(vt[ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),vt[ut].usedTimes++;let Qt=vt[R.__cacheKey];Qt!==void 0&&(vt[R.__cacheKey].usedTimes--,Qt.usedTimes===0&&A(y)),R.__cacheKey=ut,R.__webglTexture=vt[ut].texture}return W}function ot(R,y,W){let ft=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ft=i.TEXTURE_3D);let vt=Yt(R,y),ut=y.source;e.bindTexture(ft,R.__webglTexture,i.TEXTURE0+W);let Qt=n.get(ut);if(ut.version!==Qt.__version||vt===!0){e.activeTexture(i.TEXTURE0+W);let Ft=Ve.getPrimaries(Ve.workingColorSpace),Vt=y.colorSpace===Di?null:Ve.getPrimaries(y.colorSpace),Ie=y.colorSpace===Di||Ft===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Tt=S(y.image,!1,s.maxTextureSize);Tt=Qe(y,Tt);let qt=r.convert(y.format,y.colorSpace),ae=r.convert(y.type),de=P(y.internalFormat,qt,ae,y.colorSpace,y.isVideoTexture);bt(ft,y);let Xt,Ce=y.mipmaps,xe=y.isVideoTexture!==!0,Ke=Qt.__version===void 0||vt===!0,G=ut.dataReady,At=Z(y,Tt);if(y.isDepthTexture)de=T(y.format===eo,y.type),Ke&&(xe?e.texStorage2D(i.TEXTURE_2D,1,de,Tt.width,Tt.height):e.texImage2D(i.TEXTURE_2D,0,de,Tt.width,Tt.height,0,qt,ae,null));else if(y.isDataTexture)if(Ce.length>0){xe&&Ke&&e.texStorage2D(i.TEXTURE_2D,At,de,Ce[0].width,Ce[0].height);for(let J=0,Q=Ce.length;J<Q;J++)Xt=Ce[J],xe?G&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Xt.width,Xt.height,qt,ae,Xt.data):e.texImage2D(i.TEXTURE_2D,J,de,Xt.width,Xt.height,0,qt,ae,Xt.data);y.generateMipmaps=!1}else xe?(Ke&&e.texStorage2D(i.TEXTURE_2D,At,de,Tt.width,Tt.height),G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt.width,Tt.height,qt,ae,Tt.data)):e.texImage2D(i.TEXTURE_2D,0,de,Tt.width,Tt.height,0,qt,ae,Tt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){xe&&Ke&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,de,Ce[0].width,Ce[0].height,Tt.depth);for(let J=0,Q=Ce.length;J<Q;J++)if(Xt=Ce[J],y.format!==pi)if(qt!==null)if(xe){if(G)if(y.layerUpdates.size>0){let St=Yf(Xt.width,Xt.height,y.format,y.type);for(let It of y.layerUpdates){let ge=Xt.data.subarray(It*St/Xt.data.BYTES_PER_ELEMENT,(It+1)*St/Xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,It,Xt.width,Xt.height,1,qt,ge)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Xt.width,Xt.height,Tt.depth,qt,Xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,de,Xt.width,Xt.height,Tt.depth,0,Xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?G&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Xt.width,Xt.height,Tt.depth,qt,ae,Xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,de,Xt.width,Xt.height,Tt.depth,0,qt,ae,Xt.data)}else{xe&&Ke&&e.texStorage2D(i.TEXTURE_2D,At,de,Ce[0].width,Ce[0].height);for(let J=0,Q=Ce.length;J<Q;J++)Xt=Ce[J],y.format!==pi?qt!==null?xe?G&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Xt.width,Xt.height,qt,Xt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,de,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?G&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Xt.width,Xt.height,qt,ae,Xt.data):e.texImage2D(i.TEXTURE_2D,J,de,Xt.width,Xt.height,0,qt,ae,Xt.data)}else if(y.isDataArrayTexture)if(xe){if(Ke&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,de,Tt.width,Tt.height,Tt.depth),G)if(y.layerUpdates.size>0){let J=Yf(Tt.width,Tt.height,y.format,y.type);for(let Q of y.layerUpdates){let St=Tt.data.subarray(Q*J/Tt.data.BYTES_PER_ELEMENT,(Q+1)*J/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,Tt.width,Tt.height,1,qt,ae,St)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,qt,ae,Tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,de,Tt.width,Tt.height,Tt.depth,0,qt,ae,Tt.data);else if(y.isData3DTexture)xe?(Ke&&e.texStorage3D(i.TEXTURE_3D,At,de,Tt.width,Tt.height,Tt.depth),G&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,qt,ae,Tt.data)):e.texImage3D(i.TEXTURE_3D,0,de,Tt.width,Tt.height,Tt.depth,0,qt,ae,Tt.data);else if(y.isFramebufferTexture){if(Ke)if(xe)e.texStorage2D(i.TEXTURE_2D,At,de,Tt.width,Tt.height);else{let J=Tt.width,Q=Tt.height;for(let St=0;St<At;St++)e.texImage2D(i.TEXTURE_2D,St,de,J,Q,0,qt,ae,null),J>>=1,Q>>=1}}else if(Ce.length>0){if(xe&&Ke){let J=se(Ce[0]);e.texStorage2D(i.TEXTURE_2D,At,de,J.width,J.height)}for(let J=0,Q=Ce.length;J<Q;J++)Xt=Ce[J],xe?G&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,qt,ae,Xt):e.texImage2D(i.TEXTURE_2D,J,de,qt,ae,Xt);y.generateMipmaps=!1}else if(xe){if(Ke){let J=se(Tt);e.texStorage2D(i.TEXTURE_2D,At,de,J.width,J.height)}G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,qt,ae,Tt)}else e.texImage2D(i.TEXTURE_2D,0,de,qt,ae,Tt);g(y)&&u(ft),Qt.__version=ut.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function gt(R,y,W){if(y.image.length!==6)return;let ft=Yt(R,y),vt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let ut=n.get(vt);if(vt.version!==ut.__version||ft===!0){e.activeTexture(i.TEXTURE0+W);let Qt=Ve.getPrimaries(Ve.workingColorSpace),Ft=y.colorSpace===Di?null:Ve.getPrimaries(y.colorSpace),Vt=y.colorSpace===Di||Qt===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let Ie=y.isCompressedTexture||y.image[0].isCompressedTexture,Tt=y.image[0]&&y.image[0].isDataTexture,qt=[];for(let Q=0;Q<6;Q++)!Ie&&!Tt?qt[Q]=S(y.image[Q],!0,s.maxCubemapSize):qt[Q]=Tt?y.image[Q].image:y.image[Q],qt[Q]=Qe(y,qt[Q]);let ae=qt[0],de=r.convert(y.format,y.colorSpace),Xt=r.convert(y.type),Ce=P(y.internalFormat,de,Xt,y.colorSpace),xe=y.isVideoTexture!==!0,Ke=ut.__version===void 0||ft===!0,G=vt.dataReady,At=Z(y,ae);bt(i.TEXTURE_CUBE_MAP,y);let J;if(Ie){xe&&Ke&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Ce,ae.width,ae.height);for(let Q=0;Q<6;Q++){J=qt[Q].mipmaps;for(let St=0;St<J.length;St++){let It=J[St];y.format!==pi?de!==null?xe?G&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St,0,0,It.width,It.height,de,It.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St,Ce,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St,0,0,It.width,It.height,de,Xt,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St,Ce,It.width,It.height,0,de,Xt,It.data)}}}else{if(J=y.mipmaps,xe&&Ke){J.length>0&&At++;let Q=se(qt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Ce,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(Tt){xe?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,qt[Q].width,qt[Q].height,de,Xt,qt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ce,qt[Q].width,qt[Q].height,0,de,Xt,qt[Q].data);for(let St=0;St<J.length;St++){let ge=J[St].image[Q].image;xe?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St+1,0,0,ge.width,ge.height,de,Xt,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St+1,Ce,ge.width,ge.height,0,de,Xt,ge.data)}}else{xe?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,de,Xt,qt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ce,de,Xt,qt[Q]);for(let St=0;St<J.length;St++){let It=J[St];xe?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St+1,0,0,de,Xt,It.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St+1,Ce,de,Xt,It.image[Q])}}}g(y)&&u(i.TEXTURE_CUBE_MAP),ut.__version=vt.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Bt(R,y,W,ft,vt,ut){let Qt=r.convert(W.format,W.colorSpace),Ft=r.convert(W.type),Vt=P(W.internalFormat,Qt,Ft,W.colorSpace),Ie=n.get(y),Tt=n.get(W);if(Tt.__renderTarget=y,!Ie.__hasExternalTextures){let qt=Math.max(1,y.width>>ut),ae=Math.max(1,y.height>>ut);vt===i.TEXTURE_3D||vt===i.TEXTURE_2D_ARRAY?e.texImage3D(vt,ut,Vt,qt,ae,y.depth,0,Qt,Ft,null):e.texImage2D(vt,ut,Vt,qt,ae,0,Qt,Ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Se(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,vt,Tt.__webglTexture,0,oe(y)):(vt===i.TEXTURE_2D||vt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,vt,Tt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(R,y,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){let ft=y.depthTexture,vt=ft&&ft.isDepthTexture?ft.type:null,ut=T(y.stencilBuffer,vt),Qt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=oe(y);Se(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft,ut,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,ut,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ut,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Qt,i.RENDERBUFFER,R)}else{let ft=y.textures;for(let vt=0;vt<ft.length;vt++){let ut=ft[vt],Qt=r.convert(ut.format,ut.colorSpace),Ft=r.convert(ut.type),Vt=P(ut.internalFormat,Qt,Ft,ut.colorSpace),Ie=oe(y);W&&Se(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,Vt,y.width,y.height):Se(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,Vt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Vt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ft=n.get(y.depthTexture);ft.__renderTarget=y,(!ft.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),U(y.depthTexture,0);let vt=ft.__webglTexture,ut=oe(y);if(y.depthTexture.format===Kr)Se(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,vt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,vt,0);else if(y.depthTexture.format===eo)Se(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,vt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function ie(R){let y=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let ft=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ft){let vt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ft.removeEventListener("dispose",vt)};ft.addEventListener("dispose",vt),y.__depthDisposeCallback=vt}y.__boundDepthTexture=ft}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Ht(y.__webglFramebuffer,R)}else if(W){y.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ft]),y.__webglDepthbuffer[ft]===void 0)y.__webglDepthbuffer[ft]=i.createRenderbuffer(),Pt(y.__webglDepthbuffer[ft],R,!1);else{let vt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=y.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,ut)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Pt(y.__webglDepthbuffer,R,!1);else{let ft=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(R,y,W){let ft=n.get(R);y!==void 0&&Bt(ft.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ie(R)}function Ne(R){let y=R.texture,W=n.get(R),ft=n.get(y);R.addEventListener("dispose",O);let vt=R.textures,ut=R.isWebGLCubeRenderTarget===!0,Qt=vt.length>1;if(Qt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=y.version,o.memory.textures++),ut){W.__webglFramebuffer=[];for(let Ft=0;Ft<6;Ft++)if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer[Ft]=[];for(let Vt=0;Vt<y.mipmaps.length;Vt++)W.__webglFramebuffer[Ft][Vt]=i.createFramebuffer()}else W.__webglFramebuffer[Ft]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer=[];for(let Ft=0;Ft<y.mipmaps.length;Ft++)W.__webglFramebuffer[Ft]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Qt)for(let Ft=0,Vt=vt.length;Ft<Vt;Ft++){let Ie=n.get(vt[Ft]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Se(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Ft=0;Ft<vt.length;Ft++){let Vt=vt[Ft];W.__webglColorRenderbuffer[Ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Ft]);let Ie=r.convert(Vt.format,Vt.colorSpace),Tt=r.convert(Vt.type),qt=P(Vt.internalFormat,Ie,Tt,Vt.colorSpace,R.isXRRenderTarget===!0),ae=oe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,qt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,W.__webglColorRenderbuffer[Ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),bt(i.TEXTURE_CUBE_MAP,y);for(let Ft=0;Ft<6;Ft++)if(y.mipmaps&&y.mipmaps.length>0)for(let Vt=0;Vt<y.mipmaps.length;Vt++)Bt(W.__webglFramebuffer[Ft][Vt],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Vt);else Bt(W.__webglFramebuffer[Ft],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0);g(y)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Qt){for(let Ft=0,Vt=vt.length;Ft<Vt;Ft++){let Ie=vt[Ft],Tt=n.get(Ie);e.bindTexture(i.TEXTURE_2D,Tt.__webglTexture),bt(i.TEXTURE_2D,Ie),Bt(W.__webglFramebuffer,R,Ie,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,0),g(Ie)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let Ft=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ft=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ft,ft.__webglTexture),bt(Ft,y),y.mipmaps&&y.mipmaps.length>0)for(let Vt=0;Vt<y.mipmaps.length;Vt++)Bt(W.__webglFramebuffer[Vt],R,y,i.COLOR_ATTACHMENT0,Ft,Vt);else Bt(W.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,Ft,0);g(y)&&u(Ft),e.unbindTexture()}R.depthBuffer&&ie(R)}function Pe(R){let y=R.textures;for(let W=0,ft=y.length;W<ft;W++){let vt=y[W];if(g(vt)){let ut=I(R),Qt=n.get(vt).__webglTexture;e.bindTexture(ut,Qt),u(ut),e.unbindTexture()}}}let ln=[],F=[];function jt(R){if(R.samples>0){if(Se(R)===!1){let y=R.textures,W=R.width,ft=R.height,vt=i.COLOR_BUFFER_BIT,ut=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Qt=n.get(R),Ft=y.length>1;if(Ft)for(let Vt=0;Vt<y.length;Vt++)e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Vt=0;Vt<y.length;Vt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(vt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(vt|=i.STENCIL_BUFFER_BIT)),Ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Qt.__webglColorRenderbuffer[Vt]);let Ie=n.get(y[Vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,W,ft,0,0,W,ft,vt,i.NEAREST),c===!0&&(ln.length=0,F.length=0,ln.push(i.COLOR_ATTACHMENT0+Vt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ln.push(ut),F.push(ut),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ln))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ft)for(let Vt=0;Vt<y.length;Vt++){e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,Qt.__webglColorRenderbuffer[Vt]);let Ie=n.get(y[Vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,Ie,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function oe(R){return Math.min(s.maxSamples,R.samples)}function Se(R){let y=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Gt(R){let y=o.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Qe(R,y){let W=R.colorSpace,ft=R.format,vt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==so&&W!==Di&&(Ve.getTransfer(W)===rn?(ft!==pi||vt!==cs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),y}function se(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=j,this.resetTextureUnits=tt,this.setTexture2D=U,this.setTexture2DArray=q,this.setTexture3D=st,this.setTextureCube=$,this.rebindTextures=ye,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=Se}function Xy(i,t){function e(n,s=Di){let r,o=Ve.getTransfer(s);if(n===cs)return i.UNSIGNED_BYTE;if(n===Tu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Au)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===op)return i.BYTE;if(n===ap)return i.SHORT;if(n===Uo)return i.UNSIGNED_SHORT;if(n===wu)return i.INT;if(n===ar)return i.UNSIGNED_INT;if(n===Hi)return i.FLOAT;if(n===ko)return i.HALF_FLOAT;if(n===lp)return i.ALPHA;if(n===hp)return i.RGB;if(n===pi)return i.RGBA;if(n===up)return i.LUMINANCE;if(n===dp)return i.LUMINANCE_ALPHA;if(n===Kr)return i.DEPTH_COMPONENT;if(n===eo)return i.DEPTH_STENCIL;if(n===Ru)return i.RED;if(n===Cu)return i.RED_INTEGER;if(n===fp)return i.RG;if(n===Pu)return i.RG_INTEGER;if(n===Iu)return i.RGBA_INTEGER;if(n===Ya||n===Ka||n===Za||n===$a)if(o===rn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yh||n===Mh||n===Sh||n===bh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Eh||n===wh||n===Th)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Eh||n===wh)return o===rn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Th)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ah||n===Rh||n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===Uh||n===Nh||n===Oh||n===Fh||n===Bh||n===kh||n===zh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ah)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rh)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ch)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ph)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ih)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lh)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dh)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uh)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nh)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oh)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fh)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bh)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kh)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zh)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ja||n===Vh||n===Hh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ja)return o===rn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pp||n===Gh||n===Wh||n===Xh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===to?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var au=class extends jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ps=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},qy={type:"move"},Do=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let S of t.hand.values()){let g=e.getJointPose(S,n),u=this._getHandJoint(l,S);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),x=.02,_=.005;l.inputState.pinching&&f>x+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=x-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ps;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Yy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ky=`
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

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Xn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ai({vertexShader:Yy,fragmentShader:Ky,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xn(new lc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lu=class extends Us{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,x=null,_=null,S=new cu,g=e.getContextAttributes(),u=null,I=null,P=[],T=[],Z=new ve,N=null,O=new jn;O.viewport=new He;let z=new jn;z.viewport=new He;let A=[O,z],E=new au,L=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let gt=P[ot];return gt===void 0&&(gt=new Do,P[ot]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(ot){let gt=P[ot];return gt===void 0&&(gt=new Do,P[ot]=gt),gt.getGripSpace()},this.getHand=function(ot){let gt=P[ot];return gt===void 0&&(gt=new Do,P[ot]=gt),gt.getHandSpace()};function j(ot){let gt=T.indexOf(ot.inputSource);if(gt===-1)return;let Bt=P[gt];Bt!==void 0&&(Bt.update(ot.inputSource,ot.frame,l||o),Bt.dispatchEvent({type:ot.type,data:ot.inputSource}))}function it(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",it),s.removeEventListener("inputsourceschange",U);for(let ot=0;ot<P.length;ot++){let gt=T[ot];gt!==null&&(T[ot]=null,P[ot].disconnect(gt))}L=null,tt=null,S.reset(),t.setRenderTarget(u),x=null,f=null,d=null,s=null,I=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(N),t.setSize(Z.width,Z.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){a=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ot){l=ot},this.getBaseLayer=function(){return f!==null?f:x},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",it),s.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await e.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(Z),s.renderState.layers===void 0){let gt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),I=new ls(x.framebufferWidth,x.framebufferHeight,{format:pi,type:cs,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let gt=null,Bt=null,Pt=null;g.depth&&(Pt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=g.stencil?eo:Kr,Bt=g.stencil?to:ar);let Ht={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),I=new ls(f.textureWidth,f.textureHeight,{format:pi,type:cs,depthTexture:new dc(f.textureWidth,f.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function U(ot){for(let gt=0;gt<ot.removed.length;gt++){let Bt=ot.removed[gt],Pt=T.indexOf(Bt);Pt>=0&&(T[Pt]=null,P[Pt].disconnect(Bt))}for(let gt=0;gt<ot.added.length;gt++){let Bt=ot.added[gt],Pt=T.indexOf(Bt);if(Pt===-1){for(let ie=0;ie<P.length;ie++)if(ie>=T.length){T.push(Bt),Pt=ie;break}else if(T[ie]===null){T[ie]=Bt,Pt=ie;break}if(Pt===-1)break}let Ht=P[Pt];Ht&&Ht.connect(Bt)}}let q=new H,st=new H;function $(ot,gt,Bt){q.setFromMatrixPosition(gt.matrixWorld),st.setFromMatrixPosition(Bt.matrixWorld);let Pt=q.distanceTo(st),Ht=gt.projectionMatrix.elements,ie=Bt.projectionMatrix.elements,ye=Ht[14]/(Ht[10]-1),Ne=Ht[14]/(Ht[10]+1),Pe=(Ht[9]+1)/Ht[5],ln=(Ht[9]-1)/Ht[5],F=(Ht[8]-1)/Ht[0],jt=(ie[8]+1)/ie[0],oe=ye*F,Se=ye*jt,Gt=Pt/(-F+jt),Qe=Gt*-F;if(gt.matrixWorld.decompose(ot.position,ot.quaternion,ot.scale),ot.translateX(Qe),ot.translateZ(Gt),ot.matrixWorld.compose(ot.position,ot.quaternion,ot.scale),ot.matrixWorldInverse.copy(ot.matrixWorld).invert(),Ht[10]===-1)ot.projectionMatrix.copy(gt.projectionMatrix),ot.projectionMatrixInverse.copy(gt.projectionMatrixInverse);else{let se=ye+Gt,R=Ne+Gt,y=oe-Qe,W=Se+(Pt-Qe),ft=Pe*Ne/R*se,vt=ln*Ne/R*se;ot.projectionMatrix.makePerspective(y,W,ft,vt,se,R),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert()}}function Mt(ot,gt){gt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(gt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let gt=ot.near,Bt=ot.far;S.texture!==null&&(S.depthNear>0&&(gt=S.depthNear),S.depthFar>0&&(Bt=S.depthFar)),E.near=z.near=O.near=gt,E.far=z.far=O.far=Bt,(L!==E.near||tt!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),L=E.near,tt=E.far),O.layers.mask=ot.layers.mask|2,z.layers.mask=ot.layers.mask|4,E.layers.mask=O.layers.mask|z.layers.mask;let Pt=ot.parent,Ht=E.cameras;Mt(E,Pt);for(let ie=0;ie<Ht.length;ie++)Mt(Ht[ie],Pt);Ht.length===2?$(E,O,z):E.projectionMatrix.copy(O.projectionMatrix),mt(ot,E,Pt)};function mt(ot,gt,Bt){Bt===null?ot.matrix.copy(gt.matrixWorld):(ot.matrix.copy(Bt.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(gt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(gt.projectionMatrix),ot.projectionMatrixInverse.copy(gt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=No*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&x===null))return c},this.setFoveation=function(ot){c=ot,f!==null&&(f.fixedFoveation=ot),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ot)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(E)};let Wt=null;function bt(ot,gt){if(h=gt.getViewerPose(l||o),_=gt,h!==null){let Bt=h.views;x!==null&&(t.setRenderTargetFramebuffer(I,x.framebuffer),t.setRenderTarget(I));let Pt=!1;Bt.length!==E.cameras.length&&(E.cameras.length=0,Pt=!0);for(let ie=0;ie<Bt.length;ie++){let ye=Bt[ie],Ne=null;if(x!==null)Ne=x.getViewport(ye);else{let ln=d.getViewSubImage(f,ye);Ne=ln.viewport,ie===0&&(t.setRenderTargetTextures(I,ln.colorTexture,f.ignoreDepthValues?void 0:ln.depthStencilTexture),t.setRenderTarget(I))}let Pe=A[ie];Pe===void 0&&(Pe=new jn,Pe.layers.enable(ie),Pe.viewport=new He,A[ie]=Pe),Pe.matrix.fromArray(ye.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(ye.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),ie===0&&(E.matrix.copy(Pe.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Pt===!0&&E.cameras.push(Pe)}let Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){let ie=d.getDepthInformation(Bt[0]);ie&&ie.isValid&&ie.texture&&S.init(t,ie,s.renderState)}}for(let Bt=0;Bt<P.length;Bt++){let Pt=T[Bt],Ht=P[Bt];Pt!==null&&Ht!==void 0&&Ht.update(Pt,gt,l||o)}Wt&&Wt(ot,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),_=null}let Yt=new Mp;Yt.setAnimationLoop(bt),this.setAnimationLoop=function(ot){Wt=ot},this.dispose=function(){}}},nr=new Gi,Zy=new Ye;function $y(i,t){function e(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function n(g,u){u.color.getRGB(g.fogColor.value,yp(i)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,I,P,T){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(g,u):u.isMeshToonMaterial?(r(g,u),d(g,u)):u.isMeshPhongMaterial?(r(g,u),h(g,u)):u.isMeshStandardMaterial?(r(g,u),f(g,u),u.isMeshPhysicalMaterial&&x(g,u,T)):u.isMeshMatcapMaterial?(r(g,u),_(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),S(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(o(g,u),u.isLineDashedMaterial&&a(g,u)):u.isPointsMaterial?c(g,u,I,P):u.isSpriteMaterial?l(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,e(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Wn&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,e(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Wn&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,e(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,e(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let I=t.get(u),P=I.envMap,T=I.envMapRotation;P&&(g.envMap.value=P,nr.copy(T),nr.x*=-1,nr.y*=-1,nr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),g.envMapRotation.value.setFromMatrix4(Zy.makeRotationFromEuler(nr)),g.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,g.aoMapTransform))}function o(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform))}function a(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function c(g,u,I,P){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*I,g.scale.value=P*.5,u.map&&(g.map.value=u.map,e(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function l(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function d(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function f(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function x(g,u,I){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Wn&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=I.texture,g.transmissionSamplerSize.value.set(I.width,I.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,u){u.matcap&&(g.matcap.value=u.matcap)}function S(g,u){let I=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(I.matrixWorld),g.nearDistance.value=I.shadow.camera.near,g.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jy(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(I,P){let T=P.program;n.uniformBlockBinding(I,T)}function l(I,P){let T=s[I.id];T===void 0&&(_(I),T=h(I),s[I.id]=T,I.addEventListener("dispose",g));let Z=P.program;n.updateUBOMapping(I,Z);let N=t.render.frame;r[I.id]!==N&&(f(I),r[I.id]=N)}function h(I){let P=d();I.__bindingPointIndex=P;let T=i.createBuffer(),Z=I.__size,N=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,Z,N),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,P,T),T}function d(){for(let I=0;I<a;I++)if(o.indexOf(I)===-1)return o.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(I){let P=s[I.id],T=I.uniforms,Z=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let N=0,O=T.length;N<O;N++){let z=Array.isArray(T[N])?T[N]:[T[N]];for(let A=0,E=z.length;A<E;A++){let L=z[A];if(x(L,N,A,Z)===!0){let tt=L.__offset,j=Array.isArray(L.value)?L.value:[L.value],it=0;for(let U=0;U<j.length;U++){let q=j[U],st=S(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,tt+it,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,it),it+=st.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,tt,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function x(I,P,T,Z){let N=I.value,O=P+"_"+T;if(Z[O]===void 0)return typeof N=="number"||typeof N=="boolean"?Z[O]=N:Z[O]=N.clone(),!0;{let z=Z[O];if(typeof N=="number"||typeof N=="boolean"){if(z!==N)return Z[O]=N,!0}else if(z.equals(N)===!1)return z.copy(N),!0}return!1}function _(I){let P=I.uniforms,T=0,Z=16;for(let O=0,z=P.length;O<z;O++){let A=Array.isArray(P[O])?P[O]:[P[O]];for(let E=0,L=A.length;E<L;E++){let tt=A[E],j=Array.isArray(tt.value)?tt.value:[tt.value];for(let it=0,U=j.length;it<U;it++){let q=j[it],st=S(q),$=T%Z,Mt=$%st.boundary,mt=$+Mt;T+=Mt,mt!==0&&Z-mt<st.storage&&(T+=Z-mt),tt.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),tt.__offset=T,T+=st.storage}}}let N=T%Z;return N>0&&(T+=Z-N),I.__size=T,I.__cache={},this}function S(I){let P={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(P.boundary=4,P.storage=4):I.isVector2?(P.boundary=8,P.storage=8):I.isVector3||I.isColor?(P.boundary=16,P.storage=12):I.isVector4?(P.boundary=16,P.storage=16):I.isMatrix3?(P.boundary=48,P.storage=48):I.isMatrix4?(P.boundary=64,P.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),P}function g(I){let P=I.target;P.removeEventListener("dispose",g);let T=o.indexOf(P.__bindingPointIndex);o.splice(T,1),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function u(){for(let I in s)i.deleteBuffer(s[I]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var fc=class{constructor(t={}){let{canvas:e=n0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let _=new Uint32Array(4),S=new Int32Array(4),g=null,u=null,I=[],P=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Hn,this.toneMapping=Ls,this.toneMappingExposure=1;let T=this,Z=!1,N=0,O=0,z=null,A=-1,E=null,L=new He,tt=new He,j=null,it=new le(0),U=0,q=e.width,st=e.height,$=1,Mt=null,mt=null,Wt=new He(0,0,q,st),bt=new He(0,0,q,st),Yt=!1,ot=new Oo,gt=!1,Bt=!1,Pt=new Ye,Ht=new Ye,ie=new H,ye=new He,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function ln(){return z===null?$:1}let F=n;function jt(b,X){return e.getContext(b,X)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",It,!1),F===null){let X="webgl2";if(F=jt(X,b),F===null)throw jt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let oe,Se,Gt,Qe,se,R,y,W,ft,vt,ut,Qt,Ft,Vt,Ie,Tt,qt,ae,de,Xt,Ce,xe,Ke,G;function At(){oe=new fv(F),oe.init(),xe=new Xy(F,oe),Se=new av(F,oe,t,xe),Gt=new Hy(F,oe),Se.reverseDepthBuffer&&f&&Gt.buffers.depth.setReversed(!0),Qe=new gv(F),se=new Cy,R=new Wy(F,oe,Gt,se,Se,xe,Qe),y=new lv(T),W=new dv(T),ft=new b0(F),Ke=new rv(F,ft),vt=new pv(F,ft,Qe,Ke),ut=new _v(F,vt,ft,Qe),de=new xv(F,Se,R),Tt=new cv(se),Qt=new Ry(T,y,W,oe,Se,Ke,Tt),Ft=new $y(T,se),Vt=new Iy,Ie=new Fy(oe),ae=new sv(T,y,W,Gt,ut,x,c),qt=new zy(T,ut,Se),G=new Jy(F,Qe,Se,Gt),Xt=new ov(F,oe,Qe),Ce=new mv(F,oe,Qe),Qe.programs=Qt.programs,T.capabilities=Se,T.extensions=oe,T.properties=se,T.renderLists=Vt,T.shadowMap=qt,T.state=Gt,T.info=Qe}At();let J=new lu(T,F);this.xr=J,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=oe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=oe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(b){b!==void 0&&($=b,this.setSize(q,st,!1))},this.getSize=function(b){return b.set(q,st)},this.setSize=function(b,X,K=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,st=X,e.width=Math.floor(b*$),e.height=Math.floor(X*$),K===!0&&(e.style.width=b+"px",e.style.height=X+"px"),this.setViewport(0,0,b,X)},this.getDrawingBufferSize=function(b){return b.set(q*$,st*$).floor()},this.setDrawingBufferSize=function(b,X,K){q=b,st=X,$=K,e.width=Math.floor(b*K),e.height=Math.floor(X*K),this.setViewport(0,0,b,X)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(Wt)},this.setViewport=function(b,X,K,rt){b.isVector4?Wt.set(b.x,b.y,b.z,b.w):Wt.set(b,X,K,rt),Gt.viewport(L.copy(Wt).multiplyScalar($).round())},this.getScissor=function(b){return b.copy(bt)},this.setScissor=function(b,X,K,rt){b.isVector4?bt.set(b.x,b.y,b.z,b.w):bt.set(b,X,K,rt),Gt.scissor(tt.copy(bt).multiplyScalar($).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(b){Gt.setScissorTest(Yt=b)},this.setOpaqueSort=function(b){Mt=b},this.setTransparentSort=function(b){mt=b},this.getClearColor=function(b){return b.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor.apply(ae,arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha.apply(ae,arguments)},this.clear=function(b=!0,X=!0,K=!0){let rt=0;if(b){let Y=!1;if(z!==null){let wt=z.texture.format;Y=wt===Iu||wt===Pu||wt===Cu}if(Y){let wt=z.texture.type,kt=wt===cs||wt===ar||wt===Uo||wt===to||wt===Tu||wt===Au,Ot=ae.getClearColor(),Kt=ae.getClearAlpha(),ce=Ot.r,pe=Ot.g,te=Ot.b;kt?(_[0]=ce,_[1]=pe,_[2]=te,_[3]=Kt,F.clearBufferuiv(F.COLOR,0,_)):(S[0]=ce,S[1]=pe,S[2]=te,S[3]=Kt,F.clearBufferiv(F.COLOR,0,S))}else rt|=F.COLOR_BUFFER_BIT}X&&(rt|=F.DEPTH_BUFFER_BIT),K&&(rt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",It,!1),Vt.dispose(),Ie.dispose(),se.dispose(),y.dispose(),W.dispose(),ut.dispose(),Ke.dispose(),G.dispose(),Qt.dispose(),J.dispose(),J.removeEventListener("sessionstart",mn),J.removeEventListener("sessionend",ks),gi.stop()};function Q(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Z=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),Z=!1;let b=Qe.autoReset,X=qt.enabled,K=qt.autoUpdate,rt=qt.needsUpdate,Y=qt.type;At(),Qe.autoReset=b,qt.enabled=X,qt.autoUpdate=K,qt.needsUpdate=rt,qt.type=Y}function It(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ge(b){let X=b.target;X.removeEventListener("dispose",ge),Le(X)}function Le(b){hn(b),se.remove(b)}function hn(b){let X=se.get(b).programs;X!==void 0&&(X.forEach(function(K){Qt.releaseProgram(K)}),b.isShaderMaterial&&Qt.releaseShaderCache(b))}this.renderBufferDirect=function(b,X,K,rt,Y,wt){X===null&&(X=Ne);let kt=Y.isMesh&&Y.matrixWorld.determinant()<0,Ot=Yo(b,X,K,rt,Y);Gt.setMaterial(rt,kt);let Kt=K.index,ce=1;if(rt.wireframe===!0){if(Kt=vt.getWireframeAttribute(K),Kt===void 0)return;ce=2}let pe=K.drawRange,te=K.attributes.position,Oe=pe.start*ce,tn=(pe.start+pe.count)*ce;wt!==null&&(Oe=Math.max(Oe,wt.start*ce),tn=Math.min(tn,(wt.start+wt.count)*ce)),Kt!==null?(Oe=Math.max(Oe,0),tn=Math.min(tn,Kt.count)):te!=null&&(Oe=Math.max(Oe,0),tn=Math.min(tn,te.count));let en=tn-Oe;if(en<0||en===1/0)return;Ke.setup(Y,rt,Ot,K,Kt);let In,Be=Xt;if(Kt!==null&&(In=ft.get(Kt),Be=Ce,Be.setIndex(In)),Y.isMesh)rt.wireframe===!0?(Gt.setLineWidth(rt.wireframeLinewidth*ln()),Be.setMode(F.LINES)):Be.setMode(F.TRIANGLES);else if(Y.isLine){let $t=rt.linewidth;$t===void 0&&($t=1),Gt.setLineWidth($t*ln()),Y.isLineSegments?Be.setMode(F.LINES):Y.isLineLoop?Be.setMode(F.LINE_LOOP):Be.setMode(F.LINE_STRIP)}else Y.isPoints?Be.setMode(F.POINTS):Y.isSprite&&Be.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Be.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))Be.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let $t=Y._multiDrawStarts,xi=Y._multiDrawCounts,De=Y._multiDrawCount,qn=Kt?ft.get(Kt).bytesPerElement:1,Fi=se.get(rt).currentProgram.getUniforms();for(let Bn=0;Bn<De;Bn++)Fi.setValue(F,"_gl_DrawID",Bn),Be.render($t[Bn]/qn,xi[Bn])}else if(Y.isInstancedMesh)Be.renderInstances(Oe,en,Y.count);else if(K.isInstancedBufferGeometry){let $t=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,xi=Math.min(K.instanceCount,$t);Be.renderInstances(Oe,en,xi)}else Be.render(Oe,en)};function Ae(b,X,K){b.transparent===!0&&b.side===Li&&b.forceSinglePass===!1?(b.side=Wn,b.needsUpdate=!0,Vs(b,X,K),b.side=Ds,b.needsUpdate=!0,Vs(b,X,K),b.side=Li):Vs(b,X,K)}this.compile=function(b,X,K=null){K===null&&(K=b),u=Ie.get(K),u.init(X),P.push(u),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(u.pushLight(Y),Y.castShadow&&u.pushShadow(Y))}),b!==K&&b.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(u.pushLight(Y),Y.castShadow&&u.pushShadow(Y))}),u.setupLights();let rt=new Set;return b.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let wt=Y.material;if(wt)if(Array.isArray(wt))for(let kt=0;kt<wt.length;kt++){let Ot=wt[kt];Ae(Ot,K,Y),rt.add(Ot)}else Ae(wt,K,Y),rt.add(wt)}),P.pop(),u=null,rt},this.compileAsync=function(b,X,K=null){let rt=this.compile(b,X,K);return new Promise(Y=>{function wt(){if(rt.forEach(function(kt){se.get(kt).currentProgram.isReady()&&rt.delete(kt)}),rt.size===0){Y(b);return}setTimeout(wt,10)}oe.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let dn=null;function Ze(b){dn&&dn(b)}function mn(){gi.stop()}function ks(){gi.start()}let gi=new Mp;gi.setAnimationLoop(Ze),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(b){dn=b,J.setAnimationLoop(b),b===null?gi.stop():gi.start()},J.addEventListener("sessionstart",mn),J.addEventListener("sessionend",ks),this.render=function(b,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(X),X=J.getCamera()),b.isScene===!0&&b.onBeforeRender(T,b,X,z),u=Ie.get(b,P.length),u.init(X),P.push(u),Ht.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ot.setFromProjectionMatrix(Ht),Bt=this.localClippingEnabled,gt=Tt.init(this.clippingPlanes,Bt),g=Vt.get(b,I.length),g.init(),I.push(g),J.enabled===!0&&J.isPresenting===!0){let wt=T.xr.getDepthSensingMesh();wt!==null&&zs(wt,X,-1/0,T.sortObjects)}zs(b,X,0,T.sortObjects),g.finish(),T.sortObjects===!0&&g.sort(Mt,mt),Pe=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Pe&&ae.addToRenderList(g,b),this.info.render.frame++,gt===!0&&Tt.beginShadows();let K=u.state.shadowsArray;qt.render(K,b,X),gt===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let rt=g.opaque,Y=g.transmissive;if(u.setupLights(),X.isArrayCamera){let wt=X.cameras;if(Y.length>0)for(let kt=0,Ot=wt.length;kt<Ot;kt++){let Kt=wt[kt];co(rt,Y,b,Kt)}Pe&&ae.render(b);for(let kt=0,Ot=wt.length;kt<Ot;kt++){let Kt=wt[kt];Wo(g,b,Kt,Kt.viewport)}}else Y.length>0&&co(rt,Y,b,X),Pe&&ae.render(b),Wo(g,b,X);z!==null&&(R.updateMultisampleRenderTarget(z),R.updateRenderTargetMipmap(z)),b.isScene===!0&&b.onAfterRender(T,b,X),Ke.resetDefaultState(),A=-1,E=null,P.pop(),P.length>0?(u=P[P.length-1],gt===!0&&Tt.setGlobalState(T.clippingPlanes,u.state.camera)):u=null,I.pop(),I.length>0?g=I[I.length-1]:g=null};function zs(b,X,K,rt){if(b.visible===!1)return;if(b.layers.test(X.layers)){if(b.isGroup)K=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(X);else if(b.isLight)u.pushLight(b),b.castShadow&&u.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ot.intersectsSprite(b)){rt&&ye.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ht);let kt=ut.update(b),Ot=b.material;Ot.visible&&g.push(b,kt,Ot,K,ye.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ot.intersectsObject(b))){let kt=ut.update(b),Ot=b.material;if(rt&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ye.copy(b.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),ye.copy(kt.boundingSphere.center)),ye.applyMatrix4(b.matrixWorld).applyMatrix4(Ht)),Array.isArray(Ot)){let Kt=kt.groups;for(let ce=0,pe=Kt.length;ce<pe;ce++){let te=Kt[ce],Oe=Ot[te.materialIndex];Oe&&Oe.visible&&g.push(b,kt,Oe,K,ye.z,te)}}else Ot.visible&&g.push(b,kt,Ot,K,ye.z,null)}}let wt=b.children;for(let kt=0,Ot=wt.length;kt<Ot;kt++)zs(wt[kt],X,K,rt)}function Wo(b,X,K,rt){let Y=b.opaque,wt=b.transmissive,kt=b.transparent;u.setupLightsView(K),gt===!0&&Tt.setGlobalState(T.clippingPlanes,K),rt&&Gt.viewport(L.copy(rt)),Y.length>0&&ds(Y,X,K),wt.length>0&&ds(wt,X,K),kt.length>0&&ds(kt,X,K),Gt.buffers.depth.setTest(!0),Gt.buffers.depth.setMask(!0),Gt.buffers.color.setMask(!0),Gt.setPolygonOffset(!1)}function co(b,X,K,rt){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[rt.id]===void 0&&(u.state.transmissionRenderTarget[rt.id]=new ls(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?ko:cs,minFilter:ss,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ve.workingColorSpace}));let wt=u.state.transmissionRenderTarget[rt.id],kt=rt.viewport||L;wt.setSize(kt.z,kt.w);let Ot=T.getRenderTarget();T.setRenderTarget(wt),T.getClearColor(it),U=T.getClearAlpha(),U<1&&T.setClearColor(16777215,.5),T.clear(),Pe&&ae.render(K);let Kt=T.toneMapping;T.toneMapping=Ls;let ce=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),u.setupLightsView(rt),gt===!0&&Tt.setGlobalState(T.clippingPlanes,rt),ds(b,K,rt),R.updateMultisampleRenderTarget(wt),R.updateRenderTargetMipmap(wt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let te=0,Oe=X.length;te<Oe;te++){let tn=X[te],en=tn.object,In=tn.geometry,Be=tn.material,$t=tn.group;if(Be.side===Li&&en.layers.test(rt.layers)){let xi=Be.side;Be.side=Wn,Be.needsUpdate=!0,Xo(en,K,rt,In,Be,$t),Be.side=xi,Be.needsUpdate=!0,pe=!0}}pe===!0&&(R.updateMultisampleRenderTarget(wt),R.updateRenderTargetMipmap(wt))}T.setRenderTarget(Ot),T.setClearColor(it,U),ce!==void 0&&(rt.viewport=ce),T.toneMapping=Kt}function ds(b,X,K){let rt=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,wt=b.length;Y<wt;Y++){let kt=b[Y],Ot=kt.object,Kt=kt.geometry,ce=rt===null?kt.material:rt,pe=kt.group;Ot.layers.test(K.layers)&&Xo(Ot,X,K,Kt,ce,pe)}}function Xo(b,X,K,rt,Y,wt){b.onBeforeRender(T,X,K,rt,Y,wt),b.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Y.onBeforeRender(T,X,K,rt,b,wt),Y.transparent===!0&&Y.side===Li&&Y.forceSinglePass===!1?(Y.side=Wn,Y.needsUpdate=!0,T.renderBufferDirect(K,X,rt,Y,b,wt),Y.side=Ds,Y.needsUpdate=!0,T.renderBufferDirect(K,X,rt,Y,b,wt),Y.side=Li):T.renderBufferDirect(K,X,rt,Y,b,wt),b.onAfterRender(T,X,K,rt,Y,wt)}function Vs(b,X,K){X.isScene!==!0&&(X=Ne);let rt=se.get(b),Y=u.state.lights,wt=u.state.shadowsArray,kt=Y.state.version,Ot=Qt.getParameters(b,Y.state,wt,X,K),Kt=Qt.getProgramCacheKey(Ot),ce=rt.programs;rt.environment=b.isMeshStandardMaterial?X.environment:null,rt.fog=X.fog,rt.envMap=(b.isMeshStandardMaterial?W:y).get(b.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&b.envMap===null?X.environmentRotation:b.envMapRotation,ce===void 0&&(b.addEventListener("dispose",ge),ce=new Map,rt.programs=ce);let pe=ce.get(Kt);if(pe!==void 0){if(rt.currentProgram===pe&&rt.lightsStateVersion===kt)return qo(b,Ot),pe}else Ot.uniforms=Qt.getUniforms(b),b.onBeforeCompile(Ot,T),pe=Qt.acquireProgram(Ot,Kt),ce.set(Kt,pe),rt.uniforms=Ot.uniforms;let te=rt.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(te.clippingPlanes=Tt.uniform),qo(b,Ot),rt.needsLights=Xc(b),rt.lightsStateVersion=kt,rt.needsLights&&(te.ambientLightColor.value=Y.state.ambient,te.lightProbe.value=Y.state.probe,te.directionalLights.value=Y.state.directional,te.directionalLightShadows.value=Y.state.directionalShadow,te.spotLights.value=Y.state.spot,te.spotLightShadows.value=Y.state.spotShadow,te.rectAreaLights.value=Y.state.rectArea,te.ltc_1.value=Y.state.rectAreaLTC1,te.ltc_2.value=Y.state.rectAreaLTC2,te.pointLights.value=Y.state.point,te.pointLightShadows.value=Y.state.pointShadow,te.hemisphereLights.value=Y.state.hemi,te.directionalShadowMap.value=Y.state.directionalShadowMap,te.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,te.spotShadowMap.value=Y.state.spotShadowMap,te.spotLightMatrix.value=Y.state.spotLightMatrix,te.spotLightMap.value=Y.state.spotLightMap,te.pointShadowMap.value=Y.state.pointShadowMap,te.pointShadowMatrix.value=Y.state.pointShadowMatrix),rt.currentProgram=pe,rt.uniformsList=null,pe}function lo(b){if(b.uniformsList===null){let X=b.currentProgram.getUniforms();b.uniformsList=$r.seqWithValue(X.seq,b.uniforms)}return b.uniformsList}function qo(b,X){let K=se.get(b);K.outputColorSpace=X.outputColorSpace,K.batching=X.batching,K.batchingColor=X.batchingColor,K.instancing=X.instancing,K.instancingColor=X.instancingColor,K.instancingMorph=X.instancingMorph,K.skinning=X.skinning,K.morphTargets=X.morphTargets,K.morphNormals=X.morphNormals,K.morphColors=X.morphColors,K.morphTargetsCount=X.morphTargetsCount,K.numClippingPlanes=X.numClippingPlanes,K.numIntersection=X.numClipIntersection,K.vertexAlphas=X.vertexAlphas,K.vertexTangents=X.vertexTangents,K.toneMapping=X.toneMapping}function Yo(b,X,K,rt,Y){X.isScene!==!0&&(X=Ne),R.resetTextureUnits();let wt=X.fog,kt=rt.isMeshStandardMaterial?X.environment:null,Ot=z===null?T.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:so,Kt=(rt.isMeshStandardMaterial?W:y).get(rt.envMap||kt),ce=rt.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pe=!!K.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),te=!!K.morphAttributes.position,Oe=!!K.morphAttributes.normal,tn=!!K.morphAttributes.color,en=Ls;rt.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(en=T.toneMapping);let In=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Be=In!==void 0?In.length:0,$t=se.get(rt),xi=u.state.lights;if(gt===!0&&(Bt===!0||b!==E)){let Sn=b===E&&rt.id===A;Tt.setState(rt,b,Sn)}let De=!1;rt.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==xi.state.version||$t.outputColorSpace!==Ot||Y.isBatchedMesh&&$t.batching===!1||!Y.isBatchedMesh&&$t.batching===!0||Y.isBatchedMesh&&$t.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&$t.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&$t.instancing===!1||!Y.isInstancedMesh&&$t.instancing===!0||Y.isSkinnedMesh&&$t.skinning===!1||!Y.isSkinnedMesh&&$t.skinning===!0||Y.isInstancedMesh&&$t.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&$t.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&$t.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&$t.instancingMorph===!1&&Y.morphTexture!==null||$t.envMap!==Kt||rt.fog===!0&&$t.fog!==wt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==Tt.numPlanes||$t.numIntersection!==Tt.numIntersection)||$t.vertexAlphas!==ce||$t.vertexTangents!==pe||$t.morphTargets!==te||$t.morphNormals!==Oe||$t.morphColors!==tn||$t.toneMapping!==en||$t.morphTargetsCount!==Be)&&(De=!0):(De=!0,$t.__version=rt.version);let qn=$t.currentProgram;De===!0&&(qn=Vs(rt,X,Y));let Fi=!1,Bn=!1,Hs=!1,ze=qn.getUniforms(),ei=$t.uniforms;if(Gt.useProgram(qn.program)&&(Fi=!0,Bn=!0,Hs=!0),rt.id!==A&&(A=rt.id,Bn=!0),Fi||E!==b){Gt.buffers.depth.getReversed()?(Pt.copy(b.projectionMatrix),s0(Pt),r0(Pt),ze.setValue(F,"projectionMatrix",Pt)):ze.setValue(F,"projectionMatrix",b.projectionMatrix),ze.setValue(F,"viewMatrix",b.matrixWorldInverse);let Bi=ze.map.cameraPosition;Bi!==void 0&&Bi.setValue(F,ie.setFromMatrixPosition(b.matrixWorld)),Se.logarithmicDepthBuffer&&ze.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&ze.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),E!==b&&(E=b,Bn=!0,Hs=!0)}if(Y.isSkinnedMesh){ze.setOptional(F,Y,"bindMatrix"),ze.setOptional(F,Y,"bindMatrixInverse");let Sn=Y.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),ze.setValue(F,"boneTexture",Sn.boneTexture,R))}Y.isBatchedMesh&&(ze.setOptional(F,Y,"batchingTexture"),ze.setValue(F,"batchingTexture",Y._matricesTexture,R),ze.setOptional(F,Y,"batchingIdTexture"),ze.setValue(F,"batchingIdTexture",Y._indirectTexture,R),ze.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ze.setValue(F,"batchingColorTexture",Y._colorsTexture,R));let Gs=K.morphAttributes;if((Gs.position!==void 0||Gs.normal!==void 0||Gs.color!==void 0)&&de.update(Y,K,qn),(Bn||$t.receiveShadow!==Y.receiveShadow)&&($t.receiveShadow=Y.receiveShadow,ze.setValue(F,"receiveShadow",Y.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(ei.envMap.value=Kt,ei.flipEnvMap.value=Kt.isCubeTexture&&Kt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&X.environment!==null&&(ei.envMapIntensity.value=X.environmentIntensity),Bn&&(ze.setValue(F,"toneMappingExposure",T.toneMappingExposure),$t.needsLights&&mr(ei,Hs),wt&&rt.fog===!0&&Ft.refreshFogUniforms(ei,wt),Ft.refreshMaterialUniforms(ei,rt,$,st,u.state.transmissionRenderTarget[b.id]),$r.upload(F,lo($t),ei,R)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&($r.upload(F,lo($t),ei,R),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&ze.setValue(F,"center",Y.center),ze.setValue(F,"modelViewMatrix",Y.modelViewMatrix),ze.setValue(F,"normalMatrix",Y.normalMatrix),ze.setValue(F,"modelMatrix",Y.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){let Sn=rt.uniformsGroups;for(let Bi=0,Ln=Sn.length;Bi<Ln;Bi++){let Ws=Sn[Bi];G.update(Ws,qn),G.bind(Ws,qn)}}return qn}function mr(b,X){b.ambientLightColor.needsUpdate=X,b.lightProbe.needsUpdate=X,b.directionalLights.needsUpdate=X,b.directionalLightShadows.needsUpdate=X,b.pointLights.needsUpdate=X,b.pointLightShadows.needsUpdate=X,b.spotLights.needsUpdate=X,b.spotLightShadows.needsUpdate=X,b.rectAreaLights.needsUpdate=X,b.hemisphereLights.needsUpdate=X}function Xc(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(b,X,K){se.get(b.texture).__webglTexture=X,se.get(b.depthTexture).__webglTexture=K;let rt=se.get(b);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=K===void 0,rt.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,X){let K=se.get(b);K.__webglFramebuffer=X,K.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(b,X=0,K=0){z=b,N=X,O=K;let rt=!0,Y=null,wt=!1,kt=!1;if(b){let Kt=se.get(b);if(Kt.__useDefaultFramebuffer!==void 0)Gt.bindFramebuffer(F.FRAMEBUFFER,null),rt=!1;else if(Kt.__webglFramebuffer===void 0)R.setupRenderTarget(b);else if(Kt.__hasExternalTextures)R.rebindTextures(b,se.get(b.texture).__webglTexture,se.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let te=b.depthTexture;if(Kt.__boundDepthTexture!==te){if(te!==null&&se.has(te)&&(b.width!==te.image.width||b.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(b)}}let ce=b.texture;(ce.isData3DTexture||ce.isDataArrayTexture||ce.isCompressedArrayTexture)&&(kt=!0);let pe=se.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(pe[X])?Y=pe[X][K]:Y=pe[X],wt=!0):b.samples>0&&R.useMultisampledRTT(b)===!1?Y=se.get(b).__webglMultisampledFramebuffer:Array.isArray(pe)?Y=pe[K]:Y=pe,L.copy(b.viewport),tt.copy(b.scissor),j=b.scissorTest}else L.copy(Wt).multiplyScalar($).floor(),tt.copy(bt).multiplyScalar($).floor(),j=Yt;if(Gt.bindFramebuffer(F.FRAMEBUFFER,Y)&&rt&&Gt.drawBuffers(b,Y),Gt.viewport(L),Gt.scissor(tt),Gt.setScissorTest(j),wt){let Kt=se.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+X,Kt.__webglTexture,K)}else if(kt){let Kt=se.get(b.texture),ce=X||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Kt.__webglTexture,K||0,ce)}A=-1},this.readRenderTargetPixels=function(b,X,K,rt,Y,wt,kt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=se.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&kt!==void 0&&(Ot=Ot[kt]),Ot){Gt.bindFramebuffer(F.FRAMEBUFFER,Ot);try{let Kt=b.texture,ce=Kt.format,pe=Kt.type;if(!Se.textureFormatReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=b.width-rt&&K>=0&&K<=b.height-Y&&F.readPixels(X,K,rt,Y,xe.convert(ce),xe.convert(pe),wt)}finally{let Kt=z!==null?se.get(z).__webglFramebuffer:null;Gt.bindFramebuffer(F.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(b,X,K,rt,Y,wt,kt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=se.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&kt!==void 0&&(Ot=Ot[kt]),Ot){let Kt=b.texture,ce=Kt.format,pe=Kt.type;if(!Se.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=b.width-rt&&K>=0&&K<=b.height-Y){Gt.bindFramebuffer(F.FRAMEBUFFER,Ot);let te=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,te),F.bufferData(F.PIXEL_PACK_BUFFER,wt.byteLength,F.STREAM_READ),F.readPixels(X,K,rt,Y,xe.convert(ce),xe.convert(pe),0);let Oe=z!==null?se.get(z).__webglFramebuffer:null;Gt.bindFramebuffer(F.FRAMEBUFFER,Oe);let tn=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await i0(F,tn,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,te),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,wt),F.deleteBuffer(te),F.deleteSync(tn),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,X=null,K=0){b.isTexture!==!0&&(Co("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,b=arguments[1]);let rt=Math.pow(2,-K),Y=Math.floor(b.image.width*rt),wt=Math.floor(b.image.height*rt),kt=X!==null?X.x:0,Ot=X!==null?X.y:0;R.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,kt,Ot,Y,wt),Gt.unbindTexture()},this.copyTextureToTexture=function(b,X,K=null,rt=null,Y=0){b.isTexture!==!0&&(Co("WebGLRenderer: copyTextureToTexture function signature has changed."),rt=arguments[0]||null,b=arguments[1],X=arguments[2],Y=arguments[3]||0,K=null);let wt,kt,Ot,Kt,ce,pe,te,Oe,tn,en=b.isCompressedTexture?b.mipmaps[Y]:b.image;K!==null?(wt=K.max.x-K.min.x,kt=K.max.y-K.min.y,Ot=K.isBox3?K.max.z-K.min.z:1,Kt=K.min.x,ce=K.min.y,pe=K.isBox3?K.min.z:0):(wt=en.width,kt=en.height,Ot=en.depth||1,Kt=0,ce=0,pe=0),rt!==null?(te=rt.x,Oe=rt.y,tn=rt.z):(te=0,Oe=0,tn=0);let In=xe.convert(X.format),Be=xe.convert(X.type),$t;X.isData3DTexture?(R.setTexture3D(X,0),$t=F.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(R.setTexture2DArray(X,0),$t=F.TEXTURE_2D_ARRAY):(R.setTexture2D(X,0),$t=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,X.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,X.unpackAlignment);let xi=F.getParameter(F.UNPACK_ROW_LENGTH),De=F.getParameter(F.UNPACK_IMAGE_HEIGHT),qn=F.getParameter(F.UNPACK_SKIP_PIXELS),Fi=F.getParameter(F.UNPACK_SKIP_ROWS),Bn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,en.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,en.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Kt),F.pixelStorei(F.UNPACK_SKIP_ROWS,ce),F.pixelStorei(F.UNPACK_SKIP_IMAGES,pe);let Hs=b.isDataArrayTexture||b.isData3DTexture,ze=X.isDataArrayTexture||X.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let ei=se.get(b),Gs=se.get(X),Sn=se.get(ei.__renderTarget),Bi=se.get(Gs.__renderTarget);Gt.bindFramebuffer(F.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Bi.__webglFramebuffer);for(let Ln=0;Ln<Ot;Ln++)Hs&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,se.get(b).__webglTexture,Y,pe+Ln),b.isDepthTexture?(ze&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,se.get(X).__webglTexture,Y,tn+Ln),F.blitFramebuffer(Kt,ce,wt,kt,te,Oe,wt,kt,F.DEPTH_BUFFER_BIT,F.NEAREST)):ze?F.copyTexSubImage3D($t,Y,te,Oe,tn+Ln,Kt,ce,wt,kt):F.copyTexSubImage2D($t,Y,te,Oe,tn+Ln,Kt,ce,wt,kt);Gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ze?b.isDataTexture||b.isData3DTexture?F.texSubImage3D($t,Y,te,Oe,tn,wt,kt,Ot,In,Be,en.data):X.isCompressedArrayTexture?F.compressedTexSubImage3D($t,Y,te,Oe,tn,wt,kt,Ot,In,en.data):F.texSubImage3D($t,Y,te,Oe,tn,wt,kt,Ot,In,Be,en):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Y,te,Oe,wt,kt,In,Be,en.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Y,te,Oe,en.width,en.height,In,en.data):F.texSubImage2D(F.TEXTURE_2D,Y,te,Oe,wt,kt,In,Be,en);F.pixelStorei(F.UNPACK_ROW_LENGTH,xi),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,De),F.pixelStorei(F.UNPACK_SKIP_PIXELS,qn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Fi),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Bn),Y===0&&X.generateMipmaps&&F.generateMipmap($t),Gt.unbindTexture()},this.copyTextureToTexture3D=function(b,X,K=null,rt=null,Y=0){return b.isTexture!==!0&&(Co("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,rt=arguments[1]||null,b=arguments[2],X=arguments[3],Y=arguments[4]||0),Co('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,X,K,rt,Y)},this.initRenderTarget=function(b){se.get(b).__webglFramebuffer===void 0&&R.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?R.setTextureCube(b,0):b.isData3DTexture?R.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?R.setTexture2DArray(b,0):R.setTexture2D(b,0),Gt.unbindTexture()},this.resetState=function(){N=0,O=0,z=null,Gt.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ve._getUnpackColorSpace()}};var pc=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new le(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},mc=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},gc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Yh,this.updateRanges=[],this.version=0,this.uuid=os()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=os()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=os()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$n=new H,wi=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyMatrix4(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyNormalMatrix(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.transformDirection(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ui(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array),r=je(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Fo=class extends hs{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vr,Eo=new H,Hr=new H,Gr=new H,Wr=new ve,wo=new ve,Tp=new Ye,ka=new H,To=new H,za=new H,Kf=new ve,rh=new ve,Zf=new ve,xc=class extends Dn{constructor(t=new Fo){if(super(),this.isSprite=!0,this.type="Sprite",Vr===void 0){Vr=new Un;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gc(e,5);Vr.setIndex([0,1,2,0,2,3]),Vr.setAttribute("position",new wi(n,3,0,!1)),Vr.setAttribute("uv",new wi(n,2,3,!1))}this.geometry=Vr,this.material=t,this.center=new ve(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hr.setFromMatrixScale(this.matrixWorld),Tp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hr.multiplyScalar(-Gr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Va(ka.set(-.5,-.5,0),Gr,o,Hr,s,r),Va(To.set(.5,-.5,0),Gr,o,Hr,s,r),Va(za.set(.5,.5,0),Gr,o,Hr,s,r),Kf.set(0,0),rh.set(1,0),Zf.set(1,1);let a=t.ray.intersectTriangle(ka,To,za,!1,Eo);if(a===null&&(Va(To.set(-.5,.5,0),Gr,o,Hr,s,r),rh.set(0,1),a=t.ray.intersectTriangle(ka,za,To,!1,Eo),a===null))return;let c=t.ray.origin.distanceTo(Eo);c<t.near||c>t.far||e.push({distance:c,point:Eo.clone(),uv:Cs.getInterpolation(Eo,ka,To,za,Kf,rh,Zf,new ve),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Va(i,t,e,n,s,r){Wr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(wo.x=r*Wr.x-s*Wr.y,wo.y=s*Wr.x+r*Wr.y):wo.copy(Wr),i.copy(t),i.x+=wo.x,i.y+=wo.y,i.applyMatrix4(Tp)}var Bo=class extends Xn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=mi,h=mi,d,f){super(null,o,a,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _c=class extends Tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xr=new Ye,$f=new Ye,Ha=[],Jf=new oi,jy=new Ye,Ao=new xn,Ro=new Ei,vc=class extends xn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _c(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xr),Jf.copy(t.boundingBox).applyMatrix4(Xr),this.boundingBox.union(Jf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xr),Ro.copy(t.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Ro)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(n),t.ray.intersectsSphere(Ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xr),$f.multiplyMatrices(n,Xr),Ao.matrixWorld=$f,Ao.raycast(t,Ha);for(let o=0,a=Ha.length;o<a;o++){let c=Ha[o];c.instanceId=r,c.object=this,e.push(c)}Ha.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _c(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bo(new Float32Array(s*this.count),s,this.count,Ru,Hi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var hu=class extends hs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jf=new Ye,uu=new ic,Ga=new Ei,Wa=new H,yc=class extends Dn{constructor(t=new Un,e=new hu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(s),Ga.radius+=r,t.ray.intersectsSphere(Ga)===!1)return;jf.copy(s).invert(),uu.copy(t.ray).applyMatrix4(jf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),x=Math.min(l.count,o.start+o.count);for(let _=f,S=x;_<S;_++){let g=l.getX(_);Wa.fromBufferAttribute(d,g),Qf(Wa,g,c,s,t,e,this)}}else{let f=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let _=f,S=x;_<S;_++)Wa.fromBufferAttribute(d,_),Qf(Wa,_,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qf(i,t,e,n,s,r,o){let a=uu.distanceSqToPoint(i);if(a<e){let c=new H;uu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Mc=class extends Xn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Sc=class i extends Un{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],x=[],_=0,S=[],g=n/2,u=0;I(),o===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(h),this.setAttribute("position",new yn(d,3)),this.setAttribute("normal",new yn(f,3)),this.setAttribute("uv",new yn(x,2));function I(){let T=new H,Z=new H,N=0,O=(e-t)/n;for(let z=0;z<=r;z++){let A=[],E=z/r,L=E*(e-t)+t;for(let tt=0;tt<=s;tt++){let j=tt/s,it=j*c+a,U=Math.sin(it),q=Math.cos(it);Z.x=L*U,Z.y=-E*n+g,Z.z=L*q,d.push(Z.x,Z.y,Z.z),T.set(U,O,q).normalize(),f.push(T.x,T.y,T.z),x.push(j,1-E),A.push(_++)}S.push(A)}for(let z=0;z<s;z++)for(let A=0;A<r;A++){let E=S[A][z],L=S[A+1][z],tt=S[A+1][z+1],j=S[A][z+1];(t>0||A!==0)&&(h.push(E,L,j),N+=3),(e>0||A!==r-1)&&(h.push(L,tt,j),N+=3)}l.addGroup(u,N,0),u+=N}function P(T){let Z=_,N=new ve,O=new H,z=0,A=T===!0?t:e,E=T===!0?1:-1;for(let tt=1;tt<=s;tt++)d.push(0,g*E,0),f.push(0,E,0),x.push(.5,.5),_++;let L=_;for(let tt=0;tt<=s;tt++){let it=tt/s*c+a,U=Math.cos(it),q=Math.sin(it);O.x=A*q,O.y=g*E,O.z=A*U,d.push(O.x,O.y,O.z),f.push(0,E,0),N.x=U*.5+.5,N.y=q*.5*E+.5,x.push(N.x,N.y),_++}for(let tt=0;tt<s;tt++){let j=Z+tt,it=L+tt;T===!0?h.push(it,it+1,j):h.push(it+1,it,j),z+=3}l.addGroup(u,z,T===!0?1:2),u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var bc=class i extends Un{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new H,f=new H,x=[],_=[],S=[],g=[];for(let u=0;u<=n;u++){let I=[],P=u/n,T=0;u===0&&o===0?T=.5/e:u===n&&c===Math.PI&&(T=-.5/e);for(let Z=0;Z<=e;Z++){let N=Z/e;d.x=-t*Math.cos(s+N*r)*Math.sin(o+P*a),d.y=t*Math.cos(o+P*a),d.z=t*Math.sin(s+N*r)*Math.sin(o+P*a),_.push(d.x,d.y,d.z),f.copy(d).normalize(),S.push(f.x,f.y,f.z),g.push(N+T,1-P),I.push(l++)}h.push(I)}for(let u=0;u<n;u++)for(let I=0;I<e;I++){let P=h[u][I+1],T=h[u][I],Z=h[u+1][I],N=h[u+1][I+1];(u!==0||o>0)&&x.push(P,T,N),(u!==n-1||c<Math.PI)&&x.push(T,Z,N)}this.setIndex(x),this.setAttribute("position",new yn(_,3)),this.setAttribute("normal",new yn(S,3)),this.setAttribute("uv",new yn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ec=class extends Un{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new H,r=new H;if(t.index!==null){let o=t.attributes.position,a=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let d=c[l],f=d.start,x=d.count;for(let _=f,S=f+x;_<S;_+=3)for(let g=0;g<3;g++){let u=a.getX(_+g),I=a.getX(_+(g+1)%3);s.fromBufferAttribute(o,u),r.fromBufferAttribute(o,I),tp(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let h=3*a+l,d=3*a+(l+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,d),tp(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new yn(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function tp(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}var wc=class extends hs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mp,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Xa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Qy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var io=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},du=class extends io{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jd,endingEnd:Jd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case jd:r=t,a=2*e-n;break;case Qd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case jd:o=t,c=2*n-e;break;case Qd:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,x=this._weightNext,_=(n-e)/(s-e),S=_*_,g=S*_,u=-f*g+2*f*S-f*_,I=(1+f)*g+(-1.5-2*f)*S+(-.5+f)*_+1,P=(-1-x)*g+(1.5+x)*S+.5*_,T=x*g-x*S;for(let Z=0;Z!==a;++Z)r[Z]=u*o[h+Z]+I*o[l+Z]+P*o[c+Z]+T*o[d+Z];return r}},fu=class extends io{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*h;return r}},pu=class extends io{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ni=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xa(e,this.TimeBufferType),this.values=Xa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xa(t.times,Array),values:Xa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new du(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ja:e=this.InterpolantFactoryMethodDiscrete;break;case qh:e=this.InterpolantFactoryMethodLinear;break;case Ll:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ja;case this.InterpolantFactoryMethodLinear:return qh;case this.InterpolantFactoryMethodSmooth:return Ll}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Qy(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ll,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,f=d-n,x=d+n;for(let _=0;_!==n;++_){let S=e[d+_];if(S!==e[f+_]||S!==e[x+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let x=0;x!==n;++x)e[f+x]=e[d+x]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=qh;var cr=class extends Ni{constructor(t,e,n){super(t,e,n)}};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=ja;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var mu=class extends Ni{};mu.prototype.ValueTypeName="color";var gu=class extends Ni{};gu.prototype.ValueTypeName="number";var xu=class extends io{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ns.slerpFlat(r,0,o,l-a,o,l,c);return r}},Tc=class extends Ni{InterpolantFactoryMethodLinear(t){return new xu(this.times,this.values,this.getValueSize(),t)}};Tc.prototype.ValueTypeName="quaternion";Tc.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends Ni{constructor(t,e,n){super(t,e,n)}};lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=ja;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var _u=class extends Ni{};_u.prototype.ValueTypeName="vector";var vu=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let x=l[d],_=l[d+1];if(x.global&&(x.lastIndex=0),x.test(h))return _}return null}}},tM=new vu,yu=class{constructor(t){this.manager=t!==void 0?t:tM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};yu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ac=class extends Dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Rc=class extends Ac{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},oh=new Ye,ep=new H,np=new H,Mu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oo,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ep.setFromMatrixPosition(t.matrixWorld),e.position.copy(ep),np.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(np),e.updateMatrixWorld(),oh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(oh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Su=class extends Mu{constructor(){super(new hc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cc=class extends Ac{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new Su}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Pc=class extends Un{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Uu="\\[\\]\\.:\\/",eM=new RegExp("["+Uu+"]","g"),Nu="[^"+Uu+"]",nM="[^"+Uu.replace("\\.","")+"]",iM=/((?:WC+[\/:])*)/.source.replace("WC",Nu),sM=/(WCOD+)?/.source.replace("WCOD",nM),rM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nu),oM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nu),aM=new RegExp("^"+iM+sM+rM+oM+"$"),cM=["material","materials","bones","map"],bu=class{constructor(t,e,n){let s=n||un.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},un=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(eM,"")}static parseTrackName(t){let e=aM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};un.Composite=bu;un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};un.prototype.GetterByBindingType=[un.prototype._getValue_direct,un.prototype._getValue_array,un.prototype._getValue_arrayElement,un.prototype._getValue_toArray];un.prototype.SetterByBindingTypeAndVersioning=[[un.prototype._setValue_direct,un.prototype._setValue_direct_setNeedsUpdate,un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[un.prototype._setValue_array,un.prototype._setValue_array_setNeedsUpdate,un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[un.prototype._setValue_arrayElement,un.prototype._setValue_arrayElement_setNeedsUpdate,un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[un.prototype._setValue_fromArray,un.prototype._setValue_fromArray_setNeedsUpdate,un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IM=new Float32Array(1);var hr=class extends gc{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var ip=new H,qa=new H,Ic=class{constructor(t=new H,e=new H){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){ip.subVectors(t,this.start),qa.subVectors(this.end,this.start);let n=qa.dot(qa),r=qa.dot(ip)/n;return e&&(r=Gn(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));var Ap=new oi,Bc=new H,oo=class extends Pc{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new yn(t,3)),this.setAttribute("uv",new yn(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new hr(e,6,1);return this.setAttribute("instanceStart",new wi(n,3,0)),this.setAttribute("instanceEnd",new wi(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new hr(e,6,1);return this.setAttribute("instanceColorStart",new wi(n,3,0)),this.setAttribute("instanceColorEnd",new wi(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Ec(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Ap.setFromBufferAttribute(e),this.boundingBox.union(Ap))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Bc.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Bc)),Bc.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bc));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};Dt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ve(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Qn.line={uniforms:Nc.merge([Dt.common,Dt.fog,Dt.line]),vertexShader:`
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
		`};var us=class extends ai{static get type(){return"LineMaterial"}constructor(t){super({uniforms:Nc.clone(Qn.line.uniforms),vertexShader:Qn.line.vertexShader,fragmentShader:Qn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Ou=new He,Rp=new H,Cp=new H,Nn=new He,On=new He,Wi=new He,Fu=new H,Bu=new Ye,Fn=new Ic,Pp=new H,kc=new oi,zc=new Ei,Xi=new He,qi,ur;function Ip(i,t,e){return Xi.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),Xi.multiplyScalar(1/Xi.w),Xi.x=ur/e.width,Xi.y=ur/e.height,Xi.applyMatrix4(i.projectionMatrixInverse),Xi.multiplyScalar(1/Xi.w),Math.abs(Math.max(Xi.x,Xi.y))}function lM(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,c=o;a<c;a++){Fn.start.fromBufferAttribute(s,a),Fn.end.fromBufferAttribute(r,a),Fn.applyMatrix4(e);let l=new H,h=new H;qi.distanceSqToSegment(Fn.start,Fn.end,h,l),h.distanceTo(l)<ur*.5&&t.push({point:h,pointOnLine:l,distance:qi.origin.distanceTo(h),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function hM(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,c=a.attributes.instanceStart,l=a.attributes.instanceEnd,h=Math.min(a.instanceCount,c.count),d=-t.near;qi.at(1,Wi),Wi.w=1,Wi.applyMatrix4(t.matrixWorldInverse),Wi.applyMatrix4(n),Wi.multiplyScalar(1/Wi.w),Wi.x*=r.x/2,Wi.y*=r.y/2,Wi.z=0,Fu.copy(Wi),Bu.multiplyMatrices(t.matrixWorldInverse,o);for(let f=0,x=h;f<x;f++){if(Nn.fromBufferAttribute(c,f),On.fromBufferAttribute(l,f),Nn.w=1,On.w=1,Nn.applyMatrix4(Bu),On.applyMatrix4(Bu),Nn.z>d&&On.z>d)continue;if(Nn.z>d){let P=Nn.z-On.z,T=(Nn.z-d)/P;Nn.lerp(On,T)}else if(On.z>d){let P=On.z-Nn.z,T=(On.z-d)/P;On.lerp(Nn,T)}Nn.applyMatrix4(n),On.applyMatrix4(n),Nn.multiplyScalar(1/Nn.w),On.multiplyScalar(1/On.w),Nn.x*=r.x/2,Nn.y*=r.y/2,On.x*=r.x/2,On.y*=r.y/2,Fn.start.copy(Nn),Fn.start.z=0,Fn.end.copy(On),Fn.end.z=0;let S=Fn.closestPointToPointParameter(Fu,!0);Fn.at(S,Pp);let g=xp.lerp(Nn.z,On.z,S),u=g>=-1&&g<=1,I=Fu.distanceTo(Pp)<ur*.5;if(u&&I){Fn.start.fromBufferAttribute(c,f),Fn.end.fromBufferAttribute(l,f),Fn.start.applyMatrix4(o),Fn.end.applyMatrix4(o);let P=new H,T=new H;qi.distanceSqToSegment(Fn.start,Fn.end,T,P),e.push({point:T,pointOnLine:P,distance:qi.origin.distanceTo(T),object:i,face:null,faceIndex:f,uv:null,uv1:null})}}}var Vc=class extends xn{constructor(t=new oo,e=new us({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,c=e.count;o<c;o++,a+=2)Rp.fromBufferAttribute(e,o),Cp.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Rp.distanceTo(Cp);let r=new hr(s,2,1);return t.setAttribute("instanceDistanceStart",new wi(r,1,0)),t.setAttribute("instanceDistanceEnd",new wi(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;qi=t.ray;let o=this.matrixWorld,a=this.geometry,c=this.material;ur=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),zc.copy(a.boundingSphere).applyMatrix4(o);let l;if(n)l=ur*.5;else{let d=Math.max(s.near,zc.distanceToPoint(qi.origin));l=Ip(s,d,c.resolution)}if(zc.radius+=l,qi.intersectsSphere(zc)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),kc.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=ur*.5;else{let d=Math.max(s.near,kc.distanceToPoint(qi.origin));h=Ip(s,d,c.resolution)}kc.expandByScalar(h),qi.intersectsBox(kc)!==!1&&(n?lM(this,e):hM(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Ou),this.material.uniforms.resolution.value.set(Ou.z,Ou.w))}};var dr=class extends oo{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var zo=class extends Vc{constructor(t=new dr,e=new us({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};var he=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ne=(i,t,e)=>{let n=he((e-i)/(t-i));return n*n*(3-2*n)},Bs=i=>(i=he(i),i*i*i*(i*(i*6-15)+10)),Mn=(i,t,e)=>i+(t-i)*e,fr=(i,t,e)=>i+(((t-i)%360+540)%360-180)*e,Oi=Math.PI/180,ti=1.45;function ke(i,t={},...e){let n=document.createElement(i);for(let[s,r]of Object.entries(t))s==="class"?n.className=r:s==="html"?n.innerHTML=r:n.setAttribute(s,r);for(let s of e)s!=null&&n.append(typeof s=="string"?document.createTextNode(s):s);return n}var uM={bed:'<path d="M3 18V7"/><path d="M3 14h18v4"/><path d="M21 14v-2.5A2.5 2.5 0 0 0 18.5 9H11v5"/><circle cx="7" cy="11.5" r="1.8"/>',arr:'<path d="M5 12h13"/><path d="M13 6l6 6-6 6"/>',dolu:'<path d="M6 9l6 6 6-6"/>',pin:'<path d="M12 21s-6.5-5.7-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 15.3 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.4"/>'},Vo=(i,t,e,n=1.7)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="${e}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none">${uM[i]}</svg>`,Lp=i=>i?[...i.childNodes].filter(t=>t.nodeType===3).map(t=>t.textContent).join("").trim():"";var dM=i=>new URL("./"+i,import.meta.url),fM={colorSpaceConversion:"none",premultiplyAlpha:"none"};async function ku(i,t=0){try{let e=await fetch(dM(i));if(!e.ok)throw new Error(`${i}: ${e.status}`);return await createImageBitmap(await e.blob(),fM)}catch(e){if(t>=1)throw e;return ku(i,t+1)}}async function zu(i,t,e){let n=new Float32Array(t*e);return await Promise.all(i.map(async s=>{let r=await ku(s.src),a=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(t,s.h):Object.assign(document.createElement("canvas"),{width:t,height:s.h})).getContext("2d",{willReadFrequently:!0});a.drawImage(r,0,0),r.close();let c=a.getImageData(0,0,t,s.h).data,l=s.y*t;for(let h=0,d=t*s.h;h<d;h++)n[l+h]=c[h*4]*256+c[h*4+1]})),n}var Vu=i=>ku(i),Hu=i=>JSON.parse(i.dataset.mapa);function pM(i,t,e){let n=new Float32Array(t*e);for(let s=0;s<e;s++)for(let r=0;r<t;r++){let o=0,a=0;for(let c=-1;c<=1;c++){let l=s+c;if(!(l<0||l>=e))for(let h=-1;h<=1;h++){let d=r+h;if(d<0||d>=t)continue;let f=h===0&&c===0?4:h===0||c===0?2:1;o+=i[l*t+d]*f,a+=f}}n[s*t+r]=o/a}return n}function Gu(i,t,e,n,s,r){let o=new Uint8Array(t*e*4),a=new Uint8Array(t*e*4),c=r?pM(i,t,e):i;for(let h=0;h<e;h++){let d=Math.max(h-1,0),f=Math.min(h+1,e-1);for(let x=0;x<t;x++){let _=Math.max(x-1,0),S=Math.min(x+1,t-1),g=h*t+x,u=(c[h*t+S]-c[h*t+_])/((S-_)*n),I=(c[f*t+x]-c[d*t+x])/((f-d)*n),P=-u*ti,T=-I*ti,Z=Math.hypot(P,1,T);a[g*4]=(P/Z*.5+.5)*255,a[g*4+1]=(1/Z*.5+.5)*255,a[g*4+2]=(T/Z*.5+.5)*255,a[g*4+3]=255;let N=Math.atan(Math.hypot(u,I)*s)*57.2958,O=c[g];o[g*4]=255*ne(700,950,O)*(1-ne(1550,1850,O))*ne(9,20,N)*.62,o[g*4+1]=255*ne(33,46,N)*.7,o[g*4+2]=255*(1-ne(950,1250,O))*(1-ne(4,10,N))*.8,o[g*4+3]=255}}let l=h=>{let d=new Bo(h,t,e,pi);return d.colorSpace=Di,d.generateMipmaps=!0,d.minFilter=ss,d.magFilter=bi,d.anisotropy=8,d.needsUpdate=!0,d};return{col:l(o),nrm:l(a)}}function Hc(i,t,e,n,s,r){let o=Math.ceil((i-1)/e)+1,a=Math.ceil((t-1)/e)+1,c=new Float32Array(o*a*3),l=new Float32Array(o*a*3),h=new Float32Array(o*a*2);for(let _=0;_<a;_++){let S=Math.min(_*e,t-1);for(let g=0;g<o;g++){let u=Math.min(g*e,i-1),I=_*o+g,[P,T]=r(u,S),Z=n[S*i+u];c[I*3]=P,c[I*3+1]=Z/1e3*ti,c[I*3+2]=T;let N=(n[S*i+Math.min(u+1,i-1)]-n[S*i+Math.max(u-1,0)])/(2*s),O=(n[Math.min(S+1,t-1)*i+u]-n[Math.max(S-1,0)*i+u])/(2*s),z=Math.hypot(N*ti,1,O*ti);l[I*3]=-N*ti/z,l[I*3+1]=1/z,l[I*3+2]=-O*ti/z,h[I*2]=(u+.5)/i,h[I*2+1]=(S+.5)/t}}let d=new Uint32Array((o-1)*(a-1)*6),f=0;for(let _=0;_<a-1;_++)for(let S=0;S<o-1;S++){let g=_*o+S,u=g+1,I=g+o,P=I+1;d[f++]=g,d[f++]=I,d[f++]=u,d[f++]=u,d[f++]=I,d[f++]=P}let x=new Un;return x.setAttribute("position",new Tn(c,3)),x.setAttribute("normal",new Tn(l,3)),x.setAttribute("uv",new Tn(h,2)),x.setIndex(new Tn(d,1)),x.computeBoundingSphere(),x}function Wu(i,t,e){let n=new Xn(t);n.flipY=!1,n.colorSpace=Di,n.needsUpdate=!0;let s=new wc({map:i.col,roughness:.95,metalness:0,transparent:e===1});s.defines={MODE:e};let r=s.userData.u={uNrm:{value:i.nrm},uMask:{value:n},uFocus:{value:0},uOutside:{value:new le("#15233b")},uLine:{value:new le("#ffe2c4")},uLineA:{value:.72},uHole:{value:new He(1e9,1e9,-1e9,-1e9)},uTerm:{value:0},uSnow:{value:new le},uForest:{value:new le},uRock:{value:new le},uValley:{value:new le},uDimK:{value:.55},uFk:{value:1},uLit:{value:0},uOvDim:{value:0},uRegLn:{value:1},uFill:{value:1},uGone:{value:0},uEdge:{value:new ve(.16,.16)},uKd:{value:0},uOrg:{value:new ve},uGold:{value:new le().setRGB(1,.812,.541)}};return s.onBeforeCompile=o=>{Object.assign(o.uniforms,r),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
  }`)},s}var mM=([i,t],[e,n],[s,r])=>{let o=s-e,a=r-n,c=o*o+a*a||1e-9,l=he(((i-e)*o+(t-n)*a)/c);return Math.hypot(i-e-l*o,t-n-l*a)},gM=(i,t)=>{if(i.length<3)return i.slice();let e=new Uint8Array(i.length);e[0]=e[i.length-1]=1;let n=[[0,i.length-1]];for(;n.length;){let[s,r]=n.pop(),o=-1,a=0;for(let c=s+1;c<r;c++){let l=mM(i[c],i[s],i[r]);l>a&&(a=l,o=c)}a>t&&(e[o]=1,n.push([s,o],[o,r]))}return i.filter((s,r)=>e[r])},xM=(i,t)=>{for(let e=0;e<t;e++){let n=[i[0]];for(let s=0;s<i.length-1;s++){let[r,o]=i[s],[a,c]=i[s+1];n.push([r*.75+a*.25,o*.75+c*.25],[r*.25+a*.75,o*.25+c*.75])}n.push(i.at(-1)),i=n}return i},_M=(i,t)=>{let e=[];for(let n=0;n<i.length-1;n++){let[s,r]=i[n],[o,a]=i[n+1],c=Math.max(1,Math.ceil(Math.hypot(o-s,a-r)/t));for(let l=0;l<c;l++)e.push([s+(o-s)*l/c,r+(a-r)*l/c])}return e.push(i.at(-1)),e},pr=(i,t)=>{let e=null,n=1e9;for(let s=0;s<t.length-1;s++){let[r,o]=t[s],[a,c]=t[s+1],l=a-r,h=c-o,d=l*l+h*h||1e-9,f=he(((i[0]-r)*l+(i[1]-o)*h)/d),x=[r+f*l,o+f*h],_=Math.hypot(i[0]-x[0],i[1]-x[1]);_<n&&(n=_,e=x)}return[e,n]},ao=(i,t,e)=>_M(xM(gM(i.map(n=>[n[0],n[1]]),t),3),e),Xu=i=>{let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+i[e].distanceTo(i[e-1]));return t},Gc=(i,t)=>{let e=t*i.len,n=i.cum.findIndex(a=>a>=e);n<=0&&(n=1);let s=i.path[n-1],r=i.path[n],o=(e-i.cum[n-1])/Math.max(1e-6,i.cum[n]-i.cum[n-1]);return s.clone().lerp(r,o)};function Dp(i,t){let e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d");n.beginPath(),n.arc(64,64,54,0,7),n.fillStyle="#0f1b2e",n.fill(),n.lineWidth=8,n.strokeStyle=t,n.stroke(),n.strokeStyle=n.fillStyle=t,n.lineWidth=7,n.lineCap=n.lineJoin="round",i((...a)=>{n.beginPath(),n.moveTo(a[0],a[1]);for(let c=2;c<a.length;c+=2)n.lineTo(a[c],a[c+1]);n.stroke()},(a,c,l,h)=>{n.beginPath(),n.arc(a,c,l,0,7),h?n.fill():n.stroke()});let o=new Mc(e);return o.colorSpace=Hn,o.anisotropy=4,o}var qu={skialp:(i,t)=>{i(28,94,100,76),t(72,34,9,!0),i(68,45,60,66),i(60,66,50,86),i(60,66,72,84),i(66,52,80,60,84,86),i(64,52,52,60,46,88)},mountaincart:(i,t)=>{t(38,84,10),t(90,84,10),i(38,84,64,76,90,84),i(48,70,66,70),i(84,50,90,84),i(76,50,90,50),t(58,42,8,!0),i(58,52,60,70),i(60,58,80,54)},bezky:(i,t)=>{i(22,92,106,92),t(70,32,9,!0),i(66,43,58,64),i(58,64,44,90),i(58,64,78,90),i(64,50,84,58,96,88),i(62,50,44,60,30,86)},pesky:(i,t)=>{t(64,30,9,!0),i(64,41,62,66),i(62,66,50,94),i(62,66,76,94),i(64,48,80,60,84,92),i(63,48,50,62)}},Ho={lw:1.3,off:3.2,col:"#4f8fc2"},Wc={size:3,sp:.06},Up="uniform float uSize, uDpr; void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_PointSize = uSize * uDpr; }",Np=`uniform vec3 uColor; uniform float uOp;
void main() { float r = length(gl_PointCoord * 2.0 - 1.0), aa = fwidth(r), a = 1.0 - smoothstep(1.0 - 1.5 * aa, 1.0, r); if (a < 0.01) discard;
  gl_FragColor = vec4(uColor, a * uOp);
  #include <colorspace_fragment>
}`;var Op={b1:{sun:[252,8],sc:"#ffb07c",si:4,sky:"#7193cc",gnd:"#1a2740",hi:1.55,fog:"#26395e",bg:["#08111f","#132139","#24375a"]},b2:{sun:[238,17],sc:"#ffc888",si:3.4,sky:"#8fb1e0",gnd:"#2c3955",hi:1.5,fog:"#3a5078",bg:["#142540","#2a4570","#485f86"]},b3:{sun:[258,3.2],sc:"#ff8f86",si:5.2,sky:"#5873ad",gnd:"#101a2c",hi:1.3,fog:"#1c2a48",bg:["#08111f","#132139","#24375a"]},d1:{sun:[228,24],sc:"#fff0d8",si:3,sky:"#9cbbe6",gnd:"#34425f",hi:1.6,fog:"#42587e",bg:["#1b3150","#3a5a88","#617fa8"]},d2:{sun:[236,18],sc:"#ffd49a",si:3.3,sky:"#90b2e0",gnd:"#2e3b58",hi:1.5,fog:"#3c5379",bg:["#162a47","#304e7c","#526f99"]},d3:{sun:[244,12],sc:"#ffbd84",si:3.7,sky:"#7fa0d6",gnd:"#233150",hi:1.5,fog:"#2f4569",bg:["#101e36","#233c62","#3c567f"]}};function Fp(i){let t={fk:1,pal:["#f3f5fa","#5a6b74","#80808a","#c9cfda"],out:"#15233b",dk:.55,line:"#ffe2c4",route:i,cas:"#0b1424",casA:.3},e={};for(let r in Op)e[r]={...Op[r],...t};e.d4=e.b1,e.d5=e.b3;let n=r=>typeof r=="string"?new le(r):Array.isArray(r)?r.map(n):r,s={};for(let[r,o]of Object.entries(e)){s[r]={};for(let[a,c]of Object.entries(o))a!=="sun"&&(s[r][a]=n(c));s[r].az=o.sun[0],s[r].el=o.sun[1]}return s}var Bp=(i,t,e)=>typeof i=="number"?Mn(i,t,e):i.isColor?i.clone().lerp(t,e):Array.isArray(i)?i.map((n,s)=>Bp(n,t[s],e)):i,Yu=(i,t,e)=>{let n={};for(let s in i)n[s]=Bp(i[s],t[s],e);return n};function Ku(i,t,e){let n=ke("canvas",{class:"ccs-krystaly-platno"}),s=ke("canvas",{class:"ccs-krystaly-platno"});e.append(n,s);let r=n.getContext("2d"),o=s.getContext("2d"),a=document.createElement("canvas"),c=a.getContext("2d"),l=0,h=0,d=1,f=[],x=!1,_=!0,S=-1,g=performance.now(),u=(()=>{let U=11;return()=>(U=U*16807%2147483647)/2147483647})(),I=(U,q)=>{let st=document.createElement("canvas");return st.width=st.height=U,q(st.getContext("2d"),U),st},P=I(64,(U,q)=>{let st=q/2,$=U.createRadialGradient(st,st,0,st,st,st);$.addColorStop(0,"rgba(255,255,255,1)"),$.addColorStop(.45,"rgba(255,255,255,.85)"),$.addColorStop(1,"rgba(255,255,255,0)"),U.fillStyle=$,U.fillRect(0,0,q,q)}),T=I(128,(U,q)=>{let st=q/2,$=U.createRadialGradient(st,st,0,st,st,st);$.addColorStop(0,"rgba(255,253,246,.55)"),$.addColorStop(.7,"rgba(255,251,240,.42)"),$.addColorStop(.86,"rgba(255,248,232,.5)"),$.addColorStop(1,"rgba(255,248,232,0)"),U.fillStyle=$,U.fillRect(0,0,q,q)}),Z=I(64,(U,q)=>{let st=q/2;U.translate(st,st),U.strokeStyle="rgba(255,255,255,.95)",U.lineCap="round",U.shadowColor="rgba(255,255,255,.9)",U.shadowBlur=3;for(let $=0;$<6;$++){U.save(),U.rotate($*Math.PI/3),U.lineWidth=2.4,U.beginPath(),U.moveTo(0,0),U.lineTo(0,-st*.82),U.stroke(),U.lineWidth=1.6;for(let Mt of[.42,.64])U.beginPath(),U.moveTo(0,-st*Mt),U.lineTo(st*.2,-st*(Mt+.16)),U.moveTo(0,-st*Mt),U.lineTo(-st*.2,-st*(Mt+.16)),U.stroke();U.restore()}U.fillStyle="#fff",U.beginPath(),U.arc(0,0,st*.12,0,6.283),U.fill()}),N=I(64,(U,q)=>{let st=q/2,$=U.createRadialGradient(st,st,0,st,st,st*.5);$.addColorStop(0,"rgba(255,250,235,.9)"),$.addColorStop(1,"rgba(255,250,235,0)"),U.fillStyle=$,U.fillRect(0,0,q,q),U.translate(st,st),U.fillStyle="rgba(255,255,255,.95)";for(let[Mt,mt]of[[1.6,st*.95],[st*.95,1.6]])U.beginPath(),U.moveTo(-Mt,0),U.lineTo(0,-mt),U.lineTo(Mt,0),U.lineTo(0,mt),U.closePath(),U.fill()}),O=[],z={x:-999,y:-999,vx:0,vy:0,t:0,on:!1},A=(U,q)=>({L:U,x:u()*l,y:q?u()*h:-30-u()*80,r:U===0?.8+u()*1.2:U===1?1.8+u()*3:6+u()*10,vx:0,vy:0,fall:(U===0?16:U===1?34:62)*(.75+u()*.5),sway:6+u()*20,ph:u()*6.28,phs:.5+u()*1.1,rot:u()*6.28,rs:(u()-.5)*1.4,tw:u()<(U===1?.3:U===2?.45:.08),twp:u()*6.28,tws:1.4+u()*1.6,x6:U===1&&u()<.2,a:U===0?.5+u()*.35:U===1?.75+u()*.25:.5+u()*.3});function E(){if(!l||!x)return;a.width=Math.round(l*d),a.height=Math.round(h*d),c.setTransform(d,0,0,d,0,0),c.fillStyle="#0b1424",c.fillRect(0,0,l,h);let U=t.naturalWidth,q=t.naturalHeight,st=Math.max(l/U,h/q),$=getComputedStyle(t.parentElement),Mt=(Pt,Ht)=>{let ie=parseFloat($.getPropertyValue(Pt));return Number.isFinite(ie)?ie:Ht},mt=Mt("--ccs-uz",1),Wt=Mt("--ccs-ux",.5)*l,bt=Mt("--ccs-uy",.5)*h,Yt=U*st*mt,ot=q*st*mt,gt=Wt+((l-U*st)/2-Wt)*mt,Bt=bt+((h-q*st)/2-bt)*mt;c.drawImage(t,gt,Bt,Yt,ot)}function L(U,q){let st=l,$=h;l=U,h=q,d=Math.min(devicePixelRatio||1,1.5);for(let bt of[n,s])bt.width=Math.round(l*d),bt.height=Math.round(h*d),bt.getContext("2d").setTransform(d,0,0,d,0,0);if(E(),O.length&&st&&$&&Math.abs(l*h/(st*$)-1)<.35)for(let bt of O)bt.x*=l/st,bt.y*=h/$;else{O.length=0;let bt=Math.max(.35,l*h/(1440*900));for(let[Yt,ot]of[[300,0],[210,1],[26,2]])for(let gt=0;gt<Math.round(Yt*(ot===2?Math.sqrt(bt):bt));gt++)O.push(A(ot,!0))}let mt=34,Wt=mt*Math.sqrt(3);f=[];for(let bt=0,Yt=-mt;Yt<h+mt*2;bt++,Yt+=mt*1.5)for(let ot=(bt&1?Wt/2:0)-Wt;ot<l+Wt;ot+=Wt)f.push({x:ot,y:Yt,s:mt,j:u(),r:u()*1.2});S=-1,_=!1}(t.decode?t.decode():Promise.resolve()).catch(()=>{}).then(()=>{t.naturalWidth&&(x=!0,E(),S=-1)});function tt(U){let q=n.getBoundingClientRect(),st=U.clientX-q.left,$=U.clientY-q.top,Mt=performance.now();if(z.on&&Mt>z.t){let mt=Math.max(8,Mt-z.t)/1e3;z.vx=Mn(z.vx,(st-z.x)/mt,.5),z.vy=Mn(z.vy,($-z.y)/mt,.5)}z.x=st,z.y=$,z.t=Mt,z.on=!0}i.addEventListener("pointermove",tt,{passive:!0}),i.addEventListener("pointerdown",tt,{passive:!0});function j(U,q,st,$){let Mt=q.tw?Math.pow(Math.max(0,Math.sin($*q.tws+q.twp)),10):0;if(U.globalAlpha=Math.min(1,q.a*st*(1+Mt*.6)),q.L===2){let mt=q.r*2.4;U.drawImage(T,q.x-mt/2,q.y-mt/2,mt,mt)}else if(q.x6){let mt=q.r*4.2;U.save(),U.translate(q.x,q.y),U.rotate(q.rot),U.drawImage(Z,-mt/2,-mt/2,mt,mt),U.restore()}else{let mt=q.r*2.6;U.drawImage(P,q.x-mt/2,q.y-mt/2,mt,mt)}if(Mt>.05){let mt=(q.L===2?26:16+q.r*4)*Mt;U.globalAlpha=st*Mt,U.drawImage(N,q.x-mt/2,q.y-mt/2,mt,mt)}}function it(U){let q=performance.now(),st=Math.min(.05,(q-g)/1e3),$=q/1e3;if(g=q,U>=1||!l||!x)return _||(r.clearRect(0,0,l,h),o.clearRect(0,0,l,h),_=!0),S=U,!1;_=!1;let Mt=1-ne(.35,.85,U);q-z.t>120&&(z.vx*=Math.exp(-st*8),z.vy*=Math.exp(-st*8));let mt=7+5*Math.sin($*.11),Wt=Math.exp(-st*1.6);if(Mt>.01)for(let bt of O){if(z.on){let Yt=bt.L===2?190:bt.L===1?140:100,ot=bt.x-z.x,gt=bt.y-z.y,Bt=ot*ot+gt*gt;if(Bt<Yt*Yt){let Pt=Math.sqrt(Bt)+.01,Ht=1-Pt/Yt,ie=Ht*Ht*(bt.L===2?700:1100)*st;bt.vx+=ot/Pt*ie*6+z.vx*Ht*st*2.2,bt.vy+=gt/Pt*ie*6+z.vy*Ht*st*2.2}}bt.vx*=Wt,bt.vy*=Wt,bt.ph+=st*bt.phs,bt.rot+=bt.rs*st,bt.x+=(mt*(.4+bt.L*.35)+Math.sin(bt.ph)*bt.sway*.6+bt.vx)*st,bt.y+=(bt.fall+bt.vy)*st,(bt.y>h+40||bt.y<-200)&&Object.assign(bt,A(bt.L,!1)),bt.x>l+40?bt.x-=l+80:bt.x<-40&&(bt.x+=l+80)}if(r.clearRect(0,0,l,h),o.clearRect(0,0,l,h),r.globalAlpha=1,r.drawImage(a,0,0,l,h),Mt>.01)for(let bt of O)bt.L===0&&j(r,bt,Mt,$);if(U>.001){r.globalAlpha=1,r.globalCompositeOperation="destination-out",r.fillStyle="#000";let bt=[];for(let Yt of f){let ot=.06+.78*he(1-Yt.y/h)+Yt.j*.08,gt=ne(ot-.1,ot+.08,U);if(gt<=0)continue;let Bt=Yt.s*1.18*gt;r.beginPath();for(let Pt=0;Pt<6;Pt++){let Ht=Yt.r+Pt*Math.PI/3;r.lineTo(Yt.x+Math.cos(Ht)*Bt,Yt.y+Math.sin(Ht)*Bt)}r.fill(),gt>.05&&gt<.7&&!((Yt.x*7+Yt.y*13|0)%3)&&bt.push([Yt.x,Yt.y,Math.sin(gt/.7*Math.PI)])}r.globalCompositeOperation="source-over";for(let[Yt,ot,gt]of bt){let Bt=18*gt;o.globalAlpha=gt*.9,o.drawImage(N,Yt-Bt/2,ot-Bt/2,Bt,Bt)}}if(Mt>.01)for(let bt of O)bt.L>0&&j(o,bt,Mt,$);return r.globalAlpha=o.globalAlpha=1,S=U,!0}return{layout:L,step:it,get ready(){return x&&l>0}}}var Zu=matchMedia("(pointer: coarse)").matches,Go=(i,t,e)=>he((i-t)/Math.max(1e-6,e-t)),$u=()=>matchMedia("(max-width: 719px)").matches;async function kp(i,t=null){let e=p=>p?p.textContent.trim():"",n=i.querySelector('.ccs-mapa-data [data-popisek="cil"]'),s=n&&n.closest(".ccs-mapa-data"),r=i.querySelector(".ccs-prehled"),o=i.querySelector(".ccs-uvod"),a=o&&o.querySelector(".ccs-uvod-foto img"),c=o?[...o.querySelectorAll(".ccs-uvod-box, .ccs-vyrazime")]:[],l=i.querySelector(".ccs-menu"),h=i.querySelector(".ccs")||i;if(!s||!r)throw new Error("mapa: v content.html chyb\xED data mapy");let d=Hu(s),f=d.ov,x=e(n),_=e(s.querySelector('[data-popisek="ubytovani"]')),S=getComputedStyle(i).getPropertyValue("--acc").trim()||"#ffcf8a",g=[...i.querySelectorAll("section.ccs-region[data-region]")],u=[];for(let p of g){let v=p.querySelector(":scope > .ccs-mapa-data"),C=p.querySelector(".ccs-karta-region");if(!v||!C)continue;let V=Hu(v),lt=p.dataset.region,ct=[...p.querySelectorAll("section.ccs-cesta[data-cesta]")].filter(pt=>V.cesty[pt.dataset.cesta]).map(pt=>{let fe=[...pt.querySelectorAll("li.ccs-karta-misto[data-misto]")].filter(Te=>V.cesty[pt.dataset.cesta].stops[Te.dataset.misto]);return{id:pt.dataset.cesta,typ:pt.dataset.typ,sec:pt,karta:pt.querySelector(".ccs-karta-cesta"),mista:fe,zastavky:fe.map(Te=>({id:Te.dataset.misto,cislo:e(Te.querySelector(".ccs-no")),nazev:e(Te.querySelector(".ccs-h")),co:e(Te.querySelector(".ccs-co"))}))}}).filter(pt=>pt.karta&&pt.mista.length);ct.length&&u.push({id:lt,idx:u.length,sec:p,regEl:v,RS:V,CESTY:ct,karta:C,kamdal:p.querySelector(".ccs-kamdal"),KARTY:[C,...ct.flatMap(pt=>[pt.karta,...pt.mista])],n:Math.max(1,d.regiony.findIndex(pt=>pt.id===lt)+1),chyba:0})}if(!u.length)throw new Error("mapa: v content.html nejsou regiony s daty mapy");let I=null,P=null,T=Promise.all([zu(d.vysky,f.w,f.h),Vu(d.maska)]).then(([p,v])=>{I=p,P=v}),Z=(p,v)=>[f.bounds[0]+p*f.res_m,f.bounds[3]-v*f.res_m];function N(p,v){let C=(p-f.bounds[0])/f.res_m,V=(f.bounds[3]-v)/f.res_m,lt=Math.floor(C),ct=Math.floor(V),pt=C-lt,fe=V-ct,Te=(gn,Fe)=>I[he(Fe,0,f.h-1)*f.w+he(gn,0,f.w-1)];return Te(lt,ct)*(1-pt)*(1-fe)+Te(lt+1,ct)*pt*(1-fe)+Te(lt,ct+1)*(1-pt)*fe+Te(lt+1,ct+1)*pt*fe}let O=92;function z(p,v){for(let C=0;C<v.h;C++)for(let V=0;V<v.w;V++){let lt=Math.min(V,v.w-1-V,C,v.h-1-C);if(lt>=O)continue;let ct=ne(3,O,lt),pt=C*v.w+V;p[pt]=N(v.bounds[0]+V*v.res_m,v.bounds[3]-C*v.res_m)*(1-ct)+p[pt]*ct}}let A=new Map;function E(p){let v=A.get(p.id);if(!v){let C=p.RS.tile;v=Promise.all([zu(p.RS.vysky,C.w,C.h),Vu(p.RS.maska),T]).then(([V,lt])=>(z(V,C),{HT:V,mT:lt})),A.set(p.id,v),v.catch(()=>{A.get(p.id)===v&&A.delete(p.id)})}return v}function L(p){for(let v of u){let C=A.get(v.id);C&&Math.abs(v.idx-p)>1&&(A.delete(v.id),C.then(V=>V.mT.close(),()=>{}))}}let tt=p=>typeof requestIdleCallback=="function"?requestIdleCallback(p,{timeout:3e3}):setTimeout(p,300),j=p=>tt(()=>{if(!Qc()){setTimeout(()=>j(p),400);return}for(let v of[p+1,p-1])u[v]&&!A.has(u[v].id)&&E(u[v]).catch(()=>{})}),it=parseFloat(getComputedStyle(i).getPropertyValue("--cc-header-h"))||0,U=$u(),q=0,st=()=>U?it+q+.25*(innerHeight-it-q):it+.55*(innerHeight-it),$=p=>{let v=0;for(let C=1;C<u.length&&u[C].sec.getBoundingClientRect().top<=p;C++)v=C;return v},Mt=(p,v)=>{let C=0;for(let V of p.KARTY)if(V.getBoundingClientRect().top<=v)C++;else break;return C},mt=(p,v)=>!!p.kamdal&&p.kamdal.getBoundingClientRect().top<=v,Wt=$(st()),bt=await E(u[Wt]),Yt=ke("div",{class:"ccs-svet"}),ot=ke("div",{class:"ccs-mapa"}),gt=ke("div",{class:"ccs-mapa-nebe"}),Bt=ke("div",{class:"ccs-mapa-zare"}),Pt=ke("canvas",{class:"ccs-mapa-platno"}),Ht=ke("canvas",{class:"ccs-mapa-snimek",width:1,height:1}),ie=ke("div",{class:"ccs-mapa-znacky"}),ye=ke("div",{class:"ccs-mapa-vrstva","aria-hidden":"true"},gt,Bt,Pt,Ht,ie);ot.append(ye);let Ne=a&&!U?Ku(i,a,ye):null,Pe=s.querySelector(".ccs-mapa-zdroje");Pe&&ot.append(Pe);let ln=s.querySelector(".ccs-swipe"),F=1440,jt=900,oe=28,Se=null,Gt=32,Qe=p=>Math.round(he(p*.45,560,680)),se=1760,R=p=>Math.round(Math.max(32,(p-se)/2)),y=!0;Pt.addEventListener("webglcontextlost",p=>p.preventDefault()),Pt.addEventListener("webglcontextrestored",()=>{W.shadowMap.needsUpdate=!0,y=!0});let W=new fc({canvas:Pt,antialias:!0,alpha:!0,powerPreference:"high-performance"});W.setClearColor(0,0),W.outputColorSpace=Hn,W.toneMapping=Eu,W.toneMappingExposure=1,W.shadowMap.enabled=!0,W.shadowMap.type=Lc,W.shadowMap.autoUpdate=!1;let ft="";try{let p=W.getContext(),v=p.getExtension("WEBGL_debug_renderer_info");v&&(ft=String(p.getParameter(v.UNMASKED_RENDERER_WEBGL)))}catch{}let vt=Zu||/Intel|Iris|UHD|Mali|Adreno|PowerVR|Apple|SwiftShader|llvmpipe/i.test(ft),ut=!1,Qt=16,Ft=()=>Math.min(Qt,ut?1e3:50),Vt=ut?.35:Math.min(devicePixelRatio,vt?1.25:1.5);W.setPixelRatio(Vt);let Ie=Zu?3:2,Tt=Gu(I,f.w,f.h,f.res_m,1.7),qt=new le(S),ae=new bc(.045,12,8),de=new Fs(.085,.07,.06),Xt=new Fs(.088,.022,.064),Ce=new Sc(.004,.004,.055,6),xe={};for(let p in qu)xe[p]=Dp(qu[p],S);let Ke=Fp(S),G=new Set([Tt.col,Tt.nrm,...Object.values(xe),ae,de,Xt,Ce]),At=p=>"ccs-m-"+p,J=new H,Q={on:!1,t0:0,dur:1.1,v0:null,v1:null,k:0,k0:0,zpet:0,snap:0,busy:!1,inside:!1,ceka:!1,el:0},St=null,It=null,ge=!1,Le=0,hn=0,Ae=!1,dn=!0,Ze=-1,mn=!1,ks=!1,gi=!1;function zs(p,v){let{RS:C,regEl:V,CESTY:lt}=p,ct=C.tile,pt=v.HT,fe=v.mT,Te=m=>e(V.querySelector(`[data-mesto="${m}"]`)),gn=[],Fe=(...m)=>{for(let M of m)ie.append(M),gn.push(M)},nn=(ct.bounds[0]+ct.bounds[2])/2,Ti=(ct.bounds[1]+ct.bounds[3])/2,on=(m,M)=>[ct.bounds[0]+m*ct.res_m,ct.bounds[3]-M*ct.res_m],fn=(m,M)=>[(m-nn)/1e3,(Ti-M)/1e3],li=(m,M)=>pt[he(Math.round(M),0,ct.h-1)*ct.w+he(Math.round(m),0,ct.w-1)],pn=(m,M,w=0)=>{let[D,B]=on(m,M),[nt,ht]=fn(D,B);return new H(nt,li(m,M)/1e3*ti+w,ht)},Yn=(m,M,w=0)=>{let[D,B]=Z(m,M),[nt,ht]=fn(D,B);return new H(nt,N(D,B)/1e3*ti+w,ht)},sn=new mc;sn.fog=new pc("#26395e",10,30);let nm=Gu(pt,ct.w,ct.h,ct.res_m,1,!0),Ai=Wu(nm,fe,0),gs=Wu(Tt,P,1),nl=[Ai,gs];{let m=u[0].RS.tile.bounds;for(let M of nl)M.userData.u.uOrg.value.set((nn-(m[0]+m[2])/2)/1e3,((m[1]+m[3])/2-Ti)/1e3)}Ai.polygonOffset=!0,Ai.polygonOffsetFactor=-2,Ai.polygonOffsetUnits=-2;let il=new xn(Hc(ct.w,ct.h,Ie,pt,ct.res_m,(m,M)=>fn(...on(m,M))),Ai);il.receiveShadow=!0,sn.add(il);let ia=new xn(Hc(ct.w,ct.h,4,pt,ct.res_m,(m,M)=>fn(...on(m,M))),new Os({side:Wn,colorWrite:!1,depthWrite:!1}));ia.material.shadowSide=Li,ia.position.y=-.02,ia.castShadow=!0,sn.add(ia);let sl=new xn(Hc(f.w,f.h,vt?4:3,I,f.res_m,(m,M)=>fn(...Z(m,M))),gs);sl.renderOrder=-1,sn.add(sl);let md=(()=>{let[m,M]=fn(ct.bounds[0],ct.bounds[3]),[w,D]=fn(ct.bounds[2],ct.bounds[1]),B=1.2;return new He(m+B,M+B,w-B,D-B)})(),im=new He(1e9,1e9,-1e9,-1e9);gs.userData.u.uHole.value.copy(md);let sa=new Rc,ni=new Cc;sn.add(sa,ni,ni.target),ni.castShadow=!0;{let m=ut?512:vt?2048:4096;ni.shadow.mapSize.set(m,m)}ni.shadow.bias=-4e-4,ni.shadow.radius=2;let $e=new jn(32,1,.05,5e3);W.shadowMap.needsUpdate=!0;let gd=(m,M)=>{let w=Ie,D=Math.floor(he(m,0,ct.w-1.001)/w),B=Math.floor(he(M,0,ct.h-1.001)/w),nt=_e=>Math.min(_e*w,ct.w-1),ht=_e=>Math.min(_e*w,ct.h-1),xt=(_e,Ge)=>pt[ht(Ge)*ct.w+nt(_e)],dt=he((m-nt(D))/Math.max(1e-6,nt(D+1)-nt(D))),Rt=he((M-ht(B))/Math.max(1e-6,ht(B+1)-ht(B))),Zt=xt(D,B),Ut=xt(D+1,B),Lt=xt(D,B+1),Jt=xt(D+1,B+1);return dt+Rt<=1?Zt+dt*(Ut-Zt)+Rt*(Lt-Zt):Jt+(1-dt)*(Lt-Jt)+(1-Rt)*(Ut-Jt)},ra=(m,M)=>{let w=m.map(([ht,xt])=>gd(ht,xt)),D=w.length,B=3,nt=w.map((ht,xt)=>{let dt=-1e9;for(let Rt=Math.max(0,xt-B);Rt<=Math.min(D-1,xt+B);Rt++)dt=Math.max(dt,w[Rt]);return dt});return m.map(([ht,xt],dt)=>{let Rt=0,Zt=0;for(let Lt=Math.max(0,dt-B);Lt<=Math.min(D-1,dt+B);Lt++)Rt+=nt[Lt],Zt++;let Ut=pn(ht,xt);return Ut.y=Math.max(Rt/Zt,w[dt])/1e3*ti+M,Ut})},rl=[],_i=(m,M)=>{let w=new dr;w.setPositions(M);let D=new us({worldUnits:!1,transparent:!0,depthWrite:!1,...m}),B=new zo(w,D);return B.computeLineDistances(),B.frustumCulled=!1,sn.add(B),rl.push(D),B},sm=(m,M)=>m>ct.bounds[0]&&m<ct.bounds[2]&&M>ct.bounds[1]&&M<ct.bounds[3];function rm(m,M){if(sm(m,M)){let w=(m-ct.bounds[0])/ct.res_m,D=(ct.bounds[3]-M)/ct.res_m,B=0;for(let[nt,ht]of[[0,0],[2,0],[-2,0],[0,2],[0,-2]])B=Math.max(B,li(w+nt,D+ht));return Math.max(B,N(m,M))}return N(m,M)}let xd=(C.silnice||[]).map((m,M)=>{let w=[];for(let xt=0;xt<m.ov.length-1;xt++){let[dt,Rt]=m.ov[xt],[Zt,Ut]=m.ov[xt+1],Lt=Math.max(1,Math.ceil(Math.hypot(Zt-dt,Ut-Rt)*1.5));for(let Jt=0;Jt<Lt;Jt++)w.push([dt+(Zt-dt)*Jt/Lt,Rt+(Ut-Rt)*Jt/Lt])}w.push(m.ov.at(-1));let D=w.map(([xt,dt])=>{let[Rt,Zt]=Z(xt,dt),[Ut,Lt]=fn(Rt,Zt);return new H(Ut,rm(Rt,Zt)/1e3*ti+.09,Lt)}),B=D.flatMap(xt=>[xt.x,xt.y,xt.z]),nt=_i({color:"#0b1424",linewidth:4.2,opacity:0},B);nt.renderOrder=1;let ht=_i({color:"#f1f4f9",linewidth:1.9,opacity:0},B);return ht.renderOrder=2,{src:m,stitek:m.stitek?e(V.querySelector(`[data-silnice="${M}"]`)):"",W:D,cs:nt,ln:ht}}),om=m=>{let M=new dr;M.setPositions(m);let w=nt=>{let ht=new us({worldUnits:!1,transparent:!0,depthWrite:!1,depthTest:!1,linewidth:Ho.lw,color:Ho.col});ht.onBeforeCompile=dt=>{dt.uniforms.uShift={value:nt},dt.vertexShader=dt.vertexShader.replace("uniform float linewidth;",`uniform float linewidth;
uniform float uShift;`).replace("// sign flip",`vec2 shiftV = offset * uShift;
// sign flip`).replace("offset /= resolution.y;",`offset /= resolution.y;
offset += shiftV / resolution.y;`)},ht.customProgramCacheKey=()=>"railshift";let xt=new zo(M,ht);return xt.computeLineDistances(),xt.frustumCulled=!1,xt.renderOrder=6,sn.add(xt),rl.push(ht),xt},D=w(-Ho.off),B=w(Ho.off);return{get visible(){return D.visible},set visible(nt){D.visible=B.visible=nt},geometry:M,mats:[D.material,B.material]}},ol=[];function am(m,M){let w=M.at(-1),D=Math.max(2,Math.floor(w/Wc.sp)+1),B={path:m,cum:M,len:w},nt=[];for(let Rt=0;Rt<D;Rt++){let Zt=Gc(B,Math.min(1,Rt*Wc.sp/w));nt.push(Zt.x,Zt.y,Zt.z)}let ht=new Un;ht.setAttribute("position",new yn(nt,3));let xt=new ai({uniforms:{uSize:{value:Wc.size},uDpr:{value:1},uColor:{value:new le("#6ccbff")},uOp:{value:1}},vertexShader:Up,fragmentShader:Np,transparent:!0,depthTest:!1,depthWrite:!1}),dt=new yc(ht,xt);return dt.frustumCulled=!1,dt.renderOrder=6.5,dt.visible=!1,sn.add(dt),ol.push(xt),{mat:xt,reveal(Rt){ht.setDrawRange(0,Math.round(D*Rt)),dt.visible=Rt>0}}}let cm=[195,39,17.5];function lm(m){let M=m.length,w=1/ct.res_m,D=70*w,B=40,nt=50,ht=150*w,xt=8,dt=new Map,Rt=new Uint8Array(M),Zt=(Ut,Lt)=>Math.floor(Ut/D)+","+Math.floor(Lt/D);for(let Ut=0;Ut<M;Ut++){if(Ut>=B){let qe=Zt(...m[Ut-B]);dt.has(qe)||dt.set(qe,[]),dt.get(qe).push(Ut-B)}let[Lt,Jt]=m[Ut],_e=Math.floor(Lt/D),Ge=Math.floor(Jt/D);t:for(let qe=-1;qe<=1;qe++)for(let kn=-1;kn<=1;kn++)for(let Ee of dt.get(_e+qe+","+(Ge+kn))||[])if(Math.hypot(m[Ee][0]-Lt,m[Ee][1]-Jt)<D){Rt[Ut]=1;break t}}for(let Ut=0;Ut<M;){if(!Rt[Ut]){Ut++;continue}let Lt=Ut;for(;Lt<M&&Rt[Lt];)Lt++;Lt-Ut<nt&&Rt.fill(0,Ut,Lt),Ut=Lt}return Rt.includes(1)?m.map(([Ut,Lt],Jt)=>{let _e=0;for(let Re=Jt-xt;Re<=Jt+xt;Re++)_e+=Re>=0&&Re<M?Rt[Re]:0;if(_e/=2*xt+1,!_e)return[Ut,Lt];let Ge=m[Math.max(0,Jt-3)],qe=m[Math.min(M-1,Jt+3)],kn=qe[0]-Ge[0],Ee=qe[1]-Ge[1],Ri=Math.hypot(kn,Ee)||1;return[Ut-Ee/Ri*ht*_e,Lt+kn/Ri*ht*_e]}):m}function hm(m){let M={...C,...C.cesty[m.id]},w=M.cara!==!1,D=w?lm(ao(M.trasa,1.6,20/ct.res_m)):ao(M.trasa,1.6,20/ct.res_m),B=ra(D,.028),nt={};for(let[et,_t]of Object.entries(M.odbocky||{})){let k=0;for(let Et=0;Et<_t.length*.5;Et++)pr(_t[Et],M.trasa)[1]<2&&(k=Et);let yt=ao([pr(_t[k],M.trasa)[0],..._t.slice(k+1)],.8,20/ct.res_m);yt[0]=pr(yt[0],D)[0],nt[et]=yt}let ht=B.flatMap(et=>[et.x,et.y,et.z]),xt=_i({color:S,linewidth:2.6,dashed:!0,dashSize:.22,gapSize:.16,opacity:.8},ht);xt.renderOrder=3;let dt=_i({color:"#1d140c",linewidth:9,opacity:.55},ht);dt.renderOrder=4;let Rt=_i({color:S,linewidth:4.6},ht);Rt.renderOrder=5;let Zt=(et,_t,k=0)=>{let yt=k,Et=1e9;for(let zt=k;zt<D.length;zt++){let ee=Math.hypot(D[zt][0]-et,D[zt][1]-_t);ee<Et&&(Et=ee,yt=zt)}return yt},Ut=m.zastavky.map(et=>et.id),Lt=M.pristup||{},Jt=Ut.map(et=>!w&&Lt[et]&&Lt[et].typ==="lanovka"?pn(...Lt[et].px.at(-1).slice(0,2),.03):pn(...M.stops[et],.03)),_e=0,Ge=Ut.map(et=>{let _t=nt[et]?nt[et][0]:Lt[et]?Lt[et].px[0]:M.stops[et];return _e=Zt(_t[0],_t[1],_e),_e});Ge[Ge.length-1]=D.length-1;let qe=M.pohledy||{},kn=Ut.map((et,_t)=>{if(!Lt[et])return Jt[_t].clone();let[k,yt]=Lt[et].px[0],[Et,zt]=Lt[et].px.at(-1);return pn(k,yt).lerp(pn(Et,zt),.5)}),Ee=(M.nocleh||[]).map((et,_t)=>({...et,nazev:e(V.querySelector(`[data-nocleh="${m.id}"][data-i="${_t}"]`))})),Ri=Ee.map(et=>pn(...et.px,.03)),Re=Object.keys(nt).map(et=>{let _t=Ut.indexOf(et);if(_t<0)return null;let k=nt[et],yt=ra(k,.028),Et=yt.flatMap(Ue=>[Ue.x,Ue.y,Ue.z]),zt=_i({color:S,linewidth:2.6,dashed:!0,dashSize:.22,gapSize:.16,opacity:.8},Et);zt.renderOrder=3;let ee=_i({color:"#1d140c",linewidth:9,opacity:.55},Et);ee.renderOrder=4;let ue=_i({color:S,linewidth:4.6},Et);return ue.renderOrder=5,{si:_t,T:_t+3,W:yt,P:k,gh:zt,cs:ee,rt:ue}}).filter(Boolean);if(M.paprsky){let et=[];Ut.forEach((_t,k)=>{let yt=M.paprsky[_t];if(!yt||yt.length<2)return;let Et=ao(yt,2,20/ct.res_m),zt=0;for(let re=0;re<Et.length;re++)et.some(cn=>pr(Et[re],cn)[1]<1.2)&&(zt=re);zt=Math.min(zt,Et.length-2),et.push(Et);let ee=ra(Et,.028),ue=ee.flatMap(re=>[re.x,re.y,re.z]),Ue=_i({color:S,linewidth:2.6,dashed:!0,dashSize:.22,gapSize:.16,opacity:.8},ee.slice(zt).flatMap(re=>[re.x,re.y,re.z]));Ue.renderOrder=3;let an=_i({color:"#1d140c",linewidth:9,opacity:.55},ue);an.renderOrder=4;let Xe=_i({color:S,linewidth:4.6},ue);Xe.renderOrder=5,Re.push({si:k,T:k+3,W:ee,P:Et,gh:Ue,cs:an,rt:Xe,ray:!0})})}let We=(w?[D]:[]).concat(Re.map(et=>et.P)),si=(et,_t)=>{let k=null,yt=_t;for(let Et of We){let[zt,ee]=pr(et,Et);ee<yt&&(yt=ee,k=zt)}return k},ui=Ut.map((et,_t)=>{let k=null;if(!w)return Jt[_t];if(Lt[et]){let Et=Lt[et].px[0];k=si(Et,4)||[Et[0],Et[1]]}else nt[et]||(k=si(M.stops[et],1e9));if(!k)return Jt[_t];let yt=pn(k[0],k[1],.03);return yt.distanceTo(Jt[_t])>.12?yt:Jt[_t]}),Vi=Ut.map((et,_t)=>{let k=Lt[et]&&Lt[et].typ==="lanovka"?pn(...Lt[et].px.at(-1).slice(0,2),.03):Jt[_t];return ui[_t].distanceTo(k)>.3?k:null}),$i=[],ri=[];{let et=new Os({color:qt,toneMapped:!1,fog:!1,depthTest:!1,transparent:!0}),_t=new Os({color:"#13213a",toneMapped:!1,fog:!1,depthTest:!1,transparent:!0});Ut.forEach((k,yt)=>{if(!Lt[k]||Lt[k].typ!=="lanovka")return;let Et=Lt[k].px.map(([re,cn,wn])=>{let vn=pn(re,cn);return vn.y=wn/1e3*ti+.02,vn});{let re=null,cn=4;for(let wn of[D,...Re.map(vn=>vn.P)]){let[vn,Ss]=pr(Lt[k].px[0],wn);Ss<cn&&(cn=Ss,re=vn)}re&&(Et[0]=pn(re[0],re[1]),Et[0].y=gd(re[0],re[1])/1e3*ti+.028)}let zt=[];for(let re=0;re<Et.length-1;re++){let cn=Et[re],wn=Et[re+1],vn=Math.ceil(cn.distanceTo(wn)/.07);for(let Ss=0;Ss<vn;Ss++)zt.push(cn.clone().lerp(wn,Ss/vn))}zt.push(Et.at(-1));let ee=new Ye,ue=_i({color:S,linewidth:3,dashed:!0,dashSize:.045,gapSize:.04,depthTest:!1},zt.flatMap(re=>[re.x,re.y,re.z]));ue.renderOrder=4.5,ue.geometry.instanceCount=0;let Ue=new vc(ae,et,Et.length);Et.forEach((re,cn)=>Ue.setMatrixAt(cn,ee.makeTranslation(re.x,re.y,re.z))),Ue.visible=!1,Ue.renderOrder=6,sn.add(Ue);let an=Xu(zt),Xe=[0,1].map(()=>{let re=new Ps,cn=new xn(de,et),wn=new xn(Xt,_t),vn=new xn(Ce,et);return cn.position.y=wn.position.y=-.075,wn.position.y+=.008,vn.position.y=-.0275,[cn,wn,vn].forEach((Ss,Qm)=>{Ss.renderOrder=7+Qm}),re.add(cn,wn,vn),re.visible=!1,sn.add(re),re});$i.push({si:yt,T:yt+3,path:zt,cum:an,len:an.at(-1),line:ue,sts:Ue,cabins:Xe})})}for(let[et,_t]of Object.entries(M.aktivity||{})){let k=Ut.indexOf(et);if(k<0)continue;let yt=ra(ao(_t.px,3,15/ct.res_m),.022),Et=Xu(yt),zt=om(yt.flatMap(Xe=>[Xe.x,Xe.y,Xe.z]));zt.geometry.instanceCount=0;let ee=am(yt,Et),ue=_t.typ==="skialp"?3:2,Ue={skialp:20,pesky:26,bezky:15}[_t.typ]||9,an=Array.from({length:ue},()=>{let Xe=new xc(new Fo({map:xe[_t.typ],depthTest:!1,sizeAttenuation:!1,transparent:!0,toneMapped:!1,fog:!1}));return Xe.visible=!1,Xe.renderOrder=9,sn.add(Xe),Xe});ri.push({si:k,T:k+3,typ:_t.typ,path:yt,cum:Et,len:Et.at(-1),line:zt,dots:ee,sprites:an,period:Ue})}let at=[...new Set([Rt,dt,xt,...Re.flatMap(et=>[et.rt,et.cs,et.gh]),...$i.flatMap(et=>[et.line,et.sts,...et.cabins.flatMap(_t=>_t.children)]),...ri.flatMap(et=>et.sprites)].map(et=>et.material).concat(ri.flatMap(et=>[...et.line.mats,et.dots.mat])))],Ct=Ut.map((et,_t)=>{let k=_t===0?.3:0,yt=$i.some(an=>an.si===_t)||ri.some(an=>an.si===_t),Et=Re.some(an=>an.si===_t&&!an.ray),zt=Re.some(an=>an.si===_t),ee=yt?.72:.97,ue=w?Et?k+(ee-k)*.55:ee:Math.max(k,.38),Ue=yt?w||zt?.72:ue:.97;return{f0:k,E:Ue,r0:ue,j:w&&Et?ue:Ue}});return{id:m.id,ce:m,SC:M,CARA:w,RP:D,RW:B,route:Rt,casing:dt,ghost:xt,STOPS:Ut,PR:Lt,stopWorld:Jt,mkWorld:ui,goalWorld:Vi,stopIdx:Ge,VIEW:qe,stopTarget:kn,NOCLEH:Ee,bedWorld:Ri,SPUR:Re,CAB:$i,AKT:ri,RMATS:at,OKNA:Ct,N:2+Ut.length}}function al(m){for(let M of[m.route,m.casing,m.ghost,...m.SPUR.flatMap(w=>[w.rt,w.cs,w.gh]),...m.CAB.flatMap(w=>[w.line,w.sts,...w.cabins]),...m.AKT.flatMap(w=>[w.line,...w.sprites])])M.visible=!1;m.AKT.forEach(M=>M.dots.reveal(0))}let Ks=lt.map(hm),Yi,cl,xs,oa,um,ll,aa,ca,hl,dm,fm,_d,vd,ul,pm,yd,Md,dl,fl,Sd,go,bd,Ed;function pl(m){Yi=m,{SC:cl,N:xs,CARA:oa,RP:um,RW:ll,route:aa,casing:ca,ghost:hl,STOPS:dm,stopWorld:fm,mkWorld:_d,goalWorld:vd,stopIdx:ul,NOCLEH:pm,bedWorld:yd,SPUR:Md,CAB:dl,AKT:fl,RMATS:Sd,OKNA:go,MK:bd,BEDS:Ed}=m,m.KV&&(_n=m.KV,zi=m.SEG)}let mm=m=>({road:[m.route,3.4],cas:[m.cas,6,m.casA],ahead:[m.route,2.4,.8,.22,.16],cab:["#ffffff",3,1,.05,.035],cabM:"#ffffff",akt:"#6ccbff"}),ml=.8,gl=.55,la=(m,[M,w,D,B,nt])=>{m.color.set(M),m.linewidth=w,D!==void 0&&(m.opacity=D);let ht=B!==void 0;m.dashed!==ht&&(m.dashed=ht,m.needsUpdate=!0),ht&&(m.dashSize=B,m.gapSize=nt)};function gm(m){let M=mm(m);for(let w of Ks){for(let[D,B,nt]of[[w.route,w.casing,w.ghost],...w.SPUR.map(ht=>[ht.rt,ht.cs,ht.gh])])la(D.material,M.road),la(B.material,M.cas),la(nt.material,M.ahead);w.CAB.forEach(D=>{la(D.line.material,M.cab),D.sts.material.color.set(M.cabM),D.cabins.forEach(B=>B.children.forEach((nt,ht)=>{ht!==1&&nt.material.color.set(M.cabM)}))}),w.AKT.forEach(D=>D.dots.mat.uniforms.uColor.value.set(M.akt))}ml=M.ahead[2],gl=M.cas[2],y=!0}function xm(m,M=Sd){for(let w of M){let D=w.uniforms&&w.uniforms.uOp,B=D?D.value:w.opacity,nt=w.userData,ht=nt.fw!==void 0&&B===nt.fw?nt.fb:B,xt=ht*m;nt.fb=ht,nt.fw=xt,D?D.value=xt:w.opacity=xt}}let hi={ro:null,t0:0,base:null},wd=m=>m.uniforms&&m.uniforms.uOp?m.uniforms.uOp.value:m.opacity,Td=(m,M)=>{m.uniforms&&m.uniforms.uOp?m.uniforms.uOp.value=M:m.opacity=M};function _m(m,M){hi.ro&&xl(!0),hi.ro=m,hi.t0=M,hi.base=m.RMATS.map(w=>{let D=w.userData;return D.fw!==void 0&&wd(w)===D.fw?D.fb:wd(w)})}function xl(m){let M=hi.ro;M&&(M.RMATS.forEach((w,D)=>{Td(w,hi.base[D]),w.userData.fw=void 0}),m&&al(M),hi.ro=null)}function vm(m){if(!hi.ro)return!1;let M=he((m-hi.t0)/380);return hi.ro.RMATS.forEach((w,D)=>Td(w,hi.base[D]*(1-M))),M>=1&&xl(!0),!0}let Ad=m=>Yu(Ke.d3,Ke["d"+p.n],ne(.15,.85,m)),vr=null,Rd=!1,Cd=-1,xo=null,_l=0,ha=!1;function ym(m){sa.color.copy(m.sky),sa.groundColor.copy(m.gnd),sa.intensity=m.hi,ni.color.copy(m.sc),ni.intensity=m.si,sn.fog.color.copy(m.fog);for(let M of nl){let w=M.userData.u;w.uSnow.value.copy(m.pal[0]),w.uForest.value.copy(m.pal[1]),w.uRock.value.copy(m.pal[2]),w.uValley.value.copy(m.pal[3]),w.uOutside.value.copy(m.out),w.uDimK.value=m.dk,w.uFk.value=m.fk,w.uLine.value.copy(m.line)}for(let M of Ks)M.route.material.color.copy(m.route),M.ghost.material.color.copy(m.route),M.casing.material.color.copy(m.cas),M.casing.material.opacity=m.casA,M.SPUR.forEach(w=>{w.rt.material.color.copy(m.route),w.gh.material.color.copy(m.route),w.cs.material.color.copy(m.cas),w.cs.material.opacity=m.casA}),M.CAB.forEach(w=>w.line.material.color.copy(m.route));gm(m),gt.style.background=`linear-gradient(#${m.bg[0].getHexString()},#${m.bg[1].getHexString()} 48%,#${m.bg[2].getHexString()})`}Ks.forEach(m=>{let M=m.ce.zastavky;m.MK=m.STOPS.map((w,D)=>{let B=ke("div",{class:At("mk")+" next","data-ccs-misto":w},M[D].cislo),nt=ke("div",{class:At("ml")},ke("b",{},M[D].nazev),M[D].co?ke("i",{},M[D].co):null),ht=m.goalWorld[D]?ke("div",{class:At("mg"),title:x,html:Vo("pin",15,S,2.2)}):null;ht&&(ht.style.opacity=0,Fe(ht));let xt=ke("div",{class:At("mll")});return B.style.opacity=nt.style.opacity=xt.style.opacity=0,Fe(xt,B,nt),{a:B,b:nt,g:ht,l:xt}}),m.BEDS=m.NOCLEH.map(w=>{let D=ke("div",{class:At("bed")+(m.SC.hvezda?" base":""),html:`<span>${Vo("bed",m.SC.hvezda?20:15,S,2)}</span>`},ke("em",{},ke("i",{},_),w.nazev?ke("b",{},w.nazev):null)),B=ke("div",{class:At("bdp")});return D.style.opacity=B.style.opacity=0,Fe(B,D),{el:D,pin:B}}),al(m)});let Pd=C.mesta.map((m,M)=>{let w=ke("div",{class:At("ct")+(m.smer?" big":""),html:"<i></i>"},Te(M));return w.style.opacity=0,Fe(w),{m,el:w,vo:Yn(...m.ov,.2),vt:m.tile?pn(...m.tile,.02):null}}),vl=C.mesta.map((m,M)=>[m,M]).filter(([m])=>m.smer).map(([m,M])=>{let w=ke("div",{class:At("dir"),html:Vo("arr",15,S,2.4)},Te(M));return w.style.opacity=0,Fe(w),{el:w,svg:w.querySelector("svg"),v:Yn(...m.ov,0),w:0,h:0}}),yr=xd.find(m=>m.stitek),vi=yr?{el:ke("div",{class:At("shd")},yr.stitek),v:yr.W.reduce((m,M)=>{let w=Ti-M.z*1e3;return Math.abs(w-yr.src.stitek_y)<Math.abs(m[1]-yr.src.stitek_y)?[M,w]:m},[yr.W[0],0])[0]}:null;vi&&(vi.el.style.opacity=0,Fe(vi.el));let _s=d.regiony.map(m=>{let M=i.querySelector(`.ccs-reg[data-region="${m.id}"] .ccs-reg-nm`),w=ke("div",{class:At("rp"),"data-ccs-region":m.id},ke("span",{class:"ccs-n"},e(M&&M.querySelector(".ccs-n"))),ke("span",{class:"ccs-rp-nm"},Lp(M))),D=ke("div",{class:At("ct")+" big",html:"<i></i>"}),B=ke("div",{class:At("mll")});return w.style.opacity=D.style.opacity=B.style.opacity=0,Fe(D,B,w),{id:m.id,el:w,dot:D,l:B,v:Yn(...m.px,.6),rad:m.r||50}}),ua=()=>$e.aspect<.8?44:32;function vs(m){let M=m.h*Oi,w=m.p*Oi,D=new H(Math.sin(M)*Math.cos(w),-Math.sin(w),-Math.cos(M)*Math.cos(w));$e.fov=2*Math.atan(2*Math.tan(ua()*Oi/2))/Oi,$e.position.copy(m.t).addScaledVector(D,-m.d),$e.lookAt(m.t),$e.updateMatrixWorld(),$e.near=Math.max(.02,m.d*.004),$e.far=m.d*7+50,$e.setViewOffset(F*2,jt*2,F-m.ax*F,jt-m.ay*jt,F,jt),$e.updateProjectionMatrix()}let Id=()=>Qe(F),Ld=Id,da=(m=Id())=>U?[Gt,oe,F-Gt,jt-Gt]:[Gt+m+36,oe,F-Gt+4,jt-28];function ki(m,M,w,D,B){let nt=new H;B?nt.copy(B):(m.forEach(Zt=>nt.add(Zt)),nt.multiplyScalar(1/m.length));let ht=(D[0]+D[2])/2/F,xt=(D[1]+D[3])/2/jt,dt=.3,Rt=3e3;for(let Zt=0;Zt<26;Zt++){let Ut=Math.sqrt(dt*Rt);vs({t:nt,h:M,p:w,d:Ut,ax:ht,ay:xt});let Lt=!0;for(let Jt of m){J.copy(Jt).project($e);let _e=(J.x+1)/2*F,Ge=(1-J.y)/2*jt;if(J.z>1||_e<D[0]||_e>D[2]||Ge<D[1]||Ge>D[3]){Lt=!1;break}}Lt?Rt=Ut:dt=Ut}return{t:nt,h:M,p:w,d:Rt,ax:ht,ay:xt}}let Mm=C.hranice.map(([m,M])=>pn(m,M)),Sm=C.mesta.filter((m,M)=>(C.ramec||[]).includes(M)).map(m=>Yn(...m.ov)),Mr=d.regiony.map(m=>Yn(...m.px)).concat(C.mesta.filter(m=>m.kde==="ov").map(m=>Yn(...m.ov))),Sr=(m,M)=>m.CAB.filter(w=>w.si===M).flatMap(w=>[w.path[0],w.path.at(-1)]).concat(m.AKT.filter(w=>w.si===M).flatMap(w=>[w.path[0],w.path.at(-1)])),br=(m,M)=>m.SPUR.filter(w=>w.si===M).flatMap(w=>w.W.filter((D,B)=>B%6===0)),bm=m=>m.RW.filter((M,w)=>w%8===0).concat(m.bedWorld,m.stopWorld,m.STOPS.flatMap((M,w)=>Sr(m,w).concat(br(m,w)))),_n=[],zi=[],ys=null,yl=!1;function Em(){let m=r.getBoundingClientRect(),M=ot.getBoundingClientRect();return[m.left-M.left,oe,m.right-M.left,oe+r.offsetHeight]}function Ml(m,M){vs(m);let w=0,D=-1e9;for(let B of _s){J.copy(B.v).project($e);let nt=(J.x+1)/2*F,ht=(1-J.y)/2*jt;if(J.z>1||nt<Gt+16||nt+170>F-Gt||ht<oe+30)return null;nt+170>M[0]-16&&(w=Math.max(w,M[3]+44-ht)),D=Math.max(D,ht)}return w>jt-72-D?null:{...m,ay:m.ay+w/jt}}function wm(){if(U){let dt=_s.map(_e=>_e.v),Rt=Math.max(...dt.map(_e=>_e.x)),Zt=dt.concat(Mr.filter(_e=>_e.x<=Rt+30)),Ut=new H;Zt.forEach(_e=>Ut.add(_e)),Ut.multiplyScalar(1/Zt.length),Ut.y=1;let Lt=F*.15,Jt=jt*.16;return{v:ki(Zt,0,64,[Gt+Lt,oe+Jt,F-Gt-Lt,jt-Gt-Jt],Ut),box:null,kryt:!1}}let m=Em(),M=Yn(f.w/2,f.h/2);if(M.y=1,$e.aspect>=.8){let dt=Yn(0,0),Rt=Yn(f.w-1,0),Zt=qe=>(J.copy(qe).project($e),(J.x+1)/2*F),Ut=matchMedia("(min-width: 1921px) and (min-aspect-ratio: 181/100)").matches?Math.max(96,Gt-40)*.5:0,Lt={t:M,h:0,p:64,d:1,ax:Ut?.5:.475,ay:.5},Jt=.3,_e=3e3;for(let qe=0;qe<26;qe++)Lt.d=Math.sqrt(Jt*_e),vs(Lt),Zt(dt)<=Ut&&Zt(Rt)>=F-Math.max(Ut,F*.025)?Jt=Lt.d:_e=Lt.d;Lt.d=Jt;let Ge=Ml(Lt,m);if(Ge)return{v:Ge,box:m,kryt:!0}}let w=F*.03,D=jt*.08,B=new H;Mr.forEach(dt=>B.add(dt)),B.multiplyScalar(1/Mr.length),B.y=1;{let dt=Ml(ki(Mr,0,64,[Gt+w,oe+D,F-Gt-w,jt-28-D],B),m);if(dt)return{v:dt,box:m,kryt:!1}}{let dt=_s.map(Jt=>Jt.v),Rt=Math.max(...dt.map(Jt=>Jt.x)),Zt=dt.concat(Mr.filter(Jt=>Jt.x<=Rt+30)),Ut=new H;Zt.forEach(Jt=>Ut.add(Jt)),Ut.multiplyScalar(1/Zt.length),Ut.y=1;let Lt=Ml(ki(Zt,0,64,[Gt+w,oe+jt*.14,m[0]-36-160,jt-28-jt*.1],Ut),m);if(Lt)return{v:Lt,box:m,kryt:!1}}let nt=[Gt,oe,m[0]-36,jt-28],ht=(nt[2]-nt[0])*.06,xt=(nt[3]-nt[1])*.1;return{v:ki(Mr,0,64,[nt[0]+ht,nt[1]+xt,nt[2]-ht,nt[3]-xt],B),box:m,kryt:!1}}function Tm(){let m=da();{let M=wm();_n[0]=M.v,ys=M.box,yl=M.kryt,gs.userData.u.uEdge.value.set(yl?.05:.16,yl?.1:.16)}{let M=da(Ld()),w=Mm.concat(Sm),D=[M[0],oe-4,M[2],M[3]],B=ki(w,0,52,D);for(let nt=0;nt<5;nt++){vs(B);let ht=1e9,xt=-1e9,dt=1e9,Rt=-1e9;for(let Jt of w){J.copy(Jt).project($e);let _e=(J.x+1)/2*F,Ge=(1-J.y)/2*jt;ht=Math.min(ht,_e),xt=Math.max(xt,_e),dt=Math.min(dt,Ge),Rt=Math.max(Rt,Ge)}let Zt=2*B.d*Math.tan(ua()*Oi/2)/jt,Ut=(ht+xt-(D[0]+D[2]))/2,Lt=(dt+Rt-(D[1]+D[3]))/2;B=ki(w,0,52,D,B.t.clone().add(new H(Ut*Zt*.8,0,Lt*Zt*.8/Math.sin(52*Oi))))}_n[1]=B}for(let M of Ks){let w=M.KV=[_n[0],_n[1]],D=M.SEG=[];{let B=(m[2]-m[0])*.08,nt=(m[3]-m[1])*.1;w[2]=ki(bm(M),M.SC.smer??193,50,[m[0]+B,m[1]+nt,m[2]-B*1.4,m[3]-nt]),M.SC.oddalit&&(w[2].d*=M.SC.oddalit)}if(M.STOPS.forEach((B,nt)=>{let[ht,xt,dt]=M.VIEW[B]||cm;w[3+nt]={t:M.stopTarget[nt].clone(),h:ht,p:xt,d:dt*(M.CARA?1:1.15),ax:(m[0]+m[2])/2/F,ay:(m[1]+m[3])/2/jt}}),M.CARA)for(let B=3;B<M.N;B++){let nt=M.stopIdx[B-3],ht=M.stopIdx[B-2],xt=w[B],dt=w[B+1],Rt=M.RW.slice(nt,ht+1).filter((Ut,Lt)=>Lt%4===0).concat([xt.t,dt.t],Sr(M,B-3),Sr(M,B-2),br(M,B-3),br(M,B-2)),Zt=ki(Rt,fr(xt.h,dt.h,.5),(xt.p+dt.p)/2+3,m);Zt.d=Math.min(Math.max(Zt.d*1.05,xt.d,dt.d),Math.max(xt.d,dt.d)*1.35),D[B]=Zt}else for(let B=3;B<M.N;B++){let nt=w[B],ht=w[B+1],xt=[nt.t,ht.t,...M.bedWorld,...br(M,B-3),...br(M,B-2),...Sr(M,B-3),...Sr(M,B-2)],dt=ki(xt,fr(nt.h,ht.h,.5),(nt.p+ht.p)/2+3,m);dt.d=Math.min(Math.max(dt.d*1.12,nt.d,ht.d),Math.max(nt.d,ht.d)*2.2),D[B]=dt}{let B=w[2],nt=w[3],ht=(M.CARA?M.RW.slice(0,M.stopIdx[0]+1).filter((dt,Rt)=>Rt%4===0):M.bedWorld.slice()).concat([nt.t],br(M,0),Sr(M,0)),xt=ki(ht,fr(B.h,nt.h,.6),Mn(B.p,nt.p,.6),m);xt.d=he(xt.d*1.15,Math.min(B.d,nt.d),Math.max(B.d,nt.d)),xt.pres=!0,D[2]=xt}}_n=Yi.KV,zi=Yi.SEG}function Dd(m,M){let w=_s.find(dt=>dt.id===m),D=_s.find(dt=>dt.id===M);if(!w||!D)return null;let B=w.v.distanceTo(D.v),nt=2*Math.atan(Math.tan(ua()*Oi/2)*$e.aspect),ht=ua()*Oi,xt=w.v.clone().lerp(D.v,.5);return xt.y=1,{t:xt,h:0,p:64,d:Math.min(_n[0].d,Math.max(70,(B/2+26)/Math.tan(nt/2)*1.25,(B/2+26)/Math.tan(ht/2)*1.1)),ax:.5,ay:_n[0].ay}}let Zs=null;function Am(m){let M=Zs||_n[0],w=_n[1],D=ne(0,.45,m),B=ne(.3,1,m);return{t:M.t.clone().lerp(w.t,D),h:fr(M.h,w.h,B),p:Mn(M.p,w.p,B),d:M.d*Math.pow(w.d/M.d,B),ax:Mn(M.ax,w.ax,D),ay:Mn(M.ay,w.ay,D)}}let Ms=(m,M,w,D)=>{let B=2*M-(m+w)/2;return(1-D)*(1-D)*m+2*D*(1-D)*B+D*D*w},fa=(m,M)=>((M-m)%360+540)%360-180;function Rm(m,M,w,D){let B=m.h+fa(m.h,M.h),nt=B+fa(M.h,w.h);return{t:new H(Ms(m.t.x,M.t.x,w.t.x,D),Ms(m.t.y,M.t.y,w.t.y,D),Ms(m.t.z,M.t.z,w.t.z,D)),h:Ms(m.h,B,nt,D),p:Ms(m.p,M.p,w.p,D),d:Math.exp(Ms(Math.log(m.d),Math.log(M.d),Math.log(w.d),D)),ax:Ms(m.ax,M.ax,w.ax,D),ay:Ms(m.ay,M.ay,w.ay,D)}}function Ud(m){if(m<=1)return Am(m);let M=Math.min(Math.floor(m),xs-1),w=m-M,D=_n[M],B=_n[M+1];if(zi[M]&&zi[M].pres)return Rm(D,zi[M],B,w);let nt={t:D.t.clone().lerp(B.t,w),h:fr(D.h,B.h,w),p:Mn(D.p,B.p,w),d:D.d*Math.pow(B.d/D.d,w),ax:Mn(D.ax,B.ax,w),ay:Mn(D.ay,B.ay,w)},ht=Math.sin(Math.PI*w);if(zi[M]){let xt=zi[M],dt=D.t.clone().lerp(B.t,.5),Rt=B.t.clone().sub(D.t).setY(0),Zt=Rt.lengthSq()||1,Ut=xt.t.clone().sub(dt);Ut.addScaledVector(Rt,-Ut.clone().setY(0).dot(Rt)/Zt),nt.t.addScaledVector(Ut,ht),nt.d*=Math.pow(Math.max(1,xt.d/Math.max(D.d,B.d)),ht),nt.p+=3*ht}else nt.d*=1+.12*ht;return nt}let Cn={on:!1,t0:0,dur:1.35,v:null},ii=null,Nd=(m,M)=>he((m.t.distanceTo(M.t)/Math.max(m.d,M.d)-.3)*.3,0,.32);function Sl(m,M,w,D=Nd(m,M),B=null){let nt=Math.log(M.d/m.d),ht=1+he(Math.abs(nt)/1.4),xt=nt<0?1-Math.pow(1-w,ht):Math.pow(w,ht),dt={t:m.t.clone().lerp(M.t,xt),h:fr(m.h,M.h,w),p:Mn(m.p,M.p,w),d:m.d*Math.pow(M.d/m.d,w)*(1+D*Math.sin(Math.PI*w)),ax:Mn(m.ax,M.ax,w),ay:Mn(m.ay,M.ay,w)};return B&&dt.t.addScaledVector(B,Math.sin(Math.PI*w)),dt}let bl=(m,M=1.35)=>{m&&Object.assign(Cn,{on:!0,t0:Ki,dur:M,v:{...m,t:m.t.clone()}})},Od=Ks.flatMap(m=>[{ro:m,T:2},...m.STOPS.map((M,w)=>({ro:m,T:3+w}))]),Fd=m=>m<2?{T:Math.max(0,m)}:Od[Math.min(m,Od.length+1)-2],me={u:0,from:0,to:0,t0:0,dur:1,tw:!1},Ki=0,Kn={on:!1,t0:0,n:0,p:0,d:0};function Cm(m,M){Math.abs(m-me.to)<1e-4||(Math.abs(m-me.u)>.12||me.tw?(me.from=me.u,me.to=m,me.t0=M,me.dur=(Zs&&m>me.u?1.5:m>me.u?1.1+1.5*Math.abs(m-me.u):.9+1.1*Math.abs(m-me.u))*1,me.tw=!0):me.to=m)}function Pm(m,M){if(me.tw){let w=he((m-me.t0)/(me.dur*1e3));me.u=Mn(me.from,me.to,Bs(w)),w>=1&&(me.tw=!1)}else me.u+=(me.to-me.u)*(1-Math.exp(-M*6))}let Er={t0:0},El={on:!1},bn={k:0,tg:0,k0:0,t0:0},pa=1;function Im(m,M){if(!m||m===Yi)return;let w=Yi;w.MK.forEach(D=>{D.a.style.opacity=D.b.style.opacity=D.l.style.opacity=0,D.b._on=!1,D.g&&(D.g.style.opacity=0)}),w.BEDS.forEach(D=>{D.el.style.opacity=D.pin.style.opacity=0,D.el._on=!1}),hi.ro===m&&xl(!1),_m(w,M),pl(m),Er.t0=M,pa=0,y=!0}let Je={on:!1,t0:0,D:1,v0:null,w0:null,T0:1,T1:1,A:0,bok:null},yi=0,Zn=0,Bd=null,kd=1/60,zd=m=>ne(0,1,m),Lm=m=>m*(1-m)*(1-m);function Dm(m,M){let w=m.t.distanceTo(M.t)/Math.min(m.d,M.d),D=Math.abs(Math.log(M.d/m.d)),B=Math.abs(fa(m.h,M.h))/90;return he(.7+.22*w+.3*D+.3*B,.75,1.6)}function Um(m,M,w,D){let B=Math.min(m,M);return Math.abs(M-m)===1&&Number.isInteger(B)&&zi[B]?he(zi[B].d/Math.sqrt(w.d*D.d)-1,0,.45):Nd(w,D)}function Nm(m,M,w,D){let B=Math.min(m,M),nt=Math.abs(M-m)===1&&Number.isInteger(B)&&zi[B];if(!nt)return null;let ht=D.t.clone().sub(w.t).setY(0),xt=ht.lengthSq(),dt=nt.t.clone().sub(w.t.clone().lerp(D.t,.5)).setY(0);return xt>1e-9&&dt.addScaledVector(ht,-dt.dot(ht)/xt),dt.lengthSq()>1e-6?dt.multiplyScalar(.8):null}function Om(m,M,w){return!m||!M||!(w>0)?null:{t:M.t.clone().sub(m.t).multiplyScalar(1/w),h:fa(m.h,M.h)/w,p:(M.p-m.p)/w,ld:Math.log(M.d/m.d)/w,ax:(M.ax-m.ax)/w,ay:(M.ay-m.ay)/w}}function wl(m,M,w=yi){let D=ii||_n[M],B=_n[M],nt=Je.on||Cn.on;Object.assign(Je,{on:!0,t0:m,v0:{...D,t:D.t.clone()},w0:nt?Om(Bd,ii,kd):null,T0:w,T1:M,A:Um(w,M,D,B),bok:Nm(w,M,D,B)}),Je.D=Dm(D,B)*1,bn.tg||(Cn.on=!1),y=!0}function Fm(m){let M=he((m-Je.t0)/(Je.D*1e3)),w=Sl(Je.v0,_n[Je.T1],zd(M),Je.A,Je.bok),D=Je.w0;if(D){let B=Lm(M)*Je.D;w.t.addScaledVector(D.t,B),w.h+=D.h*B,w.p+=D.p*B,w.d*=Math.exp(D.ld*B),w.ax+=D.ax*B,w.ay+=D.ay*B}return w}function Vd(m,M){if((M!==Je.T1||!Je.on&&Math.abs(yi-M)>1e-6)&&wl(m,M),!Je.on){yi=M;return}let w=he((m-Je.t0)/(Je.D*1e3));yi=Mn(Je.T0,Je.T1,zd(w)),w>=1&&(Je.on=!1,yi=Je.T1)}let Hd=m=>{yi=m,Je.on=!1,Je.T1=m},_o={t:new H(1e9,0,0),b:0},Mi={n:0,acc:0,fps:0},Zi={n:0,acc:0,rate:60},ma=0;function Tl(m,M,w=0,D=0){J.copy(M).project($e);let B=J.z<1&&J.z>-1,nt=(J.x+1)/2*F+w,ht=(1-J.y)/2*jt+D;return m.style.transform=`translate3d(${nt.toFixed(1)}px,${ht.toFixed(1)}px,0)`,B&&nt>-80&&nt<F+80&&ht>-40&&ht<jt+40}let wr=new H,ga=new H,Al=new H,Bm=new H(0,1,0),Rl=new H;function km(m,M){if(Zi.acc+=M,Zi.n++,Zi.acc>1&&(Zi.rate=Zi.n/Zi.acc,Zi.n=0,Zi.acc=0),Ki+=Ft(),Kn.on){let k=Kn.p?m-Kn.p:1e9;Kn.p=m,Kn.n=ma>0&&(k<45||Kn.d&&k<Kn.d*1.25)?Kn.n+1:0,Kn.d=k,Kn.n>=3&&!Ht.classList.contains("ccs-on")&&m-Vs>220||m-Kn.t0>1200?Kn.on=!1:(Cn.on&&(Cn.t0=Ki),_l=m),y=!0}let w=p.idx>0||hn>=1?1:0,D=Math.max(1,hn),B=Er.t0?he((m-Er.t0)/450):1;Er.t0&&B>=1&&(Er.t0=0),(B<1||hi.ro)&&(y=!0);let nt=0;if(Q.on){let k=Q.ceka?0:Q.dur>0?he(Q.el/(Q.dur*1e3)):1;Q.k=nt=Bs(k),k>=1&&!Q.snap&&(Q.snap=1),y=!0}else if(Q.zpet){let k=he((m-Q.zpet)/600);nt=Q.k0*(1-Bs(k)),k>=1&&(Q.zpet=0),y=!0}let ht=ne(.35,.9,nt);if(El.on){let k=xa?me.u:Cn.on?he((Ki-Cn.t0)/(Cn.dur*1e3)):1,yt=1-ne(.02,.3,k);yt<=0&&(El.on=!1),ht=Math.max(ht,yt),y=!0}{let k=Ae&&me.u>.999&&!Q.on?1:0;if(k!==bn.tg&&(bn.tg=k,bn.k0=bn.k,bn.t0=m,bl(ii,k?1.6:1.2),y=!0),bn.k!==k){let yt=(k?1200:450)*Math.abs(k-bn.k0);bn.k=yt<=0?k:Mn(bn.k0,k,he((m-bn.t0)/yt)),y=!0}}let xt=ne(0,.55,bn.k),dt=ne(.6,1,bn.k),Rt=Bs(B)*(1-nt)*(1-xt)*(1-ht),Zt=w<1&&me.u>.999&&(yi>1.002||Je.on&&Je.T1>1);!Zt&&!Kn.on&&Cm(w,Ki);let Ut=me.u;Pm(Ki,M),Zs&&me.u>.985&&(Zs=null);let Lt=Zn,Jt;{let k=Fd(D);k.ro&&k.ro!==Yi&&me.u>.999&&(Im(k.ro,m),yi=Zn=k.T,wl(m,k.T,k.T)),Jt=k.ro&&k.ro!==Yi?Je.T1:he(k.T,1,xs),gi&&(gi=!1,me.u>.999&&!Zt&&(!k.ro||k.ro===Yi)&&Math.abs(Jt-yi)>1.05&&(yi=Zn=Jt,wl(m,Jt,Jt),Er.t0=m,pa=0,y=!0))}Zt?(Vd(m,1),Zn=Math.max(1,yi)):me.u<.999?(Hd(1),Zn=me.u):(Vd(m,Jt),Zn=Math.max(1,yi)),ha&&me.u>=.999&&(ha=!1);let _e=ha?1:he(Zn),Ge=Math.abs(_e-Cd)>1e-4||!!xo,qe=Lt!==Zn||Ut!==me.u,kn=dl.some(k=>k.p>=1&&Math.abs(Zn-k.T)<.9)||fl.some(k=>k.p>=1&&Math.abs(Zn-k.T)<.9);if(!(qe||Ge||kn||y)){Mi.n=0,Mi.acc=0;return}if(y=!1,Ge||!Rd){let k=Ad(_e);if(xo){let yt=Bs(he((m-_l)/1200));vr=Yu(xo,k,yt),yt>=1&&(xo=null)}else vr=k;ym(vr),Rd=!0,Cd=_e}vm(m);let Ee=bn.tg?_n[1]:Je.on?Fm(m):Ud(he(Zn,0,xs));if(Je.on&&(y=!0),Cn.on){let k=he((Ki-Cn.t0)/(Cn.dur*1e3));k>=1?Cn.on=!1:(Ee=Sl(Cn.v,Ee,Bs(k)),y=!0)}Q.on&&(Ee=Sl(Q.v0,Q.v1,nt)),Bd=ii,kd=M,ii=Ee,vs(Ee);let Ri=ne(60,220,Ee.d);nl.forEach(k=>{k.userData.u.uTerm.value=Ri}),Bt.style.opacity=(Ri*.9).toFixed(3);let Re=Math.pow(2,Math.ceil(Math.log2(Ee.d*1.7)*4)/4);if(_o.t.distanceTo(Ee.t)>Re*.002||Re!==_o.b||Ge){let k=vr.az*Oi,yt=vr.el*Oi,Et=Math.max(Re*3,60),zt=2*Re/ni.shadow.mapSize.x;wr.set(Math.sin(k)*Math.cos(yt),Math.sin(yt),-Math.cos(k)*Math.cos(yt)).normalize(),ga.crossVectors(Bm,wr).normalize(),Al.crossVectors(wr,ga),Rl.copy(ga).multiplyScalar(Math.round(Ee.t.dot(ga)/zt)*zt).addScaledVector(Al,Math.round(Ee.t.dot(Al)/zt)*zt).addScaledVector(wr,Ee.t.dot(wr)),ni.target.position.copy(Rl),ni.position.copy(Rl).addScaledVector(wr,Et),Object.assign(ni.shadow.camera,{left:-Re,right:Re,top:Re,bottom:-Re,near:1,far:Et*2.5}),ni.shadow.camera.updateProjectionMatrix(),ni.shadow.normalBias=Re*.0015,W.shadowMap.needsUpdate=!0,_o.t.copy(Ee.t),_o.b=Re}{let k=ne(60,300,Ee.d);sn.fog.near=Ee.d*(1.05+.7*k),sn.fog.far=Ee.d*(2.6+2*k)}let We=Zn;{let k=me.tw?he((Ki-me.t0)/(me.dur*1e3)):1,yt=(me.to>=1?Math.max(ne(.8,1,We),me.tw?ne(0,.16,k):1):ne(.8,1,We))*(1-nt)*(1-ht),Et=yt*(1-.45*ne(1.4,2.2,We)*Rt),zt=Math.max(ht,1-Math.max(ne(.2,.55,We),yt));Ai.userData.u.uGone.value=zt,il.visible=zt<1,gs.userData.u.uHole.value.copy(zt>0?im:md),Ai.userData.u.uRegLn.value=Math.max(1-ne(1.25,1.85,We),xt,nt),Ai.userData.u.uFill.value=gs.userData.u.uFill.value=1-yt,Ai.userData.u.uFocus.value=Math.max(1-ne(40,150,Ee.d),yt),Ai.userData.u.uLit.value=Et,gs.userData.u.uOvDim.value=yt*.85,Ai.userData.u.uKd.value=gs.userData.u.uKd.value=ne(.1,1,bn.k)*(1-nt)*(1-ht);let ee=Math.max(ne(.85,1,We)*(1-ne(1.02,1.28,We)),dt)*(1-nt)*(1-ht);for(let ue of xd)ue.ln.material.opacity=.85*ee,ue.cs.material.opacity=.45*ee,ue.ln.visible=ue.cs.visible=ee>.01;if(vi){let ue=Tl(vi.el,vi.v);vi.el.style.opacity=ue?ee.toFixed(3):0}}sl.visible=Ee.d>24;let si=Math.min(Math.floor(We),xs-1),ui=We-si,Vi=We>=xs?ll.length-1:si>=2?Mn(si===2?0:ul[si-3],ul[si-2],Go(ui,go[si-2].f0,go[si-2].j)):0,$i=Math.max(0,Math.floor(Vi)),ri=We<3?ne(1.55,2,We)*(1-ne(2.05,2.3,We)):0,at=ri>.004,Ct=at?ri:1;aa.geometry.instanceCount=ca.geometry.instanceCount=at?ll.length-1:$i,aa.visible=ca.visible=oa&&(at||$i>0),aa.material.opacity=Ct,ca.material.opacity=gl*Ct,hl.material.opacity=ml*ne(1.4,2,We)*(1-ri),hl.visible=oa&&We>1.4;for(let k of Md){let yt=go[k.si],Et=Go(We-k.T+1,yt.r0,yt.E)*(k.ray?1-Go(We-k.T,.02,.45):1),zt=at?k.W.length-1:Math.round((k.W.length-1)*Et);k.rt.geometry.instanceCount=k.cs.geometry.instanceCount=zt,k.rt.visible=k.cs.visible=zt>0,k.rt.material.opacity=Ct,k.cs.material.opacity=gl*Ct,k.gh.material.opacity=ml*ne(1.4,2,We)*(1-ri),k.gh.visible=We>1.4}let et=k=>(k.p=Math.max(Go(We-k.T+1,go[k.si].E,.985),cl.hvezda&&k.dots?ne(1.5,2,We):0)*(oa?1:1-Go(We-k.T,.02,.45)),k.line.geometry.instanceCount=Math.round((k.path.length-1)*k.p),k.line.visible=k.p>0,k.dots&&k.dots.reveal(k.p),k.p>=1&&Math.abs(We-k.T)<.9);for(let k of dl){let yt=et(k);k.sts.visible=k.p>0,k.cabins.forEach((Et,zt)=>{Et.visible=yt,yt&&Et.position.copy(Gc(k,(m/1e3/(k.len/.12)+zt*.5)%1))})}let _t=(U?22:28)*2/(jt*$e.projectionMatrix.elements[5]);for(let k of fl){let yt=et(k);k.sprites.forEach((Et,zt)=>{if(Et.visible=yt,!yt)return;let ee=(m/1e3/k.period+zt/k.sprites.length)%1;Et.position.copy(Gc(k,ee)),Et.scale.set(_t,_t,1),Et.material.opacity=ne(0,.06,ee)*(1-ne(.94,1,ee))})}(Rt<1||pa<1)&&(xm(Rt),pa=Rt),Ym(Ee,We,Rt,dt);{let k=W.getPixelRatio();ol.forEach(yt=>{yt.uniforms.uDpr.value=k})}if(W.render(sn,$e),ma++,Mi.n++,Mi.acc+=M,Mi.acc>1&&(Mi.fps=Math.round(Mi.n/Mi.acc),Mi.n=0,Mi.acc=0,Mi.fps<42&&Mi.fps<Zi.rate*.8&&Vt>.8&&!me.tw&&!Cn.on&&!Je.on&&!Q.on)){Vt=Math.max(.8,Vt-.15),W.setPixelRatio(Vt),W.setSize(F,jt,!1);{let k=W.getPixelRatio();ol.forEach(yt=>{yt.uniforms.uDpr.value=k})}W.render(sn,$e),y=!0}}let $s=m=>{let M=m.className+document.fonts.status;return m._k!==M&&(m._k=M,m._w=m.offsetWidth,m._h=m.offsetHeight),[m._w,m._h]},Gd=(m,M)=>{m.className!==M&&(m.className=M)},Tr=(m,M,w)=>{m.style.transform=`translate3d(${M.toFixed(1)}px,${w.toFixed(1)}px,0)`},vo=m=>[M=>[m+8+M/2,0],M=>[-(m+8+M/2),0],(M,w)=>[0,-(m+6+w/2)],(M,w)=>[0,m+6+w/2],(M,w)=>[m*.7+6+M/2,-(m*.7+4+w/2)],(M,w)=>[m*.7+6+M/2,m*.7+4+w/2],(M,w)=>[-(m*.7+6+M/2),-(m*.7+4+w/2)],(M,w)=>[-(m*.7+6+M/2),m*.7+4+w/2],(M,w)=>[M/2-12,-(m+6+w/2)],(M,w)=>[M/2-12,m+6+w/2],(M,w)=>[12-M/2,-(m+6+w/2)],(M,w)=>[12-M/2,m+6+w/2]],Wd=12,zm={innsbruck:[6,10,1],achensee:[8,4,2],"alpbachtal-a-wildschonau":[0,4,5],gastein:[3,9,5],nassfeld:[0,5,9]},Cl={},Vm=300;function Hm(m){if(Cl[m])return Cl[m];let M=zm[m]||[],w=[],D=(B,nt)=>{let ht=vo(7+[0,22,50,84][B])[nt],xt=(dt,Rt)=>ht(dt,Rt);xt.ring=B,w.push(xt)};for(let B=0;B<4;B++)for(let nt of M)D(B,nt);for(let B=0;B<4;B++)for(let nt=0;nt<Wd;nt++)M.includes(nt)||D(B,nt);return Cl[m]=w}let Gm=m=>vo(m).concat(vo(m+22),vo(m+50),vo(m+84)),Xd=m=>[(M,w)=>[0,-(m+9+w/2)],(M,w)=>[0,m+9+w/2],M=>[m+9+M/2,0],M=>[-(m+9+M/2),0]],Wm=m=>Xd(m).concat(Xd(m+20)),Xm=["tb","tt","tl","tr"];function qm(){if(!r||U)return 1;let m=r.getBoundingClientRect().top-ot.getBoundingClientRect().top;return 1-ne(jt*.04,jt*.22,oe-m)}function Ym(m,M,w,D){let B=ne(1.3,1.9,M)*(1-ne(90,140,m.d))*w,nt=M<3?ne(1.55,2,M)*(1-ne(2.25,2.85,M)):0,ht=nt>.5,xt=!!cl.hvezda,dt=ne(1.5,2,M)*(1-ne(90,140,m.d))*w,Rt=U?[4,4,F-4,jt-4]:[da()[0]-24,12,F-12,jt-12],Zt=at=>(J.copy(at).project($e),J.z<1&&J.z>-1?[(J.x+1)/2*F,(1-J.y)/2*jt]:null),Ut=(at,Ct=0)=>at&&at[0]>Rt[0]-Ct&&at[0]<Rt[2]+Ct&&at[1]>Rt[1]-Ct&&at[1]<Rt[3]+Ct,Lt=Se?[Se]:[],Jt=6,_e=(at,Ct=Jt)=>Lt.some(et=>at[0]<et[2]+Ct&&at[2]>et[0]-Ct&&at[1]<et[3]+Ct&&at[3]>et[1]-Ct),Ge=at=>Lt.reduce((Ct,et)=>Ct+Math.max(0,Math.min(at[2],et[2]+Jt)-Math.max(at[0],et[0]-Jt))*Math.max(0,Math.min(at[3],et[3]+Jt)-Math.max(at[1],et[1]-Jt)),0),qe=(at,Ct,et,_t,k)=>{let[yt,Et]=$s(at),zt=at._c!=null&&at._c<_t.length?[at._c,..._t.keys()]:[..._t.keys()],ee=Xe=>{let[re,cn]=_t[Xe](yt,Et),wn=Ct[0]+re-yt/2,vn=Ct[1]+cn-Et/2;return[wn,vn,wn+yt,vn+Et]},ue=Xe=>Xe[0]>=Rt[0]&&Xe[2]<=Rt[2]&&Xe[1]>=Rt[1]&&Xe[3]<=Rt[3]+12,Ue=-1,an=null;for(let Xe of zt){let re=ee(Xe),cn=at._on&&Xe===at._c;if(ue(re)&&!_e(re,cn?0:Jt+(at._on?0:4))){Ue=Xe,an=re;break}}if(Ue<0&&k){let Xe=1e18;for(let re of zt){let cn=ee(re),wn=Ge(cn)+(ue(cn)?0:1e9);wn<Xe&&(Xe=wn,Ue=re,an=cn)}}return at._on=Ue>=0,Ue<0?!1:(at._c=Ue,Lt.push(an),Tr(at,an[0],an[1]),!0)},kn=(at,Ct,et,_t)=>{let k=Lt.at(-1),yt=he(Ct[0],k[0],k[2]),Et=he(Ct[1],k[1],k[3]),zt=yt-Ct[0],ee=Et-Ct[1],ue=Math.hypot(zt,ee)||1;at.style.opacity=_t,at.style.width=Math.max(0,ue-et-5).toFixed(1)+"px",at.style.transform=`translate3d(${(Ct[0]+zt/ue*(et+2)).toFixed(1)}px,${(Ct[1]+ee/ue*(et+2)).toFixed(1)}px,0) rotate(${Math.atan2(ee,zt).toFixed(3)}rad)`},Ee=bd.map((at,Ct)=>{let et=Zt(_d[Ct]),_t=Math.abs(M-(Ct+3))<.5,k=Ut(et,30)&&B>.01,yt=ht||M>=Ct+3-.02,Et=_t?17:11;return{m:at,q:et&&[et[0],et[1]],cur:_t,on:k,r:Et,reached:yt}});for(let at=0;at<6;at++)for(let Ct=0;Ct<Ee.length;Ct++)for(let et=Ct+1;et<Ee.length;et++){let _t=Ee[Ct],k=Ee[et];if(!_t.on||!k.on)continue;let yt=k.q[0]-_t.q[0],Et=k.q[1]-_t.q[1],zt=Math.hypot(yt,Et),ee=_t.r+k.r+2;if(zt>=ee)continue;zt<.01&&(yt=0,Et=1,zt=1);let ue=(ee-zt)/2/zt;_t.q[0]-=yt*ue,_t.q[1]-=Et*ue,k.q[0]+=yt*ue,k.q[1]+=Et*ue}Ee.forEach(({m:at,q:Ct,cur:et,on:_t,r:k,reached:yt})=>{at.a.style.opacity=_t?B:0,Gd(at.a,At("mk")+(et?" cur":yt?"":" next"));{let Et=_t&&ks&&B>.5?"auto":"";at.a.style.pointerEvents!==Et&&(at.a.style.pointerEvents=Et)}_t&&(Tr(at.a,Ct[0],Ct[1]),Lt.push([Ct[0]-k,Ct[1]-k,Ct[0]+k,Ct[1]+k]))}),Ee.forEach(({m:at,cur:Ct},et)=>{if(!at.g)return;let _t=Ct&&!ht?Zt(vd[et]):null,k=Ut(_t,20);if(at.g.style.opacity=k?B:0,k){let[yt,Et]=$s(at.g);Tr(at.g,_t[0]-yt/2,_t[1]-Et/2),Lt.push([_t[0]-yt/2,_t[1]-Et/2,_t[0]+yt/2,_t[1]+Et/2])}}),Ed.forEach((at,Ct)=>{let et=Zt(yd[Ct]),_t=Ut(et,20)&&dt>.01,k=_t&&Ee.some(ee=>ee.on&&Math.hypot(ee.q[0]-et[0],ee.q[1]-et[1])<14),yt=k?13:5;at.pin.style.opacity=_t&&!k?dt:0,_t&&(Tr(at.pin,et[0],et[1]),k||Lt.push([et[0]-5,et[1]-5,et[0]+5,et[1]+5])),at.el._ik!==!ht&&(at.el._ik=!ht,at.el.classList.toggle("ik",!ht));let Et=_t&&qe(at.el,et,yt,Wm(yt),!0);at.el.style.opacity=Et?dt:0;let zt=At("bed")+(xt?" base":"")+(ht?" hl":" ik")+(Et?" "+Xm[at.el._c%4]:"");if(at.el.className!==zt){let ee=at.el._c,ue=at.el._k;at.el.className=zt,at.el._k=ue,at.el._c=ee}});let Ri=at=>at.on&&xt&&ht;[...Ee.filter(at=>at.cur),...Ee.filter(at=>!at.cur)].forEach(at=>{let{m:Ct,q:et,cur:_t,r:k}=at;if(!Ri(at)){Ct.b.style.opacity=Ct.l.style.opacity=0,Ct.b._on=!1;return}Gd(Ct.b,At("ml")+(_t?" cur":xt?" co":""));let yt=qe(Ct.b,et,k,Gm(k),_t);Ct.b.style.opacity=yt?B:0,yt&&Ct.b._c>=Wd?kn(Ct.l,et,k,B*.9):Ct.l.style.opacity=0});let Re=ne(110,260,m.d)*(1-ne(.02,.2,me.u))*qm(),We=Math.max(ne(.9,1,M)*(1-ne(1.02,1.22,M)),D),si=Math.max(Re,We);Pd.forEach(at=>{if(at.m.kde==="ov"){let Ct=Tl(at.el,at.vo);if(Ct&&ys&&Re>.5){let et=Zt(at.vo);et&&et[0]>ys[0]-90&&et[0]<ys[2]+10&&et[1]>ys[1]-10&&et[1]<ys[3]+16&&(Ct=!1)}if(at.el.style.opacity=Ct?(si*.95).toFixed(3):0,Ct&&Re>.01){let et=Zt(at.vo),[_t,k]=$s(at.el);et&&Lt.push([et[0]-4,et[1]-4,et[0]-4+_t,et[1]-4+k])}}else{let Ct=Tl(at.el,at.vt||at.vo);at.el.style.opacity=Ct?We.toFixed(3):0}}),Rt=U?[4,4,F-4,jt-4]:[Gt,oe,F-12,jt-12],ys&&Re>.01&&Lt.push(ys);let ui=_s.map(at=>{let Ct=Re>.01?Zt(at.v):null;return[at,Ct,Ut(Ct,0)]}),Vi=ui.filter(at=>at[2]).map(at=>at[1]),ri=(Vi.length>1?Math.hypot(Math.max(...Vi.map(at=>at[0]))-Math.min(...Vi.map(at=>at[0])),Math.max(...Vi.map(at=>at[1]))-Math.min(...Vi.map(at=>at[1]))):1e9)<Vm;if(ui.forEach(([at])=>{let Ct=At("rp")+(ri?" k":"");at.el.className!==Ct&&(at.el.className=Ct,at.el._c=null)}),ri){let at=ui.map(([,et,_t])=>_t?[et[0],et[1]]:null),Ct=Math.max(...ui.map(([et])=>$s(et.el)[0]))+3;for(let et=0;et<16;et++)for(let _t=0;_t<at.length;_t++)for(let k=_t+1;k<at.length;k++){let yt=at[_t],Et=at[k];if(!yt||!Et)continue;let zt=Et[0]-yt[0],ee=Et[1]-yt[1],ue=Math.hypot(zt,ee);if(ue>=Ct)continue;ue<.01&&(zt=1,ee=0,ue=1);let Ue=(Ct-ue)/2/ue;yt[0]-=zt*Ue,yt[1]-=ee*Ue,Et[0]+=zt*Ue,Et[1]+=ee*Ue}ui.forEach(([et,,_t],k)=>{if(et.dot.style.opacity=0,et.l.style.opacity=0,et.el._on=!1,!_t){et.el.style.opacity=0,et.el.style.pointerEvents="";return}let[yt,Et]=$s(et.el),zt=at[k][0]-yt/2,ee=at[k][1]-Et/2;Tr(et.el,zt,ee),Lt.push([zt,ee,zt+yt,ee+Et]),et.el.style.opacity=Re.toFixed(3),et.el.style.pointerEvents=Re>.5?"auto":""})}else ui.forEach(([at,Ct,et])=>{at.dot.style.opacity=et?(Re*.9).toFixed(3):0,et&&(Tr(at.dot,Ct[0],Ct[1]),Lt.push([Ct[0]-7,Ct[1]-7,Ct[0]+7,Ct[1]+7]))}),ui.forEach(([at,Ct,et])=>{let _t=Hm(at.id),k=et&&qe(at.el,Ct,7,_t,!0);at.el.style.opacity=k?Re.toFixed(3):0,at.el.style.pointerEvents=k&&Re>.5?"auto":"",k&&_t[at.el._c].ring>0?kn(at.l,Ct,7,(Re*.9).toFixed(3)):at.l.style.opacity=0});{let at=da(Ld()),Ct=(at[0]+at[2])/2,et=(at[1]+at[3])/2,_t=Math.max(ne(.9,1,M)*(1-ne(1.02,1.2,M)),D);for(let k of vl){if(_t<.002){k.el.style.opacity=0;continue}J.copy(k.v).project($e);let yt=(J.x+1)/2*F,Et=(1-J.y)/2*jt,zt=J.z<1&&yt>10&&yt<F-10&&Et>10&&Et<jt-10,ee=m.t.clone().lerp(k.v,Math.min(1,m.d*.5/Math.max(.001,m.t.distanceTo(k.v))));ee.y=m.t.y,J.copy(ee).project($e);let ue=(J.x+1)/2*F-Ct,Ue=(1-J.y)/2*jt-et,an=Math.hypot(ue,Ue)||1;ue/=an,Ue/=an,k.w||(k.w=k.el.offsetWidth,k.h=k.el.offsetHeight);let Xe=k.w/2+6,re=k.h/2+6,cn=(at[2]-at[0])/2-Xe,wn=(at[3]-at[1])/2-re,vn=Math.min(cn/Math.max(1e-4,Math.abs(ue)),wn/Math.max(1e-4,Math.abs(Ue)));k.el.style.transform=`translate3d(${(Ct+ue*vn-Xe+6).toFixed(1)}px,${(et+Ue*vn-re+6).toFixed(1)}px,0)`,k.svg.style.transform=`rotate(${(Math.atan2(Ue,ue)*57.2958).toFixed(1)}deg)`,k.el.style.opacity=zt?0:_t.toFixed(3),k._x=Ct+ue*vn-Xe+6,k._y=et+Ue*vn-re+6,k._on=!zt}U&&Km(_t,Zt)}}function Km(m,M){let w=m<.002?[]:vl.filter(D=>D._on).sort((D,B)=>D._y-B._y);for(let D=1;D<w.length;D++){let B=w[D-1],nt=w[D];nt._x<B._x+B.w&&nt._x+nt.w>B._x&&nt._y<B._y+B.h+4&&(nt._y=B._y+B.h+4)}for(let D of w)D.el.style.transform=`translate3d(${D._x.toFixed(1)}px,${D._y.toFixed(1)}px,0)`;for(let D of Pd){if(!(+D.el.style.opacity>0))continue;let B=M(D.m.kde==="ov"?D.vo:D.vt||D.vo);if(!B)continue;let[nt,ht]=$s(D.el),xt=B[0]-4,dt=B[1]-4;(xt<4||dt<4||xt+nt>F-4||dt+ht>jt-4||w.some(Rt=>xt<Rt._x+Rt.w+4&&xt+nt>Rt._x-4&&dt<Rt._y+Rt.h+4&&dt+ht>Rt._y-4))&&(D.el.style.opacity=0)}if(vi&&+vi.el.style.opacity>0){let D=M(vi.v),[B,nt]=$s(vi.el),ht=D?D[0]-16:0,xt=D?D[1]-9:0;(!D||w.some(dt=>ht<dt._x+dt.w+4&&ht+B>dt._x-4&&xt<dt._y+dt.h+4&&xt+nt>dt._y-4))&&(vi.el.style.opacity=0)}}function Pl(){$e.aspect=F/jt,$e.updateProjectionMatrix();for(let m of rl)m.resolution.set(F,jt);Tm(),_s.forEach(m=>{m.el._k="",m.el._c=null}),vl.forEach(m=>{m.w=0}),y=!0}pl(Ks[0]),Pl();let qd=m=>{for(let M of gn)M.style.display=m?"":"none"};function Zm(){let m=[];sn.traverse(M=>{m.push([M,M.visible,M.frustumCulled]),M.visible=!0,M.frustumCulled=!1}),vs(_n[1]||_n[0]);try{W.compile(sn,$e),sn.traverse(M=>{for(let w of[].concat(M.material||[])){for(let D of Object.values(w))D&&D.isTexture&&W.initTexture(D);for(let D of Object.values(w.userData&&w.userData.u||{}))D&&D.value&&D.value.isTexture&&W.initTexture(D.value)}}),W.shadowMap.needsUpdate=!0,W.render(sn,$e)}finally{for(let[M,w,D]of m)M.visible=w,M.frustumCulled=D;W.setRenderTarget(null),W.clear(),W.shadowMap.needsUpdate=!0,_o.b=0,y=!0,ii&&vs(ii)}}function $m(){ii&&(vs(ii),W.shadowMap.needsUpdate=!0,W.render(sn,$e))}let xa=!1;function Jm(m){qd(!0),Pl();let M=hn,w=p.idx>0||M>=1?1:0,D=Fd(Math.max(1,M)),B=()=>{D.ro&&pl(D.ro),me.u=me.to=w,w&&(Zn=he(D.T,1,xs),Hd(Zn))};m?(El.on=!0,Object.assign(Kn,{on:!0,t0:performance.now(),n:0,p:0,d:0}),Zs=m.inside?Dd(m.from,p.id):null,xo=m.svetlo||Ad(0),_l=performance.now(),ha=!!w,w&&M<=1?xa=!0:(B(),bl(Zs||_n[0],1.5),Zs=null)):B(),Ae&&w&&!xa&&(bn.k=bn.tg=1),Ks.forEach(nt=>{nt!==Yi&&al(nt)}),ii=bn.tg?_n[1]:Ud(he(Zn,0,xs))}function jm(){sn.traverse(m=>{m.geometry&&!G.has(m.geometry)&&m.geometry.dispose(),m.isLight&&m.shadow&&m.shadow.dispose();for(let M of[].concat(m.material||[])){for(let w of Object.values(M))w&&w.isTexture&&!G.has(w)&&w.dispose();for(let w of Object.values(M.uniforms||{}))w&&w.value&&w.value.isTexture&&!G.has(w.value)&&w.value.dispose();for(let w of Object.values(M.userData&&M.userData.u||{}))w&&w.value&&w.value.isTexture&&!G.has(w.value)&&w.value.dispose();M.dispose()}}),W.renderLists.dispose();for(let m of gn)m.remove()}return{R:p,idx:p.idx,frame:km,measure:Pl,hopView:Dd,dispose:jm,start:Jm,ukaz:qd,zahrat:Zm,prekresli:$m,zpet(){bl(ii,.9),y=!0},regionNa(m,M){let w=U?1:Math.min(F/1440,jt/900),D=null,B=1;for(let nt of _s){J.copy(nt.v).project($e);let ht=Math.hypot((J.x+1)/2*F-m,(1-J.y)/2*jt-M)/(nt.rad*w+12);ht<B&&(B=ht,D=nt.id)}return D},poloha:()=>[...$e.position.toArray().map(m=>+m.toFixed(4)),+(ii?ii.d:0).toFixed(3),ma],get prilet(){return xa},get VLAST(){return ii},get svetlo(){return vr},get KV0(){return _n[0]},get flyU(){return me.u},get drew(){return ma},get kd(){return bn.k},get klid(){return bn.k>=1&&!Cn.on&&!me.tw&&Ki-Cn.t0>Cn.dur*1e3+150},get stoji(){return!Kn.on&&!me.tw&&!Cn.on&&!Je.on}}}function Wo(p){let v=St,C=u[Le],V=v.flyU>.5,lt=V?v.hopView(v.R.id,C.id):null,ct=(Q.tok||0)+1;Object.assign(Q,{on:!0,t0:p,dur:(V?1.1:.3)*1,v0:{...v.VLAST,t:v.VLAST.t.clone()},v1:V?lt||v.KV0:v.VLAST,k:0,k0:0,zpet:0,snap:0,inside:!!lt,ceka:!0,el:0,tok:ct}),i.classList.remove("ccs-unhop"),i.classList.add("ccs-hop");let pt=()=>{Q.on&&Q.tok===ct&&Q.ceka&&(Q.ceka=!1,Q.el=0,y=!0)};E(C).then(pt,pt)}function co(p){Q.on=!1,Q.k0=Q.k,Q.zpet=p,Q.snap=0,St.zpet(),ds()}function ds(){i.classList.contains("ccs-hop")&&(i.classList.replace("ccs-hop","ccs-unhop"),setTimeout(()=>i.classList.remove("ccs-unhop"),600))}function Xo(){let p=W.domElement;Ht.width=p.width,Ht.height=p.height,Ht.getContext("2d").drawImage(p,0,0),Ht.classList.add("ccs-on")}let Vs=0;function lo(){Vs=performance.now(),Ht.classList.remove("ccs-on"),setTimeout(()=>{Ht.classList.contains("ccs-on")||(Ht.width=Ht.height=1)},600)}async function qo(){let p=St;Q.busy=!0;let v=u[Le],C=null,V=null;if(It&&It.R===v){V=It,It=null,p.dispose(),kt(v);try{mr("start "+v.id,()=>V.start({from:p.R.id,inside:Q.inside,svetlo:p.svetlo}))}catch(lt){X(lt);return}return Yo(V)}for(;v!==p.R;){try{C=await E(v)}catch(lt){console.error("Vzh\u016Fru do Rakouska: data regionu se nena\u010Detla",lt),v.chyba=performance.now()+8e3,C=null;break}if(u[Le]===v)break;v=u[Le],C=null}if(!C||v===p.R){Q.busy=!1,lo(),co(performance.now());return}p.dispose(),It&&(It.dispose(),It=null),kt(v);try{V=mr("stavba+start "+v.id,()=>{let lt=zs(v,C);return lt.zahrat(),lt.start({from:p.R.id,inside:Q.inside,svetlo:p.svetlo}),lt})}catch(lt){X(lt);return}Yo(V)}function Yo(p){let v=p.R;Object.assign(Q,{on:!1,k:0,k0:0,zpet:0,snap:0,busy:!1}),St=p,y=!0,dn=!0,L(v.idx),j(v.idx);let C=()=>{if(St!==p)return;if(p.drew<2){requestAnimationFrame(C);return}if(lo(),!p.prilet){setTimeout(()=>{St===p&&!Q.on&&ds()},200);return}let V=()=>{St!==p||Q.on||(p.flyU>.12?ds():requestAnimationFrame(V))};requestAnimationFrame(V)};requestAnimationFrame(C)}let mr=(p,v)=>v();function Xc(){let p=St.idx+1,v=u[p];!v||It&&It.R===v||ge||v.chyba>performance.now()||(ge=!0,E(v).then(C=>tt(()=>{if(ge=!1,!(b||Q.on||Q.busy||St.idx!==p-1||!Ae)){It&&(It.dispose(),It=null);try{let V=mr("stavba "+v.id,()=>zs(v,C));V.ukaz(!1),mr("grafika "+v.id,()=>V.zahrat()),St.prekresli(),It=V,y=!0}catch(V){console.error("Vzh\u016Fru do Rakouska: dal\u0161\xED region se p\u0159edem nepostavil",V)}}}),()=>{ge=!1}))}let b=!1;function X(p){console.error("Vzh\u016Fru do Rakouska: mapa skon\u010Dila",p),b=!0,ms=!1,cancelAnimationFrame(ea),i.classList.remove("ccs-mapa-on","ccs-hop","ccs-unhop","ccs-krystaly","ccs-v-uvodu","ccs-v-kamdal"),Ws(-1),$t(!1);for(let v of c)v.style.opacity=v.style.visibility=""}let K=[],rt=[],Y=new Map;function wt(p){if(p&&p.typ==="region")return{reg:p.R.idx,SQ:1,KD:!1};if(p&&p.typ==="cesta")return{reg:p.R.idx,SQ:2+p.c.base+p.c.i,KD:!1};if(p&&p.typ==="kamdal")return{reg:p.R.idx,SQ:p.R.BANDN+1,KD:!0};if(p&&p.typ==="zaver"){let v=u[u.length-1];return{reg:v.idx,SQ:v.BANDN+1,KD:!!v.kamdal}}return{reg:0,SQ:0,KD:!1}}function kt(p){let v=wt(K[Ze]);v.reg===p.idx?(hn=v.SQ,Ae=v.KD):(hn=p.idx>0?1:0,Ae=!1)}function Ot(){let p=Math.max(0,document.documentElement.scrollHeight-innerHeight);return K.map(v=>{let C=v.el.getBoundingClientRect(),V=he(Math.round(C.top+scrollY-it),0,p),lt=he(Math.round(C.bottom+scrollY-innerHeight),0,p);return{F:v,A:V,B:lt,lo:Math.min(V,lt),hi:Math.max(V,lt)}})}function Kt(p,v){let C=Zo();for(let lt=0;lt<p.length;lt++)if(v>=p[lt].lo-C&&v<=p[lt].hi+C)return{i:lt,ve:!0};let V=0;for(;V<p.length&&p[V].lo<=v;)V++;return{i:V,ve:!1}}let ce=(p,v)=>{let C=0,V=1/0;return p.forEach((lt,ct)=>{let pt=v<lt.lo?lt.lo-v:v>lt.hi?v-lt.hi:0;pt<V&&(V=pt,C=ct)}),C};function pe(p,v,C){let V=p[v]&&p[v].F.typ,lt=p[C]&&p[C].F.typ,ct=(pt,fe)=>V===pt&&lt===fe||V===fe&&lt===pt;return ct("uvod","prehled")?C>v?1.5:1.4:ct("prehled","region")?C>v?1.1:1.2:ct("kamdal","region")?1.3:1}let te=36,Oe=()=>Math.max(160,jt-oe-16),tn=()=>U?Math.max(160,innerHeight-it-jt-24-te):Oe();function en(p){let v=p.karty,C=p.sec;C.classList.add("ccs-mer"),C.style.setProperty("--ccs-hd","0px");let V=Math.max(0,...v.map(ct=>{let pt=ct.querySelector(".ccs-misto-hd");return pt?pt.offsetHeight:0}));C.style.setProperty("--ccs-hd",V+"px");let lt=Math.max(...v.map(ct=>ct.offsetHeight));C.classList.remove("ccs-mer"),C.style.setProperty("--ccs-dh",Math.round(Math.min(lt,tn()))+"px")}let In=()=>{if(mn)for(let p of rt)en(p);uo.forEach(gr)};function Be(p){let v=p.karty.length,C=document.activeElement;p.sec.dataset.ccsIndex=String(p.i),p.sec.classList.toggle("ccs-posledni",mn&&p.i===v-1),p.karty.forEach((V,lt)=>{let ct=lt-p.i;ct===0?V.removeAttribute("data-ccs-za"):V.dataset.ccsZa=ct<0?"-1":String(Math.min(ct,4)),V.classList.toggle("ccs-aktivni",ct===0),V.inert=ct!==0}),p.sipL&&(p.sipL.disabled=p.i===0,p.sipR.disabled=p.i===v-1,C===p.sipL&&p.sipL.disabled?p.sipR.focus({preventScroll:!0}):C===p.sipR&&p.sipR.disabled&&p.sipL.focus({preventScroll:!0}))}function $t(p){mn=p;for(let v of rt)if(v.ovl&&(v.ovl.hidden=!p),p)Be(v),en(v);else{v.sec.classList.remove("ccs-posledni"),ei(v),v.sec.classList.remove("ccs-napoveda");for(let C of v.karty)C.removeAttribute("data-ccs-za"),C.inert=!1;v.sec.style.removeProperty("--ccs-dh"),v.sec.style.removeProperty("--ccs-hd")}}let xi=matchMedia("(prefers-reduced-motion: reduce)"),De={D:420,E:"cubic-bezier(.22, .68, .26, 1)"},qn=(p,v)=>`translate(${p.toFixed(1)}px, 0px) scale(${v.toFixed(4)})`,Fi=qn(0,1),Bn=p=>qn(-.5*p.karty[0].offsetWidth,.92);function Hs(p,v){let C=getComputedStyle(p.sec),V=he(v,1,3),lt=parseFloat(C.getPropertyValue("--ccs-zx"+V))||0,ct=parseFloat(C.getPropertyValue("--ccs-zs"+V))||1,pt=p.karty[0].offsetWidth;return qn(lt+(1-ct)*pt,ct)}let ze=new Map;function ei(p){let v=ze.get(p);if(ze.delete(p),v)for(let C of v)C.cancel()}function Gs(p,v,C){let V=C>v,lt=p.karty[v],ct=p.karty[C],pt=new Map;for(let on of ze.get(p)||[]){let fn=on.effect&&on.effect.target;if(fn&&!pt.has(fn)){let li=getComputedStyle(fn);pt.set(fn,[li.transform,+li.opacity])}}let fe=on=>on===0?Fi:on<0?Bn(p):Hs(p,on),Te=p.karty.map((on,fn)=>fe(fn-v));if(ei(p),p.sec.classList.contains("ccs-napoveda")&&p.sec.classList.remove("ccs-napoveda"),p.i=C,Be(p),xi.matches||!ct.animate)return;let gn=[],Fe="visible",nn=(on,fn,li)=>{let pn=pt.get(on);return pn?[pn[0]!=="none"?pn[0]:Fi,pn[1]]:[Te[fn],li]},Ti=(on,fn,li)=>{gn.push(on.animate(fn,{duration:De.D,easing:De.E,fill:"backwards",...li}))};p.karty.forEach((on,fn)=>{let li=fn-v,pn=fn-C;if(li<0&&pn<0)return;let[Yn,sn]=nn(on,fn,li<0?0:1);on===lt&&V?Ti(on,[{transform:Yn,opacity:sn,visibility:Fe},{opacity:sn,offset:.4,visibility:Fe},{transform:Bn(p),opacity:0,visibility:Fe}]):on===ct&&!V?Ti(on,[{transform:Yn,opacity:sn,visibility:Fe},{opacity:1,offset:.5},{transform:Fi,opacity:1}]):pn<0?Ti(on,[{transform:Yn,opacity:sn,visibility:Fe},{transform:Yn,opacity:0,visibility:Fe}],{duration:De.D*.5,easing:"linear"}):li<0?Ti(on,[{transform:fe(pn),opacity:0},{transform:fe(pn),opacity:1}],{duration:De.D*.6,delay:De.D*.25,easing:"linear"}):Ti(on,[{transform:Yn,opacity:sn},{transform:fe(pn),opacity:1}])}),ze.set(p,gn),Promise.all(gn.map(on=>on.finished)).then(()=>{ze.get(p)===gn&&ze.delete(p)},()=>{})}let Sn={c:null,t:0};function Bi(p){let v=Sn.c;if(!v)return;let C=K[Ze];if(!C||C.c!==v||v.i!==0||!mn){Sn.c=null;return}if(!Qc()||ze.has(v)){Sn.t=p;return}p-Sn.t<350||(Sn.c=null,!xi.matches&&(v.sec.classList.contains("ccs-napoveda")&&(v.sec.classList.remove("ccs-napoveda"),v.sec.offsetWidth),v.sec.classList.add("ccs-napoveda"),clearTimeout(v.napT),v.napT=setTimeout(()=>v.sec.classList.remove("ccs-napoveda"),1600)))}function Ln(p,v,{anim:C=!0}={}){if(v=he(v,0,p.karty.length-1),v===p.i)return!1;let V=p.karty[p.i],lt=V.contains(document.activeElement);C&&mn?Gs(p,p.i,v):(ei(p),p.sec.classList.contains("ccs-napoveda")&&p.sec.classList.remove("ccs-napoveda"),p.i=v,Be(p)),C&&U&&id();let ct=p.karty[v];if(lt&&(ct.hasAttribute("tabindex")||ct.setAttribute("tabindex","-1"),ct.focus({preventScroll:!0})),ct.scrollTop&&(ct.scrollTop=0),gr(ct),mn&&!U&&!Nt.on&&ms){let pt=K.findIndex(fe=>fe.c===p);if(pt===Ze){let fe=Ot()[pt];scrollY>fe.lo+2&&ci(fe.lo,.45,!0)}}return dn=!0,y=!0,!0}function Ws(p){let v=K[Ze],C=K[p];return Ze=p,v&&v.akt&&v.akt.classList.remove("ccs-aktivni"),C&&C.akt&&C.akt.classList.add("ccs-aktivni"),i.classList.toggle("ccs-v-kamdal",!!C&&C.typ==="kamdal"),v}let ho={n:-1,z:-1,i:0};function Hp(p){let v=p&&p.R?"#"+p.R.sec.id:"",C=location.hash;if(!(C===v||C&&!C.startsWith("#ccs-")))try{history.replaceState(history.state,"",location.pathname+location.search+v)}catch{}}function Ju(p){let v=Ze,C=Ws(p),V=K[p];if(Hp(V),ks=!!V&&V.typ==="cesta",ks){let pt=ho.n===p&&ho.z===v&&Math.abs(p-v)===1?ho.i:0,fe=V.c.vstup??pt;V.c.vstup=null,Ln(V.c,fe,{anim:!1}),fe===0&&(Sn.c=V.c,Sn.t=performance.now())}if(C&&C.typ==="cesta"&&C.c.i>0?Object.assign(ho,{n:v,z:p,i:C.c.i}):ho.n=-1,V)for(let pt of V.el.querySelectorAll(".ccs-karta"))pt.scrollTop&&(pt.scrollTop=0),gr(pt);let lt=C&&wt(C),ct=wt(V);lt&&lt.reg===ct.reg&&Math.abs(ct.SQ-lt.SQ)>1&&(gi=!0)}i.addEventListener("click",p=>{let v=p.target instanceof Element&&p.target.closest(".ccs-dal");if(v&&mn&&!b){let lt=K.findIndex(pt=>pt.c&&pt.c.ovl&&pt.c.ovl.contains(v)),ct=Ot();lt>=0&&ct[lt+1]&&(be.used=!0,ci(ct[lt+1].lo,pe(ct,lt,lt+1),!1));return}let C=p.target instanceof Element&&p.target.closest(".ccs-sip");if(!C||!mn||b)return;let V=rt.find(lt=>lt.ovl&&lt.ovl.contains(C));V&&Ln(V,V.i+(C.classList.contains("ccs-sip-l")?-1:1))}),ie.addEventListener("click",p=>{let v=p.target instanceof Element&&p.target.closest("[data-ccs-misto]"),C=K[Ze];if(!v||!mn||!C||C.typ!=="cesta")return;let V=C.c.karty.findIndex(lt=>lt.dataset.misto===v.dataset.ccsMisto);V>0&&Ln(C.c,V)});let ju=()=>{let p=K[Ze];return!b&&!!St&&!!p&&p.typ==="prehled"&&St.flyU<.2&&!Q.on},Qu=p=>{let v=p.target instanceof Element&&p.target.closest(".ccs-m-rp[data-ccs-region]");if(v)return v.dataset.ccsRegion;let C=ot.getBoundingClientRect();return St.regionNa(p.clientX-C.left,p.clientY-C.top)};ot.addEventListener("click",p=>{if(p.button!==0||!ju())return;let v=u.find(C=>C.id===Qu(p));v&&(i.dispatchEvent(new CustomEvent("ccs-akce")),mn?Kc(v.karta):Yc(v.karta))}),ot.addEventListener("mousemove",p=>{let v=ju()&&Qu(p)?"pointer":"";ot.style.cursor!==v&&(ot.style.cursor=v)},{passive:!0});let Gp=e(s.querySelector('[data-popisek="cist"]')),uo=[...i.querySelectorAll(".ccs-region .ccs-karta")],td=24;function gr(p){let v=mn&&!p.dataset.ccsZa&&p.scrollHeight-p.scrollTop-p.clientHeight>td;v!==p.classList.contains("ccs-vic")&&p.classList.toggle("ccs-vic",v);let C=v&&p.querySelector(":scope > .ccs-rg-hlava"),V=!!C&&C.getBoundingClientRect().bottom>p.getBoundingClientRect().bottom-30;V!==p.classList.contains("ccs-cist-tma")&&p.classList.toggle("ccs-cist-tma",V)}for(let p of uo){let v=ke("button",{type:"button",class:"ccs-cist","aria-label":Gp,html:"<span>"+Vo("dolu",14,"currentColor",2.4)+"</span>"});v.addEventListener("click",C=>{C.stopPropagation(),p.scrollBy({top:p.clientHeight*.75,behavior:"smooth"})}),p.append(v),p.addEventListener("scroll",()=>{p._st=performance.now(),gr(p)},{passive:!0})}i.addEventListener("click",()=>{mn&&(requestAnimationFrame(()=>uo.forEach(gr)),setTimeout(()=>uo.forEach(gr),450))});let ed=p=>mn&&p instanceof Element?p.closest(".ccs-svet .ccs-karta:not([data-ccs-za])"):null,qc=(p,v)=>!!p&&(v>0?p.scrollHeight-p.scrollTop-p.clientHeight>td:p.scrollTop>2),Wp=()=>{let p=K[Ze];return!p||!mn?null:p.typ==="cesta"?p.c.karty[p.c.i]:p.akt&&p.akt.matches(".ccs-karta")?p.akt:null},nd=!1,id=()=>{nd||(nd=!0,i.classList.add("ccs-swiped"))},Xs=null,fo=!1,Ko=-1,Xp=(p,v,C)=>{let{i:V,ve:lt}=Kt(p,v),ct=p.length;if(lt){let pt=V+C;return pt>=0&&pt<ct}return C>0?V<ct:V>0};function qp(p){if(Nt.on){p===Nt.dir&&(performance.now()-Nt.t0)/Nt.D>.5&&(Nt.fronta=p);return}Jo(p,scrollY,Ot(),!0,0)}i.addEventListener("touchstart",p=>{if(Xs=null,!U||!mn||!po()||p.touches.length!==1||!(p.target instanceof Element))return;let v=p.touches[0];Xs={x:v.clientX,y:v.clientY,t0:performance.now(),sc:ed(p.target),druh:"",hotovo:!1}},{passive:!0}),i.addEventListener("touchmove",p=>{let v=Xs;if(!v)return;if(p.touches.length!==1){Xs=null;return}let C=p.touches[0],V=C.clientX-v.x,lt=C.clientY-v.y,ct=Math.abs(V),pt=Math.abs(lt);if(!v.druh){if(Math.max(ct,pt)<6)return;ct>pt?v.druh="strana":(v.dir=lt<0?1:-1,v.druh=qc(v.sc,v.dir)?"text":Xp(Ot(),Nt.on?Nt.p1:scrollY,v.dir)?"patro":"web")}if(!(v.druh==="text"||v.druh==="web")&&(p.cancelable&&p.preventDefault(),!v.hotovo))if(v.druh==="strana"&&ct>=50&&ct>1.3*pt){v.hotovo=!0;let fe=K[Ze];fe&&fe.typ==="cesta"&&Ln(fe.c,fe.c.i+(V<0?1:-1))!==!1&&id()}else v.druh==="patro"&&pt>=50&&pt>1.3*ct&&(v.hotovo=!0,fo=!0,v.sc&&v.sc._st>v.t0-450||qp(v.dir))},{passive:!1}),i.addEventListener("touchend",()=>{Xs=null,fo=!1},{passive:!0}),i.addEventListener("touchcancel",()=>{Xs=null},{passive:!0});let fs=null;i.addEventListener("touchstart",p=>{let v=mn&&!U&&p.touches.length===1&&p.target instanceof Element&&p.target.closest("section.ccs-cesta"),C=v&&rt.find(V=>V.sec===v);fs=C?{c:C,x:p.touches[0].clientX,y:p.touches[0].clientY}:null},{passive:!0}),i.addEventListener("touchend",p=>{if(!fs)return;let v=p.changedTouches[0],C=v.clientX-fs.x,V=v.clientY-fs.y;Math.abs(C)>50&&Math.abs(C)>1.6*Math.abs(V)&&Ln(fs.c,fs.c.i+(C<0?1:-1)),fs=null},{passive:!0});let xr=l&&{domu:l.querySelector(".ccs-menu-domu"),domuOn:!1,pol:u.map(p=>{let v=l.querySelector(`li[data-region="${p.id}"]`),C=v&&v.querySelector(".ccs-menu-b");return C?{R:p,a:C,bar:v.querySelector(".ccs-menu-pr i"),on:!1,p:-1}:null}).filter(Boolean)},sd=(p,v)=>{v?p.setAttribute("aria-current","true"):p.removeAttribute("aria-current")};function Yp(p){if(!xr)return;let v=u[Le],C=Le===0&&p===0;xr.domu&&C!==xr.domuOn&&(xr.domuOn=C,sd(xr.domu,C));for(let V of xr.pol){let lt=!C&&V.R===v;if(lt!==V.on&&(V.on=lt,sd(V.a,lt)),lt&&V.bar){let ct=he((p-1)/Math.max(1,v.KARTY.length-1));Math.abs(ct-V.p)>.001&&(V.p=ct,V.bar.style.transform=`scaleX(${ct.toFixed(3)})`)}}}let rd=p=>{let v=p&&i.querySelector("#"+CSS.escape(p));return v&&v.matches(".ccs-region")&&v.querySelector(".ccs-karta-region")||v},od=p=>{p.hasAttribute("tabindex")||p.setAttribute("tabindex","-1"),p.focus({preventScroll:!0})};function Yc(p){Nt.on=!1,Nt.fronta=0,qs(Kp(p,parseFloat(getComputedStyle(p).scrollMarginTop)||0)),Nt.st=null,Nt.yk=-1,od(p)}function Kc(p,v=!1){let C=K.findIndex(pt=>pt.el.contains(p));if(C<0){Yc(p);return}let V=K[C],lt=Ot(),ct=ce(lt,Nt.on?Nt.p1:scrollY);if(Nt.fronta=0,V.typ==="cesta"){let pt=Math.max(0,V.c.karty.indexOf(p));C===Ze?Ln(V.c,pt):V.c.vstup=pt}C===ct?!Nt.on&&(scrollY<lt[C].lo-2||scrollY>lt[C].hi+2)&&ci(lt[C].lo,.5,!0):!v&&Math.abs(C-ct)===1&&po()&&(U||!_r)?(be.used=!0,ci(lt[C].lo,pe(lt,ct,C),!1)):(Nt.on=!1,qs(lt[C].lo),Nt.st=lt[C].lo,Nt.yk=-1),dn=!0,requestAnimationFrame(()=>requestAnimationFrame(()=>od(p.inert&&V.typ==="cesta"?V.el:p)))}if(i.addEventListener("click",p=>{if(b||p.defaultPrevented||p.button!==0||p.metaKey||p.ctrlKey||p.shiftKey||p.altKey)return;let v=p.target.closest('a[href^="#ccs-"]');if(!v||!i.contains(v))return;let C=rd(decodeURIComponent(v.getAttribute("href").slice(1)));if(!C)return;p.preventDefault(),mn?Kc(C):Yc(C);let V=v.closest(".ccs-menu-reg");V&&V.classList.add("ccs-menu-zavri")}),l)for(let p of l.querySelectorAll(".ccs-menu-reg"))p.addEventListener("mouseleave",()=>p.classList.remove("ccs-menu-zavri")),p.addEventListener("focusout",v=>{p.contains(v.relatedTarget)||p.classList.remove("ccs-menu-zavri")});let Nt={on:!1,p0:0,p1:0,t0:0,D:1,dobeh:!1,set:0,end:0,st:null,ts:0,yk:-1,est:0,dir:0,fronta:0},be={t:-1e9,dir:0,r:[],peak:0,pad:!1,t0:0,used:!0,pix:!1},ps={od:-1e9,do:-1e9},Kp=(p,v)=>Math.round(scrollY+p.getBoundingClientRect().top-v),Zo=()=>Math.max(12,.03*innerHeight);function ad(p,v){let C=Math.abs(p),V=Math.sign(p),lt=v-be.t,ct=C/Math.max(8,Math.min(lt,100)),pt=be.r,fe=be.t<ps.do&&v>ps.od&&ps.od-be.t<250,Te=lt>200&&!fe||V!==be.dir;if(!Te&&be.pad&&v-be.t0>250&&C>=10){let gn=pt[pt.length-1]||0,Fe=pt[pt.length-2]||0,nn=pt[pt.length-3]||Fe;ct>gn&&gn>Fe&&ct>=1.8*Math.min(gn,Fe,nn)&&(Te=!0)}return Te&&(be.r=[],be.peak=0,be.pad=!1,be.t0=v,be.used=!1,be.pix=!1),be.t=v,be.dir=V,be.r.push(ct),be.r.length>6&&be.r.shift(),ct>be.peak?be.peak=ct:ct<.6*be.peak&&(be.pad=!0),Te}let _r=Zu&&!matchMedia("(any-pointer: fine)").matches,$o=p=>{_r=p,i.classList.contains("ccs-ruka")!==p&&i.classList.toggle("ccs-ruka",p)};$o(_r),addEventListener("touchstart",()=>{$o(!0),fo=!1},{passive:!0,capture:!0}),addEventListener("pointerdown",p=>$o(p.pointerType==="touch"),{passive:!0,capture:!0});for(let p of["wheel","keydown"])addEventListener(p,()=>$o(!1),{passive:!0,capture:!0});let po=()=>ms&&!b,qs=p=>{try{scrollTo({top:p,behavior:"instant"})}catch{scrollTo(0,p)}};function ci(p,v,C){let V=scrollY;if(p=Math.round(p),Nt.dir=Math.sign(p-V),Math.abs(p-V)<2){qs(p),Nt.on=!1,Nt.end=performance.now(),Nt.st=p;return}Object.assign(Nt,{on:!0,p0:V,p1:p,t0:performance.now(),D:v*1e3,dobeh:C,set:V}),dn=!0}function Zp(p){if(Math.abs(scrollY-Nt.set)>60&&!(_r&&fo)){Nt.on=!1,Nt.fronta=0,dn=!0;return}let v=he((p-Nt.t0)/Nt.D),C=Nt.dobeh?1-(1-v)**3:Bs(v);if(Nt.set=Math.round(Mn(Nt.p0,Nt.p1,C)),qs(Nt.set),dn=!0,v>=1){Nt.on=!1,Nt.end=p,Nt.st=Nt.p1;let V=Nt.fronta;Nt.fronta=0,V&&po()&&Jo(V,scrollY,Ot(),!0,0)}}function Zc(p,v,C){return v?(Nt.est=(be.r.length<=1?p:v>0?Math.max(Nt.est,p):Math.min(Nt.est,p))+v,(v>0?Nt.est<C:Nt.est>C)?(be.pix=!0,!1):(be.used=!0,ci(C,he(.2+.5*Math.abs(C-p)/innerHeight,.25,.6),!0),!0)):!1}function Jo(p,v,C,V,lt,ct=!1){if(!V)return!0;let pt=Zo(),fe=C.length,{i:Te,ve:gn}=Kt(C,v);if(gn){let Fe=C[Te];if(p>0?v>=Fe.B-pt:v<=Fe.A+pt){let nn=Te+p;return nn<0||nn>=fe?!1:ct&&be.pix?(be.used=!0,ci(p>0?Fe.B:Fe.A,.25,!0),!0):(be.used=!0,ci(C[nn].lo,pe(C,Te,nn),!1),!0)}return Zc(v,lt,p>0?Fe.B:Fe.A)}if(p>0){if(Te>=fe)return!1;if(Te===0)return Zc(v,lt,C[0].lo)}else{if(Te===0)return!1;if(Te>=fe)return Zc(v,lt,C[fe-1].hi)}return be.used=!0,ci(p>0?C[Te].lo:C[Te-1].hi,.6,!0),!0}let jo={t:-1e9,dir:0,r:[],peak:0,pad:!1,t0:0,used:!0,pix:!1},Qo=0;function $p(p,v){let C={...be};Object.assign(be,jo);try{return ad(p,v)}finally{Object.assign(jo,be),Object.assign(be,C)}}function Jp(p){let v=K[Ze];if(!mn||!v||v.typ!=="cesta")return!1;p.preventDefault();let C=p.deltaX*(p.deltaMode===1?33:p.deltaMode===2?innerWidth:1);return $p(C,p.timeStamp||performance.now())&&(Qo=0),Qo+=C,!jo.used&&!Nt.on&&Math.abs(Qo)>=24&&(jo.used=!0,Ln(v.c,v.c.i+Math.sign(Qo))),!0}i.addEventListener("wheel",p=>{if(!po()||p.ctrlKey)return;if(Math.abs(p.deltaX)>Math.abs(p.deltaY)){Jp(p);return}let v=p.deltaY*(p.deltaMode===1?33:p.deltaMode===2?innerHeight:1),C=Math.sign(v);if(!C)return;let V=performance.now();V-Ys>250&&V-ps.do>50&&(ps.od=Ys,ps.do=V);let lt=ad(v,p.timeStamp||V);if(Nt.ts=V,Nt.on){p.preventDefault(),lt&&(be.used=!0,C===Nt.dir&&(V-Nt.t0)/Nt.D>.5&&(Nt.fronta=C));return}if(!be.used&&qc(ed(p.target),C)){be.pix=!0;return}Jo(C,scrollY,Ot(),!be.used,v,!0)&&p.preventDefault()},{passive:!1}),document.addEventListener("keydown",p=>{if(!po()||p.defaultPrevented||p.altKey||p.ctrlKey||p.metaKey)return;let v=p.key,C=p.target instanceof Element?p.target:null;if(C&&C.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])'))return;let V=0,lt=0;if(v==="ArrowDown"||v==="PageDown"||v===" "&&!p.shiftKey)V=1;else if(v==="ArrowUp"||v==="PageUp"||v===" "&&p.shiftKey)V=-1;else if(v==="ArrowRight"||v==="ArrowLeft")lt=v==="ArrowRight"?1:-1;else return;if(v===" "&&C&&C.closest('button, summary, [role="button"]'))return;let ct=Ot(),pt=Nt.on?Nt.p1:scrollY,fe=Zo();if(pt<ct[0].lo-fe||pt>ct[ct.length-1].hi+fe)return;if(lt){let nn=K[Ze];mn&&nn&&nn.typ==="cesta"&&(p.preventDefault(),Ln(nn.c,nn.c.i+lt));return}if(Nt.on){p.preventDefault(),V===Nt.dir&&(performance.now()-Nt.t0)/Nt.D>.5&&(Nt.fronta=V);return}{let nn=Wp();if(qc(nn,V)){p.preventDefault(),nn.scrollBy({top:V*(v==="ArrowDown"||v==="ArrowUp"?100:nn.clientHeight*.75),behavior:"smooth"});return}}let{i:Te,ve:gn}=Kt(ct,pt),Fe=ct[Te];if(gn&&(V>0?pt<Fe.B-fe:pt>Fe.A+fe)){p.preventDefault();let nn=v==="ArrowDown"||v==="ArrowUp"?100:.85*(innerHeight-it);ci(V>0?Math.min(Fe.B,pt+nn):Math.max(Fe.A,pt-nn),.35,!0);return}Jo(V,pt,ct,!0,0)&&p.preventDefault()});function jp(p){if(p-Nt.ts<180)return;let v=Math.round(scrollY);if(v===Nt.yk)return;Nt.yk=v;let C=Ot(),V=Zo(),{i:lt,ve:ct}=Kt(C,v);if(_r&&fo&&Nt.st!==null){let nn=C[ce(C,Nt.st)];if(v<nn.lo-V||v>nn.hi+V){ci(nn.lo,.5,!0);return}}if(ct||lt===0||lt>=C.length){Nt.st=v;return}let pt=C[lt-1],fe=C[lt],Te=Nt.st,gn=Te!==null&&Te<=pt.hi+V,Fe=Te!==null&&Te>=fe.lo-V;gn||Fe?ci(gn?fe.lo:pt.hi,pe(C,lt-1,lt),!1):ci(v-pt.hi<fe.lo-v?pt.hi:fe.lo,.5,!0)}let ta=0,$c=null,Jc=!1,jc=-1;function Qp(){Ne.step(ta),!Jc&&Ne.ready&&(Jc=!0,i.classList.add("ccs-krystaly"));let p=ta<.9;p!==$c&&($c=p,i.classList.toggle("ccs-v-uvodu",p));let v=+(1-ne(.04,.3,ta)).toFixed(3);if(v!==jc){jc=v;for(let C of c)C.style.opacity=v,C.style.visibility=v>0?"":"hidden"}}let Qc=()=>!Nt.on&&!Q.on&&!Q.busy&&!!St&&St.stoji,cd=!1;function tm(p){let v=t;if(v.pust(!0),v.dir<=0||Nt.on)return;let C=Ot(),V=ce(C,scrollY);!K[V]||K[V].typ!=="uvod"||!C[V+1]||(Object.assign(be,{t:v.t||p,t0:v.t0||p,dir:1,r:[],peak:0,pad:!1,used:!0,pix:!1}),ci(C[V+1].lo,pe(C,V,V+1),!1))}let ms=!1,ea=0,Ys=performance.now();function ld(p){if(!ms)return;ea=requestAnimationFrame(ld),p-Ys>250&&(ps.od=Ys,ps.do=p),Qt=p-Ys;let v=Math.min(.05,Qt/1e3);Ys=p,Q.on&&!Q.ceka&&!Q.busy&&(Q.el+=Ft()),Nt.on?Zp(p):(U||!_r)&&jp(p),Bi(p),t&&!t.hotovo&&tm(p);{let lt=Qc();lt!==cd&&(cd=lt,i.classList.toggle("ccs-mapa-stoji",lt))}if(dn){dn=!1;{let lt=Ot(),ct=ce(lt,Nt.on?Nt.p1:scrollY);ct!==Ze&&Ju(ct);let pt=wt(K[ct]);Le=pt.reg,Le===St.idx&&(hn=pt.SQ,Ae=pt.KD),Yp(pt.SQ),Ne&&!U&&K[0].typ==="uvod"&&lt.length>1&&(ta=he((scrollY-lt[0].lo)/Math.max(1,lt[1].lo-lt[0].lo)))}St&&St.flyU<.2&&(y=!0)}if(Ne&&!U&&Qp(),Q.busy)return;Q.on?Le===St.idx&&co(p):Le!==St.idx&&!(u[Le].chyba>p)&&Wo(p);let C=0;St.frame(p,v);let V=0;Ae&&!Q.on&&St.klid&&p-Nt.ts>600&&Xc(),Q.snap===1&&(Q.snap=2,Xo(),setTimeout(qo,0))}let mo=(()=>{let p=location.hash&&decodeURIComponent(location.hash.slice(1)),v=p&&p.startsWith("ccs-")?rd(p):null;if(v){let V=v.getBoundingClientRect();if(V.bottom>it&&V.top<innerHeight)return{el:v,odkaz:!0}}if(scrollY<4)return null;let C=[...i.querySelectorAll(".ccs-uvod, .ccs-prehled, .ccs-karta")].find(V=>V.getBoundingClientRect().bottom>it+1);return C?{el:C,y:C.getBoundingClientRect().top}:null})(),tl=ke("div",{class:"ccs-svet-obsah"});(o||r).before(Yt);let el=(p,v)=>{let C=ke("div",{class:"ccs-patro ccs-patro-"+v});return p.before(C),C.append(p),C},hd=el(r,"prehled");o&&K.push({el:o,akt:o,typ:"uvod"}),K.push({el:hd,akt:r,typ:"prehled"});for(let p of u){K.push({el:el(p.karta,"region"),akt:p.karta,typ:"region",R:p});let v=0;for(let C of p.CESTY){let V=C.sec.querySelector(".ccs-balicek-ovl");Object.assign(C,{R:p,base:v,karty:[C.karta,...C.mista],i:0,vstup:null,ovl:V,sipL:V&&V.querySelector(".ccs-sip-l"),sipR:V&&V.querySelector(".ccs-sip-r")}),v+=C.karty.length,rt.push(C);for(let lt of C.karty)Y.set(lt,C);ln&&C.sec.append(ln.cloneNode(!0)),K.push({el:C.sec,akt:C.sec,typ:"cesta",R:p,c:C})}p.BANDN=v,p.kamdal&&K.push({el:el(p.kamdal,"kamdal"),akt:p.kamdal,typ:"kamdal",R:p})}{let p=i.querySelector(".ccs-zaver");p&&K.push({el:p,akt:p,typ:"zaver"})}tl.append(...o?[o]:[],hd,s,...g),l&&Yt.append(l),Yt.append(ot,tl),U&&o&&Yt.before(o),Ne&&i.classList.add("ccs-v-uvodu"),i.classList.add("ccs-mapa-on");function em(p){if(U=p,Nt.on=!1,Nt.fronta=0,o&&(p?Yt.before(o):tl.prepend(o)),p){i.classList.remove("ccs-krystaly","ccs-v-uvodu"),$c=null,Jc=!1,jc=-1;for(let v of c)v.style.opacity=v.style.visibility="";Ne&&Ne.step(1)}else!Ne&&a&&(Ne=Ku(i,a,ye));for(let v of uo)v.scrollTop&&(v.scrollTop=0),v.classList.remove("ccs-vic","ccs-cist-tma");Xs=fs=null,Ko=Ze,Ws(-1),$t(!0),ks=!1}function na(){$u()!==U&&em(!U),F=Math.max(1,ot.clientWidth),jt=Math.max(1,ot.clientHeight),it=parseFloat(getComputedStyle(ot).top)||0,Gt=U?8:R(F),Yt.style.setProperty("--ccs-ol",Gt+"px");let p=!U||Ze>=0&&(()=>{let v=Ot()[Ze];return!!v&&scrollY>=v.lo-2&&scrollY<=v.hi+2})();if(h.style.setProperty("--ccs-vh",innerHeight+"px"),o){let v=o.getBoundingClientRect().top+scrollY,C=v<innerHeight*.4?innerHeight-Math.max(v,it):innerHeight-it;h.style.setProperty("--ccs-uvod-h",Math.round(Math.max(U?400:480,C))+"px")}if(U)Se=null,oe=8;else if(l){let v=l.getBoundingClientRect(),C=ot.getBoundingClientRect(),V=(parseFloat(getComputedStyle(l).top)||it)-it;Se=[v.left-C.left,V,v.right-C.left,V+v.height],oe=Math.round(Se[3]+10)}if(q=U?jt:0,Yt.style.setProperty("--ccs-sl",Qe(F)+"px"),Yt.style.setProperty("--ccs-top",oe+"px"),Yt.style.setProperty("--ccs-volno",Oe()+"px"),W.setSize(F,jt,!1),Ne&&!U&&Ne.layout(F,jt),St&&St.measure(),In(),p&&ms&&!Nt.on&&Ze>=0){let v=Ot()[Ze];v&&(scrollY<v.lo-2||scrollY>v.hi+2)&&(qs(v.lo),Nt.st=v.lo)}if(Ko>=0){let v=Ot(),C=ms&&v[Ko];Ko=-1,C&&scrollY>=v[0].lo-2&&scrollY<=v[v.length-1].hi+2&&(qs(C.lo),Nt.st=C.lo)}dn=!0,y=!0}let ud=new ResizeObserver(na);if(ud.observe(ot),l&&ud.observe(l),$t(!0),na(),mo)if(mo.odkaz)Kc(mo.el,!0);else{scrollBy(0,mo.el.getBoundingClientRect().top-mo.y);let p=Ot(),v=ce(p,scrollY);t&&K[v]&&K[v].typ==="uvod"&&scrollY>p[v].lo+4?t.dir=1:qs(p[v].lo)}{{let v=Ot(),C=ce(v,scrollY);Ju(C);let V=wt(K[C]);Le=V.reg,hn=V.SQ,Ae=V.KD,gi=!1}let p=Le;try{let v=p===Wt?bt:await E(u[p]);St=zs(u[p],v),St.zahrat(),St.start(null)}catch(v){throw Ws(-1),$t(!1),i.classList.remove("ccs-v-kamdal","ccs-krystaly","ccs-v-uvodu"),v}L(p),j(p)}let dd=()=>{dn=!0,Nt.ts=performance.now()};addEventListener("scroll",dd,{passive:!0}),addEventListener("resize",()=>{dd(),$u()!==U?na():requestAnimationFrame(na)},{passive:!0}),document.fonts&&document.fonts.ready.then(()=>{y=!0,In()});let fd=!1,pd=()=>{let p=fd&&!document.hidden&&!b;p!==ms&&(ms=p,p?(Ys=performance.now(),y=!0,dn=!0,ea=requestAnimationFrame(ld)):cancelAnimationFrame(ea))};new IntersectionObserver(p=>{fd=p[p.length-1].isIntersecting,pd()},{rootMargin:"100px 0px"}).observe(Yt),document.addEventListener("visibilitychange",pd)}var vM="vzhuru-do-rakouska";var yM='a[href], button, summary, [role="button"], input, select, textarea, [data-ccs-misto]';function zp(i){let t=i.dataset.embedId||vM,e=[...i.querySelectorAll(".ccs-prehled, .ccs-karta-region, .ccs-cesta, .ccs-kamdal")],n=e.length,s={},r=new Set,o=0,a=0,c=-1,l=0,h=!1,d=!1,f=()=>performance.now(),x=L=>Math.max(0,Math.round((f()-L)/100)/10),_=L=>{try{let tt=window.dataLayer;tt&&typeof tt.push=="function"&&tt.push({...L,embed_id:t})}catch{}},S=()=>{s.v||(s.v=1,o=f(),_({event:"cc_embed_view"}))},g=()=>{if(s.i)return;s.i=1,a=f();let L={event:"cc_embed_interact"};s.v&&(L.seconds_to_interact=x(o)),_(L)},u=()=>{if(s.c)return;s.c=1;let L={event:"cc_embed_complete"};s.i?L.seconds=x(a):s.v&&(L.seconds=x(o)),_(L)},I=()=>parseFloat(getComputedStyle(i).getPropertyValue("--cc-header-h"))||0;function P(L){let tt=i.querySelector(".ccs-aktivni:is(.ccs-uvod, .ccs-prehled, .ccs-karta-region, .ccs-cesta, .ccs-kamdal, .ccs-zaver)");if(tt)return e.indexOf(tt);let j=L+(innerHeight-L)/2;for(let it=0;it<n;it++){let U=e[it].getBoundingClientRect();if(U.height>0&&U.top<=j&&U.bottom>j)return it}return-1}function T(){l=0;let L=P(I());if(L!==c){Z(L);return}L<0||r.has(L)||(r.add(L),_({event:"cc_embed_step",step:L+1,steps_total:n}),L===n-1&&(h=!0),h&&r.size>=3&&u())}function Z(L){c=L,clearTimeout(l),l=L>=0&&!r.has(L)?setTimeout(T,700):0}function N(){d=!1;let L=I(),tt=innerHeight-L;if(tt<=0)return;if(!s.v){let it=i.getBoundingClientRect();Math.min(it.bottom,innerHeight)-Math.max(it.top,L)>=.3*Math.min(tt,it.height)&&S()}let j=P(L);j!==c&&Z(j)}let O=()=>{d||(d=!0,requestAnimationFrame(N))};addEventListener("scroll",O,{passive:!0}),addEventListener("resize",O,{passive:!0}),document.readyState==="complete"?O():addEventListener("load",O,{once:!0}),O();let z=null,A=L=>{if(L.type==="pointerdown"&&(z=L.pointerType==="mouse"?null:[L.clientX,L.clientY]),s.i||!(L.target instanceof Element))return;let tt=L.target.closest(yM);!tt||!i.contains(tt)||L.type==="keydown"&&!(L.key==="Enter"||L.key===" "&&!tt.matches("a[href]"))||L.type==="pointerdown"&&(L.pointerType!=="mouse"||L.button)||L.type==="pointerup"&&L.pointerType!=="mouse"&&z&&Math.hypot(L.clientX-z[0],L.clientY-z[1])>10||g()};for(let L of["pointerdown","pointerup","click","keydown"])i.addEventListener(L,A,!0);i.addEventListener("ccs-akce",g);let E=L=>{if(L.type==="auxclick"&&L.button!==1)return;let tt=L.target instanceof Element&&L.target.closest("a[href]");if(!tt||!i.contains(tt))return;let j;try{j=new URL(tt.href,location.href)}catch{return}!/^https?:$/.test(j.protocol)||j.host===location.host||(g(),_({event:"cc_embed_link",link_url:j.href}))};i.addEventListener("click",E,!0),i.addEventListener("auxclick",E,!0)}var Vp=document.querySelector(".cc-special");Vp&&MM(Vp);function MM(i){i.classList.add("ccs-js"),TM(i),AM(i),wM(i),RM(i),CM(i);try{zp(i)}catch(e){console.error("Vzh\u016Fru do Rakouska: m\u011B\u0159en\xED se nespustilo",e)}let t=SM(i);bM(()=>{if(!EM()){t.pust(!1),i.classList.add("ccs-bez-mapy");return}kp(i,t).catch(e=>{t.pust(!1),console.error("Vzh\u016Fru do Rakouska: mapa se nespustila",e),i.classList.remove("ccs-mapa-on"),i.classList.add("ccs-bez-mapy")})})}function SM(i){let t=i.querySelector(".ccs-uvod"),e={dir:0,dy:0,t:0,t0:0,hotovo:!1,pust(){}};if(!t||matchMedia("(prefers-reduced-motion: reduce)").matches)return e.hotovo=!0,e;let n=()=>{let a=t.getBoundingClientRect();return a.top>-4&&a.top<innerHeight*.5},s=(a,c)=>{a.preventDefault(),e.dir=1,e.dy+=c;let l=a.timeStamp||performance.now();e.t0||(e.t0=l),e.t=l},r=a=>{e.hotovo||a.ctrlKey||a.deltaY<=0||Math.abs(a.deltaX)>Math.abs(a.deltaY)||!n()||s(a,a.deltaY*(a.deltaMode===1?33:a.deltaMode===2?innerHeight:1))},o=a=>{e.hotovo||a.defaultPrevented||a.altKey||a.ctrlKey||a.metaKey||a.target instanceof Element&&a.target.closest("input, textarea, select, button, summary, [contenteditable]")||(a.key==="ArrowDown"||a.key==="PageDown"||a.key===" "&&!a.shiftKey)&&n()&&s(a,innerHeight*.8)};return i.addEventListener("wheel",r,{passive:!1}),document.addEventListener("keydown",o),e.pust=a=>{e.hotovo||(e.hotovo=!0,i.removeEventListener("wheel",r),document.removeEventListener("keydown",o),!a&&e.dy&&scrollBy(0,e.dy))},e}function bM(i){let t=()=>typeof requestIdleCallback=="function"?requestIdleCallback(i,{timeout:2e3}):setTimeout(i,200);document.readyState==="complete"?t():addEventListener("load",t,{once:!0})}function EM(){if(matchMedia("(prefers-reduced-motion: reduce)").matches||typeof createImageBitmap!="function")return!1;try{let i=document.createElement("canvas").getContext("webgl2");if(!i)return!1;let t=i.getExtension("WEBGL_lose_context");return t&&t.loseContext(),!0}catch{return!1}}function wM(i){let t=[...i.querySelectorAll(".ccs-cisla")];if(!t.length)return;let e=s=>{s.classList.remove("ccs-cisla-2");let r=[...s.querySelectorAll("li > span")].some(o=>o.offsetHeight>parseFloat(getComputedStyle(o).lineHeight)*1.5);s.classList.toggle("ccs-cisla-2",r)},n=()=>t.forEach(e);if(n(),document.fonts&&document.fonts.ready.then(n),"ResizeObserver"in window){let s=new WeakMap,r=new ResizeObserver(o=>{for(let a of o){let c=Math.round(a.contentRect.width);s.get(a.target)!==c&&(s.set(a.target,c),e(a.target))}});t.forEach(o=>r.observe(o))}else addEventListener("resize",n,{passive:!0})}function TM(i){for(let t of i.querySelectorAll("[data-ccs-sbalit]")){let e=t.querySelector(".ccs-box-t"),n=t.querySelector(".ccs-sbal-tx");if(!e||!n||!n.id)continue;let s=document.createElement("span");s.className="ccs-sbal-sip",s.setAttribute("aria-hidden","true"),s.innerHTML='<svg class="ccs-ik" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6"/></svg>',t.append(s),t.classList.add("ccs-sbal"),e.tabIndex=0,e.setAttribute("role","button"),e.setAttribute("aria-expanded","false"),e.setAttribute("aria-controls",n.id);let r=()=>{let o=!t.classList.contains("ccs-otevreno");n.style.maxHeight=n.offsetHeight+"px",t.classList.toggle("ccs-otevreno",o),e.setAttribute("aria-expanded",String(o)),n.offsetHeight,n.style.maxHeight=o?n.scrollHeight+"px":""};t.addEventListener("click",o=>{o.target.closest("a")||r()}),e.addEventListener("keydown",o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),o.stopPropagation(),r())})}}function AM(i){for(let t of i.querySelectorAll("a[data-ccs-video]"))t.setAttribute("aria-expanded","false"),t.addEventListener("click",e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;e.preventDefault();let n=t.nextElementSibling;if(n&&n.classList.contains("ccs-video")){n.remove(),t.setAttribute("aria-expanded","false");return}let s=document.createElement("div");s.className="ccs-video";let r=document.createElement("iframe");r.src=t.dataset.ccsVideo,r.title=t.textContent.trim(),r.loading="lazy",r.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",r.allowFullscreen=!0,r.referrerPolicy="strict-origin-when-cross-origin",s.append(r),t.after(s),t.setAttribute("aria-expanded","true");let o=t.closest(".ccs-karta");if(o&&o.scrollHeight>o.clientHeight+1){let a=o.getBoundingClientRect(),c=s.getBoundingClientRect(),l=c.bottom-a.bottom+60;l>0&&o.scrollBy({top:Math.min(l,c.top-a.top-8),behavior:"smooth"})}})}function RM(i){if(!("MutationObserver"in window)||!("IntersectionObserver"in window))return;let t=matchMedia("(prefers-reduced-motion: reduce)"),e=new WeakMap,n=new WeakSet,s=c=>c.classList.contains("ccs-aktivni"),r=c=>{if(n.has(c)||c.classList.contains("ccs-dl-hop")||!s(c)||!e.get(c)||t.matches)return;let l=c.querySelector(".ccs-dve"),h=performance.now(),d=null,f=0,x=h;n.add(c);let _=S=>{if(!s(c)||!e.get(c)){n.delete(c);return}let g=l.getBoundingClientRect().top;d!==null&&Math.abs(g-d)<.5?f++:(f=0,x=S),d=g;let u=!i.classList.contains("ccs-mapa-on")||i.classList.contains("ccs-mapa-stoji");if((f<2||S-x<120||!u)&&S-h<8e3){requestAnimationFrame(_);return}n.delete(c),c.classList.add("ccs-dl-hop")};requestAnimationFrame(_)},o=new IntersectionObserver(c=>{for(let l of c){let h=l.target.closest(".ccs-karta-region");e.set(h,l.intersectionRatio>=.95),r(h)}},{threshold:[0,.95]}),a=new MutationObserver(c=>{for(let l of c){let h=l.target;s(h)?r(h):h.classList.contains("ccs-dl-hop")&&h.classList.remove("ccs-dl-hop")}});for(let c of i.querySelectorAll("article.ccs-karta-region")){let l=c.querySelector(".ccs-dve");!l||!l.querySelector("a.ccs-dlazdice")||(o.observe(l),a.observe(c,{attributes:!0,attributeFilter:["class"]}))}}function CM(i){let t=i.querySelector(".ccs-uvod-foto"),e=i.querySelector(".ccs-uvod-box"),n=i.querySelector(".ccs-uvod");if(!t||!e||!n||!t.querySelector(".ccs-kredit")||!("ResizeObserver"in window))return;let s=matchMedia("(max-width: 719px)"),r=()=>{if(!s.matches){t.style.removeProperty("--ccs-kr-b");return}let a=t.getBoundingClientRect(),c=e.getBoundingClientRect();a.height&&t.style.setProperty("--ccs-kr-b",Math.round(Math.max(10,Math.min(a.height-32,a.bottom-c.top+10)))+"px")},o=new ResizeObserver(r);o.observe(n),o.observe(e),s.addEventListener&&s.addEventListener("change",r),r()}
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
