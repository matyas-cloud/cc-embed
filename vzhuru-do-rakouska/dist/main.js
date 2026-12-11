var jm=0,qd=1,Qm=2;var Ic=1,tg=2,ns=3,Ds=0,Hn=1,Li=2,Is=0,Kr=1,Yd=2,Kd=3,Zd=4,eg=5,nr=100,ng=101,ig=102,sg=103,rg=104,og=200,ag=201,cg=202,lg=203,oh=204,ah=205,hg=206,ug=207,dg=208,fg=209,pg=210,mg=211,gg=212,xg=213,_g=214,ch=0,lh=1,hh=2,jr=3,uh=4,dh=5,fh=6,ph=7,ip=0,vg=1,yg=2,Ls=0,Mg=1,Sg=2,bg=3,bu=4,Eg=5,wg=6,Tg=7;var sp=300,Qr=301,to=302,mh=303,gh=304,Lc=306,xh=1e3,sr=1001,_h=1002,gi=1003,Ag=1004;var xa=1005;var Si=1006,Pl=1007;var ss=1008;var cs=1009,rp=1010,op=1011,Uo=1012,Eu=1013,rr=1014,zi=1015,ko=1016,wu=1017,Tu=1018,eo=1020,ap=35902,cp=1021,lp=1022,mi=1023,hp=1024,up=1025,Zr=1026,no=1027,Au=1028,Ru=1029,dp=1030,Cu=1031;var Pu=1033,qa=33776,Ya=33777,Ka=33778,Za=33779,vh=35840,yh=35841,Mh=35842,Sh=35843,bh=36196,Eh=37492,wh=37496,Th=37808,Ah=37809,Rh=37810,Ch=37811,Ph=37812,Ih=37813,Lh=37814,Dh=37815,Uh=37816,Nh=37817,Oh=37818,Fh=37819,Bh=37820,kh=37821,$a=36492,zh=36494,Vh=36495,fp=36283,Hh=36284,Gh=36285,Wh=36286;var Ja=2300,Xh=2301,Il=2302,$d=2400,Jd=2401,jd=2402;var Rg=3200,Cg=3201;var pp=0,Pg=1,Di="",zn="srgb",ro="srgb-linear",Dc="linear",nn="srgb";var Rr=7680;var Qd=519,Ig=512,Lg=513,Dg=514,mp=515,Ug=516,Ng=517,Og=518,Fg=519,qh=35044;var tf="300 es",rs=2e3,ja=2001,Us=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ef=1234567,Io=Math.PI/180,No=180/Math.PI;function os(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]+"-"+Bn[t&255]+Bn[t>>8&255]+"-"+Bn[t>>16&15|64]+Bn[t>>24&255]+"-"+Bn[e&63|128]+Bn[e>>8&255]+"-"+Bn[e>>16&255]+Bn[e>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function Vn(i,t,e){return Math.max(t,Math.min(e,i))}function Iu(i,t){return(i%t+t)%t}function Bg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function kg(i,t,e){return i!==t?(e-i)/(t-i):0}function Lo(i,t,e){return(1-e)*i+e*t}function zg(i,t,e,n){return Lo(i,t,1-Math.exp(-e*n))}function Vg(i,t=1){return t-Math.abs(Iu(i,t*2)-t)}function Hg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Gg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Wg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Xg(i,t){return i+Math.random()*(t-i)}function qg(i){return i*(.5-Math.random())}function Yg(i){i!==void 0&&(ef=i);let t=ef+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kg(i){return i*Io}function Zg(i){return i*No}function $g(i){return(i&i-1)===0&&i!==0}function Jg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function jg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),x=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*d,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*d,a*l);break;case"ZXZ":i.set(c*d,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*_,c*x,a*l);break;case"YXY":i.set(c*x,a*h,c*_,a*l);break;case"ZYZ":i.set(c*_,c*x,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ui(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var gp={DEG2RAD:Io,RAD2DEG:No,generateUUID:os,clamp:Vn,euclideanModulo:Iu,mapLinear:Bg,inverseLerp:kg,lerp:Lo,damp:zg,pingpong:Vg,smoothstep:Hg,smootherstep:Gg,randInt:Wg,randFloat:Xg,randFloatSpread:qg,seededRandom:Yg,degToRad:Kg,radToDeg:Zg,isPowerOfTwo:$g,ceilPowerOfTwo:Jg,floorPowerOfTwo:jg,setQuaternionFromProperEuler:Qg,normalize:je,denormalize:Ui},Se=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Vn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},be=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],x=n[5],_=n[8],S=s[0],g=s[3],u=s[6],I=s[1],C=s[4],T=s[7],Y=s[2],O=s[5],F=s[8];return r[0]=o*S+a*I+c*Y,r[3]=o*g+a*C+c*O,r[6]=o*u+a*T+c*F,r[1]=l*S+h*I+d*Y,r[4]=l*g+h*C+d*O,r[7]=l*u+h*T+d*F,r[2]=f*S+x*I+_*Y,r[5]=f*g+x*C+_*O,r[8]=f*u+x*T+_*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,f=a*c-h*r,x=l*r-o*c,_=e*d+n*f+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=d*S,t[1]=(s*l-h*n)*S,t[2]=(a*n-s*o)*S,t[3]=f*S,t[4]=(h*e-s*c)*S,t[5]=(s*r-a*e)*S,t[6]=x*S,t[7]=(n*c-l*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ll.makeScale(t,e)),this}rotate(t){return this.premultiply(Ll.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ll=new be;function xp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function t0(){let i=Qa("canvas");return i.style.display="block",i}var nf={};function Co(i){i in nf||(nf[i]=!0,console.warn(i))}function e0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function n0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function i0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ke={enabled:!0,workingColorSpace:ro,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===nn&&(i.r=as(i.r),i.g=as(i.g),i.b=as(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===nn&&(i.r=$r(i.r),i.g=$r(i.g),i.b=$r(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Di?Dc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sf=[.64,.33,.3,.6,.15,.06],rf=[.2126,.7152,.0722],of=[.3127,.329],af=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cf=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ke.define({[ro]:{primaries:sf,whitePoint:of,transfer:Dc,toXYZ:af,fromXYZ:cf,luminanceCoefficients:rf,workingColorSpaceConfig:{unpackColorSpace:zn},outputColorSpaceConfig:{drawingBufferColorSpace:zn}},[zn]:{primaries:sf,whitePoint:of,transfer:nn,toXYZ:af,fromXYZ:cf,luminanceCoefficients:rf,outputColorSpaceConfig:{drawingBufferColorSpace:zn}}});var Cr,Yh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Cr===void 0&&(Cr=Qa("canvas")),Cr.width=t.width,Cr.height=t.height;let n=Cr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Cr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=as(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(as(e[n]/255)*255):e[n]=as(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},s0=0,tc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=os(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dl(s[o].image)):r.push(Dl(s[o]))}else r=Dl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var r0=0,Gn=class i extends Us{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=sr,s=sr,r=Si,o=ss,a=mi,c=cs,l=i.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=os(),this.name="",this.source=new tc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xh:t.x=t.x-Math.floor(t.x);break;case sr:t.x=t.x<0?0:1;break;case _h:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xh:t.y=t.y-Math.floor(t.y);break;case sr:t.y=t.y<0?0:1;break;case _h:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=sp;Gn.DEFAULT_ANISOTROPY=1;var ze=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],x=c[5],_=c[9],S=c[2],g=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-S)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+S)<.1&&Math.abs(_+g)<.1&&Math.abs(l+x+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(l+1)/2,T=(x+1)/2,Y=(u+1)/2,O=(h+f)/4,F=(d+S)/4,z=(_+g)/4;return C>T&&C>Y?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=O/n,r=F/n):T>Y?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=O/s,r=z/s):Y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(Y),n=F/r,s=z/r),this.set(n,s,r,e),this}let I=Math.sqrt((g-_)*(g-_)+(d-S)*(d-S)+(f-h)*(f-h));return Math.abs(I)<.001&&(I=1),this.x=(g-_)/I,this.y=(d-S)/I,this.z=(f-h)/I,this.w=Math.acos((l+x+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kh=class extends Us{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Gn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new tc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ls=class extends Kh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ec=class extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gi,this.minFilter=gi,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zh=class extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gi,this.minFilter=gi,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ns=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],x=r[o+1],_=r[o+2],S=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=x,t[e+2]=_,t[e+3]=S;return}if(d!==S||c!==f||l!==x||h!==_){let g=1-a,u=c*f+l*x+h*_+d*S,I=u>=0?1:-1,C=1-u*u;if(C>Number.EPSILON){let Y=Math.sqrt(C),O=Math.atan2(Y,u*I);g=Math.sin(g*O)/Y,a=Math.sin(a*O)/Y}let T=a*I;if(c=c*g+f*T,l=l*g+x*T,h=h*g+_*T,d=d*g+S*T,g===1-a){let Y=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=Y,l*=Y,h*=Y,d*=Y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],f=r[o+1],x=r[o+2],_=r[o+3];return t[e]=a*_+h*d+c*x-l*f,t[e+1]=c*_+h*f+l*d-a*x,t[e+2]=l*_+h*x+a*f-c*d,t[e+3]=h*_-a*d-c*f-l*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),f=c(n/2),x=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=f*h*d+l*x*_,this._y=l*x*d-f*h*_,this._z=l*h*_+f*x*d,this._w=l*h*d-f*x*_;break;case"YXZ":this._x=f*h*d+l*x*_,this._y=l*x*d-f*h*_,this._z=l*h*_-f*x*d,this._w=l*h*d+f*x*_;break;case"ZXY":this._x=f*h*d-l*x*_,this._y=l*x*d+f*h*_,this._z=l*h*_+f*x*d,this._w=l*h*d-f*x*_;break;case"ZYX":this._x=f*h*d-l*x*_,this._y=l*x*d+f*h*_,this._z=l*h*_-f*x*d,this._w=l*h*d+f*x*_;break;case"YZX":this._x=f*h*d+l*x*_,this._y=l*x*d+f*h*_,this._z=l*h*_-f*x*d,this._w=l*h*d-f*x*_;break;case"XZY":this._x=f*h*d-l*x*_,this._y=l*x*d-f*h*_,this._z=l*h*_+f*x*d,this._w=l*h*d+f*x*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let x=.5/Math.sqrt(f+1);this._w=.25/x,this._x=(h-c)*x,this._y=(r-l)*x,this._z=(o-s)*x}else if(n>a&&n>d){let x=2*Math.sqrt(1+n-a-d);this._w=(h-c)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+l)/x}else if(a>d){let x=2*Math.sqrt(1+a-n-d);this._w=(r-l)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(c+h)/x}else{let x=2*Math.sqrt(1+d-n-a);this._w=(o-s)/x,this._x=(r+l)/x,this._y=(c+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let x=1-e;return this._w=x*o+e*this._w,this._x=x*n+e*this._x,this._y=x*s+e*this._y,this._z=x*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ul.copy(this).projectOnVector(t),this.sub(Ul)}reflect(t){return this.sub(Ul.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Vn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ul=new H,lf=new Ns,ri=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ci):Ci.fromBufferAttribute(r,o),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_a.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(t.matrixWorld),this.union(_a)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yo),va.subVectors(this.max,yo),Pr.subVectors(t.a,yo),Ir.subVectors(t.b,yo),Lr.subVectors(t.c,yo),bs.subVectors(Ir,Pr),Es.subVectors(Lr,Ir),Zs.subVectors(Pr,Lr);let e=[0,-bs.z,bs.y,0,-Es.z,Es.y,0,-Zs.z,Zs.y,bs.z,0,-bs.x,Es.z,0,-Es.x,Zs.z,0,-Zs.x,-bs.y,bs.x,0,-Es.y,Es.x,0,-Zs.y,Zs.x,0];return!Nl(e,Pr,Ir,Lr,va)||(e=[1,0,0,0,1,0,0,0,1],!Nl(e,Pr,Ir,Lr,va))?!1:(ya.crossVectors(bs,Es),e=[ya.x,ya.y,ya.z],Nl(e,Pr,Ir,Lr,va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ji=[new H,new H,new H,new H,new H,new H,new H,new H],Ci=new H,_a=new ri,Pr=new H,Ir=new H,Lr=new H,bs=new H,Es=new H,Zs=new H,yo=new H,va=new H,ya=new H,$s=new H;function Nl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$s.fromArray(i,r);let a=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),c=t.dot($s),l=e.dot($s),h=n.dot($s);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var o0=new ri,Mo=new H,Ol=new H,bi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):o0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mo.subVectors(t,this.center);let e=Mo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Mo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ol.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mo.copy(t.center).add(Ol)),this.expandByPoint(Mo.copy(t.center).sub(Ol))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ji=new H,Fl=new H,Ma=new H,ws=new H,Bl=new H,Sa=new H,kl=new H,nc=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fl.copy(t).add(e).multiplyScalar(.5),Ma.copy(e).sub(t).normalize(),ws.copy(this.origin).sub(Fl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ma),a=ws.dot(this.direction),c=-ws.dot(Ma),l=ws.lengthSq(),h=Math.abs(1-o*o),d,f,x,_;if(h>0)if(d=o*c-a,f=o*a-c,_=r*h,d>=0)if(f>=-_)if(f<=_){let S=1/h;d*=S,f*=S,x=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),x=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),x=-d*d+f*(f+2*c)+l;else f<=-_?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),x=-d*d+f*(f+2*c)+l):f<=_?(d=0,f=Math.min(Math.max(-r,-c),r),x=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),x=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),x=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fl).addScaledVector(Ma,f),x}intersectSphere(t,e){ji.subVectors(t.center,this.origin);let n=ji.dot(this.direction),s=ji.dot(ji)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,n,s,r){Bl.subVectors(e,t),Sa.subVectors(n,t),kl.crossVectors(Bl,Sa);let o=this.direction.dot(kl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ws.subVectors(this.origin,t);let c=a*this.direction.dot(Sa.crossVectors(ws,Sa));if(c<0)return null;let l=a*this.direction.dot(Bl.cross(ws));if(l<0||c+l>o)return null;let h=-a*ws.dot(kl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class i{constructor(t,e,n,s,r,o,a,c,l,h,d,f,x,_,S,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,f,x,_,S,g)}set(t,e,n,s,r,o,a,c,l,h,d,f,x,_,S,g){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=x,u[7]=_,u[11]=S,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Dr.setFromMatrixColumn(t,0).length(),r=1/Dr.setFromMatrixColumn(t,1).length(),o=1/Dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,x=o*d,_=a*h,S=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=x+_*l,e[5]=f-S*l,e[9]=-a*c,e[2]=S-f*l,e[6]=_+x*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,x=c*d,_=l*h,S=l*d;e[0]=f+S*a,e[4]=_*a-x,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=x*a-_,e[6]=S+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,x=c*d,_=l*h,S=l*d;e[0]=f-S*a,e[4]=-o*d,e[8]=_+x*a,e[1]=x+_*a,e[5]=o*h,e[9]=S-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,x=o*d,_=a*h,S=a*d;e[0]=c*h,e[4]=_*l-x,e[8]=f*l+S,e[1]=c*d,e[5]=S*l+f,e[9]=x*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,x=o*l,_=a*c,S=a*l;e[0]=c*h,e[4]=S-f*d,e[8]=_*d+x,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=x*d+_,e[10]=f-S*d}else if(t.order==="XZY"){let f=o*c,x=o*l,_=a*c,S=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+S,e[5]=o*h,e[9]=x*d-_,e[2]=_*d-x,e[6]=a*h,e[10]=S*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(a0,t,c0)}lookAt(t,e,n){let s=this.elements;return fi.subVectors(t,e),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Ts.crossVectors(n,fi),Ts.lengthSq()===0&&(Math.abs(n.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Ts.crossVectors(n,fi)),Ts.normalize(),ba.crossVectors(fi,Ts),s[0]=Ts.x,s[4]=ba.x,s[8]=fi.x,s[1]=Ts.y,s[5]=ba.y,s[9]=fi.y,s[2]=Ts.z,s[6]=ba.z,s[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],x=n[13],_=n[2],S=n[6],g=n[10],u=n[14],I=n[3],C=n[7],T=n[11],Y=n[15],O=s[0],F=s[4],z=s[8],R=s[12],E=s[1],L=s[5],J=s[9],Z=s[13],et=s[2],U=s[6],q=s[10],nt=s[14],K=s[3],Mt=s[7],xt=s[11],Ft=s[15];return r[0]=o*O+a*E+c*et+l*K,r[4]=o*F+a*L+c*U+l*Mt,r[8]=o*z+a*J+c*q+l*xt,r[12]=o*R+a*Z+c*nt+l*Ft,r[1]=h*O+d*E+f*et+x*K,r[5]=h*F+d*L+f*U+x*Mt,r[9]=h*z+d*J+f*q+x*xt,r[13]=h*R+d*Z+f*nt+x*Ft,r[2]=_*O+S*E+g*et+u*K,r[6]=_*F+S*L+g*U+u*Mt,r[10]=_*z+S*J+g*q+u*xt,r[14]=_*R+S*Z+g*nt+u*Ft,r[3]=I*O+C*E+T*et+Y*K,r[7]=I*F+C*L+T*U+Y*Mt,r[11]=I*z+C*J+T*q+Y*xt,r[15]=I*R+C*Z+T*nt+Y*Ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],x=t[14],_=t[3],S=t[7],g=t[11],u=t[15];return _*(+r*c*d-s*l*d-r*a*f+n*l*f+s*a*x-n*c*x)+S*(+e*c*x-e*l*f+r*o*f-s*o*x+s*l*h-r*c*h)+g*(+e*l*d-e*a*x-r*o*d+n*o*x+r*a*h-n*l*h)+u*(-s*a*h-e*c*d+e*a*f+s*o*d-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],x=t[11],_=t[12],S=t[13],g=t[14],u=t[15],I=d*g*l-S*f*l+S*c*x-a*g*x-d*c*u+a*f*u,C=_*f*l-h*g*l-_*c*x+o*g*x+h*c*u-o*f*u,T=h*S*l-_*d*l+_*a*x-o*S*x-h*a*u+o*d*u,Y=_*d*c-h*S*c-_*a*f+o*S*f+h*a*g-o*d*g,O=e*I+n*C+s*T+r*Y;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/O;return t[0]=I*F,t[1]=(S*f*r-d*g*r-S*s*x+n*g*x+d*s*u-n*f*u)*F,t[2]=(a*g*r-S*c*r+S*s*l-n*g*l-a*s*u+n*c*u)*F,t[3]=(d*c*r-a*f*r-d*s*l+n*f*l+a*s*x-n*c*x)*F,t[4]=C*F,t[5]=(h*g*r-_*f*r+_*s*x-e*g*x-h*s*u+e*f*u)*F,t[6]=(_*c*r-o*g*r-_*s*l+e*g*l+o*s*u-e*c*u)*F,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*x+e*c*x)*F,t[8]=T*F,t[9]=(_*d*r-h*S*r-_*n*x+e*S*x+h*n*u-e*d*u)*F,t[10]=(o*S*r-_*a*r+_*n*l-e*S*l-o*n*u+e*a*u)*F,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*x-e*a*x)*F,t[12]=Y*F,t[13]=(h*S*s-_*d*s+_*n*f-e*S*f-h*n*g+e*d*g)*F,t[14]=(_*a*s-o*S*s-_*n*c+e*S*c+o*n*g-e*a*g)*F,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*f+e*a*f)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,f=r*l,x=r*h,_=r*d,S=o*h,g=o*d,u=a*d,I=c*l,C=c*h,T=c*d,Y=n.x,O=n.y,F=n.z;return s[0]=(1-(S+u))*Y,s[1]=(x+T)*Y,s[2]=(_-C)*Y,s[3]=0,s[4]=(x-T)*O,s[5]=(1-(f+u))*O,s[6]=(g+I)*O,s[7]=0,s[8]=(_+C)*F,s[9]=(g-I)*F,s[10]=(1-(f+S))*F,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Dr.set(s[0],s[1],s[2]).length(),o=Dr.set(s[4],s[5],s[6]).length(),a=Dr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pi.copy(this);let l=1/r,h=1/o,d=1/a;return Pi.elements[0]*=l,Pi.elements[1]*=l,Pi.elements[2]*=l,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=d,Pi.elements[9]*=d,Pi.elements[10]*=d,e.setFromRotationMatrix(Pi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=rs){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),x,_;if(a===rs)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ja)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=rs){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(o-r),f=(e+t)*l,x=(n+s)*h,_,S;if(a===rs)_=(o+r)*d,S=-2*d;else if(a===ja)_=r*d,S=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-x,c[2]=0,c[6]=0,c[10]=S,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Dr=new H,Pi=new Ye,a0=new H(0,0,0),c0=new H(1,1,1),Ts=new H,ba=new H,fi=new H,hf=new Ye,uf=new Ns,Vi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(Vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Vn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,x),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,x),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Vn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,x),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Vn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,x));break;case"XZY":this._z=Math.asin(-Vn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uf.setFromEuler(this),this.setFromQuaternion(uf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var ic=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},l0=0,df=new H,Ur=new Ns,Qi=new Ye,Ea=new H,So=new H,h0=new H,u0=new Ns,ff=new H(1,0,0),pf=new H(0,1,0),mf=new H(0,0,1),gf={type:"added"},d0={type:"removed"},Nr={type:"childadded",child:null},zl={type:"childremoved",child:null},Ln=class i extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Vi,n=new Ns,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new be}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.premultiply(Ur),this}rotateX(t){return this.rotateOnAxis(ff,t)}rotateY(t){return this.rotateOnAxis(pf,t)}rotateZ(t){return this.rotateOnAxis(mf,t)}translateOnAxis(t,e){return df.copy(t).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ff,t)}translateY(t){return this.translateOnAxis(pf,t)}translateZ(t){return this.translateOnAxis(mf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ea.copy(t):Ea.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(So,Ea,this.up):Qi.lookAt(Ea,So,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Ur.setFromRotationMatrix(Qi),this.quaternion.premultiply(Ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gf),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(d0),zl.child=t,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gf),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,t,h0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,u0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),x=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),x.length>0&&(n.animations=x),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ln.DEFAULT_UP=new H(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=new H,ts=new H,Vl=new H,es=new H,Or=new H,Fr=new H,xf=new H,Hl=new H,Gl=new H,Wl=new H,Xl=new ze,ql=new ze,Yl=new ze,Cs=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ii.subVectors(t,e),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ii.subVectors(s,e),ts.subVectors(n,e),Vl.subVectors(t,e);let o=Ii.dot(Ii),a=Ii.dot(ts),c=Ii.dot(Vl),l=ts.dot(ts),h=ts.dot(Vl),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,x=(l*c-a*h)*f,_=(o*h-a*c)*f;return r.set(1-x-_,_,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,es)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,es.x),c.addScaledVector(o,es.y),c.addScaledVector(a,es.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Xl.setScalar(0),ql.setScalar(0),Yl.setScalar(0),Xl.fromBufferAttribute(t,e),ql.fromBufferAttribute(t,n),Yl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xl,r.x),o.addScaledVector(ql,r.y),o.addScaledVector(Yl,r.z),o}static isFrontFacing(t,e,n,s){return Ii.subVectors(n,e),ts.subVectors(t,e),Ii.cross(ts).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),Ii.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Or.subVectors(s,n),Fr.subVectors(r,n),Hl.subVectors(t,n);let c=Or.dot(Hl),l=Fr.dot(Hl);if(c<=0&&l<=0)return e.copy(n);Gl.subVectors(t,s);let h=Or.dot(Gl),d=Fr.dot(Gl);if(h>=0&&d<=h)return e.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Or,o);Wl.subVectors(t,r);let x=Or.dot(Wl),_=Fr.dot(Wl);if(_>=0&&x<=_)return e.copy(r);let S=x*l-c*_;if(S<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(Fr,a);let g=h*_-x*d;if(g<=0&&d-h>=0&&x-_>=0)return xf.subVectors(r,s),a=(d-h)/(d-h+(x-_)),e.copy(s).addScaledVector(xf,a);let u=1/(g+S+f);return o=S*u,a=f*u,e.copy(n).addScaledVector(Or,o).addScaledVector(Fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},wa={h:0,s:0,l:0};function Kl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var le=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=zn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ke.workingColorSpace){return this.r=t,this.g=e,this.b=n,ke.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ke.workingColorSpace){if(t=Iu(t,1),e=Vn(e,0,1),n=Vn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Kl(o,r,t+1/3),this.g=Kl(o,r,t),this.b=Kl(o,r,t-1/3)}return ke.toWorkingColorSpace(this,s),this}setStyle(t,e=zn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=zn){let n=_p[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=$r(t.r),this.g=$r(t.g),this.b=$r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=zn){return ke.fromWorkingColorSpace(kn.copy(this),t),Math.round(Vn(kn.r*255,0,255))*65536+Math.round(Vn(kn.g*255,0,255))*256+Math.round(Vn(kn.b*255,0,255))}getHexString(t=zn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ke.workingColorSpace){ke.fromWorkingColorSpace(kn.copy(this),e);let n=kn.r,s=kn.g,r=kn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ke.workingColorSpace){return ke.fromWorkingColorSpace(kn.copy(this),e),t.r=kn.r,t.g=kn.g,t.b=kn.b,t}getStyle(t=zn){ke.fromWorkingColorSpace(kn.copy(this),t);let e=kn.r,n=kn.g,s=kn.b;return t!==zn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(As),this.setHSL(As.h+t,As.s+e,As.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(As),t.getHSL(wa);let n=Lo(As.h,wa.h,e),s=Lo(As.s,wa.s,e),r=Lo(As.l,wa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new le;le.NAMES=_p;var f0=0,hs=class extends Us{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=os(),this.name="",this.blending=Kr,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=ah,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rr,this.stencilZFail=Rr,this.stencilZPass=Rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Kr&&(n.blending=this.blending),this.side!==Ds&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oh&&(n.blendSrc=this.blendSrc),this.blendDst!==ah&&(n.blendDst=this.blendDst),this.blendEquation!==nr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==jr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Os=class extends hs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=ip,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Sn=new H,Ta=new Se,wn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qh,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ta.fromBufferAttribute(this,e),Ta.applyMatrix3(t),this.setXY(e,Ta.x,Ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix3(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qh&&(t.usage=this.usage),t}};var sc=class extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rc=class extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var vn=class extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},p0=0,Mi=new Ye,Zl=new Ln,Br=new H,pi=new ri,bo=new ri,In=new H,Dn=class i extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xp(t)?rc:sc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new be().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,n){return Mi.makeTranslation(t,e,n),this.applyMatrix4(Mi),this}scale(t,e,n){return Mi.makeScale(t,e,n),this.applyMatrix4(Mi),this}lookAt(t){return Zl.lookAt(t),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vn(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(In.addVectors(pi.min,bo.min),pi.expandByPoint(In),In.addVectors(pi.max,bo.max),pi.expandByPoint(In)):(pi.expandByPoint(bo.min),pi.expandByPoint(bo.max))}pi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)In.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(In));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)In.fromBufferAttribute(a,l),c&&(Br.fromBufferAttribute(t,l),In.add(Br)),s=Math.max(s,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let z=0;z<n.count;z++)a[z]=new H,c[z]=new H;let l=new H,h=new H,d=new H,f=new Se,x=new Se,_=new Se,S=new H,g=new H;function u(z,R,E){l.fromBufferAttribute(n,z),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,E),f.fromBufferAttribute(r,z),x.fromBufferAttribute(r,R),_.fromBufferAttribute(r,E),h.sub(l),d.sub(l),x.sub(f),_.sub(f);let L=1/(x.x*_.y-_.x*x.y);isFinite(L)&&(S.copy(h).multiplyScalar(_.y).addScaledVector(d,-x.y).multiplyScalar(L),g.copy(d).multiplyScalar(x.x).addScaledVector(h,-_.x).multiplyScalar(L),a[z].add(S),a[R].add(S),a[E].add(S),c[z].add(g),c[R].add(g),c[E].add(g))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let z=0,R=I.length;z<R;++z){let E=I[z],L=E.start,J=E.count;for(let Z=L,et=L+J;Z<et;Z+=3)u(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let C=new H,T=new H,Y=new H,O=new H;function F(z){Y.fromBufferAttribute(s,z),O.copy(Y);let R=a[z];C.copy(R),C.sub(Y.multiplyScalar(Y.dot(R))).normalize(),T.crossVectors(O,R);let L=T.dot(c[z])<0?-1:1;o.setXYZW(z,C.x,C.y,C.z,L)}for(let z=0,R=I.length;z<R;++z){let E=I[z],L=E.start,J=E.count;for(let Z=L,et=L+J;Z<et;Z+=3)F(t.getX(Z+0)),F(t.getX(Z+1)),F(t.getX(Z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,x=n.count;f<x;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,d=new H;if(t)for(let f=0,x=t.count;f<x;f+=3){let _=t.getX(f+0),S=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,x=e.count;f<x;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)In.fromBufferAttribute(t,e),In.normalize(),t.setXYZ(e,In.x,In.y,In.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h),x=0,_=0;for(let S=0,g=c.length;S<g;S++){a.isInterleavedBufferAttribute?x=c[S]*a.data.stride+a.offset:x=c[S]*h;for(let u=0;u<h;u++)f[_++]=l[x++]}return new wn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let f=l[h],x=t(f,n);c.push(x)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let x=l[d];h.push(x.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,x=d.length;f<x;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_f=new Ye,Js=new nc,Aa=new bi,vf=new H,Ra=new H,Ca=new H,Pa=new H,$l=new H,Ia=new H,yf=new H,La=new H,pn=class extends Ln{constructor(t=new Dn,e=new Os){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ia.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&($l.fromBufferAttribute(d,t),o?Ia.addScaledVector($l,h):Ia.addScaledVector($l.sub(e),h))}e.add(Ia)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(r),Js.copy(t.ray).recast(t.near),!(Aa.containsPoint(Js.origin)===!1&&(Js.intersectSphere(Aa,vf)===null||Js.origin.distanceToSquared(vf)>(t.far-t.near)**2))&&(_f.copy(r).invert(),Js.copy(t.ray).applyMatrix4(_f),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,x=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,S=f.length;_<S;_++){let g=f[_],u=o[g.materialIndex],I=Math.max(g.start,x.start),C=Math.min(a.count,Math.min(g.start+g.count,x.start+x.count));for(let T=I,Y=C;T<Y;T+=3){let O=a.getX(T),F=a.getX(T+1),z=a.getX(T+2);s=Da(this,u,t,n,l,h,d,O,F,z),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,x.start),S=Math.min(a.count,x.start+x.count);for(let g=_,u=S;g<u;g+=3){let I=a.getX(g),C=a.getX(g+1),T=a.getX(g+2);s=Da(this,o,t,n,l,h,d,I,C,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,S=f.length;_<S;_++){let g=f[_],u=o[g.materialIndex],I=Math.max(g.start,x.start),C=Math.min(c.count,Math.min(g.start+g.count,x.start+x.count));for(let T=I,Y=C;T<Y;T+=3){let O=T,F=T+1,z=T+2;s=Da(this,u,t,n,l,h,d,O,F,z),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,x.start),S=Math.min(c.count,x.start+x.count);for(let g=_,u=S;g<u;g+=3){let I=g,C=g+1,T=g+2;s=Da(this,o,t,n,l,h,d,I,C,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function m0(i,t,e,n,s,r,o,a){let c;if(t.side===Hn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ds,a),c===null)return null;La.copy(a),La.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(La);return l<e.near||l>e.far?null:{distance:l,point:La.clone(),object:i}}function Da(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ra),i.getVertexPosition(c,Ca),i.getVertexPosition(l,Pa);let h=m0(i,t,e,n,Ra,Ca,Pa,yf);if(h){let d=new H;Cs.getBarycoord(yf,Ra,Ca,Pa,d),s&&(h.uv=Cs.getInterpolatedAttribute(s,a,c,l,d,new Se)),r&&(h.uv1=Cs.getInterpolatedAttribute(r,a,c,l,d,new Se)),o&&(h.normal=Cs.getInterpolatedAttribute(o,a,c,l,d,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new H,materialIndex:0};Cs.getNormal(Ra,Ca,Pa,f.normal),h.face=f,h.barycoord=d}return h}var Fs=class i extends Dn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],f=0,x=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new vn(l,3)),this.setAttribute("normal",new vn(h,3)),this.setAttribute("uv",new vn(d,2));function _(S,g,u,I,C,T,Y,O,F,z,R){let E=T/F,L=Y/z,J=T/2,Z=Y/2,et=O/2,U=F+1,q=z+1,nt=0,K=0,Mt=new H;for(let xt=0;xt<q;xt++){let Ft=xt*L-Z;for(let mt=0;mt<U;mt++){let ie=mt*E-J;Mt[S]=ie*I,Mt[g]=Ft*C,Mt[u]=et,l.push(Mt.x,Mt.y,Mt.z),Mt[S]=0,Mt[g]=0,Mt[u]=O>0?1:-1,h.push(Mt.x,Mt.y,Mt.z),d.push(mt/F),d.push(1-xt/z),nt+=1}}for(let xt=0;xt<z;xt++)for(let Ft=0;Ft<F;Ft++){let mt=f+Ft+U*xt,ie=f+Ft+U*(xt+1),at=f+(Ft+1)+U*(xt+1),gt=f+(Ft+1)+U*xt;c.push(mt,ie,gt),c.push(ie,at,gt),K+=6}a.addGroup(x,K,R),x+=K,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function io(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Kn(i){let t={};for(let e=0;e<i.length;e++){let n=io(i[e]);for(let s in n)t[s]=n[s]}return t}function g0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vp(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ke.workingColorSpace}var Uc={clone:io,merge:Kn},x0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends hs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x0,this.fragmentShader=_0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=io(t.uniforms),this.uniformsGroups=g0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},oc=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=rs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rs=new H,Mf=new Se,Sf=new Se,Zn=class extends oc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=No*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return No*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,e){return this.getViewBounds(t,Mf,Sf),e.subVectors(Sf,Mf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Io*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},kr=-90,zr=1,$h=class extends Ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zn(kr,zr,t,e);s.layers=this.layers,this.add(s);let r=new Zn(kr,zr,t,e);r.layers=this.layers,this.add(r);let o=new Zn(kr,zr,t,e);o.layers=this.layers,this.add(o);let a=new Zn(kr,zr,t,e);a.layers=this.layers,this.add(a);let c=new Zn(kr,zr,t,e);c.layers=this.layers,this.add(c);let l=new Zn(kr,zr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===rs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ja)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,x),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ac=class extends Gn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Qr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jh=class extends ls{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ac(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Si}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fs(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:io(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:Is});r.uniforms.tEquirect.value=e;let o=new pn(s,r),a=e.minFilter;return e.minFilter===ss&&(e.minFilter=Si),new $h(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Jl=new H,v0=new H,y0=new be,is=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Jl.subVectors(n,e).cross(v0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Jl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||y0.getNormalMatrix(t),s=this.coplanarPoint(Jl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},js=new bi,Ua=new H,Oo=class{constructor(t=new is,e=new is,n=new is,s=new is,r=new is,o=new is){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=rs){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],x=s[8],_=s[9],S=s[10],g=s[11],u=s[12],I=s[13],C=s[14],T=s[15];if(n[0].setComponents(c-r,f-l,g-x,T-u).normalize(),n[1].setComponents(c+r,f+l,g+x,T+u).normalize(),n[2].setComponents(c+o,f+h,g+_,T+I).normalize(),n[3].setComponents(c-o,f-h,g-_,T-I).normalize(),n[4].setComponents(c-a,f-d,g-S,T-C).normalize(),e===rs)n[5].setComponents(c+a,f+d,g+S,T+C).normalize();else if(e===ja)n[5].setComponents(a,d,S,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(t){return js.center.set(0,0,0),js.radius=.7071067811865476,js.applyMatrix4(t.matrixWorld),this.intersectsSphere(js)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ua.x=s.normal.x>0?t.max.x:t.min.x,Ua.y=s.normal.y>0?t.max.y:t.min.y,Ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function M0(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let x;if(l instanceof Float32Array)x=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)x=i.SHORT;else if(l instanceof Uint32Array)x=i.UNSIGNED_INT;else if(l instanceof Int32Array)x=i.INT;else if(l instanceof Int8Array)x=i.BYTE;else if(l instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:x,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((x,_)=>x.start-_.start);let f=0;for(let x=1;x<d.length;x++){let _=d[f],S=d[x];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++f,d[f]=S)}d.length=f+1;for(let x=0,_=d.length;x<_;x++){let S=d[x];i.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var cc=class i extends Dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,f=e/c,x=[],_=[],S=[],g=[];for(let u=0;u<h;u++){let I=u*f-o;for(let C=0;C<l;C++){let T=C*d-r;_.push(T,-I,0),S.push(0,0,1),g.push(C/a),g.push(1-u/c)}}for(let u=0;u<c;u++)for(let I=0;I<a;I++){let C=I+l*u,T=I+l*(u+1),Y=I+1+l*(u+1),O=I+1+l*u;x.push(C,T,O),x.push(T,Y,O)}this.setIndex(x),this.setAttribute("position",new vn(_,3)),this.setAttribute("normal",new vn(S,3)),this.setAttribute("uv",new vn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b0=`#ifdef USE_ALPHAHASH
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
#endif`,E0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R0=`#ifdef USE_AOMAP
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
#endif`,C0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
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
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N0=`#ifdef USE_IRIDESCENCE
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
#endif`,O0=`#ifdef USE_BUMPMAP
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,X0=`#define PI 3.141592653589793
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
} // validated`,q0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Y0=`vec3 transformedNormal = objectNormal;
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
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tx=`#ifdef USE_ENVMAP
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
#endif`,ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lx=`#ifdef USE_GRADIENTMAP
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
}`,hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fx=`uniform bool receiveShadow;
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
#endif`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vx=`PhysicalMaterial material;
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
#endif`,yx=`struct PhysicalMaterial {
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
}`,Mx=`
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
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ex=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ix=`#if defined( USE_POINTS_UV )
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
#endif`,Lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ox=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fx=`#ifdef USE_MORPHTARGETS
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
#endif`,Bx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wx=`#ifdef USE_NORMALMAP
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
#endif`,Xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$x=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o_=`float getShadowMask() {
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
}`,a_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c_=`#ifdef USE_SKINNING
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
#endif`,l_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h_=`#ifdef USE_SKINNING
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
#endif`,u_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m_=`#ifdef USE_TRANSMISSION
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
#endif`,g_=`#ifdef USE_TRANSMISSION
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
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S_=`uniform sampler2D t2D;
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A_=`#include <common>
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
}`,R_=`#if DEPTH_PACKING == 3200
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
}`,C_=`#define DISTANCE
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
}`,P_=`#define DISTANCE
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D_=`uniform float scale;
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
}`,U_=`uniform vec3 diffuse;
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
}`,N_=`#include <common>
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
}`,O_=`uniform vec3 diffuse;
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
}`,F_=`#define LAMBERT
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
}`,B_=`#define LAMBERT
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
}`,k_=`#define MATCAP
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
}`,z_=`#define MATCAP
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
}`,V_=`#define NORMAL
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
}`,H_=`#define NORMAL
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
}`,G_=`#define PHONG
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
}`,W_=`#define PHONG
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
}`,X_=`#define STANDARD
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
}`,q_=`#define STANDARD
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
}`,Y_=`#define TOON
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
}`,K_=`#define TOON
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
}`,Z_=`uniform float size;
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
}`,$_=`uniform vec3 diffuse;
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
}`,J_=`#include <common>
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
}`,j_=`uniform vec3 color;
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
}`,Q_=`uniform float rotation;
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
}`,tv=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:S0,alphahash_pars_fragment:b0,alphamap_fragment:E0,alphamap_pars_fragment:w0,alphatest_fragment:T0,alphatest_pars_fragment:A0,aomap_fragment:R0,aomap_pars_fragment:C0,batching_pars_vertex:P0,batching_vertex:I0,begin_vertex:L0,beginnormal_vertex:D0,bsdfs:U0,iridescence_fragment:N0,bumpmap_pars_fragment:O0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:B0,clipping_planes_pars_vertex:k0,clipping_planes_vertex:z0,color_fragment:V0,color_pars_fragment:H0,color_pars_vertex:G0,color_vertex:W0,common:X0,cube_uv_reflection_fragment:q0,defaultnormal_vertex:Y0,displacementmap_pars_vertex:K0,displacementmap_vertex:Z0,emissivemap_fragment:$0,emissivemap_pars_fragment:J0,colorspace_fragment:j0,colorspace_pars_fragment:Q0,envmap_fragment:tx,envmap_common_pars_fragment:ex,envmap_pars_fragment:nx,envmap_pars_vertex:ix,envmap_physical_pars_fragment:px,envmap_vertex:sx,fog_vertex:rx,fog_pars_vertex:ox,fog_fragment:ax,fog_pars_fragment:cx,gradientmap_pars_fragment:lx,lightmap_pars_fragment:hx,lights_lambert_fragment:ux,lights_lambert_pars_fragment:dx,lights_pars_begin:fx,lights_toon_fragment:mx,lights_toon_pars_fragment:gx,lights_phong_fragment:xx,lights_phong_pars_fragment:_x,lights_physical_fragment:vx,lights_physical_pars_fragment:yx,lights_fragment_begin:Mx,lights_fragment_maps:Sx,lights_fragment_end:bx,logdepthbuf_fragment:Ex,logdepthbuf_pars_fragment:wx,logdepthbuf_pars_vertex:Tx,logdepthbuf_vertex:Ax,map_fragment:Rx,map_pars_fragment:Cx,map_particle_fragment:Px,map_particle_pars_fragment:Ix,metalnessmap_fragment:Lx,metalnessmap_pars_fragment:Dx,morphinstance_vertex:Ux,morphcolor_vertex:Nx,morphnormal_vertex:Ox,morphtarget_pars_vertex:Fx,morphtarget_vertex:Bx,normal_fragment_begin:kx,normal_fragment_maps:zx,normal_pars_fragment:Vx,normal_pars_vertex:Hx,normal_vertex:Gx,normalmap_pars_fragment:Wx,clearcoat_normal_fragment_begin:Xx,clearcoat_normal_fragment_maps:qx,clearcoat_pars_fragment:Yx,iridescence_pars_fragment:Kx,opaque_fragment:Zx,packing:$x,premultiplied_alpha_fragment:Jx,project_vertex:jx,dithering_fragment:Qx,dithering_pars_fragment:t_,roughnessmap_fragment:e_,roughnessmap_pars_fragment:n_,shadowmap_pars_fragment:i_,shadowmap_pars_vertex:s_,shadowmap_vertex:r_,shadowmask_pars_fragment:o_,skinbase_vertex:a_,skinning_pars_vertex:c_,skinning_vertex:l_,skinnormal_vertex:h_,specularmap_fragment:u_,specularmap_pars_fragment:d_,tonemapping_fragment:f_,tonemapping_pars_fragment:p_,transmission_fragment:m_,transmission_pars_fragment:g_,uv_pars_fragment:x_,uv_pars_vertex:__,uv_vertex:v_,worldpos_vertex:y_,background_vert:M_,background_frag:S_,backgroundCube_vert:b_,backgroundCube_frag:E_,cube_vert:w_,cube_frag:T_,depth_vert:A_,depth_frag:R_,distanceRGBA_vert:C_,distanceRGBA_frag:P_,equirect_vert:I_,equirect_frag:L_,linedashed_vert:D_,linedashed_frag:U_,meshbasic_vert:N_,meshbasic_frag:O_,meshlambert_vert:F_,meshlambert_frag:B_,meshmatcap_vert:k_,meshmatcap_frag:z_,meshnormal_vert:V_,meshnormal_frag:H_,meshphong_vert:G_,meshphong_frag:W_,meshphysical_vert:X_,meshphysical_frag:q_,meshtoon_vert:Y_,meshtoon_frag:K_,points_vert:Z_,points_frag:$_,shadow_vert:J_,shadow_frag:j_,sprite_vert:Q_,sprite_frag:tv},Dt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},$n={basic:{uniforms:Kn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Kn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new le(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Kn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Kn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Kn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new le(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Kn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Kn([Dt.points,Dt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Kn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Kn([Dt.common,Dt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Kn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Kn([Dt.sprite,Dt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:Kn([Dt.common,Dt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:Kn([Dt.lights,Dt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};$n.physical={uniforms:Kn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var Na={r:0,b:0,g:0},Qs=new Vi,ev=new Ye;function nv(i,t,e,n,s,r,o){let a=new le(0),c=r===!0?0:1,l,h,d=null,f=0,x=null;function _(I){let C=I.isScene===!0?I.background:null;return C&&C.isTexture&&(C=(I.backgroundBlurriness>0?e:t).get(C)),C}function S(I){let C=!1,T=_(I);T===null?u(a,c):T&&T.isColor&&(u(T,1),C=!0);let Y=i.xr.getEnvironmentBlendMode();Y==="additive"?n.buffers.color.setClear(0,0,0,1,o):Y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(I,C){let T=_(C);T&&(T.isCubeTexture||T.mapping===Lc)?(h===void 0&&(h=new pn(new Fs(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:io($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(Y,O,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qs.copy(C.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ev.makeRotationFromEuler(Qs)),h.material.toneMapped=ke.getTransfer(T.colorSpace)!==nn,(d!==T||f!==T.version||x!==i.toneMapping)&&(h.material.needsUpdate=!0,d=T,f=T.version,x=i.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new pn(new cc(2,2),new oi({name:"BackgroundMaterial",uniforms:io($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=ke.getTransfer(T.colorSpace)!==nn,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||f!==T.version||x!==i.toneMapping)&&(l.material.needsUpdate=!0,d=T,f=T.version,x=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function u(I,C){I.getRGB(Na,vp(i)),n.buffers.color.setClear(Na.r,Na.g,Na.b,C,o)}return{getClearColor:function(){return a},setClearColor:function(I,C=1){a.set(I),c=C,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(I){c=I,u(a,c)},render:S,addToRenderList:g}}function iv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(E,L,J,Z,et){let U=!1,q=d(Z,J,L);r!==q&&(r=q,l(r.object)),U=x(E,Z,J,et),U&&_(E,Z,J,et),et!==null&&t.update(et,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,T(E,L,J,Z),et!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function d(E,L,J){let Z=J.wireframe===!0,et=n[E.id];et===void 0&&(et={},n[E.id]=et);let U=et[L.id];U===void 0&&(U={},et[L.id]=U);let q=U[Z];return q===void 0&&(q=f(c()),U[Z]=q),q}function f(E){let L=[],J=[],Z=[];for(let et=0;et<e;et++)L[et]=0,J[et]=0,Z[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:J,attributeDivisors:Z,object:E,attributes:{},index:null}}function x(E,L,J,Z){let et=r.attributes,U=L.attributes,q=0,nt=J.getAttributes();for(let K in nt)if(nt[K].location>=0){let xt=et[K],Ft=U[K];if(Ft===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(Ft=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(Ft=E.instanceColor)),xt===void 0||xt.attribute!==Ft||Ft&&xt.data!==Ft.data)return!0;q++}return r.attributesNum!==q||r.index!==Z}function _(E,L,J,Z){let et={},U=L.attributes,q=0,nt=J.getAttributes();for(let K in nt)if(nt[K].location>=0){let xt=U[K];xt===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(xt=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(xt=E.instanceColor));let Ft={};Ft.attribute=xt,xt&&xt.data&&(Ft.data=xt.data),et[K]=Ft,q++}r.attributes=et,r.attributesNum=q,r.index=Z}function S(){let E=r.newAttributes;for(let L=0,J=E.length;L<J;L++)E[L]=0}function g(E){u(E,0)}function u(E,L){let J=r.newAttributes,Z=r.enabledAttributes,et=r.attributeDivisors;J[E]=1,Z[E]===0&&(i.enableVertexAttribArray(E),Z[E]=1),et[E]!==L&&(i.vertexAttribDivisor(E,L),et[E]=L)}function I(){let E=r.newAttributes,L=r.enabledAttributes;for(let J=0,Z=L.length;J<Z;J++)L[J]!==E[J]&&(i.disableVertexAttribArray(J),L[J]=0)}function C(E,L,J,Z,et,U,q){q===!0?i.vertexAttribIPointer(E,L,J,et,U):i.vertexAttribPointer(E,L,J,Z,et,U)}function T(E,L,J,Z){S();let et=Z.attributes,U=J.getAttributes(),q=L.defaultAttributeValues;for(let nt in U){let K=U[nt];if(K.location>=0){let Mt=et[nt];if(Mt===void 0&&(nt==="instanceMatrix"&&E.instanceMatrix&&(Mt=E.instanceMatrix),nt==="instanceColor"&&E.instanceColor&&(Mt=E.instanceColor)),Mt!==void 0){let xt=Mt.normalized,Ft=Mt.itemSize,mt=t.get(Mt);if(mt===void 0)continue;let ie=mt.buffer,at=mt.type,gt=mt.bytesPerElement,Lt=at===i.INT||at===i.UNSIGNED_INT||Mt.gpuType===Eu;if(Mt.isInterleavedBufferAttribute){let Ct=Mt.data,jt=Ct.stride,te=Mt.offset;if(Ct.isInstancedInterleavedBuffer){for(let Ee=0;Ee<K.locationSize;Ee++)u(K.location+Ee,Ct.meshPerAttribute);E.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let Ee=0;Ee<K.locationSize;Ee++)g(K.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Ee=0;Ee<K.locationSize;Ee++)C(K.location+Ee,Ft/K.locationSize,at,xt,jt*gt,(te+Ft/K.locationSize*Ee)*gt,Lt)}else{if(Mt.isInstancedBufferAttribute){for(let Ct=0;Ct<K.locationSize;Ct++)u(K.location+Ct,Mt.meshPerAttribute);E.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Ct=0;Ct<K.locationSize;Ct++)g(K.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Ct=0;Ct<K.locationSize;Ct++)C(K.location+Ct,Ft/K.locationSize,at,xt,Ft*gt,Ft/K.locationSize*Ct*gt,Lt)}}else if(q!==void 0){let xt=q[nt];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(K.location,xt);break;case 3:i.vertexAttrib3fv(K.location,xt);break;case 4:i.vertexAttrib4fv(K.location,xt);break;default:i.vertexAttrib1fv(K.location,xt)}}}}I()}function Y(){z();for(let E in n){let L=n[E];for(let J in L){let Z=L[J];for(let et in Z)h(Z[et].object),delete Z[et];delete L[J]}delete n[E]}}function O(E){if(n[E.id]===void 0)return;let L=n[E.id];for(let J in L){let Z=L[J];for(let et in Z)h(Z[et].object),delete Z[et];delete L[J]}delete n[E.id]}function F(E){for(let L in n){let J=n[L];if(J[E.id]===void 0)continue;let Z=J[E.id];for(let et in Z)h(Z[et].object),delete Z[et];delete J[E.id]}}function z(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:R,dispose:Y,releaseStatesOfGeometry:O,releaseStatesOfProgram:F,initAttributes:S,enableAttribute:g,disableUnusedAttributes:I}}function sv(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let x=0;for(let _=0;_<d;_++)x+=h[_];e.update(x,n,1)}function c(l,h,d,f){if(d===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let _=0;_<l.length;_++)o(l[_],h[_],f[_]);else{x.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let _=0;for(let S=0;S<d;S++)_+=h[S]*f[S];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function rv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let F=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(F){return!(F!==mi&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(F){let z=F===ko&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(F!==cs&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==zi&&!z)}function c(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),Y=_>0,O=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:x,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:I,maxVaryings:C,maxFragmentUniforms:T,vertexTextures:Y,maxSamples:O}}function ov(i){let t=this,e=null,n=0,s=!1,r=!1,o=new is,a=new be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let x=d.length!==0||f||n!==0||s;return s=f,n=d.length,x},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,x){let _=d.clippingPlanes,S=d.clipIntersection,g=d.clipShadows,u=i.get(d);if(!s||_===null||_.length===0||r&&!g)r?h(null):l();else{let I=r?0:n,C=I*4,T=u.clippingState||null;c.value=T,T=h(_,f,C,x);for(let Y=0;Y!==C;++Y)T[Y]=e[Y];u.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=I}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,x,_){let S=d!==null?d.length:0,g=null;if(S!==0){if(g=c.value,_!==!0||g===null){let u=x+S*4,I=f.matrixWorldInverse;a.getNormalMatrix(I),(g===null||g.length<u)&&(g=new Float32Array(u));for(let C=0,T=x;C!==S;++C,T+=4)o.copy(d[C]).applyMatrix4(I,a),o.normal.toArray(g,T),g[T+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}function av(i){let t=new WeakMap;function e(o,a){return a===mh?o.mapping=Qr:a===gh&&(o.mapping=to),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===mh||a===gh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Jh(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var lc=class extends oc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yr=4,bf=[.125,.215,.35,.446,.526,.582],ir=20,jl=new lc,Ef=new le,Ql=null,th=0,eh=0,nh=!1,er=(1+Math.sqrt(5))/2,Vr=1/er,wf=[new H(-er,Vr,0),new H(er,Vr,0),new H(-Vr,0,er),new H(Vr,0,er),new H(0,er,-Vr),new H(0,er,Vr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],hc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ql=this._renderer.getRenderTarget(),th=this._renderer.getActiveCubeFace(),eh=this._renderer.getActiveMipmapLevel(),nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ql,th,eh),this._renderer.xr.enabled=nh,t.scissorTest=!1,Oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qr||t.mapping===to?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ql=this._renderer.getRenderTarget(),th=this._renderer.getActiveCubeFace(),eh=this._renderer.getActiveMipmapLevel(),nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:ko,format:mi,colorSpace:ro,depthBuffer:!1},s=Tf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cv(r)),this._blurMaterial=lv(r,t,e)}return s}_compileMaterial(t){let e=new pn(this._lodPlanes[0],t);this._renderer.compile(e,jl)}_sceneToCubeUV(t,e,n,s){let a=new Zn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Ef),h.toneMapping=Ls,h.autoClear=!1;let x=new Os({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),_=new pn(new Fs,x),S=!1,g=t.background;g?g.isColor&&(x.color.copy(g),t.background=null,S=!0):(x.color.copy(Ef),S=!0);for(let u=0;u<6;u++){let I=u%3;I===0?(a.up.set(0,c[u],0),a.lookAt(l[u],0,0)):I===1?(a.up.set(0,0,c[u]),a.lookAt(0,l[u],0)):(a.up.set(0,c[u],0),a.lookAt(0,0,l[u]));let C=this._cubeSize;Oa(s,I*C,u>2?C:0,C,C),h.setRenderTarget(s),S&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Qr||t.mapping===to;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Af());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new pn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Oa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,jl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wf[(s-r-1)%wf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new pn(this._lodPlanes[s],l),f=l.uniforms,x=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*x):2*Math.PI/(2*ir-1),S=r/_,g=isFinite(r)?1+Math.floor(h*S):ir;g>ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ir}`);let u=[],I=0;for(let F=0;F<ir;++F){let z=F/S,R=Math.exp(-z*z/2);u.push(R),F===0?I+=R:F<g&&(I+=2*R)}for(let F=0;F<u.length;F++)u[F]=u[F]/I;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:C}=this;f.dTheta.value=_,f.mipInt.value=C-n;let T=this._sizeLods[s],Y=3*T*(s>C-Yr?s-C+Yr:0),O=4*(this._cubeSize-T);Oa(e,Y,O,3*T,2*T),c.setRenderTarget(e),c.render(d,jl)}};function cv(i){let t=[],e=[],n=[],s=i,r=i-Yr+1+bf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Yr?c=bf[o-i+Yr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],x=6,_=6,S=3,g=2,u=1,I=new Float32Array(S*_*x),C=new Float32Array(g*_*x),T=new Float32Array(u*_*x);for(let O=0;O<x;O++){let F=O%3*2/3-1,z=O>2?0:-1,R=[F,z,0,F+2/3,z,0,F+2/3,z+1,0,F,z,0,F+2/3,z+1,0,F,z+1,0];I.set(R,S*_*O),C.set(f,g*_*O);let E=[O,O,O,O,O,O];T.set(E,u*_*O)}let Y=new Dn;Y.setAttribute("position",new wn(I,S)),Y.setAttribute("uv",new wn(C,g)),Y.setAttribute("faceIndex",new wn(T,u)),t.push(Y),s>Yr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Tf(i,t,e){let n=new ls(i,t,e);return n.texture.mapping=Lc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function lv(i,t,e){let n=new Float32Array(ir),s=new H(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:ir,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:Is,depthTest:!1,depthWrite:!1})}function Af(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:Is,depthTest:!1,depthWrite:!1})}function Rf(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Is,depthTest:!1,depthWrite:!1})}function Lu(){return`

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
	`}function hv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===mh||c===gh,h=c===Qr||c===to;if(l||h){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new hc(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let x=a.image;return l&&x&&x.height>0||h&&x&&s(x)?(e===null&&(e=new hc(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function uv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Co("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function dv(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let _ in f.attributes)t.remove(f.attributes[_]);for(let _ in f.morphAttributes){let S=f.morphAttributes[_];for(let g=0,u=S.length;g<u;g++)t.remove(S[g])}f.removeEventListener("dispose",o),delete s[f.id];let x=r.get(f);x&&(t.remove(x),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let _ in f)t.update(f[_],i.ARRAY_BUFFER);let x=d.morphAttributes;for(let _ in x){let S=x[_];for(let g=0,u=S.length;g<u;g++)t.update(S[g],i.ARRAY_BUFFER)}}function l(d){let f=[],x=d.index,_=d.attributes.position,S=0;if(x!==null){let I=x.array;S=x.version;for(let C=0,T=I.length;C<T;C+=3){let Y=I[C+0],O=I[C+1],F=I[C+2];f.push(Y,O,O,F,F,Y)}}else if(_!==void 0){let I=_.array;S=_.version;for(let C=0,T=I.length/3-1;C<T;C+=3){let Y=C+0,O=C+1,F=C+2;f.push(Y,O,O,F,F,Y)}}else return;let g=new(xp(f)?rc:sc)(f,1);g.version=S;let u=r.get(d);u&&t.remove(u),r.set(d,g)}function h(d){let f=r.get(d);if(f){let x=d.index;x!==null&&f.version<x.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function fv(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,x){i.drawElements(n,x,r,f*o),e.update(x,n,1)}function l(f,x,_){_!==0&&(i.drawElementsInstanced(n,x,r,f*o,_),e.update(x,n,_))}function h(f,x,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,r,f,0,_);let g=0;for(let u=0;u<_;u++)g+=x[u];e.update(g,n,1)}function d(f,x,_,S){if(_===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<f.length;u++)l(f[u]/o,x[u],S[u]);else{g.multiDrawElementsInstancedWEBGL(n,x,0,r,f,0,S,0,_);let u=0;for(let I=0;I<_;I++)u+=x[I]*S[I];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function pv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mv(i,t,e){let n=new WeakMap,s=new ze;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let R=function(){F.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let x=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],I=a.morphAttributes.color||[],C=0;x===!0&&(C=1),_===!0&&(C=2),S===!0&&(C=3);let T=a.attributes.position.count*C,Y=1;T>t.maxTextureSize&&(Y=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let O=new Float32Array(T*Y*4*d),F=new ec(O,T,Y,d);F.type=zi,F.needsUpdate=!0;let z=C*4;for(let E=0;E<d;E++){let L=g[E],J=u[E],Z=I[E],et=T*Y*4*E;for(let U=0;U<L.count;U++){let q=U*z;x===!0&&(s.fromBufferAttribute(L,U),O[et+q+0]=s.x,O[et+q+1]=s.y,O[et+q+2]=s.z,O[et+q+3]=0),_===!0&&(s.fromBufferAttribute(J,U),O[et+q+4]=s.x,O[et+q+5]=s.y,O[et+q+6]=s.z,O[et+q+7]=0),S===!0&&(s.fromBufferAttribute(Z,U),O[et+q+8]=s.x,O[et+q+9]=s.y,O[et+q+10]=s.z,O[et+q+11]=Z.itemSize===4?s.w:1)}}f={count:d,texture:F,size:new Se(T,Y)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let x=0;for(let S=0;S<l.length;S++)x+=l[S];let _=a.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function gv(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var uc=class extends Gn{constructor(t,e,n,s,r,o,a,c,l,h=Zr){if(h!==Zr&&h!==no)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Zr&&(n=rr),n===void 0&&h===no&&(n=eo),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:gi,this.minFilter=c!==void 0?c:gi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Mp=new Gn,Cf=new uc(1,1),Sp=new ec,bp=new Zh,Ep=new ac,Pf=[],If=[],Lf=new Float32Array(16),Df=new Float32Array(9),Uf=new Float32Array(4);function oo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Pf[s];if(r===void 0&&(r=new Float32Array(s),Pf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function An(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Nc(i,t){let e=If[t];e===void 0&&(e=new Int32Array(t),If[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2fv(this.addr,t),An(e,t)}}function vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Tn(e,t))return;i.uniform3fv(this.addr,t),An(e,t)}}function yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4fv(this.addr,t),An(e,t)}}function Mv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;Uf.set(n),i.uniformMatrix2fv(this.addr,!1,Uf),An(e,n)}}function Sv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;Df.set(n),i.uniformMatrix3fv(this.addr,!1,Df),An(e,n)}}function bv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;Lf.set(n),i.uniformMatrix4fv(this.addr,!1,Lf),An(e,n)}}function Ev(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2iv(this.addr,t),An(e,t)}}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;i.uniform3iv(this.addr,t),An(e,t)}}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4iv(this.addr,t),An(e,t)}}function Rv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2uiv(this.addr,t),An(e,t)}}function Pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;i.uniform3uiv(this.addr,t),An(e,t)}}function Iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4uiv(this.addr,t),An(e,t)}}function Lv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Cf.compareFunction=mp,r=Cf):r=Mp,e.setTexture2D(t||r,s)}function Dv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bp,s)}function Uv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ep,s)}function Nv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Sp,s)}function Ov(i){switch(i){case 5126:return xv;case 35664:return _v;case 35665:return vv;case 35666:return yv;case 35674:return Mv;case 35675:return Sv;case 35676:return bv;case 5124:case 35670:return Ev;case 35667:case 35671:return wv;case 35668:case 35672:return Tv;case 35669:case 35673:return Av;case 5125:return Rv;case 36294:return Cv;case 36295:return Pv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Nv}}function Fv(i,t){i.uniform1fv(this.addr,t)}function Bv(i,t){let e=oo(t,this.size,2);i.uniform2fv(this.addr,e)}function kv(i,t){let e=oo(t,this.size,3);i.uniform3fv(this.addr,e)}function zv(i,t){let e=oo(t,this.size,4);i.uniform4fv(this.addr,e)}function Vv(i,t){let e=oo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hv(i,t){let e=oo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gv(i,t){let e=oo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Wv(i,t){i.uniform1iv(this.addr,t)}function Xv(i,t){i.uniform2iv(this.addr,t)}function qv(i,t){i.uniform3iv(this.addr,t)}function Yv(i,t){i.uniform4iv(this.addr,t)}function Kv(i,t){i.uniform1uiv(this.addr,t)}function Zv(i,t){i.uniform2uiv(this.addr,t)}function $v(i,t){i.uniform3uiv(this.addr,t)}function Jv(i,t){i.uniform4uiv(this.addr,t)}function jv(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Mp,r[o])}function Qv(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bp,r[o])}function ty(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ep,r[o])}function ey(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Sp,r[o])}function ny(i){switch(i){case 5126:return Fv;case 35664:return Bv;case 35665:return kv;case 35666:return zv;case 35674:return Vv;case 35675:return Hv;case 35676:return Gv;case 5124:case 35670:return Wv;case 35667:case 35671:return Xv;case 35668:case 35672:return qv;case 35669:case 35673:return Yv;case 5125:return Kv;case 36294:return Zv;case 36295:return $v;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return jv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ey}}var jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ov(e.type)}},Qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ny(e.type)}},tu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ih=/(\w+)(\])?(\[|\.)?/g;function Nf(i,t){i.seq.push(t),i.map[t.id]=t}function iy(i,t,e){let n=i.name,s=n.length;for(ih.lastIndex=0;;){let r=ih.exec(n),o=ih.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Nf(e,l===void 0?new jh(a,i,t):new Qh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new tu(a),Nf(e,d)),e=d}}}var Jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);iy(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Of(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sy=37297,ry=0;function oy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ff=new be;function ay(i){ke._getMatrix(Ff,ke.workingColorSpace,i);let t=`mat3( ${Ff.elements.map(e=>e.toFixed(4))} )`;switch(ke.getTransfer(i)){case Dc:return[t,"LinearTransferOETF"];case nn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+oy(i.getShaderSource(t),o)}else return s}function cy(i,t){let e=ay(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ly(i,t){let e;switch(t){case Mg:e="Linear";break;case Sg:e="Reinhard";break;case bg:e="Cineon";break;case bu:e="ACESFilmic";break;case wg:e="AgX";break;case Tg:e="Neutral";break;case Eg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fa=new H;function hy(){ke.getLuminanceCoefficients(Fa);let i=Fa.x.toFixed(4),t=Fa.y.toFixed(4),e=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function dy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Po(i){return i!==""}function kf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var py=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(i){return i.replace(py,gy)}var my=new Map;function gy(i,t){let e=Ae[t];if(e===void 0){let n=my.get(t);if(n!==void 0)e=Ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return eu(e)}var xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vf(i){return i.replace(xy,_y)}function _y(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function vy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ic?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===tg?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ns&&(t="SHADOWMAP_TYPE_VSM"),t}function yy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qr:case to:t="ENVMAP_TYPE_CUBE";break;case Lc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function My(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===to&&(t="ENVMAP_MODE_REFRACTION"),t}function Sy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ip:t="ENVMAP_BLENDING_MULTIPLY";break;case vg:t="ENVMAP_BLENDING_MIX";break;case yg:t="ENVMAP_BLENDING_ADD";break}return t}function by(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ey(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=vy(e),l=yy(e),h=My(e),d=Sy(e),f=by(e),x=uy(e),_=dy(r),S=s.createProgram(),g,u,I=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Po).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Po).join(`
`),u.length>0&&(u+=`
`)):(g=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),u=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ls?"#define TONE_MAPPING":"",e.toneMapping!==Ls?Ae.tonemapping_pars_fragment:"",e.toneMapping!==Ls?ly("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,cy("linearToOutputTexel",e.outputColorSpace),hy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Po).join(`
`)),o=eu(o),o=kf(o,e),o=zf(o,e),a=eu(a),a=kf(a,e),a=zf(a,e),o=Vf(o),a=Vf(a),e.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,g=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",e.glslVersion===tf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let C=I+g+o,T=I+u+a,Y=Of(s,s.VERTEX_SHADER,C),O=Of(s,s.FRAGMENT_SHADER,T);s.attachShader(S,Y),s.attachShader(S,O),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function F(L){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(S).trim(),Z=s.getShaderInfoLog(Y).trim(),et=s.getShaderInfoLog(O).trim(),U=!0,q=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,Y,O);else{let nt=Bf(s,Y,"vertex"),K=Bf(s,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+J+`
`+nt+`
`+K)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(Z===""||et==="")&&(q=!1);q&&(L.diagnostics={runnable:U,programLog:J,vertexShader:{log:Z,prefix:g},fragmentShader:{log:et,prefix:u}})}s.deleteShader(Y),s.deleteShader(O),z=new Jr(s,S),R=fy(s,S)}let z;this.getUniforms=function(){return z===void 0&&F(this),z};let R;this.getAttributes=function(){return R===void 0&&F(this),R};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(S,sy)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ry++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=Y,this.fragmentShader=O,this}var wy=0,nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new iu(t),e.set(t,n)),n}},iu=class{constructor(t){this.id=wy++,this.code=t,this.usedTimes=0}};function Ty(i,t,e,n,s,r,o){let a=new ic,c=new nu,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,x=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(R){return l.add(R),R===0?"uv":`uv${R}`}function g(R,E,L,J,Z){let et=J.fog,U=Z.geometry,q=R.isMeshStandardMaterial?J.environment:null,nt=(R.isMeshStandardMaterial?e:t).get(R.envMap||q),K=nt&&nt.mapping===Lc?nt.image.height:null,Mt=_[R.type];R.precision!==null&&(x=s.getMaxPrecision(R.precision),x!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",x,"instead."));let xt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Ft=xt!==void 0?xt.length:0,mt=0;U.morphAttributes.position!==void 0&&(mt=1),U.morphAttributes.normal!==void 0&&(mt=2),U.morphAttributes.color!==void 0&&(mt=3);let ie,at,gt,Lt;if(Mt){let de=$n[Mt];ie=de.vertexShader,at=de.fragmentShader}else ie=R.vertexShader,at=R.fragmentShader,c.update(R),gt=c.getVertexShaderID(R),Lt=c.getFragmentShaderID(R);let Ct=i.getRenderTarget(),jt=i.state.buffers.depth.getReversed(),te=Z.isInstancedMesh===!0,Ee=Z.isBatchedMesh===!0,on=!!R.map,Bt=!!R.matcap,Gt=!!nt,V=!!R.aoMap,Rn=!!R.lightMap,se=!!R.bumpMap,Pe=!!R.normalMap,ae=!!R.displacementMap,sn=!!R.emissiveMap,Ut=!!R.metalnessMap,A=!!R.roughnessMap,b=R.anisotropy>0,j=R.clearcoat>0,ft=R.dispersion>0,St=R.iridescence>0,dt=R.sheen>0,Zt=R.transmission>0,zt=b&&!!R.anisotropyMap,Wt=j&&!!R.clearcoatMap,De=j&&!!R.clearcoatNormalMap,Tt=j&&!!R.clearcoatRoughnessMap,qt=St&&!!R.iridescenceMap,ce=St&&!!R.iridescenceThicknessMap,pe=dt&&!!R.sheenColorMap,Xt=dt&&!!R.sheenRoughnessMap,Ie=!!R.specularMap,_e=!!R.specularColorMap,Me=!!R.specularIntensityMap,N=Zt&&!!R.transmissionMap,ht=Zt&&!!R.thicknessMap,$=!!R.gradientMap,ut=!!R.alphaMap,Vt=R.alphaTest>0,Pt=!!R.alphaHash,ue=!!R.extensions,He=Ls;R.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(He=i.toneMapping);let Qe={shaderID:Mt,shaderType:R.type,shaderName:R.name,vertexShader:ie,fragmentShader:at,defines:R.defines,customVertexShaderID:gt,customFragmentShaderID:Lt,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:x,batching:Ee,batchingColor:Ee&&Z._colorsTexture!==null,instancing:te,instancingColor:te&&Z.instanceColor!==null,instancingMorph:te&&Z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:ro,alphaToCoverage:!!R.alphaToCoverage,map:on,matcap:Bt,envMap:Gt,envMapMode:Gt&&nt.mapping,envMapCubeUVHeight:K,aoMap:V,lightMap:Rn,bumpMap:se,normalMap:Pe,displacementMap:f&&ae,emissiveMap:sn,normalMapObjectSpace:Pe&&R.normalMapType===Pg,normalMapTangentSpace:Pe&&R.normalMapType===pp,metalnessMap:Ut,roughnessMap:A,anisotropy:b,anisotropyMap:zt,clearcoat:j,clearcoatMap:Wt,clearcoatNormalMap:De,clearcoatRoughnessMap:Tt,dispersion:ft,iridescence:St,iridescenceMap:qt,iridescenceThicknessMap:ce,sheen:dt,sheenColorMap:pe,sheenRoughnessMap:Xt,specularMap:Ie,specularColorMap:_e,specularIntensityMap:Me,transmission:Zt,transmissionMap:N,thicknessMap:ht,gradientMap:$,opaque:R.transparent===!1&&R.blending===Kr&&R.alphaToCoverage===!1,alphaMap:ut,alphaTest:Vt,alphaHash:Pt,combine:R.combine,mapUv:on&&S(R.map.channel),aoMapUv:V&&S(R.aoMap.channel),lightMapUv:Rn&&S(R.lightMap.channel),bumpMapUv:se&&S(R.bumpMap.channel),normalMapUv:Pe&&S(R.normalMap.channel),displacementMapUv:ae&&S(R.displacementMap.channel),emissiveMapUv:sn&&S(R.emissiveMap.channel),metalnessMapUv:Ut&&S(R.metalnessMap.channel),roughnessMapUv:A&&S(R.roughnessMap.channel),anisotropyMapUv:zt&&S(R.anisotropyMap.channel),clearcoatMapUv:Wt&&S(R.clearcoatMap.channel),clearcoatNormalMapUv:De&&S(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&S(R.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&S(R.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&S(R.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&S(R.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&S(R.sheenRoughnessMap.channel),specularMapUv:Ie&&S(R.specularMap.channel),specularColorMapUv:_e&&S(R.specularColorMap.channel),specularIntensityMapUv:Me&&S(R.specularIntensityMap.channel),transmissionMapUv:N&&S(R.transmissionMap.channel),thicknessMapUv:ht&&S(R.thicknessMap.channel),alphaMapUv:ut&&S(R.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Pe||b),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!U.attributes.uv&&(on||ut),fog:!!et,useFog:R.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:jt,skinning:Z.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Ft,morphTextureStride:mt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:He,decodeVideoTexture:on&&R.map.isVideoTexture===!0&&ke.getTransfer(R.map.colorSpace)===nn,decodeVideoTextureEmissive:sn&&R.emissiveMap.isVideoTexture===!0&&ke.getTransfer(R.emissiveMap.colorSpace)===nn,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Li,flipSided:R.side===Hn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:ue&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&R.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function u(R){let E=[];if(R.shaderID?E.push(R.shaderID):(E.push(R.customVertexShaderID),E.push(R.customFragmentShaderID)),R.defines!==void 0)for(let L in R.defines)E.push(L),E.push(R.defines[L]);return R.isRawShaderMaterial===!1&&(I(E,R),C(E,R),E.push(i.outputColorSpace)),E.push(R.customProgramCacheKey),E.join()}function I(R,E){R.push(E.precision),R.push(E.outputColorSpace),R.push(E.envMapMode),R.push(E.envMapCubeUVHeight),R.push(E.mapUv),R.push(E.alphaMapUv),R.push(E.lightMapUv),R.push(E.aoMapUv),R.push(E.bumpMapUv),R.push(E.normalMapUv),R.push(E.displacementMapUv),R.push(E.emissiveMapUv),R.push(E.metalnessMapUv),R.push(E.roughnessMapUv),R.push(E.anisotropyMapUv),R.push(E.clearcoatMapUv),R.push(E.clearcoatNormalMapUv),R.push(E.clearcoatRoughnessMapUv),R.push(E.iridescenceMapUv),R.push(E.iridescenceThicknessMapUv),R.push(E.sheenColorMapUv),R.push(E.sheenRoughnessMapUv),R.push(E.specularMapUv),R.push(E.specularColorMapUv),R.push(E.specularIntensityMapUv),R.push(E.transmissionMapUv),R.push(E.thicknessMapUv),R.push(E.combine),R.push(E.fogExp2),R.push(E.sizeAttenuation),R.push(E.morphTargetsCount),R.push(E.morphAttributeCount),R.push(E.numDirLights),R.push(E.numPointLights),R.push(E.numSpotLights),R.push(E.numSpotLightMaps),R.push(E.numHemiLights),R.push(E.numRectAreaLights),R.push(E.numDirLightShadows),R.push(E.numPointLightShadows),R.push(E.numSpotLightShadows),R.push(E.numSpotLightShadowsWithMaps),R.push(E.numLightProbes),R.push(E.shadowMapType),R.push(E.toneMapping),R.push(E.numClippingPlanes),R.push(E.numClipIntersection),R.push(E.depthPacking)}function C(R,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),R.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),R.push(a.mask)}function T(R){let E=_[R.type],L;if(E){let J=$n[E];L=Uc.clone(J.uniforms)}else L=R.uniforms;return L}function Y(R,E){let L;for(let J=0,Z=h.length;J<Z;J++){let et=h[J];if(et.cacheKey===E){L=et,++L.usedTimes;break}}return L===void 0&&(L=new Ey(i,E,R,r),h.push(L)),L}function O(R){if(--R.usedTimes===0){let E=h.indexOf(R);h[E]=h[h.length-1],h.pop(),R.destroy()}}function F(R){c.remove(R)}function z(){c.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:T,acquireProgram:Y,releaseProgram:O,releaseShaderCache:F,programs:h,dispose:z}}function Ay(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ry(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Gf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,x,_,S,g){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:x,groupOrder:_,renderOrder:d.renderOrder,z:S,group:g},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=x,u.groupOrder=_,u.renderOrder=d.renderOrder,u.z=S,u.group=g),t++,u}function a(d,f,x,_,S,g){let u=o(d,f,x,_,S,g);x.transmission>0?n.push(u):x.transparent===!0?s.push(u):e.push(u)}function c(d,f,x,_,S,g){let u=o(d,f,x,_,S,g);x.transmission>0?n.unshift(u):x.transparent===!0?s.unshift(u):e.unshift(u)}function l(d,f){e.length>1&&e.sort(d||Ry),n.length>1&&n.sort(f||Gf),s.length>1&&s.sort(f||Gf)}function h(){for(let d=t,f=i.length;d<f;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Cy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Wf,i.set(n,[o])):s>=r.length?(o=new Wf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Py(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new le};break;case"SpotLight":e={position:new H,direction:new H,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Iy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ly=0;function Dy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Uy(i){let t=new Py,e=Iy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new Ye,o=new Ye;function a(l){let h=0,d=0,f=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let x=0,_=0,S=0,g=0,u=0,I=0,C=0,T=0,Y=0,O=0,F=0;l.sort(Dy);for(let R=0,E=l.length;R<E;R++){let L=l[R],J=L.color,Z=L.intensity,et=L.distance,U=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=J.r*Z,d+=J.g*Z,f+=J.b*Z;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],Z);F++}else if(L.isDirectionalLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let nt=L.shadow,K=e.get(L);K.shadowIntensity=nt.intensity,K.shadowBias=nt.bias,K.shadowNormalBias=nt.normalBias,K.shadowRadius=nt.radius,K.shadowMapSize=nt.mapSize,n.directionalShadow[x]=K,n.directionalShadowMap[x]=U,n.directionalShadowMatrix[x]=L.shadow.matrix,I++}n.directional[x]=q,x++}else if(L.isSpotLight){let q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(J).multiplyScalar(Z),q.distance=et,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[S]=q;let nt=L.shadow;if(L.map&&(n.spotLightMap[Y]=L.map,Y++,nt.updateMatrices(L),L.castShadow&&O++),n.spotLightMatrix[S]=nt.matrix,L.castShadow){let K=e.get(L);K.shadowIntensity=nt.intensity,K.shadowBias=nt.bias,K.shadowNormalBias=nt.normalBias,K.shadowRadius=nt.radius,K.shadowMapSize=nt.mapSize,n.spotShadow[S]=K,n.spotShadowMap[S]=U,T++}S++}else if(L.isRectAreaLight){let q=t.get(L);q.color.copy(J).multiplyScalar(Z),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=q,g++}else if(L.isPointLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let nt=L.shadow,K=e.get(L);K.shadowIntensity=nt.intensity,K.shadowBias=nt.bias,K.shadowNormalBias=nt.normalBias,K.shadowRadius=nt.radius,K.shadowMapSize=nt.mapSize,K.shadowCameraNear=nt.camera.near,K.shadowCameraFar=nt.camera.far,n.pointShadow[_]=K,n.pointShadowMap[_]=U,n.pointShadowMatrix[_]=L.shadow.matrix,C++}n.point[_]=q,_++}else if(L.isHemisphereLight){let q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(Z),q.groundColor.copy(L.groundColor).multiplyScalar(Z),n.hemi[u]=q,u++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let z=n.hash;(z.directionalLength!==x||z.pointLength!==_||z.spotLength!==S||z.rectAreaLength!==g||z.hemiLength!==u||z.numDirectionalShadows!==I||z.numPointShadows!==C||z.numSpotShadows!==T||z.numSpotMaps!==Y||z.numLightProbes!==F)&&(n.directional.length=x,n.spot.length=S,n.rectArea.length=g,n.point.length=_,n.hemi.length=u,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=T+Y-O,n.spotLightMap.length=Y,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=F,z.directionalLength=x,z.pointLength=_,z.spotLength=S,z.rectAreaLength=g,z.hemiLength=u,z.numDirectionalShadows=I,z.numPointShadows=C,z.numSpotShadows=T,z.numSpotMaps=Y,z.numLightProbes=F,n.version=Ly++)}function c(l,h){let d=0,f=0,x=0,_=0,S=0,g=h.matrixWorldInverse;for(let u=0,I=l.length;u<I;u++){let C=l[u];if(C.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(C.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),x++}else if(C.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(C.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(C.width*.5,0,0),T.halfHeight.set(0,C.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(C.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(g),f++}else if(C.isHemisphereLight){let T=n.hemi[S];T.direction.setFromMatrixPosition(C.matrixWorld),T.direction.transformDirection(g),S++}}}return{setup:a,setupView:c,state:n}}function Xf(i){let t=new Uy(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ny(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Xf(i),t.set(s,[a])):r>=o.length?(a=new Xf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var su=class extends hs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Rg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ru=class extends hs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Oy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fy=`uniform sampler2D shadow_pass;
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
}`;function By(i,t,e){let n=new Oo,s=new Se,r=new Se,o=new ze,a=new su({depthPacking:Cg}),c=new ru,l={},h=e.maxTextureSize,d={[Ds]:Hn,[Hn]:Ds,[Li]:Li},f=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Oy,fragmentShader:Fy}),x=f.clone();x.defines.HORIZONTAL_PASS=1;let _=new Dn;_.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new pn(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ic;let u=this.type;this.render=function(O,F,z){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||O.length===0)return;let R=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),J=i.state;J.setBlending(Is),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let Z=u!==ns&&this.type===ns,et=u===ns&&this.type!==ns;for(let U=0,q=O.length;U<q;U++){let nt=O[U],K=nt.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let Mt=K.getFrameExtents();if(s.multiply(Mt),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Mt.x),s.x=r.x*Mt.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Mt.y),s.y=r.y*Mt.y,K.mapSize.y=r.y)),K.map===null||Z===!0||et===!0){let Ft=this.type!==ns?{minFilter:gi,magFilter:gi}:{};K.map!==null&&K.map.dispose(),K.map=new ls(s.x,s.y,Ft),K.map.texture.name=nt.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let xt=K.getViewportCount();for(let Ft=0;Ft<xt;Ft++){let mt=K.getViewport(Ft);o.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),J.viewport(o),K.updateMatrices(nt,Ft),n=K.getFrustum(),T(F,z,K.camera,nt,this.type)}K.isPointLightShadow!==!0&&this.type===ns&&I(K,z),K.needsUpdate=!1}u=this.type,g.needsUpdate=!1,i.setRenderTarget(R,E,L)};function I(O,F){let z=t.update(S);f.defines.VSM_SAMPLES!==O.blurSamples&&(f.defines.VSM_SAMPLES=O.blurSamples,x.defines.VSM_SAMPLES=O.blurSamples,f.needsUpdate=!0,x.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new ls(s.x,s.y)),f.uniforms.shadow_pass.value=O.map.texture,f.uniforms.resolution.value=O.mapSize,f.uniforms.radius.value=O.radius,i.setRenderTarget(O.mapPass),i.clear(),i.renderBufferDirect(F,null,z,f,S,null),x.uniforms.shadow_pass.value=O.mapPass.texture,x.uniforms.resolution.value=O.mapSize,x.uniforms.radius.value=O.radius,i.setRenderTarget(O.map),i.clear(),i.renderBufferDirect(F,null,z,x,S,null)}function C(O,F,z,R){let E=null,L=z.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(L!==void 0)E=L;else if(E=z.isPointLight===!0?c:a,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let J=E.uuid,Z=F.uuid,et=l[J];et===void 0&&(et={},l[J]=et);let U=et[Z];U===void 0&&(U=E.clone(),et[Z]=U,F.addEventListener("dispose",Y)),E=U}if(E.visible=F.visible,E.wireframe=F.wireframe,R===ns?E.side=F.shadowSide!==null?F.shadowSide:F.side:E.side=F.shadowSide!==null?F.shadowSide:d[F.side],E.alphaMap=F.alphaMap,E.alphaTest=F.alphaTest,E.map=F.map,E.clipShadows=F.clipShadows,E.clippingPlanes=F.clippingPlanes,E.clipIntersection=F.clipIntersection,E.displacementMap=F.displacementMap,E.displacementScale=F.displacementScale,E.displacementBias=F.displacementBias,E.wireframeLinewidth=F.wireframeLinewidth,E.linewidth=F.linewidth,z.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let J=i.properties.get(E);J.light=z}return E}function T(O,F,z,R,E){if(O.visible===!1)return;if(O.layers.test(F.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&E===ns)&&(!O.frustumCulled||n.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,O.matrixWorld);let Z=t.update(O),et=O.material;if(Array.isArray(et)){let U=Z.groups;for(let q=0,nt=U.length;q<nt;q++){let K=U[q],Mt=et[K.materialIndex];if(Mt&&Mt.visible){let xt=C(O,Mt,R,E);O.onBeforeShadow(i,O,F,z,Z,xt,K),i.renderBufferDirect(z,null,Z,xt,O,K),O.onAfterShadow(i,O,F,z,Z,xt,K)}}}else if(et.visible){let U=C(O,et,R,E);O.onBeforeShadow(i,O,F,z,Z,U,null),i.renderBufferDirect(z,null,Z,U,O,null),O.onAfterShadow(i,O,F,z,Z,U,null)}}let J=O.children;for(let Z=0,et=J.length;Z<et;Z++)T(J[Z],F,z,R,E)}function Y(O){O.target.removeEventListener("dispose",Y);for(let z in l){let R=l[z],E=O.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}var ky={[ch]:lh,[hh]:fh,[uh]:ph,[jr]:dh,[lh]:ch,[fh]:hh,[ph]:uh,[dh]:jr};function zy(i,t){function e(){let N=!1,ht=new ze,$=null,ut=new ze(0,0,0,0);return{setMask:function(Vt){$!==Vt&&!N&&(i.colorMask(Vt,Vt,Vt,Vt),$=Vt)},setLocked:function(Vt){N=Vt},setClear:function(Vt,Pt,ue,He,Qe){Qe===!0&&(Vt*=He,Pt*=He,ue*=He),ht.set(Vt,Pt,ue,He),ut.equals(ht)===!1&&(i.clearColor(Vt,Pt,ue,He),ut.copy(ht))},reset:function(){N=!1,$=null,ut.set(-1,0,0,0)}}}function n(){let N=!1,ht=!1,$=null,ut=null,Vt=null;return{setReversed:function(Pt){if(ht!==Pt){let ue=t.get("EXT_clip_control");ht?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT);let He=Vt;Vt=null,this.setClear(He)}ht=Pt},getReversed:function(){return ht},setTest:function(Pt){Pt?Ct(i.DEPTH_TEST):jt(i.DEPTH_TEST)},setMask:function(Pt){$!==Pt&&!N&&(i.depthMask(Pt),$=Pt)},setFunc:function(Pt){if(ht&&(Pt=ky[Pt]),ut!==Pt){switch(Pt){case ch:i.depthFunc(i.NEVER);break;case lh:i.depthFunc(i.ALWAYS);break;case hh:i.depthFunc(i.LESS);break;case jr:i.depthFunc(i.LEQUAL);break;case uh:i.depthFunc(i.EQUAL);break;case dh:i.depthFunc(i.GEQUAL);break;case fh:i.depthFunc(i.GREATER);break;case ph:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=Pt}},setLocked:function(Pt){N=Pt},setClear:function(Pt){Vt!==Pt&&(ht&&(Pt=1-Pt),i.clearDepth(Pt),Vt=Pt)},reset:function(){N=!1,$=null,ut=null,Vt=null,ht=!1}}}function s(){let N=!1,ht=null,$=null,ut=null,Vt=null,Pt=null,ue=null,He=null,Qe=null;return{setTest:function(de){N||(de?Ct(i.STENCIL_TEST):jt(i.STENCIL_TEST))},setMask:function(de){ht!==de&&!N&&(i.stencilMask(de),ht=de)},setFunc:function(de,Ge,jn){($!==de||ut!==Ge||Vt!==jn)&&(i.stencilFunc(de,Ge,jn),$=de,ut=Ge,Vt=jn)},setOp:function(de,Ge,jn){(Pt!==de||ue!==Ge||He!==jn)&&(i.stencilOp(de,Ge,jn),Pt=de,ue=Ge,He=jn)},setLocked:function(de){N=de},setClear:function(de){Qe!==de&&(i.clearStencil(de),Qe=de)},reset:function(){N=!1,ht=null,$=null,ut=null,Vt=null,Pt=null,ue=null,He=null,Qe=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},d={},f=new WeakMap,x=[],_=null,S=!1,g=null,u=null,I=null,C=null,T=null,Y=null,O=null,F=new le(0,0,0),z=0,R=!1,E=null,L=null,J=null,Z=null,et=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,nt=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(K)[1]),q=nt>=1):K.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),q=nt>=2);let Mt=null,xt={},Ft=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),ie=new ze().fromArray(Ft),at=new ze().fromArray(mt);function gt(N,ht,$,ut){let Vt=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(N,Pt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ue=0;ue<$;ue++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,Vt):i.texImage2D(ht+ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Vt);return Pt}let Lt={};Lt[i.TEXTURE_2D]=gt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ct(i.DEPTH_TEST),o.setFunc(jr),se(!1),Pe(qd),Ct(i.CULL_FACE),V(Is);function Ct(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function jt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function te(N,ht){return d[N]!==ht?(i.bindFramebuffer(N,ht),d[N]=ht,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ht),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function Ee(N,ht){let $=x,ut=!1;if(N){$=f.get(ht),$===void 0&&($=[],f.set(ht,$));let Vt=N.textures;if($.length!==Vt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,ue=Vt.length;Pt<ue;Pt++)$[Pt]=i.COLOR_ATTACHMENT0+Pt;$.length=Vt.length,ut=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,ut=!0);ut&&i.drawBuffers($)}function on(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let Bt={[nr]:i.FUNC_ADD,[ng]:i.FUNC_SUBTRACT,[ig]:i.FUNC_REVERSE_SUBTRACT};Bt[sg]=i.MIN,Bt[rg]=i.MAX;let Gt={[og]:i.ZERO,[ag]:i.ONE,[cg]:i.SRC_COLOR,[oh]:i.SRC_ALPHA,[pg]:i.SRC_ALPHA_SATURATE,[dg]:i.DST_COLOR,[hg]:i.DST_ALPHA,[lg]:i.ONE_MINUS_SRC_COLOR,[ah]:i.ONE_MINUS_SRC_ALPHA,[fg]:i.ONE_MINUS_DST_COLOR,[ug]:i.ONE_MINUS_DST_ALPHA,[mg]:i.CONSTANT_COLOR,[gg]:i.ONE_MINUS_CONSTANT_COLOR,[xg]:i.CONSTANT_ALPHA,[_g]:i.ONE_MINUS_CONSTANT_ALPHA};function V(N,ht,$,ut,Vt,Pt,ue,He,Qe,de){if(N===Is){S===!0&&(jt(i.BLEND),S=!1);return}if(S===!1&&(Ct(i.BLEND),S=!0),N!==eg){if(N!==g||de!==R){if((u!==nr||T!==nr)&&(i.blendEquation(i.FUNC_ADD),u=nr,T=nr),de)switch(N){case Kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yd:i.blendFunc(i.ONE,i.ONE);break;case Kd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yd:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Kd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}I=null,C=null,Y=null,O=null,F.set(0,0,0),z=0,g=N,R=de}return}Vt=Vt||ht,Pt=Pt||$,ue=ue||ut,(ht!==u||Vt!==T)&&(i.blendEquationSeparate(Bt[ht],Bt[Vt]),u=ht,T=Vt),($!==I||ut!==C||Pt!==Y||ue!==O)&&(i.blendFuncSeparate(Gt[$],Gt[ut],Gt[Pt],Gt[ue]),I=$,C=ut,Y=Pt,O=ue),(He.equals(F)===!1||Qe!==z)&&(i.blendColor(He.r,He.g,He.b,Qe),F.copy(He),z=Qe),g=N,R=!1}function Rn(N,ht){N.side===Li?jt(i.CULL_FACE):Ct(i.CULL_FACE);let $=N.side===Hn;ht&&($=!$),se($),N.blending===Kr&&N.transparent===!1?V(Is):V(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ut=N.stencilWrite;a.setTest(ut),ut&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),sn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Ct(i.SAMPLE_ALPHA_TO_COVERAGE):jt(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(N){E!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),E=N)}function Pe(N){N!==jm?(Ct(i.CULL_FACE),N!==L&&(N===qd?i.cullFace(i.BACK):N===Qm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):jt(i.CULL_FACE),L=N}function ae(N){N!==J&&(q&&i.lineWidth(N),J=N)}function sn(N,ht,$){N?(Ct(i.POLYGON_OFFSET_FILL),(Z!==ht||et!==$)&&(i.polygonOffset(ht,$),Z=ht,et=$)):jt(i.POLYGON_OFFSET_FILL)}function Ut(N){N?Ct(i.SCISSOR_TEST):jt(i.SCISSOR_TEST)}function A(N){N===void 0&&(N=i.TEXTURE0+U-1),Mt!==N&&(i.activeTexture(N),Mt=N)}function b(N,ht,$){$===void 0&&(Mt===null?$=i.TEXTURE0+U-1:$=Mt);let ut=xt[$];ut===void 0&&(ut={type:void 0,texture:void 0},xt[$]=ut),(ut.type!==N||ut.texture!==ht)&&(Mt!==$&&(i.activeTexture($),Mt=$),i.bindTexture(N,ht||Lt[N]),ut.type=N,ut.texture=ht)}function j(){let N=xt[Mt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ft(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Zt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function zt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function De(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function qt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ce(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(N){ie.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ie.copy(N))}function Xt(N){at.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),at.copy(N))}function Ie(N,ht){let $=l.get(ht);$===void 0&&($=new WeakMap,l.set(ht,$));let ut=$.get(N);ut===void 0&&(ut=i.getUniformBlockIndex(ht,N.name),$.set(N,ut))}function _e(N,ht){let ut=l.get(ht).get(N);c.get(ht)!==ut&&(i.uniformBlockBinding(ht,ut,N.__bindingPointIndex),c.set(ht,ut))}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Mt=null,xt={},d={},f=new WeakMap,x=[],_=null,S=!1,g=null,u=null,I=null,C=null,T=null,Y=null,O=null,F=new le(0,0,0),z=0,R=!1,E=null,L=null,J=null,Z=null,et=null,ie.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ct,disable:jt,bindFramebuffer:te,drawBuffers:Ee,useProgram:on,setBlending:V,setMaterial:Rn,setFlipSided:se,setCullFace:Pe,setLineWidth:ae,setPolygonOffset:sn,setScissorTest:Ut,activeTexture:A,bindTexture:b,unbindTexture:j,compressedTexImage2D:ft,compressedTexImage3D:St,texImage2D:qt,texImage3D:ce,updateUBOMapping:Ie,uniformBlockBinding:_e,texStorage2D:De,texStorage3D:Tt,texSubImage2D:dt,texSubImage3D:Zt,compressedTexSubImage2D:zt,compressedTexSubImage3D:Wt,scissor:pe,viewport:Xt,reset:Me}}function qf(i,t,e,n){let s=Vy(n);switch(e){case cp:return i*t;case hp:return i*t;case up:return i*t*2;case Au:return i*t/s.components*s.byteLength;case Ru:return i*t/s.components*s.byteLength;case dp:return i*t*2/s.components*s.byteLength;case Cu:return i*t*2/s.components*s.byteLength;case lp:return i*t*3/s.components*s.byteLength;case mi:return i*t*4/s.components*s.byteLength;case Pu:return i*t*4/s.components*s.byteLength;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yh:case Sh:return Math.max(i,16)*Math.max(t,8)/4;case vh:case Mh:return Math.max(i,8)*Math.max(t,8)/2;case bh:case Eh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Th:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ah:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ph:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ih:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $a:case zh:case Vh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fp:case Hh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Gh:case Wh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vy(i){switch(i){case cs:case rp:return{byteLength:1,components:1};case Uo:case op:case ko:return{byteLength:2,components:1};case wu:case Tu:return{byteLength:2,components:4};case rr:case Eu:case zi:return{byteLength:4,components:1};case ap:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Hy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Se,h=new WeakMap,d,f=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,b){return x?new OffscreenCanvas(A,b):Qa("canvas")}function S(A,b,j){let ft=1,St=Ut(A);if((St.width>j||St.height>j)&&(ft=j/Math.max(St.width,St.height)),ft<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let dt=Math.floor(ft*St.width),Zt=Math.floor(ft*St.height);d===void 0&&(d=_(dt,Zt));let zt=b?_(dt,Zt):d;return zt.width=dt,zt.height=Zt,zt.getContext("2d").drawImage(A,0,0,dt,Zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+dt+"x"+Zt+")."),zt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),A;return A}function g(A){return A.generateMipmaps}function u(A){i.generateMipmap(A)}function I(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(A,b,j,ft,St=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let dt=b;if(b===i.RED&&(j===i.FLOAT&&(dt=i.R32F),j===i.HALF_FLOAT&&(dt=i.R16F),j===i.UNSIGNED_BYTE&&(dt=i.R8)),b===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(dt=i.R8UI),j===i.UNSIGNED_SHORT&&(dt=i.R16UI),j===i.UNSIGNED_INT&&(dt=i.R32UI),j===i.BYTE&&(dt=i.R8I),j===i.SHORT&&(dt=i.R16I),j===i.INT&&(dt=i.R32I)),b===i.RG&&(j===i.FLOAT&&(dt=i.RG32F),j===i.HALF_FLOAT&&(dt=i.RG16F),j===i.UNSIGNED_BYTE&&(dt=i.RG8)),b===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(dt=i.RG8UI),j===i.UNSIGNED_SHORT&&(dt=i.RG16UI),j===i.UNSIGNED_INT&&(dt=i.RG32UI),j===i.BYTE&&(dt=i.RG8I),j===i.SHORT&&(dt=i.RG16I),j===i.INT&&(dt=i.RG32I)),b===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),j===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),j===i.UNSIGNED_INT&&(dt=i.RGB32UI),j===i.BYTE&&(dt=i.RGB8I),j===i.SHORT&&(dt=i.RGB16I),j===i.INT&&(dt=i.RGB32I)),b===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),j===i.UNSIGNED_INT&&(dt=i.RGBA32UI),j===i.BYTE&&(dt=i.RGBA8I),j===i.SHORT&&(dt=i.RGBA16I),j===i.INT&&(dt=i.RGBA32I)),b===i.RGB&&j===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),b===i.RGBA){let Zt=St?Dc:ke.getTransfer(ft);j===i.FLOAT&&(dt=i.RGBA32F),j===i.HALF_FLOAT&&(dt=i.RGBA16F),j===i.UNSIGNED_BYTE&&(dt=Zt===nn?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function T(A,b){let j;return A?b===null||b===rr||b===eo?j=i.DEPTH24_STENCIL8:b===zi?j=i.DEPTH32F_STENCIL8:b===Uo&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===rr||b===eo?j=i.DEPTH_COMPONENT24:b===zi?j=i.DEPTH_COMPONENT32F:b===Uo&&(j=i.DEPTH_COMPONENT16),j}function Y(A,b){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==gi&&A.minFilter!==Si?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function O(A){let b=A.target;b.removeEventListener("dispose",O),z(b),b.isVideoTexture&&h.delete(b)}function F(A){let b=A.target;b.removeEventListener("dispose",F),E(b)}function z(A){let b=n.get(A);if(b.__webglInit===void 0)return;let j=A.source,ft=f.get(j);if(ft){let St=ft[b.__cacheKey];St.usedTimes--,St.usedTimes===0&&R(A),Object.keys(ft).length===0&&f.delete(j)}n.remove(A)}function R(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let j=A.source,ft=f.get(j);delete ft[b.__cacheKey],o.memory.textures--}function E(A){let b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(b.__webglFramebuffer[ft]))for(let St=0;St<b.__webglFramebuffer[ft].length;St++)i.deleteFramebuffer(b.__webglFramebuffer[ft][St]);else i.deleteFramebuffer(b.__webglFramebuffer[ft]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ft])}else{if(Array.isArray(b.__webglFramebuffer))for(let ft=0;ft<b.__webglFramebuffer.length;ft++)i.deleteFramebuffer(b.__webglFramebuffer[ft]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ft=0;ft<b.__webglColorRenderbuffer.length;ft++)b.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ft]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let j=A.textures;for(let ft=0,St=j.length;ft<St;ft++){let dt=n.get(j[ft]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(j[ft])}n.remove(A)}let L=0;function J(){L=0}function Z(){let A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function et(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function U(A,b){let j=n.get(A);if(A.isVideoTexture&&ae(A),A.isRenderTargetTexture===!1&&A.version>0&&j.__version!==A.version){let ft=A.image;if(ft===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{at(j,A,b);return}}e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+b)}function q(A,b){let j=n.get(A);if(A.version>0&&j.__version!==A.version){at(j,A,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+b)}function nt(A,b){let j=n.get(A);if(A.version>0&&j.__version!==A.version){at(j,A,b);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+b)}function K(A,b){let j=n.get(A);if(A.version>0&&j.__version!==A.version){gt(j,A,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+b)}let Mt={[xh]:i.REPEAT,[sr]:i.CLAMP_TO_EDGE,[_h]:i.MIRRORED_REPEAT},xt={[gi]:i.NEAREST,[Ag]:i.NEAREST_MIPMAP_NEAREST,[xa]:i.NEAREST_MIPMAP_LINEAR,[Si]:i.LINEAR,[Pl]:i.LINEAR_MIPMAP_NEAREST,[ss]:i.LINEAR_MIPMAP_LINEAR},Ft={[Ig]:i.NEVER,[Fg]:i.ALWAYS,[Lg]:i.LESS,[mp]:i.LEQUAL,[Dg]:i.EQUAL,[Og]:i.GEQUAL,[Ug]:i.GREATER,[Ng]:i.NOTEQUAL};function mt(A,b){if(b.type===zi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Si||b.magFilter===Pl||b.magFilter===xa||b.magFilter===ss||b.minFilter===Si||b.minFilter===Pl||b.minFilter===xa||b.minFilter===ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Mt[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Mt[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Mt[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,xt[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,xt[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ft[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===gi||b.minFilter!==xa&&b.minFilter!==ss||b.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ie(A,b){let j=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",O));let ft=b.source,St=f.get(ft);St===void 0&&(St={},f.set(ft,St));let dt=et(b);if(dt!==A.__cacheKey){St[dt]===void 0&&(St[dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),St[dt].usedTimes++;let Zt=St[A.__cacheKey];Zt!==void 0&&(St[A.__cacheKey].usedTimes--,Zt.usedTimes===0&&R(b)),A.__cacheKey=dt,A.__webglTexture=St[dt].texture}return j}function at(A,b,j){let ft=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ft=i.TEXTURE_3D);let St=ie(A,b),dt=b.source;e.bindTexture(ft,A.__webglTexture,i.TEXTURE0+j);let Zt=n.get(dt);if(dt.version!==Zt.__version||St===!0){e.activeTexture(i.TEXTURE0+j);let zt=ke.getPrimaries(ke.workingColorSpace),Wt=b.colorSpace===Di?null:ke.getPrimaries(b.colorSpace),De=b.colorSpace===Di||zt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Tt=S(b.image,!1,s.maxTextureSize);Tt=sn(b,Tt);let qt=r.convert(b.format,b.colorSpace),ce=r.convert(b.type),pe=C(b.internalFormat,qt,ce,b.colorSpace,b.isVideoTexture);mt(ft,b);let Xt,Ie=b.mipmaps,_e=b.isVideoTexture!==!0,Me=Zt.__version===void 0||St===!0,N=dt.dataReady,ht=Y(b,Tt);if(b.isDepthTexture)pe=T(b.format===no,b.type),Me&&(_e?e.texStorage2D(i.TEXTURE_2D,1,pe,Tt.width,Tt.height):e.texImage2D(i.TEXTURE_2D,0,pe,Tt.width,Tt.height,0,qt,ce,null));else if(b.isDataTexture)if(Ie.length>0){_e&&Me&&e.texStorage2D(i.TEXTURE_2D,ht,pe,Ie[0].width,Ie[0].height);for(let $=0,ut=Ie.length;$<ut;$++)Xt=Ie[$],_e?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Xt.width,Xt.height,qt,ce,Xt.data):e.texImage2D(i.TEXTURE_2D,$,pe,Xt.width,Xt.height,0,qt,ce,Xt.data);b.generateMipmaps=!1}else _e?(Me&&e.texStorage2D(i.TEXTURE_2D,ht,pe,Tt.width,Tt.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt.width,Tt.height,qt,ce,Tt.data)):e.texImage2D(i.TEXTURE_2D,0,pe,Tt.width,Tt.height,0,qt,ce,Tt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){_e&&Me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,pe,Ie[0].width,Ie[0].height,Tt.depth);for(let $=0,ut=Ie.length;$<ut;$++)if(Xt=Ie[$],b.format!==mi)if(qt!==null)if(_e){if(N)if(b.layerUpdates.size>0){let Vt=qf(Xt.width,Xt.height,b.format,b.type);for(let Pt of b.layerUpdates){let ue=Xt.data.subarray(Pt*Vt/Xt.data.BYTES_PER_ELEMENT,(Pt+1)*Vt/Xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,Pt,Xt.width,Xt.height,1,qt,ue)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Xt.width,Xt.height,Tt.depth,qt,Xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,pe,Xt.width,Xt.height,Tt.depth,0,Xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Xt.width,Xt.height,Tt.depth,qt,ce,Xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,pe,Xt.width,Xt.height,Tt.depth,0,qt,ce,Xt.data)}else{_e&&Me&&e.texStorage2D(i.TEXTURE_2D,ht,pe,Ie[0].width,Ie[0].height);for(let $=0,ut=Ie.length;$<ut;$++)Xt=Ie[$],b.format!==mi?qt!==null?_e?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Xt.width,Xt.height,qt,Xt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,pe,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Xt.width,Xt.height,qt,ce,Xt.data):e.texImage2D(i.TEXTURE_2D,$,pe,Xt.width,Xt.height,0,qt,ce,Xt.data)}else if(b.isDataArrayTexture)if(_e){if(Me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,pe,Tt.width,Tt.height,Tt.depth),N)if(b.layerUpdates.size>0){let $=qf(Tt.width,Tt.height,b.format,b.type);for(let ut of b.layerUpdates){let Vt=Tt.data.subarray(ut*$/Tt.data.BYTES_PER_ELEMENT,(ut+1)*$/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,Tt.width,Tt.height,1,qt,ce,Vt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,qt,ce,Tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,pe,Tt.width,Tt.height,Tt.depth,0,qt,ce,Tt.data);else if(b.isData3DTexture)_e?(Me&&e.texStorage3D(i.TEXTURE_3D,ht,pe,Tt.width,Tt.height,Tt.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,qt,ce,Tt.data)):e.texImage3D(i.TEXTURE_3D,0,pe,Tt.width,Tt.height,Tt.depth,0,qt,ce,Tt.data);else if(b.isFramebufferTexture){if(Me)if(_e)e.texStorage2D(i.TEXTURE_2D,ht,pe,Tt.width,Tt.height);else{let $=Tt.width,ut=Tt.height;for(let Vt=0;Vt<ht;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,pe,$,ut,0,qt,ce,null),$>>=1,ut>>=1}}else if(Ie.length>0){if(_e&&Me){let $=Ut(Ie[0]);e.texStorage2D(i.TEXTURE_2D,ht,pe,$.width,$.height)}for(let $=0,ut=Ie.length;$<ut;$++)Xt=Ie[$],_e?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,qt,ce,Xt):e.texImage2D(i.TEXTURE_2D,$,pe,qt,ce,Xt);b.generateMipmaps=!1}else if(_e){if(Me){let $=Ut(Tt);e.texStorage2D(i.TEXTURE_2D,ht,pe,$.width,$.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,qt,ce,Tt)}else e.texImage2D(i.TEXTURE_2D,0,pe,qt,ce,Tt);g(b)&&u(ft),Zt.__version=dt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function gt(A,b,j){if(b.image.length!==6)return;let ft=ie(A,b),St=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+j);let dt=n.get(St);if(St.version!==dt.__version||ft===!0){e.activeTexture(i.TEXTURE0+j);let Zt=ke.getPrimaries(ke.workingColorSpace),zt=b.colorSpace===Di?null:ke.getPrimaries(b.colorSpace),Wt=b.colorSpace===Di||Zt===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let De=b.isCompressedTexture||b.image[0].isCompressedTexture,Tt=b.image[0]&&b.image[0].isDataTexture,qt=[];for(let ut=0;ut<6;ut++)!De&&!Tt?qt[ut]=S(b.image[ut],!0,s.maxCubemapSize):qt[ut]=Tt?b.image[ut].image:b.image[ut],qt[ut]=sn(b,qt[ut]);let ce=qt[0],pe=r.convert(b.format,b.colorSpace),Xt=r.convert(b.type),Ie=C(b.internalFormat,pe,Xt,b.colorSpace),_e=b.isVideoTexture!==!0,Me=dt.__version===void 0||ft===!0,N=St.dataReady,ht=Y(b,ce);mt(i.TEXTURE_CUBE_MAP,b);let $;if(De){_e&&Me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Ie,ce.width,ce.height);for(let ut=0;ut<6;ut++){$=qt[ut].mipmaps;for(let Vt=0;Vt<$.length;Vt++){let Pt=$[Vt];b.format!==mi?pe!==null?_e?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt,0,0,Pt.width,Pt.height,pe,Pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt,Ie,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt,0,0,Pt.width,Pt.height,pe,Xt,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt,Ie,Pt.width,Pt.height,0,pe,Xt,Pt.data)}}}else{if($=b.mipmaps,_e&&Me){$.length>0&&ht++;let ut=Ut(qt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Ie,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(Tt){_e?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,qt[ut].width,qt[ut].height,pe,Xt,qt[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Ie,qt[ut].width,qt[ut].height,0,pe,Xt,qt[ut].data);for(let Vt=0;Vt<$.length;Vt++){let ue=$[Vt].image[ut].image;_e?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt+1,0,0,ue.width,ue.height,pe,Xt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt+1,Ie,ue.width,ue.height,0,pe,Xt,ue.data)}}else{_e?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,pe,Xt,qt[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Ie,pe,Xt,qt[ut]);for(let Vt=0;Vt<$.length;Vt++){let Pt=$[Vt];_e?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt+1,0,0,pe,Xt,Pt.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Vt+1,Ie,pe,Xt,Pt.image[ut])}}}g(b)&&u(i.TEXTURE_CUBE_MAP),dt.__version=St.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Lt(A,b,j,ft,St,dt){let Zt=r.convert(j.format,j.colorSpace),zt=r.convert(j.type),Wt=C(j.internalFormat,Zt,zt,j.colorSpace),De=n.get(b),Tt=n.get(j);if(Tt.__renderTarget=b,!De.__hasExternalTextures){let qt=Math.max(1,b.width>>dt),ce=Math.max(1,b.height>>dt);St===i.TEXTURE_3D||St===i.TEXTURE_2D_ARRAY?e.texImage3D(St,dt,Wt,qt,ce,b.depth,0,Zt,zt,null):e.texImage2D(St,dt,Wt,qt,ce,0,Zt,zt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Pe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,St,Tt.__webglTexture,0,se(b)):(St===i.TEXTURE_2D||St>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,St,Tt.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(A,b,j){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){let ft=b.depthTexture,St=ft&&ft.isDepthTexture?ft.type:null,dt=T(b.stencilBuffer,St),Zt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=se(b);Pe(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,dt,b.width,b.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,dt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,dt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Zt,i.RENDERBUFFER,A)}else{let ft=b.textures;for(let St=0;St<ft.length;St++){let dt=ft[St],Zt=r.convert(dt.format,dt.colorSpace),zt=r.convert(dt.type),Wt=C(dt.internalFormat,Zt,zt,dt.colorSpace),De=se(b);j&&Pe(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Wt,b.width,b.height):Pe(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,Wt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Wt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function jt(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ft=n.get(b.depthTexture);ft.__renderTarget=b,(!ft.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),U(b.depthTexture,0);let St=ft.__webglTexture,dt=se(b);if(b.depthTexture.format===Zr)Pe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,St,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,St,0);else if(b.depthTexture.format===no)Pe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,St,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function te(A){let b=n.get(A),j=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let ft=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ft){let St=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ft.removeEventListener("dispose",St)};ft.addEventListener("dispose",St),b.__depthDisposeCallback=St}b.__boundDepthTexture=ft}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");jt(b.__webglFramebuffer,A)}else if(j){b.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ft]),b.__webglDepthbuffer[ft]===void 0)b.__webglDepthbuffer[ft]=i.createRenderbuffer(),Ct(b.__webglDepthbuffer[ft],A,!1);else{let St=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,dt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Ct(b.__webglDepthbuffer,A,!1);else{let ft=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(A,b,j){let ft=n.get(A);b!==void 0&&Lt(ft.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&te(A)}function on(A){let b=A.texture,j=n.get(A),ft=n.get(b);A.addEventListener("dispose",F);let St=A.textures,dt=A.isWebGLCubeRenderTarget===!0,Zt=St.length>1;if(Zt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=b.version,o.memory.textures++),dt){j.__webglFramebuffer=[];for(let zt=0;zt<6;zt++)if(b.mipmaps&&b.mipmaps.length>0){j.__webglFramebuffer[zt]=[];for(let Wt=0;Wt<b.mipmaps.length;Wt++)j.__webglFramebuffer[zt][Wt]=i.createFramebuffer()}else j.__webglFramebuffer[zt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){j.__webglFramebuffer=[];for(let zt=0;zt<b.mipmaps.length;zt++)j.__webglFramebuffer[zt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Zt)for(let zt=0,Wt=St.length;zt<Wt;zt++){let De=n.get(St[zt]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&Pe(A)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let zt=0;zt<St.length;zt++){let Wt=St[zt];j.__webglColorRenderbuffer[zt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[zt]);let De=r.convert(Wt.format,Wt.colorSpace),Tt=r.convert(Wt.type),qt=C(Wt.internalFormat,De,Tt,Wt.colorSpace,A.isXRRenderTarget===!0),ce=se(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,qt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,j.__webglColorRenderbuffer[zt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(j.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),mt(i.TEXTURE_CUBE_MAP,b);for(let zt=0;zt<6;zt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Wt=0;Wt<b.mipmaps.length;Wt++)Lt(j.__webglFramebuffer[zt][Wt],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Wt);else Lt(j.__webglFramebuffer[zt],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0);g(b)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Zt){for(let zt=0,Wt=St.length;zt<Wt;zt++){let De=St[zt],Tt=n.get(De);e.bindTexture(i.TEXTURE_2D,Tt.__webglTexture),mt(i.TEXTURE_2D,De),Lt(j.__webglFramebuffer,A,De,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,0),g(De)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let zt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(zt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(zt,ft.__webglTexture),mt(zt,b),b.mipmaps&&b.mipmaps.length>0)for(let Wt=0;Wt<b.mipmaps.length;Wt++)Lt(j.__webglFramebuffer[Wt],A,b,i.COLOR_ATTACHMENT0,zt,Wt);else Lt(j.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,zt,0);g(b)&&u(zt),e.unbindTexture()}A.depthBuffer&&te(A)}function Bt(A){let b=A.textures;for(let j=0,ft=b.length;j<ft;j++){let St=b[j];if(g(St)){let dt=I(A),Zt=n.get(St).__webglTexture;e.bindTexture(dt,Zt),u(dt),e.unbindTexture()}}}let Gt=[],V=[];function Rn(A){if(A.samples>0){if(Pe(A)===!1){let b=A.textures,j=A.width,ft=A.height,St=i.COLOR_BUFFER_BIT,dt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Zt=n.get(A),zt=b.length>1;if(zt)for(let Wt=0;Wt<b.length;Wt++)e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Wt=0;Wt<b.length;Wt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(St|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(St|=i.STENCIL_BUFFER_BIT)),zt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Zt.__webglColorRenderbuffer[Wt]);let De=n.get(b[Wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,De,0)}i.blitFramebuffer(0,0,j,ft,0,0,j,ft,St,i.NEAREST),c===!0&&(Gt.length=0,V.length=0,Gt.push(i.COLOR_ATTACHMENT0+Wt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Gt.push(dt),V.push(dt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),zt)for(let Wt=0;Wt<b.length;Wt++){e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,Zt.__webglColorRenderbuffer[Wt]);let De=n.get(b[Wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,De,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function se(A){return Math.min(s.maxSamples,A.samples)}function Pe(A){let b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ae(A){let b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function sn(A,b){let j=A.colorSpace,ft=A.format,St=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||j!==ro&&j!==Di&&(ke.getTransfer(j)===nn?(ft!==mi||St!==cs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),b}function Ut(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Z,this.resetTextureUnits=J,this.setTexture2D=U,this.setTexture2DArray=q,this.setTexture3D=nt,this.setTextureCube=K,this.rebindTextures=Ee,this.setupRenderTarget=on,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=Rn,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=Pe}function Gy(i,t){function e(n,s=Di){let r,o=ke.getTransfer(s);if(n===cs)return i.UNSIGNED_BYTE;if(n===wu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ap)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rp)return i.BYTE;if(n===op)return i.SHORT;if(n===Uo)return i.UNSIGNED_SHORT;if(n===Eu)return i.INT;if(n===rr)return i.UNSIGNED_INT;if(n===zi)return i.FLOAT;if(n===ko)return i.HALF_FLOAT;if(n===cp)return i.ALPHA;if(n===lp)return i.RGB;if(n===mi)return i.RGBA;if(n===hp)return i.LUMINANCE;if(n===up)return i.LUMINANCE_ALPHA;if(n===Zr)return i.DEPTH_COMPONENT;if(n===no)return i.DEPTH_STENCIL;if(n===Au)return i.RED;if(n===Ru)return i.RED_INTEGER;if(n===dp)return i.RG;if(n===Cu)return i.RG_INTEGER;if(n===Pu)return i.RGBA_INTEGER;if(n===qa||n===Ya||n===Ka||n===Za)if(o===nn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vh||n===yh||n===Mh||n===Sh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bh||n===Eh||n===wh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bh||n===Eh)return o===nn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wh)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Th||n===Ah||n===Rh||n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===Uh||n===Nh||n===Oh||n===Fh||n===Bh||n===kh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Th)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ah)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rh)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ch)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ph)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ih)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lh)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dh)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uh)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nh)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oh)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fh)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bh)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kh)return o===nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$a||n===zh||n===Vh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$a)return o===nn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fp||n===Hh||n===Gh||n===Wh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===eo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ou=class extends Zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ps=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wy={type:"move"},Do=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let S of t.hand.values()){let g=e.getJointPose(S,n),u=this._getHandJoint(l,S);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),x=.02,_=.005;l.inputState.pinching&&f>x+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=x-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ps;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Xy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qy=`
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

}`,au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Gn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new oi({vertexShader:Xy,fragmentShader:qy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pn(new cc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cu=class extends Us{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,x=null,_=null,S=new au,g=e.getContextAttributes(),u=null,I=null,C=[],T=[],Y=new Se,O=null,F=new Zn;F.viewport=new ze;let z=new Zn;z.viewport=new ze;let R=[F,z],E=new ou,L=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let gt=C[at];return gt===void 0&&(gt=new Do,C[at]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(at){let gt=C[at];return gt===void 0&&(gt=new Do,C[at]=gt),gt.getGripSpace()},this.getHand=function(at){let gt=C[at];return gt===void 0&&(gt=new Do,C[at]=gt),gt.getHandSpace()};function Z(at){let gt=T.indexOf(at.inputSource);if(gt===-1)return;let Lt=C[gt];Lt!==void 0&&(Lt.update(at.inputSource,at.frame,l||o),Lt.dispatchEvent({type:at.type,data:at.inputSource}))}function et(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",et),s.removeEventListener("inputsourceschange",U);for(let at=0;at<C.length;at++){let gt=T[at];gt!==null&&(T[at]=null,C[at].disconnect(gt))}L=null,J=null,S.reset(),t.setRenderTarget(u),x=null,f=null,d=null,s=null,I=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(O),t.setSize(Y.width,Y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){a=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(at){l=at},this.getBaseLayer=function(){return f!==null?f:x},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",et),s.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await e.makeXRCompatible(),O=t.getPixelRatio(),t.getSize(Y),s.renderState.layers===void 0){let gt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),I=new ls(x.framebufferWidth,x.framebufferHeight,{format:mi,type:cs,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let gt=null,Lt=null,Ct=null;g.depth&&(Ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=g.stencil?no:Zr,Lt=g.stencil?eo:rr);let jt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(jt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),I=new ls(f.textureWidth,f.textureHeight,{format:mi,type:cs,depthTexture:new uc(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function U(at){for(let gt=0;gt<at.removed.length;gt++){let Lt=at.removed[gt],Ct=T.indexOf(Lt);Ct>=0&&(T[Ct]=null,C[Ct].disconnect(Lt))}for(let gt=0;gt<at.added.length;gt++){let Lt=at.added[gt],Ct=T.indexOf(Lt);if(Ct===-1){for(let te=0;te<C.length;te++)if(te>=T.length){T.push(Lt),Ct=te;break}else if(T[te]===null){T[te]=Lt,Ct=te;break}if(Ct===-1)break}let jt=C[Ct];jt&&jt.connect(Lt)}}let q=new H,nt=new H;function K(at,gt,Lt){q.setFromMatrixPosition(gt.matrixWorld),nt.setFromMatrixPosition(Lt.matrixWorld);let Ct=q.distanceTo(nt),jt=gt.projectionMatrix.elements,te=Lt.projectionMatrix.elements,Ee=jt[14]/(jt[10]-1),on=jt[14]/(jt[10]+1),Bt=(jt[9]+1)/jt[5],Gt=(jt[9]-1)/jt[5],V=(jt[8]-1)/jt[0],Rn=(te[8]+1)/te[0],se=Ee*V,Pe=Ee*Rn,ae=Ct/(-V+Rn),sn=ae*-V;if(gt.matrixWorld.decompose(at.position,at.quaternion,at.scale),at.translateX(sn),at.translateZ(ae),at.matrixWorld.compose(at.position,at.quaternion,at.scale),at.matrixWorldInverse.copy(at.matrixWorld).invert(),jt[10]===-1)at.projectionMatrix.copy(gt.projectionMatrix),at.projectionMatrixInverse.copy(gt.projectionMatrixInverse);else{let Ut=Ee+ae,A=on+ae,b=se-sn,j=Pe+(Ct-sn),ft=Bt*on/A*Ut,St=Gt*on/A*Ut;at.projectionMatrix.makePerspective(b,j,ft,St,Ut,A),at.projectionMatrixInverse.copy(at.projectionMatrix).invert()}}function Mt(at,gt){gt===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(gt.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let gt=at.near,Lt=at.far;S.texture!==null&&(S.depthNear>0&&(gt=S.depthNear),S.depthFar>0&&(Lt=S.depthFar)),E.near=z.near=F.near=gt,E.far=z.far=F.far=Lt,(L!==E.near||J!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),L=E.near,J=E.far),F.layers.mask=at.layers.mask|2,z.layers.mask=at.layers.mask|4,E.layers.mask=F.layers.mask|z.layers.mask;let Ct=at.parent,jt=E.cameras;Mt(E,Ct);for(let te=0;te<jt.length;te++)Mt(jt[te],Ct);jt.length===2?K(E,F,z):E.projectionMatrix.copy(F.projectionMatrix),xt(at,E,Ct)};function xt(at,gt,Lt){Lt===null?at.matrix.copy(gt.matrixWorld):(at.matrix.copy(Lt.matrixWorld),at.matrix.invert(),at.matrix.multiply(gt.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(gt.projectionMatrix),at.projectionMatrixInverse.copy(gt.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=No*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&x===null))return c},this.setFoveation=function(at){c=at,f!==null&&(f.fixedFoveation=at),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=at)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(E)};let Ft=null;function mt(at,gt){if(h=gt.getViewerPose(l||o),_=gt,h!==null){let Lt=h.views;x!==null&&(t.setRenderTargetFramebuffer(I,x.framebuffer),t.setRenderTarget(I));let Ct=!1;Lt.length!==E.cameras.length&&(E.cameras.length=0,Ct=!0);for(let te=0;te<Lt.length;te++){let Ee=Lt[te],on=null;if(x!==null)on=x.getViewport(Ee);else{let Gt=d.getViewSubImage(f,Ee);on=Gt.viewport,te===0&&(t.setRenderTargetTextures(I,Gt.colorTexture,f.ignoreDepthValues?void 0:Gt.depthStencilTexture),t.setRenderTarget(I))}let Bt=R[te];Bt===void 0&&(Bt=new Zn,Bt.layers.enable(te),Bt.viewport=new ze,R[te]=Bt),Bt.matrix.fromArray(Ee.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(Ee.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(on.x,on.y,on.width,on.height),te===0&&(E.matrix.copy(Bt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Ct===!0&&E.cameras.push(Bt)}let jt=s.enabledFeatures;if(jt&&jt.includes("depth-sensing")){let te=d.getDepthInformation(Lt[0]);te&&te.isValid&&te.texture&&S.init(t,te,s.renderState)}}for(let Lt=0;Lt<C.length;Lt++){let Ct=T[Lt],jt=C[Lt];Ct!==null&&jt!==void 0&&jt.update(Ct,gt,l||o)}Ft&&Ft(at,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),_=null}let ie=new yp;ie.setAnimationLoop(mt),this.setAnimationLoop=function(at){Ft=at},this.dispose=function(){}}},tr=new Vi,Yy=new Ye;function Ky(i,t){function e(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function n(g,u){u.color.getRGB(g.fogColor.value,vp(i)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,I,C,T){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(g,u):u.isMeshToonMaterial?(r(g,u),d(g,u)):u.isMeshPhongMaterial?(r(g,u),h(g,u)):u.isMeshStandardMaterial?(r(g,u),f(g,u),u.isMeshPhysicalMaterial&&x(g,u,T)):u.isMeshMatcapMaterial?(r(g,u),_(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),S(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(o(g,u),u.isLineDashedMaterial&&a(g,u)):u.isPointsMaterial?c(g,u,I,C):u.isSpriteMaterial?l(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,e(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Hn&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,e(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Hn&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,e(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,e(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let I=t.get(u),C=I.envMap,T=I.envMapRotation;C&&(g.envMap.value=C,tr.copy(T),tr.x*=-1,tr.y*=-1,tr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),g.envMapRotation.value.setFromMatrix4(Yy.makeRotationFromEuler(tr)),g.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,g.aoMapTransform))}function o(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform))}function a(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function c(g,u,I,C){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*I,g.scale.value=C*.5,u.map&&(g.map.value=u.map,e(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function l(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function d(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function f(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function x(g,u,I){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Hn&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=I.texture,g.transmissionSamplerSize.value.set(I.width,I.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,u){u.matcap&&(g.matcap.value=u.matcap)}function S(g,u){let I=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(I.matrixWorld),g.nearDistance.value=I.shadow.camera.near,g.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zy(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(I,C){let T=C.program;n.uniformBlockBinding(I,T)}function l(I,C){let T=s[I.id];T===void 0&&(_(I),T=h(I),s[I.id]=T,I.addEventListener("dispose",g));let Y=C.program;n.updateUBOMapping(I,Y);let O=t.render.frame;r[I.id]!==O&&(f(I),r[I.id]=O)}function h(I){let C=d();I.__bindingPointIndex=C;let T=i.createBuffer(),Y=I.__size,O=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,Y,O),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,T),T}function d(){for(let I=0;I<a;I++)if(o.indexOf(I)===-1)return o.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(I){let C=s[I.id],T=I.uniforms,Y=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let O=0,F=T.length;O<F;O++){let z=Array.isArray(T[O])?T[O]:[T[O]];for(let R=0,E=z.length;R<E;R++){let L=z[R];if(x(L,O,R,Y)===!0){let J=L.__offset,Z=Array.isArray(L.value)?L.value:[L.value],et=0;for(let U=0;U<Z.length;U++){let q=Z[U],nt=S(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,J+et,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,et),et+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,J,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function x(I,C,T,Y){let O=I.value,F=C+"_"+T;if(Y[F]===void 0)return typeof O=="number"||typeof O=="boolean"?Y[F]=O:Y[F]=O.clone(),!0;{let z=Y[F];if(typeof O=="number"||typeof O=="boolean"){if(z!==O)return Y[F]=O,!0}else if(z.equals(O)===!1)return z.copy(O),!0}return!1}function _(I){let C=I.uniforms,T=0,Y=16;for(let F=0,z=C.length;F<z;F++){let R=Array.isArray(C[F])?C[F]:[C[F]];for(let E=0,L=R.length;E<L;E++){let J=R[E],Z=Array.isArray(J.value)?J.value:[J.value];for(let et=0,U=Z.length;et<U;et++){let q=Z[et],nt=S(q),K=T%Y,Mt=K%nt.boundary,xt=K+Mt;T+=Mt,xt!==0&&Y-xt<nt.storage&&(T+=Y-xt),J.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=T,T+=nt.storage}}}let O=T%Y;return O>0&&(T+=Y-O),I.__size=T,I.__cache={},this}function S(I){let C={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(C.boundary=4,C.storage=4):I.isVector2?(C.boundary=8,C.storage=8):I.isVector3||I.isColor?(C.boundary=16,C.storage=12):I.isVector4?(C.boundary=16,C.storage=16):I.isMatrix3?(C.boundary=48,C.storage=48):I.isMatrix4?(C.boundary=64,C.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),C}function g(I){let C=I.target;C.removeEventListener("dispose",g);let T=o.indexOf(C.__bindingPointIndex);o.splice(T,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function u(){for(let I in s)i.deleteBuffer(s[I]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var dc=class{constructor(t={}){let{canvas:e=t0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let _=new Uint32Array(4),S=new Int32Array(4),g=null,u=null,I=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zn,this.toneMapping=Ls,this.toneMappingExposure=1;let T=this,Y=!1,O=0,F=0,z=null,R=-1,E=null,L=new ze,J=new ze,Z=null,et=new le(0),U=0,q=e.width,nt=e.height,K=1,Mt=null,xt=null,Ft=new ze(0,0,q,nt),mt=new ze(0,0,q,nt),ie=!1,at=new Oo,gt=!1,Lt=!1,Ct=new Ye,jt=new Ye,te=new H,Ee=new ze,on={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function Gt(){return z===null?K:1}let V=n;function Rn(M,W){return e.getContext(M,W)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),V===null){let W="webgl2";if(V=Rn(W,M),V===null)throw Rn(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let se,Pe,ae,sn,Ut,A,b,j,ft,St,dt,Zt,zt,Wt,De,Tt,qt,ce,pe,Xt,Ie,_e,Me,N;function ht(){se=new uv(V),se.init(),_e=new Gy(V,se),Pe=new rv(V,se,t,_e),ae=new zy(V,se),Pe.reverseDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),sn=new pv(V),Ut=new Ay,A=new Hy(V,se,ae,Ut,Pe,_e,sn),b=new av(T),j=new hv(T),ft=new M0(V),Me=new iv(V,ft),St=new dv(V,ft,sn,Me),dt=new gv(V,St,ft,sn),pe=new mv(V,Pe,A),Tt=new ov(Ut),Zt=new Ty(T,b,j,se,Pe,Me,Tt),zt=new Ky(T,Ut),Wt=new Cy,De=new Ny(se),ce=new nv(T,b,j,ae,dt,x,c),qt=new By(T,dt,Pe),N=new Zy(V,sn,Pe,ae),Xt=new sv(V,se,sn),Ie=new fv(V,se,sn),sn.programs=Zt.programs,T.capabilities=Pe,T.extensions=se,T.properties=Ut,T.renderLists=Wt,T.shadowMap=qt,T.state=ae,T.info=sn}ht();let $=new cu(T,V);this.xr=$,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let M=se.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=se.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(M){M!==void 0&&(K=M,this.setSize(q,nt,!1))},this.getSize=function(M){return M.set(q,nt)},this.setSize=function(M,W,st=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=M,nt=W,e.width=Math.floor(M*K),e.height=Math.floor(W*K),st===!0&&(e.style.width=M+"px",e.style.height=W+"px"),this.setViewport(0,0,M,W)},this.getDrawingBufferSize=function(M){return M.set(q*K,nt*K).floor()},this.setDrawingBufferSize=function(M,W,st){q=M,nt=W,K=st,e.width=Math.floor(M*st),e.height=Math.floor(W*st),this.setViewport(0,0,M,W)},this.getCurrentViewport=function(M){return M.copy(L)},this.getViewport=function(M){return M.copy(Ft)},this.setViewport=function(M,W,st,it){M.isVector4?Ft.set(M.x,M.y,M.z,M.w):Ft.set(M,W,st,it),ae.viewport(L.copy(Ft).multiplyScalar(K).round())},this.getScissor=function(M){return M.copy(mt)},this.setScissor=function(M,W,st,it){M.isVector4?mt.set(M.x,M.y,M.z,M.w):mt.set(M,W,st,it),ae.scissor(J.copy(mt).multiplyScalar(K).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(M){ae.setScissorTest(ie=M)},this.setOpaqueSort=function(M){Mt=M},this.setTransparentSort=function(M){xt=M},this.getClearColor=function(M){return M.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor.apply(ce,arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha.apply(ce,arguments)},this.clear=function(M=!0,W=!0,st=!0){let it=0;if(M){let X=!1;if(z!==null){let bt=z.texture.format;X=bt===Pu||bt===Cu||bt===Ru}if(X){let bt=z.texture.type,kt=bt===cs||bt===rr||bt===Uo||bt===eo||bt===wu||bt===Tu,Yt=ce.getClearColor(),Kt=ce.getClearAlpha(),xe=Yt.r,ve=Yt.g,ee=Yt.b;kt?(_[0]=xe,_[1]=ve,_[2]=ee,_[3]=Kt,V.clearBufferuiv(V.COLOR,0,_)):(S[0]=xe,S[1]=ve,S[2]=ee,S[3]=Kt,V.clearBufferiv(V.COLOR,0,S))}else it|=V.COLOR_BUFFER_BIT}W&&(it|=V.DEPTH_BUFFER_BIT),st&&(it|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Wt.dispose(),De.dispose(),Ut.dispose(),b.dispose(),j.dispose(),dt.dispose(),Me.dispose(),N.dispose(),Zt.dispose(),$.dispose(),$.removeEventListener("sessionstart",ks),$.removeEventListener("sessionend",fr),Xi.stop()};function ut(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Y=!0}function Vt(){console.log("THREE.WebGLRenderer: Context Restored."),Y=!1;let M=sn.autoReset,W=qt.enabled,st=qt.autoUpdate,it=qt.needsUpdate,X=qt.type;ht(),sn.autoReset=M,qt.enabled=W,qt.autoUpdate=st,qt.needsUpdate=it,qt.type=X}function Pt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ue(M){let W=M.target;W.removeEventListener("dispose",ue),He(W)}function He(M){Qe(M),Ut.remove(M)}function Qe(M){let W=Ut.get(M).programs;W!==void 0&&(W.forEach(function(st){Zt.releaseProgram(st)}),M.isShaderMaterial&&Zt.releaseShaderCache(M))}this.renderBufferDirect=function(M,W,st,it,X,bt){W===null&&(W=on);let kt=X.isMesh&&X.matrixWorld.determinant()<0,Yt=Wc(M,W,st,it,X);ae.setMaterial(it,kt);let Kt=st.index,xe=1;if(it.wireframe===!0){if(Kt=St.getWireframeAttribute(st),Kt===void 0)return;xe=2}let ve=st.drawRange,ee=st.attributes.position,Ue=ve.start*xe,Ke=(ve.start+ve.count)*xe;bt!==null&&(Ue=Math.max(Ue,bt.start*xe),Ke=Math.min(Ke,(bt.start+bt.count)*xe)),Kt!==null?(Ue=Math.max(Ue,0),Ke=Math.min(Ke,Kt.count)):ee!=null&&(Ue=Math.max(Ue,0),Ke=Math.min(Ke,ee.count));let Ze=Ke-Ue;if(Ze<0||Ze===1/0)return;Me.setup(X,it,Yt,st,Kt);let bn,Be=Xt;if(Kt!==null&&(bn=ft.get(Kt),Be=Ie,Be.setIndex(bn)),X.isMesh)it.wireframe===!0?(ae.setLineWidth(it.wireframeLinewidth*Gt()),Be.setMode(V.LINES)):Be.setMode(V.TRIANGLES);else if(X.isLine){let $t=it.linewidth;$t===void 0&&($t=1),ae.setLineWidth($t*Gt()),X.isLineSegments?Be.setMode(V.LINES):X.isLineLoop?Be.setMode(V.LINE_LOOP):Be.setMode(V.LINE_STRIP)}else X.isPoints?Be.setMode(V.POINTS):X.isSprite&&Be.setMode(V.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Be.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))Be.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let $t=X._multiDrawStarts,ai=X._multiDrawCounts,Oe=X._multiDrawCount,Qn=Kt?ft.get(Kt).bytesPerElement:1,ds=Ut.get(it).currentProgram.getUniforms();for(let mn=0;mn<Oe;mn++)ds.setValue(V,"_gl_DrawID",mn),Be.render($t[mn]/Qn,ai[mn])}else if(X.isInstancedMesh)Be.renderInstances(Ue,Ze,X.count);else if(st.isInstancedBufferGeometry){let $t=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,ai=Math.min(st.instanceCount,$t);Be.renderInstances(Ue,Ze,ai)}else Be.render(Ue,Ze)};function de(M,W,st){M.transparent===!0&&M.side===Li&&M.forceSinglePass===!1?(M.side=Hn,M.needsUpdate=!0,gr(M,W,st),M.side=Ds,M.needsUpdate=!0,gr(M,W,st),M.side=Li):gr(M,W,st)}this.compile=function(M,W,st=null){st===null&&(st=M),u=De.get(st),u.init(W),C.push(u),st.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(u.pushLight(X),X.castShadow&&u.pushShadow(X))}),M!==st&&M.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(u.pushLight(X),X.castShadow&&u.pushShadow(X))}),u.setupLights();let it=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let bt=X.material;if(bt)if(Array.isArray(bt))for(let kt=0;kt<bt.length;kt++){let Yt=bt[kt];de(Yt,st,X),it.add(Yt)}else de(bt,st,X),it.add(bt)}),C.pop(),u=null,it},this.compileAsync=function(M,W,st=null){let it=this.compile(M,W,st);return new Promise(X=>{function bt(){if(it.forEach(function(kt){Ut.get(kt).currentProgram.isReady()&&it.delete(kt)}),it.size===0){X(M);return}setTimeout(bt,10)}se.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Ge=null;function jn(M){Ge&&Ge(M)}function ks(){Xi.stop()}function fr(){Xi.start()}let Xi=new yp;Xi.setAnimationLoop(jn),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(M){Ge=M,$.setAnimationLoop(M),M===null?Xi.stop():Xi.start()},$.addEventListener("sessionstart",ks),$.addEventListener("sessionend",fr),this.render=function(M,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(W),W=$.getCamera()),M.isScene===!0&&M.onBeforeRender(T,M,W,z),u=De.get(M,C.length),u.init(W),C.push(u),jt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),at.setFromProjectionMatrix(jt),Lt=this.localClippingEnabled,gt=Tt.init(this.clippingPlanes,Lt),g=Wt.get(M,I.length),g.init(),I.push(g),$.enabled===!0&&$.isPresenting===!0){let bt=T.xr.getDepthSensingMesh();bt!==null&&pr(bt,W,-1/0,T.sortObjects)}pr(M,W,0,T.sortObjects),g.finish(),T.sortObjects===!0&&g.sort(Mt,xt),Bt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Bt&&ce.addToRenderList(g,M),this.info.render.frame++,gt===!0&&Tt.beginShadows();let st=u.state.shadowsArray;qt.render(st,M,W),gt===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=g.opaque,X=g.transmissive;if(u.setupLights(),W.isArrayCamera){let bt=W.cameras;if(X.length>0)for(let kt=0,Yt=bt.length;kt<Yt;kt++){let Kt=bt[kt];Wo(it,X,M,Kt)}Bt&&ce.render(M);for(let kt=0,Yt=bt.length;kt<Yt;kt++){let Kt=bt[kt];mr(g,M,Kt,Kt.viewport)}}else X.length>0&&Wo(it,X,M,W),Bt&&ce.render(M),mr(g,M,W);z!==null&&(A.updateMultisampleRenderTarget(z),A.updateRenderTargetMipmap(z)),M.isScene===!0&&M.onAfterRender(T,M,W),Me.resetDefaultState(),R=-1,E=null,C.pop(),C.length>0?(u=C[C.length-1],gt===!0&&Tt.setGlobalState(T.clippingPlanes,u.state.camera)):u=null,I.pop(),I.length>0?g=I[I.length-1]:g=null};function pr(M,W,st,it){if(M.visible===!1)return;if(M.layers.test(W.layers)){if(M.isGroup)st=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(W);else if(M.isLight)u.pushLight(M),M.castShadow&&u.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||at.intersectsSprite(M)){it&&Ee.setFromMatrixPosition(M.matrixWorld).applyMatrix4(jt);let kt=dt.update(M),Yt=M.material;Yt.visible&&g.push(M,kt,Yt,st,Ee.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||at.intersectsObject(M))){let kt=dt.update(M),Yt=M.material;if(it&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ee.copy(M.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),Ee.copy(kt.boundingSphere.center)),Ee.applyMatrix4(M.matrixWorld).applyMatrix4(jt)),Array.isArray(Yt)){let Kt=kt.groups;for(let xe=0,ve=Kt.length;xe<ve;xe++){let ee=Kt[xe],Ue=Yt[ee.materialIndex];Ue&&Ue.visible&&g.push(M,kt,Ue,st,Ee.z,ee)}}else Yt.visible&&g.push(M,kt,Yt,st,Ee.z,null)}}let bt=M.children;for(let kt=0,Yt=bt.length;kt<Yt;kt++)pr(bt[kt],W,st,it)}function mr(M,W,st,it){let X=M.opaque,bt=M.transmissive,kt=M.transparent;u.setupLightsView(st),gt===!0&&Tt.setGlobalState(T.clippingPlanes,st),it&&ae.viewport(L.copy(it)),X.length>0&&zs(X,W,st),bt.length>0&&zs(bt,W,st),kt.length>0&&zs(kt,W,st),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Wo(M,W,st,it){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[it.id]===void 0&&(u.state.transmissionRenderTarget[it.id]=new ls(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?ko:cs,minFilter:ss,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ke.workingColorSpace}));let bt=u.state.transmissionRenderTarget[it.id],kt=it.viewport||L;bt.setSize(kt.z,kt.w);let Yt=T.getRenderTarget();T.setRenderTarget(bt),T.getClearColor(et),U=T.getClearAlpha(),U<1&&T.setClearColor(16777215,.5),T.clear(),Bt&&ce.render(st);let Kt=T.toneMapping;T.toneMapping=Ls;let xe=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),u.setupLightsView(it),gt===!0&&Tt.setGlobalState(T.clippingPlanes,it),zs(M,st,it),A.updateMultisampleRenderTarget(bt),A.updateRenderTargetMipmap(bt),se.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let ee=0,Ue=W.length;ee<Ue;ee++){let Ke=W[ee],Ze=Ke.object,bn=Ke.geometry,Be=Ke.material,$t=Ke.group;if(Be.side===Li&&Ze.layers.test(it.layers)){let ai=Be.side;Be.side=Hn,Be.needsUpdate=!0,lo(Ze,st,it,bn,Be,$t),Be.side=ai,Be.needsUpdate=!0,ve=!0}}ve===!0&&(A.updateMultisampleRenderTarget(bt),A.updateRenderTargetMipmap(bt))}T.setRenderTarget(Yt),T.setClearColor(et,U),xe!==void 0&&(it.viewport=xe),T.toneMapping=Kt}function zs(M,W,st){let it=W.isScene===!0?W.overrideMaterial:null;for(let X=0,bt=M.length;X<bt;X++){let kt=M[X],Yt=kt.object,Kt=kt.geometry,xe=it===null?kt.material:it,ve=kt.group;Yt.layers.test(st.layers)&&lo(Yt,W,st,Kt,xe,ve)}}function lo(M,W,st,it,X,bt){M.onBeforeRender(T,W,st,it,X,bt),M.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(T,W,st,it,M,bt),X.transparent===!0&&X.side===Li&&X.forceSinglePass===!1?(X.side=Hn,X.needsUpdate=!0,T.renderBufferDirect(st,W,it,X,M,bt),X.side=Ds,X.needsUpdate=!0,T.renderBufferDirect(st,W,it,X,M,bt),X.side=Li):T.renderBufferDirect(st,W,it,X,M,bt),M.onAfterRender(T,W,st,it,X,bt)}function gr(M,W,st){W.isScene!==!0&&(W=on);let it=Ut.get(M),X=u.state.lights,bt=u.state.shadowsArray,kt=X.state.version,Yt=Zt.getParameters(M,X.state,bt,W,st),Kt=Zt.getProgramCacheKey(Yt),xe=it.programs;it.environment=M.isMeshStandardMaterial?W.environment:null,it.fog=W.fog,it.envMap=(M.isMeshStandardMaterial?j:b).get(M.envMap||it.environment),it.envMapRotation=it.environment!==null&&M.envMap===null?W.environmentRotation:M.envMapRotation,xe===void 0&&(M.addEventListener("dispose",ue),xe=new Map,it.programs=xe);let ve=xe.get(Kt);if(ve!==void 0){if(it.currentProgram===ve&&it.lightsStateVersion===kt)return Vs(M,Yt),ve}else Yt.uniforms=Zt.getUniforms(M),M.onBeforeCompile(Yt,T),ve=Zt.acquireProgram(Yt,Kt),xe.set(Kt,ve),it.uniforms=Yt.uniforms;let ee=it.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ee.clippingPlanes=Tt.uniform),Vs(M,Yt),it.needsLights=Xo(M),it.lightsStateVersion=kt,it.needsLights&&(ee.ambientLightColor.value=X.state.ambient,ee.lightProbe.value=X.state.probe,ee.directionalLights.value=X.state.directional,ee.directionalLightShadows.value=X.state.directionalShadow,ee.spotLights.value=X.state.spot,ee.spotLightShadows.value=X.state.spotShadow,ee.rectAreaLights.value=X.state.rectArea,ee.ltc_1.value=X.state.rectAreaLTC1,ee.ltc_2.value=X.state.rectAreaLTC2,ee.pointLights.value=X.state.point,ee.pointLightShadows.value=X.state.pointShadow,ee.hemisphereLights.value=X.state.hemi,ee.directionalShadowMap.value=X.state.directionalShadowMap,ee.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ee.spotShadowMap.value=X.state.spotShadowMap,ee.spotLightMatrix.value=X.state.spotLightMatrix,ee.spotLightMap.value=X.state.spotLightMap,ee.pointShadowMap.value=X.state.pointShadowMap,ee.pointShadowMatrix.value=X.state.pointShadowMatrix),it.currentProgram=ve,it.uniformsList=null,ve}function ho(M){if(M.uniformsList===null){let W=M.currentProgram.getUniforms();M.uniformsList=Jr.seqWithValue(W.seq,M.uniforms)}return M.uniformsList}function Vs(M,W){let st=Ut.get(M);st.outputColorSpace=W.outputColorSpace,st.batching=W.batching,st.batchingColor=W.batchingColor,st.instancing=W.instancing,st.instancingColor=W.instancingColor,st.instancingMorph=W.instancingMorph,st.skinning=W.skinning,st.morphTargets=W.morphTargets,st.morphNormals=W.morphNormals,st.morphColors=W.morphColors,st.morphTargetsCount=W.morphTargetsCount,st.numClippingPlanes=W.numClippingPlanes,st.numIntersection=W.numClipIntersection,st.vertexAlphas=W.vertexAlphas,st.vertexTangents=W.vertexTangents,st.toneMapping=W.toneMapping}function Wc(M,W,st,it,X){W.isScene!==!0&&(W=on),A.resetTextureUnits();let bt=W.fog,kt=it.isMeshStandardMaterial?W.environment:null,Yt=z===null?T.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ro,Kt=(it.isMeshStandardMaterial?j:b).get(it.envMap||kt),xe=it.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,ve=!!st.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),ee=!!st.morphAttributes.position,Ue=!!st.morphAttributes.normal,Ke=!!st.morphAttributes.color,Ze=Ls;it.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ze=T.toneMapping);let bn=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Be=bn!==void 0?bn.length:0,$t=Ut.get(it),ai=u.state.lights;if(gt===!0&&(Lt===!0||M!==E)){let gn=M===E&&it.id===R;Tt.setState(it,M,gn)}let Oe=!1;it.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==ai.state.version||$t.outputColorSpace!==Yt||X.isBatchedMesh&&$t.batching===!1||!X.isBatchedMesh&&$t.batching===!0||X.isBatchedMesh&&$t.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&$t.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&$t.instancing===!1||!X.isInstancedMesh&&$t.instancing===!0||X.isSkinnedMesh&&$t.skinning===!1||!X.isSkinnedMesh&&$t.skinning===!0||X.isInstancedMesh&&$t.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&$t.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&$t.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&$t.instancingMorph===!1&&X.morphTexture!==null||$t.envMap!==Kt||it.fog===!0&&$t.fog!==bt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==Tt.numPlanes||$t.numIntersection!==Tt.numIntersection)||$t.vertexAlphas!==xe||$t.vertexTangents!==ve||$t.morphTargets!==ee||$t.morphNormals!==Ue||$t.morphColors!==Ke||$t.toneMapping!==Ze||$t.morphTargetsCount!==Be)&&(Oe=!0):(Oe=!0,$t.__version=it.version);let Qn=$t.currentProgram;Oe===!0&&(Qn=gr(it,W,X));let ds=!1,mn=!1,qi=!1,rn=Qn.getUniforms(),Cn=$t.uniforms;if(ae.useProgram(Qn.program)&&(ds=!0,mn=!0,qi=!0),it.id!==R&&(R=it.id,mn=!0),ds||E!==M){ae.buffers.depth.getReversed()?(Ct.copy(M.projectionMatrix),n0(Ct),i0(Ct),rn.setValue(V,"projectionMatrix",Ct)):rn.setValue(V,"projectionMatrix",M.projectionMatrix),rn.setValue(V,"viewMatrix",M.matrixWorldInverse);let ci=rn.map.cameraPosition;ci!==void 0&&ci.setValue(V,te.setFromMatrixPosition(M.matrixWorld)),Pe.logarithmicDepthBuffer&&rn.setValue(V,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&rn.setValue(V,"isOrthographic",M.isOrthographicCamera===!0),E!==M&&(E=M,mn=!0,qi=!0)}if(X.isSkinnedMesh){rn.setOptional(V,X,"bindMatrix"),rn.setOptional(V,X,"bindMatrixInverse");let gn=X.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),rn.setValue(V,"boneTexture",gn.boneTexture,A))}X.isBatchedMesh&&(rn.setOptional(V,X,"batchingTexture"),rn.setValue(V,"batchingTexture",X._matricesTexture,A),rn.setOptional(V,X,"batchingIdTexture"),rn.setValue(V,"batchingIdTexture",X._indirectTexture,A),rn.setOptional(V,X,"batchingColorTexture"),X._colorsTexture!==null&&rn.setValue(V,"batchingColorTexture",X._colorsTexture,A));let Hs=st.morphAttributes;if((Hs.position!==void 0||Hs.normal!==void 0||Hs.color!==void 0)&&pe.update(X,st,Qn),(mn||$t.receiveShadow!==X.receiveShadow)&&($t.receiveShadow=X.receiveShadow,rn.setValue(V,"receiveShadow",X.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Cn.envMap.value=Kt,Cn.flipEnvMap.value=Kt.isCubeTexture&&Kt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&W.environment!==null&&(Cn.envMapIntensity.value=W.environmentIntensity),mn&&(rn.setValue(V,"toneMappingExposure",T.toneMappingExposure),$t.needsLights&&wi(Cn,qi),bt&&it.fog===!0&&zt.refreshFogUniforms(Cn,bt),zt.refreshMaterialUniforms(Cn,it,K,nt,u.state.transmissionRenderTarget[M.id]),Jr.upload(V,ho($t),Cn,A)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Jr.upload(V,ho($t),Cn,A),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&rn.setValue(V,"center",X.center),rn.setValue(V,"modelViewMatrix",X.modelViewMatrix),rn.setValue(V,"normalMatrix",X.normalMatrix),rn.setValue(V,"modelMatrix",X.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let gn=it.uniformsGroups;for(let ci=0,ti=gn.length;ci<ti;ci++){let qo=gn[ci];N.update(qo,Qn),N.bind(qo,Qn)}}return Qn}function wi(M,W){M.ambientLightColor.needsUpdate=W,M.lightProbe.needsUpdate=W,M.directionalLights.needsUpdate=W,M.directionalLightShadows.needsUpdate=W,M.pointLights.needsUpdate=W,M.pointLightShadows.needsUpdate=W,M.spotLights.needsUpdate=W,M.spotLightShadows.needsUpdate=W,M.rectAreaLights.needsUpdate=W,M.hemisphereLights.needsUpdate=W}function Xo(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(M,W,st){Ut.get(M.texture).__webglTexture=W,Ut.get(M.depthTexture).__webglTexture=st;let it=Ut.get(M);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=st===void 0,it.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,W){let st=Ut.get(M);st.__webglFramebuffer=W,st.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(M,W=0,st=0){z=M,O=W,F=st;let it=!0,X=null,bt=!1,kt=!1;if(M){let Kt=Ut.get(M);if(Kt.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(V.FRAMEBUFFER,null),it=!1;else if(Kt.__webglFramebuffer===void 0)A.setupRenderTarget(M);else if(Kt.__hasExternalTextures)A.rebindTextures(M,Ut.get(M.texture).__webglTexture,Ut.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ee=M.depthTexture;if(Kt.__boundDepthTexture!==ee){if(ee!==null&&Ut.has(ee)&&(M.width!==ee.image.width||M.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(M)}}let xe=M.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(kt=!0);let ve=Ut.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ve[W])?X=ve[W][st]:X=ve[W],bt=!0):M.samples>0&&A.useMultisampledRTT(M)===!1?X=Ut.get(M).__webglMultisampledFramebuffer:Array.isArray(ve)?X=ve[st]:X=ve,L.copy(M.viewport),J.copy(M.scissor),Z=M.scissorTest}else L.copy(Ft).multiplyScalar(K).floor(),J.copy(mt).multiplyScalar(K).floor(),Z=ie;if(ae.bindFramebuffer(V.FRAMEBUFFER,X)&&it&&ae.drawBuffers(M,X),ae.viewport(L),ae.scissor(J),ae.setScissorTest(Z),bt){let Kt=Ut.get(M.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,Kt.__webglTexture,st)}else if(kt){let Kt=Ut.get(M.texture),xe=W||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Kt.__webglTexture,st||0,xe)}R=-1},this.readRenderTargetPixels=function(M,W,st,it,X,bt,kt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=Ut.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&kt!==void 0&&(Yt=Yt[kt]),Yt){ae.bindFramebuffer(V.FRAMEBUFFER,Yt);try{let Kt=M.texture,xe=Kt.format,ve=Kt.type;if(!Pe.textureFormatReadable(xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=M.width-it&&st>=0&&st<=M.height-X&&V.readPixels(W,st,it,X,_e.convert(xe),_e.convert(ve),bt)}finally{let Kt=z!==null?Ut.get(z).__webglFramebuffer:null;ae.bindFramebuffer(V.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(M,W,st,it,X,bt,kt){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=Ut.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&kt!==void 0&&(Yt=Yt[kt]),Yt){let Kt=M.texture,xe=Kt.format,ve=Kt.type;if(!Pe.textureFormatReadable(xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=M.width-it&&st>=0&&st<=M.height-X){ae.bindFramebuffer(V.FRAMEBUFFER,Yt);let ee=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ee),V.bufferData(V.PIXEL_PACK_BUFFER,bt.byteLength,V.STREAM_READ),V.readPixels(W,st,it,X,_e.convert(xe),_e.convert(ve),0);let Ue=z!==null?Ut.get(z).__webglFramebuffer:null;ae.bindFramebuffer(V.FRAMEBUFFER,Ue);let Ke=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await e0(V,Ke,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ee),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,bt),V.deleteBuffer(ee),V.deleteSync(Ke),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,W=null,st=0){M.isTexture!==!0&&(Co("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,M=arguments[1]);let it=Math.pow(2,-st),X=Math.floor(M.image.width*it),bt=Math.floor(M.image.height*it),kt=W!==null?W.x:0,Yt=W!==null?W.y:0;A.setTexture2D(M,0),V.copyTexSubImage2D(V.TEXTURE_2D,st,0,0,kt,Yt,X,bt),ae.unbindTexture()},this.copyTextureToTexture=function(M,W,st=null,it=null,X=0){M.isTexture!==!0&&(Co("WebGLRenderer: copyTextureToTexture function signature has changed."),it=arguments[0]||null,M=arguments[1],W=arguments[2],X=arguments[3]||0,st=null);let bt,kt,Yt,Kt,xe,ve,ee,Ue,Ke,Ze=M.isCompressedTexture?M.mipmaps[X]:M.image;st!==null?(bt=st.max.x-st.min.x,kt=st.max.y-st.min.y,Yt=st.isBox3?st.max.z-st.min.z:1,Kt=st.min.x,xe=st.min.y,ve=st.isBox3?st.min.z:0):(bt=Ze.width,kt=Ze.height,Yt=Ze.depth||1,Kt=0,xe=0,ve=0),it!==null?(ee=it.x,Ue=it.y,Ke=it.z):(ee=0,Ue=0,Ke=0);let bn=_e.convert(W.format),Be=_e.convert(W.type),$t;W.isData3DTexture?(A.setTexture3D(W,0),$t=V.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(A.setTexture2DArray(W,0),$t=V.TEXTURE_2D_ARRAY):(A.setTexture2D(W,0),$t=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,W.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,W.unpackAlignment);let ai=V.getParameter(V.UNPACK_ROW_LENGTH),Oe=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Qn=V.getParameter(V.UNPACK_SKIP_PIXELS),ds=V.getParameter(V.UNPACK_SKIP_ROWS),mn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ze.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ze.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Kt),V.pixelStorei(V.UNPACK_SKIP_ROWS,xe),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ve);let qi=M.isDataArrayTexture||M.isData3DTexture,rn=W.isDataArrayTexture||W.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let Cn=Ut.get(M),Hs=Ut.get(W),gn=Ut.get(Cn.__renderTarget),ci=Ut.get(Hs.__renderTarget);ae.bindFramebuffer(V.READ_FRAMEBUFFER,gn.__webglFramebuffer),ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,ci.__webglFramebuffer);for(let ti=0;ti<Yt;ti++)qi&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ut.get(M).__webglTexture,X,ve+ti),M.isDepthTexture?(rn&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ut.get(W).__webglTexture,X,Ke+ti),V.blitFramebuffer(Kt,xe,bt,kt,ee,Ue,bt,kt,V.DEPTH_BUFFER_BIT,V.NEAREST)):rn?V.copyTexSubImage3D($t,X,ee,Ue,Ke+ti,Kt,xe,bt,kt):V.copyTexSubImage2D($t,X,ee,Ue,Ke+ti,Kt,xe,bt,kt);ae.bindFramebuffer(V.READ_FRAMEBUFFER,null),ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else rn?M.isDataTexture||M.isData3DTexture?V.texSubImage3D($t,X,ee,Ue,Ke,bt,kt,Yt,bn,Be,Ze.data):W.isCompressedArrayTexture?V.compressedTexSubImage3D($t,X,ee,Ue,Ke,bt,kt,Yt,bn,Ze.data):V.texSubImage3D($t,X,ee,Ue,Ke,bt,kt,Yt,bn,Be,Ze):M.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,X,ee,Ue,bt,kt,bn,Be,Ze.data):M.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,X,ee,Ue,Ze.width,Ze.height,bn,Ze.data):V.texSubImage2D(V.TEXTURE_2D,X,ee,Ue,bt,kt,bn,Be,Ze);V.pixelStorei(V.UNPACK_ROW_LENGTH,ai),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Oe),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Qn),V.pixelStorei(V.UNPACK_SKIP_ROWS,ds),V.pixelStorei(V.UNPACK_SKIP_IMAGES,mn),X===0&&W.generateMipmaps&&V.generateMipmap($t),ae.unbindTexture()},this.copyTextureToTexture3D=function(M,W,st=null,it=null,X=0){return M.isTexture!==!0&&(Co("WebGLRenderer: copyTextureToTexture3D function signature has changed."),st=arguments[0]||null,it=arguments[1]||null,M=arguments[2],W=arguments[3],X=arguments[4]||0),Co('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,W,st,it,X)},this.initRenderTarget=function(M){Ut.get(M).__webglFramebuffer===void 0&&A.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?A.setTextureCube(M,0):M.isData3DTexture?A.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?A.setTexture2DArray(M,0):A.setTexture2D(M,0),ae.unbindTexture()},this.resetState=function(){O=0,F=0,z=null,ae.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ke._getDrawingBufferColorSpace(t),e.unpackColorSpace=ke._getUnpackColorSpace()}};var fc=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new le(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},pc=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},mc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qh,this.updateRanges=[],this.version=0,this.uuid=os()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=os()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=os()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yn=new H,Ei=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Yn.fromBufferAttribute(this,e),Yn.applyMatrix4(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Yn.fromBufferAttribute(this,e),Yn.applyNormalMatrix(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Yn.fromBufferAttribute(this,e),Yn.transformDirection(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ui(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array),r=je(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Fo=class extends hs{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hr,Eo=new H,Gr=new H,Wr=new H,Xr=new Se,wo=new Se,wp=new Ye,Ba=new H,To=new H,ka=new H,Yf=new Se,sh=new Se,Kf=new Se,gc=class extends Ln{constructor(t=new Fo){if(super(),this.isSprite=!0,this.type="Sprite",Hr===void 0){Hr=new Dn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mc(e,5);Hr.setIndex([0,1,2,0,2,3]),Hr.setAttribute("position",new Ei(n,3,0,!1)),Hr.setAttribute("uv",new Ei(n,2,3,!1))}this.geometry=Hr,this.material=t,this.center=new Se(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gr.setFromMatrixScale(this.matrixWorld),wp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Wr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gr.multiplyScalar(-Wr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;za(Ba.set(-.5,-.5,0),Wr,o,Gr,s,r),za(To.set(.5,-.5,0),Wr,o,Gr,s,r),za(ka.set(.5,.5,0),Wr,o,Gr,s,r),Yf.set(0,0),sh.set(1,0),Kf.set(1,1);let a=t.ray.intersectTriangle(Ba,To,ka,!1,Eo);if(a===null&&(za(To.set(-.5,.5,0),Wr,o,Gr,s,r),sh.set(0,1),a=t.ray.intersectTriangle(Ba,ka,To,!1,Eo),a===null))return;let c=t.ray.origin.distanceTo(Eo);c<t.near||c>t.far||e.push({distance:c,point:Eo.clone(),uv:Cs.getInterpolation(Eo,Ba,To,ka,Yf,sh,Kf,new Se),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function za(i,t,e,n,s,r){Xr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(wo.x=r*Xr.x-s*Xr.y,wo.y=s*Xr.x+r*Xr.y):wo.copy(Xr),i.copy(t),i.x+=wo.x,i.y+=wo.y,i.applyMatrix4(wp)}var Bo=class extends Gn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=gi,h=gi,d,f){super(null,o,a,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xc=class extends wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qr=new Ye,Zf=new Ye,Va=[],$f=new ri,$y=new Ye,Ao=new pn,Ro=new bi,_c=class extends pn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$y)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qr),$f.copy(t.boundingBox).applyMatrix4(qr),this.boundingBox.union($f)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qr),Ro.copy(t.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(Ro)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(n),t.ray.intersectsSphere(Ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qr),Zf.multiplyMatrices(n,qr),Ao.matrixWorld=Zf,Ao.raycast(t,Va);for(let o=0,a=Va.length;o<a;o++){let c=Va[o];c.instanceId=r,c.object=this,e.push(c)}Va.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bo(new Float32Array(s*this.count),s,this.count,Au,zi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var lu=class extends hs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Jf=new Ye,hu=new nc,Ha=new bi,Ga=new H,vc=class extends Ln{constructor(t=new Dn,e=new lu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,t.ray.intersectsSphere(Ha)===!1)return;Jf.copy(s).invert(),hu.copy(t.ray).applyMatrix4(Jf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),x=Math.min(l.count,o.start+o.count);for(let _=f,S=x;_<S;_++){let g=l.getX(_);Ga.fromBufferAttribute(d,g),jf(Ga,g,c,s,t,e,this)}}else{let f=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let _=f,S=x;_<S;_++)Ga.fromBufferAttribute(d,_),jf(Ga,_,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jf(i,t,e,n,s,r,o){let a=hu.distanceSqToPoint(i);if(a<e){let c=new H;hu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var yc=class extends Gn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mc=class i extends Dn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],x=[],_=0,S=[],g=n/2,u=0;I(),o===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new vn(d,3)),this.setAttribute("normal",new vn(f,3)),this.setAttribute("uv",new vn(x,2));function I(){let T=new H,Y=new H,O=0,F=(e-t)/n;for(let z=0;z<=r;z++){let R=[],E=z/r,L=E*(e-t)+t;for(let J=0;J<=s;J++){let Z=J/s,et=Z*c+a,U=Math.sin(et),q=Math.cos(et);Y.x=L*U,Y.y=-E*n+g,Y.z=L*q,d.push(Y.x,Y.y,Y.z),T.set(U,F,q).normalize(),f.push(T.x,T.y,T.z),x.push(Z,1-E),R.push(_++)}S.push(R)}for(let z=0;z<s;z++)for(let R=0;R<r;R++){let E=S[R][z],L=S[R+1][z],J=S[R+1][z+1],Z=S[R][z+1];(t>0||R!==0)&&(h.push(E,L,Z),O+=3),(e>0||R!==r-1)&&(h.push(L,J,Z),O+=3)}l.addGroup(u,O,0),u+=O}function C(T){let Y=_,O=new Se,F=new H,z=0,R=T===!0?t:e,E=T===!0?1:-1;for(let J=1;J<=s;J++)d.push(0,g*E,0),f.push(0,E,0),x.push(.5,.5),_++;let L=_;for(let J=0;J<=s;J++){let et=J/s*c+a,U=Math.cos(et),q=Math.sin(et);F.x=R*q,F.y=g*E,F.z=R*U,d.push(F.x,F.y,F.z),f.push(0,E,0),O.x=U*.5+.5,O.y=q*.5*E+.5,x.push(O.x,O.y),_++}for(let J=0;J<s;J++){let Z=Y+J,et=L+J;T===!0?h.push(et,et+1,Z):h.push(et+1,et,Z),z+=3}l.addGroup(u,z,T===!0?1:2),u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Sc=class i extends Dn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new H,f=new H,x=[],_=[],S=[],g=[];for(let u=0;u<=n;u++){let I=[],C=u/n,T=0;u===0&&o===0?T=.5/e:u===n&&c===Math.PI&&(T=-.5/e);for(let Y=0;Y<=e;Y++){let O=Y/e;d.x=-t*Math.cos(s+O*r)*Math.sin(o+C*a),d.y=t*Math.cos(o+C*a),d.z=t*Math.sin(s+O*r)*Math.sin(o+C*a),_.push(d.x,d.y,d.z),f.copy(d).normalize(),S.push(f.x,f.y,f.z),g.push(O+T,1-C),I.push(l++)}h.push(I)}for(let u=0;u<n;u++)for(let I=0;I<e;I++){let C=h[u][I+1],T=h[u][I],Y=h[u+1][I],O=h[u+1][I+1];(u!==0||o>0)&&x.push(C,T,O),(u!==n-1||c<Math.PI)&&x.push(T,Y,O)}this.setIndex(x),this.setAttribute("position",new vn(_,3)),this.setAttribute("normal",new vn(S,3)),this.setAttribute("uv",new vn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var bc=class extends Dn{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new H,r=new H;if(t.index!==null){let o=t.attributes.position,a=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let d=c[l],f=d.start,x=d.count;for(let _=f,S=f+x;_<S;_+=3)for(let g=0;g<3;g++){let u=a.getX(_+g),I=a.getX(_+(g+1)%3);s.fromBufferAttribute(o,u),r.fromBufferAttribute(o,I),Qf(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let h=3*a+l,d=3*a+(l+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,d),Qf(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new vn(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Qf(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}var Ec=class extends hs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pp,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Wa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Jy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var so=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uu=class extends so{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$d,endingEnd:$d}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jd:r=t,a=2*e-n;break;case jd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jd:o=t,c=2*n-e;break;case jd:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,x=this._weightNext,_=(n-e)/(s-e),S=_*_,g=S*_,u=-f*g+2*f*S-f*_,I=(1+f)*g+(-1.5-2*f)*S+(-.5+f)*_+1,C=(-1-x)*g+(1.5+x)*S+.5*_,T=x*g-x*S;for(let Y=0;Y!==a;++Y)r[Y]=u*o[h+Y]+I*o[l+Y]+C*o[c+Y]+T*o[d+Y];return r}},du=class extends so{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*h;return r}},fu=class extends so{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ni=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wa(e,this.TimeBufferType),this.values=Wa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wa(t.times,Array),values:Wa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new du(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ja:e=this.InterpolantFactoryMethodDiscrete;break;case Xh:e=this.InterpolantFactoryMethodLinear;break;case Il:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ja;case this.InterpolantFactoryMethodLinear:return Xh;case this.InterpolantFactoryMethodSmooth:return Il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Jy(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Il,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,f=d-n,x=d+n;for(let _=0;_!==n;++_){let S=e[d+_];if(S!==e[f+_]||S!==e[x+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let x=0;x!==n;++x)e[f+x]=e[d+x]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=Xh;var or=class extends Ni{constructor(t,e,n){super(t,e,n)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=Ja;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var pu=class extends Ni{};pu.prototype.ValueTypeName="color";var mu=class extends Ni{};mu.prototype.ValueTypeName="number";var gu=class extends so{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ns.slerpFlat(r,0,o,l-a,o,l,c);return r}},wc=class extends Ni{InterpolantFactoryMethodLinear(t){return new gu(this.times,this.values,this.getValueSize(),t)}};wc.prototype.ValueTypeName="quaternion";wc.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends Ni{constructor(t,e,n){super(t,e,n)}};ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Ja;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var xu=class extends Ni{};xu.prototype.ValueTypeName="vector";var _u=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let x=l[d],_=l[d+1];if(x.global&&(x.lastIndex=0),x.test(h))return _}return null}}},jy=new _u,vu=class{constructor(t){this.manager=t!==void 0?t:jy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};vu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tc=class extends Ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ac=class extends Tc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},rh=new Ye,tp=new H,ep=new H,yu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oo,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;tp.setFromMatrixPosition(t.matrixWorld),e.position.copy(tp),ep.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ep),e.updateMatrixWorld(),rh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Mu=class extends yu{constructor(){super(new lc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rc=class extends Tc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new Mu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Cc=class extends Dn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Du="\\[\\]\\.:\\/",Qy=new RegExp("["+Du+"]","g"),Uu="[^"+Du+"]",tM="[^"+Du.replace("\\.","")+"]",eM=/((?:WC+[\/:])*)/.source.replace("WC",Uu),nM=/(WCOD+)?/.source.replace("WCOD",tM),iM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uu),sM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uu),rM=new RegExp("^"+eM+nM+iM+sM+"$"),oM=["material","materials","bones","map"],Su=class{constructor(t,e,n){let s=n||hn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},hn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qy,"")}static parseTrackName(t){let e=rM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);oM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hn.Composite=Su;hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hn.prototype.GetterByBindingType=[hn.prototype._getValue_direct,hn.prototype._getValue_array,hn.prototype._getValue_arrayElement,hn.prototype._getValue_toArray];hn.prototype.SetterByBindingTypeAndVersioning=[[hn.prototype._setValue_direct,hn.prototype._setValue_direct_setNeedsUpdate,hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_array,hn.prototype._setValue_array_setNeedsUpdate,hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_arrayElement,hn.prototype._setValue_arrayElement_setNeedsUpdate,hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_fromArray,hn.prototype._setValue_fromArray_setNeedsUpdate,hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var CM=new Float32Array(1);var cr=class extends mc{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var np=new H,Xa=new H,Pc=class{constructor(t=new H,e=new H){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){np.subVectors(t,this.start),Xa.subVectors(this.end,this.start);let n=Xa.dot(Xa),r=Xa.dot(np)/n;return e&&(r=Vn(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));var Tp=new ri,Fc=new H,ao=class extends Cc{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new vn(t,3)),this.setAttribute("uv",new vn(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new cr(e,6,1);return this.setAttribute("instanceStart",new Ei(n,3,0)),this.setAttribute("instanceEnd",new Ei(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new cr(e,6,1);return this.setAttribute("instanceColorStart",new Ei(n,3,0)),this.setAttribute("instanceColorEnd",new Ei(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new bc(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Tp.setFromBufferAttribute(e),this.boundingBox.union(Tp))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Fc.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fc)),Fc.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Fc));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};Dt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Se(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};$n.line={uniforms:Uc.merge([Dt.common,Dt.fog,Dt.line]),vertexShader:`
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
		`};var us=class extends oi{static get type(){return"LineMaterial"}constructor(t){super({uniforms:Uc.clone($n.line.uniforms),vertexShader:$n.line.vertexShader,fragmentShader:$n.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Nu=new ze,Ap=new H,Rp=new H,Un=new ze,Nn=new ze,Hi=new ze,Ou=new H,Fu=new Ye,On=new Pc,Cp=new H,Bc=new ri,kc=new bi,Gi=new ze,Wi,lr;function Pp(i,t,e){return Gi.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),Gi.multiplyScalar(1/Gi.w),Gi.x=lr/e.width,Gi.y=lr/e.height,Gi.applyMatrix4(i.projectionMatrixInverse),Gi.multiplyScalar(1/Gi.w),Math.abs(Math.max(Gi.x,Gi.y))}function aM(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,c=o;a<c;a++){On.start.fromBufferAttribute(s,a),On.end.fromBufferAttribute(r,a),On.applyMatrix4(e);let l=new H,h=new H;Wi.distanceSqToSegment(On.start,On.end,h,l),h.distanceTo(l)<lr*.5&&t.push({point:h,pointOnLine:l,distance:Wi.origin.distanceTo(h),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function cM(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,c=a.attributes.instanceStart,l=a.attributes.instanceEnd,h=Math.min(a.instanceCount,c.count),d=-t.near;Wi.at(1,Hi),Hi.w=1,Hi.applyMatrix4(t.matrixWorldInverse),Hi.applyMatrix4(n),Hi.multiplyScalar(1/Hi.w),Hi.x*=r.x/2,Hi.y*=r.y/2,Hi.z=0,Ou.copy(Hi),Fu.multiplyMatrices(t.matrixWorldInverse,o);for(let f=0,x=h;f<x;f++){if(Un.fromBufferAttribute(c,f),Nn.fromBufferAttribute(l,f),Un.w=1,Nn.w=1,Un.applyMatrix4(Fu),Nn.applyMatrix4(Fu),Un.z>d&&Nn.z>d)continue;if(Un.z>d){let C=Un.z-Nn.z,T=(Un.z-d)/C;Un.lerp(Nn,T)}else if(Nn.z>d){let C=Nn.z-Un.z,T=(Nn.z-d)/C;Nn.lerp(Un,T)}Un.applyMatrix4(n),Nn.applyMatrix4(n),Un.multiplyScalar(1/Un.w),Nn.multiplyScalar(1/Nn.w),Un.x*=r.x/2,Un.y*=r.y/2,Nn.x*=r.x/2,Nn.y*=r.y/2,On.start.copy(Un),On.start.z=0,On.end.copy(Nn),On.end.z=0;let S=On.closestPointToPointParameter(Ou,!0);On.at(S,Cp);let g=gp.lerp(Un.z,Nn.z,S),u=g>=-1&&g<=1,I=Ou.distanceTo(Cp)<lr*.5;if(u&&I){On.start.fromBufferAttribute(c,f),On.end.fromBufferAttribute(l,f),On.start.applyMatrix4(o),On.end.applyMatrix4(o);let C=new H,T=new H;Wi.distanceSqToSegment(On.start,On.end,T,C),e.push({point:T,pointOnLine:C,distance:Wi.origin.distanceTo(T),object:i,face:null,faceIndex:f,uv:null,uv1:null})}}}var zc=class extends pn{constructor(t=new ao,e=new us({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,c=e.count;o<c;o++,a+=2)Ap.fromBufferAttribute(e,o),Rp.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Ap.distanceTo(Rp);let r=new cr(s,2,1);return t.setAttribute("instanceDistanceStart",new Ei(r,1,0)),t.setAttribute("instanceDistanceEnd",new Ei(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Wi=t.ray;let o=this.matrixWorld,a=this.geometry,c=this.material;lr=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),kc.copy(a.boundingSphere).applyMatrix4(o);let l;if(n)l=lr*.5;else{let d=Math.max(s.near,kc.distanceToPoint(Wi.origin));l=Pp(s,d,c.resolution)}if(kc.radius+=l,Wi.intersectsSphere(kc)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Bc.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=lr*.5;else{let d=Math.max(s.near,Bc.distanceToPoint(Wi.origin));h=Pp(s,d,c.resolution)}Bc.expandByScalar(h),Wi.intersectsBox(Bc)!==!1&&(n?aM(this,e):cM(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Nu),this.material.uniforms.resolution.value.set(Nu.z,Nu.w))}};var hr=class extends ao{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var zo=class extends zc{constructor(t=new hr,e=new us({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};var he=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),re=(i,t,e)=>{let n=he((e-i)/(t-i));return n*n*(3-2*n)},Bs=i=>(i=he(i),i*i*i*(i*(i*6-15)+10)),yn=(i,t,e)=>i+(t-i)*e,ur=(i,t,e)=>i+(((t-i)%360+540)%360-180)*e,Oi=Math.PI/180,Jn=1.45;function Fe(i,t={},...e){let n=document.createElement(i);for(let[s,r]of Object.entries(t))s==="class"?n.className=r:s==="html"?n.innerHTML=r:n.setAttribute(s,r);for(let s of e)s!=null&&n.append(typeof s=="string"?document.createTextNode(s):s);return n}var lM={bed:'<path d="M3 18V7"/><path d="M3 14h18v4"/><path d="M21 14v-2.5A2.5 2.5 0 0 0 18.5 9H11v5"/><circle cx="7" cy="11.5" r="1.8"/>',arr:'<path d="M5 12h13"/><path d="M13 6l6 6-6 6"/>',dolu:'<path d="M6 9l6 6 6-6"/>',pin:'<path d="M12 21s-6.5-5.7-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 15.3 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.4"/>'},Vo=(i,t,e,n=1.7)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="${e}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none">${lM[i]}</svg>`,Ip=i=>i?[...i.childNodes].filter(t=>t.nodeType===3).map(t=>t.textContent).join("").trim():"";var hM=i=>new URL("./"+i,import.meta.url),uM={colorSpaceConversion:"none",premultiplyAlpha:"none"};async function Bu(i,t=0){try{let e=await fetch(hM(i));if(!e.ok)throw new Error(`${i}: ${e.status}`);return await createImageBitmap(await e.blob(),uM)}catch(e){if(t>=1)throw e;return Bu(i,t+1)}}async function ku(i,t,e){let n=new Float32Array(t*e);return await Promise.all(i.map(async s=>{let r=await Bu(s.src),a=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(t,s.h):Object.assign(document.createElement("canvas"),{width:t,height:s.h})).getContext("2d",{willReadFrequently:!0});a.drawImage(r,0,0),r.close();let c=a.getImageData(0,0,t,s.h).data,l=s.y*t;for(let h=0,d=t*s.h;h<d;h++)n[l+h]=c[h*4]*256+c[h*4+1]})),n}var zu=i=>Bu(i),Vu=i=>JSON.parse(i.dataset.mapa);function dM(i,t,e){let n=new Float32Array(t*e);for(let s=0;s<e;s++)for(let r=0;r<t;r++){let o=0,a=0;for(let c=-1;c<=1;c++){let l=s+c;if(!(l<0||l>=e))for(let h=-1;h<=1;h++){let d=r+h;if(d<0||d>=t)continue;let f=h===0&&c===0?4:h===0||c===0?2:1;o+=i[l*t+d]*f,a+=f}}n[s*t+r]=o/a}return n}function Hu(i,t,e,n,s,r){let o=new Uint8Array(t*e*4),a=new Uint8Array(t*e*4),c=r?dM(i,t,e):i;for(let h=0;h<e;h++){let d=Math.max(h-1,0),f=Math.min(h+1,e-1);for(let x=0;x<t;x++){let _=Math.max(x-1,0),S=Math.min(x+1,t-1),g=h*t+x,u=(c[h*t+S]-c[h*t+_])/((S-_)*n),I=(c[f*t+x]-c[d*t+x])/((f-d)*n),C=-u*Jn,T=-I*Jn,Y=Math.hypot(C,1,T);a[g*4]=(C/Y*.5+.5)*255,a[g*4+1]=(1/Y*.5+.5)*255,a[g*4+2]=(T/Y*.5+.5)*255,a[g*4+3]=255;let O=Math.atan(Math.hypot(u,I)*s)*57.2958,F=c[g];o[g*4]=255*re(700,950,F)*(1-re(1550,1850,F))*re(9,20,O)*.62,o[g*4+1]=255*re(33,46,O)*.7,o[g*4+2]=255*(1-re(950,1250,F))*(1-re(4,10,O))*.8,o[g*4+3]=255}}let l=h=>{let d=new Bo(h,t,e,mi);return d.colorSpace=Di,d.generateMipmaps=!0,d.minFilter=ss,d.magFilter=Si,d.anisotropy=8,d.needsUpdate=!0,d};return{col:l(o),nrm:l(a)}}function Vc(i,t,e,n,s,r){let o=Math.ceil((i-1)/e)+1,a=Math.ceil((t-1)/e)+1,c=new Float32Array(o*a*3),l=new Float32Array(o*a*3),h=new Float32Array(o*a*2);for(let _=0;_<a;_++){let S=Math.min(_*e,t-1);for(let g=0;g<o;g++){let u=Math.min(g*e,i-1),I=_*o+g,[C,T]=r(u,S),Y=n[S*i+u];c[I*3]=C,c[I*3+1]=Y/1e3*Jn,c[I*3+2]=T;let O=(n[S*i+Math.min(u+1,i-1)]-n[S*i+Math.max(u-1,0)])/(2*s),F=(n[Math.min(S+1,t-1)*i+u]-n[Math.max(S-1,0)*i+u])/(2*s),z=Math.hypot(O*Jn,1,F*Jn);l[I*3]=-O*Jn/z,l[I*3+1]=1/z,l[I*3+2]=-F*Jn/z,h[I*2]=(u+.5)/i,h[I*2+1]=(S+.5)/t}}let d=new Uint32Array((o-1)*(a-1)*6),f=0;for(let _=0;_<a-1;_++)for(let S=0;S<o-1;S++){let g=_*o+S,u=g+1,I=g+o,C=I+1;d[f++]=g,d[f++]=I,d[f++]=u,d[f++]=u,d[f++]=I,d[f++]=C}let x=new Dn;return x.setAttribute("position",new wn(c,3)),x.setAttribute("normal",new wn(l,3)),x.setAttribute("uv",new wn(h,2)),x.setIndex(new wn(d,1)),x.computeBoundingSphere(),x}function Gu(i,t,e){let n=new Gn(t);n.flipY=!1,n.colorSpace=Di,n.needsUpdate=!0;let s=new Ec({map:i.col,roughness:.95,metalness:0,transparent:e===1});s.defines={MODE:e};let r=s.userData.u={uNrm:{value:i.nrm},uMask:{value:n},uFocus:{value:0},uOutside:{value:new le("#15233b")},uLine:{value:new le("#ffe2c4")},uLineA:{value:.72},uHole:{value:new ze(1e9,1e9,-1e9,-1e9)},uTerm:{value:0},uSnow:{value:new le},uForest:{value:new le},uRock:{value:new le},uValley:{value:new le},uDimK:{value:.55},uFk:{value:1},uLit:{value:0},uOvDim:{value:0},uRegLn:{value:1},uFill:{value:1},uGone:{value:0},uEdge:{value:new Se(.16,.16)},uKd:{value:0},uOrg:{value:new Se},uGold:{value:new le().setRGB(1,.812,.541)}};return s.onBeforeCompile=o=>{Object.assign(o.uniforms,r),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
  }`)},s}var fM=([i,t],[e,n],[s,r])=>{let o=s-e,a=r-n,c=o*o+a*a||1e-9,l=he(((i-e)*o+(t-n)*a)/c);return Math.hypot(i-e-l*o,t-n-l*a)},pM=(i,t)=>{if(i.length<3)return i.slice();let e=new Uint8Array(i.length);e[0]=e[i.length-1]=1;let n=[[0,i.length-1]];for(;n.length;){let[s,r]=n.pop(),o=-1,a=0;for(let c=s+1;c<r;c++){let l=fM(i[c],i[s],i[r]);l>a&&(a=l,o=c)}a>t&&(e[o]=1,n.push([s,o],[o,r]))}return i.filter((s,r)=>e[r])},mM=(i,t)=>{for(let e=0;e<t;e++){let n=[i[0]];for(let s=0;s<i.length-1;s++){let[r,o]=i[s],[a,c]=i[s+1];n.push([r*.75+a*.25,o*.75+c*.25],[r*.25+a*.75,o*.25+c*.75])}n.push(i.at(-1)),i=n}return i},gM=(i,t)=>{let e=[];for(let n=0;n<i.length-1;n++){let[s,r]=i[n],[o,a]=i[n+1],c=Math.max(1,Math.ceil(Math.hypot(o-s,a-r)/t));for(let l=0;l<c;l++)e.push([s+(o-s)*l/c,r+(a-r)*l/c])}return e.push(i.at(-1)),e},dr=(i,t)=>{let e=null,n=1e9;for(let s=0;s<t.length-1;s++){let[r,o]=t[s],[a,c]=t[s+1],l=a-r,h=c-o,d=l*l+h*h||1e-9,f=he(((i[0]-r)*l+(i[1]-o)*h)/d),x=[r+f*l,o+f*h],_=Math.hypot(i[0]-x[0],i[1]-x[1]);_<n&&(n=_,e=x)}return[e,n]},co=(i,t,e)=>gM(mM(pM(i.map(n=>[n[0],n[1]]),t),3),e),Wu=i=>{let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+i[e].distanceTo(i[e-1]));return t},Hc=(i,t)=>{let e=t*i.len,n=i.cum.findIndex(a=>a>=e);n<=0&&(n=1);let s=i.path[n-1],r=i.path[n],o=(e-i.cum[n-1])/Math.max(1e-6,i.cum[n]-i.cum[n-1]);return s.clone().lerp(r,o)};function Lp(i,t){let e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d");n.beginPath(),n.arc(64,64,54,0,7),n.fillStyle="#0f1b2e",n.fill(),n.lineWidth=8,n.strokeStyle=t,n.stroke(),n.strokeStyle=n.fillStyle=t,n.lineWidth=7,n.lineCap=n.lineJoin="round",i((...a)=>{n.beginPath(),n.moveTo(a[0],a[1]);for(let c=2;c<a.length;c+=2)n.lineTo(a[c],a[c+1]);n.stroke()},(a,c,l,h)=>{n.beginPath(),n.arc(a,c,l,0,7),h?n.fill():n.stroke()});let o=new yc(e);return o.colorSpace=zn,o.anisotropy=4,o}var Xu={skialp:(i,t)=>{i(28,94,100,76),t(72,34,9,!0),i(68,45,60,66),i(60,66,50,86),i(60,66,72,84),i(66,52,80,60,84,86),i(64,52,52,60,46,88)},mountaincart:(i,t)=>{t(38,84,10),t(90,84,10),i(38,84,64,76,90,84),i(48,70,66,70),i(84,50,90,84),i(76,50,90,50),t(58,42,8,!0),i(58,52,60,70),i(60,58,80,54)},bezky:(i,t)=>{i(22,92,106,92),t(70,32,9,!0),i(66,43,58,64),i(58,64,44,90),i(58,64,78,90),i(64,50,84,58,96,88),i(62,50,44,60,30,86)},pesky:(i,t)=>{t(64,30,9,!0),i(64,41,62,66),i(62,66,50,94),i(62,66,76,94),i(64,48,80,60,84,92),i(63,48,50,62)}},Ho={lw:1.3,off:3.2,col:"#4f8fc2"},Gc={size:3,sp:.06},Dp="uniform float uSize, uDpr; void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_PointSize = uSize * uDpr; }",Up=`uniform vec3 uColor; uniform float uOp;
void main() { float r = length(gl_PointCoord * 2.0 - 1.0), aa = fwidth(r), a = 1.0 - smoothstep(1.0 - 1.5 * aa, 1.0, r); if (a < 0.01) discard;
  gl_FragColor = vec4(uColor, a * uOp);
  #include <colorspace_fragment>
}`;var Np={b1:{sun:[252,8],sc:"#ffb07c",si:4,sky:"#7193cc",gnd:"#1a2740",hi:1.55,fog:"#26395e",bg:["#08111f","#132139","#24375a"]},b2:{sun:[238,17],sc:"#ffc888",si:3.4,sky:"#8fb1e0",gnd:"#2c3955",hi:1.5,fog:"#3a5078",bg:["#142540","#2a4570","#485f86"]},b3:{sun:[258,3.2],sc:"#ff8f86",si:5.2,sky:"#5873ad",gnd:"#101a2c",hi:1.3,fog:"#1c2a48",bg:["#08111f","#132139","#24375a"]},d1:{sun:[228,24],sc:"#fff0d8",si:3,sky:"#9cbbe6",gnd:"#34425f",hi:1.6,fog:"#42587e",bg:["#1b3150","#3a5a88","#617fa8"]},d2:{sun:[236,18],sc:"#ffd49a",si:3.3,sky:"#90b2e0",gnd:"#2e3b58",hi:1.5,fog:"#3c5379",bg:["#162a47","#304e7c","#526f99"]},d3:{sun:[244,12],sc:"#ffbd84",si:3.7,sky:"#7fa0d6",gnd:"#233150",hi:1.5,fog:"#2f4569",bg:["#101e36","#233c62","#3c567f"]}};function Op(i){let t={fk:1,pal:["#f3f5fa","#5a6b74","#80808a","#c9cfda"],out:"#15233b",dk:.55,line:"#ffe2c4",route:i,cas:"#0b1424",casA:.3},e={};for(let r in Np)e[r]={...Np[r],...t};e.d4=e.b1,e.d5=e.b3;let n=r=>typeof r=="string"?new le(r):Array.isArray(r)?r.map(n):r,s={};for(let[r,o]of Object.entries(e)){s[r]={};for(let[a,c]of Object.entries(o))a!=="sun"&&(s[r][a]=n(c));s[r].az=o.sun[0],s[r].el=o.sun[1]}return s}var Fp=(i,t,e)=>typeof i=="number"?yn(i,t,e):i.isColor?i.clone().lerp(t,e):Array.isArray(i)?i.map((n,s)=>Fp(n,t[s],e)):i,qu=(i,t,e)=>{let n={};for(let s in i)n[s]=Fp(i[s],t[s],e);return n};function Yu(i,t,e){let n=Fe("canvas",{class:"ccs-krystaly-platno"}),s=Fe("canvas",{class:"ccs-krystaly-platno"});e.append(n,s);let r=n.getContext("2d"),o=s.getContext("2d"),a=document.createElement("canvas"),c=a.getContext("2d"),l=0,h=0,d=1,f=[],x=!1,_=!0,S=-1,g=performance.now(),u=(()=>{let U=11;return()=>(U=U*16807%2147483647)/2147483647})(),I=(U,q)=>{let nt=document.createElement("canvas");return nt.width=nt.height=U,q(nt.getContext("2d"),U),nt},C=I(64,(U,q)=>{let nt=q/2,K=U.createRadialGradient(nt,nt,0,nt,nt,nt);K.addColorStop(0,"rgba(255,255,255,1)"),K.addColorStop(.45,"rgba(255,255,255,.85)"),K.addColorStop(1,"rgba(255,255,255,0)"),U.fillStyle=K,U.fillRect(0,0,q,q)}),T=I(128,(U,q)=>{let nt=q/2,K=U.createRadialGradient(nt,nt,0,nt,nt,nt);K.addColorStop(0,"rgba(255,253,246,.55)"),K.addColorStop(.7,"rgba(255,251,240,.42)"),K.addColorStop(.86,"rgba(255,248,232,.5)"),K.addColorStop(1,"rgba(255,248,232,0)"),U.fillStyle=K,U.fillRect(0,0,q,q)}),Y=I(64,(U,q)=>{let nt=q/2;U.translate(nt,nt),U.strokeStyle="rgba(255,255,255,.95)",U.lineCap="round",U.shadowColor="rgba(255,255,255,.9)",U.shadowBlur=3;for(let K=0;K<6;K++){U.save(),U.rotate(K*Math.PI/3),U.lineWidth=2.4,U.beginPath(),U.moveTo(0,0),U.lineTo(0,-nt*.82),U.stroke(),U.lineWidth=1.6;for(let Mt of[.42,.64])U.beginPath(),U.moveTo(0,-nt*Mt),U.lineTo(nt*.2,-nt*(Mt+.16)),U.moveTo(0,-nt*Mt),U.lineTo(-nt*.2,-nt*(Mt+.16)),U.stroke();U.restore()}U.fillStyle="#fff",U.beginPath(),U.arc(0,0,nt*.12,0,6.283),U.fill()}),O=I(64,(U,q)=>{let nt=q/2,K=U.createRadialGradient(nt,nt,0,nt,nt,nt*.5);K.addColorStop(0,"rgba(255,250,235,.9)"),K.addColorStop(1,"rgba(255,250,235,0)"),U.fillStyle=K,U.fillRect(0,0,q,q),U.translate(nt,nt),U.fillStyle="rgba(255,255,255,.95)";for(let[Mt,xt]of[[1.6,nt*.95],[nt*.95,1.6]])U.beginPath(),U.moveTo(-Mt,0),U.lineTo(0,-xt),U.lineTo(Mt,0),U.lineTo(0,xt),U.closePath(),U.fill()}),F=[],z={x:-999,y:-999,vx:0,vy:0,t:0,on:!1},R=(U,q)=>({L:U,x:u()*l,y:q?u()*h:-30-u()*80,r:U===0?.8+u()*1.2:U===1?1.8+u()*3:6+u()*10,vx:0,vy:0,fall:(U===0?16:U===1?34:62)*(.75+u()*.5),sway:6+u()*20,ph:u()*6.28,phs:.5+u()*1.1,rot:u()*6.28,rs:(u()-.5)*1.4,tw:u()<(U===1?.3:U===2?.45:.08),twp:u()*6.28,tws:1.4+u()*1.6,x6:U===1&&u()<.2,a:U===0?.5+u()*.35:U===1?.75+u()*.25:.5+u()*.3});function E(){if(!l||!x)return;a.width=Math.round(l*d),a.height=Math.round(h*d),c.setTransform(d,0,0,d,0,0),c.fillStyle="#0b1424",c.fillRect(0,0,l,h);let U=t.naturalWidth,q=t.naturalHeight,nt=Math.max(l/U,h/q),K=getComputedStyle(t.parentElement),Mt=(Ct,jt)=>{let te=parseFloat(K.getPropertyValue(Ct));return Number.isFinite(te)?te:jt},xt=Mt("--ccs-uz",1),Ft=Mt("--ccs-ux",.5)*l,mt=Mt("--ccs-uy",.5)*h,ie=U*nt*xt,at=q*nt*xt,gt=Ft+((l-U*nt)/2-Ft)*xt,Lt=mt+((h-q*nt)/2-mt)*xt;c.drawImage(t,gt,Lt,ie,at)}function L(U,q){let nt=l,K=h;l=U,h=q,d=Math.min(devicePixelRatio||1,1.5);for(let mt of[n,s])mt.width=Math.round(l*d),mt.height=Math.round(h*d),mt.getContext("2d").setTransform(d,0,0,d,0,0);if(E(),F.length&&nt&&K&&Math.abs(l*h/(nt*K)-1)<.35)for(let mt of F)mt.x*=l/nt,mt.y*=h/K;else{F.length=0;let mt=Math.max(.35,l*h/(1440*900));for(let[ie,at]of[[300,0],[210,1],[26,2]])for(let gt=0;gt<Math.round(ie*(at===2?Math.sqrt(mt):mt));gt++)F.push(R(at,!0))}let xt=34,Ft=xt*Math.sqrt(3);f=[];for(let mt=0,ie=-xt;ie<h+xt*2;mt++,ie+=xt*1.5)for(let at=(mt&1?Ft/2:0)-Ft;at<l+Ft;at+=Ft)f.push({x:at,y:ie,s:xt,j:u(),r:u()*1.2});S=-1,_=!1}(t.decode?t.decode():Promise.resolve()).catch(()=>{}).then(()=>{t.naturalWidth&&(x=!0,E(),S=-1)});function J(U){let q=n.getBoundingClientRect(),nt=U.clientX-q.left,K=U.clientY-q.top,Mt=performance.now();if(z.on&&Mt>z.t){let xt=Math.max(8,Mt-z.t)/1e3;z.vx=yn(z.vx,(nt-z.x)/xt,.5),z.vy=yn(z.vy,(K-z.y)/xt,.5)}z.x=nt,z.y=K,z.t=Mt,z.on=!0}i.addEventListener("pointermove",J,{passive:!0}),i.addEventListener("pointerdown",J,{passive:!0});function Z(U,q,nt,K){let Mt=q.tw?Math.pow(Math.max(0,Math.sin(K*q.tws+q.twp)),10):0;if(U.globalAlpha=Math.min(1,q.a*nt*(1+Mt*.6)),q.L===2){let xt=q.r*2.4;U.drawImage(T,q.x-xt/2,q.y-xt/2,xt,xt)}else if(q.x6){let xt=q.r*4.2;U.save(),U.translate(q.x,q.y),U.rotate(q.rot),U.drawImage(Y,-xt/2,-xt/2,xt,xt),U.restore()}else{let xt=q.r*2.6;U.drawImage(C,q.x-xt/2,q.y-xt/2,xt,xt)}if(Mt>.05){let xt=(q.L===2?26:16+q.r*4)*Mt;U.globalAlpha=nt*Mt,U.drawImage(O,q.x-xt/2,q.y-xt/2,xt,xt)}}function et(U){let q=performance.now(),nt=Math.min(.05,(q-g)/1e3),K=q/1e3;if(g=q,U>=1||!l||!x)return _||(r.clearRect(0,0,l,h),o.clearRect(0,0,l,h),_=!0),S=U,!1;_=!1;let Mt=1-re(.35,.85,U);q-z.t>120&&(z.vx*=Math.exp(-nt*8),z.vy*=Math.exp(-nt*8));let xt=7+5*Math.sin(K*.11),Ft=Math.exp(-nt*1.6);if(Mt>.01)for(let mt of F){if(z.on){let ie=mt.L===2?190:mt.L===1?140:100,at=mt.x-z.x,gt=mt.y-z.y,Lt=at*at+gt*gt;if(Lt<ie*ie){let Ct=Math.sqrt(Lt)+.01,jt=1-Ct/ie,te=jt*jt*(mt.L===2?700:1100)*nt;mt.vx+=at/Ct*te*6+z.vx*jt*nt*2.2,mt.vy+=gt/Ct*te*6+z.vy*jt*nt*2.2}}mt.vx*=Ft,mt.vy*=Ft,mt.ph+=nt*mt.phs,mt.rot+=mt.rs*nt,mt.x+=(xt*(.4+mt.L*.35)+Math.sin(mt.ph)*mt.sway*.6+mt.vx)*nt,mt.y+=(mt.fall+mt.vy)*nt,(mt.y>h+40||mt.y<-200)&&Object.assign(mt,R(mt.L,!1)),mt.x>l+40?mt.x-=l+80:mt.x<-40&&(mt.x+=l+80)}if(r.clearRect(0,0,l,h),o.clearRect(0,0,l,h),r.globalAlpha=1,r.drawImage(a,0,0,l,h),Mt>.01)for(let mt of F)mt.L===0&&Z(r,mt,Mt,K);if(U>.001){r.globalAlpha=1,r.globalCompositeOperation="destination-out",r.fillStyle="#000";let mt=[];for(let ie of f){let at=.06+.78*he(1-ie.y/h)+ie.j*.08,gt=re(at-.1,at+.08,U);if(gt<=0)continue;let Lt=ie.s*1.18*gt;r.beginPath();for(let Ct=0;Ct<6;Ct++){let jt=ie.r+Ct*Math.PI/3;r.lineTo(ie.x+Math.cos(jt)*Lt,ie.y+Math.sin(jt)*Lt)}r.fill(),gt>.05&&gt<.7&&!((ie.x*7+ie.y*13|0)%3)&&mt.push([ie.x,ie.y,Math.sin(gt/.7*Math.PI)])}r.globalCompositeOperation="source-over";for(let[ie,at,gt]of mt){let Lt=18*gt;o.globalAlpha=gt*.9,o.drawImage(O,ie-Lt/2,at-Lt/2,Lt,Lt)}}if(Mt>.01)for(let mt of F)mt.L>0&&Z(o,mt,Mt,K);return r.globalAlpha=o.globalAlpha=1,S=U,!0}return{layout:L,step:et,get ready(){return x&&l>0}}}var Ku=matchMedia("(pointer: coarse)").matches,Go=(i,t,e)=>he((i-t)/Math.max(1e-6,e-t)),Zu=()=>matchMedia("(max-width: 719px)").matches;async function Bp(i,t=null){let e=p=>p?p.textContent.trim():"",n=i.querySelector('.ccs-mapa-data [data-popisek="cil"]'),s=n&&n.closest(".ccs-mapa-data"),r=i.querySelector(".ccs-prehled"),o=i.querySelector(".ccs-uvod"),a=o&&o.querySelector(".ccs-uvod-foto img"),c=o?[...o.querySelectorAll(".ccs-uvod-box, .ccs-vyrazime")]:[],l=i.querySelector(".ccs-menu"),h=i.querySelector(".ccs")||i;if(!s||!r)throw new Error("mapa: v content.html chyb\xED data mapy");let d=Vu(s),f=d.ov,x=e(n),_=e(s.querySelector('[data-popisek="ubytovani"]')),S=getComputedStyle(i).getPropertyValue("--acc").trim()||"#ffcf8a",g=[...i.querySelectorAll("section.ccs-region[data-region]")],u=[];for(let p of g){let v=p.querySelector(":scope > .ccs-mapa-data"),P=p.querySelector(".ccs-karta-region");if(!v||!P)continue;let G=Vu(v),ct=p.dataset.region,ot=[...p.querySelectorAll("section.ccs-cesta[data-cesta]")].filter(_t=>G.cesty[_t.dataset.cesta]).map(_t=>{let me=[..._t.querySelectorAll("li.ccs-karta-misto[data-misto]")].filter(Re=>G.cesty[_t.dataset.cesta].stops[Re.dataset.misto]);return{id:_t.dataset.cesta,typ:_t.dataset.typ,sec:_t,karta:_t.querySelector(".ccs-karta-cesta"),mista:me,zastavky:me.map(Re=>({id:Re.dataset.misto,cislo:e(Re.querySelector(".ccs-no")),nazev:e(Re.querySelector(".ccs-h")),co:e(Re.querySelector(".ccs-co"))}))}}).filter(_t=>_t.karta&&_t.mista.length);ot.length&&u.push({id:ct,idx:u.length,sec:p,regEl:v,RS:G,CESTY:ot,karta:P,kamdal:p.querySelector(".ccs-kamdal"),KARTY:[P,...ot.flatMap(_t=>[_t.karta,..._t.mista])],n:Math.max(1,d.regiony.findIndex(_t=>_t.id===ct)+1),chyba:0})}if(!u.length)throw new Error("mapa: v content.html nejsou regiony s daty mapy");let I=null,C=null,T=Promise.all([ku(d.vysky,f.w,f.h),zu(d.maska)]).then(([p,v])=>{I=p,C=v}),Y=(p,v)=>[f.bounds[0]+p*f.res_m,f.bounds[3]-v*f.res_m];function O(p,v){let P=(p-f.bounds[0])/f.res_m,G=(f.bounds[3]-v)/f.res_m,ct=Math.floor(P),ot=Math.floor(G),_t=P-ct,me=G-ot,Re=(fn,Ne)=>I[he(Ne,0,f.h-1)*f.w+he(fn,0,f.w-1)];return Re(ct,ot)*(1-_t)*(1-me)+Re(ct+1,ot)*_t*(1-me)+Re(ct,ot+1)*(1-_t)*me+Re(ct+1,ot+1)*_t*me}let F=92;function z(p,v){for(let P=0;P<v.h;P++)for(let G=0;G<v.w;G++){let ct=Math.min(G,v.w-1-G,P,v.h-1-P);if(ct>=F)continue;let ot=re(3,F,ct),_t=P*v.w+G;p[_t]=O(v.bounds[0]+G*v.res_m,v.bounds[3]-P*v.res_m)*(1-ot)+p[_t]*ot}}let R=new Map;function E(p){let v=R.get(p.id);if(!v){let P=p.RS.tile;v=Promise.all([ku(p.RS.vysky,P.w,P.h),zu(p.RS.maska),T]).then(([G,ct])=>(z(G,P),{HT:G,mT:ct})),R.set(p.id,v),v.catch(()=>{R.get(p.id)===v&&R.delete(p.id)})}return v}function L(p){for(let v of u){let P=R.get(v.id);P&&Math.abs(v.idx-p)>1&&(R.delete(v.id),P.then(G=>G.mT.close(),()=>{}))}}let J=p=>typeof requestIdleCallback=="function"?requestIdleCallback(p,{timeout:3e3}):setTimeout(p,300),Z=p=>J(()=>{if(!jc()){setTimeout(()=>Z(p),400);return}for(let v of[p+1,p-1])u[v]&&!R.has(u[v].id)&&E(u[v]).catch(()=>{})}),et=parseFloat(getComputedStyle(i).getPropertyValue("--cc-header-h"))||0,U=Zu(),q=0,Mt=(p=>{let v=0;for(let P=1;P<u.length&&u[P].sec.getBoundingClientRect().top<=p;P++)v=P;return v})(U?et+q+.25*(innerHeight-et-q):et+.55*(innerHeight-et)),xt=await E(u[Mt]),Ft=Fe("div",{class:"ccs-svet"}),mt=Fe("div",{class:"ccs-mapa"}),ie=Fe("div",{class:"ccs-mapa-nebe"}),at=Fe("div",{class:"ccs-mapa-zare"}),gt=Fe("canvas",{class:"ccs-mapa-platno"}),Lt=Fe("canvas",{class:"ccs-mapa-snimek",width:1,height:1}),Ct=Fe("div",{class:"ccs-mapa-znacky"}),jt=Fe("div",{class:"ccs-mapa-vrstva","aria-hidden":"true"},ie,at,gt,Lt,Ct);mt.append(jt);let te=a&&!U?Yu(i,a,jt):null,Ee=s.querySelector(".ccs-mapa-zdroje");Ee&&mt.append(Ee);let on=s.querySelector(".ccs-swipe"),Bt=1440,Gt=900,V=28,Rn=null,se=32,Pe=p=>Math.round(he(p*.45,560,680)),ae=1760,sn=p=>Math.round(Math.max(32,(p-ae)/2)),Ut=!0;gt.addEventListener("webglcontextlost",p=>p.preventDefault()),gt.addEventListener("webglcontextrestored",()=>{A.shadowMap.needsUpdate=!0,Ut=!0});let A=new dc({canvas:gt,antialias:!0,alpha:!0,powerPreference:"high-performance"});A.setClearColor(0,0),A.outputColorSpace=zn,A.toneMapping=bu,A.toneMappingExposure=1,A.shadowMap.enabled=!0,A.shadowMap.type=Ic,A.shadowMap.autoUpdate=!1;let b="";try{let p=A.getContext(),v=p.getExtension("WEBGL_debug_renderer_info");v&&(b=String(p.getParameter(v.UNMASKED_RENDERER_WEBGL)))}catch{}let j=Ku||/Intel|Iris|UHD|Mali|Adreno|PowerVR|Apple|SwiftShader|llvmpipe/i.test(b),ft=!1,St=16,dt=()=>Math.min(St,ft?1e3:50),Zt=ft?.35:Math.min(devicePixelRatio,j?1.25:1.5);A.setPixelRatio(Zt);let zt=Ku?3:2,Wt=Hu(I,f.w,f.h,f.res_m,1.7),De=new le(S),Tt=new Sc(.045,12,8),qt=new Fs(.085,.07,.06),ce=new Fs(.088,.022,.064),pe=new Mc(.004,.004,.055,6),Xt={};for(let p in Xu)Xt[p]=Lp(Xu[p],S);let Ie=Op(S),_e=new Set([Wt.col,Wt.nrm,...Object.values(Xt),Tt,qt,ce,pe]),Me=p=>"ccs-m-"+p,N=new H,ht={on:!1,t0:0,dur:1.1,v0:null,v1:null,k:0,k0:0,zpet:0,snap:0,busy:!1,inside:!1,ceka:!1,el:0},$=null,ut=null,Vt=!1,Pt=0,ue=0,He=!1,Qe=!0,de=-1,Ge=!1,jn=!1,ks=!1;function fr(p,v){let{RS:P,regEl:G,CESTY:ct}=p,ot=P.tile,_t=v.HT,me=v.mT,Re=m=>e(G.querySelector(`[data-mesto="${m}"]`)),fn=[],Ne=(...m)=>{for(let y of m)Ct.append(y),fn.push(y)},tn=(ot.bounds[0]+ot.bounds[2])/2,Ti=(ot.bounds[1]+ot.bounds[3])/2,an=(m,y)=>[ot.bounds[0]+m*ot.res_m,ot.bounds[3]-y*ot.res_m],un=(m,y)=>[(m-tn)/1e3,(Ti-y)/1e3],hi=(m,y)=>_t[he(Math.round(y),0,ot.h-1)*ot.w+he(Math.round(m),0,ot.w-1)],dn=(m,y,w=0)=>{let[D,B]=an(m,y),[tt,lt]=un(D,B);return new H(tt,hi(m,y)/1e3*Jn+w,lt)},Wn=(m,y,w=0)=>{let[D,B]=Y(m,y),[tt,lt]=un(D,B);return new H(tt,O(D,B)/1e3*Jn+w,lt)},en=new pc;en.fog=new fc("#26395e",10,30);let tm=Hu(_t,ot.w,ot.h,ot.res_m,1,!0),Ai=Gu(tm,me,0),gs=Gu(Wt,C,1),el=[Ai,gs];{let m=u[0].RS.tile.bounds;for(let y of el)y.userData.u.uOrg.value.set((tn-(m[0]+m[2])/2)/1e3,((m[1]+m[3])/2-Ti)/1e3)}Ai.polygonOffset=!0,Ai.polygonOffsetFactor=-2,Ai.polygonOffsetUnits=-2;let nl=new pn(Vc(ot.w,ot.h,zt,_t,ot.res_m,(m,y)=>un(...an(m,y))),Ai);nl.receiveShadow=!0,en.add(nl);let na=new pn(Vc(ot.w,ot.h,4,_t,ot.res_m,(m,y)=>un(...an(m,y))),new Os({side:Hn,colorWrite:!1,depthWrite:!1}));na.material.shadowSide=Li,na.position.y=-.02,na.castShadow=!0,en.add(na);let il=new pn(Vc(f.w,f.h,j?4:3,I,f.res_m,(m,y)=>un(...Y(m,y))),gs);il.renderOrder=-1,en.add(il);let pd=(()=>{let[m,y]=un(ot.bounds[0],ot.bounds[3]),[w,D]=un(ot.bounds[2],ot.bounds[1]),B=1.2;return new ze(m+B,y+B,w-B,D-B)})(),em=new ze(1e9,1e9,-1e9,-1e9);gs.userData.u.uHole.value.copy(pd);let ia=new Ac,ei=new Rc;en.add(ia,ei,ei.target),ei.castShadow=!0;{let m=ft?512:j?2048:4096;ei.shadow.mapSize.set(m,m)}ei.shadow.bias=-4e-4,ei.shadow.radius=2;let $e=new Zn(32,1,.05,5e3);A.shadowMap.needsUpdate=!0;let md=(m,y)=>{let w=zt,D=Math.floor(he(m,0,ot.w-1.001)/w),B=Math.floor(he(y,0,ot.h-1.001)/w),tt=ye=>Math.min(ye*w,ot.w-1),lt=ye=>Math.min(ye*w,ot.h-1),vt=(ye,Ve)=>_t[lt(Ve)*ot.w+tt(ye)],pt=he((m-tt(D))/Math.max(1e-6,tt(D+1)-tt(D))),At=he((y-lt(B))/Math.max(1e-6,lt(B+1)-lt(B))),Jt=vt(D,B),Nt=vt(D+1,B),It=vt(D,B+1),Qt=vt(D+1,B+1);return pt+At<=1?Jt+pt*(Nt-Jt)+At*(It-Jt):Qt+(1-pt)*(It-Qt)+(1-At)*(Nt-Qt)},sa=(m,y)=>{let w=m.map(([lt,vt])=>md(lt,vt)),D=w.length,B=3,tt=w.map((lt,vt)=>{let pt=-1e9;for(let At=Math.max(0,vt-B);At<=Math.min(D-1,vt+B);At++)pt=Math.max(pt,w[At]);return pt});return m.map(([lt,vt],pt)=>{let At=0,Jt=0;for(let It=Math.max(0,pt-B);It<=Math.min(D-1,pt+B);It++)At+=tt[It],Jt++;let Nt=dn(lt,vt);return Nt.y=Math.max(At/Jt,w[pt])/1e3*Jn+y,Nt})},sl=[],xi=(m,y)=>{let w=new hr;w.setPositions(y);let D=new us({worldUnits:!1,transparent:!0,depthWrite:!1,...m}),B=new zo(w,D);return B.computeLineDistances(),B.frustumCulled=!1,en.add(B),sl.push(D),B},nm=(m,y)=>m>ot.bounds[0]&&m<ot.bounds[2]&&y>ot.bounds[1]&&y<ot.bounds[3];function im(m,y){if(nm(m,y)){let w=(m-ot.bounds[0])/ot.res_m,D=(ot.bounds[3]-y)/ot.res_m,B=0;for(let[tt,lt]of[[0,0],[2,0],[-2,0],[0,2],[0,-2]])B=Math.max(B,hi(w+tt,D+lt));return Math.max(B,O(m,y))}return O(m,y)}let gd=(P.silnice||[]).map((m,y)=>{let w=[];for(let vt=0;vt<m.ov.length-1;vt++){let[pt,At]=m.ov[vt],[Jt,Nt]=m.ov[vt+1],It=Math.max(1,Math.ceil(Math.hypot(Jt-pt,Nt-At)*1.5));for(let Qt=0;Qt<It;Qt++)w.push([pt+(Jt-pt)*Qt/It,At+(Nt-At)*Qt/It])}w.push(m.ov.at(-1));let D=w.map(([vt,pt])=>{let[At,Jt]=Y(vt,pt),[Nt,It]=un(At,Jt);return new H(Nt,im(At,Jt)/1e3*Jn+.09,It)}),B=D.flatMap(vt=>[vt.x,vt.y,vt.z]),tt=xi({color:"#0b1424",linewidth:4.2,opacity:0},B);tt.renderOrder=1;let lt=xi({color:"#f1f4f9",linewidth:1.9,opacity:0},B);return lt.renderOrder=2,{src:m,stitek:m.stitek?e(G.querySelector(`[data-silnice="${y}"]`)):"",W:D,cs:tt,ln:lt}}),sm=m=>{let y=new hr;y.setPositions(m);let w=tt=>{let lt=new us({worldUnits:!1,transparent:!0,depthWrite:!1,depthTest:!1,linewidth:Ho.lw,color:Ho.col});lt.onBeforeCompile=pt=>{pt.uniforms.uShift={value:tt},pt.vertexShader=pt.vertexShader.replace("uniform float linewidth;",`uniform float linewidth;
uniform float uShift;`).replace("// sign flip",`vec2 shiftV = offset * uShift;
// sign flip`).replace("offset /= resolution.y;",`offset /= resolution.y;
offset += shiftV / resolution.y;`)},lt.customProgramCacheKey=()=>"railshift";let vt=new zo(y,lt);return vt.computeLineDistances(),vt.frustumCulled=!1,vt.renderOrder=6,en.add(vt),sl.push(lt),vt},D=w(-Ho.off),B=w(Ho.off);return{get visible(){return D.visible},set visible(tt){D.visible=B.visible=tt},geometry:y,mats:[D.material,B.material]}},rl=[];function rm(m,y){let w=y.at(-1),D=Math.max(2,Math.floor(w/Gc.sp)+1),B={path:m,cum:y,len:w},tt=[];for(let At=0;At<D;At++){let Jt=Hc(B,Math.min(1,At*Gc.sp/w));tt.push(Jt.x,Jt.y,Jt.z)}let lt=new Dn;lt.setAttribute("position",new vn(tt,3));let vt=new oi({uniforms:{uSize:{value:Gc.size},uDpr:{value:1},uColor:{value:new le("#6ccbff")},uOp:{value:1}},vertexShader:Dp,fragmentShader:Up,transparent:!0,depthTest:!1,depthWrite:!1}),pt=new vc(lt,vt);return pt.frustumCulled=!1,pt.renderOrder=6.5,pt.visible=!1,en.add(pt),rl.push(vt),{mat:vt,reveal(At){lt.setDrawRange(0,Math.round(D*At)),pt.visible=At>0}}}let om=[195,39,17.5];function am(m){let y=m.length,w=1/ot.res_m,D=70*w,B=40,tt=50,lt=150*w,vt=8,pt=new Map,At=new Uint8Array(y),Jt=(Nt,It)=>Math.floor(Nt/D)+","+Math.floor(It/D);for(let Nt=0;Nt<y;Nt++){if(Nt>=B){let qe=Jt(...m[Nt-B]);pt.has(qe)||pt.set(qe,[]),pt.get(qe).push(Nt-B)}let[It,Qt]=m[Nt],ye=Math.floor(It/D),Ve=Math.floor(Qt/D);t:for(let qe=-1;qe<=1;qe++)for(let Fn=-1;Fn<=1;Fn++)for(let Te of pt.get(ye+qe+","+(Ve+Fn))||[])if(Math.hypot(m[Te][0]-It,m[Te][1]-Qt)<D){At[Nt]=1;break t}}for(let Nt=0;Nt<y;){if(!At[Nt]){Nt++;continue}let It=Nt;for(;It<y&&At[It];)It++;It-Nt<tt&&At.fill(0,Nt,It),Nt=It}return At.includes(1)?m.map(([Nt,It],Qt)=>{let ye=0;for(let Ce=Qt-vt;Ce<=Qt+vt;Ce++)ye+=Ce>=0&&Ce<y?At[Ce]:0;if(ye/=2*vt+1,!ye)return[Nt,It];let Ve=m[Math.max(0,Qt-3)],qe=m[Math.min(y-1,Qt+3)],Fn=qe[0]-Ve[0],Te=qe[1]-Ve[1],Ri=Math.hypot(Fn,Te)||1;return[Nt-Te/Ri*lt*ye,It+Fn/Ri*lt*ye]}):m}function cm(m){let y={...P,...P.cesty[m.id]},w=y.cara!==!1,D=w?am(co(y.trasa,1.6,20/ot.res_m)):co(y.trasa,1.6,20/ot.res_m),B=sa(D,.028),tt={};for(let[Q,yt]of Object.entries(y.odbocky||{})){let k=0;for(let wt=0;wt<yt.length*.5;wt++)dr(yt[wt],y.trasa)[1]<2&&(k=wt);let Et=co([dr(yt[k],y.trasa)[0],...yt.slice(k+1)],.8,20/ot.res_m);Et[0]=dr(Et[0],D)[0],tt[Q]=Et}let lt=B.flatMap(Q=>[Q.x,Q.y,Q.z]),vt=xi({color:S,linewidth:2.6,dashed:!0,dashSize:.22,gapSize:.16,opacity:.8},lt);vt.renderOrder=3;let pt=xi({color:"#1d140c",linewidth:9,opacity:.55},lt);pt.renderOrder=4;let At=xi({color:S,linewidth:4.6},lt);At.renderOrder=5;let Jt=(Q,yt,k=0)=>{let Et=k,wt=1e9;for(let Ht=k;Ht<D.length;Ht++){let ne=Math.hypot(D[Ht][0]-Q,D[Ht][1]-yt);ne<wt&&(wt=ne,Et=Ht)}return Et},Nt=m.zastavky.map(Q=>Q.id),It=y.pristup||{},Qt=Nt.map(Q=>!w&&It[Q]&&It[Q].typ==="lanovka"?dn(...It[Q].px.at(-1).slice(0,2),.03):dn(...y.stops[Q],.03)),ye=0,Ve=Nt.map(Q=>{let yt=tt[Q]?tt[Q][0]:It[Q]?It[Q].px[0]:y.stops[Q];return ye=Jt(yt[0],yt[1],ye),ye});Ve[Ve.length-1]=D.length-1;let qe=y.pohledy||{},Fn=Nt.map((Q,yt)=>{if(!It[Q])return Qt[yt].clone();let[k,Et]=It[Q].px[0],[wt,Ht]=It[Q].px.at(-1);return dn(k,Et).lerp(dn(wt,Ht),.5)}),Te=(y.nocleh||[]).map((Q,yt)=>({...Q,nazev:e(G.querySelector(`[data-nocleh="${m.id}"][data-i="${yt}"]`))})),Ri=Te.map(Q=>dn(...Q.px,.03)),Ce=Object.keys(tt).map(Q=>{let yt=Nt.indexOf(Q);if(yt<0)return null;let k=tt[Q],Et=sa(k,.028),wt=Et.flatMap(Le=>[Le.x,Le.y,Le.z]),Ht=xi({color:S,linewidth:2.6,dashed:!0,dashSize:.22,gapSize:.16,opacity:.8},wt);Ht.renderOrder=3;let ne=xi({color:"#1d140c",linewidth:9,opacity:.55},wt);ne.renderOrder=4;let fe=xi({color:S,linewidth:4.6},wt);return fe.renderOrder=5,{si:yt,T:yt+3,W:Et,P:k,gh:Ht,cs:ne,rt:fe}}).filter(Boolean);if(y.paprsky){let Q=[];Nt.forEach((yt,k)=>{let Et=y.paprsky[yt];if(!Et||Et.length<2)return;let wt=co(Et,2,20/ot.res_m),Ht=0;for(let oe=0;oe<wt.length;oe++)Q.some(ln=>dr(wt[oe],ln)[1]<1.2)&&(Ht=oe);Ht=Math.min(Ht,wt.length-2),Q.push(wt);let ne=sa(wt,.028),fe=ne.flatMap(oe=>[oe.x,oe.y,oe.z]),Le=xi({color:S,linewidth:2.6,dashed:!0,dashSize:.22,gapSize:.16,opacity:.8},ne.slice(Ht).flatMap(oe=>[oe.x,oe.y,oe.z]));Le.renderOrder=3;let cn=xi({color:"#1d140c",linewidth:9,opacity:.55},fe);cn.renderOrder=4;let Xe=xi({color:S,linewidth:4.6},fe);Xe.renderOrder=5,Ce.push({si:k,T:k+3,W:ne,P:wt,gh:Le,cs:cn,rt:Xe,ray:!0})})}let We=(w?[D]:[]).concat(Ce.map(Q=>Q.P)),ii=(Q,yt)=>{let k=null,Et=yt;for(let wt of We){let[Ht,ne]=dr(Q,wt);ne<Et&&(Et=ne,k=Ht)}return k},di=Nt.map((Q,yt)=>{let k=null;if(!w)return Qt[yt];if(It[Q]){let wt=It[Q].px[0];k=ii(wt,4)||[wt[0],wt[1]]}else tt[Q]||(k=ii(y.stops[Q],1e9));if(!k)return Qt[yt];let Et=dn(k[0],k[1],.03);return Et.distanceTo(Qt[yt])>.12?Et:Qt[yt]}),ki=Nt.map((Q,yt)=>{let k=It[Q]&&It[Q].typ==="lanovka"?dn(...It[Q].px.at(-1).slice(0,2),.03):Qt[yt];return di[yt].distanceTo(k)>.3?k:null}),$i=[],si=[];{let Q=new Os({color:De,toneMapped:!1,fog:!1,depthTest:!1,transparent:!0}),yt=new Os({color:"#13213a",toneMapped:!1,fog:!1,depthTest:!1,transparent:!0});Nt.forEach((k,Et)=>{if(!It[k]||It[k].typ!=="lanovka")return;let wt=It[k].px.map(([oe,ln,En])=>{let _n=dn(oe,ln);return _n.y=En/1e3*Jn+.02,_n});{let oe=null,ln=4;for(let En of[D,...Ce.map(_n=>_n.P)]){let[_n,Ss]=dr(It[k].px[0],En);Ss<ln&&(ln=Ss,oe=_n)}oe&&(wt[0]=dn(oe[0],oe[1]),wt[0].y=md(oe[0],oe[1])/1e3*Jn+.028)}let Ht=[];for(let oe=0;oe<wt.length-1;oe++){let ln=wt[oe],En=wt[oe+1],_n=Math.ceil(ln.distanceTo(En)/.07);for(let Ss=0;Ss<_n;Ss++)Ht.push(ln.clone().lerp(En,Ss/_n))}Ht.push(wt.at(-1));let ne=new Ye,fe=xi({color:S,linewidth:3,dashed:!0,dashSize:.045,gapSize:.04,depthTest:!1},Ht.flatMap(oe=>[oe.x,oe.y,oe.z]));fe.renderOrder=4.5,fe.geometry.instanceCount=0;let Le=new _c(Tt,Q,wt.length);wt.forEach((oe,ln)=>Le.setMatrixAt(ln,ne.makeTranslation(oe.x,oe.y,oe.z))),Le.visible=!1,Le.renderOrder=6,en.add(Le);let cn=Wu(Ht),Xe=[0,1].map(()=>{let oe=new Ps,ln=new pn(qt,Q),En=new pn(ce,yt),_n=new pn(pe,Q);return ln.position.y=En.position.y=-.075,En.position.y+=.008,_n.position.y=-.0275,[ln,En,_n].forEach((Ss,Jm)=>{Ss.renderOrder=7+Jm}),oe.add(ln,En,_n),oe.visible=!1,en.add(oe),oe});$i.push({si:Et,T:Et+3,path:Ht,cum:cn,len:cn.at(-1),line:fe,sts:Le,cabins:Xe})})}for(let[Q,yt]of Object.entries(y.aktivity||{})){let k=Nt.indexOf(Q);if(k<0)continue;let Et=sa(co(yt.px,3,15/ot.res_m),.022),wt=Wu(Et),Ht=sm(Et.flatMap(Xe=>[Xe.x,Xe.y,Xe.z]));Ht.geometry.instanceCount=0;let ne=rm(Et,wt),fe=yt.typ==="skialp"?3:2,Le={skialp:20,pesky:26,bezky:15}[yt.typ]||9,cn=Array.from({length:fe},()=>{let Xe=new gc(new Fo({map:Xt[yt.typ],depthTest:!1,sizeAttenuation:!1,transparent:!0,toneMapped:!1,fog:!1}));return Xe.visible=!1,Xe.renderOrder=9,en.add(Xe),Xe});si.push({si:k,T:k+3,typ:yt.typ,path:Et,cum:wt,len:wt.at(-1),line:Ht,dots:ne,sprites:cn,period:Le})}let rt=[...new Set([At,pt,vt,...Ce.flatMap(Q=>[Q.rt,Q.cs,Q.gh]),...$i.flatMap(Q=>[Q.line,Q.sts,...Q.cabins.flatMap(yt=>yt.children)]),...si.flatMap(Q=>Q.sprites)].map(Q=>Q.material).concat(si.flatMap(Q=>[...Q.line.mats,Q.dots.mat])))],Rt=Nt.map((Q,yt)=>{let k=yt===0?.3:0,Et=$i.some(cn=>cn.si===yt)||si.some(cn=>cn.si===yt),wt=Ce.some(cn=>cn.si===yt&&!cn.ray),Ht=Ce.some(cn=>cn.si===yt),ne=Et?.72:.97,fe=w?wt?k+(ne-k)*.55:ne:Math.max(k,.38),Le=Et?w||Ht?.72:fe:.97;return{f0:k,E:Le,r0:fe,j:w&&wt?fe:Le}});return{id:m.id,ce:m,SC:y,CARA:w,RP:D,RW:B,route:At,casing:pt,ghost:vt,STOPS:Nt,PR:It,stopWorld:Qt,mkWorld:di,goalWorld:ki,stopIdx:Ve,VIEW:qe,stopTarget:Fn,NOCLEH:Te,bedWorld:Ri,SPUR:Ce,CAB:$i,AKT:si,RMATS:rt,OKNA:Rt,N:2+Nt.length}}function ol(m){for(let y of[m.route,m.casing,m.ghost,...m.SPUR.flatMap(w=>[w.rt,w.cs,w.gh]),...m.CAB.flatMap(w=>[w.line,w.sts,...w.cabins]),...m.AKT.flatMap(w=>[w.line,...w.sprites])])y.visible=!1;m.AKT.forEach(y=>y.dots.reveal(0))}let qs=ct.map(cm),Yi,al,xs,ra,lm,cl,oa,aa,ll,hm,um,xd,_d,hl,dm,vd,yd,ul,dl,Md,go,Sd,bd;function fl(m){Yi=m,{SC:al,N:xs,CARA:ra,RP:lm,RW:cl,route:oa,casing:aa,ghost:ll,STOPS:hm,stopWorld:um,mkWorld:xd,goalWorld:_d,stopIdx:hl,NOCLEH:dm,bedWorld:vd,SPUR:yd,CAB:ul,AKT:dl,RMATS:Md,OKNA:go,MK:Sd,BEDS:bd}=m,m.KV&&(xn=m.KV,Bi=m.SEG)}let fm=m=>({road:[m.route,3.4],cas:[m.cas,6,m.casA],ahead:[m.route,2.4,.8,.22,.16],cab:["#ffffff",3,1,.05,.035],cabM:"#ffffff",akt:"#6ccbff"}),pl=.8,ml=.55,ca=(m,[y,w,D,B,tt])=>{m.color.set(y),m.linewidth=w,D!==void 0&&(m.opacity=D);let lt=B!==void 0;m.dashed!==lt&&(m.dashed=lt,m.needsUpdate=!0),lt&&(m.dashSize=B,m.gapSize=tt)};function pm(m){let y=fm(m);for(let w of qs){for(let[D,B,tt]of[[w.route,w.casing,w.ghost],...w.SPUR.map(lt=>[lt.rt,lt.cs,lt.gh])])ca(D.material,y.road),ca(B.material,y.cas),ca(tt.material,y.ahead);w.CAB.forEach(D=>{ca(D.line.material,y.cab),D.sts.material.color.set(y.cabM),D.cabins.forEach(B=>B.children.forEach((tt,lt)=>{lt!==1&&tt.material.color.set(y.cabM)}))}),w.AKT.forEach(D=>D.dots.mat.uniforms.uColor.value.set(y.akt))}pl=y.ahead[2],ml=y.cas[2],Ut=!0}function mm(m,y=Md){for(let w of y){let D=w.uniforms&&w.uniforms.uOp,B=D?D.value:w.opacity,tt=w.userData,lt=tt.fw!==void 0&&B===tt.fw?tt.fb:B,vt=lt*m;tt.fb=lt,tt.fw=vt,D?D.value=vt:w.opacity=vt}}let ui={ro:null,t0:0,base:null},Ed=m=>m.uniforms&&m.uniforms.uOp?m.uniforms.uOp.value:m.opacity,wd=(m,y)=>{m.uniforms&&m.uniforms.uOp?m.uniforms.uOp.value=y:m.opacity=y};function gm(m,y){ui.ro&&gl(!0),ui.ro=m,ui.t0=y,ui.base=m.RMATS.map(w=>{let D=w.userData;return D.fw!==void 0&&Ed(w)===D.fw?D.fb:Ed(w)})}function gl(m){let y=ui.ro;y&&(y.RMATS.forEach((w,D)=>{wd(w,ui.base[D]),w.userData.fw=void 0}),m&&ol(y),ui.ro=null)}function xm(m){if(!ui.ro)return!1;let y=he((m-ui.t0)/380);return ui.ro.RMATS.forEach((w,D)=>wd(w,ui.base[D]*(1-y))),y>=1&&gl(!0),!0}let Td=m=>qu(Ie.d3,Ie["d"+p.n],re(.15,.85,m)),yr=null,Ad=!1,Rd=-1,xo=null,xl=0,la=!1;function _m(m){ia.color.copy(m.sky),ia.groundColor.copy(m.gnd),ia.intensity=m.hi,ei.color.copy(m.sc),ei.intensity=m.si,en.fog.color.copy(m.fog);for(let y of el){let w=y.userData.u;w.uSnow.value.copy(m.pal[0]),w.uForest.value.copy(m.pal[1]),w.uRock.value.copy(m.pal[2]),w.uValley.value.copy(m.pal[3]),w.uOutside.value.copy(m.out),w.uDimK.value=m.dk,w.uFk.value=m.fk,w.uLine.value.copy(m.line)}for(let y of qs)y.route.material.color.copy(m.route),y.ghost.material.color.copy(m.route),y.casing.material.color.copy(m.cas),y.casing.material.opacity=m.casA,y.SPUR.forEach(w=>{w.rt.material.color.copy(m.route),w.gh.material.color.copy(m.route),w.cs.material.color.copy(m.cas),w.cs.material.opacity=m.casA}),y.CAB.forEach(w=>w.line.material.color.copy(m.route));pm(m),ie.style.background=`linear-gradient(#${m.bg[0].getHexString()},#${m.bg[1].getHexString()} 48%,#${m.bg[2].getHexString()})`}qs.forEach(m=>{let y=m.ce.zastavky;m.MK=m.STOPS.map((w,D)=>{let B=Fe("div",{class:Me("mk")+" next","data-ccs-misto":w},y[D].cislo),tt=Fe("div",{class:Me("ml")},Fe("b",{},y[D].nazev),y[D].co?Fe("i",{},y[D].co):null),lt=m.goalWorld[D]?Fe("div",{class:Me("mg"),title:x,html:Vo("pin",15,S,2.2)}):null;lt&&(lt.style.opacity=0,Ne(lt));let vt=Fe("div",{class:Me("mll")});return B.style.opacity=tt.style.opacity=vt.style.opacity=0,Ne(vt,B,tt),{a:B,b:tt,g:lt,l:vt}}),m.BEDS=m.NOCLEH.map(w=>{let D=Fe("div",{class:Me("bed")+(m.SC.hvezda?" base":""),html:`<span>${Vo("bed",m.SC.hvezda?20:15,S,2)}</span>`},Fe("em",{},Fe("i",{},_),w.nazev?Fe("b",{},w.nazev):null)),B=Fe("div",{class:Me("bdp")});return D.style.opacity=B.style.opacity=0,Ne(B,D),{el:D,pin:B}}),ol(m)});let Cd=P.mesta.map((m,y)=>{let w=Fe("div",{class:Me("ct")+(m.smer?" big":""),html:"<i></i>"},Re(y));return w.style.opacity=0,Ne(w),{m,el:w,vo:Wn(...m.ov,.2),vt:m.tile?dn(...m.tile,.02):null}}),_l=P.mesta.map((m,y)=>[m,y]).filter(([m])=>m.smer).map(([m,y])=>{let w=Fe("div",{class:Me("dir"),html:Vo("arr",15,S,2.4)},Re(y));return w.style.opacity=0,Ne(w),{el:w,svg:w.querySelector("svg"),v:Wn(...m.ov,0),w:0,h:0}}),Mr=gd.find(m=>m.stitek),_i=Mr?{el:Fe("div",{class:Me("shd")},Mr.stitek),v:Mr.W.reduce((m,y)=>{let w=Ti-y.z*1e3;return Math.abs(w-Mr.src.stitek_y)<Math.abs(m[1]-Mr.src.stitek_y)?[y,w]:m},[Mr.W[0],0])[0]}:null;_i&&(_i.el.style.opacity=0,Ne(_i.el));let _s=d.regiony.map(m=>{let y=i.querySelector(`.ccs-reg[data-region="${m.id}"] .ccs-reg-nm`),w=Fe("div",{class:Me("rp"),"data-ccs-region":m.id},Fe("span",{class:"ccs-n"},e(y&&y.querySelector(".ccs-n"))),Fe("span",{class:"ccs-rp-nm"},Ip(y))),D=Fe("div",{class:Me("ct")+" big",html:"<i></i>"}),B=Fe("div",{class:Me("mll")});return w.style.opacity=D.style.opacity=B.style.opacity=0,Ne(D,B,w),{id:m.id,el:w,dot:D,l:B,v:Wn(...m.px,.6),rad:m.r||50}}),ha=()=>$e.aspect<.8?44:32;function vs(m){let y=m.h*Oi,w=m.p*Oi,D=new H(Math.sin(y)*Math.cos(w),-Math.sin(w),-Math.cos(y)*Math.cos(w));$e.fov=2*Math.atan(2*Math.tan(ha()*Oi/2))/Oi,$e.position.copy(m.t).addScaledVector(D,-m.d),$e.lookAt(m.t),$e.updateMatrixWorld(),$e.near=Math.max(.02,m.d*.004),$e.far=m.d*7+50,$e.setViewOffset(Bt*2,Gt*2,Bt-m.ax*Bt,Gt-m.ay*Gt,Bt,Gt),$e.updateProjectionMatrix()}let Pd=()=>Pe(Bt),Id=Pd,ua=(m=Pd())=>U?[se,V,Bt-se,Gt-se]:[se+m+36,V,Bt-se+4,Gt-28];function Fi(m,y,w,D,B){let tt=new H;B?tt.copy(B):(m.forEach(Jt=>tt.add(Jt)),tt.multiplyScalar(1/m.length));let lt=(D[0]+D[2])/2/Bt,vt=(D[1]+D[3])/2/Gt,pt=.3,At=3e3;for(let Jt=0;Jt<26;Jt++){let Nt=Math.sqrt(pt*At);vs({t:tt,h:y,p:w,d:Nt,ax:lt,ay:vt});let It=!0;for(let Qt of m){N.copy(Qt).project($e);let ye=(N.x+1)/2*Bt,Ve=(1-N.y)/2*Gt;if(N.z>1||ye<D[0]||ye>D[2]||Ve<D[1]||Ve>D[3]){It=!1;break}}It?At=Nt:pt=Nt}return{t:tt,h:y,p:w,d:At,ax:lt,ay:vt}}let vm=P.hranice.map(([m,y])=>dn(m,y)),ym=P.mesta.filter((m,y)=>(P.ramec||[]).includes(y)).map(m=>Wn(...m.ov)),Sr=d.regiony.map(m=>Wn(...m.px)).concat(P.mesta.filter(m=>m.kde==="ov").map(m=>Wn(...m.ov))),br=(m,y)=>m.CAB.filter(w=>w.si===y).flatMap(w=>[w.path[0],w.path.at(-1)]).concat(m.AKT.filter(w=>w.si===y).flatMap(w=>[w.path[0],w.path.at(-1)])),Er=(m,y)=>m.SPUR.filter(w=>w.si===y).flatMap(w=>w.W.filter((D,B)=>B%6===0)),Mm=m=>m.RW.filter((y,w)=>w%8===0).concat(m.bedWorld,m.stopWorld,m.STOPS.flatMap((y,w)=>br(m,w).concat(Er(m,w)))),xn=[],Bi=[],ys=null,vl=!1;function Sm(){let m=r.getBoundingClientRect(),y=mt.getBoundingClientRect();return[m.left-y.left,V,m.right-y.left,V+r.offsetHeight]}function yl(m,y){vs(m);let w=0,D=-1e9;for(let B of _s){N.copy(B.v).project($e);let tt=(N.x+1)/2*Bt,lt=(1-N.y)/2*Gt;if(N.z>1||tt<se+16||tt+170>Bt-se||lt<V+30)return null;tt+170>y[0]-16&&(w=Math.max(w,y[3]+44-lt)),D=Math.max(D,lt)}return w>Gt-72-D?null:{...m,ay:m.ay+w/Gt}}function bm(){if(U){let pt=_s.map(ye=>ye.v),At=Math.max(...pt.map(ye=>ye.x)),Jt=pt.concat(Sr.filter(ye=>ye.x<=At+30)),Nt=new H;Jt.forEach(ye=>Nt.add(ye)),Nt.multiplyScalar(1/Jt.length),Nt.y=1;let It=Bt*.15,Qt=Gt*.16;return{v:Fi(Jt,0,64,[se+It,V+Qt,Bt-se-It,Gt-se-Qt],Nt),box:null,kryt:!1}}let m=Sm(),y=Wn(f.w/2,f.h/2);if(y.y=1,$e.aspect>=.8){let pt=Wn(0,0),At=Wn(f.w-1,0),Jt=qe=>(N.copy(qe).project($e),(N.x+1)/2*Bt),Nt=matchMedia("(min-width: 1921px) and (min-aspect-ratio: 181/100)").matches?Math.max(96,se-40)*.5:0,It={t:y,h:0,p:64,d:1,ax:Nt?.5:.475,ay:.5},Qt=.3,ye=3e3;for(let qe=0;qe<26;qe++)It.d=Math.sqrt(Qt*ye),vs(It),Jt(pt)<=Nt&&Jt(At)>=Bt-Math.max(Nt,Bt*.025)?Qt=It.d:ye=It.d;It.d=Qt;let Ve=yl(It,m);if(Ve)return{v:Ve,box:m,kryt:!0}}let w=Bt*.03,D=Gt*.08,B=new H;Sr.forEach(pt=>B.add(pt)),B.multiplyScalar(1/Sr.length),B.y=1;{let pt=yl(Fi(Sr,0,64,[se+w,V+D,Bt-se-w,Gt-28-D],B),m);if(pt)return{v:pt,box:m,kryt:!1}}{let pt=_s.map(Qt=>Qt.v),At=Math.max(...pt.map(Qt=>Qt.x)),Jt=pt.concat(Sr.filter(Qt=>Qt.x<=At+30)),Nt=new H;Jt.forEach(Qt=>Nt.add(Qt)),Nt.multiplyScalar(1/Jt.length),Nt.y=1;let It=yl(Fi(Jt,0,64,[se+w,V+Gt*.14,m[0]-36-160,Gt-28-Gt*.1],Nt),m);if(It)return{v:It,box:m,kryt:!1}}let tt=[se,V,m[0]-36,Gt-28],lt=(tt[2]-tt[0])*.06,vt=(tt[3]-tt[1])*.1;return{v:Fi(Sr,0,64,[tt[0]+lt,tt[1]+vt,tt[2]-lt,tt[3]-vt],B),box:m,kryt:!1}}function Em(){let m=ua();{let y=bm();xn[0]=y.v,ys=y.box,vl=y.kryt,gs.userData.u.uEdge.value.set(vl?.05:.16,vl?.1:.16)}{let y=ua(Id()),w=vm.concat(ym),D=[y[0],V-4,y[2],y[3]],B=Fi(w,0,52,D);for(let tt=0;tt<5;tt++){vs(B);let lt=1e9,vt=-1e9,pt=1e9,At=-1e9;for(let Qt of w){N.copy(Qt).project($e);let ye=(N.x+1)/2*Bt,Ve=(1-N.y)/2*Gt;lt=Math.min(lt,ye),vt=Math.max(vt,ye),pt=Math.min(pt,Ve),At=Math.max(At,Ve)}let Jt=2*B.d*Math.tan(ha()*Oi/2)/Gt,Nt=(lt+vt-(D[0]+D[2]))/2,It=(pt+At-(D[1]+D[3]))/2;B=Fi(w,0,52,D,B.t.clone().add(new H(Nt*Jt*.8,0,It*Jt*.8/Math.sin(52*Oi))))}xn[1]=B}for(let y of qs){let w=y.KV=[xn[0],xn[1]],D=y.SEG=[];{let B=(m[2]-m[0])*.08,tt=(m[3]-m[1])*.1;w[2]=Fi(Mm(y),y.SC.smer??193,50,[m[0]+B,m[1]+tt,m[2]-B*1.4,m[3]-tt]),y.SC.oddalit&&(w[2].d*=y.SC.oddalit)}if(y.STOPS.forEach((B,tt)=>{let[lt,vt,pt]=y.VIEW[B]||om;w[3+tt]={t:y.stopTarget[tt].clone(),h:lt,p:vt,d:pt*(y.CARA?1:1.15),ax:(m[0]+m[2])/2/Bt,ay:(m[1]+m[3])/2/Gt}}),y.CARA)for(let B=3;B<y.N;B++){let tt=y.stopIdx[B-3],lt=y.stopIdx[B-2],vt=w[B],pt=w[B+1],At=y.RW.slice(tt,lt+1).filter((Nt,It)=>It%4===0).concat([vt.t,pt.t],br(y,B-3),br(y,B-2),Er(y,B-3),Er(y,B-2)),Jt=Fi(At,ur(vt.h,pt.h,.5),(vt.p+pt.p)/2+3,m);Jt.d=Math.min(Math.max(Jt.d*1.05,vt.d,pt.d),Math.max(vt.d,pt.d)*1.35),D[B]=Jt}else for(let B=3;B<y.N;B++){let tt=w[B],lt=w[B+1],vt=[tt.t,lt.t,...y.bedWorld,...Er(y,B-3),...Er(y,B-2),...br(y,B-3),...br(y,B-2)],pt=Fi(vt,ur(tt.h,lt.h,.5),(tt.p+lt.p)/2+3,m);pt.d=Math.min(Math.max(pt.d*1.12,tt.d,lt.d),Math.max(tt.d,lt.d)*2.2),D[B]=pt}{let B=w[2],tt=w[3],lt=(y.CARA?y.RW.slice(0,y.stopIdx[0]+1).filter((pt,At)=>At%4===0):y.bedWorld.slice()).concat([tt.t],Er(y,0),br(y,0)),vt=Fi(lt,ur(B.h,tt.h,.6),yn(B.p,tt.p,.6),m);vt.d=he(vt.d*1.15,Math.min(B.d,tt.d),Math.max(B.d,tt.d)),vt.pres=!0,D[2]=vt}}xn=Yi.KV,Bi=Yi.SEG}function Ld(m,y){let w=_s.find(pt=>pt.id===m),D=_s.find(pt=>pt.id===y);if(!w||!D)return null;let B=w.v.distanceTo(D.v),tt=2*Math.atan(Math.tan(ha()*Oi/2)*$e.aspect),lt=ha()*Oi,vt=w.v.clone().lerp(D.v,.5);return vt.y=1,{t:vt,h:0,p:64,d:Math.min(xn[0].d,Math.max(70,(B/2+26)/Math.tan(tt/2)*1.25,(B/2+26)/Math.tan(lt/2)*1.1)),ax:.5,ay:xn[0].ay}}let Ys=null;function wm(m){let y=Ys||xn[0],w=xn[1],D=re(0,.45,m),B=re(.3,1,m);return{t:y.t.clone().lerp(w.t,D),h:ur(y.h,w.h,B),p:yn(y.p,w.p,B),d:y.d*Math.pow(w.d/y.d,B),ax:yn(y.ax,w.ax,D),ay:yn(y.ay,w.ay,D)}}let Ms=(m,y,w,D)=>{let B=2*y-(m+w)/2;return(1-D)*(1-D)*m+2*D*(1-D)*B+D*D*w},da=(m,y)=>((y-m)%360+540)%360-180;function Tm(m,y,w,D){let B=m.h+da(m.h,y.h),tt=B+da(y.h,w.h);return{t:new H(Ms(m.t.x,y.t.x,w.t.x,D),Ms(m.t.y,y.t.y,w.t.y,D),Ms(m.t.z,y.t.z,w.t.z,D)),h:Ms(m.h,B,tt,D),p:Ms(m.p,y.p,w.p,D),d:Math.exp(Ms(Math.log(m.d),Math.log(y.d),Math.log(w.d),D)),ax:Ms(m.ax,y.ax,w.ax,D),ay:Ms(m.ay,y.ay,w.ay,D)}}function Dd(m){if(m<=1)return wm(m);let y=Math.min(Math.floor(m),xs-1),w=m-y,D=xn[y],B=xn[y+1];if(Bi[y]&&Bi[y].pres)return Tm(D,Bi[y],B,w);let tt={t:D.t.clone().lerp(B.t,w),h:ur(D.h,B.h,w),p:yn(D.p,B.p,w),d:D.d*Math.pow(B.d/D.d,w),ax:yn(D.ax,B.ax,w),ay:yn(D.ay,B.ay,w)},lt=Math.sin(Math.PI*w);if(Bi[y]){let vt=Bi[y],pt=D.t.clone().lerp(B.t,.5),At=B.t.clone().sub(D.t).setY(0),Jt=At.lengthSq()||1,Nt=vt.t.clone().sub(pt);Nt.addScaledVector(At,-Nt.clone().setY(0).dot(At)/Jt),tt.t.addScaledVector(Nt,lt),tt.d*=Math.pow(Math.max(1,vt.d/Math.max(D.d,B.d)),lt),tt.p+=3*lt}else tt.d*=1+.12*lt;return tt}let Pn={on:!1,t0:0,dur:1.35,v:null},ni=null,Ud=(m,y)=>he((m.t.distanceTo(y.t)/Math.max(m.d,y.d)-.3)*.3,0,.32);function Ml(m,y,w,D=Ud(m,y),B=null){let tt=Math.log(y.d/m.d),lt=1+he(Math.abs(tt)/1.4),vt=tt<0?1-Math.pow(1-w,lt):Math.pow(w,lt),pt={t:m.t.clone().lerp(y.t,vt),h:ur(m.h,y.h,w),p:yn(m.p,y.p,w),d:m.d*Math.pow(y.d/m.d,w)*(1+D*Math.sin(Math.PI*w)),ax:yn(m.ax,y.ax,w),ay:yn(m.ay,y.ay,w)};return B&&pt.t.addScaledVector(B,Math.sin(Math.PI*w)),pt}let Sl=(m,y=1.35)=>{m&&Object.assign(Pn,{on:!0,t0:Ki,dur:y,v:{...m,t:m.t.clone()}})},Nd=qs.flatMap(m=>[{ro:m,T:2},...m.STOPS.map((y,w)=>({ro:m,T:3+w}))]),Od=m=>m<2?{T:Math.max(0,m)}:Nd[Math.min(m,Nd.length+1)-2],ge={u:0,from:0,to:0,t0:0,dur:1,tw:!1},Ki=0,Xn={on:!1,t0:0,n:0,p:0,d:0};function Am(m,y){Math.abs(m-ge.to)<1e-4||(Math.abs(m-ge.u)>.12||ge.tw?(ge.from=ge.u,ge.to=m,ge.t0=y,ge.dur=(Ys&&m>ge.u?1.5:m>ge.u?1.1+1.5*Math.abs(m-ge.u):.9+1.1*Math.abs(m-ge.u))*1,ge.tw=!0):ge.to=m)}function Rm(m,y){if(ge.tw){let w=he((m-ge.t0)/(ge.dur*1e3));ge.u=yn(ge.from,ge.to,Bs(w)),w>=1&&(ge.tw=!1)}else ge.u+=(ge.to-ge.u)*(1-Math.exp(-y*6))}let wr={t0:0},bl={on:!1},Mn={k:0,tg:0,k0:0,t0:0},fa=1;function Cm(m,y){if(!m||m===Yi)return;let w=Yi;w.MK.forEach(D=>{D.a.style.opacity=D.b.style.opacity=D.l.style.opacity=0,D.b._on=!1,D.g&&(D.g.style.opacity=0)}),w.BEDS.forEach(D=>{D.el.style.opacity=D.pin.style.opacity=0,D.el._on=!1}),ui.ro===m&&gl(!1),gm(w,y),fl(m),wr.t0=y,fa=0,Ut=!0}let Je={on:!1,t0:0,D:1,v0:null,w0:null,T0:1,T1:1,A:0,bok:null},vi=0,qn=0,Fd=null,Bd=1/60,kd=m=>re(0,1,m),Pm=m=>m*(1-m)*(1-m);function Im(m,y){let w=m.t.distanceTo(y.t)/Math.min(m.d,y.d),D=Math.abs(Math.log(y.d/m.d)),B=Math.abs(da(m.h,y.h))/90;return he(.7+.22*w+.3*D+.3*B,.75,1.6)}function Lm(m,y,w,D){let B=Math.min(m,y);return Math.abs(y-m)===1&&Number.isInteger(B)&&Bi[B]?he(Bi[B].d/Math.sqrt(w.d*D.d)-1,0,.45):Ud(w,D)}function Dm(m,y,w,D){let B=Math.min(m,y),tt=Math.abs(y-m)===1&&Number.isInteger(B)&&Bi[B];if(!tt)return null;let lt=D.t.clone().sub(w.t).setY(0),vt=lt.lengthSq(),pt=tt.t.clone().sub(w.t.clone().lerp(D.t,.5)).setY(0);return vt>1e-9&&pt.addScaledVector(lt,-pt.dot(lt)/vt),pt.lengthSq()>1e-6?pt.multiplyScalar(.8):null}function Um(m,y,w){return!m||!y||!(w>0)?null:{t:y.t.clone().sub(m.t).multiplyScalar(1/w),h:da(m.h,y.h)/w,p:(y.p-m.p)/w,ld:Math.log(y.d/m.d)/w,ax:(y.ax-m.ax)/w,ay:(y.ay-m.ay)/w}}function El(m,y,w=vi){let D=ni||xn[y],B=xn[y],tt=Je.on||Pn.on;Object.assign(Je,{on:!0,t0:m,v0:{...D,t:D.t.clone()},w0:tt?Um(Fd,ni,Bd):null,T0:w,T1:y,A:Lm(w,y,D,B),bok:Dm(w,y,D,B)}),Je.D=Im(D,B)*1,Mn.tg||(Pn.on=!1),Ut=!0}function Nm(m){let y=he((m-Je.t0)/(Je.D*1e3)),w=Ml(Je.v0,xn[Je.T1],kd(y),Je.A,Je.bok),D=Je.w0;if(D){let B=Pm(y)*Je.D;w.t.addScaledVector(D.t,B),w.h+=D.h*B,w.p+=D.p*B,w.d*=Math.exp(D.ld*B),w.ax+=D.ax*B,w.ay+=D.ay*B}return w}function zd(m,y){if((y!==Je.T1||!Je.on&&Math.abs(vi-y)>1e-6)&&El(m,y),!Je.on){vi=y;return}let w=he((m-Je.t0)/(Je.D*1e3));vi=yn(Je.T0,Je.T1,kd(w)),w>=1&&(Je.on=!1,vi=Je.T1)}let Vd=m=>{vi=m,Je.on=!1,Je.T1=m},_o={t:new H(1e9,0,0),b:0},yi={n:0,acc:0,fps:0},Zi={n:0,acc:0,rate:60},pa=0;function wl(m,y,w=0,D=0){N.copy(y).project($e);let B=N.z<1&&N.z>-1,tt=(N.x+1)/2*Bt+w,lt=(1-N.y)/2*Gt+D;return m.style.transform=`translate3d(${tt.toFixed(1)}px,${lt.toFixed(1)}px,0)`,B&&tt>-80&&tt<Bt+80&&lt>-40&&lt<Gt+40}let Tr=new H,ma=new H,Tl=new H,Om=new H(0,1,0),Al=new H;function Fm(m,y){if(Zi.acc+=y,Zi.n++,Zi.acc>1&&(Zi.rate=Zi.n/Zi.acc,Zi.n=0,Zi.acc=0),Ki+=dt(),Xn.on){let k=Xn.p?m-Xn.p:1e9;Xn.p=m,Xn.n=pa>0&&(k<45||Xn.d&&k<Xn.d*1.25)?Xn.n+1:0,Xn.d=k,Xn.n>=3&&!Lt.classList.contains("ccs-on")&&m-zs>220||m-Xn.t0>1200?Xn.on=!1:(Pn.on&&(Pn.t0=Ki),xl=m),Ut=!0}let w=p.idx>0||ue>=1?1:0,D=Math.max(1,ue),B=wr.t0?he((m-wr.t0)/450):1;wr.t0&&B>=1&&(wr.t0=0),(B<1||ui.ro)&&(Ut=!0);let tt=0;if(ht.on){let k=ht.ceka?0:ht.dur>0?he(ht.el/(ht.dur*1e3)):1;ht.k=tt=Bs(k),k>=1&&!ht.snap&&(ht.snap=1),Ut=!0}else if(ht.zpet){let k=he((m-ht.zpet)/600);tt=ht.k0*(1-Bs(k)),k>=1&&(ht.zpet=0),Ut=!0}let lt=re(.35,.9,tt);if(bl.on){let k=ga?ge.u:Pn.on?he((Ki-Pn.t0)/(Pn.dur*1e3)):1,Et=1-re(.02,.3,k);Et<=0&&(bl.on=!1),lt=Math.max(lt,Et),Ut=!0}{let k=He&&ge.u>.999&&!ht.on?1:0;if(k!==Mn.tg&&(Mn.tg=k,Mn.k0=Mn.k,Mn.t0=m,Sl(ni,k?1.6:1.2),Ut=!0),Mn.k!==k){let Et=(k?1200:450)*Math.abs(k-Mn.k0);Mn.k=Et<=0?k:yn(Mn.k0,k,he((m-Mn.t0)/Et)),Ut=!0}}let vt=re(0,.55,Mn.k),pt=re(.6,1,Mn.k),At=Bs(B)*(1-tt)*(1-vt)*(1-lt),Jt=w<1&&ge.u>.999&&(vi>1.002||Je.on&&Je.T1>1);!Jt&&!Xn.on&&Am(w,Ki);let Nt=ge.u;Rm(Ki,y),Ys&&ge.u>.985&&(Ys=null);let It=qn,Qt;{let k=Od(D);k.ro&&k.ro!==Yi&&ge.u>.999&&(Cm(k.ro,m),vi=qn=k.T,El(m,k.T,k.T)),Qt=k.ro&&k.ro!==Yi?Je.T1:he(k.T,1,xs),ks&&(ks=!1,ge.u>.999&&!Jt&&(!k.ro||k.ro===Yi)&&Math.abs(Qt-vi)>1.05&&(vi=qn=Qt,El(m,Qt,Qt),wr.t0=m,fa=0,Ut=!0))}Jt?(zd(m,1),qn=Math.max(1,vi)):ge.u<.999?(Vd(1),qn=ge.u):(zd(m,Qt),qn=Math.max(1,vi)),la&&ge.u>=.999&&(la=!1);let ye=la?1:he(qn),Ve=Math.abs(ye-Rd)>1e-4||!!xo,qe=It!==qn||Nt!==ge.u,Fn=ul.some(k=>k.p>=1&&Math.abs(qn-k.T)<.9)||dl.some(k=>k.p>=1&&Math.abs(qn-k.T)<.9);if(!(qe||Ve||Fn||Ut)){yi.n=0,yi.acc=0;return}if(Ut=!1,Ve||!Ad){let k=Td(ye);if(xo){let Et=Bs(he((m-xl)/1200));yr=qu(xo,k,Et),Et>=1&&(xo=null)}else yr=k;_m(yr),Ad=!0,Rd=ye}xm(m);let Te=Mn.tg?xn[1]:Je.on?Nm(m):Dd(he(qn,0,xs));if(Je.on&&(Ut=!0),Pn.on){let k=he((Ki-Pn.t0)/(Pn.dur*1e3));k>=1?Pn.on=!1:(Te=Ml(Pn.v,Te,Bs(k)),Ut=!0)}ht.on&&(Te=Ml(ht.v0,ht.v1,tt)),Fd=ni,Bd=y,ni=Te,vs(Te);let Ri=re(60,220,Te.d);el.forEach(k=>{k.userData.u.uTerm.value=Ri}),at.style.opacity=(Ri*.9).toFixed(3);let Ce=Math.pow(2,Math.ceil(Math.log2(Te.d*1.7)*4)/4);if(_o.t.distanceTo(Te.t)>Ce*.002||Ce!==_o.b||Ve){let k=yr.az*Oi,Et=yr.el*Oi,wt=Math.max(Ce*3,60),Ht=2*Ce/ei.shadow.mapSize.x;Tr.set(Math.sin(k)*Math.cos(Et),Math.sin(Et),-Math.cos(k)*Math.cos(Et)).normalize(),ma.crossVectors(Om,Tr).normalize(),Tl.crossVectors(Tr,ma),Al.copy(ma).multiplyScalar(Math.round(Te.t.dot(ma)/Ht)*Ht).addScaledVector(Tl,Math.round(Te.t.dot(Tl)/Ht)*Ht).addScaledVector(Tr,Te.t.dot(Tr)),ei.target.position.copy(Al),ei.position.copy(Al).addScaledVector(Tr,wt),Object.assign(ei.shadow.camera,{left:-Ce,right:Ce,top:Ce,bottom:-Ce,near:1,far:wt*2.5}),ei.shadow.camera.updateProjectionMatrix(),ei.shadow.normalBias=Ce*.0015,A.shadowMap.needsUpdate=!0,_o.t.copy(Te.t),_o.b=Ce}{let k=re(60,300,Te.d);en.fog.near=Te.d*(1.05+.7*k),en.fog.far=Te.d*(2.6+2*k)}let We=qn;{let k=ge.tw?he((Ki-ge.t0)/(ge.dur*1e3)):1,Et=(ge.to>=1?Math.max(re(.8,1,We),ge.tw?re(0,.16,k):1):re(.8,1,We))*(1-tt)*(1-lt),wt=Et*(1-.45*re(1.4,2.2,We)*At),Ht=Math.max(lt,1-Math.max(re(.2,.55,We),Et));Ai.userData.u.uGone.value=Ht,nl.visible=Ht<1,gs.userData.u.uHole.value.copy(Ht>0?em:pd),Ai.userData.u.uRegLn.value=Math.max(1-re(1.25,1.85,We),vt,tt),Ai.userData.u.uFill.value=gs.userData.u.uFill.value=1-Et,Ai.userData.u.uFocus.value=Math.max(1-re(40,150,Te.d),Et),Ai.userData.u.uLit.value=wt,gs.userData.u.uOvDim.value=Et*.85,Ai.userData.u.uKd.value=gs.userData.u.uKd.value=re(.1,1,Mn.k)*(1-tt)*(1-lt);let ne=Math.max(re(.85,1,We)*(1-re(1.02,1.28,We)),pt)*(1-tt)*(1-lt);for(let fe of gd)fe.ln.material.opacity=.85*ne,fe.cs.material.opacity=.45*ne,fe.ln.visible=fe.cs.visible=ne>.01;if(_i){let fe=wl(_i.el,_i.v);_i.el.style.opacity=fe?ne.toFixed(3):0}}il.visible=Te.d>24;let ii=Math.min(Math.floor(We),xs-1),di=We-ii,ki=We>=xs?cl.length-1:ii>=2?yn(ii===2?0:hl[ii-3],hl[ii-2],Go(di,go[ii-2].f0,go[ii-2].j)):0,$i=Math.max(0,Math.floor(ki)),si=We<3?re(1.55,2,We)*(1-re(2.05,2.3,We)):0,rt=si>.004,Rt=rt?si:1;oa.geometry.instanceCount=aa.geometry.instanceCount=rt?cl.length-1:$i,oa.visible=aa.visible=ra&&(rt||$i>0),oa.material.opacity=Rt,aa.material.opacity=ml*Rt,ll.material.opacity=pl*re(1.4,2,We)*(1-si),ll.visible=ra&&We>1.4;for(let k of yd){let Et=go[k.si],wt=Go(We-k.T+1,Et.r0,Et.E)*(k.ray?1-Go(We-k.T,.02,.45):1),Ht=rt?k.W.length-1:Math.round((k.W.length-1)*wt);k.rt.geometry.instanceCount=k.cs.geometry.instanceCount=Ht,k.rt.visible=k.cs.visible=Ht>0,k.rt.material.opacity=Rt,k.cs.material.opacity=ml*Rt,k.gh.material.opacity=pl*re(1.4,2,We)*(1-si),k.gh.visible=We>1.4}let Q=k=>(k.p=Math.max(Go(We-k.T+1,go[k.si].E,.985),al.hvezda&&k.dots?re(1.5,2,We):0)*(ra?1:1-Go(We-k.T,.02,.45)),k.line.geometry.instanceCount=Math.round((k.path.length-1)*k.p),k.line.visible=k.p>0,k.dots&&k.dots.reveal(k.p),k.p>=1&&Math.abs(We-k.T)<.9);for(let k of ul){let Et=Q(k);k.sts.visible=k.p>0,k.cabins.forEach((wt,Ht)=>{wt.visible=Et,Et&&wt.position.copy(Hc(k,(m/1e3/(k.len/.12)+Ht*.5)%1))})}let yt=(U?22:28)*2/(Gt*$e.projectionMatrix.elements[5]);for(let k of dl){let Et=Q(k);k.sprites.forEach((wt,Ht)=>{if(wt.visible=Et,!Et)return;let ne=(m/1e3/k.period+Ht/k.sprites.length)%1;wt.position.copy(Hc(k,ne)),wt.scale.set(yt,yt,1),wt.material.opacity=re(0,.06,ne)*(1-re(.94,1,ne))})}(At<1||fa<1)&&(mm(At),fa=At),Xm(Te,We,At,pt);{let k=A.getPixelRatio();rl.forEach(Et=>{Et.uniforms.uDpr.value=k})}if(A.render(en,$e),pa++,yi.n++,yi.acc+=y,yi.acc>1&&(yi.fps=Math.round(yi.n/yi.acc),yi.n=0,yi.acc=0,yi.fps<42&&yi.fps<Zi.rate*.8&&Zt>.8&&!ge.tw&&!Pn.on&&!Je.on&&!ht.on)){Zt=Math.max(.8,Zt-.15),A.setPixelRatio(Zt),A.setSize(Bt,Gt,!1);{let k=A.getPixelRatio();rl.forEach(Et=>{Et.uniforms.uDpr.value=k})}A.render(en,$e),Ut=!0}}let Ks=m=>{let y=m.className+document.fonts.status;return m._k!==y&&(m._k=y,m._w=m.offsetWidth,m._h=m.offsetHeight),[m._w,m._h]},Hd=(m,y)=>{m.className!==y&&(m.className=y)},Ar=(m,y,w)=>{m.style.transform=`translate3d(${y.toFixed(1)}px,${w.toFixed(1)}px,0)`},vo=m=>[y=>[m+8+y/2,0],y=>[-(m+8+y/2),0],(y,w)=>[0,-(m+6+w/2)],(y,w)=>[0,m+6+w/2],(y,w)=>[m*.7+6+y/2,-(m*.7+4+w/2)],(y,w)=>[m*.7+6+y/2,m*.7+4+w/2],(y,w)=>[-(m*.7+6+y/2),-(m*.7+4+w/2)],(y,w)=>[-(m*.7+6+y/2),m*.7+4+w/2],(y,w)=>[y/2-12,-(m+6+w/2)],(y,w)=>[y/2-12,m+6+w/2],(y,w)=>[12-y/2,-(m+6+w/2)],(y,w)=>[12-y/2,m+6+w/2]],Gd=12,Bm={innsbruck:[6,10,1],achensee:[8,4,2],"alpbachtal-a-wildschonau":[0,4,5],gastein:[3,9,5],nassfeld:[0,5,9]},Rl={},km=300;function zm(m){if(Rl[m])return Rl[m];let y=Bm[m]||[],w=[],D=(B,tt)=>{let lt=vo(7+[0,22,50,84][B])[tt],vt=(pt,At)=>lt(pt,At);vt.ring=B,w.push(vt)};for(let B=0;B<4;B++)for(let tt of y)D(B,tt);for(let B=0;B<4;B++)for(let tt=0;tt<Gd;tt++)y.includes(tt)||D(B,tt);return Rl[m]=w}let Vm=m=>vo(m).concat(vo(m+22),vo(m+50),vo(m+84)),Wd=m=>[(y,w)=>[0,-(m+9+w/2)],(y,w)=>[0,m+9+w/2],y=>[m+9+y/2,0],y=>[-(m+9+y/2),0]],Hm=m=>Wd(m).concat(Wd(m+20)),Gm=["tb","tt","tl","tr"];function Wm(){if(!r||U)return 1;let m=r.getBoundingClientRect().top-mt.getBoundingClientRect().top;return 1-re(Gt*.04,Gt*.22,V-m)}function Xm(m,y,w,D){let B=re(1.3,1.9,y)*(1-re(90,140,m.d))*w,tt=y<3?re(1.55,2,y)*(1-re(2.25,2.85,y)):0,lt=tt>.5,vt=!!al.hvezda,pt=re(1.5,2,y)*(1-re(90,140,m.d))*w,At=U?[4,4,Bt-4,Gt-4]:[ua()[0]-24,12,Bt-12,Gt-12],Jt=rt=>(N.copy(rt).project($e),N.z<1&&N.z>-1?[(N.x+1)/2*Bt,(1-N.y)/2*Gt]:null),Nt=(rt,Rt=0)=>rt&&rt[0]>At[0]-Rt&&rt[0]<At[2]+Rt&&rt[1]>At[1]-Rt&&rt[1]<At[3]+Rt,It=Rn?[Rn]:[],Qt=6,ye=(rt,Rt=Qt)=>It.some(Q=>rt[0]<Q[2]+Rt&&rt[2]>Q[0]-Rt&&rt[1]<Q[3]+Rt&&rt[3]>Q[1]-Rt),Ve=rt=>It.reduce((Rt,Q)=>Rt+Math.max(0,Math.min(rt[2],Q[2]+Qt)-Math.max(rt[0],Q[0]-Qt))*Math.max(0,Math.min(rt[3],Q[3]+Qt)-Math.max(rt[1],Q[1]-Qt)),0),qe=(rt,Rt,Q,yt,k)=>{let[Et,wt]=Ks(rt),Ht=rt._c!=null&&rt._c<yt.length?[rt._c,...yt.keys()]:[...yt.keys()],ne=Xe=>{let[oe,ln]=yt[Xe](Et,wt),En=Rt[0]+oe-Et/2,_n=Rt[1]+ln-wt/2;return[En,_n,En+Et,_n+wt]},fe=Xe=>Xe[0]>=At[0]&&Xe[2]<=At[2]&&Xe[1]>=At[1]&&Xe[3]<=At[3]+12,Le=-1,cn=null;for(let Xe of Ht){let oe=ne(Xe),ln=rt._on&&Xe===rt._c;if(fe(oe)&&!ye(oe,ln?0:Qt+(rt._on?0:4))){Le=Xe,cn=oe;break}}if(Le<0&&k){let Xe=1e18;for(let oe of Ht){let ln=ne(oe),En=Ve(ln)+(fe(ln)?0:1e9);En<Xe&&(Xe=En,Le=oe,cn=ln)}}return rt._on=Le>=0,Le<0?!1:(rt._c=Le,It.push(cn),Ar(rt,cn[0],cn[1]),!0)},Fn=(rt,Rt,Q,yt)=>{let k=It.at(-1),Et=he(Rt[0],k[0],k[2]),wt=he(Rt[1],k[1],k[3]),Ht=Et-Rt[0],ne=wt-Rt[1],fe=Math.hypot(Ht,ne)||1;rt.style.opacity=yt,rt.style.width=Math.max(0,fe-Q-5).toFixed(1)+"px",rt.style.transform=`translate3d(${(Rt[0]+Ht/fe*(Q+2)).toFixed(1)}px,${(Rt[1]+ne/fe*(Q+2)).toFixed(1)}px,0) rotate(${Math.atan2(ne,Ht).toFixed(3)}rad)`},Te=Sd.map((rt,Rt)=>{let Q=Jt(xd[Rt]),yt=Math.abs(y-(Rt+3))<.5,k=Nt(Q,30)&&B>.01,Et=lt||y>=Rt+3-.02,wt=yt?17:11;return{m:rt,q:Q&&[Q[0],Q[1]],cur:yt,on:k,r:wt,reached:Et}});for(let rt=0;rt<6;rt++)for(let Rt=0;Rt<Te.length;Rt++)for(let Q=Rt+1;Q<Te.length;Q++){let yt=Te[Rt],k=Te[Q];if(!yt.on||!k.on)continue;let Et=k.q[0]-yt.q[0],wt=k.q[1]-yt.q[1],Ht=Math.hypot(Et,wt),ne=yt.r+k.r+2;if(Ht>=ne)continue;Ht<.01&&(Et=0,wt=1,Ht=1);let fe=(ne-Ht)/2/Ht;yt.q[0]-=Et*fe,yt.q[1]-=wt*fe,k.q[0]+=Et*fe,k.q[1]+=wt*fe}Te.forEach(({m:rt,q:Rt,cur:Q,on:yt,r:k,reached:Et})=>{rt.a.style.opacity=yt?B:0,Hd(rt.a,Me("mk")+(Q?" cur":Et?"":" next"));{let wt=yt&&jn&&B>.5?"auto":"";rt.a.style.pointerEvents!==wt&&(rt.a.style.pointerEvents=wt)}yt&&(Ar(rt.a,Rt[0],Rt[1]),It.push([Rt[0]-k,Rt[1]-k,Rt[0]+k,Rt[1]+k]))}),Te.forEach(({m:rt,cur:Rt},Q)=>{if(!rt.g)return;let yt=Rt&&!lt?Jt(_d[Q]):null,k=Nt(yt,20);if(rt.g.style.opacity=k?B:0,k){let[Et,wt]=Ks(rt.g);Ar(rt.g,yt[0]-Et/2,yt[1]-wt/2),It.push([yt[0]-Et/2,yt[1]-wt/2,yt[0]+Et/2,yt[1]+wt/2])}}),bd.forEach((rt,Rt)=>{let Q=Jt(vd[Rt]),yt=Nt(Q,20)&&pt>.01,k=yt&&Te.some(ne=>ne.on&&Math.hypot(ne.q[0]-Q[0],ne.q[1]-Q[1])<14),Et=k?13:5;rt.pin.style.opacity=yt&&!k?pt:0,yt&&(Ar(rt.pin,Q[0],Q[1]),k||It.push([Q[0]-5,Q[1]-5,Q[0]+5,Q[1]+5])),rt.el._ik!==!lt&&(rt.el._ik=!lt,rt.el.classList.toggle("ik",!lt));let wt=yt&&qe(rt.el,Q,Et,Hm(Et),!0);rt.el.style.opacity=wt?pt:0;let Ht=Me("bed")+(vt?" base":"")+(lt?" hl":" ik")+(wt?" "+Gm[rt.el._c%4]:"");if(rt.el.className!==Ht){let ne=rt.el._c,fe=rt.el._k;rt.el.className=Ht,rt.el._k=fe,rt.el._c=ne}});let Ri=rt=>rt.on&&vt&&lt;[...Te.filter(rt=>rt.cur),...Te.filter(rt=>!rt.cur)].forEach(rt=>{let{m:Rt,q:Q,cur:yt,r:k}=rt;if(!Ri(rt)){Rt.b.style.opacity=Rt.l.style.opacity=0,Rt.b._on=!1;return}Hd(Rt.b,Me("ml")+(yt?" cur":vt?" co":""));let Et=qe(Rt.b,Q,k,Vm(k),yt);Rt.b.style.opacity=Et?B:0,Et&&Rt.b._c>=Gd?Fn(Rt.l,Q,k,B*.9):Rt.l.style.opacity=0});let Ce=re(110,260,m.d)*(1-re(.02,.2,ge.u))*Wm(),We=Math.max(re(.9,1,y)*(1-re(1.02,1.22,y)),D),ii=Math.max(Ce,We);Cd.forEach(rt=>{if(rt.m.kde==="ov"){let Rt=wl(rt.el,rt.vo);if(Rt&&ys&&Ce>.5){let Q=Jt(rt.vo);Q&&Q[0]>ys[0]-90&&Q[0]<ys[2]+10&&Q[1]>ys[1]-10&&Q[1]<ys[3]+16&&(Rt=!1)}if(rt.el.style.opacity=Rt?(ii*.95).toFixed(3):0,Rt&&Ce>.01){let Q=Jt(rt.vo),[yt,k]=Ks(rt.el);Q&&It.push([Q[0]-4,Q[1]-4,Q[0]-4+yt,Q[1]-4+k])}}else{let Rt=wl(rt.el,rt.vt||rt.vo);rt.el.style.opacity=Rt?We.toFixed(3):0}}),At=U?[4,4,Bt-4,Gt-4]:[se,V,Bt-12,Gt-12],ys&&Ce>.01&&It.push(ys);let di=_s.map(rt=>{let Rt=Ce>.01?Jt(rt.v):null;return[rt,Rt,Nt(Rt,0)]}),ki=di.filter(rt=>rt[2]).map(rt=>rt[1]),si=(ki.length>1?Math.hypot(Math.max(...ki.map(rt=>rt[0]))-Math.min(...ki.map(rt=>rt[0])),Math.max(...ki.map(rt=>rt[1]))-Math.min(...ki.map(rt=>rt[1]))):1e9)<km;if(di.forEach(([rt])=>{let Rt=Me("rp")+(si?" k":"");rt.el.className!==Rt&&(rt.el.className=Rt,rt.el._c=null)}),si){let rt=di.map(([,Q,yt])=>yt?[Q[0],Q[1]]:null),Rt=Math.max(...di.map(([Q])=>Ks(Q.el)[0]))+3;for(let Q=0;Q<16;Q++)for(let yt=0;yt<rt.length;yt++)for(let k=yt+1;k<rt.length;k++){let Et=rt[yt],wt=rt[k];if(!Et||!wt)continue;let Ht=wt[0]-Et[0],ne=wt[1]-Et[1],fe=Math.hypot(Ht,ne);if(fe>=Rt)continue;fe<.01&&(Ht=1,ne=0,fe=1);let Le=(Rt-fe)/2/fe;Et[0]-=Ht*Le,Et[1]-=ne*Le,wt[0]+=Ht*Le,wt[1]+=ne*Le}di.forEach(([Q,,yt],k)=>{if(Q.dot.style.opacity=0,Q.l.style.opacity=0,Q.el._on=!1,!yt){Q.el.style.opacity=0,Q.el.style.pointerEvents="";return}let[Et,wt]=Ks(Q.el),Ht=rt[k][0]-Et/2,ne=rt[k][1]-wt/2;Ar(Q.el,Ht,ne),It.push([Ht,ne,Ht+Et,ne+wt]),Q.el.style.opacity=Ce.toFixed(3),Q.el.style.pointerEvents=Ce>.5?"auto":""})}else di.forEach(([rt,Rt,Q])=>{rt.dot.style.opacity=Q?(Ce*.9).toFixed(3):0,Q&&(Ar(rt.dot,Rt[0],Rt[1]),It.push([Rt[0]-7,Rt[1]-7,Rt[0]+7,Rt[1]+7]))}),di.forEach(([rt,Rt,Q])=>{let yt=zm(rt.id),k=Q&&qe(rt.el,Rt,7,yt,!0);rt.el.style.opacity=k?Ce.toFixed(3):0,rt.el.style.pointerEvents=k&&Ce>.5?"auto":"",k&&yt[rt.el._c].ring>0?Fn(rt.l,Rt,7,(Ce*.9).toFixed(3)):rt.l.style.opacity=0});{let rt=ua(Id()),Rt=(rt[0]+rt[2])/2,Q=(rt[1]+rt[3])/2,yt=Math.max(re(.9,1,y)*(1-re(1.02,1.2,y)),D);for(let k of _l){if(yt<.002){k.el.style.opacity=0;continue}N.copy(k.v).project($e);let Et=(N.x+1)/2*Bt,wt=(1-N.y)/2*Gt,Ht=N.z<1&&Et>10&&Et<Bt-10&&wt>10&&wt<Gt-10,ne=m.t.clone().lerp(k.v,Math.min(1,m.d*.5/Math.max(.001,m.t.distanceTo(k.v))));ne.y=m.t.y,N.copy(ne).project($e);let fe=(N.x+1)/2*Bt-Rt,Le=(1-N.y)/2*Gt-Q,cn=Math.hypot(fe,Le)||1;fe/=cn,Le/=cn,k.w||(k.w=k.el.offsetWidth,k.h=k.el.offsetHeight);let Xe=k.w/2+6,oe=k.h/2+6,ln=(rt[2]-rt[0])/2-Xe,En=(rt[3]-rt[1])/2-oe,_n=Math.min(ln/Math.max(1e-4,Math.abs(fe)),En/Math.max(1e-4,Math.abs(Le)));k.el.style.transform=`translate3d(${(Rt+fe*_n-Xe+6).toFixed(1)}px,${(Q+Le*_n-oe+6).toFixed(1)}px,0)`,k.svg.style.transform=`rotate(${(Math.atan2(Le,fe)*57.2958).toFixed(1)}deg)`,k.el.style.opacity=Ht?0:yt.toFixed(3),k._x=Rt+fe*_n-Xe+6,k._y=Q+Le*_n-oe+6,k._on=!Ht}U&&qm(yt,Jt)}}function qm(m,y){let w=m<.002?[]:_l.filter(D=>D._on).sort((D,B)=>D._y-B._y);for(let D=1;D<w.length;D++){let B=w[D-1],tt=w[D];tt._x<B._x+B.w&&tt._x+tt.w>B._x&&tt._y<B._y+B.h+4&&(tt._y=B._y+B.h+4)}for(let D of w)D.el.style.transform=`translate3d(${D._x.toFixed(1)}px,${D._y.toFixed(1)}px,0)`;for(let D of Cd){if(!(+D.el.style.opacity>0))continue;let B=y(D.m.kde==="ov"?D.vo:D.vt||D.vo);if(!B)continue;let[tt,lt]=Ks(D.el),vt=B[0]-4,pt=B[1]-4;(vt<4||pt<4||vt+tt>Bt-4||pt+lt>Gt-4||w.some(At=>vt<At._x+At.w+4&&vt+tt>At._x-4&&pt<At._y+At.h+4&&pt+lt>At._y-4))&&(D.el.style.opacity=0)}if(_i&&+_i.el.style.opacity>0){let D=y(_i.v),[B,tt]=Ks(_i.el),lt=D?D[0]-16:0,vt=D?D[1]-9:0;(!D||w.some(pt=>lt<pt._x+pt.w+4&&lt+B>pt._x-4&&vt<pt._y+pt.h+4&&vt+tt>pt._y-4))&&(_i.el.style.opacity=0)}}function Cl(){$e.aspect=Bt/Gt,$e.updateProjectionMatrix();for(let m of sl)m.resolution.set(Bt,Gt);Em(),_s.forEach(m=>{m.el._k="",m.el._c=null}),_l.forEach(m=>{m.w=0}),Ut=!0}fl(qs[0]),Cl();let Xd=m=>{for(let y of fn)y.style.display=m?"":"none"};function Ym(){let m=[];en.traverse(y=>{m.push([y,y.visible,y.frustumCulled]),y.visible=!0,y.frustumCulled=!1}),vs(xn[1]||xn[0]);try{A.compile(en,$e),en.traverse(y=>{for(let w of[].concat(y.material||[])){for(let D of Object.values(w))D&&D.isTexture&&A.initTexture(D);for(let D of Object.values(w.userData&&w.userData.u||{}))D&&D.value&&D.value.isTexture&&A.initTexture(D.value)}}),A.shadowMap.needsUpdate=!0,A.render(en,$e)}finally{for(let[y,w,D]of m)y.visible=w,y.frustumCulled=D;A.setRenderTarget(null),A.clear(),A.shadowMap.needsUpdate=!0,_o.b=0,Ut=!0,ni&&vs(ni)}}function Km(){ni&&(vs(ni),A.shadowMap.needsUpdate=!0,A.render(en,$e))}let ga=!1;function Zm(m){Xd(!0),Cl();let y=ue,w=p.idx>0||y>=1?1:0,D=Od(Math.max(1,y)),B=()=>{D.ro&&fl(D.ro),ge.u=ge.to=w,w&&(qn=he(D.T,1,xs),Vd(qn))};m?(bl.on=!0,Object.assign(Xn,{on:!0,t0:performance.now(),n:0,p:0,d:0}),Ys=m.inside?Ld(m.from,p.id):null,xo=m.svetlo||Td(0),xl=performance.now(),la=!!w,w&&y<=1?ga=!0:(B(),Sl(Ys||xn[0],1.5),Ys=null)):B(),He&&w&&!ga&&(Mn.k=Mn.tg=1),qs.forEach(tt=>{tt!==Yi&&ol(tt)}),ni=Mn.tg?xn[1]:Dd(he(qn,0,xs))}function $m(){en.traverse(m=>{m.geometry&&!_e.has(m.geometry)&&m.geometry.dispose(),m.isLight&&m.shadow&&m.shadow.dispose();for(let y of[].concat(m.material||[])){for(let w of Object.values(y))w&&w.isTexture&&!_e.has(w)&&w.dispose();for(let w of Object.values(y.uniforms||{}))w&&w.value&&w.value.isTexture&&!_e.has(w.value)&&w.value.dispose();for(let w of Object.values(y.userData&&y.userData.u||{}))w&&w.value&&w.value.isTexture&&!_e.has(w.value)&&w.value.dispose();y.dispose()}}),A.renderLists.dispose();for(let m of fn)m.remove()}return{R:p,idx:p.idx,frame:Fm,measure:Cl,hopView:Ld,dispose:$m,start:Zm,ukaz:Xd,zahrat:Ym,prekresli:Km,zpet(){Sl(ni,.9),Ut=!0},regionNa(m,y){let w=U?1:Math.min(Bt/1440,Gt/900),D=null,B=1;for(let tt of _s){N.copy(tt.v).project($e);let lt=Math.hypot((N.x+1)/2*Bt-m,(1-N.y)/2*Gt-y)/(tt.rad*w+12);lt<B&&(B=lt,D=tt.id)}return D},poloha:()=>[...$e.position.toArray().map(m=>+m.toFixed(4)),+(ni?ni.d:0).toFixed(3),pa],get prilet(){return ga},get VLAST(){return ni},get svetlo(){return yr},get KV0(){return xn[0]},get flyU(){return ge.u},get drew(){return pa},get kd(){return Mn.k},get klid(){return Mn.k>=1&&!Pn.on&&!ge.tw&&Ki-Pn.t0>Pn.dur*1e3+150},get stoji(){return!Xn.on&&!ge.tw&&!Pn.on&&!Je.on}}}function Xi(p){let v=$,P=u[Pt],G=v.flyU>.5,ct=G?v.hopView(v.R.id,P.id):null,ot=(ht.tok||0)+1;Object.assign(ht,{on:!0,t0:p,dur:(G?1.1:.3)*1,v0:{...v.VLAST,t:v.VLAST.t.clone()},v1:G?ct||v.KV0:v.VLAST,k:0,k0:0,zpet:0,snap:0,inside:!!ct,ceka:!0,el:0,tok:ot}),i.classList.remove("ccs-unhop"),i.classList.add("ccs-hop");let _t=()=>{ht.on&&ht.tok===ot&&ht.ceka&&(ht.ceka=!1,ht.el=0,Ut=!0)};E(P).then(_t,_t)}function pr(p){ht.on=!1,ht.k0=ht.k,ht.zpet=p,ht.snap=0,$.zpet(),mr()}function mr(){i.classList.contains("ccs-hop")&&(i.classList.replace("ccs-hop","ccs-unhop"),setTimeout(()=>i.classList.remove("ccs-unhop"),600))}function Wo(){let p=A.domElement;Lt.width=p.width,Lt.height=p.height,Lt.getContext("2d").drawImage(p,0,0),Lt.classList.add("ccs-on")}let zs=0;function lo(){zs=performance.now(),Lt.classList.remove("ccs-on"),setTimeout(()=>{Lt.classList.contains("ccs-on")||(Lt.width=Lt.height=1)},600)}async function gr(){let p=$;ht.busy=!0;let v=u[Pt],P=null,G=null;if(ut&&ut.R===v){G=ut,ut=null,p.dispose(),X(v);try{Vs("start "+v.id,()=>G.start({from:p.R.id,inside:ht.inside,svetlo:p.svetlo}))}catch(ct){Xo(ct);return}return ho(G)}for(;v!==p.R;){try{P=await E(v)}catch(ct){console.error("Vzh\u016Fru do Rakouska: data regionu se nena\u010Detla",ct),v.chyba=performance.now()+8e3,P=null;break}if(u[Pt]===v)break;v=u[Pt],P=null}if(!P||v===p.R){ht.busy=!1,lo(),pr(performance.now());return}p.dispose(),ut&&(ut.dispose(),ut=null),X(v);try{G=Vs("stavba+start "+v.id,()=>{let ct=fr(v,P);return ct.zahrat(),ct.start({from:p.R.id,inside:ht.inside,svetlo:p.svetlo}),ct})}catch(ct){Xo(ct);return}ho(G)}function ho(p){let v=p.R;Object.assign(ht,{on:!1,k:0,k0:0,zpet:0,snap:0,busy:!1}),$=p,Ut=!0,Qe=!0,L(v.idx),Z(v.idx);let P=()=>{if($!==p)return;if(p.drew<2){requestAnimationFrame(P);return}if(lo(),!p.prilet){setTimeout(()=>{$===p&&!ht.on&&mr()},200);return}let G=()=>{$!==p||ht.on||(p.flyU>.12?mr():requestAnimationFrame(G))};requestAnimationFrame(G)};requestAnimationFrame(P)}let Vs=(p,v)=>v();function Wc(){let p=$.idx+1,v=u[p];!v||ut&&ut.R===v||Vt||v.chyba>performance.now()||(Vt=!0,E(v).then(P=>J(()=>{if(Vt=!1,!(wi||ht.on||ht.busy||$.idx!==p-1||!He)){ut&&(ut.dispose(),ut=null);try{let G=Vs("stavba "+v.id,()=>fr(v,P));G.ukaz(!1),Vs("grafika "+v.id,()=>G.zahrat()),$.prekresli(),ut=G,Ut=!0}catch(G){console.error("Vzh\u016Fru do Rakouska: dal\u0161\xED region se p\u0159edem nepostavil",G)}}}),()=>{Vt=!1}))}let wi=!1;function Xo(p){console.error("Vzh\u016Fru do Rakouska: mapa skon\u010Dila",p),wi=!0,ms=!1,cancelAnimationFrame(ta),i.classList.remove("ccs-mapa-on","ccs-hop","ccs-unhop","ccs-krystaly","ccs-v-uvodu","ccs-v-kamdal","ccs-mapa-stoji"),i.classList.add("ccs-bez-mapy"),ci(-1),bn(!1);for(let v of c)v.style.opacity=v.style.visibility=""}let M=[],W=[],st=new Map;function it(p){if(p&&p.typ==="region")return{reg:p.R.idx,SQ:1,KD:!1};if(p&&p.typ==="cesta")return{reg:p.R.idx,SQ:2+p.c.base+p.c.i,KD:!1};if(p&&p.typ==="kamdal")return{reg:p.R.idx,SQ:p.R.BANDN+1,KD:!0};if(p&&p.typ==="zaver"){let v=u[u.length-1];return{reg:v.idx,SQ:v.BANDN+1,KD:!!v.kamdal}}return{reg:0,SQ:0,KD:!1}}function X(p){let v=it(M[de]);v.reg===p.idx?(ue=v.SQ,He=v.KD):(ue=p.idx>0?1:0,He=!1)}function bt(){let p=Math.max(0,document.documentElement.scrollHeight-innerHeight);return M.map(v=>{let P=v.el.getBoundingClientRect(),G=he(Math.round(P.top+scrollY-et),0,p),ct=he(Math.round(P.bottom+scrollY-innerHeight),0,p);return{F:v,A:G,B:ct,lo:Math.min(G,ct),hi:Math.max(G,ct)}})}function kt(p,v){let P=Ko();for(let ct=0;ct<p.length;ct++)if(v>=p[ct].lo-P&&v<=p[ct].hi+P)return{i:ct,ve:!0};let G=0;for(;G<p.length&&p[G].lo<=v;)G++;return{i:G,ve:!1}}let Yt=(p,v)=>{let P=0,G=1/0;return p.forEach((ct,ot)=>{let _t=v<ct.lo?ct.lo-v:v>ct.hi?v-ct.hi:0;_t<G&&(G=_t,P=ot)}),P};function Kt(p,v,P){let G=p[v]&&p[v].F.typ,ct=p[P]&&p[P].F.typ,ot=(_t,me)=>G===_t&&ct===me||G===me&&ct===_t;return ot("uvod","prehled")?P>v?1.5:1.4:ot("prehled","region")?P>v?1.1:1.2:ot("kamdal","region")?1.3:1}let xe=36,ve=()=>Math.max(160,Gt-V-16),ee=()=>U?Math.max(160,innerHeight-et-Gt-24-xe):ve();function Ue(p){let v=p.karty,P=p.sec;P.classList.add("ccs-mer"),P.style.setProperty("--ccs-hd","0px");let G=Math.max(0,...v.map(ot=>{let _t=ot.querySelector(".ccs-misto-hd");return _t?_t.offsetHeight:0}));P.style.setProperty("--ccs-hd",G+"px");let ct=Math.max(...v.map(ot=>ot.offsetHeight));P.classList.remove("ccs-mer"),P.style.setProperty("--ccs-dh",Math.round(Math.min(ct,ee()))+"px")}let Ke=()=>{if(Ge)for(let p of W)Ue(p);uo.forEach(xr)};function Ze(p){let v=p.karty.length,P=document.activeElement;p.sec.dataset.ccsIndex=String(p.i),p.sec.classList.toggle("ccs-posledni",Ge&&p.i===v-1),p.karty.forEach((G,ct)=>{let ot=ct-p.i;ot===0?G.removeAttribute("data-ccs-za"):G.dataset.ccsZa=ot<0?"-1":String(Math.min(ot,4)),G.classList.toggle("ccs-aktivni",ot===0),G.inert=ot!==0}),p.sipL&&(p.sipL.disabled=p.i===0,p.sipR.disabled=p.i===v-1,P===p.sipL&&p.sipL.disabled?p.sipR.focus({preventScroll:!0}):P===p.sipR&&p.sipR.disabled&&p.sipL.focus({preventScroll:!0}))}function bn(p){Ge=p;for(let v of W)if(v.ovl&&(v.ovl.hidden=!p),p)Ze(v),Ue(v);else{v.sec.classList.remove("ccs-posledni"),qi(v),v.sec.classList.remove("ccs-napoveda");for(let P of v.karty)P.removeAttribute("data-ccs-za"),P.inert=!1;v.sec.style.removeProperty("--ccs-dh"),v.sec.style.removeProperty("--ccs-hd")}}let Be=matchMedia("(prefers-reduced-motion: reduce)"),$t={D:420,E:"cubic-bezier(.22, .68, .26, 1)"},ai=(p,v)=>`translate(${p.toFixed(1)}px, 0px) scale(${v.toFixed(4)})`,Oe=ai(0,1),Qn=p=>ai(-.5*p.karty[0].offsetWidth,.92);function ds(p,v){let P=getComputedStyle(p.sec),G=he(v,1,3),ct=parseFloat(P.getPropertyValue("--ccs-zx"+G))||0,ot=parseFloat(P.getPropertyValue("--ccs-zs"+G))||1,_t=p.karty[0].offsetWidth;return ai(ct+(1-ot)*_t,ot)}let mn=new Map;function qi(p){let v=mn.get(p);if(mn.delete(p),v)for(let P of v)P.cancel()}function rn(p,v,P){let G=P>v,ct=p.karty[v],ot=p.karty[P],_t=new Map;for(let an of mn.get(p)||[]){let un=an.effect&&an.effect.target;if(un&&!_t.has(un)){let hi=getComputedStyle(un);_t.set(un,[hi.transform,+hi.opacity])}}let me=an=>an===0?Oe:an<0?Qn(p):ds(p,an),Re=p.karty.map((an,un)=>me(un-v));if(qi(p),p.sec.classList.contains("ccs-napoveda")&&p.sec.classList.remove("ccs-napoveda"),p.i=P,Ze(p),Be.matches||!ot.animate)return;let fn=[],Ne="visible",tn=(an,un,hi)=>{let dn=_t.get(an);return dn?[dn[0]!=="none"?dn[0]:Oe,dn[1]]:[Re[un],hi]},Ti=(an,un,hi)=>{fn.push(an.animate(un,{duration:$t.D,easing:$t.E,fill:"backwards",...hi}))};p.karty.forEach((an,un)=>{let hi=un-v,dn=un-P;if(hi<0&&dn<0)return;let[Wn,en]=tn(an,un,hi<0?0:1);an===ct&&G?Ti(an,[{transform:Wn,opacity:en,visibility:Ne},{opacity:en,offset:.4,visibility:Ne},{transform:Qn(p),opacity:0,visibility:Ne}]):an===ot&&!G?Ti(an,[{transform:Wn,opacity:en,visibility:Ne},{opacity:1,offset:.5},{transform:Oe,opacity:1}]):dn<0?Ti(an,[{transform:Wn,opacity:en,visibility:Ne},{transform:Wn,opacity:0,visibility:Ne}],{duration:$t.D*.5,easing:"linear"}):hi<0?Ti(an,[{transform:me(dn),opacity:0},{transform:me(dn),opacity:1}],{duration:$t.D*.6,delay:$t.D*.25,easing:"linear"}):Ti(an,[{transform:Wn,opacity:en},{transform:me(dn),opacity:1}])}),mn.set(p,fn),Promise.all(fn.map(an=>an.finished)).then(()=>{mn.get(p)===fn&&mn.delete(p)},()=>{})}let Cn={c:null,t:0};function Hs(p){let v=Cn.c;if(!v)return;let P=M[de];if(!P||P.c!==v||v.i!==0||!Ge){Cn.c=null;return}if(!jc()||mn.has(v)){Cn.t=p;return}p-Cn.t<350||(Cn.c=null,!Be.matches&&(v.sec.classList.contains("ccs-napoveda")&&(v.sec.classList.remove("ccs-napoveda"),v.sec.offsetWidth),v.sec.classList.add("ccs-napoveda"),clearTimeout(v.napT),v.napT=setTimeout(()=>v.sec.classList.remove("ccs-napoveda"),1600)))}function gn(p,v,{anim:P=!0}={}){if(v=he(v,0,p.karty.length-1),v===p.i)return!1;let G=p.karty[p.i],ct=G.contains(document.activeElement);P&&Ge?rn(p,p.i,v):(qi(p),p.sec.classList.contains("ccs-napoveda")&&p.sec.classList.remove("ccs-napoveda"),p.i=v,Ze(p)),P&&U&&nd();let ot=p.karty[v];if(ct&&(ot.hasAttribute("tabindex")||ot.setAttribute("tabindex","-1"),ot.focus({preventScroll:!0})),ot.scrollTop&&(ot.scrollTop=0),xr(ot),Ge&&!U&&!Ot.on&&ms){let _t=M.findIndex(me=>me.c===p);if(_t===de){let me=bt()[_t];scrollY>me.lo+2&&li(me.lo,.45,!0)}}return Qe=!0,Ut=!0,!0}function ci(p){let v=M[de],P=M[p];return de=p,v&&v.akt&&v.akt.classList.remove("ccs-aktivni"),P&&P.akt&&P.akt.classList.add("ccs-aktivni"),i.classList.toggle("ccs-v-kamdal",!!P&&P.typ==="kamdal"),v}let ti={n:-1,z:-1,i:0};function qo(p){let v=p&&p.R?"#"+p.R.sec.id:"",P=location.hash;if(!(P===v||P&&!P.startsWith("#ccs-")))try{history.replaceState(history.state,"",location.pathname+location.search+v)}catch{}}function $u(p){let v=de,P=ci(p),G=M[p];if(qo(G),jn=!!G&&G.typ==="cesta",jn){let _t=ti.n===p&&ti.z===v&&Math.abs(p-v)===1?ti.i:0,me=G.c.vstup??_t;G.c.vstup=null,gn(G.c,me,{anim:!1}),me===0&&(Cn.c=G.c,Cn.t=performance.now())}if(P&&P.typ==="cesta"&&P.c.i>0?Object.assign(ti,{n:v,z:p,i:P.c.i}):ti.n=-1,G)for(let _t of G.el.querySelectorAll(".ccs-karta"))_t.scrollTop&&(_t.scrollTop=0),xr(_t);let ct=P&&it(P),ot=it(G);ct&&ct.reg===ot.reg&&Math.abs(ot.SQ-ct.SQ)>1&&(ks=!0)}i.addEventListener("click",p=>{let v=p.target instanceof Element&&p.target.closest(".ccs-dal");if(v&&Ge&&!wi){let ct=M.findIndex(_t=>_t.c&&_t.c.ovl&&_t.c.ovl.contains(v)),ot=bt();ct>=0&&ot[ct+1]&&(we.used=!0,li(ot[ct+1].lo,Kt(ot,ct,ct+1),!1));return}let P=p.target instanceof Element&&p.target.closest(".ccs-sip");if(!P||!Ge||wi)return;let G=W.find(ct=>ct.ovl&&ct.ovl.contains(P));G&&gn(G,G.i+(P.classList.contains("ccs-sip-l")?-1:1))}),Ct.addEventListener("click",p=>{let v=p.target instanceof Element&&p.target.closest("[data-ccs-misto]"),P=M[de];if(!v||!Ge||!P||P.typ!=="cesta")return;let G=P.c.karty.findIndex(ct=>ct.dataset.misto===v.dataset.ccsMisto);G>0&&gn(P.c,G)});let Ju=()=>{let p=M[de];return!wi&&!!$&&!!p&&p.typ==="prehled"&&$.flyU<.2&&!ht.on},ju=p=>{let v=p.target instanceof Element&&p.target.closest(".ccs-m-rp[data-ccs-region]");if(v)return v.dataset.ccsRegion;let P=mt.getBoundingClientRect();return $.regionNa(p.clientX-P.left,p.clientY-P.top)};mt.addEventListener("click",p=>{if(p.button!==0||!Ju())return;let v=u.find(P=>P.id===ju(p));v&&(i.dispatchEvent(new CustomEvent("ccs-akce")),Ge?Yc(v.karta):qc(v.karta))}),mt.addEventListener("mousemove",p=>{let v=Ju()&&ju(p)?"pointer":"";mt.style.cursor!==v&&(mt.style.cursor=v)},{passive:!0});let Vp=e(s.querySelector('[data-popisek="cist"]')),uo=[...i.querySelectorAll(".ccs-region .ccs-karta")],Qu=24;function xr(p){let v=Ge&&!p.dataset.ccsZa&&p.scrollHeight-p.scrollTop-p.clientHeight>Qu;v!==p.classList.contains("ccs-vic")&&p.classList.toggle("ccs-vic",v);let P=v&&p.querySelector(":scope > .ccs-rg-hlava"),G=!!P&&P.getBoundingClientRect().bottom>p.getBoundingClientRect().bottom-30;G!==p.classList.contains("ccs-cist-tma")&&p.classList.toggle("ccs-cist-tma",G)}for(let p of uo){let v=Fe("button",{type:"button",class:"ccs-cist","aria-label":Vp,html:"<span>"+Vo("dolu",14,"currentColor",2.4)+"</span>"});v.addEventListener("click",P=>{P.stopPropagation(),p.scrollBy({top:p.clientHeight*.75,behavior:"smooth"})}),p.append(v),p.addEventListener("scroll",()=>{p._st=performance.now(),xr(p)},{passive:!0})}i.addEventListener("click",()=>{Ge&&(requestAnimationFrame(()=>uo.forEach(xr)),setTimeout(()=>uo.forEach(xr),450))});let td=p=>Ge&&p instanceof Element?p.closest(".ccs-svet .ccs-karta:not([data-ccs-za])"):null,Xc=(p,v)=>!!p&&(v>0?p.scrollHeight-p.scrollTop-p.clientHeight>Qu:p.scrollTop>2),Hp=()=>{let p=M[de];return!p||!Ge?null:p.typ==="cesta"?p.c.karty[p.c.i]:p.akt&&p.akt.matches(".ccs-karta")?p.akt:null},ed=!1,nd=()=>{ed||(ed=!0,i.classList.add("ccs-swiped"))},Gs=null,fo=!1,Yo=-1,Gp=(p,v,P)=>{let{i:G,ve:ct}=kt(p,v),ot=p.length;if(ct){let _t=G+P;return _t>=0&&_t<ot}return P>0?G<ot:G>0};function Wp(p){if(Ot.on){p===Ot.dir&&(performance.now()-Ot.t0)/Ot.D>.5&&(Ot.fronta=p);return}$o(p,scrollY,bt(),!0,0)}i.addEventListener("touchstart",p=>{if(Gs=null,!U||!Ge||!po()||p.touches.length!==1||!(p.target instanceof Element))return;let v=p.touches[0];Gs={x:v.clientX,y:v.clientY,t0:performance.now(),sc:td(p.target),druh:"",hotovo:!1}},{passive:!0}),i.addEventListener("touchmove",p=>{let v=Gs;if(!v)return;if(p.touches.length!==1){Gs=null;return}let P=p.touches[0],G=P.clientX-v.x,ct=P.clientY-v.y,ot=Math.abs(G),_t=Math.abs(ct);if(!v.druh){if(Math.max(ot,_t)<6)return;ot>_t?v.druh="strana":(v.dir=ct<0?1:-1,v.druh=Xc(v.sc,v.dir)?"text":Gp(bt(),Ot.on?Ot.p1:scrollY,v.dir)?"patro":"web")}if(!(v.druh==="text"||v.druh==="web")&&(p.cancelable&&p.preventDefault(),!v.hotovo))if(v.druh==="strana"&&ot>=50&&ot>1.3*_t){v.hotovo=!0;let me=M[de];me&&me.typ==="cesta"&&gn(me.c,me.c.i+(G<0?1:-1))!==!1&&nd()}else v.druh==="patro"&&_t>=50&&_t>1.3*ot&&(v.hotovo=!0,fo=!0,v.sc&&v.sc._st>v.t0-450||Wp(v.dir))},{passive:!1}),i.addEventListener("touchend",()=>{Gs=null,fo=!1},{passive:!0}),i.addEventListener("touchcancel",()=>{Gs=null},{passive:!0});let fs=null;i.addEventListener("touchstart",p=>{let v=Ge&&!U&&p.touches.length===1&&p.target instanceof Element&&p.target.closest("section.ccs-cesta"),P=v&&W.find(G=>G.sec===v);fs=P?{c:P,x:p.touches[0].clientX,y:p.touches[0].clientY}:null},{passive:!0}),i.addEventListener("touchend",p=>{if(!fs)return;let v=p.changedTouches[0],P=v.clientX-fs.x,G=v.clientY-fs.y;Math.abs(P)>50&&Math.abs(P)>1.6*Math.abs(G)&&gn(fs.c,fs.c.i+(P<0?1:-1)),fs=null},{passive:!0});let _r=l&&{domu:l.querySelector(".ccs-menu-domu"),domuOn:!1,pol:u.map(p=>{let v=l.querySelector(`li[data-region="${p.id}"]`),P=v&&v.querySelector(".ccs-menu-b");return P?{R:p,a:P,bar:v.querySelector(".ccs-menu-pr i"),on:!1,p:-1}:null}).filter(Boolean)},id=(p,v)=>{v?p.setAttribute("aria-current","true"):p.removeAttribute("aria-current")};function Xp(p){if(!_r)return;let v=u[Pt],P=Pt===0&&p===0;_r.domu&&P!==_r.domuOn&&(_r.domuOn=P,id(_r.domu,P));for(let G of _r.pol){let ct=!P&&G.R===v;if(ct!==G.on&&(G.on=ct,id(G.a,ct)),ct&&G.bar){let ot=he((p-1)/Math.max(1,v.KARTY.length-1));Math.abs(ot-G.p)>.001&&(G.p=ot,G.bar.style.transform=`scaleX(${ot.toFixed(3)})`)}}}let sd=p=>{let v=p&&i.querySelector("#"+CSS.escape(p));return v&&v.matches(".ccs-region")&&v.querySelector(".ccs-karta-region")||v},rd=p=>{p.hasAttribute("tabindex")||p.setAttribute("tabindex","-1"),p.focus({preventScroll:!0})};function qc(p){Ot.on=!1,Ot.fronta=0,Ws(qp(p,parseFloat(getComputedStyle(p).scrollMarginTop)||0)),Ot.st=null,Ot.yk=-1,rd(p)}function Yc(p,v=!1){let P=M.findIndex(_t=>_t.el.contains(p));if(P<0){qc(p);return}let G=M[P],ct=bt(),ot=Yt(ct,Ot.on?Ot.p1:scrollY);if(Ot.fronta=0,G.typ==="cesta"){let _t=Math.max(0,G.c.karty.indexOf(p));P===de?gn(G.c,_t):G.c.vstup=_t}P===ot?!Ot.on&&(scrollY<ct[P].lo-2||scrollY>ct[P].hi+2)&&li(ct[P].lo,.5,!0):!v&&Math.abs(P-ot)===1&&po()&&(U||!vr)?(we.used=!0,li(ct[P].lo,Kt(ct,ot,P),!1)):(Ot.on=!1,Ws(ct[P].lo),Ot.st=ct[P].lo,Ot.yk=-1),Qe=!0,requestAnimationFrame(()=>requestAnimationFrame(()=>rd(p.inert&&G.typ==="cesta"?G.el:p)))}if(i.addEventListener("click",p=>{if(wi||p.defaultPrevented||p.button!==0||p.metaKey||p.ctrlKey||p.shiftKey||p.altKey)return;let v=p.target.closest('a[href^="#ccs-"]');if(!v||!i.contains(v))return;let P=sd(decodeURIComponent(v.getAttribute("href").slice(1)));if(!P)return;p.preventDefault(),Ge?Yc(P):qc(P);let G=v.closest(".ccs-menu-reg");G&&G.classList.add("ccs-menu-zavri")}),l)for(let p of l.querySelectorAll(".ccs-menu-reg"))p.addEventListener("mouseleave",()=>p.classList.remove("ccs-menu-zavri")),p.addEventListener("focusout",v=>{p.contains(v.relatedTarget)||p.classList.remove("ccs-menu-zavri")});let Ot={on:!1,p0:0,p1:0,t0:0,D:1,dobeh:!1,set:0,end:0,st:null,ts:0,yk:-1,est:0,dir:0,fronta:0},we={t:-1e9,dir:0,r:[],peak:0,pad:!1,t0:0,used:!0,pix:!1},ps={od:-1e9,do:-1e9},qp=(p,v)=>Math.round(scrollY+p.getBoundingClientRect().top-v),Ko=()=>Math.max(12,.03*innerHeight);function od(p,v){let P=Math.abs(p),G=Math.sign(p),ct=v-we.t,ot=P/Math.max(8,Math.min(ct,100)),_t=we.r,me=we.t<ps.do&&v>ps.od&&ps.od-we.t<250,Re=ct>200&&!me||G!==we.dir;if(!Re&&we.pad&&v-we.t0>250&&P>=10){let fn=_t[_t.length-1]||0,Ne=_t[_t.length-2]||0,tn=_t[_t.length-3]||Ne;ot>fn&&fn>Ne&&ot>=1.8*Math.min(fn,Ne,tn)&&(Re=!0)}return Re&&(we.r=[],we.peak=0,we.pad=!1,we.t0=v,we.used=!1,we.pix=!1),we.t=v,we.dir=G,we.r.push(ot),we.r.length>6&&we.r.shift(),ot>we.peak?we.peak=ot:ot<.6*we.peak&&(we.pad=!0),Re}let vr=Ku&&!matchMedia("(any-pointer: fine)").matches,Zo=p=>{vr=p,i.classList.contains("ccs-ruka")!==p&&i.classList.toggle("ccs-ruka",p)};Zo(vr),addEventListener("touchstart",()=>{Zo(!0),fo=!1},{passive:!0,capture:!0}),addEventListener("pointerdown",p=>Zo(p.pointerType==="touch"),{passive:!0,capture:!0});for(let p of["wheel","keydown"])addEventListener(p,()=>Zo(!1),{passive:!0,capture:!0});let po=()=>ms&&!wi,Ws=p=>{try{scrollTo({top:p,behavior:"instant"})}catch{scrollTo(0,p)}};function li(p,v,P){let G=scrollY;if(p=Math.round(p),Ot.dir=Math.sign(p-G),Math.abs(p-G)<2){Ws(p),Ot.on=!1,Ot.end=performance.now(),Ot.st=p;return}Object.assign(Ot,{on:!0,p0:G,p1:p,t0:performance.now(),D:v*1e3,dobeh:P,set:G}),Qe=!0}function Yp(p){if(Math.abs(scrollY-Ot.set)>60&&!(vr&&fo)){Ot.on=!1,Ot.fronta=0,Qe=!0;return}let v=he((p-Ot.t0)/Ot.D),P=Ot.dobeh?1-(1-v)**3:Bs(v);if(Ot.set=Math.round(yn(Ot.p0,Ot.p1,P)),Ws(Ot.set),Qe=!0,v>=1){Ot.on=!1,Ot.end=p,Ot.st=Ot.p1;let G=Ot.fronta;Ot.fronta=0,G&&po()&&$o(G,scrollY,bt(),!0,0)}}function Kc(p,v,P){return v?(Ot.est=(we.r.length<=1?p:v>0?Math.max(Ot.est,p):Math.min(Ot.est,p))+v,(v>0?Ot.est<P:Ot.est>P)?(we.pix=!0,!1):(we.used=!0,li(P,he(.2+.5*Math.abs(P-p)/innerHeight,.25,.6),!0),!0)):!1}function $o(p,v,P,G,ct,ot=!1){if(!G)return!0;let _t=Ko(),me=P.length,{i:Re,ve:fn}=kt(P,v);if(fn){let Ne=P[Re];if(p>0?v>=Ne.B-_t:v<=Ne.A+_t){let tn=Re+p;return tn<0||tn>=me?!1:ot&&we.pix?(we.used=!0,li(p>0?Ne.B:Ne.A,.25,!0),!0):(we.used=!0,li(P[tn].lo,Kt(P,Re,tn),!1),!0)}return Kc(v,ct,p>0?Ne.B:Ne.A)}if(p>0){if(Re>=me)return!1;if(Re===0)return Kc(v,ct,P[0].lo)}else{if(Re===0)return!1;if(Re>=me)return Kc(v,ct,P[me-1].hi)}return we.used=!0,li(p>0?P[Re].lo:P[Re-1].hi,.6,!0),!0}let Jo={t:-1e9,dir:0,r:[],peak:0,pad:!1,t0:0,used:!0,pix:!1},jo=0;function Kp(p,v){let P={...we};Object.assign(we,Jo);try{return od(p,v)}finally{Object.assign(Jo,we),Object.assign(we,P)}}function Zp(p){let v=M[de];if(!Ge||!v||v.typ!=="cesta")return!1;p.preventDefault();let P=p.deltaX*(p.deltaMode===1?33:p.deltaMode===2?innerWidth:1);return Kp(P,p.timeStamp||performance.now())&&(jo=0),jo+=P,!Jo.used&&!Ot.on&&Math.abs(jo)>=24&&(Jo.used=!0,gn(v.c,v.c.i+Math.sign(jo))),!0}i.addEventListener("wheel",p=>{if(!po()||p.ctrlKey)return;if(Math.abs(p.deltaX)>Math.abs(p.deltaY)){Zp(p);return}let v=p.deltaY*(p.deltaMode===1?33:p.deltaMode===2?innerHeight:1),P=Math.sign(v);if(!P)return;let G=performance.now();G-Xs>250&&G-ps.do>50&&(ps.od=Xs,ps.do=G);let ct=od(v,p.timeStamp||G);if(Ot.ts=G,Ot.on){p.preventDefault(),ct&&(we.used=!0,P===Ot.dir&&(G-Ot.t0)/Ot.D>.5&&(Ot.fronta=P));return}if(!we.used&&Xc(td(p.target),P)){we.pix=!0;return}$o(P,scrollY,bt(),!we.used,v,!0)&&p.preventDefault()},{passive:!1}),document.addEventListener("keydown",p=>{if(!po()||p.defaultPrevented||p.altKey||p.ctrlKey||p.metaKey)return;let v=p.key,P=p.target instanceof Element?p.target:null;if(P&&P.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])'))return;let G=0,ct=0;if(v==="ArrowDown"||v==="PageDown"||v===" "&&!p.shiftKey)G=1;else if(v==="ArrowUp"||v==="PageUp"||v===" "&&p.shiftKey)G=-1;else if(v==="ArrowRight"||v==="ArrowLeft")ct=v==="ArrowRight"?1:-1;else return;if(v===" "&&P&&P.closest('button, summary, [role="button"]'))return;let ot=bt(),_t=Ot.on?Ot.p1:scrollY,me=Ko();if(_t<ot[0].lo-me||_t>ot[ot.length-1].hi+me)return;if(ct){let tn=M[de];Ge&&tn&&tn.typ==="cesta"&&(p.preventDefault(),gn(tn.c,tn.c.i+ct));return}if(Ot.on){p.preventDefault(),G===Ot.dir&&(performance.now()-Ot.t0)/Ot.D>.5&&(Ot.fronta=G);return}{let tn=Hp();if(Xc(tn,G)){p.preventDefault(),tn.scrollBy({top:G*(v==="ArrowDown"||v==="ArrowUp"?100:tn.clientHeight*.75),behavior:"smooth"});return}}let{i:Re,ve:fn}=kt(ot,_t),Ne=ot[Re];if(fn&&(G>0?_t<Ne.B-me:_t>Ne.A+me)){p.preventDefault();let tn=v==="ArrowDown"||v==="ArrowUp"?100:.85*(innerHeight-et);li(G>0?Math.min(Ne.B,_t+tn):Math.max(Ne.A,_t-tn),.35,!0);return}$o(G,_t,ot,!0,0)&&p.preventDefault()});function $p(p){if(p-Ot.ts<180)return;let v=Math.round(scrollY);if(v===Ot.yk)return;Ot.yk=v;let P=bt(),G=Ko(),{i:ct,ve:ot}=kt(P,v);if(vr&&fo&&Ot.st!==null){let tn=P[Yt(P,Ot.st)];if(v<tn.lo-G||v>tn.hi+G){li(tn.lo,.5,!0);return}}if(ot||ct===0||ct>=P.length){Ot.st=v;return}let _t=P[ct-1],me=P[ct],Re=Ot.st,fn=Re!==null&&Re<=_t.hi+G,Ne=Re!==null&&Re>=me.lo-G;fn||Ne?li(fn?me.lo:_t.hi,Kt(P,ct-1,ct),!1):li(v-_t.hi<me.lo-v?_t.hi:me.lo,.5,!0)}let Qo=0,Zc=null,$c=!1,Jc=-1;function Jp(){te.step(Qo),!$c&&te.ready&&($c=!0,i.classList.add("ccs-krystaly"));let p=Qo<.9;p!==Zc&&(Zc=p,i.classList.toggle("ccs-v-uvodu",p));let v=+(1-re(.04,.3,Qo)).toFixed(3);if(v!==Jc){Jc=v;for(let P of c)P.style.opacity=v,P.style.visibility=v>0?"":"hidden"}}let jc=()=>!Ot.on&&!ht.on&&!ht.busy&&!!$&&$.stoji,ad=!1;function jp(p){let v=t;if(v.pust(!0),v.dir<=0||Ot.on)return;let P=bt(),G=Yt(P,scrollY);!M[G]||M[G].typ!=="uvod"||!P[G+1]||(Object.assign(we,{t:v.t||p,t0:v.t0||p,dir:1,r:[],peak:0,pad:!1,used:!0,pix:!1}),li(P[G+1].lo,Kt(P,G,G+1),!1))}let ms=!1,ta=0,Xs=performance.now();function cd(p){if(!ms)return;ta=requestAnimationFrame(cd),p-Xs>250&&(ps.od=Xs,ps.do=p),St=p-Xs;let v=Math.min(.05,St/1e3);Xs=p,ht.on&&!ht.ceka&&!ht.busy&&(ht.el+=dt()),Ot.on?Yp(p):(U||!vr)&&$p(p),Hs(p),t&&!t.hotovo&&jp(p);{let ct=jc();ct!==ad&&(ad=ct,i.classList.toggle("ccs-mapa-stoji",ct))}if(Qe){Qe=!1;{let ct=bt(),ot=Yt(ct,Ot.on?Ot.p1:scrollY);ot!==de&&$u(ot);let _t=it(M[ot]);Pt=_t.reg,Pt===$.idx&&(ue=_t.SQ,He=_t.KD),Xp(_t.SQ),te&&!U&&M[0].typ==="uvod"&&ct.length>1&&(Qo=he((scrollY-ct[0].lo)/Math.max(1,ct[1].lo-ct[0].lo)))}$&&$.flyU<.2&&(Ut=!0)}if(te&&!U&&Jp(),ht.busy)return;ht.on?Pt===$.idx&&pr(p):Pt!==$.idx&&!(u[Pt].chyba>p)&&Xi(p);let P=0;$.frame(p,v);let G=0;He&&!ht.on&&$.klid&&p-Ot.ts>600&&Wc(),ht.snap===1&&(ht.snap=2,Wo(),setTimeout(gr,0))}let mo=(()=>{let p=location.hash&&decodeURIComponent(location.hash.slice(1)),v=p&&p.startsWith("ccs-")?sd(p):null;if(v){let G=v.getBoundingClientRect();if(G.bottom>et&&G.top<innerHeight)return{el:v,odkaz:!0}}if(scrollY<4)return null;let P=[...i.querySelectorAll(".ccs-uvod, .ccs-prehled, .ccs-karta")].find(G=>G.getBoundingClientRect().bottom>et+1);return P?{el:P,y:P.getBoundingClientRect().top}:null})(),Qc=Fe("div",{class:"ccs-svet-obsah"});(o||r).before(Ft);let tl=(p,v)=>{let P=Fe("div",{class:"ccs-patro ccs-patro-"+v});return p.before(P),P.append(p),P},ld=tl(r,"prehled");o&&M.push({el:o,akt:o,typ:"uvod"}),M.push({el:ld,akt:r,typ:"prehled"});for(let p of u){M.push({el:tl(p.karta,"region"),akt:p.karta,typ:"region",R:p});let v=0;for(let P of p.CESTY){let G=P.sec.querySelector(".ccs-balicek-ovl");Object.assign(P,{R:p,base:v,karty:[P.karta,...P.mista],i:0,vstup:null,ovl:G,sipL:G&&G.querySelector(".ccs-sip-l"),sipR:G&&G.querySelector(".ccs-sip-r")}),v+=P.karty.length,W.push(P);for(let ct of P.karty)st.set(ct,P);on&&P.sec.append(on.cloneNode(!0)),M.push({el:P.sec,akt:P.sec,typ:"cesta",R:p,c:P})}p.BANDN=v,p.kamdal&&M.push({el:tl(p.kamdal,"kamdal"),akt:p.kamdal,typ:"kamdal",R:p})}{let p=i.querySelector(".ccs-zaver");p&&M.push({el:p,akt:p,typ:"zaver"})}Qc.append(...o?[o]:[],ld,s,...g),l&&Ft.append(l),Ft.append(mt,Qc),U&&o&&Ft.before(o),te&&i.classList.add("ccs-v-uvodu"),i.classList.add("ccs-mapa-on");function Qp(p){if(U=p,Ot.on=!1,Ot.fronta=0,o&&(p?Ft.before(o):Qc.prepend(o)),p){i.classList.remove("ccs-krystaly","ccs-v-uvodu"),Zc=null,$c=!1,Jc=-1;for(let v of c)v.style.opacity=v.style.visibility="";te&&te.step(1)}else!te&&a&&(te=Yu(i,a,jt));for(let v of uo)v.scrollTop&&(v.scrollTop=0),v.classList.remove("ccs-vic","ccs-cist-tma");Gs=fs=null,Yo=de,ci(-1),bn(!0),jn=!1}function ea(){if(wi)return;Zu()!==U&&Qp(!U),Bt=Math.max(1,mt.clientWidth),Gt=Math.max(1,mt.clientHeight),et=parseFloat(getComputedStyle(mt).top)||0,se=U?8:sn(Bt),Ft.style.setProperty("--ccs-ol",se+"px");let p=!U||de>=0&&(()=>{let v=bt()[de];return!!v&&scrollY>=v.lo-2&&scrollY<=v.hi+2})();if(h.style.setProperty("--ccs-vh",innerHeight+"px"),o){let v=o.getBoundingClientRect().top+scrollY,P=v<innerHeight*.4?innerHeight-Math.max(v,et):innerHeight-et;h.style.setProperty("--ccs-uvod-h",Math.round(Math.max(U?400:480,P))+"px")}if(U)Rn=null,V=8;else if(l){let v=l.getBoundingClientRect(),P=mt.getBoundingClientRect(),G=(parseFloat(getComputedStyle(l).top)||et)-et;Rn=[v.left-P.left,G,v.right-P.left,G+v.height],V=Math.round(Rn[3]+10)}if(q=U?Gt:0,Ft.style.setProperty("--ccs-sl",Pe(Bt)+"px"),Ft.style.setProperty("--ccs-top",V+"px"),Ft.style.setProperty("--ccs-volno",ve()+"px"),A.setSize(Bt,Gt,!1),te&&!U&&te.layout(Bt,Gt),$&&$.measure(),Ke(),p&&ms&&!Ot.on&&de>=0){let v=bt()[de];v&&(scrollY<v.lo-2||scrollY>v.hi+2)&&(Ws(v.lo),Ot.st=v.lo)}if(Yo>=0){let v=bt(),P=ms&&v[Yo];Yo=-1,P&&scrollY>=v[0].lo-2&&scrollY<=v[v.length-1].hi+2&&(Ws(P.lo),Ot.st=P.lo)}Qe=!0,Ut=!0}let hd=new ResizeObserver(ea);if(hd.observe(mt),l&&hd.observe(l),bn(!0),ea(),mo)if(mo.odkaz)Yc(mo.el,!0);else{scrollBy(0,mo.el.getBoundingClientRect().top-mo.y);let p=bt(),v=Yt(p,scrollY);t&&M[v]&&M[v].typ==="uvod"&&scrollY>p[v].lo+4?t.dir=1:Ws(p[v].lo)}{{let v=bt(),P=Yt(v,scrollY);$u(P);let G=it(M[P]);Pt=G.reg,ue=G.SQ,He=G.KD,ks=!1}let p=Pt;try{let v=p===Mt?xt:await E(u[p]);$=fr(u[p],v),$.zahrat(),$.start(null)}catch(v){throw ci(-1),bn(!1),i.classList.remove("ccs-v-kamdal","ccs-krystaly","ccs-v-uvodu"),v}L(p),Z(p)}let ud=()=>{Qe=!0,Ot.ts=performance.now()};addEventListener("scroll",ud,{passive:!0}),addEventListener("resize",()=>{ud(),Zu()!==U?ea():requestAnimationFrame(ea)},{passive:!0}),document.fonts&&document.fonts.ready.then(()=>{Ut=!0,Ke()});let dd=!1,fd=()=>{let p=dd&&!document.hidden&&!wi;p!==ms&&(ms=p,p?(Xs=performance.now(),Ut=!0,Qe=!0,ta=requestAnimationFrame(cd)):cancelAnimationFrame(ta))};new IntersectionObserver(p=>{dd=p[p.length-1].isIntersecting,fd()},{rootMargin:"100px 0px"}).observe(Ft),document.addEventListener("visibilitychange",fd)}var xM="vzhuru-do-rakouska";var _M='a[href], button, summary, [role="button"], input, select, textarea, [data-ccs-misto]';function kp(i){let t=i.dataset.embedId||xM,e=[...i.querySelectorAll(".ccs-prehled, .ccs-karta-region, .ccs-cesta, .ccs-kamdal")],n=e.length,s={},r=new Set,o=0,a=0,c=-1,l=0,h=!1,d=!1,f=()=>performance.now(),x=L=>Math.max(0,Math.round((f()-L)/100)/10),_=L=>{try{let J=window.dataLayer;J&&typeof J.push=="function"&&J.push({...L,embed_id:t})}catch{}},S=()=>{s.v||(s.v=1,o=f(),_({event:"cc_embed_view"}))},g=()=>{if(s.i)return;s.i=1,a=f();let L={event:"cc_embed_interact"};s.v&&(L.seconds_to_interact=x(o)),_(L)},u=()=>{if(s.c)return;s.c=1;let L={event:"cc_embed_complete"};s.i?L.seconds=x(a):s.v&&(L.seconds=x(o)),_(L)},I=()=>parseFloat(getComputedStyle(i).getPropertyValue("--cc-header-h"))||0;function C(L){let J=i.querySelector(".ccs-aktivni:is(.ccs-uvod, .ccs-prehled, .ccs-karta-region, .ccs-cesta, .ccs-kamdal, .ccs-zaver)");if(J)return e.indexOf(J);let Z=L+(innerHeight-L)/2;for(let et=0;et<n;et++){let U=e[et].getBoundingClientRect();if(U.height>0&&U.top<=Z&&U.bottom>Z)return et}return-1}function T(){l=0;let L=C(I());if(L!==c){Y(L);return}L<0||r.has(L)||(r.add(L),_({event:"cc_embed_step",step:L+1,steps_total:n}),L===n-1&&(h=!0),h&&r.size>=3&&u())}function Y(L){c=L,clearTimeout(l),l=L>=0&&!r.has(L)?setTimeout(T,700):0}function O(){d=!1;let L=I(),J=innerHeight-L;if(J<=0)return;if(!s.v){let et=i.getBoundingClientRect();Math.min(et.bottom,innerHeight)-Math.max(et.top,L)>=.3*Math.min(J,et.height)&&S()}let Z=C(L);Z!==c&&Y(Z)}let F=()=>{d||(d=!0,requestAnimationFrame(O))};addEventListener("scroll",F,{passive:!0}),addEventListener("resize",F,{passive:!0}),document.readyState==="complete"?F():addEventListener("load",F,{once:!0}),F();let z=null,R=L=>{if(L.type==="pointerdown"&&(z=L.pointerType==="mouse"?null:[L.clientX,L.clientY]),s.i||!(L.target instanceof Element))return;let J=L.target.closest(_M);!J||!i.contains(J)||L.type==="keydown"&&!(L.key==="Enter"||L.key===" "&&!J.matches("a[href]"))||L.type==="pointerdown"&&(L.pointerType!=="mouse"||L.button)||L.type==="pointerup"&&L.pointerType!=="mouse"&&z&&Math.hypot(L.clientX-z[0],L.clientY-z[1])>10||g()};for(let L of["pointerdown","pointerup","click","keydown"])i.addEventListener(L,R,!0);i.addEventListener("ccs-akce",g);let E=L=>{if(L.type==="auxclick"&&L.button!==1)return;let J=L.target instanceof Element&&L.target.closest("a[href]");if(!J||!i.contains(J))return;let Z;try{Z=new URL(J.href,location.href)}catch{return}!/^https?:$/.test(Z.protocol)||Z.host===location.host||(g(),_({event:"cc_embed_link",link_url:Z.href}))};i.addEventListener("click",E,!0),i.addEventListener("auxclick",E,!0)}var zp=document.querySelector(".cc-special");zp&&vM(zp);function vM(i){i.classList.add("ccs-js"),EM(i),wM(i),bM(i),TM(i),AM(i);try{kp(i)}catch(e){console.error("Vzh\u016Fru do Rakouska: m\u011B\u0159en\xED se nespustilo",e)}let t=yM(i);MM(()=>{if(!SM()){t.pust(!1),i.classList.add("ccs-bez-mapy");return}Bp(i,t).catch(e=>{t.pust(!1),console.error("Vzh\u016Fru do Rakouska: mapa se nespustila",e),i.classList.remove("ccs-mapa-on"),i.classList.add("ccs-bez-mapy")})})}function yM(i){let t=i.querySelector(".ccs-uvod"),e={dir:0,dy:0,t:0,t0:0,hotovo:!1,pust(){}};if(!t||matchMedia("(prefers-reduced-motion: reduce)").matches)return e.hotovo=!0,e;let n=()=>{let a=t.getBoundingClientRect();return a.top>-4&&a.top<innerHeight*.5},s=(a,c)=>{a.preventDefault(),e.dir=1,e.dy+=c;let l=a.timeStamp||performance.now();e.t0||(e.t0=l),e.t=l},r=a=>{e.hotovo||a.ctrlKey||a.deltaY<=0||Math.abs(a.deltaX)>Math.abs(a.deltaY)||!n()||s(a,a.deltaY*(a.deltaMode===1?33:a.deltaMode===2?innerHeight:1))},o=a=>{e.hotovo||a.defaultPrevented||a.altKey||a.ctrlKey||a.metaKey||a.target instanceof Element&&a.target.closest("input, textarea, select, button, summary, [contenteditable]")||(a.key==="ArrowDown"||a.key==="PageDown"||a.key===" "&&!a.shiftKey)&&n()&&s(a,innerHeight*.8)};return i.addEventListener("wheel",r,{passive:!1}),document.addEventListener("keydown",o),e.pust=a=>{e.hotovo||(e.hotovo=!0,i.removeEventListener("wheel",r),document.removeEventListener("keydown",o),!a&&e.dy&&scrollBy(0,e.dy))},e}function MM(i){let t=()=>typeof requestIdleCallback=="function"?requestIdleCallback(i,{timeout:2e3}):setTimeout(i,200);document.readyState==="complete"?t():addEventListener("load",t,{once:!0})}function SM(){if(matchMedia("(prefers-reduced-motion: reduce)").matches||typeof createImageBitmap!="function")return!1;try{let i=document.createElement("canvas").getContext("webgl2");if(!i)return!1;let t=i.getExtension("WEBGL_lose_context");return t&&t.loseContext(),!0}catch{return!1}}function bM(i){let t=[...i.querySelectorAll(".ccs-cisla")];if(!t.length)return;let e=s=>{s.classList.remove("ccs-cisla-2");let r=[...s.querySelectorAll("li > span")].some(o=>o.offsetHeight>parseFloat(getComputedStyle(o).lineHeight)*1.5);s.classList.toggle("ccs-cisla-2",r)},n=()=>t.forEach(e);if(n(),document.fonts&&document.fonts.ready.then(n),"ResizeObserver"in window){let s=new WeakMap,r=new ResizeObserver(o=>{for(let a of o){let c=Math.round(a.contentRect.width);s.get(a.target)!==c&&(s.set(a.target,c),e(a.target))}});t.forEach(o=>r.observe(o))}else addEventListener("resize",n,{passive:!0})}function EM(i){for(let t of i.querySelectorAll("[data-ccs-sbalit]")){let e=t.querySelector(".ccs-box-t"),n=t.querySelector(".ccs-sbal-tx");if(!e||!n||!n.id)continue;let s=document.createElement("span");s.className="ccs-sbal-sip",s.setAttribute("aria-hidden","true"),s.innerHTML='<svg class="ccs-ik" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6"/></svg>',t.append(s),t.classList.add("ccs-sbal"),e.tabIndex=0,e.setAttribute("role","button"),e.setAttribute("aria-expanded","false"),e.setAttribute("aria-controls",n.id);let r=()=>{let o=!t.classList.contains("ccs-otevreno");n.style.maxHeight=n.offsetHeight+"px",t.classList.toggle("ccs-otevreno",o),e.setAttribute("aria-expanded",String(o)),n.offsetHeight,n.style.maxHeight=o?n.scrollHeight+"px":""};t.addEventListener("click",o=>{o.target.closest("a")||r()}),e.addEventListener("keydown",o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),o.stopPropagation(),r())})}}function wM(i){for(let t of i.querySelectorAll("a[data-ccs-video]"))t.setAttribute("aria-expanded","false"),t.addEventListener("click",e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;e.preventDefault();let n=t.nextElementSibling;if(n&&n.classList.contains("ccs-video")){n.remove(),t.setAttribute("aria-expanded","false");return}let s=document.createElement("div");s.className="ccs-video";let r=document.createElement("iframe");r.src=t.dataset.ccsVideo,r.title=t.textContent.trim(),r.loading="lazy",r.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",r.allowFullscreen=!0,r.referrerPolicy="strict-origin-when-cross-origin",s.append(r),t.after(s),t.setAttribute("aria-expanded","true");let o=t.closest(".ccs-karta");if(o&&o.scrollHeight>o.clientHeight+1){let a=o.getBoundingClientRect(),c=s.getBoundingClientRect(),l=c.bottom-a.bottom+60;l>0&&o.scrollBy({top:Math.min(l,c.top-a.top-8),behavior:"smooth"})}})}function TM(i){if(!("MutationObserver"in window)||!("IntersectionObserver"in window))return;let t=matchMedia("(prefers-reduced-motion: reduce)"),e=new WeakMap,n=new WeakSet,s=c=>c.classList.contains("ccs-aktivni"),r=c=>{if(n.has(c)||c.classList.contains("ccs-dl-hop")||!s(c)||!e.get(c)||t.matches)return;let l=c.querySelector(".ccs-dve"),h=performance.now(),d=null,f=0,x=h;n.add(c);let _=S=>{if(!s(c)||!e.get(c)){n.delete(c);return}let g=l.getBoundingClientRect().top;d!==null&&Math.abs(g-d)<.5?f++:(f=0,x=S),d=g;let u=!i.classList.contains("ccs-mapa-on")||i.classList.contains("ccs-mapa-stoji");if((f<2||S-x<120||!u)&&S-h<8e3){requestAnimationFrame(_);return}n.delete(c),c.classList.add("ccs-dl-hop")};requestAnimationFrame(_)},o=new IntersectionObserver(c=>{for(let l of c){let h=l.target.closest(".ccs-karta-region");e.set(h,l.intersectionRatio>=.95),r(h)}},{threshold:[0,.95]}),a=new MutationObserver(c=>{for(let l of c){let h=l.target;s(h)?r(h):h.classList.contains("ccs-dl-hop")&&h.classList.remove("ccs-dl-hop")}});for(let c of i.querySelectorAll("article.ccs-karta-region")){let l=c.querySelector(".ccs-dve");!l||!l.querySelector("a.ccs-dlazdice")||(o.observe(l),a.observe(c,{attributes:!0,attributeFilter:["class"]}))}}function AM(i){let t=i.querySelector(".ccs-uvod-foto"),e=i.querySelector(".ccs-uvod-box"),n=i.querySelector(".ccs-uvod");if(!t||!e||!n||!t.querySelector(".ccs-kredit")||!("ResizeObserver"in window))return;let s=matchMedia("(max-width: 719px)"),r=()=>{if(!s.matches){t.style.removeProperty("--ccs-kr-b");return}let a=t.getBoundingClientRect(),c=e.getBoundingClientRect();a.height&&t.style.setProperty("--ccs-kr-b",Math.round(Math.max(10,Math.min(a.height-32,a.bottom-c.top+10)))+"px")},o=new ResizeObserver(r);o.observe(n),o.observe(e),s.addEventListener&&s.addEventListener("change",r),r()}
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
