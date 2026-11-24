(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vl="170",Qu=0,Zl=1,ed=2,Ch=1,td=2,Wn=3,pi=0,Bt=1,Dt=2,jn=0,ds=1,vt=2,Ql=3,ec=4,nd=5,Ai=100,id=101,sd=102,rd=103,od=104,ad=200,ld=201,cd=202,hd=203,ba=204,Ea=205,ud=206,dd=207,fd=208,pd=209,md=210,gd=211,xd=212,vd=213,_d=214,Ta=0,Aa=1,Ra=2,_s=3,Ca=4,Pa=5,La=6,Ia=7,Ph=0,yd=1,Md=2,di=0,Lh=1,Ih=2,Dh=3,_l=4,Sd=5,Uh=6,Nh=7,Fh=300,ys=301,Ms=302,Da=303,Ua=304,yo=306,sr=1e3,Pi=1001,Na=1002,vn=1003,wd=1004,vr=1005,Tn=1006,Lo=1007,Li=1008,Qn=1009,Oh=1010,kh=1011,rr=1012,yl=1013,Ui=1014,Yn=1015,$n=1016,Ml=1017,Sl=1018,Ss=1020,Bh=35902,zh=1021,Hh=1022,xn=1023,Vh=1024,Gh=1025,fs=1026,ws=1027,Wh=1028,wl=1029,Xh=1030,bl=1031,El=1033,to=33776,no=33777,io=33778,so=33779,Fa=35840,Oa=35841,ka=35842,Ba=35843,za=36196,Ha=37492,Va=37496,Ga=37808,Wa=37809,Xa=37810,Ya=37811,qa=37812,ja=37813,$a=37814,Ja=37815,Ka=37816,Za=37817,Qa=37818,el=37819,tl=37820,nl=37821,ro=36492,il=36494,sl=36495,Yh=36283,rl=36284,ol=36285,al=36286,bd=3200,Ed=3201,qh=0,Td=1,hi="",Zt="srgb",Rs="srgb-linear",Mo="linear",it="srgb",Vi=7680,tc=519,Ad=512,Rd=513,Cd=514,jh=515,Pd=516,Ld=517,Id=518,Dd=519,ll=35044,nc="300 es",qn=2e3,lo=2001;class Cs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ic=1234567;const Zs=Math.PI/180,or=180/Math.PI;function Rn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pt[i&255]+Pt[i>>8&255]+Pt[i>>16&255]+Pt[i>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[n&255]+Pt[n>>8&255]+Pt[n>>16&255]+Pt[n>>24&255]).toLowerCase()}function Tt(i,e,t){return Math.max(e,Math.min(t,i))}function Tl(i,e){return(i%e+e)%e}function Ud(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Nd(i,e,t){return i!==e?(t-i)/(e-i):0}function Qs(i,e,t){return(1-t)*i+t*e}function Fd(i,e,t,n){return Qs(i,e,1-Math.exp(-t*n))}function Od(i,e=1){return e-Math.abs(Tl(i,e*2)-e)}function kd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Bd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function zd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Hd(i,e){return i+Math.random()*(e-i)}function Vd(i){return i*(.5-Math.random())}function Gd(i){i!==void 0&&(ic=i);let e=ic+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wd(i){return i*Zs}function Xd(i){return i*or}function Yd(i){return(i&i-1)===0&&i!==0}function qd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function jd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $d(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),p=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*p,a*c);break;case"YZY":i.set(l*p,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*p,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function st(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const $s={DEG2RAD:Zs,RAD2DEG:or,generateUUID:Rn,clamp:Tt,euclideanModulo:Tl,mapLinear:Ud,inverseLerp:Nd,lerp:Qs,damp:Fd,pingpong:Od,smoothstep:kd,smootherstep:Bd,randInt:zd,randFloat:Hd,randFloatSpread:Vd,seededRandom:Gd,degToRad:Wd,radToDeg:Xd,isPowerOfTwo:Yd,ceilPowerOfTwo:qd,floorPowerOfTwo:jd,setQuaternionFromProperEuler:$d,normalize:st,denormalize:gn};class ie{constructor(e=0,t=0){ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Oe{constructor(e,t,n,s,r,o,a,l,c){Oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],p=n[2],f=n[5],g=n[8],x=s[0],m=s[3],d=s[6],v=s[1],y=s[4],_=s[7],P=s[2],A=s[5],R=s[8];return r[0]=o*x+a*v+l*P,r[3]=o*m+a*y+l*A,r[6]=o*d+a*_+l*R,r[1]=c*x+u*v+h*P,r[4]=c*m+u*y+h*A,r[7]=c*d+u*_+h*R,r[2]=p*x+f*v+g*P,r[5]=p*m+f*y+g*A,r[8]=p*d+f*_+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,p=a*l-u*r,f=c*r-o*l,g=t*h+n*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=p*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Io.makeScale(e,t)),this}rotate(e){return this.premultiply(Io.makeRotation(-e)),this}translate(e,t){return this.premultiply(Io.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Io=new Oe;function $h(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jd(){const i=co("canvas");return i.style.display="block",i}const sc={};function Js(i){i in sc||(sc[i]=!0,console.warn(i))}function Kd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Zd(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Qd(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const qe={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===it&&(i.r=Jn(i.r),i.g=Jn(i.g),i.b=Jn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===it&&(i.r=ps(i.r),i.g=ps(i.g),i.b=ps(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hi?Mo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const rc=[.64,.33,.3,.6,.15,.06],oc=[.2126,.7152,.0722],ac=[.3127,.329],lc=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cc=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qe.define({[Rs]:{primaries:rc,whitePoint:ac,transfer:Mo,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:oc,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:rc,whitePoint:ac,transfer:it,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:oc,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}});let Gi;class ef{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gi===void 0&&(Gi=co("canvas")),Gi.width=e.width,Gi.height=e.height;const n=Gi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Gi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=co("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Jn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Jn(t[n]/255)*255):t[n]=Jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let tf=0;class Jh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Rn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Do(s[o].image)):r.push(Do(s[o]))}else r=Do(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Do(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ef.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nf=0;class zt extends Cs{constructor(e=zt.DEFAULT_IMAGE,t=zt.DEFAULT_MAPPING,n=Pi,s=Pi,r=Tn,o=Li,a=xn,l=Qn,c=zt.DEFAULT_ANISOTROPY,u=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Rn(),this.name="",this.source=new Jh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sr:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sr:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=Fh;zt.DEFAULT_ANISOTROPY=1;class rt{constructor(e=0,t=0,n=0,s=1){rt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],p=l[1],f=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,_=(f+1)/2,P=(d+1)/2,A=(u+p)/4,R=(h+x)/4,L=(g+m)/4;return y>_&&y>P?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=R/n):_>P?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=L/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=R/r,s=L/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(p-u)*(p-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-x)/v,this.z=(p-u)/v,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sf extends Cs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new zt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Jh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _n extends sf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Kh extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class rf extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ps{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const p=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=p,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==p||c!==f||u!==g){let m=1-a;const d=l*p+c*f+u*g+h*x,v=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const P=Math.sqrt(y),A=Math.atan2(P,d*v);m=Math.sin(m*A)/P,a=Math.sin(a*A)/P}const _=a*v;if(l=l*m+p*_,c=c*m+f*_,u=u*m+g*_,h=h*m+x*_,m===1-a){const P=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=P,c*=P,u*=P,h*=P}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],p=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*f-c*p,e[t+1]=l*g+u*p+c*h-a*f,e[t+2]=c*g+u*f+a*p-l*h,e[t+3]=u*g-a*h-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),p=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*u*h+c*f*g,this._y=c*f*h-p*u*g,this._z=c*u*g+p*f*h,this._w=c*u*h-p*f*g;break;case"YXZ":this._x=p*u*h+c*f*g,this._y=c*f*h-p*u*g,this._z=c*u*g-p*f*h,this._w=c*u*h+p*f*g;break;case"ZXY":this._x=p*u*h-c*f*g,this._y=c*f*h+p*u*g,this._z=c*u*g+p*f*h,this._w=c*u*h-p*f*g;break;case"ZYX":this._x=p*u*h-c*f*g,this._y=c*f*h+p*u*g,this._z=c*u*g-p*f*h,this._w=c*u*h+p*f*g;break;case"YZX":this._x=p*u*h+c*f*g,this._y=c*f*h+p*u*g,this._z=c*u*g-p*f*h,this._w=c*u*h-p*f*g;break;case"XZY":this._x=p*u*h-c*f*g,this._y=c*f*h-p*u*g,this._z=c*u*g+p*f*h,this._w=c*u*h+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],p=n+a+h;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=o*h+this._w*p,this._x=n*h+this._x*p,this._y=s*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(e=0,t=0,n=0){E.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Uo.copy(this).projectOnVector(e),this.sub(Uo)}reflect(e){return this.sub(Uo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Uo=new E,hc=new Ps;class dr{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,dn):dn.fromBufferAttribute(r,o),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_r.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)),_r.applyMatrix4(e.matrixWorld),this.union(_r)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bs),yr.subVectors(this.max,Bs),Wi.subVectors(e.a,Bs),Xi.subVectors(e.b,Bs),Yi.subVectors(e.c,Bs),si.subVectors(Xi,Wi),ri.subVectors(Yi,Xi),vi.subVectors(Wi,Yi);let t=[0,-si.z,si.y,0,-ri.z,ri.y,0,-vi.z,vi.y,si.z,0,-si.x,ri.z,0,-ri.x,vi.z,0,-vi.x,-si.y,si.x,0,-ri.y,ri.x,0,-vi.y,vi.x,0];return!No(t,Wi,Xi,Yi,yr)||(t=[1,0,0,0,1,0,0,0,1],!No(t,Wi,Xi,Yi,yr))?!1:(Mr.crossVectors(si,ri),t=[Mr.x,Mr.y,Mr.z],No(t,Wi,Xi,Yi,yr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const On=[new E,new E,new E,new E,new E,new E,new E,new E],dn=new E,_r=new dr,Wi=new E,Xi=new E,Yi=new E,si=new E,ri=new E,vi=new E,Bs=new E,yr=new E,Mr=new E,_i=new E;function No(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_i.fromArray(i,r);const a=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),l=e.dot(_i),c=t.dot(_i),u=n.dot(_i);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const of=new dr,zs=new E,Fo=new E;class fr{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):of.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zs.subVectors(e,this.center);const t=zs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(zs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zs.copy(e.center).add(Fo)),this.expandByPoint(zs.copy(e.center).sub(Fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const kn=new E,Oo=new E,Sr=new E,oi=new E,ko=new E,wr=new E,Bo=new E;class Al{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Oo.copy(e).add(t).multiplyScalar(.5),Sr.copy(t).sub(e).normalize(),oi.copy(this.origin).sub(Oo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Sr),a=oi.dot(this.direction),l=-oi.dot(Sr),c=oi.lengthSq(),u=Math.abs(1-o*o);let h,p,f,g;if(u>0)if(h=o*l-a,p=o*a-l,g=r*u,h>=0)if(p>=-g)if(p<=g){const x=1/u;h*=x,p*=x,f=h*(h+o*p+2*a)+p*(o*h+p+2*l)+c}else p=r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*l)+c;else p=-r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*l)+c;else p<=-g?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+p*(p+2*l)+c):p<=g?(h=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+p*(p+2*l)+c);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Oo).addScaledVector(Sr,p),f}intersectSphere(e,t){kn.subVectors(e.center,this.origin);const n=kn.dot(this.direction),s=kn.dot(kn)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(a=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,s,r){ko.subVectors(t,e),wr.subVectors(n,e),Bo.crossVectors(ko,wr);let o=this.direction.dot(Bo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;oi.subVectors(this.origin,e);const l=a*this.direction.dot(wr.crossVectors(oi,wr));if(l<0)return null;const c=a*this.direction.dot(ko.cross(oi));if(c<0||l+c>o)return null;const u=-a*oi.dot(Bo);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ot{constructor(e,t,n,s,r,o,a,l,c,u,h,p,f,g,x,m){ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,p,f,g,x,m)}set(e,t,n,s,r,o,a,l,c,u,h,p,f,g,x,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=p,d[3]=f,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ot().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/qi.setFromMatrixColumn(e,0).length(),r=1/qi.setFromMatrixColumn(e,1).length(),o=1/qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const p=o*u,f=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=p-x*c,t[9]=-a*l,t[2]=x-p*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const p=l*u,f=l*h,g=c*u,x=c*h;t[0]=p+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+p*a,t[10]=o*l}else if(e.order==="ZXY"){const p=l*u,f=l*h,g=c*u,x=c*h;t[0]=p-x*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const p=o*u,f=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=p*c+x,t[1]=l*h,t[5]=x*c+p,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const p=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-p*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=p-x*h}else if(e.order==="XZY"){const p=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=p*h+x,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=x*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(af,e,lf)}lookAt(e,t,n){const s=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),ai.crossVectors(n,Jt),ai.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),ai.crossVectors(n,Jt)),ai.normalize(),br.crossVectors(Jt,ai),s[0]=ai.x,s[4]=br.x,s[8]=Jt.x,s[1]=ai.y,s[5]=br.y,s[9]=Jt.y,s[2]=ai.z,s[6]=br.z,s[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],p=n[9],f=n[13],g=n[2],x=n[6],m=n[10],d=n[14],v=n[3],y=n[7],_=n[11],P=n[15],A=s[0],R=s[4],L=s[8],b=s[12],S=s[1],T=s[5],D=s[9],k=s[13],X=s[2],q=s[6],Y=s[10],B=s[14],V=s[3],oe=s[7],ae=s[11],me=s[15];return r[0]=o*A+a*S+l*X+c*V,r[4]=o*R+a*T+l*q+c*oe,r[8]=o*L+a*D+l*Y+c*ae,r[12]=o*b+a*k+l*B+c*me,r[1]=u*A+h*S+p*X+f*V,r[5]=u*R+h*T+p*q+f*oe,r[9]=u*L+h*D+p*Y+f*ae,r[13]=u*b+h*k+p*B+f*me,r[2]=g*A+x*S+m*X+d*V,r[6]=g*R+x*T+m*q+d*oe,r[10]=g*L+x*D+m*Y+d*ae,r[14]=g*b+x*k+m*B+d*me,r[3]=v*A+y*S+_*X+P*V,r[7]=v*R+y*T+_*q+P*oe,r[11]=v*L+y*D+_*Y+P*ae,r[15]=v*b+y*k+_*B+P*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],p=e[10],f=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*l*h-s*c*h-r*a*p+n*c*p+s*a*f-n*l*f)+x*(+t*l*f-t*c*p+r*o*p-s*o*f+s*c*u-r*l*u)+m*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+d*(-s*a*u-t*l*h+t*a*p+s*o*h-n*o*p+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],p=e[10],f=e[11],g=e[12],x=e[13],m=e[14],d=e[15],v=h*m*c-x*p*c+x*l*f-a*m*f-h*l*d+a*p*d,y=g*p*c-u*m*c-g*l*f+o*m*f+u*l*d-o*p*d,_=u*x*c-g*h*c+g*a*f-o*x*f-u*a*d+o*h*d,P=g*h*l-u*x*l-g*a*p+o*x*p+u*a*m-o*h*m,A=t*v+n*y+s*_+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return e[0]=v*R,e[1]=(x*p*r-h*m*r-x*s*f+n*m*f+h*s*d-n*p*d)*R,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*d+n*l*d)*R,e[3]=(h*l*r-a*p*r-h*s*c+n*p*c+a*s*f-n*l*f)*R,e[4]=y*R,e[5]=(u*m*r-g*p*r+g*s*f-t*m*f-u*s*d+t*p*d)*R,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*d-t*l*d)*R,e[7]=(o*p*r-u*l*r+u*s*c-t*p*c-o*s*f+t*l*f)*R,e[8]=_*R,e[9]=(g*h*r-u*x*r-g*n*f+t*x*f+u*n*d-t*h*d)*R,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*d+t*a*d)*R,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*R,e[12]=P*R,e[13]=(u*x*s-g*h*s+g*n*p-t*x*p-u*n*m+t*h*m)*R,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*R,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*p+t*a*p)*R,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,p=r*c,f=r*u,g=r*h,x=o*u,m=o*h,d=a*h,v=l*c,y=l*u,_=l*h,P=n.x,A=n.y,R=n.z;return s[0]=(1-(x+d))*P,s[1]=(f+_)*P,s[2]=(g-y)*P,s[3]=0,s[4]=(f-_)*A,s[5]=(1-(p+d))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(g+y)*R,s[9]=(m-v)*R,s[10]=(1-(p+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=qi.set(s[0],s[1],s[2]).length();const o=qi.set(s[4],s[5],s[6]).length(),a=qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],fn.copy(this);const c=1/r,u=1/o,h=1/a;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=u,fn.elements[5]*=u,fn.elements[6]*=u,fn.elements[8]*=h,fn.elements[9]*=h,fn.elements[10]*=h,t.setFromRotationMatrix(fn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=qn){const l=this.elements,c=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s);let f,g;if(a===qn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===lo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=qn){const l=this.elements,c=1/(t-e),u=1/(n-s),h=1/(o-r),p=(t+e)*c,f=(n+s)*u;let g,x;if(a===qn)g=(o+r)*h,x=-2*h;else if(a===lo)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const qi=new E,fn=new ot,af=new E(0,0,0),lf=new E(1,1,1),ai=new E,br=new E,Jt=new E,uc=new ot,dc=new Ps;class In{constructor(e=0,t=0,n=0,s=In.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dc.setFromEuler(this),this.setFromQuaternion(dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class Zh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let cf=0;const fc=new E,ji=new Ps,Bn=new ot,Er=new E,Hs=new E,hf=new E,uf=new Ps,pc=new E(1,0,0),mc=new E(0,1,0),gc=new E(0,0,1),xc={type:"added"},df={type:"removed"},$i={type:"childadded",child:null},zo={type:"childremoved",child:null};class yt extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yt.DEFAULT_UP.clone();const e=new E,t=new In,n=new Ps,s=new E(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new Oe}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.multiply(ji),this}rotateOnWorldAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.premultiply(ji),this}rotateX(e){return this.rotateOnAxis(pc,e)}rotateY(e){return this.rotateOnAxis(mc,e)}rotateZ(e){return this.rotateOnAxis(gc,e)}translateOnAxis(e,t){return fc.copy(e).applyQuaternion(this.quaternion),this.position.add(fc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pc,e)}translateY(e){return this.translateOnAxis(mc,e)}translateZ(e){return this.translateOnAxis(gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Er.copy(e):Er.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Hs,Er,this.up):Bn.lookAt(Er,Hs,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(Bn),this.quaternion.premultiply(ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xc),$i.child=e,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(df),zo.child=e,this.dispatchEvent(zo),zo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xc),$i.child=e,this.dispatchEvent($i),$i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,e,hf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,uf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),p=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}yt.DEFAULT_UP=new E(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pn=new E,zn=new E,Ho=new E,Hn=new E,Ji=new E,Ki=new E,vc=new E,Vo=new E,Go=new E,Wo=new E,Xo=new rt,Yo=new rt,qo=new rt;class cn{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pn.subVectors(e,t),s.cross(pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pn.subVectors(s,t),zn.subVectors(n,t),Ho.subVectors(e,t);const o=pn.dot(pn),a=pn.dot(zn),l=pn.dot(Ho),c=zn.dot(zn),u=zn.dot(Ho),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const p=1/h,f=(c*l-a*u)*p,g=(o*u-a*l)*p;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(o,Hn.y),l.addScaledVector(a,Hn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Xo.setScalar(0),Yo.setScalar(0),qo.setScalar(0),Xo.fromBufferAttribute(e,t),Yo.fromBufferAttribute(e,n),qo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Xo,r.x),o.addScaledVector(Yo,r.y),o.addScaledVector(qo,r.z),o}static isFrontFacing(e,t,n,s){return pn.subVectors(n,t),zn.subVectors(e,t),pn.cross(zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),pn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return cn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Ji.subVectors(s,n),Ki.subVectors(r,n),Vo.subVectors(e,n);const l=Ji.dot(Vo),c=Ki.dot(Vo);if(l<=0&&c<=0)return t.copy(n);Go.subVectors(e,s);const u=Ji.dot(Go),h=Ki.dot(Go);if(u>=0&&h<=u)return t.copy(s);const p=l*h-u*c;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Ji,o);Wo.subVectors(e,r);const f=Ji.dot(Wo),g=Ki.dot(Wo);if(g>=0&&f<=g)return t.copy(r);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ki,a);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return vc.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(vc,a);const d=1/(m+x+p);return o=x*d,a=p*d,t.copy(n).addScaledVector(Ji,o).addScaledVector(Ki,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function jo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ce{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=qe.workingColorSpace){if(e=Tl(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=jo(o,r,e+1/3),this.g=jo(o,r,e),this.b=jo(o,r,e-1/3)}return qe.toWorkingColorSpace(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const n=Qh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return qe.fromWorkingColorSpace(Lt.copy(this),e),Math.round(Tt(Lt.r*255,0,255))*65536+Math.round(Tt(Lt.g*255,0,255))*256+Math.round(Tt(Lt.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.fromWorkingColorSpace(Lt.copy(this),t);const n=Lt.r,s=Lt.g,r=Lt.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=qe.workingColorSpace){return qe.fromWorkingColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=Zt){qe.fromWorkingColorSpace(Lt.copy(this),e);const t=Lt.r,n=Lt.g,s=Lt.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(Tr);const n=Qs(li.h,Tr.h,t),s=Qs(li.s,Tr.s,t),r=Qs(li.l,Tr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Lt=new ce;ce.NAMES=Qh;let ff=0;class gi extends Cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Rn(),this.name="",this.blending=ds,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ba,this.blendDst=Ea,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ba&&(n.blendSrc=this.blendSrc),this.blendDst!==Ea&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _t extends gi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mt=new E,Ar=new ie;class Nt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ll,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ar.fromBufferAttribute(this,t),Ar.applyMatrix3(e),this.setXY(t,Ar.x,Ar.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),s=st(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),s=st(s,this.array),r=st(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ll&&(e.usage=this.usage),e}}class eu extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class tu extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ge extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let pf=0;const an=new ot,$o=new yt,Zi=new E,Kt=new dr,Vs=new dr,Et=new E;class at extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($h(e)?tu:eu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return $o.lookAt(e),$o.updateMatrix(),this.applyMatrix4($o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ge(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(e){const n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Vs.setFromBufferAttribute(a),this.morphTargetsRelative?(Et.addVectors(Kt.min,Vs.min),Kt.expandByPoint(Et),Et.addVectors(Kt.max,Vs.max),Kt.expandByPoint(Et)):(Kt.expandByPoint(Vs.min),Kt.expandByPoint(Vs.max))}Kt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Et.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Et));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Et.fromBufferAttribute(a,c),l&&(Zi.fromBufferAttribute(e,c),Et.add(Zi)),s=Math.max(s,n.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new E,l[L]=new E;const c=new E,u=new E,h=new E,p=new ie,f=new ie,g=new ie,x=new E,m=new E;function d(L,b,S){c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,S),p.fromBufferAttribute(r,L),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),u.sub(c),h.sub(c),f.sub(p),g.sub(p);const T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(T),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(T),a[L].add(x),a[b].add(x),a[S].add(x),l[L].add(m),l[b].add(m),l[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let L=0,b=v.length;L<b;++L){const S=v[L],T=S.start,D=S.count;for(let k=T,X=T+D;k<X;k+=3)d(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const y=new E,_=new E,P=new E,A=new E;function R(L){P.fromBufferAttribute(s,L),A.copy(P);const b=a[L];y.copy(b),y.sub(P.multiplyScalar(P.dot(b))).normalize(),_.crossVectors(A,b);const T=_.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,T)}for(let L=0,b=v.length;L<b;++L){const S=v[L],T=S.start,D=S.count;for(let k=T,X=T+D;k<X;k+=3)R(e.getX(k+0)),R(e.getX(k+1)),R(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);const s=new E,r=new E,o=new E,a=new E,l=new E,c=new E,u=new E,h=new E;if(e)for(let p=0,f=e.count;p<f;p+=3){const g=e.getX(p+0),x=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,p=new c.constructor(l.length*u);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let d=0;d<u;d++)p[g++]=c[f++]}return new Nt(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new at,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const p=c[u],f=e(p,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,p=c.length;h<p;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let p=0,f=h.length;p<f;p++)u.push(h[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _c=new ot,yi=new Al,Rr=new fr,yc=new E,Cr=new E,Pr=new E,Lr=new E,Jo=new E,Ir=new E,Mc=new E,Dr=new E;class z extends yt{constructor(e=new at,t=new _t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Ir.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(Jo.fromBufferAttribute(h,e),o?Ir.addScaledVector(Jo,u):Ir.addScaledVector(Jo.sub(t),u))}t.add(Ir)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(r),yi.copy(e.ray).recast(e.near),!(Rr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Rr,yc)===null||yi.origin.distanceToSquared(yc)>(e.far-e.near)**2))&&(_c.copy(r).invert(),yi.copy(e.ray).applyMatrix4(_c),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){const m=p[g],d=o[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,P=y;_<P;_+=3){const A=a.getX(_),R=a.getX(_+1),L=a.getX(_+2);s=Ur(this,d,e,n,c,u,h,A,R,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,d=x;m<d;m+=3){const v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=Ur(this,o,e,n,c,u,h,v,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){const m=p[g],d=o[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,P=y;_<P;_+=3){const A=_,R=_+1,L=_+2;s=Ur(this,d,e,n,c,u,h,A,R,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,d=x;m<d;m+=3){const v=m,y=m+1,_=m+2;s=Ur(this,o,e,n,c,u,h,v,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function mf(i,e,t,n,s,r,o,a){let l;if(e.side===Bt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===pi,a),l===null)return null;Dr.copy(a),Dr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Dr);return c<t.near||c>t.far?null:{distance:c,point:Dr.clone(),object:i}}function Ur(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Cr),i.getVertexPosition(l,Pr),i.getVertexPosition(c,Lr);const u=mf(i,e,t,n,Cr,Pr,Lr,Mc);if(u){const h=new E;cn.getBarycoord(Mc,Cr,Pr,Lr,h),s&&(u.uv=cn.getInterpolatedAttribute(s,a,l,c,h,new ie)),r&&(u.uv1=cn.getInterpolatedAttribute(r,a,l,c,h,new ie)),o&&(u.normal=cn.getInterpolatedAttribute(o,a,l,c,h,new E),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new E,materialIndex:0};cn.getNormal(Cr,Pr,Lr,p.normal),u.face=p,u.barycoord=h}return u}class ke extends at{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let p=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(u,3)),this.setAttribute("uv",new Ge(h,2));function g(x,m,d,v,y,_,P,A,R,L,b){const S=_/R,T=P/L,D=_/2,k=P/2,X=A/2,q=R+1,Y=L+1;let B=0,V=0;const oe=new E;for(let ae=0;ae<Y;ae++){const me=ae*T-k;for(let Le=0;Le<q;Le++){const Qe=Le*S-D;oe[x]=Qe*v,oe[m]=me*y,oe[d]=X,c.push(oe.x,oe.y,oe.z),oe[x]=0,oe[m]=0,oe[d]=A>0?1:-1,u.push(oe.x,oe.y,oe.z),h.push(Le/R),h.push(1-ae/L),B+=1}}for(let ae=0;ae<L;ae++)for(let me=0;me<R;me++){const Le=p+me+q*ae,Qe=p+me+q*(ae+1),$=p+(me+1)+q*(ae+1),ne=p+(me+1)+q*ae;l.push(Le,Qe,ne),l.push(Qe,$,ne),V+=6}a.addGroup(f,V,b),f+=V,p+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ke(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function bs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ot(i){const e={};for(let t=0;t<i.length;t++){const n=bs(i[t]);for(const s in n)e[s]=n[s]}return e}function gf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}const ar={clone:bs,merge:Ot};var xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kt extends gi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xf,this.fragmentShader=vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=gf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class iu extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=qn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ci=new E,Sc=new ie,wc=new ie;class Qt extends iu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return or*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,Sc,wc),t.subVectors(wc,Sc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Zs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Qi=-90,es=1;class _f extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Qt(Qi,es,e,t);s.layers=this.layers,this.add(s);const r=new Qt(Qi,es,e,t);r.layers=this.layers,this.add(r);const o=new Qt(Qi,es,e,t);o.layers=this.layers,this.add(o);const a=new Qt(Qi,es,e,t);a.layers=this.layers,this.add(a);const l=new Qt(Qi,es,e,t);l.layers=this.layers,this.add(l);const c=new Qt(Qi,es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,p,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class su extends zt{constructor(e,t,n,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:ys,super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class yf extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new su(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Tn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new kt({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:jn});r.uniforms.tEquirect.value=t;const o=new z(s,r),a=t.minFilter;return t.minFilter===Li&&(t.minFilter=Tn),new _f(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const Ko=new E,Mf=new E,Sf=new Oe;class Ei{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ko.subVectors(n,t).cross(Mf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ko),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Sf.getNormalMatrix(e),s=this.coplanarPoint(Ko).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new fr,Nr=new E;class Rl{constructor(e=new Ei,t=new Ei,n=new Ei,s=new Ei,r=new Ei,o=new Ei){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],p=s[7],f=s[8],g=s[9],x=s[10],m=s[11],d=s[12],v=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,p-c,m-f,_-d).normalize(),n[1].setComponents(l+r,p+c,m+f,_+d).normalize(),n[2].setComponents(l+o,p+u,m+g,_+v).normalize(),n[3].setComponents(l-o,p-u,m-g,_-v).normalize(),n[4].setComponents(l-a,p-h,m-x,_-y).normalize(),t===qn)n[5].setComponents(l+a,p+h,m+x,_+y).normalize();else if(t===lo)n[5].setComponents(a,h,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Nr.x=s.normal.x>0?e.max.x:e.min.x,Nr.y=s.normal.y>0?e.max.y:e.min.y,Nr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ru(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wf(i){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<h.length;f++){const g=h[p],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,h[p]=x)}h.length=p+1;for(let f=0,g=h.length;f<g;f++){const x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class ti extends at{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,p=t/l,f=[],g=[],x=[],m=[];for(let d=0;d<u;d++){const v=d*p-o;for(let y=0;y<c;y++){const _=y*h-r;g.push(_,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){const y=v+c*d,_=v+c*(d+1),P=v+1+c*(d+1),A=v+1+c*d;f.push(y,_,A),f.push(_,P,A)}this.setIndex(f),this.setAttribute("position",new Ge(g,3)),this.setAttribute("normal",new Ge(x,3)),this.setAttribute("uv",new Ge(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ti(e.width,e.height,e.widthSegments,e.heightSegments)}}var bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ef=`#ifdef USE_ALPHAHASH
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
#endif`,Tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Af=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pf=`#ifdef USE_AOMAP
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
#endif`,Lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,If=`#ifdef USE_BATCHING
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
#endif`,Df=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ff=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Of=`#ifdef USE_IRIDESCENCE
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
#endif`,kf=`#ifdef USE_BUMPMAP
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
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qf=`#define PI 3.141592653589793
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
} // validated`,jf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$f=`vec3 transformedNormal = objectNormal;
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
#endif`,Jf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",tp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,up=`#ifdef USE_GRADIENTMAP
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
}`,dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mp=`uniform bool receiveShadow;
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
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_p=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mp=`PhysicalMaterial material;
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
#endif`,Sp=`struct PhysicalMaterial {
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
}`,wp=`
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ap=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dp=`#if defined( USE_POINTS_UV )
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
#endif`,Up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Op=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`#ifdef USE_MORPHTARGETS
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
#endif`,zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yp=`#ifdef USE_NORMALMAP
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
#endif`,qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$p=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lm=`float getShadowMask() {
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
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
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
}`,Pm=`#if DEPTH_PACKING == 3200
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
}`,Lm=`#define DISTANCE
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
}`,Im=`#define DISTANCE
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,km=`uniform vec3 diffuse;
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
}`,Bm=`#define LAMBERT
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
}`,zm=`#define LAMBERT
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
}`,Hm=`#define MATCAP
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
}`,Vm=`#define MATCAP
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
}`,Gm=`#define NORMAL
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
}`,Wm=`#define NORMAL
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
}`,Xm=`#define PHONG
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
}`,Ym=`#define PHONG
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
}`,qm=`#define STANDARD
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
}`,jm=`#define STANDARD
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
}`,$m=`#define TOON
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
}`,Jm=`#define TOON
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
}`,Km=`uniform float size;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,e0=`uniform vec3 color;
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
}`,t0=`uniform float rotation;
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
}`,n0=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:bf,alphahash_pars_fragment:Ef,alphamap_fragment:Tf,alphamap_pars_fragment:Af,alphatest_fragment:Rf,alphatest_pars_fragment:Cf,aomap_fragment:Pf,aomap_pars_fragment:Lf,batching_pars_vertex:If,batching_vertex:Df,begin_vertex:Uf,beginnormal_vertex:Nf,bsdfs:Ff,iridescence_fragment:Of,bumpmap_pars_fragment:kf,clipping_planes_fragment:Bf,clipping_planes_pars_fragment:zf,clipping_planes_pars_vertex:Hf,clipping_planes_vertex:Vf,color_fragment:Gf,color_pars_fragment:Wf,color_pars_vertex:Xf,color_vertex:Yf,common:qf,cube_uv_reflection_fragment:jf,defaultnormal_vertex:$f,displacementmap_pars_vertex:Jf,displacementmap_vertex:Kf,emissivemap_fragment:Zf,emissivemap_pars_fragment:Qf,colorspace_fragment:ep,colorspace_pars_fragment:tp,envmap_fragment:np,envmap_common_pars_fragment:ip,envmap_pars_fragment:sp,envmap_pars_vertex:rp,envmap_physical_pars_fragment:gp,envmap_vertex:op,fog_vertex:ap,fog_pars_vertex:lp,fog_fragment:cp,fog_pars_fragment:hp,gradientmap_pars_fragment:up,lightmap_pars_fragment:dp,lights_lambert_fragment:fp,lights_lambert_pars_fragment:pp,lights_pars_begin:mp,lights_toon_fragment:xp,lights_toon_pars_fragment:vp,lights_phong_fragment:_p,lights_phong_pars_fragment:yp,lights_physical_fragment:Mp,lights_physical_pars_fragment:Sp,lights_fragment_begin:wp,lights_fragment_maps:bp,lights_fragment_end:Ep,logdepthbuf_fragment:Tp,logdepthbuf_pars_fragment:Ap,logdepthbuf_pars_vertex:Rp,logdepthbuf_vertex:Cp,map_fragment:Pp,map_pars_fragment:Lp,map_particle_fragment:Ip,map_particle_pars_fragment:Dp,metalnessmap_fragment:Up,metalnessmap_pars_fragment:Np,morphinstance_vertex:Fp,morphcolor_vertex:Op,morphnormal_vertex:kp,morphtarget_pars_vertex:Bp,morphtarget_vertex:zp,normal_fragment_begin:Hp,normal_fragment_maps:Vp,normal_pars_fragment:Gp,normal_pars_vertex:Wp,normal_vertex:Xp,normalmap_pars_fragment:Yp,clearcoat_normal_fragment_begin:qp,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:$p,iridescence_pars_fragment:Jp,opaque_fragment:Kp,packing:Zp,premultiplied_alpha_fragment:Qp,project_vertex:em,dithering_fragment:tm,dithering_pars_fragment:nm,roughnessmap_fragment:im,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:om,shadowmap_vertex:am,shadowmask_pars_fragment:lm,skinbase_vertex:cm,skinning_pars_vertex:hm,skinning_vertex:um,skinnormal_vertex:dm,specularmap_fragment:fm,specularmap_pars_fragment:pm,tonemapping_fragment:mm,tonemapping_pars_fragment:gm,transmission_fragment:xm,transmission_pars_fragment:vm,uv_pars_fragment:_m,uv_pars_vertex:ym,uv_vertex:Mm,worldpos_vertex:Sm,background_vert:wm,background_frag:bm,backgroundCube_vert:Em,backgroundCube_frag:Tm,cube_vert:Am,cube_frag:Rm,depth_vert:Cm,depth_frag:Pm,distanceRGBA_vert:Lm,distanceRGBA_frag:Im,equirect_vert:Dm,equirect_frag:Um,linedashed_vert:Nm,linedashed_frag:Fm,meshbasic_vert:Om,meshbasic_frag:km,meshlambert_vert:Bm,meshlambert_frag:zm,meshmatcap_vert:Hm,meshmatcap_frag:Vm,meshnormal_vert:Gm,meshnormal_frag:Wm,meshphong_vert:Xm,meshphong_frag:Ym,meshphysical_vert:qm,meshphysical_frag:jm,meshtoon_vert:$m,meshtoon_frag:Jm,points_vert:Km,points_frag:Zm,shadow_vert:Qm,shadow_frag:e0,sprite_vert:t0,sprite_frag:n0},le={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},En={basic:{uniforms:Ot([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Ot([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new ce(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Ot([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Ot([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Ot([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new ce(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Ot([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Ot([le.points,le.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Ot([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Ot([le.common,le.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Ot([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Ot([le.sprite,le.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Ot([le.common,le.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Ot([le.lights,le.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};En.physical={uniforms:Ot([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const Fr={r:0,b:0,g:0},Si=new In,i0=new ot;function s0(i,e,t,n,s,r,o){const a=new ce(0);let l=r===!0?0:1,c,u,h=null,p=0,f=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1;const _=g(v);_===null?d(a,l):_&&_.isColor&&(d(_,1),y=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){const _=g(y);_&&(_.isCubeTexture||_.mapping===yo)?(u===void 0&&(u=new z(new ke(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:bs(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Si.copy(y.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(i0.makeRotationFromEuler(Si)),u.material.toneMapped=qe.getTransfer(_.colorSpace)!==it,(h!==_||p!==_.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=_,p=_.version,f=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new z(new ti(2,2),new kt({name:"BackgroundMaterial",uniforms:bs(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=qe.getTransfer(_.colorSpace)!==it,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||p!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,p=_.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,y){v.getRGB(Fr,nu(i)),n.buffers.color.setClear(Fr.r,Fr.g,Fr.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(a,l)},render:x,addToRenderList:m}}function r0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,o=!1;function a(S,T,D,k,X){let q=!1;const Y=h(k,D,T);r!==Y&&(r=Y,c(r.object)),q=f(S,k,D,X),q&&g(S,k,D,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,_(S,T,D,k),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,T,D){const k=D.wireframe===!0;let X=n[S.id];X===void 0&&(X={},n[S.id]=X);let q=X[T.id];q===void 0&&(q={},X[T.id]=q);let Y=q[k];return Y===void 0&&(Y=p(l()),q[k]=Y),Y}function p(S){const T=[],D=[],k=[];for(let X=0;X<t;X++)T[X]=0,D[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:D,attributeDivisors:k,object:S,attributes:{},index:null}}function f(S,T,D,k){const X=r.attributes,q=T.attributes;let Y=0;const B=D.getAttributes();for(const V in B)if(B[V].location>=0){const ae=X[V];let me=q[V];if(me===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(me=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(me=S.instanceColor)),ae===void 0||ae.attribute!==me||me&&ae.data!==me.data)return!0;Y++}return r.attributesNum!==Y||r.index!==k}function g(S,T,D,k){const X={},q=T.attributes;let Y=0;const B=D.getAttributes();for(const V in B)if(B[V].location>=0){let ae=q[V];ae===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor));const me={};me.attribute=ae,ae&&ae.data&&(me.data=ae.data),X[V]=me,Y++}r.attributes=X,r.attributesNum=Y,r.index=k}function x(){const S=r.newAttributes;for(let T=0,D=S.length;T<D;T++)S[T]=0}function m(S){d(S,0)}function d(S,T){const D=r.newAttributes,k=r.enabledAttributes,X=r.attributeDivisors;D[S]=1,k[S]===0&&(i.enableVertexAttribArray(S),k[S]=1),X[S]!==T&&(i.vertexAttribDivisor(S,T),X[S]=T)}function v(){const S=r.newAttributes,T=r.enabledAttributes;for(let D=0,k=T.length;D<k;D++)T[D]!==S[D]&&(i.disableVertexAttribArray(D),T[D]=0)}function y(S,T,D,k,X,q,Y){Y===!0?i.vertexAttribIPointer(S,T,D,X,q):i.vertexAttribPointer(S,T,D,k,X,q)}function _(S,T,D,k){x();const X=k.attributes,q=D.getAttributes(),Y=T.defaultAttributeValues;for(const B in q){const V=q[B];if(V.location>=0){let oe=X[B];if(oe===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(oe=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(oe=S.instanceColor)),oe!==void 0){const ae=oe.normalized,me=oe.itemSize,Le=e.get(oe);if(Le===void 0)continue;const Qe=Le.buffer,$=Le.type,ne=Le.bytesPerElement,ye=$===i.INT||$===i.UNSIGNED_INT||oe.gpuType===yl;if(oe.isInterleavedBufferAttribute){const ue=oe.data,Pe=ue.stride,Ue=oe.offset;if(ue.isInstancedInterleavedBuffer){for(let He=0;He<V.locationSize;He++)d(V.location+He,ue.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let He=0;He<V.locationSize;He++)m(V.location+He);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let He=0;He<V.locationSize;He++)y(V.location+He,me/V.locationSize,$,ae,Pe*ne,(Ue+me/V.locationSize*He)*ne,ye)}else{if(oe.isInstancedBufferAttribute){for(let ue=0;ue<V.locationSize;ue++)d(V.location+ue,oe.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ue=0;ue<V.locationSize;ue++)m(V.location+ue);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let ue=0;ue<V.locationSize;ue++)y(V.location+ue,me/V.locationSize,$,ae,me*ne,me/V.locationSize*ue*ne,ye)}}else if(Y!==void 0){const ae=Y[B];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(V.location,ae);break;case 3:i.vertexAttrib3fv(V.location,ae);break;case 4:i.vertexAttrib4fv(V.location,ae);break;default:i.vertexAttrib1fv(V.location,ae)}}}}v()}function P(){L();for(const S in n){const T=n[S];for(const D in T){const k=T[D];for(const X in k)u(k[X].object),delete k[X];delete T[D]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;const T=n[S.id];for(const D in T){const k=T[D];for(const X in k)u(k[X].object),delete k[X];delete T[D]}delete n[S.id]}function R(S){for(const T in n){const D=n[T];if(D[S.id]===void 0)continue;const k=D[S.id];for(const X in k)u(k[X].object),delete k[X];delete D[S.id]}}function L(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function o0(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function l(c,u,h,p){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*p[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function a0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==xn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const L=R===$n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Qn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Yn&&!L)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:P,maxSamples:A}}function l0(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Ei,a=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const f=h.length!==0||p||n!==0||s;return s=p,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,f){const g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const v=r?0:n,y=v*4;let _=d.clippingState||null;l.value=_,_=u(g,p,y,f);for(let P=0;P!==y;++P)_[P]=t[P];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,p,f,g){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const d=f+x*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,_=f;y!==x;++y,_+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function c0(i){let e=new WeakMap;function t(o,a){return a===Da?o.mapping=ys:a===Ua&&(o.mapping=Ms),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Da||a===Ua)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new yf(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Cl extends iu{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const as=4,bc=[.125,.215,.35,.446,.526,.582],Ri=20,Zo=new Cl,Ec=new ce;let Qo=null,ea=0,ta=0,na=!1;const Ti=(1+Math.sqrt(5))/2,ts=1/Ti,Tc=[new E(-Ti,ts,0),new E(Ti,ts,0),new E(-ts,0,Ti),new E(ts,0,Ti),new E(0,Ti,-ts),new E(0,Ti,ts),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)];class Ac{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Qo=this._renderer.getRenderTarget(),ea=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel(),na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qo,ea,ta),this._renderer.xr.enabled=na,e.scissorTest=!1,Or(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ys||e.mapping===Ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qo=this._renderer.getRenderTarget(),ea=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel(),na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:$n,format:xn,colorSpace:Rs,depthBuffer:!1},s=Rc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rc(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=h0(r)),this._blurMaterial=u0(r,e,t)}return s}_compileMaterial(e){const t=new z(this._lodPlanes[0],e);this._renderer.compile(t,Zo)}_sceneToCubeUV(e,t,n,s){const a=new Qt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,p=u.toneMapping;u.getClearColor(Ec),u.toneMapping=di,u.autoClear=!1;const f=new _t({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),g=new z(new ke,f);let x=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,x=!0):(f.color.copy(Ec),x=!0);for(let d=0;d<6;d++){const v=d%3;v===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):v===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const y=this._cubeSize;Or(s,v*y,d>2?y:0,y,y),u.setRenderTarget(s),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===ys||e.mapping===Ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new z(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Or(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Zo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Tc[(s-r-1)%Tc.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new z(this._lodPlanes[s],c),p=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ri-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):Ri;m>Ri&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ri}`);const d=[];let v=0;for(let R=0;R<Ri;++R){const L=R/x,b=Math.exp(-L*L/2);d.push(b),R===0?v+=b:R<m&&(v+=2*b)}for(let R=0;R<d.length;R++)d[R]=d[R]/v;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:y}=this;p.dTheta.value=g,p.mipInt.value=y-n;const _=this._sizeLods[s],P=3*_*(s>y-as?s-y+as:0),A=4*(this._cubeSize-_);Or(t,P,A,3*_,2*_),l.setRenderTarget(t),l.render(h,Zo)}}function h0(i){const e=[],t=[],n=[];let s=i;const r=i-as+1+bc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>i-as?l=bc[o-i+as-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,p=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,d=1,v=new Float32Array(x*g*f),y=new Float32Array(m*g*f),_=new Float32Array(d*g*f);for(let A=0;A<f;A++){const R=A%3*2/3-1,L=A>2?0:-1,b=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];v.set(b,x*g*A),y.set(p,m*g*A);const S=[A,A,A,A,A,A];_.set(S,d*g*A)}const P=new at;P.setAttribute("position",new Nt(v,x)),P.setAttribute("uv",new Nt(y,m)),P.setAttribute("faceIndex",new Nt(_,d)),e.push(P),s>as&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Rc(i,e,t){const n=new _n(i,e,t);return n.texture.mapping=yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Or(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function u0(i,e,t){const n=new Float32Array(Ri),s=new E(0,1,0);return new kt({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pl(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Cc(){return new kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pl(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Pc(){return new kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Pl(){return`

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
	`}function d0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Da||l===Ua,u=l===ys||l===Ms;if(c||u){let h=e.get(a);const p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Ac(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Ac(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function f0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Js("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function p0(i,e,t,n){const s={},r=new WeakMap;function o(h){const p=h.target;p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);for(const g in p.morphAttributes){const x=p.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)e.remove(x[m])}p.removeEventListener("dispose",o),delete s[p.id];const f=r.get(p);f&&(e.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(h,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function l(h){const p=h.attributes;for(const g in p)e.update(p[g],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const x=f[g];for(let m=0,d=x.length;m<d;m++)e.update(x[m],i.ARRAY_BUFFER)}}function c(h){const p=[],f=h.index,g=h.attributes.position;let x=0;if(f!==null){const v=f.array;x=f.version;for(let y=0,_=v.length;y<_;y+=3){const P=v[y+0],A=v[y+1],R=v[y+2];p.push(P,A,A,R,R,P)}}else if(g!==void 0){const v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){const P=y+0,A=y+1,R=y+2;p.push(P,A,A,R,R,P)}}else return;const m=new($h(p)?tu:eu)(p,1);m.version=x;const d=r.get(h);d&&e.remove(d),r.set(h,m)}function u(h){const p=r.get(h);if(p){const f=h.index;f!==null&&p.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function m0(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*o),t.update(f,n,1)}function c(p,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,p*o,g),t.update(f,n,g))}function u(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=f[d];t.update(m,n,1)}function h(p,f,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/o,f[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,x,0,g);let d=0;for(let v=0;v<g;v++)d+=f[v]*x[v];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function g0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function x0(i,e,t){const n=new WeakMap,s=new rt;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let p=n.get(a);if(p===void 0||p.count!==h){let S=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;p!==void 0&&p.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let P=a.attributes.position.count*_,A=1;P>e.maxTextureSize&&(A=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const R=new Float32Array(P*A*4*h),L=new Kh(R,P,A,h);L.type=Yn,L.needsUpdate=!0;const b=_*4;for(let T=0;T<h;T++){const D=d[T],k=v[T],X=y[T],q=P*A*4*T;for(let Y=0;Y<D.count;Y++){const B=Y*b;g===!0&&(s.fromBufferAttribute(D,Y),R[q+B+0]=s.x,R[q+B+1]=s.y,R[q+B+2]=s.z,R[q+B+3]=0),x===!0&&(s.fromBufferAttribute(k,Y),R[q+B+4]=s.x,R[q+B+5]=s.y,R[q+B+6]=s.z,R[q+B+7]=0),m===!0&&(s.fromBufferAttribute(X,Y),R[q+B+8]=s.x,R[q+B+9]=s.y,R[q+B+10]=s.z,R[q+B+11]=X.itemSize===4?s.w:1)}}p={count:h,texture:L,size:new ie(P,A)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function v0(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class ou extends zt{constructor(e,t,n,s,r,o,a,l,c,u=fs){if(u!==fs&&u!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===fs&&(n=Ui),n===void 0&&u===ws&&(n=Ss),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:vn,this.minFilter=l!==void 0?l:vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const au=new zt,Lc=new ou(1,1),lu=new Kh,cu=new rf,hu=new su,Ic=[],Dc=[],Uc=new Float32Array(16),Nc=new Float32Array(9),Fc=new Float32Array(4);function Ls(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Ic[s];if(r===void 0&&(r=new Float32Array(s),Ic[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function So(i,e){let t=Dc[e];t===void 0&&(t=new Int32Array(e),Dc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function y0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2fv(this.addr,e),bt(t,e)}}function M0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;i.uniform3fv(this.addr,e),bt(t,e)}}function S0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4fv(this.addr,e),bt(t,e)}}function w0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(wt(t,n))return;Fc.set(n),i.uniformMatrix2fv(this.addr,!1,Fc),bt(t,n)}}function b0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(wt(t,n))return;Nc.set(n),i.uniformMatrix3fv(this.addr,!1,Nc),bt(t,n)}}function E0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(wt(t,n))return;Uc.set(n),i.uniformMatrix4fv(this.addr,!1,Uc),bt(t,n)}}function T0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function A0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2iv(this.addr,e),bt(t,e)}}function R0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3iv(this.addr,e),bt(t,e)}}function C0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4iv(this.addr,e),bt(t,e)}}function P0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function L0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2uiv(this.addr,e),bt(t,e)}}function I0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3uiv(this.addr,e),bt(t,e)}}function D0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4uiv(this.addr,e),bt(t,e)}}function U0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lc.compareFunction=jh,r=Lc):r=au,t.setTexture2D(e||r,s)}function N0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cu,s)}function F0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||hu,s)}function O0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||lu,s)}function k0(i){switch(i){case 5126:return _0;case 35664:return y0;case 35665:return M0;case 35666:return S0;case 35674:return w0;case 35675:return b0;case 35676:return E0;case 5124:case 35670:return T0;case 35667:case 35671:return A0;case 35668:case 35672:return R0;case 35669:case 35673:return C0;case 5125:return P0;case 36294:return L0;case 36295:return I0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return O0}}function B0(i,e){i.uniform1fv(this.addr,e)}function z0(i,e){const t=Ls(e,this.size,2);i.uniform2fv(this.addr,t)}function H0(i,e){const t=Ls(e,this.size,3);i.uniform3fv(this.addr,t)}function V0(i,e){const t=Ls(e,this.size,4);i.uniform4fv(this.addr,t)}function G0(i,e){const t=Ls(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function W0(i,e){const t=Ls(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function X0(i,e){const t=Ls(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Y0(i,e){i.uniform1iv(this.addr,e)}function q0(i,e){i.uniform2iv(this.addr,e)}function j0(i,e){i.uniform3iv(this.addr,e)}function $0(i,e){i.uniform4iv(this.addr,e)}function J0(i,e){i.uniform1uiv(this.addr,e)}function K0(i,e){i.uniform2uiv(this.addr,e)}function Z0(i,e){i.uniform3uiv(this.addr,e)}function Q0(i,e){i.uniform4uiv(this.addr,e)}function eg(i,e,t){const n=this.cache,s=e.length,r=So(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||au,r[o])}function tg(i,e,t){const n=this.cache,s=e.length,r=So(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||cu,r[o])}function ng(i,e,t){const n=this.cache,s=e.length,r=So(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||hu,r[o])}function ig(i,e,t){const n=this.cache,s=e.length,r=So(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||lu,r[o])}function sg(i){switch(i){case 5126:return B0;case 35664:return z0;case 35665:return H0;case 35666:return V0;case 35674:return G0;case 35675:return W0;case 35676:return X0;case 5124:case 35670:return Y0;case 35667:case 35671:return q0;case 35668:case 35672:return j0;case 35669:case 35673:return $0;case 5125:return J0;case 36294:return K0;case 36295:return Z0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}class rg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=k0(t.type)}}class og{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sg(t.type)}}class ag{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const ia=/(\w+)(\])?(\[|\.)?/g;function Oc(i,e){i.seq.push(e),i.map[e.id]=e}function lg(i,e,t){const n=i.name,s=n.length;for(ia.lastIndex=0;;){const r=ia.exec(n),o=ia.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Oc(t,c===void 0?new rg(a,i,e):new og(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new ag(a),Oc(t,h)),t=h}}}class oo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);lg(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function kc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const cg=37297;let hg=0;function ug(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Bc=new Oe;function dg(i){qe._getMatrix(Bc,qe.workingColorSpace,i);const e=`mat3( ${Bc.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case Mo:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ug(i.getShaderSource(e),o)}else return s}function fg(i,e){const t=dg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function pg(i,e){let t;switch(e){case Lh:t="Linear";break;case Ih:t="Reinhard";break;case Dh:t="Cineon";break;case _l:t="ACESFilmic";break;case Uh:t="AgX";break;case Nh:t="Neutral";break;case Sd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const kr=new E;function mg(){qe.getLuminanceCoefficients(kr);const i=kr.x.toFixed(4),e=kr.y.toFixed(4),t=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function xg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ks(i){return i!==""}function Hc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _g=/^[ \t]*#include +<([\w\d./]+)>/gm;function cl(i){return i.replace(_g,Mg)}const yg=new Map;function Mg(i,e){let t=ze[e];if(t===void 0){const n=yg.get(e);if(n!==void 0)t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return cl(t)}const Sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gc(i){return i.replace(Sg,wg)}function wg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function bg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ch?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===td?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wn&&(e="SHADOWMAP_TYPE_VSM"),e}function Eg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ys:case Ms:e="ENVMAP_TYPE_CUBE";break;case yo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Tg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ms:e="ENVMAP_MODE_REFRACTION";break}return e}function Ag(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ph:e="ENVMAP_BLENDING_MULTIPLY";break;case yd:e="ENVMAP_BLENDING_MIX";break;case Md:e="ENVMAP_BLENDING_ADD";break}return e}function Rg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Cg(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=bg(t),c=Eg(t),u=Tg(t),h=Ag(t),p=Rg(t),f=gg(t),g=xg(r),x=s.createProgram();let m,d,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ks).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ks).join(`
`),d.length>0&&(d+=`
`)):(m=[Wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),d=[Wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?ze.tonemapping_pars_fragment:"",t.toneMapping!==di?pg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,fg("linearToOutputTexel",t.outputColorSpace),mg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ks).join(`
`)),o=cl(o),o=Hc(o,t),o=Vc(o,t),a=cl(a),a=Hc(a,t),a=Vc(a,t),o=Gc(o),a=Gc(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=v+m+o,_=v+d+a,P=kc(s,s.VERTEX_SHADER,y),A=kc(s,s.FRAGMENT_SHADER,_);s.attachShader(x,P),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(T){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(x).trim(),k=s.getShaderInfoLog(P).trim(),X=s.getShaderInfoLog(A).trim();let q=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,A);else{const B=zc(s,P,"vertex"),V=zc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+B+`
`+V)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(k===""||X==="")&&(Y=!1);Y&&(T.diagnostics={runnable:q,programLog:D,vertexShader:{log:k,prefix:m},fragmentShader:{log:X,prefix:d}})}s.deleteShader(P),s.deleteShader(A),L=new oo(s,x),b=vg(s,x)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,cg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=A,this}let Pg=0;class Lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Ig(e),t.set(e,n)),n}}class Ig{constructor(e){this.id=Pg++,this.code=e,this.usedTimes=0}}function Dg(i,e,t,n,s,r,o){const a=new Zh,l=new Lg,c=new Set,u=[],h=s.logarithmicDepthBuffer,p=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,T,D,k){const X=D.fog,q=k.geometry,Y=b.isMeshStandardMaterial?D.environment:null,B=(b.isMeshStandardMaterial?t:e).get(b.envMap||Y),V=B&&B.mapping===yo?B.image.height:null,oe=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const ae=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,me=ae!==void 0?ae.length:0;let Le=0;q.morphAttributes.position!==void 0&&(Le=1),q.morphAttributes.normal!==void 0&&(Le=2),q.morphAttributes.color!==void 0&&(Le=3);let Qe,$,ne,ye;if(oe){const nt=En[oe];Qe=nt.vertexShader,$=nt.fragmentShader}else Qe=b.vertexShader,$=b.fragmentShader,l.update(b),ne=l.getVertexShaderID(b),ye=l.getFragmentShaderID(b);const ue=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),Ue=k.isInstancedMesh===!0,He=k.isBatchedMesh===!0,ft=!!b.map,$e=!!b.matcap,xt=!!B,O=!!b.aoMap,rn=!!b.lightMap,We=!!b.bumpMap,Xe=!!b.normalMap,Ae=!!b.displacementMap,ht=!!b.emissiveMap,Te=!!b.metalnessMap,C=!!b.roughnessMap,M=b.anisotropy>0,H=b.clearcoat>0,Q=b.dispersion>0,te=b.iridescence>0,Z=b.sheen>0,be=b.transmission>0,de=M&&!!b.anisotropyMap,xe=H&&!!b.clearcoatMap,Je=H&&!!b.clearcoatNormalMap,se=H&&!!b.clearcoatRoughnessMap,ve=te&&!!b.iridescenceMap,Ce=te&&!!b.iridescenceThicknessMap,Ie=Z&&!!b.sheenColorMap,_e=Z&&!!b.sheenRoughnessMap,Ye=!!b.specularMap,Be=!!b.specularColorMap,lt=!!b.specularIntensityMap,U=be&&!!b.transmissionMap,he=be&&!!b.thicknessMap,j=!!b.gradientMap,ee=!!b.alphaMap,ge=b.alphaTest>0,fe=!!b.alphaHash,Ne=!!b.extensions;let gt=di;b.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(gt=i.toneMapping);const Ct={shaderID:oe,shaderType:b.type,shaderName:b.name,vertexShader:Qe,fragmentShader:$,defines:b.defines,customVertexShaderID:ne,customFragmentShaderID:ye,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:He,batchingColor:He&&k._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&k.instanceColor!==null,instancingMorph:Ue&&k.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Rs,alphaToCoverage:!!b.alphaToCoverage,map:ft,matcap:$e,envMap:xt,envMapMode:xt&&B.mapping,envMapCubeUVHeight:V,aoMap:O,lightMap:rn,bumpMap:We,normalMap:Xe,displacementMap:p&&Ae,emissiveMap:ht,normalMapObjectSpace:Xe&&b.normalMapType===Td,normalMapTangentSpace:Xe&&b.normalMapType===qh,metalnessMap:Te,roughnessMap:C,anisotropy:M,anisotropyMap:de,clearcoat:H,clearcoatMap:xe,clearcoatNormalMap:Je,clearcoatRoughnessMap:se,dispersion:Q,iridescence:te,iridescenceMap:ve,iridescenceThicknessMap:Ce,sheen:Z,sheenColorMap:Ie,sheenRoughnessMap:_e,specularMap:Ye,specularColorMap:Be,specularIntensityMap:lt,transmission:be,transmissionMap:U,thicknessMap:he,gradientMap:j,opaque:b.transparent===!1&&b.blending===ds&&b.alphaToCoverage===!1,alphaMap:ee,alphaTest:ge,alphaHash:fe,combine:b.combine,mapUv:ft&&x(b.map.channel),aoMapUv:O&&x(b.aoMap.channel),lightMapUv:rn&&x(b.lightMap.channel),bumpMapUv:We&&x(b.bumpMap.channel),normalMapUv:Xe&&x(b.normalMap.channel),displacementMapUv:Ae&&x(b.displacementMap.channel),emissiveMapUv:ht&&x(b.emissiveMap.channel),metalnessMapUv:Te&&x(b.metalnessMap.channel),roughnessMapUv:C&&x(b.roughnessMap.channel),anisotropyMapUv:de&&x(b.anisotropyMap.channel),clearcoatMapUv:xe&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Je&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:_e&&x(b.sheenRoughnessMap.channel),specularMapUv:Ye&&x(b.specularMap.channel),specularColorMapUv:Be&&x(b.specularColorMap.channel),specularIntensityMapUv:lt&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:he&&x(b.thicknessMap.channel),alphaMapUv:ee&&x(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Xe||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(ft||ee),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Pe,skinning:k.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Le,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:ft&&b.map.isVideoTexture===!0&&qe.getTransfer(b.map.colorSpace)===it,decodeVideoTextureEmissive:ht&&b.emissiveMap.isVideoTexture===!0&&qe.getTransfer(b.emissiveMap.colorSpace)===it,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Dt,flipSided:b.side===Bt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ne&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&b.extensions.multiDraw===!0||He)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function d(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const T in b.defines)S.push(T),S.push(b.defines[T]);return b.isRawShaderMaterial===!1&&(v(S,b),y(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function v(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){const S=g[b.type];let T;if(S){const D=En[S];T=ar.clone(D.uniforms)}else T=b.uniforms;return T}function P(b,S){let T;for(let D=0,k=u.length;D<k;D++){const X=u[D];if(X.cacheKey===S){T=X,++T.usedTimes;break}}return T===void 0&&(T=new Cg(i,S,b,r),u.push(T)),T}function A(b){if(--b.usedTimes===0){const S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function R(b){l.remove(b)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:P,releaseProgram:A,releaseShaderCache:R,programs:u,dispose:L}}function Ug(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ng(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Xc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,p,f,g,x,m){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:p,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=d):(d.id=h.id,d.object=h,d.geometry=p,d.material=f,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=x,d.group=m),e++,d}function a(h,p,f,g,x,m){const d=o(h,p,f,g,x,m);f.transmission>0?n.push(d):f.transparent===!0?s.push(d):t.push(d)}function l(h,p,f,g,x,m){const d=o(h,p,f,g,x,m);f.transmission>0?n.unshift(d):f.transparent===!0?s.unshift(d):t.unshift(d)}function c(h,p){t.length>1&&t.sort(h||Ng),n.length>1&&n.sort(p||Xc),s.length>1&&s.sort(p||Xc)}function u(){for(let h=e,p=i.length;h<p;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Fg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Yc,i.set(n,[o])):s>=r.length?(o=new Yc,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Og(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new ce};break;case"SpotLight":t={position:new E,direction:new E,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":t={color:new ce,position:new E,halfWidth:new E,halfHeight:new E};break}return i[e.id]=t,t}}}function kg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Bg=0;function zg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Hg(i){const e=new Og,t=kg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new E);const s=new E,r=new ot,o=new ot;function a(c){let u=0,h=0,p=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,x=0,m=0,d=0,v=0,y=0,_=0,P=0,A=0,R=0;c.sort(zg);for(let b=0,S=c.length;b<S;b++){const T=c[b],D=T.color,k=T.intensity,X=T.distance,q=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=D.r*k,h+=D.g*k,p+=D.b*k;else if(T.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(T.sh.coefficients[Y],k);R++}else if(T.isDirectionalLight){const Y=e.get(T);if(Y.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const B=T.shadow,V=t.get(T);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=T.shadow.matrix,v++}n.directional[f]=Y,f++}else if(T.isSpotLight){const Y=e.get(T);Y.position.setFromMatrixPosition(T.matrixWorld),Y.color.copy(D).multiplyScalar(k),Y.distance=X,Y.coneCos=Math.cos(T.angle),Y.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),Y.decay=T.decay,n.spot[x]=Y;const B=T.shadow;if(T.map&&(n.spotLightMap[P]=T.map,P++,B.updateMatrices(T),T.castShadow&&A++),n.spotLightMatrix[x]=B.matrix,T.castShadow){const V=t.get(T);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=q,_++}x++}else if(T.isRectAreaLight){const Y=e.get(T);Y.color.copy(D).multiplyScalar(k),Y.halfWidth.set(T.width*.5,0,0),Y.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=Y,m++}else if(T.isPointLight){const Y=e.get(T);if(Y.color.copy(T.color).multiplyScalar(T.intensity),Y.distance=T.distance,Y.decay=T.decay,T.castShadow){const B=T.shadow,V=t.get(T);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,V.shadowCameraNear=B.camera.near,V.shadowCameraFar=B.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=T.shadow.matrix,y++}n.point[g]=Y,g++}else if(T.isHemisphereLight){const Y=e.get(T);Y.skyColor.copy(T.color).multiplyScalar(k),Y.groundColor.copy(T.groundColor).multiplyScalar(k),n.hemi[d]=Y,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;const L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==v||L.numPointShadows!==y||L.numSpotShadows!==_||L.numSpotMaps!==P||L.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,L.directionalLength=f,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=v,L.numPointShadows=y,L.numSpotShadows=_,L.numSpotMaps=P,L.numLightProbes=R,n.version=Bg++)}function l(c,u){let h=0,p=0,f=0,g=0,x=0;const m=u.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){const y=c[d];if(y.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(y.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const _=n.point[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function qc(i){const e=new Hg(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Vg(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new qc(i),e.set(s,[a])):r>=o.length?(a=new qc(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class Gg extends gi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Wg extends gi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yg=`uniform sampler2D shadow_pass;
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
}`;function qg(i,e,t){let n=new Rl;const s=new ie,r=new ie,o=new rt,a=new Gg({depthPacking:Ed}),l=new Wg,c={},u=t.maxTextureSize,h={[pi]:Bt,[Bt]:pi,[Dt]:Dt},p=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Xg,fragmentShader:Yg}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const g=new at;g.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new z(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ch;let d=this.type;this.render=function(A,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const b=i.getRenderTarget(),S=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),D=i.state;D.setBlending(jn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const k=d!==Wn&&this.type===Wn,X=d===Wn&&this.type!==Wn;for(let q=0,Y=A.length;q<Y;q++){const B=A[q],V=B.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const oe=V.getFrameExtents();if(s.multiply(oe),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/oe.x),s.x=r.x*oe.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/oe.y),s.y=r.y*oe.y,V.mapSize.y=r.y)),V.map===null||k===!0||X===!0){const me=this.type!==Wn?{minFilter:vn,magFilter:vn}:{};V.map!==null&&V.map.dispose(),V.map=new _n(s.x,s.y,me),V.map.texture.name=B.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const ae=V.getViewportCount();for(let me=0;me<ae;me++){const Le=V.getViewport(me);o.set(r.x*Le.x,r.y*Le.y,r.x*Le.z,r.y*Le.w),D.viewport(o),V.updateMatrices(B,me),n=V.getFrustum(),_(R,L,V.camera,B,this.type)}V.isPointLightShadow!==!0&&this.type===Wn&&v(V,L),V.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,S,T)};function v(A,R){const L=e.update(x);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new _n(s.x,s.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,L,p,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,L,f,x,null)}function y(A,R,L,b){let S=null;const T=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)S=T;else if(S=L.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const D=S.uuid,k=R.uuid;let X=c[D];X===void 0&&(X={},c[D]=X);let q=X[k];q===void 0&&(q=S.clone(),X[k]=q,R.addEventListener("dispose",P)),S=q}if(S.visible=R.visible,S.wireframe=R.wireframe,b===Wn?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:h[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const D=i.properties.get(S);D.light=L}return S}function _(A,R,L,b,S){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Wn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const k=e.update(A),X=A.material;if(Array.isArray(X)){const q=k.groups;for(let Y=0,B=q.length;Y<B;Y++){const V=q[Y],oe=X[V.materialIndex];if(oe&&oe.visible){const ae=y(A,oe,b,S);A.onBeforeShadow(i,A,R,L,k,ae,V),i.renderBufferDirect(L,null,k,ae,A,V),A.onAfterShadow(i,A,R,L,k,ae,V)}}}else if(X.visible){const q=y(A,X,b,S);A.onBeforeShadow(i,A,R,L,k,q,null),i.renderBufferDirect(L,null,k,q,A,null),A.onAfterShadow(i,A,R,L,k,q,null)}}const D=A.children;for(let k=0,X=D.length;k<X;k++)_(D[k],R,L,b,S)}function P(A){A.target.removeEventListener("dispose",P);for(const L in c){const b=c[L],S=A.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const jg={[Ta]:Aa,[Ra]:La,[Ca]:Ia,[_s]:Pa,[Aa]:Ta,[La]:Ra,[Ia]:Ca,[Pa]:_s};function $g(i,e){function t(){let U=!1;const he=new rt;let j=null;const ee=new rt(0,0,0,0);return{setMask:function(ge){j!==ge&&!U&&(i.colorMask(ge,ge,ge,ge),j=ge)},setLocked:function(ge){U=ge},setClear:function(ge,fe,Ne,gt,Ct){Ct===!0&&(ge*=gt,fe*=gt,Ne*=gt),he.set(ge,fe,Ne,gt),ee.equals(he)===!1&&(i.clearColor(ge,fe,Ne,gt),ee.copy(he))},reset:function(){U=!1,j=null,ee.set(-1,0,0,0)}}}function n(){let U=!1,he=!1,j=null,ee=null,ge=null;return{setReversed:function(fe){if(he!==fe){const Ne=e.get("EXT_clip_control");he?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT);const gt=ge;ge=null,this.setClear(gt)}he=fe},getReversed:function(){return he},setTest:function(fe){fe?ue(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(fe){j!==fe&&!U&&(i.depthMask(fe),j=fe)},setFunc:function(fe){if(he&&(fe=jg[fe]),ee!==fe){switch(fe){case Ta:i.depthFunc(i.NEVER);break;case Aa:i.depthFunc(i.ALWAYS);break;case Ra:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case Ca:i.depthFunc(i.EQUAL);break;case Pa:i.depthFunc(i.GEQUAL);break;case La:i.depthFunc(i.GREATER);break;case Ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ee=fe}},setLocked:function(fe){U=fe},setClear:function(fe){ge!==fe&&(he&&(fe=1-fe),i.clearDepth(fe),ge=fe)},reset:function(){U=!1,j=null,ee=null,ge=null,he=!1}}}function s(){let U=!1,he=null,j=null,ee=null,ge=null,fe=null,Ne=null,gt=null,Ct=null;return{setTest:function(nt){U||(nt?ue(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(nt){he!==nt&&!U&&(i.stencilMask(nt),he=nt)},setFunc:function(nt,hn,Nn){(j!==nt||ee!==hn||ge!==Nn)&&(i.stencilFunc(nt,hn,Nn),j=nt,ee=hn,ge=Nn)},setOp:function(nt,hn,Nn){(fe!==nt||Ne!==hn||gt!==Nn)&&(i.stencilOp(nt,hn,Nn),fe=nt,Ne=hn,gt=Nn)},setLocked:function(nt){U=nt},setClear:function(nt){Ct!==nt&&(i.clearStencil(nt),Ct=nt)},reset:function(){U=!1,he=null,j=null,ee=null,ge=null,fe=null,Ne=null,gt=null,Ct=null}}}const r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},p=new WeakMap,f=[],g=null,x=!1,m=null,d=null,v=null,y=null,_=null,P=null,A=null,R=new ce(0,0,0),L=0,b=!1,S=null,T=null,D=null,k=null,X=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,B=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(V)[1]),Y=B>=1):V.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),Y=B>=2);let oe=null,ae={};const me=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),Qe=new rt().fromArray(me),$=new rt().fromArray(Le);function ne(U,he,j,ee){const ge=new Uint8Array(4),fe=i.createTexture();i.bindTexture(U,fe),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<j;Ne++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,ee,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(he+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return fe}const ye={};ye[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(i.DEPTH_TEST),o.setFunc(_s),We(!1),Xe(Zl),ue(i.CULL_FACE),O(jn);function ue(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function Pe(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Ue(U,he){return h[U]!==he?(i.bindFramebuffer(U,he),h[U]=he,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=he),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=he),!0):!1}function He(U,he){let j=f,ee=!1;if(U){j=p.get(he),j===void 0&&(j=[],p.set(he,j));const ge=U.textures;if(j.length!==ge.length||j[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Ne=ge.length;fe<Ne;fe++)j[fe]=i.COLOR_ATTACHMENT0+fe;j.length=ge.length,ee=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,ee=!0);ee&&i.drawBuffers(j)}function ft(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const $e={[Ai]:i.FUNC_ADD,[id]:i.FUNC_SUBTRACT,[sd]:i.FUNC_REVERSE_SUBTRACT};$e[rd]=i.MIN,$e[od]=i.MAX;const xt={[ad]:i.ZERO,[ld]:i.ONE,[cd]:i.SRC_COLOR,[ba]:i.SRC_ALPHA,[md]:i.SRC_ALPHA_SATURATE,[fd]:i.DST_COLOR,[ud]:i.DST_ALPHA,[hd]:i.ONE_MINUS_SRC_COLOR,[Ea]:i.ONE_MINUS_SRC_ALPHA,[pd]:i.ONE_MINUS_DST_COLOR,[dd]:i.ONE_MINUS_DST_ALPHA,[gd]:i.CONSTANT_COLOR,[xd]:i.ONE_MINUS_CONSTANT_COLOR,[vd]:i.CONSTANT_ALPHA,[_d]:i.ONE_MINUS_CONSTANT_ALPHA};function O(U,he,j,ee,ge,fe,Ne,gt,Ct,nt){if(U===jn){x===!0&&(Pe(i.BLEND),x=!1);return}if(x===!1&&(ue(i.BLEND),x=!0),U!==nd){if(U!==m||nt!==b){if((d!==Ai||_!==Ai)&&(i.blendEquation(i.FUNC_ADD),d=Ai,_=Ai),nt)switch(U){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vt:i.blendFunc(i.ONE,i.ONE);break;case Ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ec:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vt:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ec:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,y=null,P=null,A=null,R.set(0,0,0),L=0,m=U,b=nt}return}ge=ge||he,fe=fe||j,Ne=Ne||ee,(he!==d||ge!==_)&&(i.blendEquationSeparate($e[he],$e[ge]),d=he,_=ge),(j!==v||ee!==y||fe!==P||Ne!==A)&&(i.blendFuncSeparate(xt[j],xt[ee],xt[fe],xt[Ne]),v=j,y=ee,P=fe,A=Ne),(gt.equals(R)===!1||Ct!==L)&&(i.blendColor(gt.r,gt.g,gt.b,Ct),R.copy(gt),L=Ct),m=U,b=!1}function rn(U,he){U.side===Dt?Pe(i.CULL_FACE):ue(i.CULL_FACE);let j=U.side===Bt;he&&(j=!j),We(j),U.blending===ds&&U.transparent===!1?O(jn):O(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const ee=U.stencilWrite;a.setTest(ee),ee&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ht(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function We(U){S!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),S=U)}function Xe(U){U!==Qu?(ue(i.CULL_FACE),U!==T&&(U===Zl?i.cullFace(i.BACK):U===ed?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),T=U}function Ae(U){U!==D&&(Y&&i.lineWidth(U),D=U)}function ht(U,he,j){U?(ue(i.POLYGON_OFFSET_FILL),(k!==he||X!==j)&&(i.polygonOffset(he,j),k=he,X=j)):Pe(i.POLYGON_OFFSET_FILL)}function Te(U){U?ue(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function C(U){U===void 0&&(U=i.TEXTURE0+q-1),oe!==U&&(i.activeTexture(U),oe=U)}function M(U,he,j){j===void 0&&(oe===null?j=i.TEXTURE0+q-1:j=oe);let ee=ae[j];ee===void 0&&(ee={type:void 0,texture:void 0},ae[j]=ee),(ee.type!==U||ee.texture!==he)&&(oe!==j&&(i.activeTexture(j),oe=j),i.bindTexture(U,he||ye[U]),ee.type=U,ee.texture=he)}function H(){const U=ae[oe];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Je(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(U){Qe.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Qe.copy(U))}function _e(U){$.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),$.copy(U))}function Ye(U,he){let j=c.get(he);j===void 0&&(j=new WeakMap,c.set(he,j));let ee=j.get(U);ee===void 0&&(ee=i.getUniformBlockIndex(he,U.name),j.set(U,ee))}function Be(U,he){const ee=c.get(he).get(U);l.get(he)!==ee&&(i.uniformBlockBinding(he,ee,U.__bindingPointIndex),l.set(he,ee))}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},oe=null,ae={},h={},p=new WeakMap,f=[],g=null,x=!1,m=null,d=null,v=null,y=null,_=null,P=null,A=null,R=new ce(0,0,0),L=0,b=!1,S=null,T=null,D=null,k=null,X=null,Qe.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Pe,bindFramebuffer:Ue,drawBuffers:He,useProgram:ft,setBlending:O,setMaterial:rn,setFlipSided:We,setCullFace:Xe,setLineWidth:Ae,setPolygonOffset:ht,setScissorTest:Te,activeTexture:C,bindTexture:M,unbindTexture:H,compressedTexImage2D:Q,compressedTexImage3D:te,texImage2D:ve,texImage3D:Ce,updateUBOMapping:Ye,uniformBlockBinding:Be,texStorage2D:Je,texStorage3D:se,texSubImage2D:Z,texSubImage3D:be,compressedTexSubImage2D:de,compressedTexSubImage3D:xe,scissor:Ie,viewport:_e,reset:lt}}function jc(i,e,t,n){const s=Jg(n);switch(t){case zh:return i*e;case Vh:return i*e;case Gh:return i*e*2;case Wh:return i*e/s.components*s.byteLength;case wl:return i*e/s.components*s.byteLength;case Xh:return i*e*2/s.components*s.byteLength;case bl:return i*e*2/s.components*s.byteLength;case Hh:return i*e*3/s.components*s.byteLength;case xn:return i*e*4/s.components*s.byteLength;case El:return i*e*4/s.components*s.byteLength;case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case io:case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:case Ba:return Math.max(i,16)*Math.max(e,8)/4;case Fa:case ka:return Math.max(i,8)*Math.max(e,8)/2;case za:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ro:case il:case sl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yh:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ol:case al:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jg(i){switch(i){case Qn:case Oh:return{byteLength:1,components:1};case rr:case kh:case $n:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case Ui:case yl:case Yn:return{byteLength:4,components:1};case Bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Kg(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,u=new WeakMap;let h;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return f?new OffscreenCanvas(C,M):co("canvas")}function x(C,M,H){let Q=1;const te=Te(C);if((te.width>H||te.height>H)&&(Q=H/Math.max(te.width,te.height)),Q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Z=Math.floor(Q*te.width),be=Math.floor(Q*te.height);h===void 0&&(h=g(Z,be));const de=M?g(Z,be):h;return de.width=Z,de.height=be,de.getContext("2d").drawImage(C,0,0,Z,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Z+"x"+be+")."),de}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),C;return C}function m(C){return C.generateMipmaps}function d(C){i.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,M,H,Q,te=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=M;if(M===i.RED&&(H===i.FLOAT&&(Z=i.R32F),H===i.HALF_FLOAT&&(Z=i.R16F),H===i.UNSIGNED_BYTE&&(Z=i.R8)),M===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.R8UI),H===i.UNSIGNED_SHORT&&(Z=i.R16UI),H===i.UNSIGNED_INT&&(Z=i.R32UI),H===i.BYTE&&(Z=i.R8I),H===i.SHORT&&(Z=i.R16I),H===i.INT&&(Z=i.R32I)),M===i.RG&&(H===i.FLOAT&&(Z=i.RG32F),H===i.HALF_FLOAT&&(Z=i.RG16F),H===i.UNSIGNED_BYTE&&(Z=i.RG8)),M===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RG8UI),H===i.UNSIGNED_SHORT&&(Z=i.RG16UI),H===i.UNSIGNED_INT&&(Z=i.RG32UI),H===i.BYTE&&(Z=i.RG8I),H===i.SHORT&&(Z=i.RG16I),H===i.INT&&(Z=i.RG32I)),M===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),H===i.UNSIGNED_INT&&(Z=i.RGB32UI),H===i.BYTE&&(Z=i.RGB8I),H===i.SHORT&&(Z=i.RGB16I),H===i.INT&&(Z=i.RGB32I)),M===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),H===i.UNSIGNED_INT&&(Z=i.RGBA32UI),H===i.BYTE&&(Z=i.RGBA8I),H===i.SHORT&&(Z=i.RGBA16I),H===i.INT&&(Z=i.RGBA32I)),M===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),M===i.RGBA){const be=te?Mo:qe.getTransfer(Q);H===i.FLOAT&&(Z=i.RGBA32F),H===i.HALF_FLOAT&&(Z=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Z=be===it?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(C,M){let H;return C?M===null||M===Ui||M===Ss?H=i.DEPTH24_STENCIL8:M===Yn?H=i.DEPTH32F_STENCIL8:M===rr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ui||M===Ss?H=i.DEPTH_COMPONENT24:M===Yn?H=i.DEPTH_COMPONENT32F:M===rr&&(H=i.DEPTH_COMPONENT16),H}function P(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==vn&&C.minFilter!==Tn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function A(C){const M=C.target;M.removeEventListener("dispose",A),L(M),M.isVideoTexture&&u.delete(M)}function R(C){const M=C.target;M.removeEventListener("dispose",R),S(M)}function L(C){const M=n.get(C);if(M.__webglInit===void 0)return;const H=C.source,Q=p.get(H);if(Q){const te=Q[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&b(C),Object.keys(Q).length===0&&p.delete(H)}n.remove(C)}function b(C){const M=n.get(C);i.deleteTexture(M.__webglTexture);const H=C.source,Q=p.get(H);delete Q[M.__cacheKey],o.memory.textures--}function S(C){const M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let te=0;te<M.__webglFramebuffer[Q].length;te++)i.deleteFramebuffer(M.__webglFramebuffer[Q][te]);else i.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[Q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const H=C.textures;for(let Q=0,te=H.length;Q<te;Q++){const Z=n.get(H[Q]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(H[Q])}n.remove(C)}let T=0;function D(){T=0}function k(){const C=T;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),T+=1,C}function X(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function q(C,M){const H=n.get(C);if(C.isVideoTexture&&Ae(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){const Q=C.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(H,C,M);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+M)}function Y(C,M){const H=n.get(C);if(C.version>0&&H.__version!==C.version){$(H,C,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+M)}function B(C,M){const H=n.get(C);if(C.version>0&&H.__version!==C.version){$(H,C,M);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+M)}function V(C,M){const H=n.get(C);if(C.version>0&&H.__version!==C.version){ne(H,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+M)}const oe={[sr]:i.REPEAT,[Pi]:i.CLAMP_TO_EDGE,[Na]:i.MIRRORED_REPEAT},ae={[vn]:i.NEAREST,[wd]:i.NEAREST_MIPMAP_NEAREST,[vr]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[Lo]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},me={[Ad]:i.NEVER,[Dd]:i.ALWAYS,[Rd]:i.LESS,[jh]:i.LEQUAL,[Cd]:i.EQUAL,[Id]:i.GEQUAL,[Pd]:i.GREATER,[Ld]:i.NOTEQUAL};function Le(C,M){if(M.type===Yn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Tn||M.magFilter===Lo||M.magFilter===vr||M.magFilter===Li||M.minFilter===Tn||M.minFilter===Lo||M.minFilter===vr||M.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,oe[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,oe[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,oe[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ae[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ae[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,me[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===vn||M.minFilter!==vr&&M.minFilter!==Li||M.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Qe(C,M){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",A));const Q=M.source;let te=p.get(Q);te===void 0&&(te={},p.set(Q,te));const Z=X(M);if(Z!==C.__cacheKey){te[Z]===void 0&&(te[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),te[Z].usedTimes++;const be=te[C.__cacheKey];be!==void 0&&(te[C.__cacheKey].usedTimes--,be.usedTimes===0&&b(M)),C.__cacheKey=Z,C.__webglTexture=te[Z].texture}return H}function $(C,M,H){let Q=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=i.TEXTURE_3D);const te=Qe(C,M),Z=M.source;t.bindTexture(Q,C.__webglTexture,i.TEXTURE0+H);const be=n.get(Z);if(Z.version!==be.__version||te===!0){t.activeTexture(i.TEXTURE0+H);const de=qe.getPrimaries(qe.workingColorSpace),xe=M.colorSpace===hi?null:qe.getPrimaries(M.colorSpace),Je=M.colorSpace===hi||de===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let se=x(M.image,!1,s.maxTextureSize);se=ht(M,se);const ve=r.convert(M.format,M.colorSpace),Ce=r.convert(M.type);let Ie=y(M.internalFormat,ve,Ce,M.colorSpace,M.isVideoTexture);Le(Q,M);let _e;const Ye=M.mipmaps,Be=M.isVideoTexture!==!0,lt=be.__version===void 0||te===!0,U=Z.dataReady,he=P(M,se);if(M.isDepthTexture)Ie=_(M.format===ws,M.type),lt&&(Be?t.texStorage2D(i.TEXTURE_2D,1,Ie,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,Ie,se.width,se.height,0,ve,Ce,null));else if(M.isDataTexture)if(Ye.length>0){Be&&lt&&t.texStorage2D(i.TEXTURE_2D,he,Ie,Ye[0].width,Ye[0].height);for(let j=0,ee=Ye.length;j<ee;j++)_e=Ye[j],Be?U&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,_e.width,_e.height,ve,Ce,_e.data):t.texImage2D(i.TEXTURE_2D,j,Ie,_e.width,_e.height,0,ve,Ce,_e.data);M.generateMipmaps=!1}else Be?(lt&&t.texStorage2D(i.TEXTURE_2D,he,Ie,se.width,se.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se.width,se.height,ve,Ce,se.data)):t.texImage2D(i.TEXTURE_2D,0,Ie,se.width,se.height,0,ve,Ce,se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Be&&lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,Ie,Ye[0].width,Ye[0].height,se.depth);for(let j=0,ee=Ye.length;j<ee;j++)if(_e=Ye[j],M.format!==xn)if(ve!==null)if(Be){if(U)if(M.layerUpdates.size>0){const ge=jc(_e.width,_e.height,M.format,M.type);for(const fe of M.layerUpdates){const Ne=_e.data.subarray(fe*ge/_e.data.BYTES_PER_ELEMENT,(fe+1)*ge/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,fe,_e.width,_e.height,1,ve,Ne)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,_e.width,_e.height,se.depth,ve,_e.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Ie,_e.width,_e.height,se.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,_e.width,_e.height,se.depth,ve,Ce,_e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,Ie,_e.width,_e.height,se.depth,0,ve,Ce,_e.data)}else{Be&&lt&&t.texStorage2D(i.TEXTURE_2D,he,Ie,Ye[0].width,Ye[0].height);for(let j=0,ee=Ye.length;j<ee;j++)_e=Ye[j],M.format!==xn?ve!==null?Be?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,_e.width,_e.height,ve,_e.data):t.compressedTexImage2D(i.TEXTURE_2D,j,Ie,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?U&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,_e.width,_e.height,ve,Ce,_e.data):t.texImage2D(i.TEXTURE_2D,j,Ie,_e.width,_e.height,0,ve,Ce,_e.data)}else if(M.isDataArrayTexture)if(Be){if(lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,Ie,se.width,se.height,se.depth),U)if(M.layerUpdates.size>0){const j=jc(se.width,se.height,M.format,M.type);for(const ee of M.layerUpdates){const ge=se.data.subarray(ee*j/se.data.BYTES_PER_ELEMENT,(ee+1)*j/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,se.width,se.height,1,ve,Ce,ge)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ve,Ce,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,se.width,se.height,se.depth,0,ve,Ce,se.data);else if(M.isData3DTexture)Be?(lt&&t.texStorage3D(i.TEXTURE_3D,he,Ie,se.width,se.height,se.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ve,Ce,se.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,se.width,se.height,se.depth,0,ve,Ce,se.data);else if(M.isFramebufferTexture){if(lt)if(Be)t.texStorage2D(i.TEXTURE_2D,he,Ie,se.width,se.height);else{let j=se.width,ee=se.height;for(let ge=0;ge<he;ge++)t.texImage2D(i.TEXTURE_2D,ge,Ie,j,ee,0,ve,Ce,null),j>>=1,ee>>=1}}else if(Ye.length>0){if(Be&&lt){const j=Te(Ye[0]);t.texStorage2D(i.TEXTURE_2D,he,Ie,j.width,j.height)}for(let j=0,ee=Ye.length;j<ee;j++)_e=Ye[j],Be?U&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,ve,Ce,_e):t.texImage2D(i.TEXTURE_2D,j,Ie,ve,Ce,_e);M.generateMipmaps=!1}else if(Be){if(lt){const j=Te(se);t.texStorage2D(i.TEXTURE_2D,he,Ie,j.width,j.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Ce,se)}else t.texImage2D(i.TEXTURE_2D,0,Ie,ve,Ce,se);m(M)&&d(Q),be.__version=Z.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ne(C,M,H){if(M.image.length!==6)return;const Q=Qe(C,M),te=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);const Z=n.get(te);if(te.version!==Z.__version||Q===!0){t.activeTexture(i.TEXTURE0+H);const be=qe.getPrimaries(qe.workingColorSpace),de=M.colorSpace===hi?null:qe.getPrimaries(M.colorSpace),xe=M.colorSpace===hi||be===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const Je=M.isCompressedTexture||M.image[0].isCompressedTexture,se=M.image[0]&&M.image[0].isDataTexture,ve=[];for(let ee=0;ee<6;ee++)!Je&&!se?ve[ee]=x(M.image[ee],!0,s.maxCubemapSize):ve[ee]=se?M.image[ee].image:M.image[ee],ve[ee]=ht(M,ve[ee]);const Ce=ve[0],Ie=r.convert(M.format,M.colorSpace),_e=r.convert(M.type),Ye=y(M.internalFormat,Ie,_e,M.colorSpace),Be=M.isVideoTexture!==!0,lt=Z.__version===void 0||Q===!0,U=te.dataReady;let he=P(M,Ce);Le(i.TEXTURE_CUBE_MAP,M);let j;if(Je){Be&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,he,Ye,Ce.width,Ce.height);for(let ee=0;ee<6;ee++){j=ve[ee].mipmaps;for(let ge=0;ge<j.length;ge++){const fe=j[ge];M.format!==xn?Ie!==null?Be?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,0,0,fe.width,fe.height,Ie,fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,Ye,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,0,0,fe.width,fe.height,Ie,_e,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,Ye,fe.width,fe.height,0,Ie,_e,fe.data)}}}else{if(j=M.mipmaps,Be&&lt){j.length>0&&he++;const ee=Te(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,he,Ye,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(se){Be?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ve[ee].width,ve[ee].height,Ie,_e,ve[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ye,ve[ee].width,ve[ee].height,0,Ie,_e,ve[ee].data);for(let ge=0;ge<j.length;ge++){const Ne=j[ge].image[ee].image;Be?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,0,0,Ne.width,Ne.height,Ie,_e,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,Ye,Ne.width,Ne.height,0,Ie,_e,Ne.data)}}else{Be?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ie,_e,ve[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ye,Ie,_e,ve[ee]);for(let ge=0;ge<j.length;ge++){const fe=j[ge];Be?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,0,0,Ie,_e,fe.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,Ye,Ie,_e,fe.image[ee])}}}m(M)&&d(i.TEXTURE_CUBE_MAP),Z.__version=te.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ye(C,M,H,Q,te,Z){const be=r.convert(H.format,H.colorSpace),de=r.convert(H.type),xe=y(H.internalFormat,be,de,H.colorSpace),Je=n.get(M),se=n.get(H);if(se.__renderTarget=M,!Je.__hasExternalTextures){const ve=Math.max(1,M.width>>Z),Ce=Math.max(1,M.height>>Z);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,Z,xe,ve,Ce,M.depth,0,be,de,null):t.texImage2D(te,Z,xe,ve,Ce,0,be,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Xe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,te,se.__webglTexture,0,We(M)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,te,se.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(C,M,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){const Q=M.depthTexture,te=Q&&Q.isDepthTexture?Q.type:null,Z=_(M.stencilBuffer,te),be=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=We(M);Xe(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,Z,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Z,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Z,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,C)}else{const Q=M.textures;for(let te=0;te<Q.length;te++){const Z=Q[te],be=r.convert(Z.format,Z.colorSpace),de=r.convert(Z.type),xe=y(Z.internalFormat,be,de,Z.colorSpace),Je=We(M);H&&Xe(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je,xe,M.width,M.height):Xe(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je,xe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,xe,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(M.depthTexture);Q.__renderTarget=M,(!Q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q(M.depthTexture,0);const te=Q.__webglTexture,Z=We(M);if(M.depthTexture.format===fs)Xe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(M.depthTexture.format===ws)Xe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Ue(C){const M=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const Q=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){const te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",te)};Q.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=Q}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Pe(M.__webglFramebuffer,C)}else if(H){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=i.createRenderbuffer(),ue(M.__webglDepthbuffer[Q],C,!1);else{const te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ue(M.__webglDepthbuffer,C,!1);else{const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(C,M,H){const Q=n.get(C);M!==void 0&&ye(Q.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ue(C)}function ft(C){const M=C.texture,H=n.get(C),Q=n.get(M);C.addEventListener("dispose",R);const te=C.textures,Z=C.isWebGLCubeRenderTarget===!0,be=te.length>1;if(be||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=M.version,o.memory.textures++),Z){H.__webglFramebuffer=[];for(let de=0;de<6;de++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[de]=[];for(let xe=0;xe<M.mipmaps.length;xe++)H.__webglFramebuffer[de][xe]=i.createFramebuffer()}else H.__webglFramebuffer[de]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let de=0;de<M.mipmaps.length;de++)H.__webglFramebuffer[de]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(be)for(let de=0,xe=te.length;de<xe;de++){const Je=n.get(te[de]);Je.__webglTexture===void 0&&(Je.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Xe(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let de=0;de<te.length;de++){const xe=te[de];H.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[de]);const Je=r.convert(xe.format,xe.colorSpace),se=r.convert(xe.type),ve=y(xe.internalFormat,Je,se,xe.colorSpace,C.isXRRenderTarget===!0),Ce=We(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,ve,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,H.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Le(i.TEXTURE_CUBE_MAP,M);for(let de=0;de<6;de++)if(M.mipmaps&&M.mipmaps.length>0)for(let xe=0;xe<M.mipmaps.length;xe++)ye(H.__webglFramebuffer[de][xe],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,xe);else ye(H.__webglFramebuffer[de],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(M)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let de=0,xe=te.length;de<xe;de++){const Je=te[de],se=n.get(Je);t.bindTexture(i.TEXTURE_2D,se.__webglTexture),Le(i.TEXTURE_2D,Je),ye(H.__webglFramebuffer,C,Je,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,0),m(Je)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(de=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,Q.__webglTexture),Le(de,M),M.mipmaps&&M.mipmaps.length>0)for(let xe=0;xe<M.mipmaps.length;xe++)ye(H.__webglFramebuffer[xe],C,M,i.COLOR_ATTACHMENT0,de,xe);else ye(H.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,de,0);m(M)&&d(de),t.unbindTexture()}C.depthBuffer&&Ue(C)}function $e(C){const M=C.textures;for(let H=0,Q=M.length;H<Q;H++){const te=M[H];if(m(te)){const Z=v(C),be=n.get(te).__webglTexture;t.bindTexture(Z,be),d(Z),t.unbindTexture()}}}const xt=[],O=[];function rn(C){if(C.samples>0){if(Xe(C)===!1){const M=C.textures,H=C.width,Q=C.height;let te=i.COLOR_BUFFER_BIT;const Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(C),de=M.length>1;if(de)for(let xe=0;xe<M.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let xe=0;xe<M.length;xe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);const Je=n.get(M[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Je,0)}i.blitFramebuffer(0,0,H,Q,0,0,H,Q,te,i.NEAREST),l===!0&&(xt.length=0,O.length=0,xt.push(i.COLOR_ATTACHMENT0+xe),C.depthBuffer&&C.resolveDepthBuffer===!1&&(xt.push(Z),O.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let xe=0;xe<M.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);const Je=n.get(M[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function We(C){return Math.min(s.maxSamples,C.samples)}function Xe(C){const M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ae(C){const M=o.render.frame;u.get(C)!==M&&(u.set(C,M),C.update())}function ht(C,M){const H=C.colorSpace,Q=C.format,te=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Rs&&H!==hi&&(qe.getTransfer(H)===it?(Q!==xn||te!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function Te(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=D,this.setTexture2D=q,this.setTexture2DArray=Y,this.setTexture3D=B,this.setTextureCube=V,this.rebindTextures=He,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Xe}function Zg(i,e){function t(n,s=hi){let r;const o=qe.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===Ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oh)return i.BYTE;if(n===kh)return i.SHORT;if(n===rr)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===zh)return i.ALPHA;if(n===Hh)return i.RGB;if(n===xn)return i.RGBA;if(n===Vh)return i.LUMINANCE;if(n===Gh)return i.LUMINANCE_ALPHA;if(n===fs)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===Wh)return i.RED;if(n===wl)return i.RED_INTEGER;if(n===Xh)return i.RG;if(n===bl)return i.RG_INTEGER;if(n===El)return i.RGBA_INTEGER;if(n===to||n===no||n===io||n===so)if(o===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===to)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===to)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fa||n===Oa||n===ka||n===Ba)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===za||n===Ha||n===Va)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===za||n===Ha)return o===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Va)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ga||n===Wa||n===Xa||n===Ya||n===qa||n===ja||n===$a||n===Ja||n===Ka||n===Za||n===Qa||n===el||n===tl||n===nl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ga)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wa)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xa)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ya)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qa)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$a)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ja)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ka)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qa)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===el)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tl)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nl)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ro||n===il||n===sl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ro)return o===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yh||n===rl||n===ol||n===al)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Qg extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class je extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ex={type:"move"};class sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ex)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new je;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nx=`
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

}`;class ix{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new zt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new kt({vertexShader:tx,fragmentShader:nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new z(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sx extends Cs{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,p=null,f=null,g=null;const x=new ix,m=t.getContextAttributes();let d=null,v=null;const y=[],_=[],P=new ie;let A=null;const R=new Qt;R.viewport=new rt;const L=new Qt;L.viewport=new rt;const b=[R,L],S=new Qg;let T=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ne=y[$];return ne===void 0&&(ne=new sa,y[$]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function($){let ne=y[$];return ne===void 0&&(ne=new sa,y[$]=ne),ne.getGripSpace()},this.getHand=function($){let ne=y[$];return ne===void 0&&(ne=new sa,y[$]=ne),ne.getHandSpace()};function k($){const ne=_.indexOf($.inputSource);if(ne===-1)return;const ye=y[ne];ye!==void 0&&(ye.update($.inputSource,$.frame,c||o),ye.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",q);for(let $=0;$<y.length;$++){const ne=_[$];ne!==null&&(_[$]=null,y[$].disconnect(ne))}T=null,D=null,x.reset(),e.setRenderTarget(d),f=null,p=null,h=null,s=null,v=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",X),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){const ne={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new _n(f.framebufferWidth,f.framebufferHeight,{format:xn,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ne=null,ye=null,ue=null;m.depth&&(ue=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=m.stencil?ws:fs,ye=m.stencil?Ss:Ui);const Pe={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};h=new XRWebGLBinding(s,t),p=h.createProjectionLayer(Pe),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),v=new _n(p.textureWidth,p.textureHeight,{format:xn,type:Qn,depthTexture:new ou(p.textureWidth,p.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Qe.setContext(s),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q($){for(let ne=0;ne<$.removed.length;ne++){const ye=$.removed[ne],ue=_.indexOf(ye);ue>=0&&(_[ue]=null,y[ue].disconnect(ye))}for(let ne=0;ne<$.added.length;ne++){const ye=$.added[ne];let ue=_.indexOf(ye);if(ue===-1){for(let Ue=0;Ue<y.length;Ue++)if(Ue>=_.length){_.push(ye),ue=Ue;break}else if(_[Ue]===null){_[Ue]=ye,ue=Ue;break}if(ue===-1)break}const Pe=y[ue];Pe&&Pe.connect(ye)}}const Y=new E,B=new E;function V($,ne,ye){Y.setFromMatrixPosition(ne.matrixWorld),B.setFromMatrixPosition(ye.matrixWorld);const ue=Y.distanceTo(B),Pe=ne.projectionMatrix.elements,Ue=ye.projectionMatrix.elements,He=Pe[14]/(Pe[10]-1),ft=Pe[14]/(Pe[10]+1),$e=(Pe[9]+1)/Pe[5],xt=(Pe[9]-1)/Pe[5],O=(Pe[8]-1)/Pe[0],rn=(Ue[8]+1)/Ue[0],We=He*O,Xe=He*rn,Ae=ue/(-O+rn),ht=Ae*-O;if(ne.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ht),$.translateZ(Ae),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Pe[10]===-1)$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Te=He+Ae,C=ft+Ae,M=We-ht,H=Xe+(ue-ht),Q=$e*ft/C*Te,te=xt*ft/C*Te;$.projectionMatrix.makePerspective(M,H,Q,te,Te,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function oe($,ne){ne===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ne.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ne=$.near,ye=$.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(ye=x.depthFar)),S.near=L.near=R.near=ne,S.far=L.far=R.far=ye,(T!==S.near||D!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),T=S.near,D=S.far),R.layers.mask=$.layers.mask|2,L.layers.mask=$.layers.mask|4,S.layers.mask=R.layers.mask|L.layers.mask;const ue=$.parent,Pe=S.cameras;oe(S,ue);for(let Ue=0;Ue<Pe.length;Ue++)oe(Pe[Ue],ue);Pe.length===2?V(S,R,L):S.projectionMatrix.copy(R.projectionMatrix),ae($,S,ue)};function ae($,ne,ye){ye===null?$.matrix.copy(ne.matrixWorld):($.matrix.copy(ye.matrixWorld),$.matrix.invert(),$.matrix.multiply(ne.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=or*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function($){l=$,p!==null&&(p.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let me=null;function Le($,ne){if(u=ne.getViewerPose(c||o),g=ne,u!==null){const ye=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let ue=!1;ye.length!==S.cameras.length&&(S.cameras.length=0,ue=!0);for(let Ue=0;Ue<ye.length;Ue++){const He=ye[Ue];let ft=null;if(f!==null)ft=f.getViewport(He);else{const xt=h.getViewSubImage(p,He);ft=xt.viewport,Ue===0&&(e.setRenderTargetTextures(v,xt.colorTexture,p.ignoreDepthValues?void 0:xt.depthStencilTexture),e.setRenderTarget(v))}let $e=b[Ue];$e===void 0&&($e=new Qt,$e.layers.enable(Ue),$e.viewport=new rt,b[Ue]=$e),$e.matrix.fromArray(He.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(He.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(ft.x,ft.y,ft.width,ft.height),Ue===0&&(S.matrix.copy($e.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ue===!0&&S.cameras.push($e)}const Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")){const Ue=h.getDepthInformation(ye[0]);Ue&&Ue.isValid&&Ue.texture&&x.init(e,Ue,s.renderState)}}for(let ye=0;ye<y.length;ye++){const ue=_[ye],Pe=y[ye];ue!==null&&Pe!==void 0&&Pe.update(ue,ne,c||o)}me&&me($,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}const Qe=new ru;Qe.setAnimationLoop(Le),this.setAnimationLoop=function($){me=$},this.dispose=function(){}}}const wi=new In,rx=new ot;function ox(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,nu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,v,y,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,v,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Bt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Bt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const v=e.get(d),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,wi.copy(_),wi.x*=-1,wi.y*=-1,wi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),m.envMapRotation.value.setFromMatrix4(rx.makeRotationFromEuler(wi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Bt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){const v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ax(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=s[v.id];_===void 0&&(g(v),_=u(v),s[v.id]=_,v.addEventListener("dispose",m));const P=y.program;n.updateUBOMapping(v,P);const A=e.render.frame;r[v.id]!==A&&(p(v),r[v.id]=A)}function u(v){const y=h();v.__bindingPointIndex=y;const _=i.createBuffer(),P=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){const y=s[v.id],_=v.uniforms,P=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,R=_.length;A<R;A++){const L=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,S=L.length;b<S;b++){const T=L[b];if(f(T,A,b,P)===!0){const D=T.__offset,k=Array.isArray(T.value)?T.value:[T.value];let X=0;for(let q=0;q<k.length;q++){const Y=k[q],B=x(Y);typeof Y=="number"||typeof Y=="boolean"?(T.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,D+X,T.__data)):Y.isMatrix3?(T.__data[0]=Y.elements[0],T.__data[1]=Y.elements[1],T.__data[2]=Y.elements[2],T.__data[3]=0,T.__data[4]=Y.elements[3],T.__data[5]=Y.elements[4],T.__data[6]=Y.elements[5],T.__data[7]=0,T.__data[8]=Y.elements[6],T.__data[9]=Y.elements[7],T.__data[10]=Y.elements[8],T.__data[11]=0):(Y.toArray(T.__data,X),X+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,y,_,P){const A=v.value,R=y+"_"+_;if(P[R]===void 0)return typeof A=="number"||typeof A=="boolean"?P[R]=A:P[R]=A.clone(),!0;{const L=P[R];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return P[R]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(v){const y=v.uniforms;let _=0;const P=16;for(let R=0,L=y.length;R<L;R++){const b=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,T=b.length;S<T;S++){const D=b[S],k=Array.isArray(D.value)?D.value:[D.value];for(let X=0,q=k.length;X<q;X++){const Y=k[X],B=x(Y),V=_%P,oe=V%B.boundary,ae=V+oe;_+=oe,ae!==0&&P-ae<B.storage&&(_+=P-ae),D.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=B.storage}}}const A=_%P;return A>0&&(_+=P-A),v.__size=_,v.__cache={},this}function x(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(const v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}class lx{constructor(e={}){const{canvas:t=Jd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,d=null;const v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Zt,this.toneMapping=di,this.toneMappingExposure=1;const _=this;let P=!1,A=0,R=0,L=null,b=-1,S=null;const T=new rt,D=new rt;let k=null;const X=new ce(0);let q=0,Y=t.width,B=t.height,V=1,oe=null,ae=null;const me=new rt(0,0,Y,B),Le=new rt(0,0,Y,B);let Qe=!1;const $=new Rl;let ne=!1,ye=!1;const ue=new ot,Pe=new ot,Ue=new E,He=new rt,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $e=!1;function xt(){return L===null?V:1}let O=n;function rn(w,N){return t.getContext(w,N)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${vl}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",fe,!1),O===null){const N="webgl2";if(O=rn(N,w),O===null)throw rn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let We,Xe,Ae,ht,Te,C,M,H,Q,te,Z,be,de,xe,Je,se,ve,Ce,Ie,_e,Ye,Be,lt,U;function he(){We=new f0(O),We.init(),Be=new Zg(O,We),Xe=new a0(O,We,e,Be),Ae=new $g(O,We),Xe.reverseDepthBuffer&&p&&Ae.buffers.depth.setReversed(!0),ht=new g0(O),Te=new Ug,C=new Kg(O,We,Ae,Te,Xe,Be,ht),M=new c0(_),H=new d0(_),Q=new wf(O),lt=new r0(O,Q),te=new p0(O,Q,ht,lt),Z=new v0(O,te,Q,ht),Ie=new x0(O,Xe,C),se=new l0(Te),be=new Dg(_,M,H,We,Xe,lt,se),de=new ox(_,Te),xe=new Fg,Je=new Vg(We),Ce=new s0(_,M,H,Ae,Z,f,l),ve=new qg(_,Z,Xe),U=new ax(O,ht,Xe,Ae),_e=new o0(O,We,ht),Ye=new m0(O,We,ht),ht.programs=be.programs,_.capabilities=Xe,_.extensions=We,_.properties=Te,_.renderLists=xe,_.shadowMap=ve,_.state=Ae,_.info=ht}he();const j=new sx(_,O);this.xr=j,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const w=We.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=We.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(w){w!==void 0&&(V=w,this.setSize(Y,B,!1))},this.getSize=function(w){return w.set(Y,B)},this.setSize=function(w,N,G=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=w,B=N,t.width=Math.floor(w*V),t.height=Math.floor(N*V),G===!0&&(t.style.width=w+"px",t.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(Y*V,B*V).floor()},this.setDrawingBufferSize=function(w,N,G){Y=w,B=N,V=G,t.width=Math.floor(w*G),t.height=Math.floor(N*G),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(T)},this.getViewport=function(w){return w.copy(me)},this.setViewport=function(w,N,G,W){w.isVector4?me.set(w.x,w.y,w.z,w.w):me.set(w,N,G,W),Ae.viewport(T.copy(me).multiplyScalar(V).round())},this.getScissor=function(w){return w.copy(Le)},this.setScissor=function(w,N,G,W){w.isVector4?Le.set(w.x,w.y,w.z,w.w):Le.set(w,N,G,W),Ae.scissor(D.copy(Le).multiplyScalar(V).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(w){Ae.setScissorTest(Qe=w)},this.setOpaqueSort=function(w){oe=w},this.setTransparentSort=function(w){ae=w},this.getClearColor=function(w){return w.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(w=!0,N=!0,G=!0){let W=0;if(w){let F=!1;if(L!==null){const re=L.texture.format;F=re===El||re===bl||re===wl}if(F){const re=L.texture.type,pe=re===Qn||re===Ui||re===rr||re===Ss||re===Ml||re===Sl,Me=Ce.getClearColor(),Se=Ce.getClearAlpha(),De=Me.r,Fe=Me.g,we=Me.b;pe?(g[0]=De,g[1]=Fe,g[2]=we,g[3]=Se,O.clearBufferuiv(O.COLOR,0,g)):(x[0]=De,x[1]=Fe,x[2]=we,x[3]=Se,O.clearBufferiv(O.COLOR,0,x))}else W|=O.COLOR_BUFFER_BIT}N&&(W|=O.DEPTH_BUFFER_BIT),G&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),xe.dispose(),Je.dispose(),Te.dispose(),M.dispose(),H.dispose(),Z.dispose(),lt.dispose(),U.dispose(),be.dispose(),j.dispose(),j.removeEventListener("sessionstart",Wl),j.removeEventListener("sessionend",Xl),xi.stop()};function ee(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const w=ht.autoReset,N=ve.enabled,G=ve.autoUpdate,W=ve.needsUpdate,F=ve.type;he(),ht.autoReset=w,ve.enabled=N,ve.autoUpdate=G,ve.needsUpdate=W,ve.type=F}function fe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ne(w){const N=w.target;N.removeEventListener("dispose",Ne),gt(N)}function gt(w){Ct(w),Te.remove(w)}function Ct(w){const N=Te.get(w).programs;N!==void 0&&(N.forEach(function(G){be.releaseProgram(G)}),w.isShaderMaterial&&be.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,G,W,F,re){N===null&&(N=ft);const pe=F.isMesh&&F.matrixWorld.determinant()<0,Me=Ju(w,N,G,W,F);Ae.setMaterial(W,pe);let Se=G.index,De=1;if(W.wireframe===!0){if(Se=te.getWireframeAttribute(G),Se===void 0)return;De=2}const Fe=G.drawRange,we=G.attributes.position;let Ze=Fe.start*De,ct=(Fe.start+Fe.count)*De;re!==null&&(Ze=Math.max(Ze,re.start*De),ct=Math.min(ct,(re.start+re.count)*De)),Se!==null?(Ze=Math.max(Ze,0),ct=Math.min(ct,Se.count)):we!=null&&(Ze=Math.max(Ze,0),ct=Math.min(ct,we.count));const ut=ct-Ze;if(ut<0||ut===1/0)return;lt.setup(F,W,Me,G,Se);let Ht,et=_e;if(Se!==null&&(Ht=Q.get(Se),et=Ye,et.setIndex(Ht)),F.isMesh)W.wireframe===!0?(Ae.setLineWidth(W.wireframeLinewidth*xt()),et.setMode(O.LINES)):et.setMode(O.TRIANGLES);else if(F.isLine){let Ee=W.linewidth;Ee===void 0&&(Ee=1),Ae.setLineWidth(Ee*xt()),F.isLineSegments?et.setMode(O.LINES):F.isLineLoop?et.setMode(O.LINE_LOOP):et.setMode(O.LINE_STRIP)}else F.isPoints?et.setMode(O.POINTS):F.isSprite&&et.setMode(O.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)et.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))et.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ee=F._multiDrawStarts,Fn=F._multiDrawCounts,tt=F._multiDrawCount,un=Se?Q.get(Se).bytesPerElement:1,Hi=Te.get(W).currentProgram.getUniforms();for(let $t=0;$t<tt;$t++)Hi.setValue(O,"_gl_DrawID",$t),et.render(Ee[$t]/un,Fn[$t])}else if(F.isInstancedMesh)et.renderInstances(Ze,ut,F.count);else if(G.isInstancedBufferGeometry){const Ee=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Fn=Math.min(G.instanceCount,Ee);et.renderInstances(Ze,ut,Fn)}else et.render(Ze,ut)};function nt(w,N,G){w.transparent===!0&&w.side===Dt&&w.forceSinglePass===!1?(w.side=Bt,w.needsUpdate=!0,xr(w,N,G),w.side=pi,w.needsUpdate=!0,xr(w,N,G),w.side=Dt):xr(w,N,G)}this.compile=function(w,N,G=null){G===null&&(G=w),d=Je.get(G),d.init(N),y.push(d),G.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),w!==G&&w.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();const W=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const re=F.material;if(re)if(Array.isArray(re))for(let pe=0;pe<re.length;pe++){const Me=re[pe];nt(Me,G,F),W.add(Me)}else nt(re,G,F),W.add(re)}),y.pop(),d=null,W},this.compileAsync=function(w,N,G=null){const W=this.compile(w,N,G);return new Promise(F=>{function re(){if(W.forEach(function(pe){Te.get(pe).currentProgram.isReady()&&W.delete(pe)}),W.size===0){F(w);return}setTimeout(re,10)}We.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let hn=null;function Nn(w){hn&&hn(w)}function Wl(){xi.stop()}function Xl(){xi.start()}const xi=new ru;xi.setAnimationLoop(Nn),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(w){hn=w,j.setAnimationLoop(w),w===null?xi.stop():xi.start()},j.addEventListener("sessionstart",Wl),j.addEventListener("sessionend",Xl),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(N),N=j.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,N,L),d=Je.get(w,y.length),d.init(N),y.push(d),Pe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$.setFromProjectionMatrix(Pe),ye=this.localClippingEnabled,ne=se.init(this.clippingPlanes,ye),m=xe.get(w,v.length),m.init(),v.push(m),j.enabled===!0&&j.isPresenting===!0){const re=_.xr.getDepthSensingMesh();re!==null&&Po(re,N,-1/0,_.sortObjects)}Po(w,N,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(oe,ae),$e=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,$e&&Ce.addToRenderList(m,w),this.info.render.frame++,ne===!0&&se.beginShadows();const G=d.state.shadowsArray;ve.render(G,w,N),ne===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,F=m.transmissive;if(d.setupLights(),N.isArrayCamera){const re=N.cameras;if(F.length>0)for(let pe=0,Me=re.length;pe<Me;pe++){const Se=re[pe];ql(W,F,w,Se)}$e&&Ce.render(w);for(let pe=0,Me=re.length;pe<Me;pe++){const Se=re[pe];Yl(m,w,Se,Se.viewport)}}else F.length>0&&ql(W,F,w,N),$e&&Ce.render(w),Yl(m,w,N);L!==null&&(C.updateMultisampleRenderTarget(L),C.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(_,w,N),lt.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(d=y[y.length-1],ne===!0&&se.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Po(w,N,G,W){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||$.intersectsSprite(w)){W&&He.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Pe);const pe=Z.update(w),Me=w.material;Me.visible&&m.push(w,pe,Me,G,He.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||$.intersectsObject(w))){const pe=Z.update(w),Me=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),He.copy(w.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),He.copy(pe.boundingSphere.center)),He.applyMatrix4(w.matrixWorld).applyMatrix4(Pe)),Array.isArray(Me)){const Se=pe.groups;for(let De=0,Fe=Se.length;De<Fe;De++){const we=Se[De],Ze=Me[we.materialIndex];Ze&&Ze.visible&&m.push(w,pe,Ze,G,He.z,we)}}else Me.visible&&m.push(w,pe,Me,G,He.z,null)}}const re=w.children;for(let pe=0,Me=re.length;pe<Me;pe++)Po(re[pe],N,G,W)}function Yl(w,N,G,W){const F=w.opaque,re=w.transmissive,pe=w.transparent;d.setupLightsView(G),ne===!0&&se.setGlobalState(_.clippingPlanes,G),W&&Ae.viewport(T.copy(W)),F.length>0&&gr(F,N,G),re.length>0&&gr(re,N,G),pe.length>0&&gr(pe,N,G),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function ql(w,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[W.id]===void 0&&(d.state.transmissionRenderTarget[W.id]=new _n(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?$n:Qn,minFilter:Li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));const re=d.state.transmissionRenderTarget[W.id],pe=W.viewport||T;re.setSize(pe.z,pe.w);const Me=_.getRenderTarget();_.setRenderTarget(re),_.getClearColor(X),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),$e&&Ce.render(G);const Se=_.toneMapping;_.toneMapping=di;const De=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),d.setupLightsView(W),ne===!0&&se.setGlobalState(_.clippingPlanes,W),gr(w,G,W),C.updateMultisampleRenderTarget(re),C.updateRenderTargetMipmap(re),We.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let we=0,Ze=N.length;we<Ze;we++){const ct=N[we],ut=ct.object,Ht=ct.geometry,et=ct.material,Ee=ct.group;if(et.side===Dt&&ut.layers.test(W.layers)){const Fn=et.side;et.side=Bt,et.needsUpdate=!0,jl(ut,G,W,Ht,et,Ee),et.side=Fn,et.needsUpdate=!0,Fe=!0}}Fe===!0&&(C.updateMultisampleRenderTarget(re),C.updateRenderTargetMipmap(re))}_.setRenderTarget(Me),_.setClearColor(X,q),De!==void 0&&(W.viewport=De),_.toneMapping=Se}function gr(w,N,G){const W=N.isScene===!0?N.overrideMaterial:null;for(let F=0,re=w.length;F<re;F++){const pe=w[F],Me=pe.object,Se=pe.geometry,De=W===null?pe.material:W,Fe=pe.group;Me.layers.test(G.layers)&&jl(Me,N,G,Se,De,Fe)}}function jl(w,N,G,W,F,re){w.onBeforeRender(_,N,G,W,F,re),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(_,N,G,W,w,re),F.transparent===!0&&F.side===Dt&&F.forceSinglePass===!1?(F.side=Bt,F.needsUpdate=!0,_.renderBufferDirect(G,N,W,F,w,re),F.side=pi,F.needsUpdate=!0,_.renderBufferDirect(G,N,W,F,w,re),F.side=Dt):_.renderBufferDirect(G,N,W,F,w,re),w.onAfterRender(_,N,G,W,F,re)}function xr(w,N,G){N.isScene!==!0&&(N=ft);const W=Te.get(w),F=d.state.lights,re=d.state.shadowsArray,pe=F.state.version,Me=be.getParameters(w,F.state,re,N,G),Se=be.getProgramCacheKey(Me);let De=W.programs;W.environment=w.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(w.isMeshStandardMaterial?H:M).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,De===void 0&&(w.addEventListener("dispose",Ne),De=new Map,W.programs=De);let Fe=De.get(Se);if(Fe!==void 0){if(W.currentProgram===Fe&&W.lightsStateVersion===pe)return Jl(w,Me),Fe}else Me.uniforms=be.getUniforms(w),w.onBeforeCompile(Me,_),Fe=be.acquireProgram(Me,Se),De.set(Se,Fe),W.uniforms=Me.uniforms;const we=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(we.clippingPlanes=se.uniform),Jl(w,Me),W.needsLights=Zu(w),W.lightsStateVersion=pe,W.needsLights&&(we.ambientLightColor.value=F.state.ambient,we.lightProbe.value=F.state.probe,we.directionalLights.value=F.state.directional,we.directionalLightShadows.value=F.state.directionalShadow,we.spotLights.value=F.state.spot,we.spotLightShadows.value=F.state.spotShadow,we.rectAreaLights.value=F.state.rectArea,we.ltc_1.value=F.state.rectAreaLTC1,we.ltc_2.value=F.state.rectAreaLTC2,we.pointLights.value=F.state.point,we.pointLightShadows.value=F.state.pointShadow,we.hemisphereLights.value=F.state.hemi,we.directionalShadowMap.value=F.state.directionalShadowMap,we.directionalShadowMatrix.value=F.state.directionalShadowMatrix,we.spotShadowMap.value=F.state.spotShadowMap,we.spotLightMatrix.value=F.state.spotLightMatrix,we.spotLightMap.value=F.state.spotLightMap,we.pointShadowMap.value=F.state.pointShadowMap,we.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=Fe,W.uniformsList=null,Fe}function $l(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=oo.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Jl(w,N){const G=Te.get(w);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Ju(w,N,G,W,F){N.isScene!==!0&&(N=ft),C.resetTextureUnits();const re=N.fog,pe=W.isMeshStandardMaterial?N.environment:null,Me=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Rs,Se=(W.isMeshStandardMaterial?H:M).get(W.envMap||pe),De=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Fe=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),we=!!G.morphAttributes.position,Ze=!!G.morphAttributes.normal,ct=!!G.morphAttributes.color;let ut=di;W.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ut=_.toneMapping);const Ht=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,et=Ht!==void 0?Ht.length:0,Ee=Te.get(W),Fn=d.state.lights;if(ne===!0&&(ye===!0||w!==S)){const on=w===S&&W.id===b;se.setState(W,w,on)}let tt=!1;W.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==Fn.state.version||Ee.outputColorSpace!==Me||F.isBatchedMesh&&Ee.batching===!1||!F.isBatchedMesh&&Ee.batching===!0||F.isBatchedMesh&&Ee.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ee.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ee.instancing===!1||!F.isInstancedMesh&&Ee.instancing===!0||F.isSkinnedMesh&&Ee.skinning===!1||!F.isSkinnedMesh&&Ee.skinning===!0||F.isInstancedMesh&&Ee.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ee.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ee.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ee.instancingMorph===!1&&F.morphTexture!==null||Ee.envMap!==Se||W.fog===!0&&Ee.fog!==re||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==se.numPlanes||Ee.numIntersection!==se.numIntersection)||Ee.vertexAlphas!==De||Ee.vertexTangents!==Fe||Ee.morphTargets!==we||Ee.morphNormals!==Ze||Ee.morphColors!==ct||Ee.toneMapping!==ut||Ee.morphTargetsCount!==et)&&(tt=!0):(tt=!0,Ee.__version=W.version);let un=Ee.currentProgram;tt===!0&&(un=xr(W,N,F));let Hi=!1,$t=!1,Os=!1;const dt=un.getUniforms(),Sn=Ee.uniforms;if(Ae.useProgram(un.program)&&(Hi=!0,$t=!0,Os=!0),W.id!==b&&(b=W.id,$t=!0),Hi||S!==w){Ae.buffers.depth.getReversed()?(ue.copy(w.projectionMatrix),Zd(ue),Qd(ue),dt.setValue(O,"projectionMatrix",ue)):dt.setValue(O,"projectionMatrix",w.projectionMatrix),dt.setValue(O,"viewMatrix",w.matrixWorldInverse);const ni=dt.map.cameraPosition;ni!==void 0&&ni.setValue(O,Ue.setFromMatrixPosition(w.matrixWorld)),Xe.logarithmicDepthBuffer&&dt.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&dt.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,$t=!0,Os=!0)}if(F.isSkinnedMesh){dt.setOptional(O,F,"bindMatrix"),dt.setOptional(O,F,"bindMatrixInverse");const on=F.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),dt.setValue(O,"boneTexture",on.boneTexture,C))}F.isBatchedMesh&&(dt.setOptional(O,F,"batchingTexture"),dt.setValue(O,"batchingTexture",F._matricesTexture,C),dt.setOptional(O,F,"batchingIdTexture"),dt.setValue(O,"batchingIdTexture",F._indirectTexture,C),dt.setOptional(O,F,"batchingColorTexture"),F._colorsTexture!==null&&dt.setValue(O,"batchingColorTexture",F._colorsTexture,C));const ks=G.morphAttributes;if((ks.position!==void 0||ks.normal!==void 0||ks.color!==void 0)&&Ie.update(F,G,un),($t||Ee.receiveShadow!==F.receiveShadow)&&(Ee.receiveShadow=F.receiveShadow,dt.setValue(O,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Sn.envMap.value=Se,Sn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(Sn.envMapIntensity.value=N.environmentIntensity),$t&&(dt.setValue(O,"toneMappingExposure",_.toneMappingExposure),Ee.needsLights&&Ku(Sn,Os),re&&W.fog===!0&&de.refreshFogUniforms(Sn,re),de.refreshMaterialUniforms(Sn,W,V,B,d.state.transmissionRenderTarget[w.id]),oo.upload(O,$l(Ee),Sn,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(oo.upload(O,$l(Ee),Sn,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&dt.setValue(O,"center",F.center),dt.setValue(O,"modelViewMatrix",F.modelViewMatrix),dt.setValue(O,"normalMatrix",F.normalMatrix),dt.setValue(O,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const on=W.uniformsGroups;for(let ni=0,ii=on.length;ni<ii;ni++){const Kl=on[ni];U.update(Kl,un),U.bind(Kl,un)}}return un}function Ku(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Zu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,N,G){Te.get(w.texture).__webglTexture=N,Te.get(w.depthTexture).__webglTexture=G;const W=Te.get(w);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||We.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){const G=Te.get(w);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,G=0){L=w,A=N,R=G;let W=!0,F=null,re=!1,pe=!1;if(w){const Se=Te.get(w);if(Se.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(O.FRAMEBUFFER,null),W=!1;else if(Se.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(Se.__hasExternalTextures)C.rebindTextures(w,Te.get(w.texture).__webglTexture,Te.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const we=w.depthTexture;if(Se.__boundDepthTexture!==we){if(we!==null&&Te.has(we)&&(w.width!==we.image.width||w.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}const De=w.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(pe=!0);const Fe=Te.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Fe[N])?F=Fe[N][G]:F=Fe[N],re=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?F=Te.get(w).__webglMultisampledFramebuffer:Array.isArray(Fe)?F=Fe[G]:F=Fe,T.copy(w.viewport),D.copy(w.scissor),k=w.scissorTest}else T.copy(me).multiplyScalar(V).floor(),D.copy(Le).multiplyScalar(V).floor(),k=Qe;if(Ae.bindFramebuffer(O.FRAMEBUFFER,F)&&W&&Ae.drawBuffers(w,F),Ae.viewport(T),Ae.scissor(D),Ae.setScissorTest(k),re){const Se=Te.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,Se.__webglTexture,G)}else if(pe){const Se=Te.get(w.texture),De=N||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Se.__webglTexture,G||0,De)}b=-1},this.readRenderTargetPixels=function(w,N,G,W,F,re,pe){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pe!==void 0&&(Me=Me[pe]),Me){Ae.bindFramebuffer(O.FRAMEBUFFER,Me);try{const Se=w.texture,De=Se.format,Fe=Se.type;if(!Xe.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-W&&G>=0&&G<=w.height-F&&O.readPixels(N,G,W,F,Be.convert(De),Be.convert(Fe),re)}finally{const Se=L!==null?Te.get(L).__webglFramebuffer:null;Ae.bindFramebuffer(O.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(w,N,G,W,F,re,pe){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pe!==void 0&&(Me=Me[pe]),Me){const Se=w.texture,De=Se.format,Fe=Se.type;if(!Xe.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-W&&G>=0&&G<=w.height-F){Ae.bindFramebuffer(O.FRAMEBUFFER,Me);const we=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,we),O.bufferData(O.PIXEL_PACK_BUFFER,re.byteLength,O.STREAM_READ),O.readPixels(N,G,W,F,Be.convert(De),Be.convert(Fe),0);const Ze=L!==null?Te.get(L).__webglFramebuffer:null;Ae.bindFramebuffer(O.FRAMEBUFFER,Ze);const ct=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Kd(O,ct,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,we),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,re),O.deleteBuffer(we),O.deleteSync(ct),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,G=0){w.isTexture!==!0&&(Js("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);const W=Math.pow(2,-G),F=Math.floor(w.image.width*W),re=Math.floor(w.image.height*W),pe=N!==null?N.x:0,Me=N!==null?N.y:0;C.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,G,0,0,pe,Me,F,re),Ae.unbindTexture()},this.copyTextureToTexture=function(w,N,G=null,W=null,F=0){w.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1],N=arguments[2],F=arguments[3]||0,G=null);let re,pe,Me,Se,De,Fe,we,Ze,ct;const ut=w.isCompressedTexture?w.mipmaps[F]:w.image;G!==null?(re=G.max.x-G.min.x,pe=G.max.y-G.min.y,Me=G.isBox3?G.max.z-G.min.z:1,Se=G.min.x,De=G.min.y,Fe=G.isBox3?G.min.z:0):(re=ut.width,pe=ut.height,Me=ut.depth||1,Se=0,De=0,Fe=0),W!==null?(we=W.x,Ze=W.y,ct=W.z):(we=0,Ze=0,ct=0);const Ht=Be.convert(N.format),et=Be.convert(N.type);let Ee;N.isData3DTexture?(C.setTexture3D(N,0),Ee=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(C.setTexture2DArray(N,0),Ee=O.TEXTURE_2D_ARRAY):(C.setTexture2D(N,0),Ee=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);const Fn=O.getParameter(O.UNPACK_ROW_LENGTH),tt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),un=O.getParameter(O.UNPACK_SKIP_PIXELS),Hi=O.getParameter(O.UNPACK_SKIP_ROWS),$t=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ut.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ut.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Se),O.pixelStorei(O.UNPACK_SKIP_ROWS,De),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Fe);const Os=w.isDataArrayTexture||w.isData3DTexture,dt=N.isDataArrayTexture||N.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const Sn=Te.get(w),ks=Te.get(N),on=Te.get(Sn.__renderTarget),ni=Te.get(ks.__renderTarget);Ae.bindFramebuffer(O.READ_FRAMEBUFFER,on.__webglFramebuffer),Ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,ni.__webglFramebuffer);for(let ii=0;ii<Me;ii++)Os&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Te.get(w).__webglTexture,F,Fe+ii),w.isDepthTexture?(dt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Te.get(N).__webglTexture,F,ct+ii),O.blitFramebuffer(Se,De,re,pe,we,Ze,re,pe,O.DEPTH_BUFFER_BIT,O.NEAREST)):dt?O.copyTexSubImage3D(Ee,F,we,Ze,ct+ii,Se,De,re,pe):O.copyTexSubImage2D(Ee,F,we,Ze,ct+ii,Se,De,re,pe);Ae.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else dt?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Ee,F,we,Ze,ct,re,pe,Me,Ht,et,ut.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Ee,F,we,Ze,ct,re,pe,Me,Ht,ut.data):O.texSubImage3D(Ee,F,we,Ze,ct,re,pe,Me,Ht,et,ut):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,F,we,Ze,re,pe,Ht,et,ut.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,F,we,Ze,ut.width,ut.height,Ht,ut.data):O.texSubImage2D(O.TEXTURE_2D,F,we,Ze,re,pe,Ht,et,ut);O.pixelStorei(O.UNPACK_ROW_LENGTH,Fn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,tt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,un),O.pixelStorei(O.UNPACK_SKIP_ROWS,Hi),O.pixelStorei(O.UNPACK_SKIP_IMAGES,$t),F===0&&N.generateMipmaps&&O.generateMipmap(Ee),Ae.unbindTexture()},this.copyTextureToTexture3D=function(w,N,G=null,W=null,F=0){return w.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,w=arguments[2],N=arguments[3],F=arguments[4]||0),Js('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,G,W,F)},this.initRenderTarget=function(w){Te.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),Ae.unbindTexture()},this.resetState=function(){A=0,R=0,L=null,Ae.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}}class Yt{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ce(e),this.density=t}clone(){return new Yt(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class cx extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class hx{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ll,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ft=new E;class ho{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),s=st(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),s=st(s,this.array),r=st(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ho(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Cn extends gi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ns;const Gs=new E,is=new E,ss=new E,rs=new ie,Ws=new ie,uu=new ot,Br=new E,Xs=new E,zr=new E,$c=new ie,ra=new ie,Jc=new ie;class Kn extends yt{constructor(e=new Cn){if(super(),this.isSprite=!0,this.type="Sprite",ns===void 0){ns=new at;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new hx(t,5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute("position",new ho(n,3,0,!1)),ns.setAttribute("uv",new ho(n,2,3,!1))}this.geometry=ns,this.material=e,this.center=new ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),is.setFromMatrixScale(this.matrixWorld),uu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-ss.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Hr(Br.set(-.5,-.5,0),ss,o,is,s,r),Hr(Xs.set(.5,-.5,0),ss,o,is,s,r),Hr(zr.set(.5,.5,0),ss,o,is,s,r),$c.set(0,0),ra.set(1,0),Jc.set(1,1);let a=e.ray.intersectTriangle(Br,Xs,zr,!1,Gs);if(a===null&&(Hr(Xs.set(-.5,.5,0),ss,o,is,s,r),ra.set(0,1),a=e.ray.intersectTriangle(Br,zr,Xs,!1,Gs),a===null))return;const l=e.ray.origin.distanceTo(Gs);l<e.near||l>e.far||t.push({distance:l,point:Gs.clone(),uv:cn.getInterpolation(Gs,Br,Xs,zr,$c,ra,Jc,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Hr(i,e,t,n,s,r){rs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ws.x=r*rs.x-s*rs.y,Ws.y=s*rs.x+r*rs.y):Ws.copy(rs),i.copy(e),i.x+=Ws.x,i.y+=Ws.y,i.applyMatrix4(uu)}class Es extends gi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const uo=new E,fo=new E,Kc=new ot,Ys=new Al,Vr=new fr,oa=new E,Zc=new E;class po extends yt{constructor(e=new at,t=new Es){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)uo.fromBufferAttribute(t,s-1),fo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=uo.distanceTo(fo);e.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(s),Vr.radius+=r,e.ray.intersectsSphere(Vr)===!1)return;Kc.copy(s).invert(),Ys.copy(e.ray).applyMatrix4(Kc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){const d=u.getX(x),v=u.getX(x+1),y=Gr(this,e,Ys,l,d,v);y&&t.push(y)}if(this.isLineLoop){const x=u.getX(g-1),m=u.getX(f),d=Gr(this,e,Ys,l,x,m);d&&t.push(d)}}else{const f=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){const d=Gr(this,e,Ys,l,x,x+1);d&&t.push(d)}if(this.isLineLoop){const x=Gr(this,e,Ys,l,g-1,f);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Gr(i,e,t,n,s,r){const o=i.geometry.attributes.position;if(uo.fromBufferAttribute(o,s),fo.fromBufferAttribute(o,r),t.distanceSqToSegment(uo,fo,oa,Zc)>n)return;oa.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(oa);if(!(l<e.near||l>e.far))return{distance:l,point:Zc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Qc=new E,eh=new E;class du extends po{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Qc.fromBufferAttribute(t,s),eh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qc.distanceTo(eh);e.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class mo extends gi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const th=new ot,hl=new Al,Wr=new fr,Xr=new E;class ul extends yt{constructor(e=new at,t=new mo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(s),Wr.radius+=r,e.ray.intersectsSphere(Wr)===!1)return;th.copy(s).invert(),hl.copy(e.ray).applyMatrix4(th);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const p=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=p,x=f;g<x;g++){const m=c.getX(g);Xr.fromBufferAttribute(h,m),nh(Xr,m,l,s,e,t,this)}}else{const p=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=p,x=f;g<x;g++)Xr.fromBufferAttribute(h,g),nh(Xr,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function nh(i,e,t,n,s,r,o){const a=hl.distanceSqToPoint(i);if(a<t){const l=new E;hl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class fu extends zt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Dn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],p=n[s+1]-u,f=(o-u)/p;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ie:new E);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new E,s=[],r=[],o=[],a=new E,l=new ot;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new E)}r[0]=new E,o[0]=new E;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Tt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Tt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ll extends Dn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ie){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*u-f*h+this.aX,c=p*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ux extends Ll{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Il(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let p=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;p*=u,f*=u,s(o,a,p,f)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Yr=new E,aa=new Il,la=new Il,ca=new Il;class dx extends Dn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new E){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Yr.subVectors(s[0],s[1]).add(s[0]),c=Yr);const h=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Yr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Yr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),aa.initNonuniformCatmullRom(c.x,h.x,p.x,u.x,g,x,m),la.initNonuniformCatmullRom(c.y,h.y,p.y,u.y,g,x,m),ca.initNonuniformCatmullRom(c.z,h.z,p.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(aa.initCatmullRom(c.x,h.x,p.x,u.x,this.tension),la.initCatmullRom(c.y,h.y,p.y,u.y,this.tension),ca.initCatmullRom(c.z,h.z,p.z,u.z,this.tension));return n.set(aa.calc(l),la.calc(l),ca.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new E().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ih(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function fx(i,e){const t=1-i;return t*t*e}function px(i,e){return 2*(1-i)*i*e}function mx(i,e){return i*i*e}function er(i,e,t,n){return fx(i,e)+px(i,t)+mx(i,n)}function gx(i,e){const t=1-i;return t*t*t*e}function xx(i,e){const t=1-i;return 3*t*t*i*e}function vx(i,e){return 3*(1-i)*i*i*e}function _x(i,e){return i*i*i*e}function tr(i,e,t,n,s){return gx(i,e)+xx(i,t)+vx(i,n)+_x(i,s)}class pu extends Dn{constructor(e=new ie,t=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ie){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(tr(e,s.x,r.x,o.x,a.x),tr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yx extends Dn{constructor(e=new E,t=new E,n=new E,s=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new E){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(tr(e,s.x,r.x,o.x,a.x),tr(e,s.y,r.y,o.y,a.y),tr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class mu extends Dn{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mx extends Dn{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gu extends Dn{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(er(e,s.x,r.x,o.x),er(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sx extends Dn{constructor(e=new E,t=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new E){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(er(e,s.x,r.x,o.x),er(e,s.y,r.y,o.y),er(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xu extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(ih(a,l.x,c.x,u.x,h.x),ih(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ie().fromArray(s))}return this}}var sh=Object.freeze({__proto__:null,ArcCurve:ux,CatmullRomCurve3:dx,CubicBezierCurve:pu,CubicBezierCurve3:yx,EllipseCurve:Ll,LineCurve:mu,LineCurve3:Mx,QuadraticBezierCurve:gu,QuadraticBezierCurve3:Sx,SplineCurve:xu});class wx extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new sh[s.type]().fromJSON(s))}return this}}class go extends wx{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new mu(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new gu(this.currentPoint.clone(),new ie(e,t),new ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new pu(this.currentPoint.clone(),new ie(e,t),new ie(n,s),new ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new xu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const c=new Ll(e,t,n,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class wo extends at{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Tt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/t,h=new E,p=new ie,f=new E,g=new E,x=new E;let m=0,d=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,f.x=d*1,f.y=-m,f.z=d*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,f.x=d*1,f.y=-m,f.z=d*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=t;v++){const y=n+v*u*s,_=Math.sin(y),P=Math.cos(y);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*_,h.y=e[A].y,h.z=e[A].x*P,o.push(h.x,h.y,h.z),p.x=v/t,p.y=A/(e.length-1),a.push(p.x,p.y);const R=l[3*A+0]*_,L=l[3*A+1],b=l[3*A+0]*P;c.push(R,L,b)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){const _=y+v*e.length,P=_,A=_+e.length,R=_+e.length+1,L=_+1;r.push(P,A,L),r.push(R,L,A)}this.setIndex(r),this.setAttribute("position",new Ge(o,3)),this.setAttribute("uv",new Ge(a,2)),this.setAttribute("normal",new Ge(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wo(e.points,e.segments,e.phiStart,e.phiLength)}}class fi extends wo{constructor(e=1,t=1,n=4,s=8){const r=new go;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new fi(e.radius,e.length,e.capSegments,e.radialSegments)}}class Wt extends at{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new E,u=new ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){const f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[p]/e+1)/2,u.y=(o[p+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ge(o,3)),this.setAttribute("normal",new Ge(a,3)),this.setAttribute("uv",new Ge(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wt(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Rt extends at{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],p=[],f=[];let g=0;const x=[],m=n/2;let d=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Ge(h,3)),this.setAttribute("normal",new Ge(p,3)),this.setAttribute("uv",new Ge(f,2));function v(){const _=new E,P=new E;let A=0;const R=(t-e)/n;for(let L=0;L<=r;L++){const b=[],S=L/r,T=S*(t-e)+e;for(let D=0;D<=s;D++){const k=D/s,X=k*l+a,q=Math.sin(X),Y=Math.cos(X);P.x=T*q,P.y=-S*n+m,P.z=T*Y,h.push(P.x,P.y,P.z),_.set(q,R,Y).normalize(),p.push(_.x,_.y,_.z),f.push(k,1-S),b.push(g++)}x.push(b)}for(let L=0;L<s;L++)for(let b=0;b<r;b++){const S=x[b][L],T=x[b+1][L],D=x[b+1][L+1],k=x[b][L+1];(e>0||b!==0)&&(u.push(S,T,k),A+=3),(t>0||b!==r-1)&&(u.push(T,D,k),A+=3)}c.addGroup(d,A,0),d+=A}function y(_){const P=g,A=new ie,R=new E;let L=0;const b=_===!0?e:t,S=_===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,m*S,0),p.push(0,S,0),f.push(.5,.5),g++;const T=g;for(let D=0;D<=s;D++){const X=D/s*l+a,q=Math.cos(X),Y=Math.sin(X);R.x=b*Y,R.y=m*S,R.z=b*q,h.push(R.x,R.y,R.z),p.push(0,S,0),A.x=q*.5+.5,A.y=Y*.5*S+.5,f.push(A.x,A.y),g++}for(let D=0;D<s;D++){const k=P+D,X=T+D;_===!0?u.push(X,X+1,k):u.push(X+1,X,k),L+=3}c.addGroup(d,L,_===!0?1:2),d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ut extends Rt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ut(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bo extends at{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Ge(r,3)),this.setAttribute("normal",new Ge(r.slice(),3)),this.setAttribute("uv",new Ge(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new E,_=new E,P=new E;for(let A=0;A<t.length;A+=3)f(t[A+0],y),f(t[A+1],_),f(t[A+2],P),l(y,_,P,v)}function l(v,y,_,P){const A=P+1,R=[];for(let L=0;L<=A;L++){R[L]=[];const b=v.clone().lerp(_,L/A),S=y.clone().lerp(_,L/A),T=A-L;for(let D=0;D<=T;D++)D===0&&L===A?R[L][D]=b:R[L][D]=b.clone().lerp(S,D/T)}for(let L=0;L<A;L++)for(let b=0;b<2*(A-L)-1;b++){const S=Math.floor(b/2);b%2===0?(p(R[L][S+1]),p(R[L+1][S]),p(R[L][S])):(p(R[L][S+1]),p(R[L+1][S+1]),p(R[L+1][S]))}}function c(v){const y=new E;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function u(){const v=new E;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const _=m(v)/2/Math.PI+.5,P=d(v)/Math.PI+.5;o.push(_,1-P)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){const y=o[v+0],_=o[v+2],P=o[v+4],A=Math.max(y,_,P),R=Math.min(y,_,P);A>.9&&R<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),P<.2&&(o[v+4]+=1))}}function p(v){r.push(v.x,v.y,v.z)}function f(v,y){const _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){const v=new E,y=new E,_=new E,P=new E,A=new ie,R=new ie,L=new ie;for(let b=0,S=0;b<r.length;b+=9,S+=6){v.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),A.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),L.set(o[S+4],o[S+5]),P.copy(v).add(y).add(_).divideScalar(3);const T=m(P);x(A,S+0,v,T),x(R,S+2,y,T),x(L,S+4,_,T)}}function x(v,y,_,P){P<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=P/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bo(e.vertices,e.indices,e.radius,e.details)}}class Ii extends bo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ii(e.radius,e.detail)}}class vu extends go{constructor(e){super(e),this.uuid=Rn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new go().fromJSON(s))}return this}}const bx={triangulate:function(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=_u(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,p,f;if(n&&(r=Cx(i,e,r,t)),i.length>80*t){a=c=i[0],l=u=i[1];for(let g=t;g<s;g+=t)h=i[g],p=i[g+1],h<a&&(a=h),p<l&&(l=p),h>c&&(c=h),p>u&&(u=p);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return lr(r,o,t,a,l,f,0),o}};function _u(i,e,t,n,s){let r,o;if(s===zx(i,e,t,n)>0)for(r=e;r<t;r+=n)o=rh(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=rh(r,i[r],i[r+1],o);return o&&Eo(o,o.next)&&(hr(o),o=o.next),o}function Ni(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Eo(t,t.next)||pt(t.prev,t,t.next)===0)){if(hr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function lr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Ux(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Tx(i,n,s,r):Ex(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),hr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ax(Ni(i),e,t),lr(i,e,t,n,s,r,2)):o===2&&Rx(i,e,t,n,s,r):lr(Ni(i),e,t,n,s,r,1);break}}}function Ex(i){const e=i.prev,t=i,n=i.next;if(pt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,p=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=p&&g.y>=h&&g.y<=f&&ls(s,a,r,l,o,c,g.x,g.y)&&pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Tx(i,e,t,n){const s=i.prev,r=i,o=i.next;if(pt(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,p=o.y,f=a<l?a<c?a:c:l<c?l:c,g=u<h?u<p?u:p:h<p?h:p,x=a>l?a>c?a:c:l>c?l:c,m=u>h?u>p?u:p:h>p?h:p,d=dl(f,g,e,t,n),v=dl(x,m,e,t,n);let y=i.prevZ,_=i.nextZ;for(;y&&y.z>=d&&_&&_.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ls(a,u,l,h,c,p,y.x,y.y)&&pt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ls(a,u,l,h,c,p,_.x,_.y)&&pt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=d;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ls(a,u,l,h,c,p,y.x,y.y)&&pt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ls(a,u,l,h,c,p,_.x,_.y)&&pt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ax(i,e,t){let n=i;do{const s=n.prev,r=n.next.next;!Eo(s,r)&&yu(s,n,n.next,r)&&cr(s,r)&&cr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),hr(n),hr(n.next),n=i=r),n=n.next}while(n!==i);return Ni(n)}function Rx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ox(o,a)){let l=Mu(o,a);o=Ni(o,o.next),l=Ni(l,l.next),lr(o,e,t,n,s,r,0),lr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Cx(i,e,t,n){const s=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=_u(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Fx(c));for(s.sort(Px),r=0;r<s.length;r++)t=Lx(s[r],t);return t}function Px(i,e){return i.x-e.x}function Lx(i,e){const t=Ix(i,e);if(!t)return e;const n=Mu(t,i);return Ni(n,n.next),Ni(t,t.next)}function Ix(i,e){let t=e,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const p=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=r&&p>n&&(n=p,s=t.x<t.next.x?t:t.next,p===r))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,l=s.x,c=s.y;let u=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&ls(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),cr(t,i)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&Dx(s,t)))&&(s=t,u=h)),t=t.next;while(t!==a);return s}function Dx(i,e){return pt(i.prev,i,e.prev)<0&&pt(e.next,i,i.next)<0}function Ux(i,e,t,n){let s=i;do s.z===0&&(s.z=dl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Nx(s)}function Nx(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function dl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Fx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ls(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Ox(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!kx(i,e)&&(cr(i,e)&&cr(e,i)&&Bx(i,e)&&(pt(i.prev,i,e.prev)||pt(i,e.prev,e))||Eo(i,e)&&pt(i.prev,i,i.next)>0&&pt(e.prev,e,e.next)>0)}function pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Eo(i,e){return i.x===e.x&&i.y===e.y}function yu(i,e,t,n){const s=jr(pt(i,e,t)),r=jr(pt(i,e,n)),o=jr(pt(t,n,i)),a=jr(pt(t,n,e));return!!(s!==r&&o!==a||s===0&&qr(i,t,e)||r===0&&qr(i,n,e)||o===0&&qr(t,i,n)||a===0&&qr(t,e,n))}function qr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function jr(i){return i>0?1:i<0?-1:0}function kx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&yu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function cr(i,e){return pt(i.prev,i,i.next)<0?pt(i,e,i.next)>=0&&pt(i,i.prev,e)>=0:pt(i,e,i.prev)<0||pt(i,i.next,e)<0}function Bx(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Mu(i,e){const t=new fl(i.i,i.x,i.y),n=new fl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function rh(i,e,t,n){const s=new fl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function hr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function zx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class nr{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return nr.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];oh(e),ah(n,e);let o=e.length;t.forEach(oh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,ah(n,t[l]);const a=bx.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function oh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ah(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class ms extends bo{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ms(e.radius,e.detail)}}class Is extends at{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let h=e;const p=(t-e)/s,f=new E,g=new ie;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const d=r+m/n*o;f.x=h*Math.cos(d),f.y=h*Math.sin(d),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=p}for(let x=0;x<s;x++){const m=x*(n+1);for(let d=0;d<n;d++){const v=d+m,y=v,_=v+n+1,P=v+n+2,A=v+1;a.push(y,_,A),a.push(_,P,A)}}this.setIndex(a),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(c,3)),this.setAttribute("uv",new Ge(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Is(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class xo extends at{constructor(e=new vu([new ie(0,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ge(s,3)),this.setAttribute("normal",new Ge(r,3)),this.setAttribute("uv",new Ge(o,2));function c(u){const h=s.length/3,p=u.extractPoints(t);let f=p.shape;const g=p.holes;nr.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,d=g.length;m<d;m++){const v=g[m];nr.isClockWise(v)===!0&&(g[m]=v.reverse())}const x=nr.triangulateShape(f,g);for(let m=0,d=g.length;m<d;m++){const v=g[m];f=f.concat(v)}for(let m=0,d=f.length;m<d;m++){const v=f[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,d=x.length;m<d;m++){const v=x[m],y=v[0]+h,_=v[1]+h,P=v[2]+h;n.push(y,_,P),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Hx(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new xo(n,e.curveSegments)}}function Hx(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Ke extends at{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new E,p=new E,f=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){const v=[],y=d/n;let _=0;d===0&&o===0?_=.5/t:d===n&&l===Math.PI&&(_=-.5/t);for(let P=0;P<=t;P++){const A=P/t;h.x=-e*Math.cos(s+A*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(s+A*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),p.copy(h).normalize(),x.push(p.x,p.y,p.z),m.push(A+_,1-y),v.push(c++)}u.push(v)}for(let d=0;d<n;d++)for(let v=0;v<t;v++){const y=u[d][v+1],_=u[d][v],P=u[d+1][v],A=u[d+1][v+1];(d!==0||o>0)&&f.push(y,_,A),(d!==n-1||l<Math.PI)&&f.push(_,P,A)}this.setIndex(f),this.setAttribute("position",new Ge(g,3)),this.setAttribute("normal",new Ge(x,3)),this.setAttribute("uv",new Ge(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ke(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Pn extends at{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new E,h=new E,p=new E;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const x=g/s*r,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),p.subVectors(h,u).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,d=(s+1)*(f-1)+g,v=(s+1)*f+g;o.push(x,m,v),o.push(m,d,v)}this.setIndex(o),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(l,3)),this.setAttribute("uv",new Ge(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Vx extends kt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class Re extends gi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qh,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Dl extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class en extends Dl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ha=new ot,lh=new E,ch=new E;class Su{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rl,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;lh.setFromMatrixPosition(e.matrixWorld),t.position.copy(lh),ch.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ch),t.updateMatrixWorld(),ha.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ha),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ha)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const hh=new ot,qs=new E,ua=new E;class Gx extends Su{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),qs.setFromMatrixPosition(e.matrixWorld),n.position.copy(qs),ua.copy(n.position),ua.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ua),n.updateMatrixWorld(),s.makeTranslation(-qs.x,-qs.y,-qs.z),hh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hh)}}class Ul extends Dl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Wx extends Su{constructor(){super(new Cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class tn extends Dl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Wx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Xx{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=uh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=uh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function uh(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vl);const wu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ds{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Yx=new Cl(-1,1,1,-1,0,1);class qx extends at{constructor(){super(),this.setAttribute("position",new Ge([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ge([0,2,0,0,2,0],2))}}const jx=new qx;class Nl{constructor(e){this._mesh=new z(jx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Yx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class $x extends Ds{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof kt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ar.clone(e.uniforms),this.material=new kt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Nl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class dh extends Ds{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Jx extends Ds{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Kx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ie);this._width=n.width,this._height=n.height,t=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:$n}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $x(wu),this.copyPass.material.blending=jn,this.clock=new Xx}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}dh!==void 0&&(o instanceof dh?n=!0:o instanceof Jx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Zx extends Ds{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ce}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const Qx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ce(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ts extends Ds{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ie(e.x,e.y):new ie(256,256),this.clearColor=new ce(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(r,o,{type:$n}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const p=new _n(r,o,{type:$n});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const f=new _n(r,o,{type:$n});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=Qx;this.highPassUniforms=ar.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new kt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ie(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=wu;this.copyUniforms=ar.clone(u.uniforms),this.blendMaterial=new kt({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:vt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ce,this.oldClearAlpha=1,this.basic=new _t,this.fsQuad=new Nl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ie(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ts.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ts.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new kt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new kt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ts.BlurDirectionX=new ie(1,0);Ts.BlurDirectionY=new ie(0,1);const ev={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class tv extends Ds{constructor(){super();const e=ev;this.uniforms=ar.clone(e.uniforms),this.material=new Vx({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Nl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},qe.getTransfer(this._outputColorSpace)===it&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Lh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ih?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Dh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_l?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Uh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Nh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const fh=()=>{const i=new E;do i.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1);while(i.lengthSq()>1||i.lengthSq()<.01);return i.normalize()};let da=null;function Zn(){if(da)return da;const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.6)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),da=new fu(i)}class nv{constructor(e){this.scene=e,this.items=[]}burst(e,t,n=24,s=18){const r=new Float32Array(n*3),o=[];for(let u=0;u<n;u++)r.set([e.x,e.y,e.z],u*3),o.push(fh().multiplyScalar(s*(.3+Math.random())));const a=new at;a.setAttribute("position",new Nt(r,3));const l=new mo({color:new ce(t).multiplyScalar(3),size:.4,transparent:!0,blending:vt,depthWrite:!1,toneMapped:!1}),c=new ul(a,l);this.scene.add(c),this.items.push({obj:c,life:.6,max:.6,step:(u,h)=>{for(let p=0;p<n;p++)r[p*3]+=o[p].x*u,r[p*3+1]+=o[p].y*u,r[p*3+2]+=o[p].z*u,o[p].multiplyScalar(Math.exp(-3*u));a.attributes.position.needsUpdate=!0,l.opacity=h.life/h.max}})}ring(e,t,n,s){const r=new _t({color:new ce(t).multiplyScalar(2),wireframe:!0,transparent:!0,blending:vt,depthWrite:!1,toneMapped:!1}),o=new z(new Ke(1,24,16),r);o.position.copy(e),this.scene.add(o),this.items.push({obj:o,life:s,max:s,step:(a,l)=>{const c=1-l.life/l.max;o.scale.setScalar(1+n*c),r.opacity=.55*(1-c)}})}shock(e,t,n,s=4,r=.35){const o=new _t({color:new ce(n).multiplyScalar(3),transparent:!0,side:Dt,blending:vt,depthWrite:!1,toneMapped:!1}),a=new z(new Is(.7,1,40),o);a.position.copy(e),a.lookAt(e.clone().add(t)),this.scene.add(a),this.items.push({obj:a,life:r,max:r,step:(l,c)=>{const u=1-c.life/c.max,h=1-(1-u)*(1-u);a.scale.setScalar(.3+s*h),o.opacity=.9*(1-u)}})}flare(e,t,n=3,s=.18){const r=new Cn({map:Zn(),color:new ce(t).multiplyScalar(1.6),transparent:!0,blending:vt,depthWrite:!1,toneMapped:!1}),o=new Kn(r);o.position.copy(e),this.scene.add(o),o.geometry=o.geometry.clone(),this.items.push({obj:o,life:s,max:s,step:(a,l)=>{const c=1-l.life/l.max;o.scale.setScalar(n*(.6+c)),r.opacity=1-c}})}gather(e,t,n=10,s=2.2){const r=new Float32Array(n*3),o=[];for(let h=0;h<n;h++)o.push(fh().multiplyScalar(s*(.6+Math.random()*.6)));const a=new at;a.setAttribute("position",new Nt(r,3));const l=new mo({color:new ce(t).multiplyScalar(2),size:.13,transparent:!0,blending:vt,depthWrite:!1,toneMapped:!1}),c=new ul(a,l);c.frustumCulled=!1,this.scene.add(c);const u=e;this.items.push({obj:c,life:.35,max:.35,step:(h,p)=>{const f=p.life/p.max;for(let g=0;g<n;g++)r[g*3]=u.x+o[g].x*f,r[g*3+1]=u.y+o[g].y*f,r[g*3+2]=u.z+o[g].z*f;a.attributes.position.needsUpdate=!0,l.opacity=1-f*.5}})}lightning(e,t,n,s=1,r=.25){const o=e.clone(),a=t.clone(),l=14,c=new Float32Array((l*2+24)*3),u=new at;u.setAttribute("position",new Nt(c,3));const h=new Es({color:new ce(n).multiplyScalar(4),transparent:!0,blending:vt,depthWrite:!1,toneMapped:!1}),p=new du(u,h);p.frustumCulled=!1,this.scene.add(p);const f=a.clone().sub(o),g=f.length();f.normalize();const x=new E().crossVectors(f,new E(0,1,0));x.lengthSq()<.001&&x.set(1,0,0),x.normalize();const m=new E().crossVectors(x,f),d=Math.min(2.5,g*.06)*s,v=new E,y=new E,_=()=>{let P=0;const A=R=>{c[P++]=R.x,c[P++]=R.y,c[P++]=R.z};v.copy(o);for(let R=1;R<=l;R++){const L=R/l,b=R===l?0:d*Math.sin(L*Math.PI);if(y.copy(o).addScaledVector(f,g*L).addScaledVector(x,(Math.random()-.5)*b).addScaledVector(m,(Math.random()-.5)*b),A(v),A(y),R%4===2&&P<c.length-18){const S=y.clone().addScaledVector(x,(Math.random()-.5)*d*2).addScaledVector(f,g*.06).addScaledVector(m,(Math.random()-.5)*d);A(y),A(S)}v.copy(y)}for(;P<c.length;)c[P++]=a.x,c[P++]=a.y,c[P++]=a.z;u.attributes.position.needsUpdate=!0};_(),this.items.push({obj:p,life:r,max:r,step:(P,A)=>{_(),h.opacity=Math.min(1,A.life/A.max*1.6)*(.7+Math.random()*.3)}}),this.flare(a,n,4*s,r*.8),this.flare(o,n,2*s,r*.5)}update(e){for(let t=this.items.length-1;t>=0;t--){const n=this.items[t];n.life-=e,n.life<=0?(this.scene.remove(n.obj),n.obj.geometry.dispose(),n.obj.material.dispose(),this.items.splice(t,1)):n.step(e,n)}}clear(){for(const e of this.items)e.life=0;this.update(0)}}const ur={midgard:{id:"midgard",name:"Midgard",sub:"New York City · Earth",home:"quicksilver"},asgard:{id:"asgard",name:"Asgard",sub:"The Bifrost · Realm Eternal",home:"thor"},chandilar:{id:"chandilar",name:"Chandilar",sub:"Throneworld of the Shi'ar Empire",home:"gladiator"},deepspace:{id:"deepspace",name:"Deep Space",sub:"The edge of a world marked for Galactus",home:"surfer"},speedforce:{id:"speedforce",name:"The Speed Force",sub:"Where all speed comes from · DC Universe",home:"flash"},mars:{id:"mars",name:"Mars",sub:"Olympus Mons · DC Universe",home:"manhunter"},sol:{id:"sol",name:"Sol",sub:"The Moon, under the yellow sun · DC Universe",home:"superman"},olympia:{id:"olympia",name:"Olympia",sub:"City of the Eternals",home:"makkari"},domo:{id:"domo",name:"The Domo",sub:"The Eternals' ship, above ancient Earth",home:"thena"},emergence:{id:"emergence",name:"The Emergence",sub:"A Celestial is being born inside the Earth",home:"ikaris"},riftworld:{id:"riftworld",name:"The Riftworld",sub:"Between the universes",home:"riftwalker"},forge:{id:"forge",name:"Arishem's Forge",sub:"Where Celestials pass judgment",home:"arishem",bossOnly:!0},taa:{id:"taa",name:"Taa",sub:"Worldship of Galactus",home:"galactus",bossOnly:!0}};function nn(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function qt(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function jt(i,e){const t=new fu(i);return t.colorSpace=Zt,e&&(t.wrapS=t.wrapT=sr,t.repeat.set(e,e)),t}function sn(i){const[e,t]=qt(4,512),n=t.createLinearGradient(0,0,0,512);return i.forEach(([s,r])=>n.addColorStop(s,r)),t.fillStyle=n,t.fillRect(0,0,4,512),new z(new Ke(2500,32,16),new _t({map:jt(e),side:Bt,depthWrite:!1,fog:!1}))}function Un(i,e,t,n=-1){const s=[];for(;s.length<i*3;){const o=new E(t()*2-1,t()*2-1,t()*2-1);o.lengthSq()>1||o.lengthSq()<.01||(o.normalize(),!(o.y<n)&&(o.multiplyScalar(e),s.push(o.x,o.y,o.z)))}const r=new at;return r.setAttribute("position",new Ge(s,3)),new ul(r,new mo({color:16777215,size:2.2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.85}))}function Xt(i,e,t=1){const n=new Kn(new Cn({map:Zn(),color:new ce(i).multiplyScalar(2),transparent:!0,opacity:t,blending:vt,depthWrite:!1,fog:!1,toneMapped:!1}));return n.scale.setScalar(e),n}function Mn(i,e,t=5){const n=[];for(let r=0;r<t;r++){let o=i()*Math.PI*2,a=.35+i()*.5;const l=(i()-.5)*.3;for(let c=0;c<14;c++){const u=new E().setFromSphericalCoords(2e3,Math.PI/2-a,o);o+=.025+i()*.03,a+=l+(i()-.5)*.06;const h=new E().setFromSphericalCoords(2e3,Math.PI/2-a,o);if(n.push(u,h),i()<.3){const p=h.clone().add(new E(i()-.5,i()-.5,i()-.5).multiplyScalar(160));n.push(h,p)}}}const s=new at().setFromPoints(n);return new du(s,new Es({color:new ce(e).multiplyScalar(3),fog:!1,toneMapped:!1,transparent:!0,opacity:.9}))}function iv(i,e){const[t,n]=qt(64,128);n.fillStyle="#0c0f18",n.fillRect(0,0,64,128);for(let r=4;r<128;r+=8)for(let o=3;o<64;o+=8)i()<e&&(n.fillStyle=i()<.8?"#ffd98a":"#9fd8ff",n.fillRect(o,r,4,4));const s=jt(t);return s.wrapS=s.wrapT=sr,s}function sv(i){const e=nn(1962),t=new je,n=[];i.fog=new Yt(725030,.0038),t.add(sn([[0,"#04050f"],[.42,"#141a3e"],[.5,"#3a2a55"],[.52,"#0b1026"],[1,"#05060d"]])),t.add(Un(900,2300,e,.05)),t.add(Mn(e,11558143));const s=new z(new Ke(70,32,20),new Re({color:14211296,roughness:1,emissive:2763315,fog:!1}));s.position.set(-600,520,-1500),t.add(s);const r=Xt(8952268,420,.5);r.position.copy(s.position),t.add(r);const[o,a]=qt(256,256);a.fillStyle="#1b1e26",a.fillRect(0,0,256,256);for(let p=0;p<1800;p++)a.fillStyle=`rgba(255,255,255,${e()*.05})`,a.fillRect(e()*256,e()*256,2,2);a.fillStyle="#c9a63a";for(let p=0;p<256;p+=32)a.fillRect(p,126,16,3);const l=new z(new Wt(700,48),new Re({map:jt(o,60),roughness:.9}));l.rotation.x=-Math.PI/2,t.add(l);const c=new z(new Is(26,26.4,64),new _t({color:new ce(7321599).multiplyScalar(.6),toneMapped:!1,transparent:!0,opacity:.6}));c.rotation.x=-Math.PI/2,c.position.y=.05,t.add(c);const u=[.25,.4,.55].map(p=>iv(e,p));for(let p=0;p<70;p++){const f=e()*Math.PI*2,g=36+e()*120,x=Math.cos(f)*g,m=Math.sin(f)*g,d=5+e()*6,v=5+e()*6,y=10+e()*(g<70?30:60);if(n.some(R=>Math.abs(R.x-x)<R.hw+d+3&&Math.abs(R.z-m)<R.hd+v+3))continue;const _=u[e()*3|0].clone();_.repeat.set(Math.max(1,d/4),Math.max(1,y/10)),_.needsUpdate=!0;const P=new z(new ke(d*2,y,v*2),new Re({color:10134712,map:_,emissiveMap:_,emissive:16777215,emissiveIntensity:.7,roughness:.6,metalness:.3}));P.position.set(x,y/2,m),t.add(P);const A=new z(new ke(d*2+.6,.6,v*2+.6),new Re({color:2764344,roughness:.8}));A.position.set(x,y+.3,m),t.add(A),n.push({x,z:m,hw:d,hd:v,y0:0,top:y+.6})}for(let p=0;p<60;p++){const f=e()*Math.PI*2,g=260+e()*300,x=30+e()*120,m=new z(new ke(20+e()*20,x,20+e()*20),new Re({color:856352,map:u[1],emissiveMap:u[1],emissive:16777215,emissiveIntensity:.4}));m.position.set(Math.cos(f)*g,x/2,Math.sin(f)*g),t.add(m)}t.add(new en(5925544,1709088,1.1));const h=new tn(11189247,1.3);return h.position.set(-60,120,-100),t.add(h),{group:t,boxes:n,floorAt:()=>0,bounds:170,spawn:0}}function ph(){const[i,e]=qt(8,256),t=["#ff3b3b","#ff9a2e","#ffe23a","#3bff6a","#3bc8ff","#5a5aff","#c03bff"];return t.forEach((n,s)=>{e.fillStyle=n,e.fillRect(0,s*256/t.length,8,256/t.length+1)}),jt(i)}function rv(i){const e=nn(616),t=new je,n=[];i.fog=new Yt(1053750,.0022),t.add(sn([[0,"#060a24"],[.35,"#1c2a6a"],[.5,"#3b6fa8"],[.62,"#2a1a5a"],[1,"#05030f"]])),t.add(Un(1400,2300,e)),t.add(Mn(e,11558143,3));for(let m=0;m<8;m++){const d=Xt([3895295,10107903,2808008][m%3],700+e()*600,.25);d.position.setFromSphericalCoords(2e3,Math.PI*(.25+e()*.6),e()*Math.PI*2),t.add(d)}const s=72,[r,o]=qt(256,256);o.fillStyle="#3b6a3a",o.fillRect(0,0,256,256);for(let m=0;m<2500;m++)o.fillStyle=e()<.5?"rgba(90,150,70,0.5)":"rgba(30,60,30,0.5)",o.fillRect(e()*256,e()*256,3,3);const a=new z(new Wt(s,64),new Re({map:jt(r,12),roughness:.95}));a.rotation.x=-Math.PI/2,t.add(a);const l=new z(new Ut(s,90,24,6),new Re({color:4866640,roughness:1,flatShading:!0}));l.rotation.x=Math.PI,l.position.y=-45.2,t.add(l);const c=new z(new Wt(24,48),new Re({color:13214266,metalness:.8,roughness:.35}));c.rotation.x=-Math.PI/2,c.position.y=.04,t.add(c);const u=7,h=240,p=new z(new ke(u*2,.8,h),new Re({map:ph(),emissive:16777215,emissiveMap:ph(),emissiveIntensity:1.1,roughness:.3}));p.material.map.rotation=Math.PI/2,p.position.set(0,-.4,s+h/2-4),t.add(p);const f=new Re({color:14200906,metalness:.9,roughness:.25,emissive:3811848});for(let m=0;m<9;m++){const d=Math.PI*(1.15+m*.087)+(e()-.5)*.05,v=40+e()*22,y=Math.cos(d)*v,_=Math.sin(d)*v,P=4+e()*4,A=18+e()*40,R=new z(new ke(P*2,A,P*2),f);R.position.set(y,A/2,_),t.add(R);const L=new z(new Ut(P*1.3,A*.5,4),f);L.position.set(y,A+A*.25,_),L.rotation.y=Math.PI/4,t.add(L),n.push({x:y,z:_,hw:P,hd:P,y0:0,top:A})}for(let m=0;m<18;m++){const d=new z(new Ii(8+e()*25,0),new Re({color:5918816,flatShading:!0}));d.position.setFromSphericalCoords(300+e()*400,Math.PI*(.4+e()*.3),e()*Math.PI*2),t.add(d)}t.add(new en(10139903,3153984,1.3));const g=new tn(16773328,1.8);return g.position.set(80,140,60),t.add(g),{group:t,boxes:n,floorAt:(m,d)=>m*m+d*d<s*s||Math.abs(m)<u&&d>0&&d<s+h-4?0:-1/0,bounds:200,spawn:0,fallY:-70}}function ov(i){const e=nn(1977),t=new je,n=[];i.fog=new Yt(3807802,.0028),t.add(sn([[0,"#1a0830"],[.38,"#6a2a6a"],[.5,"#ff9a5a"],[.53,"#4a1a3a"],[1,"#100510"]])),t.add(Un(500,2300,e,.2)),t.add(Mn(e,11558143,4));const s=[[16765066,260,new E(900,260,-1400)],[16743002,170,new E(1200,160,-1e3)]];for(const[g,x,m]of s){const d=Xt(g,x*3,.9);d.position.copy(m),t.add(d);const v=Xt(16777215,x*.7,1);v.position.copy(m),t.add(v)}const r=(g,x)=>2.2*Math.sin(g*.035)*Math.cos(x*.03)+1.2*Math.sin((g+x)*.07),o=new ti(900,900,120,120);o.rotateX(-Math.PI/2);const a=o.attributes.position;for(let g=0;g<a.count;g++)a.setY(g,r(a.getX(g),a.getZ(g)));o.computeVertexNormals();const[l,c]=qt(256,256);c.fillStyle="#4a2a5a",c.fillRect(0,0,256,256);for(let g=0;g<3e3;g++)c.fillStyle=e()<.5?"rgba(120,70,140,0.5)":"rgba(40,20,60,0.5)",c.fillRect(e()*256,e()*256,3,3);t.add(new z(o,new Re({map:jt(l,40),roughness:.9})));const u=new Re({color:15262960,metalness:.3,roughness:.4}),h=new Re({color:14198842,metalness:.9,roughness:.3,emissive:2759168});for(let g=0;g<26;g++){const x=e()*Math.PI*2,m=38+e()*120,d=Math.cos(x)*m,v=Math.sin(x)*m,y=3+e()*3,_=25+e()*70;if(n.some(b=>Math.abs(b.x-d)<b.hw+y+4&&Math.abs(b.z-v)<b.hd+y+4))continue;const P=r(d,v)-1,A=new z(new Rt(y*.6,y,_,8),u);A.position.set(d,P+_/2,v),t.add(A);const R=new z(new Pn(y*.9,.4,6,20),h);R.rotation.x=Math.PI/2,R.position.set(d,P+_*.7,v),t.add(R);const L=new z(new Ut(y*.6,10,8),h);L.position.set(d,P+_+5,v),t.add(L),n.push({x:d,z:v,hw:y*.85,hd:y*.85,y0:P,top:P+_})}const p=new z(new Is(20,20.5,64),new _t({color:new ce(16734794).multiplyScalar(.7),toneMapped:!1,transparent:!0,opacity:.7}));p.rotation.x=-Math.PI/2,p.position.y=r(0,0)+.4,t.add(p);for(let g=0;g<10;g++){const x=new z(new Ut(6,40,5),u);x.rotation.x=Math.PI/2,x.position.set((e()-.5)*900,160+e()*200,-300-e()*600),t.add(x)}t.add(new en(16756874,2756672,1.2));const f=new tn(16765088,2);return f.position.set(90,60,-140),t.add(f),{group:t,boxes:n,floorAt:(g,x)=>r(g,x),bounds:180,spawn:r(0,-16)}}function av(i){const e=nn(1966),t=new je,n=[];i.fog=new Yt(329242,.0012),t.add(sn([[0,"#020210"],[.5,"#0a0a2a"],[1,"#020208"]])),t.add(Un(2200,2300,e)),t.add(Mn(e,11558143,4));for(let h=0;h<10;h++){const p=Xt([3887103,11549695,2803967][h%3],600+e()*900,.22);p.position.setFromSphericalCoords(2e3,Math.PI*(.2+e()*.6),e()*Math.PI*2),t.add(p)}const s=new z(new Ke(420,48,32),new Re({color:3832504,roughness:.8,emissive:661552,fog:!1}));s.position.set(250,-620,-900),t.add(s);const r=Xt(6994175,1150,.35);r.position.copy(s.position),t.add(r);const o=62,a=new Re({color:6971504,roughness:1,flatShading:!0}),l=new z(new Rt(o,o*.8,10,14,1),a);l.position.y=-5,t.add(l);const c=new z(new Ii(o*.85,1),a);c.scale.y=.55,c.position.y=-28,t.add(c);for(let h=0;h<9;h++){const p=e()*Math.PI*2,f=22+e()*30,g=Math.cos(p)*f,x=Math.sin(p)*f,m=2.5+e()*3,d=4+e()*10;if(Math.hypot(g,x+16)<8||Math.hypot(g,x-16)<8)continue;const v=new z(new Ii(m*1.2,0),a);v.scale.y=d/(m*2),v.position.set(g,d/2,x),t.add(v),n.push({x:g,z:x,hw:m,hd:m,y0:0,top:d})}for(let h=0;h<40;h++){const p=new z(new Ii(3+e()*14,0),a);p.position.setFromSphericalCoords(140+e()*500,Math.PI*(.25+e()*.5),e()*Math.PI*2),t.add(p)}t.add(new en(9089279,2103344,1));const u=new tn(16777215,2);return u.position.set(-100,120,80),t.add(u),{group:t,boxes:n,floorAt:(h,p)=>h*h+p*p<o*o?0:-1/0,bounds:170,spawn:0,fallY:-70}}function lv(i){const e=nn(1965),t=new je,n=[];i.fog=new Yt(1181222,.0018),t.add(sn([[0,"#08020f"],[.4,"#2a0a4a"],[.5,"#5a1a7a"],[.6,"#1a0630"],[1,"#05010a"]])),t.add(Un(1500,2300,e)),t.add(Mn(e,13660415,9));for(let h=0;h<6;h++){const p=Xt(10107903,900,.25);p.position.setFromSphericalCoords(2e3,Math.PI*(.25+e()*.5),e()*Math.PI*2),t.add(p)}const[s,r]=qt(256,256);r.fillStyle="#1a1626",r.fillRect(0,0,256,256),r.strokeStyle="#7a4aff",r.lineWidth=2;for(let h=0;h<18;h++){r.beginPath();let p=e()*256,f=e()*256;r.moveTo(p,f);for(let g=0;g<4;g++)e()<.5?p=e()*256:f=e()*256,r.lineTo(p,f);r.stroke()}const o=jt(s,16),a=new z(new Wt(160,64),new Re({color:9076896,map:o,emissive:16777215,emissiveMap:o,emissiveIntensity:.5,metalness:.7,roughness:.4}));a.rotation.x=-Math.PI/2,t.add(a);const l=new Re({color:3814480,metalness:.8,roughness:.35}),c=new _t({color:new ce(10116351).multiplyScalar(1.5),toneMapped:!1});for(let h=0;h<12;h++){const p=h/12*Math.PI*2+.2,f=45+e()*20,g=Math.cos(p)*f,x=Math.sin(p)*f;if(x>30)continue;const m=3+e()*2,d=14+e()*26,v=new z(new ke(m*2,d,m*2),l);v.position.set(g,d/2,x),t.add(v);const y=new z(new ke(m*2.1,.6,m*2.1),c);y.position.set(g,d*.75,x),t.add(y),n.push({x:g,z:x,hw:m,hd:m,y0:0,top:d})}t.add(new en(11569919,1575464,1.1));const u=new tn(14733567,1.8);return u.position.set(-60,160,-120),t.add(u),{group:t,boxes:n,floorAt:()=>0,bounds:150,spawn:0}}function cv(i){const e=nn(1956),t=new je,n=[];i.fog=new Yt(2759176,.0022),t.add(sn([[0,"#1a0a02"],[.45,"#7a3a08"],[.5,"#ffd27a"],[.55,"#7a3a08"],[1,"#1a0a02"]]));const s=new je;t.add(s);const r=new Es({color:new ce(16769658).multiplyScalar(3),toneMapped:!1,transparent:!0,opacity:.8,fog:!1});for(let x=0;x<40;x++){const m=[],d=e()*Math.PI*2,v=160+e()*140,y=-60+e()*220;let _=d;for(let P=0;P<16;P++)m.push(new E(Math.cos(_)*v,y+(e()-.5)*14,Math.sin(_)*v)),_+=.06+e()*.05;s.add(new po(new at().setFromPoints(m),r))}for(let x=0;x<10;x++){const m=Xt([16765562,16751162,16773824][x%3],500+e()*500,.3);m.position.setFromSphericalCoords(900,Math.PI*(.2+e()*.6),e()*Math.PI*2),s.add(m)}const[o,a]=qt(256,256);a.fillStyle="#3a2208",a.fillRect(0,0,256,256),a.strokeStyle="#ffd27a",a.lineWidth=2;for(let x=0;x<30;x++){a.beginPath();let m=e()*256,d=e()*256;a.moveTo(m,d);for(let v=0;v<6;v++)m+=(e()-.5)*60,d+=(e()-.5)*60,a.lineTo(m,d);a.stroke()}const l=jt(o,10),c=80,u=new z(new Wt(c,64),new Re({color:9071168,map:l,emissive:16777215,emissiveMap:l,emissiveIntensity:.6,roughness:.5,metalness:.3}));u.rotation.x=-Math.PI/2,t.add(u);const h=new z(new Pn(c,.8,8,96),new _t({color:new ce(16765562).multiplyScalar(1.5),toneMapped:!1}));h.rotation.x=Math.PI/2,t.add(h);const p=new Re({color:16773312,emissive:16758858,emissiveIntensity:.6,metalness:.5,roughness:.2,transparent:!0,opacity:.85});for(let x=0;x<12;x++){const m=e()*Math.PI*2,d=28+e()*42,v=Math.cos(m)*d,y=Math.sin(m)*d,_=2.5+e()*2.5,P=10+e()*22;if(n.some(R=>Math.hypot(R.x-v,R.z-y)<12))continue;const A=new z(new ke(_*2,P,_*2),p);A.position.set(v,P/2,y),A.rotation.y=e(),t.add(A),n.push({x:v,z:y,hw:_,hd:_,y0:0,top:P})}t.add(new en(16767136,3809288,1.3));const f=new tn(16773328,1.6);return f.position.set(50,120,-60),t.add(f),{group:t,boxes:n,floorAt:(x,m)=>x*x+m*m<c*c?0:-1/0,bounds:170,spawn:0,fallY:-60,tick:x=>{s.rotation.y+=x*.35}}}function hv(i){const e=nn(1955),t=new je,n=[];i.fog=new Yt(6957592,.0024),t.add(sn([[0,"#2a0a08"],[.38,"#8a3a22"],[.5,"#d88a5a"],[.53,"#6a2a18"],[1,"#1a0604"]])),t.add(Un(400,2300,e,.3)),t.add(Mn(e,11558143,3));for(const[f,g,x]of[[14207152,60,new E(-700,600,-1300)],[12101776,35,new E(500,450,-1500)]]){const m=Xt(f,g*3,.7);m.position.copy(x),t.add(m)}const s=(f,g)=>3*Math.sin(f*.03)*Math.cos(g*.025)+1.5*Math.sin((f-g)*.06),r=new ti(900,900,120,120);r.rotateX(-Math.PI/2);const o=r.attributes.position;for(let f=0;f<o.count;f++)o.setY(f,s(o.getX(f),o.getZ(f)));r.computeVertexNormals();const[a,l]=qt(256,256);l.fillStyle="#9a4a2a",l.fillRect(0,0,256,256);for(let f=0;f<3e3;f++)l.fillStyle=e()<.5?"rgba(180,90,50,0.5)":"rgba(90,30,15,0.5)",l.fillRect(e()*256,e()*256,3,3);t.add(new z(r,new Re({map:jt(a,40),roughness:.95})));const c=new z(new Ut(420,160,32,1,!0),new Re({color:9058848,roughness:1,flatShading:!0}));c.position.set(-200,70,-900),t.add(c);const u=new Re({color:5929562,roughness:.8,flatShading:!0}),h=new _t({color:new ce(7331978).multiplyScalar(1.4),toneMapped:!1});for(let f=0;f<22;f++){const g=e()*Math.PI*2,x=36+e()*110,m=Math.cos(g)*x,d=Math.sin(g)*x,v=2.5+e()*3,y=12+e()*40;if(n.some(R=>Math.abs(R.x-m)<R.hw+v+4&&Math.abs(R.z-d)<R.hd+v+4))continue;const _=s(m,d)-1,P=new z(new Rt(v*.4,v,y,6),u);P.position.set(m,_+y/2,d),t.add(P);const A=new z(new Ke(v*.35,8,6),h);A.position.set(m,_+y*.8,d),t.add(A),n.push({x:m,z:d,hw:v*.75,hd:v*.75,y0:_,top:_+y})}t.add(new en(16756874,4198408,1.2));const p=new tn(16767152,1.8);return p.position.set(-80,90,-120),t.add(p),{group:t,boxes:n,floorAt:(f,g)=>s(f,g),bounds:180,spawn:s(0,-16)}}function uv(i){const e=nn(1938),t=new je,n=[];i.fog=null,t.add(sn([[0,"#000000"],[1,"#000000"]])),t.add(Un(2200,2300,e)),t.add(Mn(e,11558143,3));const s=new z(new Ke(160,32,20),new _t({color:new ce(16771232).multiplyScalar(2.2),fog:!1,toneMapped:!1}));s.position.set(700,260,-1500),t.add(s);for(const[x,m]of[[900,.8],[1700,.35]]){const d=Xt(16765024,x,m);d.position.copy(s.position),t.add(d)}const r=new z(new Ke(110,40,24),new Re({color:3832536,roughness:.7,emissive:662064,fog:!1}));r.position.set(-800,420,-1100),t.add(r);const o=Xt(8042751,330,.4);o.position.copy(r.position),t.add(o);const a=Array.from({length:26},()=>({x:(e()-.5)*360,z:(e()-.5)*360,rad:6+e()*22})),l=(x,m)=>{let d=.8*Math.sin(x*.05)*Math.cos(m*.04);for(const v of a){const y=Math.hypot(x-v.x,m-v.z)/v.rad;y<1.25&&(d+=y<1?-2.5*(1-y*y):3*(1.25-y))}return d},c=new ti(900,900,160,160);c.rotateX(-Math.PI/2);const u=c.attributes.position;for(let x=0;x<u.count;x++)u.setY(x,l(u.getX(x),u.getZ(x)));c.computeVertexNormals();const[h,p]=qt(256,256);p.fillStyle="#8a8a8e",p.fillRect(0,0,256,256);for(let x=0;x<3e3;x++)p.fillStyle=e()<.5?"rgba(170,170,175,0.5)":"rgba(70,70,75,0.5)",p.fillRect(e()*256,e()*256,2,2);t.add(new z(c,new Re({map:jt(h,50),roughness:1})));const f=new Re({color:7829372,roughness:1,flatShading:!0});for(let x=0;x<14;x++){const m=e()*Math.PI*2,d=30+e()*80,v=Math.cos(m)*d,y=Math.sin(m)*d,_=3+e()*4,P=4+e()*8,A=new z(new Ii(_*1.2,0),f);A.scale.y=P/(_*2.2),A.position.set(v,l(v,y)+P/2-1,y),t.add(A),n.push({x:v,z:y,hw:_,hd:_,y0:l(v,y)-1,top:l(v,y)+P-1})}t.add(new en(10137808,1052692,.6));const g=new tn(16773320,3);return g.position.copy(s.position).normalize().multiplyScalar(200),t.add(g),{group:t,boxes:n,floorAt:(x,m)=>l(x,m),bounds:180,spawn:l(0,-16)}}function dv(i){const e=nn(1976),t=new je,n=[];i.fog=new Yt(2771546,.0018),t.add(sn([[0,"#0a2a3a"],[.4,"#2a7a8a"],[.5,"#f0d890"],[.55,"#3a6a7a"],[1,"#081820"]])),t.add(Un(600,2300,e,.25)),t.add(Mn(e,11558143,3));const s=new Re({color:15255648,metalness:.9,roughness:.25,emissive:3811848});for(let h=0;h<4;h++){const p=new z(new Pn(220+h*70,3,8,96),s);p.position.y=260+h*40,p.rotation.x=Math.PI/2+(e()-.5)*.4,t.add(p)}const[r,o]=qt(256,256);o.fillStyle="#e8e2d0",o.fillRect(0,0,256,256),o.strokeStyle="#c8a040",o.lineWidth=3;for(let h=0;h<8;h++)o.beginPath(),o.arc(128,128,16+h*16,0,Math.PI*2),o.stroke();for(let h=0;h<12;h++){const p=h/12*Math.PI*2;o.beginPath(),o.moveTo(128,128),o.lineTo(128+Math.cos(p)*180,128+Math.sin(p)*180),o.stroke()}const a=jt(r,6),l=new z(new Wt(400,64),new Re({map:a,roughness:.5,metalness:.2}));l.rotation.x=-Math.PI/2,t.add(l);const c=new Re({color:15789280,roughness:.4,metalness:.2});for(let h=0;h<24;h++){const p=e()*Math.PI*2,f=34+e()*120,g=Math.cos(p)*f,x=Math.sin(p)*f,m=3+e()*5,d=14+e()*50;if(n.some(_=>Math.abs(_.x-g)<_.hw+m+4&&Math.abs(_.z-x)<_.hd+m+4))continue;const v=e()<.5,y=new z(v?new Ut(m*1.5,d,3):new ke(m*2,d,m*2),v?s:c);if(y.position.set(g,d/2,x),y.rotation.y=e()*Math.PI,t.add(y),!v){const _=new z(new Ut(m*1.2,6,4),s);_.position.set(g,d+3,x),_.rotation.y=Math.PI/4,t.add(_)}n.push({x:g,z:x,hw:m*(v?.8:1),hd:m*(v?.8:1),y0:0,top:v?d*.5:d})}t.add(new en(16773328,2771546,1.3));const u=new tn(16773312,2);return u.position.set(-60,140,-80),t.add(u),{group:t,boxes:n,floorAt:()=>0,bounds:170,spawn:0}}function fv(i){const e=nn(5e3),t=new je,n=[];i.fog=new Yt(6965818,.0016),t.add(sn([[0,"#1a2a4a"],[.4,"#7a8ab8"],[.5,"#f0b878"],[.56,"#8a6a5a"],[1,"#3a2a20"]]));const s=new z(new Wt(1500,48),new Re({color:15259848,roughness:1,transparent:!0,opacity:.85,emissive:3811872}));s.rotation.x=-Math.PI/2,s.position.y=-180,t.add(s);const r=68,[o,a]=qt(256,256);a.fillStyle="#16141a",a.fillRect(0,0,256,256),a.strokeStyle="#d8a83a",a.lineWidth=2;for(let f=0;f<6;f++)a.beginPath(),a.arc(128,128,20+f*20,0,Math.PI*2),a.stroke();for(let f=0;f<6;f++){const g=f/6*Math.PI*2;a.beginPath(),a.moveTo(128+Math.cos(g)*20,128+Math.sin(g)*20),a.lineTo(128+Math.cos(g)*128,128+Math.sin(g)*128),a.stroke()}const l=jt(o),c=new z(new Wt(r,64),new Re({map:l,emissive:16777215,emissiveMap:l,emissiveIntensity:.35,metalness:.7,roughness:.35}));c.rotation.x=-Math.PI/2,t.add(c);const u=new z(new Ke(r,48,16,0,Math.PI*2,Math.PI/2,Math.PI/2),new Re({color:2367530,metalness:.8,roughness:.4}));u.scale.y=.35,t.add(u);const h=new Re({color:14198842,metalness:.9,roughness:.3});for(let f=0;f<8;f++){const g=f/8*Math.PI*2+.3,x=46,m=Math.cos(g)*x,d=Math.sin(g)*x,v=8+e()*12,y=new z(new ke(5,v,5),h);y.position.set(m,v/2,d),y.rotation.y=-g,t.add(y),n.push({x:m,z:d,hw:2.8,hd:2.8,y0:0,top:v})}t.add(new en(16767152,3153960,1.2));const p=new tn(16769200,2);return p.position.set(80,90,-120),t.add(p),{group:t,boxes:n,floorAt:(f,g)=>f*f+g*g<r*r?0:-1/0,bounds:170,spawn:0,fallY:-70}}function pv(i){const e=nn(2021),t=new je,n=[];i.fog=new Yt(3805704,.0025),t.add(sn([[0,"#1a0604"],[.4,"#6a2010"],[.5,"#ff8a3a"],[.54,"#5a1a0a"],[1,"#100402"]])),t.add(Mn(e,16742970,6));const s=(d,v)=>2.5*Math.sin(d*.04)*Math.cos(v*.035)+1.2*Math.sin((d+v)*.08),r=new ti(900,900,120,120);r.rotateX(-Math.PI/2);const o=r.attributes.position;for(let d=0;d<o.count;d++)o.setY(d,s(o.getX(d),o.getZ(d)));r.computeVertexNormals();const[a,l]=qt(512,512);l.fillStyle="#2a1a18",l.fillRect(0,0,512,512),l.strokeStyle="#ff7a2a",l.lineCap="round";for(let d=0;d<60;d++){let v=e()*512,y=e()*512;l.lineWidth=1+e()*3,l.beginPath(),l.moveTo(v,y);for(let _=0;_<10;_++)v+=(e()-.5)*60,y+=(e()-.5)*60,l.lineTo(v,y);l.stroke()}const c=jt(a,12);t.add(new z(r,new Re({map:c,emissive:16777215,emissiveMap:c,emissiveIntensity:.55,roughness:.95})));const u=new Re({color:9054746,roughness:.6,metalness:.3,emissive:2754560}),h=new je;h.position.set(60,-10,-320),h.rotation.z=.25,t.add(h);const p=new z(new ke(60,70,24),u);p.position.y=40,h.add(p);for(let d=0;d<4;d++){const v=new z(new fi(6,50,4,8),u);v.position.set(-22+d*15,110+(d===1||d===2?10:0),0),h.add(v)}const f=new z(new fi(6.5,36,4,8),u);f.position.set(38,60,0),f.rotation.z=-.8,h.add(f);const g=Xt(16747066,500,.4);g.position.set(60,60,-320),t.add(g);const x=new Re({color:3810336,roughness:1,flatShading:!0});for(let d=0;d<22;d++){const v=e()*Math.PI*2,y=32+e()*110,_=Math.cos(v)*y,P=Math.sin(v)*y,A=3+e()*3,R=10+e()*30;if(n.some(S=>Math.abs(S.x-_)<S.hw+A+4&&Math.abs(S.z-P)<S.hd+A+4))continue;const L=s(_,P)-1,b=new z(new Ut(A*1.3,R,5),x);b.position.set(_,L+R/2,P),b.rotation.y=e(),t.add(b),n.push({x:_,z:P,hw:A*.7,hd:A*.7,y0:L,top:L+R*.6})}t.add(new en(16751210,2099206,1.1));const m=new tn(16756864,1.8);return m.position.set(60,80,-200),t.add(m),{group:t,boxes:n,floorAt:(d,v)=>s(d,v),bounds:180,spawn:s(0,-16)}}function mv(i){const e=nn(777),t=new je,n=[];i.fog=new Yt(1706538,.002),t.add(sn([[0,"#08020f"],[.35,"#3a0a5a"],[.5,"#c070ff"],[.65,"#2a0a4a"],[1,"#05010a"]])),t.add(Un(1200,2300,e)),t.add(Mn(e,13668607,14));for(const[u,h]of[[16761402,[-900,300,-1400]],[3832831,[1e3,200,-1200]],[8060872,[0,500,1500]]]){const p=Xt(u,700,.35);p.position.set(...h),t.add(p)}const s=new Re({color:3811914,roughness:.9,flatShading:!0,emissive:1181214}),r=56,o=new z(new Rt(r,r*.6,8,12),s);o.position.y=-4,t.add(o);const a=new z(new Ut(r*.6,70,12),s);a.rotation.x=Math.PI,a.position.y=-43,t.add(a);const l=new _t({color:new ce(12614399).multiplyScalar(1.4),toneMapped:!1});for(let u=0;u<10;u++){const h=e()*Math.PI*2,p=20+e()*34,f=Math.cos(h)*p,g=Math.sin(h)*p,x=3+e()*3,m=4+e()*14,d=2.5;if(Math.hypot(f,g-16)<7||Math.hypot(f,g+16)<7||n.some(_=>Math.hypot(_.x-f,_.z-g)<10))continue;const v=new z(new ke(x*2,d,x*2),s);v.position.set(f,m+d/2,g),t.add(v);const y=new z(new ke(x*2+.3,.25,x*2+.3),l);y.position.set(f,m+d,g),t.add(y),n.push({x:f,z:g,hw:x,hd:x,y0:m,top:m+d})}t.add(new en(13148415,1050138,1.2));const c=new tn(14731519,1.7);return c.position.set(-60,120,80),t.add(c),{group:t,boxes:n,floorAt:(u,h)=>u*u+h*h<r*r?0:-1/0,bounds:170,spawn:0,fallY:-70}}function gv(i){const e=nn(1970),t=new je,n=[];i.fog=new Yt(2754564,.0016),t.add(sn([[0,"#0a0202"],[.4,"#4a0a06"],[.5,"#ff6a2a"],[.6,"#3a0804"],[1,"#050101"]])),t.add(Un(1200,2300,e)),t.add(Mn(e,16752704,9));for(let h=0;h<6;h++){const p=Xt(16734762,900,.22);p.position.setFromSphericalCoords(2e3,Math.PI*(.25+e()*.5),e()*Math.PI*2),t.add(p)}const[s,r]=qt(256,256);r.fillStyle="#1a1210",r.fillRect(0,0,256,256),r.strokeStyle="#ffb040",r.lineWidth=3;for(let h=0;h<14;h++){r.beginPath();let p=e()*256,f=e()*256;r.moveTo(p,f);for(let g=0;g<5;g++)p+=(e()-.5)*90,f+=(e()-.5)*90,r.lineTo(p,f);r.stroke()}const o=jt(s,14),a=new z(new Wt(160,64),new Re({color:10125424,map:o,emissive:16777215,emissiveMap:o,emissiveIntensity:.55,metalness:.5,roughness:.5}));a.rotation.x=-Math.PI/2,t.add(a);const l=new Re({color:3807764,metalness:.5,roughness:.5}),c=new _t({color:new ce(16752704).multiplyScalar(1.5),toneMapped:!1});for(let h=0;h<12;h++){const p=h/12*Math.PI*2+.2,f=45+e()*20,g=Math.cos(p)*f,x=Math.sin(p)*f;if(x>30)continue;const m=3+e()*2,d=14+e()*26,v=new z(new ke(m*2,d,m*2),l);v.position.set(g,d/2,x),t.add(v);const y=new z(new ke(m*2.1,.6,m*2.1),c);y.position.set(g,d*.75,x),t.add(y),n.push({x:g,z:x,hw:m,hd:m,y0:0,top:d})}t.add(new en(16752762,1574404,1.1));const u=new tn(16765088,1.8);return u.position.set(-60,160,-120),t.add(u),{group:t,boxes:n,floorAt:()=>0,bounds:150,spawn:0}}const xv={midgard:sv,asgard:rv,chandilar:ov,deepspace:av,taa:lv,speedforce:cv,mars:hv,sol:uv,olympia:dv,domo:fv,emergence:pv,riftworld:mv,forge:gv};function vv(i,e){const t=ur[e],n=i.fog,s={fog:null},r=xv[e](s);return i.add(r.group),i.fog=s.fog,{...t,...r,t:0,surface(a,l,c){let u=r.floorAt(a,l);for(const h of r.boxes)Math.abs(a-h.x)<h.hw&&Math.abs(l-h.z)<h.hd&&c>h.top-.9&&(u=Math.max(u,h.top));return u},collide(a){let l=0;const c=a.pos,u=a.radius*.7,h=c.y-a.legH;for(const f of r.boxes){if(h>f.top-.3||c.y+1.5<f.y0)continue;const g=c.x-f.x,x=c.z-f.z,m=f.hw+u-Math.abs(g),d=f.hd+u-Math.abs(x);if(m<=0||d<=0)continue;const v=m<d?new E(Math.sign(g),0,0):new E(0,0,Math.sign(x));m<d?c.x+=v.x*m:c.z+=v.z*d;const y=-a.vel.dot(v);y>0&&(l=Math.max(l,y),a.vel.addScaledVector(v,y*(a.launched>0?1.3:1)),a.def.moveMode==="run"&&!a.dead&&y>18&&(a.vel.y=Math.max(a.vel.y,Math.min(48,y*1.1)),a.wallRun=.25))}const p=Math.hypot(c.x,c.z);if(p>r.bounds){c.x*=r.bounds/p,c.z*=r.bounds/p;const f=new E(c.x,0,c.z).normalize(),g=a.vel.dot(f);g>0&&a.vel.addScaledVector(f,-g*1.6)}return c.y>140&&(c.y=140,a.vel.y=Math.min(0,a.vel.y)),l},clearView(a,l,c){c.copy(a);const h=new E;for(let p=1;p<=24&&(h.lerpVectors(a,l,p/24),!(r.boxes.some(g=>Math.abs(h.x-g.x)<g.hw+.8&&Math.abs(h.z-g.z)<g.hd+.8&&h.y<g.top+.8&&h.y>g.y0-1)||h.y<r.floorAt(h.x,h.z)+.8));p++)c.copy(h);return c},hitsSolid(a,l){if(a.y-l<r.floorAt(a.x,a.z))return!0;for(const c of r.boxes)if(Math.abs(a.x-c.x)<c.hw+l&&Math.abs(a.z-c.z)<c.hd+l&&a.y<c.top&&a.y>c.y0)return!0;return!1},update(a){var l;this.t+=a,(l=r.tick)==null||l.call(r,a)},dispose(){i.remove(r.group),i.fog=n,r.group.traverse(a=>{var l,c;(l=a.geometry)==null||l.dispose(),a.material&&((c=a.material.map)==null||c.dispose(),a.material.dispose())})}}}const bu=["spine","chest","head","shL","elL","shR","elR","hipL","knL","hipR","knR","hips"],_v=1.25,wn=(i,e=0,t=0,n=0)=>{const s=new je;return s.position.set(e,t,n),i.add(s),s};function mh(i){const e=new vu,t=(n,s,r)=>{for(let o=0;o<n*2;o++){const a=o%2?r:s,l=o/(n*2)*Math.PI*2+Math.PI/2;o?e.lineTo(Math.cos(l)*a,Math.sin(l)*a):e.moveTo(Math.cos(l)*a,Math.sin(l)*a)}e.closePath()};if(i==="bolt")e.moveTo(.06,.2),e.lineTo(-.1,-.02),e.lineTo(.01,-.02),e.lineTo(-.05,-.2),e.lineTo(.1,.03),e.lineTo(-.01,.03),e.closePath();else if(i==="nova")t(8,.2,.07);else if(i==="diamond")e.moveTo(0,.17),e.lineTo(.2,0),e.lineTo(0,-.17),e.lineTo(-.2,0),e.closePath();else if(i==="ring"){e.absarc(0,0,.18,0,Math.PI*2,!1);const n=new go;n.absarc(0,0,.1,0,Math.PI*2,!0),e.holes.push(n)}else i==="x"?(e.moveTo(-.34,.3),e.lineTo(-.24,.3),e.lineTo(0,.04),e.lineTo(.24,.3),e.lineTo(.34,.3),e.lineTo(.06,0),e.lineTo(.34,-.3),e.lineTo(.24,-.3),e.lineTo(0,-.04),e.lineTo(-.24,-.3),e.lineTo(-.34,-.3),e.lineTo(-.06,0),e.closePath()):t(5,.18,.07);return e}const bi=(i,e,t,n)=>new z(new Rt(i,e,t,14,1),n),fa=(i,e)=>new z(new wo(i.map(([t,n])=>new ie(t,n)),20),e),It=(i,e=.5,t=.1,n={})=>new Re({color:i,roughness:e,metalness:t,...n});function yv(i){const e=i.look,t=i.bulk,n=!!e.chrome,s=n?It(i.color,.18,.85):It(i.color,.55,.12,{sheen:0}),r={suit:s,trim:It(i.trim,.32,.7),glow:new Re({color:i.accent,emissive:i.accent,emissiveIntensity:2.6}),skin:n?s:It(e.skin??14262906,.62,0),hair:It(e.hairColor??1709072,.6,.05)};r.boots=e.boots!==void 0?It(e.boots,.35,.35):r.suit,r.gloves=e.gloves!==void 0&&e.gloves!==!0?It(e.gloves,.4,.3):e.gloves===!0?r.trim:null,r.belt=e.belt!==void 0?It(e.belt,.3,.6):null,r.trunks=e.trunks!==void 0?It(e.trunks,.5,.1):null,r.emblem=e.emblemColor!==void 0?It(e.emblemColor,.4,.3,{emissive:e.emblemColor,emissiveIntensity:.25}):r.glow;const o=e.bareArms?r.skin:r.suit,a=new je,l={};l.hips=wn(a);const c=fa([[.02,-.17],[.2,-.14],[.27,-.04],[.28,.06],[.265,.14]],r.trunks||r.suit);if(c.scale.set(1.05*t,1,.72),l.hips.add(c),r.belt){const T=new z(new Pn(.27,.035,6,24),r.belt);T.rotation.x=Math.PI/2,T.position.y=.11,T.scale.set(1.06*t,.74,1),l.hips.add(T);const D=new z(new ke(.1,.07,.03),r.belt);D.position.set(0,.11,.2),l.hips.add(D)}l.spine=wn(l.hips,0,.1,0);const u=fa([[.255,0],[.24,.14],[.25,.26],[.28,.4]],r.suit);u.scale.set(1.02*t,1,.68),l.spine.add(u),l.chest=wn(l.spine,0,.36,0);const h=fa([[.27,0],[.3,.1],[.36,.26],[.395,.38],[.37,.48],[.25,.57],[.1,.62],[0,.63]],r.suit);h.scale.set(1.14*t,1,.64),l.chest.add(h);for(const T of[-1,1]){const D=new z(new Ke(.14,14,10),r.suit);D.position.set(T*.13*t,.33,.17),D.scale.set(1.15*t,.72,.5),l.chest.add(D)}const p=e.emblemScale||1;if(e.emblemDisc){const T=new z(new Wt(.17*p,28),It(e.emblemDisc,.4,.1));T.position.set(0,.36,.262),l.chest.add(T)}if(e.emblemBack!==void 0){const T=new z(new xo(mh(e.emblem)),It(e.emblemBack,.4,.2));T.scale.setScalar(1.3*p),T.position.set(0,.36,.262),l.chest.add(T)}const f=new z(new xo(mh(e.emblem)),e.emblem==="x"&&e.emblemColor===void 0?r.trim:r.emblem);if(f.scale.setScalar(p),f.position.set(0,.36,.268),f.visible=e.emblem!=="none",l.chest.add(f),e.discs)for(const[T,D]of[[-.16,.42],[.16,.42],[-.16,.2],[.16,.2]]){const k=new z(new Rt(.065,.065,.03,18),r.trim);k.rotation.x=Math.PI/2,k.position.set(T*t,D,.245),l.chest.add(k)}if(e.collar){const T=new z(new Pn(.17,.05,6,16),r.trim);T.rotation.x=Math.PI/2,T.position.y=.6,l.chest.add(T)}l.head=wn(l.chest,0,.66,0);const g=bi(.085,.095,.18,r.skin);g.position.y=-.03,l.head.add(g);const x=new z(new Ke(.19,22,16),r.skin);x.position.set(0,.2,0),x.scale.set(.92,1.12,1.02),l.head.add(x);const m=new z(new Ke(.14,16,12),r.skin);m.position.set(0,.09,.045),m.scale.set(.95,.78,1),l.head.add(m);const d=[],v=e.helmet==="nova";if(!v){const T=new z(new Ut(.025,.07,8),r.skin);T.position.set(0,.165,.19),T.rotation.x=1.25,l.head.add(T);for(const q of[-1,1]){const Y=new z(new Ke(.04,8,8),r.skin);Y.position.set(q*.172,.18,-.01),Y.scale.set(.45,1,.75),l.head.add(Y)}const D=It(n?15267071:16052974,.3),k=e.glowEyes?r.glow:It(e.eyeColor??3811866,.3);for(const q of[-1,1]){const Y=new z(new Ke(.03,12,10),e.glowEyes?r.glow:D);if(Y.position.set(q*.068,.205,.158),Y.scale.set(1.15,.8,.6),l.head.add(Y),d.push(Y),!e.glowEyes&&!n){const B=new z(new Ke(.014,8,8),k);B.position.set(q*.068,.205,.176),l.head.add(B)}if(!n&&!e.bald){const B=new z(new ke(.07,.014,.02),r.hair);B.position.set(q*.07,.245,.168),B.rotation.z=q*.1,l.head.add(B)}}const X=new z(new ke(.06,.008,.01),It(6961714,.6));X.position.set(0,.1,.178),X.visible=!n,l.head.add(X)}if(v){const T=new z(new Ke(.235,20,14),r.trim);T.position.set(0,.22,-.01),T.scale.set(1,1.08,1.08),l.head.add(T);for(const k of[-.1,0,.1]){const X=new z(new ke(.04,.08,.4),r.trim);X.position.set(k,.45-Math.abs(k)*.6,-.02),l.head.add(X)}const D=new z(new ke(.3,.075,.08),r.glow);D.position.set(0,.21,.2),l.head.add(D),d.push(D)}else if(e.helmet==="cowl"){const T=new z(new Ke(.205,20,14,0,Math.PI*2,0,1.85),r.suit);T.position.set(0,.2,-.005),T.scale.set(.95,1.14,1.06),l.head.add(T);for(const D of[-1,1]){const k=new z(new Ut(.035,.24,4),r.glow);k.position.set(D*.2,.24,-.02),k.rotation.z=-D*1.2,l.head.add(k)}}else if(!e.bald){const T=new z(new Ke(.2,18,12,0,Math.PI*2,0,1.3),r.hair);T.position.set(0,.22,-.015),T.scale.set(.97,1.1,1.08),l.head.add(T)}if(e.hair==="curl"){const T=new z(new Pn(.035,.013,6,10,Math.PI*1.5),r.hair);T.position.set(.035,.36,.17),l.head.add(T)}if(e.hair==="swept")for(let T=0;T<5;T++){const D=new z(new Ut(.06,.3,6),r.hair);D.position.set((T-2)*.065,.36,-.12),D.rotation.x=-1.9,l.head.add(D)}else if(e.hair==="long"){const T=new z(new ke(.36,.46,.12),r.hair);T.position.set(0,.08,-.15),l.head.add(T);const D=new z(new Ke(.135,14,10,0,Math.PI*2,Math.PI*.45,Math.PI*.55),r.hair);D.position.set(0,.11,.06),D.scale.set(1,1,.9),l.head.add(D)}else if(e.hair==="flow"){const T=new z(new ke(.38,.56,.12),r.hair);T.position.set(0,.06,-.14),l.head.add(T)}else if(e.hair==="bob"){const T=new z(new ke(.42,.26,.18),r.hair);T.position.set(0,.16,-.12),l.head.add(T);for(const D of[-1,1]){const k=new z(new ke(.06,.24,.26),r.hair);k.position.set(D*.19,.14,-.01),l.head.add(k)}}else if(e.hair==="mohawk"){const T=new z(new ke(.06,.2,.42),r.hair);T.position.set(0,.45,-.02),l.head.add(T);const D=new z(new Ut(.045,.26,4),r.hair);D.position.set(0,.44,-.27),D.rotation.x=-1.6,l.head.add(D)}const y=[],_=[];for(const T of[1,-1]){const D=T>0?"L":"R",k=wn(l.chest,T*.47*t,.47,0),X=new z(new Ke(.135*t,14,10),e.pads?r.trim:o===r.skin?r.suit:o);X.scale.set(1.05,.95,1),k.add(X);const q=bi(.105*t,.08*t,.4,o);q.position.y=-.24,k.add(q);const Y=new z(new Ke(.085*t,10,8),o);Y.position.set(0,-.2,.03),Y.scale.set(.9,1.6,.9),k.add(Y);const B=wn(k,0,-.48,0),V=new z(new Ke(.075*t,10,8),o);B.add(V);const oe=r.gloves,ae=bi(.08*t,.06*t,.36,oe&&e.longGloves?oe:o);if(ae.position.y=-.2,B.add(ae),oe&&!e.longGloves){const ye=bi(.07*t,.064*t,.16,oe);ye.position.y=-.31,B.add(ye)}const me=wn(B,0,-.46,.02),Le=oe||(n?r.suit:r.skin),Qe=new z(new ke(.11*t,.13,.12),Le);me.add(Qe);const $=new z(new fi(.045,.07*t,4,8),Le);$.rotation.z=Math.PI/2,$.position.set(0,-.055,.035),me.add($);const ne=new z(new fi(.025,.05,4,6),Le);ne.position.set(-T*.05*t,-.01,.06),ne.rotation.z=T*.6,me.add(ne),l["sh"+D]=k,l["el"+D]=B,y.push(me),_.push(Qe)}for(const T of[1,-1]){const D=T>0?"L":"R",k=wn(l.hips,T*.155*t,-.06,0),X=bi(.145*t,.1*t,.5,r.trunks&&e.trunksLong?r.trunks:r.suit);X.position.y=-.26,k.add(X);const q=wn(k,0,-.54,0),Y=new z(new Ke(.09*t,10,8),r.suit);q.add(Y);const B=bi(.1*t,.068*t,.46,r.suit);B.position.y=-.24,q.add(B);const V=new z(new Ke(.075*t,10,8),r.suit);if(V.position.set(0,-.12,-.03),V.scale.set(.95,1.5,.95),q.add(V),r.boots!==r.suit){const me=bi(.098*t,.078*t,.34,r.boots);me.position.y=-.33,q.add(me)}const oe=new z(new ke(.12*t,.09,.27),r.boots);oe.position.set(0,-.58,.06),q.add(oe);const ae=new z(new Ke(.062*t,10,8),r.boots);ae.position.set(0,-.585,.19),ae.scale.set(1,.7,1),q.add(ae),l["hip"+D]=k,l["kn"+D]=q}let P=null;if(e.cape){P=wn(l.chest,0,.56,-.2);const T=new ti(.85*t,1.95,4,10),D=T.attributes.position;for(let X=0;X<D.count;X++){const q=D.getX(X),Y=D.getY(X),B=(.975-Y)/1.95;D.setX(X,q*(1+B*.5)),D.setZ(X,-Math.abs(q)*.25)}T.computeVertexNormals();const k=new z(T,It(e.cape,.85,0,{side:Dt}));k.position.y=-.95,P.add(k)}let A=null;e.hammer&&(A=Eu(),A.position.set(0,-.08,.05),A.rotation.x=Math.PI/2,y[1].add(A));let R=null;if(e.board){R=new je,R.position.y=-1.32,l.hips.add(R);const T=new z(new fi(.42,1.9,4,12),new Re({color:15265526,roughness:.08,metalness:1,emissive:7317720,emissiveIntensity:.35}));T.rotation.z=Math.PI/2,T.scale.set(1,1,.16),R.add(T)}const L=y.map(T=>{const D=new Kn(new Cn({map:Zn(),color:new ce(i.accent).multiplyScalar(3),transparent:!0,opacity:0,blending:vt,depthWrite:!1,toneMapped:!1}));return D.scale.setScalar(.01),T.add(D),D}),b=new Kn(new Cn({map:Zn(),color:new ce(i.accent).multiplyScalar(.7),transparent:!0,opacity:0,blending:vt,depthWrite:!1,toneMapped:!1}));b.scale.set(3.2,4.6,1),b.position.y=.35,a.add(b);const S=new Ul(i.accent,3,12,2);return S.position.y=.5,a.add(S),{root:a,J:l,M:r,fists:y,fistMesh:_,fistGlow:L,aura:b,cape:P,hammer:A,eyes:d,board:R}}function Eu(){const i=new je,e=new Re({color:10134445,roughness:.3,metalness:.9}),t=new Re({color:4860952,roughness:.8}),n=new z(new ke(.5,.3,.3),e);n.position.y=.42,i.add(n);const s=new z(new Rt(.045,.05,.6,8),t);return s.position.y=0,i.add(s),i}function Mv(){const i={};for(const e of bu)i[e]=new E;return i}function pa(i,e,t,n=12,s=null,r=40){const o=1-Math.exp(-n*t),a=1-Math.exp(-r*t);for(const l of bu){const c=i.J[l].rotation,u=e[l],h=s&&s.has(l)?a:o;c.x+=(u.x-c.x)*h,c.y+=(u.y-c.y)*h,c.z+=(u.z-c.z)*h}}const Ve={rider:{id:"rider",name:"NOVA",real:"Richard Rider",universe:"marvel",home:"xandar",homeName:"Xandar",css:"#ffc23a",title:"The Last Nova",moveMode:"fly",reflex:.15,color:1581386,trim:15184432,accent:16761402,scale:1,bulk:1,look:{helmet:"nova",emblem:"nova",emblemColor:16761402,pads:!0,gloves:15184432,boots:15184432,belt:15184432},maxHp:105,maxSpeed:70,accel:82,drag:2,dashSpeed:135,dashCd:.8,melee:{dmg:9,cd:.2,windup:.16,range:3.8,knock:14,stun:.3},beam:{name:"Gravimetric Blast",short:"BLAST",mesh:"gravity",dmg:11,speed:105,cost:15,cd:.6,color:16761402,radius:.42,length:0,knock:12,homing:.8,sfx:"orb"},ability:{kind:"novaBlast",name:"Gravimetric Pulse",short:"PULSE",cost:40,cd:7,radius:10,dmg:11,knock:45,stun:.5,aiRange:9},abilityUpgrade:{kind:"novaBlast",name:"Nova Blast",short:"NOVA BLAST",cost:60,cd:9,radius:17,dmg:22,knock:65,stun:.9,aiRange:13},ai:{prefDist:9},trailColor:16765802,trailJitter:.04,desc:"Fast in a straight line, no super reflexes. Grows stronger every realm.",stats:{Power:.6,Speed:.85,Health:.75,Reflex:.15}},quicksilver:{id:"quicksilver",name:"QUICKSILVER",real:"Pietro Maximoff",universe:"marvel",home:"midgard",css:"#9fd2ff",title:"Faster Than You",moveMode:"run",reflex:.85,jump:40,color:3108822,trim:14674165,accent:12576511,scale:.98,bulk:.92,look:{hair:"swept",hairColor:15331061,eyeColor:3828408,emblem:"bolt",emblemColor:16054527,emblemScale:1.7,gloves:15265525,boots:15265525,belt:15265525},maxHp:82,maxSpeed:84,accel:230,drag:3.6,dashSpeed:150,dashCd:.5,melee:{dmg:4,cd:.18,windup:.08,range:3.6,knock:9,stun:.12},beam:{name:"Sonic Clap",short:"CLAP",mesh:"wave",dmg:5,speed:75,cost:18,cd:.9,color:13626111,radius:1,length:0,knock:16,life:.45,sfx:"boom"},ability:{kind:"flurry",name:"Blur Flurry",short:"FLURRY",cost:55,cd:9,hits:8,dmg:2,finalDmg:8,aiRange:30},ai:{prefDist:3},trailColor:12576511,trailJitter:.4,desc:"Super speed with super reflexes. Runs and leaps, but can't fly.",stats:{Power:.45,Speed:1,Health:.55,Reflex:.9}},thor:{id:"thor",name:"THOR",real:"Thor Odinson",universe:"marvel",home:"asgard",css:"#7fc4ff",title:"God of Thunder",moveMode:"fly",reflex:.5,color:2830138,trim:12897494,accent:9425151,scale:1.12,bulk:1.15,look:{hair:"long",hairColor:14201674,eyeColor:3828408,emblem:"none",discs:!0,cape:11735583,hammer:!0,bareArms:!0,gloves:12897494,boots:3817032,belt:12897494},maxHp:118,maxSpeed:48,accel:105,drag:2.5,dashSpeed:100,dashCd:.9,melee:{dmg:13,cd:.42,windup:.22,range:4.2,knock:30,stun:.4},beam:{name:"Lightning Strike",short:"BOLT",style:"lightning",fromSky:!0,delay:.28,width:1.6,dmg:17,cost:17,cd:.9,color:11066623,knock:14,stun:.35,sfx:"zap"},ability:{kind:"hammerThrow",name:"Mjolnir Throw",short:"HAMMER",cost:45,cd:7,dmg:13,speed:80,knock:40,stun:.6,aiRange:45},ai:{prefDist:8},trailColor:11066623,trailJitter:.1,desc:"Lightning, a hammer that comes back, and punches like a mountain.",stats:{Power:1,Speed:.5,Health:.95,Reflex:.5}},gladiator:{id:"gladiator",name:"GLADIATOR",real:"Kallark",universe:"marvel",home:"chandilar",css:"#ff5a4a",title:"Majestor of the Shi'ar",moveMode:"fly",reflex:.6,confidence:!0,color:15132398,trim:12721444,accent:16734794,scale:1.15,bulk:1.18,look:{hair:"mohawk",hairColor:5910217,skin:10323657,eyeColor:1710618,emblem:"diamond",emblemColor:12721444,cape:11737634,pads:!0,gloves:12721444,boots:12721444,belt:15253568},maxHp:110,maxSpeed:56,accel:125,drag:2.6,dashSpeed:120,dashCd:.8,melee:{dmg:10,cd:.36,windup:.16,range:4,knock:26,stun:.32},beam:{name:"Heat Vision",short:"HEAT",style:"ray",from:"eyes",color:16730650,width:.09,core:.4,dur:1.1,dps:15,turn:1.9,range:60,cost:22,cd:1.3,sfx:"beam"},ability:{kind:"imperialCharge",name:"Imperial Charge",short:"CHARGE",cost:55,cd:9,dmg:12,speed:150,knock:70,stun:.6,aiRange:40},ai:{prefDist:6},trailColor:16747130,trailJitter:0,desc:"His power grows with his confidence. Shake it by landing combos.",stats:{Power:.95,Speed:.65,Health:1,Reflex:.6}}};Ve.surfer={id:"surfer",name:"SILVER SURFER",real:"Norrin Radd",universe:"marvel",home:"deepspace",css:"#cfe6ff",title:"Herald of Galactus",moveMode:"fly",reflex:.7,color:13620960,trim:15265526,accent:12577023,scale:1.04,bulk:.95,look:{chrome:!0,bald:!0,board:!0,emblem:"none"},maxHp:100,maxSpeed:80,accel:140,drag:2.4,dashSpeed:150,dashCd:.6,melee:{dmg:9,cd:.26,windup:.12,range:3.9,knock:20,stun:.28},beam:{name:"Power Cosmic",short:"COSMIC",style:"ray",from:"hand",color:12577023,width:.2,core:.3,pulse:18,dur:1.2,dps:16.5,turn:2.1,range:70,cost:22,cd:1.2,sfx:"beam"},ability:{kind:"barrage",name:"Cosmic Storm",short:"STORM",cost:55,cd:9,count:7,dmg:4,speed:55,homing:2,aiRange:60},ai:{prefDist:14},trailColor:14217471,trailJitter:.02,desc:"The fastest flier there is. Rides the Power Cosmic on his board.",stats:{Power:.7,Speed:1,Health:.8,Reflex:.7}};Ve.flash={id:"flash",name:"THE FLASH",real:"Barry Allen",universe:"dc",home:"speedforce",homeBoost:1.4,css:"#ff3b2f",title:"The Fastest Man Alive",moveMode:"run",reflex:.95,jump:46,color:11735583,trim:15908884,accent:16765471,scale:1,bulk:.93,look:{helmet:"cowl",eyeColor:3828408,emblem:"bolt",emblemColor:15908884,emblemDisc:16053492,boots:15908884,belt:15908884},maxHp:80,maxSpeed:96,accel:270,drag:3.6,dashSpeed:165,dashCd:.45,melee:{dmg:4,cd:.15,windup:.07,range:3.6,knock:10,stun:.13},beam:{name:"Lightning Throw",short:"BOLT",style:"lightning",delay:.25,width:.9,dmg:6.5,cost:16,cd:.95,color:16773754,knock:8,stun:.15,sfx:"zap"},ability:{kind:"imperialCharge",name:"Infinite Mass Punch",short:"MASS PUNCH",cost:55,cd:9,dmg:12,speed:175,knock:95,stun:.8,aiRange:40},ai:{prefDist:3},trailColor:16769354,trailJitter:.45,desc:"The fastest of all. Runs, never flies, and is nearly untouchable inside the Speed Force.",stats:{Power:.5,Speed:1,Health:.6,Reflex:1}};Ve.manhunter={id:"manhunter",name:"MARTIAN MANHUNTER",real:"J'onn J'onzz",universe:"dc",home:"mars",css:"#4fd06a",title:"Last Son of Mars",moveMode:"fly",reflex:.6,color:3111486,trim:2768794,accent:16726831,scale:1.12,bulk:1.1,look:{bald:!0,skin:4164170,glowEyes:!0,emblem:"x",emblemColor:13114653,cape:1981066,trunks:1981066,boots:1981066,pads:!0},maxHp:125,maxSpeed:52,accel:115,drag:2.5,dashSpeed:110,dashCd:.8,melee:{dmg:11,cd:.36,windup:.16,range:4,knock:24,stun:.32},beam:{name:"Martian Vision",short:"VISION",style:"ray",from:"eyes",color:16722474,width:.075,core:.5,pulse:10,dur:1.2,dps:17,turn:1.8,range:60,cost:20,cd:1.3,sfx:"beam"},ability:{kind:"phaseShift",name:"Phase Shift",short:"PHASE",cost:50,cd:9,duration:2.5,aiRange:30},ai:{prefDist:6},trailColor:7331978,trailJitter:0,desc:"Turns intangible so attacks pass through him, then hits with full density.",stats:{Power:.85,Speed:.55,Health:.9,Reflex:.6}};Ve.superman={id:"superman",name:"SUPERMAN",real:"Kal-El",universe:"dc",home:"sol",homeBoost:1.35,css:"#3a7bff",title:"The Man of Steel",moveMode:"fly",reflex:.75,color:2052031,trim:13114653,accent:16726832,scale:1.12,bulk:1.14,look:{hair:"curl",hairColor:920592,eyeColor:2775736,emblem:"diamond",emblemColor:13114653,emblemBack:15908884,emblemScale:1.1,cape:13114653,trunks:13114653,boots:13114653,belt:15908884},maxHp:130,maxSpeed:66,accel:130,drag:2.5,dashSpeed:140,dashCd:.7,melee:{dmg:10,cd:.34,windup:.16,range:4,knock:30,stun:.32},beam:{name:"Heat Vision",short:"HEAT",style:"ray",from:"eyes",color:16719888,width:.065,core:.45,dur:1.5,dps:15,turn:1.9,range:70,cost:24,cd:1.4,sfx:"beam"},ability:{kind:"freezeBreath",name:"Freeze Breath",short:"FREEZE",cost:45,cd:8,dur:1.1,dps:3,chill:2.5,range:24,width:2,hitWidth:1.6,turn:2.5,color:14219007,aiRange:22},ai:{prefDist:7},trailColor:10139903,trailJitter:0,desc:"Strength, heat vision and freezing breath. Under a yellow sun, he's at full power.",stats:{Power:1,Speed:.8,Health:1,Reflex:.75}};Ve.makkari={id:"makkari",name:"MAKKARI",real:"Makkari of the Eternals",universe:"eternals",home:"olympia",css:"#4fe0b0",title:"Fastest of the Eternals",moveMode:"run",reflex:.9,jump:42,color:2058826,trim:15253568,accent:8060872,scale:.98,bulk:.9,look:{hairColor:1709072,skin:9067066,emblem:"ring",emblemColor:15253568,boots:15253568,belt:15253568},maxHp:84,maxSpeed:92,accel:260,drag:3.6,dashSpeed:160,dashCd:.45,melee:{dmg:5,cd:.15,windup:.07,range:3.6,knock:10,stun:.13},beam:{name:"Sonic Burst",short:"BURST",mesh:"wave",dmg:6,speed:90,cost:18,cd:.9,color:10158040,radius:.9,length:0,knock:14,life:.45,sfx:"boom"},ability:{kind:"flurry",name:"Mach Flurry",short:"FLURRY",cost:55,cd:9,hits:9,dmg:2,finalDmg:9,aiRange:30},ai:{prefDist:3},trailColor:10158040,trailJitter:.35,desc:"An Eternal who moves faster than sound. Runs, leaps, never flies.",stats:{Power:.45,Speed:1,Health:.55,Reflex:.9}};Ve.thena={id:"thena",name:"THENA",real:"Thena of the Eternals",universe:"eternals",home:"domo",css:"#7fe0ff",title:"The Eternal Warrior",moveMode:"run",reflex:.65,jump:52,color:14212326,trim:15253568,accent:8380671,scale:1.02,bulk:.95,look:{hair:"flow",hairColor:15259808,eyeColor:3828408,emblem:"diamond",emblemColor:15253568,boots:15253568,belt:15253568,gloves:15253568},maxHp:118,maxSpeed:62,accel:175,drag:3.2,dashSpeed:130,dashCd:.6,melee:{dmg:11,cd:.3,windup:.14,range:4.6,knock:26,stun:.32},beam:{name:"Cosmic Blades",short:"BLADES",mesh:"blade",dmg:5,speed:125,cost:16,cd:.8,color:10479871,radius:.14,length:1.6,count:3,spread:.1,knock:6,sfx:"zap"},ability:{kind:"spear",name:"Cosmic Spear",short:"SPEAR",cost:45,cd:7,dmg:14,speed:150,knock:50,stun:.6,aiRange:45},ai:{prefDist:4},trailColor:10479871,trailJitter:.05,desc:"Forges weapons from cosmic energy. Long reach, huge leaps, fights on the ground.",stats:{Power:.85,Speed:.6,Health:.85,Reflex:.65}};Ve.ikaris={id:"ikaris",name:"IKARIS",real:"Ikaris of the Eternals",universe:"eternals",home:"emergence",css:"#ffb84a",title:"The Loyal Eternal",moveMode:"fly",reflex:.6,color:1714794,trim:15253568,accent:16758858,scale:1.1,bulk:1.08,look:{hairColor:1709072,emblem:"ring",emblemColor:15253568,pads:!0,boots:1054768,belt:15253568},maxHp:122,maxSpeed:66,accel:125,drag:2.5,dashSpeed:130,dashCd:.75,melee:{dmg:11,cd:.32,windup:.15,range:4,knock:28,stun:.32},beam:{name:"Cosmic Eye Beams",short:"EYES",style:"ray",from:"eyes",color:16758858,width:.11,core:.4,dur:1.3,dps:20,turn:1.8,range:70,cost:22,cd:1.3,sfx:"beam"},ability:{kind:"barrage",name:"Cosmic Volley",short:"VOLLEY",cost:50,cd:8,count:5,dmg:5,speed:110,homing:.8,aiRange:50},ai:{prefDist:8},trailColor:16765066,trailJitter:0,desc:"Flight and burning cosmic eye beams. Loyal to the Celestials... for now.",stats:{Power:.9,Speed:.75,Health:.9,Reflex:.6}};Ve.riftwalker={id:"riftwalker",name:"RIFTWALKER",real:"Kael Voss",universe:"eternals",original:!0,home:"riftworld",css:"#c07aff",title:"Born of the Rift",moveMode:"fly",reflex:.7,color:1052696,trim:9067775,accent:12614399,scale:1,bulk:.94,look:{helmet:"cowl",emblem:"ring",emblemColor:10514687,gloves:9067775,boots:1446943,belt:9067775},maxHp:100,maxSpeed:70,accel:140,drag:2.6,dashSpeed:140,dashCd:.6,melee:{dmg:9,cd:.24,windup:.1,range:3.8,knock:18,stun:.28},beam:{name:"Rift Shards",short:"SHARDS",mesh:"shard",dmg:5,speed:150,cost:15,cd:.6,color:13671167,radius:.12,length:0,count:3,spread:.09,knock:5,sfx:"zap"},ability:{kind:"blink",name:"Rift Strike",short:"BLINK",cost:45,cd:7,range:60,dmg:11,knock:30,stun:.45,aiRange:45},ai:{prefDist:6},trailColor:13671167,trailJitter:.15,desc:"Born in the space between universes. Steps through micro-rifts to strike from behind.",stats:{Power:.65,Speed:.85,Health:.7,Reflex:.7}};const Sv={makkari:[1.3,1.25],thena:[1.3,1.2],ikaris:[1.2,1.12],riftwalker:[1.12,1.05]};for(const[i,[e,t]]of Object.entries(Sv)){const n=Ve[i];n.maxHp=Math.round(n.maxHp*e),n.melee.dmg*=t,n.beam.dmg&&(n.beam.dmg*=t),n.beam.dps&&(n.beam.dps*=t);for(const s of["dmg","finalDmg"])n.ability[s]&&(n.ability[s]*=t)}Ve.captainmarvel={id:"captainmarvel",name:"CAPTAIN MARVEL",real:"Carol Danvers",universe:"marvel",home:"hala",homeName:"Hala",css:"#ff5a6e",title:"Binary Unleashed",moveMode:"fly",reflex:.55,secret:!0,unlockFights:8,color:1780331,trim:13115439,accent:16765503,scale:1.02,bulk:.98,look:{hair:"bob",hairColor:15254112,eyeColor:3828408,emblem:"nova",emblemColor:16765503,gloves:13115439,boots:13115439,belt:16765503},maxHp:115,maxSpeed:64,accel:120,drag:2.4,dashSpeed:125,dashCd:.7,melee:{dmg:10,cd:.28,windup:.13,range:3.9,knock:22,stun:.3},beam:{name:"Photon Blast",short:"PHOTON",style:"ray",from:"hands",color:16762938,width:.16,core:.35,pulse:22,dur:.9,dps:24,turn:2.3,range:60,cost:20,cd:1.1,sfx:"beam"},ability:{kind:"binary",name:"Binary Mode",short:"BINARY",cost:70,cd:16,duration:6,aiRange:40},ai:{prefDist:8},trailColor:16765503,trailJitter:.05,desc:"Absorbs energy and goes Binary: a burning-gold power-up for 6 seconds.",stats:{Power:.85,Speed:.8,Health:.85,Reflex:.55}};const ma={dmg:1.2,speed:1.15,regen:1.5},Tu=new E(0,1,0),$r=new E,Jr=new E,Xn=(i,e=1,t=3)=>new _t({color:new ce(i).multiplyScalar(t),transparent:!0,opacity:e,blending:vt,depthWrite:!1,toneMapped:!1});function ga(i,e,t){$r.subVectors(t,e);const n=$r.length();i.position.copy(e).addScaledVector($r,.5),i.quaternion.setFromUnitVectors(Tu,$r.normalize()),i.scale.y=Math.max(.001,n)}class wv{constructor(e,t,n=2){this.scene=e,this.style=t,this.group=new je,e.add(this.group),this.beams=[];for(let s=0;s<n;s++)if(t.kind==="breath"){const r=new z(new Rt(t.width,.1,1,20,1,!0),Xn(t.color,.07,1));r.material.side=Dt;const o=Array.from({length:22},(a,l)=>{const c=new Kn(new Cn({map:Zn(),color:new ce(t.color).multiplyScalar(.9),transparent:!0,opacity:.5,blending:vt,depthWrite:!1,toneMapped:!1}));return c.userData={ph:l/22,ox:Math.random()-.5,oy:Math.random()-.5},this.group.add(c),c});this.group.add(r),this.beams.push({cone:r,puffs:o})}else{const r=new z(new Rt(t.width,t.width,1,12,1,!0),Xn(t.color,.7,2.6)),o=new z(new Rt(t.width*(t.core??.35),t.width*(t.core??.35),1,8,1,!0),Xn(new ce(16777215).lerp(new ce(t.color),.5).getHex(),.9,1.6)),a=new Kn(new Cn({map:Zn(),color:new ce(t.color).multiplyScalar(3),transparent:!0,blending:vt,depthWrite:!1,toneMapped:!1}));a.scale.setScalar(t.width*7),this.group.add(r,o,a),this.beams.push({glow:r,core:o,src:a})}this.hit=new Kn(new Cn({map:Zn(),color:new ce(t.color).multiplyScalar(3),transparent:!0,blending:vt,depthWrite:!1,toneMapped:!1})),this.group.add(this.hit),this.light=new Ul(t.color,0,14,2),this.group.add(this.light),this.group.visible=!1,this.t=0}update(e,t,n,s,r,o){if(this.group.visible=r,!r)return;this.t+=e;const a=this.style,l=.85+Math.sin(this.t*55)*.08+Math.random()*.1,c=a.pulse?.75+.25*Math.sin(this.t*a.pulse):1;Jr.copy(t[0]);for(let h=1;h<t.length;h++)Jr.add(t[h]);Jr.divideScalar(t.length);const u=Jr.clone().addScaledVector(n,s);this.beams.forEach((h,p)=>{const f=t[Math.min(p,t.length-1)];if(h.cone){ga(h.cone,f,u),h.cone.material.opacity=.05+Math.random()*.03;const x=new E().crossVectors(n,Tu).normalize(),m=new E().crossVectors(x,n);for(const d of h.puffs){const v=d.userData;v.ph=(v.ph+e*1.6)%1;const y=a.width*v.ph;d.position.copy(f).addScaledVector(n,s*v.ph).addScaledVector(x,v.ox*y*1.6).addScaledVector(m,v.oy*y*1.6),d.scale.setScalar(.4+v.ph*2.6),d.material.opacity=.55*(1-v.ph)}return}ga(h.glow,f,u),ga(h.core,f,u);const g=l*c;h.glow.scale.x=h.glow.scale.z=g,h.core.scale.x=h.core.scale.z=.8+Math.random()*.3,h.src.position.copy(f),h.src.scale.setScalar(a.width*6*g)}),this.hit.position.copy(u),this.hit.scale.setScalar((o?3.2:2)*l*(a.kind==="breath"?.8:1)),this.hit.material.opacity=a.kind==="breath"?.35:1,this.light.position.copy(u),this.light.intensity=6*l}dispose(){this.scene.remove(this.group),this.group.traverse(e=>{var t,n;(t=e.geometry)==null||t.dispose(),(n=e.material)==null||n.dispose()})}}function bv(i){const e=i.color;if(i.mesh==="gravity"){const t=new je;t.add(new z(new Ke(i.radius*.75,16,12),new _t({color:656900})));for(let s=0;s<2;s++){const r=new z(new Pn(i.radius*(1.2+s*.4),.05,6,32),Xn(e,.9));r.rotation.x=s?1.2:.3,r.userData.spin=s?-9:7,t.add(r)}const n=new Kn(new Cn({map:Zn(),color:new ce(e).multiplyScalar(1.4),transparent:!0,opacity:.6,blending:vt,depthWrite:!1,toneMapped:!1}));return n.scale.setScalar(i.radius*6),t.add(n),t}if(i.mesh==="wave"){const t=new je,n=new z(new Pn(i.radius,.1,8,40),Xn(e,.65,1.6)),s=new z(new Wt(i.radius,32),Xn(e,.12,1));return s.material.side=Dt,t.add(n,s),t.userData.grow=!0,t}if(i.mesh==="blade"){const t=new z(new ms(1,0),Xn(e,.95,2.5));return t.scale.set(.09,.03,i.length||1.4),t}if(i.mesh==="shard"){const t=new z(new ms(.28,0),new Re({color:e,emissive:e,emissiveIntensity:1.6,metalness:.3,roughness:.1,flatShading:!0}));return t.scale.set(.6,.6,1.8),t.userData.spin=14,t}if(i.mesh==="spear"){const t=new je,n=new z(new Rt(.05,.05,4.2,8),Xn(e,.95,2));n.rotation.x=Math.PI/2,t.add(n);const s=new z(new ms(.22,0),Xn(16777215,1,2.5));return s.scale.set(.8,.8,2.2),s.position.z=2.3,t.add(s),t}return null}function Au(i,e,t){if(i.userData.grow){const n=1+e*3.2;i.scale.set(n,n,1),i.children.forEach(s=>{s.material.opacity*=Math.exp(-2.2*t)})}i.userData.spin&&i.rotateZ(t*i.userData.spin);for(const n of i.children)n.userData.spin&&n.rotateZ(t*n.userData.spin)}const Ev=11,Tv=new E(0,0,92),gh={easy:{rate:1.35,dmg:.75},normal:{rate:1,dmg:1},hard:{rate:.75,dmg:1.25}},gs={galactus:{name:"GALACTUS",css:"#b07aff",head:"galactus",hpMul:1,armor:5974662,armor2:2772904,skin:13155510,glow:10148095,orb:12614399,pillar:13148415,light:10116351,points:["LEFT HAND CONVERTER","RIGHT HAND CONVERTER","CHEST CONVERTER","HELMET CORE"],reveal:"THE CORE IS EXPOSED: STRIKE HIS HELMET!"},arishem:{name:"ARISHEM",css:"#ff6a3a",head:"celestial",hpMul:1.15,armor:9050644,armor2:13144106,skin:1705478,glow:16762954,orb:16742970,pillar:16756832,light:16738858,points:["LEFT HAND SIGIL","RIGHT HAND SIGIL","HEART OF THE FORGE","FACE OF JUDGMENT"],reveal:"HIS FACE IS EXPOSED: STRIKE THE LIGHT!"}},Av=["handL","handR","chest","core"],Rv=[200,200,280,340];class Cv{constructor(e,t,n="galactus"){this.scene=e,this.isBoss=!0,this.d=gh[t]||gh.normal;const s=this.B=gs[n]||gs.galactus,r=Av.map((a,l)=>({id:a,name:s.points[l],hp:Math.round(Rv[l]*s.hpMul)})),o=r.reduce((a,l)=>a+l.hp,0);this.def={id:n,name:s.name,maxHp:o,css:s.css,accent:s.glow,reflex:0,moveMode:"fly",melee:{range:0}},this.pos=new E,this.vel=new E,this.radius=4.2,this.energy=100,this.home=!1,this.conf=0,this.blocking=!1,this.runner=!1,this.combo=0,this.melee={phase:"idle",id:0},this.t=0,this.atkT=4,this.pillars=[],this.stagger=0,this.fallT=0,this.points=r.map(a=>({...a,max:a.hp})),this.build(),this.updatePoint(0)}get hp(){return this.points.reduce((e,t)=>e+Math.max(0,t.hp),0)}set hp(e){this.points.forEach(t=>{t.hp=t.id==="core"?e:0}),this.refreshPoints()}get dead(){return this.hp<=0}get current(){return this.points.find(e=>e.hp>0)||this.points[3]}get statusText(){const e=this.current;return this.dead?"":`TARGET: ${e.name} ${Math.ceil(e.hp/e.max*100)}%`}hasMove(){return!1}catchHammer(){}build(){const e=new je;e.position.copy(Tv),e.rotation.y=Math.PI,e.scale.setScalar(Ev);const t=this.B,n=new Re({color:t.armor,metalness:.6,roughness:.35}),s=new Re({color:t.armor2,metalness:.7,roughness:.3}),r=new Re({color:t.skin,roughness:.6});this.eyeMat=new _t({color:new ce(t.glow).multiplyScalar(3),toneMapped:!1});const o=(f,g,x)=>new z(new fi(f,g,4,12),x);this.body=new je,e.add(this.body);for(const f of[-1,1]){const g=o(.5,2.2,n);g.position.set(f*.7,1.7,0),this.body.add(g);const x=o(.58,.7,s);x.position.set(f*.7,.45,.1),this.body.add(x)}const a=new z(new ke(2.5,2.8,1.4),n);a.position.y=4.4,this.body.add(a);const l=new z(new ke(1.8,1.6,.2),s);l.position.set(0,4.8,.72),this.body.add(l);const c=new z(new ke(2.6,.4,1.5),s);if(c.position.y=3.1,this.body.add(c),this.head=new je,this.head.position.y=6.3,this.body.add(this.head),t.head==="celestial"){const f=new z(new Rt(.52,.6,1.5,16),n);f.position.y=.55,this.head.add(f);const g=new z(new ke(.62,.9,.12),r);g.position.set(0,.45,.55),this.head.add(g);for(let x=0;x<4;x++){const m=new z(new ke(.46,.05,.05),this.eyeMat);m.position.set(0,.2+x*.17,.62),this.head.add(m)}for(let x=-3;x<=3;x++){const m=new z(new ke(.1,1.6-Math.abs(x)*.18,.2),s);m.position.set(x*.16,1.9,-.05),m.rotation.z=-x*.12,this.head.add(m)}for(const x of[-1,1]){const m=new z(new Ut(.35,1.6,6),s);m.position.set(x*1.9,6.3,0),m.rotation.z=-x*.5,this.body.add(m)}}else{const f=new z(new Ke(.5,20,14),r);f.position.set(0,.25,.12),this.head.add(f);const g=new z(new Ke(.62,20,14,0,Math.PI*2,0,1.7),n);g.position.y=.3,this.head.add(g);for(const x of[-1,1]){const m=new z(new ke(.26,2,.34),n);m.position.set(x*.62,1.2,-.05),m.rotation.z=-x*.28,this.head.add(m);const d=new z(new ke(.2,.7,.5),s);d.position.set(x*.5,.15,.1),this.head.add(d);const v=new z(new Ke(.07,8,6),this.eyeMat);v.position.set(x*.17,.32,.58),this.head.add(v)}}this.eyes=new yt,this.eyes.position.set(0,.32,.7),this.head.add(this.eyes),this.arms=[];for(const f of[-1,1]){const g=new je;g.position.set(f*1.6,5.5,0),this.body.add(g);const x=new z(new Ke(.62,16,12),s);g.add(x);const m=o(.38,1.3,n);m.position.y=-.9,g.add(m);const d=new je;d.position.y=-1.75,g.add(d);const v=o(.36,1.2,s);v.position.y=-.8,d.add(v);const y=new je;y.position.y=-1.7,d.add(y),y.add(new z(new Ke(.45,14,10),n)),this.arms.push({sh:g,el:d,hand:y,sd:f})}const u=(f,g,x)=>{const m=new Re({color:t.glow,emissive:t.glow,emissiveIntensity:2.5}),d=new z(new ms(x,0),m);return d.position.copy(g),f.add(d),d},h=this.points;h[0].mesh=u(this.arms[0].hand,new E(0,-.1,.35),.32),h[1].mesh=u(this.arms[1].hand,new E(0,-.1,.35),.32),h[2].mesh=u(this.body,new E(0,4.9,.9),.4),h[3].mesh=u(this.head,this.B.head==="celestial"?new E(0,.5,.7):new E(0,.75,.55),.28),h[3].mesh.visible=!1;const p=new Ul(t.light,30,400,1.2);p.position.set(0,5,3),e.add(p),this.model=e,this.scene.add(e)}refreshPoints(){for(const e of this.points)e.hp<=0&&(e.mesh.material.emissiveIntensity=.05,e.mesh.material.color.set(3354680),e.mesh.material.emissive.set(2234922));this.points[3].mesh.visible=this.points.slice(0,3).every(e=>e.hp<=0)}updatePoint(e){this.model.updateMatrixWorld(!0);const t=this.pos.clone();this.current.mesh.getWorldPosition(this.pos),e>0&&this.vel.copy(this.pos).sub(t).divideScalar(e)}takeHit(e,t,n){var r,o;if(this.dead)return!1;const s=this.current;return t!==n.player&&(e={...e,dmg:e.dmg*.5}),s.hp-=e.dmg,s.flash=1,this.stagger=Math.max(this.stagger,e.heavy?.4:.15),n.onHit(this,t,e.dmg,!1,e),s.hp<=0&&!this.dead&&(n.fx.burst(this.pos,this.B.glow,90,50),n.fx.ring(this.pos,16777215,18,.7),n.fx.flare(this.pos,16777215,10,.4),n.sfx("boom"),n.shake=Math.max(n.shake,2),n.screenFlash(.3),(r=n.cine)==null||r.short(.7,.2),this.refreshPoints(),this.stagger=1.5,this.atkT=Math.max(this.atkT,2.5),(o=n.onBossPhase)==null||o.call(n,s.id==="chest"?this.B.reveal:`${s.name} DESTROYED`)),!1}update(e,t,n,s){this.t+=e;const r=this.points[3].mesh.visible;if(this.dead){this.fallT+=e,this.body.rotation.x=-Math.min(.5,this.fallT*.12),this.model.position.y=-Math.min(25,this.fallT*this.fallT*3),this.eyeMat.color.setScalar(Math.max(0,3-this.fallT)),this.updatePoint(e),this.updatePillars(e,s);return}this.stagger=Math.max(0,this.stagger-e);const o=this.stagger;this.body.rotation.x=-o*.08+Math.sin(this.t*.6)*.015;for(const l of this.arms){const c=l.raise?Math.min(1,l.raise):0;l.sh.rotation.x=-.85-c*1.7+Math.sin(this.t*.7+l.sd)*.05,l.sh.rotation.z=l.sd*(.25+c*.2),l.el.rotation.x=-.9+c*.6,l.raise&&(l.raise=Math.max(0,l.raise-e*.6))}const a=n.pos.clone().sub(this.head.getWorldPosition(new E));this.head.rotation.y=$s.clamp(-Math.atan2(a.x,-a.z),-.6,.6);for(const l of this.points)l.flash&&(l.flash=Math.max(0,l.flash-e*4),l.hp>0&&(l.mesh.material.emissiveIntensity=2.5+l.flash*6));if(this.points[3].mesh.visible&&(this.points[3].mesh.rotation.y+=e*2),this.updatePoint(e),this.pulseT=(this.pulseT??4)-e,this.pulseT<=0){const l=[s.player,...s.allies||[]].filter(c=>c&&!c.dead&&c.pos.distanceTo(this.pos)<11);if(l.length){s.fx.ring(this.pos,this.B.glow,12,.45),s.fx.flare(this.pos,16777215,6,.25),s.sfx("boom"),s.shake=Math.max(s.shake,.8);for(const c of l)c.takeHit({dmg:8*this.d.dmg,dir:c.pos.clone().sub(this.pos).normalize(),knock:55,stun:.4,heavy:!0,at:c.pos.clone()},this,s);this.pulseT=4.5*this.d.rate}else this.pulseT=.5}if(this.atkT-=e,this.atkT<=0&&this.stagger<=0&&s.state==="fight"){const l=this.pickTarget(s),c=Math.random(),u=c<.35?"beams":c<.65?"orbs":"pillar";this[u](l,s,r),this.atkT=(r?1.5:2.1)*this.d.rate*(.8+Math.random()*.4)}this.updatePillars(e,s)}pickTarget(e){const t=(e.allies||[]).filter(n=>!n.dead);return Math.random()<.6||!t.length?e.player:t[Math.random()*t.length|0]}beams(e,t,n){const s=this.eyes.getWorldPosition(new E),r=n?4:3;for(let o=0;o<r;o++)Ru(t,o*.22,()=>{if(this.dead||e.dead)return;const a=e.pos.distanceTo(s)/140,c=e.pos.clone().addScaledVector(e.vel,a*.8).add(new E((Math.random()-.5)*2,(Math.random()-.5)*1.5,0)).sub(s).normalize();t.spawnProjectile(this,s.clone(),c.multiplyScalar(140),{dmg:7*this.d.dmg,speed:140,color:this.B.glow,radius:.55,length:7,knock:14,stun:.25,life:3,sfx:"beam"},e),t.sfx("beam")})}orbs(e,t,n){const s=this.arms[Math.random()<.5?0:1],r=s.hand.getWorldPosition(new E),o=n?8:6;s.raise=.6;for(let a=0;a<o;a++){const l=e.pos.clone().sub(r).normalize().add(new E(Math.random()-.5,Math.random()*.6,Math.random()-.5)).normalize();t.spawnProjectile(this,r.clone(),l.multiplyScalar(42),{dmg:4*this.d.dmg,speed:42,color:this.B.orb,radius:.6,length:0,homing:1.7,knock:8,stun:.15,life:5,sfx:"orb"},e)}t.sfx("orb")}pillar(e,t,n){this.arms[1].raise=1.2;const s=e.pos.clone();s.y=t.realm.surface(s.x,s.z,999)+.15;const r=n?9:7.5,o=new z(new Is(r-.6,r,48),new _t({color:new ce(16724804).multiplyScalar(2),transparent:!0,side:Dt,toneMapped:!1}));o.rotation.x=-Math.PI/2,o.position.copy(s),this.scene.add(o);const a=new z(new Wt(r-.6,48),new _t({color:16720435,transparent:!0,opacity:.12,side:Dt}));a.rotation.x=-Math.PI/2,a.position.copy(s),this.scene.add(a),this.pillars.push({at:s,R:r,ring:o,fill:a,t:0,warn:1.4,col:null,target:e}),t.sfx("charge")}updatePillars(e,t){for(let n=this.pillars.length-1;n>=0;n--){const s=this.pillars[n];if(s.t+=e,s.col){const r=s.t/.5;if(s.col.material.opacity=.85*(1-r),s.ring.material.opacity=1-r,s.fill.material.opacity=.12*(1-r),r>=1){for(const o of[s.col,s.ring,s.fill])this.scene.remove(o),o.geometry.dispose(),o.material.dispose();this.pillars.splice(n,1)}}else{const r=s.t/s.warn;if(s.fill.scale.setScalar(Math.min(1,r)),s.ring.material.opacity=.5+.5*Math.sin(s.t*20),s.t<s.warn-.6&&!s.target.dead&&(s.at.x+=(s.target.pos.x-s.at.x)*Math.min(1,e*3),s.at.z+=(s.target.pos.z-s.at.z)*Math.min(1,e*3),s.ring.position.copy(s.at),s.fill.position.copy(s.at)),s.t>=s.warn){s.col=new z(new Rt(s.R,s.R,260,32,1,!0),new _t({color:new ce(this.B.pillar).multiplyScalar(2.5),transparent:!0,opacity:.85,side:Dt,blending:vt,depthWrite:!1,toneMapped:!1})),s.col.position.copy(s.at).setY(s.at.y+130),this.scene.add(s.col),t.fx.ring(s.at,this.B.pillar,s.R*1.6,.5),t.fx.burst(s.at,this.B.pillar,60,40),t.sfx("boom"),t.shake=Math.max(t.shake,1.4);for(const o of[t.player,...t.allies||[]]){if(!o||o.dead)continue;const a=o.pos.x-s.at.x,l=o.pos.z-s.at.z;if(Math.hypot(a,l)<s.R+.8&&o.pos.y-s.at.y<70){const u=new E(a,0,l).normalize().multiplyScalar(.6).add(new E(0,1,0)).normalize();o.takeHit({dmg:14*this.d.dmg,dir:u,knock:45,stun:.7,heavy:!0,at:o.pos.clone()},this,t)}}s.t=0}}}}dispose(){for(const e of this.pillars)for(const t of[e.col,e.ring,e.fill])t&&(this.scene.remove(t),t.geometry.dispose(),t.material.dispose());this.pillars=[],this.scene.remove(this.model),this.model.traverse(e=>{var t,n,s;(t=e.geometry)==null||t.dispose(),(s=(n=e.material)==null?void 0:n.dispose)==null||s.call(n)})}}function Ru(i,e,t){(i.timers||(i.timers=[])).push({t:e,fn:t})}function Pv(i,e){if(i.timers)for(let t=i.timers.length-1;t>=0;t--){const n=i.timers[t];n.t-=e,n.t<=0&&(i.timers.splice(t,1),n.fn())}}const cs=1.3,Lv=3,xh=70,vh=.085,_h=1,Iv=new E,yh=new Ps,bn=new E,Kr=new E(0,1,0);class ao{constructor(e,t,n={}){this.def=t,this.scene=e,this.moves=new Set(n.moves||["punch","beam","dash","block","powerPunch","shield","ability"]),this.home=!!n.home,this.armor=n.armor??1,this.ability=t.abilityUpgrade&&this.moves.has("novaBlast")?t.abilityUpgrade:t.ability,this.root=new je,this.rig=yv(t),this.rig.root.scale.setScalar(t.scale),this.root.add(this.rig.root),e.add(this.root),this.vel=new E,this.radius=1.3*t.scale,this.maxHp=t.maxHp*(t.id==="rider"&&this.moves.has("prime")?1.2:1),this.legH=_v*t.scale,this.pose=Mv(),this.fast=new Set,this.trailN=30,this.trail=Array.from({length:this.trailN},()=>new E);const s=new at;s.setAttribute("position",new Nt(new Float32Array(this.trailN*3),3)),this.trailLine=new po(s,new Es({color:new ce(t.trailColor).multiplyScalar(3),transparent:!0,opacity:0,blending:vt,depthWrite:!1,toneMapped:!1})),this.trailLine.frustumCulled=!1,e.add(this.trailLine),this.fistN=12,this.fistTrail=Array.from({length:this.fistN},()=>new E);const r=new at;r.setAttribute("position",new Nt(new Float32Array(this.fistN*3),3)),this.fistLine=new po(r,new Es({color:new ce(t.accent).multiplyScalar(4),transparent:!0,opacity:0,blending:vt,depthWrite:!1,toneMapped:!1})),this.fistLine.frustumCulled=!1,e.add(this.fistLine),this.reset(new E)}get pos(){return this.root.position}get dead(){return this.hp<=0}get runner(){return this.def.moveMode==="run"}hasMove(e){return this.moves.has(e)}reset(e){this.root.position.copy(e),this.vel.set(0,0,0),this.hp=this.maxHp,this.energy=100,this.cd={beam:0,dash:0,ability:0,melee:0},this.stun=0,this.flash=0,this.blocking=!1,this.blockHeld=0,this.dashT=0,this.t=Math.random()*10,this.combo=0,this.lastHitT=-99,this.launched=0,this.wallRun=0,this.grounded=!1,this.runPhase=0,this.melee={phase:"idle",t:0,side:1,kind:"jab",charge:0,id:0,hitDone:!1},this.special=null,this.castT=0,this.conf=0,this.dodgeT=0,this.koSpin=0,this.boost=0,this.chill=0,this.phaseT=0,this.ray=null,this.rig.root.rotation.set(0,0,0),this.rig.root.position.set(0,0,0),this.rig.hammer&&(this.rig.hammer.visible=!0),this.trail.forEach(t=>t.copy(e))}homeMul(e){return this.home?1+(e-1)*(this.def.homeBoost||1):1}power(e){return e*this.homeMul(ma.dmg)*(1+this.conf*.35)*(this.boost>0?1.4:1)}speedMul(){return(this.hasMove("mach")?1.1:1)*this.homeMul(ma.speed)*(this.boost>0?1.25:1)*(this.chill>0?.55:1)}blockDelay(){return this.hasMove("shield")&&this.def.id==="rider"?0:Math.max(0,.22-this.def.reflex*.25)}reachBonus(){return this.hasMove("weapon")?.8:0}fistPos(e,t=new E){return this.rig.fists[e>0?0:1].getWorldPosition(t)}feetY(){return this.pos.y-this.legH}update(e,t,n,s){const r=this.def;this.t+=e,this.foe=n;for(const c in this.cd)this.cd[c]=Math.max(0,this.cd[c]-e);if(this.stun=Math.max(0,this.stun-e),this.flash=Math.max(0,this.flash-e*5),this.dashT=Math.max(0,this.dashT-e),this.launched=Math.max(0,this.launched-e),this.wallRun=Math.max(0,this.wallRun-e),this.dodgeT=Math.max(0,this.dodgeT-e),this.boost=Math.max(0,this.boost-e),this.chill=Math.max(0,this.chill-e),this.phaseT=Math.max(0,this.phaseT-e),r.confidence&&(this.conf=Math.max(0,this.conf-e*.03)),this.dead){this.blocking=!1,this.melee.phase="idle",this.special=null,this.koSpin+=e,this.rig.root.rotation.x+=e*5*Math.exp(-this.koSpin*.6),this.rig.root.rotation.z+=e*2.5*Math.exp(-this.koSpin*.6),this.vel.multiplyScalar(Math.exp(-.9*e)),(this.runner||this.koSpin>.6)&&(this.vel.y-=xh*.6*e),this.pos.addScaledVector(this.vel,e),this.groundClamp(s,!0),this.koPose(),pa(this.rig,this.pose,e,8),this.ray=null,this.updateTrails(),this.updateRayVisual(e);return}this.energy=Math.min(100,this.energy+(this.blocking?0:15*this.homeMul(ma.regen)*(this.hasMove("cosmic")?1.5:1))*e);const o=this.stun<=0&&t&&!this.special;o&&t.block&&this.energy>1&&this.melee.phase==="idle"?(this.blockHeld+=e,this.blocking=this.blockHeld>=this.blockDelay()):(this.blockHeld=0,this.blocking=!1),this.blocking&&(this.energy-=(this.hasMove("shield")&&r.id==="rider"?4:8)*e);const a=Iv.set(0,0,0);if(o){a.copy(t.move),this.runner&&(a.y=0),a.lengthSq()>1&&a.normalize();const c=this.runner&&!this.grounded?.35:1,u=(this.melee.phase==="charge"?.3:1)*(this.ray?.45:1);if(this.vel.addScaledVector(a,r.accel*this.speedMul()*c*u*(this.blocking?.35:1)*e),this.runner&&t.jump&&this.grounded&&(this.vel.y=r.jump,this.grounded=!1,s.sfx("dash")),t.dash&&this.cd.dash<=0&&this.energy>=10){const h=a.lengthSq()>.01?a.clone().normalize():n.pos.clone().sub(this.pos).normalize();this.runner&&(h.y=0,h.normalize()),this.vel.copy(h).multiplyScalar(r.dashSpeed*this.speedMul()*(this.hasMove("riftStep")?1.35:1)).setY(this.runner?this.vel.y:this.vel.y*.3+h.y*r.dashSpeed),this.cd.dash=r.dashCd*(this.hasMove("speedforce")?.6:1),this.energy-=10,this.dashT=.2,this.hasMove("phase")&&(this.phaseT=Math.max(this.phaseT,.35)),s.fx.burst(this.pos,r.accent,14,10),s.sfx("dash"),this.runner&&s.fx.shock(this.pos.clone().setY(this.feetY()+.3),Kr,r.accent,4,.3)}this.blocking||(this.meleeInput(t,n,s),t.beam&&this.hasMove("beam")&&this.cd.beam<=0&&this.energy>=r.beam.cost&&this.melee.phase==="idle"&&this.fireBeam(n,s),t.ability&&this.hasMove("ability")&&this.cd.ability<=0&&this.energy>=this.ability.cost&&this.melee.phase==="idle"&&this.useAbility(n,s))}else this.stun>0&&this.melee.phase!=="idle"&&(this.melee.phase="idle");this.meleeStep(e,t,n,s),this.special&&this.specialStep(e,n,s),this.ray&&this.rayStep(e,n,s),this.vel.multiplyScalar(Math.exp(-r.drag*e*(this.runner&&!this.grounded?.3:1))),this.runner&&!this.grounded?this.vel.y-=xh*e:this.runner&&(this.vel.y=Math.max(this.vel.y,0));const l=r.maxSpeed*this.speedMul();if(this.dashT<=0&&this.stun<=0&&!this.special&&this.launched<=0)if(this.runner){const c=Math.hypot(this.vel.x,this.vel.z);c>l&&(this.vel.x*=l/c,this.vel.z*=l/c)}else this.vel.length()>l&&this.vel.setLength(l);this.pos.addScaledVector(this.vel,e),this.groundClamp(s,!1),bn.copy(n.pos),this.runner&&this.grounded&&(bn.y=this.pos.y),this.root.lookAt(bn),this.animate(e,n),this.updateTrails(),this.updateRayVisual(e)}rayOrigins(e){const t=this.rig,n=[];if(e.from==="eyes")for(const s of t.eyes)n.push(s.getWorldPosition(new E));else if(e.from==="hands")for(const s of t.fists)n.push(s.getWorldPosition(new E));else e.from==="hand"?n.push(t.fists[1].getWorldPosition(new E)):n.push(t.J.head.getWorldPosition(new E).add(new E(0,.12*this.def.scale,0)).addScaledVector(this.root.getWorldDirection(new E),.25));return n}rayCenter(e){const t=e[0].clone();for(let n=1;n<e.length;n++)t.add(e[n]);return t.divideScalar(e.length)}startRay(e,t,n){var r;const s=this.rayCenter(this.rayOrigins(e));this.ray={spec:e,t:0,tick:0,dir:t.pos.clone().sub(s).normalize(),len:e.range,hit:!1,lethal:!1},(!this.rayVis||this.rayVis.spec!==e.kind)&&((r=this.rayVis)==null||r.dispose(),this.rayVis=new wv(this.scene,{color:e.color,width:e.width,core:e.core,kind:e.kind==="breath"?"breath":"beam",pulse:e.pulse},e.from==="eyes"?Math.max(1,this.rig.eyes.length):e.from==="hands"?2:1),this.rayVis.spec=e.kind)}rayStep(e,t,n){var d;const s=this.ray,r=s.spec;if(s.t+=e,s.t>=r.dur||this.stun>.25){this.ray=null;return}this.castT=.12,this.castKind=r.from==="eyes"?"eyes":r.from==="hands"?"twinHands":r.from==="hand"?"blast":"breath";const o=this.rayCenter(this.rayOrigins(r)),a=t.pos.clone().sub(o).normalize(),l=s.dir.angleTo(a);l>1e-4&&s.dir.lerp(a,Math.min(1,r.turn*e/l)).normalize();const c=t.pos.clone().sub(o),u=c.dot(s.dir),h=c.lengthSq()-u*u,p=t.radius*.8+(r.hitWidth??.3);let f=r.range,g=!1;!t.dead&&u>0&&u<r.range&&h<p*p&&(f=Math.max(.6,u-Math.sqrt(p*p-h)+.6),g=!0);const x=new E;for(let v=1.5;v<f;v+=1.5)if(n.realm.hitsSolid(x.copy(o).addScaledVector(s.dir,v),.15)){f=v,g=!1;break}s.len=f,s.hit=g;const m=o.clone().addScaledVector(s.dir,f);if(g)for(s.tick+=e;s.tick>=.1;){s.tick-=.1;const v=this.power(r.dps*.1);if(!s.lethal&&!t.blocking&&t.hp<=v&&(s.lethal=!0,(d=n.onLethalIncoming)==null||d.call(n,this,t)),t.takeHit({dmg:v,dir:s.dir.clone(),knock:r.knock??2,stun:0,chill:r.chill,ray:!0,at:m.clone()},this,n),t.dead)break}else f<r.range&&Math.random()<e*25&&n.fx.burst(m,r.color,4,6)}updateRayVisual(e){if(!this.rayVis)return;const t=this.ray;if(!t||this.dead){this.rayVis.update(e,[],null,0,!1);return}this.rayVis.update(e,this.rayOrigins(t.spec),t.dir,t.len,!0,t.hit)}netState(){const e=n=>Math.round(n*100)/100,t=this.melee;return{p:this.pos.toArray().map(e),v:this.vel.toArray().map(e),hp:e(this.hp),en:e(this.energy),st:e(this.stun),bl:this.blocking?1:0,m:[t.phase,e(t.t),t.side,t.kind,e(t.charge),t.id],sp:this.special?[this.special.kind,e(this.special.t)]:0,ct:e(this.castT),ck:this.castKind||"",la:e(this.launched),gr:this.grounded?1:0,ph:e(this.phaseT),ch:e(this.chill),bo:e(this.boost),cf:e(this.conf),cb:this.combo,cl:this.t-this.lastHitT<cs?1:0,wr:e(this.wallRun),dg:e(this.dodgeT),fl:e(this.flash),hv:this.rig.hammer?this.rig.hammer.visible?1:0:1,ks:e(this.koSpin),cd:[e(this.cd.beam),e(this.cd.dash),e(this.cd.ability)],ry:this.ray?[this.ray.spec.kind==="breath"?"a":"b",...this.ray.dir.toArray().map(e),e(this.ray.len),this.ray.hit?1:0]:0}}netApply(e){this.pos.fromArray(e.p),this.vel.fromArray(e.v),this.hp=e.hp,this.energy=e.en,this.stun=e.st,this.blocking=!!e.bl;const t=this.melee;if([t.phase,t.t,t.side,t.kind,t.charge,t.id]=e.m,this.special=e.sp?{kind:e.sp[0],t:e.sp[1]}:null,this.castT=e.ct,this.castKind=e.ck,this.launched=e.la,this.grounded=!!e.gr,this.phaseT=e.ph,this.chill=e.ch,this.boost=e.bo,this.conf=e.cf,this.combo=e.cb,this.comboLive=!!e.cl,this.wallRun=e.wr,this.dodgeT=e.dg,this.flash=e.fl,this.rig.hammer&&(this.rig.hammer.visible=!!e.hv),this.koSpin=e.ks,this.cd.beam=e.cd[0],this.cd.dash=e.cd[1],this.cd.ability=e.cd[2],e.ry){const n=e.ry[0]==="a"?{...this.ability,kind:"breath",from:"mouth"}:this.def.beam;this.ray||this.startRay(n,{pos:this.pos.clone().add(new E().fromArray(e.ry.slice(1,4)))},null),this.ray.dir.fromArray(e.ry.slice(1,4)),this.ray.len=e.ry[4],this.ray.hit=!!e.ry[5],this.castT=.12,this.castKind=n.from==="eyes"?"eyes":n.from==="hands"?"twinHands":n.from==="hand"?"blast":"breath"}else this.ray=null}visualStep(e,t){if(this.t+=e,this.pos.addScaledVector(this.vel,e),this.dead){this.rig.root.rotation.x+=e*5*Math.exp(-this.koSpin*.6),this.rig.root.rotation.z+=e*2.5*Math.exp(-this.koSpin*.6),this.koPose(),pa(this.rig,this.pose,e,8),this.ray=null,this.updateTrails(),this.updateRayVisual(e);return}bn.copy(t.pos),this.runner&&this.grounded&&(bn.y=this.pos.y),this.root.lookAt(bn),this.animate(e,t),this.updateTrails(),this.updateRayVisual(e)}groundClamp(e,t){const n=e.realm.surface(this.pos.x,this.pos.z,this.feetY()),s=n+this.legH*(this.runner||t?1:.95),r=this.grounded;this.pos.y<=s+.02&&n>-1/0?(this.runner&&!r&&this.vel.y<-30&&!t&&(e.fx.shock(this.pos.clone().setY(n+.2),Kr,this.def.accent,5,.35),e.shake=Math.max(e.shake,.3)),this.pos.y=s,this.vel.y<0&&(this.vel.y=this.launched>0&&this.vel.y<-25?-this.vel.y*.35:0),this.grounded=this.runner?this.vel.y<=.01:!1):this.runner&&(this.grounded=this.vel.y<=0&&this.pos.y-s<.6&&r,this.grounded&&(this.pos.y=s))}meleeInput(e,t,n){const s=this.melee;if(e.punch&&s.phase==="idle"&&this.cd.melee<=0){const r=this.t-this.lastHitT<cs?this.combo:0;s.kind=r>=Lv-1?"upper":r===1?"cross":"jab",s.side=s.kind==="cross"?-1:1,s.kind==="upper"&&(s.side=-1),s.phase="windup",s.t=0,s.charge=0,s.id++,s.hitDone=!1,s.hold=!!e.punchHeld}(s.phase==="windup"||s.phase==="charge")&&(s.hold=!!e.punchHeld)}meleeStep(e,t,n,s){const r=this.melee,o=this.def.melee;if(r.phase!=="idle")if(r.t+=e,r.phase==="windup"){const a=o.windup*(r.kind==="upper"?1.35:1);r.t>=a&&(r.hold&&this.hasMove("powerPunch")&&r.kind!=="upper"?(r.phase="charge",r.t=0,r.kind="power",r.side=-1,s.sfx("charge")):this.beginStrike(n,s))}else r.phase==="charge"?(r.charge=Math.min(1,r.t/_h),this.energy=Math.max(0,this.energy-e*6),Math.random()<e*10&&s.fx.gather(this.fistPos(r.side),this.def.accent,6,1.4+r.charge*1.2),(!r.hold||r.t>_h+.8)&&this.beginStrike(n,s)):r.phase==="strike"?(r.t>=vh&&!r.hitDone&&(r.hitDone=!0,this.resolveMelee(n,s)),r.t>=vh&&(r.phase="recover",r.t=0)):r.phase==="recover"&&r.t>=o.cd*(r.kind==="power"?2:r.kind==="upper"?1.5:1)&&(r.phase="idle")}beginStrike(e,t){var l,c;const n=this.melee;n.phase="strike",n.t=0;const s=e.pos.clone().sub(this.pos),r=s.length();s.normalize();const o=n.kind==="power"?30+n.charge*50:n.kind==="upper"?20:10;this.vel.addScaledVector(s,r>2.5?o:o*.2),t.sfx(n.kind==="power"?"whoosh":"whiff");const a=this.def.melee.range+this.reachBonus()+(n.kind==="power"?2+n.charge*4:1.5);r<a+e.radius&&!e.blocking&&!e.dead&&e.hp<=this.meleeDamage()?(l=t.onLethalIncoming)==null||l.call(t,this,e):n.kind==="power"&&n.charge>=1&&((c=t.cine)==null||c.short(.5,.25))}meleeDamage(){const e=this.melee,t=this.def.melee,n=e.kind==="power"?1.6+e.charge*1.4:e.kind==="upper"?1.5:e.kind==="cross"?1.1:1;return this.power(t.dmg*n)*(this.phaseT>0&&this.def.ability.kind==="phaseShift"?1.8:1)*(this.hasMove("solar")?1.2:1)}resolveMelee(e,t){var u,h;const n=this.melee,s=this.def.melee,r=e.pos.clone().sub(this.pos),o=r.length();r.normalize();const a=s.range+this.reachBonus()+(n.kind==="power"?1+n.charge*2:0),l=this.fistPos(n.side);if(this.phaseT>0&&this.def.ability.kind==="phaseShift"&&(this.phaseT=0,t.fx.shock(l,r,this.def.accent,6,.4),(u=t.toast)==null||u.call(t,"DENSITY PUNCH")),n.kind==="power"&&n.charge>=1&&(t.fx.shock(l,r,this.def.accent,9,.5),t.fx.ring(l,this.def.accent,10,.45),t.shake=Math.max(t.shake,1.4)),n.kind==="power"&&this.rig.fistGlow.forEach(p=>{p.material.opacity=0}),o<a+e.radius*.5&&!e.dead){const p=n.kind==="upper"||n.kind==="power"&&n.charge>=.5,f=n.kind==="upper"?r.clone().add(new E(0,.9,0)).normalize():r,g=n.kind==="power"?s.knock*(2+n.charge*3):p?90:n.kind==="cross"?s.knock*1.2:s.knock;if(e.takeHit({dmg:this.meleeDamage(),dir:f,knock:g,stun:p?1:s.stun,melee:!0,launch:p,heavy:n.kind!=="jab",at:l},this,t)){this.combo=0;return}this.combo=p?0:(this.t-this.lastHitT<cs?this.combo:0)+1,this.lastHitT=this.t,p&&((h=t.onLaunch)==null||h.call(t,this,e,f))}else t.sfx("whiff")}fireBeam(e,t){const n=this.def.beam;if(n.style==="ray"){this.cd.beam=n.cd+n.dur,this.energy-=n.cost,this.startRay(n,e,t),t.sfx(n.sfx);return}if(n.style==="lightning"){this.cd.beam=n.cd,this.energy-=n.cost,this.castT=n.fromSky?.45:.25,this.castKind=n.fromSky?"raise":"blast";const h=e.pos.clone().addScaledVector(e.vel,n.delay*.6);n.fromSky&&t.fx.ring(h.clone().setY(t.realm.surface(h.x,h.z,h.y)+.2),n.color,2.5,n.delay),Ru(t,n.delay,()=>{var f;if(this.dead)return;const p=n.fromSky?h.clone().add(new E((Math.random()-.5)*8,70,(Math.random()-.5)*8)):this.fistPos(1);if(t.fx.lightning(p,h,n.color,n.width||1,.28),t.sfx("zap"),!e.dead&&e.pos.distanceTo(h)<e.radius+1.6){const g=this.power(n.dmg);!e.blocking&&e.hp<=g&&((f=t.onLethalIncoming)==null||f.call(t,this,e));const x=e.pos.clone().sub(this.pos).setY(0).normalize();e.takeHit({dmg:g,dir:x,knock:n.knock,stun:n.stun??.2,projectile:!0,heavy:!0,at:h.clone()},this,t)}else t.fx.burst(h,n.color,16,10)});return}this.cd.beam=n.cd,this.energy-=n.cost,this.castT=.28,this.castKind="blast";const s=n.fromEyes?this.rig.J.head.getWorldPosition(new E).add(new E(0,.15*this.def.scale,0)):this.fistPos(1),r=s.distanceTo(e.pos),a=e.pos.clone().addScaledVector(e.vel,r/n.speed*.6).sub(s).normalize(),l=(n.count||1)*(this.hasMove("twinBlast")?2:1),c=n.spread||.06,u=new E().crossVectors(a,Kr);u.lengthSq()<1e-4&&u.set(1,0,0),u.normalize();for(let h=0;h<l;h++){const p=a.clone().addScaledVector(u,(h-(l-1)/2)*c).normalize();t.spawnProjectile(this,s,p.multiplyScalar(n.speed),{...n,dmg:this.power(n.dmg)})}t.sfx(n.sfx)}useAbility(e,t){var a;const n=this.ability,s=this.def,r=e.pos.clone().sub(this.pos),o=r.length();if(r.normalize(),this.cd.ability=n.cd,this.energy-=n.cost,n.kind==="novaBlast")this.special={kind:"novaBlast",t:0},t.sfx("charge");else if(n.kind==="phaseShift")this.phaseT=n.duration,t.fx.ring(this.pos,s.accent,6,.4),t.sfx("slow");else if(n.kind==="freezeBreath")this.startRay({...n,kind:"breath",from:"mouth"},e,t),t.sfx("slow");else if(n.kind==="blink"){if(o>n.range||e.dead){this.cd.ability=.3,this.energy+=n.cost,t.sfx("whiff");return}t.fx.burst(this.pos,s.accent,30,14),t.fx.ring(this.pos,s.accent,3,.3),this.pos.copy(e.pos).addScaledVector(r,2.6),this.vel.set(0,0,0),this.root.lookAt(e.pos),t.fx.burst(this.pos,s.accent,30,14),t.sfx("dodge"),Object.assign(this.melee,{phase:"strike",t:0,kind:"cross",side:-1,hitDone:!0});const l=r.clone().negate(),c=this.power(n.dmg);!e.blocking&&e.hp<=c&&((a=t.onLethalIncoming)==null||a.call(t,this,e)),e.takeHit({dmg:c,dir:l,knock:n.knock,stun:n.stun,melee:!0,heavy:!0,at:e.pos.clone()},this,t)||(this.combo=(this.t-this.lastHitT<cs?this.combo:0)+1,this.lastHitT=this.t)}else if(n.kind==="spear"){this.castT=.4,this.castKind="throw";const l=this.fistPos(-1);t.spawnProjectile(this,l,r.clone().multiplyScalar(n.speed),{mesh:"spear",dmg:this.power(n.dmg),speed:n.speed,color:s.accent,radius:.3,length:5.5,knock:n.knock,stun:n.stun,life:2,sfx:"zap"}),t.sfx("whoosh")}else if(n.kind==="binary")this.special={kind:"binary",t:0},t.sfx("charge");else if(n.kind==="barrage"){this.castT=.4,this.castKind="blast";const l=this.pos.clone().add(new E(0,1.2,0)),c=new E;for(let u=0;u<n.count;u++)c.set(Math.random()-.5,Math.random()-.2,Math.random()-.5).normalize(),t.spawnProjectile(this,l,r.clone().addScaledVector(c,.9).normalize().multiplyScalar(n.speed),{dmg:this.power(n.dmg),speed:n.speed,color:s.beam.color,radius:.3,length:0,homing:n.homing,knock:5,life:4,sfx:"orb"});t.fx.ring(this.pos,s.accent,7,.35),t.sfx("orb")}else if(n.kind==="flurry")this.special={kind:"flurry",t:0,n:0,next:.25},t.sfx("dash");else if(n.kind==="imperialCharge")this.special={kind:"charge",t:0,hit:!1},this.runner&&(r.y=0),this.vel.copy(r.normalize()).multiplyScalar(n.speed),t.sfx("whoosh");else if(n.kind==="hammerThrow"){this.castT=.35,this.castKind="throw";const l=this.fistPos(-1);this.rig.hammer&&(this.rig.hammer.visible=!1),t.spawnProjectile(this,l,r.clone().multiplyScalar(n.speed),{dmg:this.power(n.dmg),speed:n.speed,color:11066623,radius:.6,length:0,knock:n.knock,stun:n.stun,life:3.2,boomerang:!0,mesh:"hammer",sfx:"zap"}),t.sfx("whoosh")}}specialStep(e,t,n){var c,u,h,p,f,g,x,m;const s=this.special,r=this.ability,o=this.def;s.t+=e;const a=t.pos.clone().sub(this.pos),l=a.length();if(a.normalize(),s.kind==="novaBlast")this.vel.multiplyScalar(Math.exp(-6*e)),Math.random()<e*40&&n.fx.gather(this.pos,o.accent,10,5),s.t>=.45&&(this.special=null,n.fx.ring(this.pos,o.accent,r.radius,.6),n.fx.flare(this.pos,o.accent,22,.4),n.fx.shock(this.pos,a,16777215,r.radius,.5),n.sfx("boom"),n.shake=Math.max(n.shake,1.8),n.screenFlash(.35),l<r.radius&&!t.dead&&(t.hp<=this.power(r.dmg)&&!t.blocking?(c=n.onLethalIncoming)==null||c.call(n,this,t):(u=n.cine)==null||u.short(.45,.22),t.takeHit({dmg:this.power(r.dmg),dir:a,knock:r.knock,stun:r.stun,launch:!0,heavy:!0,at:t.pos.clone()},this,n)));else if(s.kind==="binary")this.vel.multiplyScalar(Math.exp(-6*e)),Math.random()<e*40&&n.fx.gather(this.pos,o.accent,10,4),s.t>=.5&&(this.special=null,this.boost=r.duration,this.energy=100,n.fx.ring(this.pos,o.accent,12,.6),n.fx.flare(this.pos,16777215,6,.3),n.fx.shock(this.pos,a,o.accent,10,.5),n.sfx("boom"),n.shake=Math.max(n.shake,1.2),n.screenFlash(.2),(h=n.cine)==null||h.short(.4,.25),(p=n.onBoost)==null||p.call(n,this));else if(s.kind==="flurry"){bn.copy(t.pos).addScaledVector(a,-2.4);const d=this.vel.y;if(this.vel.copy(bn.sub(this.pos)).multiplyScalar(14),this.runner&&(this.vel.y=d),s.t>=s.next){s.next+=.08,s.n++;const v=s.n>=r.hits;if(this.melee.side=s.n%2?1:-1,this.melee.phase="strike",this.melee.t=0,this.melee.kind=v?"upper":"jab",this.melee.hitDone=!0,l<4.5&&!t.dead){const y=this.power(v?r.finalDmg:r.dmg);v&&t.hp<=y&&!t.blocking&&((f=n.onLethalIncoming)==null||f.call(n,this,t));const _=v?a.clone().add(new E(0,.8,0)).normalize():a,P=t.takeHit({dmg:y,dir:_,knock:v?85:2,stun:v?.9:.2,melee:!0,launch:v,heavy:v,at:this.fistPos(this.melee.side)},this,n);v&&!P&&((g=n.onLaunch)==null||g.call(n,this,t,_))}v&&(this.special=null,this.melee.phase="recover")}s.t>1.6&&(this.special=null)}else if(s.kind==="charge"){const d=this.vel.y;if(this.vel.copy(a).multiplyScalar(r.speed),this.runner){this.vel.y=d;const v=Math.hypot(this.vel.x,this.vel.z)||1;this.vel.x*=r.speed/v,this.vel.z*=r.speed/v}Math.random()<e*30&&n.fx.burst(this.pos,o.accent,6,6),l<this.radius+t.radius+.8&&!s.hit&&!t.dead&&(s.hit=!0,this.special=null,this.vel.multiplyScalar(.1),t.hp<=this.power(r.dmg)&&!t.blocking&&((x=n.onLethalIncoming)==null||x.call(n,this,t)),t.takeHit({dmg:this.power(r.dmg),dir:a,knock:r.knock,stun:r.stun,melee:!0,launch:!0,heavy:!0,at:this.fistPos(-1)},this,n)||(m=n.onLaunch)==null||m.call(n,this,t,a)),s.t>.55&&(this.special=null)}}takeHit(e,t,n){var l,c;if(this.dead)return!1;if(this.phaseT>0)return n.fx.burst(e.at||this.pos,this.def.accent,8,6),(l=n.onDodge)==null||l.call(n,this,"PHASED"),!0;if(e.projectile&&this.def.reflex>.7&&this.stun<=0&&!this.blocking&&Math.random()<this.def.reflex-.55){const u=new E().crossVectors(e.dir,Kr).normalize().multiplyScalar(Math.random()<.5?-1:1);return this.vel.addScaledVector(u,60),this.dodgeT=.3,n.fx.burst(this.pos,this.def.accent,10,8),(c=n.onDodge)==null||c.call(n,this),!0}let{dmg:s,knock:r=0,stun:o=0}=e;s*=this.armor;const a=this.blocking;return a?(s*=.25,r*=.35,o=0,this.energy=Math.max(0,this.energy-12),n.fx.burst(e.at||this.pos,8965375,10,8)):(this.def.confidence&&(this.conf=Math.max(0,this.conf-.25)),t.def.confidence&&(t.conf=Math.min(1,t.conf+.08)),e.chill&&(this.chill=Math.max(this.chill,e.chill))),this.hp=Math.max(0,this.hp-s),this.vel.addScaledVector(e.dir,r),this.stun=Math.max(this.stun,o),o>0&&(this.melee.phase="idle",this.special=null,this.rig.fistGlow.forEach(u=>{u.material.opacity=0})),e.launch&&!a&&(this.launched=1.2),this.flash=a?.3:1,this.hitDir=e.dir.clone(),n.onHit(this,t,s,a,e),a}animate(e,t){var X,q,Y;const n=this.pose,s=this.def,r=this.melee,o=this.rig;yh.copy(this.root.quaternion).invert();const a=bn.copy(this.vel).applyQuaternion(yh),l=this.vel.length(),c=Math.hypot(a.x,a.z),u=$s.clamp(a.z/s.maxSpeed,-1,1),h=$s.clamp(a.x/s.maxSpeed,-1,1);for(const B in n)n[B].set(0,0,0);this.fast.clear();let p=0,f=0,g=0;if(this.runner&&this.grounded&&c>3){const B=Math.atan2(a.x,a.z),V=$s.clamp(Math.abs(B)>Math.PI/2?B-Math.sign(B)*Math.PI:B,-1.3,1.3),oe=Math.abs(B)>Math.PI/2?-1:1,ae=Math.min(1,c/30);this.runPhase+=e*(5+c*.32)*oe;const me=this.runPhase,Le=.5+.6*ae;n.hips.y=V,n.chest.y=-V*.6,n.head.y=-V*.4,n.spine.x=.15+.45*ae,n.hipL.x=-Math.sin(me)*Le*1.2,n.hipR.x=Math.sin(me)*Le*1.2,n.knL.x=.25+Math.max(0,Math.cos(me))*1.6*ae+.3,n.knR.x=.25+Math.max(0,-Math.cos(me))*1.6*ae+.3,n.shL.x=Math.sin(me)*Le*1.1,n.shR.x=-Math.sin(me)*Le*1.1,n.shL.z=.15,n.shR.z=-.15,n.elL.x=-1.5,n.elR.x=-1.5,g=Math.abs(Math.sin(me))*.12*ae}else if(this.runner&&!this.grounded){const B=this.vel.y>0;if(n.spine.x=this.wallRun>0?-.2:.25,n.hipL.x=B?-1.2:-.6,n.knL.x=B?1.6:.8,n.hipR.x=B?.2:-.3,n.knR.x=B?.9:.5,n.shL.x=-.6,n.shR.x=-.6,n.shL.z=.9,n.shR.z=-.9,n.elL.x=-.6,n.elR.x=-.6,this.wallRun>0){this.runPhase+=e*22;const V=this.runPhase;n.hipL.x=-Math.sin(V)*1.2-.6,n.hipR.x=Math.sin(V)*1.2-.6,n.knL.x=1.2,n.knR.x=1.2}}else if(this.runner)n.spine.x=.15,n.hipL.x=-.45,n.knL.x=.6,n.hipR.x=.25,n.knR.x=.55,n.hips.y=.25,n.chest.y=-.25,n.shL.x=-.7,n.shR.x=-.5,n.shL.z=.2,n.shR.z=-.2,n.elL.x=-1.9,n.elR.x=-2,g=Math.sin(this.t*4)*.03;else{const B=Math.min(1,l/s.maxSpeed);p=u*1.05,f=-h*.6,n.hipL.x=.12+B*.15+Math.sin(this.t*2.1)*.06,n.hipR.x=-.12+B*.2+Math.sin(this.t*2.1+1)*.06,n.knL.x=.35-B*.2,n.knR.x=.55-B*.3,u>.6?(n.shR.x=-2.9,n.elR.x=-.1,n.shL.x=.3,n.shL.z=.25,n.elL.x=-.3):(n.shL.x=-.65,n.shR.x=-.55,n.shL.z=.22,n.shR.z=-.22,n.elL.x=-1.9,n.elR.x=-2,n.chest.y=-.2,n.hips.y=.15),g=Math.sin(this.t*2.2)*.1,this.rig.board&&(n.hips.y=1.2,n.chest.y=-.9,n.head.y=-.35,n.hipL.x=-.35,n.knL.x=.55,n.hipR.x=.25,n.knR.x=.6,n.hipL.z=.12,n.hipR.z=-.12,u<=.6&&(n.shL.z=.9,n.shR.z=-.7,n.shL.x=-.3,n.shR.x=-.6,n.elL.x=-.4,n.elR.x=-1.2),p*=.6)}const x=r.side,m=x>0?"L":"R",d=x>0?"R":"L",v="sh"+m,y="el"+m,_="sh"+d,P="el"+d,A=()=>{n[_].x=-.8,n[_].z=-x*-.15,n[P].x=-2.1};if(this.blocking)n.shL.x=-1.35,n.shR.x=-1.35,n.shL.z=-.4,n.shR.z=.4,n.elL.x=-1.85,n.elR.x=-1.85,n.spine.x=.25,n.head.x=.25,this.fast.add("shL").add("shR").add("elL").add("elR");else if(r.phase==="windup"||r.phase==="charge"){const B=r.phase==="charge"?1.3:1,V=r.phase==="charge"?Math.sin(this.t*70)*.03*r.charge:0;r.kind==="upper"?(n[v].x=.5,n[v].z=x*.25,n[y].x=-1.4,n.spine.x=.45,n.chest.y=x*.35,n.knL.x+=.5,n.knR.x+=.5,n.hipL.x-=.3,n.hipR.x-=.3):(n[v].x=.15*B+V,n[v].z=x*.35,n[y].x=-2.3,n.chest.y=x*.45*B,n.spine.y=x*.2*B,n.spine.x=.1,n.head.y=-x*.4*B),A(),(!this.runner||this.grounded)&&(n["hip"+d].x=-.5,n["kn"+d].x=.4,n["hip"+m].x=.3,n["kn"+m].x=.5),this.fast.add(v).add(y).add("chest")}else if(r.phase==="strike"||r.phase==="recover"&&r.t<.09){if(r.kind==="upper")n[v].x=-2.7,n[v].z=-x*.15,n[y].x=-.5,n.spine.x=-.3,n.chest.y=-x*.3,n.head.x=-.2;else{const B=r.kind==="power"?1.25:1;n[v].x=-1.58,n[v].z=-x*.08,n[y].x=-.04,n.chest.y=-x*.6*B,n.spine.y=-x*.25*B,n.spine.x=.25*B,n.head.y=x*.5}n[_].x=-.6,n[P].x=-2.1,n[_].z=x*.15,(!this.runner||this.grounded)&&(n["hip"+d].x=-.7,n["kn"+d].x=.35,n["hip"+m].x=.5,n["kn"+m].x=.2),this.fast.add(v).add(y).add("chest").add("spine")}else if(((X=this.special)==null?void 0:X.kind)==="novaBlast"||((q=this.special)==null?void 0:q.kind)==="binary"){const B=Math.min(1,this.special.t/.45);n.shL.x=-.4-B*2,n.shR.x=-.4-B*2,n.shL.z=.6+B,n.shR.z=-.6-B,n.elL.x=-.3,n.elR.x=-.3,n.spine.x=-.3*B,n.head.x=-.3*B,n.knL.x=.6,n.knR.x=.6}else((Y=this.special)==null?void 0:Y.kind)==="charge"?(p=1.25,n.shR.x=-2.95,n.elR.x=0,n.shL.x=-2.95,n.elL.x=0,n.shL.z=.1,n.shR.z=-.1,n.hipL.x=.25,n.hipR.x=.25,n.knL.x=.1,n.knR.x=.1):this.castT>0&&(this.castT-=e,this.castKind==="eyes"?(n.head.x=.12,n.spine.x=.12,n.shL.x=-.6,n.shR.x=-.6,n.elL.x=-1.6,n.elR.x=-1.6):this.castKind==="twinHands"?(n.shL.x=-1.55,n.shR.x=-1.55,n.shL.z=-.12,n.shR.z=.12,n.elL.x=0,n.elR.x=0,n.spine.x=.15):this.castKind==="raise"?(n.shR.x=-3,n.elR.x=-.2,n.shL.x=-.4,n.spine.x=-.15,n.head.x=-.25):this.castKind==="breath"?(n.head.x=.25,n.spine.x=.2,n.shL.x=-.4,n.shR.x=-.4,n.shL.z=.6,n.shR.z=-.6):this.castKind==="throw"?(n.shR.x=-1.8,n.elR.x=-.1,n.chest.y=.5,n.spine.x=.2):this.def.beam.fromEyes?n.head.x=.1:(n.shL.x=-1.58,n.elL.x=0,n.chest.y=-.4,n.spine.y=-.15),this.fast.add("shL").add("shR").add("elL").add("elR"));if(this.stun>0&&!this.blocking){const B=Math.min(1,this.stun*3);n.spine.x=-.55*B,n.chest.x=-.3*B,n.head.x=-.5*B,n.shL.z=.9*B,n.shR.z=-.9*B,n.shL.x=-.2,n.shR.x=-.2,n.elL.x=-.4,n.elR.x=-.4,this.launched>0&&(p=-.8,n.hipL.x=-.7,n.hipR.x=-.3,n.knL.x=.9,n.knR.x=.4)}this.dodgeT>0&&(f=(this.vel.dot(new E(1,0,0).applyQuaternion(this.root.quaternion))>0?-1:1)*.6),pa(o,n,e,12,this.fast,r.phase==="charge"?18:46);const R=1-Math.exp(-10*e);o.root.rotation.x+=(p-o.root.rotation.x)*R,o.root.rotation.z+=(f-o.root.rotation.z)*R,o.root.position.y+=(g-o.root.position.y)*R,o.cape&&(o.cape.rotation.x=.15+Math.min(1.2,l/s.maxSpeed*1.2)+Math.sin(this.t*9)*.06);const L=o.fistGlow[r.side>0?0:1];r.phase==="charge"?(L.material.opacity=.5+r.charge*.5,L.scale.setScalar(.5+r.charge*1.5+Math.sin(this.t*40)*.08)):r.phase==="idle"&&o.fistGlow.forEach(B=>{B.material.opacity*=Math.exp(-12*e)});const b=(this.home?.22:0)+(s.confidence?this.conf*.35:0)+(this.boost>0?.6:0);o.aura.material.opacity=b*(.75+Math.sin(this.t*5)*.25);const T=this.flash*.35,D=this.chill>0?.35:0;o.M.suit.emissive.setRGB(T,T+D*.7,T+D),o.M.trim.emissive.setRGB(T*.6,T*.6+D*.7,T*.6+D);const k=this.phaseT>0?.3:1;for(const B of["suit","trim","skin","hair","boots","gloves","belt","trunks","emblem"]){const V=o.M[B];V&&(V.transparent=k<1||V.opacity<.99,V.opacity+=(k-V.opacity)*Math.min(1,e*14),V.depthWrite=V.opacity>.9)}}koPose(){const e=this.pose;for(const t in e)e[t].set(0,0,0);e.spine.x=-.6,e.head.x=-.6,e.shL.z=1.3,e.shR.z=-1.3,e.shL.x=-.4,e.shR.x=.3,e.elL.x=-.3,e.hipL.x=-.6,e.knL.x=.8,e.knR.x=.2}updateTrails(){var a;for(let l=this.trailN-1;l>0;l--)this.trail[l].copy(this.trail[l-1]);this.trail[0].copy(this.pos);const e=this.trailLine.geometry.attributes.position.array,t=this.def.trailJitter;for(let l=0;l<this.trailN;l++){const c=this.trail[l],u=t*l*.2;e[l*3]=c.x+(Math.random()-.5)*u,e[l*3+1]=c.y+(Math.random()-.5)*u,e[l*3+2]=c.z+(Math.random()-.5)*u}this.trailLine.geometry.attributes.position.needsUpdate=!0,this.trailLine.material.opacity=$s.clamp((this.vel.length()-12)/35,0,1)*(t>.2?1:.45);const n=this.melee,s=n.phase==="strike"||n.phase==="recover"&&n.t<.12||((a=this.special)==null?void 0:a.kind)==="flurry",r=this.fistPos(n.side,bn);for(let l=this.fistN-1;l>0;l--)this.fistTrail[l].copy(s?this.fistTrail[l-1]:r);this.fistTrail[0].copy(r);const o=this.fistLine.geometry.attributes.position.array;this.fistTrail.forEach((l,c)=>o.set([l.x,l.y,l.z],c*3)),this.fistLine.geometry.attributes.position.needsUpdate=!0,this.fistLine.material.opacity=s?1:this.fistLine.material.opacity*.8}catchHammer(){this.rig.hammer&&(this.rig.hammer.visible=!0)}dispose(){var t;(t=this.rayVis)==null||t.dispose(),this.scene.remove(this.root,this.trailLine,this.fistLine);const e=n=>{var s,r,o;(s=n.geometry)==null||s.dispose(),(o=(r=n.material)==null?void 0:r.dispose)==null||o.call(r)};this.root.traverse(e),e(this.trailLine),e(this.fistLine)}}const Dv=[{id:"marvel",name:"Marvel Universe",act:1,ready:!0},{id:"dc",name:"DC Universe",act:2,ready:!0},{id:"new",name:"The Eternals' Universe",act:3,ready:!0}],Uv=[{who:null,text:"Galactus is starving. He has eaten so many worlds that his hunger is biting into the walls between universes."},{who:null,text:"Realities are cracking. Heroes are being thrown out of place, and every realm sees strangers as invaders."},{who:null,text:"Long Island, Earth. A dying Nova Centurion crash-lands and presses his helmet into the hands of the nearest human."},{who:"rider",text:"Me? I'm just... I'm Rich. Richard Rider. I don't even know how to—"},{who:"helmet",text:"NOVA FORCE BONDED. Warning: host has no combat training. No enhanced reflexes detected. Good luck, Nova."}],yn=[{id:"midgard",universe:"marvel",num:1,title:"Faster Than You",realm:"midgard",opponent:"quicksilver",unlocks:["powerPunch"],unlockText:"NOVA FORCE PUNCH unlocked: hold PUNCH to charge, release to unleash.",before:[{who:null,text:"New York, night. Purple cracks split the sky above the city."},{who:"quicksilver",text:"Glowing helmet, shows up the same night the sky breaks? You did this."},{who:"rider",text:"I just got here! I don't even—"},{who:"quicksilver",text:"Too slow. Let's see how you do down here."},{who:"helmet",text:"Tip: he can't fly. He runs, leaps and wall-runs. Make him come to you."}],after:[{who:"quicksilver",text:"You're slow, Rider. But you didn't run."},{who:"quicksilver",text:"The cracks are worst above the Bifrost. If anyone knows what's coming, it's the Asgardians."}]},{id:"asgard",universe:"marvel",num:2,title:"Worthy",realm:"asgard",opponent:"thor",unlocks:["shield"],unlockText:"NOVA SHIELD unlocked: your block comes up instantly and drains less energy.",before:[{who:null,text:"The Bifrost, the rainbow bridge to Asgard. The God of Thunder stands at its end."},{who:"thor",text:"Halt, Midgardian. The realms are breaking, and you would walk into Asgard wearing a borrowed crown?"},{who:"rider",text:"Something's eating the universe. I need answers."},{who:"thor",text:"Then prove you are worthy of the power you carry!"}],after:[{who:"thor",text:"Ha! You fight like a Nova, boy. The Corps would be proud."},{who:"thor",text:"Odin saw it: Galactus, the World-Eater. And the Shi'ar Majestor means to face him alone."}]},{id:"chandilar",universe:"marvel",num:3,title:"The Majestor's Test",realm:"chandilar",opponent:"gladiator",unlocks:["novaBlast"],unlockText:"NOVA BLAST unlocked: your Gravimetric Pulse special becomes a huge Nova Force explosion.",before:[{who:null,text:"Chandilar, throneworld of the Shi'ar Empire. The Imperial fleet is gathering."},{who:"gladiator",text:"A human, from a Corps that no longer exists. You will not fight beside the Imperial Guard."},{who:"rider",text:"Then I'll fight in front of it."},{who:"helmet",text:"Warning: his power grows with his confidence. Land combos to shake it."}],after:[{who:"gladiator",text:"...Earth's Nova is worthy."},{who:"gladiator",text:"The herald of Galactus is near. Find the Silver Surfer, and you find the World-Eater."}]},{id:"deepspace",universe:"marvel",num:4,title:"The Herald",realm:"deepspace",opponent:"surfer",unlocks:["cosmic"],unlockText:"POWER COSMIC SHARED: Rider's energy now recovers 50% faster.",before:[{who:null,text:"Deep space. Below, a blue world spins, unaware. Above it, a silver figure waits on a board of light."},{who:"surfer",text:"Turn back, Nova. This world is already chosen. My master hungers, and I am his herald."},{who:"rider",text:"Then why do you sound like you hate it?"},{who:"surfer",text:"...Because I do. But I will not let you throw your life away. Show me you can survive what is coming."},{who:"helmet",text:"Warning: fastest flier on record. His Cosmic Storm bolts home in on you. Dash sideways, then strike."}],after:[{who:"surfer",text:"You fought the Power Cosmic and stood. Perhaps the World-Eater can be stopped after all."},{who:"surfer",text:"I will take you to Taa, his worldship. And I will stand beside you, as will the others you have won over."}]},{id:"taa",universe:"marvel",num:5,title:"Hunger",realm:"taa",opponent:"galactus",boss:!0,unlocks:[],unlockText:"ACT 1 COMPLETE. The walls between universes are breaking... the DC universe awaits.",before:[{who:null,text:"Taa, the worldship of Galactus. A giant the size of a mountain turns his eyes toward the intruders."},{who:"galactus",text:"A NOVA. A HERALD WHO HAS FORGOTTEN HIS PLACE. AND A HANDFUL OF GODS AND SOLDIERS. YOU ARE ANTS BEFORE HUNGER."},{who:"thor",text:"Ants with hammers, World-Eater!"},{who:"helmet",text:"Target his energy converters: left hand, right hand, then chest. That should expose the core in his helmet."},{who:"helmet",text:"When you see a red ring under you, MOVE. Your allies fight beside you this time."}],after:[{who:"galactus",text:"THE HUNGER... RECEDES. YOU HAVE COST ME A WORLD, NOVA."},{who:"rider",text:"You've cost us a lot more. The sky is still cracking."},{who:"surfer",text:"His feeding tore the walls between realities. Something is coming through from the other side."},{who:null,text:"A rift opens. Through it: a red blur, running faster than light. ACT 2: THE DC UNIVERSE."}]},{id:"speedforce",universe:"dc",num:6,title:"The Fastest Man Alive",realm:"speedforce",opponent:"flash",unlocks:["speedforce"],unlockText:"SPEED FORCE STEP: Rider's dash recharges 40% faster.",before:[{who:null,text:"Rider dives into the rift... and lands somewhere made of light and lightning. Every direction is forward."},{who:"flash",text:"Whoa, whoa! Nobody gets into the Speed Force by accident. That rift you came through is shredding time."},{who:"rider",text:"I didn't make it! Galactus did. I'm trying to close it!"},{who:"flash",text:"Then you won't mind proving you're not the problem. Fair warning: in here, I'm at my fastest."},{who:"helmet",text:"Warning: subject is a speedster with near-perfect reflexes, and this is his home realm. He can't fly. Stay above him."}],after:[{who:"flash",text:"Okay. You're fast in a straight line. Terrible at turning. But honest."},{who:"flash",text:"J'onn felt the rift open first. He's on Mars, and he's not happy. Go. I'll keep time from unraveling."}]},{id:"mars",universe:"dc",num:7,title:"Last Son of Mars",realm:"mars",opponent:"manhunter",unlocks:["phase"],unlockText:"MARTIAN PHASE: every dash makes Rider intangible for a moment, so attacks pass through.",before:[{who:null,text:"Mars. Ancient green-stone spires stand among the red dunes. Something is watching from inside Rider's own head."},{who:"manhunter",text:"I hear your thoughts, Richard Rider. Fear. Doubt. And a hunger that is not yours: Galactus's echo, clinging to you."},{who:"rider",text:"Then you know I'm not the enemy."},{who:"manhunter",text:"I know you believe it. Minds can be deceived. Show me."},{who:"helmet",text:"Warning: he can turn intangible. Attacks pass through him while he's ghostly, and his next punch hits twice as hard. Wait it out."}],after:[{who:"manhunter",text:"Your mind is clear. The echo was only a shadow. Forgive me."},{who:"manhunter",text:"Kal-El is guarding the Earth from the rift's edge, under the sun. He will need more convincing than I did."}]},{id:"sol",universe:"dc",num:8,title:"Man of Steel",realm:"sol",opponent:"superman",unlocks:["solar"],unlockText:"SOLAR CHARGE: Rider's punches hit 20% harder. ACT 2 COMPLETE.",before:[{who:null,text:"The Moon. The sun burns huge and close, and Earth hangs in the black sky. A figure in a red cape waits."},{who:"superman",text:"You came through the rift that's tearing open the sky over Earth. I can't let you go any further."},{who:"rider",text:"I'm here to close it. I've already fought my way through two universes."},{who:"superman",text:"Then you'll understand why I have to be sure. I won't hold back. Not out here."},{who:"helmet",text:"Warning: under a yellow sun he is at full power. His freeze breath slows you. Keep moving, and dash out of it."}],after:[{who:"superman",text:"You never stopped getting up. That's what a hero does."},{who:"superman",text:"The rift isn't closing from our side. Something on the far side is holding it open."},{who:"manhunter",text:"I sense them. Ancient beings, older than both our worlds. They call themselves the Eternals."},{who:null,text:"ACT 3: THE ETERNALS' UNIVERSE."}]},{id:"olympia",universe:"new",num:9,title:"Faster Than Sound",realm:"olympia",opponent:"makkari",unlocks:["mach"],unlockText:"MACH SPEED: Rider flies 10% faster.",before:[{who:null,text:"Rider crosses the rift a third time. He lands in a city of white stone and gold: Olympia, home of the Eternals."},{who:null,text:"Before his boots touch the ground, a green blur circles him three times. She signs with her hands, fast."},{who:"helmet",text:'Translation: "You fell out of the sky the Celestials told us to guard. Explain, or run."'},{who:"rider",text:"I'm here to close the rift. Somebody on this side is holding it open."},{who:"helmet",text:"She is Makkari, the fastest of the Eternals. She runs, she can't fly, and she reads vibrations, so she feels you coming."}],after:[{who:"helmet",text:`Makkari signs: "You hit like a hurricane. Slowly. But you're telling the truth."`},{who:"helmet",text:'"Thena is on the Domo. She remembers more than the rest of us. Ask her who gave the order."'}]},{id:"domo",universe:"new",num:10,title:"The Warrior's Oath",realm:"domo",opponent:"thena",unlocks:["weapon"],unlockText:"COSMIC GAUNTLET: Thena forges Rider a gauntlet. His punches reach further.",before:[{who:null,text:"The Domo, the Eternals' ship, hangs above an Earth that is still young. Thena stands on its deck, a spear of light in her hand."},{who:"thena",text:"Every few thousand years a stranger arrives saying the sky is falling. Usually they are a Deviant in disguise."},{who:"rider",text:"Do I look like a Deviant?"},{who:"thena",text:"They never do. Raise your hands."},{who:"helmet",text:"She forges weapons from cosmic energy, so her reach is long. Her thrown spear hits hard. She fights on the ground, with huge leaps."}],after:[{who:"thena",text:"You fight with heart, not orders. That is rare among us."},{who:"thena",text:"The order came from Arishem, the Prime Celestial. We are holding the rift open so the Emergence can feed on it. Ikaris obeys without question."}]},{id:"emergence",universe:"new",num:11,title:"The Emergence",realm:"emergence",opponent:"ikaris",unlocks:["twinBlast"],unlockText:"TWIN BLAST: Rider's Gravimetric Blast now fires two shots at once.",before:[{who:null,text:"The Earth is cracking open. Magma pours from the fissures, and a giant red hand pushes up from inside the planet."},{who:"ikaris",text:"A new Celestial is being born. Billions of lives were always the price. It is the plan."},{who:"rider",text:"Then the plan is wrong."},{who:"ikaris",text:"I have served Arishem for seven thousand years. I will not be lectured by a child in a helmet."},{who:"helmet",text:"He flies, and his cosmic eye beams burn hot. His Cosmic Volley fires homing bolts."}],after:[{who:"ikaris",text:"...I have spent seven thousand years being certain. Perhaps that was the mistake."},{who:"ikaris",text:"The rift is not a hole, Nova. It is alive. Something was born inside it when Galactus tore it, and Arishem has chained it."}]},{id:"riftworld",universe:"new",num:12,title:"Born of the Rift",realm:"riftworld",opponent:"riftwalker",unlocks:["riftStep"],unlockText:"RIFT STEP: Rider's dash carries him 35% further.",before:[{who:null,text:"Inside the rift itself. Broken islands float through light from three universes at once."},{who:"riftwalker",text:"Every time someone crosses, it tears me. Galactus made me. Arishem chained me. And you keep walking through."},{who:"rider",text:"Who are you?"},{who:"riftwalker",text:"Kael. Kael Voss. I was a man once, on a world Galactus ate. Now I'm the door. And the door wants to be left alone!"},{who:"helmet",text:"New lifeform. He steps through micro-rifts to strike from behind. When he vanishes, block or dash."}],after:[{who:"riftwalker",text:"The chain... it broke when you hit me. You didn't come to use the rift. You came to close it."},{who:"riftwalker",text:"Arishem is waiting at his Forge. If he falls, I can seal the rift myself. I'll fight beside you, with the Eternals."}]},{id:"forge",universe:"new",num:13,title:"Judgment",realm:"forge",opponent:"arishem",boss:!0,unlocks:["prime"],unlockText:"NOVA PRIME: Rider is now Nova Prime, with 20% more health. ACT 3 COMPLETE.",before:[{who:null,text:"Arishem's Forge. Rivers of molten gold. At the end of the hall stands the Prime Celestial, as tall as a mountain, his face a wall of light."},{who:"arishem",text:"ETERNALS. YOU HAVE ABANDONED YOUR PURPOSE. AND YOU, NOVA, HAVE BROKEN WHAT I CHAINED. I WILL JUDGE YOU ALL."},{who:"riftwalker",text:"Then judge this!"},{who:"helmet",text:"Same plan as Galactus: break the sigils on both hands, then the heart of the forge in his chest. That exposes his face."},{who:"helmet",text:"Watch for red rings under your feet. Makkari, Thena, Ikaris and Riftwalker fight beside you."}],after:[{who:"arishem",text:"YOUR WORLDS ARE... SPARED. FOR NOW. JUDGMENT IS DEFERRED, NOT FORGOTTEN."},{who:"riftwalker",text:"He's letting go. I can feel the rift closing... all of it. Marvel, DC, all of us, back where we belong."},{who:"rider",text:"And you?"},{who:"riftwalker",text:"I was born in between. I'll stay in between, as a door that only opens for friends."},{who:null,text:"Three universes. One kid with a borrowed helmet. They call him Nova Prime now. THE END... for now."}]}],Nv=new E(0,1,0);function Fl(i,e){e.fwd.copy(i).normalize();const t=new E().crossVectors(e.fwd,Nv);return t.lengthSq()>4e-4?e.right.copy(t.normalize()):e.right.addScaledVector(e.fwd,-e.right.dot(e.fwd)).normalize(),e.up.crossVectors(e.right,e.fwd).normalize(),e}const Mh={easy:{react:.3,aggr:.55},normal:{react:.65,aggr:.85},hard:{react:.95,aggr:1.15}};class xa{constructor(e,t,n){this.me=e,this.enemy=t,this.d=Mh[n]||Mh.normal,this.mode="approach",this.timer=0,this.strafe=1,this.vert=0,this.blockT=0,this.seenPunch=-1,this.chargeT=0,this.punchHold=!1,this.basis={fwd:new E,right:new E(1,0,0),up:new E}}think(e,t){const{me:n,enemy:s,d:r}=this,o=s.pos.clone().sub(n.pos),a=o.length(),{fwd:l,right:c,up:u}=Fl(o,this.basis),h=Math.random,p=n.def.ai.prefDist,f=.35+(n.def.reflex+(n.def.id==="rider"&&n.hasMove("shield")?.3:0))*.8;if(this.timer-=e,this.timer<=0){const _=n.hp/n.def.maxHp<.3,P=h();a>Math.max(30,p*2.5)?this.mode=P<.85?"approach":"strafe":_&&P<.3?this.mode="retreat":this.mode=P<.25+.4*r.aggr?"approach":P<.88?"strafe":"retreat",this.timer=.5+h()*1.4,this.strafe=h()<.5?-1:1,this.vert=Math.round(h()*2-1)}const g=n.combo>0&&n.t-n.lastHitT<cs;g&&(this.mode="approach");const x={move:new E,punch:!1,punchHeld:!1,beam:!1,dash:!1,ability:!1,block:!1,jump:!1},m=x.move;if(this.mode==="approach"){const _=g?2.4:Math.max(2.4,p*.7);m.copy(l).multiplyScalar(a>_?1:-.4).addScaledVector(c,this.strafe*.3)}else this.mode==="strafe"?m.copy(c).multiplyScalar(this.strafe).addScaledVector(u,this.vert*.4).addScaledVector(l,a>p+6?.6:a<p-4?-.4:0):m.copy(l).negate().addScaledVector(c,this.strafe*.5);if(!n.runner){const _=t.realm.surface(n.pos.x,n.pos.z,n.feetY()),P=s.runner&&this.mode!=="approach"?9:4;n.pos.y-_<P&&(m.y+=.7)}if(n.runner){const _=s.pos.y-n.pos.y,P=Math.hypot(o.x,o.z);n.grounded&&_>4&&P<16&&h()<e*4*r.aggr&&(x.jump=!0)}const d=a<n.def.melee.range+.6;this.chargeT>0?(this.chargeT-=e,x.punch=x.punchHeld=this.chargeT>0):d&&h()<e*(g?12:6)*r.aggr&&(x.punch=!0,!g&&n.hasMove("powerPunch")&&h()<.12*r.aggr&&(this.chargeT=n.def.melee.windup+.3+h()*.7,x.punchHeld=!0)),a>7&&n.energy>n.def.beam.cost+8&&h()<e*1.4*r.aggr&&(x.beam=!0);const v=n.ability,y=!n.runner||Math.abs(s.pos.y-n.pos.y)<3;n.hasMove("ability")&&y&&a<v.aiRange&&n.energy>=v.cost&&h()<e*.8*r.aggr&&(x.ability=!0);for(const _ of t.projectiles){if(_.owner===n||_.target&&_.target!==n)continue;const P=n.pos.clone().sub(_.mesh.position);P.length()<24&&P.dot(_.vel)>0&&h()<r.react*f*e*6&&(n.energy>20&&h()<.6?(x.dash=!0,m.copy(c).multiplyScalar(this.strafe).addScaledVector(u,h()-.5)):this.blockT=.4)}return(s.melee.phase==="windup"||s.melee.phase==="charge")&&s.melee.id!==this.seenPunch&&a<6&&(this.seenPunch=s.melee.id,h()<r.react*.55*f?this.blockT=.45:h()<r.react*.3*f&&(x.dash=!0,m.copy(c).multiplyScalar(this.strafe))),this.blockT-=e,this.blockT>0&&(x.block=!0,x.punch=x.punchHeld=x.beam=x.ability=!1,this.chargeT=0),x}}const va=new E,Sh=new E,js=new E(0,1,0);class Fv{constructor(e){this.camera=e,this.active=!1,this.shortT=0,this.shortScale=1}lethal(e,t,n){if(this.active)return;this.active=!0,this.attacker=e,this.victim=t,this.match=n,this.T=0,this.impactAt=-1,this.shot=0;const s=va.subVectors(t.pos,e.pos);s.y=0,s.lengthSq()<.01&&s.set(0,0,1),this.side=new E().crossVectors(s.normalize(),js).normalize();const r=Sh.addVectors(e.pos,t.pos).multiplyScalar(.5);this.side.dot(va.subVectors(this.camera.position,r))<0&&this.side.negate(),this.orbit=0,this.look=r.clone(),document.body.classList.add("cine")}impact(){this.active&&this.impactAt<0&&(this.impactAt=this.T)}short(e=.4,t=.25){this.active||(this.shortT=Math.max(this.shortT,e),this.shortScale=t)}get tail(){return this.match?3:1.8}step(e){if(!this.active)return this.shortT>0?(this.shortT-=e,this.shortScale):1;if(this.T+=e,this.impactAt<0)return this.T>1.6?(this.end(),1):.1;const t=this.T-this.impactAt;return t<.14?.012:(this.match&&t>1.5&&this.shot===0&&(this.shot=1),t<this.tail?.12:t<this.tail+.6?.12+(t-this.tail)/.6*.88:(this.end(),1))}end(){this.active=!1,document.body.classList.remove("cine")}drive(e,t){if(!this.active)return!1;const n=this.attacker.pos,s=this.victim.pos,r=this.camera;this.orbit+=e*.22;const o=Sh.copy(n).lerp(s,n.distanceTo(s)>10?.75:.5),a=Math.min(n.distanceTo(s),14);let l;if(this.shot===0){const c=this.side.clone().applyAxisAngle(js,this.orbit*(this.impactAt<0?.6:1));l=o.clone().addScaledVector(c,Math.max(6.5,a*.6+4.5)).addScaledVector(js,1.4),this.look.lerp(this.impactAt<0?o:s,1-Math.exp(-3*e))}else{const c=va.subVectors(n,s).setY(0).normalize();l=n.clone().addScaledVector(c,4.5).addScaledVector(this.side,2.2).addScaledVector(js,-.4),this.look.lerp(s,1-Math.exp(-4*e))}return t&&t.clearView(this.look.clone(),l.clone(),l),r.position.lerp(l,this.shot===1&&this.T-this.impactAt<1.6?1:1-Math.exp(-5*e)),r.up.lerp(js,.2).normalize(),r.lookAt(this.look),!0}}function Cu(i,e,t,n,s,r=e.foe){let o;if(s.mesh==="hammer")o=Eu(),o.scale.setScalar(1.6);else if(!(o=bv(s))){let c;s.length?(c=new Rt(s.radius,s.radius,s.length,6,1),c.rotateX(Math.PI/2)):c=new Ke(s.radius,14,10),o=new z(c,new _t({color:new ce(s.color).multiplyScalar(4),toneMapped:!1,transparent:s.radius>.8,opacity:s.radius>.8?.45:1}));const u=new Kn(new Cn({map:Zn(),color:new ce(s.color).multiplyScalar(2),transparent:!0,opacity:.8,blending:vt,depthWrite:!1,toneMapped:!1}));u.scale.setScalar(Math.max(1.2,s.radius*5)),o.add(u)}o.position.copy(t),o.lookAt(t.clone().add(n)),i.scene.add(o);const l={id:s._id??(i.projSeq=(i.projSeq||0)+1),mesh:o,vel:n,owner:e,target:r,spec:s,speed:n.length(),life:s.life||2.5,age:0,hitOnce:!1,returning:!1,cine:!1};return i.projectiles.push(l),l}function hs(i,e){const t=i.projectiles[e];t.spec.boomerang&&t.owner.catchHammer(),i.scene.remove(t.mesh),t.mesh.traverse(n=>{var s,r;(s=n.geometry)==null||s.dispose(),(r=n.material)==null||r.dispose()}),i.projectiles.splice(e,1)}function Pu(i){for(;i.projectiles.length;)hs(i,0)}const os=new E;function Ov(i,e){var t;for(let n=i.projectiles.length-1;n>=0;n--){const s=i.projectiles[n],r=s.target||(s.owner===i.player?i.cpu:i.player),o=s.mesh.position;if(s.age+=e,s.spec.boomerang&&(s.mesh.rotateX(e*18),!s.returning&&(s.age>.9||s.hitOnce)&&(s.returning=!0),s.returning)){if(os.subVectors(s.owner.pos,o),os.length()<2.2){hs(i,n);continue}s.vel.lerp(os.normalize().multiplyScalar(s.speed*1.2),Math.min(1,6*e))}s.spec.homing&&!r.dead&&(os.subVectors(r.pos,o).normalize().multiplyScalar(s.speed),s.vel.lerp(os,Math.min(1,s.spec.homing*e)).setLength(s.speed)),o.addScaledVector(s.vel,e),s.life-=e,Au(s.mesh,s.age,e);const a=o.distanceTo(r.pos),l=r.radius+s.spec.radius+.4;if(!s.cine&&!r.dead&&!r.blocking&&r.def.reflex<=.7&&a<14&&s.vel.dot(os.subVectors(r.pos,o))>0&&r.hp<=s.spec.dmg&&!s.hitOnce&&(s.cine=!0,(t=i.onLethalIncoming)==null||t.call(i,s.owner,r)),!r.dead&&!s.hitOnce&&a<l){const c=r.takeHit({dmg:s.spec.dmg,dir:s.vel.clone().normalize(),knock:s.spec.knock,stun:s.spec.stun??.15,chill:s.spec.chill,projectile:!0,heavy:s.spec.dmg>=12,at:o.clone()},s.owner,i);if(i.fx.flare(o,s.spec.color,3,.2),s.spec.boomerang){s.hitOnce=!0,c||i.fx.shock(o,s.vel,s.spec.color,4,.3);continue}hs(i,n);continue}if(!s.spec.boomerang&&i.realm.hitsSolid(o,s.spec.radius)){i.fx.burst(o,s.spec.color,16,12),hs(i,n);continue}s.life<=0&&hs(i,n)}}class kv{constructor(){this.ws=null,this.handlers={},this.urls=[],this.rooms=[]}get open(){return this.ws&&this.ws.readyState===1}connect(){if(this.ws&&this.ws.readyState<=1)return;const e=`${location.protocol==="https:"?"wss":"ws"}://${location.host}/nova-net`;this.ws=new WebSocket(e),this.ws.onopen=()=>this.emit("open",{}),this.ws.onclose=()=>{this.emit("close",{})},this.ws.onerror=()=>this.emit("error",{msg:"Could not reach the game server. Start the game with Play Nova on the host computer."}),this.ws.onmessage=t=>{let n;try{n=JSON.parse(t.data)}catch{return}n.type==="hello"&&(this.urls=n.urls),n.type==="rooms"&&(this.rooms=n.rooms),this.emit(n.type,n)}}on(e,t){var n;((n=this.handlers)[e]||(n[e]=[])).push(t)}emit(e,t){for(const n of this.handlers[e]||[])n(t)}send(e){this.open&&this.ws.send(JSON.stringify(e))}host(e){this.send({type:"host",name:e})}join(e,t){this.send({type:"join",code:e,name:t})}leave(){this.send({type:"leave"})}relay(e){this.send({type:"relay",data:e})}}function Ol(){try{let i=localStorage.getItem("nova-player-name");return i||(i=`${/Mobi|Android|iPhone|iPad/.test(navigator.userAgent)?"Phone":"Computer"}-${Math.random().toString(36).slice(2,5).toUpperCase()}`,localStorage.setItem("nova-player-name",i)),i}catch{return"Player"}}class Bv{constructor(e){this.V=e,this.last=null,this.edge={dash:!1,ability:!1,jump:!1}}receive(e){this.last=e,this.at=performance.now(),e.da&&(this.edge.dash=!0),e.ab&&(this.edge.ability=!0),e.ju&&(this.edge.jump=!0)}think(){const e=this.last;if(!e||performance.now()-this.at>600)return{move:new this.V};const t={move:new this.V().fromArray(e.mv),punch:!!e.pu,punchHeld:!!e.pu,beam:!!e.be,block:!!e.bl,...this.edge};return this.edge={dash:!1,ability:!1,jump:!1},t}}const pl=i=>i&&i.isVector3?{v:[+i.x.toFixed(2),+i.y.toFixed(2),+i.z.toFixed(2)]}:i,_a=(i,e)=>i&&i.v?new e().fromArray(i.v):i,Lu=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window||location.hash.includes("touch"),ya=.15;class zv{constructor(e){this.root=e,this.joy={x:0,y:0,id:null,cx:0,cy:0,R:60},this.held=new Set,this.pressed=new Set;const t=e.querySelector("#joyZone");this.base=e.querySelector("#joyBase"),this.knob=e.querySelector("#joyKnob"),t.addEventListener("pointerdown",s=>{this.joy.id===null&&(s.preventDefault(),t.setPointerCapture(s.pointerId),this.joy.id=s.pointerId,this.joy.R=this.base.offsetWidth/2,this.joy.cx=s.clientX,this.joy.cy=s.clientY,this.base.style.left=`${s.clientX}px`,this.base.style.top=`${s.clientY}px`,this.base.classList.add("active"),this.moveJoy(s))}),t.addEventListener("pointermove",s=>{s.pointerId===this.joy.id&&this.moveJoy(s)});const n=s=>{s.pointerId===this.joy.id&&(this.joy.id=null,this.joy.x=this.joy.y=0,this.knob.style.transform="",this.base.classList.remove("active"),this.base.style.left=this.base.style.top="")};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),e.querySelectorAll("[data-btn]").forEach(s=>{const r=s.dataset.btn;s.addEventListener("pointerdown",a=>{var l;a.preventDefault(),s.setPointerCapture(a.pointerId),this.held.add(r),this.pressed.add(r),s.classList.add("down"),(l=navigator.vibrate)==null||l.call(navigator,8)});const o=()=>{this.held.delete(r),s.classList.remove("down")};s.addEventListener("pointerup",o),s.addEventListener("pointercancel",o),s.addEventListener("lostpointercapture",o)}),e.addEventListener("contextmenu",s=>s.preventDefault()),document.addEventListener("gesturestart",s=>s.preventDefault())}moveJoy(e){let t=e.clientX-this.joy.cx,n=e.clientY-this.joy.cy;const s=this.joy.R,r=Math.hypot(t,n);r>s&&(t*=s/r,n*=s/r),this.joy.x=t/s,this.joy.y=n/s,this.knob.style.transform=`translate(${t}px, ${n}px)`}get stick(){const e=t=>Math.abs(t)<ya?0:(t-Math.sign(t)*ya)/(1-ya);return{forward:-e(this.joy.y),strafe:e(this.joy.x)}}release(){this.held.clear(),this.pressed.clear(),this.joy.id=null,this.joy.x=this.joy.y=0,this.knob.style.transform="",this.base.classList.remove("active"),this.root.querySelectorAll(".down").forEach(e=>e.classList.remove("down"))}endFrame(){this.pressed.clear()}}const J=i=>document.getElementById(i),pr=new lx({canvas:J("c"),antialias:!0,powerPreference:"high-performance"});pr.setPixelRatio(Math.min(devicePixelRatio,Lu?1.5:2));pr.setSize(innerWidth,innerHeight);pr.toneMapping=_l;const An=new cx,At=new Qt(65,innerWidth/innerHeight,.1,6e3);An.add(At);const ki=new Kx(pr);ki.addPass(new Zx(An,At));ki.addPass(new Ts(new ie(innerWidth,innerHeight),.85,.5,.82));ki.addPass(new tv);const Iu=()=>{At.aspect=innerWidth/innerHeight,At.fov=At.aspect<1?85:65,At.updateProjectionMatrix()};Iu();addEventListener("resize",()=>{Iu(),pr.setSize(innerWidth,innerHeight),ki.setSize(innerWidth,innerHeight)});const K={role:null,conn:null,rec:null,ev:[],inbox:[],inFight:!1,peer:null,peerHero:null,peerMoves:null,ctl:null};let Ci=null;const wh={whiff:[400,200,"sine",.08,.05],hit:[160,40,"sawtooth",.18,.22],heavy:[110,30,"sawtooth",.3,.3],block:[700,500,"triangle",.08,.12],beam:[900,250,"sawtooth",.2,.07],zap:[1600,500,"square",.1,.05],orb:[500,900,"sine",.18,.1],dash:[250,900,"sine",.15,.08],boom:[90,25,"sawtooth",.6,.35],launch:[180,30,"square",.5,.3],ko:[220,40,"sawtooth",1.4,.3],tick:[660,660,"square",.08,.06],go:[440,880,"square",.3,.08],charge:[120,900,"sawtooth",.9,.06],whoosh:[600,120,"sine",.25,.12],dodge:[1400,2200,"sine",.12,.08],unlock:[520,1560,"triangle",.6,.12]};function Gt(i){var c;if((c=K.rec)==null||c.call(K,["sfx",i]),!Ci||!wh[i])return;const[e,t,n,s,r]=wh[i],o=Ci.currentTime,a=Ci.createOscillator(),l=Ci.createGain();a.type=n,a.frequency.setValueAtTime(e,o),a.frequency.exponentialRampToValueAtTime(t,o+s),l.gain.setValueAtTime(r,o),l.gain.exponentialRampToValueAtTime(.001,o+s),a.connect(l).connect(Ci.destination),a.start(o),a.stop(o+s)}const Bi=()=>{if(!Ci)try{Ci=new(window.AudioContext||window.webkitAudioContext)}catch{}},Du="nova-multiverse-save";function Hv(){try{return JSON.parse(localStorage.getItem(Du))||{beaten:[]}}catch{return{beaten:[]}}}let mt=Hv();const xs=()=>{try{localStorage.setItem(Du,JSON.stringify(mt))}catch{}},Fi=i=>mt.beaten.includes(i);function kl(){const i=["punch","beam","dash","block","ability"];for(const e of yn)Fi(e.id)&&i.push(...e.unlocks);return i}const Bl=()=>Object.values(Ve).filter(i=>i.secret).map(i=>i.id),To=i=>(mt.fights||0)>=Ve[i].unlockFights,Us=()=>["rider",...yn.filter(i=>Fi(i.id)&&Ve[i.opponent]).map(i=>i.opponent),...Bl().filter(To)],Uu=()=>Object.values(Ve).filter(i=>!i.secret||To(i.id)).map(i=>i.id);function Vv(i){const e=Ve[i];if(e.secret)return`Secret hero: finish ${e.unlockFights} matches, any mode (${Math.min(mt.fights||0,e.unlockFights)}/${e.unlockFights})`;const t=yn.find(n=>n.opponent===i);return t?`Beat ${e.name} in Stage ${t.num} of the campaign`:"Coming later"}const Ma=i=>i==="rider"?kl():void 0,Ao=new Set,ui=new Set,mi={l:!1,r:!1};addEventListener("keydown",i=>{i.repeat||ui.add(i.code),Ao.add(i.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault()});addEventListener("keyup",i=>Ao.delete(i.code));addEventListener("blur",()=>{Ao.clear(),mi.l=mi.r=!1});J("c").addEventListener("pointerdown",i=>{i.pointerType!=="touch"&&(i.button===0&&(mi.l=!0),i.button===2&&(mi.r=!0))});addEventListener("mouseup",i=>{i.button===0&&(mi.l=!1),i.button===2&&(mi.r=!1)});addEventListener("contextmenu",i=>i.preventDefault());const Vn=(...i)=>i.some(e=>Ao.has(e))?1:0,St=Lu?new zv(J("touch")):null;document.body.classList.toggle("touch",!!St);const zi=i=>{St&&(J("touch").classList.toggle("hidden",!i),i||St.release())},I={scene:An,state:"menu",paused:!1,fx:new nv(An),projectiles:[],realm:null,player:null,cpu:null,ai:null,wins:[0,0],round:1,timer:0,shake:0,hitStop:0,flashA:0,cine:new Fv(At),cfg:null,diff:"normal",sfx:Gt,spawnProjectile(i,e,t,n,s){var o;const r=Cu(this,i,e,t,n,s);(o=K.rec)==null||o.call(K,["proj",r.id,i===this.player?0:1,pl(e),pl(t),n])},screenFlash(i){this.flashA=Math.max(this.flashA,i)},onHit(i,e,t,n,s){const r=s.at||i.pos,o=e.def.accent;if(s.ray){this.rayTicks=(this.rayTicks||0)+1,this.fx.burst(r,n?8965375:o,n?3:5,9),this.rayTicks%3===0&&Gt(n?"block":"hit"),this.shake=Math.max(this.shake,n?.05:.15),i.dead&&(!this.cine.active&&this.state==="fight"&&this.onLethalIncoming(e,i),this.cine.impact());return}if(n){Gt("block"),this.fx.shock(r,s.dir,8965375,2.2,.2),s.melee&&(this.hitStop=.04);return}const a=!!s.launch,l=s.heavy||t>=12;Gt(a?"launch":l?"heavy":"hit"),this.fx.burst(r,o,a?50:l?34:22,a?40:l?28:18),this.fx.shock(r,s.dir,o,a?7:l?4.5:3,a?.45:.3),this.fx.flare(r,16777215,a?4:l?3:2.2,a?.22:.14),a&&this.fx.ring(r,o,6,.4),this.shake=Math.max(this.shake,a?1.6:l?.9:.4),this.screenFlash(a?.16:l?.07:0),(s.melee||l)&&(this.hitStop=a?.16:l?.09:.05),i.dead&&(!this.cine.active&&this.state==="fight"&&this.onLethalIncoming(e,i),this.cine.impact())},onBossPhase(i){vs(i,1800),Gt("unlock")},onLaunch(i,e){this.state!=="fight"||e.dead||e.isBoss||(vs("LAUNCH!",600),this.cine.short(.35,.3))},onLethalIncoming(i,e){if(this.state!=="fight"||this.cine.active)return;const t=i===this.player?0:1;this.cine.lethal(i,e,this.wins[t]+1>=2)},onBoost(i){Ln(`${i.def.name}: ${i.ability.name.toUpperCase()}!`)},toast(i){Ln(i)},onDodge(i,e="DODGE"){Gt("dodge"),(i===this.player||i===this.cpu)&&Ln(`${i.def.name}: ${e}`)}},Nu={fwd:new E,right:new E(1,0,0),up:new E},Gv=["menu","map","versus","over","pause","lan"];function ei(i){for(const e of Gv)J(e).classList.toggle("hidden",e!==i)}let bh=0,Eh=0;function vs(i,e){var t;(t=K.rec)==null||t.call(K,["text",i,e]),J("center").textContent=i,clearTimeout(bh),e&&(bh=setTimeout(()=>{J("center").textContent===i&&(J("center").textContent="")},e))}function Ln(i){var e;(e=K.rec)==null||e.call(K,["toast",i]),J("toast").textContent=i,J("toast").classList.add("on"),clearTimeout(Eh),Eh=setTimeout(()=>J("toast").classList.remove("on"),700)}function Ns(i){var e,t;((e=I.realm)==null?void 0:e.id)!==i&&((t=I.realm)==null||t.dispose(),I.realm=vv(An,i))}let ln=null;const Wv=i=>i==="helmet"?{name:"NOVA HELMET",css:"#7fe0ff"}:gs[i]?{name:gs[i].name,css:gs[i].css}:i?{name:Ve[i].name,css:Ve[i].css}:{name:"",css:"#8a93b8"};function Fu(i,e){if(Di||!(i!=null&&i.length)){e();return}I.state="story",ei(null),J("hud").classList.add("hidden"),zi(!1),ln={panels:i,i:-1,done:e},J("story").classList.remove("hidden"),zl()}function zl(){if(!ln)return;if(ln.i++,ln.i>=ln.panels.length){const t=ln.done;Ro(),t();return}const i=ln.panels[ln.i],e=Wv(i.who);J("story").style.setProperty("--c",e.css),J("storyName").textContent=e.name,J("storyPortrait").style.display=i.who?"":"none",J("storyText").textContent=i.text}function Ro(){ln=null,J("story").classList.add("hidden")}J("story").addEventListener("click",i=>{i.target.id!=="storySkip"&&zl()});J("storySkip").onclick=()=>{if(!ln)return;const i=ln.done;Ro(),i()};function Fs(i){var o,a,l,c,u,h,p;Bi(),Oi(),(a=(o=document.activeElement)==null?void 0:o.blur)==null||a.call(o),I.cfg=i,Ns(i.realm);const e=Ve[i.hero];if(I.player=new ao(An,e,{moves:Ma(i.hero),home:I.realm.home===e.id}),i.boss){I.cpu=new Cv(An,I.diff,typeof i.boss=="string"?i.boss:"galactus"),I.ai=null;const f=((l=i.stage)==null?void 0:l.universe)||((c=yn.find(m=>m.opponent===i.boss))==null?void 0:c.universe)||"marvel",x=yn.filter(m=>!m.boss&&m.universe===f).map(m=>m.opponent).filter(m=>(Di||Fi(yn.find(d=>d.opponent===m).id))&&m!==i.hero);i.hero!=="rider"&&x.unshift("rider"),I.allies=x.map(m=>new ao(An,Ve[m],{armor:.5,moves:Ma(m)})),I.allyAI=I.allies.map(m=>new xa(m,I.cpu,"normal"))}else{const f=Ve[i.opponent];I.cpu=new ao(An,f,{moves:i.net==="host"?i.oppMoves:Ma(i.opponent),home:I.realm.home===f.id}),I.ai=i.net==="host"?K.ctl=new Bv(E):i.net==="guest"?null:new xa(I.cpu,I.player,I.diff)}K.inFight=!!i.net,K.inbox=[],K.ev=[],K.snap=null,K.rec=i.net==="host"?f=>K.ev.push(f):null;const t=I.cpu.def;I.demoAI=Di?new xa(I.player,I.cpu,"hard"):null,I.wins=[0,0],I.round=1,J("p1name").textContent=e.name+(Di?"":" (YOU)"),J("p2name").textContent=t.name+(i.net?` (${K.peer||"P2"})`:""),J("p1home").textContent=I.player.home?"HOME REALM +20%":"",J("p2home").textContent=I.cpu.home?"HOME REALM +20%":"";const n=I.player;J("beamName").textContent=e.beam.name,J("abilityName").textContent=n.ability.name,J("punchName").textContent=n.hasMove("powerPunch")?"Punch · hold":"Punch",J("upName").textContent=n.runner?"Jump":"Up",J("tbBeamName").textContent=e.beam.short,J("tbAbilityName").textContent=n.ability.short,J("tbUp").textContent=n.runner?"JUMP":"▲",J("tbDown").classList.toggle("hidden",n.runner),J("skAbility").classList.toggle("locked",!n.hasMove("ability")),J("tbAbility").classList.toggle("locked",!n.hasMove("ability")),ei(null),J("hud").classList.remove("hidden"),zi(!0),St&&((h=(u=document.documentElement).requestFullscreen)==null||h.call(u).then(()=>{var f,g;return(g=(f=screen.orientation)==null?void 0:f.lock)==null?void 0:g.call(f,"landscape")}).catch(()=>{}));const s=I.realm;J("bannerSector").textContent=i.stage?`STAGE ${i.stage.num} · ${i.stage.title.toUpperCase()}`:i.net?"LAN VERSUS":"VERSUS",(p=I.allies)!=null&&p.length&&setTimeout(()=>Ln(`${I.allies.map(f=>f.def.name).join(", ")} FIGHT BESIDE YOU`),3500),J("bannerName").textContent=s.name,J("bannerType").textContent=s.sub;const r=J("banner");r.classList.remove("show"),r.offsetWidth,r.classList.add("show"),J("realmLabel").textContent=s.name,Hl()}function Zr(i,e){const t=I.realm.surface(0,e,50)+i.legH+(i.runner?0:3);i.reset(new E(0,t,e))}function Hl(){Pu(I),I.fx.clear(),I.cpu.isBoss?(Zr(I.player,-20),I.allies.forEach((i,e)=>{Zr(i,-26),i.pos.x=(e%2?1:-1)*(6+4*(e>>1))})):(Zr(I.player,-16),Zr(I.cpu,16)),qv&&(I.player.hp=14,I.cpu.hp=14),I.state="intro",I.timer=3,J("roundLabel").textContent=I.cpu.isBoss?"FINAL BATTLE":`ROUND ${I.round}`,gl=4}function Oi(){var i,e,t;Pu(I),I.fx.clear(),(i=I.player)==null||i.dispose(),(e=I.cpu)==null||e.dispose(),(t=I.allies)==null||t.forEach(n=>n.dispose()),I.allies=[],I.allyAI=[],I.timers=[],I.player=I.cpu=null,I.cine.active&&I.cine.end(),J("flash").style.opacity=0,I.flashA=0}function Ou(i){const e=I.cfg,t=I.player,n=I.cpu;if(I.state="over",zi(!1),J("hud").classList.add("hidden"),J("overTitle").textContent=i?"VICTORY":"DEFEAT",J("overSub").textContent=n.isBoss?n.def.id==="arishem"?i?"Arishem's judgment is broken. The rift can finally close.":"Arishem has judged you... this time.":i?"Galactus has fallen. The World-Eater is beaten.":"The hunger of Galactus could not be stopped... this time.":`${t.def.name} ${I.wins[0]} : ${I.wins[1]} ${n.def.name}`,J("overUnlock").textContent="",Di){setTimeout(()=>{I.wins=[0,0],I.round=1,Hl()},1500);return}if(e.net){K.rec=null,e.net==="host"&&K.conn.relay({k:"end",won:!i}),mt.fights=(mt.fights||0)+1,xs(),J("overUnlock").textContent=e.net==="guest"?"Waiting for the host to start a rematch...":"",e.net==="host"?Qr("REMATCH",$u,"Pick heroes",()=>{K.conn.relay({k:"lobby"}),As()}):Qr("LEAVE",Co,"Pick hero",As),ei("over");return}const s=Us();mt.fights=(mt.fights||0)+1,xs();const r=Bl().filter(a=>To(a)&&!s.includes(a)),o=r.map(a=>`★ SECRET HERO UNLOCKED: ${Ve[a].name}! Play as them in Versus.`).join("<br>");if(r.length&&Gt("unlock"),e.stage){const a=e.stage,l=i&&!Fi(a.id);l&&(mt.beaten.push(a.id),xs(),Gt("unlock")),i&&(J("overUnlock").innerHTML=`${l&&Ve[a.opponent]?`${Ve[a.opponent].name} joins you, and is now playable in Versus.<br>`:""}${a.unlockText}`),o&&(J("overUnlock").innerHTML+=(i?"<br>":"")+o),Qr(i?"CONTINUE":"RETRY",()=>i?Fu(a.after,vo):ml(a),i?"Replay":"Map",()=>i?ml(a):vo())}else J("overUnlock").innerHTML=o,Qr("REMATCH",()=>Fs(e),"Versus",ku);ei("over")}function Qr(i,e,t,n){J("overMain").textContent=i,J("overMain").onclick=e,J("overAlt").textContent=t,J("overAlt").onclick=n}function Xv(i){let e=mt.campaignHero&&Us().includes(mt.campaignHero)?mt.campaignHero:"rider";return i&&e===i.opponent&&(e="rider"),e}function ml(i){const e=Xv(i);mt.campaignHero&&mt.campaignHero!==e&&mt.campaignHero===i.opponent&&Ln("You can't fight yourself: playing as NOVA this time");const t={hero:e,opponent:i.opponent,realm:i.realm,stage:i,boss:i.boss?i.opponent:!1};Ns(i.realm);const n=i.num===1&&!Fi(i.id)&&!mt.prologue?[...Uv,...i.before]:i.before;n!==i.before&&(mt.prologue=!0,xs()),Fu(n,()=>Fs(t))}function Vl(){const i=Bl()[0];J("secretHint").textContent=To(i)?`★ Secret hero unlocked: ${Ve[i].name}`:`Secret hero: ${Math.min(mt.fights||0,Ve[i].unlockFights)} / ${Ve[i].unlockFights} matches played`}function mr(){Oi(),Ro(),K.role&&Co(!0),Ns("midgard"),I.state="menu",I.paused=!1,J("hud").classList.add("hidden"),zi(!1),J("center").textContent="",J("banner").classList.remove("show"),ei("menu"),Vl()}function vo(){Oi(),Ro(),I.state="menu",J("hud").classList.add("hidden"),zi(!1);const i=Us();(!mt.campaignHero||!i.includes(mt.campaignHero))&&(mt.campaignHero="rider"),_o(J("mapHeroSeg"),i.map(t=>[t,Ve[t].name]),mt,"campaignHero",()=>{xs(),Th()}),Th();const e=J("universes");e.innerHTML="";for(const t of Dv){const n=document.createElement("div");if(n.className="uni"+(t.ready?"":" soon"),n.innerHTML=`<h2>ACT ${t.act} · ${t.name}</h2>`,!t.ready){n.innerHTML+=`<div class="teaser">Coming later: ${t.teaser}</div>`,e.appendChild(n);continue}const s=document.createElement("div");s.className="stages",yn.filter(o=>o.universe===t.id).forEach(o=>{const a=yn.indexOf(o),l=a===0||Fi(yn[a-1].id),c=Fi(o.id),u=Ve[o.opponent]||gs[o.opponent],h=document.createElement("div");h.className="stage"+(c?" done":l?" next":" locked"),h.style.setProperty("--c",u.css),h.innerHTML=`<div class="n">STAGE ${o.num} · ${ur[o.realm].name.toUpperCase()}</div><div class="t">${o.title}</div>
        <div class="o">vs ${u.name}${u.original?' <b style="color:#c07aff">NEW HERO</b>':""} <span style="color:var(--muted)">(${o.boss?"giant boss · with your allies":u.moveMode==="run"?u.maxSpeed>80?"speedster, runs":"ground warrior, leaps":"flies"})</span></div>
        <div class="st">${c?"✓ BEATEN · replay":l?"▶ PLAY":"🔒 LOCKED"}</div>`,l&&(h.onclick=()=>ml(o)),s.appendChild(h)}),n.appendChild(s),e.appendChild(n)}ei("map")}function Th(){const i=Us().length;J("mapHeroHint").textContent=i>1?"Rider's power-ups only apply when you play as Nova. In boss fights, Nova joins as an ally.":"Beat heroes to unlock them, then play the story as any of them."}const Vt={hero:"rider",opponent:"random",realm:"midgard"};function ku(){var t;Oi(),I.state="menu",J("hud").classList.add("hidden"),zi(!1);const i=Us();i.includes(Vt.hero)||(Vt.hero="rider");const e=J("heroCards");e.innerHTML="";for(const n of Object.keys(Ve)){if(!i.includes(n)){const o=Ve[n],a=document.createElement("div");a.className="card locked",a.style.setProperty("--c","#5a6080"),a.innerHTML=`<div class="nm">${o.secret?"???":o.name}</div><div class="tt">🔒 Locked</div><p>${Vv(n)}</p>`,e.appendChild(a);continue}const s=Ve[n],r=document.createElement("div");r.className="card"+(n===Vt.hero?" on":""),r.style.setProperty("--c",s.css),r.innerHTML=`<div class="nm">${s.name}</div><div class="tt">${s.title}</div><p>${s.desc}</p>
      <div class="st">${Object.entries(s.stats).map(([o,a])=>`<span>${o}</span><i style="width:${a*100}%"></i>`).join("")}</div>
      <p class="mv">${s.moveMode==="run"?"Runs · Space jumps":"Flies"} · Home: ${((t=ur[s.home])==null?void 0:t.name)||s.homeName}<br>K: ${s.beam.name} · Q: ${s.ability.name}</p>`,r.onclick=()=>{Vt.hero=n,[...e.children].forEach(o=>o.classList.remove("on")),r.classList.add("on")},e.appendChild(r)}_o(J("oppSeg"),[["random","Random"],...Uu().map(n=>[n,Ve[n].name])],Vt,"opponent"),_o(J("realmSeg"),Object.values(ur).filter(n=>!n.bossOnly).map(n=>[n.id,n.name]),Vt,"realm",()=>Ns(Vt.realm)),ei("versus")}function _o(i,e,t,n,s){i.innerHTML="",e.some(([r])=>r===t[n])||(t[n]=e[0][0]);for(const[r,o]of e){const a=document.createElement("button");a.textContent=o,a.dataset.v=r,r===t[n]&&a.classList.add("on"),a.onclick=()=>{[...i.children].forEach(l=>l.classList.toggle("on",l===a)),t[n]=r,s==null||s()},i.appendChild(a)}}J("vsStart").onclick=()=>{const i=Uu().filter(t=>t!==Vt.hero),e=Vt.opponent==="random"||Vt.opponent===Vt.hero?i[Math.random()*i.length|0]:Vt.opponent;Fs({hero:Vt.hero,opponent:e,realm:Vt.realm})};J("vsBack").onclick=mr;J("mapBack").onclick=mr;J("campaignBtn").onclick=()=>{Bi(),vo()};J("versusBtn").onclick=()=>{Bi(),ku()};J("overMenu").onclick=mr;J("resetBtn").onclick=()=>{confirm("Reset all campaign progress?")&&(mt={beaten:[]},xs(),Vl())};J("diffSeg").addEventListener("click",i=>{const e=i.target.closest("button");e&&([...J("diffSeg").children].forEach(t=>t.classList.toggle("on",t===e)),I.diff=e.dataset.v)});const Gl=i=>{I.paused=i,J("pause").classList.toggle("hidden",!i),i&&(St==null||St.release())};J("resumeBtn").onclick=()=>Gl(!1);J("quitBtn").onclick=()=>{var i;Gl(!1),(i=I.cfg)!=null&&i.stage?vo():mr()};addEventListener("keydown",i=>{if(ln&&(i.code==="Space"||i.code==="Enter")){zl();return}if(!(i.code!=="Escape"||!["fight","intro","ko"].includes(I.state))){if(K.inFight){confirm("Leave this LAN match?")&&Co();return}Gl(!I.paused)}});function Bu(){const i=I.player,e=I.cpu.pos.clone().sub(i.pos);i.runner&&(e.y=0),e.lengthSq()<.25&&(At.getWorldDirection(e),e.y=0,e.lengthSq()<1e-4&&e.set(0,0,1));const{fwd:t,right:n}=Fl(e,Nu);let s=Vn("KeyW","ArrowUp")-Vn("KeyS","ArrowDown"),r=Vn("KeyD","ArrowRight")-Vn("KeyA","ArrowLeft"),o=Vn("Space")-Vn("KeyC","ControlLeft");const a=St==null?void 0:St.held,l=St==null?void 0:St.pressed;if(St){const h=St.stick;s+=h.forward,r+=h.strafe,o+=(a.has("up")?1:0)-(a.has("down")?1:0)}const c=new E().addScaledVector(t,s).addScaledVector(n,r);i.runner||(c.y+=o);const u=!!(Vn("KeyJ")||mi.l||a!=null&&a.has("punch"));return{move:c,punch:u,punchHeld:u,jump:ui.has("Space")||!!(l!=null&&l.has("up")),beam:!!(Vn("KeyK")||mi.r||a!=null&&a.has("beam")),dash:ui.has("ShiftLeft")||ui.has("ShiftRight")||!!(l!=null&&l.has("dash")),ability:ui.has("KeyQ")||!!(l!=null&&l.has("ability")),block:!!Vn("KeyF")||!!(a!=null&&a.has("block"))}}let gl=4,Sa=0;const Ah=new E,Gn=new E;function zu(i,e){var u,h,p,f;if((u=I.realm)==null||u.update(i),I.state==="lineup")return;if(I.state==="menu"||I.state==="story"){Sa+=e*.06;const g=I.state==="story"?45:80;At.position.set(Math.cos(Sa)*g,(((h=I.realm)==null?void 0:h.spawn)||0)+(I.state==="story"?14:30),Math.sin(Sa)*g),At.up.set(0,1,0),At.lookAt(0,(((p=I.realm)==null?void 0:p.spawn)||0)+8,0),I.fx.update(i);return}if(!I.player)return;const t=I.player,n=I.cpu,s=I.state==="fight",r=s?I.demoAI?I.demoAI.think(i,I):Bu():null,o=s&&I.ai?I.ai.think(i,I):null;t.update(i,r,n,I),n.update(i,o,t,I),Pv(I,i),(f=I.allies)==null||f.forEach((g,x)=>g.update(i,s?I.allyAI[x].think(i,I):null,n,I));for(const g of[t,...n.isBoss?I.allies:[n]])I.realm.collide(g)>45&&g.launched>0&&(I.fx.burst(g.pos,13682872,40,22),I.fx.shock(g.pos,g.vel.clone().normalize(),16777215,5,.35),Gt("boom"),I.shake=Math.max(I.shake,1.2),!g.dead&&s&&g.takeHit({dmg:4,dir:new E,knock:0,stun:.3},g===t?n:t,I)),I.realm.fallY!==void 0&&g.pos.y<I.realm.fallY&&(g.pos.set((Math.random()-.5)*10,I.realm.spawn+g.legH+15,(Math.random()-.5)*10),g.vel.set(0,0,0),!g.dead&&s&&(g.hp=Math.max(1,g.hp-8),Ln(`${g.def.name} FELL`)));const a=n.pos.clone().sub(t.pos),l=a.length(),c=t.radius+n.radius;if(!n.isBoss&&l<c&&l>.001&&(a.divideScalar(l).multiplyScalar((c-l)/2),t.pos.sub(a),n.pos.add(a)),Ov(I,i),I.fx.update(i),I.state==="intro"){I.timer-=e;const g=Math.ceil(I.timer);g!==gl&&g>0&&(gl=g,vs(String(g)),Gt("tick")),I.timer<=0&&(I.state="fight",vs("FIGHT!",700),Gt("go"))}else s&&(t.dead||n.dead)?(I.state="ko",I.timer=1.6,Gt("ko"),I.wins[t.dead?1:0]+=n.isBoss?2:1):I.state==="ko"&&(I.cine.active||(J("center").textContent||vs("K.O."),I.timer-=e),I.timer<=0&&(J("center").textContent="",I.wins[0]>=2||I.wins[1]>=2?Ou(I.wins[0]>=2):(I.round++,Hl())));Hu(e),Vu()}function Hu(i){const e=I.player,t=I.cpu;if(!I.cine.drive(i,I.realm)){const n=t.pos.clone().sub(e.pos),{fwd:s,right:r,up:o}=Fl(n,Nu);Gn.copy(e.pos).addScaledVector(s,-9).addScaledVector(o,2.6).addScaledVector(r,1.6);const a=I.realm.surface(Gn.x,Gn.z,Gn.y);Gn.y<a+1.5&&(Gn.y=a+1.5),I.realm.clearView(e.pos.clone().addScaledVector(o,1.5),Gn.clone(),Gn),At.position.lerp(Gn,1-Math.exp(-8*i)),Ah.copy(e.pos).addScaledVector(s,8),At.up.lerp(o,1-Math.exp(-6*i)).normalize(),At.lookAt(Ah)}I.shake>0&&(At.position.add(new E(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(I.shake*.6)),I.shake=Math.max(0,I.shake-i*3))}function eo(i,e){i.style.width=(Math.max(0,e)*100).toFixed(1)+"%",i.parentElement.classList.toggle("low",e<.3&&i.parentElement.classList.contains("hp"))}function Vu(){const i=I.player,e=I.cpu;eo(J("p1hp"),i.hp/(i.maxHp||i.def.maxHp)),eo(J("p2hp"),e.hp/(e.maxHp||e.def.maxHp)),eo(J("p1en"),i.energy/100),eo(J("p2en"),e.energy/100),J("p1wins").textContent="★".repeat(I.wins[0]),J("p2wins").textContent="★".repeat(I.wins[1]);for(const[o,a]of[[i,"p1home"],[e,"p2home"]]){if(o.isBoss){J(a).textContent=o.statusText;continue}const l=[];o.home&&l.push("HOME REALM +20%"),o.def.confidence&&l.push(`CONFIDENCE ${Math.round(o.conf*100)}%`),J(a).textContent=l.join(" · ")}const t=i.comboLive??(i.combo>0&&i.t-i.lastHitT<cs),n=i.melee.phase==="charge"?`NOVA FORCE ${Math.round(i.melee.charge*100)}%`:"";J("combo").textContent=n||(t?`${i.combo} HIT${i.combo>1?"S":""}${i.combo===2?" · next hit LAUNCHES":""}`:"");const s=i.def,r=(o,a,l,c=0)=>{const u=J(o);u.style.setProperty("--cd",Math.min(1,a/l).toFixed(3)),u.classList.contains("locked")||(u.style.opacity=i.energy>=c?1:.5)};r("skBeam",i.cd.beam,s.beam.cd,s.beam.cost),r("skDash",i.cd.dash,s.dashCd,10),r("skAbility",i.cd.ability,i.ability.cd,i.ability.cost),St&&(r("tbBeam",i.cd.beam,s.beam.cd,s.beam.cost),r("tbDash",i.cd.dash,s.dashCd,10),r("tbAbility",i.cd.ability,i.ability.cd,i.ability.cost))}let ir=performance.now();function Gu(i){requestAnimationFrame(Gu);const e=Math.min(Math.max((i-ir)/1e3,0),.05);ir=i,Wu(e),ki.render()}function Wu(i){const e=Rh?30:1,t=Rh?1/60:i;if(K.role==="guest"&&K.inFight&&I.player)Yu(i);else for(let n=0;n<e&&!I.paused;n++){let s=t*I.cine.step(t);I.hitStop>0&&!I.cine.active&&(I.hitStop-=t,s*=.06),zu(s,t)}K.role==="host"&&K.inFight&&I.player&&I.state!=="over"&&Xu(),I.flashA=Math.max(0,I.flashA-i*3),J("flash").style.opacity=I.flashA.toFixed(3),ui.clear(),St==null||St.endFrame()}{const i="let t=null;onmessage=(e)=>{clearInterval(t);if(e.data>0)t=setInterval(()=>postMessage(0),e.data)}",e=new Worker(URL.createObjectURL(new Blob([i],{type:"text/javascript"})));e.onmessage=()=>{if(K.role!=="host"||!K.inFight)return;const t=performance.now();if(t-ir<45)return;const n=Math.min((t-ir)/1e3,.05);ir=t,Wu(n)},e.postMessage(16)}for(const i of["burst","ring","shock","flare","gather","lightning"]){const e=I.fx[i].bind(I.fx);I.fx[i]=(...t)=>{var n;e(...t),(n=K.rec)==null||n.call(K,["fx",i,t.map(pl)])}}{const i=I.cine,e=i.lethal.bind(i),t=i.impact.bind(i),n=i.short.bind(i),s=r=>r===I.player?0:1;i.lethal=(r,o,a)=>{var l;e(r,o,a),(l=K.rec)==null||l.call(K,["cine","lethal",s(r),s(o),a])},i.impact=()=>{var r;t(),(r=K.rec)==null||r.call(K,["cine","impact"])},i.short=(r,o)=>{var a;n(r,o),(a=K.rec)==null||a.call(K,["cine","short",r,o])}}function Xu(){const i=I.player,e=I.cpu;K.conn.relay({k:"s",st:I.state,rd:I.round,w:I.wins,sh:+I.shake.toFixed(2),fa:+I.flashA.toFixed(2),f:[i.netState(),e.netState()],pr:I.projectiles.map(t=>[t.id,+t.mesh.position.x.toFixed(2),+t.mesh.position.y.toFixed(2),+t.mesh.position.z.toFixed(2)]),ev:K.ev}),K.ev=[]}const wa=i=>i===0?I.cpu:I.player;function Yv(i){const[e]=i;e==="sfx"?Gt(i[1]):e==="text"?vs(i[1],i[2]):e==="toast"?Ln(i[1]):e==="fx"?I.fx[i[1]](...i[2].map(t=>_a(t,E))):e==="proj"?Cu(I,wa(i[2]),_a(i[3],E),_a(i[4],E),{...i[5],_id:i[1]}):e==="cine"&&(i[1]==="lethal"?I.cine.lethal(wa(i[2]),wa(i[3]),i[4]):i[1]==="impact"?I.cine.impact():I.cine.short(i[2],i[3]))}function Yu(i){const e=I.player,t=I.cpu;for(const o of K.inbox){for(const a of o.ev)Yv(a);K.snap=o}K.inbox=[],performance.now()-(K.lastSnapAt||performance.now())>1500?J("center").textContent="WAITING FOR THE HOST...":J("center").textContent==="WAITING FOR THE HOST..."&&(J("center").textContent="");const s=K.snap;if(s){I.state=s.st,I.wins=[s.w[1],s.w[0]],I.shake=Math.max(I.shake,s.sh),I.flashA=Math.max(I.flashA,s.fa),J("roundLabel").textContent=`ROUND ${s.rd}`,t.netApply(s.f[0]),e.netApply(s.f[1]);const o=new Map(s.pr.map(a=>[a[0],a]));for(let a=I.projectiles.length-1;a>=0;a--){const l=I.projectiles[a],c=o.get(l.id);c?l.mesh.position.set(c[1],c[2],c[3]):hs(I,a)}K.snap=null}const r=i*I.cine.step(i);I.realm.update(r),e.visualStep(r,t),t.visualStep(r,e);for(const o of I.projectiles)o.age+=r,o.spec.boomerang?o.mesh.rotateX(r*18):o.mesh.position.addScaledVector(o.vel,r),Au(o.mesh,o.age,r);if(I.fx.update(r),Hu(i),Vu(),I.state==="fight"){const o=Bu();K.conn.relay({k:"i",mv:o.move.toArray().map(a=>+a.toFixed(3)),pu:o.punch?1:0,be:o.beam?1:0,bl:o.block?1:0,da:o.dash?1:0,ab:o.ability?1:0,ju:o.jump?1:0})}}const mn={hero:"rider",realm:"midgard"};function qu(){if(K.conn)return K.conn.connect(),K.conn;const i=K.conn=new kv;return i.on("hello",xl),i.on("rooms",ju),i.on("error",e=>{J("lanInfo").textContent=e.msg}),i.on("close",()=>{K.inFight&&(Oi(),Ln("LAN connection lost")),K.role=null,K.inFight=!1,J("lan").classList.contains("hidden")||xl()}),i.on("hosted",e=>{K.role="host",K.code=e.code,K.peer=null,K.peerHero=null,us()}),i.on("joined",e=>{K.role="guest",K.code=e.code,K.peer=e.host,i.relay({k:"hero",id:mn.hero,moves:kl()}),us()}),i.on("peer-joined",e=>{K.peer=e.name,Gt("unlock"),us()}),i.on("peer-left",()=>{K.inFight&&(Oi(),K.inFight=!1),K.role==="guest"?(K.role=null,Ln("The host left")):(K.peer=null,K.peerHero=null,Ln("Your opponent left")),As()}),i.on("relay",({data:e})=>{var t;e.k==="s"?(K.inbox.push(e),K.lastSnapAt=performance.now()):e.k==="i"?(t=K.ctl)==null||t.receive(e):e.k==="hero"?(K.peerHero=e.id,K.peerMoves=e.moves,us()):e.k==="start"?Fs({hero:e.guestHero,opponent:e.hostHero,realm:e.realm,net:"guest"}):e.k==="end"?(K.inFight=!0,Ou(e.won)):e.k==="lobby"&&As()}),i.connect(),i}function As(){Oi(),K.inFight=!1,I.state="menu",J("hud").classList.add("hidden"),zi(!1),qu(),ei("lan"),xl(),ju(),us()}function xl(){const i=K.conn;if(!(i!=null&&i.open)){J("lanInfo").textContent="Connecting to the LAN server...";return}J("lanInfo").innerHTML=i.urls.length?`Other players on the same Wi-Fi open: <b>${i.urls.join("</b> or <b>")}</b>`:"No Wi-Fi network found. Connect this computer to Wi-Fi so other devices can join."}function ju(){var t;const i=J("lanRooms"),e=((t=K.conn)==null?void 0:t.rooms)||[];i.innerHTML=e.length?"":'<p class="hint">No games yet. Host one, or wait for a friend to host.</p>';for(const n of e){if(n.code===K.code)continue;const s=document.createElement("button");s.className="room",s.innerHTML=`<em><b>${n.name}</b>'s game</em><span>JOIN ▸</span>`,s.onclick=()=>{Bi(),K.conn.join(n.code,Ol())},i.appendChild(s)}}function us(){const i=!!K.role;if(J("lanLobby").classList.toggle("hidden",i),J("lanRoom").classList.toggle("hidden",!i),!i)return;const e=K.role==="host";J("lanStatus").textContent=e?K.peer?`${K.peer} joined${K.peerHero?` as ${Ve[K.peerHero].name}`:""}. Pick your hero and a realm, then FIGHT.`:`You're hosting as ${Ol()}. Waiting for a player to join...`:`You joined ${K.peer}'s game. Pick your hero. The host picks the realm and starts the fight.`;const t=J("lanCards");t.innerHTML="";const n=Us();n.includes(mn.hero)||(mn.hero="rider");for(const s of n){const r=Ve[s],o=document.createElement("div");o.className="card mini"+(s===mn.hero?" on":""),o.style.setProperty("--c",r.css),o.innerHTML=`<div class="nm">${r.name}</div><div class="tt">${r.moveMode==="run"?"Runs":"Flies"}</div>`,o.onclick=()=>{mn.hero=s,e||K.conn.relay({k:"hero",id:s,moves:kl()}),us()},t.appendChild(o)}J("lanRealmRow").classList.toggle("hidden",!e),e&&_o(J("lanRealmSeg"),Object.values(ur).filter(s=>!s.bossOnly).map(s=>[s.id,s.name]),mn,"realm",()=>Ns(mn.realm)),J("lanStart").classList.toggle("hidden",!e),J("lanStart").disabled=!(K.peer&&K.peerHero)}function $u(){K.role!=="host"||!K.peerHero||(Bi(),K.conn.relay({k:"start",hostHero:mn.hero,guestHero:K.peerHero,realm:mn.realm}),Fs({hero:mn.hero,opponent:K.peerHero,realm:mn.realm,net:"host",oppMoves:K.peerMoves}))}function Co(i){var e;(e=K.conn)==null||e.leave(),K.role=null,K.code=null,K.peer=null,K.peerHero=null,K.inFight=!1,K.rec=null,i||As()}J("lanBtn").onclick=()=>{Bi(),As()};J("lanHost").onclick=()=>{Bi(),qu().host(Ol())};J("lanStart").onclick=$u;J("lanBack").onclick=()=>{K.role?Co():mr()};const Di=location.hash.startsWith("#demo"),Rh=Di&&location.hash.includes("fast"),qv=location.hash.includes("finisher"),jv=/iP(hone|od|ad)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,$v=navigator.standalone||matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches;jv&&!$v&&J("iosTip").classList.remove("hidden");window.__g=I;window.__lineup=(i,e=7)=>{(window.__lineupF||[]).forEach(s=>s.dispose());const t=i.length;window.__lineupF=i.map((s,r)=>{const o=new ao(An,Ve[s]);o.reset(new E((r-(t-1)/2)*2.4,I.realm.surface(0,0,50)+o.legH,0)),o.root.lookAt(o.pos.clone().add(new E(0,0,1)));for(let a=0;a<60;a++)o.animate(1/60,{pos:o.pos.clone().add(new E(0,0,5))});return o}),I.state="lineup";const n=I.realm.surface(0,0,50)+1.4;At.position.set(0,n+.3,e),At.up.set(0,1,0),At.lookAt(0,n,0),ki.render()};window.__step=(i=60,e=1/60,t=!0)=>{for(let n=0;n<i;n++){if(K.role==="guest"&&K.inFight&&I.player){Yu(e),ui.clear();continue}let s=e*I.cine.step(e);I.hitStop>0&&!I.cine.active&&(I.hitStop-=e,s*=.06),zu(s,e),ui.clear(),K.role==="host"&&K.inFight&&I.player&&I.state!=="over"&&Xu()}return t&&ki.render(),I.state};Ns("midgard");requestAnimationFrame(Gu);if(Di){const i=location.hash.slice(1).split("-"),e=i.find(s=>/^stage\d+$/.test(s)),t=yn[(e?+e.slice(5):1)-1]||yn[0],n=i.find(s=>Ve[s])||"rider";Fs({hero:n,opponent:t.opponent===n?"rider":t.opponent,realm:t.realm,stage:null,boss:t.boss?t.opponent:!1}),i.includes("debug")&&setInterval(()=>{const s=r=>r&&[r.def.id,r.hp.toFixed(0),r.pos.toArray().map(o=>o.toFixed(0)).join(","),r.melee.phase];document.title=JSON.stringify({s:I.state,r:I.round,w:I.wins,cine:I.cine.active,P:s(I.player),C:s(I.cpu)})},250)}else ei("menu"),Vl();
