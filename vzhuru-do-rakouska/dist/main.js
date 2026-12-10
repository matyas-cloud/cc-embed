var $m=0,Wd=1,Jm=2;var Ic=1,jm=2,ns=3,Ls=0,Gn=1,Ii=2,Ps=0,Kr=1,Xd=2,qd=3,Yd=4,Qm=5,ir=100,tg=101,eg=102,ng=103,ig=104,sg=200,rg=201,og=202,ag=203,rh=204,oh=205,cg=206,lg=207,hg=208,ug=209,dg=210,fg=211,pg=212,mg=213,gg=214,ah=0,ch=1,lh=2,jr=3,hh=4,uh=5,dh=6,fh=7,ep=0,xg=1,_g=2,Is=0,vg=1,yg=2,Mg=3,Su=4,Sg=5,bg=6,Eg=7;var np=300,Qr=301,to=302,ph=303,mh=304,Lc=306,gh=1e3,rr=1001,xh=1002,fi=1003,wg=1004;var xa=1005;var yi=1006,Cl=1007;var ss=1008;var cs=1009,ip=1010,sp=1011,Oo=1012,bu=1013,or=1014,Vi=1015,Vo=1016,Eu=1017,wu=1018,eo=1020,rp=35902,op=1021,ap=1022,di=1023,cp=1024,lp=1025,Zr=1026,no=1027,Tu=1028,Au=1029,hp=1030,Ru=1031;var Cu=1033,qa=33776,Ya=33777,Ka=33778,Za=33779,_h=35840,vh=35841,yh=35842,Mh=35843,Sh=36196,bh=37492,Eh=37496,wh=37808,Th=37809,Ah=37810,Rh=37811,Ch=37812,Ph=37813,Ih=37814,Lh=37815,Dh=37816,Uh=37817,Nh=37818,Oh=37819,Fh=37820,Bh=37821,$a=36492,kh=36494,zh=36495,up=36283,Vh=36284,Hh=36285,Gh=36286;var Ja=2300,Wh=2301,Pl=2302,Kd=2400,Zd=2401,$d=2402;var Tg=3200,Ag=3201;var dp=0,Rg=1,Li="",Vn="srgb",ro="srgb-linear",Dc="linear",sn="srgb";var Rr=7680;var Jd=519,Cg=512,Pg=513,Ig=514,fp=515,Lg=516,Dg=517,Ug=518,Ng=519,Xh=35044;var jd="300 es",rs=2e3,ja=2001,Ds=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qd=1234567,Do=Math.PI/180,Fo=180/Math.PI;function os(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[e&63|128]+kn[e>>8&255]+"-"+kn[e>>16&255]+kn[e>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function Hn(i,t,e){return Math.max(t,Math.min(e,i))}function Pu(i,t){return(i%t+t)%t}function Og(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Fg(i,t,e){return i!==t?(e-i)/(t-i):0}function Uo(i,t,e){return(1-e)*i+e*t}function Bg(i,t,e,n){return Uo(i,t,1-Math.exp(-e*n))}function kg(i,t=1){return t-Math.abs(Pu(i,t*2)-t)}function zg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Vg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Hg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Gg(i,t){return i+Math.random()*(t-i)}function Wg(i){return i*(.5-Math.random())}function Xg(i){i!==void 0&&(Qd=i);let t=Qd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qg(i){return i*Do}function Yg(i){return i*Fo}function Kg(i){return(i&i-1)===0&&i!==0}function Zg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $g(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),x=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*_,c*x,a*l);break;case"YXY":i.set(c*x,a*h,c*_,a*l);break;case"ZYZ":i.set(c*_,c*x,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Di(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var pp={DEG2RAD:Do,RAD2DEG:Fo,generateUUID:os,clamp:Hn,euclideanModulo:Pu,mapLinear:Og,inverseLerp:Fg,lerp:Uo,damp:Bg,pingpong:kg,smoothstep:zg,smootherstep:Vg,randInt:Hg,randFloat:Gg,randFloatSpread:Wg,seededRandom:Xg,degToRad:qg,radToDeg:Yg,isPowerOfTwo:Kg,ceilPowerOfTwo:Zg,floorPowerOfTwo:$g,setQuaternionFromProperEuler:Jg,normalize:Qe,denormalize:Di},ye=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Se=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],x=n[5],_=n[8],S=s[0],p=s[3],d=s[6],I=s[1],P=s[4],T=s[7],Z=s[2],O=s[5],N=s[8];return r[0]=o*S+a*I+c*Z,r[3]=o*p+a*P+c*O,r[6]=o*d+a*T+c*N,r[1]=l*S+h*I+u*Z,r[4]=l*p+h*P+u*O,r[7]=l*d+h*T+u*N,r[2]=f*S+x*I+_*Z,r[5]=f*p+x*P+_*O,r[8]=f*d+x*T+_*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,x=l*r-o*c,_=e*u+n*f+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=u*S,t[1]=(s*l-h*n)*S,t[2]=(a*n-s*o)*S,t[3]=f*S,t[4]=(h*e-s*c)*S,t[5]=(s*r-a*e)*S,t[6]=x*S,t[7]=(n*c-l*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Il.makeScale(t,e)),this}rotate(t){return this.premultiply(Il.makeRotation(-t)),this}translate(t,e){return this.premultiply(Il.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Il=new Se;function mp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jg(){let i=Qa("canvas");return i.style.display="block",i}var tf={};function Io(i){i in tf||(tf[i]=!0,console.warn(i))}function Qg(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function t0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function e0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ke={enabled:!0,workingColorSpace:ro,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===sn&&(i.r=as(i.r),i.g=as(i.g),i.b=as(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===sn&&(i.r=$r(i.r),i.g=$r(i.g),i.b=$r(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Li?Dc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ef=[.64,.33,.3,.6,.15,.06],nf=[.2126,.7152,.0722],sf=[.3127,.329],rf=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),of=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ke.define({[ro]:{primaries:ef,whitePoint:sf,transfer:Dc,toXYZ:rf,fromXYZ:of,luminanceCoefficients:nf,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:ef,whitePoint:sf,transfer:sn,toXYZ:rf,fromXYZ:of,luminanceCoefficients:nf,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}});var Cr,qh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Cr===void 0&&(Cr=Qa("canvas")),Cr.width=t.width,Cr.height=t.height;let n=Cr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Cr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=as(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(as(e[n]/255)*255):e[n]=as(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},n0=0,tc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=os(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ll(s[o].image)):r.push(Ll(s[o]))}else r=Ll(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var i0=0,Wn=class i extends Ds{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=rr,s=rr,r=yi,o=ss,a=di,c=cs,l=i.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=os(),this.name="",this.source=new tc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==np)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gh:t.x=t.x-Math.floor(t.x);break;case rr:t.x=t.x<0?0:1;break;case xh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gh:t.y=t.y-Math.floor(t.y);break;case rr:t.y=t.y<0?0:1;break;case xh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=np;Wn.DEFAULT_ANISOTROPY=1;var ze=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],x=c[5],_=c[9],S=c[2],p=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-S)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+S)<.1&&Math.abs(_+p)<.1&&Math.abs(l+x+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(l+1)/2,T=(x+1)/2,Z=(d+1)/2,O=(h+f)/4,N=(u+S)/4,k=(_+p)/4;return P>T&&P>Z?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=O/n,r=N/n):T>Z?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=O/s,r=k/s):Z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(Z),n=N/r,s=k/r),this.set(n,s,r,e),this}let I=Math.sqrt((p-_)*(p-_)+(u-S)*(u-S)+(f-h)*(f-h));return Math.abs(I)<.001&&(I=1),this.x=(p-_)/I,this.y=(u-S)/I,this.z=(f-h)/I,this.w=Math.acos((l+x+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yh=class extends Ds{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Wn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new tc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ls=class extends Yh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ec=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fi,this.minFilter=fi,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kh=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fi,this.minFilter=fi,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Us=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],x=r[o+1],_=r[o+2],S=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=x,t[e+2]=_,t[e+3]=S;return}if(u!==S||c!==f||l!==x||h!==_){let p=1-a,d=c*f+l*x+h*_+u*S,I=d>=0?1:-1,P=1-d*d;if(P>Number.EPSILON){let Z=Math.sqrt(P),O=Math.atan2(Z,d*I);p=Math.sin(p*O)/Z,a=Math.sin(a*O)/Z}let T=a*I;if(c=c*p+f*T,l=l*p+x*T,h=h*p+_*T,u=u*p+S*T,p===1-a){let Z=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=Z,l*=Z,h*=Z,u*=Z}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],x=r[o+2],_=r[o+3];return t[e]=a*_+h*u+c*x-l*f,t[e+1]=c*_+h*f+l*u-a*x,t[e+2]=l*_+h*x+a*f-c*u,t[e+3]=h*_-a*u-c*f-l*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),x=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*x*_,this._y=l*x*u-f*h*_,this._z=l*h*_+f*x*u,this._w=l*h*u-f*x*_;break;case"YXZ":this._x=f*h*u+l*x*_,this._y=l*x*u-f*h*_,this._z=l*h*_-f*x*u,this._w=l*h*u+f*x*_;break;case"ZXY":this._x=f*h*u-l*x*_,this._y=l*x*u+f*h*_,this._z=l*h*_+f*x*u,this._w=l*h*u-f*x*_;break;case"ZYX":this._x=f*h*u-l*x*_,this._y=l*x*u+f*h*_,this._z=l*h*_-f*x*u,this._w=l*h*u+f*x*_;break;case"YZX":this._x=f*h*u+l*x*_,this._y=l*x*u+f*h*_,this._z=l*h*_-f*x*u,this._w=l*h*u-f*x*_;break;case"XZY":this._x=f*h*u-l*x*_,this._y=l*x*u-f*h*_,this._z=l*h*_+f*x*u,this._w=l*h*u+f*x*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let x=.5/Math.sqrt(f+1);this._w=.25/x,this._x=(h-c)*x,this._y=(r-l)*x,this._z=(o-s)*x}else if(n>a&&n>u){let x=2*Math.sqrt(1+n-a-u);this._w=(h-c)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+l)/x}else if(a>u){let x=2*Math.sqrt(1+a-n-u);this._w=(r-l)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(c+h)/x}else{let x=2*Math.sqrt(1+u-n-a);this._w=(o-s)/x,this._x=(r+l)/x,this._y=(c+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Hn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let x=1-e;return this._w=x*o+e*this._w,this._x=x*n+e*this._x,this._y=x*s+e*this._y,this._z=x*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(af.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(af.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dl.copy(this).projectOnVector(t),this.sub(Dl)}reflect(t){return this.sub(Dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new G,af=new Us,ri=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_a.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(t.matrixWorld),this.union(_a)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(So),va.subVectors(this.max,So),Pr.subVectors(t.a,So),Ir.subVectors(t.b,So),Lr.subVectors(t.c,So),Ss.subVectors(Ir,Pr),bs.subVectors(Lr,Ir),$s.subVectors(Pr,Lr);let e=[0,-Ss.z,Ss.y,0,-bs.z,bs.y,0,-$s.z,$s.y,Ss.z,0,-Ss.x,bs.z,0,-bs.x,$s.z,0,-$s.x,-Ss.y,Ss.x,0,-bs.y,bs.x,0,-$s.y,$s.x,0];return!Ul(e,Pr,Ir,Lr,va)||(e=[1,0,0,0,1,0,0,0,1],!Ul(e,Pr,Ir,Lr,va))?!1:(ya.crossVectors(Ss,bs),e=[ya.x,ya.y,ya.z],Ul(e,Pr,Ir,Lr,va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ji=[new G,new G,new G,new G,new G,new G,new G,new G],Ri=new G,_a=new ri,Pr=new G,Ir=new G,Lr=new G,Ss=new G,bs=new G,$s=new G,So=new G,va=new G,ya=new G,Js=new G;function Ul(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Js.fromArray(i,r);let a=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),c=t.dot(Js),l=e.dot(Js),h=n.dot(Js);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var s0=new ri,bo=new G,Nl=new G,Mi=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):s0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bo.subVectors(t,this.center);let e=bo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(bo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bo.copy(t.center).add(Nl)),this.expandByPoint(bo.copy(t.center).sub(Nl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ji=new G,Ol=new G,Ma=new G,Es=new G,Fl=new G,Sa=new G,Bl=new G,nc=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ol.copy(t).add(e).multiplyScalar(.5),Ma.copy(e).sub(t).normalize(),Es.copy(this.origin).sub(Ol);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ma),a=Es.dot(this.direction),c=-Es.dot(Ma),l=Es.lengthSq(),h=Math.abs(1-o*o),u,f,x,_;if(h>0)if(u=o*c-a,f=o*a-c,_=r*h,u>=0)if(f>=-_)if(f<=_){let S=1/h;u*=S,f*=S,x=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),x=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),x=-u*u+f*(f+2*c)+l;else f<=-_?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),x=-u*u+f*(f+2*c)+l):f<=_?(u=0,f=Math.min(Math.max(-r,-c),r),x=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),x=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),x=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ol).addScaledVector(Ma,f),x}intersectSphere(t,e){ji.subVectors(t.center,this.origin);let n=ji.dot(this.direction),s=ji.dot(ji)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,n,s,r){Fl.subVectors(e,t),Sa.subVectors(n,t),Bl.crossVectors(Fl,Sa);let o=this.direction.dot(Bl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Es.subVectors(this.origin,t);let c=a*this.direction.dot(Sa.crossVectors(Es,Sa));if(c<0)return null;let l=a*this.direction.dot(Fl.cross(Es));if(l<0||c+l>o)return null;let h=-a*Es.dot(Bl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,x,_,S,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,x,_,S,p)}set(t,e,n,s,r,o,a,c,l,h,u,f,x,_,S,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=x,d[7]=_,d[11]=S,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Dr.setFromMatrixColumn(t,0).length(),r=1/Dr.setFromMatrixColumn(t,1).length(),o=1/Dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,x=o*u,_=a*h,S=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=x+_*l,e[5]=f-S*l,e[9]=-a*c,e[2]=S-f*l,e[6]=_+x*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,x=c*u,_=l*h,S=l*u;e[0]=f+S*a,e[4]=_*a-x,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=x*a-_,e[6]=S+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,x=c*u,_=l*h,S=l*u;e[0]=f-S*a,e[4]=-o*u,e[8]=_+x*a,e[1]=x+_*a,e[5]=o*h,e[9]=S-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,x=o*u,_=a*h,S=a*u;e[0]=c*h,e[4]=_*l-x,e[8]=f*l+S,e[1]=c*u,e[5]=S*l+f,e[9]=x*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,x=o*l,_=a*c,S=a*l;e[0]=c*h,e[4]=S-f*u,e[8]=_*u+x,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=x*u+_,e[10]=f-S*u}else if(t.order==="XZY"){let f=o*c,x=o*l,_=a*c,S=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+S,e[5]=o*h,e[9]=x*u-_,e[2]=_*u-x,e[6]=a*h,e[10]=S*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(r0,t,o0)}lookAt(t,e,n){let s=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),ws.crossVectors(n,hi),ws.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),ws.crossVectors(n,hi)),ws.normalize(),ba.crossVectors(hi,ws),s[0]=ws.x,s[4]=ba.x,s[8]=hi.x,s[1]=ws.y,s[5]=ba.y,s[9]=hi.y,s[2]=ws.z,s[6]=ba.z,s[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],x=n[13],_=n[2],S=n[6],p=n[10],d=n[14],I=n[3],P=n[7],T=n[11],Z=n[15],O=s[0],N=s[4],k=s[8],A=s[12],w=s[1],L=s[5],j=s[9],K=s[13],$=s[2],H=s[6],Y=s[10],nt=s[14],J=s[3],St=s[7],pt=s[11],Ht=s[15];return r[0]=o*O+a*w+c*$+l*J,r[4]=o*N+a*L+c*H+l*St,r[8]=o*k+a*j+c*Y+l*pt,r[12]=o*A+a*K+c*nt+l*Ht,r[1]=h*O+u*w+f*$+x*J,r[5]=h*N+u*L+f*H+x*St,r[9]=h*k+u*j+f*Y+x*pt,r[13]=h*A+u*K+f*nt+x*Ht,r[2]=_*O+S*w+p*$+d*J,r[6]=_*N+S*L+p*H+d*St,r[10]=_*k+S*j+p*Y+d*pt,r[14]=_*A+S*K+p*nt+d*Ht,r[3]=I*O+P*w+T*$+Z*J,r[7]=I*N+P*L+T*H+Z*St,r[11]=I*k+P*j+T*Y+Z*pt,r[15]=I*A+P*K+T*nt+Z*Ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],x=t[14],_=t[3],S=t[7],p=t[11],d=t[15];return _*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*x-n*c*x)+S*(+e*c*x-e*l*f+r*o*f-s*o*x+s*l*h-r*c*h)+p*(+e*l*u-e*a*x-r*o*u+n*o*x+r*a*h-n*l*h)+d*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],x=t[11],_=t[12],S=t[13],p=t[14],d=t[15],I=u*p*l-S*f*l+S*c*x-a*p*x-u*c*d+a*f*d,P=_*f*l-h*p*l-_*c*x+o*p*x+h*c*d-o*f*d,T=h*S*l-_*u*l+_*a*x-o*S*x-h*a*d+o*u*d,Z=_*u*c-h*S*c-_*a*f+o*S*f+h*a*p-o*u*p,O=e*I+n*P+s*T+r*Z;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/O;return t[0]=I*N,t[1]=(S*f*r-u*p*r-S*s*x+n*p*x+u*s*d-n*f*d)*N,t[2]=(a*p*r-S*c*r+S*s*l-n*p*l-a*s*d+n*c*d)*N,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*x-n*c*x)*N,t[4]=P*N,t[5]=(h*p*r-_*f*r+_*s*x-e*p*x-h*s*d+e*f*d)*N,t[6]=(_*c*r-o*p*r-_*s*l+e*p*l+o*s*d-e*c*d)*N,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*x+e*c*x)*N,t[8]=T*N,t[9]=(_*u*r-h*S*r-_*n*x+e*S*x+h*n*d-e*u*d)*N,t[10]=(o*S*r-_*a*r+_*n*l-e*S*l-o*n*d+e*a*d)*N,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*x-e*a*x)*N,t[12]=Z*N,t[13]=(h*S*s-_*u*s+_*n*f-e*S*f-h*n*p+e*u*p)*N,t[14]=(_*a*s-o*S*s-_*n*c+e*S*c+o*n*p-e*a*p)*N,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,x=r*h,_=r*u,S=o*h,p=o*u,d=a*u,I=c*l,P=c*h,T=c*u,Z=n.x,O=n.y,N=n.z;return s[0]=(1-(S+d))*Z,s[1]=(x+T)*Z,s[2]=(_-P)*Z,s[3]=0,s[4]=(x-T)*O,s[5]=(1-(f+d))*O,s[6]=(p+I)*O,s[7]=0,s[8]=(_+P)*N,s[9]=(p-I)*N,s[10]=(1-(f+S))*N,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Dr.set(s[0],s[1],s[2]).length(),o=Dr.set(s[4],s[5],s[6]).length(),a=Dr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ci.copy(this);let l=1/r,h=1/o,u=1/a;return Ci.elements[0]*=l,Ci.elements[1]*=l,Ci.elements[2]*=l,Ci.elements[4]*=h,Ci.elements[5]*=h,Ci.elements[6]*=h,Ci.elements[8]*=u,Ci.elements[9]*=u,Ci.elements[10]*=u,e.setFromRotationMatrix(Ci),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=rs){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),x,_;if(a===rs)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ja)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=rs){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,x=(n+s)*h,_,S;if(a===rs)_=(o+r)*u,S=-2*u;else if(a===ja)_=r*u,S=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-x,c[2]=0,c[6]=0,c[10]=S,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Dr=new G,Ci=new Ke,r0=new G(0,0,0),o0=new G(1,1,1),ws=new G,ba=new G,hi=new G,cf=new Ke,lf=new Us,Hi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(Hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Hn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,x),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Hn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,x),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Hn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,x),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Hn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,x));break;case"XZY":this._z=Math.asin(-Hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lf.setFromEuler(this),this.setFromQuaternion(lf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var ic=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},a0=0,hf=new G,Ur=new Us,Qi=new Ke,Ea=new G,Eo=new G,c0=new G,l0=new Us,uf=new G(1,0,0),df=new G(0,1,0),ff=new G(0,0,1),pf={type:"added"},h0={type:"removed"},Nr={type:"childadded",child:null},kl={type:"childremoved",child:null},Ln=class i extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Hi,n=new Us,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Se}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.premultiply(Ur),this}rotateX(t){return this.rotateOnAxis(uf,t)}rotateY(t){return this.rotateOnAxis(df,t)}rotateZ(t){return this.rotateOnAxis(ff,t)}translateOnAxis(t,e){return hf.copy(t).applyQuaternion(this.quaternion),this.position.add(hf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uf,t)}translateY(t){return this.translateOnAxis(df,t)}translateZ(t){return this.translateOnAxis(ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ea.copy(t):Ea.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Eo,Ea,this.up):Qi.lookAt(Ea,Eo,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Ur.setFromRotationMatrix(Qi),this.quaternion.premultiply(Ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pf),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(h0),kl.child=t,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pf),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,t,c0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,l0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),x=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),x.length>0&&(n.animations=x),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ln.DEFAULT_UP=new G(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pi=new G,ts=new G,zl=new G,es=new G,Or=new G,Fr=new G,mf=new G,Vl=new G,Hl=new G,Gl=new G,Wl=new ze,Xl=new ze,ql=new ze,Rs=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pi.subVectors(t,e),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pi.subVectors(s,e),ts.subVectors(n,e),zl.subVectors(t,e);let o=Pi.dot(Pi),a=Pi.dot(ts),c=Pi.dot(zl),l=ts.dot(ts),h=ts.dot(zl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,x=(l*c-a*h)*f,_=(o*h-a*c)*f;return r.set(1-x-_,_,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,es)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,es.x),c.addScaledVector(o,es.y),c.addScaledVector(a,es.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Wl.setScalar(0),Xl.setScalar(0),ql.setScalar(0),Wl.fromBufferAttribute(t,e),Xl.fromBufferAttribute(t,n),ql.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wl,r.x),o.addScaledVector(Xl,r.y),o.addScaledVector(ql,r.z),o}static isFrontFacing(t,e,n,s){return Pi.subVectors(n,e),ts.subVectors(t,e),Pi.cross(ts).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),Pi.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Or.subVectors(s,n),Fr.subVectors(r,n),Vl.subVectors(t,n);let c=Or.dot(Vl),l=Fr.dot(Vl);if(c<=0&&l<=0)return e.copy(n);Hl.subVectors(t,s);let h=Or.dot(Hl),u=Fr.dot(Hl);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Or,o);Gl.subVectors(t,r);let x=Or.dot(Gl),_=Fr.dot(Gl);if(_>=0&&x<=_)return e.copy(r);let S=x*l-c*_;if(S<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(Fr,a);let p=h*_-x*u;if(p<=0&&u-h>=0&&x-_>=0)return mf.subVectors(r,s),a=(u-h)/(u-h+(x-_)),e.copy(s).addScaledVector(mf,a);let d=1/(p+S+f);return o=S*d,a=f*d,e.copy(n).addScaledVector(Or,o).addScaledVector(Fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},wa={h:0,s:0,l:0};function Yl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var le=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ke.workingColorSpace){return this.r=t,this.g=e,this.b=n,ke.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ke.workingColorSpace){if(t=Pu(t,1),e=Hn(e,0,1),n=Hn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Yl(o,r,t+1/3),this.g=Yl(o,r,t),this.b=Yl(o,r,t-1/3)}return ke.toWorkingColorSpace(this,s),this}setStyle(t,e=Vn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Vn){let n=gp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=$r(t.r),this.g=$r(t.g),this.b=$r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Vn){return ke.fromWorkingColorSpace(zn.copy(this),t),Math.round(Hn(zn.r*255,0,255))*65536+Math.round(Hn(zn.g*255,0,255))*256+Math.round(Hn(zn.b*255,0,255))}getHexString(t=Vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ke.workingColorSpace){ke.fromWorkingColorSpace(zn.copy(this),e);let n=zn.r,s=zn.g,r=zn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ke.workingColorSpace){return ke.fromWorkingColorSpace(zn.copy(this),e),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=Vn){ke.fromWorkingColorSpace(zn.copy(this),t);let e=zn.r,n=zn.g,s=zn.b;return t!==Vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ts),this.setHSL(Ts.h+t,Ts.s+e,Ts.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ts),t.getHSL(wa);let n=Uo(Ts.h,wa.h,e),s=Uo(Ts.s,wa.s,e),r=Uo(Ts.l,wa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new le;le.NAMES=gp;var u0=0,hs=class extends Ds{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=os(),this.name="",this.blending=Kr,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rh,this.blendDst=oh,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rr,this.stencilZFail=Rr,this.stencilZPass=Rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Kr&&(n.blending=this.blending),this.side!==Ls&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==rh&&(n.blendSrc=this.blendSrc),this.blendDst!==oh&&(n.blendDst=this.blendDst),this.blendEquation!==ir&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==jr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ns=class extends hs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=ep,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var bn=new G,Ta=new ye,wn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xh,this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ta.fromBufferAttribute(this,e),Ta.applyMatrix3(t),this.setXY(e,Ta.x,Ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix3(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Di(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Di(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Di(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xh&&(t.usage=this.usage),t}};var sc=class extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rc=class extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var vn=class extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},d0=0,vi=new Ke,Kl=new Ln,Br=new G,ui=new ri,wo=new ri,Cn=new G,Dn=class i extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mp(t)?rc:sc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,n){return vi.makeTranslation(t,e,n),this.applyMatrix4(vi),this}scale(t,e,n){return vi.makeScale(t,e,n),this.applyMatrix4(vi),this}lookAt(t){return Kl.lookAt(t),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vn(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wo.setFromBufferAttribute(a),this.morphTargetsRelative?(Cn.addVectors(ui.min,wo.min),ui.expandByPoint(Cn),Cn.addVectors(ui.max,wo.max),ui.expandByPoint(Cn)):(ui.expandByPoint(wo.min),ui.expandByPoint(wo.max))}ui.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Cn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Cn.fromBufferAttribute(a,l),c&&(Br.fromBufferAttribute(t,l),Cn.add(Br)),s=Math.max(s,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let k=0;k<n.count;k++)a[k]=new G,c[k]=new G;let l=new G,h=new G,u=new G,f=new ye,x=new ye,_=new ye,S=new G,p=new G;function d(k,A,w){l.fromBufferAttribute(n,k),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,k),x.fromBufferAttribute(r,A),_.fromBufferAttribute(r,w),h.sub(l),u.sub(l),x.sub(f),_.sub(f);let L=1/(x.x*_.y-_.x*x.y);isFinite(L)&&(S.copy(h).multiplyScalar(_.y).addScaledVector(u,-x.y).multiplyScalar(L),p.copy(u).multiplyScalar(x.x).addScaledVector(h,-_.x).multiplyScalar(L),a[k].add(S),a[A].add(S),a[w].add(S),c[k].add(p),c[A].add(p),c[w].add(p))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let k=0,A=I.length;k<A;++k){let w=I[k],L=w.start,j=w.count;for(let K=L,$=L+j;K<$;K+=3)d(t.getX(K+0),t.getX(K+1),t.getX(K+2))}let P=new G,T=new G,Z=new G,O=new G;function N(k){Z.fromBufferAttribute(s,k),O.copy(Z);let A=a[k];P.copy(A),P.sub(Z.multiplyScalar(Z.dot(A))).normalize(),T.crossVectors(O,A);let L=T.dot(c[k])<0?-1:1;o.setXYZW(k,P.x,P.y,P.z,L)}for(let k=0,A=I.length;k<A;++k){let w=I[k],L=w.start,j=w.count;for(let K=L,$=L+j;K<$;K+=3)N(t.getX(K+0)),N(t.getX(K+1)),N(t.getX(K+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,x=n.count;f<x;f++)n.setXYZ(f,0,0,0);let s=new G,r=new G,o=new G,a=new G,c=new G,l=new G,h=new G,u=new G;if(t)for(let f=0,x=t.count;f<x;f+=3){let _=t.getX(f+0),S=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,x=e.count;f<x;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Cn.fromBufferAttribute(t,e),Cn.normalize(),t.setXYZ(e,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),x=0,_=0;for(let S=0,p=c.length;S<p;S++){a.isInterleavedBufferAttribute?x=c[S]*a.data.stride+a.offset:x=c[S]*h;for(let d=0;d<h;d++)f[_++]=l[x++]}return new wn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],x=t(f,n);c.push(x)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let x=l[u];h.push(x.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,x=u.length;f<x;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gf=new Ke,js=new nc,Aa=new Mi,xf=new G,Ra=new G,Ca=new G,Pa=new G,Zl=new G,Ia=new G,_f=new G,La=new G,gn=class extends Ln{constructor(t=new Dn,e=new Ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ia.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Zl.fromBufferAttribute(u,t),o?Ia.addScaledVector(Zl,h):Ia.addScaledVector(Zl.sub(e),h))}e.add(Ia)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(r),js.copy(t.ray).recast(t.near),!(Aa.containsPoint(js.origin)===!1&&(js.intersectSphere(Aa,xf)===null||js.origin.distanceToSquared(xf)>(t.far-t.near)**2))&&(gf.copy(r).invert(),js.copy(t.ray).applyMatrix4(gf),!(n.boundingBox!==null&&js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,js)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,x=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,S=f.length;_<S;_++){let p=f[_],d=o[p.materialIndex],I=Math.max(p.start,x.start),P=Math.min(a.count,Math.min(p.start+p.count,x.start+x.count));for(let T=I,Z=P;T<Z;T+=3){let O=a.getX(T),N=a.getX(T+1),k=a.getX(T+2);s=Da(this,d,t,n,l,h,u,O,N,k),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,x.start),S=Math.min(a.count,x.start+x.count);for(let p=_,d=S;p<d;p+=3){let I=a.getX(p),P=a.getX(p+1),T=a.getX(p+2);s=Da(this,o,t,n,l,h,u,I,P,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,S=f.length;_<S;_++){let p=f[_],d=o[p.materialIndex],I=Math.max(p.start,x.start),P=Math.min(c.count,Math.min(p.start+p.count,x.start+x.count));for(let T=I,Z=P;T<Z;T+=3){let O=T,N=T+1,k=T+2;s=Da(this,d,t,n,l,h,u,O,N,k),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,x.start),S=Math.min(c.count,x.start+x.count);for(let p=_,d=S;p<d;p+=3){let I=p,P=p+1,T=p+2;s=Da(this,o,t,n,l,h,u,I,P,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function f0(i,t,e,n,s,r,o,a){let c;if(t.side===Gn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ls,a),c===null)return null;La.copy(a),La.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(La);return l<e.near||l>e.far?null:{distance:l,point:La.clone(),object:i}}function Da(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ra),i.getVertexPosition(c,Ca),i.getVertexPosition(l,Pa);let h=f0(i,t,e,n,Ra,Ca,Pa,_f);if(h){let u=new G;Rs.getBarycoord(_f,Ra,Ca,Pa,u),s&&(h.uv=Rs.getInterpolatedAttribute(s,a,c,l,u,new ye)),r&&(h.uv1=Rs.getInterpolatedAttribute(r,a,c,l,u,new ye)),o&&(h.normal=Rs.getInterpolatedAttribute(o,a,c,l,u,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new G,materialIndex:0};Rs.getNormal(Ra,Ca,Pa,f.normal),h.face=f,h.barycoord=u}return h}var Os=class i extends Dn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,x=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new vn(l,3)),this.setAttribute("normal",new vn(h,3)),this.setAttribute("uv",new vn(u,2));function _(S,p,d,I,P,T,Z,O,N,k,A){let w=T/N,L=Z/k,j=T/2,K=Z/2,$=O/2,H=N+1,Y=k+1,nt=0,J=0,St=new G;for(let pt=0;pt<Y;pt++){let Ht=pt*L-K;for(let xt=0;xt<H;xt++){let zt=xt*w-j;St[S]=zt*I,St[p]=Ht*P,St[d]=$,l.push(St.x,St.y,St.z),St[S]=0,St[p]=0,St[d]=O>0?1:-1,h.push(St.x,St.y,St.z),u.push(xt/N),u.push(1-pt/k),nt+=1}}for(let pt=0;pt<k;pt++)for(let Ht=0;Ht<N;Ht++){let xt=f+Ht+H*pt,zt=f+Ht+H*(pt+1),ct=f+(Ht+1)+H*(pt+1),gt=f+(Ht+1)+H*pt;c.push(xt,zt,gt),c.push(zt,ct,gt),J+=6}a.addGroup(x,J,A),x+=J,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function io(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $n(i){let t={};for(let e=0;e<i.length;e++){let n=io(i[e]);for(let s in n)t[s]=n[s]}return t}function p0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xp(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ke.workingColorSpace}var Uc={clone:io,merge:$n},m0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends hs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m0,this.fragmentShader=g0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=io(t.uniforms),this.uniformsGroups=p0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},oc=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=rs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},As=new G,vf=new ye,yf=new ye,Jn=class extends oc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fo*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(As.x,As.y).multiplyScalar(-t/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(As.x,As.y).multiplyScalar(-t/As.z)}getViewSize(t,e){return this.getViewBounds(t,vf,yf),e.subVectors(yf,vf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Do*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},kr=-90,zr=1,Zh=class extends Ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jn(kr,zr,t,e);s.layers=this.layers,this.add(s);let r=new Jn(kr,zr,t,e);r.layers=this.layers,this.add(r);let o=new Jn(kr,zr,t,e);o.layers=this.layers,this.add(o);let a=new Jn(kr,zr,t,e);a.layers=this.layers,this.add(a);let c=new Jn(kr,zr,t,e);c.layers=this.layers,this.add(c);let l=new Jn(kr,zr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===rs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ja)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,x),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ac=class extends Wn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Qr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$h=class extends ls{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ac(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Os(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:io(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:Ps});r.uniforms.tEquirect.value=e;let o=new gn(s,r),a=e.minFilter;return e.minFilter===ss&&(e.minFilter=yi),new Zh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},$l=new G,x0=new G,_0=new Se,is=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$l.subVectors(n,e).cross(x0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta($l),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_0.getNormalMatrix(t),s=this.coplanarPoint($l).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qs=new Mi,Ua=new G,Bo=class{constructor(t=new is,e=new is,n=new is,s=new is,r=new is,o=new is){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=rs){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],x=s[8],_=s[9],S=s[10],p=s[11],d=s[12],I=s[13],P=s[14],T=s[15];if(n[0].setComponents(c-r,f-l,p-x,T-d).normalize(),n[1].setComponents(c+r,f+l,p+x,T+d).normalize(),n[2].setComponents(c+o,f+h,p+_,T+I).normalize(),n[3].setComponents(c-o,f-h,p-_,T-I).normalize(),n[4].setComponents(c-a,f-u,p-S,T-P).normalize(),e===rs)n[5].setComponents(c+a,f+u,p+S,T+P).normalize();else if(e===ja)n[5].setComponents(a,u,S,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(t){return Qs.center.set(0,0,0),Qs.radius=.7071067811865476,Qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ua.x=s.normal.x>0?t.max.x:t.min.x,Ua.y=s.normal.y>0?t.max.y:t.min.y,Ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _p(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function v0(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let x;if(l instanceof Float32Array)x=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)x=i.SHORT;else if(l instanceof Uint32Array)x=i.UNSIGNED_INT;else if(l instanceof Int32Array)x=i.INT;else if(l instanceof Int8Array)x=i.BYTE;else if(l instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:x,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((x,_)=>x.start-_.start);let f=0;for(let x=1;x<u.length;x++){let _=u[f],S=u[x];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++f,u[f]=S)}u.length=f+1;for(let x=0,_=u.length;x<_;x++){let S=u[x];i.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var cc=class i extends Dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,x=[],_=[],S=[],p=[];for(let d=0;d<h;d++){let I=d*f-o;for(let P=0;P<l;P++){let T=P*u-r;_.push(T,-I,0),S.push(0,0,1),p.push(P/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let I=0;I<a;I++){let P=I+l*d,T=I+l*(d+1),Z=I+1+l*(d+1),O=I+1+l*d;x.push(P,T,O),x.push(T,Z,O)}this.setIndex(x),this.setAttribute("position",new vn(_,3)),this.setAttribute("normal",new vn(S,3)),this.setAttribute("uv",new vn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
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
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T0=`#ifdef USE_AOMAP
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
#endif`,A0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R0=`#ifdef USE_BATCHING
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
#endif`,C0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D0=`#ifdef USE_IRIDESCENCE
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
#endif`,U0=`#ifdef USE_BUMPMAP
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,G0=`#define PI 3.141592653589793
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
} // validated`,W0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,X0=`vec3 transformedNormal = objectNormal;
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
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$0="gl_FragColor = linearToOutputTexel( gl_FragColor );",J0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tx=`#ifdef USE_ENVMAP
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
#endif`,ex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ax=`#ifdef USE_GRADIENTMAP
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
}`,cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ux=`uniform bool receiveShadow;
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
#endif`,dx=`#ifdef USE_ENVMAP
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
#endif`,fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xx=`PhysicalMaterial material;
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
#endif`,_x=`struct PhysicalMaterial {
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
}`,vx=`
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
#endif`,yx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ex=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cx=`#if defined( USE_POINTS_UV )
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
#endif`,Px=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ix=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hx=`#ifdef USE_NORMALMAP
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
#endif`,Gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s_=`float getShadowMask() {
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
}`,r_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o_=`#ifdef USE_SKINNING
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
#endif`,a_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c_=`#ifdef USE_SKINNING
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
#endif`,l_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f_=`#ifdef USE_TRANSMISSION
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
#endif`,p_=`#ifdef USE_TRANSMISSION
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,__=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y_=`uniform sampler2D t2D;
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`#include <common>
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
}`,T_=`#if DEPTH_PACKING == 3200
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
}`,A_=`#define DISTANCE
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
}`,R_=`#define DISTANCE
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`uniform float scale;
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
}`,L_=`uniform vec3 diffuse;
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
}`,D_=`#include <common>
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
}`,U_=`uniform vec3 diffuse;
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
}`,N_=`#define LAMBERT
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
}`,O_=`#define LAMBERT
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
}`,F_=`#define MATCAP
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
}`,B_=`#define MATCAP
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
}`,k_=`#define NORMAL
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
}`,z_=`#define NORMAL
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
}`,V_=`#define PHONG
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
}`,H_=`#define PHONG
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
}`,G_=`#define STANDARD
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
}`,W_=`#define STANDARD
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
}`,X_=`#define TOON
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
}`,q_=`#define TOON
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
}`,Y_=`uniform float size;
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
}`,K_=`uniform vec3 diffuse;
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
}`,Z_=`#include <common>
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
}`,$_=`uniform vec3 color;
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
}`,J_=`uniform float rotation;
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
}`,j_=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:y0,alphahash_pars_fragment:M0,alphamap_fragment:S0,alphamap_pars_fragment:b0,alphatest_fragment:E0,alphatest_pars_fragment:w0,aomap_fragment:T0,aomap_pars_fragment:A0,batching_pars_vertex:R0,batching_vertex:C0,begin_vertex:P0,beginnormal_vertex:I0,bsdfs:L0,iridescence_fragment:D0,bumpmap_pars_fragment:U0,clipping_planes_fragment:N0,clipping_planes_pars_fragment:O0,clipping_planes_pars_vertex:F0,clipping_planes_vertex:B0,color_fragment:k0,color_pars_fragment:z0,color_pars_vertex:V0,color_vertex:H0,common:G0,cube_uv_reflection_fragment:W0,defaultnormal_vertex:X0,displacementmap_pars_vertex:q0,displacementmap_vertex:Y0,emissivemap_fragment:K0,emissivemap_pars_fragment:Z0,colorspace_fragment:$0,colorspace_pars_fragment:J0,envmap_fragment:j0,envmap_common_pars_fragment:Q0,envmap_pars_fragment:tx,envmap_pars_vertex:ex,envmap_physical_pars_fragment:dx,envmap_vertex:nx,fog_vertex:ix,fog_pars_vertex:sx,fog_fragment:rx,fog_pars_fragment:ox,gradientmap_pars_fragment:ax,lightmap_pars_fragment:cx,lights_lambert_fragment:lx,lights_lambert_pars_fragment:hx,lights_pars_begin:ux,lights_toon_fragment:fx,lights_toon_pars_fragment:px,lights_phong_fragment:mx,lights_phong_pars_fragment:gx,lights_physical_fragment:xx,lights_physical_pars_fragment:_x,lights_fragment_begin:vx,lights_fragment_maps:yx,lights_fragment_end:Mx,logdepthbuf_fragment:Sx,logdepthbuf_pars_fragment:bx,logdepthbuf_pars_vertex:Ex,logdepthbuf_vertex:wx,map_fragment:Tx,map_pars_fragment:Ax,map_particle_fragment:Rx,map_particle_pars_fragment:Cx,metalnessmap_fragment:Px,metalnessmap_pars_fragment:Ix,morphinstance_vertex:Lx,morphcolor_vertex:Dx,morphnormal_vertex:Ux,morphtarget_pars_vertex:Nx,morphtarget_vertex:Ox,normal_fragment_begin:Fx,normal_fragment_maps:Bx,normal_pars_fragment:kx,normal_pars_vertex:zx,normal_vertex:Vx,normalmap_pars_fragment:Hx,clearcoat_normal_fragment_begin:Gx,clearcoat_normal_fragment_maps:Wx,clearcoat_pars_fragment:Xx,iridescence_pars_fragment:qx,opaque_fragment:Yx,packing:Kx,premultiplied_alpha_fragment:Zx,project_vertex:$x,dithering_fragment:Jx,dithering_pars_fragment:jx,roughnessmap_fragment:Qx,roughnessmap_pars_fragment:t_,shadowmap_pars_fragment:e_,shadowmap_pars_vertex:n_,shadowmap_vertex:i_,shadowmask_pars_fragment:s_,skinbase_vertex:r_,skinning_pars_vertex:o_,skinning_vertex:a_,skinnormal_vertex:c_,specularmap_fragment:l_,specularmap_pars_fragment:h_,tonemapping_fragment:u_,tonemapping_pars_fragment:d_,transmission_fragment:f_,transmission_pars_fragment:p_,uv_pars_fragment:m_,uv_pars_vertex:g_,uv_vertex:x_,worldpos_vertex:__,background_vert:v_,background_frag:y_,backgroundCube_vert:M_,backgroundCube_frag:S_,cube_vert:b_,cube_frag:E_,depth_vert:w_,depth_frag:T_,distanceRGBA_vert:A_,distanceRGBA_frag:R_,equirect_vert:C_,equirect_frag:P_,linedashed_vert:I_,linedashed_frag:L_,meshbasic_vert:D_,meshbasic_frag:U_,meshlambert_vert:N_,meshlambert_frag:O_,meshmatcap_vert:F_,meshmatcap_frag:B_,meshnormal_vert:k_,meshnormal_frag:z_,meshphong_vert:V_,meshphong_frag:H_,meshphysical_vert:G_,meshphysical_frag:W_,meshtoon_vert:X_,meshtoon_frag:q_,points_vert:Y_,points_frag:K_,shadow_vert:Z_,shadow_frag:$_,sprite_vert:J_,sprite_frag:j_},Dt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},jn={basic:{uniforms:$n([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:$n([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new le(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:$n([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:$n([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:$n([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new le(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:$n([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:$n([Dt.points,Dt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:$n([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:$n([Dt.common,Dt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:$n([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:$n([Dt.sprite,Dt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distanceRGBA:{uniforms:$n([Dt.common,Dt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distanceRGBA_vert,fragmentShader:we.distanceRGBA_frag},shadow:{uniforms:$n([Dt.lights,Dt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};jn.physical={uniforms:$n([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var Na={r:0,b:0,g:0},tr=new Hi,Q_=new Ke;function tv(i,t,e,n,s,r,o){let a=new le(0),c=r===!0?0:1,l,h,u=null,f=0,x=null;function _(I){let P=I.isScene===!0?I.background:null;return P&&P.isTexture&&(P=(I.backgroundBlurriness>0?e:t).get(P)),P}function S(I){let P=!1,T=_(I);T===null?d(a,c):T&&T.isColor&&(d(T,1),P=!0);let Z=i.xr.getEnvironmentBlendMode();Z==="additive"?n.buffers.color.setClear(0,0,0,1,o):Z==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||P)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(I,P){let T=_(P);T&&(T.isCubeTexture||T.mapping===Lc)?(h===void 0&&(h=new gn(new Os(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:io(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(Z,O,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),tr.copy(P.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(tr)),h.material.toneMapped=ke.getTransfer(T.colorSpace)!==sn,(u!==T||f!==T.version||x!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,x=i.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new gn(new cc(2,2),new oi({name:"BackgroundMaterial",uniforms:io(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=ke.getTransfer(T.colorSpace)!==sn,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||x!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,x=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function d(I,P){I.getRGB(Na,xp(i)),n.buffers.color.setClear(Na.r,Na.g,Na.b,P,o)}return{getClearColor:function(){return a},setClearColor:function(I,P=1){a.set(I),c=P,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(I){c=I,d(a,c)},render:S,addToRenderList:p}}function ev(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(w,L,j,K,$){let H=!1,Y=u(K,j,L);r!==Y&&(r=Y,l(r.object)),H=x(w,K,j,$),H&&_(w,K,j,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,T(w,L,j,K),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,L,j){let K=j.wireframe===!0,$=n[w.id];$===void 0&&($={},n[w.id]=$);let H=$[L.id];H===void 0&&(H={},$[L.id]=H);let Y=H[K];return Y===void 0&&(Y=f(c()),H[K]=Y),Y}function f(w){let L=[],j=[],K=[];for(let $=0;$<e;$++)L[$]=0,j[$]=0,K[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:j,attributeDivisors:K,object:w,attributes:{},index:null}}function x(w,L,j,K){let $=r.attributes,H=L.attributes,Y=0,nt=j.getAttributes();for(let J in nt)if(nt[J].location>=0){let pt=$[J],Ht=H[J];if(Ht===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(Ht=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(Ht=w.instanceColor)),pt===void 0||pt.attribute!==Ht||Ht&&pt.data!==Ht.data)return!0;Y++}return r.attributesNum!==Y||r.index!==K}function _(w,L,j,K){let $={},H=L.attributes,Y=0,nt=j.getAttributes();for(let J in nt)if(nt[J].location>=0){let pt=H[J];pt===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(pt=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(pt=w.instanceColor));let Ht={};Ht.attribute=pt,pt&&pt.data&&(Ht.data=pt.data),$[J]=Ht,Y++}r.attributes=$,r.attributesNum=Y,r.index=K}function S(){let w=r.newAttributes;for(let L=0,j=w.length;L<j;L++)w[L]=0}function p(w){d(w,0)}function d(w,L){let j=r.newAttributes,K=r.enabledAttributes,$=r.attributeDivisors;j[w]=1,K[w]===0&&(i.enableVertexAttribArray(w),K[w]=1),$[w]!==L&&(i.vertexAttribDivisor(w,L),$[w]=L)}function I(){let w=r.newAttributes,L=r.enabledAttributes;for(let j=0,K=L.length;j<K;j++)L[j]!==w[j]&&(i.disableVertexAttribArray(j),L[j]=0)}function P(w,L,j,K,$,H,Y){Y===!0?i.vertexAttribIPointer(w,L,j,$,H):i.vertexAttribPointer(w,L,j,K,$,H)}function T(w,L,j,K){S();let $=K.attributes,H=j.getAttributes(),Y=L.defaultAttributeValues;for(let nt in H){let J=H[nt];if(J.location>=0){let St=$[nt];if(St===void 0&&(nt==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),nt==="instanceColor"&&w.instanceColor&&(St=w.instanceColor)),St!==void 0){let pt=St.normalized,Ht=St.itemSize,xt=t.get(St);if(xt===void 0)continue;let zt=xt.buffer,ct=xt.type,gt=xt.bytesPerElement,Ft=ct===i.INT||ct===i.UNSIGNED_INT||St.gpuType===bu;if(St.isInterleavedBufferAttribute){let Et=St.data,Zt=Et.stride,se=St.offset;if(Et.isInstancedInterleavedBuffer){for(let ue=0;ue<J.locationSize;ue++)d(J.location+ue,Et.meshPerAttribute);w.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let ue=0;ue<J.locationSize;ue++)p(J.location+ue);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let ue=0;ue<J.locationSize;ue++)P(J.location+ue,Ht/J.locationSize,ct,pt,Zt*gt,(se+Ht/J.locationSize*ue)*gt,Ft)}else{if(St.isInstancedBufferAttribute){for(let Et=0;Et<J.locationSize;Et++)d(J.location+Et,St.meshPerAttribute);w.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Et=0;Et<J.locationSize;Et++)p(J.location+Et);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let Et=0;Et<J.locationSize;Et++)P(J.location+Et,Ht/J.locationSize,ct,pt,Ht*gt,Ht/J.locationSize*Et*gt,Ft)}}else if(Y!==void 0){let pt=Y[nt];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(J.location,pt);break;case 3:i.vertexAttrib3fv(J.location,pt);break;case 4:i.vertexAttrib4fv(J.location,pt);break;default:i.vertexAttrib1fv(J.location,pt)}}}}I()}function Z(){k();for(let w in n){let L=n[w];for(let j in L){let K=L[j];for(let $ in K)h(K[$].object),delete K[$];delete L[j]}delete n[w]}}function O(w){if(n[w.id]===void 0)return;let L=n[w.id];for(let j in L){let K=L[j];for(let $ in K)h(K[$].object),delete K[$];delete L[j]}delete n[w.id]}function N(w){for(let L in n){let j=n[L];if(j[w.id]===void 0)continue;let K=j[w.id];for(let $ in K)h(K[$].object),delete K[$];delete j[w.id]}}function k(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:k,resetDefaultState:A,dispose:Z,releaseStatesOfGeometry:O,releaseStatesOfProgram:N,initAttributes:S,enableAttribute:p,disableUnusedAttributes:I}}function nv(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let x=0;for(let _=0;_<u;_++)x+=h[_];e.update(x,n,1)}function c(l,h,u,f){if(u===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let _=0;_<l.length;_++)o(l[_],h[_],f[_]);else{x.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let _=0;for(let S=0;S<u;S++)_+=h[S]*f[S];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function iv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let N=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==di&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){let k=N===Vo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==cs&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Vi&&!k)}function c(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),Z=_>0,O=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:x,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:I,maxVaryings:P,maxFragmentUniforms:T,vertexTextures:Z,maxSamples:O}}function sv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new is,a=new Se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let x=u.length!==0||f||n!==0||s;return s=f,n=u.length,x},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,x){let _=u.clippingPlanes,S=u.clipIntersection,p=u.clipShadows,d=i.get(u);if(!s||_===null||_.length===0||r&&!p)r?h(null):l();else{let I=r?0:n,P=I*4,T=d.clippingState||null;c.value=T,T=h(_,f,P,x);for(let Z=0;Z!==P;++Z)T[Z]=e[Z];d.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=I}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,x,_){let S=u!==null?u.length:0,p=null;if(S!==0){if(p=c.value,_!==!0||p===null){let d=x+S*4,I=f.matrixWorldInverse;a.getNormalMatrix(I),(p===null||p.length<d)&&(p=new Float32Array(d));for(let P=0,T=x;P!==S;++P,T+=4)o.copy(u[P]).applyMatrix4(I,a),o.normal.toArray(p,T),p[T+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,p}}function rv(i){let t=new WeakMap;function e(o,a){return a===ph?o.mapping=Qr:a===mh&&(o.mapping=to),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ph||a===mh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new $h(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var lc=class extends oc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yr=4,Mf=[.125,.215,.35,.446,.526,.582],sr=20,Jl=new lc,Sf=new le,jl=null,Ql=0,th=0,eh=!1,nr=(1+Math.sqrt(5))/2,Vr=1/nr,bf=[new G(-nr,Vr,0),new G(nr,Vr,0),new G(-Vr,0,nr),new G(Vr,0,nr),new G(0,nr,-Vr),new G(0,nr,Vr),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],hc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){jl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jl,Ql,th),this._renderer.xr.enabled=eh,t.scissorTest=!1,Oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qr||t.mapping===to?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yi,minFilter:yi,generateMipmaps:!1,type:Vo,format:di,colorSpace:ro,depthBuffer:!1},s=Ef(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ef(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ov(r)),this._blurMaterial=av(r,t,e)}return s}_compileMaterial(t){let e=new gn(this._lodPlanes[0],t);this._renderer.compile(e,Jl)}_sceneToCubeUV(t,e,n,s){let a=new Jn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Sf),h.toneMapping=Is,h.autoClear=!1;let x=new Ns({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),_=new gn(new Os,x),S=!1,p=t.background;p?p.isColor&&(x.color.copy(p),t.background=null,S=!0):(x.color.copy(Sf),S=!0);for(let d=0;d<6;d++){let I=d%3;I===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):I===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let P=this._cubeSize;Oa(s,I*P,d>2?P:0,P,P),h.setRenderTarget(s),S&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Qr||t.mapping===to;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new gn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Oa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Jl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bf[(s-r-1)%bf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new gn(this._lodPlanes[s],l),f=l.uniforms,x=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*x):2*Math.PI/(2*sr-1),S=r/_,p=isFinite(r)?1+Math.floor(h*S):sr;p>sr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${sr}`);let d=[],I=0;for(let N=0;N<sr;++N){let k=N/S,A=Math.exp(-k*k/2);d.push(A),N===0?I+=A:N<p&&(I+=2*A)}for(let N=0;N<d.length;N++)d[N]=d[N]/I;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:P}=this;f.dTheta.value=_,f.mipInt.value=P-n;let T=this._sizeLods[s],Z=3*T*(s>P-Yr?s-P+Yr:0),O=4*(this._cubeSize-T);Oa(e,Z,O,3*T,2*T),c.setRenderTarget(e),c.render(u,Jl)}};function ov(i){let t=[],e=[],n=[],s=i,r=i-Yr+1+Mf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Yr?c=Mf[o-i+Yr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],x=6,_=6,S=3,p=2,d=1,I=new Float32Array(S*_*x),P=new Float32Array(p*_*x),T=new Float32Array(d*_*x);for(let O=0;O<x;O++){let N=O%3*2/3-1,k=O>2?0:-1,A=[N,k,0,N+2/3,k,0,N+2/3,k+1,0,N,k,0,N+2/3,k+1,0,N,k+1,0];I.set(A,S*_*O),P.set(f,p*_*O);let w=[O,O,O,O,O,O];T.set(w,d*_*O)}let Z=new Dn;Z.setAttribute("position",new wn(I,S)),Z.setAttribute("uv",new wn(P,p)),Z.setAttribute("faceIndex",new wn(T,d)),t.push(Z),s>Yr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ef(i,t,e){let n=new ls(i,t,e);return n.texture.mapping=Lc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function av(i,t,e){let n=new Float32Array(sr),s=new G(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:sr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function wf(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function Tf(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function Iu(){return`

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
	`}function cv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ph||c===mh,h=c===Qr||c===to;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new hc(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let x=a.image;return l&&x&&x.height>0||h&&x&&s(x)?(e===null&&(e=new hc(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function lv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Io("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function hv(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let _ in f.attributes)t.remove(f.attributes[_]);for(let _ in f.morphAttributes){let S=f.morphAttributes[_];for(let p=0,d=S.length;p<d;p++)t.remove(S[p])}f.removeEventListener("dispose",o),delete s[f.id];let x=r.get(f);x&&(t.remove(x),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let _ in f)t.update(f[_],i.ARRAY_BUFFER);let x=u.morphAttributes;for(let _ in x){let S=x[_];for(let p=0,d=S.length;p<d;p++)t.update(S[p],i.ARRAY_BUFFER)}}function l(u){let f=[],x=u.index,_=u.attributes.position,S=0;if(x!==null){let I=x.array;S=x.version;for(let P=0,T=I.length;P<T;P+=3){let Z=I[P+0],O=I[P+1],N=I[P+2];f.push(Z,O,O,N,N,Z)}}else if(_!==void 0){let I=_.array;S=_.version;for(let P=0,T=I.length/3-1;P<T;P+=3){let Z=P+0,O=P+1,N=P+2;f.push(Z,O,O,N,N,Z)}}else return;let p=new(mp(f)?rc:sc)(f,1);p.version=S;let d=r.get(u);d&&t.remove(d),r.set(u,p)}function h(u){let f=r.get(u);if(f){let x=u.index;x!==null&&f.version<x.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function uv(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,x){i.drawElements(n,x,r,f*o),e.update(x,n,1)}function l(f,x,_){_!==0&&(i.drawElementsInstanced(n,x,r,f*o,_),e.update(x,n,_))}function h(f,x,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,r,f,0,_);let p=0;for(let d=0;d<_;d++)p+=x[d];e.update(p,n,1)}function u(f,x,_,S){if(_===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)l(f[d]/o,x[d],S[d]);else{p.multiDrawElementsInstancedWEBGL(n,x,0,r,f,0,S,0,_);let d=0;for(let I=0;I<_;I++)d+=x[I]*S[I];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function dv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function fv(i,t,e){let n=new WeakMap,s=new ze;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let A=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let x=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],I=a.morphAttributes.color||[],P=0;x===!0&&(P=1),_===!0&&(P=2),S===!0&&(P=3);let T=a.attributes.position.count*P,Z=1;T>t.maxTextureSize&&(Z=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let O=new Float32Array(T*Z*4*u),N=new ec(O,T,Z,u);N.type=Vi,N.needsUpdate=!0;let k=P*4;for(let w=0;w<u;w++){let L=p[w],j=d[w],K=I[w],$=T*Z*4*w;for(let H=0;H<L.count;H++){let Y=H*k;x===!0&&(s.fromBufferAttribute(L,H),O[$+Y+0]=s.x,O[$+Y+1]=s.y,O[$+Y+2]=s.z,O[$+Y+3]=0),_===!0&&(s.fromBufferAttribute(j,H),O[$+Y+4]=s.x,O[$+Y+5]=s.y,O[$+Y+6]=s.z,O[$+Y+7]=0),S===!0&&(s.fromBufferAttribute(K,H),O[$+Y+8]=s.x,O[$+Y+9]=s.y,O[$+Y+10]=s.z,O[$+Y+11]=K.itemSize===4?s.w:1)}}f={count:u,texture:N,size:new ye(T,Z)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let x=0;for(let S=0;S<l.length;S++)x+=l[S];let _=a.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function pv(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var uc=class extends Wn{constructor(t,e,n,s,r,o,a,c,l,h=Zr){if(h!==Zr&&h!==no)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Zr&&(n=or),n===void 0&&h===no&&(n=eo),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:fi,this.minFilter=c!==void 0?c:fi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},vp=new Wn,Af=new uc(1,1),yp=new ec,Mp=new Kh,Sp=new ac,Rf=[],Cf=[],Pf=new Float32Array(16),If=new Float32Array(9),Lf=new Float32Array(4);function oo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Rf[s];if(r===void 0&&(r=new Float32Array(s),Rf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function An(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Nc(i,t){let e=Cf[t];e===void 0&&(e=new Int32Array(t),Cf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function mv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2fv(this.addr,t),An(e,t)}}function xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Tn(e,t))return;i.uniform3fv(this.addr,t),An(e,t)}}function _v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4fv(this.addr,t),An(e,t)}}function vv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;Lf.set(n),i.uniformMatrix2fv(this.addr,!1,Lf),An(e,n)}}function yv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;If.set(n),i.uniformMatrix3fv(this.addr,!1,If),An(e,n)}}function Mv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;Pf.set(n),i.uniformMatrix4fv(this.addr,!1,Pf),An(e,n)}}function Sv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2iv(this.addr,t),An(e,t)}}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;i.uniform3iv(this.addr,t),An(e,t)}}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4iv(this.addr,t),An(e,t)}}function Tv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2uiv(this.addr,t),An(e,t)}}function Rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;i.uniform3uiv(this.addr,t),An(e,t)}}function Cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4uiv(this.addr,t),An(e,t)}}function Pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Af.compareFunction=fp,r=Af):r=vp,e.setTexture2D(t||r,s)}function Iv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Mp,s)}function Lv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Sp,s)}function Dv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yp,s)}function Uv(i){switch(i){case 5126:return mv;case 35664:return gv;case 35665:return xv;case 35666:return _v;case 35674:return vv;case 35675:return yv;case 35676:return Mv;case 5124:case 35670:return Sv;case 35667:case 35671:return bv;case 35668:case 35672:return Ev;case 35669:case 35673:return wv;case 5125:return Tv;case 36294:return Av;case 36295:return Rv;case 36296:return Cv;case 35678:case 36198:case 36298:case 36306:case 35682:return Pv;case 35679:case 36299:case 36307:return Iv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Dv}}function Nv(i,t){i.uniform1fv(this.addr,t)}function Ov(i,t){let e=oo(t,this.size,2);i.uniform2fv(this.addr,e)}function Fv(i,t){let e=oo(t,this.size,3);i.uniform3fv(this.addr,e)}function Bv(i,t){let e=oo(t,this.size,4);i.uniform4fv(this.addr,e)}function kv(i,t){let e=oo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zv(i,t){let e=oo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Vv(i,t){let e=oo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hv(i,t){i.uniform1iv(this.addr,t)}function Gv(i,t){i.uniform2iv(this.addr,t)}function Wv(i,t){i.uniform3iv(this.addr,t)}function Xv(i,t){i.uniform4iv(this.addr,t)}function qv(i,t){i.uniform1uiv(this.addr,t)}function Yv(i,t){i.uniform2uiv(this.addr,t)}function Kv(i,t){i.uniform3uiv(this.addr,t)}function Zv(i,t){i.uniform4uiv(this.addr,t)}function $v(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||vp,r[o])}function Jv(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Mp,r[o])}function jv(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Sp,r[o])}function Qv(i,t,e){let n=this.cache,s=t.length,r=Nc(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||yp,r[o])}function ty(i){switch(i){case 5126:return Nv;case 35664:return Ov;case 35665:return Fv;case 35666:return Bv;case 35674:return kv;case 35675:return zv;case 35676:return Vv;case 5124:case 35670:return Hv;case 35667:case 35671:return Gv;case 35668:case 35672:return Wv;case 35669:case 35673:return Xv;case 5125:return qv;case 36294:return Yv;case 36295:return Kv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Qv}}var Jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Uv(e.type)}},jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ty(e.type)}},Qh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},nh=/(\w+)(\])?(\[|\.)?/g;function Df(i,t){i.seq.push(t),i.map[t.id]=t}function ey(i,t,e){let n=i.name,s=n.length;for(nh.lastIndex=0;;){let r=nh.exec(n),o=nh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Df(e,l===void 0?new Jh(a,i,t):new jh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Qh(a),Df(e,u)),e=u}}}var Jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ey(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Uf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ny=37297,iy=0;function sy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Nf=new Se;function ry(i){ke._getMatrix(Nf,ke.workingColorSpace,i);let t=`mat3( ${Nf.elements.map(e=>e.toFixed(4))} )`;switch(ke.getTransfer(i)){case Dc:return[t,"LinearTransferOETF"];case sn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Of(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+sy(i.getShaderSource(t),o)}else return s}function oy(i,t){let e=ry(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ay(i,t){let e;switch(t){case vg:e="Linear";break;case yg:e="Reinhard";break;case Mg:e="Cineon";break;case Su:e="ACESFilmic";break;case bg:e="AgX";break;case Eg:e="Neutral";break;case Sg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fa=new G;function cy(){ke.getLuminanceCoefficients(Fa);let i=Fa.x.toFixed(4),t=Fa.y.toFixed(4),e=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ly(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function hy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function uy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Lo(i){return i!==""}function Ff(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dy=/^[ \t]*#include +<([\w\d./]+)>/gm;function tu(i){return i.replace(dy,py)}var fy=new Map;function py(i,t){let e=we[t];if(e===void 0){let n=fy.get(t);if(n!==void 0)e=we[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return tu(e)}var my=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kf(i){return i.replace(my,gy)}function gy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function xy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ic?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===jm?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ns&&(t="SHADOWMAP_TYPE_VSM"),t}function _y(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qr:case to:t="ENVMAP_TYPE_CUBE";break;case Lc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vy(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===to&&(t="ENVMAP_MODE_REFRACTION"),t}function yy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ep:t="ENVMAP_BLENDING_MULTIPLY";break;case xg:t="ENVMAP_BLENDING_MIX";break;case _g:t="ENVMAP_BLENDING_ADD";break}return t}function My(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Sy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=xy(e),l=_y(e),h=vy(e),u=yy(e),f=My(e),x=ly(e),_=hy(r),S=s.createProgram(),p,d,I=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Lo).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Lo).join(`
`),d.length>0&&(d+=`
`)):(p=[zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),d=[zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Is?"#define TONE_MAPPING":"",e.toneMapping!==Is?we.tonemapping_pars_fragment:"",e.toneMapping!==Is?ay("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,oy("linearToOutputTexel",e.outputColorSpace),cy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lo).join(`
`)),o=tu(o),o=Ff(o,e),o=Bf(o,e),a=tu(a),a=Ff(a,e),a=Bf(a,e),o=kf(o),a=kf(a),e.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,p=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===jd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let P=I+p+o,T=I+d+a,Z=Uf(s,s.VERTEX_SHADER,P),O=Uf(s,s.FRAGMENT_SHADER,T);s.attachShader(S,Z),s.attachShader(S,O),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function N(L){if(i.debug.checkShaderErrors){let j=s.getProgramInfoLog(S).trim(),K=s.getShaderInfoLog(Z).trim(),$=s.getShaderInfoLog(O).trim(),H=!0,Y=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,Z,O);else{let nt=Of(s,Z,"vertex"),J=Of(s,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+j+`
`+nt+`
`+J)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(K===""||$==="")&&(Y=!1);Y&&(L.diagnostics={runnable:H,programLog:j,vertexShader:{log:K,prefix:p},fragmentShader:{log:$,prefix:d}})}s.deleteShader(Z),s.deleteShader(O),k=new Jr(s,S),A=uy(s,S)}let k;this.getUniforms=function(){return k===void 0&&N(this),k};let A;this.getAttributes=function(){return A===void 0&&N(this),A};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(S,ny)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=iy++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=Z,this.fragmentShader=O,this}var by=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nu(t),e.set(t,n)),n}},nu=class{constructor(t){this.id=by++,this.code=t,this.usedTimes=0}};function Ey(i,t,e,n,s,r,o){let a=new ic,c=new eu,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,x=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(A){return l.add(A),A===0?"uv":`uv${A}`}function p(A,w,L,j,K){let $=j.fog,H=K.geometry,Y=A.isMeshStandardMaterial?j.environment:null,nt=(A.isMeshStandardMaterial?e:t).get(A.envMap||Y),J=nt&&nt.mapping===Lc?nt.image.height:null,St=_[A.type];A.precision!==null&&(x=s.getMaxPrecision(A.precision),x!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",x,"instead."));let pt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ht=pt!==void 0?pt.length:0,xt=0;H.morphAttributes.position!==void 0&&(xt=1),H.morphAttributes.normal!==void 0&&(xt=2),H.morphAttributes.color!==void 0&&(xt=3);let zt,ct,gt,Ft;if(St){let Me=jn[St];zt=Me.vertexShader,ct=Me.fragmentShader}else zt=A.vertexShader,ct=A.fragmentShader,c.update(A),gt=c.getVertexShaderID(A),Ft=c.getFragmentShaderID(A);let Et=i.getRenderTarget(),Zt=i.state.buffers.depth.getReversed(),se=K.isInstancedMesh===!0,ue=K.isBatchedMesh===!0,an=!!A.map,Ie=!!A.matcap,qt=!!nt,U=!!A.aoMap,Ze=!!A.lightMap,be=!!A.bumpMap,ne=!!A.normalMap,re=!!A.displacementMap,rn=!!A.emissiveMap,oe=!!A.metalnessMap,R=!!A.roughnessMap,v=A.anisotropy>0,tt=A.clearcoat>0,dt=A.dispersion>0,yt=A.iridescence>0,ut=A.sheen>0,Qt=A.transmission>0,Ot=v&&!!A.anisotropyMap,Vt=tt&&!!A.clearcoatMap,Pe=tt&&!!A.clearcoatNormalMap,At=tt&&!!A.clearcoatRoughnessMap,Gt=yt&&!!A.iridescenceMap,ce=yt&&!!A.iridescenceThicknessMap,fe=ut&&!!A.sheenColorMap,Wt=ut&&!!A.sheenRoughnessMap,Ae=!!A.specularMap,_e=!!A.specularColorMap,He=!!A.specularIntensityMap,V=Qt&&!!A.transmissionMap,mt=Qt&&!!A.thicknessMap,X=!!A.gradientMap,at=!!A.alphaMap,It=A.alphaTest>0,Bt=!!A.alphaHash,ee=!!A.extensions,Xe=Is;A.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(Xe=i.toneMapping);let ln={shaderID:St,shaderType:A.type,shaderName:A.name,vertexShader:zt,fragmentShader:ct,defines:A.defines,customVertexShaderID:gt,customFragmentShaderID:Ft,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:x,batching:ue,batchingColor:ue&&K._colorsTexture!==null,instancing:se,instancingColor:se&&K.instanceColor!==null,instancingMorph:se&&K.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:ro,alphaToCoverage:!!A.alphaToCoverage,map:an,matcap:Ie,envMap:qt,envMapMode:qt&&nt.mapping,envMapCubeUVHeight:J,aoMap:U,lightMap:Ze,bumpMap:be,normalMap:ne,displacementMap:f&&re,emissiveMap:rn,normalMapObjectSpace:ne&&A.normalMapType===Rg,normalMapTangentSpace:ne&&A.normalMapType===dp,metalnessMap:oe,roughnessMap:R,anisotropy:v,anisotropyMap:Ot,clearcoat:tt,clearcoatMap:Vt,clearcoatNormalMap:Pe,clearcoatRoughnessMap:At,dispersion:dt,iridescence:yt,iridescenceMap:Gt,iridescenceThicknessMap:ce,sheen:ut,sheenColorMap:fe,sheenRoughnessMap:Wt,specularMap:Ae,specularColorMap:_e,specularIntensityMap:He,transmission:Qt,transmissionMap:V,thicknessMap:mt,gradientMap:X,opaque:A.transparent===!1&&A.blending===Kr&&A.alphaToCoverage===!1,alphaMap:at,alphaTest:It,alphaHash:Bt,combine:A.combine,mapUv:an&&S(A.map.channel),aoMapUv:U&&S(A.aoMap.channel),lightMapUv:Ze&&S(A.lightMap.channel),bumpMapUv:be&&S(A.bumpMap.channel),normalMapUv:ne&&S(A.normalMap.channel),displacementMapUv:re&&S(A.displacementMap.channel),emissiveMapUv:rn&&S(A.emissiveMap.channel),metalnessMapUv:oe&&S(A.metalnessMap.channel),roughnessMapUv:R&&S(A.roughnessMap.channel),anisotropyMapUv:Ot&&S(A.anisotropyMap.channel),clearcoatMapUv:Vt&&S(A.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&S(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&S(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&S(A.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&S(A.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&S(A.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&S(A.sheenRoughnessMap.channel),specularMapUv:Ae&&S(A.specularMap.channel),specularColorMapUv:_e&&S(A.specularColorMap.channel),specularIntensityMapUv:He&&S(A.specularIntensityMap.channel),transmissionMapUv:V&&S(A.transmissionMap.channel),thicknessMapUv:mt&&S(A.thicknessMap.channel),alphaMapUv:at&&S(A.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ne||v),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!H.attributes.uv&&(an||at),fog:!!$,useFog:A.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Zt,skinning:K.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:xt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:an&&A.map.isVideoTexture===!0&&ke.getTransfer(A.map.colorSpace)===sn,decodeVideoTextureEmissive:rn&&A.emissiveMap.isVideoTexture===!0&&ke.getTransfer(A.emissiveMap.colorSpace)===sn,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Ii,flipSided:A.side===Gn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:ee&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&A.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return ln.vertexUv1s=l.has(1),ln.vertexUv2s=l.has(2),ln.vertexUv3s=l.has(3),l.clear(),ln}function d(A){let w=[];if(A.shaderID?w.push(A.shaderID):(w.push(A.customVertexShaderID),w.push(A.customFragmentShaderID)),A.defines!==void 0)for(let L in A.defines)w.push(L),w.push(A.defines[L]);return A.isRawShaderMaterial===!1&&(I(w,A),P(w,A),w.push(i.outputColorSpace)),w.push(A.customProgramCacheKey),w.join()}function I(A,w){A.push(w.precision),A.push(w.outputColorSpace),A.push(w.envMapMode),A.push(w.envMapCubeUVHeight),A.push(w.mapUv),A.push(w.alphaMapUv),A.push(w.lightMapUv),A.push(w.aoMapUv),A.push(w.bumpMapUv),A.push(w.normalMapUv),A.push(w.displacementMapUv),A.push(w.emissiveMapUv),A.push(w.metalnessMapUv),A.push(w.roughnessMapUv),A.push(w.anisotropyMapUv),A.push(w.clearcoatMapUv),A.push(w.clearcoatNormalMapUv),A.push(w.clearcoatRoughnessMapUv),A.push(w.iridescenceMapUv),A.push(w.iridescenceThicknessMapUv),A.push(w.sheenColorMapUv),A.push(w.sheenRoughnessMapUv),A.push(w.specularMapUv),A.push(w.specularColorMapUv),A.push(w.specularIntensityMapUv),A.push(w.transmissionMapUv),A.push(w.thicknessMapUv),A.push(w.combine),A.push(w.fogExp2),A.push(w.sizeAttenuation),A.push(w.morphTargetsCount),A.push(w.morphAttributeCount),A.push(w.numDirLights),A.push(w.numPointLights),A.push(w.numSpotLights),A.push(w.numSpotLightMaps),A.push(w.numHemiLights),A.push(w.numRectAreaLights),A.push(w.numDirLightShadows),A.push(w.numPointLightShadows),A.push(w.numSpotLightShadows),A.push(w.numSpotLightShadowsWithMaps),A.push(w.numLightProbes),A.push(w.shadowMapType),A.push(w.toneMapping),A.push(w.numClippingPlanes),A.push(w.numClipIntersection),A.push(w.depthPacking)}function P(A,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),A.push(a.mask)}function T(A){let w=_[A.type],L;if(w){let j=jn[w];L=Uc.clone(j.uniforms)}else L=A.uniforms;return L}function Z(A,w){let L;for(let j=0,K=h.length;j<K;j++){let $=h[j];if($.cacheKey===w){L=$,++L.usedTimes;break}}return L===void 0&&(L=new Sy(i,w,A,r),h.push(L)),L}function O(A){if(--A.usedTimes===0){let w=h.indexOf(A);h[w]=h[h.length-1],h.pop(),A.destroy()}}function N(A){c.remove(A)}function k(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:T,acquireProgram:Z,releaseProgram:O,releaseShaderCache:N,programs:h,dispose:k}}function wy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ty(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Vf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,x,_,S,p){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:x,groupOrder:_,renderOrder:u.renderOrder,z:S,group:p},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=x,d.groupOrder=_,d.renderOrder=u.renderOrder,d.z=S,d.group=p),t++,d}function a(u,f,x,_,S,p){let d=o(u,f,x,_,S,p);x.transmission>0?n.push(d):x.transparent===!0?s.push(d):e.push(d)}function c(u,f,x,_,S,p){let d=o(u,f,x,_,S,p);x.transmission>0?n.unshift(d):x.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||Ty),n.length>1&&n.sort(f||Vf),s.length>1&&s.sort(f||Vf)}function h(){for(let u=t,f=i.length;u<f;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Ay(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Hf,i.set(n,[o])):s>=r.length?(o=new Hf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ry(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new le};break;case"SpotLight":e={position:new G,direction:new G,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Cy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Py=0;function Iy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ly(i){let t=new Ry,e=Cy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let s=new G,r=new Ke,o=new Ke;function a(l){let h=0,u=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let x=0,_=0,S=0,p=0,d=0,I=0,P=0,T=0,Z=0,O=0,N=0;l.sort(Iy);for(let A=0,w=l.length;A<w;A++){let L=l[A],j=L.color,K=L.intensity,$=L.distance,H=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=j.r*K,u+=j.g*K,f+=j.b*K;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(L.sh.coefficients[Y],K);N++}else if(L.isDirectionalLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let nt=L.shadow,J=e.get(L);J.shadowIntensity=nt.intensity,J.shadowBias=nt.bias,J.shadowNormalBias=nt.normalBias,J.shadowRadius=nt.radius,J.shadowMapSize=nt.mapSize,n.directionalShadow[x]=J,n.directionalShadowMap[x]=H,n.directionalShadowMatrix[x]=L.shadow.matrix,I++}n.directional[x]=Y,x++}else if(L.isSpotLight){let Y=t.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(j).multiplyScalar(K),Y.distance=$,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[S]=Y;let nt=L.shadow;if(L.map&&(n.spotLightMap[Z]=L.map,Z++,nt.updateMatrices(L),L.castShadow&&O++),n.spotLightMatrix[S]=nt.matrix,L.castShadow){let J=e.get(L);J.shadowIntensity=nt.intensity,J.shadowBias=nt.bias,J.shadowNormalBias=nt.normalBias,J.shadowRadius=nt.radius,J.shadowMapSize=nt.mapSize,n.spotShadow[S]=J,n.spotShadowMap[S]=H,T++}S++}else if(L.isRectAreaLight){let Y=t.get(L);Y.color.copy(j).multiplyScalar(K),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=Y,p++}else if(L.isPointLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let nt=L.shadow,J=e.get(L);J.shadowIntensity=nt.intensity,J.shadowBias=nt.bias,J.shadowNormalBias=nt.normalBias,J.shadowRadius=nt.radius,J.shadowMapSize=nt.mapSize,J.shadowCameraNear=nt.camera.near,J.shadowCameraFar=nt.camera.far,n.pointShadow[_]=J,n.pointShadowMap[_]=H,n.pointShadowMatrix[_]=L.shadow.matrix,P++}n.point[_]=Y,_++}else if(L.isHemisphereLight){let Y=t.get(L);Y.skyColor.copy(L.color).multiplyScalar(K),Y.groundColor.copy(L.groundColor).multiplyScalar(K),n.hemi[d]=Y,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let k=n.hash;(k.directionalLength!==x||k.pointLength!==_||k.spotLength!==S||k.rectAreaLength!==p||k.hemiLength!==d||k.numDirectionalShadows!==I||k.numPointShadows!==P||k.numSpotShadows!==T||k.numSpotMaps!==Z||k.numLightProbes!==N)&&(n.directional.length=x,n.spot.length=S,n.rectArea.length=p,n.point.length=_,n.hemi.length=d,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=P,n.pointShadowMap.length=P,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=P,n.spotLightMatrix.length=T+Z-O,n.spotLightMap.length=Z,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=N,k.directionalLength=x,k.pointLength=_,k.spotLength=S,k.rectAreaLength=p,k.hemiLength=d,k.numDirectionalShadows=I,k.numPointShadows=P,k.numSpotShadows=T,k.numSpotMaps=Z,k.numLightProbes=N,n.version=Py++)}function c(l,h){let u=0,f=0,x=0,_=0,S=0,p=h.matrixWorldInverse;for(let d=0,I=l.length;d<I;d++){let P=l[d];if(P.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),u++}else if(P.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(P.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),x++}else if(P.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(P.matrixWorld),T.position.applyMatrix4(p),o.identity(),r.copy(P.matrixWorld),r.premultiply(p),o.extractRotation(r),T.halfWidth.set(P.width*.5,0,0),T.halfHeight.set(0,P.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(P.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(P.matrixWorld),T.position.applyMatrix4(p),f++}else if(P.isHemisphereLight){let T=n.hemi[S];T.direction.setFromMatrixPosition(P.matrixWorld),T.direction.transformDirection(p),S++}}}return{setup:a,setupView:c,state:n}}function Gf(i){let t=new Ly(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Dy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Gf(i),t.set(s,[a])):r>=o.length?(a=new Gf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var iu=class extends hs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Tg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},su=class extends hs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ny=`uniform sampler2D shadow_pass;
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
}`;function Oy(i,t,e){let n=new Bo,s=new ye,r=new ye,o=new ze,a=new iu({depthPacking:Ag}),c=new su,l={},h=e.maxTextureSize,u={[Ls]:Gn,[Gn]:Ls,[Ii]:Ii},f=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:Uy,fragmentShader:Ny}),x=f.clone();x.defines.HORIZONTAL_PASS=1;let _=new Dn;_.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new gn(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ic;let d=this.type;this.render=function(O,N,k){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||O.length===0)return;let A=i.getRenderTarget(),w=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),j=i.state;j.setBlending(Ps),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let K=d!==ns&&this.type===ns,$=d===ns&&this.type!==ns;for(let H=0,Y=O.length;H<Y;H++){let nt=O[H],J=nt.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let St=J.getFrameExtents();if(s.multiply(St),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/St.x),s.x=r.x*St.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/St.y),s.y=r.y*St.y,J.mapSize.y=r.y)),J.map===null||K===!0||$===!0){let Ht=this.type!==ns?{minFilter:fi,magFilter:fi}:{};J.map!==null&&J.map.dispose(),J.map=new ls(s.x,s.y,Ht),J.map.texture.name=nt.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let pt=J.getViewportCount();for(let Ht=0;Ht<pt;Ht++){let xt=J.getViewport(Ht);o.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),j.viewport(o),J.updateMatrices(nt,Ht),n=J.getFrustum(),T(N,k,J.camera,nt,this.type)}J.isPointLightShadow!==!0&&this.type===ns&&I(J,k),J.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(A,w,L)};function I(O,N){let k=t.update(S);f.defines.VSM_SAMPLES!==O.blurSamples&&(f.defines.VSM_SAMPLES=O.blurSamples,x.defines.VSM_SAMPLES=O.blurSamples,f.needsUpdate=!0,x.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new ls(s.x,s.y)),f.uniforms.shadow_pass.value=O.map.texture,f.uniforms.resolution.value=O.mapSize,f.uniforms.radius.value=O.radius,i.setRenderTarget(O.mapPass),i.clear(),i.renderBufferDirect(N,null,k,f,S,null),x.uniforms.shadow_pass.value=O.mapPass.texture,x.uniforms.resolution.value=O.mapSize,x.uniforms.radius.value=O.radius,i.setRenderTarget(O.map),i.clear(),i.renderBufferDirect(N,null,k,x,S,null)}function P(O,N,k,A){let w=null,L=k.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(L!==void 0)w=L;else if(w=k.isPointLight===!0?c:a,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let j=w.uuid,K=N.uuid,$=l[j];$===void 0&&($={},l[j]=$);let H=$[K];H===void 0&&(H=w.clone(),$[K]=H,N.addEventListener("dispose",Z)),w=H}if(w.visible=N.visible,w.wireframe=N.wireframe,A===ns?w.side=N.shadowSide!==null?N.shadowSide:N.side:w.side=N.shadowSide!==null?N.shadowSide:u[N.side],w.alphaMap=N.alphaMap,w.alphaTest=N.alphaTest,w.map=N.map,w.clipShadows=N.clipShadows,w.clippingPlanes=N.clippingPlanes,w.clipIntersection=N.clipIntersection,w.displacementMap=N.displacementMap,w.displacementScale=N.displacementScale,w.displacementBias=N.displacementBias,w.wireframeLinewidth=N.wireframeLinewidth,w.linewidth=N.linewidth,k.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let j=i.properties.get(w);j.light=k}return w}function T(O,N,k,A,w){if(O.visible===!1)return;if(O.layers.test(N.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&w===ns)&&(!O.frustumCulled||n.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,O.matrixWorld);let K=t.update(O),$=O.material;if(Array.isArray($)){let H=K.groups;for(let Y=0,nt=H.length;Y<nt;Y++){let J=H[Y],St=$[J.materialIndex];if(St&&St.visible){let pt=P(O,St,A,w);O.onBeforeShadow(i,O,N,k,K,pt,J),i.renderBufferDirect(k,null,K,pt,O,J),O.onAfterShadow(i,O,N,k,K,pt,J)}}}else if($.visible){let H=P(O,$,A,w);O.onBeforeShadow(i,O,N,k,K,H,null),i.renderBufferDirect(k,null,K,H,O,null),O.onAfterShadow(i,O,N,k,K,H,null)}}let j=O.children;for(let K=0,$=j.length;K<$;K++)T(j[K],N,k,A,w)}function Z(O){O.target.removeEventListener("dispose",Z);for(let k in l){let A=l[k],w=O.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}var Fy={[ah]:ch,[lh]:dh,[hh]:fh,[jr]:uh,[ch]:ah,[dh]:lh,[fh]:hh,[uh]:jr};function By(i,t){function e(){let V=!1,mt=new ze,X=null,at=new ze(0,0,0,0);return{setMask:function(It){X!==It&&!V&&(i.colorMask(It,It,It,It),X=It)},setLocked:function(It){V=It},setClear:function(It,Bt,ee,Xe,ln){ln===!0&&(It*=Xe,Bt*=Xe,ee*=Xe),mt.set(It,Bt,ee,Xe),at.equals(mt)===!1&&(i.clearColor(It,Bt,ee,Xe),at.copy(mt))},reset:function(){V=!1,X=null,at.set(-1,0,0,0)}}}function n(){let V=!1,mt=!1,X=null,at=null,It=null;return{setReversed:function(Bt){if(mt!==Bt){let ee=t.get("EXT_clip_control");mt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);let Xe=It;It=null,this.setClear(Xe)}mt=Bt},getReversed:function(){return mt},setTest:function(Bt){Bt?Et(i.DEPTH_TEST):Zt(i.DEPTH_TEST)},setMask:function(Bt){X!==Bt&&!V&&(i.depthMask(Bt),X=Bt)},setFunc:function(Bt){if(mt&&(Bt=Fy[Bt]),at!==Bt){switch(Bt){case ah:i.depthFunc(i.NEVER);break;case ch:i.depthFunc(i.ALWAYS);break;case lh:i.depthFunc(i.LESS);break;case jr:i.depthFunc(i.LEQUAL);break;case hh:i.depthFunc(i.EQUAL);break;case uh:i.depthFunc(i.GEQUAL);break;case dh:i.depthFunc(i.GREATER);break;case fh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=Bt}},setLocked:function(Bt){V=Bt},setClear:function(Bt){It!==Bt&&(mt&&(Bt=1-Bt),i.clearDepth(Bt),It=Bt)},reset:function(){V=!1,X=null,at=null,It=null,mt=!1}}}function s(){let V=!1,mt=null,X=null,at=null,It=null,Bt=null,ee=null,Xe=null,ln=null;return{setTest:function(Me){V||(Me?Et(i.STENCIL_TEST):Zt(i.STENCIL_TEST))},setMask:function(Me){mt!==Me&&!V&&(i.stencilMask(Me),mt=Me)},setFunc:function(Me,qe,tn){(X!==Me||at!==qe||It!==tn)&&(i.stencilFunc(Me,qe,tn),X=Me,at=qe,It=tn)},setOp:function(Me,qe,tn){(Bt!==Me||ee!==qe||Xe!==tn)&&(i.stencilOp(Me,qe,tn),Bt=Me,ee=qe,Xe=tn)},setLocked:function(Me){V=Me},setClear:function(Me){ln!==Me&&(i.clearStencil(Me),ln=Me)},reset:function(){V=!1,mt=null,X=null,at=null,It=null,Bt=null,ee=null,Xe=null,ln=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,x=[],_=null,S=!1,p=null,d=null,I=null,P=null,T=null,Z=null,O=null,N=new le(0,0,0),k=0,A=!1,w=null,L=null,j=null,K=null,$=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,nt=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(J)[1]),Y=nt>=1):J.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Y=nt>=2);let St=null,pt={},Ht=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),zt=new ze().fromArray(Ht),ct=new ze().fromArray(xt);function gt(V,mt,X,at){let It=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(V,Bt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<X;ee++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(mt+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Bt}let Ft={};Ft[i.TEXTURE_2D]=gt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Et(i.DEPTH_TEST),o.setFunc(jr),be(!1),ne(Wd),Et(i.CULL_FACE),U(Ps);function Et(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function Zt(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function se(V,mt){return u[V]!==mt?(i.bindFramebuffer(V,mt),u[V]=mt,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function ue(V,mt){let X=x,at=!1;if(V){X=f.get(mt),X===void 0&&(X=[],f.set(mt,X));let It=V.textures;if(X.length!==It.length||X[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,ee=It.length;Bt<ee;Bt++)X[Bt]=i.COLOR_ATTACHMENT0+Bt;X.length=It.length,at=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,at=!0);at&&i.drawBuffers(X)}function an(V){return _!==V?(i.useProgram(V),_=V,!0):!1}let Ie={[ir]:i.FUNC_ADD,[tg]:i.FUNC_SUBTRACT,[eg]:i.FUNC_REVERSE_SUBTRACT};Ie[ng]=i.MIN,Ie[ig]=i.MAX;let qt={[sg]:i.ZERO,[rg]:i.ONE,[og]:i.SRC_COLOR,[rh]:i.SRC_ALPHA,[dg]:i.SRC_ALPHA_SATURATE,[hg]:i.DST_COLOR,[cg]:i.DST_ALPHA,[ag]:i.ONE_MINUS_SRC_COLOR,[oh]:i.ONE_MINUS_SRC_ALPHA,[ug]:i.ONE_MINUS_DST_COLOR,[lg]:i.ONE_MINUS_DST_ALPHA,[fg]:i.CONSTANT_COLOR,[pg]:i.ONE_MINUS_CONSTANT_COLOR,[mg]:i.CONSTANT_ALPHA,[gg]:i.ONE_MINUS_CONSTANT_ALPHA};function U(V,mt,X,at,It,Bt,ee,Xe,ln,Me){if(V===Ps){S===!0&&(Zt(i.BLEND),S=!1);return}if(S===!1&&(Et(i.BLEND),S=!0),V!==Qm){if(V!==p||Me!==A){if((d!==ir||T!==ir)&&(i.blendEquation(i.FUNC_ADD),d=ir,T=ir),Me)switch(V){case Kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xd:i.blendFunc(i.ONE,i.ONE);break;case qd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xd:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case qd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}I=null,P=null,Z=null,O=null,N.set(0,0,0),k=0,p=V,A=Me}return}It=It||mt,Bt=Bt||X,ee=ee||at,(mt!==d||It!==T)&&(i.blendEquationSeparate(Ie[mt],Ie[It]),d=mt,T=It),(X!==I||at!==P||Bt!==Z||ee!==O)&&(i.blendFuncSeparate(qt[X],qt[at],qt[Bt],qt[ee]),I=X,P=at,Z=Bt,O=ee),(Xe.equals(N)===!1||ln!==k)&&(i.blendColor(Xe.r,Xe.g,Xe.b,ln),N.copy(Xe),k=ln),p=V,A=!1}function Ze(V,mt){V.side===Ii?Zt(i.CULL_FACE):Et(i.CULL_FACE);let X=V.side===Gn;mt&&(X=!X),be(X),V.blending===Kr&&V.transparent===!1?U(Ps):U(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let at=V.stencilWrite;a.setTest(at),at&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),rn(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Et(i.SAMPLE_ALPHA_TO_COVERAGE):Zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(V){w!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),w=V)}function ne(V){V!==$m?(Et(i.CULL_FACE),V!==L&&(V===Wd?i.cullFace(i.BACK):V===Jm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Zt(i.CULL_FACE),L=V}function re(V){V!==j&&(Y&&i.lineWidth(V),j=V)}function rn(V,mt,X){V?(Et(i.POLYGON_OFFSET_FILL),(K!==mt||$!==X)&&(i.polygonOffset(mt,X),K=mt,$=X)):Zt(i.POLYGON_OFFSET_FILL)}function oe(V){V?Et(i.SCISSOR_TEST):Zt(i.SCISSOR_TEST)}function R(V){V===void 0&&(V=i.TEXTURE0+H-1),St!==V&&(i.activeTexture(V),St=V)}function v(V,mt,X){X===void 0&&(St===null?X=i.TEXTURE0+H-1:X=St);let at=pt[X];at===void 0&&(at={type:void 0,texture:void 0},pt[X]=at),(at.type!==V||at.texture!==mt)&&(St!==X&&(i.activeTexture(X),St=X),i.bindTexture(V,mt||Ft[V]),at.type=V,at.texture=mt)}function tt(){let V=pt[St];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function dt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function yt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ut(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Qt(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pe(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function At(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Gt(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ce(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function fe(V){zt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),zt.copy(V))}function Wt(V){ct.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ct.copy(V))}function Ae(V,mt){let X=l.get(mt);X===void 0&&(X=new WeakMap,l.set(mt,X));let at=X.get(V);at===void 0&&(at=i.getUniformBlockIndex(mt,V.name),X.set(V,at))}function _e(V,mt){let at=l.get(mt).get(V);c.get(mt)!==at&&(i.uniformBlockBinding(mt,at,V.__bindingPointIndex),c.set(mt,at))}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},St=null,pt={},u={},f=new WeakMap,x=[],_=null,S=!1,p=null,d=null,I=null,P=null,T=null,Z=null,O=null,N=new le(0,0,0),k=0,A=!1,w=null,L=null,j=null,K=null,$=null,zt.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Et,disable:Zt,bindFramebuffer:se,drawBuffers:ue,useProgram:an,setBlending:U,setMaterial:Ze,setFlipSided:be,setCullFace:ne,setLineWidth:re,setPolygonOffset:rn,setScissorTest:oe,activeTexture:R,bindTexture:v,unbindTexture:tt,compressedTexImage2D:dt,compressedTexImage3D:yt,texImage2D:Gt,texImage3D:ce,updateUBOMapping:Ae,uniformBlockBinding:_e,texStorage2D:Pe,texStorage3D:At,texSubImage2D:ut,texSubImage3D:Qt,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Vt,scissor:fe,viewport:Wt,reset:He}}function Wf(i,t,e,n){let s=ky(n);switch(e){case op:return i*t;case cp:return i*t;case lp:return i*t*2;case Tu:return i*t/s.components*s.byteLength;case Au:return i*t/s.components*s.byteLength;case hp:return i*t*2/s.components*s.byteLength;case Ru:return i*t*2/s.components*s.byteLength;case ap:return i*t*3/s.components*s.byteLength;case di:return i*t*4/s.components*s.byteLength;case Cu:return i*t*4/s.components*s.byteLength;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vh:case Mh:return Math.max(i,16)*Math.max(t,8)/4;case _h:case yh:return Math.max(i,8)*Math.max(t,8)/2;case Sh:case bh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Eh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Th:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ah:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ph:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Lh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Dh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Nh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $a:case kh:case zh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case up:case Vh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Hh:case Gh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ky(i){switch(i){case cs:case ip:return{byteLength:1,components:1};case Oo:case sp:case Vo:return{byteLength:2,components:1};case Eu:case wu:return{byteLength:2,components:4};case or:case bu:case Vi:return{byteLength:4,components:1};case rp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function zy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ye,h=new WeakMap,u,f=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,v){return x?new OffscreenCanvas(R,v):Qa("canvas")}function S(R,v,tt){let dt=1,yt=oe(R);if((yt.width>tt||yt.height>tt)&&(dt=tt/Math.max(yt.width,yt.height)),dt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ut=Math.floor(dt*yt.width),Qt=Math.floor(dt*yt.height);u===void 0&&(u=_(ut,Qt));let Ot=v?_(ut,Qt):u;return Ot.width=ut,Ot.height=Qt,Ot.getContext("2d").drawImage(R,0,0,ut,Qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+ut+"x"+Qt+")."),Ot}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),R;return R}function p(R){return R.generateMipmaps}function d(R){i.generateMipmap(R)}function I(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(R,v,tt,dt,yt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ut=v;if(v===i.RED&&(tt===i.FLOAT&&(ut=i.R32F),tt===i.HALF_FLOAT&&(ut=i.R16F),tt===i.UNSIGNED_BYTE&&(ut=i.R8)),v===i.RED_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ut=i.R8UI),tt===i.UNSIGNED_SHORT&&(ut=i.R16UI),tt===i.UNSIGNED_INT&&(ut=i.R32UI),tt===i.BYTE&&(ut=i.R8I),tt===i.SHORT&&(ut=i.R16I),tt===i.INT&&(ut=i.R32I)),v===i.RG&&(tt===i.FLOAT&&(ut=i.RG32F),tt===i.HALF_FLOAT&&(ut=i.RG16F),tt===i.UNSIGNED_BYTE&&(ut=i.RG8)),v===i.RG_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ut=i.RG8UI),tt===i.UNSIGNED_SHORT&&(ut=i.RG16UI),tt===i.UNSIGNED_INT&&(ut=i.RG32UI),tt===i.BYTE&&(ut=i.RG8I),tt===i.SHORT&&(ut=i.RG16I),tt===i.INT&&(ut=i.RG32I)),v===i.RGB_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),tt===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),tt===i.UNSIGNED_INT&&(ut=i.RGB32UI),tt===i.BYTE&&(ut=i.RGB8I),tt===i.SHORT&&(ut=i.RGB16I),tt===i.INT&&(ut=i.RGB32I)),v===i.RGBA_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),tt===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),tt===i.UNSIGNED_INT&&(ut=i.RGBA32UI),tt===i.BYTE&&(ut=i.RGBA8I),tt===i.SHORT&&(ut=i.RGBA16I),tt===i.INT&&(ut=i.RGBA32I)),v===i.RGB&&tt===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),v===i.RGBA){let Qt=yt?Dc:ke.getTransfer(dt);tt===i.FLOAT&&(ut=i.RGBA32F),tt===i.HALF_FLOAT&&(ut=i.RGBA16F),tt===i.UNSIGNED_BYTE&&(ut=Qt===sn?i.SRGB8_ALPHA8:i.RGBA8),tt===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),tt===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function T(R,v){let tt;return R?v===null||v===or||v===eo?tt=i.DEPTH24_STENCIL8:v===Vi?tt=i.DEPTH32F_STENCIL8:v===Oo&&(tt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===or||v===eo?tt=i.DEPTH_COMPONENT24:v===Vi?tt=i.DEPTH_COMPONENT32F:v===Oo&&(tt=i.DEPTH_COMPONENT16),tt}function Z(R,v){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==fi&&R.minFilter!==yi?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function O(R){let v=R.target;v.removeEventListener("dispose",O),k(v),v.isVideoTexture&&h.delete(v)}function N(R){let v=R.target;v.removeEventListener("dispose",N),w(v)}function k(R){let v=n.get(R);if(v.__webglInit===void 0)return;let tt=R.source,dt=f.get(tt);if(dt){let yt=dt[v.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&A(R),Object.keys(dt).length===0&&f.delete(tt)}n.remove(R)}function A(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let tt=R.source,dt=f.get(tt);delete dt[v.__cacheKey],o.memory.textures--}function w(R){let v=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(v.__webglFramebuffer[dt]))for(let yt=0;yt<v.__webglFramebuffer[dt].length;yt++)i.deleteFramebuffer(v.__webglFramebuffer[dt][yt]);else i.deleteFramebuffer(v.__webglFramebuffer[dt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[dt])}else{if(Array.isArray(v.__webglFramebuffer))for(let dt=0;dt<v.__webglFramebuffer.length;dt++)i.deleteFramebuffer(v.__webglFramebuffer[dt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let dt=0;dt<v.__webglColorRenderbuffer.length;dt++)v.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[dt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let tt=R.textures;for(let dt=0,yt=tt.length;dt<yt;dt++){let ut=n.get(tt[dt]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(tt[dt])}n.remove(R)}let L=0;function j(){L=0}function K(){let R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function $(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function H(R,v){let tt=n.get(R);if(R.isVideoTexture&&re(R),R.isRenderTargetTexture===!1&&R.version>0&&tt.__version!==R.version){let dt=R.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ct(tt,R,v);return}}e.bindTexture(i.TEXTURE_2D,tt.__webglTexture,i.TEXTURE0+v)}function Y(R,v){let tt=n.get(R);if(R.version>0&&tt.__version!==R.version){ct(tt,R,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,tt.__webglTexture,i.TEXTURE0+v)}function nt(R,v){let tt=n.get(R);if(R.version>0&&tt.__version!==R.version){ct(tt,R,v);return}e.bindTexture(i.TEXTURE_3D,tt.__webglTexture,i.TEXTURE0+v)}function J(R,v){let tt=n.get(R);if(R.version>0&&tt.__version!==R.version){gt(tt,R,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture,i.TEXTURE0+v)}let St={[gh]:i.REPEAT,[rr]:i.CLAMP_TO_EDGE,[xh]:i.MIRRORED_REPEAT},pt={[fi]:i.NEAREST,[wg]:i.NEAREST_MIPMAP_NEAREST,[xa]:i.NEAREST_MIPMAP_LINEAR,[yi]:i.LINEAR,[Cl]:i.LINEAR_MIPMAP_NEAREST,[ss]:i.LINEAR_MIPMAP_LINEAR},Ht={[Cg]:i.NEVER,[Ng]:i.ALWAYS,[Pg]:i.LESS,[fp]:i.LEQUAL,[Ig]:i.EQUAL,[Ug]:i.GEQUAL,[Lg]:i.GREATER,[Dg]:i.NOTEQUAL};function xt(R,v){if(v.type===Vi&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===yi||v.magFilter===Cl||v.magFilter===xa||v.magFilter===ss||v.minFilter===yi||v.minFilter===Cl||v.minFilter===xa||v.minFilter===ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,St[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,St[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,St[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,pt[v.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,pt[v.minFilter]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ht[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===fi||v.minFilter!==xa&&v.minFilter!==ss||v.type===Vi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function zt(R,v){let tt=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",O));let dt=v.source,yt=f.get(dt);yt===void 0&&(yt={},f.set(dt,yt));let ut=$(v);if(ut!==R.__cacheKey){yt[ut]===void 0&&(yt[ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),yt[ut].usedTimes++;let Qt=yt[R.__cacheKey];Qt!==void 0&&(yt[R.__cacheKey].usedTimes--,Qt.usedTimes===0&&A(v)),R.__cacheKey=ut,R.__webglTexture=yt[ut].texture}return tt}function ct(R,v,tt){let dt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(dt=i.TEXTURE_3D);let yt=zt(R,v),ut=v.source;e.bindTexture(dt,R.__webglTexture,i.TEXTURE0+tt);let Qt=n.get(ut);if(ut.version!==Qt.__version||yt===!0){e.activeTexture(i.TEXTURE0+tt);let Ot=ke.getPrimaries(ke.workingColorSpace),Vt=v.colorSpace===Li?null:ke.getPrimaries(v.colorSpace),Pe=v.colorSpace===Li||Ot===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let At=S(v.image,!1,s.maxTextureSize);At=rn(v,At);let Gt=r.convert(v.format,v.colorSpace),ce=r.convert(v.type),fe=P(v.internalFormat,Gt,ce,v.colorSpace,v.isVideoTexture);xt(dt,v);let Wt,Ae=v.mipmaps,_e=v.isVideoTexture!==!0,He=Qt.__version===void 0||yt===!0,V=ut.dataReady,mt=Z(v,At);if(v.isDepthTexture)fe=T(v.format===no,v.type),He&&(_e?e.texStorage2D(i.TEXTURE_2D,1,fe,At.width,At.height):e.texImage2D(i.TEXTURE_2D,0,fe,At.width,At.height,0,Gt,ce,null));else if(v.isDataTexture)if(Ae.length>0){_e&&He&&e.texStorage2D(i.TEXTURE_2D,mt,fe,Ae[0].width,Ae[0].height);for(let X=0,at=Ae.length;X<at;X++)Wt=Ae[X],_e?V&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Wt.width,Wt.height,Gt,ce,Wt.data):e.texImage2D(i.TEXTURE_2D,X,fe,Wt.width,Wt.height,0,Gt,ce,Wt.data);v.generateMipmaps=!1}else _e?(He&&e.texStorage2D(i.TEXTURE_2D,mt,fe,At.width,At.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At.width,At.height,Gt,ce,At.data)):e.texImage2D(i.TEXTURE_2D,0,fe,At.width,At.height,0,Gt,ce,At.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){_e&&He&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,fe,Ae[0].width,Ae[0].height,At.depth);for(let X=0,at=Ae.length;X<at;X++)if(Wt=Ae[X],v.format!==di)if(Gt!==null)if(_e){if(V)if(v.layerUpdates.size>0){let It=Wf(Wt.width,Wt.height,v.format,v.type);for(let Bt of v.layerUpdates){let ee=Wt.data.subarray(Bt*It/Wt.data.BYTES_PER_ELEMENT,(Bt+1)*It/Wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,Bt,Wt.width,Wt.height,1,Gt,ee)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Wt.width,Wt.height,At.depth,Gt,Wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,fe,Wt.width,Wt.height,At.depth,0,Wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Wt.width,Wt.height,At.depth,Gt,ce,Wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,fe,Wt.width,Wt.height,At.depth,0,Gt,ce,Wt.data)}else{_e&&He&&e.texStorage2D(i.TEXTURE_2D,mt,fe,Ae[0].width,Ae[0].height);for(let X=0,at=Ae.length;X<at;X++)Wt=Ae[X],v.format!==di?Gt!==null?_e?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,Wt.width,Wt.height,Gt,Wt.data):e.compressedTexImage2D(i.TEXTURE_2D,X,fe,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?V&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Wt.width,Wt.height,Gt,ce,Wt.data):e.texImage2D(i.TEXTURE_2D,X,fe,Wt.width,Wt.height,0,Gt,ce,Wt.data)}else if(v.isDataArrayTexture)if(_e){if(He&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,fe,At.width,At.height,At.depth),V)if(v.layerUpdates.size>0){let X=Wf(At.width,At.height,v.format,v.type);for(let at of v.layerUpdates){let It=At.data.subarray(at*X/At.data.BYTES_PER_ELEMENT,(at+1)*X/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,At.width,At.height,1,Gt,ce,It)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Gt,ce,At.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,At.width,At.height,At.depth,0,Gt,ce,At.data);else if(v.isData3DTexture)_e?(He&&e.texStorage3D(i.TEXTURE_3D,mt,fe,At.width,At.height,At.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Gt,ce,At.data)):e.texImage3D(i.TEXTURE_3D,0,fe,At.width,At.height,At.depth,0,Gt,ce,At.data);else if(v.isFramebufferTexture){if(He)if(_e)e.texStorage2D(i.TEXTURE_2D,mt,fe,At.width,At.height);else{let X=At.width,at=At.height;for(let It=0;It<mt;It++)e.texImage2D(i.TEXTURE_2D,It,fe,X,at,0,Gt,ce,null),X>>=1,at>>=1}}else if(Ae.length>0){if(_e&&He){let X=oe(Ae[0]);e.texStorage2D(i.TEXTURE_2D,mt,fe,X.width,X.height)}for(let X=0,at=Ae.length;X<at;X++)Wt=Ae[X],_e?V&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Gt,ce,Wt):e.texImage2D(i.TEXTURE_2D,X,fe,Gt,ce,Wt);v.generateMipmaps=!1}else if(_e){if(He){let X=oe(At);e.texStorage2D(i.TEXTURE_2D,mt,fe,X.width,X.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Gt,ce,At)}else e.texImage2D(i.TEXTURE_2D,0,fe,Gt,ce,At);p(v)&&d(dt),Qt.__version=ut.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function gt(R,v,tt){if(v.image.length!==6)return;let dt=zt(R,v),yt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+tt);let ut=n.get(yt);if(yt.version!==ut.__version||dt===!0){e.activeTexture(i.TEXTURE0+tt);let Qt=ke.getPrimaries(ke.workingColorSpace),Ot=v.colorSpace===Li?null:ke.getPrimaries(v.colorSpace),Vt=v.colorSpace===Li||Qt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let Pe=v.isCompressedTexture||v.image[0].isCompressedTexture,At=v.image[0]&&v.image[0].isDataTexture,Gt=[];for(let at=0;at<6;at++)!Pe&&!At?Gt[at]=S(v.image[at],!0,s.maxCubemapSize):Gt[at]=At?v.image[at].image:v.image[at],Gt[at]=rn(v,Gt[at]);let ce=Gt[0],fe=r.convert(v.format,v.colorSpace),Wt=r.convert(v.type),Ae=P(v.internalFormat,fe,Wt,v.colorSpace),_e=v.isVideoTexture!==!0,He=ut.__version===void 0||dt===!0,V=yt.dataReady,mt=Z(v,ce);xt(i.TEXTURE_CUBE_MAP,v);let X;if(Pe){_e&&He&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Ae,ce.width,ce.height);for(let at=0;at<6;at++){X=Gt[at].mipmaps;for(let It=0;It<X.length;It++){let Bt=X[It];v.format!==di?fe!==null?_e?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,It,0,0,Bt.width,Bt.height,fe,Bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,It,Ae,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,It,0,0,Bt.width,Bt.height,fe,Wt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,It,Ae,Bt.width,Bt.height,0,fe,Wt,Bt.data)}}}else{if(X=v.mipmaps,_e&&He){X.length>0&&mt++;let at=oe(Gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Ae,at.width,at.height)}for(let at=0;at<6;at++)if(At){_e?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Gt[at].width,Gt[at].height,fe,Wt,Gt[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Ae,Gt[at].width,Gt[at].height,0,fe,Wt,Gt[at].data);for(let It=0;It<X.length;It++){let ee=X[It].image[at].image;_e?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,It+1,0,0,ee.width,ee.height,fe,Wt,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,It+1,Ae,ee.width,ee.height,0,fe,Wt,ee.data)}}else{_e?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,fe,Wt,Gt[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Ae,fe,Wt,Gt[at]);for(let It=0;It<X.length;It++){let Bt=X[It];_e?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,It+1,0,0,fe,Wt,Bt.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,It+1,Ae,fe,Wt,Bt.image[at])}}}p(v)&&d(i.TEXTURE_CUBE_MAP),ut.__version=yt.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Ft(R,v,tt,dt,yt,ut){let Qt=r.convert(tt.format,tt.colorSpace),Ot=r.convert(tt.type),Vt=P(tt.internalFormat,Qt,Ot,tt.colorSpace),Pe=n.get(v),At=n.get(tt);if(At.__renderTarget=v,!Pe.__hasExternalTextures){let Gt=Math.max(1,v.width>>ut),ce=Math.max(1,v.height>>ut);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,ut,Vt,Gt,ce,v.depth,0,Qt,Ot,null):e.texImage2D(yt,ut,Vt,Gt,ce,0,Qt,Ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ne(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,yt,At.__webglTexture,0,be(v)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,yt,At.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(R,v,tt){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let dt=v.depthTexture,yt=dt&&dt.isDepthTexture?dt.type:null,ut=T(v.stencilBuffer,yt),Qt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=be(v);ne(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,ut,v.width,v.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,ut,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ut,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Qt,i.RENDERBUFFER,R)}else{let dt=v.textures;for(let yt=0;yt<dt.length;yt++){let ut=dt[yt],Qt=r.convert(ut.format,ut.colorSpace),Ot=r.convert(ut.type),Vt=P(ut.internalFormat,Qt,Ot,ut.colorSpace),Pe=be(v);tt&&ne(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Vt,v.width,v.height):ne(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,Vt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Vt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Zt(R,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let dt=n.get(v.depthTexture);dt.__renderTarget=v,(!dt.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),H(v.depthTexture,0);let yt=dt.__webglTexture,ut=be(v);if(v.depthTexture.format===Zr)ne(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0);else if(v.depthTexture.format===no)ne(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function se(R){let v=n.get(R),tt=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let dt=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),dt){let yt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,dt.removeEventListener("dispose",yt)};dt.addEventListener("dispose",yt),v.__depthDisposeCallback=yt}v.__boundDepthTexture=dt}if(R.depthTexture&&!v.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");Zt(v.__webglFramebuffer,R)}else if(tt){v.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[dt]),v.__webglDepthbuffer[dt]===void 0)v.__webglDepthbuffer[dt]=i.createRenderbuffer(),Et(v.__webglDepthbuffer[dt],R,!1);else{let yt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=v.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,ut)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Et(v.__webglDepthbuffer,R,!1);else{let dt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(R,v,tt){let dt=n.get(R);v!==void 0&&Ft(dt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),tt!==void 0&&se(R)}function an(R){let v=R.texture,tt=n.get(R),dt=n.get(v);R.addEventListener("dispose",N);let yt=R.textures,ut=R.isWebGLCubeRenderTarget===!0,Qt=yt.length>1;if(Qt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=v.version,o.memory.textures++),ut){tt.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(v.mipmaps&&v.mipmaps.length>0){tt.__webglFramebuffer[Ot]=[];for(let Vt=0;Vt<v.mipmaps.length;Vt++)tt.__webglFramebuffer[Ot][Vt]=i.createFramebuffer()}else tt.__webglFramebuffer[Ot]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Ot=0;Ot<v.mipmaps.length;Ot++)tt.__webglFramebuffer[Ot]=i.createFramebuffer()}else tt.__webglFramebuffer=i.createFramebuffer();if(Qt)for(let Ot=0,Vt=yt.length;Ot<Vt;Ot++){let Pe=n.get(yt[Ot]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ne(R)===!1){tt.__webglMultisampledFramebuffer=i.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Ot=0;Ot<yt.length;Ot++){let Vt=yt[Ot];tt.__webglColorRenderbuffer[Ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,tt.__webglColorRenderbuffer[Ot]);let Pe=r.convert(Vt.format,Vt.colorSpace),At=r.convert(Vt.type),Gt=P(Vt.internalFormat,Pe,At,Vt.colorSpace,R.isXRRenderTarget===!0),ce=be(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,Gt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,tt.__webglColorRenderbuffer[Ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(tt.__webglDepthRenderbuffer=i.createRenderbuffer(),Et(tt.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),xt(i.TEXTURE_CUBE_MAP,v);for(let Ot=0;Ot<6;Ot++)if(v.mipmaps&&v.mipmaps.length>0)for(let Vt=0;Vt<v.mipmaps.length;Vt++)Ft(tt.__webglFramebuffer[Ot][Vt],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Vt);else Ft(tt.__webglFramebuffer[Ot],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);p(v)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Qt){for(let Ot=0,Vt=yt.length;Ot<Vt;Ot++){let Pe=yt[Ot],At=n.get(Pe);e.bindTexture(i.TEXTURE_2D,At.__webglTexture),xt(i.TEXTURE_2D,Pe),Ft(tt.__webglFramebuffer,R,Pe,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,0),p(Pe)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let Ot=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ot=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ot,dt.__webglTexture),xt(Ot,v),v.mipmaps&&v.mipmaps.length>0)for(let Vt=0;Vt<v.mipmaps.length;Vt++)Ft(tt.__webglFramebuffer[Vt],R,v,i.COLOR_ATTACHMENT0,Ot,Vt);else Ft(tt.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,Ot,0);p(v)&&d(Ot),e.unbindTexture()}R.depthBuffer&&se(R)}function Ie(R){let v=R.textures;for(let tt=0,dt=v.length;tt<dt;tt++){let yt=v[tt];if(p(yt)){let ut=I(R),Qt=n.get(yt).__webglTexture;e.bindTexture(ut,Qt),d(ut),e.unbindTexture()}}}let qt=[],U=[];function Ze(R){if(R.samples>0){if(ne(R)===!1){let v=R.textures,tt=R.width,dt=R.height,yt=i.COLOR_BUFFER_BIT,ut=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Qt=n.get(R),Ot=v.length>1;if(Ot)for(let Vt=0;Vt<v.length;Vt++)e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Vt=0;Vt<v.length;Vt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),Ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Qt.__webglColorRenderbuffer[Vt]);let Pe=n.get(v[Vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,tt,dt,0,0,tt,dt,yt,i.NEAREST),c===!0&&(qt.length=0,U.length=0,qt.push(i.COLOR_ATTACHMENT0+Vt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(qt.push(ut),U.push(ut),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ot)for(let Vt=0;Vt<v.length;Vt++){e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,Qt.__webglColorRenderbuffer[Vt]);let Pe=n.get(v[Vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,Pe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function be(R){return Math.min(s.maxSamples,R.samples)}function ne(R){let v=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function re(R){let v=o.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function rn(R,v){let tt=R.colorSpace,dt=R.format,yt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||tt!==ro&&tt!==Li&&(ke.getTransfer(tt)===sn?(dt!==di||yt!==cs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),v}function oe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=K,this.resetTextureUnits=j,this.setTexture2D=H,this.setTexture2DArray=Y,this.setTexture3D=nt,this.setTextureCube=J,this.rebindTextures=ue,this.setupRenderTarget=an,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=ne}function Vy(i,t){function e(n,s=Li){let r,o=ke.getTransfer(s);if(n===cs)return i.UNSIGNED_BYTE;if(n===Eu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ip)return i.BYTE;if(n===sp)return i.SHORT;if(n===Oo)return i.UNSIGNED_SHORT;if(n===bu)return i.INT;if(n===or)return i.UNSIGNED_INT;if(n===Vi)return i.FLOAT;if(n===Vo)return i.HALF_FLOAT;if(n===op)return i.ALPHA;if(n===ap)return i.RGB;if(n===di)return i.RGBA;if(n===cp)return i.LUMINANCE;if(n===lp)return i.LUMINANCE_ALPHA;if(n===Zr)return i.DEPTH_COMPONENT;if(n===no)return i.DEPTH_STENCIL;if(n===Tu)return i.RED;if(n===Au)return i.RED_INTEGER;if(n===hp)return i.RG;if(n===Ru)return i.RG_INTEGER;if(n===Cu)return i.RGBA_INTEGER;if(n===qa||n===Ya||n===Ka||n===Za)if(o===sn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_h||n===vh||n===yh||n===Mh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_h)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sh||n===bh||n===Eh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sh||n===bh)return o===sn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Eh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wh||n===Th||n===Ah||n===Rh||n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===Uh||n===Nh||n===Oh||n===Fh||n===Bh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Th)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ah)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ch)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ph)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ih)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$a||n===kh||n===zh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$a)return o===sn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===up||n===Vh||n===Hh||n===Gh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===eo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ru=class extends Jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Cs=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hy={type:"move"},No=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let S of t.hand.values()){let p=e.getJointPose(S,n),d=this._getHandJoint(l,S);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),x=.02,_=.005;l.inputState.pinching&&f>x+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=x-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Cs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wy=`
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

}`,ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Wn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new oi({vertexShader:Gy,fragmentShader:Wy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new gn(new cc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},au=class extends Ds{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,x=null,_=null,S=new ou,p=e.getContextAttributes(),d=null,I=null,P=[],T=[],Z=new ye,O=null,N=new Jn;N.viewport=new ze;let k=new Jn;k.viewport=new ze;let A=[N,k],w=new ru,L=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let gt=P[ct];return gt===void 0&&(gt=new No,P[ct]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(ct){let gt=P[ct];return gt===void 0&&(gt=new No,P[ct]=gt),gt.getGripSpace()},this.getHand=function(ct){let gt=P[ct];return gt===void 0&&(gt=new No,P[ct]=gt),gt.getHandSpace()};function K(ct){let gt=T.indexOf(ct.inputSource);if(gt===-1)return;let Ft=P[gt];Ft!==void 0&&(Ft.update(ct.inputSource,ct.frame,l||o),Ft.dispatchEvent({type:ct.type,data:ct.inputSource}))}function $(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",H);for(let ct=0;ct<P.length;ct++){let gt=T[ct];gt!==null&&(T[ct]=null,P[ct].disconnect(gt))}L=null,j=null,S.reset(),t.setRenderTarget(d),x=null,f=null,u=null,s=null,I=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(O),t.setSize(Z.width,Z.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){a=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ct){l=ct},this.getBaseLayer=function(){return f!==null?f:x},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",$),s.addEventListener("inputsourceschange",H),p.xrCompatible!==!0&&await e.makeXRCompatible(),O=t.getPixelRatio(),t.getSize(Z),s.renderState.layers===void 0){let gt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),I=new ls(x.framebufferWidth,x.framebufferHeight,{format:di,type:cs,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let gt=null,Ft=null,Et=null;p.depth&&(Et=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=p.stencil?no:Zr,Ft=p.stencil?eo:or);let Zt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),I=new ls(f.textureWidth,f.textureHeight,{format:di,type:cs,depthTexture:new uc(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function H(ct){for(let gt=0;gt<ct.removed.length;gt++){let Ft=ct.removed[gt],Et=T.indexOf(Ft);Et>=0&&(T[Et]=null,P[Et].disconnect(Ft))}for(let gt=0;gt<ct.added.length;gt++){let Ft=ct.added[gt],Et=T.indexOf(Ft);if(Et===-1){for(let se=0;se<P.length;se++)if(se>=T.length){T.push(Ft),Et=se;break}else if(T[se]===null){T[se]=Ft,Et=se;break}if(Et===-1)break}let Zt=P[Et];Zt&&Zt.connect(Ft)}}let Y=new G,nt=new G;function J(ct,gt,Ft){Y.setFromMatrixPosition(gt.matrixWorld),nt.setFromMatrixPosition(Ft.matrixWorld);let Et=Y.distanceTo(nt),Zt=gt.projectionMatrix.elements,se=Ft.projectionMatrix.elements,ue=Zt[14]/(Zt[10]-1),an=Zt[14]/(Zt[10]+1),Ie=(Zt[9]+1)/Zt[5],qt=(Zt[9]-1)/Zt[5],U=(Zt[8]-1)/Zt[0],Ze=(se[8]+1)/se[0],be=ue*U,ne=ue*Ze,re=Et/(-U+Ze),rn=re*-U;if(gt.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX(rn),ct.translateZ(re),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert(),Zt[10]===-1)ct.projectionMatrix.copy(gt.projectionMatrix),ct.projectionMatrixInverse.copy(gt.projectionMatrixInverse);else{let oe=ue+re,R=an+re,v=be-rn,tt=ne+(Et-rn),dt=Ie*an/R*oe,yt=qt*an/R*oe;ct.projectionMatrix.makePerspective(v,tt,dt,yt,oe,R),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}}function St(ct,gt){gt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(gt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let gt=ct.near,Ft=ct.far;S.texture!==null&&(S.depthNear>0&&(gt=S.depthNear),S.depthFar>0&&(Ft=S.depthFar)),w.near=k.near=N.near=gt,w.far=k.far=N.far=Ft,(L!==w.near||j!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),L=w.near,j=w.far),N.layers.mask=ct.layers.mask|2,k.layers.mask=ct.layers.mask|4,w.layers.mask=N.layers.mask|k.layers.mask;let Et=ct.parent,Zt=w.cameras;St(w,Et);for(let se=0;se<Zt.length;se++)St(Zt[se],Et);Zt.length===2?J(w,N,k):w.projectionMatrix.copy(N.projectionMatrix),pt(ct,w,Et)};function pt(ct,gt,Ft){Ft===null?ct.matrix.copy(gt.matrixWorld):(ct.matrix.copy(Ft.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(gt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(gt.projectionMatrix),ct.projectionMatrixInverse.copy(gt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=Fo*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&x===null))return c},this.setFoveation=function(ct){c=ct,f!==null&&(f.fixedFoveation=ct),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ct)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(w)};let Ht=null;function xt(ct,gt){if(h=gt.getViewerPose(l||o),_=gt,h!==null){let Ft=h.views;x!==null&&(t.setRenderTargetFramebuffer(I,x.framebuffer),t.setRenderTarget(I));let Et=!1;Ft.length!==w.cameras.length&&(w.cameras.length=0,Et=!0);for(let se=0;se<Ft.length;se++){let ue=Ft[se],an=null;if(x!==null)an=x.getViewport(ue);else{let qt=u.getViewSubImage(f,ue);an=qt.viewport,se===0&&(t.setRenderTargetTextures(I,qt.colorTexture,f.ignoreDepthValues?void 0:qt.depthStencilTexture),t.setRenderTarget(I))}let Ie=A[se];Ie===void 0&&(Ie=new Jn,Ie.layers.enable(se),Ie.viewport=new ze,A[se]=Ie),Ie.matrix.fromArray(ue.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(ue.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(an.x,an.y,an.width,an.height),se===0&&(w.matrix.copy(Ie.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Et===!0&&w.cameras.push(Ie)}let Zt=s.enabledFeatures;if(Zt&&Zt.includes("depth-sensing")){let se=u.getDepthInformation(Ft[0]);se&&se.isValid&&se.texture&&S.init(t,se,s.renderState)}}for(let Ft=0;Ft<P.length;Ft++){let Et=T[Ft],Zt=P[Ft];Et!==null&&Zt!==void 0&&Zt.update(Et,gt,l||o)}Ht&&Ht(ct,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),_=null}let zt=new _p;zt.setAnimationLoop(xt),this.setAnimationLoop=function(ct){Ht=ct},this.dispose=function(){}}},er=new Hi,Xy=new Ke;function qy(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,xp(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,I,P,T){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&x(p,d,T)):d.isMeshMatcapMaterial?(r(p,d),_(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),S(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,I,P):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Gn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Gn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let I=t.get(d),P=I.envMap,T=I.envMapRotation;P&&(p.envMap.value=P,er.copy(T),er.x*=-1,er.y*=-1,er.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),p.envMapRotation.value.setFromMatrix4(Xy.makeRotationFromEuler(er)),p.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,I,P){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*I,p.scale.value=P*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function x(p,d,I){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Gn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=I.texture,p.transmissionSamplerSize.value.set(I.width,I.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,d){d.matcap&&(p.matcap.value=d.matcap)}function S(p,d){let I=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(I.matrixWorld),p.nearDistance.value=I.shadow.camera.near,p.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yy(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(I,P){let T=P.program;n.uniformBlockBinding(I,T)}function l(I,P){let T=s[I.id];T===void 0&&(_(I),T=h(I),s[I.id]=T,I.addEventListener("dispose",p));let Z=P.program;n.updateUBOMapping(I,Z);let O=t.render.frame;r[I.id]!==O&&(f(I),r[I.id]=O)}function h(I){let P=u();I.__bindingPointIndex=P;let T=i.createBuffer(),Z=I.__size,O=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,Z,O),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,P,T),T}function u(){for(let I=0;I<a;I++)if(o.indexOf(I)===-1)return o.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(I){let P=s[I.id],T=I.uniforms,Z=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let O=0,N=T.length;O<N;O++){let k=Array.isArray(T[O])?T[O]:[T[O]];for(let A=0,w=k.length;A<w;A++){let L=k[A];if(x(L,O,A,Z)===!0){let j=L.__offset,K=Array.isArray(L.value)?L.value:[L.value],$=0;for(let H=0;H<K.length;H++){let Y=K[H],nt=S(Y);typeof Y=="number"||typeof Y=="boolean"?(L.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,j+$,L.__data)):Y.isMatrix3?(L.__data[0]=Y.elements[0],L.__data[1]=Y.elements[1],L.__data[2]=Y.elements[2],L.__data[3]=0,L.__data[4]=Y.elements[3],L.__data[5]=Y.elements[4],L.__data[6]=Y.elements[5],L.__data[7]=0,L.__data[8]=Y.elements[6],L.__data[9]=Y.elements[7],L.__data[10]=Y.elements[8],L.__data[11]=0):(Y.toArray(L.__data,$),$+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,j,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function x(I,P,T,Z){let O=I.value,N=P+"_"+T;if(Z[N]===void 0)return typeof O=="number"||typeof O=="boolean"?Z[N]=O:Z[N]=O.clone(),!0;{let k=Z[N];if(typeof O=="number"||typeof O=="boolean"){if(k!==O)return Z[N]=O,!0}else if(k.equals(O)===!1)return k.copy(O),!0}return!1}function _(I){let P=I.uniforms,T=0,Z=16;for(let N=0,k=P.length;N<k;N++){let A=Array.isArray(P[N])?P[N]:[P[N]];for(let w=0,L=A.length;w<L;w++){let j=A[w],K=Array.isArray(j.value)?j.value:[j.value];for(let $=0,H=K.length;$<H;$++){let Y=K[$],nt=S(Y),J=T%Z,St=J%nt.boundary,pt=J+St;T+=St,pt!==0&&Z-pt<nt.storage&&(T+=Z-pt),j.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=T,T+=nt.storage}}}let O=T%Z;return O>0&&(T+=Z-O),I.__size=T,I.__cache={},this}function S(I){let P={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(P.boundary=4,P.storage=4):I.isVector2?(P.boundary=8,P.storage=8):I.isVector3||I.isColor?(P.boundary=16,P.storage=12):I.isVector4?(P.boundary=16,P.storage=16):I.isMatrix3?(P.boundary=48,P.storage=48):I.isMatrix4?(P.boundary=64,P.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),P}function p(I){let P=I.target;P.removeEventListener("dispose",p);let T=o.indexOf(P.__bindingPointIndex);o.splice(T,1),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function d(){for(let I in s)i.deleteBuffer(s[I]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var dc=class{constructor(t={}){let{canvas:e=jg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let _=new Uint32Array(4),S=new Int32Array(4),p=null,d=null,I=[],P=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vn,this.toneMapping=Is,this.toneMappingExposure=1;let T=this,Z=!1,O=0,N=0,k=null,A=-1,w=null,L=new ze,j=new ze,K=null,$=new le(0),H=0,Y=e.width,nt=e.height,J=1,St=null,pt=null,Ht=new ze(0,0,Y,nt),xt=new ze(0,0,Y,nt),zt=!1,ct=new Bo,gt=!1,Ft=!1,Et=new Ke,Zt=new Ke,se=new G,ue=new ze,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function qt(){return k===null?J:1}let U=n;function Ze(b,z){return e.getContext(b,z)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),U===null){let z="webgl2";if(U=Ze(z,b),U===null)throw Ze(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let be,ne,re,rn,oe,R,v,tt,dt,yt,ut,Qt,Ot,Vt,Pe,At,Gt,ce,fe,Wt,Ae,_e,He,V;function mt(){be=new lv(U),be.init(),_e=new Vy(U,be),ne=new iv(U,be,t,_e),re=new By(U,be),ne.reverseDepthBuffer&&f&&re.buffers.depth.setReversed(!0),rn=new dv(U),oe=new wy,R=new zy(U,be,re,oe,ne,_e,rn),v=new rv(T),tt=new cv(T),dt=new v0(U),He=new ev(U,dt),yt=new hv(U,dt,rn,He),ut=new pv(U,yt,dt,rn),fe=new fv(U,ne,R),At=new sv(oe),Qt=new Ey(T,v,tt,be,ne,He,At),Ot=new qy(T,oe),Vt=new Ay,Pe=new Dy(be),ce=new tv(T,v,tt,re,ut,x,c),Gt=new Oy(T,ut,ne),V=new Yy(U,rn,ne,re),Wt=new nv(U,be,rn),Ae=new uv(U,be,rn),rn.programs=Qt.programs,T.capabilities=ne,T.extensions=be,T.properties=oe,T.renderLists=Vt,T.shadowMap=Gt,T.state=re,T.info=rn}mt();let X=new au(T,U);this.xr=X,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=be.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=be.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(b){b!==void 0&&(J=b,this.setSize(Y,nt,!1))},this.getSize=function(b){return b.set(Y,nt)},this.setSize=function(b,z,it=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=b,nt=z,e.width=Math.floor(b*J),e.height=Math.floor(z*J),it===!0&&(e.style.width=b+"px",e.style.height=z+"px"),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(Y*J,nt*J).floor()},this.setDrawingBufferSize=function(b,z,it){Y=b,nt=z,J=it,e.width=Math.floor(b*it),e.height=Math.floor(z*it),this.setViewport(0,0,b,z)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(Ht)},this.setViewport=function(b,z,it,st){b.isVector4?Ht.set(b.x,b.y,b.z,b.w):Ht.set(b,z,it,st),re.viewport(L.copy(Ht).multiplyScalar(J).round())},this.getScissor=function(b){return b.copy(xt)},this.setScissor=function(b,z,it,st){b.isVector4?xt.set(b.x,b.y,b.z,b.w):xt.set(b,z,it,st),re.scissor(j.copy(xt).multiplyScalar(J).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(b){re.setScissorTest(zt=b)},this.setOpaqueSort=function(b){St=b},this.setTransparentSort=function(b){pt=b},this.getClearColor=function(b){return b.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor.apply(ce,arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha.apply(ce,arguments)},this.clear=function(b=!0,z=!0,it=!0){let st=0;if(b){let W=!1;if(k!==null){let Rt=k.texture.format;W=Rt===Cu||Rt===Ru||Rt===Au}if(W){let Rt=k.texture.type,Pt=Rt===cs||Rt===or||Rt===Oo||Rt===eo||Rt===Eu||Rt===wu,Yt=ce.getClearColor(),Xt=ce.getClearAlpha(),pe=Yt.r,ve=Yt.g,$t=Yt.b;Pt?(_[0]=pe,_[1]=ve,_[2]=$t,_[3]=Xt,U.clearBufferuiv(U.COLOR,0,_)):(S[0]=pe,S[1]=ve,S[2]=$t,S[3]=Xt,U.clearBufferiv(U.COLOR,0,S))}else st|=U.COLOR_BUFFER_BIT}z&&(st|=U.DEPTH_BUFFER_BIT),it&&(st|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),Vt.dispose(),Pe.dispose(),oe.dispose(),v.dispose(),tt.dispose(),ut.dispose(),He.dispose(),V.dispose(),Qt.dispose(),X.dispose(),X.removeEventListener("sessionstart",Bs),X.removeEventListener("sessionend",ks),bi.stop()};function at(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Z=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),Z=!1;let b=rn.autoReset,z=Gt.enabled,it=Gt.autoUpdate,st=Gt.needsUpdate,W=Gt.type;mt(),rn.autoReset=b,Gt.enabled=z,Gt.autoUpdate=it,Gt.needsUpdate=st,Gt.type=W}function Bt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ee(b){let z=b.target;z.removeEventListener("dispose",ee),Xe(z)}function Xe(b){ln(b),oe.remove(b)}function ln(b){let z=oe.get(b).programs;z!==void 0&&(z.forEach(function(it){Qt.releaseProgram(it)}),b.isShaderMaterial&&Qt.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,it,st,W,Rt){z===null&&(z=an);let Pt=W.isMesh&&W.matrixWorld.determinant()<0,Yt=gr(b,z,it,st,W);re.setMaterial(st,Pt);let Xt=it.index,pe=1;if(st.wireframe===!0){if(Xt=yt.getWireframeAttribute(it),Xt===void 0)return;pe=2}let ve=it.drawRange,$t=it.attributes.position,Ne=ve.start*pe,$e=(ve.start+ve.count)*pe;Rt!==null&&(Ne=Math.max(Ne,Rt.start*pe),$e=Math.min($e,(Rt.start+Rt.count)*pe)),Xt!==null?(Ne=Math.max(Ne,0),$e=Math.min($e,Xt.count)):$t!=null&&(Ne=Math.max(Ne,0),$e=Math.min($e,$t.count));let on=$e-Ne;if(on<0||on===1/0)return;He.setup(W,st,Yt,it,Xt);let Pn,Oe=Wt;if(Xt!==null&&(Pn=dt.get(Xt),Oe=Ae,Oe.setIndex(Pn)),W.isMesh)st.wireframe===!0?(re.setLineWidth(st.wireframeLinewidth*qt()),Oe.setMode(U.LINES)):Oe.setMode(U.TRIANGLES);else if(W.isLine){let Jt=st.linewidth;Jt===void 0&&(Jt=1),re.setLineWidth(Jt*qt()),W.isLineSegments?Oe.setMode(U.LINES):W.isLineLoop?Oe.setMode(U.LINE_LOOP):Oe.setMode(U.LINE_STRIP)}else W.isPoints?Oe.setMode(U.POINTS):W.isSprite&&Oe.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Oe.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))Oe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Jt=W._multiDrawStarts,pi=W._multiDrawCounts,Le=W._multiDrawCount,Xn=Xt?dt.get(Xt).bytesPerElement:1,Oi=oe.get(st).currentProgram.getUniforms();for(let Fn=0;Fn<Le;Fn++)Oi.setValue(U,"_gl_DrawID",Fn),Oe.render(Jt[Fn]/Xn,pi[Fn])}else if(W.isInstancedMesh)Oe.renderInstances(Ne,on,W.count);else if(it.isInstancedBufferGeometry){let Jt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,pi=Math.min(it.instanceCount,Jt);Oe.renderInstances(Ne,on,pi)}else Oe.render(Ne,on)};function Me(b,z,it){b.transparent===!0&&b.side===Ii&&b.forceSinglePass===!1?(b.side=Gn,b.needsUpdate=!0,zs(b,z,it),b.side=Ls,b.needsUpdate=!0,zs(b,z,it),b.side=Ii):zs(b,z,it)}this.compile=function(b,z,it=null){it===null&&(it=b),d=Pe.get(it),d.init(z),P.push(d),it.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),b!==it&&b.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();let st=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Rt=W.material;if(Rt)if(Array.isArray(Rt))for(let Pt=0;Pt<Rt.length;Pt++){let Yt=Rt[Pt];Me(Yt,it,W),st.add(Yt)}else Me(Rt,it,W),st.add(Rt)}),P.pop(),d=null,st},this.compileAsync=function(b,z,it=null){let st=this.compile(b,z,it);return new Promise(W=>{function Rt(){if(st.forEach(function(Pt){oe.get(Pt).currentProgram.isReady()&&st.delete(Pt)}),st.size===0){W(b);return}setTimeout(Rt,10)}be.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let qe=null;function tn(b){qe&&qe(b)}function Bs(){bi.stop()}function ks(){bi.start()}let bi=new _p;bi.setAnimationLoop(tn),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(b){qe=b,X.setAnimationLoop(b),b===null?bi.stop():bi.start()},X.addEventListener("sessionstart",Bs),X.addEventListener("sessionend",ks),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(z),z=X.getCamera()),b.isScene===!0&&b.onBeforeRender(T,b,z,k),d=Pe.get(b,P.length),d.init(z),P.push(d),Zt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ct.setFromProjectionMatrix(Zt),Ft=this.localClippingEnabled,gt=At.init(this.clippingPlanes,Ft),p=Vt.get(b,I.length),p.init(),I.push(p),X.enabled===!0&&X.isPresenting===!0){let Rt=T.xr.getDepthSensingMesh();Rt!==null&&lo(Rt,z,-1/0,T.sortObjects)}lo(b,z,0,T.sortObjects),p.finish(),T.sortObjects===!0&&p.sort(St,pt),Ie=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Ie&&ce.addToRenderList(p,b),this.info.render.frame++,gt===!0&&At.beginShadows();let it=d.state.shadowsArray;Gt.render(it,b,z),gt===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=p.opaque,W=p.transmissive;if(d.setupLights(),z.isArrayCamera){let Rt=z.cameras;if(W.length>0)for(let Pt=0,Yt=Rt.length;Pt<Yt;Pt++){let Xt=Rt[Pt];pr(st,W,b,Xt)}Ie&&ce.render(b);for(let Pt=0,Yt=Rt.length;Pt<Yt;Pt++){let Xt=Rt[Pt];ho(p,b,Xt,Xt.viewport)}}else W.length>0&&pr(st,W,b,z),Ie&&ce.render(b),ho(p,b,z);k!==null&&(R.updateMultisampleRenderTarget(k),R.updateRenderTargetMipmap(k)),b.isScene===!0&&b.onAfterRender(T,b,z),He.resetDefaultState(),A=-1,w=null,P.pop(),P.length>0?(d=P[P.length-1],gt===!0&&At.setGlobalState(T.clippingPlanes,d.state.camera)):d=null,I.pop(),I.length>0?p=I[I.length-1]:p=null};function lo(b,z,it,st){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)it=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ct.intersectsSprite(b)){st&&ue.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Zt);let Pt=ut.update(b),Yt=b.material;Yt.visible&&p.push(b,Pt,Yt,it,ue.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ct.intersectsObject(b))){let Pt=ut.update(b),Yt=b.material;if(st&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ue.copy(b.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),ue.copy(Pt.boundingSphere.center)),ue.applyMatrix4(b.matrixWorld).applyMatrix4(Zt)),Array.isArray(Yt)){let Xt=Pt.groups;for(let pe=0,ve=Xt.length;pe<ve;pe++){let $t=Xt[pe],Ne=Yt[$t.materialIndex];Ne&&Ne.visible&&p.push(b,Pt,Ne,it,ue.z,$t)}}else Yt.visible&&p.push(b,Pt,Yt,it,ue.z,null)}}let Rt=b.children;for(let Pt=0,Yt=Rt.length;Pt<Yt;Pt++)lo(Rt[Pt],z,it,st)}function ho(b,z,it,st){let W=b.opaque,Rt=b.transmissive,Pt=b.transparent;d.setupLightsView(it),gt===!0&&At.setGlobalState(T.clippingPlanes,it),st&&re.viewport(L.copy(st)),W.length>0&&mr(W,z,it),Rt.length>0&&mr(Rt,z,it),Pt.length>0&&mr(Pt,z,it),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function pr(b,z,it,st){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[st.id]===void 0&&(d.state.transmissionRenderTarget[st.id]=new ls(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?Vo:cs,minFilter:ss,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ke.workingColorSpace}));let Rt=d.state.transmissionRenderTarget[st.id],Pt=st.viewport||L;Rt.setSize(Pt.z,Pt.w);let Yt=T.getRenderTarget();T.setRenderTarget(Rt),T.getClearColor($),H=T.getClearAlpha(),H<1&&T.setClearColor(16777215,.5),T.clear(),Ie&&ce.render(it);let Xt=T.toneMapping;T.toneMapping=Is;let pe=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),d.setupLightsView(st),gt===!0&&At.setGlobalState(T.clippingPlanes,st),mr(b,it,st),R.updateMultisampleRenderTarget(Rt),R.updateRenderTargetMipmap(Rt),be.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let $t=0,Ne=z.length;$t<Ne;$t++){let $e=z[$t],on=$e.object,Pn=$e.geometry,Oe=$e.material,Jt=$e.group;if(Oe.side===Ii&&on.layers.test(st.layers)){let pi=Oe.side;Oe.side=Gn,Oe.needsUpdate=!0,uo(on,it,st,Pn,Oe,Jt),Oe.side=pi,Oe.needsUpdate=!0,ve=!0}}ve===!0&&(R.updateMultisampleRenderTarget(Rt),R.updateRenderTargetMipmap(Rt))}T.setRenderTarget(Yt),T.setClearColor($,H),pe!==void 0&&(st.viewport=pe),T.toneMapping=Xt}function mr(b,z,it){let st=z.isScene===!0?z.overrideMaterial:null;for(let W=0,Rt=b.length;W<Rt;W++){let Pt=b[W],Yt=Pt.object,Xt=Pt.geometry,pe=st===null?Pt.material:st,ve=Pt.group;Yt.layers.test(it.layers)&&uo(Yt,z,it,Xt,pe,ve)}}function uo(b,z,it,st,W,Rt){b.onBeforeRender(T,z,it,st,W,Rt),b.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(T,z,it,st,b,Rt),W.transparent===!0&&W.side===Ii&&W.forceSinglePass===!1?(W.side=Gn,W.needsUpdate=!0,T.renderBufferDirect(it,z,st,W,b,Rt),W.side=Ls,W.needsUpdate=!0,T.renderBufferDirect(it,z,st,W,b,Rt),W.side=Ii):T.renderBufferDirect(it,z,st,W,b,Rt),b.onAfterRender(T,z,it,st,W,Rt)}function zs(b,z,it){z.isScene!==!0&&(z=an);let st=oe.get(b),W=d.state.lights,Rt=d.state.shadowsArray,Pt=W.state.version,Yt=Qt.getParameters(b,W.state,Rt,z,it),Xt=Qt.getProgramCacheKey(Yt),pe=st.programs;st.environment=b.isMeshStandardMaterial?z.environment:null,st.fog=z.fog,st.envMap=(b.isMeshStandardMaterial?tt:v).get(b.envMap||st.environment),st.envMapRotation=st.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,pe===void 0&&(b.addEventListener("dispose",ee),pe=new Map,st.programs=pe);let ve=pe.get(Xt);if(ve!==void 0){if(st.currentProgram===ve&&st.lightsStateVersion===Pt)return fo(b,Yt),ve}else Yt.uniforms=Qt.getUniforms(b),b.onBeforeCompile(Yt,T),ve=Qt.acquireProgram(Yt,Xt),pe.set(Xt,ve),st.uniforms=Yt.uniforms;let $t=st.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&($t.clippingPlanes=At.uniform),fo(b,Yt),st.needsLights=qi(b),st.lightsStateVersion=Pt,st.needsLights&&($t.ambientLightColor.value=W.state.ambient,$t.lightProbe.value=W.state.probe,$t.directionalLights.value=W.state.directional,$t.directionalLightShadows.value=W.state.directionalShadow,$t.spotLights.value=W.state.spot,$t.spotLightShadows.value=W.state.spotShadow,$t.rectAreaLights.value=W.state.rectArea,$t.ltc_1.value=W.state.rectAreaLTC1,$t.ltc_2.value=W.state.rectAreaLTC2,$t.pointLights.value=W.state.point,$t.pointLightShadows.value=W.state.pointShadow,$t.hemisphereLights.value=W.state.hemi,$t.directionalShadowMap.value=W.state.directionalShadowMap,$t.directionalShadowMatrix.value=W.state.directionalShadowMatrix,$t.spotShadowMap.value=W.state.spotShadowMap,$t.spotLightMatrix.value=W.state.spotLightMatrix,$t.spotLightMap.value=W.state.spotLightMap,$t.pointShadowMap.value=W.state.pointShadowMap,$t.pointShadowMatrix.value=W.state.pointShadowMatrix),st.currentProgram=ve,st.uniformsList=null,ve}function qo(b){if(b.uniformsList===null){let z=b.currentProgram.getUniforms();b.uniformsList=Jr.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function fo(b,z){let it=oe.get(b);it.outputColorSpace=z.outputColorSpace,it.batching=z.batching,it.batchingColor=z.batchingColor,it.instancing=z.instancing,it.instancingColor=z.instancingColor,it.instancingMorph=z.instancingMorph,it.skinning=z.skinning,it.morphTargets=z.morphTargets,it.morphNormals=z.morphNormals,it.morphColors=z.morphColors,it.morphTargetsCount=z.morphTargetsCount,it.numClippingPlanes=z.numClippingPlanes,it.numIntersection=z.numClipIntersection,it.vertexAlphas=z.vertexAlphas,it.vertexTangents=z.vertexTangents,it.toneMapping=z.toneMapping}function gr(b,z,it,st,W){z.isScene!==!0&&(z=an),R.resetTextureUnits();let Rt=z.fog,Pt=st.isMeshStandardMaterial?z.environment:null,Yt=k===null?T.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ro,Xt=(st.isMeshStandardMaterial?tt:v).get(st.envMap||Pt),pe=st.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,ve=!!it.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),$t=!!it.morphAttributes.position,Ne=!!it.morphAttributes.normal,$e=!!it.morphAttributes.color,on=Is;st.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(on=T.toneMapping);let Pn=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Oe=Pn!==void 0?Pn.length:0,Jt=oe.get(st),pi=d.state.lights;if(gt===!0&&(Ft===!0||b!==w)){let Mn=b===w&&st.id===A;At.setState(st,b,Mn)}let Le=!1;st.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==pi.state.version||Jt.outputColorSpace!==Yt||W.isBatchedMesh&&Jt.batching===!1||!W.isBatchedMesh&&Jt.batching===!0||W.isBatchedMesh&&Jt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Jt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Jt.instancing===!1||!W.isInstancedMesh&&Jt.instancing===!0||W.isSkinnedMesh&&Jt.skinning===!1||!W.isSkinnedMesh&&Jt.skinning===!0||W.isInstancedMesh&&Jt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Jt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Jt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Jt.instancingMorph===!1&&W.morphTexture!==null||Jt.envMap!==Xt||st.fog===!0&&Jt.fog!==Rt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==At.numPlanes||Jt.numIntersection!==At.numIntersection)||Jt.vertexAlphas!==pe||Jt.vertexTangents!==ve||Jt.morphTargets!==$t||Jt.morphNormals!==Ne||Jt.morphColors!==$e||Jt.toneMapping!==on||Jt.morphTargetsCount!==Oe)&&(Le=!0):(Le=!0,Jt.__version=st.version);let Xn=Jt.currentProgram;Le===!0&&(Xn=zs(st,z,W));let Oi=!1,Fn=!1,Vs=!1,Be=Xn.getUniforms(),ti=Jt.uniforms;if(re.useProgram(Xn.program)&&(Oi=!0,Fn=!0,Vs=!0),st.id!==A&&(A=st.id,Fn=!0),Oi||w!==b){re.buffers.depth.getReversed()?(Et.copy(b.projectionMatrix),t0(Et),e0(Et),Be.setValue(U,"projectionMatrix",Et)):Be.setValue(U,"projectionMatrix",b.projectionMatrix),Be.setValue(U,"viewMatrix",b.matrixWorldInverse);let Fi=Be.map.cameraPosition;Fi!==void 0&&Fi.setValue(U,se.setFromMatrixPosition(b.matrixWorld)),ne.logarithmicDepthBuffer&&Be.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Be.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),w!==b&&(w=b,Fn=!0,Vs=!0)}if(W.isSkinnedMesh){Be.setOptional(U,W,"bindMatrix"),Be.setOptional(U,W,"bindMatrixInverse");let Mn=W.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Be.setValue(U,"boneTexture",Mn.boneTexture,R))}W.isBatchedMesh&&(Be.setOptional(U,W,"batchingTexture"),Be.setValue(U,"batchingTexture",W._matricesTexture,R),Be.setOptional(U,W,"batchingIdTexture"),Be.setValue(U,"batchingIdTexture",W._indirectTexture,R),Be.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&Be.setValue(U,"batchingColorTexture",W._colorsTexture,R));let Hs=it.morphAttributes;if((Hs.position!==void 0||Hs.normal!==void 0||Hs.color!==void 0)&&fe.update(W,it,Xn),(Fn||Jt.receiveShadow!==W.receiveShadow)&&(Jt.receiveShadow=W.receiveShadow,Be.setValue(U,"receiveShadow",W.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(ti.envMap.value=Xt,ti.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&z.environment!==null&&(ti.envMapIntensity.value=z.environmentIntensity),Fn&&(Be.setValue(U,"toneMappingExposure",T.toneMappingExposure),Jt.needsLights&&Wc(ti,Vs),Rt&&st.fog===!0&&Ot.refreshFogUniforms(ti,Rt),Ot.refreshMaterialUniforms(ti,st,J,nt,d.state.transmissionRenderTarget[b.id]),Jr.upload(U,qo(Jt),ti,R)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Jr.upload(U,qo(Jt),ti,R),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Be.setValue(U,"center",W.center),Be.setValue(U,"modelViewMatrix",W.modelViewMatrix),Be.setValue(U,"normalMatrix",W.normalMatrix),Be.setValue(U,"modelMatrix",W.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let Mn=st.uniformsGroups;for(let Fi=0,In=Mn.length;Fi<In;Fi++){let Gs=Mn[Fi];V.update(Gs,Xn),V.bind(Gs,Xn)}}return Xn}function Wc(b,z){b.ambientLightColor.needsUpdate=z,b.lightProbe.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function qi(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(b,z,it){oe.get(b.texture).__webglTexture=z,oe.get(b.depthTexture).__webglTexture=it;let st=oe.get(b);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=it===void 0,st.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,z){let it=oe.get(b);it.__webglFramebuffer=z,it.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(b,z=0,it=0){k=b,O=z,N=it;let st=!0,W=null,Rt=!1,Pt=!1;if(b){let Xt=oe.get(b);if(Xt.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(U.FRAMEBUFFER,null),st=!1;else if(Xt.__webglFramebuffer===void 0)R.setupRenderTarget(b);else if(Xt.__hasExternalTextures)R.rebindTextures(b,oe.get(b.texture).__webglTexture,oe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let $t=b.depthTexture;if(Xt.__boundDepthTexture!==$t){if($t!==null&&oe.has($t)&&(b.width!==$t.image.width||b.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(b)}}let pe=b.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(Pt=!0);let ve=oe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ve[z])?W=ve[z][it]:W=ve[z],Rt=!0):b.samples>0&&R.useMultisampledRTT(b)===!1?W=oe.get(b).__webglMultisampledFramebuffer:Array.isArray(ve)?W=ve[it]:W=ve,L.copy(b.viewport),j.copy(b.scissor),K=b.scissorTest}else L.copy(Ht).multiplyScalar(J).floor(),j.copy(xt).multiplyScalar(J).floor(),K=zt;if(re.bindFramebuffer(U.FRAMEBUFFER,W)&&st&&re.drawBuffers(b,W),re.viewport(L),re.scissor(j),re.setScissorTest(K),Rt){let Xt=oe.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,Xt.__webglTexture,it)}else if(Pt){let Xt=oe.get(b.texture),pe=z||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xt.__webglTexture,it||0,pe)}A=-1},this.readRenderTargetPixels=function(b,z,it,st,W,Rt,Pt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=oe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pt!==void 0&&(Yt=Yt[Pt]),Yt){re.bindFramebuffer(U.FRAMEBUFFER,Yt);try{let Xt=b.texture,pe=Xt.format,ve=Xt.type;if(!ne.textureFormatReadable(pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-st&&it>=0&&it<=b.height-W&&U.readPixels(z,it,st,W,_e.convert(pe),_e.convert(ve),Rt)}finally{let Xt=k!==null?oe.get(k).__webglFramebuffer:null;re.bindFramebuffer(U.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(b,z,it,st,W,Rt,Pt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=oe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pt!==void 0&&(Yt=Yt[Pt]),Yt){let Xt=b.texture,pe=Xt.format,ve=Xt.type;if(!ne.textureFormatReadable(pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=b.width-st&&it>=0&&it<=b.height-W){re.bindFramebuffer(U.FRAMEBUFFER,Yt);let $t=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,$t),U.bufferData(U.PIXEL_PACK_BUFFER,Rt.byteLength,U.STREAM_READ),U.readPixels(z,it,st,W,_e.convert(pe),_e.convert(ve),0);let Ne=k!==null?oe.get(k).__webglFramebuffer:null;re.bindFramebuffer(U.FRAMEBUFFER,Ne);let $e=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Qg(U,$e,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,$t),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Rt),U.deleteBuffer($t),U.deleteSync($e),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,z=null,it=0){b.isTexture!==!0&&(Io("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,b=arguments[1]);let st=Math.pow(2,-it),W=Math.floor(b.image.width*st),Rt=Math.floor(b.image.height*st),Pt=z!==null?z.x:0,Yt=z!==null?z.y:0;R.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,it,0,0,Pt,Yt,W,Rt),re.unbindTexture()},this.copyTextureToTexture=function(b,z,it=null,st=null,W=0){b.isTexture!==!0&&(Io("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,b=arguments[1],z=arguments[2],W=arguments[3]||0,it=null);let Rt,Pt,Yt,Xt,pe,ve,$t,Ne,$e,on=b.isCompressedTexture?b.mipmaps[W]:b.image;it!==null?(Rt=it.max.x-it.min.x,Pt=it.max.y-it.min.y,Yt=it.isBox3?it.max.z-it.min.z:1,Xt=it.min.x,pe=it.min.y,ve=it.isBox3?it.min.z:0):(Rt=on.width,Pt=on.height,Yt=on.depth||1,Xt=0,pe=0,ve=0),st!==null?($t=st.x,Ne=st.y,$e=st.z):($t=0,Ne=0,$e=0);let Pn=_e.convert(z.format),Oe=_e.convert(z.type),Jt;z.isData3DTexture?(R.setTexture3D(z,0),Jt=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(R.setTexture2DArray(z,0),Jt=U.TEXTURE_2D_ARRAY):(R.setTexture2D(z,0),Jt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let pi=U.getParameter(U.UNPACK_ROW_LENGTH),Le=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Xn=U.getParameter(U.UNPACK_SKIP_PIXELS),Oi=U.getParameter(U.UNPACK_SKIP_ROWS),Fn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,on.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,on.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Xt),U.pixelStorei(U.UNPACK_SKIP_ROWS,pe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ve);let Vs=b.isDataArrayTexture||b.isData3DTexture,Be=z.isDataArrayTexture||z.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let ti=oe.get(b),Hs=oe.get(z),Mn=oe.get(ti.__renderTarget),Fi=oe.get(Hs.__renderTarget);re.bindFramebuffer(U.READ_FRAMEBUFFER,Mn.__webglFramebuffer),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,Fi.__webglFramebuffer);for(let In=0;In<Yt;In++)Vs&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,oe.get(b).__webglTexture,W,ve+In),b.isDepthTexture?(Be&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,oe.get(z).__webglTexture,W,$e+In),U.blitFramebuffer(Xt,pe,Rt,Pt,$t,Ne,Rt,Pt,U.DEPTH_BUFFER_BIT,U.NEAREST)):Be?U.copyTexSubImage3D(Jt,W,$t,Ne,$e+In,Xt,pe,Rt,Pt):U.copyTexSubImage2D(Jt,W,$t,Ne,$e+In,Xt,pe,Rt,Pt);re.bindFramebuffer(U.READ_FRAMEBUFFER,null),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Be?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Jt,W,$t,Ne,$e,Rt,Pt,Yt,Pn,Oe,on.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Jt,W,$t,Ne,$e,Rt,Pt,Yt,Pn,on.data):U.texSubImage3D(Jt,W,$t,Ne,$e,Rt,Pt,Yt,Pn,Oe,on):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,W,$t,Ne,Rt,Pt,Pn,Oe,on.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,W,$t,Ne,on.width,on.height,Pn,on.data):U.texSubImage2D(U.TEXTURE_2D,W,$t,Ne,Rt,Pt,Pn,Oe,on);U.pixelStorei(U.UNPACK_ROW_LENGTH,pi),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Le),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Xn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Oi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Fn),W===0&&z.generateMipmaps&&U.generateMipmap(Jt),re.unbindTexture()},this.copyTextureToTexture3D=function(b,z,it=null,st=null,W=0){return b.isTexture!==!0&&(Io("WebGLRenderer: copyTextureToTexture3D function signature has changed."),it=arguments[0]||null,st=arguments[1]||null,b=arguments[2],z=arguments[3],W=arguments[4]||0),Io('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,z,it,st,W)},this.initRenderTarget=function(b){oe.get(b).__webglFramebuffer===void 0&&R.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?R.setTextureCube(b,0):b.isData3DTexture?R.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?R.setTexture2DArray(b,0):R.setTexture2D(b,0),re.unbindTexture()},this.resetState=function(){O=0,N=0,k=null,re.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ke._getDrawingBufferColorSpace(t),e.unpackColorSpace=ke._getUnpackColorSpace()}};var fc=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new le(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},pc=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},mc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xh,this.updateRanges=[],this.version=0,this.uuid=os()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=os()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=os()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Zn=new G,Si=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Zn.fromBufferAttribute(this,e),Zn.applyMatrix4(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Zn.fromBufferAttribute(this,e),Zn.applyNormalMatrix(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Zn.fromBufferAttribute(this,e),Zn.transformDirection(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Di(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Di(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Di(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Di(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ko=class extends hs{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hr,To=new G,Gr=new G,Wr=new G,Xr=new ye,Ao=new ye,bp=new Ke,Ba=new G,Ro=new G,ka=new G,Xf=new ye,ih=new ye,qf=new ye,gc=class extends Ln{constructor(t=new ko){if(super(),this.isSprite=!0,this.type="Sprite",Hr===void 0){Hr=new Dn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mc(e,5);Hr.setIndex([0,1,2,0,2,3]),Hr.setAttribute("position",new Si(n,3,0,!1)),Hr.setAttribute("uv",new Si(n,2,3,!1))}this.geometry=Hr,this.material=t,this.center=new ye(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gr.setFromMatrixScale(this.matrixWorld),bp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Wr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gr.multiplyScalar(-Wr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;za(Ba.set(-.5,-.5,0),Wr,o,Gr,s,r),za(Ro.set(.5,-.5,0),Wr,o,Gr,s,r),za(ka.set(.5,.5,0),Wr,o,Gr,s,r),Xf.set(0,0),ih.set(1,0),qf.set(1,1);let a=t.ray.intersectTriangle(Ba,Ro,ka,!1,To);if(a===null&&(za(Ro.set(-.5,.5,0),Wr,o,Gr,s,r),ih.set(0,1),a=t.ray.intersectTriangle(Ba,ka,Ro,!1,To),a===null))return;let c=t.ray.origin.distanceTo(To);c<t.near||c>t.far||e.push({distance:c,point:To.clone(),uv:Rs.getInterpolation(To,Ba,Ro,ka,Xf,ih,qf,new ye),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function za(i,t,e,n,s,r){Xr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ao.x=r*Xr.x-s*Xr.y,Ao.y=s*Xr.x+r*Xr.y):Ao.copy(Xr),i.copy(t),i.x+=Ao.x,i.y+=Ao.y,i.applyMatrix4(bp)}var zo=class extends Wn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=fi,h=fi,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xc=class extends wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qr=new Ke,Yf=new Ke,Va=[],Kf=new ri,Ky=new Ke,Co=new gn,Po=new Mi,_c=class extends gn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ky)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qr),Kf.copy(t.boundingBox).applyMatrix4(qr),this.boundingBox.union(Kf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qr),Po.copy(t.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(Po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(n),t.ray.intersectsSphere(Po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qr),Yf.multiplyMatrices(n,qr),Co.matrixWorld=Yf,Co.raycast(t,Va);for(let o=0,a=Va.length;o<a;o++){let c=Va[o];c.instanceId=r,c.object=this,e.push(c)}Va.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zo(new Float32Array(s*this.count),s,this.count,Tu,Vi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var cu=class extends hs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zf=new Ke,lu=new nc,Ha=new Mi,Ga=new G,vc=class extends Ln{constructor(t=new Dn,e=new cu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,t.ray.intersectsSphere(Ha)===!1)return;Zf.copy(s).invert(),lu.copy(t.ray).applyMatrix4(Zf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),x=Math.min(l.count,o.start+o.count);for(let _=f,S=x;_<S;_++){let p=l.getX(_);Ga.fromBufferAttribute(u,p),$f(Ga,p,c,s,t,e,this)}}else{let f=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let _=f,S=x;_<S;_++)Ga.fromBufferAttribute(u,_),$f(Ga,_,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $f(i,t,e,n,s,r,o){let a=lu.distanceSqToPoint(i);if(a<e){let c=new G;lu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var yc=class extends Wn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mc=class i extends Dn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],x=[],_=0,S=[],p=n/2,d=0;I(),o===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(h),this.setAttribute("position",new vn(u,3)),this.setAttribute("normal",new vn(f,3)),this.setAttribute("uv",new vn(x,2));function I(){let T=new G,Z=new G,O=0,N=(e-t)/n;for(let k=0;k<=r;k++){let A=[],w=k/r,L=w*(e-t)+t;for(let j=0;j<=s;j++){let K=j/s,$=K*c+a,H=Math.sin($),Y=Math.cos($);Z.x=L*H,Z.y=-w*n+p,Z.z=L*Y,u.push(Z.x,Z.y,Z.z),T.set(H,N,Y).normalize(),f.push(T.x,T.y,T.z),x.push(K,1-w),A.push(_++)}S.push(A)}for(let k=0;k<s;k++)for(let A=0;A<r;A++){let w=S[A][k],L=S[A+1][k],j=S[A+1][k+1],K=S[A][k+1];(t>0||A!==0)&&(h.push(w,L,K),O+=3),(e>0||A!==r-1)&&(h.push(L,j,K),O+=3)}l.addGroup(d,O,0),d+=O}function P(T){let Z=_,O=new ye,N=new G,k=0,A=T===!0?t:e,w=T===!0?1:-1;for(let j=1;j<=s;j++)u.push(0,p*w,0),f.push(0,w,0),x.push(.5,.5),_++;let L=_;for(let j=0;j<=s;j++){let $=j/s*c+a,H=Math.cos($),Y=Math.sin($);N.x=A*Y,N.y=p*w,N.z=A*H,u.push(N.x,N.y,N.z),f.push(0,w,0),O.x=H*.5+.5,O.y=Y*.5*w+.5,x.push(O.x,O.y),_++}for(let j=0;j<s;j++){let K=Z+j,$=L+j;T===!0?h.push($,$+1,K):h.push($+1,$,K),k+=3}l.addGroup(d,k,T===!0?1:2),d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Sc=class i extends Dn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new G,f=new G,x=[],_=[],S=[],p=[];for(let d=0;d<=n;d++){let I=[],P=d/n,T=0;d===0&&o===0?T=.5/e:d===n&&c===Math.PI&&(T=-.5/e);for(let Z=0;Z<=e;Z++){let O=Z/e;u.x=-t*Math.cos(s+O*r)*Math.sin(o+P*a),u.y=t*Math.cos(o+P*a),u.z=t*Math.sin(s+O*r)*Math.sin(o+P*a),_.push(u.x,u.y,u.z),f.copy(u).normalize(),S.push(f.x,f.y,f.z),p.push(O+T,1-P),I.push(l++)}h.push(I)}for(let d=0;d<n;d++)for(let I=0;I<e;I++){let P=h[d][I+1],T=h[d][I],Z=h[d+1][I],O=h[d+1][I+1];(d!==0||o>0)&&x.push(P,T,O),(d!==n-1||c<Math.PI)&&x.push(T,Z,O)}this.setIndex(x),this.setAttribute("position",new vn(_,3)),this.setAttribute("normal",new vn(S,3)),this.setAttribute("uv",new vn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var bc=class extends Dn{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new G,r=new G;if(t.index!==null){let o=t.attributes.position,a=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],f=u.start,x=u.count;for(let _=f,S=f+x;_<S;_+=3)for(let p=0;p<3;p++){let d=a.getX(_+p),I=a.getX(_+(p+1)%3);s.fromBufferAttribute(o,d),r.fromBufferAttribute(o,I),Jf(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let h=3*a+l,u=3*a+(l+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),Jf(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new vn(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Jf(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}var Ec=class extends hs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dp,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Wa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Zy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var so=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hu=class extends so{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kd,endingEnd:Kd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zd:r=t,a=2*e-n;break;case $d:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zd:o=t,c=2*n-e;break;case $d:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,x=this._weightNext,_=(n-e)/(s-e),S=_*_,p=S*_,d=-f*p+2*f*S-f*_,I=(1+f)*p+(-1.5-2*f)*S+(-.5+f)*_+1,P=(-1-x)*p+(1.5+x)*S+.5*_,T=x*p-x*S;for(let Z=0;Z!==a;++Z)r[Z]=d*o[h+Z]+I*o[l+Z]+P*o[c+Z]+T*o[u+Z];return r}},uu=class extends so{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},du=class extends so{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ui=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wa(e,this.TimeBufferType),this.values=Wa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wa(t.times,Array),values:Wa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new du(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ja:e=this.InterpolantFactoryMethodDiscrete;break;case Wh:e=this.InterpolantFactoryMethodLinear;break;case Pl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ja;case this.InterpolantFactoryMethodLinear:return Wh;case this.InterpolantFactoryMethodSmooth:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Zy(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,x=u+n;for(let _=0;_!==n;++_){let S=e[u+_];if(S!==e[f+_]||S!==e[x+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let x=0;x!==n;++x)e[f+x]=e[u+x]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=Wh;var ar=class extends Ui{constructor(t,e,n){super(t,e,n)}};ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Ja;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var fu=class extends Ui{};fu.prototype.ValueTypeName="color";var pu=class extends Ui{};pu.prototype.ValueTypeName="number";var mu=class extends so{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Us.slerpFlat(r,0,o,l-a,o,l,c);return r}},wc=class extends Ui{InterpolantFactoryMethodLinear(t){return new mu(this.times,this.values,this.getValueSize(),t)}};wc.prototype.ValueTypeName="quaternion";wc.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends Ui{constructor(t,e,n){super(t,e,n)}};cr.prototype.ValueTypeName="string";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=Ja;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var gu=class extends Ui{};gu.prototype.ValueTypeName="vector";var xu=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let x=l[u],_=l[u+1];if(x.global&&(x.lastIndex=0),x.test(h))return _}return null}}},$y=new xu,_u=class{constructor(t){this.manager=t!==void 0?t:$y,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};_u.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tc=class extends Ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ac=class extends Tc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},sh=new Ke,jf=new G,Qf=new G,vu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bo,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;jf.setFromMatrixPosition(t.matrixWorld),e.position.copy(jf),Qf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qf),e.updateMatrixWorld(),sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var yu=class extends vu{constructor(){super(new lc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rc=class extends Tc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new yu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Cc=class extends Dn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Lu="\\[\\]\\.:\\/",Jy=new RegExp("["+Lu+"]","g"),Du="[^"+Lu+"]",jy="[^"+Lu.replace("\\.","")+"]",Qy=/((?:WC+[\/:])*)/.source.replace("WC",Du),tM=/(WCOD+)?/.source.replace("WCOD",jy),eM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Du),nM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Du),iM=new RegExp("^"+Qy+tM+eM+nM+"$"),sM=["material","materials","bones","map"],Mu=class{constructor(t,e,n){let s=n||dn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},dn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jy,"")}static parseTrackName(t){let e=iM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=Mu;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TM=new Float32Array(1);var lr=class extends mc{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var tp=new G,Xa=new G,Pc=class{constructor(t=new G,e=new G){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){tp.subVectors(t,this.start),Xa.subVectors(this.end,this.start);let n=Xa.dot(Xa),r=Xa.dot(tp)/n;return e&&(r=Hn(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));var Ep=new ri,Fc=new G,ao=class extends Cc{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new vn(t,3)),this.setAttribute("uv",new vn(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new lr(e,6,1);return this.setAttribute("instanceStart",new Si(n,3,0)),this.setAttribute("instanceEnd",new Si(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new lr(e,6,1);return this.setAttribute("instanceColorStart",new Si(n,3,0)),this.setAttribute("instanceColorEnd",new Si(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new bc(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Ep.setFromBufferAttribute(e),this.boundingBox.union(Ep))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Fc.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fc)),Fc.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Fc));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};Dt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ye(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};jn.line={uniforms:Uc.merge([Dt.common,Dt.fog,Dt.line]),vertexShader:`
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
		`};var us=class extends oi{static get type(){return"LineMaterial"}constructor(t){super({uniforms:Uc.clone(jn.line.uniforms),vertexShader:jn.line.vertexShader,fragmentShader:jn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Uu=new ze,wp=new G,Tp=new G,Un=new ze,Nn=new ze,Gi=new ze,Nu=new G,Ou=new Ke,On=new Pc,Ap=new G,Bc=new ri,kc=new Mi,Wi=new ze,Xi,hr;function Rp(i,t,e){return Wi.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),Wi.multiplyScalar(1/Wi.w),Wi.x=hr/e.width,Wi.y=hr/e.height,Wi.applyMatrix4(i.projectionMatrixInverse),Wi.multiplyScalar(1/Wi.w),Math.abs(Math.max(Wi.x,Wi.y))}function rM(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,c=o;a<c;a++){On.start.fromBufferAttribute(s,a),On.end.fromBufferAttribute(r,a),On.applyMatrix4(e);let l=new G,h=new G;Xi.distanceSqToSegment(On.start,On.end,h,l),h.distanceTo(l)<hr*.5&&t.push({point:h,pointOnLine:l,distance:Xi.origin.distanceTo(h),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function oM(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,c=a.attributes.instanceStart,l=a.attributes.instanceEnd,h=Math.min(a.instanceCount,c.count),u=-t.near;Xi.at(1,Gi),Gi.w=1,Gi.applyMatrix4(t.matrixWorldInverse),Gi.applyMatrix4(n),Gi.multiplyScalar(1/Gi.w),Gi.x*=r.x/2,Gi.y*=r.y/2,Gi.z=0,Nu.copy(Gi),Ou.multiplyMatrices(t.matrixWorldInverse,o);for(let f=0,x=h;f<x;f++){if(Un.fromBufferAttribute(c,f),Nn.fromBufferAttribute(l,f),Un.w=1,Nn.w=1,Un.applyMatrix4(Ou),Nn.applyMatrix4(Ou),Un.z>u&&Nn.z>u)continue;if(Un.z>u){let P=Un.z-Nn.z,T=(Un.z-u)/P;Un.lerp(Nn,T)}else if(Nn.z>u){let P=Nn.z-Un.z,T=(Nn.z-u)/P;Nn.lerp(Un,T)}Un.applyMatrix4(n),Nn.applyMatrix4(n),Un.multiplyScalar(1/Un.w),Nn.multiplyScalar(1/Nn.w),Un.x*=r.x/2,Un.y*=r.y/2,Nn.x*=r.x/2,Nn.y*=r.y/2,On.start.copy(Un),On.start.z=0,On.end.copy(Nn),On.end.z=0;let S=On.closestPointToPointParameter(Nu,!0);On.at(S,Ap);let p=pp.lerp(Un.z,Nn.z,S),d=p>=-1&&p<=1,I=Nu.distanceTo(Ap)<hr*.5;if(d&&I){On.start.fromBufferAttribute(c,f),On.end.fromBufferAttribute(l,f),On.start.applyMatrix4(o),On.end.applyMatrix4(o);let P=new G,T=new G;Xi.distanceSqToSegment(On.start,On.end,T,P),e.push({point:T,pointOnLine:P,distance:Xi.origin.distanceTo(T),object:i,face:null,faceIndex:f,uv:null,uv1:null})}}}var zc=class extends gn{constructor(t=new ao,e=new us({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,c=e.count;o<c;o++,a+=2)wp.fromBufferAttribute(e,o),Tp.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+wp.distanceTo(Tp);let r=new lr(s,2,1);return t.setAttribute("instanceDistanceStart",new Si(r,1,0)),t.setAttribute("instanceDistanceEnd",new Si(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Xi=t.ray;let o=this.matrixWorld,a=this.geometry,c=this.material;hr=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),kc.copy(a.boundingSphere).applyMatrix4(o);let l;if(n)l=hr*.5;else{let u=Math.max(s.near,kc.distanceToPoint(Xi.origin));l=Rp(s,u,c.resolution)}if(kc.radius+=l,Xi.intersectsSphere(kc)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Bc.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=hr*.5;else{let u=Math.max(s.near,Bc.distanceToPoint(Xi.origin));h=Rp(s,u,c.resolution)}Bc.expandByScalar(h),Xi.intersectsBox(Bc)!==!1&&(n?rM(this,e):oM(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Uu),this.material.uniforms.resolution.value.set(Uu.z,Uu.w))}};var ur=class extends ao{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var Ho=class extends zc{constructor(t=new ur,e=new us({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};var he=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ie=(i,t,e)=>{let n=he((e-i)/(t-i));return n*n*(3-2*n)},Fs=i=>(i=he(i),i*i*i*(i*(i*6-15)+10)),yn=(i,t,e)=>i+(t-i)*e,dr=(i,t,e)=>i+(((t-i)%360+540)%360-180)*e,Ni=Math.PI/180,Qn=1.45;function Fe(i,t={},...e){let n=document.createElement(i);for(let[s,r]of Object.entries(t))s==="class"?n.className=r:s==="html"?n.innerHTML=r:n.setAttribute(s,r);for(let s of e)s!=null&&n.append(typeof s=="string"?document.createTextNode(s):s);return n}var aM={bed:'<path d="M3 18V7"/><path d="M3 14h18v4"/><path d="M21 14v-2.5A2.5 2.5 0 0 0 18.5 9H11v5"/><circle cx="7" cy="11.5" r="1.8"/>',arr:'<path d="M5 12h13"/><path d="M13 6l6 6-6 6"/>',dolu:'<path d="M6 9l6 6 6-6"/>',pin:'<path d="M12 21s-6.5-5.7-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 15.3 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.4"/>'},Go=(i,t,e,n=1.7)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="${e}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none">${aM[i]}</svg>`,Cp=i=>i?[...i.childNodes].filter(t=>t.nodeType===3).map(t=>t.textContent).join("").trim():"";var cM=i=>new URL("./"+i,import.meta.url),lM={colorSpaceConversion:"none",premultiplyAlpha:"none"};async function Fu(i,t=0){try{let e=await fetch(cM(i));if(!e.ok)throw new Error(`${i}: ${e.status}`);return await createImageBitmap(await e.blob(),lM)}catch(e){if(t>=1)throw e;return Fu(i,t+1)}}async function Bu(i,t,e){let n=new Float32Array(t*e);return await Promise.all(i.map(async s=>{let r=await Fu(s.src),a=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(t,s.h):Object.assign(document.createElement("canvas"),{width:t,height:s.h})).getContext("2d",{willReadFrequently:!0});a.drawImage(r,0,0),r.close();let c=a.getImageData(0,0,t,s.h).data,l=s.y*t;for(let h=0,u=t*s.h;h<u;h++)n[l+h]=c[h*4]*256+c[h*4+1]})),n}var ku=i=>Fu(i),zu=i=>JSON.parse(i.dataset.mapa);function hM(i,t,e){let n=new Float32Array(t*e);for(let s=0;s<e;s++)for(let r=0;r<t;r++){let o=0,a=0;for(let c=-1;c<=1;c++){let l=s+c;if(!(l<0||l>=e))for(let h=-1;h<=1;h++){let u=r+h;if(u<0||u>=t)continue;let f=h===0&&c===0?4:h===0||c===0?2:1;o+=i[l*t+u]*f,a+=f}}n[s*t+r]=o/a}return n}function Vu(i,t,e,n,s,r){let o=new Uint8Array(t*e*4),a=new Uint8Array(t*e*4),c=r?hM(i,t,e):i;for(let h=0;h<e;h++){let u=Math.max(h-1,0),f=Math.min(h+1,e-1);for(let x=0;x<t;x++){let _=Math.max(x-1,0),S=Math.min(x+1,t-1),p=h*t+x,d=(c[h*t+S]-c[h*t+_])/((S-_)*n),I=(c[f*t+x]-c[u*t+x])/((f-u)*n),P=-d*Qn,T=-I*Qn,Z=Math.hypot(P,1,T);a[p*4]=(P/Z*.5+.5)*255,a[p*4+1]=(1/Z*.5+.5)*255,a[p*4+2]=(T/Z*.5+.5)*255,a[p*4+3]=255;let O=Math.atan(Math.hypot(d,I)*s)*57.2958,N=c[p];o[p*4]=255*ie(700,950,N)*(1-ie(1550,1850,N))*ie(9,20,O)*.62,o[p*4+1]=255*ie(33,46,O)*.7,o[p*4+2]=255*(1-ie(950,1250,N))*(1-ie(4,10,O))*.8,o[p*4+3]=255}}let l=h=>{let u=new zo(h,t,e,di);return u.colorSpace=Li,u.generateMipmaps=!0,u.minFilter=ss,u.magFilter=yi,u.anisotropy=8,u.needsUpdate=!0,u};return{col:l(o),nrm:l(a)}}function Vc(i,t,e,n,s,r){let o=Math.ceil((i-1)/e)+1,a=Math.ceil((t-1)/e)+1,c=new Float32Array(o*a*3),l=new Float32Array(o*a*3),h=new Float32Array(o*a*2);for(let _=0;_<a;_++){let S=Math.min(_*e,t-1);for(let p=0;p<o;p++){let d=Math.min(p*e,i-1),I=_*o+p,[P,T]=r(d,S),Z=n[S*i+d];c[I*3]=P,c[I*3+1]=Z/1e3*Qn,c[I*3+2]=T;let O=(n[S*i+Math.min(d+1,i-1)]-n[S*i+Math.max(d-1,0)])/(2*s),N=(n[Math.min(S+1,t-1)*i+d]-n[Math.max(S-1,0)*i+d])/(2*s),k=Math.hypot(O*Qn,1,N*Qn);l[I*3]=-O*Qn/k,l[I*3+1]=1/k,l[I*3+2]=-N*Qn/k,h[I*2]=(d+.5)/i,h[I*2+1]=(S+.5)/t}}let u=new Uint32Array((o-1)*(a-1)*6),f=0;for(let _=0;_<a-1;_++)for(let S=0;S<o-1;S++){let p=_*o+S,d=p+1,I=p+o,P=I+1;u[f++]=p,u[f++]=I,u[f++]=d,u[f++]=d,u[f++]=I,u[f++]=P}let x=new Dn;return x.setAttribute("position",new wn(c,3)),x.setAttribute("normal",new wn(l,3)),x.setAttribute("uv",new wn(h,2)),x.setIndex(new wn(u,1)),x.computeBoundingSphere(),x}function Hu(i,t,e){let n=new Wn(t);n.flipY=!1,n.colorSpace=Li,n.needsUpdate=!0;let s=new Ec({map:i.col,roughness:.95,metalness:0,transparent:e===1});s.defines={MODE:e};let r=s.userData.u={uNrm:{value:i.nrm},uMask:{value:n},uFocus:{value:0},uOutside:{value:new le("#15233b")},uLine:{value:new le("#ffe2c4")},uLineA:{value:.72},uHole:{value:new ze(1e9,1e9,-1e9,-1e9)},uTerm:{value:0},uSnow:{value:new le},uForest:{value:new le},uRock:{value:new le},uValley:{value:new le},uDimK:{value:.55},uFk:{value:1},uLit:{value:0},uOvDim:{value:0},uRegLn:{value:1},uFill:{value:1},uGone:{value:0},uEdge:{value:new ye(.16,.16)},uKd:{value:0},uOrg:{value:new ye},uGold:{value:new le().setRGB(1,.812,.541)}};return s.onBeforeCompile=o=>{Object.assign(o.uniforms,r),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
  }`)},s}var uM=([i,t],[e,n],[s,r])=>{let o=s-e,a=r-n,c=o*o+a*a||1e-9,l=he(((i-e)*o+(t-n)*a)/c);return Math.hypot(i-e-l*o,t-n-l*a)},dM=(i,t)=>{if(i.length<3)return i.slice();let e=new Uint8Array(i.length);e[0]=e[i.length-1]=1;let n=[[0,i.length-1]];for(;n.length;){let[s,r]=n.pop(),o=-1,a=0;for(let c=s+1;c<r;c++){let l=uM(i[c],i[s],i[r]);l>a&&(a=l,o=c)}a>t&&(e[o]=1,n.push([s,o],[o,r]))}return i.filter((s,r)=>e[r])},fM=(i,t)=>{for(let e=0;e<t;e++){let n=[i[0]];for(let s=0;s<i.length-1;s++){let[r,o]=i[s],[a,c]=i[s+1];n.push([r*.75+a*.25,o*.75+c*.25],[r*.25+a*.75,o*.25+c*.75])}n.push(i.at(-1)),i=n}return i},pM=(i,t)=>{let e=[];for(let n=0;n<i.length-1;n++){let[s,r]=i[n],[o,a]=i[n+1],c=Math.max(1,Math.ceil(Math.hypot(o-s,a-r)/t));for(let l=0;l<c;l++)e.push([s+(o-s)*l/c,r+(a-r)*l/c])}return e.push(i.at(-1)),e},fr=(i,t)=>{let e=null,n=1e9;for(let s=0;s<t.length-1;s++){let[r,o]=t[s],[a,c]=t[s+1],l=a-r,h=c-o,u=l*l+h*h||1e-9,f=he(((i[0]-r)*l+(i[1]-o)*h)/u),x=[r+f*l,o+f*h],_=Math.hypot(i[0]-x[0],i[1]-x[1]);_<n&&(n=_,e=x)}return[e,n]},co=(i,t,e)=>pM(fM(dM(i.map(n=>[n[0],n[1]]),t),3),e),Gu=i=>{let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+i[e].distanceTo(i[e-1]));return t},Hc=(i,t)=>{let e=t*i.len,n=i.cum.findIndex(a=>a>=e);n<=0&&(n=1);let s=i.path[n-1],r=i.path[n],o=(e-i.cum[n-1])/Math.max(1e-6,i.cum[n]-i.cum[n-1]);return s.clone().lerp(r,o)};function Pp(i,t){let e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d");n.beginPath(),n.arc(64,64,54,0,7),n.fillStyle="#0f1b2e",n.fill(),n.lineWidth=8,n.strokeStyle=t,n.stroke(),n.strokeStyle=n.fillStyle=t,n.lineWidth=7,n.lineCap=n.lineJoin="round",i((...a)=>{n.beginPath(),n.moveTo(a[0],a[1]);for(let c=2;c<a.length;c+=2)n.lineTo(a[c],a[c+1]);n.stroke()},(a,c,l,h)=>{n.beginPath(),n.arc(a,c,l,0,7),h?n.fill():n.stroke()});let o=new yc(e);return o.colorSpace=Vn,o.anisotropy=4,o}var Wu={skialp:(i,t)=>{i(28,94,100,76),t(72,34,9,!0),i(68,45,60,66),i(60,66,50,86),i(60,66,72,84),i(66,52,80,60,84,86),i(64,52,52,60,46,88)},mountaincart:(i,t)=>{t(38,84,10),t(90,84,10),i(38,84,64,76,90,84),i(48,70,66,70),i(84,50,90,84),i(76,50,90,50),t(58,42,8,!0),i(58,52,60,70),i(60,58,80,54)},bezky:(i,t)=>{i(22,92,106,92),t(70,32,9,!0),i(66,43,58,64),i(58,64,44,90),i(58,64,78,90),i(64,50,84,58,96,88),i(62,50,44,60,30,86)},pesky:(i,t)=>{t(64,30,9,!0),i(64,41,62,66),i(62,66,50,94),i(62,66,76,94),i(64,48,80,60,84,92),i(63,48,50,62)}},Wo={lw:1.3,off:3.2,col:"#4f8fc2"},Gc={size:3,sp:.06},Ip="uniform float uSize, uDpr; void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_PointSize = uSize * uDpr; }",Lp=`uniform vec3 uColor; uniform float uOp;
void main() { float r = length(gl_PointCoord * 2.0 - 1.0), aa = fwidth(r), a = 1.0 - smoothstep(1.0 - 1.5 * aa, 1.0, r); if (a < 0.01) discard;
  gl_FragColor = vec4(uColor, a * uOp);
  #include <colorspace_fragment>
}`;var Dp={b1:{sun:[252,8],sc:"#ffb07c",si:4,sky:"#7193cc",gnd:"#1a2740",hi:1.55,fog:"#26395e",bg:["#08111f","#132139","#24375a"]},b2:{sun:[238,17],sc:"#ffc888",si:3.4,sky:"#8fb1e0",gnd:"#2c3955",hi:1.5,fog:"#3a5078",bg:["#142540","#2a4570","#485f86"]},b3:{sun:[258,3.2],sc:"#ff8f86",si:5.2,sky:"#5873ad",gnd:"#101a2c",hi:1.3,fog:"#1c2a48",bg:["#08111f","#132139","#24375a"]},d1:{sun:[228,24],sc:"#fff0d8",si:3,sky:"#9cbbe6",gnd:"#34425f",hi:1.6,fog:"#42587e",bg:["#1b3150","#3a5a88","#617fa8"]},d2:{sun:[236,18],sc:"#ffd49a",si:3.3,sky:"#90b2e0",gnd:"#2e3b58",hi:1.5,fog:"#3c5379",bg:["#162a47","#304e7c","#526f99"]},d3:{sun:[244,12],sc:"#ffbd84",si:3.7,sky:"#7fa0d6",gnd:"#233150",hi:1.5,fog:"#2f4569",bg:["#101e36","#233c62","#3c567f"]}};function Up(i){let t={fk:1,pal:["#f3f5fa","#5a6b74","#80808a","#c9cfda"],out:"#15233b",dk:.55,line:"#ffe2c4",route:i,cas:"#0b1424",casA:.3},e={};for(let r in Dp)e[r]={...Dp[r],...t};e.d4=e.b1,e.d5=e.b3;let n=r=>typeof r=="string"?new le(r):Array.isArray(r)?r.map(n):r,s={};for(let[r,o]of Object.entries(e)){s[r]={};for(let[a,c]of Object.entries(o))a!=="sun"&&(s[r][a]=n(c));s[r].az=o.sun[0],s[r].el=o.sun[1]}return s}var Np=(i,t,e)=>typeof i=="number"?yn(i,t,e):i.isColor?i.clone().lerp(t,e):Array.isArray(i)?i.map((n,s)=>Np(n,t[s],e)):i,Xu=(i,t,e)=>{let n={};for(let s in i)n[s]=Np(i[s],t[s],e);return n};function qu(i,t,e){let n=Fe("canvas",{class:"ccs-krystaly-platno"}),s=Fe("canvas",{class:"ccs-krystaly-platno"});e.append(n,s);let r=n.getContext("2d"),o=s.getContext("2d"),a=document.createElement("canvas"),c=a.getContext("2d"),l=0,h=0,u=1,f=[],x=!1,_=!0,S=-1,p=performance.now(),d=(()=>{let H=11;return()=>(H=H*16807%2147483647)/2147483647})(),I=(H,Y)=>{let nt=document.createElement("canvas");return nt.width=nt.height=H,Y(nt.getContext("2d"),H),nt},P=I(64,(H,Y)=>{let nt=Y/2,J=H.createRadialGradient(nt,nt,0,nt,nt,nt);J.addColorStop(0,"rgba(255,255,255,1)"),J.addColorStop(.45,"rgba(255,255,255,.85)"),J.addColorStop(1,"rgba(255,255,255,0)"),H.fillStyle=J,H.fillRect(0,0,Y,Y)}),T=I(128,(H,Y)=>{let nt=Y/2,J=H.createRadialGradient(nt,nt,0,nt,nt,nt);J.addColorStop(0,"rgba(255,253,246,.55)"),J.addColorStop(.7,"rgba(255,251,240,.42)"),J.addColorStop(.86,"rgba(255,248,232,.5)"),J.addColorStop(1,"rgba(255,248,232,0)"),H.fillStyle=J,H.fillRect(0,0,Y,Y)}),Z=I(64,(H,Y)=>{let nt=Y/2;H.translate(nt,nt),H.strokeStyle="rgba(255,255,255,.95)",H.lineCap="round",H.shadowColor="rgba(255,255,255,.9)",H.shadowBlur=3;for(let J=0;J<6;J++){H.save(),H.rotate(J*Math.PI/3),H.lineWidth=2.4,H.beginPath(),H.moveTo(0,0),H.lineTo(0,-nt*.82),H.stroke(),H.lineWidth=1.6;for(let St of[.42,.64])H.beginPath(),H.moveTo(0,-nt*St),H.lineTo(nt*.2,-nt*(St+.16)),H.moveTo(0,-nt*St),H.lineTo(-nt*.2,-nt*(St+.16)),H.stroke();H.restore()}H.fillStyle="#fff",H.beginPath(),H.arc(0,0,nt*.12,0,6.283),H.fill()}),O=I(64,(H,Y)=>{let nt=Y/2,J=H.createRadialGradient(nt,nt,0,nt,nt,nt*.5);J.addColorStop(0,"rgba(255,250,235,.9)"),J.addColorStop(1,"rgba(255,250,235,0)"),H.fillStyle=J,H.fillRect(0,0,Y,Y),H.translate(nt,nt),H.fillStyle="rgba(255,255,255,.95)";for(let[St,pt]of[[1.6,nt*.95],[nt*.95,1.6]])H.beginPath(),H.moveTo(-St,0),H.lineTo(0,-pt),H.lineTo(St,0),H.lineTo(0,pt),H.closePath(),H.fill()}),N=[],k={x:-999,y:-999,vx:0,vy:0,t:0,on:!1},A=(H,Y)=>({L:H,x:d()*l,y:Y?d()*h:-30-d()*80,r:H===0?.8+d()*1.2:H===1?1.8+d()*3:6+d()*10,vx:0,vy:0,fall:(H===0?16:H===1?34:62)*(.75+d()*.5),sway:6+d()*20,ph:d()*6.28,phs:.5+d()*1.1,rot:d()*6.28,rs:(d()-.5)*1.4,tw:d()<(H===1?.3:H===2?.45:.08),twp:d()*6.28,tws:1.4+d()*1.6,x6:H===1&&d()<.2,a:H===0?.5+d()*.35:H===1?.75+d()*.25:.5+d()*.3});function w(){if(!l||!x)return;a.width=Math.round(l*u),a.height=Math.round(h*u),c.setTransform(u,0,0,u,0,0),c.fillStyle="#0b1424",c.fillRect(0,0,l,h);let H=t.naturalWidth,Y=t.naturalHeight,nt=Math.max(l/H,h/Y),J=getComputedStyle(t.parentElement),St=(Et,Zt)=>{let se=parseFloat(J.getPropertyValue(Et));return Number.isFinite(se)?se:Zt},pt=St("--ccs-uz",1),Ht=St("--ccs-ux",.5)*l,xt=St("--ccs-uy",.5)*h,zt=H*nt*pt,ct=Y*nt*pt,gt=Ht+((l-H*nt)/2-Ht)*pt,Ft=xt+((h-Y*nt)/2-xt)*pt;c.drawImage(t,gt,Ft,zt,ct)}function L(H,Y){let nt=l,J=h;l=H,h=Y,u=Math.min(devicePixelRatio||1,1.5);for(let xt of[n,s])xt.width=Math.round(l*u),xt.height=Math.round(h*u),xt.getContext("2d").setTransform(u,0,0,u,0,0);if(w(),N.length&&nt&&J&&Math.abs(l*h/(nt*J)-1)<.35)for(let xt of N)xt.x*=l/nt,xt.y*=h/J;else{N.length=0;let xt=Math.max(.35,l*h/(1440*900));for(let[zt,ct]of[[300,0],[210,1],[26,2]])for(let gt=0;gt<Math.round(zt*(ct===2?Math.sqrt(xt):xt));gt++)N.push(A(ct,!0))}let pt=34,Ht=pt*Math.sqrt(3);f=[];for(let xt=0,zt=-pt;zt<h+pt*2;xt++,zt+=pt*1.5)for(let ct=(xt&1?Ht/2:0)-Ht;ct<l+Ht;ct+=Ht)f.push({x:ct,y:zt,s:pt,j:d(),r:d()*1.2});S=-1,_=!1}(t.decode?t.decode():Promise.resolve()).catch(()=>{}).then(()=>{t.naturalWidth&&(x=!0,w(),S=-1)});function j(H){let Y=n.getBoundingClientRect(),nt=H.clientX-Y.left,J=H.clientY-Y.top,St=performance.now();if(k.on&&St>k.t){let pt=Math.max(8,St-k.t)/1e3;k.vx=yn(k.vx,(nt-k.x)/pt,.5),k.vy=yn(k.vy,(J-k.y)/pt,.5)}k.x=nt,k.y=J,k.t=St,k.on=!0}i.addEventListener("pointermove",j,{passive:!0}),i.addEventListener("pointerdown",j,{passive:!0});function K(H,Y,nt,J){let St=Y.tw?Math.pow(Math.max(0,Math.sin(J*Y.tws+Y.twp)),10):0;if(H.globalAlpha=Math.min(1,Y.a*nt*(1+St*.6)),Y.L===2){let pt=Y.r*2.4;H.drawImage(T,Y.x-pt/2,Y.y-pt/2,pt,pt)}else if(Y.x6){let pt=Y.r*4.2;H.save(),H.translate(Y.x,Y.y),H.rotate(Y.rot),H.drawImage(Z,-pt/2,-pt/2,pt,pt),H.restore()}else{let pt=Y.r*2.6;H.drawImage(P,Y.x-pt/2,Y.y-pt/2,pt,pt)}if(St>.05){let pt=(Y.L===2?26:16+Y.r*4)*St;H.globalAlpha=nt*St,H.drawImage(O,Y.x-pt/2,Y.y-pt/2,pt,pt)}}function $(H){let Y=performance.now(),nt=Math.min(.05,(Y-p)/1e3),J=Y/1e3;if(p=Y,H>=1||!l||!x)return _||(r.clearRect(0,0,l,h),o.clearRect(0,0,l,h),_=!0),S=H,!1;_=!1;let St=1-ie(.35,.85,H);Y-k.t>120&&(k.vx*=Math.exp(-nt*8),k.vy*=Math.exp(-nt*8));let pt=7+5*Math.sin(J*.11),Ht=Math.exp(-nt*1.6);if(St>.01)for(let xt of N){if(k.on){let zt=xt.L===2?190:xt.L===1?140:100,ct=xt.x-k.x,gt=xt.y-k.y,Ft=ct*ct+gt*gt;if(Ft<zt*zt){let Et=Math.sqrt(Ft)+.01,Zt=1-Et/zt,se=Zt*Zt*(xt.L===2?700:1100)*nt;xt.vx+=ct/Et*se*6+k.vx*Zt*nt*2.2,xt.vy+=gt/Et*se*6+k.vy*Zt*nt*2.2}}xt.vx*=Ht,xt.vy*=Ht,xt.ph+=nt*xt.phs,xt.rot+=xt.rs*nt,xt.x+=(pt*(.4+xt.L*.35)+Math.sin(xt.ph)*xt.sway*.6+xt.vx)*nt,xt.y+=(xt.fall+xt.vy)*nt,(xt.y>h+40||xt.y<-200)&&Object.assign(xt,A(xt.L,!1)),xt.x>l+40?xt.x-=l+80:xt.x<-40&&(xt.x+=l+80)}if(r.clearRect(0,0,l,h),o.clearRect(0,0,l,h),r.globalAlpha=1,r.drawImage(a,0,0,l,h),St>.01)for(let xt of N)xt.L===0&&K(r,xt,St,J);if(H>.001){r.globalAlpha=1,r.globalCompositeOperation="destination-out",r.fillStyle="#000";let xt=[];for(let zt of f){let ct=.06+.78*he(1-zt.y/h)+zt.j*.08,gt=ie(ct-.1,ct+.08,H);if(gt<=0)continue;let Ft=zt.s*1.18*gt;r.beginPath();for(let Et=0;Et<6;Et++){let Zt=zt.r+Et*Math.PI/3;r.lineTo(zt.x+Math.cos(Zt)*Ft,zt.y+Math.sin(Zt)*Ft)}r.fill(),gt>.05&&gt<.7&&!((zt.x*7+zt.y*13|0)%3)&&xt.push([zt.x,zt.y,Math.sin(gt/.7*Math.PI)])}r.globalCompositeOperation="source-over";for(let[zt,ct,gt]of xt){let Ft=18*gt;o.globalAlpha=gt*.9,o.drawImage(O,zt-Ft/2,ct-Ft/2,Ft,Ft)}}if(St>.01)for(let xt of N)xt.L>0&&K(o,xt,St,J);return r.globalAlpha=o.globalAlpha=1,S=H,!0}return{layout:L,step:$,get ready(){return x&&l>0}}}var Yu=matchMedia("(pointer: coarse)").matches,Xo=(i,t,e)=>he((i-t)/Math.max(1e-6,e-t)),Ku=()=>matchMedia("(max-width: 719px)").matches;async function Op(i){let t=g=>g?g.textContent.trim():"",e=i.querySelector('.ccs-mapa-data [data-popisek="cil"]'),n=e&&e.closest(".ccs-mapa-data"),s=i.querySelector(".ccs-prehled"),r=i.querySelector(".ccs-uvod"),o=r&&r.querySelector(".ccs-uvod-foto img"),a=r?[...r.querySelectorAll(".ccs-uvod-box, .ccs-vyrazime")]:[],c=i.querySelector(".ccs-menu"),l=i.querySelector(".ccs")||i;if(!n||!s)throw new Error("mapa: v content.html chyb\xED data mapy");let h=zu(n),u=h.ov,f=t(e),x=t(n.querySelector('[data-popisek="ubytovani"]')),_=getComputedStyle(i).getPropertyValue("--acc").trim()||"#ffcf8a",S=[...i.querySelectorAll("section.ccs-region[data-region]")],p=[];for(let g of S){let y=g.querySelector(":scope > .ccs-mapa-data"),C=g.querySelector(".ccs-karta-region");if(!y||!C)continue;let q=zu(y),ht=g.dataset.region,ot=[...g.querySelectorAll("section.ccs-cesta[data-cesta]")].filter(bt=>q.cesty[bt.dataset.cesta]).map(bt=>{let ge=[...bt.querySelectorAll("li.ccs-karta-misto[data-misto]")].filter(Te=>q.cesty[bt.dataset.cesta].stops[Te.dataset.misto]);return{id:bt.dataset.cesta,typ:bt.dataset.typ,sec:bt,karta:bt.querySelector(".ccs-karta-cesta"),mista:ge,zastavky:ge.map(Te=>({id:Te.dataset.misto,cislo:t(Te.querySelector(".ccs-no")),nazev:t(Te.querySelector(".ccs-h")),co:t(Te.querySelector(".ccs-co"))}))}}).filter(bt=>bt.karta&&bt.mista.length);ot.length&&p.push({id:ht,idx:p.length,sec:g,regEl:y,RS:q,CESTY:ot,karta:C,kamdal:g.querySelector(".ccs-kamdal"),KARTY:[C,...ot.flatMap(bt=>[bt.karta,...bt.mista])],n:Math.max(1,h.regiony.findIndex(bt=>bt.id===ht)+1),chyba:0})}if(!p.length)throw new Error("mapa: v content.html nejsou regiony s daty mapy");let d=null,I=null,P=Promise.all([Bu(h.vysky,u.w,u.h),ku(h.maska)]).then(([g,y])=>{d=g,I=y}),T=(g,y)=>[u.bounds[0]+g*u.res_m,u.bounds[3]-y*u.res_m];function Z(g,y){let C=(g-u.bounds[0])/u.res_m,q=(u.bounds[3]-y)/u.res_m,ht=Math.floor(C),ot=Math.floor(q),bt=C-ht,ge=q-ot,Te=(mn,Ue)=>d[he(Ue,0,u.h-1)*u.w+he(mn,0,u.w-1)];return Te(ht,ot)*(1-bt)*(1-ge)+Te(ht+1,ot)*bt*(1-ge)+Te(ht,ot+1)*(1-bt)*ge+Te(ht+1,ot+1)*bt*ge}let O=92;function N(g,y){for(let C=0;C<y.h;C++)for(let q=0;q<y.w;q++){let ht=Math.min(q,y.w-1-q,C,y.h-1-C);if(ht>=O)continue;let ot=ie(3,O,ht),bt=C*y.w+q;g[bt]=Z(y.bounds[0]+q*y.res_m,y.bounds[3]-C*y.res_m)*(1-ot)+g[bt]*ot}}let k=new Map;function A(g){let y=k.get(g.id);if(!y){let C=g.RS.tile;y=Promise.all([Bu(g.RS.vysky,C.w,C.h),ku(g.RS.maska),P]).then(([q,ht])=>(N(q,C),{HT:q,mT:ht})),k.set(g.id,y),y.catch(()=>{k.get(g.id)===y&&k.delete(g.id)})}return y}function w(g){for(let y of p){let C=k.get(y.id);C&&Math.abs(y.idx-g)>1&&(k.delete(y.id),C.then(q=>q.mT.close(),()=>{}))}}let L=g=>typeof requestIdleCallback=="function"?requestIdleCallback(g,{timeout:3e3}):setTimeout(g,300),j=g=>L(()=>{if(!$p()){setTimeout(()=>j(g),400);return}for(let y of[g+1,g-1])p[y]&&!k.has(p[y].id)&&A(p[y]).catch(()=>{})}),K=parseFloat(getComputedStyle(i).getPropertyValue("--cc-header-h"))||0,$=Ku(),H=0,Y=()=>$?K+H+.25*(innerHeight-K-H):K+.55*(innerHeight-K),nt=g=>{let y=0;for(let C=1;C<p.length&&p[C].sec.getBoundingClientRect().top<=g;C++)y=C;return y},J=(g,y)=>{let C=0;for(let q of g.KARTY)if(q.getBoundingClientRect().top<=y)C++;else break;return C},St=(g,y)=>!!g.kamdal&&g.kamdal.getBoundingClientRect().top<=y,pt=nt(Y()),Ht=await A(p[pt]),xt=Fe("div",{class:"ccs-svet"}),zt=Fe("div",{class:"ccs-mapa"}),ct=Fe("div",{class:"ccs-mapa-nebe"}),gt=Fe("div",{class:"ccs-mapa-zare"}),Ft=Fe("canvas",{class:"ccs-mapa-platno"}),Et=Fe("canvas",{class:"ccs-mapa-snimek",width:1,height:1}),Zt=Fe("div",{class:"ccs-mapa-znacky"}),se=Fe("div",{class:"ccs-mapa-vrstva","aria-hidden":"true"},ct,gt,Ft,Et,Zt);zt.append(se);let ue=o&&!$?qu(i,o,se):null,an=n.querySelector(".ccs-mapa-zdroje");an&&zt.append(an);let Ie=n.querySelector(".ccs-swipe"),qt=1440,U=900,Ze=28,be=null,ne=32,re=g=>Math.round(he(g*.45,560,680)),rn=1760,oe=g=>Math.round(Math.max(32,(g-rn)/2)),R=!0;Ft.addEventListener("webglcontextlost",g=>g.preventDefault()),Ft.addEventListener("webglcontextrestored",()=>{v.shadowMap.needsUpdate=!0,R=!0});let v=new dc({canvas:Ft,antialias:!0,alpha:!0,powerPreference:"high-performance"});v.setClearColor(0,0),v.outputColorSpace=Vn,v.toneMapping=Su,v.toneMappingExposure=1,v.shadowMap.enabled=!0,v.shadowMap.type=Ic,v.shadowMap.autoUpdate=!1;let tt="";try{let g=v.getContext(),y=g.getExtension("WEBGL_debug_renderer_info");y&&(tt=String(g.getParameter(y.UNMASKED_RENDERER_WEBGL)))}catch{}let dt=Yu||/Intel|Iris|UHD|Mali|Adreno|PowerVR|Apple|SwiftShader|llvmpipe/i.test(tt),yt=!1,ut=16,Qt=()=>Math.min(ut,yt?1e3:50),Ot=yt?.35:Math.min(devicePixelRatio,dt?1.25:1.5);v.setPixelRatio(Ot);let Vt=Yu?3:2,Pe=Vu(d,u.w,u.h,u.res_m,1.7),At=new le(_),Gt=new Sc(.045,12,8),ce=new Os(.085,.07,.06),fe=new Os(.088,.022,.064),Wt=new Mc(.004,.004,.055,6),Ae={};for(let g in Wu)Ae[g]=Pp(Wu[g],_);let _e=Up(_),He=new Set([Pe.col,Pe.nrm,...Object.values(Ae),Gt,ce,fe,Wt]),V=g=>"ccs-m-"+g,mt=new G,X={on:!1,t0:0,dur:1.1,v0:null,v1:null,k:0,k0:0,zpet:0,snap:0,busy:!1,inside:!1,ceka:!1,el:0},at=null,It=null,Bt=!1,ee=0,Xe=0,ln=!1,Me=!0,qe=-1,tn=!1,Bs=!1,ks=!1;function bi(g,y){let{RS:C,regEl:q,CESTY:ht}=g,ot=C.tile,bt=y.HT,ge=y.mT,Te=m=>t(q.querySelector(`[data-mesto="${m}"]`)),mn=[],Ue=(...m)=>{for(let M of m)Zt.append(M),mn.push(M)},en=(ot.bounds[0]+ot.bounds[2])/2,wi=(ot.bounds[1]+ot.bounds[3])/2,cn=(m,M)=>[ot.bounds[0]+m*ot.res_m,ot.bounds[3]-M*ot.res_m],fn=(m,M)=>[(m-en)/1e3,(wi-M)/1e3],ai=(m,M)=>bt[he(Math.round(M),0,ot.h-1)*ot.w+he(Math.round(m),0,ot.w-1)],pn=(m,M,E=0)=>{let[D,F]=cn(m,M),[et,lt]=fn(D,F);return new G(et,ai(m,M)/1e3*Qn+E,lt)},qn=(m,M,E=0)=>{let[D,F]=T(m,M),[et,lt]=fn(D,F);return new G(et,Z(D,F)/1e3*Qn+E,lt)},nn=new pc;nn.fog=new fc("#26395e",10,30);let jp=Vu(bt,ot.w,ot.h,ot.res_m,1,!0),Ti=Hu(jp,ge,0),ms=Hu(Pe,I,1),tl=[Ti,ms];{let m=p[0].RS.tile.bounds;for(let M of tl)M.userData.u.uOrg.value.set((en-(m[0]+m[2])/2)/1e3,((m[1]+m[3])/2-wi)/1e3)}Ti.polygonOffset=!0,Ti.polygonOffsetFactor=-2,Ti.polygonOffsetUnits=-2;let el=new gn(Vc(ot.w,ot.h,Vt,bt,ot.res_m,(m,M)=>fn(...cn(m,M))),Ti);el.receiveShadow=!0,nn.add(el);let na=new gn(Vc(ot.w,ot.h,4,bt,ot.res_m,(m,M)=>fn(...cn(m,M))),new Ns({side:Gn,colorWrite:!1,depthWrite:!1}));na.material.shadowSide=Ii,na.position.y=-.02,na.castShadow=!0,nn.add(na);let nl=new gn(Vc(u.w,u.h,dt?4:3,d,u.res_m,(m,M)=>fn(...T(m,M))),ms);nl.renderOrder=-1,nn.add(nl);let dd=(()=>{let[m,M]=fn(ot.bounds[0],ot.bounds[3]),[E,D]=fn(ot.bounds[2],ot.bounds[1]),F=1.2;return new ze(m+F,M+F,E-F,D-F)})(),Qp=new ze(1e9,1e9,-1e9,-1e9);ms.userData.u.uHole.value.copy(dd);let ia=new Ac,ei=new Rc;nn.add(ia,ei,ei.target),ei.castShadow=!0;{let m=yt?512:dt?2048:4096;ei.shadow.mapSize.set(m,m)}ei.shadow.bias=-4e-4,ei.shadow.radius=2;let Je=new Jn(32,1,.05,5e3);v.shadowMap.needsUpdate=!0;let fd=(m,M)=>{let E=Vt,D=Math.floor(he(m,0,ot.w-1.001)/E),F=Math.floor(he(M,0,ot.h-1.001)/E),et=xe=>Math.min(xe*E,ot.w-1),lt=xe=>Math.min(xe*E,ot.h-1),_t=(xe,Ve)=>bt[lt(Ve)*ot.w+et(xe)],ft=he((m-et(D))/Math.max(1e-6,et(D+1)-et(D))),Tt=he((M-lt(F))/Math.max(1e-6,lt(F+1)-lt(F))),Kt=_t(D,F),Ut=_t(D+1,F),Lt=_t(D,F+1),jt=_t(D+1,F+1);return ft+Tt<=1?Kt+ft*(Ut-Kt)+Tt*(Lt-Kt):jt+(1-ft)*(Lt-jt)+(1-Tt)*(Ut-jt)},sa=(m,M)=>{let E=m.map(([lt,_t])=>fd(lt,_t)),D=E.length,F=3,et=E.map((lt,_t)=>{let ft=-1e9;for(let Tt=Math.max(0,_t-F);Tt<=Math.min(D-1,_t+F);Tt++)ft=Math.max(ft,E[Tt]);return ft});return m.map(([lt,_t],ft)=>{let Tt=0,Kt=0;for(let Lt=Math.max(0,ft-F);Lt<=Math.min(D-1,ft+F);Lt++)Tt+=et[Lt],Kt++;let Ut=pn(lt,_t);return Ut.y=Math.max(Tt/Kt,E[ft])/1e3*Qn+M,Ut})},il=[],mi=(m,M)=>{let E=new ur;E.setPositions(M);let D=new us({worldUnits:!1,transparent:!0,depthWrite:!1,...m}),F=new Ho(E,D);return F.computeLineDistances(),F.frustumCulled=!1,nn.add(F),il.push(D),F},tm=(m,M)=>m>ot.bounds[0]&&m<ot.bounds[2]&&M>ot.bounds[1]&&M<ot.bounds[3];function em(m,M){if(tm(m,M)){let E=(m-ot.bounds[0])/ot.res_m,D=(ot.bounds[3]-M)/ot.res_m,F=0;for(let[et,lt]of[[0,0],[2,0],[-2,0],[0,2],[0,-2]])F=Math.max(F,ai(E+et,D+lt));return Math.max(F,Z(m,M))}return Z(m,M)}let pd=(C.silnice||[]).map((m,M)=>{let E=[];for(let _t=0;_t<m.ov.length-1;_t++){let[ft,Tt]=m.ov[_t],[Kt,Ut]=m.ov[_t+1],Lt=Math.max(1,Math.ceil(Math.hypot(Kt-ft,Ut-Tt)*1.5));for(let jt=0;jt<Lt;jt++)E.push([ft+(Kt-ft)*jt/Lt,Tt+(Ut-Tt)*jt/Lt])}E.push(m.ov.at(-1));let D=E.map(([_t,ft])=>{let[Tt,Kt]=T(_t,ft),[Ut,Lt]=fn(Tt,Kt);return new G(Ut,em(Tt,Kt)/1e3*Qn+.09,Lt)}),F=D.flatMap(_t=>[_t.x,_t.y,_t.z]),et=mi({color:"#0b1424",linewidth:4.2,opacity:0},F);et.renderOrder=1;let lt=mi({color:"#f1f4f9",linewidth:1.9,opacity:0},F);return lt.renderOrder=2,{src:m,stitek:m.stitek?t(q.querySelector(`[data-silnice="${M}"]`)):"",W:D,cs:et,ln:lt}}),nm=m=>{let M=new ur;M.setPositions(m);let E=et=>{let lt=new us({worldUnits:!1,transparent:!0,depthWrite:!1,depthTest:!1,linewidth:Wo.lw,color:Wo.col});lt.onBeforeCompile=ft=>{ft.uniforms.uShift={value:et},ft.vertexShader=ft.vertexShader.replace("uniform float linewidth;",`uniform float linewidth;
uniform float uShift;`).replace("// sign flip",`vec2 shiftV = offset * uShift;
// sign flip`).replace("offset /= resolution.y;",`offset /= resolution.y;
offset += shiftV / resolution.y;`)},lt.customProgramCacheKey=()=>"railshift";let _t=new Ho(M,lt);return _t.computeLineDistances(),_t.frustumCulled=!1,_t.renderOrder=6,nn.add(_t),il.push(lt),_t},D=E(-Wo.off),F=E(Wo.off);return{get visible(){return D.visible},set visible(et){D.visible=F.visible=et},geometry:M,mats:[D.material,F.material]}},sl=[];function im(m,M){let E=M.at(-1),D=Math.max(2,Math.floor(E/Gc.sp)+1),F={path:m,cum:M,len:E},et=[];for(let Tt=0;Tt<D;Tt++){let Kt=Hc(F,Math.min(1,Tt*Gc.sp/E));et.push(Kt.x,Kt.y,Kt.z)}let lt=new Dn;lt.setAttribute("position",new vn(et,3));let _t=new oi({uniforms:{uSize:{value:Gc.size},uDpr:{value:1},uColor:{value:new le("#6ccbff")},uOp:{value:1}},vertexShader:Ip,fragmentShader:Lp,transparent:!0,depthTest:!1,depthWrite:!1}),ft=new vc(lt,_t);return ft.frustumCulled=!1,ft.renderOrder=6.5,ft.visible=!1,nn.add(ft),sl.push(_t),{mat:_t,reveal(Tt){lt.setDrawRange(0,Math.round(D*Tt)),ft.visible=Tt>0}}}let sm=[195,39,17.5];function rm(m){let M=m.length,E=1/ot.res_m,D=70*E,F=40,et=50,lt=150*E,_t=8,ft=new Map,Tt=new Uint8Array(M),Kt=(Ut,Lt)=>Math.floor(Ut/D)+","+Math.floor(Lt/D);for(let Ut=0;Ut<M;Ut++){if(Ut>=F){let Ye=Kt(...m[Ut-F]);ft.has(Ye)||ft.set(Ye,[]),ft.get(Ye).push(Ut-F)}let[Lt,jt]=m[Ut],xe=Math.floor(Lt/D),Ve=Math.floor(jt/D);t:for(let Ye=-1;Ye<=1;Ye++)for(let Bn=-1;Bn<=1;Bn++)for(let Ee of ft.get(xe+Ye+","+(Ve+Bn))||[])if(Math.hypot(m[Ee][0]-Lt,m[Ee][1]-jt)<D){Tt[Ut]=1;break t}}for(let Ut=0;Ut<M;){if(!Tt[Ut]){Ut++;continue}let Lt=Ut;for(;Lt<M&&Tt[Lt];)Lt++;Lt-Ut<et&&Tt.fill(0,Ut,Lt),Ut=Lt}return Tt.includes(1)?m.map(([Ut,Lt],jt)=>{let xe=0;for(let Ce=jt-_t;Ce<=jt+_t;Ce++)xe+=Ce>=0&&Ce<M?Tt[Ce]:0;if(xe/=2*_t+1,!xe)return[Ut,Lt];let Ve=m[Math.max(0,jt-3)],Ye=m[Math.min(M-1,jt+3)],Bn=Ye[0]-Ve[0],Ee=Ye[1]-Ve[1],Ai=Math.hypot(Bn,Ee)||1;return[Ut-Ee/Ai*lt*xe,Lt+Bn/Ai*lt*xe]}):m}function om(m){let M={...C,...C.cesty[m.id]},E=M.cara!==!1,D=E?rm(co(M.trasa,1.6,20/ot.res_m)):co(M.trasa,1.6,20/ot.res_m),F=sa(D,.028),et={};for(let[Q,vt]of Object.entries(M.odbocky||{})){let B=0;for(let wt=0;wt<vt.length*.5;wt++)fr(vt[wt],M.trasa)[1]<2&&(B=wt);let Mt=co([fr(vt[B],M.trasa)[0],...vt.slice(B+1)],.8,20/ot.res_m);Mt[0]=fr(Mt[0],D)[0],et[Q]=Mt}let lt=F.flatMap(Q=>[Q.x,Q.y,Q.z]),_t=mi({color:_,linewidth:2.6,dashed:!0,dashSize:.22,gapSize:.16,opacity:.8},lt);_t.renderOrder=3;let ft=mi({color:"#1d140c",linewidth:9,opacity:.55},lt);ft.renderOrder=4;let Tt=mi({color:_,linewidth:4.6},lt);Tt.renderOrder=5;let Kt=(Q,vt,B=0)=>{let Mt=B,wt=1e9;for(let kt=B;kt<D.length;kt++){let te=Math.hypot(D[kt][0]-Q,D[kt][1]-vt);te<wt&&(wt=te,Mt=kt)}return Mt},Ut=m.zastavky.map(Q=>Q.id),Lt=M.pristup||{},jt=Ut.map(Q=>!E&&Lt[Q]&&Lt[Q].typ==="lanovka"?pn(...Lt[Q].px.at(-1).slice(0,2),.03):pn(...M.stops[Q],.03)),xe=0,Ve=Ut.map(Q=>{let vt=et[Q]?et[Q][0]:Lt[Q]?Lt[Q].px[0]:M.stops[Q];return xe=Kt(vt[0],vt[1],xe),xe});Ve[Ve.length-1]=D.length-1;let Ye=M.pohledy||{},Bn=Ut.map((Q,vt)=>{if(!Lt[Q])return jt[vt].clone();let[B,Mt]=Lt[Q].px[0],[wt,kt]=Lt[Q].px.at(-1);return pn(B,Mt).lerp(pn(wt,kt),.5)}),Ee=(M.nocleh||[]).map((Q,vt)=>({...Q,nazev:t(q.querySelector(`[data-nocleh="${m.id}"][data-i="${vt}"]`))})),Ai=Ee.map(Q=>pn(...Q.px,.03)),Ce=Object.keys(et).map(Q=>{let vt=Ut.indexOf(Q);if(vt<0)return null;let B=et[Q],Mt=sa(B,.028),wt=Mt.flatMap(De=>[De.x,De.y,De.z]),kt=mi({color:_,linewidth:2.6,dashed:!0,dashSize:.22,gapSize:.16,opacity:.8},wt);kt.renderOrder=3;let te=mi({color:"#1d140c",linewidth:9,opacity:.55},wt);te.renderOrder=4;let de=mi({color:_,linewidth:4.6},wt);return de.renderOrder=5,{si:vt,T:vt+3,W:Mt,P:B,gh:kt,cs:te,rt:de}}).filter(Boolean);if(M.paprsky){let Q=[];Ut.forEach((vt,B)=>{let Mt=M.paprsky[vt];if(!Mt||Mt.length<2)return;let wt=co(Mt,2,20/ot.res_m),kt=0;for(let ae=0;ae<wt.length;ae++)Q.some(un=>fr(wt[ae],un)[1]<1.2)&&(kt=ae);kt=Math.min(kt,wt.length-2),Q.push(wt);let te=sa(wt,.028),de=te.flatMap(ae=>[ae.x,ae.y,ae.z]),De=mi({color:_,linewidth:2.6,dashed:!0,dashSize:.22,gapSize:.16,opacity:.8},te.slice(kt).flatMap(ae=>[ae.x,ae.y,ae.z]));De.renderOrder=3;let hn=mi({color:"#1d140c",linewidth:9,opacity:.55},de);hn.renderOrder=4;let We=mi({color:_,linewidth:4.6},de);We.renderOrder=5,Ce.push({si:B,T:B+3,W:te,P:wt,gh:De,cs:hn,rt:We,ray:!0})})}let Ge=(E?[D]:[]).concat(Ce.map(Q=>Q.P)),ii=(Q,vt)=>{let B=null,Mt=vt;for(let wt of Ge){let[kt,te]=fr(Q,wt);te<Mt&&(Mt=te,B=kt)}return B},li=Ut.map((Q,vt)=>{let B=null;if(!E)return jt[vt];if(Lt[Q]){let wt=Lt[Q].px[0];B=ii(wt,4)||[wt[0],wt[1]]}else et[Q]||(B=ii(M.stops[Q],1e9));if(!B)return jt[vt];let Mt=pn(B[0],B[1],.03);return Mt.distanceTo(jt[vt])>.12?Mt:jt[vt]}),zi=Ut.map((Q,vt)=>{let B=Lt[Q]&&Lt[Q].typ==="lanovka"?pn(...Lt[Q].px.at(-1).slice(0,2),.03):jt[vt];return li[vt].distanceTo(B)>.3?B:null}),$i=[],si=[];{let Q=new Ns({color:At,toneMapped:!1,fog:!1,depthTest:!1,transparent:!0}),vt=new Ns({color:"#13213a",toneMapped:!1,fog:!1,depthTest:!1,transparent:!0});Ut.forEach((B,Mt)=>{if(!Lt[B]||Lt[B].typ!=="lanovka")return;let wt=Lt[B].px.map(([ae,un,En])=>{let _n=pn(ae,un);return _n.y=En/1e3*Qn+.02,_n});{let ae=null,un=4;for(let En of[D,...Ce.map(_n=>_n.P)]){let[_n,Ms]=fr(Lt[B].px[0],En);Ms<un&&(un=Ms,ae=_n)}ae&&(wt[0]=pn(ae[0],ae[1]),wt[0].y=fd(ae[0],ae[1])/1e3*Qn+.028)}let kt=[];for(let ae=0;ae<wt.length-1;ae++){let un=wt[ae],En=wt[ae+1],_n=Math.ceil(un.distanceTo(En)/.07);for(let Ms=0;Ms<_n;Ms++)kt.push(un.clone().lerp(En,Ms/_n))}kt.push(wt.at(-1));let te=new Ke,de=mi({color:_,linewidth:3,dashed:!0,dashSize:.045,gapSize:.04,depthTest:!1},kt.flatMap(ae=>[ae.x,ae.y,ae.z]));de.renderOrder=4.5,de.geometry.instanceCount=0;let De=new _c(Gt,Q,wt.length);wt.forEach((ae,un)=>De.setMatrixAt(un,te.makeTranslation(ae.x,ae.y,ae.z))),De.visible=!1,De.renderOrder=6,nn.add(De);let hn=Gu(kt),We=[0,1].map(()=>{let ae=new Cs,un=new gn(ce,Q),En=new gn(fe,vt),_n=new gn(Wt,Q);return un.position.y=En.position.y=-.075,En.position.y+=.008,_n.position.y=-.0275,[un,En,_n].forEach((Ms,Zm)=>{Ms.renderOrder=7+Zm}),ae.add(un,En,_n),ae.visible=!1,nn.add(ae),ae});$i.push({si:Mt,T:Mt+3,path:kt,cum:hn,len:hn.at(-1),line:de,sts:De,cabins:We})})}for(let[Q,vt]of Object.entries(M.aktivity||{})){let B=Ut.indexOf(Q);if(B<0)continue;let Mt=sa(co(vt.px,3,15/ot.res_m),.022),wt=Gu(Mt),kt=nm(Mt.flatMap(We=>[We.x,We.y,We.z]));kt.geometry.instanceCount=0;let te=im(Mt,wt),de=vt.typ==="skialp"?3:2,De={skialp:20,pesky:26,bezky:15}[vt.typ]||9,hn=Array.from({length:de},()=>{let We=new gc(new ko({map:Ae[vt.typ],depthTest:!1,sizeAttenuation:!1,transparent:!0,toneMapped:!1,fog:!1}));return We.visible=!1,We.renderOrder=9,nn.add(We),We});si.push({si:B,T:B+3,typ:vt.typ,path:Mt,cum:wt,len:wt.at(-1),line:kt,dots:te,sprites:hn,period:De})}let rt=[...new Set([Tt,ft,_t,...Ce.flatMap(Q=>[Q.rt,Q.cs,Q.gh]),...$i.flatMap(Q=>[Q.line,Q.sts,...Q.cabins.flatMap(vt=>vt.children)]),...si.flatMap(Q=>Q.sprites)].map(Q=>Q.material).concat(si.flatMap(Q=>[...Q.line.mats,Q.dots.mat])))],Ct=Ut.map((Q,vt)=>{let B=vt===0?.3:0,Mt=$i.some(hn=>hn.si===vt)||si.some(hn=>hn.si===vt),wt=Ce.some(hn=>hn.si===vt&&!hn.ray),kt=Ce.some(hn=>hn.si===vt),te=Mt?.72:.97,de=E?wt?B+(te-B)*.55:te:Math.max(B,.38),De=Mt?E||kt?.72:de:.97;return{f0:B,E:De,r0:de,j:E&&wt?de:De}});return{id:m.id,ce:m,SC:M,CARA:E,RP:D,RW:F,route:Tt,casing:ft,ghost:_t,STOPS:Ut,PR:Lt,stopWorld:jt,mkWorld:li,goalWorld:zi,stopIdx:Ve,VIEW:Ye,stopTarget:Bn,NOCLEH:Ee,bedWorld:Ai,SPUR:Ce,CAB:$i,AKT:si,RMATS:rt,OKNA:Ct,N:2+Ut.length}}function rl(m){for(let M of[m.route,m.casing,m.ghost,...m.SPUR.flatMap(E=>[E.rt,E.cs,E.gh]),...m.CAB.flatMap(E=>[E.line,E.sts,...E.cabins]),...m.AKT.flatMap(E=>[E.line,...E.sprites])])M.visible=!1;m.AKT.forEach(M=>M.dots.reveal(0))}let Ys=ht.map(om),Yi,ol,gs,ra,am,al,oa,aa,cl,cm,lm,md,gd,ll,hm,xd,_d,hl,ul,vd,_o,yd,Md;function dl(m){Yi=m,{SC:ol,N:gs,CARA:ra,RP:am,RW:al,route:oa,casing:aa,ghost:cl,STOPS:cm,stopWorld:lm,mkWorld:md,goalWorld:gd,stopIdx:ll,NOCLEH:hm,bedWorld:xd,SPUR:_d,CAB:hl,AKT:ul,RMATS:vd,OKNA:_o,MK:yd,BEDS:Md}=m,m.KV&&(xn=m.KV,ki=m.SEG)}let um=m=>({road:[m.route,3.4],cas:[m.cas,6,m.casA],ahead:[m.route,2.4,.8,.22,.16],cab:["#ffffff",3,1,.05,.035],cabM:"#ffffff",akt:"#6ccbff"}),fl=.8,pl=.55,ca=(m,[M,E,D,F,et])=>{m.color.set(M),m.linewidth=E,D!==void 0&&(m.opacity=D);let lt=F!==void 0;m.dashed!==lt&&(m.dashed=lt,m.needsUpdate=!0),lt&&(m.dashSize=F,m.gapSize=et)};function dm(m){let M=um(m);for(let E of Ys){for(let[D,F,et]of[[E.route,E.casing,E.ghost],...E.SPUR.map(lt=>[lt.rt,lt.cs,lt.gh])])ca(D.material,M.road),ca(F.material,M.cas),ca(et.material,M.ahead);E.CAB.forEach(D=>{ca(D.line.material,M.cab),D.sts.material.color.set(M.cabM),D.cabins.forEach(F=>F.children.forEach((et,lt)=>{lt!==1&&et.material.color.set(M.cabM)}))}),E.AKT.forEach(D=>D.dots.mat.uniforms.uColor.value.set(M.akt))}fl=M.ahead[2],pl=M.cas[2],R=!0}function fm(m,M=vd){for(let E of M){let D=E.uniforms&&E.uniforms.uOp,F=D?D.value:E.opacity,et=E.userData,lt=et.fw!==void 0&&F===et.fw?et.fb:F,_t=lt*m;et.fb=lt,et.fw=_t,D?D.value=_t:E.opacity=_t}}let ci={ro:null,t0:0,base:null},Sd=m=>m.uniforms&&m.uniforms.uOp?m.uniforms.uOp.value:m.opacity,bd=(m,M)=>{m.uniforms&&m.uniforms.uOp?m.uniforms.uOp.value=M:m.opacity=M};function pm(m,M){ci.ro&&ml(!0),ci.ro=m,ci.t0=M,ci.base=m.RMATS.map(E=>{let D=E.userData;return D.fw!==void 0&&Sd(E)===D.fw?D.fb:Sd(E)})}function ml(m){let M=ci.ro;M&&(M.RMATS.forEach((E,D)=>{bd(E,ci.base[D]),E.userData.fw=void 0}),m&&rl(M),ci.ro=null)}function mm(m){if(!ci.ro)return!1;let M=he((m-ci.t0)/380);return ci.ro.RMATS.forEach((E,D)=>bd(E,ci.base[D]*(1-M))),M>=1&&ml(!0),!0}let Ed=m=>Xu(_e.d3,_e["d"+g.n],ie(.15,.85,m)),yr=null,wd=!1,Td=-1,vo=null,gl=0,la=!1;function gm(m){ia.color.copy(m.sky),ia.groundColor.copy(m.gnd),ia.intensity=m.hi,ei.color.copy(m.sc),ei.intensity=m.si,nn.fog.color.copy(m.fog);for(let M of tl){let E=M.userData.u;E.uSnow.value.copy(m.pal[0]),E.uForest.value.copy(m.pal[1]),E.uRock.value.copy(m.pal[2]),E.uValley.value.copy(m.pal[3]),E.uOutside.value.copy(m.out),E.uDimK.value=m.dk,E.uFk.value=m.fk,E.uLine.value.copy(m.line)}for(let M of Ys)M.route.material.color.copy(m.route),M.ghost.material.color.copy(m.route),M.casing.material.color.copy(m.cas),M.casing.material.opacity=m.casA,M.SPUR.forEach(E=>{E.rt.material.color.copy(m.route),E.gh.material.color.copy(m.route),E.cs.material.color.copy(m.cas),E.cs.material.opacity=m.casA}),M.CAB.forEach(E=>E.line.material.color.copy(m.route));dm(m),ct.style.background=`linear-gradient(#${m.bg[0].getHexString()},#${m.bg[1].getHexString()} 48%,#${m.bg[2].getHexString()})`}Ys.forEach(m=>{let M=m.ce.zastavky;m.MK=m.STOPS.map((E,D)=>{let F=Fe("div",{class:V("mk")+" next","data-ccs-misto":E},M[D].cislo),et=Fe("div",{class:V("ml")},Fe("b",{},M[D].nazev),M[D].co?Fe("i",{},M[D].co):null),lt=m.goalWorld[D]?Fe("div",{class:V("mg"),title:f,html:Go("pin",15,_,2.2)}):null;lt&&(lt.style.opacity=0,Ue(lt));let _t=Fe("div",{class:V("mll")});return F.style.opacity=et.style.opacity=_t.style.opacity=0,Ue(_t,F,et),{a:F,b:et,g:lt,l:_t}}),m.BEDS=m.NOCLEH.map(E=>{let D=Fe("div",{class:V("bed")+(m.SC.hvezda?" base":""),html:`<span>${Go("bed",m.SC.hvezda?20:15,_,2)}</span>`},Fe("em",{},Fe("i",{},x),E.nazev?Fe("b",{},E.nazev):null)),F=Fe("div",{class:V("bdp")});return D.style.opacity=F.style.opacity=0,Ue(F,D),{el:D,pin:F}}),rl(m)});let Ad=C.mesta.map((m,M)=>{let E=Fe("div",{class:V("ct")+(m.smer?" big":""),html:"<i></i>"},Te(M));return E.style.opacity=0,Ue(E),{m,el:E,vo:qn(...m.ov,.2),vt:m.tile?pn(...m.tile,.02):null}}),xl=C.mesta.map((m,M)=>[m,M]).filter(([m])=>m.smer).map(([m,M])=>{let E=Fe("div",{class:V("dir"),html:Go("arr",15,_,2.4)},Te(M));return E.style.opacity=0,Ue(E),{el:E,svg:E.querySelector("svg"),v:qn(...m.ov,0),w:0,h:0}}),Mr=pd.find(m=>m.stitek),gi=Mr?{el:Fe("div",{class:V("shd")},Mr.stitek),v:Mr.W.reduce((m,M)=>{let E=wi-M.z*1e3;return Math.abs(E-Mr.src.stitek_y)<Math.abs(m[1]-Mr.src.stitek_y)?[M,E]:m},[Mr.W[0],0])[0]}:null;gi&&(gi.el.style.opacity=0,Ue(gi.el));let xs=h.regiony.map(m=>{let M=i.querySelector(`.ccs-reg[data-region="${m.id}"] .ccs-reg-nm`),E=Fe("div",{class:V("rp"),"data-ccs-region":m.id},Fe("span",{class:"ccs-n"},t(M&&M.querySelector(".ccs-n"))),Fe("span",{class:"ccs-rp-nm"},Cp(M))),D=Fe("div",{class:V("ct")+" big",html:"<i></i>"}),F=Fe("div",{class:V("mll")});return E.style.opacity=D.style.opacity=F.style.opacity=0,Ue(D,F,E),{id:m.id,el:E,dot:D,l:F,v:qn(...m.px,.6),rad:m.r||50}}),ha=()=>Je.aspect<.8?44:32;function _s(m){let M=m.h*Ni,E=m.p*Ni,D=new G(Math.sin(M)*Math.cos(E),-Math.sin(E),-Math.cos(M)*Math.cos(E));Je.fov=2*Math.atan(2*Math.tan(ha()*Ni/2))/Ni,Je.position.copy(m.t).addScaledVector(D,-m.d),Je.lookAt(m.t),Je.updateMatrixWorld(),Je.near=Math.max(.02,m.d*.004),Je.far=m.d*7+50,Je.setViewOffset(qt*2,U*2,qt-m.ax*qt,U-m.ay*U,qt,U),Je.updateProjectionMatrix()}let Rd=()=>re(qt),Cd=Rd,ua=(m=Rd())=>$?[ne,Ze,qt-ne,U-ne]:[ne+m+36,Ze,qt-ne+4,U-28];function Bi(m,M,E,D,F){let et=new G;F?et.copy(F):(m.forEach(Kt=>et.add(Kt)),et.multiplyScalar(1/m.length));let lt=(D[0]+D[2])/2/qt,_t=(D[1]+D[3])/2/U,ft=.3,Tt=3e3;for(let Kt=0;Kt<26;Kt++){let Ut=Math.sqrt(ft*Tt);_s({t:et,h:M,p:E,d:Ut,ax:lt,ay:_t});let Lt=!0;for(let jt of m){mt.copy(jt).project(Je);let xe=(mt.x+1)/2*qt,Ve=(1-mt.y)/2*U;if(mt.z>1||xe<D[0]||xe>D[2]||Ve<D[1]||Ve>D[3]){Lt=!1;break}}Lt?Tt=Ut:ft=Ut}return{t:et,h:M,p:E,d:Tt,ax:lt,ay:_t}}let xm=C.hranice.map(([m,M])=>pn(m,M)),_m=C.mesta.filter((m,M)=>(C.ramec||[]).includes(M)).map(m=>qn(...m.ov)),Sr=h.regiony.map(m=>qn(...m.px)).concat(C.mesta.filter(m=>m.kde==="ov").map(m=>qn(...m.ov))),br=(m,M)=>m.CAB.filter(E=>E.si===M).flatMap(E=>[E.path[0],E.path.at(-1)]).concat(m.AKT.filter(E=>E.si===M).flatMap(E=>[E.path[0],E.path.at(-1)])),Er=(m,M)=>m.SPUR.filter(E=>E.si===M).flatMap(E=>E.W.filter((D,F)=>F%6===0)),vm=m=>m.RW.filter((M,E)=>E%8===0).concat(m.bedWorld,m.stopWorld,m.STOPS.flatMap((M,E)=>br(m,E).concat(Er(m,E)))),xn=[],ki=[],vs=null,_l=!1;function ym(){let m=s.getBoundingClientRect(),M=zt.getBoundingClientRect();return[m.left-M.left,Ze,m.right-M.left,Ze+s.offsetHeight]}function vl(m,M){_s(m);let E=0,D=-1e9;for(let F of xs){mt.copy(F.v).project(Je);let et=(mt.x+1)/2*qt,lt=(1-mt.y)/2*U;if(mt.z>1||et<ne+16||et+170>qt-ne||lt<Ze+30)return null;et+170>M[0]-16&&(E=Math.max(E,M[3]+44-lt)),D=Math.max(D,lt)}return E>U-72-D?null:{...m,ay:m.ay+E/U}}function Mm(){if($){let ft=xs.map(xe=>xe.v),Tt=Math.max(...ft.map(xe=>xe.x)),Kt=ft.concat(Sr.filter(xe=>xe.x<=Tt+30)),Ut=new G;Kt.forEach(xe=>Ut.add(xe)),Ut.multiplyScalar(1/Kt.length),Ut.y=1;let Lt=qt*.15,jt=U*.16;return{v:Bi(Kt,0,64,[ne+Lt,Ze+jt,qt-ne-Lt,U-ne-jt],Ut),box:null,kryt:!1}}let m=ym(),M=qn(u.w/2,u.h/2);if(M.y=1,Je.aspect>=.8){let ft=qn(0,0),Tt=qn(u.w-1,0),Kt=Ye=>(mt.copy(Ye).project(Je),(mt.x+1)/2*qt),Ut=matchMedia("(min-width: 1921px) and (min-aspect-ratio: 181/100)").matches?Math.max(96,ne-40)*.5:0,Lt={t:M,h:0,p:64,d:1,ax:Ut?.5:.475,ay:.5},jt=.3,xe=3e3;for(let Ye=0;Ye<26;Ye++)Lt.d=Math.sqrt(jt*xe),_s(Lt),Kt(ft)<=Ut&&Kt(Tt)>=qt-Math.max(Ut,qt*.025)?jt=Lt.d:xe=Lt.d;Lt.d=jt;let Ve=vl(Lt,m);if(Ve)return{v:Ve,box:m,kryt:!0}}let E=qt*.03,D=U*.08,F=new G;Sr.forEach(ft=>F.add(ft)),F.multiplyScalar(1/Sr.length),F.y=1;{let ft=vl(Bi(Sr,0,64,[ne+E,Ze+D,qt-ne-E,U-28-D],F),m);if(ft)return{v:ft,box:m,kryt:!1}}{let ft=xs.map(jt=>jt.v),Tt=Math.max(...ft.map(jt=>jt.x)),Kt=ft.concat(Sr.filter(jt=>jt.x<=Tt+30)),Ut=new G;Kt.forEach(jt=>Ut.add(jt)),Ut.multiplyScalar(1/Kt.length),Ut.y=1;let Lt=vl(Bi(Kt,0,64,[ne+E,Ze+U*.14,m[0]-36-160,U-28-U*.1],Ut),m);if(Lt)return{v:Lt,box:m,kryt:!1}}let et=[ne,Ze,m[0]-36,U-28],lt=(et[2]-et[0])*.06,_t=(et[3]-et[1])*.1;return{v:Bi(Sr,0,64,[et[0]+lt,et[1]+_t,et[2]-lt,et[3]-_t],F),box:m,kryt:!1}}function Sm(){let m=ua();{let M=Mm();xn[0]=M.v,vs=M.box,_l=M.kryt,ms.userData.u.uEdge.value.set(_l?.05:.16,_l?.1:.16)}{let M=ua(Cd()),E=xm.concat(_m),D=[M[0],Ze-4,M[2],M[3]],F=Bi(E,0,52,D);for(let et=0;et<5;et++){_s(F);let lt=1e9,_t=-1e9,ft=1e9,Tt=-1e9;for(let jt of E){mt.copy(jt).project(Je);let xe=(mt.x+1)/2*qt,Ve=(1-mt.y)/2*U;lt=Math.min(lt,xe),_t=Math.max(_t,xe),ft=Math.min(ft,Ve),Tt=Math.max(Tt,Ve)}let Kt=2*F.d*Math.tan(ha()*Ni/2)/U,Ut=(lt+_t-(D[0]+D[2]))/2,Lt=(ft+Tt-(D[1]+D[3]))/2;F=Bi(E,0,52,D,F.t.clone().add(new G(Ut*Kt*.8,0,Lt*Kt*.8/Math.sin(52*Ni))))}xn[1]=F}for(let M of Ys){let E=M.KV=[xn[0],xn[1]],D=M.SEG=[];{let F=(m[2]-m[0])*.08,et=(m[3]-m[1])*.1;E[2]=Bi(vm(M),M.SC.smer??193,50,[m[0]+F,m[1]+et,m[2]-F*1.4,m[3]-et]),M.SC.oddalit&&(E[2].d*=M.SC.oddalit)}if(M.STOPS.forEach((F,et)=>{let[lt,_t,ft]=M.VIEW[F]||sm;E[3+et]={t:M.stopTarget[et].clone(),h:lt,p:_t,d:ft*(M.CARA?1:1.15),ax:(m[0]+m[2])/2/qt,ay:(m[1]+m[3])/2/U}}),M.CARA)for(let F=3;F<M.N;F++){let et=M.stopIdx[F-3],lt=M.stopIdx[F-2],_t=E[F],ft=E[F+1],Tt=M.RW.slice(et,lt+1).filter((Ut,Lt)=>Lt%4===0).concat([_t.t,ft.t],br(M,F-3),br(M,F-2),Er(M,F-3),Er(M,F-2)),Kt=Bi(Tt,dr(_t.h,ft.h,.5),(_t.p+ft.p)/2+3,m);Kt.d=Math.min(Math.max(Kt.d*1.05,_t.d,ft.d),Math.max(_t.d,ft.d)*1.35),D[F]=Kt}else for(let F=3;F<M.N;F++){let et=E[F],lt=E[F+1],_t=[et.t,lt.t,...M.bedWorld,...Er(M,F-3),...Er(M,F-2),...br(M,F-3),...br(M,F-2)],ft=Bi(_t,dr(et.h,lt.h,.5),(et.p+lt.p)/2+3,m);ft.d=Math.min(Math.max(ft.d*1.12,et.d,lt.d),Math.max(et.d,lt.d)*2.2),D[F]=ft}{let F=E[2],et=E[3],lt=(M.CARA?M.RW.slice(0,M.stopIdx[0]+1).filter((ft,Tt)=>Tt%4===0):M.bedWorld.slice()).concat([et.t],Er(M,0),br(M,0)),_t=Bi(lt,dr(F.h,et.h,.6),yn(F.p,et.p,.6),m);_t.d=he(_t.d*1.15,Math.min(F.d,et.d),Math.max(F.d,et.d)),_t.pres=!0,D[2]=_t}}xn=Yi.KV,ki=Yi.SEG}function Pd(m,M){let E=xs.find(ft=>ft.id===m),D=xs.find(ft=>ft.id===M);if(!E||!D)return null;let F=E.v.distanceTo(D.v),et=2*Math.atan(Math.tan(ha()*Ni/2)*Je.aspect),lt=ha()*Ni,_t=E.v.clone().lerp(D.v,.5);return _t.y=1,{t:_t,h:0,p:64,d:Math.min(xn[0].d,Math.max(70,(F/2+26)/Math.tan(et/2)*1.25,(F/2+26)/Math.tan(lt/2)*1.1)),ax:.5,ay:xn[0].ay}}let Ks=null;function bm(m){let M=Ks||xn[0],E=xn[1],D=ie(0,.45,m),F=ie(.3,1,m);return{t:M.t.clone().lerp(E.t,D),h:dr(M.h,E.h,F),p:yn(M.p,E.p,F),d:M.d*Math.pow(E.d/M.d,F),ax:yn(M.ax,E.ax,D),ay:yn(M.ay,E.ay,D)}}let ys=(m,M,E,D)=>{let F=2*M-(m+E)/2;return(1-D)*(1-D)*m+2*D*(1-D)*F+D*D*E},da=(m,M)=>((M-m)%360+540)%360-180;function Em(m,M,E,D){let F=m.h+da(m.h,M.h),et=F+da(M.h,E.h);return{t:new G(ys(m.t.x,M.t.x,E.t.x,D),ys(m.t.y,M.t.y,E.t.y,D),ys(m.t.z,M.t.z,E.t.z,D)),h:ys(m.h,F,et,D),p:ys(m.p,M.p,E.p,D),d:Math.exp(ys(Math.log(m.d),Math.log(M.d),Math.log(E.d),D)),ax:ys(m.ax,M.ax,E.ax,D),ay:ys(m.ay,M.ay,E.ay,D)}}function Id(m){if(m<=1)return bm(m);let M=Math.min(Math.floor(m),gs-1),E=m-M,D=xn[M],F=xn[M+1];if(ki[M]&&ki[M].pres)return Em(D,ki[M],F,E);let et={t:D.t.clone().lerp(F.t,E),h:dr(D.h,F.h,E),p:yn(D.p,F.p,E),d:D.d*Math.pow(F.d/D.d,E),ax:yn(D.ax,F.ax,E),ay:yn(D.ay,F.ay,E)},lt=Math.sin(Math.PI*E);if(ki[M]){let _t=ki[M],ft=D.t.clone().lerp(F.t,.5),Tt=F.t.clone().sub(D.t).setY(0),Kt=Tt.lengthSq()||1,Ut=_t.t.clone().sub(ft);Ut.addScaledVector(Tt,-Ut.clone().setY(0).dot(Tt)/Kt),et.t.addScaledVector(Ut,lt),et.d*=Math.pow(Math.max(1,_t.d/Math.max(D.d,F.d)),lt),et.p+=3*lt}else et.d*=1+.12*lt;return et}let Rn={on:!1,t0:0,dur:1.35,v:null},ni=null,Ld=(m,M)=>he((m.t.distanceTo(M.t)/Math.max(m.d,M.d)-.3)*.3,0,.32);function yl(m,M,E,D=Ld(m,M),F=null){let et=Math.log(M.d/m.d),lt=1+he(Math.abs(et)/1.4),_t=et<0?1-Math.pow(1-E,lt):Math.pow(E,lt),ft={t:m.t.clone().lerp(M.t,_t),h:dr(m.h,M.h,E),p:yn(m.p,M.p,E),d:m.d*Math.pow(M.d/m.d,E)*(1+D*Math.sin(Math.PI*E)),ax:yn(m.ax,M.ax,E),ay:yn(m.ay,M.ay,E)};return F&&ft.t.addScaledVector(F,Math.sin(Math.PI*E)),ft}let Ml=(m,M=1.35)=>{m&&Object.assign(Rn,{on:!0,t0:Ki,dur:M,v:{...m,t:m.t.clone()}})},Dd=Ys.flatMap(m=>[{ro:m,T:2},...m.STOPS.map((M,E)=>({ro:m,T:3+E}))]),Ud=m=>m<2?{T:Math.max(0,m)}:Dd[Math.min(m,Dd.length+1)-2],me={u:0,from:0,to:0,t0:0,dur:1,tw:!1},Ki=0,Yn={on:!1,t0:0,n:0,p:0,d:0};function wm(m,M){Math.abs(m-me.to)<1e-4||(Math.abs(m-me.u)>.12||me.tw?(me.from=me.u,me.to=m,me.t0=M,me.dur=(Ks&&m>me.u?1.5:m>me.u?1.1+1.5*Math.abs(m-me.u):.9+1.1*Math.abs(m-me.u))*1,me.tw=!0):me.to=m)}function Tm(m,M){if(me.tw){let E=he((m-me.t0)/(me.dur*1e3));me.u=yn(me.from,me.to,Fs(E)),E>=1&&(me.tw=!1)}else me.u+=(me.to-me.u)*(1-Math.exp(-M*6))}let wr={t0:0},Sl={on:!1},Sn={k:0,tg:0,k0:0,t0:0},fa=1;function Am(m,M){if(!m||m===Yi)return;let E=Yi;E.MK.forEach(D=>{D.a.style.opacity=D.b.style.opacity=D.l.style.opacity=0,D.b._on=!1,D.g&&(D.g.style.opacity=0)}),E.BEDS.forEach(D=>{D.el.style.opacity=D.pin.style.opacity=0,D.el._on=!1}),ci.ro===m&&ml(!1),pm(E,M),dl(m),wr.t0=M,fa=0,R=!0}let je={on:!1,t0:0,D:1,v0:null,w0:null,T0:1,T1:1,A:0,bok:null},xi=0,Kn=0,Nd=null,Od=1/60,Fd=m=>ie(0,1,m),Rm=m=>m*(1-m)*(1-m);function Cm(m,M){let E=m.t.distanceTo(M.t)/Math.min(m.d,M.d),D=Math.abs(Math.log(M.d/m.d)),F=Math.abs(da(m.h,M.h))/90;return he(.7+.22*E+.3*D+.3*F,.75,1.6)}function Pm(m,M,E,D){let F=Math.min(m,M);return Math.abs(M-m)===1&&Number.isInteger(F)&&ki[F]?he(ki[F].d/Math.sqrt(E.d*D.d)-1,0,.45):Ld(E,D)}function Im(m,M,E,D){let F=Math.min(m,M),et=Math.abs(M-m)===1&&Number.isInteger(F)&&ki[F];if(!et)return null;let lt=D.t.clone().sub(E.t).setY(0),_t=lt.lengthSq(),ft=et.t.clone().sub(E.t.clone().lerp(D.t,.5)).setY(0);return _t>1e-9&&ft.addScaledVector(lt,-ft.dot(lt)/_t),ft.lengthSq()>1e-6?ft.multiplyScalar(.8):null}function Lm(m,M,E){return!m||!M||!(E>0)?null:{t:M.t.clone().sub(m.t).multiplyScalar(1/E),h:da(m.h,M.h)/E,p:(M.p-m.p)/E,ld:Math.log(M.d/m.d)/E,ax:(M.ax-m.ax)/E,ay:(M.ay-m.ay)/E}}function bl(m,M,E=xi){let D=ni||xn[M],F=xn[M],et=je.on||Rn.on;Object.assign(je,{on:!0,t0:m,v0:{...D,t:D.t.clone()},w0:et?Lm(Nd,ni,Od):null,T0:E,T1:M,A:Pm(E,M,D,F),bok:Im(E,M,D,F)}),je.D=Cm(D,F)*1,Sn.tg||(Rn.on=!1),R=!0}function Dm(m){let M=he((m-je.t0)/(je.D*1e3)),E=yl(je.v0,xn[je.T1],Fd(M),je.A,je.bok),D=je.w0;if(D){let F=Rm(M)*je.D;E.t.addScaledVector(D.t,F),E.h+=D.h*F,E.p+=D.p*F,E.d*=Math.exp(D.ld*F),E.ax+=D.ax*F,E.ay+=D.ay*F}return E}function Bd(m,M){if((M!==je.T1||!je.on&&Math.abs(xi-M)>1e-6)&&bl(m,M),!je.on){xi=M;return}let E=he((m-je.t0)/(je.D*1e3));xi=yn(je.T0,je.T1,Fd(E)),E>=1&&(je.on=!1,xi=je.T1)}let kd=m=>{xi=m,je.on=!1,je.T1=m},yo={t:new G(1e9,0,0),b:0},_i={n:0,acc:0,fps:0},Zi={n:0,acc:0,rate:60},pa=0;function El(m,M,E=0,D=0){mt.copy(M).project(Je);let F=mt.z<1&&mt.z>-1,et=(mt.x+1)/2*qt+E,lt=(1-mt.y)/2*U+D;return m.style.transform=`translate3d(${et.toFixed(1)}px,${lt.toFixed(1)}px,0)`,F&&et>-80&&et<qt+80&&lt>-40&&lt<U+40}let Tr=new G,ma=new G,wl=new G,Um=new G(0,1,0),Tl=new G;function Nm(m,M){if(Zi.acc+=M,Zi.n++,Zi.acc>1&&(Zi.rate=Zi.n/Zi.acc,Zi.n=0,Zi.acc=0),Ki+=Qt(),Yn.on){let B=Yn.p?m-Yn.p:1e9;Yn.p=m,Yn.n=pa>0&&(B<45||Yn.d&&B<Yn.d*1.25)?Yn.n+1:0,Yn.d=B,Yn.n>=3&&!Et.classList.contains("ccs-on")&&m-uo>220||m-Yn.t0>1200?Yn.on=!1:(Rn.on&&(Rn.t0=Ki),gl=m),R=!0}let E=g.idx>0||Xe>=1?1:0,D=Math.max(1,Xe),F=wr.t0?he((m-wr.t0)/450):1;wr.t0&&F>=1&&(wr.t0=0),(F<1||ci.ro)&&(R=!0);let et=0;if(X.on){let B=X.ceka?0:X.dur>0?he(X.el/(X.dur*1e3)):1;X.k=et=Fs(B),B>=1&&!X.snap&&(X.snap=1),R=!0}else if(X.zpet){let B=he((m-X.zpet)/600);et=X.k0*(1-Fs(B)),B>=1&&(X.zpet=0),R=!0}let lt=ie(.35,.9,et);if(Sl.on){let B=ga?me.u:Rn.on?he((Ki-Rn.t0)/(Rn.dur*1e3)):1,Mt=1-ie(.02,.3,B);Mt<=0&&(Sl.on=!1),lt=Math.max(lt,Mt),R=!0}{let B=ln&&me.u>.999&&!X.on?1:0;if(B!==Sn.tg&&(Sn.tg=B,Sn.k0=Sn.k,Sn.t0=m,Ml(ni,B?1.6:1.2),R=!0),Sn.k!==B){let Mt=(B?1200:450)*Math.abs(B-Sn.k0);Sn.k=Mt<=0?B:yn(Sn.k0,B,he((m-Sn.t0)/Mt)),R=!0}}let _t=ie(0,.55,Sn.k),ft=ie(.6,1,Sn.k),Tt=Fs(F)*(1-et)*(1-_t)*(1-lt),Kt=E<1&&me.u>.999&&(xi>1.002||je.on&&je.T1>1);!Kt&&!Yn.on&&wm(E,Ki);let Ut=me.u;Tm(Ki,M),Ks&&me.u>.985&&(Ks=null);let Lt=Kn,jt;{let B=Ud(D);B.ro&&B.ro!==Yi&&me.u>.999&&(Am(B.ro,m),xi=Kn=B.T,bl(m,B.T,B.T)),jt=B.ro&&B.ro!==Yi?je.T1:he(B.T,1,gs),ks&&(ks=!1,me.u>.999&&!Kt&&(!B.ro||B.ro===Yi)&&Math.abs(jt-xi)>1.05&&(xi=Kn=jt,bl(m,jt,jt),wr.t0=m,fa=0,R=!0))}Kt?(Bd(m,1),Kn=Math.max(1,xi)):me.u<.999?(kd(1),Kn=me.u):(Bd(m,jt),Kn=Math.max(1,xi)),la&&me.u>=.999&&(la=!1);let xe=la?1:he(Kn),Ve=Math.abs(xe-Td)>1e-4||!!vo,Ye=Lt!==Kn||Ut!==me.u,Bn=hl.some(B=>B.p>=1&&Math.abs(Kn-B.T)<.9)||ul.some(B=>B.p>=1&&Math.abs(Kn-B.T)<.9);if(!(Ye||Ve||Bn||R)){_i.n=0,_i.acc=0;return}if(R=!1,Ve||!wd){let B=Ed(xe);if(vo){let Mt=Fs(he((m-gl)/1200));yr=Xu(vo,B,Mt),Mt>=1&&(vo=null)}else yr=B;gm(yr),wd=!0,Td=xe}mm(m);let Ee=Sn.tg?xn[1]:je.on?Dm(m):Id(he(Kn,0,gs));if(je.on&&(R=!0),Rn.on){let B=he((Ki-Rn.t0)/(Rn.dur*1e3));B>=1?Rn.on=!1:(Ee=yl(Rn.v,Ee,Fs(B)),R=!0)}X.on&&(Ee=yl(X.v0,X.v1,et)),Nd=ni,Od=M,ni=Ee,_s(Ee);let Ai=ie(60,220,Ee.d);tl.forEach(B=>{B.userData.u.uTerm.value=Ai}),gt.style.opacity=(Ai*.9).toFixed(3);let Ce=Math.pow(2,Math.ceil(Math.log2(Ee.d*1.7)*4)/4);if(yo.t.distanceTo(Ee.t)>Ce*.002||Ce!==yo.b||Ve){let B=yr.az*Ni,Mt=yr.el*Ni,wt=Math.max(Ce*3,60),kt=2*Ce/ei.shadow.mapSize.x;Tr.set(Math.sin(B)*Math.cos(Mt),Math.sin(Mt),-Math.cos(B)*Math.cos(Mt)).normalize(),ma.crossVectors(Um,Tr).normalize(),wl.crossVectors(Tr,ma),Tl.copy(ma).multiplyScalar(Math.round(Ee.t.dot(ma)/kt)*kt).addScaledVector(wl,Math.round(Ee.t.dot(wl)/kt)*kt).addScaledVector(Tr,Ee.t.dot(Tr)),ei.target.position.copy(Tl),ei.position.copy(Tl).addScaledVector(Tr,wt),Object.assign(ei.shadow.camera,{left:-Ce,right:Ce,top:Ce,bottom:-Ce,near:1,far:wt*2.5}),ei.shadow.camera.updateProjectionMatrix(),ei.shadow.normalBias=Ce*.0015,v.shadowMap.needsUpdate=!0,yo.t.copy(Ee.t),yo.b=Ce}{let B=ie(60,300,Ee.d);nn.fog.near=Ee.d*(1.05+.7*B),nn.fog.far=Ee.d*(2.6+2*B)}let Ge=Kn;{let B=me.tw?he((Ki-me.t0)/(me.dur*1e3)):1,Mt=(me.to>=1?Math.max(ie(.8,1,Ge),me.tw?ie(0,.16,B):1):ie(.8,1,Ge))*(1-et)*(1-lt),wt=Mt*(1-.45*ie(1.4,2.2,Ge)*Tt),kt=Math.max(lt,1-Math.max(ie(.2,.55,Ge),Mt));Ti.userData.u.uGone.value=kt,el.visible=kt<1,ms.userData.u.uHole.value.copy(kt>0?Qp:dd),Ti.userData.u.uRegLn.value=Math.max(1-ie(1.25,1.85,Ge),_t,et),Ti.userData.u.uFill.value=ms.userData.u.uFill.value=1-Mt,Ti.userData.u.uFocus.value=Math.max(1-ie(40,150,Ee.d),Mt),Ti.userData.u.uLit.value=wt,ms.userData.u.uOvDim.value=Mt*.85,Ti.userData.u.uKd.value=ms.userData.u.uKd.value=ie(.1,1,Sn.k)*(1-et)*(1-lt);let te=Math.max(ie(.85,1,Ge)*(1-ie(1.02,1.28,Ge)),ft)*(1-et)*(1-lt);for(let de of pd)de.ln.material.opacity=.85*te,de.cs.material.opacity=.45*te,de.ln.visible=de.cs.visible=te>.01;if(gi){let de=El(gi.el,gi.v);gi.el.style.opacity=de?te.toFixed(3):0}}nl.visible=Ee.d>24;let ii=Math.min(Math.floor(Ge),gs-1),li=Ge-ii,zi=Ge>=gs?al.length-1:ii>=2?yn(ii===2?0:ll[ii-3],ll[ii-2],Xo(li,_o[ii-2].f0,_o[ii-2].j)):0,$i=Math.max(0,Math.floor(zi)),si=Ge<3?ie(1.55,2,Ge)*(1-ie(2.05,2.3,Ge)):0,rt=si>.004,Ct=rt?si:1;oa.geometry.instanceCount=aa.geometry.instanceCount=rt?al.length-1:$i,oa.visible=aa.visible=ra&&(rt||$i>0),oa.material.opacity=Ct,aa.material.opacity=pl*Ct,cl.material.opacity=fl*ie(1.4,2,Ge)*(1-si),cl.visible=ra&&Ge>1.4;for(let B of _d){let Mt=_o[B.si],wt=Xo(Ge-B.T+1,Mt.r0,Mt.E)*(B.ray?1-Xo(Ge-B.T,.02,.45):1),kt=rt?B.W.length-1:Math.round((B.W.length-1)*wt);B.rt.geometry.instanceCount=B.cs.geometry.instanceCount=kt,B.rt.visible=B.cs.visible=kt>0,B.rt.material.opacity=Ct,B.cs.material.opacity=pl*Ct,B.gh.material.opacity=fl*ie(1.4,2,Ge)*(1-si),B.gh.visible=Ge>1.4}let Q=B=>(B.p=Math.max(Xo(Ge-B.T+1,_o[B.si].E,.985),ol.hvezda&&B.dots?ie(1.5,2,Ge):0)*(ra?1:1-Xo(Ge-B.T,.02,.45)),B.line.geometry.instanceCount=Math.round((B.path.length-1)*B.p),B.line.visible=B.p>0,B.dots&&B.dots.reveal(B.p),B.p>=1&&Math.abs(Ge-B.T)<.9);for(let B of hl){let Mt=Q(B);B.sts.visible=B.p>0,B.cabins.forEach((wt,kt)=>{wt.visible=Mt,Mt&&wt.position.copy(Hc(B,(m/1e3/(B.len/.12)+kt*.5)%1))})}let vt=($?22:28)*2/(U*Je.projectionMatrix.elements[5]);for(let B of ul){let Mt=Q(B);B.sprites.forEach((wt,kt)=>{if(wt.visible=Mt,!Mt)return;let te=(m/1e3/B.period+kt/B.sprites.length)%1;wt.position.copy(Hc(B,te)),wt.scale.set(vt,vt,1),wt.material.opacity=ie(0,.06,te)*(1-ie(.94,1,te))})}(Tt<1||fa<1)&&(fm(Tt),fa=Tt),Gm(Ee,Ge,Tt,ft);{let B=v.getPixelRatio();sl.forEach(Mt=>{Mt.uniforms.uDpr.value=B})}if(v.render(nn,Je),pa++,_i.n++,_i.acc+=M,_i.acc>1&&(_i.fps=Math.round(_i.n/_i.acc),_i.n=0,_i.acc=0,_i.fps<42&&_i.fps<Zi.rate*.8&&Ot>.8&&!me.tw&&!Rn.on&&!je.on&&!X.on)){Ot=Math.max(.8,Ot-.15),v.setPixelRatio(Ot),v.setSize(qt,U,!1);{let B=v.getPixelRatio();sl.forEach(Mt=>{Mt.uniforms.uDpr.value=B})}v.render(nn,Je),R=!0}}let Zs=m=>{let M=m.className+document.fonts.status;return m._k!==M&&(m._k=M,m._w=m.offsetWidth,m._h=m.offsetHeight),[m._w,m._h]},zd=(m,M)=>{m.className!==M&&(m.className=M)},Ar=(m,M,E)=>{m.style.transform=`translate3d(${M.toFixed(1)}px,${E.toFixed(1)}px,0)`},Mo=m=>[M=>[m+8+M/2,0],M=>[-(m+8+M/2),0],(M,E)=>[0,-(m+6+E/2)],(M,E)=>[0,m+6+E/2],(M,E)=>[m*.7+6+M/2,-(m*.7+4+E/2)],(M,E)=>[m*.7+6+M/2,m*.7+4+E/2],(M,E)=>[-(m*.7+6+M/2),-(m*.7+4+E/2)],(M,E)=>[-(m*.7+6+M/2),m*.7+4+E/2],(M,E)=>[M/2-12,-(m+6+E/2)],(M,E)=>[M/2-12,m+6+E/2],(M,E)=>[12-M/2,-(m+6+E/2)],(M,E)=>[12-M/2,m+6+E/2]],Vd=12,Om={innsbruck:[6,10,1],achensee:[8,4,2],"alpbachtal-a-wildschonau":[0,4,5],gastein:[3,9,5],nassfeld:[0,5,9]},Al={},Fm=300;function Bm(m){if(Al[m])return Al[m];let M=Om[m]||[],E=[],D=(F,et)=>{let lt=Mo(7+[0,22,50,84][F])[et],_t=(ft,Tt)=>lt(ft,Tt);_t.ring=F,E.push(_t)};for(let F=0;F<4;F++)for(let et of M)D(F,et);for(let F=0;F<4;F++)for(let et=0;et<Vd;et++)M.includes(et)||D(F,et);return Al[m]=E}let km=m=>Mo(m).concat(Mo(m+22),Mo(m+50),Mo(m+84)),Hd=m=>[(M,E)=>[0,-(m+9+E/2)],(M,E)=>[0,m+9+E/2],M=>[m+9+M/2,0],M=>[-(m+9+M/2),0]],zm=m=>Hd(m).concat(Hd(m+20)),Vm=["tb","tt","tl","tr"];function Hm(){if(!s||$)return 1;let m=s.getBoundingClientRect().top-zt.getBoundingClientRect().top;return 1-ie(U*.04,U*.22,Ze-m)}function Gm(m,M,E,D){let F=ie(1.3,1.9,M)*(1-ie(90,140,m.d))*E,et=M<3?ie(1.55,2,M)*(1-ie(2.25,2.85,M)):0,lt=et>.5,_t=!!ol.hvezda,ft=ie(1.5,2,M)*(1-ie(90,140,m.d))*E,Tt=$?[4,4,qt-4,U-4]:[ua()[0]-24,12,qt-12,U-12],Kt=rt=>(mt.copy(rt).project(Je),mt.z<1&&mt.z>-1?[(mt.x+1)/2*qt,(1-mt.y)/2*U]:null),Ut=(rt,Ct=0)=>rt&&rt[0]>Tt[0]-Ct&&rt[0]<Tt[2]+Ct&&rt[1]>Tt[1]-Ct&&rt[1]<Tt[3]+Ct,Lt=be?[be]:[],jt=6,xe=(rt,Ct=jt)=>Lt.some(Q=>rt[0]<Q[2]+Ct&&rt[2]>Q[0]-Ct&&rt[1]<Q[3]+Ct&&rt[3]>Q[1]-Ct),Ve=rt=>Lt.reduce((Ct,Q)=>Ct+Math.max(0,Math.min(rt[2],Q[2]+jt)-Math.max(rt[0],Q[0]-jt))*Math.max(0,Math.min(rt[3],Q[3]+jt)-Math.max(rt[1],Q[1]-jt)),0),Ye=(rt,Ct,Q,vt,B)=>{let[Mt,wt]=Zs(rt),kt=rt._c!=null&&rt._c<vt.length?[rt._c,...vt.keys()]:[...vt.keys()],te=We=>{let[ae,un]=vt[We](Mt,wt),En=Ct[0]+ae-Mt/2,_n=Ct[1]+un-wt/2;return[En,_n,En+Mt,_n+wt]},de=We=>We[0]>=Tt[0]&&We[2]<=Tt[2]&&We[1]>=Tt[1]&&We[3]<=Tt[3]+12,De=-1,hn=null;for(let We of kt){let ae=te(We),un=rt._on&&We===rt._c;if(de(ae)&&!xe(ae,un?0:jt+(rt._on?0:4))){De=We,hn=ae;break}}if(De<0&&B){let We=1e18;for(let ae of kt){let un=te(ae),En=Ve(un)+(de(un)?0:1e9);En<We&&(We=En,De=ae,hn=un)}}return rt._on=De>=0,De<0?!1:(rt._c=De,Lt.push(hn),Ar(rt,hn[0],hn[1]),!0)},Bn=(rt,Ct,Q,vt)=>{let B=Lt.at(-1),Mt=he(Ct[0],B[0],B[2]),wt=he(Ct[1],B[1],B[3]),kt=Mt-Ct[0],te=wt-Ct[1],de=Math.hypot(kt,te)||1;rt.style.opacity=vt,rt.style.width=Math.max(0,de-Q-5).toFixed(1)+"px",rt.style.transform=`translate3d(${(Ct[0]+kt/de*(Q+2)).toFixed(1)}px,${(Ct[1]+te/de*(Q+2)).toFixed(1)}px,0) rotate(${Math.atan2(te,kt).toFixed(3)}rad)`},Ee=yd.map((rt,Ct)=>{let Q=Kt(md[Ct]),vt=Math.abs(M-(Ct+3))<.5,B=Ut(Q,30)&&F>.01,Mt=lt||M>=Ct+3-.02,wt=vt?17:11;return{m:rt,q:Q&&[Q[0],Q[1]],cur:vt,on:B,r:wt,reached:Mt}});for(let rt=0;rt<6;rt++)for(let Ct=0;Ct<Ee.length;Ct++)for(let Q=Ct+1;Q<Ee.length;Q++){let vt=Ee[Ct],B=Ee[Q];if(!vt.on||!B.on)continue;let Mt=B.q[0]-vt.q[0],wt=B.q[1]-vt.q[1],kt=Math.hypot(Mt,wt),te=vt.r+B.r+2;if(kt>=te)continue;kt<.01&&(Mt=0,wt=1,kt=1);let de=(te-kt)/2/kt;vt.q[0]-=Mt*de,vt.q[1]-=wt*de,B.q[0]+=Mt*de,B.q[1]+=wt*de}Ee.forEach(({m:rt,q:Ct,cur:Q,on:vt,r:B,reached:Mt})=>{rt.a.style.opacity=vt?F:0,zd(rt.a,V("mk")+(Q?" cur":Mt?"":" next"));{let wt=vt&&Bs&&F>.5?"auto":"";rt.a.style.pointerEvents!==wt&&(rt.a.style.pointerEvents=wt)}vt&&(Ar(rt.a,Ct[0],Ct[1]),Lt.push([Ct[0]-B,Ct[1]-B,Ct[0]+B,Ct[1]+B]))}),Ee.forEach(({m:rt,cur:Ct},Q)=>{if(!rt.g)return;let vt=Ct&&!lt?Kt(gd[Q]):null,B=Ut(vt,20);if(rt.g.style.opacity=B?F:0,B){let[Mt,wt]=Zs(rt.g);Ar(rt.g,vt[0]-Mt/2,vt[1]-wt/2),Lt.push([vt[0]-Mt/2,vt[1]-wt/2,vt[0]+Mt/2,vt[1]+wt/2])}}),Md.forEach((rt,Ct)=>{let Q=Kt(xd[Ct]),vt=Ut(Q,20)&&ft>.01,B=vt&&Ee.some(te=>te.on&&Math.hypot(te.q[0]-Q[0],te.q[1]-Q[1])<14),Mt=B?13:5;rt.pin.style.opacity=vt&&!B?ft:0,vt&&(Ar(rt.pin,Q[0],Q[1]),B||Lt.push([Q[0]-5,Q[1]-5,Q[0]+5,Q[1]+5])),rt.el._ik!==!lt&&(rt.el._ik=!lt,rt.el.classList.toggle("ik",!lt));let wt=vt&&Ye(rt.el,Q,Mt,zm(Mt),!0);rt.el.style.opacity=wt?ft:0;let kt=V("bed")+(_t?" base":"")+(lt?" hl":" ik")+(wt?" "+Vm[rt.el._c%4]:"");if(rt.el.className!==kt){let te=rt.el._c,de=rt.el._k;rt.el.className=kt,rt.el._k=de,rt.el._c=te}});let Ai=rt=>rt.on&&_t&&lt;[...Ee.filter(rt=>rt.cur),...Ee.filter(rt=>!rt.cur)].forEach(rt=>{let{m:Ct,q:Q,cur:vt,r:B}=rt;if(!Ai(rt)){Ct.b.style.opacity=Ct.l.style.opacity=0,Ct.b._on=!1;return}zd(Ct.b,V("ml")+(vt?" cur":_t?" co":""));let Mt=Ye(Ct.b,Q,B,km(B),vt);Ct.b.style.opacity=Mt?F:0,Mt&&Ct.b._c>=Vd?Bn(Ct.l,Q,B,F*.9):Ct.l.style.opacity=0});let Ce=ie(110,260,m.d)*(1-ie(.02,.2,me.u))*Hm(),Ge=Math.max(ie(.9,1,M)*(1-ie(1.02,1.22,M)),D),ii=Math.max(Ce,Ge);Ad.forEach(rt=>{if(rt.m.kde==="ov"){let Ct=El(rt.el,rt.vo);if(Ct&&vs&&Ce>.5){let Q=Kt(rt.vo);Q&&Q[0]>vs[0]-90&&Q[0]<vs[2]+10&&Q[1]>vs[1]-10&&Q[1]<vs[3]+16&&(Ct=!1)}if(rt.el.style.opacity=Ct?(ii*.95).toFixed(3):0,Ct&&Ce>.01){let Q=Kt(rt.vo),[vt,B]=Zs(rt.el);Q&&Lt.push([Q[0]-4,Q[1]-4,Q[0]-4+vt,Q[1]-4+B])}}else{let Ct=El(rt.el,rt.vt||rt.vo);rt.el.style.opacity=Ct?Ge.toFixed(3):0}}),Tt=$?[4,4,qt-4,U-4]:[ne,Ze,qt-12,U-12],vs&&Ce>.01&&Lt.push(vs);let li=xs.map(rt=>{let Ct=Ce>.01?Kt(rt.v):null;return[rt,Ct,Ut(Ct,0)]}),zi=li.filter(rt=>rt[2]).map(rt=>rt[1]),si=(zi.length>1?Math.hypot(Math.max(...zi.map(rt=>rt[0]))-Math.min(...zi.map(rt=>rt[0])),Math.max(...zi.map(rt=>rt[1]))-Math.min(...zi.map(rt=>rt[1]))):1e9)<Fm;if(li.forEach(([rt])=>{let Ct=V("rp")+(si?" k":"");rt.el.className!==Ct&&(rt.el.className=Ct,rt.el._c=null)}),si){let rt=li.map(([,Q,vt])=>vt?[Q[0],Q[1]]:null),Ct=Math.max(...li.map(([Q])=>Zs(Q.el)[0]))+3;for(let Q=0;Q<16;Q++)for(let vt=0;vt<rt.length;vt++)for(let B=vt+1;B<rt.length;B++){let Mt=rt[vt],wt=rt[B];if(!Mt||!wt)continue;let kt=wt[0]-Mt[0],te=wt[1]-Mt[1],de=Math.hypot(kt,te);if(de>=Ct)continue;de<.01&&(kt=1,te=0,de=1);let De=(Ct-de)/2/de;Mt[0]-=kt*De,Mt[1]-=te*De,wt[0]+=kt*De,wt[1]+=te*De}li.forEach(([Q,,vt],B)=>{if(Q.dot.style.opacity=0,Q.l.style.opacity=0,Q.el._on=!1,!vt){Q.el.style.opacity=0,Q.el.style.pointerEvents="";return}let[Mt,wt]=Zs(Q.el),kt=rt[B][0]-Mt/2,te=rt[B][1]-wt/2;Ar(Q.el,kt,te),Lt.push([kt,te,kt+Mt,te+wt]),Q.el.style.opacity=Ce.toFixed(3),Q.el.style.pointerEvents=Ce>.5?"auto":""})}else li.forEach(([rt,Ct,Q])=>{rt.dot.style.opacity=Q?(Ce*.9).toFixed(3):0,Q&&(Ar(rt.dot,Ct[0],Ct[1]),Lt.push([Ct[0]-7,Ct[1]-7,Ct[0]+7,Ct[1]+7]))}),li.forEach(([rt,Ct,Q])=>{let vt=Bm(rt.id),B=Q&&Ye(rt.el,Ct,7,vt,!0);rt.el.style.opacity=B?Ce.toFixed(3):0,rt.el.style.pointerEvents=B&&Ce>.5?"auto":"",B&&vt[rt.el._c].ring>0?Bn(rt.l,Ct,7,(Ce*.9).toFixed(3)):rt.l.style.opacity=0});{let rt=ua(Cd()),Ct=(rt[0]+rt[2])/2,Q=(rt[1]+rt[3])/2,vt=Math.max(ie(.9,1,M)*(1-ie(1.02,1.2,M)),D);for(let B of xl){if(vt<.002){B.el.style.opacity=0;continue}mt.copy(B.v).project(Je);let Mt=(mt.x+1)/2*qt,wt=(1-mt.y)/2*U,kt=mt.z<1&&Mt>10&&Mt<qt-10&&wt>10&&wt<U-10,te=m.t.clone().lerp(B.v,Math.min(1,m.d*.5/Math.max(.001,m.t.distanceTo(B.v))));te.y=m.t.y,mt.copy(te).project(Je);let de=(mt.x+1)/2*qt-Ct,De=(1-mt.y)/2*U-Q,hn=Math.hypot(de,De)||1;de/=hn,De/=hn,B.w||(B.w=B.el.offsetWidth,B.h=B.el.offsetHeight);let We=B.w/2+6,ae=B.h/2+6,un=(rt[2]-rt[0])/2-We,En=(rt[3]-rt[1])/2-ae,_n=Math.min(un/Math.max(1e-4,Math.abs(de)),En/Math.max(1e-4,Math.abs(De)));B.el.style.transform=`translate3d(${(Ct+de*_n-We+6).toFixed(1)}px,${(Q+De*_n-ae+6).toFixed(1)}px,0)`,B.svg.style.transform=`rotate(${(Math.atan2(De,de)*57.2958).toFixed(1)}deg)`,B.el.style.opacity=kt?0:vt.toFixed(3),B._x=Ct+de*_n-We+6,B._y=Q+De*_n-ae+6,B._on=!kt}$&&Wm(vt,Kt)}}function Wm(m,M){let E=m<.002?[]:xl.filter(D=>D._on).sort((D,F)=>D._y-F._y);for(let D=1;D<E.length;D++){let F=E[D-1],et=E[D];et._x<F._x+F.w&&et._x+et.w>F._x&&et._y<F._y+F.h+4&&(et._y=F._y+F.h+4)}for(let D of E)D.el.style.transform=`translate3d(${D._x.toFixed(1)}px,${D._y.toFixed(1)}px,0)`;for(let D of Ad){if(!(+D.el.style.opacity>0))continue;let F=M(D.m.kde==="ov"?D.vo:D.vt||D.vo);if(!F)continue;let[et,lt]=Zs(D.el),_t=F[0]-4,ft=F[1]-4;(_t<4||ft<4||_t+et>qt-4||ft+lt>U-4||E.some(Tt=>_t<Tt._x+Tt.w+4&&_t+et>Tt._x-4&&ft<Tt._y+Tt.h+4&&ft+lt>Tt._y-4))&&(D.el.style.opacity=0)}if(gi&&+gi.el.style.opacity>0){let D=M(gi.v),[F,et]=Zs(gi.el),lt=D?D[0]-16:0,_t=D?D[1]-9:0;(!D||E.some(ft=>lt<ft._x+ft.w+4&&lt+F>ft._x-4&&_t<ft._y+ft.h+4&&_t+et>ft._y-4))&&(gi.el.style.opacity=0)}}function Rl(){Je.aspect=qt/U,Je.updateProjectionMatrix();for(let m of il)m.resolution.set(qt,U);Sm(),xs.forEach(m=>{m.el._k="",m.el._c=null}),xl.forEach(m=>{m.w=0}),R=!0}dl(Ys[0]),Rl();let Gd=m=>{for(let M of mn)M.style.display=m?"":"none"};function Xm(){let m=[];nn.traverse(M=>{m.push([M,M.visible,M.frustumCulled]),M.visible=!0,M.frustumCulled=!1}),_s(xn[1]||xn[0]);try{v.compile(nn,Je),nn.traverse(M=>{for(let E of[].concat(M.material||[])){for(let D of Object.values(E))D&&D.isTexture&&v.initTexture(D);for(let D of Object.values(E.userData&&E.userData.u||{}))D&&D.value&&D.value.isTexture&&v.initTexture(D.value)}}),v.shadowMap.needsUpdate=!0,v.render(nn,Je)}finally{for(let[M,E,D]of m)M.visible=E,M.frustumCulled=D;v.setRenderTarget(null),v.clear(),v.shadowMap.needsUpdate=!0,yo.b=0,R=!0,ni&&_s(ni)}}function qm(){ni&&(_s(ni),v.shadowMap.needsUpdate=!0,v.render(nn,Je))}let ga=!1;function Ym(m){Gd(!0),Rl();let M=Xe,E=g.idx>0||M>=1?1:0,D=Ud(Math.max(1,M)),F=()=>{D.ro&&dl(D.ro),me.u=me.to=E,E&&(Kn=he(D.T,1,gs),kd(Kn))};m?(Sl.on=!0,Object.assign(Yn,{on:!0,t0:performance.now(),n:0,p:0,d:0}),Ks=m.inside?Pd(m.from,g.id):null,vo=m.svetlo||Ed(0),gl=performance.now(),la=!!E,E&&M<=1?ga=!0:(F(),Ml(Ks||xn[0],1.5),Ks=null)):F(),ln&&E&&!ga&&(Sn.k=Sn.tg=1),Ys.forEach(et=>{et!==Yi&&rl(et)}),ni=Sn.tg?xn[1]:Id(he(Kn,0,gs))}function Km(){nn.traverse(m=>{m.geometry&&!He.has(m.geometry)&&m.geometry.dispose(),m.isLight&&m.shadow&&m.shadow.dispose();for(let M of[].concat(m.material||[])){for(let E of Object.values(M))E&&E.isTexture&&!He.has(E)&&E.dispose();for(let E of Object.values(M.uniforms||{}))E&&E.value&&E.value.isTexture&&!He.has(E.value)&&E.value.dispose();for(let E of Object.values(M.userData&&M.userData.u||{}))E&&E.value&&E.value.isTexture&&!He.has(E.value)&&E.value.dispose();M.dispose()}}),v.renderLists.dispose();for(let m of mn)m.remove()}return{R:g,idx:g.idx,frame:Nm,measure:Rl,hopView:Pd,dispose:Km,start:Ym,ukaz:Gd,zahrat:Xm,prekresli:qm,zpet(){Ml(ni,.9),R=!0},regionNa(m,M){let E=$?1:Math.min(qt/1440,U/900),D=null,F=1;for(let et of xs){mt.copy(et.v).project(Je);let lt=Math.hypot((mt.x+1)/2*qt-m,(1-mt.y)/2*U-M)/(et.rad*E+12);lt<F&&(F=lt,D=et.id)}return D},poloha:()=>[...Je.position.toArray().map(m=>+m.toFixed(4)),+(ni?ni.d:0).toFixed(3),pa],get prilet(){return ga},get VLAST(){return ni},get svetlo(){return yr},get KV0(){return xn[0]},get flyU(){return me.u},get drew(){return pa},get kd(){return Sn.k},get klid(){return Sn.k>=1&&!Rn.on&&!me.tw&&Ki-Rn.t0>Rn.dur*1e3+150},get stoji(){return!Yn.on&&!me.tw&&!Rn.on&&!je.on}}}function lo(g){let y=at,C=p[ee],q=y.flyU>.5,ht=q?y.hopView(y.R.id,C.id):null,ot=(X.tok||0)+1;Object.assign(X,{on:!0,t0:g,dur:(q?1.1:.3)*1,v0:{...y.VLAST,t:y.VLAST.t.clone()},v1:q?ht||y.KV0:y.VLAST,k:0,k0:0,zpet:0,snap:0,inside:!!ht,ceka:!0,el:0,tok:ot}),i.classList.remove("ccs-unhop"),i.classList.add("ccs-hop");let bt=()=>{X.on&&X.tok===ot&&X.ceka&&(X.ceka=!1,X.el=0,R=!0)};A(C).then(bt,bt)}function ho(g){X.on=!1,X.k0=X.k,X.zpet=g,X.snap=0,at.zpet(),pr()}function pr(){i.classList.contains("ccs-hop")&&(i.classList.replace("ccs-hop","ccs-unhop"),setTimeout(()=>i.classList.remove("ccs-unhop"),600))}function mr(){let g=v.domElement;Et.width=g.width,Et.height=g.height,Et.getContext("2d").drawImage(g,0,0),Et.classList.add("ccs-on")}let uo=0;function zs(){uo=performance.now(),Et.classList.remove("ccs-on"),setTimeout(()=>{Et.classList.contains("ccs-on")||(Et.width=Et.height=1)},600)}async function qo(){let g=at;X.busy=!0;let y=p[ee],C=null,q=null;if(It&&It.R===y){q=It,It=null,g.dispose(),Rt(y);try{gr("start "+y.id,()=>q.start({from:g.R.id,inside:X.inside,svetlo:g.svetlo}))}catch(ht){b(ht);return}return fo(q)}for(;y!==g.R;){try{C=await A(y)}catch(ht){console.error("Vzh\u016Fru do Rakouska: data regionu se nena\u010Detla",ht),y.chyba=performance.now()+8e3,C=null;break}if(p[ee]===y)break;y=p[ee],C=null}if(!C||y===g.R){X.busy=!1,zs(),ho(performance.now());return}g.dispose(),It&&(It.dispose(),It=null),Rt(y);try{q=gr("stavba+start "+y.id,()=>{let ht=bi(y,C);return ht.zahrat(),ht.start({from:g.R.id,inside:X.inside,svetlo:g.svetlo}),ht})}catch(ht){b(ht);return}fo(q)}function fo(g){let y=g.R;Object.assign(X,{on:!1,k:0,k0:0,zpet:0,snap:0,busy:!1}),at=g,R=!0,Me=!0,w(y.idx),j(y.idx);let C=()=>{if(at!==g)return;if(g.drew<2){requestAnimationFrame(C);return}if(zs(),!g.prilet){setTimeout(()=>{at===g&&!X.on&&pr()},200);return}let q=()=>{at!==g||X.on||(g.flyU>.12?pr():requestAnimationFrame(q))};requestAnimationFrame(q)};requestAnimationFrame(C)}let gr=(g,y)=>y();function Wc(){let g=at.idx+1,y=p[g];!y||It&&It.R===y||Bt||y.chyba>performance.now()||(Bt=!0,A(y).then(C=>L(()=>{if(Bt=!1,!(qi||X.on||X.busy||at.idx!==g-1||!ln)){It&&(It.dispose(),It=null);try{let q=gr("stavba "+y.id,()=>bi(y,C));q.ukaz(!1),gr("grafika "+y.id,()=>q.zahrat()),at.prekresli(),It=q,R=!0}catch(q){console.error("Vzh\u016Fru do Rakouska: dal\u0161\xED region se p\u0159edem nepostavil",q)}}}),()=>{Bt=!1}))}let qi=!1;function b(g){console.error("Vzh\u016Fru do Rakouska: mapa skon\u010Dila",g),qi=!0,ps=!1,cancelAnimationFrame(ta),i.classList.remove("ccs-mapa-on","ccs-hop","ccs-unhop","ccs-krystaly","ccs-v-uvodu","ccs-v-kamdal"),Gs(-1),Jt(!1);for(let y of a)y.style.opacity=y.style.visibility=""}let z=[],it=[],st=new Map;function W(g){if(g&&g.typ==="region")return{reg:g.R.idx,SQ:1,KD:!1};if(g&&g.typ==="cesta")return{reg:g.R.idx,SQ:2+g.c.base+g.c.i,KD:!1};if(g&&g.typ==="kamdal")return{reg:g.R.idx,SQ:g.R.BANDN+1,KD:!0};if(g&&g.typ==="zaver"){let y=p[p.length-1];return{reg:y.idx,SQ:y.BANDN+1,KD:!!y.kamdal}}return{reg:0,SQ:0,KD:!1}}function Rt(g){let y=W(z[qe]);y.reg===g.idx?(Xe=y.SQ,ln=y.KD):(Xe=g.idx>0?1:0,ln=!1)}function Pt(){let g=Math.max(0,document.documentElement.scrollHeight-innerHeight);return z.map(y=>{let C=y.el.getBoundingClientRect(),q=he(Math.round(C.top+scrollY-K),0,g),ht=he(Math.round(C.bottom+scrollY-innerHeight),0,g);return{F:y,A:q,B:ht,lo:Math.min(q,ht),hi:Math.max(q,ht)}})}function Yt(g,y){let C=Ko();for(let ht=0;ht<g.length;ht++)if(y>=g[ht].lo-C&&y<=g[ht].hi+C)return{i:ht,ve:!0};let q=0;for(;q<g.length&&g[q].lo<=y;)q++;return{i:q,ve:!1}}let Xt=(g,y)=>{let C=0,q=1/0;return g.forEach((ht,ot)=>{let bt=y<ht.lo?ht.lo-y:y>ht.hi?y-ht.hi:0;bt<q&&(q=bt,C=ot)}),C};function pe(g,y,C){let q=g[y]&&g[y].F.typ,ht=g[C]&&g[C].F.typ,ot=(bt,ge)=>q===bt&&ht===ge||q===ge&&ht===bt;return ot("uvod","prehled")?C>y?1.5:1.4:ot("prehled","region")?C>y?1.1:1.2:ot("kamdal","region")?1.3:1}let ve=36,$t=()=>Math.max(160,U-Ze-16),Ne=()=>$?Math.max(160,innerHeight-K-U-24-ve):$t();function $e(g){let y=g.karty,C=g.sec;C.classList.add("ccs-mer"),C.style.setProperty("--ccs-hd","0px");let q=Math.max(0,...y.map(ot=>{let bt=ot.querySelector(".ccs-misto-hd");return bt?bt.offsetHeight:0}));C.style.setProperty("--ccs-hd",q+"px");let ht=Math.max(...y.map(ot=>ot.offsetHeight));C.classList.remove("ccs-mer"),C.style.setProperty("--ccs-dh",Math.round(Math.min(ht,Ne()))+"px"),on(g)}function on(g){let y=g.karty[0],C=y&&y.querySelector(".ccs-obtok");if(!C)return;if(!tn||$){C.style.removeProperty("--ccs-obtok-y");return}let q=0,ht=C;for(;ht&&ht!==y;)q+=ht.offsetTop,ht=ht.offsetParent;ht!==y&&(q=C.getBoundingClientRect().top-y.getBoundingClientRect().top+y.scrollTop),C.style.setProperty("--ccs-obtok-y",Math.max(0,Math.round(y.offsetHeight/2-72-10-q))+"px")}let Pn=()=>{if(tn)for(let g of it)$e(g);po.forEach(xr)};function Oe(g){let y=g.karty.length,C=document.activeElement;g.sec.dataset.ccsIndex=String(g.i),g.karty.forEach((q,ht)=>{let ot=ht-g.i;ot===0?q.removeAttribute("data-ccs-za"):q.dataset.ccsZa=ot<0?"-1":String(Math.min(ot,4)),q.classList.toggle("ccs-aktivni",ot===0),q.inert=ot!==0}),g.sipL&&(g.sipL.disabled=g.i===0,g.sipR.disabled=g.i===y-1,C===g.sipL&&g.sipL.disabled?g.sipR.focus({preventScroll:!0}):C===g.sipR&&g.sipR.disabled&&g.sipL.focus({preventScroll:!0}))}function Jt(g){tn=g;for(let y of it)if(y.ovl&&(y.ovl.hidden=!g),g)Oe(y),$e(y);else{ti(y),y.sec.classList.remove("ccs-napoveda");for(let C of y.karty)C.removeAttribute("data-ccs-za"),C.inert=!1;y.sec.style.removeProperty("--ccs-dh"),y.sec.style.removeProperty("--ccs-hd")}}let pi=matchMedia("(prefers-reduced-motion: reduce)"),Le={D:420,E:"cubic-bezier(.22, .68, .26, 1)"},Xn=(g,y)=>`translate(${g.toFixed(1)}px, 0px) scale(${y.toFixed(4)})`,Oi=Xn(0,1),Fn=g=>Xn(-.5*g.karty[0].offsetWidth,.92);function Vs(g,y){let C=getComputedStyle(g.sec),q=he(y,1,3),ht=parseFloat(C.getPropertyValue("--ccs-zx"+q))||0,ot=parseFloat(C.getPropertyValue("--ccs-zs"+q))||1,bt=g.karty[0].offsetWidth;return Xn(ht+(1-ot)*bt,ot)}let Be=new Map;function ti(g){let y=Be.get(g);if(Be.delete(g),y)for(let C of y)C.cancel()}function Hs(g,y,C){let q=C>y,ht=g.karty[y],ot=g.karty[C],bt=new Map;for(let cn of Be.get(g)||[]){let fn=cn.effect&&cn.effect.target;if(fn&&!bt.has(fn)){let ai=getComputedStyle(fn);bt.set(fn,[ai.transform,+ai.opacity])}}let ge=cn=>cn===0?Oi:cn<0?Fn(g):Vs(g,cn),Te=g.karty.map((cn,fn)=>ge(fn-y));if(ti(g),g.sec.classList.contains("ccs-napoveda")&&g.sec.classList.remove("ccs-napoveda"),g.i=C,Oe(g),pi.matches||!ot.animate)return;let mn=[],Ue="visible",en=(cn,fn,ai)=>{let pn=bt.get(cn);return pn?[pn[0]!=="none"?pn[0]:Oi,pn[1]]:[Te[fn],ai]},wi=(cn,fn,ai)=>{mn.push(cn.animate(fn,{duration:Le.D,easing:Le.E,fill:"backwards",...ai}))};g.karty.forEach((cn,fn)=>{let ai=fn-y,pn=fn-C;if(ai<0&&pn<0)return;let[qn,nn]=en(cn,fn,ai<0?0:1);cn===ht&&q?wi(cn,[{transform:qn,opacity:nn,visibility:Ue},{opacity:nn,offset:.4,visibility:Ue},{transform:Fn(g),opacity:0,visibility:Ue}]):cn===ot&&!q?wi(cn,[{transform:qn,opacity:nn,visibility:Ue},{opacity:1,offset:.5},{transform:Oi,opacity:1}]):pn<0?wi(cn,[{transform:qn,opacity:nn,visibility:Ue},{transform:qn,opacity:0,visibility:Ue}],{duration:Le.D*.5,easing:"linear"}):ai<0?wi(cn,[{transform:ge(pn),opacity:0},{transform:ge(pn),opacity:1}],{duration:Le.D*.6,delay:Le.D*.25,easing:"linear"}):wi(cn,[{transform:qn,opacity:nn},{transform:ge(pn),opacity:1}])}),Be.set(g,mn),Promise.all(mn.map(cn=>cn.finished)).then(()=>{Be.get(g)===mn&&Be.delete(g)},()=>{})}let Mn={c:null,t:0};function Fi(g){let y=Mn.c;if(!y)return;let C=z[qe];if(!C||C.c!==y||y.i!==0||!tn){Mn.c=null;return}if(Nt.on||Be.has(y)||X.on||X.busy){Mn.t=g;return}g-Mn.t<350||(Mn.c=null,!pi.matches&&(y.sec.classList.contains("ccs-napoveda")&&(y.sec.classList.remove("ccs-napoveda"),y.sec.offsetWidth),y.sec.classList.add("ccs-napoveda"),clearTimeout(y.napT),y.napT=setTimeout(()=>y.sec.classList.remove("ccs-napoveda"),1600)))}function In(g,y,{anim:C=!0}={}){if(y=he(y,0,g.karty.length-1),y===g.i)return!1;let q=g.karty[g.i],ht=q.contains(document.activeElement);C&&tn?Hs(g,g.i,y):(ti(g),g.sec.classList.contains("ccs-napoveda")&&g.sec.classList.remove("ccs-napoveda"),g.i=y,Oe(g)),C&&$&&ed();let ot=g.karty[y];if(ht&&(ot.hasAttribute("tabindex")||ot.setAttribute("tabindex","-1"),ot.focus({preventScroll:!0})),ot.scrollTop&&(ot.scrollTop=0),xr(ot),tn&&!$&&!Nt.on&&ps){let bt=z.findIndex(ge=>ge.c===g);if(bt===qe){let ge=Pt()[bt];scrollY>ge.lo+2&&Ei(ge.lo,.45,!0)}}return Me=!0,R=!0,!0}function Gs(g){let y=z[qe],C=z[g];return qe=g,y&&y.akt&&y.akt.classList.remove("ccs-aktivni"),C&&C.akt&&C.akt.classList.add("ccs-aktivni"),i.classList.toggle("ccs-v-kamdal",!!C&&C.typ==="kamdal"),y}function Zu(g){let y=Gs(g),C=z[g];if(Bs=!!C&&C.typ==="cesta",Bs){let ot=C.c.vstup??0;C.c.vstup=null,In(C.c,ot,{anim:!1}),Mn.c=C.c,Mn.t=performance.now()}if(C)for(let ot of C.el.querySelectorAll(".ccs-karta"))ot.scrollTop&&(ot.scrollTop=0),xr(ot);let q=y&&W(y),ht=W(C);q&&q.reg===ht.reg&&Math.abs(ht.SQ-q.SQ)>1&&(ks=!0)}i.addEventListener("click",g=>{let y=g.target instanceof Element&&g.target.closest(".ccs-sip");if(!y||!tn||qi)return;let C=it.find(q=>q.ovl&&q.ovl.contains(y));C&&In(C,C.i+(y.classList.contains("ccs-sip-l")?-1:1))}),Zt.addEventListener("click",g=>{let y=g.target instanceof Element&&g.target.closest("[data-ccs-misto]"),C=z[qe];if(!y||!tn||!C||C.typ!=="cesta")return;let q=C.c.karty.findIndex(ht=>ht.dataset.misto===y.dataset.ccsMisto);q>0&&In(C.c,q)});let $u=()=>{let g=z[qe];return!qi&&!!at&&!!g&&g.typ==="prehled"&&at.flyU<.2&&!X.on},Ju=g=>{let y=g.target instanceof Element&&g.target.closest(".ccs-m-rp[data-ccs-region]");if(y)return y.dataset.ccsRegion;let C=zt.getBoundingClientRect();return at.regionNa(g.clientX-C.left,g.clientY-C.top)};zt.addEventListener("click",g=>{if(g.button!==0||!$u())return;let y=p.find(C=>C.id===Ju(g));y&&(i.dispatchEvent(new CustomEvent("ccs-akce")),tn?Yc(y.karta):qc(y.karta))}),zt.addEventListener("mousemove",g=>{let y=$u()&&Ju(g)?"pointer":"";zt.style.cursor!==y&&(zt.style.cursor=y)},{passive:!0});let kp=t(n.querySelector('[data-popisek="cist"]')),po=[...i.querySelectorAll(".ccs-region .ccs-karta")],ju=24;function xr(g){let y=tn&&!g.dataset.ccsZa&&g.scrollHeight-g.scrollTop-g.clientHeight>ju;y!==g.classList.contains("ccs-vic")&&g.classList.toggle("ccs-vic",y);let C=y&&g.querySelector(":scope > .ccs-rg-hlava"),q=!!C&&C.getBoundingClientRect().bottom>g.getBoundingClientRect().bottom-30;q!==g.classList.contains("ccs-cist-tma")&&g.classList.toggle("ccs-cist-tma",q)}for(let g of po){let y=Fe("button",{type:"button",class:"ccs-cist","aria-label":kp,html:"<span>"+Go("dolu",14,"currentColor",2.4)+"</span>"});y.addEventListener("click",C=>{C.stopPropagation(),g.scrollBy({top:g.clientHeight*.75,behavior:"smooth"})}),g.append(y),g.addEventListener("scroll",()=>{g._st=performance.now(),xr(g)},{passive:!0})}i.addEventListener("click",()=>{tn&&(requestAnimationFrame(()=>po.forEach(xr)),setTimeout(()=>po.forEach(xr),450))});let Qu=g=>tn&&g instanceof Element?g.closest(".ccs-svet .ccs-karta:not([data-ccs-za])"):null,Xc=(g,y)=>!!g&&(y>0?g.scrollHeight-g.scrollTop-g.clientHeight>ju:g.scrollTop>2),zp=()=>{let g=z[qe];return!g||!tn?null:g.typ==="cesta"?g.c.karty[g.c.i]:g.akt&&g.akt.matches(".ccs-karta")?g.akt:null},td=!1,ed=()=>{td||(td=!0,i.classList.add("ccs-swiped"))},Ws=null,mo=!1,Yo=-1,Vp=(g,y,C)=>{let{i:q,ve:ht}=Yt(g,y),ot=g.length;if(ht){let bt=q+C;return bt>=0&&bt<ot}return C>0?q<ot:q>0};function Hp(g){if(Nt.on){g===Nt.dir&&(performance.now()-Nt.t0)/Nt.D>.5&&(Nt.fronta=g);return}$o(g,scrollY,Pt(),!0,0)}i.addEventListener("touchstart",g=>{if(Ws=null,!$||!tn||!go()||g.touches.length!==1||!(g.target instanceof Element))return;let y=g.touches[0];Ws={x:y.clientX,y:y.clientY,t0:performance.now(),sc:Qu(g.target),druh:"",hotovo:!1}},{passive:!0}),i.addEventListener("touchmove",g=>{let y=Ws;if(!y)return;if(g.touches.length!==1){Ws=null;return}let C=g.touches[0],q=C.clientX-y.x,ht=C.clientY-y.y,ot=Math.abs(q),bt=Math.abs(ht);if(!y.druh){if(Math.max(ot,bt)<6)return;ot>bt?y.druh="strana":(y.dir=ht<0?1:-1,y.druh=Xc(y.sc,y.dir)?"text":Vp(Pt(),Nt.on?Nt.p1:scrollY,y.dir)?"patro":"web")}if(!(y.druh==="text"||y.druh==="web")&&(g.cancelable&&g.preventDefault(),!y.hotovo))if(y.druh==="strana"&&ot>=50&&ot>1.3*bt){y.hotovo=!0;let ge=z[qe];ge&&ge.typ==="cesta"&&In(ge.c,ge.c.i+(q<0?1:-1))!==!1&&ed()}else y.druh==="patro"&&bt>=50&&bt>1.3*ot&&(y.hotovo=!0,mo=!0,y.sc&&y.sc._st>y.t0-450||Hp(y.dir))},{passive:!1}),i.addEventListener("touchend",()=>{Ws=null,mo=!1},{passive:!0}),i.addEventListener("touchcancel",()=>{Ws=null},{passive:!0});let ds=null;i.addEventListener("touchstart",g=>{let y=tn&&!$&&g.touches.length===1&&g.target instanceof Element&&g.target.closest("section.ccs-cesta"),C=y&&it.find(q=>q.sec===y);ds=C?{c:C,x:g.touches[0].clientX,y:g.touches[0].clientY}:null},{passive:!0}),i.addEventListener("touchend",g=>{if(!ds)return;let y=g.changedTouches[0],C=y.clientX-ds.x,q=y.clientY-ds.y;Math.abs(C)>50&&Math.abs(C)>1.6*Math.abs(q)&&In(ds.c,ds.c.i+(C<0?1:-1)),ds=null},{passive:!0});let _r=c&&{domu:c.querySelector(".ccs-menu-domu"),domuOn:!1,pol:p.map(g=>{let y=c.querySelector(`li[data-region="${g.id}"]`),C=y&&y.querySelector(".ccs-menu-b");return C?{R:g,a:C,bar:y.querySelector(".ccs-menu-pr i"),on:!1,p:-1}:null}).filter(Boolean)},nd=(g,y)=>{y?g.setAttribute("aria-current","true"):g.removeAttribute("aria-current")};function Gp(g){if(!_r)return;let y=p[ee],C=ee===0&&g===0;_r.domu&&C!==_r.domuOn&&(_r.domuOn=C,nd(_r.domu,C));for(let q of _r.pol){let ht=!C&&q.R===y;if(ht!==q.on&&(q.on=ht,nd(q.a,ht)),ht&&q.bar){let ot=he((g-1)/Math.max(1,y.KARTY.length-1));Math.abs(ot-q.p)>.001&&(q.p=ot,q.bar.style.transform=`scaleX(${ot.toFixed(3)})`)}}}let id=g=>{let y=g&&i.querySelector("#"+CSS.escape(g));return y&&y.matches(".ccs-region")&&y.querySelector(".ccs-karta-region")||y},sd=g=>{g.hasAttribute("tabindex")||g.setAttribute("tabindex","-1"),g.focus({preventScroll:!0})};function qc(g){Nt.on=!1,Nt.fronta=0,Xs(Wp(g,parseFloat(getComputedStyle(g).scrollMarginTop)||0)),Nt.st=null,Nt.yk=-1,sd(g)}function Yc(g,y=!1){let C=z.findIndex(bt=>bt.el.contains(g));if(C<0){qc(g);return}let q=z[C],ht=Pt(),ot=Xt(ht,Nt.on?Nt.p1:scrollY);if(Nt.fronta=0,q.typ==="cesta"){let bt=Math.max(0,q.c.karty.indexOf(g));C===qe?In(q.c,bt):q.c.vstup=bt}C===ot?!Nt.on&&(scrollY<ht[C].lo-2||scrollY>ht[C].hi+2)&&Ei(ht[C].lo,.5,!0):!y&&Math.abs(C-ot)===1&&go()&&($||!vr)?(Re.used=!0,Ei(ht[C].lo,pe(ht,ot,C),!1)):(Nt.on=!1,Xs(ht[C].lo),Nt.st=ht[C].lo,Nt.yk=-1),Me=!0,requestAnimationFrame(()=>requestAnimationFrame(()=>sd(g.inert&&q.typ==="cesta"?q.el:g)))}if(i.addEventListener("click",g=>{if(qi||g.defaultPrevented||g.button!==0||g.metaKey||g.ctrlKey||g.shiftKey||g.altKey)return;let y=g.target.closest('a[href^="#ccs-"]');if(!y||!i.contains(y))return;let C=id(decodeURIComponent(y.getAttribute("href").slice(1)));if(!C)return;g.preventDefault(),tn?Yc(C):qc(C);let q=y.closest(".ccs-menu-reg");q&&q.classList.add("ccs-menu-zavri")}),c)for(let g of c.querySelectorAll(".ccs-menu-reg"))g.addEventListener("mouseleave",()=>g.classList.remove("ccs-menu-zavri")),g.addEventListener("focusout",y=>{g.contains(y.relatedTarget)||g.classList.remove("ccs-menu-zavri")});let Nt={on:!1,p0:0,p1:0,t0:0,D:1,dobeh:!1,set:0,end:0,st:null,ts:0,yk:-1,est:0,dir:0,fronta:0},Re={t:-1e9,dir:0,r:[],peak:0,pad:!1,t0:0,used:!0,pix:!1},fs={od:-1e9,do:-1e9},Wp=(g,y)=>Math.round(scrollY+g.getBoundingClientRect().top-y),Ko=()=>Math.max(12,.03*innerHeight);function rd(g,y){let C=Math.abs(g),q=Math.sign(g),ht=y-Re.t,ot=C/Math.max(8,Math.min(ht,100)),bt=Re.r,ge=Re.t<fs.do&&y>fs.od&&fs.od-Re.t<250,Te=ht>200&&!ge||q!==Re.dir;if(!Te&&Re.pad&&y-Re.t0>250&&C>=10){let mn=bt[bt.length-1]||0,Ue=bt[bt.length-2]||0,en=bt[bt.length-3]||Ue;ot>mn&&mn>Ue&&ot>=1.8*Math.min(mn,Ue,en)&&(Te=!0)}return Te&&(Re.r=[],Re.peak=0,Re.pad=!1,Re.t0=y,Re.used=!1,Re.pix=!1),Re.t=y,Re.dir=q,Re.r.push(ot),Re.r.length>6&&Re.r.shift(),ot>Re.peak?Re.peak=ot:ot<.6*Re.peak&&(Re.pad=!0),Te}let vr=Yu&&!matchMedia("(any-pointer: fine)").matches,Zo=g=>{vr=g,i.classList.contains("ccs-ruka")!==g&&i.classList.toggle("ccs-ruka",g)};Zo(vr),addEventListener("touchstart",()=>{Zo(!0),mo=!1},{passive:!0,capture:!0}),addEventListener("pointerdown",g=>Zo(g.pointerType==="touch"),{passive:!0,capture:!0});for(let g of["wheel","keydown"])addEventListener(g,()=>Zo(!1),{passive:!0,capture:!0});let go=()=>ps&&!qi,Xs=g=>{try{scrollTo({top:g,behavior:"instant"})}catch{scrollTo(0,g)}};function Ei(g,y,C){let q=scrollY;if(g=Math.round(g),Nt.dir=Math.sign(g-q),Math.abs(g-q)<2){Xs(g),Nt.on=!1,Nt.end=performance.now(),Nt.st=g;return}Object.assign(Nt,{on:!0,p0:q,p1:g,t0:performance.now(),D:y*1e3,dobeh:C,set:q}),Me=!0}function Xp(g){if(Math.abs(scrollY-Nt.set)>60&&!(vr&&mo)){Nt.on=!1,Nt.fronta=0,Me=!0;return}let y=he((g-Nt.t0)/Nt.D),C=Nt.dobeh?1-(1-y)**3:Fs(y);if(Nt.set=Math.round(yn(Nt.p0,Nt.p1,C)),Xs(Nt.set),Me=!0,y>=1){Nt.on=!1,Nt.end=g,Nt.st=Nt.p1;let q=Nt.fronta;Nt.fronta=0,q&&go()&&$o(q,scrollY,Pt(),!0,0)}}function Kc(g,y,C){return y?(Nt.est=(Re.r.length<=1?g:y>0?Math.max(Nt.est,g):Math.min(Nt.est,g))+y,(y>0?Nt.est<C:Nt.est>C)?(Re.pix=!0,!1):(Re.used=!0,Ei(C,he(.2+.5*Math.abs(C-g)/innerHeight,.25,.6),!0),!0)):!1}function $o(g,y,C,q,ht,ot=!1){if(!q)return!0;let bt=Ko(),ge=C.length,{i:Te,ve:mn}=Yt(C,y);if(mn){let Ue=C[Te];if(g>0?y>=Ue.B-bt:y<=Ue.A+bt){let en=Te+g;return en<0||en>=ge?!1:ot&&Re.pix?(Re.used=!0,Ei(g>0?Ue.B:Ue.A,.25,!0),!0):(Re.used=!0,Ei(C[en].lo,pe(C,Te,en),!1),!0)}return Kc(y,ht,g>0?Ue.B:Ue.A)}if(g>0){if(Te>=ge)return!1;if(Te===0)return Kc(y,ht,C[0].lo)}else{if(Te===0)return!1;if(Te>=ge)return Kc(y,ht,C[ge-1].hi)}return Re.used=!0,Ei(g>0?C[Te].lo:C[Te-1].hi,.6,!0),!0}let Jo={t:-1e9,dir:0,r:[],peak:0,pad:!1,t0:0,used:!0,pix:!1},jo=0;function qp(g,y){let C={...Re};Object.assign(Re,Jo);try{return rd(g,y)}finally{Object.assign(Jo,Re),Object.assign(Re,C)}}function Yp(g){let y=z[qe];if(!tn||!y||y.typ!=="cesta")return!1;g.preventDefault();let C=g.deltaX*(g.deltaMode===1?33:g.deltaMode===2?innerWidth:1);return qp(C,g.timeStamp||performance.now())&&(jo=0),jo+=C,!Jo.used&&!Nt.on&&Math.abs(jo)>=24&&(Jo.used=!0,In(y.c,y.c.i+Math.sign(jo))),!0}i.addEventListener("wheel",g=>{if(!go()||g.ctrlKey)return;if(Math.abs(g.deltaX)>Math.abs(g.deltaY)){Yp(g);return}let y=g.deltaY*(g.deltaMode===1?33:g.deltaMode===2?innerHeight:1),C=Math.sign(y);if(!C)return;let q=performance.now();q-qs>250&&q-fs.do>50&&(fs.od=qs,fs.do=q);let ht=rd(y,g.timeStamp||q);if(Nt.ts=q,Nt.on){g.preventDefault(),ht&&(Re.used=!0,C===Nt.dir&&(q-Nt.t0)/Nt.D>.5&&(Nt.fronta=C));return}if(!Re.used&&Xc(Qu(g.target),C)){Re.pix=!0;return}$o(C,scrollY,Pt(),!Re.used,y,!0)&&g.preventDefault()},{passive:!1}),document.addEventListener("keydown",g=>{if(!go()||g.defaultPrevented||g.altKey||g.ctrlKey||g.metaKey)return;let y=g.key,C=g.target instanceof Element?g.target:null;if(C&&C.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])'))return;let q=0,ht=0;if(y==="ArrowDown"||y==="PageDown"||y===" "&&!g.shiftKey)q=1;else if(y==="ArrowUp"||y==="PageUp"||y===" "&&g.shiftKey)q=-1;else if(y==="ArrowRight"||y==="ArrowLeft")ht=y==="ArrowRight"?1:-1;else return;if(y===" "&&C&&C.closest('button, summary, [role="button"]'))return;let ot=Pt(),bt=Nt.on?Nt.p1:scrollY,ge=Ko();if(bt<ot[0].lo-ge||bt>ot[ot.length-1].hi+ge)return;if(ht){let en=z[qe];tn&&en&&en.typ==="cesta"&&(g.preventDefault(),In(en.c,en.c.i+ht));return}if(Nt.on){g.preventDefault(),q===Nt.dir&&(performance.now()-Nt.t0)/Nt.D>.5&&(Nt.fronta=q);return}{let en=zp();if(Xc(en,q)){g.preventDefault(),en.scrollBy({top:q*(y==="ArrowDown"||y==="ArrowUp"?100:en.clientHeight*.75),behavior:"smooth"});return}}let{i:Te,ve:mn}=Yt(ot,bt),Ue=ot[Te];if(mn&&(q>0?bt<Ue.B-ge:bt>Ue.A+ge)){g.preventDefault();let en=y==="ArrowDown"||y==="ArrowUp"?100:.85*(innerHeight-K);Ei(q>0?Math.min(Ue.B,bt+en):Math.max(Ue.A,bt-en),.35,!0);return}$o(q,bt,ot,!0,0)&&g.preventDefault()});function Kp(g){if(g-Nt.ts<180)return;let y=Math.round(scrollY);if(y===Nt.yk)return;Nt.yk=y;let C=Pt(),q=Ko(),{i:ht,ve:ot}=Yt(C,y);if(vr&&mo&&Nt.st!==null){let en=C[Xt(C,Nt.st)];if(y<en.lo-q||y>en.hi+q){Ei(en.lo,.5,!0);return}}if(ot||ht===0||ht>=C.length){Nt.st=y;return}let bt=C[ht-1],ge=C[ht],Te=Nt.st,mn=Te!==null&&Te<=bt.hi+q,Ue=Te!==null&&Te>=ge.lo-q;mn||Ue?Ei(mn?ge.lo:bt.hi,pe(C,ht-1,ht),!1):Ei(y-bt.hi<ge.lo-y?bt.hi:ge.lo,.5,!0)}let Qo=0,Zc=null,$c=!1,Jc=-1;function Zp(){ue.step(Qo),!$c&&ue.ready&&($c=!0,i.classList.add("ccs-krystaly"));let g=Qo<.9;g!==Zc&&(Zc=g,i.classList.toggle("ccs-v-uvodu",g));let y=+(1-ie(.04,.3,Qo)).toFixed(3);if(y!==Jc){Jc=y;for(let C of a)C.style.opacity=y,C.style.visibility=y>0?"":"hidden"}}let $p=()=>!Nt.on&&!X.on&&!X.busy&&!!at&&at.stoji,ps=!1,ta=0,qs=performance.now();function od(g){if(!ps)return;ta=requestAnimationFrame(od),g-qs>250&&(fs.od=qs,fs.do=g),ut=g-qs;let y=Math.min(.05,ut/1e3);if(qs=g,X.on&&!X.ceka&&!X.busy&&(X.el+=Qt()),Nt.on?Xp(g):($||!vr)&&Kp(g),Fi(g),Me){Me=!1;{let ht=Pt(),ot=Xt(ht,Nt.on?Nt.p1:scrollY);ot!==qe&&Zu(ot);let bt=W(z[ot]);ee=bt.reg,ee===at.idx&&(Xe=bt.SQ,ln=bt.KD),Gp(bt.SQ),ue&&!$&&z[0].typ==="uvod"&&ht.length>1&&(Qo=he((scrollY-ht[0].lo)/Math.max(1,ht[1].lo-ht[0].lo)))}at&&at.flyU<.2&&(R=!0)}if(ue&&!$&&Zp(),X.busy)return;X.on?ee===at.idx&&ho(g):ee!==at.idx&&!(p[ee].chyba>g)&&lo(g);let C=0;at.frame(g,y);let q=0;ln&&!X.on&&at.klid&&g-Nt.ts>600&&Wc(),X.snap===1&&(X.snap=2,mr(),setTimeout(qo,0))}let xo=(()=>{let g=location.hash&&decodeURIComponent(location.hash.slice(1)),y=g&&g.startsWith("ccs-")?id(g):null;if(y){let q=y.getBoundingClientRect();if(q.bottom>K&&q.top<innerHeight)return{el:y,odkaz:!0}}if(scrollY<4)return null;let C=[...i.querySelectorAll(".ccs-uvod, .ccs-prehled, .ccs-karta")].find(q=>q.getBoundingClientRect().bottom>K+1);return C?{el:C,y:C.getBoundingClientRect().top}:null})(),jc=Fe("div",{class:"ccs-svet-obsah"});(r||s).before(xt);let Qc=(g,y)=>{let C=Fe("div",{class:"ccs-patro ccs-patro-"+y});return g.before(C),C.append(g),C},ad=Qc(s,"prehled");r&&z.push({el:r,akt:r,typ:"uvod"}),z.push({el:ad,akt:s,typ:"prehled"});for(let g of p){z.push({el:Qc(g.karta,"region"),akt:g.karta,typ:"region",R:g});let y=0;for(let C of g.CESTY){let q=C.sec.querySelector(".ccs-balicek-ovl");Object.assign(C,{R:g,base:y,karty:[C.karta,...C.mista],i:0,vstup:null,ovl:q,sipL:q&&q.querySelector(".ccs-sip-l"),sipR:q&&q.querySelector(".ccs-sip-r")}),y+=C.karty.length,it.push(C);for(let ht of C.karty)st.set(ht,C);Ie&&C.sec.append(Ie.cloneNode(!0)),z.push({el:C.sec,akt:C.sec,typ:"cesta",R:g,c:C})}g.BANDN=y,g.kamdal&&z.push({el:Qc(g.kamdal,"kamdal"),akt:g.kamdal,typ:"kamdal",R:g})}{let g=i.querySelector(".ccs-zaver");g&&z.push({el:g,akt:g,typ:"zaver"})}jc.append(...r?[r]:[],ad,n,...S),c&&xt.append(c),xt.append(zt,jc),$&&r&&xt.before(r),ue&&i.classList.add("ccs-v-uvodu"),i.classList.add("ccs-mapa-on");function Jp(g){if($=g,Nt.on=!1,Nt.fronta=0,r&&(g?xt.before(r):jc.prepend(r)),g){i.classList.remove("ccs-krystaly","ccs-v-uvodu"),Zc=null,$c=!1,Jc=-1;for(let y of a)y.style.opacity=y.style.visibility="";ue&&ue.step(1)}else!ue&&o&&(ue=qu(i,o,se));for(let y of po)y.scrollTop&&(y.scrollTop=0),y.classList.remove("ccs-vic","ccs-cist-tma");Ws=ds=null,Yo=qe,Gs(-1),Jt(!0),Bs=!1}function ea(){Ku()!==$&&Jp(!$),qt=Math.max(1,zt.clientWidth),U=Math.max(1,zt.clientHeight),K=parseFloat(getComputedStyle(zt).top)||0,ne=$?8:oe(qt),xt.style.setProperty("--ccs-ol",ne+"px");let g=!$||qe>=0&&(()=>{let y=Pt()[qe];return!!y&&scrollY>=y.lo-2&&scrollY<=y.hi+2})();if(l.style.setProperty("--ccs-vh",innerHeight+"px"),r){let y=r.getBoundingClientRect().top+scrollY,C=y<innerHeight*.4?innerHeight-Math.max(y,K):innerHeight-K;l.style.setProperty("--ccs-uvod-h",Math.round(Math.max($?400:480,C))+"px")}if($)be=null,Ze=8;else if(c){let y=c.getBoundingClientRect(),C=zt.getBoundingClientRect(),q=(parseFloat(getComputedStyle(c).top)||K)-K;be=[y.left-C.left,q,y.right-C.left,q+y.height],Ze=Math.round(be[3]+10)}if(H=$?U:0,xt.style.setProperty("--ccs-sl",re(qt)+"px"),xt.style.setProperty("--ccs-top",Ze+"px"),xt.style.setProperty("--ccs-volno",$t()+"px"),v.setSize(qt,U,!1),ue&&!$&&ue.layout(qt,U),at&&at.measure(),Pn(),g&&ps&&!Nt.on&&qe>=0){let y=Pt()[qe];y&&(scrollY<y.lo-2||scrollY>y.hi+2)&&(Xs(y.lo),Nt.st=y.lo)}if(Yo>=0){let y=Pt(),C=ps&&y[Yo];Yo=-1,C&&scrollY>=y[0].lo-2&&scrollY<=y[y.length-1].hi+2&&(Xs(C.lo),Nt.st=C.lo)}Me=!0,R=!0}let cd=new ResizeObserver(ea);if(cd.observe(zt),c&&cd.observe(c),Jt(!0),ea(),xo)if(xo.odkaz)Yc(xo.el,!0);else{scrollBy(0,xo.el.getBoundingClientRect().top-xo.y);let g=Pt();Xs(g[Xt(g,scrollY)].lo)}{{let y=Pt(),C=Xt(y,scrollY);Zu(C);let q=W(z[C]);ee=q.reg,Xe=q.SQ,ln=q.KD,ks=!1}let g=ee;try{let y=g===pt?Ht:await A(p[g]);at=bi(p[g],y),at.zahrat(),at.start(null)}catch(y){throw Gs(-1),Jt(!1),i.classList.remove("ccs-v-kamdal","ccs-krystaly","ccs-v-uvodu"),y}w(g),j(g)}let ld=()=>{Me=!0,Nt.ts=performance.now()};addEventListener("scroll",ld,{passive:!0}),addEventListener("resize",()=>{ld(),Ku()!==$?ea():requestAnimationFrame(ea)},{passive:!0}),document.fonts&&document.fonts.ready.then(()=>{R=!0,Pn()});let hd=!1,ud=()=>{let g=hd&&!document.hidden&&!qi;g!==ps&&(ps=g,g?(qs=performance.now(),R=!0,Me=!0,ta=requestAnimationFrame(od)):cancelAnimationFrame(ta))};new IntersectionObserver(g=>{hd=g[g.length-1].isIntersecting,ud()},{rootMargin:"100px 0px"}).observe(xt),document.addEventListener("visibilitychange",ud)}var mM="vzhuru-do-rakouska";var gM='a[href], button, summary, [role="button"], input, select, textarea, [data-ccs-misto]';function Fp(i){let t=i.dataset.embedId||mM,e=[...i.querySelectorAll(".ccs-prehled, .ccs-karta-region, .ccs-cesta, .ccs-kamdal")],n=e.length,s={},r=new Set,o=0,a=0,c=-1,l=0,h=!1,u=!1,f=()=>performance.now(),x=L=>Math.max(0,Math.round((f()-L)/100)/10),_=L=>{try{let j=window.dataLayer;j&&typeof j.push=="function"&&j.push({...L,embed_id:t})}catch{}},S=()=>{s.v||(s.v=1,o=f(),_({event:"cc_embed_view"}))},p=()=>{if(s.i)return;s.i=1,a=f();let L={event:"cc_embed_interact"};s.v&&(L.seconds_to_interact=x(o)),_(L)},d=()=>{if(s.c)return;s.c=1;let L={event:"cc_embed_complete"};s.i?L.seconds=x(a):s.v&&(L.seconds=x(o)),_(L)},I=()=>parseFloat(getComputedStyle(i).getPropertyValue("--cc-header-h"))||0;function P(L){let j=i.querySelector(".ccs-aktivni:is(.ccs-uvod, .ccs-prehled, .ccs-karta-region, .ccs-cesta, .ccs-kamdal, .ccs-zaver)");if(j)return e.indexOf(j);let K=L+(innerHeight-L)/2;for(let $=0;$<n;$++){let H=e[$].getBoundingClientRect();if(H.height>0&&H.top<=K&&H.bottom>K)return $}return-1}function T(){l=0;let L=P(I());if(L!==c){Z(L);return}L<0||r.has(L)||(r.add(L),_({event:"cc_embed_step",step:L+1,steps_total:n}),L===n-1&&(h=!0),h&&r.size>=3&&d())}function Z(L){c=L,clearTimeout(l),l=L>=0&&!r.has(L)?setTimeout(T,700):0}function O(){u=!1;let L=I(),j=innerHeight-L;if(j<=0)return;if(!s.v){let $=i.getBoundingClientRect();Math.min($.bottom,innerHeight)-Math.max($.top,L)>=.3*Math.min(j,$.height)&&S()}let K=P(L);K!==c&&Z(K)}let N=()=>{u||(u=!0,requestAnimationFrame(O))};addEventListener("scroll",N,{passive:!0}),addEventListener("resize",N,{passive:!0}),document.readyState==="complete"?N():addEventListener("load",N,{once:!0}),N();let k=null,A=L=>{if(L.type==="pointerdown"&&(k=L.pointerType==="mouse"?null:[L.clientX,L.clientY]),s.i||!(L.target instanceof Element))return;let j=L.target.closest(gM);!j||!i.contains(j)||L.type==="keydown"&&!(L.key==="Enter"||L.key===" "&&!j.matches("a[href]"))||L.type==="pointerdown"&&(L.pointerType!=="mouse"||L.button)||L.type==="pointerup"&&L.pointerType!=="mouse"&&k&&Math.hypot(L.clientX-k[0],L.clientY-k[1])>10||p()};for(let L of["pointerdown","pointerup","click","keydown"])i.addEventListener(L,A,!0);i.addEventListener("ccs-akce",p);let w=L=>{if(L.type==="auxclick"&&L.button!==1)return;let j=L.target instanceof Element&&L.target.closest("a[href]");if(!j||!i.contains(j))return;let K;try{K=new URL(j.href,location.href)}catch{return}!/^https?:$/.test(K.protocol)||K.host===location.host||(p(),_({event:"cc_embed_link",link_url:K.href}))};i.addEventListener("click",w,!0),i.addEventListener("auxclick",w,!0)}var Bp=document.querySelector(".cc-special");Bp&&xM(Bp);function xM(i){i.classList.add("ccs-js"),MM(i),SM(i),yM(i),bM(i),EM(i);try{Fp(i)}catch(t){console.error("Vzh\u016Fru do Rakouska: m\u011B\u0159en\xED se nespustilo",t)}_M(()=>{vM()&&Op(i).catch(t=>{console.error("Vzh\u016Fru do Rakouska: mapa se nespustila",t),i.classList.remove("ccs-mapa-on")})})}function _M(i){let t=()=>typeof requestIdleCallback=="function"?requestIdleCallback(i,{timeout:2e3}):setTimeout(i,200);document.readyState==="complete"?t():addEventListener("load",t,{once:!0})}function vM(){if(matchMedia("(prefers-reduced-motion: reduce)").matches||typeof createImageBitmap!="function")return!1;try{let i=document.createElement("canvas").getContext("webgl2");if(!i)return!1;let t=i.getExtension("WEBGL_lose_context");return t&&t.loseContext(),!0}catch{return!1}}function yM(i){let t=[...i.querySelectorAll(".ccs-cisla")];if(!t.length)return;let e=s=>{s.classList.remove("ccs-cisla-2");let r=[...s.querySelectorAll("li > span")].some(o=>o.offsetHeight>parseFloat(getComputedStyle(o).lineHeight)*1.5);s.classList.toggle("ccs-cisla-2",r)},n=()=>t.forEach(e);if(n(),document.fonts&&document.fonts.ready.then(n),"ResizeObserver"in window){let s=new WeakMap,r=new ResizeObserver(o=>{for(let a of o){let c=Math.round(a.contentRect.width);s.get(a.target)!==c&&(s.set(a.target,c),e(a.target))}});t.forEach(o=>r.observe(o))}else addEventListener("resize",n,{passive:!0})}function MM(i){for(let t of i.querySelectorAll("[data-ccs-sbalit]")){let e=t.querySelector(".ccs-box-t"),n=t.querySelector(".ccs-sbal-tx");if(!e||!n||!n.id)continue;let s=document.createElement("span");s.className="ccs-sbal-sip",s.setAttribute("aria-hidden","true"),s.innerHTML='<svg class="ccs-ik" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6"/></svg>',t.append(s),t.classList.add("ccs-sbal"),e.tabIndex=0,e.setAttribute("role","button"),e.setAttribute("aria-expanded","false"),e.setAttribute("aria-controls",n.id);let r=()=>{let o=!t.classList.contains("ccs-otevreno");n.style.maxHeight=n.offsetHeight+"px",t.classList.toggle("ccs-otevreno",o),e.setAttribute("aria-expanded",String(o)),n.offsetHeight,n.style.maxHeight=o?n.scrollHeight+"px":""};t.addEventListener("click",o=>{o.target.closest("a")||r()}),e.addEventListener("keydown",o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),o.stopPropagation(),r())})}}function SM(i){for(let t of i.querySelectorAll("a[data-ccs-video]"))t.setAttribute("aria-expanded","false"),t.addEventListener("click",e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;e.preventDefault();let n=t.nextElementSibling;if(n&&n.classList.contains("ccs-video")){n.remove(),t.setAttribute("aria-expanded","false");return}let s=document.createElement("div");s.className="ccs-video";let r=document.createElement("iframe");r.src=t.dataset.ccsVideo,r.title=t.textContent.trim(),r.loading="lazy",r.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",r.allowFullscreen=!0,r.referrerPolicy="strict-origin-when-cross-origin",s.append(r),t.after(s),t.setAttribute("aria-expanded","true")})}function bM(i){if(!("MutationObserver"in window)||!("IntersectionObserver"in window))return;let t=matchMedia("(prefers-reduced-motion: reduce)"),e=new WeakMap,n=new WeakSet,s=c=>c.classList.contains("ccs-aktivni"),r=c=>{if(n.has(c)||c.classList.contains("ccs-dl-hop")||!s(c)||!e.get(c)||t.matches)return;let l=c.querySelector(".ccs-dve"),h=performance.now(),u=null,f=0,x=h;n.add(c);let _=S=>{if(!s(c)||!e.get(c)){n.delete(c);return}let p=l.getBoundingClientRect().top;if(u!==null&&Math.abs(p-u)<.5?f++:(f=0,x=S),u=p,(f<2||S-x<120)&&S-h<4e3){requestAnimationFrame(_);return}n.delete(c),c.classList.add("ccs-dl-hop")};requestAnimationFrame(_)},o=new IntersectionObserver(c=>{for(let l of c){let h=l.target.closest(".ccs-karta-region");e.set(h,l.intersectionRatio>=.95),r(h)}},{threshold:[0,.95]}),a=new MutationObserver(c=>{for(let l of c){let h=l.target;s(h)?r(h):h.classList.contains("ccs-dl-hop")&&h.classList.remove("ccs-dl-hop")}});for(let c of i.querySelectorAll("article.ccs-karta-region")){let l=c.querySelector(".ccs-dve");!l||!l.querySelector("a.ccs-dlazdice")||(o.observe(l),a.observe(c,{attributes:!0,attributeFilter:["class"]}))}}function EM(i){let t=i.querySelector(".ccs-uvod-foto"),e=i.querySelector(".ccs-uvod-box"),n=i.querySelector(".ccs-uvod");if(!t||!e||!n||!t.querySelector(".ccs-kredit")||!("ResizeObserver"in window))return;let s=matchMedia("(max-width: 719px)"),r=()=>{if(!s.matches){t.style.removeProperty("--ccs-kr-b");return}let a=t.getBoundingClientRect(),c=e.getBoundingClientRect();a.height&&t.style.setProperty("--ccs-kr-b",Math.round(Math.max(10,Math.min(a.height-32,a.bottom-c.top+10)))+"px")},o=new ResizeObserver(r);o.observe(n),o.observe(e),s.addEventListener&&s.addEventListener("change",r),r()}
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
