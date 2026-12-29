(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Bc="180",Wd=0,bh=1,Xd=2,lf=1,cf=2,Ai=3,Zi=0,gn=1,Wn=2,$i=0,ir=1,wh=2,Eh=3,Th=4,hf=5,ps=100,qd=101,$d=102,Yd=103,Zd=104,Al=200,Cl=201,Jd=202,Kd=203,Rl=204,Pl=205,jd=206,Qd=207,tp=208,ep=209,np=210,ip=211,sp=212,rp=213,ap=214,Ll=0,Dl=1,Il=2,hr=3,Ul=4,Nl=5,Fl=6,Ol=7,zc=0,op=1,lp=2,Yi=0,cp=1,hp=2,up=3,fp=4,dp=5,pp=6,uf=7,ff=300,ur=301,fr=302,Bl=303,zl=304,Co=306,xs=1e3,_s=1001,kl=1002,Cn=1003,mp=1004,da=1005,qn=1006,Oo=1007,qi=1008,ui=1009,df=1010,pf=1011,qr=1012,kc=1013,ys=1014,oi=1015,ra=1016,Hc=1017,Vc=1018,$r=1020,mf=35902,gf=35899,_f=1021,vf=1022,$n=1023,Yr=1026,Zr=1027,Ro=1028,Gc=1029,xf=1030,Wc=1031,Xc=1033,Ja=33776,Ka=33777,ja=33778,Qa=33779,Hl=35840,Vl=35841,Gl=35842,Wl=35843,Xl=36196,ql=37492,$l=37496,Yl=37808,Zl=37809,Jl=37810,Kl=37811,jl=37812,Ql=37813,tc=37814,ec=37815,nc=37816,ic=37817,sc=37818,rc=37819,ac=37820,oc=37821,lc=36492,cc=36494,hc=36495,uc=36283,fc=36284,dc=36285,pc=36286,gp=3200,_p=3201,yf=0,vp=1,Xi="",je="srgb",dr="srgb-linear",co="linear",ge="srgb",Ps=7680,Ah=519,xp=512,yp=513,Mp=514,Mf=515,Sp=516,bp=517,wp=518,Ep=519,mc=35044,Ch="300 es",li=2e3,ho=2001;class vr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bo=Math.PI/180,gc=180/Math.PI;function Li(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function ee(n,t,e){return Math.max(t,Math.min(e,n))}function Tp(n,t){return(n%t+t)%t}function zo(n,t,e){return(1-e)*n+e*t}function ri(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _e(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class aa{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3];const d=r[a+0],u=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=u,t[e+2]=g,t[e+3]=_;return}if(f!==_||l!==d||c!==u||h!==g){let m=1-o;const p=l*d+c*u+h*g+f*_,w=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const A=Math.sqrt(S),T=Math.atan2(A,p*w);m=Math.sin(m*T)/A,o=Math.sin(o*T)/A}const y=o*w;if(l=l*m+d*y,c=c*m+u*y,h=h*m+g*y,f=f*m+_*y,m===1-o){const A=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=A,c*=A,h*=A,f*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],d=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*u-c*d,t[e+1]=l*g+h*d+c*f-o*u,t[e+2]=c*g+h*u+o*d-l*f,t[e+3]=h*g-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),d=l(i/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"YZX":this._x=d*h*f+c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f-d*u*g;break;case"XZY":this._x=d*h*f-c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=i+o+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>f){const u=2*Math.sqrt(1+i-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){const u=2*Math.sqrt(1+o-i-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+f-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const u=1-e;return this._w=u*a+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ko.copy(this).projectOnVector(t),this.sub(ko)}reflect(t){return this.sub(ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ko=new D,Rh=new aa;class Yt{constructor(t,e,i,s,r,a,o,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],u=i[5],g=i[8],_=s[0],m=s[3],p=s[6],w=s[1],S=s[4],y=s[7],A=s[2],T=s[5],P=s[8];return r[0]=a*_+o*w+l*A,r[3]=a*m+o*S+l*T,r[6]=a*p+o*y+l*P,r[1]=c*_+h*w+f*A,r[4]=c*m+h*S+f*T,r[7]=c*p+h*y+f*P,r[2]=d*_+u*w+g*A,r[5]=d*m+u*S+g*T,r[8]=d*p+u*y+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,g=e*f+i*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=f*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=u*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ho.makeScale(t,e)),this}rotate(t){return this.premultiply(Ho.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ho.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ho=new Yt;function Sf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function uo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ap(){const n=uo("canvas");return n.style.display="block",n}const Ph={};function Jr(n){n in Ph||(Ph[n]=!0,console.warn(n))}function Cp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Lh=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dh=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rp(){const n={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Jr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Jr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[dr]:{primaries:t,whitePoint:i,transfer:co,toXYZ:Lh,fromXYZ:Dh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:Lh,fromXYZ:Dh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),n}const he=Rp();function Di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ls;class Pp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ls===void 0&&(Ls=uo("canvas")),Ls.width=t.width,Ls.height=t.height;const s=Ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ls}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=uo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Di(e[i]/255)*255):e[i]=Di(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Lp=0;class qc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Li(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vo(s[a].image)):r.push(Vo(s[a]))}else r=Vo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Vo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Pp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Dp=0;const Go=new D;class on extends vr{constructor(t=on.DEFAULT_IMAGE,e=on.DEFAULT_MAPPING,i=_s,s=_s,r=qn,a=qi,o=$n,l=ui,c=on.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Li(),this.name="",this.source=new qc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Go).x}get height(){return this.source.getSize(Go).y}get depth(){return this.source.getSize(Go).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ff)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xs:t.x=t.x-Math.floor(t.x);break;case _s:t.x=t.x<0?0:1;break;case kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xs:t.y=t.y-Math.floor(t.y);break;case _s:t.y=t.y<0?0:1;break;case kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=ff;on.DEFAULT_ANISOTROPY=1;class Ie{constructor(t=0,e=0,i=0,s=1){Ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,y=(u+1)/2,A=(p+1)/2,T=(h+d)/4,P=(f+_)/4,L=(g+m)/4;return S>y&&S>A?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=P/i):y>A?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=L/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=P/r,s=L/r),this.set(i,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(f-_)/w,this.z=(d-h)/w,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ip extends vr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new on(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new qc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ms extends Ip{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class bf extends on{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Up extends on{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ws{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pa.copy(i.boundingBox)),pa.applyMatrix4(t.matrixWorld),this.union(pa)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(br),ma.subVectors(this.max,br),Ds.subVectors(t.a,br),Is.subVectors(t.b,br),Us.subVectors(t.c,br),Fi.subVectors(Is,Ds),Oi.subVectors(Us,Is),es.subVectors(Ds,Us);let e=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-es.z,es.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,es.z,0,-es.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-es.y,es.x,0];return!Wo(e,Ds,Is,Us,ma)||(e=[1,0,0,0,1,0,0,0,1],!Wo(e,Ds,Is,Us,ma))?!1:(ga.crossVectors(Fi,Oi),e=[ga.x,ga.y,ga.z],Wo(e,Ds,Is,Us,ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const yi=[new D,new D,new D,new D,new D,new D,new D,new D],Bn=new D,pa=new ws,Ds=new D,Is=new D,Us=new D,Fi=new D,Oi=new D,es=new D,br=new D,ma=new D,ga=new D,ns=new D;function Wo(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ns.fromArray(n,r);const o=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),l=t.dot(ns),c=e.dot(ns),h=i.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Np=new ws,wr=new D,Xo=new D;class xr{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Np.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wr.subVectors(t,this.center);const e=wr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(wr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wr.copy(t.center).add(Xo)),this.expandByPoint(wr.copy(t.center).sub(Xo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Mi=new D,qo=new D,_a=new D,Bi=new D,$o=new D,va=new D,Yo=new D;class wf{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){qo.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(qo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(_a),o=Bi.dot(this.direction),l=-Bi.dot(_a),c=Bi.lengthSq(),h=Math.abs(1-a*a);let f,d,u,g;if(h>0)if(f=a*l-o,d=a*o-l,g=r*h,f>=0)if(d>=-g)if(d<=g){const _=1/h;f*=_,d*=_,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(qo).addScaledVector(_a,d),u}intersectSphere(t,e){Mi.subVectors(t.center,this.origin);const i=Mi.dot(this.direction),s=Mi.dot(Mi)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,i,s,r){$o.subVectors(e,t),va.subVectors(i,t),Yo.crossVectors($o,va);let a=this.direction.dot(Yo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bi.subVectors(this.origin,t);const l=o*this.direction.dot(va.crossVectors(Bi,va));if(l<0)return null;const c=o*this.direction.dot($o.cross(Bi));if(c<0||l+c>a)return null;const h=-o*Bi.dot(Yo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ye{constructor(t,e,i,s,r,a,o,l,c,h,f,d,u,g,_,m){ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,f,d,u,g,_,m)}set(t,e,i,s,r,a,o,l,c,h,f,d,u,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ye().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),a=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=a*h,u=a*f,g=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+u*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,u=l*f,g=c*h,_=c*f;e[0]=d+_*o,e[4]=g*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,u=l*f,g=c*h,_=c*f;e[0]=d-_*o,e[4]=-a*f,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,u=a*f,g=o*h,_=o*f;e[0]=l*h,e[4]=g*c-u,e[8]=d*c+_,e[1]=l*f,e[5]=_*c+d,e[9]=u*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,u=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*f,e[8]=g*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+g,e[10]=d-_*f}else if(t.order==="XZY"){const d=a*l,u=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+_,e[5]=a*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=o*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fp,t,Op)}lookAt(t,e,i){const s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),zi.crossVectors(i,bn),zi.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),zi.crossVectors(i,bn)),zi.normalize(),xa.crossVectors(bn,zi),s[0]=zi.x,s[4]=xa.x,s[8]=bn.x,s[1]=zi.y,s[5]=xa.y,s[9]=bn.y,s[2]=zi.z,s[6]=xa.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],u=i[13],g=i[2],_=i[6],m=i[10],p=i[14],w=i[3],S=i[7],y=i[11],A=i[15],T=s[0],P=s[4],L=s[8],M=s[12],x=s[1],C=s[5],O=s[9],F=s[13],V=s[2],W=s[6],B=s[10],j=s[14],$=s[3],rt=s[7],ft=s[11],_t=s[15];return r[0]=a*T+o*x+l*V+c*$,r[4]=a*P+o*C+l*W+c*rt,r[8]=a*L+o*O+l*B+c*ft,r[12]=a*M+o*F+l*j+c*_t,r[1]=h*T+f*x+d*V+u*$,r[5]=h*P+f*C+d*W+u*rt,r[9]=h*L+f*O+d*B+u*ft,r[13]=h*M+f*F+d*j+u*_t,r[2]=g*T+_*x+m*V+p*$,r[6]=g*P+_*C+m*W+p*rt,r[10]=g*L+_*O+m*B+p*ft,r[14]=g*M+_*F+m*j+p*_t,r[3]=w*T+S*x+y*V+A*$,r[7]=w*P+S*C+y*W+A*rt,r[11]=w*L+S*O+y*B+A*ft,r[15]=w*M+S*F+y*j+A*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*f-s*c*f-r*o*d+i*c*d+s*o*u-i*l*u)+_*(+e*l*u-e*c*d+r*a*d-s*a*u+s*c*h-r*l*h)+m*(+e*c*f-e*o*u-r*a*f+i*a*u+r*o*h-i*c*h)+p*(-s*o*h-e*l*f+e*o*d+s*a*f-i*a*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],g=t[12],_=t[13],m=t[14],p=t[15],w=f*m*c-_*d*c+_*l*u-o*m*u-f*l*p+o*d*p,S=g*d*c-h*m*c-g*l*u+a*m*u+h*l*p-a*d*p,y=h*_*c-g*f*c+g*o*u-a*_*u-h*o*p+a*f*p,A=g*f*l-h*_*l-g*o*d+a*_*d+h*o*m-a*f*m,T=e*w+i*S+s*y+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/T;return t[0]=w*P,t[1]=(_*d*r-f*m*r-_*s*u+i*m*u+f*s*p-i*d*p)*P,t[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*p+i*l*p)*P,t[3]=(f*l*r-o*d*r-f*s*c+i*d*c+o*s*u-i*l*u)*P,t[4]=S*P,t[5]=(h*m*r-g*d*r+g*s*u-e*m*u-h*s*p+e*d*p)*P,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*P,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*u+e*l*u)*P,t[8]=y*P,t[9]=(g*f*r-h*_*r-g*i*u+e*_*u+h*i*p-e*f*p)*P,t[10]=(a*_*r-g*o*r+g*i*c-e*_*c-a*i*p+e*o*p)*P,t[11]=(h*o*r-a*f*r-h*i*c+e*f*c+a*i*u-e*o*u)*P,t[12]=A*P,t[13]=(h*_*s-g*f*s+g*i*d-e*_*d-h*i*m+e*f*m)*P,t[14]=(g*o*s-a*_*s-g*i*l+e*_*l+a*i*m-e*o*m)*P,t[15]=(a*f*s-h*o*s+h*i*l-e*f*l-a*i*d+e*o*d)*P,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,g=r*f,_=a*h,m=a*f,p=o*f,w=l*c,S=l*h,y=l*f,A=i.x,T=i.y,P=i.z;return s[0]=(1-(_+p))*A,s[1]=(u+y)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(u-y)*T,s[5]=(1-(d+p))*T,s[6]=(m+w)*T,s[7]=0,s[8]=(g+S)*P,s[9]=(m-w)*P,s[10]=(1-(d+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Ns.set(s[0],s[1],s[2]).length();const a=Ns.set(s[4],s[5],s[6]).length(),o=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],zn.copy(this);const c=1/r,h=1/a,f=1/o;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=f,zn.elements[9]*=f,zn.elements[10]*=f,e.setFromRotationMatrix(zn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=li,l=!1){const c=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===li)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ho)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=li,l=!1){const c=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===li)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===ho)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ns=new D,zn=new ye,Fp=new D(0,0,0),Op=new D(1,1,1),zi=new D,xa=new D,bn=new D,Ih=new ye,Uh=new aa;class Jn{constructor(t=0,e=0,i=0,s=Jn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ih,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uh.setFromEuler(this),this.setFromQuaternion(Uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jn.DEFAULT_ORDER="XYZ";class Ef{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Bp=0;const Nh=new D,Fs=new aa,Si=new ye,ya=new D,Er=new D,zp=new D,kp=new aa,Fh=new D(1,0,0),Oh=new D(0,1,0),Bh=new D(0,0,1),zh={type:"added"},Hp={type:"removed"},Os={type:"childadded",child:null},Zo={type:"childremoved",child:null};class Fe extends vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fe.DEFAULT_UP.clone();const t=new D,e=new Jn,i=new aa,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Yt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=Fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ef,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.premultiply(Fs),this}rotateX(t){return this.rotateOnAxis(Fh,t)}rotateY(t){return this.rotateOnAxis(Oh,t)}rotateZ(t){return this.rotateOnAxis(Bh,t)}translateOnAxis(t,e){return Nh.copy(t).applyQuaternion(this.quaternion),this.position.add(Nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fh,t)}translateY(t){return this.translateOnAxis(Oh,t)}translateZ(t){return this.translateOnAxis(Bh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ya.copy(t):ya.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Er,ya,this.up):Si.lookAt(ya,Er,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(Si),this.quaternion.premultiply(Fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zh),Os.child=t,this.dispatchEvent(Os),Os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hp),Zo.child=t,this.dispatchEvent(Zo),Zo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zh),Os.child=t,this.dispatchEvent(Os),Os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Fe.DEFAULT_UP=new D(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const kn=new D,bi=new D,Jo=new D,wi=new D,Bs=new D,zs=new D,kh=new D,Ko=new D,jo=new D,Qo=new D,tl=new Ie,el=new Ie,nl=new Ie;class Un{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),kn.subVectors(t,e),s.cross(kn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){kn.subVectors(s,e),bi.subVectors(i,e),Jo.subVectors(t,e);const a=kn.dot(kn),o=kn.dot(bi),l=kn.dot(Jo),c=bi.dot(bi),h=bi.dot(Jo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const d=1/f,u=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return tl.setScalar(0),el.setScalar(0),nl.setScalar(0),tl.fromBufferAttribute(t,e),el.fromBufferAttribute(t,i),nl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tl,r.x),a.addScaledVector(el,r.y),a.addScaledVector(nl,r.z),a}static isFrontFacing(t,e,i,s){return kn.subVectors(i,e),bi.subVectors(t,e),kn.cross(bi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),kn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Un.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;Bs.subVectors(s,i),zs.subVectors(r,i),Ko.subVectors(t,i);const l=Bs.dot(Ko),c=zs.dot(Ko);if(l<=0&&c<=0)return e.copy(i);jo.subVectors(t,s);const h=Bs.dot(jo),f=zs.dot(jo);if(h>=0&&f<=h)return e.copy(s);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Bs,a);Qo.subVectors(t,r);const u=Bs.dot(Qo),g=zs.dot(Qo);if(g>=0&&u<=g)return e.copy(r);const _=u*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(zs,o);const m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return kh.subVectors(r,s),o=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(kh,o);const p=1/(m+_+d);return a=_*p,o=d*p,e.copy(i).addScaledVector(Bs,a).addScaledVector(zs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Ma={h:0,s:0,l:0};function il(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class jt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=Tp(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=il(a,r,t+1/3),this.g=il(a,r,t),this.b=il(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){const i=Tf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return he.workingToColorSpace(en.copy(this),t),Math.round(ee(en.r*255,0,255))*65536+Math.round(ee(en.g*255,0,255))*256+Math.round(ee(en.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(en.copy(this),e);const i=en.r,s=en.g,r=en.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=je){he.workingToColorSpace(en.copy(this),t);const e=en.r,i=en.g,s=en.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(Ma);const i=zo(ki.h,Ma.h,e),s=zo(ki.s,Ma.s,e),r=zo(ki.l,Ma.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new jt;jt.NAMES=Tf;let Vp=0;class Es extends vr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=ir,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rl,this.blendDst=Pl,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ir&&(i.blending=this.blending),this.side!==Zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Rl&&(i.blendSrc=this.blendSrc),this.blendDst!==Pl&&(i.blendDst=this.blendDst),this.blendEquation!==ps&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==hr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ah&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Yn extends Es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Oe=new D,Sa=new dt;let Gp=0;class Ce{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=mc,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Sa.fromBufferAttribute(this,e),Sa.applyMatrix3(t),this.setXY(e,Sa.x,Sa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ri(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_e(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ri(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ri(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ri(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ri(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mc&&(t.usage=this.usage),t}}class Af extends Ce{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Cf extends Ce{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Pe extends Ce{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Wp=0;const Ln=new ye,sl=new Fe,ks=new D,wn=new ws,Tr=new ws,Xe=new D;class He extends vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sf(t)?Cf:Af)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,i){return Ln.makeTranslation(t,e,i),this.applyMatrix4(Ln),this}scale(t,e,i){return Ln.makeScale(t,e,i),this.applyMatrix4(Ln),this}lookAt(t){return sl.lookAt(t),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ws);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Tr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xe.addVectors(wn.min,Tr.min),wn.expandByPoint(Xe),Xe.addVectors(wn.max,Tr.max),wn.expandByPoint(Xe)):(wn.expandByPoint(Tr.min),wn.expandByPoint(Tr.max))}wn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Xe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xe.fromBufferAttribute(o,c),l&&(ks.fromBufferAttribute(t,c),Xe.add(ks)),s=Math.max(s,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new D,l[L]=new D;const c=new D,h=new D,f=new D,d=new dt,u=new dt,g=new dt,_=new D,m=new D;function p(L,M,x){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,M),f.fromBufferAttribute(i,x),d.fromBufferAttribute(r,L),u.fromBufferAttribute(r,M),g.fromBufferAttribute(r,x),h.sub(c),f.sub(c),u.sub(d),g.sub(d);const C=1/(u.x*g.y-g.x*u.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(C),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(C),o[L].add(_),o[M].add(_),o[x].add(_),l[L].add(m),l[M].add(m),l[x].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,M=w.length;L<M;++L){const x=w[L],C=x.start,O=x.count;for(let F=C,V=C+O;F<V;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const S=new D,y=new D,A=new D,T=new D;function P(L){A.fromBufferAttribute(s,L),T.copy(A);const M=o[L];S.copy(M),S.sub(A.multiplyScalar(A.dot(M))).normalize(),y.crossVectors(T,M);const C=y.dot(l[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,C)}for(let L=0,M=w.length;L<M;++L){const x=w[L],C=x.start,O=x.count;for(let F=C,V=C+O;F<V;F+=3)P(t.getX(F+0)),P(t.getX(F+1)),P(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,f=new D;if(t)for(let d=0,u=t.count;d<u;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h);let u=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[u++]}return new Ce(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new He,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const d=c[h],u=t(d,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hh=new ye,is=new wf,ba=new xr,Vh=new D,wa=new D,Ea=new D,Ta=new D,rl=new D,Aa=new D,Gh=new D,Ca=new D;class Ht extends Fe{constructor(t=new He,e=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(rl.fromBufferAttribute(f,t),a?Aa.addScaledVector(rl,h):Aa.addScaledVector(rl.sub(e),h))}e.add(Aa)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(ba.containsPoint(is.origin)===!1&&(is.intersectSphere(ba,Vh)===null||is.origin.distanceToSquared(Vh)>(t.far-t.near)**2))&&(Hh.copy(r).invert(),is.copy(t.ray).applyMatrix4(Hh),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],w=Math.max(m.start,u.start),S=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let y=w,A=S;y<A;y+=3){const T=o.getX(y),P=o.getX(y+1),L=o.getX(y+2);s=Ra(this,p,t,i,c,h,f,T,P,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){const w=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);s=Ra(this,a,t,i,c,h,f,w,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],w=Math.max(m.start,u.start),S=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let y=w,A=S;y<A;y+=3){const T=y,P=y+1,L=y+2;s=Ra(this,p,t,i,c,h,f,T,P,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){const w=m,S=m+1,y=m+2;s=Ra(this,a,t,i,c,h,f,w,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Xp(n,t,e,i,s,r,a,o){let l;if(t.side===gn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Zi,o),l===null)return null;Ca.copy(o),Ca.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ca);return c<e.near||c>e.far?null:{distance:c,point:Ca.clone(),object:n}}function Ra(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,wa),n.getVertexPosition(l,Ea),n.getVertexPosition(c,Ta);const h=Xp(n,t,e,i,wa,Ea,Ta,Gh);if(h){const f=new D;Un.getBarycoord(Gh,wa,Ea,Ta,f),s&&(h.uv=Un.getInterpolatedAttribute(s,o,l,c,f,new dt)),r&&(h.uv1=Un.getInterpolatedAttribute(r,o,l,c,f,new dt)),a&&(h.normal=Un.getInterpolatedAttribute(a,o,l,c,f,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new D,materialIndex:0};Un.getNormal(wa,Ea,Ta,d.normal),h.face=d,h.barycoord=f}return h}class Ui extends He{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let d=0,u=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(f,2));function g(_,m,p,w,S,y,A,T,P,L,M){const x=y/P,C=A/L,O=y/2,F=A/2,V=T/2,W=P+1,B=L+1;let j=0,$=0;const rt=new D;for(let ft=0;ft<B;ft++){const _t=ft*C-F;for(let Ot=0;Ot<W;Ot++){const Qt=Ot*x-O;rt[_]=Qt*w,rt[m]=_t*S,rt[p]=V,c.push(rt.x,rt.y,rt.z),rt[_]=0,rt[m]=0,rt[p]=T>0?1:-1,h.push(rt.x,rt.y,rt.z),f.push(Ot/P),f.push(1-ft/L),j+=1}}for(let ft=0;ft<L;ft++)for(let _t=0;_t<P;_t++){const Ot=d+_t+W*ft,Qt=d+_t+W*(ft+1),ae=d+(_t+1)+W*(ft+1),te=d+(_t+1)+W*ft;l.push(Ot,Qt,te),l.push(Qt,ae,te),$+=6}o.addGroup(u,$,M),u+=$,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ui(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function pr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function fn(n){const t={};for(let e=0;e<n.length;e++){const i=pr(n[e]);for(const s in i)t[s]=i[s]}return t}function qp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Rf(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const $p={clone:pr,merge:fn};var Yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends Es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yp,this.fragmentShader=Zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pr(t.uniforms),this.uniformsGroups=qp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Pf extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hi=new D,Wh=new dt,Xh=new dt;class In extends Pf{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=gc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Bo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gc*2*Math.atan(Math.tan(Bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,Wh,Xh),e.subVectors(Xh,Wh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Bo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Hs=-90,Vs=1;class Jp extends Fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new In(Hs,Vs,t,e);s.layers=this.layers,this.add(s);const r=new In(Hs,Vs,t,e);r.layers=this.layers,this.add(r);const a=new In(Hs,Vs,t,e);a.layers=this.layers,this.add(a);const o=new In(Hs,Vs,t,e);o.layers=this.layers,this.add(o);const l=new In(Hs,Vs,t,e);l.layers=this.layers,this.add(l);const c=new In(Hs,Vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ho)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Lf extends on{constructor(t=[],e=ur,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Kp extends Ms{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Lf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ui(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:$i});r.uniforms.tEquirect.value=e;const a=new Ht(s,r),o=e.minFilter;return e.minFilter===qi&&(e.minFilter=qn),new Jp(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class pn extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jp={type:"move"};class al{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new pn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class $c{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new jt(t),this.near=e,this.far=i}clone(){return new $c(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}let Qp=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};class tm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mc,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const hn=new D;class fo{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ri(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_e(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ri(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ri(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ri(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ri(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new fo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Df extends Es{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Gs;const Ar=new D,Ws=new D,Xs=new D,qs=new dt,Cr=new dt,If=new ye,Pa=new D,Rr=new D,La=new D,qh=new dt,ol=new dt,$h=new dt;class em extends Fe{constructor(t=new Df){if(super(),this.isSprite=!0,this.type="Sprite",Gs===void 0){Gs=new He;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new tm(e,5);Gs.setIndex([0,1,2,0,2,3]),Gs.setAttribute("position",new fo(i,3,0,!1)),Gs.setAttribute("uv",new fo(i,2,3,!1))}this.geometry=Gs,this.material=t,this.center=new dt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ws.setFromMatrixScale(this.matrixWorld),If.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ws.multiplyScalar(-Xs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Da(Pa.set(-.5,-.5,0),Xs,a,Ws,s,r),Da(Rr.set(.5,-.5,0),Xs,a,Ws,s,r),Da(La.set(.5,.5,0),Xs,a,Ws,s,r),qh.set(0,0),ol.set(1,0),$h.set(1,1);let o=t.ray.intersectTriangle(Pa,Rr,La,!1,Ar);if(o===null&&(Da(Rr.set(-.5,.5,0),Xs,a,Ws,s,r),ol.set(0,1),o=t.ray.intersectTriangle(Pa,La,Rr,!1,Ar),o===null))return;const l=t.ray.origin.distanceTo(Ar);l<t.near||l>t.far||e.push({distance:l,point:Ar.clone(),uv:Un.getInterpolation(Ar,Pa,Rr,La,qh,ol,$h,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Da(n,t,e,i,s,r){qs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Cr.x=r*qs.x-s*qs.y,Cr.y=s*qs.x+r*qs.y):Cr.copy(qs),n.copy(t),n.x+=Cr.x,n.y+=Cr.y,n.applyMatrix4(If)}class Uf extends on{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Cn,h=Cn,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yh extends Ce{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const $s=new ye,Zh=new ye,Ia=[],Jh=new ws,nm=new ye,Pr=new Ht,Lr=new xr;class Nf extends Ht{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,nm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ws),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$s),Jh.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(Jh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$s),Lr.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(i),t.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),Zh.multiplyMatrices(i,$s),Pr.matrixWorld=Zh,Pr.raycast(t,Ia);for(let a=0,o=Ia.length;a<o;a++){const l=Ia[a];l.instanceId=r,l.object=this,e.push(l)}Ia.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Uf(new Float32Array(s*this.count),s,this.count,Ro,oi));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ll=new D,im=new D,sm=new Yt;class ls{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ll.subVectors(i,e).cross(im.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ll),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||sm.getNormalMatrix(t),s=this.coplanarPoint(ll).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ss=new xr,rm=new dt(.5,.5),Ua=new D;class Yc{constructor(t=new ls,e=new ls,i=new ls,s=new ls,r=new ls,a=new ls){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=li,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],_=r[9],m=r[10],p=r[11],w=r[12],S=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-a,u-h,p-g,A-w).normalize(),s[1].setComponents(c+a,u+h,p+g,A+w).normalize(),s[2].setComponents(c+o,u+f,p+_,A+S).normalize(),s[3].setComponents(c-o,u-f,p-_,A-S).normalize(),i)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,u-d,p-m,A-y).normalize();else if(s[4].setComponents(c-l,u-d,p-m,A-y).normalize(),e===li)s[5].setComponents(c+l,u+d,p+m,A+y).normalize();else if(e===ho)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){ss.center.set(0,0,0);const e=rm.distanceTo(t.center);return ss.radius=.7071067811865476+e,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ua.x=s.normal.x>0?t.max.x:t.min.x,Ua.y=s.normal.y>0?t.max.y:t.min.y,Ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class am extends Es{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Kh=new ye,_c=new wf,Na=new xr,Fa=new D;class om extends Fe{constructor(t=new He,e=new am){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,t.ray.intersectsSphere(Na)===!1)return;Kh.copy(s).invert(),_c.copy(t.ray).applyMatrix4(Kh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=d,_=u;g<_;g++){const m=c.getX(g);Fa.fromBufferAttribute(f,m),jh(Fa,m,l,s,t,e,this)}}else{const d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let g=d,_=u;g<_;g++)Fa.fromBufferAttribute(f,g),jh(Fa,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function jh(n,t,e,i,s,r,a){const o=_c.distanceSqToPoint(n);if(o<e){const l=new D;_c.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class oa extends on{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ff extends on{constructor(t,e,i=ys,s,r,a,o=Cn,l=Cn,c,h=Yr,f=1){if(h!==Yr&&h!==Zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Of extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class di extends He{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],d=[],u=[];let g=0;const _=[],m=i/2;let p=0;w(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(u,2));function w(){const y=new D,A=new D;let T=0;const P=(e-t)/i;for(let L=0;L<=r;L++){const M=[],x=L/r,C=x*(e-t)+t;for(let O=0;O<=s;O++){const F=O/s,V=F*l+o,W=Math.sin(V),B=Math.cos(V);A.x=C*W,A.y=-x*i+m,A.z=C*B,f.push(A.x,A.y,A.z),y.set(W,P,B).normalize(),d.push(y.x,y.y,y.z),u.push(F,1-x),M.push(g++)}_.push(M)}for(let L=0;L<s;L++)for(let M=0;M<r;M++){const x=_[M][L],C=_[M+1][L],O=_[M+1][L+1],F=_[M][L+1];(t>0||M!==0)&&(h.push(x,C,F),T+=3),(e>0||M!==r-1)&&(h.push(C,O,F),T+=3)}c.addGroup(p,T,0),p+=T}function S(y){const A=g,T=new dt,P=new D;let L=0;const M=y===!0?t:e,x=y===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*x,0),d.push(0,x,0),u.push(.5,.5),g++;const C=g;for(let O=0;O<=s;O++){const V=O/s*l+o,W=Math.cos(V),B=Math.sin(V);P.x=M*B,P.y=m*x,P.z=M*W,f.push(P.x,P.y,P.z),d.push(0,x,0),T.x=W*.5+.5,T.y=B*.5*x+.5,u.push(T.x,T.y),g++}for(let O=0;O<s;O++){const F=A+O,V=C+O;y===!0?h.push(V,V+1,F):h.push(V+1,V,F),L+=3}c.addGroup(p,L,y===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new di(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ji extends di{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ji(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class vi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],d=i[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new dt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new D,s=[],r=[],a=[],o=new D,l=new ye;for(let u=0;u<=t;u++){const g=u/t;s[u]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ee(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ee(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Zc extends vi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new dt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class lm extends Zc{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Jc(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const Oa=new D,cl=new Jc,hl=new Jc,ul=new Jc;class Bf extends vi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Oa.subVectors(s[0],s[1]).add(s[0]),c=Oa);const f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Oa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Oa),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),cl.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,_,m),hl.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,_,m),ul.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(cl.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),hl.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),ul.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return i.set(cl.calc(l),hl.calc(l),ul.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Qh(n,t,e,i,s){const r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function cm(n,t){const e=1-n;return e*e*t}function hm(n,t){return 2*(1-n)*n*t}function um(n,t){return n*n*t}function Or(n,t,e,i){return cm(n,t)+hm(n,e)+um(n,i)}function fm(n,t){const e=1-n;return e*e*e*t}function dm(n,t){const e=1-n;return 3*e*e*n*t}function pm(n,t){return 3*(1-n)*n*n*t}function mm(n,t){return n*n*n*t}function Br(n,t,e,i,s){return fm(n,t)+dm(n,e)+pm(n,i)+mm(n,s)}class zf extends vi{constructor(t=new dt,e=new dt,i=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new dt){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Br(t,s.x,r.x,a.x,o.x),Br(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gm extends vi{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Br(t,s.x,r.x,a.x,o.x),Br(t,s.y,r.y,a.y,o.y),Br(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kf extends vi{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _m extends vi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hf extends vi{constructor(t=new dt,e=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new dt){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Or(t,s.x,r.x,a.x),Or(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vf extends vi{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Or(t,s.x,r.x,a.x),Or(t,s.y,r.y,a.y),Or(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gf extends vi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Qh(o,l.x,c.x,h.x,f.x),Qh(o,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new dt().fromArray(s))}return this}}var po=Object.freeze({__proto__:null,ArcCurve:lm,CatmullRomCurve3:Bf,CubicBezierCurve:zf,CubicBezierCurve3:gm,EllipseCurve:Zc,LineCurve:kf,LineCurve3:_m,QuadraticBezierCurve:Hf,QuadraticBezierCurve3:Vf,SplineCurve:Gf});class vm extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new po[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new po[s.type]().fromJSON(s))}return this}}class tu extends vm{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new kf(this.currentPoint.clone(),new dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new Hf(this.currentPoint.clone(),new dt(t,e),new dt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){const o=new zf(this.currentPoint.clone(),new dt(t,e),new dt(i,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Gf(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){const c=new Zc(t,e,i,s,r,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class mo extends tu{constructor(t){super(t),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new tu().fromJSON(s))}return this}}function xm(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Wf(n,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=wm(n,t,r,e)),n.length>80*e){o=1/0,l=1/0;let h=-1/0,f=-1/0;for(let d=e;d<s;d+=e){const u=n[d],g=n[d+1];u<o&&(o=u),g<l&&(l=g),u>h&&(h=u),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Kr(r,a,e,o,l,c,0),a}function Wf(n,t,e,i,s){let r;if(s===Nm(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=eu(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=eu(a/i|0,n[a],n[a+1],r);return r&&mr(r,r.next)&&(Qr(r),r=r.next),r}function Ss(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(mr(e,e.next)||Re(e.prev,e,e.next)===0)){if(Qr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Kr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Rm(n,i,s,r);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?Mm(n,i,s,r):ym(n)){t.push(l.i,n.i,c.i),Qr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Sm(Ss(n),t),Kr(n,t,e,i,s,r,2)):a===2&&bm(n,t,e,i,s,r):Kr(Ss(n),t,e,i,s,r,1);break}}}function ym(n){const t=n.prev,e=n,i=n.next;if(Re(t,e,i)>=0)return!1;const s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=u&&Ir(s,o,r,l,a,c,g.x,g.y)&&Re(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Mm(n,t,e,i){const s=n.prev,r=n,a=n.next;if(Re(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,u=Math.min(o,l,c),g=Math.min(h,f,d),_=Math.max(o,l,c),m=Math.max(h,f,d),p=vc(u,g,t,e,i),w=vc(_,m,t,e,i);let S=n.prevZ,y=n.nextZ;for(;S&&S.z>=p&&y&&y.z<=w;){if(S.x>=u&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Ir(o,h,l,f,c,d,S.x,S.y)&&Re(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=u&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Ir(o,h,l,f,c,d,y.x,y.y)&&Re(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=p;){if(S.x>=u&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Ir(o,h,l,f,c,d,S.x,S.y)&&Re(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=w;){if(y.x>=u&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Ir(o,h,l,f,c,d,y.x,y.y)&&Re(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Sm(n,t){let e=n;do{const i=e.prev,s=e.next.next;!mr(i,s)&&qf(i,e,e.next,s)&&jr(i,s)&&jr(s,i)&&(t.push(i.i,e.i,s.i),Qr(e),Qr(e.next),e=n=s),e=e.next}while(e!==n);return Ss(e)}function bm(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dm(a,o)){let l=$f(a,o);a=Ss(a,a.next),l=Ss(l,l.next),Kr(a,t,e,i,s,r,0),Kr(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function wm(n,t,e,i){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Wf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Lm(c))}s.sort(Em);for(let r=0;r<s.length;r++)e=Tm(s[r],e);return e}function Em(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Tm(n,t){const e=Am(n,t);if(!e)return t;const i=$f(e,n);return Ss(i,i.next),Ss(e,e.next)}function Am(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,a;if(mr(n,e))return e;do{if(mr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===i))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Xf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){const f=Math.abs(s-e.y)/(i-e.x);jr(e,n)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Cm(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Cm(n,t){return Re(n.prev,n,t.prev)<0&&Re(t.next,n,n.next)<0}function Rm(n,t,e,i){let s=n;do s.z===0&&(s.z=vc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Pm(s)}function Pm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function vc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Lm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Xf(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Ir(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Xf(n,t,e,i,s,r,a,o)}function Dm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Im(n,t)&&(jr(n,t)&&jr(t,n)&&Um(n,t)&&(Re(n.prev,n,t.prev)||Re(n,t.prev,t))||mr(n,t)&&Re(n.prev,n,n.next)>0&&Re(t.prev,t,t.next)>0)}function Re(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function mr(n,t){return n.x===t.x&&n.y===t.y}function qf(n,t,e,i){const s=za(Re(n,t,e)),r=za(Re(n,t,i)),a=za(Re(e,i,n)),o=za(Re(e,i,t));return!!(s!==r&&a!==o||s===0&&Ba(n,e,t)||r===0&&Ba(n,i,t)||a===0&&Ba(e,n,i)||o===0&&Ba(e,t,i))}function Ba(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function za(n){return n>0?1:n<0?-1:0}function Im(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&qf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function jr(n,t){return Re(n.prev,n,n.next)<0?Re(n,t,n.next)>=0&&Re(n,n.prev,t)>=0:Re(n,t,n.prev)<0||Re(n,n.next,t)<0}function Um(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function $f(n,t){const e=xc(n.i,n.x,n.y),i=xc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function eu(n,t,e,i){const s=xc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Qr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function xc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nm(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class Fm{static triangulate(t,e,i=2){return xm(t,e,i)}}class Qs{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Qs.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];nu(t),iu(i,t);let a=t.length;e.forEach(nu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,iu(i,e[l]);const o=Fm.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function nu(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function iu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class ta extends He{constructor(t=new mo([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new Pe(s,3)),this.setAttribute("uv",new Pe(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Om;let S,y=!1,A,T,P,L;p&&(S=p.getSpacedPoints(h),y=!0,d=!1,A=p.computeFrenetFrames(h,!1),T=new D,P=new D,L=new D),d||(m=0,u=0,g=0,_=0);const M=o.extractPoints(c);let x=M.shape;const C=M.holes;if(!Qs.isClockWise(x)){x=x.reverse();for(let I=0,G=C.length;I<G;I++){const q=C[I];Qs.isClockWise(q)&&(C[I]=q.reverse())}}function F(I){const q=10000000000000001e-36;let Z=I[0];for(let st=1;st<=I.length;st++){const nt=st%I.length,ct=I[nt],Bt=ct.x-Z.x,It=ct.y-Z.y,E=Bt*Bt+It*It,v=Math.max(Math.abs(ct.x),Math.abs(ct.y),Math.abs(Z.x),Math.abs(Z.y)),H=q*v*v;if(E<=H){I.splice(nt,1),st--;continue}Z=ct}}F(x),C.forEach(F);const V=C.length,W=x;for(let I=0;I<V;I++){const G=C[I];x=x.concat(G)}function B(I,G,q){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(G,q)}const j=x.length;function $(I,G,q){let Z,st,nt;const ct=I.x-G.x,Bt=I.y-G.y,It=q.x-I.x,E=q.y-I.y,v=ct*ct+Bt*Bt,H=ct*E-Bt*It;if(Math.abs(H)>Number.EPSILON){const J=Math.sqrt(v),it=Math.sqrt(It*It+E*E),K=G.x-Bt/J,Rt=G.y+ct/J,ut=q.x-E/it,Tt=q.y+It/it,At=((ut-K)*E-(Tt-Rt)*It)/(ct*E-Bt*It);Z=K+ct*At-I.x,st=Rt+Bt*At-I.y;const at=Z*Z+st*st;if(at<=2)return new dt(Z,st);nt=Math.sqrt(at/2)}else{let J=!1;ct>Number.EPSILON?It>Number.EPSILON&&(J=!0):ct<-Number.EPSILON?It<-Number.EPSILON&&(J=!0):Math.sign(Bt)===Math.sign(E)&&(J=!0),J?(Z=-Bt,st=ct,nt=Math.sqrt(v)):(Z=ct,st=Bt,nt=Math.sqrt(v/2))}return new dt(Z/nt,st/nt)}const rt=[];for(let I=0,G=W.length,q=G-1,Z=I+1;I<G;I++,q++,Z++)q===G&&(q=0),Z===G&&(Z=0),rt[I]=$(W[I],W[q],W[Z]);const ft=[];let _t,Ot=rt.concat();for(let I=0,G=V;I<G;I++){const q=C[I];_t=[];for(let Z=0,st=q.length,nt=st-1,ct=Z+1;Z<st;Z++,nt++,ct++)nt===st&&(nt=0),ct===st&&(ct=0),_t[Z]=$(q[Z],q[nt],q[ct]);ft.push(_t),Ot=Ot.concat(_t)}let Qt;if(m===0)Qt=Qs.triangulateShape(W,C);else{const I=[],G=[];for(let q=0;q<m;q++){const Z=q/m,st=u*Math.cos(Z*Math.PI/2),nt=g*Math.sin(Z*Math.PI/2)+_;for(let ct=0,Bt=W.length;ct<Bt;ct++){const It=B(W[ct],rt[ct],nt);Pt(It.x,It.y,-st),Z===0&&I.push(It)}for(let ct=0,Bt=V;ct<Bt;ct++){const It=C[ct];_t=ft[ct];const E=[];for(let v=0,H=It.length;v<H;v++){const J=B(It[v],_t[v],nt);Pt(J.x,J.y,-st),Z===0&&E.push(J)}Z===0&&G.push(E)}}Qt=Qs.triangulateShape(I,G)}const ae=Qt.length,te=g+_;for(let I=0;I<j;I++){const G=d?B(x[I],Ot[I],te):x[I];y?(P.copy(A.normals[0]).multiplyScalar(G.x),T.copy(A.binormals[0]).multiplyScalar(G.y),L.copy(S[0]).add(P).add(T),Pt(L.x,L.y,L.z)):Pt(G.x,G.y,0)}for(let I=1;I<=h;I++)for(let G=0;G<j;G++){const q=d?B(x[G],Ot[G],te):x[G];y?(P.copy(A.normals[I]).multiplyScalar(q.x),T.copy(A.binormals[I]).multiplyScalar(q.y),L.copy(S[I]).add(P).add(T),Pt(L.x,L.y,L.z)):Pt(q.x,q.y,f/h*I)}for(let I=m-1;I>=0;I--){const G=I/m,q=u*Math.cos(G*Math.PI/2),Z=g*Math.sin(G*Math.PI/2)+_;for(let st=0,nt=W.length;st<nt;st++){const ct=B(W[st],rt[st],Z);Pt(ct.x,ct.y,f+q)}for(let st=0,nt=C.length;st<nt;st++){const ct=C[st];_t=ft[st];for(let Bt=0,It=ct.length;Bt<It;Bt++){const E=B(ct[Bt],_t[Bt],Z);y?Pt(E.x,E.y+S[h-1].y,S[h-1].x+q):Pt(E.x,E.y,f+q)}}}Q(),et();function Q(){const I=s.length/3;if(d){let G=0,q=j*G;for(let Z=0;Z<ae;Z++){const st=Qt[Z];bt(st[2]+q,st[1]+q,st[0]+q)}G=h+m*2,q=j*G;for(let Z=0;Z<ae;Z++){const st=Qt[Z];bt(st[0]+q,st[1]+q,st[2]+q)}}else{for(let G=0;G<ae;G++){const q=Qt[G];bt(q[2],q[1],q[0])}for(let G=0;G<ae;G++){const q=Qt[G];bt(q[0]+j*h,q[1]+j*h,q[2]+j*h)}}i.addGroup(I,s.length/3-I,0)}function et(){const I=s.length/3;let G=0;yt(W,G),G+=W.length;for(let q=0,Z=C.length;q<Z;q++){const st=C[q];yt(st,G),G+=st.length}i.addGroup(I,s.length/3-I,1)}function yt(I,G){let q=I.length;for(;--q>=0;){const Z=q;let st=q-1;st<0&&(st=I.length-1);for(let nt=0,ct=h+m*2;nt<ct;nt++){const Bt=j*nt,It=j*(nt+1),E=G+Z+Bt,v=G+st+Bt,H=G+st+It,J=G+Z+It;Zt(E,v,H,J)}}}function Pt(I,G,q){l.push(I),l.push(G),l.push(q)}function bt(I,G,q){oe(I),oe(G),oe(q);const Z=s.length/3,st=w.generateTopUV(i,s,Z-3,Z-2,Z-1);R(st[0]),R(st[1]),R(st[2])}function Zt(I,G,q,Z){oe(I),oe(G),oe(Z),oe(G),oe(q),oe(Z);const st=s.length/3,nt=w.generateSideWallUV(i,s,st-6,st-3,st-2,st-1);R(nt[0]),R(nt[1]),R(nt[3]),R(nt[1]),R(nt[2]),R(nt[3])}function oe(I){s.push(l[I*3+0]),s.push(l[I*3+1]),s.push(l[I*3+2])}function R(I){r.push(I.x),r.push(I.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Bm(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];i.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new po[s.type]().fromJSON(s)),new ta(i,t.options)}}const Om={generateTopUV:function(n,t,e,i,s){const r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new dt(r,a),new dt(o,l),new dt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[s*3],u=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new dt(a,1-l),new dt(c,1-f),new dt(d,1-g),new dt(_,1-p)]:[new dt(o,1-l),new dt(h,1-f),new dt(u,1-g),new dt(m,1-p)]}};function Bm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ts extends He{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,u=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const w=p*d-a;for(let S=0;S<c;S++){const y=S*f-r;g.push(y,-w,0),_.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){const S=w+c*p,y=w+c*(p+1),A=w+1+c*(p+1),T=w+1+c*p;u.push(S,y,T),u.push(y,A,T)}this.setIndex(u),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(_,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ts(t.width,t.height,t.widthSegments,t.heightSegments)}}class pi extends He{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new D,d=new D,u=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const w=[],S=p/i;let y=0;p===0&&a===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){const T=A/e;f.x=-t*Math.cos(s+T*r)*Math.sin(a+S*o),f.y=t*Math.cos(a+S*o),f.z=t*Math.sin(s+T*r)*Math.sin(a+S*o),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),m.push(T+y,1-S),w.push(c++)}h.push(w)}for(let p=0;p<i;p++)for(let w=0;w<e;w++){const S=h[p][w+1],y=h[p][w],A=h[p+1][w],T=h[p+1][w+1];(p!==0||a>0)&&u.push(S,y,T),(p!==i-1||l<Math.PI)&&u.push(y,A,T)}this.setIndex(u),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(_,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class mi extends He{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new D,f=new D,d=new D;for(let u=0;u<=i;u++)for(let g=0;g<=s;g++){const _=g/s*r,m=u/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),o.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(u/i)}for(let u=1;u<=i;u++)for(let g=1;g<=s;g++){const _=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,w=(s+1)*u+g;a.push(_,m,w),a.push(m,p,w)}this.setIndex(a),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Kc extends He{constructor(t=new Vf(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new D,l=new D,c=new dt;let h=new D;const f=[],d=[],u=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(u,2));function _(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),w(),p()}function m(S){h=t.getPointAt(S/e,h);const y=a.normals[S],A=a.binormals[S];for(let T=0;T<=s;T++){const P=T/s*Math.PI*2,L=Math.sin(P),M=-Math.cos(P);l.x=M*y.x+L*A.x,l.y=M*y.y+L*A.y,l.z=M*y.z+L*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let S=1;S<=e;S++)for(let y=1;y<=s;y++){const A=(s+1)*(S-1)+(y-1),T=(s+1)*S+(y-1),P=(s+1)*S+y,L=(s+1)*(S-1)+y;g.push(A,T,L),g.push(T,P,L)}}function w(){for(let S=0;S<=e;S++)for(let y=0;y<=s;y++)c.x=S/e,c.y=y/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Kc(new po[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ci extends Es{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yf,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zm extends Es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class km extends Es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Yf extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Hm extends Yf{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const fl=new ye,su=new D,ru=new D;class Vm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yc,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;su.setFromMatrixPosition(t.matrixWorld),e.position.copy(su),ru.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ru),e.updateMatrixWorld(),fl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(fl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Zf extends Pf{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Gm extends Vm{constructor(){super(new Zf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wm extends Yf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new Gm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Xm extends He{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class qm extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function au(n,t,e,i){const s=$m(i);switch(e){case _f:return n*t;case Ro:return n*t/s.components*s.byteLength;case Gc:return n*t/s.components*s.byteLength;case xf:return n*t*2/s.components*s.byteLength;case Wc:return n*t*2/s.components*s.byteLength;case vf:return n*t*3/s.components*s.byteLength;case $n:return n*t*4/s.components*s.byteLength;case Xc:return n*t*4/s.components*s.byteLength;case Ja:case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ja:case Qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vl:case Wl:return Math.max(n,16)*Math.max(t,8)/4;case Hl:case Gl:return Math.max(n,8)*Math.max(t,8)/2;case Xl:case ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case jl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ec:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ac:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case oc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case lc:case cc:case hc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case uc:case fc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case dc:case pc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $m(n){switch(n){case ui:case df:return{byteLength:1,components:1};case qr:case pf:case ra:return{byteLength:2,components:1};case Hc:case Vc:return{byteLength:2,components:4};case ys:case kc:case oi:return{byteLength:4,components:1};case mf:case gf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bc);function Jf(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ym(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){const h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){const g=f[d],_=f[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,f[d]=_)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){const _=f[u];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jm=`#ifdef USE_ALPHAHASH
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
#endif`,Km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e0=`#ifdef USE_AOMAP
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
#endif`,n0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i0=`#ifdef USE_BATCHING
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
#endif`,s0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l0=`#ifdef USE_IRIDESCENCE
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
#endif`,c0=`#ifdef USE_BUMPMAP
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,v0=`#define PI 3.141592653589793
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
} // validated`,x0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,y0=`vec3 transformedNormal = objectNormal;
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
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E0="gl_FragColor = linearToOutputTexel( gl_FragColor );",T0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F0=`#ifdef USE_GRADIENTMAP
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
}`,O0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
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
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,V0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q0=`PhysicalMaterial material;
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
#endif`,$0=`struct PhysicalMaterial {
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
}`,Y0=`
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
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sg=`#if defined( USE_POINTS_UV )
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
#endif`,rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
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
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_g=`#ifdef USE_NORMALMAP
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
#endif`,vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ig=`float getShadowMask() {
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
}`,Ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,Bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`#include <common>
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
}`,e_=`#if DEPTH_PACKING == 3200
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
}`,n_=`#define DISTANCE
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
}`,i_=`#define DISTANCE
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`uniform float scale;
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
}`,o_=`uniform vec3 diffuse;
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
}`,l_=`#include <common>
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#define LAMBERT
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
}`,u_=`#define LAMBERT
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
}`,f_=`#define MATCAP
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
}`,d_=`#define MATCAP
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
}`,p_=`#define NORMAL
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
}`,m_=`#define NORMAL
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
}`,g_=`#define PHONG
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
}`,__=`#define PHONG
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
}`,v_=`#define STANDARD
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
}`,x_=`#define STANDARD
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
}`,y_=`#define TOON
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
}`,M_=`#define TOON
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
}`,S_=`uniform float size;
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
}`,b_=`uniform vec3 diffuse;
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
}`,w_=`#include <common>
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
}`,E_=`uniform vec3 color;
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
}`,T_=`uniform float rotation;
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
}`,A_=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Zm,alphahash_pars_fragment:Jm,alphamap_fragment:Km,alphamap_pars_fragment:jm,alphatest_fragment:Qm,alphatest_pars_fragment:t0,aomap_fragment:e0,aomap_pars_fragment:n0,batching_pars_vertex:i0,batching_vertex:s0,begin_vertex:r0,beginnormal_vertex:a0,bsdfs:o0,iridescence_fragment:l0,bumpmap_pars_fragment:c0,clipping_planes_fragment:h0,clipping_planes_pars_fragment:u0,clipping_planes_pars_vertex:f0,clipping_planes_vertex:d0,color_fragment:p0,color_pars_fragment:m0,color_pars_vertex:g0,color_vertex:_0,common:v0,cube_uv_reflection_fragment:x0,defaultnormal_vertex:y0,displacementmap_pars_vertex:M0,displacementmap_vertex:S0,emissivemap_fragment:b0,emissivemap_pars_fragment:w0,colorspace_fragment:E0,colorspace_pars_fragment:T0,envmap_fragment:A0,envmap_common_pars_fragment:C0,envmap_pars_fragment:R0,envmap_pars_vertex:P0,envmap_physical_pars_fragment:H0,envmap_vertex:L0,fog_vertex:D0,fog_pars_vertex:I0,fog_fragment:U0,fog_pars_fragment:N0,gradientmap_pars_fragment:F0,lightmap_pars_fragment:O0,lights_lambert_fragment:B0,lights_lambert_pars_fragment:z0,lights_pars_begin:k0,lights_toon_fragment:V0,lights_toon_pars_fragment:G0,lights_phong_fragment:W0,lights_phong_pars_fragment:X0,lights_physical_fragment:q0,lights_physical_pars_fragment:$0,lights_fragment_begin:Y0,lights_fragment_maps:Z0,lights_fragment_end:J0,logdepthbuf_fragment:K0,logdepthbuf_pars_fragment:j0,logdepthbuf_pars_vertex:Q0,logdepthbuf_vertex:tg,map_fragment:eg,map_pars_fragment:ng,map_particle_fragment:ig,map_particle_pars_fragment:sg,metalnessmap_fragment:rg,metalnessmap_pars_fragment:ag,morphinstance_vertex:og,morphcolor_vertex:lg,morphnormal_vertex:cg,morphtarget_pars_vertex:hg,morphtarget_vertex:ug,normal_fragment_begin:fg,normal_fragment_maps:dg,normal_pars_fragment:pg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:_g,clearcoat_normal_fragment_begin:vg,clearcoat_normal_fragment_maps:xg,clearcoat_pars_fragment:yg,iridescence_pars_fragment:Mg,opaque_fragment:Sg,packing:bg,premultiplied_alpha_fragment:wg,project_vertex:Eg,dithering_fragment:Tg,dithering_pars_fragment:Ag,roughnessmap_fragment:Cg,roughnessmap_pars_fragment:Rg,shadowmap_pars_fragment:Pg,shadowmap_pars_vertex:Lg,shadowmap_vertex:Dg,shadowmask_pars_fragment:Ig,skinbase_vertex:Ug,skinning_pars_vertex:Ng,skinning_vertex:Fg,skinnormal_vertex:Og,specularmap_fragment:Bg,specularmap_pars_fragment:zg,tonemapping_fragment:kg,tonemapping_pars_fragment:Hg,transmission_fragment:Vg,transmission_pars_fragment:Gg,uv_pars_fragment:Wg,uv_pars_vertex:Xg,uv_vertex:qg,worldpos_vertex:$g,background_vert:Yg,background_frag:Zg,backgroundCube_vert:Jg,backgroundCube_frag:Kg,cube_vert:jg,cube_frag:Qg,depth_vert:t_,depth_frag:e_,distanceRGBA_vert:n_,distanceRGBA_frag:i_,equirect_vert:s_,equirect_frag:r_,linedashed_vert:a_,linedashed_frag:o_,meshbasic_vert:l_,meshbasic_frag:c_,meshlambert_vert:h_,meshlambert_frag:u_,meshmatcap_vert:f_,meshmatcap_frag:d_,meshnormal_vert:p_,meshnormal_frag:m_,meshphong_vert:g_,meshphong_frag:__,meshphysical_vert:v_,meshphysical_frag:x_,meshtoon_vert:y_,meshtoon_frag:M_,points_vert:S_,points_frag:b_,shadow_vert:w_,shadow_frag:E_,sprite_vert:T_,sprite_frag:A_},mt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},ni={basic:{uniforms:fn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:fn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:fn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:fn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:fn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:fn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:fn([mt.points,mt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:fn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:fn([mt.common,mt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:fn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:fn([mt.sprite,mt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:fn([mt.common,mt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:fn([mt.lights,mt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};ni.physical={uniforms:fn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const ka={r:0,b:0,g:0},rs=new Jn,C_=new ye;function R_(n,t,e,i,s,r,a){const o=new jt(0);let l=r===!0?0:1,c,h,f=null,d=0,u=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?e:t).get(y)),y}function _(S){let y=!1;const A=g(S);A===null?p(o,l):A&&A.isColor&&(p(A,1),y=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,y){const A=g(y);A&&(A.isCubeTexture||A.mapping===Co)?(h===void 0&&(h=new Ht(new Ui(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:pr(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),rs.copy(y.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(C_.makeRotationFromEuler(rs)),h.material.toneMapped=he.getTransfer(A.colorSpace)!==ge,(f!==A||d!==A.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=A,d=A.version,u=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Ht(new Ts(2,2),new fi({name:"BackgroundMaterial",uniforms:pr(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=he.getTransfer(A.colorSpace)!==ge,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||d!==A.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=A,d=A.version,u=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,y){S.getRGB(ka,Rf(n)),i.buffers.color.setClear(ka.r,ka.g,ka.b,y,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,y=1){o.set(S),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:_,addToRenderList:m,dispose:w}}function P_(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(x,C,O,F,V){let W=!1;const B=f(F,O,C);r!==B&&(r=B,c(r.object)),W=u(x,F,O,V),W&&g(x,F,O,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,y(x,C,O,F),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function h(x){return n.deleteVertexArray(x)}function f(x,C,O){const F=O.wireframe===!0;let V=i[x.id];V===void 0&&(V={},i[x.id]=V);let W=V[C.id];W===void 0&&(W={},V[C.id]=W);let B=W[F];return B===void 0&&(B=d(l()),W[F]=B),B}function d(x){const C=[],O=[],F=[];for(let V=0;V<e;V++)C[V]=0,O[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:F,object:x,attributes:{},index:null}}function u(x,C,O,F){const V=r.attributes,W=C.attributes;let B=0;const j=O.getAttributes();for(const $ in j)if(j[$].location>=0){const ft=V[$];let _t=W[$];if(_t===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(_t=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(_t=x.instanceColor)),ft===void 0||ft.attribute!==_t||_t&&ft.data!==_t.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function g(x,C,O,F){const V={},W=C.attributes;let B=0;const j=O.getAttributes();for(const $ in j)if(j[$].location>=0){let ft=W[$];ft===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(ft=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(ft=x.instanceColor));const _t={};_t.attribute=ft,ft&&ft.data&&(_t.data=ft.data),V[$]=_t,B++}r.attributes=V,r.attributesNum=B,r.index=F}function _(){const x=r.newAttributes;for(let C=0,O=x.length;C<O;C++)x[C]=0}function m(x){p(x,0)}function p(x,C){const O=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;O[x]=1,F[x]===0&&(n.enableVertexAttribArray(x),F[x]=1),V[x]!==C&&(n.vertexAttribDivisor(x,C),V[x]=C)}function w(){const x=r.newAttributes,C=r.enabledAttributes;for(let O=0,F=C.length;O<F;O++)C[O]!==x[O]&&(n.disableVertexAttribArray(O),C[O]=0)}function S(x,C,O,F,V,W,B){B===!0?n.vertexAttribIPointer(x,C,O,V,W):n.vertexAttribPointer(x,C,O,F,V,W)}function y(x,C,O,F){_();const V=F.attributes,W=O.getAttributes(),B=C.defaultAttributeValues;for(const j in W){const $=W[j];if($.location>=0){let rt=V[j];if(rt===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(rt=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(rt=x.instanceColor)),rt!==void 0){const ft=rt.normalized,_t=rt.itemSize,Ot=t.get(rt);if(Ot===void 0)continue;const Qt=Ot.buffer,ae=Ot.type,te=Ot.bytesPerElement,Q=ae===n.INT||ae===n.UNSIGNED_INT||rt.gpuType===kc;if(rt.isInterleavedBufferAttribute){const et=rt.data,yt=et.stride,Pt=rt.offset;if(et.isInstancedInterleavedBuffer){for(let bt=0;bt<$.locationSize;bt++)p($.location+bt,et.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let bt=0;bt<$.locationSize;bt++)m($.location+bt);n.bindBuffer(n.ARRAY_BUFFER,Qt);for(let bt=0;bt<$.locationSize;bt++)S($.location+bt,_t/$.locationSize,ae,ft,yt*te,(Pt+_t/$.locationSize*bt)*te,Q)}else{if(rt.isInstancedBufferAttribute){for(let et=0;et<$.locationSize;et++)p($.location+et,rt.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let et=0;et<$.locationSize;et++)m($.location+et);n.bindBuffer(n.ARRAY_BUFFER,Qt);for(let et=0;et<$.locationSize;et++)S($.location+et,_t/$.locationSize,ae,ft,_t*te,_t/$.locationSize*et*te,Q)}}else if(B!==void 0){const ft=B[j];if(ft!==void 0)switch(ft.length){case 2:n.vertexAttrib2fv($.location,ft);break;case 3:n.vertexAttrib3fv($.location,ft);break;case 4:n.vertexAttrib4fv($.location,ft);break;default:n.vertexAttrib1fv($.location,ft)}}}}w()}function A(){L();for(const x in i){const C=i[x];for(const O in C){const F=C[O];for(const V in F)h(F[V].object),delete F[V];delete C[O]}delete i[x]}}function T(x){if(i[x.id]===void 0)return;const C=i[x.id];for(const O in C){const F=C[O];for(const V in F)h(F[V].object),delete F[V];delete C[O]}delete i[x.id]}function P(x){for(const C in i){const O=i[C];if(O[x.id]===void 0)continue;const F=O[x.id];for(const V in F)h(F[V].object),delete F[V];delete O[x.id]}}function L(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function L_(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];e.update(u,i,1)}function l(c,h,f,d){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,f);let g=0;for(let _=0;_<f;_++)g+=h[_]*d[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function D_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==$n&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const L=P===ra&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==ui&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==oi&&!L)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:A,maxSamples:T}}function I_(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new ls,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){const g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const w=r?0:i,S=w*4;let y=p.clippingState||null;l.value=y,y=h(g,d,S,u);for(let A=0;A!==S;++A)y[A]=e[A];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,g){const _=f!==null?f.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=u+_*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,y=u;S!==_;++S,y+=4)a.copy(f[S]).applyMatrix4(w,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function U_(n){let t=new WeakMap;function e(a,o){return o===Bl?a.mapping=ur:o===zl&&(a.mapping=fr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Bl||o===zl)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Kp(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const tr=4,ou=[.125,.215,.35,.446,.526,.582],ms=20,dl=new Zf,lu=new jt;let pl=null,ml=0,gl=0,_l=!1;const cs=(1+Math.sqrt(5))/2,Ys=1/cs,cu=[new D(-cs,Ys,0),new D(cs,Ys,0),new D(-Ys,0,cs),new D(Ys,0,cs),new D(0,cs,-Ys),new D(0,cs,Ys),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],N_=new D;class hu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=N_}=r;pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),_l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pl,ml,gl),this._renderer.xr.enabled=_l,t.scissorTest=!1,Ha(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ur||t.mapping===fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),_l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:ra,format:$n,colorSpace:dr,depthBuffer:!1},s=uu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uu(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=F_(r)),this._blurMaterial=O_(r,t,e)}return s}_compileMaterial(t){const e=new Ht(this._lodPlanes[0],t);this._renderer.compile(e,dl)}_sceneToCubeUV(t,e,i,s,r){const l=new In(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(lu),f.toneMapping=Yi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const _=new Yn({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),m=new Ht(new Ui,_);let p=!1;const w=t.background;w?w.isColor&&(_.color.copy(w),t.background=null,p=!0):(_.color.copy(lu),p=!0);for(let S=0;S<6;S++){const y=S%3;y===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):y===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));const A=this._cubeSize;Ha(s,y*A,S>2?A:0,A,A),f.setRenderTarget(s),p&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=w}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===ur||t.mapping===fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=du()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fu());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ht(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Ha(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,dl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=cu[(s-r-1)%cu.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Ht(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*ms-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ms;m>ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ms}`);const p=[];let w=0;for(let P=0;P<ms;++P){const L=P/_,M=Math.exp(-L*L/2);p.push(M),P===0?w+=M:P<m&&(w+=2*M)}for(let P=0;P<p.length;P++)p[P]=p[P]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;const y=this._sizeLods[s],A=3*y*(s>S-tr?s-S+tr:0),T=4*(this._cubeSize-y);Ha(e,A,T,3*y,2*y),l.setRenderTarget(e),l.render(f,dl)}}function F_(n){const t=[],e=[],i=[];let s=n;const r=n-tr+1+ou.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-tr?l=ou[a-n+tr-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,_=3,m=2,p=1,w=new Float32Array(_*g*u),S=new Float32Array(m*g*u),y=new Float32Array(p*g*u);for(let T=0;T<u;T++){const P=T%3*2/3-1,L=T>2?0:-1,M=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];w.set(M,_*g*T),S.set(d,m*g*T);const x=[T,T,T,T,T,T];y.set(x,p*g*T)}const A=new He;A.setAttribute("position",new Ce(w,_)),A.setAttribute("uv",new Ce(S,m)),A.setAttribute("faceIndex",new Ce(y,p)),t.push(A),s>tr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function uu(n,t,e){const i=new Ms(n,t,e);return i.texture.mapping=Co,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ha(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function O_(n,t,e){const i=new Float32Array(ms),s=new D(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:ms,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jc(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function fu(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function du(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function B_(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Bl||l===zl,h=l===ur||l===fr;if(c||h){let f=t.get(o);const d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new hu(n)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const u=o.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new hu(n)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function z_(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Jr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function k_(n,t,e,i){const s={},r=new WeakMap;function a(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const u=r.get(d);u&&(t.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(f){const d=f.attributes;for(const u in d)t.update(d[u],n.ARRAY_BUFFER)}function c(f){const d=[],u=f.index,g=f.attributes.position;let _=0;if(u!==null){const w=u.array;_=u.version;for(let S=0,y=w.length;S<y;S+=3){const A=w[S+0],T=w[S+1],P=w[S+2];d.push(A,T,T,P,P,A)}}else if(g!==void 0){const w=g.array;_=g.version;for(let S=0,y=w.length/3-1;S<y;S+=3){const A=S+0,T=S+1,P=S+2;d.push(A,T,T,P,P,A)}}else return;const m=new(Sf(d)?Cf:Af)(d,1);m.version=_;const p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){const d=r.get(f);if(d){const u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function H_(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,d*a,g),e.update(u,i,g))}function h(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,i,1)}function f(d,u,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,u[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,r,d,0,_,0,g);let p=0;for(let w=0;w<g;w++)p+=u[w]*_[w];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function V_(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function G_(n,t,e){const i=new WeakMap,s=new Ie;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==f){let x=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",x)};var u=x;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let A=o.attributes.position.count*y,T=1;A>t.maxTextureSize&&(T=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const P=new Float32Array(A*T*4*f),L=new bf(P,A,T,f);L.type=oi,L.needsUpdate=!0;const M=y*4;for(let C=0;C<f;C++){const O=p[C],F=w[C],V=S[C],W=A*T*4*C;for(let B=0;B<O.count;B++){const j=B*M;g===!0&&(s.fromBufferAttribute(O,B),P[W+j+0]=s.x,P[W+j+1]=s.y,P[W+j+2]=s.z,P[W+j+3]=0),_===!0&&(s.fromBufferAttribute(F,B),P[W+j+4]=s.x,P[W+j+5]=s.y,P[W+j+6]=s.z,P[W+j+7]=0),m===!0&&(s.fromBufferAttribute(V,B),P[W+j+8]=s.x,P[W+j+9]=s.y,P[W+j+10]=s.z,P[W+j+11]=V.itemSize===4?s.w:1)}}d={count:f,texture:L,size:new dt(A,T)},i.set(o,d),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function W_(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Kf=new on,pu=new Ff(1,1),jf=new bf,Qf=new Up,td=new Lf,mu=[],gu=[],_u=new Float32Array(16),vu=new Float32Array(9),xu=new Float32Array(4);function yr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=mu[s];if(r===void 0&&(r=new Float32Array(s),mu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ge(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Po(n,t){let e=gu[t];e===void 0&&(e=new Int32Array(t),gu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function X_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function q_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function $_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function Y_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function Z_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;xu.set(i),n.uniformMatrix2fv(this.addr,!1,xu),We(e,i)}}function J_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;vu.set(i),n.uniformMatrix3fv(this.addr,!1,vu),We(e,i)}}function K_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;_u.set(i),n.uniformMatrix4fv(this.addr,!1,_u),We(e,i)}}function j_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Q_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function tv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function ev(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function nv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function iv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function sv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function rv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function av(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(pu.compareFunction=Mf,r=pu):r=Kf,e.setTexture2D(t||r,s)}function ov(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Qf,s)}function lv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||td,s)}function cv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||jf,s)}function hv(n){switch(n){case 5126:return X_;case 35664:return q_;case 35665:return $_;case 35666:return Y_;case 35674:return Z_;case 35675:return J_;case 35676:return K_;case 5124:case 35670:return j_;case 35667:case 35671:return Q_;case 35668:case 35672:return tv;case 35669:case 35673:return ev;case 5125:return nv;case 36294:return iv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return cv}}function uv(n,t){n.uniform1fv(this.addr,t)}function fv(n,t){const e=yr(t,this.size,2);n.uniform2fv(this.addr,e)}function dv(n,t){const e=yr(t,this.size,3);n.uniform3fv(this.addr,e)}function pv(n,t){const e=yr(t,this.size,4);n.uniform4fv(this.addr,e)}function mv(n,t){const e=yr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function gv(n,t){const e=yr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function _v(n,t){const e=yr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function vv(n,t){n.uniform1iv(this.addr,t)}function xv(n,t){n.uniform2iv(this.addr,t)}function yv(n,t){n.uniform3iv(this.addr,t)}function Mv(n,t){n.uniform4iv(this.addr,t)}function Sv(n,t){n.uniform1uiv(this.addr,t)}function bv(n,t){n.uniform2uiv(this.addr,t)}function wv(n,t){n.uniform3uiv(this.addr,t)}function Ev(n,t){n.uniform4uiv(this.addr,t)}function Tv(n,t,e){const i=this.cache,s=t.length,r=Po(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Kf,r[a])}function Av(n,t,e){const i=this.cache,s=t.length,r=Po(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Qf,r[a])}function Cv(n,t,e){const i=this.cache,s=t.length,r=Po(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||td,r[a])}function Rv(n,t,e){const i=this.cache,s=t.length,r=Po(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||jf,r[a])}function Pv(n){switch(n){case 5126:return uv;case 35664:return fv;case 35665:return dv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return _v;case 5124:case 35670:return vv;case 35667:case 35671:return xv;case 35668:case 35672:return yv;case 35669:case 35673:return Mv;case 5125:return Sv;case 36294:return bv;case 36295:return wv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Rv}}class Lv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=hv(e.type)}}class Dv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pv(e.type)}}class Iv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const vl=/(\w+)(\])?(\[|\.)?/g;function yu(n,t){n.seq.push(t),n.map[t.id]=t}function Uv(n,t,e){const i=n.name,s=i.length;for(vl.lastIndex=0;;){const r=vl.exec(i),a=vl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){yu(e,c===void 0?new Lv(o,n,t):new Dv(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new Iv(o),yu(e,f)),e=f}}}class to{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Uv(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Mu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Nv=37297;let Fv=0;function Ov(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Su=new Yt;function Bv(n){he._getMatrix(Su,he.workingColorSpace,n);const t=`mat3( ${Su.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case co:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function bu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ov(n.getShaderSource(t),o)}else return r}function zv(n,t){const e=Bv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function kv(n,t){let e;switch(t){case cp:e="Linear";break;case hp:e="Reinhard";break;case up:e="Cineon";break;case fp:e="ACESFilmic";break;case pp:e="AgX";break;case uf:e="Neutral";break;case dp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Va=new D;function Hv(){he.getLuminanceCoefficients(Va);const n=Va.x.toFixed(4),t=Va.y.toFixed(4),e=Va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function Gv(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Wv(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ur(n){return n!==""}function wu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Eu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(n){return n.replace(Xv,$v)}const qv=new Map;function $v(n,t){let e=Jt[t];if(e===void 0){const i=qv.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return yc(e)}const Yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tu(n){return n.replace(Yv,Zv)}function Zv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Au(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Jv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===lf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===cf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ai&&(t="SHADOWMAP_TYPE_VSM"),t}function Kv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ur:case fr:t="ENVMAP_TYPE_CUBE";break;case Co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===fr&&(t="ENVMAP_MODE_REFRACTION"),t}function Qv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zc:t="ENVMAP_BLENDING_MULTIPLY";break;case op:t="ENVMAP_BLENDING_MIX";break;case lp:t="ENVMAP_BLENDING_ADD";break}return t}function tx(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ex(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Jv(e),c=Kv(e),h=jv(e),f=Qv(e),d=tx(e),u=Vv(e),g=Gv(r),_=s.createProgram();let m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ur).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ur).join(`
`),p.length>0&&(p+=`
`)):(m=[Au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),p=[Au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Yi?kv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,zv("linearToOutputTexel",e.outputColorSpace),Hv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ur).join(`
`)),a=yc(a),a=wu(a,e),a=Eu(a,e),o=yc(o),o=wu(o,e),o=Eu(o,e),a=Tu(a),o=Tu(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=w+m+a,y=w+p+o,A=Mu(s,s.VERTEX_SHADER,S),T=Mu(s,s.FRAGMENT_SHADER,y);s.attachShader(_,A),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(C){if(n.debug.checkShaderErrors){const O=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(A)||"",V=s.getShaderInfoLog(T)||"",W=O.trim(),B=F.trim(),j=V.trim();let $=!0,rt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,A,T);else{const ft=bu(s,A,"vertex"),_t=bu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+ft+`
`+_t)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(B===""||j==="")&&(rt=!1);rt&&(C.diagnostics={runnable:$,programLog:W,vertexShader:{log:B,prefix:m},fragmentShader:{log:j,prefix:p}})}s.deleteShader(A),s.deleteShader(T),L=new to(s,_),M=Wv(s,_)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,Nv)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=T,this}let nx=0;class ix{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new sx(t),e.set(t,i)),i}}class sx{constructor(t){this.id=nx++,this.code=t,this.usedTimes=0}}function rx(n,t,e,i,s,r,a){const o=new Ef,l=new ix,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let u=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,x,C,O,F){const V=O.fog,W=F.geometry,B=M.isMeshStandardMaterial?O.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||B),$=j&&j.mapping===Co?j.image.height:null,rt=g[M.type];M.precision!==null&&(u=s.getMaxPrecision(M.precision),u!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));const ft=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_t=ft!==void 0?ft.length:0;let Ot=0;W.morphAttributes.position!==void 0&&(Ot=1),W.morphAttributes.normal!==void 0&&(Ot=2),W.morphAttributes.color!==void 0&&(Ot=3);let Qt,ae,te,Q;if(rt){const fe=ni[rt];Qt=fe.vertexShader,ae=fe.fragmentShader}else Qt=M.vertexShader,ae=M.fragmentShader,l.update(M),te=l.getVertexShaderID(M),Q=l.getFragmentShaderID(M);const et=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),Pt=F.isInstancedMesh===!0,bt=F.isBatchedMesh===!0,Zt=!!M.map,oe=!!M.matcap,R=!!j,I=!!M.aoMap,G=!!M.lightMap,q=!!M.bumpMap,Z=!!M.normalMap,st=!!M.displacementMap,nt=!!M.emissiveMap,ct=!!M.metalnessMap,Bt=!!M.roughnessMap,It=M.anisotropy>0,E=M.clearcoat>0,v=M.dispersion>0,H=M.iridescence>0,J=M.sheen>0,it=M.transmission>0,K=It&&!!M.anisotropyMap,Rt=E&&!!M.clearcoatMap,ut=E&&!!M.clearcoatNormalMap,Tt=E&&!!M.clearcoatRoughnessMap,At=H&&!!M.iridescenceMap,at=H&&!!M.iridescenceThicknessMap,xt=J&&!!M.sheenColorMap,Vt=J&&!!M.sheenRoughnessMap,Lt=!!M.specularMap,gt=!!M.specularColorMap,$t=!!M.specularIntensityMap,N=it&&!!M.transmissionMap,ht=it&&!!M.thicknessMap,pt=!!M.gradientMap,wt=!!M.alphaMap,ot=M.alphaTest>0,tt=!!M.alphaHash,Ct=!!M.extensions;let Xt=Yi;M.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Xt=n.toneMapping);const Se={shaderID:rt,shaderType:M.type,shaderName:M.name,vertexShader:Qt,fragmentShader:ae,defines:M.defines,customVertexShaderID:te,customFragmentShaderID:Q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:bt,batchingColor:bt&&F._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&F.instanceColor!==null,instancingMorph:Pt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:dr,alphaToCoverage:!!M.alphaToCoverage,map:Zt,matcap:oe,envMap:R,envMapMode:R&&j.mapping,envMapCubeUVHeight:$,aoMap:I,lightMap:G,bumpMap:q,normalMap:Z,displacementMap:d&&st,emissiveMap:nt,normalMapObjectSpace:Z&&M.normalMapType===vp,normalMapTangentSpace:Z&&M.normalMapType===yf,metalnessMap:ct,roughnessMap:Bt,anisotropy:It,anisotropyMap:K,clearcoat:E,clearcoatMap:Rt,clearcoatNormalMap:ut,clearcoatRoughnessMap:Tt,dispersion:v,iridescence:H,iridescenceMap:At,iridescenceThicknessMap:at,sheen:J,sheenColorMap:xt,sheenRoughnessMap:Vt,specularMap:Lt,specularColorMap:gt,specularIntensityMap:$t,transmission:it,transmissionMap:N,thicknessMap:ht,gradientMap:pt,opaque:M.transparent===!1&&M.blending===ir&&M.alphaToCoverage===!1,alphaMap:wt,alphaTest:ot,alphaHash:tt,combine:M.combine,mapUv:Zt&&_(M.map.channel),aoMapUv:I&&_(M.aoMap.channel),lightMapUv:G&&_(M.lightMap.channel),bumpMapUv:q&&_(M.bumpMap.channel),normalMapUv:Z&&_(M.normalMap.channel),displacementMapUv:st&&_(M.displacementMap.channel),emissiveMapUv:nt&&_(M.emissiveMap.channel),metalnessMapUv:ct&&_(M.metalnessMap.channel),roughnessMapUv:Bt&&_(M.roughnessMap.channel),anisotropyMapUv:K&&_(M.anisotropyMap.channel),clearcoatMapUv:Rt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ut&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:at&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&_(M.sheenRoughnessMap.channel),specularMapUv:Lt&&_(M.specularMap.channel),specularColorMapUv:gt&&_(M.specularColorMap.channel),specularIntensityMapUv:$t&&_(M.specularIntensityMap.channel),transmissionMapUv:N&&_(M.transmissionMap.channel),thicknessMapUv:ht&&_(M.thicknessMap.channel),alphaMapUv:wt&&_(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Z||It),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!W.attributes.uv&&(Zt||wt),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:yt,skinning:F.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Ot,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xt,decodeVideoTexture:Zt&&M.map.isVideoTexture===!0&&he.getTransfer(M.map.colorSpace)===ge,decodeVideoTextureEmissive:nt&&M.emissiveMap.isVideoTexture===!0&&he.getTransfer(M.emissiveMap.colorSpace)===ge,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Wn,flipSided:M.side===gn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ct&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&M.extensions.multiDraw===!0||bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function p(M){const x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)x.push(C),x.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(w(x,M),S(x,M),x.push(n.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function w(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function S(M,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){const x=g[M.type];let C;if(x){const O=ni[x];C=$p.clone(O.uniforms)}else C=M.uniforms;return C}function A(M,x){let C;for(let O=0,F=h.length;O<F;O++){const V=h[O];if(V.cacheKey===x){C=V,++C.usedTimes;break}}return C===void 0&&(C=new ex(n,x,M,r),h.push(C)),C}function T(M){if(--M.usedTimes===0){const x=h.indexOf(M);h[x]=h[h.length-1],h.pop(),M.destroy()}}function P(M){l.remove(M)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:L}}function ax(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ox(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Cu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ru(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f,d,u,g,_,m){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},n[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=_,p.group=m),t++,p}function o(f,d,u,g,_,m){const p=a(f,d,u,g,_,m);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(f,d,u,g,_,m){const p=a(f,d,u,g,_,m);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||ox),i.length>1&&i.sort(d||Cu),s.length>1&&s.sort(d||Cu)}function h(){for(let f=t,d=n.length;f<d;f++){const u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function lx(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Ru,n.set(i,[a])):s>=r.length?(a=new Ru,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function cx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new jt};break;case"SpotLight":e={position:new D,direction:new D,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function hx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let ux=0;function fx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function dx(n){const t=new cx,e=hx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const s=new D,r=new ye,a=new ye;function o(c){let h=0,f=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let u=0,g=0,_=0,m=0,p=0,w=0,S=0,y=0,A=0,T=0,P=0;c.sort(fx);for(let M=0,x=c.length;M<x;M++){const C=c[M],O=C.color,F=C.intensity,V=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=O.r*F,f+=O.g*F,d+=O.b*F;else if(C.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(C.sh.coefficients[B],F);P++}else if(C.isDirectionalLight){const B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const j=C.shadow,$=e.get(C);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize=j.mapSize,i.directionalShadow[u]=$,i.directionalShadowMap[u]=W,i.directionalShadowMatrix[u]=C.shadow.matrix,w++}i.directional[u]=B,u++}else if(C.isSpotLight){const B=t.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(O).multiplyScalar(F),B.distance=V,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,i.spot[_]=B;const j=C.shadow;if(C.map&&(i.spotLightMap[A]=C.map,A++,j.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[_]=j.matrix,C.castShadow){const $=e.get(C);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize=j.mapSize,i.spotShadow[_]=$,i.spotShadowMap[_]=W,y++}_++}else if(C.isRectAreaLight){const B=t.get(C);B.color.copy(O).multiplyScalar(F),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=B,m++}else if(C.isPointLight){const B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){const j=C.shadow,$=e.get(C);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize=j.mapSize,$.shadowCameraNear=j.camera.near,$.shadowCameraFar=j.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=C.shadow.matrix,S++}i.point[g]=B,g++}else if(C.isHemisphereLight){const B=t.get(C);B.skyColor.copy(C.color).multiplyScalar(F),B.groundColor.copy(C.groundColor).multiplyScalar(F),i.hemi[p]=B,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;const L=i.hash;(L.directionalLength!==u||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==w||L.numPointShadows!==S||L.numSpotShadows!==y||L.numSpotMaps!==A||L.numLightProbes!==P)&&(i.directional.length=u,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=y+A-T,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=P,L.directionalLength=u,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=w,L.numPointShadows=S,L.numSpotShadows=y,L.numSpotMaps=A,L.numLightProbes=P,i.version=ux++)}function l(c,h){let f=0,d=0,u=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const S=c[p];if(S.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(S.isSpotLight){const y=i.spot[u];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(S.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function Pu(n){const t=new dx(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function px(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Pu(n),t.set(s,[o])):r>=a.length?(o=new Pu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gx=`uniform sampler2D shadow_pass;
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
}`;function _x(n,t,e){let i=new Yc;const s=new dt,r=new dt,a=new Ie,o=new zm({depthPacking:_p}),l=new km,c={},h=e.maxTextureSize,f={[Zi]:gn,[gn]:Zi,[Wn]:Wn},d=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:mx,fragmentShader:gx}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const g=new He;g.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ht(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lf;let p=this.type;this.render=function(T,P,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const M=n.getRenderTarget(),x=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),O=n.state;O.setBlending($i),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const F=p!==Ai&&this.type===Ai,V=p===Ai&&this.type!==Ai;for(let W=0,B=T.length;W<B;W++){const j=T[W],$=j.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const rt=$.getFrameExtents();if(s.multiply(rt),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,$.mapSize.y=r.y)),$.map===null||F===!0||V===!0){const _t=this.type!==Ai?{minFilter:Cn,magFilter:Cn}:{};$.map!==null&&$.map.dispose(),$.map=new Ms(s.x,s.y,_t),$.map.texture.name=j.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();const ft=$.getViewportCount();for(let _t=0;_t<ft;_t++){const Ot=$.getViewport(_t);a.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),O.viewport(a),$.updateMatrices(j,_t),i=$.getFrustum(),y(P,L,$.camera,j,this.type)}$.isPointLightShadow!==!0&&this.type===Ai&&w($,L),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,x,C)};function w(T,P){const L=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ms(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(P,null,L,d,_,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(P,null,L,u,_,null)}function S(T,P,L,M){let x=null;const C=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)x=C;else if(x=L.isPointLight===!0?l:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const O=x.uuid,F=P.uuid;let V=c[O];V===void 0&&(V={},c[O]=V);let W=V[F];W===void 0&&(W=x.clone(),V[F]=W,P.addEventListener("dispose",A)),x=W}if(x.visible=P.visible,x.wireframe=P.wireframe,M===Ai?x.side=P.shadowSide!==null?P.shadowSide:P.side:x.side=P.shadowSide!==null?P.shadowSide:f[P.side],x.alphaMap=P.alphaMap,x.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,x.map=P.map,x.clipShadows=P.clipShadows,x.clippingPlanes=P.clippingPlanes,x.clipIntersection=P.clipIntersection,x.displacementMap=P.displacementMap,x.displacementScale=P.displacementScale,x.displacementBias=P.displacementBias,x.wireframeLinewidth=P.wireframeLinewidth,x.linewidth=P.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const O=n.properties.get(x);O.light=L}return x}function y(T,P,L,M,x){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===Ai)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);const F=t.update(T),V=T.material;if(Array.isArray(V)){const W=F.groups;for(let B=0,j=W.length;B<j;B++){const $=W[B],rt=V[$.materialIndex];if(rt&&rt.visible){const ft=S(T,rt,M,x);T.onBeforeShadow(n,T,P,L,F,ft,$),n.renderBufferDirect(L,null,F,ft,T,$),T.onAfterShadow(n,T,P,L,F,ft,$)}}}else if(V.visible){const W=S(T,V,M,x);T.onBeforeShadow(n,T,P,L,F,W,null),n.renderBufferDirect(L,null,F,W,T,null),T.onAfterShadow(n,T,P,L,F,W,null)}}const O=T.children;for(let F=0,V=O.length;F<V;F++)y(O[F],P,L,M,x)}function A(T){T.target.removeEventListener("dispose",A);for(const L in c){const M=c[L],x=T.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}const vx={[Ll]:Dl,[Il]:Fl,[Ul]:Ol,[hr]:Nl,[Dl]:Ll,[Fl]:Il,[Ol]:Ul,[Nl]:hr};function xx(n,t){function e(){let N=!1;const ht=new Ie;let pt=null;const wt=new Ie(0,0,0,0);return{setMask:function(ot){pt!==ot&&!N&&(n.colorMask(ot,ot,ot,ot),pt=ot)},setLocked:function(ot){N=ot},setClear:function(ot,tt,Ct,Xt,Se){Se===!0&&(ot*=Xt,tt*=Xt,Ct*=Xt),ht.set(ot,tt,Ct,Xt),wt.equals(ht)===!1&&(n.clearColor(ot,tt,Ct,Xt),wt.copy(ht))},reset:function(){N=!1,pt=null,wt.set(-1,0,0,0)}}}function i(){let N=!1,ht=!1,pt=null,wt=null,ot=null;return{setReversed:function(tt){if(ht!==tt){const Ct=t.get("EXT_clip_control");tt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),ht=tt;const Xt=ot;ot=null,this.setClear(Xt)}},getReversed:function(){return ht},setTest:function(tt){tt?et(n.DEPTH_TEST):yt(n.DEPTH_TEST)},setMask:function(tt){pt!==tt&&!N&&(n.depthMask(tt),pt=tt)},setFunc:function(tt){if(ht&&(tt=vx[tt]),wt!==tt){switch(tt){case Ll:n.depthFunc(n.NEVER);break;case Dl:n.depthFunc(n.ALWAYS);break;case Il:n.depthFunc(n.LESS);break;case hr:n.depthFunc(n.LEQUAL);break;case Ul:n.depthFunc(n.EQUAL);break;case Nl:n.depthFunc(n.GEQUAL);break;case Fl:n.depthFunc(n.GREATER);break;case Ol:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}wt=tt}},setLocked:function(tt){N=tt},setClear:function(tt){ot!==tt&&(ht&&(tt=1-tt),n.clearDepth(tt),ot=tt)},reset:function(){N=!1,pt=null,wt=null,ot=null,ht=!1}}}function s(){let N=!1,ht=null,pt=null,wt=null,ot=null,tt=null,Ct=null,Xt=null,Se=null;return{setTest:function(fe){N||(fe?et(n.STENCIL_TEST):yt(n.STENCIL_TEST))},setMask:function(fe){ht!==fe&&!N&&(n.stencilMask(fe),ht=fe)},setFunc:function(fe,xi,jn){(pt!==fe||wt!==xi||ot!==jn)&&(n.stencilFunc(fe,xi,jn),pt=fe,wt=xi,ot=jn)},setOp:function(fe,xi,jn){(tt!==fe||Ct!==xi||Xt!==jn)&&(n.stencilOp(fe,xi,jn),tt=fe,Ct=xi,Xt=jn)},setLocked:function(fe){N=fe},setClear:function(fe){Se!==fe&&(n.clearStencil(fe),Se=fe)},reset:function(){N=!1,ht=null,pt=null,wt=null,ot=null,tt=null,Ct=null,Xt=null,Se=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},f={},d=new WeakMap,u=[],g=null,_=!1,m=null,p=null,w=null,S=null,y=null,A=null,T=null,P=new jt(0,0,0),L=0,M=!1,x=null,C=null,O=null,F=null,V=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,j=0;const $=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec($)[1]),B=j>=1):$.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),B=j>=2);let rt=null,ft={};const _t=n.getParameter(n.SCISSOR_BOX),Ot=n.getParameter(n.VIEWPORT),Qt=new Ie().fromArray(_t),ae=new Ie().fromArray(Ot);function te(N,ht,pt,wt){const ot=new Uint8Array(4),tt=n.createTexture();n.bindTexture(N,tt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ct=0;Ct<pt;Ct++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ht,0,n.RGBA,1,1,wt,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(ht+Ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return tt}const Q={};Q[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(n.DEPTH_TEST),a.setFunc(hr),q(!1),Z(bh),et(n.CULL_FACE),I($i);function et(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function yt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Pt(N,ht){return f[N]!==ht?(n.bindFramebuffer(N,ht),f[N]=ht,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ht),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ht),!0):!1}function bt(N,ht){let pt=u,wt=!1;if(N){pt=d.get(ht),pt===void 0&&(pt=[],d.set(ht,pt));const ot=N.textures;if(pt.length!==ot.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let tt=0,Ct=ot.length;tt<Ct;tt++)pt[tt]=n.COLOR_ATTACHMENT0+tt;pt.length=ot.length,wt=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,wt=!0);wt&&n.drawBuffers(pt)}function Zt(N){return g!==N?(n.useProgram(N),g=N,!0):!1}const oe={[ps]:n.FUNC_ADD,[qd]:n.FUNC_SUBTRACT,[$d]:n.FUNC_REVERSE_SUBTRACT};oe[Yd]=n.MIN,oe[Zd]=n.MAX;const R={[Al]:n.ZERO,[Cl]:n.ONE,[Jd]:n.SRC_COLOR,[Rl]:n.SRC_ALPHA,[np]:n.SRC_ALPHA_SATURATE,[tp]:n.DST_COLOR,[jd]:n.DST_ALPHA,[Kd]:n.ONE_MINUS_SRC_COLOR,[Pl]:n.ONE_MINUS_SRC_ALPHA,[ep]:n.ONE_MINUS_DST_COLOR,[Qd]:n.ONE_MINUS_DST_ALPHA,[ip]:n.CONSTANT_COLOR,[sp]:n.ONE_MINUS_CONSTANT_COLOR,[rp]:n.CONSTANT_ALPHA,[ap]:n.ONE_MINUS_CONSTANT_ALPHA};function I(N,ht,pt,wt,ot,tt,Ct,Xt,Se,fe){if(N===$i){_===!0&&(yt(n.BLEND),_=!1);return}if(_===!1&&(et(n.BLEND),_=!0),N!==hf){if(N!==m||fe!==M){if((p!==ps||y!==ps)&&(n.blendEquation(n.FUNC_ADD),p=ps,y=ps),fe)switch(N){case ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wh:n.blendFunc(n.ONE,n.ONE);break;case Eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Th:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Eh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}w=null,S=null,A=null,T=null,P.set(0,0,0),L=0,m=N,M=fe}return}ot=ot||ht,tt=tt||pt,Ct=Ct||wt,(ht!==p||ot!==y)&&(n.blendEquationSeparate(oe[ht],oe[ot]),p=ht,y=ot),(pt!==w||wt!==S||tt!==A||Ct!==T)&&(n.blendFuncSeparate(R[pt],R[wt],R[tt],R[Ct]),w=pt,S=wt,A=tt,T=Ct),(Xt.equals(P)===!1||Se!==L)&&(n.blendColor(Xt.r,Xt.g,Xt.b,Se),P.copy(Xt),L=Se),m=N,M=!1}function G(N,ht){N.side===Wn?yt(n.CULL_FACE):et(n.CULL_FACE);let pt=N.side===gn;ht&&(pt=!pt),q(pt),N.blending===ir&&N.transparent===!1?I($i):I(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const wt=N.stencilWrite;o.setTest(wt),wt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),nt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?et(n.SAMPLE_ALPHA_TO_COVERAGE):yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function q(N){x!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),x=N)}function Z(N){N!==Wd?(et(n.CULL_FACE),N!==C&&(N===bh?n.cullFace(n.BACK):N===Xd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):yt(n.CULL_FACE),C=N}function st(N){N!==O&&(B&&n.lineWidth(N),O=N)}function nt(N,ht,pt){N?(et(n.POLYGON_OFFSET_FILL),(F!==ht||V!==pt)&&(n.polygonOffset(ht,pt),F=ht,V=pt)):yt(n.POLYGON_OFFSET_FILL)}function ct(N){N?et(n.SCISSOR_TEST):yt(n.SCISSOR_TEST)}function Bt(N){N===void 0&&(N=n.TEXTURE0+W-1),rt!==N&&(n.activeTexture(N),rt=N)}function It(N,ht,pt){pt===void 0&&(rt===null?pt=n.TEXTURE0+W-1:pt=rt);let wt=ft[pt];wt===void 0&&(wt={type:void 0,texture:void 0},ft[pt]=wt),(wt.type!==N||wt.texture!==ht)&&(rt!==pt&&(n.activeTexture(pt),rt=pt),n.bindTexture(N,ht||Q[N]),wt.type=N,wt.texture=ht)}function E(){const N=ft[rt];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(N){Qt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Qt.copy(N))}function Vt(N){ae.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ae.copy(N))}function Lt(N,ht){let pt=c.get(ht);pt===void 0&&(pt=new WeakMap,c.set(ht,pt));let wt=pt.get(N);wt===void 0&&(wt=n.getUniformBlockIndex(ht,N.name),pt.set(N,wt))}function gt(N,ht){const wt=c.get(ht).get(N);l.get(ht)!==wt&&(n.uniformBlockBinding(ht,wt,N.__bindingPointIndex),l.set(ht,wt))}function $t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},rt=null,ft={},f={},d=new WeakMap,u=[],g=null,_=!1,m=null,p=null,w=null,S=null,y=null,A=null,T=null,P=new jt(0,0,0),L=0,M=!1,x=null,C=null,O=null,F=null,V=null,Qt.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:yt,bindFramebuffer:Pt,drawBuffers:bt,useProgram:Zt,setBlending:I,setMaterial:G,setFlipSided:q,setCullFace:Z,setLineWidth:st,setPolygonOffset:nt,setScissorTest:ct,activeTexture:Bt,bindTexture:It,unbindTexture:E,compressedTexImage2D:v,compressedTexImage3D:H,texImage2D:At,texImage3D:at,updateUBOMapping:Lt,uniformBlockBinding:gt,texStorage2D:ut,texStorage3D:Tt,texSubImage2D:J,texSubImage3D:it,compressedTexSubImage2D:K,compressedTexSubImage3D:Rt,scissor:xt,viewport:Vt,reset:$t}}function yx(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap;let f;const d=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return u?new OffscreenCanvas(E,v):uo("canvas")}function _(E,v,H){let J=1;const it=It(E);if((it.width>H||it.height>H)&&(J=H/Math.max(it.width,it.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const K=Math.floor(J*it.width),Rt=Math.floor(J*it.height);f===void 0&&(f=g(K,Rt));const ut=v?g(K,Rt):f;return ut.width=K,ut.height=Rt,ut.getContext("2d").drawImage(E,0,0,K,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+K+"x"+Rt+")."),ut}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(E,v,H,J,it=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let K=v;if(v===n.RED&&(H===n.FLOAT&&(K=n.R32F),H===n.HALF_FLOAT&&(K=n.R16F),H===n.UNSIGNED_BYTE&&(K=n.R8)),v===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.R8UI),H===n.UNSIGNED_SHORT&&(K=n.R16UI),H===n.UNSIGNED_INT&&(K=n.R32UI),H===n.BYTE&&(K=n.R8I),H===n.SHORT&&(K=n.R16I),H===n.INT&&(K=n.R32I)),v===n.RG&&(H===n.FLOAT&&(K=n.RG32F),H===n.HALF_FLOAT&&(K=n.RG16F),H===n.UNSIGNED_BYTE&&(K=n.RG8)),v===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RG8UI),H===n.UNSIGNED_SHORT&&(K=n.RG16UI),H===n.UNSIGNED_INT&&(K=n.RG32UI),H===n.BYTE&&(K=n.RG8I),H===n.SHORT&&(K=n.RG16I),H===n.INT&&(K=n.RG32I)),v===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGB8UI),H===n.UNSIGNED_SHORT&&(K=n.RGB16UI),H===n.UNSIGNED_INT&&(K=n.RGB32UI),H===n.BYTE&&(K=n.RGB8I),H===n.SHORT&&(K=n.RGB16I),H===n.INT&&(K=n.RGB32I)),v===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),H===n.UNSIGNED_INT&&(K=n.RGBA32UI),H===n.BYTE&&(K=n.RGBA8I),H===n.SHORT&&(K=n.RGBA16I),H===n.INT&&(K=n.RGBA32I)),v===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),v===n.RGBA){const Rt=it?co:he.getTransfer(J);H===n.FLOAT&&(K=n.RGBA32F),H===n.HALF_FLOAT&&(K=n.RGBA16F),H===n.UNSIGNED_BYTE&&(K=Rt===ge?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(E,v){let H;return E?v===null||v===ys||v===$r?H=n.DEPTH24_STENCIL8:v===oi?H=n.DEPTH32F_STENCIL8:v===qr&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ys||v===$r?H=n.DEPTH_COMPONENT24:v===oi?H=n.DEPTH_COMPONENT32F:v===qr&&(H=n.DEPTH_COMPONENT16),H}function A(E,v){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Cn&&E.minFilter!==qn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function T(E){const v=E.target;v.removeEventListener("dispose",T),L(v),v.isVideoTexture&&h.delete(v)}function P(E){const v=E.target;v.removeEventListener("dispose",P),x(v)}function L(E){const v=i.get(E);if(v.__webglInit===void 0)return;const H=E.source,J=d.get(H);if(J){const it=J[v.__cacheKey];it.usedTimes--,it.usedTimes===0&&M(E),Object.keys(J).length===0&&d.delete(H)}i.remove(E)}function M(E){const v=i.get(E);n.deleteTexture(v.__webglTexture);const H=E.source,J=d.get(H);delete J[v.__cacheKey],a.memory.textures--}function x(E){const v=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let it=0;it<v.__webglFramebuffer[J].length;it++)n.deleteFramebuffer(v.__webglFramebuffer[J][it]);else n.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)n.deleteFramebuffer(v.__webglFramebuffer[J]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const H=E.textures;for(let J=0,it=H.length;J<it;J++){const K=i.get(H[J]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(H[J])}i.remove(E)}let C=0;function O(){C=0}function F(){const E=C;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),C+=1,E}function V(E){const v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function W(E,v){const H=i.get(E);if(E.isVideoTexture&&ct(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&H.__version!==E.version){const J=E.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(H,E,v);return}}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+v)}function B(E,v){const H=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){Q(H,E,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+v)}function j(E,v){const H=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){Q(H,E,v);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+v)}function $(E,v){const H=i.get(E);if(E.version>0&&H.__version!==E.version){et(H,E,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+v)}const rt={[xs]:n.REPEAT,[_s]:n.CLAMP_TO_EDGE,[kl]:n.MIRRORED_REPEAT},ft={[Cn]:n.NEAREST,[mp]:n.NEAREST_MIPMAP_NEAREST,[da]:n.NEAREST_MIPMAP_LINEAR,[qn]:n.LINEAR,[Oo]:n.LINEAR_MIPMAP_NEAREST,[qi]:n.LINEAR_MIPMAP_LINEAR},_t={[xp]:n.NEVER,[Ep]:n.ALWAYS,[yp]:n.LESS,[Mf]:n.LEQUAL,[Mp]:n.EQUAL,[wp]:n.GEQUAL,[Sp]:n.GREATER,[bp]:n.NOTEQUAL};function Ot(E,v){if(v.type===oi&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===qn||v.magFilter===Oo||v.magFilter===da||v.magFilter===qi||v.minFilter===qn||v.minFilter===Oo||v.minFilter===da||v.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,rt[v.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,rt[v.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,rt[v.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ft[v.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ft[v.minFilter]),v.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,_t[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Cn||v.minFilter!==da&&v.minFilter!==qi||v.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Qt(E,v){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",T));const J=v.source;let it=d.get(J);it===void 0&&(it={},d.set(J,it));const K=V(v);if(K!==E.__cacheKey){it[K]===void 0&&(it[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),it[K].usedTimes++;const Rt=it[E.__cacheKey];Rt!==void 0&&(it[E.__cacheKey].usedTimes--,Rt.usedTimes===0&&M(v)),E.__cacheKey=K,E.__webglTexture=it[K].texture}return H}function ae(E,v,H){return Math.floor(Math.floor(E/H)/v)}function te(E,v,H,J){const K=E.updateRanges;if(K.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,H,J,v.data);else{K.sort((at,xt)=>at.start-xt.start);let Rt=0;for(let at=1;at<K.length;at++){const xt=K[Rt],Vt=K[at],Lt=xt.start+xt.count,gt=ae(Vt.start,v.width,4),$t=ae(xt.start,v.width,4);Vt.start<=Lt+1&&gt===$t&&ae(Vt.start+Vt.count-1,v.width,4)===gt?xt.count=Math.max(xt.count,Vt.start+Vt.count-xt.start):(++Rt,K[Rt]=Vt)}K.length=Rt+1;const ut=n.getParameter(n.UNPACK_ROW_LENGTH),Tt=n.getParameter(n.UNPACK_SKIP_PIXELS),At=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let at=0,xt=K.length;at<xt;at++){const Vt=K[at],Lt=Math.floor(Vt.start/4),gt=Math.ceil(Vt.count/4),$t=Lt%v.width,N=Math.floor(Lt/v.width),ht=gt,pt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$t),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,$t,N,ht,pt,H,J,v.data)}E.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ut),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Tt),n.pixelStorei(n.UNPACK_SKIP_ROWS,At)}}function Q(E,v,H){let J=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=n.TEXTURE_3D);const it=Qt(E,v),K=v.source;e.bindTexture(J,E.__webglTexture,n.TEXTURE0+H);const Rt=i.get(K);if(K.version!==Rt.__version||it===!0){e.activeTexture(n.TEXTURE0+H);const ut=he.getPrimaries(he.workingColorSpace),Tt=v.colorSpace===Xi?null:he.getPrimaries(v.colorSpace),At=v.colorSpace===Xi||ut===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let at=_(v.image,!1,s.maxTextureSize);at=Bt(v,at);const xt=r.convert(v.format,v.colorSpace),Vt=r.convert(v.type);let Lt=S(v.internalFormat,xt,Vt,v.colorSpace,v.isVideoTexture);Ot(J,v);let gt;const $t=v.mipmaps,N=v.isVideoTexture!==!0,ht=Rt.__version===void 0||it===!0,pt=K.dataReady,wt=A(v,at);if(v.isDepthTexture)Lt=y(v.format===Zr,v.type),ht&&(N?e.texStorage2D(n.TEXTURE_2D,1,Lt,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Lt,at.width,at.height,0,xt,Vt,null));else if(v.isDataTexture)if($t.length>0){N&&ht&&e.texStorage2D(n.TEXTURE_2D,wt,Lt,$t[0].width,$t[0].height);for(let ot=0,tt=$t.length;ot<tt;ot++)gt=$t[ot],N?pt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,gt.width,gt.height,xt,Vt,gt.data):e.texImage2D(n.TEXTURE_2D,ot,Lt,gt.width,gt.height,0,xt,Vt,gt.data);v.generateMipmaps=!1}else N?(ht&&e.texStorage2D(n.TEXTURE_2D,wt,Lt,at.width,at.height),pt&&te(v,at,xt,Vt)):e.texImage2D(n.TEXTURE_2D,0,Lt,at.width,at.height,0,xt,Vt,at.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){N&&ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,Lt,$t[0].width,$t[0].height,at.depth);for(let ot=0,tt=$t.length;ot<tt;ot++)if(gt=$t[ot],v.format!==$n)if(xt!==null)if(N){if(pt)if(v.layerUpdates.size>0){const Ct=au(gt.width,gt.height,v.format,v.type);for(const Xt of v.layerUpdates){const Se=gt.data.subarray(Xt*Ct/gt.data.BYTES_PER_ELEMENT,(Xt+1)*Ct/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,Xt,gt.width,gt.height,1,xt,Se)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,gt.width,gt.height,at.depth,xt,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,Lt,gt.width,gt.height,at.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,gt.width,gt.height,at.depth,xt,Vt,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,Lt,gt.width,gt.height,at.depth,0,xt,Vt,gt.data)}else{N&&ht&&e.texStorage2D(n.TEXTURE_2D,wt,Lt,$t[0].width,$t[0].height);for(let ot=0,tt=$t.length;ot<tt;ot++)gt=$t[ot],v.format!==$n?xt!==null?N?pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,gt.width,gt.height,xt,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,Lt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?pt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,gt.width,gt.height,xt,Vt,gt.data):e.texImage2D(n.TEXTURE_2D,ot,Lt,gt.width,gt.height,0,xt,Vt,gt.data)}else if(v.isDataArrayTexture)if(N){if(ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,Lt,at.width,at.height,at.depth),pt)if(v.layerUpdates.size>0){const ot=au(at.width,at.height,v.format,v.type);for(const tt of v.layerUpdates){const Ct=at.data.subarray(tt*ot/at.data.BYTES_PER_ELEMENT,(tt+1)*ot/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,at.width,at.height,1,xt,Vt,Ct)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,xt,Vt,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,at.width,at.height,at.depth,0,xt,Vt,at.data);else if(v.isData3DTexture)N?(ht&&e.texStorage3D(n.TEXTURE_3D,wt,Lt,at.width,at.height,at.depth),pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,xt,Vt,at.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,at.width,at.height,at.depth,0,xt,Vt,at.data);else if(v.isFramebufferTexture){if(ht)if(N)e.texStorage2D(n.TEXTURE_2D,wt,Lt,at.width,at.height);else{let ot=at.width,tt=at.height;for(let Ct=0;Ct<wt;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,Lt,ot,tt,0,xt,Vt,null),ot>>=1,tt>>=1}}else if($t.length>0){if(N&&ht){const ot=It($t[0]);e.texStorage2D(n.TEXTURE_2D,wt,Lt,ot.width,ot.height)}for(let ot=0,tt=$t.length;ot<tt;ot++)gt=$t[ot],N?pt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,xt,Vt,gt):e.texImage2D(n.TEXTURE_2D,ot,Lt,xt,Vt,gt);v.generateMipmaps=!1}else if(N){if(ht){const ot=It(at);e.texStorage2D(n.TEXTURE_2D,wt,Lt,ot.width,ot.height)}pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt,Vt,at)}else e.texImage2D(n.TEXTURE_2D,0,Lt,xt,Vt,at);m(v)&&p(J),Rt.__version=K.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function et(E,v,H){if(v.image.length!==6)return;const J=Qt(E,v),it=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+H);const K=i.get(it);if(it.version!==K.__version||J===!0){e.activeTexture(n.TEXTURE0+H);const Rt=he.getPrimaries(he.workingColorSpace),ut=v.colorSpace===Xi?null:he.getPrimaries(v.colorSpace),Tt=v.colorSpace===Xi||Rt===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const At=v.isCompressedTexture||v.image[0].isCompressedTexture,at=v.image[0]&&v.image[0].isDataTexture,xt=[];for(let tt=0;tt<6;tt++)!At&&!at?xt[tt]=_(v.image[tt],!0,s.maxCubemapSize):xt[tt]=at?v.image[tt].image:v.image[tt],xt[tt]=Bt(v,xt[tt]);const Vt=xt[0],Lt=r.convert(v.format,v.colorSpace),gt=r.convert(v.type),$t=S(v.internalFormat,Lt,gt,v.colorSpace),N=v.isVideoTexture!==!0,ht=K.__version===void 0||J===!0,pt=it.dataReady;let wt=A(v,Vt);Ot(n.TEXTURE_CUBE_MAP,v);let ot;if(At){N&&ht&&e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,$t,Vt.width,Vt.height);for(let tt=0;tt<6;tt++){ot=xt[tt].mipmaps;for(let Ct=0;Ct<ot.length;Ct++){const Xt=ot[Ct];v.format!==$n?Lt!==null?N?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct,0,0,Xt.width,Xt.height,Lt,Xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct,$t,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct,0,0,Xt.width,Xt.height,Lt,gt,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct,$t,Xt.width,Xt.height,0,Lt,gt,Xt.data)}}}else{if(ot=v.mipmaps,N&&ht){ot.length>0&&wt++;const tt=It(xt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,$t,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(at){N?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,xt[tt].width,xt[tt].height,Lt,gt,xt[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,$t,xt[tt].width,xt[tt].height,0,Lt,gt,xt[tt].data);for(let Ct=0;Ct<ot.length;Ct++){const Se=ot[Ct].image[tt].image;N?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct+1,0,0,Se.width,Se.height,Lt,gt,Se.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct+1,$t,Se.width,Se.height,0,Lt,gt,Se.data)}}else{N?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Lt,gt,xt[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,$t,Lt,gt,xt[tt]);for(let Ct=0;Ct<ot.length;Ct++){const Xt=ot[Ct];N?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct+1,0,0,Lt,gt,Xt.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct+1,$t,Lt,gt,Xt.image[tt])}}}m(v)&&p(n.TEXTURE_CUBE_MAP),K.__version=it.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function yt(E,v,H,J,it,K){const Rt=r.convert(H.format,H.colorSpace),ut=r.convert(H.type),Tt=S(H.internalFormat,Rt,ut,H.colorSpace),At=i.get(v),at=i.get(H);if(at.__renderTarget=v,!At.__hasExternalTextures){const xt=Math.max(1,v.width>>K),Vt=Math.max(1,v.height>>K);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,K,Tt,xt,Vt,v.depth,0,Rt,ut,null):e.texImage2D(it,K,Tt,xt,Vt,0,Rt,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),nt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,it,at.__webglTexture,0,st(v)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,it,at.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(E,v,H){if(n.bindRenderbuffer(n.RENDERBUFFER,E),v.depthBuffer){const J=v.depthTexture,it=J&&J.isDepthTexture?J.type:null,K=y(v.stencilBuffer,it),Rt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=st(v);nt(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,K,v.width,v.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,K,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,K,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,E)}else{const J=v.textures;for(let it=0;it<J.length;it++){const K=J[it],Rt=r.convert(K.format,K.colorSpace),ut=r.convert(K.type),Tt=S(K.internalFormat,Rt,ut,K.colorSpace),At=st(v);H&&nt(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,At,Tt,v.width,v.height):nt(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At,Tt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function bt(E,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(v.depthTexture);J.__renderTarget=v,(!J.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),W(v.depthTexture,0);const it=J.__webglTexture,K=st(v);if(v.depthTexture.format===Yr)nt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(v.depthTexture.format===Zr)nt(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Zt(E){const v=i.get(E),H=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){const J=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),J){const it=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",it)};J.addEventListener("dispose",it),v.__depthDisposeCallback=it}v.__boundDepthTexture=J}if(E.depthTexture&&!v.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const J=E.texture.mipmaps;J&&J.length>0?bt(v.__webglFramebuffer[0],E):bt(v.__webglFramebuffer,E)}else if(H){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=n.createRenderbuffer(),Pt(v.__webglDepthbuffer[J],E,!1);else{const it=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,K)}}else{const J=E.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Pt(v.__webglDepthbuffer,E,!1);else{const it=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,K)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(E,v,H){const J=i.get(E);v!==void 0&&yt(J.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Zt(E)}function R(E){const v=E.texture,H=i.get(E),J=i.get(v);E.addEventListener("dispose",P);const it=E.textures,K=E.isWebGLCubeRenderTarget===!0,Rt=it.length>1;if(Rt||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=v.version,a.memory.textures++),K){H.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer[ut]=[];for(let Tt=0;Tt<v.mipmaps.length;Tt++)H.__webglFramebuffer[ut][Tt]=n.createFramebuffer()}else H.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer=[];for(let ut=0;ut<v.mipmaps.length;ut++)H.__webglFramebuffer[ut]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let ut=0,Tt=it.length;ut<Tt;ut++){const At=i.get(it[ut]);At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&nt(E)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ut=0;ut<it.length;ut++){const Tt=it[ut];H.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ut]);const At=r.convert(Tt.format,Tt.colorSpace),at=r.convert(Tt.type),xt=S(Tt.internalFormat,At,at,Tt.colorSpace,E.isXRRenderTarget===!0),Vt=st(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,xt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,H.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Pt(H.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Ot(n.TEXTURE_CUBE_MAP,v);for(let ut=0;ut<6;ut++)if(v.mipmaps&&v.mipmaps.length>0)for(let Tt=0;Tt<v.mipmaps.length;Tt++)yt(H.__webglFramebuffer[ut][Tt],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt);else yt(H.__webglFramebuffer[ut],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(v)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ut=0,Tt=it.length;ut<Tt;ut++){const At=it[ut],at=i.get(At);let xt=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(xt=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,at.__webglTexture),Ot(xt,At),yt(H.__webglFramebuffer,E,At,n.COLOR_ATTACHMENT0+ut,xt,0),m(At)&&p(xt)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ut=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,J.__webglTexture),Ot(ut,v),v.mipmaps&&v.mipmaps.length>0)for(let Tt=0;Tt<v.mipmaps.length;Tt++)yt(H.__webglFramebuffer[Tt],E,v,n.COLOR_ATTACHMENT0,ut,Tt);else yt(H.__webglFramebuffer,E,v,n.COLOR_ATTACHMENT0,ut,0);m(v)&&p(ut),e.unbindTexture()}E.depthBuffer&&Zt(E)}function I(E){const v=E.textures;for(let H=0,J=v.length;H<J;H++){const it=v[H];if(m(it)){const K=w(E),Rt=i.get(it).__webglTexture;e.bindTexture(K,Rt),p(K),e.unbindTexture()}}}const G=[],q=[];function Z(E){if(E.samples>0){if(nt(E)===!1){const v=E.textures,H=E.width,J=E.height;let it=n.COLOR_BUFFER_BIT;const K=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(E),ut=v.length>1;if(ut)for(let At=0;At<v.length;At++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);const Tt=E.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let At=0;At<v.length;At++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[At]);const at=i.get(v[At]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,H,J,0,0,H,J,it,n.NEAREST),l===!0&&(G.length=0,q.length=0,G.push(n.COLOR_ATTACHMENT0+At),E.depthBuffer&&E.resolveDepthBuffer===!1&&(G.push(K),q.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let At=0;At<v.length;At++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[At]);const at=i.get(v[At]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,at,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const v=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function st(E){return Math.min(s.maxSamples,E.samples)}function nt(E){const v=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ct(E){const v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Bt(E,v){const H=E.colorSpace,J=E.format,it=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==dr&&H!==Xi&&(he.getTransfer(H)===ge?(J!==$n||it!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),v}function It(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=W,this.setTexture2DArray=B,this.setTexture3D=j,this.setTextureCube=$,this.rebindTextures=oe,this.setupRenderTarget=R,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=nt}function Mx(n,t){function e(i,s=Xi){let r;const a=he.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===Hc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===mf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===gf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===df)return n.BYTE;if(i===pf)return n.SHORT;if(i===qr)return n.UNSIGNED_SHORT;if(i===kc)return n.INT;if(i===ys)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===ra)return n.HALF_FLOAT;if(i===_f)return n.ALPHA;if(i===vf)return n.RGB;if(i===$n)return n.RGBA;if(i===Yr)return n.DEPTH_COMPONENT;if(i===Zr)return n.DEPTH_STENCIL;if(i===Ro)return n.RED;if(i===Gc)return n.RED_INTEGER;if(i===xf)return n.RG;if(i===Wc)return n.RG_INTEGER;if(i===Xc)return n.RGBA_INTEGER;if(i===Ja||i===Ka||i===ja||i===Qa)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hl||i===Vl||i===Gl||i===Wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xl||i===ql||i===$l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xl||i===ql)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$l)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Yl||i===Zl||i===Jl||i===Kl||i===jl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Yl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ql)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ec)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ic)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ac)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lc||i===cc||i===hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===lc)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uc||i===fc||i===dc||i===pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bx=`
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

}`;class wx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Of(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new fi({vertexShader:Sx,fragmentShader:bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new Ts(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ex extends vr{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,g=null;const _=typeof XRWebGLBinding<"u",m=new wx,p={},w=e.getContextAttributes();let S=null,y=null;const A=[],T=[],P=new dt;let L=null;const M=new In;M.viewport=new Ie;const x=new In;x.viewport=new Ie;const C=[M,x],O=new qm;let F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let et=A[Q];return et===void 0&&(et=new al,A[Q]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Q){let et=A[Q];return et===void 0&&(et=new al,A[Q]=et),et.getGripSpace()},this.getHand=function(Q){let et=A[Q];return et===void 0&&(et=new al,A[Q]=et),et.getHandSpace()};function W(Q){const et=T.indexOf(Q.inputSource);if(et===-1)return;const yt=A[et];yt!==void 0&&(yt.update(Q.inputSource,Q.frame,c||a),yt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function B(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",j);for(let Q=0;Q<A.length;Q++){const et=T[Q];et!==null&&(T[Q]=null,A[Q].disconnect(et))}F=null,V=null,m.reset();for(const Q in p)delete p[Q];t.setRenderTarget(S),u=null,d=null,f=null,s=null,y=null,te.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",B),s.addEventListener("inputsourceschange",j),w.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Pt=null,bt=null;w.depth&&(bt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=w.stencil?Zr:Yr,Pt=w.stencil?$r:ys);const Zt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Zt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Ms(d.textureWidth,d.textureHeight,{format:$n,type:ui,depthTexture:new Ff(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const yt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Ms(u.framebufferWidth,u.framebufferHeight,{format:$n,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),te.setContext(s),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Q){for(let et=0;et<Q.removed.length;et++){const yt=Q.removed[et],Pt=T.indexOf(yt);Pt>=0&&(T[Pt]=null,A[Pt].disconnect(yt))}for(let et=0;et<Q.added.length;et++){const yt=Q.added[et];let Pt=T.indexOf(yt);if(Pt===-1){for(let Zt=0;Zt<A.length;Zt++)if(Zt>=T.length){T.push(yt),Pt=Zt;break}else if(T[Zt]===null){T[Zt]=yt,Pt=Zt;break}if(Pt===-1)break}const bt=A[Pt];bt&&bt.connect(yt)}}const $=new D,rt=new D;function ft(Q,et,yt){$.setFromMatrixPosition(et.matrixWorld),rt.setFromMatrixPosition(yt.matrixWorld);const Pt=$.distanceTo(rt),bt=et.projectionMatrix.elements,Zt=yt.projectionMatrix.elements,oe=bt[14]/(bt[10]-1),R=bt[14]/(bt[10]+1),I=(bt[9]+1)/bt[5],G=(bt[9]-1)/bt[5],q=(bt[8]-1)/bt[0],Z=(Zt[8]+1)/Zt[0],st=oe*q,nt=oe*Z,ct=Pt/(-q+Z),Bt=ct*-q;if(et.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Bt),Q.translateZ(ct),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),bt[10]===-1)Q.projectionMatrix.copy(et.projectionMatrix),Q.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const It=oe+ct,E=R+ct,v=st-Bt,H=nt+(Pt-Bt),J=I*R/E*It,it=G*R/E*It;Q.projectionMatrix.makePerspective(v,H,J,it,It,E),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function _t(Q,et){et===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(et.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let et=Q.near,yt=Q.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),O.near=x.near=M.near=et,O.far=x.far=M.far=yt,(F!==O.near||V!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),F=O.near,V=O.far),O.layers.mask=Q.layers.mask|6,M.layers.mask=O.layers.mask&3,x.layers.mask=O.layers.mask&5;const Pt=Q.parent,bt=O.cameras;_t(O,Pt);for(let Zt=0;Zt<bt.length;Zt++)_t(bt[Zt],Pt);bt.length===2?ft(O,M,x):O.projectionMatrix.copy(M.projectionMatrix),Ot(Q,O,Pt)};function Ot(Q,et,yt){yt===null?Q.matrix.copy(et.matrixWorld):(Q.matrix.copy(yt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(et.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(et.projectionMatrix),Q.projectionMatrixInverse.copy(et.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=gc*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Q){return p[Q]};let Qt=null;function ae(Q,et){if(h=et.getViewerPose(c||a),g=et,h!==null){const yt=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let Pt=!1;yt.length!==O.cameras.length&&(O.cameras.length=0,Pt=!0);for(let R=0;R<yt.length;R++){const I=yt[R];let G=null;if(u!==null)G=u.getViewport(I);else{const Z=f.getViewSubImage(d,I);G=Z.viewport,R===0&&(t.setRenderTargetTextures(y,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(y))}let q=C[R];q===void 0&&(q=new In,q.layers.enable(R),q.viewport=new Ie,C[R]=q),q.matrix.fromArray(I.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(I.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(G.x,G.y,G.width,G.height),R===0&&(O.matrix.copy(q.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Pt===!0&&O.cameras.push(q)}const bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();const R=f.getDepthInformation(yt[0]);R&&R.isValid&&R.texture&&m.init(R,s.renderState)}if(bt&&bt.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let R=0;R<yt.length;R++){const I=yt[R].camera;if(I){let G=p[I];G||(G=new Of,p[I]=G);const q=f.getCameraImage(I);G.sourceTexture=q}}}}for(let yt=0;yt<A.length;yt++){const Pt=T[yt],bt=A[yt];Pt!==null&&bt!==void 0&&bt.update(Pt,et,c||a)}Qt&&Qt(Q,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}const te=new Jf;te.setAnimationLoop(ae),this.setAnimationLoop=function(Q){Qt=Q},this.dispose=function(){}}}const as=new Jn,Tx=new ye;function Ax(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Rf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,S,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,w,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===gn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===gn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const w=t.get(p),S=w.envMap,y=w.envMapRotation;S&&(m.envMap.value=S,as.copy(y),as.x*=-1,as.y*=-1,as.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),m.envMapRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(as)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Cx(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){const y=S.program;i.uniformBlockBinding(w,y)}function c(w,S){let y=s[w.id];y===void 0&&(g(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",m));const A=S.program;i.updateUBOMapping(w,A);const T=t.render.frame;r[w.id]!==T&&(d(w),r[w.id]=T)}function h(w){const S=f();w.__bindingPointIndex=S;const y=n.createBuffer(),A=w.__size,T=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,A,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,y),y}function f(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const S=s[w.id],y=w.uniforms,A=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,P=y.length;T<P;T++){const L=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,x=L.length;M<x;M++){const C=L[M];if(u(C,T,M,A)===!0){const O=C.__offset,F=Array.isArray(C.value)?C.value:[C.value];let V=0;for(let W=0;W<F.length;W++){const B=F[W],j=_(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,O+V,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,V),V+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(w,S,y,A){const T=w.value,P=S+"_"+y;if(A[P]===void 0)return typeof T=="number"||typeof T=="boolean"?A[P]=T:A[P]=T.clone(),!0;{const L=A[P];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return A[P]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(w){const S=w.uniforms;let y=0;const A=16;for(let P=0,L=S.length;P<L;P++){const M=Array.isArray(S[P])?S[P]:[S[P]];for(let x=0,C=M.length;x<C;x++){const O=M[x],F=Array.isArray(O.value)?O.value:[O.value];for(let V=0,W=F.length;V<W;V++){const B=F[V],j=_(B),$=y%A,rt=$%j.boundary,ft=$+rt;y+=rt,ft!==0&&A-ft<j.storage&&(y+=A-ft),O.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=j.storage}}}const T=y%A;return T>0&&(y+=A-T),w.__size=y,w.__cache={},this}function _(w){const S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function m(w){const S=w.target;S.removeEventListener("dispose",m);const y=a.indexOf(S.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(const w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Rx{constructor(t={}){const{canvas:e=Ap(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const w=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let A=!1;this._outputColorSpace=je;let T=0,P=0,L=null,M=-1,x=null;const C=new Ie,O=new Ie;let F=null;const V=new jt(0);let W=0,B=e.width,j=e.height,$=1,rt=null,ft=null;const _t=new Ie(0,0,B,j),Ot=new Ie(0,0,B,j);let Qt=!1;const ae=new Yc;let te=!1,Q=!1;const et=new ye,yt=new D,Pt=new Ie,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function oe(){return L===null?$:1}let R=i;function I(b,z){return e.getContext(b,z)}try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Bc}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",ot,!1),R===null){const z="webgl2";if(R=I(z,b),R===null)throw I(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let G,q,Z,st,nt,ct,Bt,It,E,v,H,J,it,K,Rt,ut,Tt,At,at,xt,Vt,Lt,gt,$t;function N(){G=new z_(R),G.init(),Lt=new Mx(R,G),q=new D_(R,G,t,Lt),Z=new xx(R,G),q.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),st=new V_(R),nt=new ax,ct=new yx(R,G,Z,nt,q,Lt,st),Bt=new U_(y),It=new B_(y),E=new Ym(R),gt=new P_(R,E),v=new k_(R,E,st,gt),H=new W_(R,v,E,st),at=new G_(R,q,ct),ut=new I_(nt),J=new rx(y,Bt,It,G,q,gt,ut),it=new Ax(y,nt),K=new lx,Rt=new px(G),At=new R_(y,Bt,It,Z,H,u,l),Tt=new _x(y,H,q),$t=new Cx(R,st,q,Z),xt=new L_(R,G,st),Vt=new H_(R,G,st),st.programs=J.programs,y.capabilities=q,y.extensions=G,y.properties=nt,y.renderLists=K,y.shadowMap=Tt,y.state=Z,y.info=st}N();const ht=new Ex(y,R);this.xr=ht,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const b=G.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=G.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(b){b!==void 0&&($=b,this.setSize(B,j,!1))},this.getSize=function(b){return b.set(B,j)},this.setSize=function(b,z,X=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=b,j=z,e.width=Math.floor(b*$),e.height=Math.floor(z*$),X===!0&&(e.style.width=b+"px",e.style.height=z+"px"),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(B*$,j*$).floor()},this.setDrawingBufferSize=function(b,z,X){B=b,j=z,$=X,e.width=Math.floor(b*X),e.height=Math.floor(z*X),this.setViewport(0,0,b,z)},this.getCurrentViewport=function(b){return b.copy(C)},this.getViewport=function(b){return b.copy(_t)},this.setViewport=function(b,z,X,Y){b.isVector4?_t.set(b.x,b.y,b.z,b.w):_t.set(b,z,X,Y),Z.viewport(C.copy(_t).multiplyScalar($).round())},this.getScissor=function(b){return b.copy(Ot)},this.setScissor=function(b,z,X,Y){b.isVector4?Ot.set(b.x,b.y,b.z,b.w):Ot.set(b,z,X,Y),Z.scissor(O.copy(Ot).multiplyScalar($).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(b){Z.setScissorTest(Qt=b)},this.setOpaqueSort=function(b){rt=b},this.setTransparentSort=function(b){ft=b},this.getClearColor=function(b){return b.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,X=!0){let Y=0;if(b){let k=!1;if(L!==null){const lt=L.texture.format;k=lt===Xc||lt===Wc||lt===Gc}if(k){const lt=L.texture.type,vt=lt===ui||lt===ys||lt===qr||lt===$r||lt===Hc||lt===Vc,Et=At.getClearColor(),St=At.getClearAlpha(),kt=Et.r,Wt=Et.g,Ut=Et.b;vt?(g[0]=kt,g[1]=Wt,g[2]=Ut,g[3]=St,R.clearBufferuiv(R.COLOR,0,g)):(_[0]=kt,_[1]=Wt,_[2]=Ut,_[3]=St,R.clearBufferiv(R.COLOR,0,_))}else Y|=R.COLOR_BUFFER_BIT}z&&(Y|=R.DEPTH_BUFFER_BIT),X&&(Y|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),At.dispose(),K.dispose(),Rt.dispose(),nt.dispose(),Bt.dispose(),It.dispose(),H.dispose(),gt.dispose(),$t.dispose(),J.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",jn),ht.removeEventListener("sessionend",_h),Qi.stop()};function pt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const b=st.autoReset,z=Tt.enabled,X=Tt.autoUpdate,Y=Tt.needsUpdate,k=Tt.type;N(),st.autoReset=b,Tt.enabled=z,Tt.autoUpdate=X,Tt.needsUpdate=Y,Tt.type=k}function ot(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function tt(b){const z=b.target;z.removeEventListener("dispose",tt),Ct(z)}function Ct(b){Xt(b),nt.remove(b)}function Xt(b){const z=nt.get(b).programs;z!==void 0&&(z.forEach(function(X){J.releaseProgram(X)}),b.isShaderMaterial&&J.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,X,Y,k,lt){z===null&&(z=bt);const vt=k.isMesh&&k.matrixWorld.determinant()<0,Et=Bd(b,z,X,Y,k);Z.setMaterial(Y,vt);let St=X.index,kt=1;if(Y.wireframe===!0){if(St=v.getWireframeAttribute(X),St===void 0)return;kt=2}const Wt=X.drawRange,Ut=X.attributes.position;let ne=Wt.start*kt,me=(Wt.start+Wt.count)*kt;lt!==null&&(ne=Math.max(ne,lt.start*kt),me=Math.min(me,(lt.start+lt.count)*kt)),St!==null?(ne=Math.max(ne,0),me=Math.min(me,St.count)):Ut!=null&&(ne=Math.max(ne,0),me=Math.min(me,Ut.count));const Le=me-ne;if(Le<0||Le===1/0)return;gt.setup(k,Y,Et,X,St);let be,Me=xt;if(St!==null&&(be=E.get(St),Me=Vt,Me.setIndex(be)),k.isMesh)Y.wireframe===!0?(Z.setLineWidth(Y.wireframeLinewidth*oe()),Me.setMode(R.LINES)):Me.setMode(R.TRIANGLES);else if(k.isLine){let Nt=Y.linewidth;Nt===void 0&&(Nt=1),Z.setLineWidth(Nt*oe()),k.isLineSegments?Me.setMode(R.LINES):k.isLineLoop?Me.setMode(R.LINE_LOOP):Me.setMode(R.LINE_STRIP)}else k.isPoints?Me.setMode(R.POINTS):k.isSprite&&Me.setMode(R.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Jr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(G.get("WEBGL_multi_draw"))Me.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Nt=k._multiDrawStarts,Te=k._multiDrawCounts,le=k._multiDrawCount,Mn=St?E.get(St).bytesPerElement:1,Rs=nt.get(Y).currentProgram.getUniforms();for(let Sn=0;Sn<le;Sn++)Rs.setValue(R,"_gl_DrawID",Sn),Me.render(Nt[Sn]/Mn,Te[Sn])}else if(k.isInstancedMesh)Me.renderInstances(ne,Le,k.count);else if(X.isInstancedBufferGeometry){const Nt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Te=Math.min(X.instanceCount,Nt);Me.renderInstances(ne,Le,Te)}else Me.render(ne,Le)};function Se(b,z,X){b.transparent===!0&&b.side===Wn&&b.forceSinglePass===!1?(b.side=gn,b.needsUpdate=!0,fa(b,z,X),b.side=Zi,b.needsUpdate=!0,fa(b,z,X),b.side=Wn):fa(b,z,X)}this.compile=function(b,z,X=null){X===null&&(X=b),p=Rt.get(X),p.init(z),S.push(p),X.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),b!==X&&b.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const Y=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const lt=k.material;if(lt)if(Array.isArray(lt))for(let vt=0;vt<lt.length;vt++){const Et=lt[vt];Se(Et,X,k),Y.add(Et)}else Se(lt,X,k),Y.add(lt)}),p=S.pop(),Y},this.compileAsync=function(b,z,X=null){const Y=this.compile(b,z,X);return new Promise(k=>{function lt(){if(Y.forEach(function(vt){nt.get(vt).currentProgram.isReady()&&Y.delete(vt)}),Y.size===0){k(b);return}setTimeout(lt,10)}G.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let fe=null;function xi(b){fe&&fe(b)}function jn(){Qi.stop()}function _h(){Qi.start()}const Qi=new Jf;Qi.setAnimationLoop(xi),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(b){fe=b,ht.setAnimationLoop(b),b===null?Qi.stop():Qi.start()},ht.addEventListener("sessionstart",jn),ht.addEventListener("sessionend",_h),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(z),z=ht.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,z,L),p=Rt.get(b,S.length),p.init(z),S.push(p),et.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ae.setFromProjectionMatrix(et,li,z.reversedDepth),Q=this.localClippingEnabled,te=ut.init(this.clippingPlanes,Q),m=K.get(b,w.length),m.init(),w.push(m),ht.enabled===!0&&ht.isPresenting===!0){const lt=y.xr.getDepthSensingMesh();lt!==null&&No(lt,z,-1/0,y.sortObjects)}No(b,z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(rt,ft),Zt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Zt&&At.addToRenderList(m,b),this.info.render.frame++,te===!0&&ut.beginShadows();const X=p.state.shadowsArray;Tt.render(X,b,z),te===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,k=m.transmissive;if(p.setupLights(),z.isArrayCamera){const lt=z.cameras;if(k.length>0)for(let vt=0,Et=lt.length;vt<Et;vt++){const St=lt[vt];xh(Y,k,b,St)}Zt&&At.render(b);for(let vt=0,Et=lt.length;vt<Et;vt++){const St=lt[vt];vh(m,b,St,St.viewport)}}else k.length>0&&xh(Y,k,b,z),Zt&&At.render(b),vh(m,b,z);L!==null&&P===0&&(ct.updateMultisampleRenderTarget(L),ct.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(y,b,z),gt.resetDefaultState(),M=-1,x=null,S.pop(),S.length>0?(p=S[S.length-1],te===!0&&ut.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function No(b,z,X,Y){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ae.intersectsSprite(b)){Y&&Pt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(et);const vt=H.update(b),Et=b.material;Et.visible&&m.push(b,vt,Et,X,Pt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ae.intersectsObject(b))){const vt=H.update(b),Et=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Pt.copy(b.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Pt.copy(vt.boundingSphere.center)),Pt.applyMatrix4(b.matrixWorld).applyMatrix4(et)),Array.isArray(Et)){const St=vt.groups;for(let kt=0,Wt=St.length;kt<Wt;kt++){const Ut=St[kt],ne=Et[Ut.materialIndex];ne&&ne.visible&&m.push(b,vt,ne,X,Pt.z,Ut)}}else Et.visible&&m.push(b,vt,Et,X,Pt.z,null)}}const lt=b.children;for(let vt=0,Et=lt.length;vt<Et;vt++)No(lt[vt],z,X,Y)}function vh(b,z,X,Y){const k=b.opaque,lt=b.transmissive,vt=b.transparent;p.setupLightsView(X),te===!0&&ut.setGlobalState(y.clippingPlanes,X),Y&&Z.viewport(C.copy(Y)),k.length>0&&ua(k,z,X),lt.length>0&&ua(lt,z,X),vt.length>0&&ua(vt,z,X),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function xh(b,z,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Ms(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float")?ra:ui,minFilter:qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));const lt=p.state.transmissionRenderTarget[Y.id],vt=Y.viewport||C;lt.setSize(vt.z*y.transmissionResolutionScale,vt.w*y.transmissionResolutionScale);const Et=y.getRenderTarget(),St=y.getActiveCubeFace(),kt=y.getActiveMipmapLevel();y.setRenderTarget(lt),y.getClearColor(V),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),Zt&&At.render(X);const Wt=y.toneMapping;y.toneMapping=Yi;const Ut=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),te===!0&&ut.setGlobalState(y.clippingPlanes,Y),ua(b,X,Y),ct.updateMultisampleRenderTarget(lt),ct.updateRenderTargetMipmap(lt),G.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let me=0,Le=z.length;me<Le;me++){const be=z[me],Me=be.object,Nt=be.geometry,Te=be.material,le=be.group;if(Te.side===Wn&&Me.layers.test(Y.layers)){const Mn=Te.side;Te.side=gn,Te.needsUpdate=!0,yh(Me,X,Y,Nt,Te,le),Te.side=Mn,Te.needsUpdate=!0,ne=!0}}ne===!0&&(ct.updateMultisampleRenderTarget(lt),ct.updateRenderTargetMipmap(lt))}y.setRenderTarget(Et,St,kt),y.setClearColor(V,W),Ut!==void 0&&(Y.viewport=Ut),y.toneMapping=Wt}function ua(b,z,X){const Y=z.isScene===!0?z.overrideMaterial:null;for(let k=0,lt=b.length;k<lt;k++){const vt=b[k],Et=vt.object,St=vt.geometry,kt=vt.group;let Wt=vt.material;Wt.allowOverride===!0&&Y!==null&&(Wt=Y),Et.layers.test(X.layers)&&yh(Et,z,X,St,Wt,kt)}}function yh(b,z,X,Y,k,lt){b.onBeforeRender(y,z,X,Y,k,lt),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(y,z,X,Y,b,lt),k.transparent===!0&&k.side===Wn&&k.forceSinglePass===!1?(k.side=gn,k.needsUpdate=!0,y.renderBufferDirect(X,z,Y,k,b,lt),k.side=Zi,k.needsUpdate=!0,y.renderBufferDirect(X,z,Y,k,b,lt),k.side=Wn):y.renderBufferDirect(X,z,Y,k,b,lt),b.onAfterRender(y,z,X,Y,k,lt)}function fa(b,z,X){z.isScene!==!0&&(z=bt);const Y=nt.get(b),k=p.state.lights,lt=p.state.shadowsArray,vt=k.state.version,Et=J.getParameters(b,k.state,lt,z,X),St=J.getProgramCacheKey(Et);let kt=Y.programs;Y.environment=b.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(b.isMeshStandardMaterial?It:Bt).get(b.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,kt===void 0&&(b.addEventListener("dispose",tt),kt=new Map,Y.programs=kt);let Wt=kt.get(St);if(Wt!==void 0){if(Y.currentProgram===Wt&&Y.lightsStateVersion===vt)return Sh(b,Et),Wt}else Et.uniforms=J.getUniforms(b),b.onBeforeCompile(Et,y),Wt=J.acquireProgram(Et,St),kt.set(St,Wt),Y.uniforms=Et.uniforms;const Ut=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ut.clippingPlanes=ut.uniform),Sh(b,Et),Y.needsLights=kd(b),Y.lightsStateVersion=vt,Y.needsLights&&(Ut.ambientLightColor.value=k.state.ambient,Ut.lightProbe.value=k.state.probe,Ut.directionalLights.value=k.state.directional,Ut.directionalLightShadows.value=k.state.directionalShadow,Ut.spotLights.value=k.state.spot,Ut.spotLightShadows.value=k.state.spotShadow,Ut.rectAreaLights.value=k.state.rectArea,Ut.ltc_1.value=k.state.rectAreaLTC1,Ut.ltc_2.value=k.state.rectAreaLTC2,Ut.pointLights.value=k.state.point,Ut.pointLightShadows.value=k.state.pointShadow,Ut.hemisphereLights.value=k.state.hemi,Ut.directionalShadowMap.value=k.state.directionalShadowMap,Ut.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ut.spotShadowMap.value=k.state.spotShadowMap,Ut.spotLightMatrix.value=k.state.spotLightMatrix,Ut.spotLightMap.value=k.state.spotLightMap,Ut.pointShadowMap.value=k.state.pointShadowMap,Ut.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=Wt,Y.uniformsList=null,Wt}function Mh(b){if(b.uniformsList===null){const z=b.currentProgram.getUniforms();b.uniformsList=to.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function Sh(b,z){const X=nt.get(b);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function Bd(b,z,X,Y,k){z.isScene!==!0&&(z=bt),ct.resetTextureUnits();const lt=z.fog,vt=Y.isMeshStandardMaterial?z.environment:null,Et=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:dr,St=(Y.isMeshStandardMaterial?It:Bt).get(Y.envMap||vt),kt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Wt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ut=!!X.morphAttributes.position,ne=!!X.morphAttributes.normal,me=!!X.morphAttributes.color;let Le=Yi;Y.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Le=y.toneMapping);const be=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Me=be!==void 0?be.length:0,Nt=nt.get(Y),Te=p.state.lights;if(te===!0&&(Q===!0||b!==x)){const cn=b===x&&Y.id===M;ut.setState(Y,b,cn)}let le=!1;Y.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Te.state.version||Nt.outputColorSpace!==Et||k.isBatchedMesh&&Nt.batching===!1||!k.isBatchedMesh&&Nt.batching===!0||k.isBatchedMesh&&Nt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Nt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Nt.instancing===!1||!k.isInstancedMesh&&Nt.instancing===!0||k.isSkinnedMesh&&Nt.skinning===!1||!k.isSkinnedMesh&&Nt.skinning===!0||k.isInstancedMesh&&Nt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Nt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Nt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Nt.instancingMorph===!1&&k.morphTexture!==null||Nt.envMap!==St||Y.fog===!0&&Nt.fog!==lt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ut.numPlanes||Nt.numIntersection!==ut.numIntersection)||Nt.vertexAlphas!==kt||Nt.vertexTangents!==Wt||Nt.morphTargets!==Ut||Nt.morphNormals!==ne||Nt.morphColors!==me||Nt.toneMapping!==Le||Nt.morphTargetsCount!==Me)&&(le=!0):(le=!0,Nt.__version=Y.version);let Mn=Nt.currentProgram;le===!0&&(Mn=fa(Y,z,k));let Rs=!1,Sn=!1,Sr=!1;const Ae=Mn.getUniforms(),Rn=Nt.uniforms;if(Z.useProgram(Mn.program)&&(Rs=!0,Sn=!0,Sr=!0),Y.id!==M&&(M=Y.id,Sn=!0),Rs||x!==b){Z.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ae.setValue(R,"projectionMatrix",b.projectionMatrix),Ae.setValue(R,"viewMatrix",b.matrixWorldInverse);const xn=Ae.map.cameraPosition;xn!==void 0&&xn.setValue(R,yt.setFromMatrixPosition(b.matrixWorld)),q.logarithmicDepthBuffer&&Ae.setValue(R,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ae.setValue(R,"isOrthographic",b.isOrthographicCamera===!0),x!==b&&(x=b,Sn=!0,Sr=!0)}if(k.isSkinnedMesh){Ae.setOptional(R,k,"bindMatrix"),Ae.setOptional(R,k,"bindMatrixInverse");const cn=k.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Ae.setValue(R,"boneTexture",cn.boneTexture,ct))}k.isBatchedMesh&&(Ae.setOptional(R,k,"batchingTexture"),Ae.setValue(R,"batchingTexture",k._matricesTexture,ct),Ae.setOptional(R,k,"batchingIdTexture"),Ae.setValue(R,"batchingIdTexture",k._indirectTexture,ct),Ae.setOptional(R,k,"batchingColorTexture"),k._colorsTexture!==null&&Ae.setValue(R,"batchingColorTexture",k._colorsTexture,ct));const Pn=X.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&at.update(k,X,Mn),(Sn||Nt.receiveShadow!==k.receiveShadow)&&(Nt.receiveShadow=k.receiveShadow,Ae.setValue(R,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Rn.envMap.value=St,Rn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(Rn.envMapIntensity.value=z.environmentIntensity),Sn&&(Ae.setValue(R,"toneMappingExposure",y.toneMappingExposure),Nt.needsLights&&zd(Rn,Sr),lt&&Y.fog===!0&&it.refreshFogUniforms(Rn,lt),it.refreshMaterialUniforms(Rn,Y,$,j,p.state.transmissionRenderTarget[b.id]),to.upload(R,Mh(Nt),Rn,ct)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(to.upload(R,Mh(Nt),Rn,ct),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ae.setValue(R,"center",k.center),Ae.setValue(R,"modelViewMatrix",k.modelViewMatrix),Ae.setValue(R,"normalMatrix",k.normalMatrix),Ae.setValue(R,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const cn=Y.uniformsGroups;for(let xn=0,Fo=cn.length;xn<Fo;xn++){const ts=cn[xn];$t.update(ts,Mn),$t.bind(ts,Mn)}}return Mn}function zd(b,z){b.ambientLightColor.needsUpdate=z,b.lightProbe.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function kd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,z,X){const Y=nt.get(b);Y.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),nt.get(b.texture).__webglTexture=z,nt.get(b.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:X,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){const X=nt.get(b);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0};const Hd=R.createFramebuffer();this.setRenderTarget=function(b,z=0,X=0){L=b,T=z,P=X;let Y=!0,k=null,lt=!1,vt=!1;if(b){const St=nt.get(b);if(St.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(R.FRAMEBUFFER,null),Y=!1;else if(St.__webglFramebuffer===void 0)ct.setupRenderTarget(b);else if(St.__hasExternalTextures)ct.rebindTextures(b,nt.get(b.texture).__webglTexture,nt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ut=b.depthTexture;if(St.__boundDepthTexture!==Ut){if(Ut!==null&&nt.has(Ut)&&(b.width!==Ut.image.width||b.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(b)}}const kt=b.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(vt=!0);const Wt=nt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Wt[z])?k=Wt[z][X]:k=Wt[z],lt=!0):b.samples>0&&ct.useMultisampledRTT(b)===!1?k=nt.get(b).__webglMultisampledFramebuffer:Array.isArray(Wt)?k=Wt[X]:k=Wt,C.copy(b.viewport),O.copy(b.scissor),F=b.scissorTest}else C.copy(_t).multiplyScalar($).floor(),O.copy(Ot).multiplyScalar($).floor(),F=Qt;if(X!==0&&(k=Hd),Z.bindFramebuffer(R.FRAMEBUFFER,k)&&Y&&Z.drawBuffers(b,k),Z.viewport(C),Z.scissor(O),Z.setScissorTest(F),lt){const St=nt.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+z,St.__webglTexture,X)}else if(vt){const St=z;for(let kt=0;kt<b.textures.length;kt++){const Wt=nt.get(b.textures[kt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+kt,Wt.__webglTexture,X,St)}}else if(b!==null&&X!==0){const St=nt.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,St.__webglTexture,X)}M=-1},this.readRenderTargetPixels=function(b,z,X,Y,k,lt,vt,Et=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=nt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&vt!==void 0&&(St=St[vt]),St){Z.bindFramebuffer(R.FRAMEBUFFER,St);try{const kt=b.textures[Et],Wt=kt.format,Ut=kt.type;if(!q.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-Y&&X>=0&&X<=b.height-k&&(b.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Et),R.readPixels(z,X,Y,k,Lt.convert(Wt),Lt.convert(Ut),lt))}finally{const kt=L!==null?nt.get(L).__webglFramebuffer:null;Z.bindFramebuffer(R.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(b,z,X,Y,k,lt,vt,Et=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=nt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&vt!==void 0&&(St=St[vt]),St)if(z>=0&&z<=b.width-Y&&X>=0&&X<=b.height-k){Z.bindFramebuffer(R.FRAMEBUFFER,St);const kt=b.textures[Et],Wt=kt.format,Ut=kt.type;if(!q.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ne),R.bufferData(R.PIXEL_PACK_BUFFER,lt.byteLength,R.STREAM_READ),b.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Et),R.readPixels(z,X,Y,k,Lt.convert(Wt),Lt.convert(Ut),0);const me=L!==null?nt.get(L).__webglFramebuffer:null;Z.bindFramebuffer(R.FRAMEBUFFER,me);const Le=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Cp(R,Le,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ne),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,lt),R.deleteBuffer(ne),R.deleteSync(Le),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,X=0){const Y=Math.pow(2,-X),k=Math.floor(b.image.width*Y),lt=Math.floor(b.image.height*Y),vt=z!==null?z.x:0,Et=z!==null?z.y:0;ct.setTexture2D(b,0),R.copyTexSubImage2D(R.TEXTURE_2D,X,0,0,vt,Et,k,lt),Z.unbindTexture()};const Vd=R.createFramebuffer(),Gd=R.createFramebuffer();this.copyTextureToTexture=function(b,z,X=null,Y=null,k=0,lt=null){lt===null&&(k!==0?(Jr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=k,k=0):lt=0);let vt,Et,St,kt,Wt,Ut,ne,me,Le;const be=b.isCompressedTexture?b.mipmaps[lt]:b.image;if(X!==null)vt=X.max.x-X.min.x,Et=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,kt=X.min.x,Wt=X.min.y,Ut=X.isBox3?X.min.z:0;else{const Pn=Math.pow(2,-k);vt=Math.floor(be.width*Pn),Et=Math.floor(be.height*Pn),b.isDataArrayTexture?St=be.depth:b.isData3DTexture?St=Math.floor(be.depth*Pn):St=1,kt=0,Wt=0,Ut=0}Y!==null?(ne=Y.x,me=Y.y,Le=Y.z):(ne=0,me=0,Le=0);const Me=Lt.convert(z.format),Nt=Lt.convert(z.type);let Te;z.isData3DTexture?(ct.setTexture3D(z,0),Te=R.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ct.setTexture2DArray(z,0),Te=R.TEXTURE_2D_ARRAY):(ct.setTexture2D(z,0),Te=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,z.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,z.unpackAlignment);const le=R.getParameter(R.UNPACK_ROW_LENGTH),Mn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Rs=R.getParameter(R.UNPACK_SKIP_PIXELS),Sn=R.getParameter(R.UNPACK_SKIP_ROWS),Sr=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,be.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,be.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,kt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Wt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ut);const Ae=b.isDataArrayTexture||b.isData3DTexture,Rn=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){const Pn=nt.get(b),cn=nt.get(z),xn=nt.get(Pn.__renderTarget),Fo=nt.get(cn.__renderTarget);Z.bindFramebuffer(R.READ_FRAMEBUFFER,xn.__webglFramebuffer),Z.bindFramebuffer(R.DRAW_FRAMEBUFFER,Fo.__webglFramebuffer);for(let ts=0;ts<St;ts++)Ae&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,nt.get(b).__webglTexture,k,Ut+ts),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,nt.get(z).__webglTexture,lt,Le+ts)),R.blitFramebuffer(kt,Wt,vt,Et,ne,me,vt,Et,R.DEPTH_BUFFER_BIT,R.NEAREST);Z.bindFramebuffer(R.READ_FRAMEBUFFER,null),Z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(k!==0||b.isRenderTargetTexture||nt.has(b)){const Pn=nt.get(b),cn=nt.get(z);Z.bindFramebuffer(R.READ_FRAMEBUFFER,Vd),Z.bindFramebuffer(R.DRAW_FRAMEBUFFER,Gd);for(let xn=0;xn<St;xn++)Ae?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Pn.__webglTexture,k,Ut+xn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Pn.__webglTexture,k),Rn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,cn.__webglTexture,lt,Le+xn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,cn.__webglTexture,lt),k!==0?R.blitFramebuffer(kt,Wt,vt,Et,ne,me,vt,Et,R.COLOR_BUFFER_BIT,R.NEAREST):Rn?R.copyTexSubImage3D(Te,lt,ne,me,Le+xn,kt,Wt,vt,Et):R.copyTexSubImage2D(Te,lt,ne,me,kt,Wt,vt,Et);Z.bindFramebuffer(R.READ_FRAMEBUFFER,null),Z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Rn?b.isDataTexture||b.isData3DTexture?R.texSubImage3D(Te,lt,ne,me,Le,vt,Et,St,Me,Nt,be.data):z.isCompressedArrayTexture?R.compressedTexSubImage3D(Te,lt,ne,me,Le,vt,Et,St,Me,be.data):R.texSubImage3D(Te,lt,ne,me,Le,vt,Et,St,Me,Nt,be):b.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,lt,ne,me,vt,Et,Me,Nt,be.data):b.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,lt,ne,me,be.width,be.height,Me,be.data):R.texSubImage2D(R.TEXTURE_2D,lt,ne,me,vt,Et,Me,Nt,be);R.pixelStorei(R.UNPACK_ROW_LENGTH,le),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Mn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Rs),R.pixelStorei(R.UNPACK_SKIP_ROWS,Sn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Sr),lt===0&&z.generateMipmaps&&R.generateMipmap(Te),Z.unbindTexture()},this.initRenderTarget=function(b){nt.get(b).__webglFramebuffer===void 0&&ct.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ct.setTextureCube(b,0):b.isData3DTexture?ct.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ct.setTexture2DArray(b,0):ct.setTexture2D(b,0),Z.unbindTexture()},this.resetState=function(){T=0,P=0,L=null,Z.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}const De=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Je=(n,t,e)=>n+(t-n)*e,ce=(n,t,e)=>{const i=De((e-n)/(t-n));return i*i*(3-2*i)},Ne=n=>{const t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)},xl=n=>(n=De(n)-1,1+(1.9+1)*n*n*n+1.9*n*n);function la(n){return()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Px(){const i=la(7),s=new Uint8Array(512*512),r=[];for(let l=0;l<64;l++)for(let c=0;c<64;c++)r.push([(c+.15+i()*.7)*8,(l+.15+i()*.7)*8,.55+i()*.45]);const a=8*.78;for(const[l,c,h]of r)for(let f=Math.floor(c-a);f<=c+a;f++)for(let d=Math.floor(l-a);d<=l+a;d++){const u=Math.hypot(d+.5-l,f+.5-c)/a;if(u>=1)continue;const g=(f+512)%512*512+(d+512)%512,_=255*h*(1-u*u);_>s[g]&&(s[g]=_)}const o=new Uf(s,512,512,Ro);return o.wrapS=o.wrapT=xs,o.generateMipmaps=!0,o.minFilter=qi,o.magFilter=qn,o.anisotropy=4,o.needsUpdate=!0,o}const Lx=Px(),Ga=n=>new jt(n),Lo=[{a:15964734,b:13658652,c:16773340,d:15964734,type:1,eye:0,line:4858896},{a:16775922,b:16775922,c:16777215,d:16777215,type:0,eye:1,line:5978678},{a:9279656,b:6121077,c:15922166,d:9279656,type:1,eye:2,line:2304051},{a:16774890,b:15634234,c:16777215,d:4932167,type:3,eye:0,line:4861738},{a:4868696,b:4868696,c:16777215,d:4868696,type:2,eye:2,line:15982560},{a:16180940,b:7293498,c:16180940,d:16180940,type:4,eye:1,line:2890260},{a:16304524,b:15312481,c:16774888,d:16304524,type:1,eye:2,line:5846300},{a:16777215,b:5657185,c:16777215,d:5657185,type:3,eye:0,line:3878968},{a:16758482,b:16751810,c:16773879,d:16758482,type:1,eye:1,line:8008533},{a:11135696,b:8837562,c:16056314,d:11135696,type:1,eye:0,line:2382154},{a:13483007,b:11836923,c:16315647,d:13483007,type:1,eye:1,line:4600439},{a:11066623,b:8833271,c:15989759,d:11066623,type:1,eye:2,line:2445172},{a:16753191,b:2890778,c:16775920,d:16753191,type:1,eye:2,line:2888720},{a:16776696,b:3486268,c:16777215,d:3486268,type:5,eye:2,line:2762288,arc:16777215}],Dx=`
  float hN = vH;
  float fv = texture2D(uStrand, vFuv).r;
  float al = 1.0;
  if (hN > 0.001) { float e = fv - hN; al = clamp(e / max(fwidth(e), 0.02) + 0.5, 0.0, 1.0); if (al < 0.02) discard; }
  vec3 fc = uA; vec3 q = vLp; int part = int(vPart + 0.5);
  float wob = (fn(q * 5.0 + uSeed) - .5);
  if (uType == 1) {
    if (part == 1) {
      float top = smoothstep(.25, .5, q.y + wob * .2);
      float bars = smoothstep(.15, .45, sin(abs(q.x) * 17.0 + 1.6 + wob * 1.5)) * smoothstep(.62, .5, abs(q.x)) * top;
      float side = smoothstep(.55, .7, abs(q.x)) * smoothstep(.2, .6, sin(q.y * 14.0 + abs(q.x) * 4.0 + wob * 2.)) * smoothstep(-.55, -.3, q.y);
      fc = mix(fc, uB, max(bars, side));
    } else if (part == 0) fc = mix(fc, uB, smoothstep(.1, .55, sin(q.y * 13.0 + wob * 3.0)) * smoothstep(.35, .6, abs(q.x)));
    else if (part == 4) fc = mix(fc, uB, smoothstep(.0, .4, sin(q.y * 15.0)));
  } else if (uType == 3) {
    float n1 = fn(q * 1.9 + uSeed * 3.1 + float(part) * 1.7), n2 = fn(q * 1.7 + 9.0 + uSeed * 5.3 + float(part));
    fc = mix(fc, uB, smoothstep(.53, .57, n1)); fc = mix(fc, uD, smoothstep(.57, .61, n2));
    if (part == 4) fc = q.y > 0.0 ? uD : uB;
    if (part == 2) fc = q.x * uSide > 0. ? uB : uD;
    if (part == 7) fc = q.x * uSide > 0. ? uB : uD;
  } else if (uType == 4) {
    if (part == 1) fc = mix(fc, uB, .92 * smoothstep(.95, .35, length((q - vec3(0., -.2, .95)) * vec3(.95, 1.1, .8))));
    else if (part == 6) fc = mix(uB, uA, smoothstep(-.35, .15, q.y));
    else if (part != 0) fc = uB;
  } else if (uType == 5) {
    if (part == 1) fc = mix(fc, uB, smoothstep(1., .86, length((vec2(abs(q.x), q.y) - vec2(.44, -.02)) * mat2(3.0, .9, -.8, 2.6))) * step(0., q.z));
    else if (part == 0) fc = mix(fc, uB, smoothstep(.22, .34, q.y));
    else if (part != 5) fc = uB;
  }
  if (part == 5) fc = uType == 4 ? mix(uB, uC, .12) : uC;
  if (uType != 4) {
    if (part == 1) {
      float m = length((q - vec3(0., -.42, .9)) * vec3(1., 1.05, 1.));
      float blaze = uType == 2 ? smoothstep(.17, .1, abs(q.x) - .10 * (-q.y)) * step(0., q.z) * smoothstep(.75, .5, q.y) : 0.;
      fc = mix(fc, uC, max(smoothstep(.62, .5, m + wob * .08), blaze));
    }
    if (part == 0 && uType != 5) fc = mix(fc, uC, smoothstep(.72, .55, length((q - vec3(0., .05, 1.)) * vec3(1.1, .75, 1.)) + wob * .1));
    if (part == 6 && uType != 3 && uType != 5) fc = mix(fc, uC, smoothstep(-.3, -.42, q.y + wob * .1));
    if (part == 3) fc = mix(fc, uC, uType == 1 || uType == 2 ? 1. : 0.);
  }
  if (part == 2) fc = mix(fc, vec3(1., .62, .64), smoothstep(.15, .45, q.z) * smoothstep(.78, .6, abs(q.x) + max(0., q.y) * .75) * .95);
  if (part == 1) fc = mix(fc, vec3(1., .42, .47), (uType == 2 ? .28 : .5) * smoothstep(.34, .08, length(vec3(abs(q.x), q.yz) - vec3(.74, -.33, .56))));
  fc *= mix(.74, 1.05, pow(hN, .7)) * (.95 + .1 * fv);
  diffuseColor = vec4(fc, al);
`,Ix=`
  float h3(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7))) * 43758.5453); }
  float fn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
    return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
               mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
`;function Ux(n,t,e,i){const s=new ci({alphaToCoverage:!0,blending:hf,blendSrc:Cl,blendDst:Al,blendSrcAlpha:Al,blendDstAlpha:Cl}),r={uStrand:{value:Lx},uA:{value:Ga(n.a)},uB:{value:Ga(n.b)},uC:{value:Ga(n.c)},uD:{value:Ga(n.d)},uType:{value:n.type},uSeed:{value:t},uSide:{value:t%2?1:-1},uN:{value:e},uLen:{value:i}};return s.onBeforeCompile=a=>{Object.assign(a.uniforms,r),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 lp; attribute float part; attribute vec2 fuv; uniform float uN, uLen;
      varying vec3 vLp; varying float vPart; varying vec2 vFuv; varying float vH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vH = 1.0 - float(gl_InstanceID) / max(uN - 1.0, 1.0); vLp = lp; vPart = part; vFuv = fuv;
      float L = uLen * (part > 1.5 && part < 3.5 ? .5 : part > 4.5 ? .4 : 1.0);
      transformed += normal * L * vH + vec3(0., -1., 0.) * L * .55 * vH * vH;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D uStrand; uniform vec3 uA, uB, uC, uD; uniform int uType; uniform float uSeed, uSide;
      varying vec3 vLp; varying float vPart; varying vec2 vFuv; varying float vH;${Ix}`).replace("#include <color_fragment>",Dx).replace("#include <opaque_fragment>",`
      float rim = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0., 1.), 2.6);
      outgoingLight += diffuseColor.rgb * rim * .55 * vH + vec3(1., .93, .8) * rim * .10 * vH;
      #include <opaque_fragment>`)},s.customProgramCacheKey=()=>"fur1",s}function Pi(n,t,e,i){const s=new Ui(1,1,1,n,n,n),r=s.attributes.position,a=s.attributes.uv,o=r.count,l=new Float32Array(o*3),c=new Float32Array(o*3),h=new Float32Array(o*3),f=new Float32Array(o).fill(t),d=new Float32Array(o*2),u=new D,g=new D,_=new D,m=new D,p=new D,w=new D;for(let S=0;S<o;S++)u.fromBufferAttribute(r,S),u.set(Math.tan(u.x*1.5708),Math.tan(u.y*1.5708),Math.tan(u.z*1.5708)).normalize(),i(u,m),g.set(Math.abs(u.x)>.8?0:1,Math.abs(u.x)>.8?1:0,0).cross(u).normalize(),_.crossVectors(u,g),i(p.copy(u).addScaledVector(g,.02).normalize(),p),i(w.copy(u).addScaledVector(_,.02).normalize(),w),p.sub(m),w.sub(m),p.cross(w).normalize(),m.toArray(l,S*3),p.toArray(c,S*3),u.toArray(h,S*3),d[S*2]=a.getX(S)*e,d[S*2+1]=a.getY(S)*e;return{pos:l,nor:c,lp:h,pt:f,fuv:d,idx:s.index.array}}const rr=(n,t,e,i,s,r)=>(a,o)=>o.set(n+a.x*i,t+a.y*s,e+a.z*r);function Do(n){const t=new He,e=(r,a=Float32Array)=>{const o=new a(n.reduce((c,h)=>c+h[r].length,0));let l=0;for(const c of n)o.set(c[r],l),l+=c[r].length;return o};t.setAttribute("position",new Ce(e("pos"),3)),t.setAttribute("normal",new Ce(e("nor"),3)),t.setAttribute("lp",new Ce(e("lp"),3)),t.setAttribute("part",new Ce(e("pt"),1)),t.setAttribute("fuv",new Ce(e("fuv"),2));const i=[];let s=0;for(const r of n){for(const a of r.idx)i.push(a+s);s+=r.pt.length}return t.setIndex(i),t}const Nn={y:1.42,z:.14,rx:1.02,ry:.8,rz:.86},Lu=Nn.y+Nn.ry+.05;function Nx(n){const t=Math.cos(-n*.42),e=Math.sin(-n*.42);return(i,s)=>{const r=Math.sqrt((1-i.y)/2+.02)*1.25,a=i.x*.36*r,o=i.y*.4;return s.set(n*.66+a*t-o*e,2.13+a*e+o*t,.1+i.z*.15*r+(i.z>0?-.05*i.z*(1-i.y):0))}}const Fx=n=>rr(n*.6,2,.3,.34,.15,.27),Ox=n=>Do([Pi(Math.round(16*n),0,1.6,rr(0,.7,0,.95,.76,.84)),Pi(Math.round(7*n),3,.5,rr(-.36,.16,.8,.26,.2,.31)),Pi(Math.round(7*n),3,.5,rr(.36,.16,.8,.26,.2,.31))]),Du=(n,t)=>Do([Pi(Math.round(18*n),1,1.7,rr(0,Nn.y,Nn.z,Nn.rx,Nn.ry,Nn.rz)),...[-1,1].map(e=>t?Pi(Math.round(9*n),7,.6,Fx(e)):Pi(Math.round(9*n),2,.6,Nx(e))),...[-1,1].map(e=>Pi(Math.round(6*n),5,.4,rr(e*.13,1.19,.93,.17,.125,.13)))]),Bx=n=>Do([Pi(Math.round(9*n),6,.7,(t,e)=>{const i=.155+.045*(1-t.y)/2;return e.set(t.x*i,-.34+t.y*.42,t.z*i)})]),zx=Do([Pi(9,4,1,(n,t)=>{const e=(n.y+1)/2,i=.135*Math.pow(Math.max(0,1-n.y*n.y),.02);return t.set(.95*Math.sin(e*2.1)+n.x*i,1.55*Math.pow(e,1.5)+n.y*.08,-.25*Math.sin(e*3)+n.z*i)})]),Vi=[[18,.7],[9,.5],[4,.36]].map(([n,t])=>{const e=r=>{const a=new Xm;return a.index=r.index,Object.assign(a.attributes,r.attributes),a.instanceCount=n,a},i=Ox(t),s=[Du(t,!1),Du(t,!0)];return{n,body:e(i),head:s.map(e),tail:e(zx),arm:e(Bx(t)),solidB:i,solidH:s}}),kx=.15,yl=new Map,Iu=(n,t,e)=>{const i=`${n}|${t%5}|${e}`;return yl.has(i)||yl.set(i,Ux(Lo[n],t%5+1,Vi[e].n,t%5===2?.2:kx)),yl.get(i)};function Hx(n,t){const e=document.createElement("canvas");e.width=e.height=256;const i=e.getContext("2d");i.fillStyle="#2a1a22",i.fillRect(0,0,256,256);const s=i.createLinearGradient(0,30,0,236);s.addColorStop(0,t),s.addColorStop(.55,t),s.addColorStop(1,n),i.fillStyle=s,i.beginPath(),i.arc(128,131,116,0,7),i.fill(),i.fillStyle="#160d18",i.beginPath(),i.ellipse(128,124,86,92,0,0,7),i.fill();const r=i.createRadialGradient(128,214,4,128,206,62);r.addColorStop(0,n),r.addColorStop(1,"rgba(0,0,0,0)"),i.globalAlpha=.55,i.fillStyle=r,i.fillRect(0,0,256,256),i.globalAlpha=1;const a=new oa(e);return a.colorSpace=je,a.anisotropy=4,a}const Vx=[["#c9f07a","#4f9a3c"],["#a9e6ff","#2f7fd0"],["#ffe27a","#d98a1e"]].map(([n,t])=>new Yn({map:Hx(n,t)})),Mc=new pi(1,28,20);{const n=Mc.attributes.position,t=Mc.attributes.uv;for(let e=0;e<n.count;e++){const i=n.getZ(e);t.setXY(e,i>0?n.getX(e)*.5+.5:0,i>0?n.getY(e)*.5+.5:0)}}const Vn=new pi(1,16,12),ed=new mi(.19,.036,8,18,Math.PI*.86);ed.rotateZ(Math.PI*.07);const nd=new mi(.078,.02,6,12,Math.PI);nd.rotateZ(Math.PI);const id=new Ji(.032,.085,6);id.rotateX(Math.PI);const Kn=n=>new ci({color:n}),Uu=new Yn({color:16777215}),Gx=Kn(16744339),Wx=Kn(9052984),Xx=Kn(16744596),qx=Kn(16777215),$x=Kn(16777215),Yx=Lo.map(n=>Kn(n.line)),Zx=Lo.map(n=>Kn(n.arc||n.line)),Jx=(()=>{const n=[];for(const a of[-1,1])for(let o=-1;o<=1;o++){const l=new di(.004,.013,.62,4);l.rotateZ(a*(-Math.PI/2+o*.17)),l.translate(a*.68,1.2+o*.08,.98-.1),n.push(l)}const t=[],e=[],i=[];let s=0;for(const a of n){t.push(...a.attributes.position.array),e.push(...a.attributes.normal.array);for(const o of a.index.array)i.push(o+s);s+=a.attributes.position.count}const r=new He;return r.setAttribute("position",new Pe(t,3)),r.setAttribute("normal",new Pe(e,3)),r.setIndex(i),r})(),Sc=new pi(1,14,10);{const n=Sc.attributes.position;for(let t=0;t<n.count;t++){const e=n.getX(t),i=.35+.65*(e+1)/2;n.setXYZ(t,(e+1)*.5,n.getY(t)*i,n.getZ(t)*i*.8)}Sc.computeVertexNormals()}const Nu=new mi(1,.06,8,40).rotateX(Math.PI/2),Ml=[16735373,4172277,16762161,10189823,15876925,3588238].map(Kn),sd=Kn(16763196),Kx=[16777215,16757713,13219583].map(Kn);function Fu(n,t){const e=new pn;for(const s of[-1,1]){const r=new Ht(Sc,n);r.scale.set(.36*t,.22*t,.13*t),s<0&&(r.rotation.y=Math.PI),r.rotation.z=s*.12,e.add(r)}const i=new Ht(Vn,n);return i.scale.setScalar(.095*t),e.add(i),e}function jx(n){const t=new pn;for(let i=0;i<5;i++){const s=new Ht(Vn,n),r=i/5*6.283;s.position.set(Math.cos(r)*.13,Math.sin(r)*.13,0),s.scale.set(.105,.105,.05),t.add(s)}const e=new Ht(Vn,sd);return e.scale.set(.08,.08,.08),e.position.z=.03,t.add(e),t}const Ou=Kn(16777215),Qx=(()=>{const n=new Ji(.4,.85,18,8,!0),t=n.attributes.position;for(let e=0;e<t.count;e++){const i=(t.getY(e)+.425)/.85;t.setX(e,t.getX(e)+.34*i*i),t.setY(e,t.getY(e)+.425-.16*i*i)}return n.computeVertexNormals(),n})(),t1=new mi(.4,.1,8,22).rotateX(Math.PI/2);function e1(n){const t=new pn,e=new Ht(Vn,Ou);return e.scale.setScalar(.13),e.position.set(.34,.69,0),t.add(new Ht(Qx,n),new Ht(t1,Ou),e),t}const Bu=1,n1=new Yn({colorWrite:!1,depthWrite:!1}),i1=(n,t)=>Nn.z+Nn.rz*Math.sqrt(Math.max(0,1-(n/Nn.rx)**2-((t-Nn.y)/Nn.ry)**2)),Zs=new D;class zu{constructor({coat:t,seed:e,scale:i,deco:s="mix"}){this.coat=t,this.seed=e,this.scale=i,this.lod=-1,this.root=new pn,this.sq=new pn,this.root.add(this.sq);const r=Iu(t,e,0),a=u=>{const g=new Ht(u,r);return g.receiveShadow=!0,g};this.folded=Ne(e+31)<.2?1:0,this.side=Ne(e+3)>.5?1:-1,this.gest=Math.floor(Ne(e+17)*3),this.wide=Ne(e+23)<.35,this.fur=a(Vi[0].body),this.hfur=a(Vi[0].head[this.folded]),this.tail=a(Vi[0].tail),this.tail.position.set(.3*this.side,.2,-.72),this.tail.scale.x=this.side,this.arms=[-1,1].map(u=>{const g=a(Vi[0].arm);return g.position.set(u*.76,1.02,.34),g});const o=u=>{const g=new Ht(u,n1);return g.castShadow=!0,g};this.shadow=[o(Vi[2].solidB),o(Vi[2].solidH[this.folded])],this.neck=new pn,this.neck.position.set(0,Bu,.1),this.head=new pn,this.head.position.set(0,-Bu,-.1),this.neck.add(this.head),this.face=new pn,this.head.add(this.hfur,this.shadow[1],this.face),this.sq.add(this.fur,this.tail,...this.arms,this.shadow[0],this.neck);const l=s==="mix"?Ne(e+41):s==="bow"?.1:1,c=Ml[Math.floor(Ne(e+43)*Ml.length)];if(l<.2){const u=Fu(c,1);u.position.set(0,.66,1.06),u.rotation.x=.25,this.sq.add(u)}else if(l<.4){const u=new Ht(Nu,c);u.scale.set(.96,1,.98),u.position.set(0,.74,.06),u.rotation.x=.2;const g=new Ht(Vn,sd);g.scale.setScalar(.13),g.position.set(0,.5,1.06),this.sq.add(u,g)}else if(l<.52){const u=Fu(c,.95);u.position.set(-this.side*.72,2,.62),u.rotation.z=this.side*.5,this.head.add(u)}else if(l<.66){const u=jx(Kx[e%3]);u.position.set(-this.side*.7,1.98,.66),u.rotation.set(-.3,-this.side*.4,0),this.head.add(u)}if(s==="xmas"){const u=Ml[e%3===1?5:4],g=new Ht(Nu,u);g.scale.set(.95,2.6,.97),g.position.set(0,.8,.08),g.rotation.x=.16;const _=new Ht(Vn,u);_.scale.set(.15,.3,.07),_.position.set(this.side*.34,.52,1.07),_.rotation.x=-.15,this.sq.add(g,_);const m=e1(u);m.position.set(-this.side*.66,2.02,.22),m.rotation.set(.12,0,this.side*.5),this.head.add(m)}const h=(u,g,_,m,p,w,S=w,y=w)=>{const A=new Ht(u,g);return A.position.set(_,m,p),A.scale.set(w,S,y),this.face.add(A),A};this.eyes=[-1,1].map(u=>{const g=u*.43,_=1.42,m=new pn;m.position.set(g,_,i1(g,_)+.07),m.rotation.set(-.04,u*.32,0),this.face.add(m);const p=new pn;m.add(p);const w=new Ht(Mc,Vx[Lo[t].eye]);p.add(w);const S=new Ht(Vn,Uu);S.position.set(-.28,.38,.87),S.scale.set(.3,.32,.1),p.add(S);const y=new Ht(Vn,Uu);y.position.set(.32,-.36,.9),y.scale.set(.15,.15,.08),p.add(y);const A=new Ht(ed,Zx[t]);return A.position.set(0,-.06,.135),m.add(A),{w:m,e:p,b:w,a:A}}),h(Vn,Gx,0,1.285,1.085,.082,.056,.05),this.lips=[-1,1].map(u=>h(nd,Yx[t],u*.076,1.185,1.105,1)),this.mouth=new pn,this.mouth.position.set(0,1.2,1.06),this.mouth.rotation.x=.12,this.face.add(this.mouth);const f=new Ht(Vn,Wx);f.position.set(0,-.5,0),f.scale.set(.5,.5,.25),this.mouth.add(f);const d=new Ht(Vn,Xx);d.position.set(0,-.72,.15),d.scale.set(.33,.22,.16),this.mouth.add(d),this.fangs=[-1,1].map(u=>h(id,$x,u*.085,1.12,1.1,1)),h(Jx,qx,0,0,0,1)}setLod(t){if(t===this.lod)return;this.lod=t;const e=Vi[t],i=Iu(this.coat,this.seed,t);this.fur.geometry=e.body,this.hfur.geometry=e.head[this.folded],this.tail.geometry=e.tail;for(const s of this.arms)s.geometry=e.arm;for(const s of[this.fur,this.hfur,this.tail,...this.arms])s.material=i;for(const s of this.shadow)s.visible=t<2}pose(t){const{t:e,x:i}=t,s=t.sy,r=1/Math.sqrt(s),a=this.scale*t.pop,o=this.seed;this.sq.scale.set(a*r,a*s,a*r),this.sq.rotation.z=Math.sin(t.beat*Math.PI+o)*.045,this.tail.rotation.z=-this.side*(.1+.2*Math.sin(e*2.6+o*1.7));const l=this.root.position,c=t.look.x-l.x,h=t.look.z-l.z,f=t.look.y-l.y-1.4*this.scale,d=i>-.3&&i<.5?Math.max(1-ce(-.3,-.06,i),ce(.12,.5,i)):1,u=ce(-1,2,h)*d,g=De(t.open)*ce(.05,.17,i),_=Math.sin(t.beat*Math.PI+o*2.1);this.neck.rotation.set(-.2*g-u*De(Math.atan2(f,Math.hypot(c,h)+1)*.3,-.08,.24),u*De(Math.atan2(c,Math.max(1,h))*.5,-.38,.38)+.1*g*this.side,(.05*d+.07*g)*_);const m=De(t.happy)*ce(-.02,.09,i);this.arms.forEach((L,M)=>{const x=M?1:-1,C=this.gest===0||this.gest===1==(M===1),O=.3+.07*Math.sin(t.beat*Math.PI+M*Math.PI);L.rotation.set(Je(-.45,-.2,m),0,x*(O+m*(C?1.95+.2*Math.sin(e*17+M):.55)))});const p=De(t.open),w=.37+.17*p-.1*ce(.3,1,t.vowel||0);this.mouth.visible=p>.04,this.mouth.scale.set(w*(.6+.4*p),.54*p,.42*(.5+.5*p));for(const L of this.fangs)L.visible=p>.3;for(const L of this.lips)L.visible=p<.3;const S=2.4+Ne(this.seed)*2.2,y=(e+Ne(this.seed+9)*S)%S,A=y<.16?Math.sin(y/.16*Math.PI):0,T=Math.max(0,1-Math.max(A,t.happy*(this.wide?1-ce(.13,.19,i):1)))*(1+.1*(t.wow||0)),P=this.lod<2&&T>.45;P&&this.root.updateMatrixWorld(!0);for(const L of this.eyes){if(L.e.visible=T>.45,L.a.visible=!L.e.visible,L.e.scale.set(.27*(1+.06*(t.wow||0)),.295*T,.15),!P){L.b.rotation.set(-.1,0,0);continue}Zs.copy(t.look),L.w.worldToLocal(Zs),L.b.rotation.set(De(-Math.atan2(Zs.y,Math.max(.3,Math.abs(Zs.z)))*.5,-.42,.3),De(Math.atan2(Zs.x,Math.max(.3,Zs.z))*.5,-.4,.4),0)}}}function mn(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new He;let c=0;for(let h=0;h<n.length;++h){const f=n[h];let d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0;const f=[];for(let d=0;d<n.length;++d){const u=n[d].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(f)}for(const h in r){const f=ku(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){const u=[];for(let _=0;_<a[h].length;++_)u.push(a[h][_][d]);const g=ku(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function ku(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Ce(a,e,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const f=l/e;for(let d=0,u=h.count;d<u;d++)for(let g=0;g<e;g++){const _=h.getComponent(d,g);o.setComponent(d+f,g,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const Qe=(n,t)=>{n=n.index?n.toNonIndexed():n,n.deleteAttribute("uv");const e=new jt(t),i=new Float32Array(n.attributes.position.count*3);for(let s=0;s<i.length;s+=3)e.toArray(i,s);return n.setAttribute("color",new Ce(i,3)),n},ve=(n,t,e,i,s,r,a,o=0)=>{const l=new Ui(n,t,e);return l.rotateZ(o),l.translate(i,s,r),Qe(l,a)},se=(n,t,e,i,s,r=1,a=18)=>{const o=new pi(n,a,Math.round(a*.66));return o.scale(1,r,1),o.translate(t,e,i),Qe(o,s)},sn=new ci({vertexColors:!0});function s1(){const n=document.createElement("canvas");n.width=n.height=512;const t=n.getContext("2d"),e=la(3);t.fillStyle="#e8b84e",t.fillRect(0,0,512,512);for(let s=0;s<5200;s++){const r=30+e()*70,a=e()*512,o=e()*512-40;t.strokeStyle=["#f7d77c","#c98f2e","#ffe7a0","#d9a43c","#b67e27"][e()*5|0],t.globalAlpha=.55,t.lineWidth=1+e()*2,t.beginPath(),t.moveTo(o,a),t.lineTo(o+r,a+(e()-.5)*16),t.stroke()}const i=new oa(n);return i.colorSpace=je,i.wrapS=i.wrapT=xs,i.anisotropy=8,i}function dn(n,t,e,i){const s=new Nf(n,t,e.length),r=new Fe;return e.forEach((a,o)=>{r.position.set(a.x,a.y||0,a.z),r.rotation.set(a.rx||0,a.ry||0,0),r.scale.setScalar(a.s||1),r.updateMatrix(),s.setMatrixAt(o,r.matrix),a.c&&s.setColorAt(o,a.c)}),s.castShadow=!!i,s.receiveShadow=!0,s.frustumCulled=!1,s}function rd(n,t,e){const i=new Ht(new pi(180,32,20),new fi({side:gn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 p; void main(){ float h = clamp(p.y*2.6,0.,1.); vec3 c = mix(${n}, ${t}, smoothstep(0.,.35,h)); c = mix(c, ${e}, smoothstep(.3,1.,h)); gl_FragColor = vec4(c,1.); }`}));return i.renderOrder=-1,i}function r1(n,t){const e=la(42),i=22,s=i-t+60,r=rd("vec3(1.,.90,.74)","vec3(.62,.86,1.)","vec3(.30,.62,.97)");n.add(r);const a=document.createElement("canvas");a.width=a.height=512;const o=a.getContext("2d");o.fillStyle="#86cb4f",o.fillRect(0,0,512,512);for(let F=0;F<9e3;F++)o.fillStyle=["#94d95c","#78bd45","#a4e36c","#6fb340"][e()*4|0],o.globalAlpha=.4,o.fillRect(e()*512,e()*512,2,4+e()*9);const l=new oa(a);l.colorSpace=je,l.wrapS=l.wrapT=xs,l.repeat.set(26,s/7),l.anisotropy=8;const c=new Ht(new Ts(180,s),new ci({map:l}));c.rotation.x=-Math.PI/2,c.position.z=i-s/2,c.receiveShadow=!0,n.add(c);const h=[];for(let F=0;F<6;F++){const V=new Ji(.045,.34+e()*.25,3);V.translate(0,.17,0),V.rotateZ((e()-.5)*.9),V.rotateY(e()*6),V.translate((e()-.5)*.2,0,(e()-.5)*.2),h.push(Qe(V,["#6fbb3e","#8ed653","#a6e86a"][F%3]))}const f=(F,V)=>Array.from({length:F},()=>({x:(e()-.5)*V,z:i-e()*(s-40),ry:e()*6,s:.7+e()*.8}));n.add(dn(mn(h),sn,f(5200,26)));const d=[Qe(new di(.02,.02,.4,4).translate(0,.2,0),"#5ea436"),se(.07,0,.43,0,"#ffd23e",.7,7)];for(let F=0;F<6;F++){const V=F/6*6.283;d.push(se(.085,Math.cos(V)*.12,.42,Math.sin(V)*.12,"#ffffff",.4,6))}const u=["#ffffff","#ffb3cf","#ffd9f0","#c9b6ff","#fff2a8"].map(F=>new jt(F));n.add(dn(mn(d),sn,f(900,24).map(F=>({...F,s:1+e()*.8,c:u[e()*5|0]}))));const g=[ve(.24,1.5,.12,0,.75,0,"#fffaf0"),ve(.24,1.5,.12,0,.75,1.05,"#fffaf0")];g.push(ve(.1,.16,2.1,-.1,.45,.5,"#f3e8d6"),ve(.1,.16,2.1,-.1,1.05,.5,"#f3e8d6"));const _=[];for(let F=i;F>t-6;F-=2.1)_.push({x:-7.6,z:F},{x:7.6,z:F});n.add(dn(mn(g),sn,_,!0));const m=mn([Qe(new di(.3,.42,2.4,8).translate(0,1.2,0),"#9a6a43"),se(1.7,0,3.4,0,"#5fb548",.95),se(1.2,-1.1,2.9,.3,"#6cc452"),se(1.25,1.1,3,.2,"#57aa43"),se(1.05,.2,4.6,.2,"#7ed062")]),p=[];for(let F=i-6;F>t-10;F-=4.6)for(const V of[-1,1])p.push({x:V*(11.5+e()*5),z:F+e()*3,ry:e()*6,s:.9+e()*.7});n.add(dn(m,sn,p,!0));const w=[];for(let F=i;F>t-30;F-=20)for(const V of[-1,1])w.push({x:V*(44+e()*12),y:-9,z:F,s:1+e()*.5});n.add(dn(se(20,0,0,0,"#8fd45f",.8),sn,w));const S=mn([se(2.2,0,0,0,"#ffffff",.75),se(1.6,2.1,-.2,0,"#ffffff",.75),se(1.5,-2,-.25,.2,"#ffffff",.75),se(1.4,.8,.9,0,"#ffffff",.8)]),y=new ci({vertexColors:!0,emissive:10467544,emissiveIntensity:.45,fog:!1}),A=dn(S,y,Array.from({length:26},(F,V)=>({x:Je(-34,34,e()),y:20+e()*18,z:-80-e()*50,s:1+e()*1.3})));A.receiveShadow=!1,n.add(A);const T=t-14,P="#d8483c",L="#fff6ea",M=[ve(17,9,8,0,4.5,T-4,P)],x=new mo([[-8.5,9],[-6.4,13],[0,16],[6.4,13],[8.5,9]].map(F=>new dt(...F)));M.push(Qe(new ta(x,{depth:8,bevelEnabled:!1}).translate(0,0,T-8),P));const C=(F,V,W,B)=>ve(Math.hypot(W-F,B-V)+.5,.7,9,(F+W)/2,(V+B)/2+.2,T-3.8,"#7c5a55",Math.atan2(B-V,W-F));M.push(C(-9.2,8.6,-6.4,13),C(-6.4,13,0,16),C(0,16,6.4,13),C(6.4,13,9.2,8.6));for(let F=-8;F<=8;F+=1.6)M.push(ve(.07,9,.1,F,4.5,T+.02,"#c03c33"));M.push(ve(.5,9,.3,-8.3,4.5,T+.1,L),ve(.5,9,.3,8.3,4.5,T+.1,L),ve(17,.5,.3,0,9,T+.1,L)),M.push(ve(3.6,3,.2,0,11.6,T+.1,L),ve(3,2.4,.3,0,11.6,T+.12,"#8c4a3a"),ve(3.6,.3,.4,0,11.6,T+.15,L,.69),ve(3.6,.3,.4,0,11.6,T+.15,L,-.69));const O=new Ht(mn(M),sn);return O.castShadow=!0,n.add(O),{sky:r,clouds:A,tick(){},dispose:()=>{l.dispose(),c.material.dispose(),r.material.dispose(),y.dispose()}}}function a1(n){const t=la(11),e=[Qe(new pi(n*.93,24,16),"#d92f63")],i=new Jn;for(let r=0;r<46;r++){const a=(t()-.5)*1.1*n,o=Math.sqrt(n*n-a*a)*.97,l=new mi(o,n*.062,6,40);l.translate(0,0,a),l.applyMatrix4(new ye().makeRotationFromEuler(i.set(Math.floor(t()*5)*1.25+t()*.25,Math.floor(t()*4)*.8+t()*.2,0))),e.push(Qe(l,["#ff5c8d","#ff7ba3","#f0447a","#ff93b5"][r%4]))}const s=new Ht(mn(e),sn);return s.castShadow=!0,s}const o1=new Set(["jingle_bells","we_wish_you","deck_the_halls","elochka","auld_lang_syne","silent_night","joy_to_the_world","o_christmas_tree","carol_of_the_bells","jolly_old_st_nicholas","god_rest_ye","good_king_wenceslas"]),bc=n=>o1.has(n),un="#f0f4ff",l1="#cfdcf2",Sl={fog:14275566,hemi:[14673663,12831722,2],sun:[16769988,2.25]},Hu=(n,t,e,i)=>Qe(new Ji(n,t,12).translate(0,e+t/2,0),i),Dr=(n,t,e,i,s,r,a)=>Qe(new di(n,t,e,10).translate(i,s+e/2,r),a);function c1(n,t){const e=la(77),i=22,s=i-t+60,r=[],a=rd("vec3(1.,.83,.76)","vec3(.78,.76,.96)","vec3(.42,.52,.88)");n.add(a);const o=document.createElement("canvas");o.width=o.height=512;const l=o.getContext("2d");l.fillStyle=un,l.fillRect(0,0,512,512);for(let I=0;I<260;I++)l.globalAlpha=.1,l.fillStyle=I%2?"#b9cbec":"#ffffff",l.beginPath(),l.ellipse(e()*512,e()*512,14+e()*40,5+e()*12,0,0,7),l.fill();for(let I=0;I<700;I++)l.globalAlpha=.8,l.fillStyle="#ffffff",l.fillRect(e()*512,e()*512,2,2);const c=new oa(o);c.colorSpace=je,c.wrapS=c.wrapT=xs,c.repeat.set(26,s/7),c.anisotropy=8;const h=new Ht(new Ts(180,s),new ci({map:c}));h.rotation.x=-Math.PI/2,h.position.z=i-s/2,h.receiveShadow=!0,n.add(h);const f=(I,G)=>Array.from({length:I},()=>({x:(e()-.5)*G,z:i-e()*(s-40),ry:e()*6,s:.6+e()*.9}));n.add(dn(se(.5,0,-.04,0,un,.36,10),sn,f(700,26)));const d=[se(.1,0,.12,0,"#e8344a",1,7),se(.1,.15,.1,.08,"#ff4d61",1,7),se(.1,-.04,.1,.16,"#d92a40",1,7)];for(const I of[.4,2.4,4.4]){const G=new pi(.24,7,5);G.scale(1,.22,.5),G.translate(.24,.07,0),G.rotateY(I),d.push(Qe(G,"#2f8f4e"))}n.add(dn(mn(d),sn,f(260,14)));const u="#b57a52",g=[ve(.26,1.5,.14,0,.75,0,u),ve(.26,1.5,.14,0,.75,1.05,u),ve(.1,.16,2.1,-.1,.45,.5,"#9c6644"),ve(.1,.16,2.1,-.1,1.05,.5,"#9c6644"),se(.24,0,1.52,0,un,.6,8),se(.24,0,1.52,1.05,un,.6,8),ve(.16,.1,2.1,-.1,1.17,.5,un)],_=[];for(let I=i;I>t-6;I-=2.1)_.push({x:-7.6,z:I},{x:7.6,z:I});n.add(dn(mn(g),sn,_,!0));const m=[[1.75,2,.9],[1.4,1.8,2.1],[1,1.6,3.2]],p=mn([Dr(.26,.34,1.1,0,0,0,"#7d5338"),...m.flatMap(([I,G,q],Z)=>[Hu(I,G,q,["#2c7d55","#338c5f","#3d9d6b"][Z]),Hu(I*.62,G*.62,q+G*.4,un)]),se(.9,0,0,0,un,.35,12)]),w=[];for(let I=i-6;I>t-10;I-=4.6)for(const G of[-1,1])w.push({x:G*(11+e()*5),z:I+e()*3,ry:e()*6,s:1+e()*.7});n.add(dn(p,sn,w,!0));const S=[];for(let I=i;I>t-30;I-=20)for(const G of[-1,1])S.push({x:G*(44+e()*12),y:-9,z:I,s:1+e()*.5});n.add(dn(se(20,0,0,0,un,.8),sn,S));const y=mn([se(2.2,0,0,0,"#ffffff",.75),se(1.6,2.1,-.2,0,"#ffffff",.75),se(1.5,-2,-.25,.2,"#ffffff",.75),se(1.4,.8,.9,0,"#ffffff",.8)]),A=new ci({vertexColors:!0,emissive:12167384,emissiveIntensity:.45,fog:!1}),T=dn(y,A,Array.from({length:20},()=>({x:Je(-34,34,e()),y:22+e()*18,z:-80-e()*50,s:1+e()*1.3})));T.receiveShadow=!1,n.add(T);const P=["#ff4d5e","#ffd23e","#4fd67a","#4fb4ff","#ff8be0"].map(I=>new jt(I)),L=[[],[],[]];let M=0;const x=(I,G,q,Z=1)=>{L[M%3].push({x:I,y:G,z:q,s:Z,c:P[M%5]}),M++};for(const I of w)m.forEach(([G,,q],Z)=>{for(let st=0;st<6-Z;st++){const nt=I.ry+(st+Z*.5)/(6-Z)*6.283;x(I.x+Math.cos(nt)*G*I.s*.97,(q+.12)*I.s,I.z+Math.sin(nt)*G*I.s*.97,1.25)}});const C=[],O=(I,G,q,Z,st)=>{const nt=[];for(let ct=0;ct<=Z;ct++){const Bt=ct/Z,It=new D().lerpVectors(I,G,Bt);It.y-=q*4*Bt*(1-Bt),nt.push(It),ct&&ct<Z&&x(It.x,It.y-.14,It.z,st)}C.push(Qe(new Kc(new Bf(nt),Z*2,.03,4),"#2f5a45"))},F=(...I)=>new D(...I),V=[];for(const I of[-1,1]){let G=null;for(let q=i-4;q>t-4;q-=6.3){V.push({x:I*7.6,z:q,s:1});const Z=F(I*7.6,3.5,q);G&&O(G,Z,.75,8,1.15),G=Z}}const W=[];for(let I=0;I<9;I++)W.push(Dr(.13,.13,.4,0,I*.4,0,I%2?"#e23c50":"#fff7f4"));W.push(se(.26,0,3.62,0,un,.7,10)),n.add(dn(mn(W),sn,V,!0));const B=t-14,j="#c8433b",$="#fff6ea",rt=[ve(17,9,8,0,4.5,B-4,j)],ft=[[-8.5,9],[-6.4,13],[0,16],[6.4,13],[8.5,9]];rt.push(Qe(new ta(new mo(ft.map(I=>new dt(...I))),{depth:8,bevelEnabled:!1}).translate(0,0,B-8),j));const _t=[[-9.2,8.6],[-6.4,13],[0,16],[6.4,13],[9.2,8.6]];for(let I=0;I<4;I++){const[G,q]=_t[I],[Z,st]=_t[I+1],nt=Math.hypot(Z-G,st-q)+.5,ct=Math.atan2(st-q,Z-G),Bt=(G+Z)/2,It=(q+st)/2;rt.push(ve(nt,.5,9,Bt,It+.1,B-3.8,"#7c5a55",ct),ve(nt+.2,.75,9.4,Bt,It+.65,B-3.7,un,ct));for(let E=0;E<7;E++){const v=(E+.5)/7,H=.35+.5*Ne(I*9+E),J=new Ji(.12,H,6);J.rotateX(Math.PI),J.translate(Je(G,Z,v),Je(q,st,v)-.15-H/2,B+.75),rt.push(Qe(J,l1))}}for(const[I,G]of _t.slice(1,4))rt.push(se(.62,I,G+.7,B+.4,un,.8,12));for(let I=-8;I<=8;I+=1.6)rt.push(ve(.07,9,.1,I,4.5,B+.02,"#b0382f"));rt.push(ve(.5,9,.3,-8.3,4.5,B+.1,$),ve(.5,9,.3,8.3,4.5,B+.1,$),ve(17,.5,.3,0,9,B+.1,$),ve(17,.22,.7,0,9.35,B+.3,un));for(let I=0;I<14;I++){const G=I/14*6.283;rt.push(se(.42,Math.cos(G)*1.35,11.7+Math.sin(G)*1.35,B+.4,I%2?"#2f8f4e":"#3aa35c",1,8)),I%2&&x(Math.cos(G)*1.35,11.7+Math.sin(G)*1.35,B+.85,1.5)}rt.push(se(.32,-.4,10.3,B+.8,"#e8344a",.7,10),se(.32,.4,10.3,B+.8,"#e8344a",.7,10),se(.2,0,10.3,B+.9,"#ff5a6c",1,8));const Ot=new Ht(mn(rt),sn);Ot.castShadow=!0,n.add(Ot);for(let I=0;I<4;I++)O(F(..._t[I],B+.95),F(..._t[I+1],B+.95),.35,9,1.7);for(let I=0;I<4;I++)O(F(-8.4+I*4.2,8.8,B+.5),F(-4.2+I*4.2,8.8,B+.5),.9,9,1.6);const Qt=new mo;for(let I=0;I<10;I++){const G=I/10*6.283+Math.PI/2,q=I%2?.55:1.2;Qt[I?"lineTo":"moveTo"](Math.cos(G)*q,Math.sin(G)*q)}const ae=new Yn({color:16767050,fog:!1}),te=new Ht(new ta(Qt,{depth:.3,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:2}),ae);te.position.set(0,17.6,B+.3),n.add(te),n.add(new Ht(mn(C),sn));const Q=[se(.8,0,.65,0,un,.95),se(.58,0,1.75,0,un),se(.42,0,2.6,0,un),Qe(new Ji(.08,.45,8).rotateX(Math.PI/2).translate(0,2.58,.55),"#ff8b3d"),Qe(new mi(.42,.12,8,20).rotateX(Math.PI/2).translate(0,2.2,0),"#e8344a"),ve(.2,.6,.12,.22,1.9,.55,"#e8344a",.15),Dr(.52,.52,.08,0,2.92,0,"#3b3f63"),Dr(.34,.36,.5,0,2.95,0,"#3b3f63"),Dr(.365,.37,.12,0,3.02,0,"#e8344a")];for(const I of[-1,1])Q.push(se(.06,I*.16,2.7,.38,"#23263f",1,8),Qe(new di(.04,.05,.9,5).rotateZ(I*-1).translate(I*.9,2,0),"#7d5338"));for(const I of[1.55,1.85])Q.push(se(.06,0,I,.57,"#23263f",1,8));n.add(dn(mn(Q),sn,[{x:-6.6,z:t+7,ry:.35,s:.95},{x:6.6,z:t+7,ry:-.35,s:.95}],!0));const et=new pi(.13,8,6);L.forEach(I=>{const G=new Yn,q=dn(et,G,I);q.receiveShadow=!1,r.push(G),n.add(q)});const yt=900,Pt=new Float32Array(yt*3),bt=new Float32Array(yt);for(let I=0;I<yt;I++)Pt.set([e(),e(),e()],I*3),bt[I]=e();const Zt=new He;Zt.setAttribute("position",new Ce(Pt,3)),Zt.setAttribute("s",new Ce(bt,1));const oe=new fi({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},c:{value:F()},k:{value:1}},vertexShader:"attribute float s; uniform float t, k; uniform vec3 c; varying float a; void main(){ vec3 B = vec3(26., 18., 34.); vec3 p = position * B; p.y -= t * (1.3 + s * 1.2); p.x += sin(t * (.6 + s) + s * 40.) * .6 + t * .35; vec3 o = c - vec3(13., 9., 32.); p = o + mod(p - o, B); vec4 m = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * m; float d = -m.z; gl_PointSize = k * (.07 + .07 * s) / max(d, .1); a = smoothstep(1.5, 4., d) * (1. - smoothstep(24., 32., d)); }",fragmentShader:"varying float a; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(1., 1., 1., a * .92 * smoothstep(.5, .28, d)); }"}),R=new om(Zt,oe);return R.frustumCulled=!1,R.renderOrder=4,n.add(R),{sky:a,clouds:T,tick(I,G,q){oe.uniforms.t.value=I,oe.uniforms.c.value.copy(G.position),oe.uniforms.k.value=q/Math.tan(G.fov*Math.PI/360),r.forEach((Z,st)=>Z.color.setScalar(.78+.42*Math.sin(I*3.2+st*2.094))),te.rotation.y=.35*Math.sin(I*.8)},dispose:()=>{c.dispose();for(const I of[h.material,a.material,A,oe,ae,...r])I.dispose()}}}const Ei=.43,bl=.09;let gs,Ue,Js,Ze,Gi,Hn,Qc,Ki=0;function h1(n){gs=n,Ue=n.notes.map(([t,e,i])=>({t,dur:e,midi:i})),Ze=Ue.length,Js=60/n.bpm,Gi=Ue[0].t,Hn=Ue[Ze-1],Ki=n.end,Qc=Math.round(Ue.reduce((t,e)=>t+e.midi,0)/Ze)-71}const u1=n=>De(1.3-(n-Qc-67)*.056,.74,1.34);function Wa(n,t=1){if(n<0)return 1+.05*ce(-.25,-.08,n)*ce(0,-.08,n);const e=n<.055?Math.sin(n/.055*Math.PI/2):Math.exp(-7.5*(n-.055))*Math.cos(15*(n-.055));return 1-.4*t*e}function Xa(n,t){const e=n-t.t;return e<-.035||e>t.dur+.06?0:ce(-.035,.035,e)*(1-ce(t.dur*.62,t.dur+.04,e))}function Vu(n){let t=0;for(;t+1<Ze&&Ue[t+1].t-.035<=n;)t++;return t}const f1=.65;class th{constructor(t,e,i,s,r=!1){this.game=r?{x:0,hand:0,off:0,from:0,target:0,auto:1,next:0,fall:null,hist:[],good:[],exact:0}:null,h1(e);const a=this.r=s||new Rx({canvas:t,antialias:!0,powerPreference:"high-performance"});a.toneMapping=uf,a.toneMappingExposure=1.02,a.shadowMap.enabled=!0,a.shadowMap.type=cf;const o=this.s=new Qp;this.cam=new In(46,9/16,.3,260);const l=this.winter=bc(e.id),c=new ci({color:15791359});o.fog=new $c(l?Sl.fog:14216402,42,120),o.add(new Hm(...l?Sl.hemi:[15003903,12175754,2.1]));const h=this.sun=new Wm(...l?Sl.sun:[16773330,2.5]);h.castShadow=!0,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-13,right:13,top:22,bottom:-20,near:1,far:70}),h.shadow.bias=-6e-4,h.shadow.normalBias=.06,h.shadow.radius=5,o.add(h,h.target),this.straw=s1();const f=new ci({map:this.straw}),d=new di(1,1.04,1,36),u=[16748464,3515231].map((M,x)=>new ci({color:l&&!x?14826576:M})),g=new di(1.1,1.14,.16,32),_=new mi(1.03,.035,6,40).rotateX(Math.PI/2);let m=0,p=0;this.path=Ue.map((M,x)=>{if(x){const ft=M.t-Ue[x-1].t-Js;m-=Math.max(2.1,2.85+(ft<0?2.4:1.5)*ft)*(r?1.22:1)}const C=x===Ze-1,O=C?1.45:u1(M.midi),F=3.5+(M.midi-Qc-72)*.1+(C?1.3:0),V=F-Lu*O;if(C&&(m-=3),r&&x){const ft=M.t-Ue[x-1].t,_t=ft<.32?.8:1.6;let Ot=Ne(x*7+Ze)>.5?1:-1;Math.abs(p+Ot*_t)>1.75&&(Ot=-Ot),p+=Ot*_t}const W=C?0:r?p:(x%2?1:-1)*(1.2+.2*Math.sin(x*1.3))+.35*Math.sin(x*.31),B=new zu({coat:i.coats[(x*3+(x>>3))%i.coats.length],seed:x+1,scale:O,deco:i.deco});B.root.position.set(W,V,m),B.root.rotation.set(-.12,-W*.07,0),o.add(B.root);const j=new Ht(d,f);j.scale.set(O*1.02,V,O*1.02),j.position.set(W,V/2,m),j.rotation.y=x*1.7,j.castShadow=j.receiveShadow=!0;const $=new Ht(_,u[l?x%2:0]);$.scale.set(O*1.02,1,O*1.02),$.position.set(W,V*.5,m),o.add(j,$);const rt=[j,$];if(l){const ft=new Ht(g,c);ft.scale.set(O,1,O),ft.position.set(W,V-.07,m),ft.receiveShadow=!0,o.add(ft),rt.push(ft)}return{cat:B,i:x,x:W,z:m,h:V,top:F,scale:O,n:M,pop:M.t-3.3,parts:rt}}),this.zLast=m,this.extra=[];const w=(M,x,C,O,F,V,W)=>{const B=new zu({coat:i.coats[(F*5+(F>>2))%i.coats.length],seed:F,scale:O,deco:i.deco});B.root.position.set(M,x,C),B.root.rotation.y=-M*.045,o.add(B.root),this.extra.push({cat:B,z:C,kind:V,from:W})},S=Ue.findIndex(M=>M.t>=gs.choirFrom);let y=0;for(let M=this.path[S].z-3;M>m+8;M-=5.2)for(const x of[-1,1]){const C=new Ht(d,f);if(C.scale.set(1,.9,1),C.position.set(x*4.9,.45,M+x),C.castShadow=C.receiveShadow=!0,o.add(C),l){const O=new Ht(g,c);O.position.set(C.position.x,.84,C.position.z),O.receiveShadow=!0,o.add(O)}w(x*4.9,.9,M+x,.82,100+y++,"side",gs.choirFrom)}this.steps=[];const A=m-6.5;[5,4,5,4,5].forEach((M,x)=>{const C=.7+x*1.55,O=A-x*1.75,F=11.6,V=new Ht(new Ui(F,C,1.85),f);V.position.set(0,C/2,O),V.castShadow=V.receiveShadow=!0;const W=V.geometry.attributes.uv;for(let B=0;B<W.count;B++)W.setXY(B,W.getX(B)*3,W.getY(B)*Math.max(.5,C/3));if(o.add(V),this.steps.push(V),l){const B=new Ht(new Ui(F+.16,.18,1.95),c);B.position.set(0,C/2-.06,.04),B.receiveShadow=!0,V.add(B)}for(let B=0;B<M;B++)w((B-(M-1)/2)*2.25,C,O,.84+.1*Ne(x*9+B),200+x*7+B,"choir",gs.choirAll)}),this.zc=A,this.choirN=99;let T=0;for(const M of[5,4,5,4,5])this.extra.filter(C=>C.kind==="choir").slice(T,T+M).sort((C,O)=>Math.abs(C.cat.root.position.x)-Math.abs(O.cat.root.position.x)).forEach((C,O)=>{C.place=T+O}),T+=M;this.world=(l?c1:r1)(o,A-6),this.ball=a1(Ei),o.add(this.ball),this.TN=46,this.threadG=new He,this.threadG.setAttribute("position",new Ce(new Float32Array(this.TN*6*3),3)),this.threadG.setAttribute("normal",new Ce(new Float32Array(this.TN*6*3),3));const P=[];for(let M=0;M<this.TN-1;M++)for(let x=0;x<6;x++){const C=M*6+x,O=M*6+(x+1)%6;P.push(C,C+6,O,O,C+6,O+6)}this.threadG.setIndex(P);const L=new Ht(this.threadG,new Yn({color:16736146,side:Wn}));if(L.frustumCulled=!1,L.castShadow=!0,o.add(L),this.yarn=L,r){const M=new mi(1,.05,8,48).rotateX(Math.PI/2);this.ring=new Ht(M,new Yn({color:16777215,transparent:!0})),this.mark=new Ht(M,new Yn({color:16727932,transparent:!0,depthTest:!1})),this.mark.renderOrder=5,o.add(this.ring,this.mark)}this.sprites(),this.confetti(),this.hits=Ue.map((M,x)=>({t:M.t,i:x,p:1})),this.hits.push({t:Hn.t+Js*2,i:Ze-1,p:.55},{t:Hn.t+Js*3,i:Ze-1,p:.3}),this.focus=new D,this.bp=new D,this.tv=new D,this.look=new D,this.eco=0,this.setSize(1080,1920)}dispose(){const t=new Set;this.s.traverse(e=>{for(const i of[e.geometry,e.isInstancedMesh&&e])i&&!t.has(i)&&(t.add(i),i.dispose());e.isSprite&&(e.material.map.dispose(),e.material.dispose())}),this.straw.dispose(),this.world.dispose(),this.sun.shadow.map?.dispose()}sprites(){const t=r=>{const a=document.createElement("canvas");a.width=a.height=128;const o=a.getContext("2d");o.lineJoin=o.lineCap="round";for(const c of[0,1])o.fillStyle=o.strokeStyle=c?"#ffffff":"rgba(70,30,70,.55)",o.lineWidth=c?9:17,r(o,c?0:5);const l=new oa(a);return l.colorSpace=je,l},e=(r,a,o,l)=>{r.beginPath(),r.ellipse(a,o,15+l,11+l,-.4,0,7),r.fill()},i=[t((r,a)=>{e(r,48,94,a),r.beginPath(),r.moveTo(61,90),r.lineTo(61,28),r.quadraticCurveTo(70,48,88,56),r.stroke()}),t((r,a)=>{e(r,34,96,a),e(r,84,86,a),r.beginPath(),r.moveTo(47,92),r.lineTo(47,34),r.lineTo(97,24),r.lineTo(97,82),r.moveTo(47,48),r.lineTo(97,38),r.stroke()}),t((r,a)=>{r.beginPath(),r.moveTo(64,100+a),r.bezierCurveTo(8-a,62,26,18-a,64,44),r.bezierCurveTo(102,18-a,120+a,62,64,100+a),r.fill()})],s=[16769357,16744366,8380671,11836415,16777215];this.sp=Array.from({length:70},(r,a)=>{const o=new em(new Df({map:i[a%5===4?2:a%2],color:a%5===4?16735373:s[a%4],transparent:!0,depthWrite:!1,fog:!1}));return o.visible=!1,this.s.add(o),o})}confetti(){this.cf=new Nf(new Ts(.2,.3),new Yn({side:Wn}),260);const e=new jt;for(let i=0;i<260;i++)this.cf.setColorAt(i,e.set([16735373,16765502,7329535,11836415,9169002,16777215][i%6]));this.cf.frustumCulled=!1,this.s.add(this.cf),this.o=new Fe}setSize(t,e){this.r.setPixelRatio(1),this.r.setSize(t,e,!1);const i=this.cam;i.aspect=t/e,i.fov=i.aspect<9/16?2*Math.atan(Math.tan(23*Math.PI/180)*(9/16)/i.aspect)*180/Math.PI:46,i.updateProjectionMatrix()}topY(t,e,i){return t.h+Lu*t.scale*Wa(e-i.t,i.p)}hitIndex(t){let e=-1;for(;e+1<this.hits.length&&this.hits[e+1].t<=t;)e++;return e}dwell(t){const e=this.hits[t],i=this.hits[t+1];return i?Math.min(bl,(i.t-e.t)*.3):bl}base(t,e){const i=this.hitIndex(t);if(i<0){const _=this.path[0],m=t/Gi,p=1-m;return e.set(_.x+2.1*p*Math.cos(t*2.2),_.top+Ei+7.2*p*(1-.55*p)+1.1*Math.abs(Math.sin(m*Math.PI))*p,_.z+1.6*p)}const s=this.hits[i],r=this.hits[i+1],a=this.path[s.i],o=t-s.t,l=this.dwell(i);if(o<=l||!r)return e.set(a.x,this.topY(a,t,s)+Ei,a.z);const c=this.path[r.i],h=this.topY(a,s.t+l,s)+Ei,f=c.top+Ei,d=r.t-s.t-l,u=De((o-l)/d),g=s.i===r.i?1.5*s.p:1.15+1.25*(r.t-s.t);return e.set(Je(a.x,c.x,u),Je(h,f,u)+4*g*u*(1-u),Je(a.z,c.z,u))}ballAt(t,e){this.base(t,e);const i=this.game;if(!i)return e;if(i.fall&&t>i.fall.t){const h=i.fall,f=t-h.t,d=this.path[h.i],u=d.top+Ei,g=Math.sqrt((u-Ei)/13),_=f<g?u-13*f*f:Ei+1.1*Math.exp(-2.6*(f-g))*Math.abs(Math.sin((f-g)*6)),m=1-Math.exp(-2.4*f);return e.set(h.x+(h.x>d.x?1:-1)*1.1*m,_,d.z+1.5*m)}if(t<=this.autoEnd())return e;e.x=this.xAt(t);const s=this.hitIndex(t);if(s<0)return e;const r=this.hits[s],a=this.hits[s+1],o=this.dwell(s),l=a?De((t-r.t-o)/(a.t-r.t-o)):0,c=h=>Math.min(.5,.8*h.scale*(1-Math.sqrt(Math.max(0,1-((e.x-h.x)/(1.25*h.scale))**2))));return e.y-=c(this.path[r.i])*(1-ce(0,.3,l))+(a?c(this.path[a.i])*ce(.75,1,l)*(l<1?1:0):0),e}autoEnd(){const t=this.game;return t.auto>0?this.hits[t.auto-1].t:0}xAt(t){const e=this.game.hist;let i=e.length-1;if(i<0)return this.game.x;for(;i>0&&e[i][0]>t;)i--;const s=e[i],r=e[i+1];return r&&t>s[0]?Je(s[1],r[1],De((t-s[0])/(r[0]-s[0]))):s[1]}tolerance(t){return De(t.scale*.95+.3,1,1.25)}pull(t,e,i){const s=ce(.1,.5,Math.abs(e-this.game.from)),r=Math.abs(t.x-e);return(t.x-e)*f1*(1-ce(Je(.7,1.3,s),Je(1.5,2.6,s),r))*ce(.2,.85,i)}step(t,e){const i=this.game,s=[],r=i.last===void 0||t-i.last>.15;if(i.last=t,i.fall)return s;if(t<=this.autoEnd())i.x=this.base(t,this.tv).x,i.from=i.hand=i.x,i.off=0,i.mouse||(i.target=i.x);else{const a=this.path[i.next],o=Ue[i.next-1]?.t??0,l=a?De((t-o)/(a.n.t-o)):0;i.hand+=(De(i.target,-2.9,2.9)-i.hand)*(1-Math.exp(-e/.035)),i.x=i.hand+i.off*(1-ce(0,.45,l))+(a?this.pull(a,i.hand,l):0)}for(i.hist.push([t,i.x]),i.hist.length>150&&i.hist.splice(0,30);i.next<Ze&&t>=Ue[i.next].t;){const a=i.next,o=this.path[a],l=a<i.auto||r?o.x:this.xAt(Ue[a].t),c=Math.abs(l-o.x);if(c>this.tolerance(o)){i.fall={t:Ue[a].t,i:a,x:l},s.push({miss:!0,i:a});break}const h=c<.2;i.good[a]||(i.good[a]=h?2:1),i.next++,s.push({i:a,exact:h}),i.off=i.x-i.hand,i.mouse||(i.hand=i.target=i.x,i.off=0),i.from=i.hand}return s}resume(){const t=this.game,e=t.fall?t.fall.i:0;t.fall=null,t.hist.length=0,t.last=void 0,t.auto=Math.max(1,e);const i=e?Math.max(0,Ue[e].t-1.9):0;for(t.next=0;t.next<Ze&&Ue[t.next].t<i;)t.next++;return i}aim(t){return this.cam.position.x+t*Math.tan(this.cam.fov*Math.PI/360)*this.cam.aspect*13.2}get total(){return Ze}screen(t){const e=this.path[t];return this.tv.set(e.x,e.top+.3,e.z).project(this.cam),[this.tv.x*.5+.5,.5-this.tv.y*.5]}focusAt(t){let e=0,i=0,s=0;for(let r=-6;r<=6;r++){const a=Math.exp(-r*r/14);this.base(De(t+r*.11,Gi,Hn.t),this.tv),e+=this.tv.x*a,i+=this.tv.z*a,s+=a}return this.focus.set(e/s*.45,0,i/s)}camera(t){const e=this.game;e?.fall&&(t=e.fall.t+.25*(1-Math.exp(-2*Math.max(0,t-e.fall.t))));const i=this.focusAt(t);e&&(i.x=0);const s=this.cam,r=ce(.25,Gi+.1,t),a=ce(gs.choirAll-.6,Hn.t+.9,t),o=ce(Hn.t+.5,Ki,t),l=this.path[0],c=Math.exp(-6*((t-Gi)/Js%1+1)%1)*.03,h=Je(l.x+.5,i.x*1.25,r),f=Je(4.4,9.1,r)+a*1.4+o*.5,d=i.z+Je(5.4,12.2,r)+a*6.2+o*1.4;s.position.set(h+(e?0:.35)*Math.sin(t*.5)*r,f-c,d),this.look.set(Je(l.x+.1,i.x,r),Je(3.15,2.7,r)+a*1.7,i.z-Je(0,3.2,r)-a*3.2),s.lookAt(this.look),this.sun.position.set(i.x-9,22,i.z+15),this.sun.target.position.set(i.x,0,i.z-5),this.world.sky.position.set(0,0,s.position.z),this.world.clouds.position.set(t*.12,0,s.position.z-14),this.world.tick(t,s,this.r.domElement.height/2)}renderMenu(t){const e=Math.min(23,this.choirN),i=this.cam,s=this.zc,r=i.aspect>1,a=Math.tan(i.fov*Math.PI/360),o=[0,5,9,14,18].filter(d=>d<e).length;this.steps.forEach((d,u)=>{d.visible=u<o});const l=Math.max((e<=3?3.7:5.9)/(a*i.aspect),(3+o*1.55)/(a*(r?1.1:.8)))+1.4,c=.7+a*l*(r?.34:.1),h=Math.sin(t*.22)*.7,f=t/.55;i.position.set(h,c+1.6,s+l),this.look.set(0,c,s),i.lookAt(this.look),this.sun.position.set(-9,22,s+15),this.sun.target.position.set(0,0,s-5),this.world.sky.position.set(0,0,i.position.z),this.world.clouds.position.set(t*.12,0,i.position.z-14),this.world.tick(t,i,this.r.domElement.height/2),this.ball.visible=this.yarn.visible=this.cf.visible=!1;for(const d of this.sp)d.visible=!1;this.ring&&(this.ring.visible=this.mark.visible=!1);for(const d of this.path){d.cat.root.visible=!1;for(const u of d.parts)u.visible=!1}for(const d of this.extra){const u=d.kind==="choir"&&d.place<e;if(d.cat.root.visible=u,!u)continue;d.cat.setLod(this.eco>1?2:e<10&&!this.eco?0:1);const g=Ne(d.cat.seed)*7,_=(t+g)%7,m=ce(0,.25,_)*(1-ce(1.1,1.4,_));this.bp.set(3*Math.sin(t*.5),5,i.position.z),d.cat.pose({t,beat:f,x:1,sy:1+.03*Math.cos(f*Math.PI*2),open:0,vowel:0,happy:m,pop:1,look:this.bp})}this.r.render(this.s,i)}render(t){this.ball.visible=this.yarn.visible=!0,this.steps.forEach((u,g)=>{u.visible=[0,5,9,14,18][g]<this.choirN}),t=De(t,0,Ki),this.camera(t);const e=this.cam.position.z,i=this.ballAt(t,this.bp),s=(t-Gi)/Js,r=Vu(t),a=Ue[r],o=t>=gs.choirAll-.1&&!this.game?.fall,l=this.game?.fall,c=l?0:Xa(t,a);this.ball.position.copy(i),this.ball.rotation.set(-t*7.5,t*1.1,t*.6);{const u=this.hitIndex(t),g=u<0?1:t-this.hits[u].t,_=u<0?bl:this.dwell(u),m=g<_?1-.2*Math.sin(g/_*Math.PI):1;this.ball.scale.set(1/Math.sqrt(m),m,1/Math.sqrt(m)),u>=Ze&&(this.ball.rotation.x=-this.hits[Ze].t*7.5-(1-Math.exp(-2*(t-this.hits[Ze].t))))}const h=1+.022*Math.cos(s*Math.PI*2),f=this.eco,d=u=>u<15.5&&!f?0:u<[23,17,0][f]?1:2;for(const u of this.path){const g=e-u.z,_=g>1.5&&g<62;u.cat.root.visible=_;for(const T of u.parts)T.visible=_;if(!_)continue;u.cat.setLod(d(g));const m=l&&u.i>=l.i?-.6:t-u.n.t,p=l&&u.i>=l.i?xl((l.t-u.pop+(t-l.t))/.38):xl((t-u.pop)/.38);u.cat.root.visible=p>.02;let w=l&&u.i>=l.i?0:Xa(t,u.n),S=De(m/u.n.dur),y=Wa(m),A=m>-.01&&m<Math.max(.42,u.n.dur)?ce(-.01,.03,m):0;if(u===this.path[Ze-1])for(let T=Ze;T<this.hits.length;T++)t>=this.hits[T].t&&(y=Wa(t-this.hits[T].t,this.hits[T].p));o&&m>.4&&(w=Math.max(w,c*.8),S=De((t-a.t)/a.dur),A=Math.max(A,c>.2?1:0)),t>Hn.t+Hn.dur&&!l&&(A=1),(m<-.3||m>.8)&&(y*=h),u.cat.pose({t,beat:s,x:o&&m>.4?Math.max(.5,m):m,sy:y,open:w,vowel:S,happy:A,pop:Math.max(p,.001),look:i,wow:ce(-.5,-.1,m)*(m<0?1:0)})}for(const u of this.extra){const g=e-u.z,_=g>1.5&&g<66&&!(u.place>=this.choirN);if(u.cat.root.visible=_,!_)continue;u.cat.setLod(d(g));const m=Ne(u.cat.seed)*.025,p=t>=u.from-.1&&!l,w=p?Xa(t-m,Ue[Vu(t-m)]):0,S=t-m-a.t;u.cat.pose({t,beat:s,x:1,sy:h*(p&&S>=0?Wa(S,.22):1),open:w*.95,vowel:De(S/a.dur),happy:w>.25&&(u.kind==="choir"||Ne(u.cat.seed+r)>.4)||t>Hn.t+Hn.dur&&!l?1:0,pop:1,look:i})}this.game&&this.hints(t,i),this.thread(t),this.burst(t),this.rain(t),this.r.render(this.s,this.cam)}hints(t,e){const i=this.game,s=this.path[i.next],r=!!s&&!i.fall&&t>Gi-1.4;if(this.ring.visible=this.mark.visible=r,!r)return;const a=s.i?Ue[s.i-1].t:Gi-1.2,o=De((t-a)/(s.n.t-a)),l=s.scale*(1.75-.5*o);this.ring.position.set(s.x,s.h+.06,s.z),this.ring.scale.set(l,1.6,l),this.ring.material.opacity=ce(0,.25,o);const c=Math.abs(e.x-s.x)<this.tolerance(s);this.mark.position.set(e.x,s.top+.05,s.z),this.mark.scale.set(.34,.9,.34),this.mark.material.color.set(c?3523690:16727932),this.mark.material.opacity=ce(0,.2,o)}thread(t){const e=this.threadG.attributes.position,i=this.threadG.attributes.normal,s=this.tv,r=this._pts||=Array.from({length:this.TN},()=>new D),a=this.hits[this.hits.length-1].t;for(let f=0;f<this.TN;f++){const d=f*.026;this.ballAt(Math.min(t,a)-d,s),s.y-=Math.min(5.5*d*d,1.6)+.1*ce(0,.1,d),s.x+=.13*Math.sin((t-d)*11)*ce(0,.4,d),r[f].copy(s)}const o=new D,l=new D,c=new D,h=new D(.3,0,1).normalize();for(let f=0;f<this.TN;f++){o.subVectors(r[Math.min(f+1,this.TN-1)],r[Math.max(f-1,0)]),o.lengthSq()<1e-8&&o.set(0,1,0),o.normalize(),l.crossVectors(o,h),l.lengthSq()<1e-6&&l.set(1,0,0),l.normalize(),c.crossVectors(o,l);const d=.036*(1-ce(.6,1,f/this.TN));for(let u=0;u<6;u++){const g=u/6*6.283,_=Math.cos(g),m=Math.sin(g),p=f*6+u;i.setXYZ(p,l.x*_+c.x*m,l.y*_+c.y*m,l.z*_+c.z*m),e.setXYZ(p,r[f].x+i.getX(p)*d,r[f].y+i.getY(p)*d,r[f].z+i.getZ(p)*d)}}e.needsUpdate=i.needsUpdate=!0}burst(t){for(const e of this.sp)e.visible=!1;for(let e=0;e<Ze;e++){const i=t-Ue[e].t;if(i<0||i>1.15||this.game?.fall&&e>=this.game.fall.i)continue;const s=this.path[e];for(let r=0;r<6;r++){const a=(e*6+r)%this.sp.length,o=this.sp[a],l=Ne(e*13+r),c=(r+l)/6*6.283,h=1.5+l;o.visible=!0,o.position.set(s.x+Math.cos(c)*h*(1-Math.exp(-3*i))*.95,s.top-.3+(2.1+1.6*Ne(e+r*7))*i-1.1*i*i,s.z+.5+Math.sin(c)*.7),o.scale.setScalar(.62*xl(i/.16)*(1-ce(.75,1.15,i))),o.material.rotation=Math.sin(i*5+r)*.3}}if(d1(t)&&!this.game?.fall)for(let e=0;e<14;e++){const i=this.sp[(e*5+3)%this.sp.length];if(i.visible)continue;const s=1.7,r=(t+e*.37)%s,a=Math.floor((t+e*.37)/s),o=Ne(e*3+a);i.visible=!0,i.position.set((o-.5)*10,3.5+Ne(e+a*5)*6+r*1.4,this.zLast-4.5),i.scale.setScalar(.85*ce(0,.2,r)*(1-ce(1.2,s,r))),i.material.rotation=Math.sin(r*4+e)*.3}}rain(t){const e=t-Hn.t;if(this.cf.visible=e>0&&!this.game?.fall,!this.cf.visible)return;const i=this.o;for(let s=0;s<this.cf.count;s++){const r=Ne(s),a=Ne(s+500),o=s%2?1:-1;i.position.set(o*6-o*(1+r*9)*(1-Math.exp(-1.5*e)),2+(9+a*10)*(1-Math.exp(-2*e))-.9*e*e*(.6+r*.5),this.zLast+3-Ne(s+99)*9),i.rotation.set(e*(3+r*5),s,e*(2+a*4)),i.updateMatrix(),this.cf.setMatrixAt(s,i.matrix)}this.cf.instanceMatrix.needsUpdate=!0}measure(){const t=new D,e=[];return this.path.forEach((i,s)=>{let r=[9,0];for(let o=-120;o<=120;o++){const l=i.n.t+o/1e3;this.base(l,t);const c=Math.hypot(t.x-i.x,t.z-i.z)+Math.abs(t.y-Ei-i.top);c<r[0]-1e-6&&(r=[c,o])}let a=null;for(let o=-120;o<=200&&a===null;o++)Xa(i.n.t+o/1e3,i.n)>=.5&&(a=o);e.push({i:s,note:i.n.t,landMs:r[1],gap:+r[0].toFixed(4),mouthMs:a})}),e}}const d1=n=>n>=gs.choirAll,ti=JSON.parse('[{"id":"old_macdonald","name":"Ферма","bpm":130,"end":34,"choirFrom":16.57,"choirAll":27.6,"notes":[[1.846,0.462,72],[2.308,0.461,72],[2.769,0.462,72],[3.231,0.461,67],[3.692,0.462,69],[4.154,0.461,69],[4.615,0.923,67],[5.538,0.462,76],[6,0.462,76],[6.462,0.461,74],[6.923,0.462,74],[7.385,1.384,72],[8.769,0.462,67],[9.231,0.461,72],[9.692,0.462,72],[10.154,0.461,72],[10.615,0.462,67],[11.077,0.461,69],[11.538,0.462,69],[12,0.923,67],[12.923,0.462,76],[13.385,0.461,76],[13.846,0.462,74],[14.308,0.461,74],[14.769,1.846,72],[16.615,0.462,72],[17.077,0.461,72],[17.538,0.462,72],[18,0.462,67],[18.462,0.461,69],[18.923,0.462,69],[19.385,0.923,67],[20.308,0.461,76],[20.769,0.462,76],[21.231,0.461,74],[21.692,0.462,74],[22.154,1.384,72],[23.538,0.462,67],[24,0.462,72],[24.462,0.461,72],[24.923,0.462,72],[25.385,0.461,67],[25.846,0.462,69],[26.308,0.461,69],[26.769,0.923,67],[27.692,0.462,76],[28.154,0.461,76],[28.615,0.462,74],[29.077,0.461,74],[29.538,1.846,72]]},{"id":"jingle_bells","name":"Джингл Белс","bpm":150,"end":55.42,"choirFrom":27.15,"choirAll":49.11,"notes":[[1.6,0.4,76],[2,0.4,76],[2.4,0.8,76],[3.2,0.4,76],[3.6,0.4,76],[4,0.8,76],[4.8,0.4,76],[5.2,0.4,79],[5.6,0.6,72],[6.2,0.2,74],[6.4,1.6,76],[8,0.4,77],[8.4,0.4,77],[8.8,0.6,77],[9.4,0.2,77],[9.6,0.4,77],[10,0.4,76],[10.4,0.4,76],[10.8,0.2,76],[11,0.2,76],[11.2,0.4,76],[11.6,0.4,74],[12,0.4,74],[12.4,0.4,76],[12.8,0.8,74],[13.6,0.8,79],[14.4,0.4,76],[14.8,0.4,76],[15.2,0.8,76],[16,0.4,76],[16.4,0.4,76],[16.8,0.8,76],[17.6,0.4,76],[18,0.4,79],[18.4,0.6,72],[19,0.2,74],[19.2,1.6,76],[20.8,0.4,77],[21.2,0.4,77],[21.6,0.6,77],[22.2,0.2,77],[22.4,0.4,77],[22.8,0.4,76],[23.2,0.4,76],[23.6,0.2,76],[23.8,0.2,76],[24,0.4,79],[24.4,0.4,79],[24.8,0.4,77],[25.2,0.4,74],[25.6,1.6,72],[27.2,0.4,76],[27.6,0.4,76],[28,0.8,76],[28.8,0.4,76],[29.2,0.4,76],[29.6,0.8,76],[30.4,0.4,76],[30.8,0.4,79],[31.2,0.6,72],[31.8,0.2,74],[32,1.6,76],[33.6,0.4,77],[34,0.4,77],[34.4,0.6,77],[35,0.2,77],[35.2,0.4,77],[35.6,0.4,76],[36,0.4,76],[36.4,0.2,76],[36.6,0.2,76],[36.8,0.4,76],[37.2,0.4,74],[37.6,0.4,74],[38,0.4,76],[38.4,0.8,74],[39.2,0.8,79],[40,0.4,76],[40.4,0.4,76],[40.8,0.8,76],[41.6,0.4,76],[42,0.4,76],[42.4,0.8,76],[43.2,0.4,76],[43.6,0.4,79],[44,0.6,72],[44.6,0.2,74],[44.8,1.6,76],[46.4,0.4,77],[46.8,0.4,77],[47.2,0.6,77],[47.8,0.2,77],[48,0.4,77],[48.4,0.4,76],[48.8,0.4,76],[49.2,0.2,76],[49.4,0.2,76],[49.6,0.4,79],[50,0.4,79],[50.4,0.4,77],[50.8,0.4,74],[51.2,1.6,72]]},{"id":"happy_birthday","name":"День рождения","bpm":120,"end":27.62,"choirFrom":12.95,"choirAll":20.91,"notes":[[1,0.25,67],[1.25,0.25,67],[1.5,0.5,69],[2,0.5,67],[2.5,0.5,72],[3,1,71],[4,0.25,67],[4.25,0.25,67],[4.5,0.5,69],[5,0.5,67],[5.5,0.5,74],[6,1,72],[7,0.25,67],[7.25,0.25,67],[7.5,0.5,79],[8,0.5,76],[8.5,0.5,72],[9,0.5,71],[9.5,0.5,69],[10,0.25,77],[10.25,0.25,77],[10.5,0.5,76],[11,0.5,72],[11.5,0.5,74],[12,1,72],[13,0.25,67],[13.25,0.25,67],[13.5,0.5,69],[14,0.5,67],[14.5,0.5,72],[15,1,71],[16,0.25,67],[16.25,0.25,67],[16.5,0.5,69],[17,0.5,67],[17.5,0.5,74],[18,1,72],[19,0.25,67],[19.25,0.25,67],[19.5,0.5,79],[20,0.5,76],[20.5,0.5,72],[21,0.5,71],[21.5,0.5,69],[22,0.25,77],[22.25,0.25,77],[22.5,0.5,76],[23,0.5,72],[23.5,0.5,74],[24,1,72]]},{"id":"we_wish_you","name":"Новый год","bpm":160,"end":21.75,"choirFrom":9.7,"choirAll":15.47,"notes":[[0.75,0.375,67],[1.125,0.375,72],[1.5,0.188,72],[1.688,0.187,74],[1.875,0.187,72],[2.062,0.188,71],[2.25,0.375,69],[2.625,0.375,69],[3,0.375,69],[3.375,0.375,74],[3.75,0.188,74],[3.938,0.187,76],[4.125,0.187,74],[4.312,0.188,72],[4.5,0.375,71],[4.875,0.375,67],[5.25,0.375,67],[5.625,0.375,76],[6,0.188,76],[6.188,0.187,77],[6.375,0.187,76],[6.562,0.188,74],[6.75,0.375,72],[7.125,0.375,69],[7.5,0.188,67],[7.688,0.187,67],[7.875,0.375,69],[8.25,0.375,74],[8.625,0.375,71],[9,0.75,72],[9.75,0.375,67],[10.125,0.375,72],[10.5,0.188,72],[10.688,0.187,74],[10.875,0.187,72],[11.062,0.188,71],[11.25,0.375,69],[11.625,0.375,69],[12,0.375,69],[12.375,0.375,74],[12.75,0.188,74],[12.938,0.187,76],[13.125,0.187,74],[13.312,0.188,72],[13.5,0.375,71],[13.875,0.375,67],[14.25,0.375,67],[14.625,0.375,76],[15,0.188,76],[15.188,0.187,77],[15.375,0.187,76],[15.562,0.188,74],[15.75,0.375,72],[16.125,0.375,69],[16.5,0.188,67],[16.688,0.187,67],[16.875,0.375,69],[17.25,0.375,74],[17.625,0.375,71],[18,1.125,72]]},{"id":"twinkle_twinkle","name":"Звёздочка","bpm":128,"end":49.5,"choirFrom":24.32,"choirAll":43.03,"notes":[[1.875,0.469,72],[2.344,0.468,72],[2.812,0.469,79],[3.281,0.469,79],[3.75,0.469,81],[4.219,0.469,81],[4.688,0.937,79],[5.625,0.469,77],[6.094,0.468,77],[6.562,0.469,76],[7.031,0.469,76],[7.5,0.469,74],[7.969,0.469,74],[8.438,0.937,72],[9.375,0.469,79],[9.844,0.468,79],[10.312,0.469,77],[10.781,0.469,77],[11.25,0.469,76],[11.719,0.469,76],[12.188,0.937,74],[13.125,0.469,79],[13.594,0.468,79],[14.062,0.469,77],[14.531,0.469,77],[15,0.469,76],[15.469,0.469,76],[15.938,0.937,74],[16.875,0.469,72],[17.344,0.468,72],[17.812,0.469,79],[18.281,0.469,79],[18.75,0.469,81],[19.219,0.469,81],[19.688,0.937,79],[20.625,0.469,77],[21.094,0.468,77],[21.562,0.469,76],[22.031,0.469,76],[22.5,0.469,74],[22.969,0.469,74],[23.438,0.937,72],[24.375,0.469,72],[24.844,0.468,72],[25.312,0.469,79],[25.781,0.469,79],[26.25,0.469,81],[26.719,0.469,81],[27.188,0.937,79],[28.125,0.469,77],[28.594,0.468,77],[29.062,0.469,76],[29.531,0.469,76],[30,0.469,74],[30.469,0.469,74],[30.938,0.937,72],[31.875,0.469,79],[32.344,0.468,79],[32.812,0.469,77],[33.281,0.469,77],[33.75,0.469,76],[34.219,0.469,76],[34.688,0.937,74],[35.625,0.469,79],[36.094,0.468,79],[36.562,0.469,77],[37.031,0.469,77],[37.5,0.469,76],[37.969,0.469,76],[38.438,0.937,74],[39.375,0.469,72],[39.844,0.468,72],[40.312,0.469,79],[40.781,0.469,79],[41.25,0.469,81],[41.719,0.469,81],[42.188,0.937,79],[43.125,0.469,77],[43.594,0.468,77],[44.062,0.469,76],[44.531,0.469,76],[45,0.469,74],[45.469,0.469,74],[45.938,0.938,72]]},{"id":"mountain_king","name":"Горный король","bpm":132,"end":33.53,"choirFrom":16.31,"choirAll":27.18,"notes":[[1.818,0.227,69],[2.045,0.227,71],[2.273,0.227,72],[2.5,0.227,74],[2.727,0.227,76],[2.955,0.227,72],[3.182,0.454,76],[3.636,0.227,75],[3.864,0.227,71],[4.091,0.454,75],[4.545,0.227,74],[4.773,0.227,70],[5,0.455,74],[5.455,0.227,69],[5.682,0.227,71],[5.909,0.227,72],[6.136,0.227,74],[6.364,0.227,76],[6.591,0.227,72],[6.818,0.227,76],[7.045,0.227,81],[7.273,0.227,79],[7.5,0.227,76],[7.727,0.227,72],[7.955,0.227,76],[8.182,0.909,79],[9.091,0.227,69],[9.318,0.227,71],[9.545,0.227,72],[9.773,0.227,74],[10,0.227,76],[10.227,0.227,72],[10.455,0.454,76],[10.909,0.227,75],[11.136,0.227,71],[11.364,0.454,75],[11.818,0.227,74],[12.045,0.227,70],[12.273,0.454,74],[12.727,0.227,69],[12.955,0.227,71],[13.182,0.227,72],[13.409,0.227,74],[13.636,0.227,76],[13.864,0.227,72],[14.091,0.227,76],[14.318,0.227,81],[14.545,0.227,79],[14.773,0.227,76],[15,0.227,72],[15.227,0.227,76],[15.455,0.909,69],[16.364,0.227,69],[16.591,0.227,71],[16.818,0.227,72],[17.045,0.227,74],[17.273,0.227,76],[17.5,0.227,72],[17.727,0.455,76],[18.182,0.227,75],[18.409,0.227,71],[18.636,0.455,75],[19.091,0.227,74],[19.318,0.227,70],[19.545,0.455,74],[20,0.227,69],[20.227,0.227,71],[20.455,0.227,72],[20.682,0.227,74],[20.909,0.227,76],[21.136,0.227,72],[21.364,0.227,76],[21.591,0.227,81],[21.818,0.227,79],[22.045,0.227,76],[22.273,0.227,72],[22.5,0.227,76],[22.727,0.909,79],[23.636,0.227,69],[23.864,0.227,71],[24.091,0.227,72],[24.318,0.227,74],[24.545,0.227,76],[24.773,0.227,72],[25,0.455,76],[25.455,0.227,75],[25.682,0.227,71],[25.909,0.455,75],[26.364,0.227,74],[26.591,0.227,70],[26.818,0.455,74],[27.273,0.227,69],[27.5,0.227,71],[27.727,0.227,72],[27.955,0.227,74],[28.182,0.227,76],[28.409,0.227,72],[28.636,0.227,76],[28.864,0.227,81],[29.091,0.227,79],[29.318,0.227,76],[29.545,0.227,72],[29.773,0.227,76],[30,0.909,69]]},{"id":"ode_to_joy","name":"Ода к радости","bpm":120,"end":36.62,"choirFrom":17.95,"choirAll":29.91,"notes":[[2,0.5,76],[2.5,0.5,76],[3,0.5,77],[3.5,0.5,79],[4,0.5,79],[4.5,0.5,77],[5,0.5,76],[5.5,0.5,74],[6,0.5,72],[6.5,0.5,72],[7,0.5,74],[7.5,0.5,76],[8,0.75,76],[8.75,0.25,74],[9,1,74],[10,0.5,76],[10.5,0.5,76],[11,0.5,77],[11.5,0.5,79],[12,0.5,79],[12.5,0.5,77],[13,0.5,76],[13.5,0.5,74],[14,0.5,72],[14.5,0.5,72],[15,0.5,74],[15.5,0.5,76],[16,0.75,74],[16.75,0.25,72],[17,1,72],[18,0.5,76],[18.5,0.5,76],[19,0.5,77],[19.5,0.5,79],[20,0.5,79],[20.5,0.5,77],[21,0.5,76],[21.5,0.5,74],[22,0.5,72],[22.5,0.5,72],[23,0.5,74],[23.5,0.5,76],[24,0.75,76],[24.75,0.25,74],[25,1,74],[26,0.5,76],[26.5,0.5,76],[27,0.5,77],[27.5,0.5,79],[28,0.5,79],[28.5,0.5,77],[29,0.5,76],[29.5,0.5,74],[30,0.5,72],[30.5,0.5,72],[31,0.5,74],[31.5,0.5,76],[32,0.75,74],[32.75,0.25,72],[33,1,72]]},{"id":"frere_jacques","name":"Братец Яков","bpm":120,"end":36.62,"choirFrom":17.95,"choirAll":29.91,"notes":[[2,0.5,72],[2.5,0.5,74],[3,0.5,76],[3.5,0.5,72],[4,0.5,72],[4.5,0.5,74],[5,0.5,76],[5.5,0.5,72],[6,0.5,76],[6.5,0.5,77],[7,1,79],[8,0.5,76],[8.5,0.5,77],[9,1,79],[10,0.25,79],[10.25,0.25,81],[10.5,0.25,79],[10.75,0.25,77],[11,0.5,76],[11.5,0.5,72],[12,0.25,79],[12.25,0.25,81],[12.5,0.25,79],[12.75,0.25,77],[13,0.5,76],[13.5,0.5,72],[14,0.5,72],[14.5,0.5,67],[15,1,72],[16,0.5,72],[16.5,0.5,67],[17,1,72],[18,0.5,72],[18.5,0.5,74],[19,0.5,76],[19.5,0.5,72],[20,0.5,72],[20.5,0.5,74],[21,0.5,76],[21.5,0.5,72],[22,0.5,76],[22.5,0.5,77],[23,1,79],[24,0.5,76],[24.5,0.5,77],[25,1,79],[26,0.25,79],[26.25,0.25,81],[26.5,0.25,79],[26.75,0.25,77],[27,0.5,76],[27.5,0.5,72],[28,0.25,79],[28.25,0.25,81],[28.5,0.25,79],[28.75,0.25,77],[29,0.5,76],[29.5,0.5,72],[30,0.5,72],[30.5,0.5,67],[31,1,72],[32,0.5,72],[32.5,0.5,67],[33,1,72]]},{"id":"deck_the_halls","name":"Украсим дом","bpm":132,"end":48.07,"choirFrom":23.59,"choirAll":41.73,"notes":[[1.818,0.682,79],[2.5,0.227,77],[2.727,0.455,76],[3.182,0.454,74],[3.636,0.455,72],[4.091,0.454,74],[4.545,0.455,76],[5,0.455,72],[5.455,0.227,74],[5.682,0.227,76],[5.909,0.227,77],[6.136,0.227,74],[6.364,0.681,76],[7.045,0.227,74],[7.273,0.454,72],[7.727,0.455,71],[8.182,0.909,72],[9.091,0.682,79],[9.773,0.227,77],[10,0.455,76],[10.455,0.454,74],[10.909,0.455,72],[11.364,0.454,74],[11.818,0.455,76],[12.273,0.454,72],[12.727,0.227,74],[12.955,0.227,76],[13.182,0.227,77],[13.409,0.227,74],[13.636,0.682,76],[14.318,0.227,74],[14.545,0.455,72],[15,0.455,71],[15.455,0.909,72],[16.364,0.681,79],[17.045,0.227,77],[17.273,0.454,76],[17.727,0.455,74],[18.182,0.454,72],[18.636,0.455,74],[19.091,0.454,76],[19.545,0.455,72],[20,0.227,81],[20.227,0.227,81],[20.455,0.227,81],[20.682,0.227,81],[20.909,0.682,79],[21.591,0.227,77],[21.818,0.455,76],[22.273,0.454,74],[22.727,0.909,72],[23.636,0.682,79],[24.318,0.227,77],[24.545,0.455,76],[25,0.455,74],[25.455,0.454,72],[25.909,0.455,74],[26.364,0.454,76],[26.818,0.455,72],[27.273,0.227,74],[27.5,0.227,76],[27.727,0.227,77],[27.955,0.227,74],[28.182,0.682,76],[28.864,0.227,74],[29.091,0.454,72],[29.545,0.455,71],[30,0.909,72],[30.909,0.682,79],[31.591,0.227,77],[31.818,0.455,76],[32.273,0.454,74],[32.727,0.455,72],[33.182,0.454,74],[33.636,0.455,76],[34.091,0.454,72],[34.545,0.227,74],[34.773,0.227,76],[35,0.227,77],[35.227,0.227,74],[35.455,0.681,76],[36.136,0.227,74],[36.364,0.454,72],[36.818,0.455,71],[37.273,0.909,72],[38.182,0.682,79],[38.864,0.227,77],[39.091,0.454,76],[39.545,0.455,74],[40,0.455,72],[40.455,0.454,74],[40.909,0.455,76],[41.364,0.454,72],[41.818,0.227,81],[42.045,0.227,81],[42.273,0.227,81],[42.5,0.227,81],[42.727,0.682,79],[43.409,0.227,77],[43.636,0.455,76],[44.091,0.454,74],[44.545,0.909,72]]},{"id":"brahms_lullaby","name":"Колыбельная","bpm":112,"end":29.94,"choirFrom":13.88,"choirAll":23.48,"notes":[[1.071,0.268,76],[1.339,0.268,76],[1.607,1.071,79],[2.679,0.267,76],[2.946,0.268,76],[3.214,1.071,79],[4.286,0.268,76],[4.554,0.267,79],[4.821,0.536,84],[5.357,0.804,83],[6.161,0.268,81],[6.429,0.535,81],[6.964,0.536,79],[7.5,0.268,74],[7.768,0.268,76],[8.036,0.535,77],[8.571,0.536,74],[9.107,0.268,74],[9.375,0.268,76],[9.643,1.071,77],[10.714,0.268,74],[10.982,0.268,77],[11.25,0.268,83],[11.518,0.268,81],[11.786,0.535,79],[12.321,0.536,83],[12.857,1.072,84],[13.929,0.267,76],[14.196,0.268,76],[14.464,1.071,79],[15.536,0.268,76],[15.804,0.267,76],[16.071,1.071,79],[17.143,0.268,76],[17.411,0.268,79],[17.679,0.535,84],[18.214,0.804,83],[19.018,0.268,81],[19.286,0.535,81],[19.821,0.536,79],[20.357,0.268,74],[20.625,0.268,76],[20.893,0.536,77],[21.429,0.535,74],[21.964,0.268,74],[22.232,0.268,76],[22.5,1.071,77],[23.571,0.268,74],[23.839,0.268,77],[24.107,0.268,83],[24.375,0.268,81],[24.643,0.536,79],[25.179,0.535,83],[25.714,1.607,84]]},{"id":"elochka","name":"Ёлочка","bpm":138,"end":31.75,"choirFrom":15.17,"choirAll":25.56,"notes":[[1.304,0.435,67],[1.739,0.435,76],[2.174,0.435,76],[2.609,0.434,74],[3.043,0.435,76],[3.478,0.435,72],[3.913,0.435,67],[4.348,0.435,67],[4.783,0.434,67],[5.217,0.435,76],[5.652,0.435,76],[6.087,0.435,77],[6.522,0.435,74],[6.957,1.304,79],[8.261,0.435,79],[8.696,0.434,69],[9.13,0.435,69],[9.565,0.435,77],[10,0.435,77],[10.435,0.435,76],[10.87,0.434,74],[11.304,0.435,72],[11.739,0.435,67],[12.174,0.435,76],[12.609,0.434,76],[13.043,0.435,74],[13.478,0.435,76],[13.913,1.304,72],[15.217,0.435,67],[15.652,0.435,76],[16.087,0.435,76],[16.522,0.435,74],[16.957,0.434,76],[17.391,0.435,72],[17.826,0.435,67],[18.261,0.435,67],[18.696,0.434,67],[19.13,0.435,76],[19.565,0.435,76],[20,0.435,77],[20.435,0.435,74],[20.87,1.304,79],[22.174,0.435,79],[22.609,0.434,69],[23.043,0.435,69],[23.478,0.435,77],[23.913,0.435,77],[24.348,0.435,76],[24.783,0.434,74],[25.217,0.435,72],[25.652,0.435,67],[26.087,0.435,76],[26.522,0.435,76],[26.957,0.434,74],[27.391,0.435,76],[27.826,1.304,72]]},{"id":"auld_lang_syne","name":"Старый год","bpm":116,"end":37.27,"choirFrom":18.05,"choirAll":30.43,"notes":[[1.552,0.517,67],[2.069,0.776,72],[2.845,0.258,72],[3.103,0.517,72],[3.621,0.517,76],[4.138,0.776,74],[4.914,0.258,72],[5.172,0.517,74],[5.69,0.517,76],[6.207,0.776,72],[6.983,0.258,72],[7.241,0.517,76],[7.759,0.517,79],[8.276,1.552,81],[9.828,0.517,81],[10.345,0.776,79],[11.121,0.258,76],[11.379,0.517,76],[11.897,0.517,72],[12.414,0.776,74],[13.19,0.258,72],[13.448,0.517,74],[13.966,0.517,76],[14.483,0.776,72],[15.259,0.258,69],[15.517,0.517,69],[16.034,0.517,67],[16.552,1.551,72],[18.103,0.517,67],[18.621,0.776,72],[19.397,0.258,72],[19.655,0.517,72],[20.172,0.517,76],[20.69,0.776,74],[21.466,0.258,72],[21.724,0.517,74],[22.241,0.517,76],[22.759,0.775,72],[23.534,0.259,72],[23.793,0.517,76],[24.31,0.517,79],[24.828,1.551,81],[26.379,0.517,81],[26.897,0.775,79],[27.672,0.259,76],[27.931,0.517,76],[28.448,0.517,72],[28.966,0.775,74],[29.741,0.259,72],[30,0.517,74],[30.517,0.517,76],[31.034,0.776,72],[31.81,0.259,69],[32.069,0.517,69],[32.586,0.517,67],[33.103,1.552,72]]},{"id":"silent_night","name":"Тихая ночь","bpm":144,"end":43.04,"choirFrom":21.2,"choirAll":36.78,"notes":[[1.25,0.625,72],[1.875,0.208,74],[2.083,0.417,72],[2.5,1.25,69],[3.75,0.625,72],[4.375,0.208,74],[4.583,0.417,72],[5,1.25,69],[6.25,0.833,79],[7.083,0.417,79],[7.5,1.25,76],[8.75,0.833,77],[9.583,0.417,77],[10,1.25,72],[11.25,0.833,79],[12.083,0.417,79],[12.5,0.625,82],[13.125,0.208,79],[13.333,0.417,76],[13.75,1.25,77],[15,1.25,81],[16.25,0.625,77],[16.875,0.208,72],[17.083,0.417,69],[17.5,0.625,72],[18.125,0.208,70],[18.333,0.417,67],[18.75,1.667,65],[21.25,0.625,72],[21.875,0.208,74],[22.083,0.417,72],[22.5,1.25,69],[23.75,0.625,72],[24.375,0.208,74],[24.583,0.417,72],[25,1.25,69],[26.25,0.833,79],[27.083,0.417,79],[27.5,1.25,76],[28.75,0.833,77],[29.583,0.417,77],[30,1.25,72],[31.25,0.833,79],[32.083,0.417,79],[32.5,0.625,82],[33.125,0.208,79],[33.333,0.417,76],[33.75,1.25,77],[35,1.25,81],[36.25,0.625,77],[36.875,0.208,72],[37.083,0.417,69],[37.5,0.625,72],[38.125,0.208,70],[38.333,0.417,67],[38.75,1.667,65]]},{"id":"joy_to_the_world","name":"Радость миру","bpm":156,"end":50.31,"choirFrom":24.57,"choirAll":44.14,"notes":[[1.538,0.769,79],[2.308,0.577,78],[2.885,0.192,76],[3.077,1.154,74],[4.231,0.384,72],[4.615,0.769,71],[5.385,0.769,69],[6.154,1.154,67],[7.308,0.384,74],[7.692,1.154,76],[8.846,0.385,76],[9.231,1.154,78],[10.385,0.384,78],[10.769,1.154,79],[11.923,0.385,79],[12.308,0.384,79],[12.692,0.385,78],[13.077,0.385,76],[13.462,0.384,74],[13.846,0.577,74],[14.423,0.192,72],[14.615,0.385,71],[15,0.385,79],[15.385,0.384,79],[15.769,0.385,78],[16.154,0.384,76],[16.538,0.385,74],[16.923,0.577,74],[17.5,0.192,72],[17.692,0.769,71],[18.462,0.384,67],[18.846,0.769,79],[19.615,0.385,76],[20,0.577,74],[20.577,0.192,72],[20.769,0.385,71],[21.154,0.384,72],[21.538,0.769,71],[22.308,0.769,69],[23.077,1.538,67],[24.615,0.769,79],[25.385,0.577,78],[25.962,0.192,76],[26.154,1.154,74],[27.308,0.384,72],[27.692,0.769,71],[28.462,0.769,69],[29.231,1.154,67],[30.385,0.384,74],[30.769,1.154,76],[31.923,0.385,76],[32.308,1.154,78],[33.462,0.384,78],[33.846,1.154,79],[35,0.385,79],[35.385,0.384,79],[35.769,0.385,78],[36.154,0.384,76],[36.538,0.385,74],[36.923,0.577,74],[37.5,0.192,72],[37.692,0.385,71],[38.077,0.385,79],[38.462,0.384,79],[38.846,0.385,78],[39.231,0.384,76],[39.615,0.385,74],[40,0.577,74],[40.577,0.192,72],[40.769,0.769,71],[41.538,0.385,67],[41.923,0.769,79],[42.692,0.385,76],[43.077,0.577,74],[43.654,0.192,72],[43.846,0.385,71],[44.231,0.384,72],[44.615,0.769,71],[45.385,0.769,69],[46.154,1.538,67]]},{"id":"o_christmas_tree","name":"О, ёлочка!","bpm":116,"end":40.9,"choirFrom":19.61,"choirAll":34.05,"notes":[[1.034,0.517,67],[1.552,0.258,72],[1.81,0.259,72],[2.069,0.517,72],[2.586,0.517,74],[3.103,0.259,76],[3.362,0.259,76],[3.621,0.776,76],[4.397,0.258,76],[4.655,0.259,74],[4.914,0.258,76],[5.172,0.517,77],[5.69,0.517,71],[6.207,0.517,74],[6.724,0.517,72],[7.5,0.259,79],[7.759,0.258,79],[8.017,0.259,76],[8.276,0.776,81],[9.052,0.258,79],[9.31,0.259,79],[9.569,0.259,77],[9.828,0.775,77],[10.603,0.259,77],[10.862,0.259,77],[11.121,0.258,74],[11.379,0.776,79],[12.155,0.259,77],[12.414,0.258,77],[12.672,0.259,76],[12.931,0.517,76],[13.448,0.517,67],[13.966,0.258,72],[14.224,0.259,72],[14.483,0.517,72],[15,0.517,74],[15.517,0.259,76],[15.776,0.258,76],[16.034,0.776,76],[16.81,0.259,76],[17.069,0.259,74],[17.328,0.258,76],[17.586,0.517,77],[18.103,0.517,71],[18.621,0.517,74],[19.138,0.517,72],[19.655,0.517,67],[20.172,0.259,72],[20.431,0.259,72],[20.69,0.517,72],[21.207,0.517,74],[21.724,0.259,76],[21.983,0.258,76],[22.241,0.776,76],[23.017,0.259,76],[23.276,0.258,74],[23.534,0.259,76],[23.793,0.517,77],[24.31,0.517,71],[24.828,0.517,74],[25.345,0.517,72],[26.121,0.258,79],[26.379,0.259,79],[26.638,0.259,76],[26.897,0.775,81],[27.672,0.259,79],[27.931,0.259,79],[28.19,0.258,77],[28.448,0.776,77],[29.224,0.259,77],[29.483,0.258,77],[29.741,0.259,74],[30,0.776,79],[30.776,0.258,77],[31.034,0.259,77],[31.293,0.259,76],[31.552,0.517,76],[32.069,0.517,67],[32.586,0.259,72],[32.845,0.258,72],[33.103,0.517,72],[33.621,0.517,74],[34.138,0.259,76],[34.397,0.258,76],[34.655,0.776,76],[35.431,0.259,76],[35.69,0.258,74],[35.948,0.259,76],[36.207,0.517,77],[36.724,0.517,71],[37.241,0.517,74],[37.759,0.517,72]]},{"id":"carol_of_the_bells","name":"Щедрик","bpm":150,"end":42.22,"choirFrom":20.35,"choirAll":35.91,"notes":[[1.2,0.4,72],[1.6,0.2,71],[1.8,0.2,72],[2,0.4,69],[2.4,0.4,72],[2.8,0.2,71],[3,0.2,72],[3.2,0.4,69],[3.6,0.4,72],[4,0.2,71],[4.2,0.2,72],[4.4,0.4,69],[4.8,0.4,72],[5.2,0.2,71],[5.4,0.2,72],[5.6,0.4,69],[6,0.4,76],[6.4,0.2,74],[6.6,0.2,76],[6.8,0.4,72],[7.2,0.4,76],[7.6,0.2,74],[7.8,0.2,76],[8,0.4,72],[8.4,0.4,76],[8.8,0.2,74],[9,0.2,76],[9.2,0.4,72],[9.6,0.4,76],[10,0.2,74],[10.2,0.2,76],[10.4,0.4,72],[10.8,0.4,81],[11.2,0.2,81],[11.4,0.2,81],[11.6,0.2,79],[11.8,0.2,77],[12,0.4,76],[12.4,0.2,76],[12.6,0.2,76],[12.8,0.2,74],[13,0.2,72],[13.2,0.4,74],[13.6,0.2,74],[13.8,0.2,74],[14,0.2,76],[14.2,0.2,74],[14.4,0.4,69],[14.8,0.2,69],[15,0.2,69],[15.2,0.4,69],[15.6,0.4,72],[16,0.2,71],[16.2,0.2,72],[16.4,0.4,69],[16.8,0.4,72],[17.2,0.2,71],[17.4,0.2,72],[17.6,0.4,69],[18,0.4,72],[18.4,0.2,71],[18.6,0.2,72],[18.8,0.4,69],[19.2,1.2,69],[20.4,0.4,72],[20.8,0.2,71],[21,0.2,72],[21.2,0.4,69],[21.6,0.4,72],[22,0.2,71],[22.2,0.2,72],[22.4,0.4,69],[22.8,0.4,72],[23.2,0.2,71],[23.4,0.2,72],[23.6,0.4,69],[24,0.4,72],[24.4,0.2,71],[24.6,0.2,72],[24.8,0.4,69],[25.2,0.4,76],[25.6,0.2,74],[25.8,0.2,76],[26,0.4,72],[26.4,0.4,76],[26.8,0.2,74],[27,0.2,76],[27.2,0.4,72],[27.6,0.4,76],[28,0.2,74],[28.2,0.2,76],[28.4,0.4,72],[28.8,0.4,76],[29.2,0.2,74],[29.4,0.2,76],[29.6,0.4,72],[30,0.4,81],[30.4,0.2,81],[30.6,0.2,81],[30.8,0.2,79],[31,0.2,77],[31.2,0.4,76],[31.6,0.2,76],[31.8,0.2,76],[32,0.2,74],[32.2,0.2,72],[32.4,0.4,74],[32.8,0.2,74],[33,0.2,74],[33.2,0.2,76],[33.4,0.2,74],[33.6,0.4,69],[34,0.2,69],[34.2,0.2,69],[34.4,0.4,69],[34.8,0.4,72],[35.2,0.2,71],[35.4,0.2,72],[35.6,0.4,69],[36,0.4,72],[36.4,0.2,71],[36.6,0.2,72],[36.8,0.4,69],[37.2,0.4,72],[37.6,0.2,71],[37.8,0.2,72],[38,0.4,69],[38.4,1.2,69]]},{"id":"jolly_old_st_nicholas","name":"Дед Николас","bpm":144,"end":30.95,"choirFrom":14.95,"choirAll":24.91,"notes":[[1.667,0.416,76],[2.083,0.417,76],[2.5,0.417,76],[2.917,0.416,76],[3.333,0.417,74],[3.75,0.417,74],[4.167,0.833,74],[5,0.417,72],[5.417,0.416,72],[5.833,0.417,72],[6.25,0.417,72],[6.667,1.666,76],[8.333,0.417,69],[8.75,0.417,69],[9.167,0.416,69],[9.583,0.417,69],[10,0.417,67],[10.417,0.416,67],[10.833,0.833,72],[11.667,0.416,74],[12.083,0.417,72],[12.5,0.417,74],[12.917,0.416,76],[13.333,1.667,72],[15,0.417,76],[15.417,0.416,76],[15.833,0.417,76],[16.25,0.417,76],[16.667,0.416,74],[17.083,0.417,74],[17.5,0.833,74],[18.333,0.417,72],[18.75,0.417,72],[19.167,0.416,72],[19.583,0.417,72],[20,1.667,76],[21.667,0.416,69],[22.083,0.417,69],[22.5,0.417,69],[22.917,0.416,69],[23.333,0.417,67],[23.75,0.417,67],[24.167,0.833,72],[25,0.417,74],[25.417,0.416,72],[25.833,0.417,74],[26.25,0.417,76],[26.667,1.667,72]]},{"id":"god_rest_ye","name":"Добрая весть","bpm":160,"end":48.74,"choirFrom":23.57,"choirAll":42.66,"notes":[[1.125,0.375,69],[1.5,0.375,69],[1.875,0.375,76],[2.25,0.375,76],[2.625,0.375,74],[3,0.375,72],[3.375,0.375,71],[3.75,0.375,69],[4.125,0.375,67],[4.5,0.375,69],[4.875,0.375,71],[5.25,0.375,72],[5.625,0.375,74],[6,1.125,76],[7.125,0.375,76],[7.5,0.375,77],[7.875,0.375,74],[8.25,0.375,76],[8.625,0.375,77],[9,0.375,79],[9.375,0.375,81],[9.75,0.375,76],[10.125,0.375,74],[10.5,0.375,72],[10.875,0.375,69],[11.25,0.375,71],[11.625,0.375,72],[12,0.75,74],[12.75,0.375,72],[13.125,0.375,74],[13.5,0.75,76],[14.25,0.375,77],[14.625,0.375,76],[15,0.375,76],[15.375,0.375,74],[15.75,0.375,72],[16.125,0.375,71],[16.5,0.75,69],[17.25,0.188,72],[17.438,0.187,71],[17.625,0.375,69],[18,0.75,74],[18.75,0.375,72],[19.125,0.375,74],[19.5,0.375,76],[19.875,0.375,77],[20.25,0.375,79],[20.625,0.375,81],[21,0.375,76],[21.375,0.375,74],[21.75,0.375,72],[22.125,0.375,71],[22.5,1.125,69],[23.625,0.375,69],[24,0.375,69],[24.375,0.375,76],[24.75,0.375,76],[25.125,0.375,74],[25.5,0.375,72],[25.875,0.375,71],[26.25,0.375,69],[26.625,0.375,67],[27,0.375,69],[27.375,0.375,71],[27.75,0.375,72],[28.125,0.375,74],[28.5,1.125,76],[29.625,0.375,76],[30,0.375,77],[30.375,0.375,74],[30.75,0.375,76],[31.125,0.375,77],[31.5,0.375,79],[31.875,0.375,81],[32.25,0.375,76],[32.625,0.375,74],[33,0.375,72],[33.375,0.375,69],[33.75,0.375,71],[34.125,0.375,72],[34.5,0.75,74],[35.25,0.375,72],[35.625,0.375,74],[36,0.75,76],[36.75,0.375,77],[37.125,0.375,76],[37.5,0.375,76],[37.875,0.375,74],[38.25,0.375,72],[38.625,0.375,71],[39,0.75,69],[39.75,0.188,72],[39.938,0.187,71],[40.125,0.375,69],[40.5,0.75,74],[41.25,0.375,72],[41.625,0.375,74],[42,0.375,76],[42.375,0.375,77],[42.75,0.375,79],[43.125,0.375,81],[43.5,0.375,76],[43.875,0.375,74],[44.25,0.375,72],[44.625,0.375,71],[45,1.125,69]]},{"id":"good_king_wenceslas","name":"Король Вацлав","bpm":150,"end":45.82,"choirFrom":22.35,"choirAll":39.51,"notes":[[1.6,0.4,72],[2,0.4,72],[2.4,0.4,72],[2.8,0.4,74],[3.2,0.4,72],[3.6,0.4,72],[4,0.8,67],[4.8,0.4,69],[5.2,0.4,67],[5.6,0.4,69],[6,0.4,71],[6.4,0.8,72],[7.2,0.8,72],[8,0.4,79],[8.4,0.4,77],[8.8,0.4,76],[9.2,0.4,74],[9.6,0.4,76],[10,0.4,74],[10.4,0.8,72],[11.2,0.4,69],[11.6,0.4,67],[12,0.4,69],[12.4,0.4,71],[12.8,0.8,72],[13.6,0.8,72],[14.4,0.4,67],[14.8,0.4,67],[15.2,0.4,69],[15.6,0.4,71],[16,0.4,72],[16.4,0.4,72],[16.8,0.8,74],[17.6,0.4,79],[18,0.4,77],[18.4,0.4,76],[18.8,0.4,74],[19.2,0.8,72],[20,0.8,77],[20.8,1.6,72],[22.4,0.4,72],[22.8,0.4,72],[23.2,0.4,72],[23.6,0.4,74],[24,0.4,72],[24.4,0.4,72],[24.8,0.8,67],[25.6,0.4,69],[26,0.4,67],[26.4,0.4,69],[26.8,0.4,71],[27.2,0.8,72],[28,0.8,72],[28.8,0.4,79],[29.2,0.4,77],[29.6,0.4,76],[30,0.4,74],[30.4,0.4,76],[30.8,0.4,74],[31.2,0.8,72],[32,0.4,69],[32.4,0.4,67],[32.8,0.4,69],[33.2,0.4,71],[33.6,0.8,72],[34.4,0.8,72],[35.2,0.4,67],[35.6,0.4,67],[36,0.4,69],[36.4,0.4,71],[36.8,0.4,72],[37.2,0.4,72],[37.6,0.8,74],[38.4,0.4,79],[38.8,0.4,77],[39.2,0.4,76],[39.6,0.4,74],[40,0.8,72],[40.8,0.8,77],[41.6,1.6,72]]}]'),ei=[{id:"mix",name:"Разные",coats:[0,1,2,3,6,4,7,5],deco:"mix"},{id:"xmas",name:"Новогодние",coats:[1,0,2,3,6,7,5,4],deco:"xmas"},{id:"candy",name:"Конфетки",coats:[8,9,10,11],deco:"mix"},{id:"panda",name:"Панды",coats:[13],deco:"mix"},{id:"tiger",name:"Тигрята",coats:[12],deco:"none"},{id:"orange",name:"Рыжие",coats:[0,6],deco:"mix"},{id:"white",name:"Снежки",coats:[1],deco:"mix"},{id:"siam",name:"Сиамские",coats:[5],deco:"mix"},{id:"tux",name:"Во фраках",coats:[4],deco:"bow"}],p1="Meow Choir",m1={play:"Играть",songs:"Песни",skins:"Котики",studio:"Ролики",debug:"Дебаг",pause:"Пауза",resume:"Продолжить",restart:"Сначала",sound:"Звук",music:"Музыка",home:"В меню",next:"Дальше",again:"Ещё раз",dFish:"+500 рыбок",dOpen:"Открыть всё",dReset:"Сбросить",back:"Назад",close:"Закрыть",pick:"Выбрать",perfect:"Идеально!",done:"Спели!",missed:"Мимо!",tip:"Веди клубок к котикам",loading:"Загрузка",noSong:"Песня не загрузилась. Проверь интернет.",fish:"Рыбки",stars:"Звёзды",lang:"Язык",double:"Рыбки ×2",other:"Другая песня",noAd:"Реклама сейчас недоступна",adSoon:"Реклама через 3 с",choir:(n,t)=>`Твой хор: ${n} из ${t}`,best:(n,t)=>`Рекорд: ${n} из ${t}`,fresh:"Ещё не пели",need:n=>`Нужно звёзд: ${n}`,sung:(n,t)=>`Спето нот: ${n} из ${t}`,keep2:"Допоёшь — будет две звезды",keep1:"Допоёшь — будет звезда",exact:n=>`Точно в центр: ${n}`,opened:n=>`Открыта песня «${n}»`,joined:n=>{const t=n%10,e=n%100;return`В хоре прибавилось: +${n} ${t===1&&e!==11?"котик":t>1&&t<5&&(e<12||e>14)?"котика":"котиков"}`}},g1={play:"Play",songs:"Songs",skins:"Cats",studio:"Videos",debug:"Debug",pause:"Pause",resume:"Continue",restart:"Restart",sound:"Sound",music:"Music",home:"Menu",next:"Next",again:"Again",dFish:"+500 fish",dOpen:"Unlock all",dReset:"Reset",back:"Back",close:"Close",pick:"Select",perfect:"Perfect!",done:"Well sung!",missed:"Missed!",tip:"Guide the yarn to the cats",loading:"Loading",noSong:"The song did not load. Check your connection.",fish:"Fish",stars:"Stars",lang:"Language",double:"Fish ×2",other:"Next song",noAd:"No ad available right now",adSoon:"Ad in 3 s",choir:(n,t)=>`Your choir: ${n} of ${t}`,best:(n,t)=>`Best: ${n} of ${t}`,fresh:"Not sung yet",need:n=>`Stars needed: ${n}`,sung:(n,t)=>`Notes sung: ${n} of ${t}`,keep2:"Finish it for two stars",keep1:"Finish it for one star",exact:n=>`Right on center: ${n}`,opened:n=>`New song: ${n}`,joined:n=>`New cats in the choir: +${n}`},_1={old_macdonald:"Old MacDonald",jingle_bells:"Jingle Bells",happy_birthday:"Happy Birthday",we_wish_you:"We Wish You",twinkle_twinkle:"Twinkle Star",mountain_king:"Mountain King",ode_to_joy:"Ode to Joy",frere_jacques:"Frère Jacques",deck_the_halls:"Deck the Halls",brahms_lullaby:"Lullaby",elochka:"Little Fir Tree",auld_lang_syne:"Auld Lang Syne",silent_night:"Silent Night",joy_to_the_world:"Joy to the World",o_christmas_tree:"Christmas Tree",carol_of_the_bells:"Carol of Bells",jolly_old_st_nicholas:"Jolly St. Nick",god_rest_ye:"God Rest Ye",good_king_wenceslas:"Good King"},v1={mix:"Mixed",xmas:"Festive",candy:"Candy",panda:"Pandas",tiger:"Tigers",orange:"Gingers",white:"Snowy",siam:"Siamese",tux:"Tuxedo"};let gi="en";const ad=n=>{gi=n==="ru"?"ru":"en",document.documentElement.lang=gi},x1=()=>(navigator.language||"en").toLowerCase().startsWith("ru")?"ru":"en",Ft=(n,...t)=>{const e=(gi==="ru"?m1:g1)[n];return typeof e=="function"?e(...t):e},go=n=>gi==="ru"?n.name:_1[n.id]||n.name,y1=n=>gi==="ru"?n.name:v1[n.id]||n.name,qa="meowchoir.v1",Gu=6e4,M1=45e3;class S1{constructor(t){this.b=t,this.ready=!1,this.broken=!1,this.adOpen=!1,this.onPause=()=>{},this.onAudio=()=>{},this.lastInter=0,this.lastReward=-1e9,this.t0=Date.now()}get name(){return this.ready?"playgama":"web"}get hasAds(){return!!(this.ready&&this.b.advertisement?.showRewarded)}async init(){if(document.addEventListener("visibilitychange",()=>this.onPause("hidden",document.hidden)),!!this.b)try{await this.b.initialize(),this.ready=!0;const t=this.b.platform;this.b.game?.on?.("visibility_state_changed",e=>this.onPause("pg-hidden",e==="hidden")),t?.on?.("pause_state_changed",e=>this.onPause("platform",!!e)),t?.on?.("audio_state_changed",e=>this.onAudio(!!e))}catch{this.ready=!1}}send(t){if(this.ready)try{Promise.resolve(this.b.platform?.sendMessage?.(t)).catch(()=>{})}catch{}}get lang(){const t=this.ready&&this.b.platform?.language;return typeof t=="string"&&t?t.toLowerCase().startsWith("ru")?"ru":"en":null}get audio(){const t=this.ready?this.b.platform?.isAudioEnabled:!0;return t===void 0?!0:!!t}async load(){if(this.ready&&this.b.storage?.get)try{const t=await this.b.storage.get(qa);return typeof t=="string"&&t?JSON.parse(t):t&&typeof t=="object"?t:null}catch{this.broken=!0}try{return JSON.parse(localStorage.getItem(qa))}catch{return null}}save(t){const e=JSON.stringify(t);if(this.ready&&!this.broken&&this.b.storage?.set)try{Promise.resolve(this.b.storage.set(qa,e)).catch(()=>{})}catch{}try{localStorage.setItem(qa,e)}catch{}}async run(t){this.adOpen=!0,this.onPause("ad",!0);try{return await new Promise(e=>{const i=this.b.advertisement,s=`${t}_state_changed`;let r=!1,a=!1;const o=h=>{i.off?.(s,l),clearTimeout(c),e(h)},l=h=>{a=!0,h==="rewarded"?r=!0:h==="closed"?o(t==="rewarded"?r:!0):h==="failed"&&o(null)},c=setTimeout(()=>o(a?r:null),t==="rewarded"?9e4:4e4);i.on?.(s,l);try{t==="rewarded"?i.showRewarded():i.showInterstitial()}catch{o(null)}})}finally{this.adOpen=!1,this.onPause("ad",!1)}}async mock(t){this.adOpen=!0,this.onPause("ad",!0);const e=document.createElement("div");return e.className="ad-mock",e.textContent=t,document.body.append(e),await new Promise(i=>setTimeout(i,1200)),e.remove(),this.adOpen=!1,this.onPause("ad",!1),!0}async interstitial(t=!1){if(this.adOpen)return null;if(!this.ready||!this.b.advertisement?.showInterstitial)return t?this.mock("INTERSTITIAL"):null;const e=Date.now();return!t&&(e-this.t0<Gu||e-this.lastInter<Gu||e-this.lastReward<M1)?null:(this.lastInter=e,this.run("interstitial"))}async rewarded(){if(this.adOpen)return null;if(!this.ready||!this.b.advertisement?.showRewarded)return this.mock("REWARDED");try{return await this.run("rewarded")}finally{this.lastReward=Date.now()}}}const nn=new S1(null);function b1(){const n="0.6.0",t="0f09dd6";return t&&t!=="nogit"?`v${n} · ${t}`:`v${n}`}async function w1(){const n=typeof window<"u"?window.Capacitor:null;if(!n?.isNativePlatform?.())return null;const t=n.Plugins?.App;if(!t?.getInfo)return null;try{const e=await t.getInfo();return e?.version?`v${e.version}${e.build?` (${e.build})`:""}`:null}catch{return null}}async function E1(n){if(!n)return"";n.textContent=b1();const t=await w1();return t&&(n.textContent=t),n.textContent}const ea={jolly_old_st_nicholas:0,elochka:0,old_macdonald:0,happy_birthday:0,jingle_bells:2,twinkle_twinkle:4,auld_lang_syne:6,ode_to_joy:8,o_christmas_tree:10,frere_jacques:12,deck_the_halls:14,brahms_lullaby:16,silent_night:18,we_wish_you:21,good_king_wenceslas:24,joy_to_the_world:27,mountain_king:30,god_rest_ye:34,carol_of_the_bells:38},_o={mix:0,orange:150,white:200,xmas:250,tux:300,siam:400,tiger:600,candy:800,panda:1e3},wc=23,T1=20,A1=50,od=()=>({fish:0,stars:{},best:{},owned:["mix"],skin:"mix",song:"",lang:"",music:!0,sound:!0}),zt={...od()};let ld=()=>{};const cd=n=>n==="ru"?"elochka":"jolly_old_st_nicholas";function C1(n,t){n&&typeof n=="object"&&Object.assign(zt,n),ld=t}const ai=()=>ld(zt),R1=()=>{const{music:n,sound:t,lang:e}=zt;Object.assign(zt,od(),{music:n,sound:t,lang:e,song:cd(e)}),ai()},Io=()=>Object.values(zt.stars).reduce((n,t)=>n+t,0),ar=n=>Io()>=(ea[n]??0),or=()=>3+Math.min(wc-3,Math.floor(Io()*(wc-3)/30)),P1=n=>n===0?3:n<=2?2:1;function L1(n){return zt.owned.includes(n)?!0:zt.fish<_o[n]?!1:(zt.fish-=_o[n],zt.owned.push(n),ai(),!0)}const rn=document.getElementById("gui"),vo=Object.keys(ea).map(n=>ti.find(t=>t.id===n)),_n=n=>`<img src="./ui/${n}.svg" alt="" draggable="false">`,we=(n,t,e,i="")=>`<button class="btn ${i}" data-act="${n}"${t?"":` aria-label="${Ft({all:"sound"}[n]||n)||n}"`}>${e?_n(e):""}${t?`<span class="t t-thin">${t}</span>`:""}</button>`,D1='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5.500v13a1 1 0 0 0 1.600.800L14 13.500V18.500a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-13a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v5L6.600 4.700A1 1 0 0 0 5 5.500z"/></svg>',hd=n=>[1,2,3].map(t=>_n(t<=n?"star":"star-empty")).join(""),I1=()=>`<div class="pill" title="${Ft("fish")}">${_n("fish")}<span>${zt.fish}</span></div><div class="pill" title="${Ft("stars")}">${_n("star")}<span>${Io()}</span></div>`,U1=()=>we("all","",zt.sound||zt.music?"sound":"mute","sm sq grey"),ud=()=>we("lang","",`lang-${gi}`,"sm sq grey"),Wu=(n,t,e)=>we(n,t,e?n:"mute",e?"purple":"grey off").replace("<button",`<button aria-pressed="${e}"`),As=(n,t,e,i=!0)=>`<div class="dim"></div><div class="scr"><div class="col0"><div class="win" role="dialog" aria-label="${n}"><div class="ribbon-wrap"><div class="ribbon ${t}"><span class="t t-thin">${n}</span></div></div>${i?we("close","","close","red round sm x"):""}<div class="panel">${e}</div></div></div></div>`;let eh=!1;addEventListener("keydown",()=>{eh=!0},!0);addEventListener("pointerdown",()=>{eh=!1},!0);let fd=()=>{},xo=[],N1=0;const F1=n=>{fd=n};rn.addEventListener("click",n=>{const t=n.target.closest("[data-act]");t&&fd(t.dataset.act,t.dataset.id,t)});function O1(){const n=innerWidth,t=innerHeight;rn.style.setProperty("--z",n<t?Math.min(n/390,t/700,1.6):Math.max(Math.min(.72,t/470),Math.min(t/640,1.6)))}const Ni=(n,t=".go")=>{const e=()=>rn.querySelector(".win")?.getAttribute("aria-label"),i=e();rn.hidden=!1,rn.innerHTML=n,rn.classList.toggle("still",!!i&&i===e()),xo=[],eh&&rn.querySelector(t)?.focus({preventScroll:!0})},dd=()=>{rn.hidden=!0,rn.innerHTML=""},B1=({song:n,debug:t})=>Ni(`<div class="scr home"><div class="col0"><div class="head">${I1()}<div class="grow"></div>${U1()}</div><div class="grow"></div>
  <div class="pill choir">${Ft("choir",or(),wc)}</div><button class="pill now" data-act="track" aria-label="${Ft("other")}: ${go(n)}">${_n("music")}<span>${go(n)}</span>${D1}</button>
  <div class="main">${we("play",Ft("play"),"play","big go")}${we("songs",Ft("songs"),"music","blue")}${we("skins",Ft("skins"),"skins","purple")}</div>
  <div class="links">${ud()}${t?we("studio",Ft("studio"),"video","sm grey")+we("debug",Ft("debug"),"","sm grey"):""}</div></div></div>`),z1=n=>{Ni(As(Ft("songs"),"blue",`<div class="list">${vo.map(t=>{const e=ar(t.id),i=zt.best[t.id]||0;return`<button class="row ${e?t.id===n?"cur":"":"lock"}" data-act="song" data-id="${t.id}">${_n(e?"music":"lock")}<span class="nm">${go(t)}<small>${e?i?Ft("best",i,t.notes.length):Ft("fresh"):Ft("need",ea[t.id])}</small></span>${e?`<span class="st">${hd(zt.stars[t.id]||0)}</span>`:`<span class="need">${_n("star")}${Io()}/${ea[t.id]}</span>`}</button>`}).join("")}</div>`),".row.cur"),rn.querySelector(".row.cur")?.scrollIntoView({block:"nearest"})},Xu=n=>{const t=rn.querySelector(".list")?.scrollTop||0;Ni(As(Ft("skins"),"purple",`<div class="gain"><div class="pill">${_n("fish")}<span>${zt.fish}</span></div></div><div class="list"><div class="grid">${ei.map(e=>[e,_o[e.id]]).sort((e,i)=>e[1]-i[1]).map(([e,i])=>{const s=zt.owned.includes(e.id),r=e.id===n;return`<button class="card ${r?"cur":s?"":zt.fish<i?"poor":""}" data-act="skin" data-id="${e.id}"><img class="pic" src="./skins/${e.id}.webp" alt="" draggable="false"><b>${y1(e)}</b><span class="pr">${r?_n("check"):s?Ft("pick"):`${_n("fish")}${i}`}</span></button>`}).join("")}</div></div>`),".card.cur"),rn.querySelector(".list").scrollTop=t},k1=()=>Ni(As(Ft("debug"),"",`<div class="stack">${we("dFish",Ft("dFish"),"fish","wide")}${we("dOpen",Ft("dOpen"),"star","yellow wide")}${we("dReset",Ft("dReset"),"retry","red wide")}</div>`),".x"),H1=n=>{Ni(`<div class="scr hud"><div class="col0"><div class="top"><div class="pill">${_n("fish")}<span id="hFish">0</span></div><div class="bar gold"><i id="hBar"></i></div>${we("pause","","pause","sm sq blue")}</div>${n?`<div class="tip" id="hTip"><i>${_n("hand")}</i>${Ft("tip")}</div>`:""}</div></div>${`<div class="fly t t-thin">${_n("fish")}<span></span></div>`.repeat(5)}`,".none"),xo=[...rn.querySelectorAll(".fly")]};function V1(n,t){const e=document.getElementById("hFish");if(!e)return;e.textContent=n,document.getElementById("hBar").style.transform=`scaleX(${t})`;const i=e.parentElement;i.classList.remove("hit"),i.offsetWidth,i.classList.add("hit")}const G1=()=>document.getElementById("hTip")?.remove();function W1(n,[t,e]){const i=xo[N1++%xo.length];if(!i)return;i.lastElementChild.textContent=`+${n}`,i.classList.toggle("t-gold",n>1);const s=t*innerWidth,r=e*innerHeight;i.animate([{transform:`translate(${s}px,${r-30}px) scale(.6)`,opacity:0},{transform:`translate(${s}px,${r-60}px) scale(${n>1?1.25:1})`,opacity:1,offset:.25},{transform:`translate(${s}px,${r-120}px) scale(.9)`,opacity:0}],{duration:750,easing:"ease-out"})}const eo=()=>{Ni(As(Ft("pause"),"blue",`<div class="stack">${we("resume",Ft("resume"),"play","wide go")}${we("again",Ft("restart"),"retry","yellow wide")}<div class="two">${Wu("sound",Ft("sound"),zt.sound)}${Wu("music",Ft("music"),zt.music)}</div>${we("home",Ft("home"),"home","blue wide")}</div><div class="build-version"></div>`,!1).replace('<div class="panel">',`<div class="flag">${ud()}</div><div class="panel">`)),E1(rn.querySelector(".build-version"))},X1=(n,t,e)=>Ni(As(Ft("missed"),"red",`<p class="txt big">${Ft("sung",n,t)}</p><div class="stars">${hd(e<=2?2:1)}</div><p class="txt">${Ft(e<=2?"keep2":"keep1")}</p><div class="stack">${we("resume",Ft("resume"),"play","wide go")}${we("again",Ft("restart"),"retry","yellow wide")}${we("home",Ft("home"),"home","blue wide")}</div>`,!1)),qu=({st:n,fish:t,doubled:e,exact:i,newCats:s,opened:r,next:a})=>Ni(As(Ft(n===3?"perfect":"done"),"green",`<div class="stars">${[1,2,3].map(o=>`<img class="${o<=n?"on":""}" src="./ui/${o<=n?"star":"star-empty"}.svg" alt="">`).join("")}</div><div class="gain"><div class="pill">${_n("fish")}<span>+${t}</span></div>${e||!nn.hasAds?"":we("double",Ft("double"),"fish","sm yellow ad").replace("</button>",`<b class="adb">${_n("video")}</b></button>`)}</div><p class="txt">${Ft("exact",i)}${s?`<br>${Ft("joined",s)}`:""}${r?`<br>${Ft("opened",go(r))}`:""}</p><div class="stack trio">${we("next",Ft(a?"next":"songs"),a?"play":"music","wide go")}${we("again",Ft("again"),"retry","yellow wide")}${we("home",Ft("home"),"home","blue wide")}</div>`,!1)),q1=n=>Ni(As("Ads","purple",`<div class="stack">${n.map((t,e)=>we(`ad${e}`,t.label,"video","grey wide")).join("")}${we("adBack",Ft("back"),"close","red wide")}</div>`,!1));let $u=0;function nh(n){let t=document.getElementById("toast");t||(t=document.createElement("div"),t.id="toast",t.setAttribute("role","status"),document.body.append(t)),t.textContent=n,t.hidden=!1,clearTimeout($u),$u=setTimeout(()=>{t.hidden=!0},2200)}let $a=0,Yu=0,pd=()=>{};const $1=n=>{pd=n};rn.addEventListener("click",n=>{if(!n.target.closest(".ribbon")||!rn.querySelector(".build-version"))return;const t=performance.now();$a=t-Yu<1200?$a+1:1,Yu=t,$a>=10&&($a=0,pd())});const Zu=n=>{n.classList.remove("shake"),n.offsetWidth,n.classList.add("shake")},Ju=2.9,Ku={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1};class Y1{constructor(t){this.api=t,this.state="off",this.keys=new Set,this.raf=0;let e=null;const i=document.getElementById("gui"),s=()=>t.scene().game;i.addEventListener("pointerdown",r=>{this.state==="run"&&r.pointerType!=="mouse"&&!r.target.closest("button")&&(e={id:r.pointerId,x:r.clientX})}),addEventListener("pointermove",r=>{if(this.state!=="run")return;const a=t.scene();r.pointerType==="mouse"?(s().mouse=!0,s().target=a.aim(r.clientX/innerWidth*2-1)):e?.id===r.pointerId&&(s().mouse=!1,this.move((a.aim((r.clientX-e.x)/innerWidth*2)-a.aim(0))*1.3),e.x=r.clientX)});for(const r of["pointerup","pointercancel"])addEventListener(r,a=>{e?.id===a.pointerId&&(e=null)});addEventListener("keydown",r=>{Ku[r.code]&&this.keys.add(r.code),["Space","Escape"].includes(r.code)&&!r.repeat&&this.state==="run"&&(r.preventDefault(),this.pause())}),addEventListener("keyup",r=>this.keys.delete(r.code)),addEventListener("blur",()=>this.keys.clear())}move(t){const e=this.api.scene().game;e.target=Math.max(-Ju,Math.min(Ju,e.target+t))}start(){this.clear();const t=this.api.scene(),e=t.game;t.choirN=or(),Object.assign(e,{fall:null,good:[],auto:1,next:0,last:void 0,mouse:!1}),e.hist.length=0,this.falls=0,this.fish=0,this.paid=0,this.tip=!zt.best[this.api.song().id],this.go(0)}go(t){this.clear(),this.keys.clear(),this.state="run",H1(this.tip),this.show(),this.api.run(t)}clear(){cancelAnimationFrame(this.raf),clearTimeout(this.wait)}get sung(){return this.api.scene().game.good.filter(Boolean).length}show(){V1(this.fish,this.sung/this.api.scene().total)}bank(){const t=this.api.song().id;zt.fish+=this.fish-this.paid,this.paid=this.fish,zt.best[t]=Math.max(zt.best[t]||0,this.sung),ai()}frame(t,e){const i=this.api.scene(),s=i.game,r=[...this.keys].reduce((o,l)=>o+Ku[l],0);r&&(s.mouse=!1,this.move(Math.sign(r)*7.5*e)),window.__bot&&window.__bot(i,t);const a=s.good.slice();for(const o of i.step(t,e)){if(o.miss)return this.miss(),!1;if(!a[o.i]){const l=o.exact?2:1;this.fish+=l,W1(l,i.screen(o.i)),this.show()}o.i>=4&&this.tip&&(this.tip=!1,G1())}return!0}miss(){this.state="fall",this.falls++,this.api.stop(),this.api.sfx("miss"),this.bank();const t=this.api.scene(),e=t.game.fall,i=performance.now(),s=()=>{const r=(performance.now()-i)/1e3;t.render(e.t+r),r<3.5&&(this.raf=requestAnimationFrame(s))};s(),this.wait=setTimeout(()=>this.missed(),900)}freeze(){this.state==="run"?this.pause():this.state==="fall"&&(this.clear(),this.missed())}missed(){this.state="miss",X1(this.sung,this.api.scene().total,this.falls)}double(){const t=this.fish;this.fish+=t,this.bank(),this.over.fish=this.fish,this.over.doubled=!0,qu(this.over)}pause(){this.state==="run"&&(this.at=this.api.stop(!0),this.api.scene().game.last=void 0,this.state="pause",eo())}resume(){this.state==="pause"?this.go(this.at):this.state==="miss"&&this.go(this.api.scene().resume())}end(){this.state="end";const t=this.api.song().id,e=P1(this.falls),i=zt.stars[t]||0,s=or(),r=vo.filter(l=>!ar(l.id));this.fish+=T1+(i?0:A1),zt.stars[t]=Math.max(i,e),this.bank();const a=r.filter(l=>ar(l.id)),o=this.next();[1,1.26,1.5].slice(0,e).forEach((l,c)=>this.api.sfx("star",l,.15+c*.25)),this.api.sfx("win",1,.15+e*.25),this.api.menu(2.4),this.over={st:e,fish:this.fish,doubled:!1,exact:this.api.scene().game.good.filter(l=>l===2).length,newCats:or()-s,opened:a[0],next:o},qu(this.over),this.api.sang(e)}next(){const t=vo,e=t.findIndex(i=>i.id===this.api.song().id);return[...t.slice(e+1),...t.slice(0,e)].find(i=>ar(i.id)&&(zt.stars[i.id]||0)<3)}quit(){this.clear(),["off","end"].includes(this.state)||this.bank(),this.state="off"}}const Z1=".ds-scroll{scrollbar-width:none;overscroll-behavior:contain}.ds-scroll::-webkit-scrollbar{display:none}.ds-scroll.ds-drag{cursor:grabbing;user-select:none}";function J1(){if(document.getElementById("ds-css"))return;const n=document.createElement("style");n.id="ds-css",n.textContent=Z1,document.head.appendChild(n)}function K1(n,{threshold:t=8,axis:e}={}){if(!n||n._ds)return;n._ds=!0,J1(),n.classList.add("ds-scroll"),n.style.touchAction="none";const i=()=>e||(n.scrollHeight>n.clientHeight+1||n.scrollWidth<=n.clientWidth+1?"y":"x");let s=null,r=0,a=0,o=!1,l=0,c=0,h=0,f=0,d="y";const u=w=>d==="y"?w.clientY:w.clientX,g=()=>d==="y"?n.scrollTop:n.scrollLeft,_=w=>{d==="y"?n.scrollTop=w:n.scrollLeft=w},m=()=>{cancelAnimationFrame(f),f=0};n.addEventListener("pointerdown",w=>{w.button>0||(m(),d=i(),s=w.pointerId,r=l=u(w),a=g(),c=performance.now(),h=0,o=!1)}),n.addEventListener("pointermove",w=>{if(w.pointerId!==s)return;const S=u(w)-r;if(!o&&Math.abs(S)<t)return;if(!o){o=!0;try{n.setPointerCapture(s)}catch{}n.classList.add("ds-drag")}_(a-S);const y=performance.now(),A=Math.max(1,y-c);h=.8*((l-u(w))/A)+.2*h,l=u(w),c=y});const p=w=>{if(w.pointerId!==s||(s=null,n.classList.remove("ds-drag"),!o||performance.now()-c>120))return;let S=performance.now();const y=A=>{const T=A-S;S=A,_(g()+h*T),h*=Math.pow(.94,T/16),f=Math.abs(h)>.02?requestAnimationFrame(y):0};f=requestAnimationFrame(y)};n.addEventListener("pointerup",p),n.addEventListener("pointercancel",p),n.addEventListener("click",w=>{o&&(w.stopPropagation(),w.preventDefault(),o=!1)},!0),n.addEventListener("wheel",m,{passive:!0})}function j1(n,t){const e=()=>n.querySelectorAll(t).forEach(i=>K1(i));e(),new MutationObserver(e).observe(n,{childList:!0,subtree:!0})}function Q1({showAd:n,notify:t,delayMs:e=3e3,lang:i="ru"}){const s=Math.round(e/1e3),r=(o,l)=>()=>{t?.(i==="ru"?`${l} через ${s} с`:`${l} in ${s} s`),setTimeout(()=>n(o),e)},a=o=>i==="ru"?`${o} через ${s} с`:`${o} in ${s} s`;return[{label:"Rewarded",run:()=>n("rewarded"),keepOpen:!0},{label:"Interstitial",run:()=>n("interstitial"),keepOpen:!0},{label:a("Rewarded"),run:r("rewarded","Rewarded"),keepOpen:!1},{label:a("Interstitial"),run:r("interstitial","Interstitial"),keepOpen:!1}]}const t2={minSessions:2,minPlaySec:300,minSessionSec:120,cooldownDays:14,maxAsks:3,delayMs:900},e2=864e5;function n2(n,t,e,i){if(n.done)return"done";if(n.asks>=t.maxAsks)return"max-asks";if(n.sessions<t.minSessions)return"sessions";const s=(e-i)/1e3;return s<t.minSessionSec?"session-start":n.playSec+s<t.minPlaySec?"playtime":n.lastAsk&&e-n.lastAsk<t.cooldownDays*e2?"cooldown":null}function i2(n){let t=null;try{t=window.localStorage}catch{}return{read(){try{return JSON.parse(t?.getItem(n)||"null")}catch{return null}},write(e){try{t?.setItem(n,JSON.stringify(e))}catch{}}}}function s2(n){const t={...t2,...n.config},e=new Set(n.triggers||[]),i=i2(n.key||"cbx-review-v1"),s={sessions:0,playSec:0,asks:0,lastAsk:0,done:!1,...i.read()},r=Date.now();s.sessions++,i.write(s);let a=!1,o=!1;const l=(...g)=>{n.debug&&console.info("[review]",...g)};let c=r;const h=()=>{const g=Date.now();s.playSec+=Math.round((g-c)/1e3),c=g,i.write(s)},f=()=>{document.visibilityState==="hidden"?h():c=Date.now()};document.addEventListener("visibilitychange",f),window.addEventListener("pagehide",h);const d=()=>{switch(n.platform){case"android":return typeof n.InAppReview?.requestReview=="function";case"yandex":return typeof n.ysdk?.feedback?.canReview=="function";case"playgama":case"vk":return!!n.bridge?.social?.isRateSupported;default:return!1}};async function u(){switch(n.platform){case"android":return await n.InAppReview.requestReview(),"unknown";case"yandex":{const g=await n.ysdk.feedback.canReview();return g?.value?(await n.ysdk.feedback.requestReview())?.feedbackSent?"rated":"dismissed":g?.reason==="GAME_RATED"?"rated":"skip:"+g?.reason}case"playgama":case"vk":return await n.bridge.social.rate()===!1?"dismissed":"unknown"}return"skip"}return{get state(){return{...s}},positive(g){if(!e.has(g)||a||o)return!1;if(!d())return l("no api",n.platform),!1;const _=n2(s,t,Date.now(),r);return _?(l("skip",g,_),!1):(a=!0,setTimeout(async()=>{try{if(n.canAsk&&!n.canAsk()){l("skip",g,"game busy");return}o=!0;const m=await u();if(l("asked",g,m),m.startsWith("skip"))return;s.asks++,s.lastAsk=Date.now(),m==="rated"&&(s.done=!0),i.write(s)}catch(m){l("error",m)}finally{a=!1}},t.delayMs),!0)},reset(){Object.assign(s,{sessions:1,playSec:0,asks:0,lastAsk:0,done:!1}),i.write(s)}}}const r2=[.2,33.68416],a2=[.2,58.18176],o2=[.2,27.16978],l2=[.2,20.42549],c2=[.2,50.97341],h2=[.2,33.10342],u2=[.2,36.22637],f2=[.2,36.22637],d2=[.2,49.65514],p2=[.2,29.09088],m2=[.2,31.73549],g2=[.2,37.64704],_2=[.2,45.35424],v2=[.2,52.55472],x2=[.2,42.35292],y2=[.2,43.63632],M2=[.2,30.23616],S2=[.2,51.06372],b2=[.2,47.27268],w2={old_macdonald:r2,jingle_bells:a2,happy_birthday:o2,we_wish_you:l2,twinkle_twinkle:c2,mountain_king:h2,ode_to_joy:u2,frere_jacques:f2,deck_the_halls:d2,brahms_lullaby:p2,elochka:m2,auld_lang_syne:g2,silent_night:_2,joy_to_the_world:v2,o_christmas_tree:x2,carol_of_the_bells:y2,jolly_old_st_nicholas:M2,god_rest_ye:S2,good_king_wenceslas:b2},E2=["tap","open","close","nope","skin","buy","miss","star","win"],ju=.35;class T2{constructor(t,e){this.ctx=t,this.mute=e,this.block=!1,this.fx=new Map,this.tracks=new Map,this.cur=null,this.want=null,this.log=[],this.music=t.createGain(),this.effects=t.createGain(),this.music.connect(t.destination),this.effects.connect(t.destination),this.apply()}apply(){const t=this.ctx.currentTime;for(const[e,i]of[[this.music,zt.music],[this.effects,zt.sound]])e.gain.setTargetAtTime(i&&!this.mute&&!this.block?1:0,t,.015)}get(t){return fetch(t).then(e=>{if(!e.ok)throw new Error(t);return e.arrayBuffer()}).then(e=>this.ctx.decodeAudioData(e))}load(){return Promise.all(E2.map(t=>this.get(`./sfx/${t}.mp3`).then(e=>this.fx.set(t,e),()=>{})))}play(t,e=1,i=0){this.log.push(t),this.log.length>60&&this.log.shift();const s=this.fx.get(t);if(!s||!zt.sound||this.mute||this.block||this.ctx.state!=="running")return;const r=this.ctx.createBufferSource();r.buffer=s,r.playbackRate.value=e,r.connect(this.effects),r.start(this.ctx.currentTime+i)}track(t){return this.tracks.has(t)||this.tracks.set(t,this.get(`./menu/${t}.mp3`).catch(()=>(this.tracks.delete(t),null))),this.tracks.get(t)}async menu(t,e=0){if(this.want===t)return;this.hush(),this.want=t;const i=await this.track(t);if(!i||this.want!==t){!i&&this.want===t&&(this.want=null);return}const s=this.ctx.createBufferSource(),r=this.ctx.createGain(),a=this.ctx.currentTime+e,[o,l]=w2[t];s.buffer=i,s.loop=!0,s.loopStart=o,s.loopEnd=o+l,r.gain.setValueAtTime(0,a),r.gain.linearRampToValueAtTime(1,a+.5),s.connect(r),r.connect(this.music),s.start(a,o),this.cur={s,g:r}}hush(){this.want=null;const t=this.cur;if(this.cur=null,!t)return;const e=this.ctx.currentTime;t.g.gain.cancelScheduledValues(e),t.g.gain.setTargetAtTime(0,e,ju/4),t.s.stop(e+ju)}}var ih=(n,t,e)=>{if(!t.has(n))throw TypeError("Cannot "+e)},U=(n,t,e)=>(ih(n,t,"read from private field"),e?e.call(n):t.get(n)),Kt=(n,t,e)=>{if(t.has(n))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(n):t.set(n,e)},$e=(n,t,e,i)=>(ih(n,t,"write to private field"),t.set(n,e),e),A2=(n,t,e,i)=>({set _(s){$e(n,t,s)},get _(){return U(n,t,i)}}),ie=(n,t,e)=>(ih(n,t,"access private method"),e),re=new Uint8Array(8),_i=new DataView(re.buffer),Ve=n=>[(n%256+256)%256],ue=n=>(_i.setUint16(0,n,!1),[re[0],re[1]]),C2=n=>(_i.setInt16(0,n,!1),[re[0],re[1]]),md=n=>(_i.setUint32(0,n,!1),[re[1],re[2],re[3]]),Mt=n=>(_i.setUint32(0,n,!1),[re[0],re[1],re[2],re[3]]),R2=n=>(_i.setInt32(0,n,!1),[re[0],re[1],re[2],re[3]]),bs=n=>(_i.setUint32(0,Math.floor(n/2**32),!1),_i.setUint32(4,n,!1),[re[0],re[1],re[2],re[3],re[4],re[5],re[6],re[7]]),sh=n=>(_i.setInt16(0,2**8*n,!1),[re[0],re[1]]),ii=n=>(_i.setInt32(0,2**16*n,!1),[re[0],re[1],re[2],re[3]]),wl=n=>(_i.setInt32(0,2**30*n,!1),[re[0],re[1],re[2],re[3]]),Dn=(n,t=!1)=>{let e=Array(n.length).fill(null).map((i,s)=>n.charCodeAt(s));return t&&e.push(0),e},yo=n=>n&&n[n.length-1],rh=n=>{let t;for(let e of n)(!t||e.presentationTimestamp>t.presentationTimestamp)&&(t=e);return t},hi=(n,t,e=!0)=>{let i=n*t;return e?Math.round(i):i},gd=n=>{let t=n*(Math.PI/180),e=Math.cos(t),i=Math.sin(t);return[e,i,0,-i,e,0,0,0,1]},_d=gd(0),vd=n=>[ii(n[0]),ii(n[1]),wl(n[2]),ii(n[3]),ii(n[4]),wl(n[5]),ii(n[6]),ii(n[7]),wl(n[8])],zr=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(zr):Object.fromEntries(Object.entries(n).map(([t,e])=>[t,zr(e)])),gr=n=>n>=0&&n<2**32,ke=(n,t,e)=>({type:n,contents:t&&new Uint8Array(t.flat(10)),children:e}),Ee=(n,t,e,i,s)=>ke(n,[Ve(t),md(e),i??[]],s),P2=n=>{let t=512;return n.fragmented?ke("ftyp",[Dn("iso5"),Mt(t),Dn("iso5"),Dn("iso6"),Dn("mp41")]):ke("ftyp",[Dn("isom"),Mt(t),Dn("isom"),n.holdsAvc?Dn("avc1"):[],Dn("mp41")])},Ec=n=>({type:"mdat",largeSize:n}),L2=n=>({type:"free",size:n}),no=(n,t,e=!1)=>ke("moov",null,[D2(t,n),...n.map(i=>I2(i,t)),e?hy(n):null]),D2=(n,t)=>{let e=hi(Math.max(0,...t.filter(a=>a.samples.length>0).map(a=>{const o=rh(a.samples);return o.presentationTimestamp+o.duration})),Cc),i=Math.max(...t.map(a=>a.id))+1,s=!gr(n)||!gr(e),r=s?bs:Mt;return Ee("mvhd",+s,0,[r(n),r(n),Mt(Cc),r(e),ii(1),sh(1),Array(10).fill(0),vd(_d),Array(24).fill(0),Mt(i)])},I2=(n,t)=>ke("trak",null,[U2(n,t),N2(n,t)]),U2=(n,t)=>{let e=rh(n.samples),i=hi(e?e.presentationTimestamp+e.duration:0,Cc),s=!gr(t)||!gr(i),r=s?bs:Mt,a;return n.info.type==="video"?a=typeof n.info.rotation=="number"?gd(n.info.rotation):n.info.rotation:a=_d,Ee("tkhd",+s,3,[r(t),r(t),Mt(n.id),Mt(0),r(i),Array(8).fill(0),ue(0),ue(0),sh(n.info.type==="audio"?1:0),ue(0),vd(a),ii(n.info.type==="video"?n.info.width:0),ii(n.info.type==="video"?n.info.height:0)])},N2=(n,t)=>ke("mdia",null,[F2(n,t),O2(n.info.type==="video"?"vide":"soun"),B2(n)]),F2=(n,t)=>{let e=rh(n.samples),i=hi(e?e.presentationTimestamp+e.duration:0,n.timescale),s=!gr(t)||!gr(i),r=s?bs:Mt;return Ee("mdhd",+s,0,[r(t),r(t),Mt(n.timescale),r(i),ue(21956),ue(0)])},O2=n=>Ee("hdlr",0,0,[Dn("mhlr"),Dn(n),Mt(0),Mt(0),Mt(0),Dn("mp4-muxer-hdlr",!0)]),B2=n=>ke("minf",null,[n.info.type==="video"?z2():k2(),H2(),W2(n)]),z2=()=>Ee("vmhd",0,1,[ue(0),ue(0),ue(0),ue(0)]),k2=()=>Ee("smhd",0,0,[ue(0),ue(0)]),H2=()=>ke("dinf",null,[V2()]),V2=()=>Ee("dref",0,0,[Mt(1)],[G2()]),G2=()=>Ee("url ",0,1),W2=n=>{const t=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(e=>e.sampleCompositionTimeOffset!==0);return ke("stbl",null,[X2(n),sy(n),ry(n),ay(n),oy(n),ly(n),t?cy(n):null])},X2=n=>Ee("stsd",0,0,[Mt(1)],[n.info.type==="video"?q2(yy[n.info.codec],n):ey(Sy[n.info.codec],n)]),q2=(n,t)=>ke(n,[Array(6).fill(0),ue(1),ue(0),ue(0),Array(12).fill(0),ue(t.info.width),ue(t.info.height),Mt(4718592),Mt(4718592),Mt(0),ue(1),Array(32).fill(0),ue(24),C2(65535)],[My[t.info.codec](t),t.info.decoderConfig.colorSpace?J2(t):null]),$2={bt709:1,bt470bg:5,smpte170m:6},Y2={bt709:1,smpte170m:6,"iec61966-2-1":13},Z2={rgb:0,bt709:1,bt470bg:5,smpte170m:6},J2=n=>ke("colr",[Dn("nclx"),ue($2[n.info.decoderConfig.colorSpace.primaries]),ue(Y2[n.info.decoderConfig.colorSpace.transfer]),ue(Z2[n.info.decoderConfig.colorSpace.matrix]),Ve((n.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),K2=n=>n.info.decoderConfig&&ke("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),j2=n=>n.info.decoderConfig&&ke("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),Q2=n=>{if(!n.info.decoderConfig)return null;let t=n.info.decoderConfig;if(!t.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let e=t.codec.split("."),i=Number(e[1]),s=Number(e[2]),o=(Number(e[3])<<4)+(0<<1)+Number(t.colorSpace.fullRange);return Ee("vpcC",1,0,[Ve(i),Ve(s),Ve(o),Ve(2),Ve(2),Ve(2),ue(0)])},ty=()=>{let e=(1<<7)+1;return ke("av1C",[e,0,0,0])},ey=(n,t)=>ke(n,[Array(6).fill(0),ue(1),ue(0),ue(0),Mt(0),ue(t.info.numberOfChannels),ue(16),ue(0),ue(0),ii(t.info.sampleRate)],[by[t.info.codec](t)]),ny=n=>{let t=new Uint8Array(n.info.decoderConfig.description);return Ee("esds",0,0,[Mt(58753152),Ve(32+t.byteLength),ue(1),Ve(0),Mt(75530368),Ve(18+t.byteLength),Ve(64),Ve(21),md(0),Mt(130071),Mt(130071),Mt(92307584),Ve(t.byteLength),...t,Mt(109084800),Ve(1),Ve(2)])},iy=n=>{let t=3840,e=0;const i=n.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");const s=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);t=s.getUint16(10,!0),e=s.getInt16(14,!0)}return ke("dOps",[Ve(0),Ve(n.info.numberOfChannels),ue(t),Mt(n.info.sampleRate),sh(e),Ve(0)])},sy=n=>Ee("stts",0,0,[Mt(n.timeToSampleTable.length),n.timeToSampleTable.map(t=>[Mt(t.sampleCount),Mt(t.sampleDelta)])]),ry=n=>{if(n.samples.every(e=>e.type==="key"))return null;let t=[...n.samples.entries()].filter(([,e])=>e.type==="key");return Ee("stss",0,0,[Mt(t.length),t.map(([e])=>Mt(e+1))])},ay=n=>Ee("stsc",0,0,[Mt(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(t=>[Mt(t.firstChunk),Mt(t.samplesPerChunk),Mt(1)])]),oy=n=>Ee("stsz",0,0,[Mt(0),Mt(n.samples.length),n.samples.map(t=>Mt(t.size))]),ly=n=>n.finalizedChunks.length>0&&yo(n.finalizedChunks).offset>=2**32?Ee("co64",0,0,[Mt(n.finalizedChunks.length),n.finalizedChunks.map(t=>bs(t.offset))]):Ee("stco",0,0,[Mt(n.finalizedChunks.length),n.finalizedChunks.map(t=>Mt(t.offset))]),cy=n=>Ee("ctts",0,0,[Mt(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(t=>[Mt(t.sampleCount),Mt(t.sampleCompositionTimeOffset)])]),hy=n=>ke("mvex",null,n.map(uy)),uy=n=>Ee("trex",0,0,[Mt(n.id),Mt(1),Mt(0),Mt(0),Mt(0)]),Qu=(n,t)=>ke("moof",null,[fy(n),...t.map(dy)]),fy=n=>Ee("mfhd",0,0,[Mt(n)]),xd=n=>{let t=0,e=0,i=0,s=0,r=n.type==="delta";return e|=+r,r?t|=1:t|=2,t<<24|e<<16|i<<8|s},dy=n=>ke("traf",null,[py(n),my(n),gy(n)]),py=n=>{let t=0;t|=8,t|=16,t|=32,t|=131072;let e=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:e.timescaleUnitsToNextSample,size:e.size,flags:xd(e)};return Ee("tfhd",0,t,[Mt(n.id),Mt(i.duration),Mt(i.size),Mt(i.flags)])},my=n=>Ee("tfdt",1,0,[bs(hi(n.currentChunk.startTimestamp,n.timescale))]),gy=n=>{let t=n.currentChunk.samples.map(_=>_.timescaleUnitsToNextSample),e=n.currentChunk.samples.map(_=>_.size),i=n.currentChunk.samples.map(xd),s=n.currentChunk.samples.map(_=>hi(_.presentationTimestamp-_.decodeTimestamp,n.timescale)),r=new Set(t),a=new Set(e),o=new Set(i),l=new Set(s),c=o.size===2&&i[0]!==i[1],h=r.size>1,f=a.size>1,d=!c&&o.size>1,u=l.size>1||[...l].some(_=>_!==0),g=0;return g|=1,g|=4*+c,g|=256*+h,g|=512*+f,g|=1024*+d,g|=2048*+u,Ee("trun",1,g,[Mt(n.currentChunk.samples.length),Mt(n.currentChunk.offset-n.currentChunk.moofOffset||0),c?Mt(i[0]):[],n.currentChunk.samples.map((_,m)=>[h?Mt(t[m]):[],f?Mt(e[m]):[],d?Mt(i[m]):[],u?R2(s[m]):[]])])},_y=n=>ke("mfra",null,[...n.map(vy),xy()]),vy=(n,t)=>Ee("tfra",1,0,[Mt(n.id),Mt(63),Mt(n.finalizedChunks.length),n.finalizedChunks.map(i=>[bs(hi(i.startTimestamp,n.timescale)),bs(i.moofOffset),Mt(t+1),Mt(1),Mt(1)])]),xy=()=>Ee("mfro",0,0,[Mt(0)]),yy={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},My={avc:K2,hevc:j2,vp9:Q2,av1:ty},Sy={aac:"mp4a",opus:"Opus"},by={aac:ny,opus:iy},Uo=class{},yd=class extends Uo{constructor(){super(...arguments),this.buffer=null}},Md=class extends Uo{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},wy=class extends Uo{constructor(n,t){if(super(),this.stream=n,this.options=t,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(t!==void 0&&typeof t!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(t&&t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},hs,Ks,Sd=class{constructor(){this.pos=0,Kt(this,hs,new Uint8Array(8)),Kt(this,Ks,new DataView(U(this,hs).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){U(this,Ks).setUint32(0,n,!1),this.write(U(this,hs).subarray(0,4))}writeU64(n){U(this,Ks).setUint32(0,Math.floor(n/2**32),!1),U(this,Ks).setUint32(4,n,!1),this.write(U(this,hs).subarray(0,8))}writeAscii(n){for(let t=0;t<n.length;t++)U(this,Ks).setUint8(t%8,n.charCodeAt(t)),t%8===7&&this.write(U(this,hs));n.length%8!==0&&this.write(U(this,hs).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let t=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let s of n.children)s&&this.writeBox(s);let e=this.pos,i=n.size??e-t;this.seek(t),this.writeBoxHeader(n,i),this.seek(e)}}writeBoxHeader(n,t){this.writeU32(n.largeSize?1:t),this.writeAscii(n.type),n.largeSize&&this.writeU64(t)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let t=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(t)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let t=this.measureBoxHeader(n);if(n.contents&&(t+=n.contents.byteLength),n.children)for(let e of n.children)e&&(t+=this.measureBox(e));return t}}};hs=new WeakMap;Ks=new WeakMap;var io,vs,na,Nr,so,Tc,Ey=class extends Sd{constructor(n){super(),Kt(this,so),Kt(this,io,void 0),Kt(this,vs,new ArrayBuffer(2**16)),Kt(this,na,new Uint8Array(U(this,vs))),Kt(this,Nr,0),$e(this,io,n)}write(n){ie(this,so,Tc).call(this,this.pos+n.byteLength),U(this,na).set(n,this.pos),this.pos+=n.byteLength,$e(this,Nr,Math.max(U(this,Nr),this.pos))}finalize(){ie(this,so,Tc).call(this,this.pos),U(this,io).buffer=U(this,vs).slice(0,Math.max(U(this,Nr),this.pos))}};io=new WeakMap;vs=new WeakMap;na=new WeakMap;Nr=new WeakMap;so=new WeakSet;Tc=function(n){let t=U(this,vs).byteLength;for(;t<n;)t*=2;if(t===U(this,vs).byteLength)return;let e=new ArrayBuffer(t),i=new Uint8Array(e);i.set(U(this,na),0),$e(this,vs,e),$e(this,na,i)};var Ty=2**24,Ay=2,kr,us,Fr,Ii,Tn,Mo,Ac,ah,bd,oh,wd,Hr,So,lh=class extends Sd{constructor(n){super(),Kt(this,Mo),Kt(this,ah),Kt(this,oh),Kt(this,Hr),Kt(this,kr,void 0),Kt(this,us,[]),Kt(this,Fr,void 0),Kt(this,Ii,void 0),Kt(this,Tn,[]),$e(this,kr,n),$e(this,Fr,n.options?.chunked??!1),$e(this,Ii,n.options?.chunkSize??Ty)}write(n){U(this,us).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(U(this,us).length===0)return;let n=[],t=[...U(this,us)].sort((e,i)=>e.start-i.start);n.push({start:t[0].start,size:t[0].data.byteLength});for(let e=1;e<t.length;e++){let i=n[n.length-1],s=t[e];s.start<=i.start+i.size?i.size=Math.max(i.size,s.start+s.data.byteLength-i.start):n.push({start:s.start,size:s.data.byteLength})}for(let e of n){e.data=new Uint8Array(e.size);for(let i of U(this,us))e.start<=i.start&&i.start<e.start+e.size&&e.data.set(i.data,i.start-e.start);U(this,Fr)?(ie(this,Mo,Ac).call(this,e.data,e.start),ie(this,Hr,So).call(this)):U(this,kr).options.onData?.(e.data,e.start)}U(this,us).length=0}finalize(){U(this,Fr)&&ie(this,Hr,So).call(this,!0)}};kr=new WeakMap;us=new WeakMap;Fr=new WeakMap;Ii=new WeakMap;Tn=new WeakMap;Mo=new WeakSet;Ac=function(n,t){let e=U(this,Tn).findIndex(o=>o.start<=t&&t<o.start+U(this,Ii));e===-1&&(e=ie(this,oh,wd).call(this,t));let i=U(this,Tn)[e],s=t-i.start,r=n.subarray(0,Math.min(U(this,Ii)-s,n.byteLength));i.data.set(r,s);let a={start:s,end:s+r.byteLength};if(ie(this,ah,bd).call(this,i,a),i.written[0].start===0&&i.written[0].end===U(this,Ii)&&(i.shouldFlush=!0),U(this,Tn).length>Ay){for(let o=0;o<U(this,Tn).length-1;o++)U(this,Tn)[o].shouldFlush=!0;ie(this,Hr,So).call(this)}r.byteLength<n.byteLength&&ie(this,Mo,Ac).call(this,n.subarray(r.byteLength),t+r.byteLength)};ah=new WeakSet;bd=function(n,t){let e=0,i=n.written.length-1,s=-1;for(;e<=i;){let r=Math.floor(e+(i-e+1)/2);n.written[r].start<=t.start?(e=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,t),(s===-1||n.written[s].end<t.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};oh=new WeakSet;wd=function(n){let e={start:Math.floor(n/U(this,Ii))*U(this,Ii),data:new Uint8Array(U(this,Ii)),written:[],shouldFlush:!1};return U(this,Tn).push(e),U(this,Tn).sort((i,s)=>i.start-s.start),U(this,Tn).indexOf(e)};Hr=new WeakSet;So=function(n=!1){for(let t=0;t<U(this,Tn).length;t++){let e=U(this,Tn)[t];if(!(!e.shouldFlush&&!n)){for(let i of e.written)U(this,kr).options.onData?.(e.data.subarray(i.start,i.end),e.start+i.start);U(this,Tn).splice(t--,1)}}};var Cy=class extends lh{constructor(n){super(new Md({onData:(t,e)=>n.stream.write({type:"write",data:t,position:e}),chunked:!0,chunkSize:n.options?.chunkSize}))}},Cc=1e3,Ry=["avc","hevc","vp9","av1"],Py=["aac","opus"],Ly=2082844800,Dy=["strict","offset","cross-track-offset"],Dt,Gt,bo,En,Ke,qe,er,lr,ch,fs,ds,Vr,Rc,Ed,Pc,Td,hh,Ad,Lc,Cd,uh,Rd,ro,Dc,Qn,Ci,fh,Pd,Gr,wo,Eo,dh,_r,ca,ao,Ic,Iy=class{constructor(n){if(Kt(this,Rc),Kt(this,Pc),Kt(this,hh),Kt(this,Lc),Kt(this,uh),Kt(this,ro),Kt(this,Qn),Kt(this,fh),Kt(this,Gr),Kt(this,Eo),Kt(this,_r),Kt(this,ao),Kt(this,Dt,void 0),Kt(this,Gt,void 0),Kt(this,bo,void 0),Kt(this,En,void 0),Kt(this,Ke,null),Kt(this,qe,null),Kt(this,er,Math.floor(Date.now()/1e3)+Ly),Kt(this,lr,[]),Kt(this,ch,1),Kt(this,fs,[]),Kt(this,ds,[]),Kt(this,Vr,!1),ie(this,Rc,Ed).call(this,n),n.video=zr(n.video),n.audio=zr(n.audio),n.fastStart=zr(n.fastStart),this.target=n.target,$e(this,Dt,{firstTimestampBehavior:"strict",...n}),n.target instanceof yd)$e(this,Gt,new Ey(n.target));else if(n.target instanceof Md)$e(this,Gt,new lh(n.target));else if(n.target instanceof wy)$e(this,Gt,new Cy(n.target));else throw new Error(`Invalid target: ${n.target}`);ie(this,Lc,Cd).call(this),ie(this,Pc,Td).call(this)}addVideoChunk(n,t,e,i){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(t&&typeof t!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(e!==void 0&&(!Number.isFinite(e)||e<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let s=new Uint8Array(n.byteLength);n.copyTo(s),this.addVideoChunkRaw(s,n.type,e??n.timestamp,n.duration,t,i)}addVideoChunkRaw(n,t,e,i,s,r){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(e)||e<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(ie(this,ao,Ic).call(this),!U(this,Dt).video)throw new Error("No video track declared.");if(typeof U(this,Dt).fastStart=="object"&&U(this,Ke).samples.length===U(this,Dt).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${U(this,Dt).fastStart.expectedVideoChunks}).`);let a=ie(this,ro,Dc).call(this,U(this,Ke),n,t,e,i,s,r);if(U(this,Dt).fastStart==="fragmented"&&U(this,qe)){for(;U(this,ds).length>0&&U(this,ds)[0].decodeTimestamp<=a.decodeTimestamp;){let o=U(this,ds).shift();ie(this,Qn,Ci).call(this,U(this,qe),o)}a.decodeTimestamp<=U(this,qe).lastDecodeTimestamp?ie(this,Qn,Ci).call(this,U(this,Ke),a):U(this,fs).push(a)}else ie(this,Qn,Ci).call(this,U(this,Ke),a)}addAudioChunk(n,t,e){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(t&&typeof t!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(e!==void 0&&(!Number.isFinite(e)||e<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,e??n.timestamp,n.duration,t)}addAudioChunkRaw(n,t,e,i,s){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(e)||e<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(ie(this,ao,Ic).call(this),!U(this,Dt).audio)throw new Error("No audio track declared.");if(typeof U(this,Dt).fastStart=="object"&&U(this,qe).samples.length===U(this,Dt).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${U(this,Dt).fastStart.expectedAudioChunks}).`);let r=ie(this,ro,Dc).call(this,U(this,qe),n,t,e,i,s);if(U(this,Dt).fastStart==="fragmented"&&U(this,Ke)){for(;U(this,fs).length>0&&U(this,fs)[0].decodeTimestamp<=r.decodeTimestamp;){let a=U(this,fs).shift();ie(this,Qn,Ci).call(this,U(this,Ke),a)}r.decodeTimestamp<=U(this,Ke).lastDecodeTimestamp?ie(this,Qn,Ci).call(this,U(this,qe),r):U(this,ds).push(r)}else ie(this,Qn,Ci).call(this,U(this,qe),r)}finalize(){if(U(this,Vr))throw new Error("Cannot finalize a muxer more than once.");if(U(this,Dt).fastStart==="fragmented"){for(let t of U(this,fs))ie(this,Qn,Ci).call(this,U(this,Ke),t);for(let t of U(this,ds))ie(this,Qn,Ci).call(this,U(this,qe),t);ie(this,Eo,dh).call(this,!1)}else U(this,Ke)&&ie(this,Gr,wo).call(this,U(this,Ke)),U(this,qe)&&ie(this,Gr,wo).call(this,U(this,qe));let n=[U(this,Ke),U(this,qe)].filter(Boolean);if(U(this,Dt).fastStart==="in-memory"){let t;for(let i=0;i<2;i++){let s=no(n,U(this,er)),r=U(this,Gt).measureBox(s);t=U(this,Gt).measureBox(U(this,En));let a=U(this,Gt).pos+r+t;for(let o of U(this,lr)){o.offset=a;for(let{data:l}of o.samples)a+=l.byteLength,t+=l.byteLength}if(a<2**32)break;t>=2**32&&(U(this,En).largeSize=!0)}let e=no(n,U(this,er));U(this,Gt).writeBox(e),U(this,En).size=t,U(this,Gt).writeBox(U(this,En));for(let i of U(this,lr))for(let s of i.samples)U(this,Gt).write(s.data),s.data=null}else if(U(this,Dt).fastStart==="fragmented"){let t=U(this,Gt).pos,e=_y(n);U(this,Gt).writeBox(e);let i=U(this,Gt).pos-t;U(this,Gt).seek(U(this,Gt).pos-4),U(this,Gt).writeU32(i)}else{let t=U(this,Gt).offsets.get(U(this,En)),e=U(this,Gt).pos-t;U(this,En).size=e,U(this,En).largeSize=e>=2**32,U(this,Gt).patchBox(U(this,En));let i=no(n,U(this,er));if(typeof U(this,Dt).fastStart=="object"){U(this,Gt).seek(U(this,bo)),U(this,Gt).writeBox(i);let s=t-U(this,Gt).pos;U(this,Gt).writeBox(L2(s))}else U(this,Gt).writeBox(i)}ie(this,_r,ca).call(this),U(this,Gt).finalize(),$e(this,Vr,!0)}};Dt=new WeakMap;Gt=new WeakMap;bo=new WeakMap;En=new WeakMap;Ke=new WeakMap;qe=new WeakMap;er=new WeakMap;lr=new WeakMap;ch=new WeakMap;fs=new WeakMap;ds=new WeakMap;Vr=new WeakMap;Rc=new WeakSet;Ed=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof Uo))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!Ry.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);const t=n.video.rotation;if(typeof t=="number"&&![0,90,180,270].includes(t))throw new TypeError(`Invalid video rotation: ${t}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(t)&&(t.length!==9||t.some(e=>typeof e!="number")))throw new TypeError(`Invalid video transformation matrix: ${t.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!Py.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!Dy.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(n.minFragmentDuration!==void 0&&(!Number.isFinite(n.minFragmentDuration)||n.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};Pc=new WeakSet;Td=function(){if(U(this,Gt).writeBox(P2({holdsAvc:U(this,Dt).video?.codec==="avc",fragmented:U(this,Dt).fastStart==="fragmented"})),$e(this,bo,U(this,Gt).pos),U(this,Dt).fastStart==="in-memory")$e(this,En,Ec(!1));else if(U(this,Dt).fastStart!=="fragmented"){if(typeof U(this,Dt).fastStart=="object"){let n=ie(this,hh,Ad).call(this);U(this,Gt).seek(U(this,Gt).pos+n)}$e(this,En,Ec(!0)),U(this,Gt).writeBox(U(this,En))}ie(this,_r,ca).call(this)};hh=new WeakSet;Ad=function(){if(typeof U(this,Dt).fastStart!="object")return;let n=0,t=[U(this,Dt).fastStart.expectedVideoChunks,U(this,Dt).fastStart.expectedAudioChunks];for(let e of t)e&&(n+=8*Math.ceil(2/3*e),n+=4*e,n+=12*Math.ceil(2/3*e),n+=4*e,n+=8*e);return n+=4096,n};Lc=new WeakSet;Cd=function(){if(U(this,Dt).video&&$e(this,Ke,{id:1,info:{type:"video",codec:U(this,Dt).video.codec,width:U(this,Dt).video.width,height:U(this,Dt).video.height,rotation:U(this,Dt).video.rotation??0,decoderConfig:null},timescale:U(this,Dt).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),U(this,Dt).audio&&($e(this,qe,{id:U(this,Dt).video?2:1,info:{type:"audio",codec:U(this,Dt).audio.codec,numberOfChannels:U(this,Dt).audio.numberOfChannels,sampleRate:U(this,Dt).audio.sampleRate,decoderConfig:null},timescale:U(this,Dt).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),U(this,Dt).audio.codec==="aac")){let n=ie(this,uh,Rd).call(this,2,U(this,Dt).audio.sampleRate,U(this,Dt).audio.numberOfChannels);U(this,qe).info.decoderConfig={codec:U(this,Dt).audio.codec,description:n,numberOfChannels:U(this,Dt).audio.numberOfChannels,sampleRate:U(this,Dt).audio.sampleRate}}};uh=new WeakSet;Rd=function(n,t,e){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(t),r=e,a="";a+=n.toString(2).padStart(5,"0"),a+=s.toString(2).padStart(4,"0"),s===15&&(a+=t.toString(2).padStart(24,"0")),a+=r.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let l=new Uint8Array(a.length/8);for(let c=0;c<a.length;c+=8)l[c/8]=parseInt(a.slice(c,c+8),2);return l};ro=new WeakSet;Dc=function(n,t,e,i,s,r,a){let o=i/1e6,l=(i-(a??0))/1e6,c=s/1e6,h=ie(this,fh,Pd).call(this,o,l,n);return o=h.presentationTimestamp,l=h.decodeTimestamp,r?.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=r.decoderConfig:Object.assign(n.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:l,duration:c,data:t,size:t.byteLength,type:e,timescaleUnitsToNextSample:hi(c,n.timescale)}};Qn=new WeakSet;Ci=function(n,t){U(this,Dt).fastStart!=="fragmented"&&n.samples.push(t);const e=hi(t.presentationTimestamp-t.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let s=hi(t.decodeTimestamp,n.timescale,!1),r=Math.round(s-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=r,n.lastSample.timescaleUnitsToNextSample=r,U(this,Dt).fastStart!=="fragmented"){let a=yo(n.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=r,a.sampleCount++):a.sampleDelta===r?a.sampleCount++:(a.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));const o=yo(n.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===e?o.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e})}}else n.lastTimescaleUnits=0,U(this,Dt).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:hi(t.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e}));n.lastSample=t;let i=!1;if(!n.currentChunk)i=!0;else{let s=t.presentationTimestamp-n.currentChunk.startTimestamp;if(U(this,Dt).fastStart==="fragmented"){let r=U(this,Ke)??U(this,qe);const a=U(this,Dt).minFragmentDuration??1;n===r&&t.type==="key"&&s>=a&&(i=!0,ie(this,Eo,dh).call(this))}else i=s>=.5}i&&(n.currentChunk&&ie(this,Gr,wo).call(this,n),n.currentChunk={startTimestamp:t.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(t)};fh=new WeakSet;Pd=function(n,t,e){const i=U(this,Dt).firstTimestampBehavior==="strict",s=e.lastDecodeTimestamp===-1;if(i&&s&&t!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${t}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(U(this,Dt).firstTimestampBehavior==="offset"||U(this,Dt).firstTimestampBehavior==="cross-track-offset"){e.firstDecodeTimestamp===void 0&&(e.firstDecodeTimestamp=t);let a;U(this,Dt).firstTimestampBehavior==="offset"?a=e.firstDecodeTimestamp:a=Math.min(U(this,Ke)?.firstDecodeTimestamp??1/0,U(this,qe)?.firstDecodeTimestamp??1/0),t-=a,n-=a}if(t<e.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${e.lastDecodeTimestamp*1e6} to ${t*1e6}).`);return e.lastDecodeTimestamp=t,{presentationTimestamp:n,decodeTimestamp:t}};Gr=new WeakSet;wo=function(n){if(U(this,Dt).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),U(this,lr).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||yo(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),U(this,Dt).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=U(this,Gt).pos;for(let t of n.currentChunk.samples)U(this,Gt).write(t.data),t.data=null;ie(this,_r,ca).call(this)}};Eo=new WeakSet;dh=function(n=!0){if(U(this,Dt).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let t=[U(this,Ke),U(this,qe)].filter(o=>o&&o.currentChunk);if(t.length===0)return;let e=A2(this,ch)._++;if(e===1){let o=no(t,U(this,er),!0);U(this,Gt).writeBox(o)}let i=U(this,Gt).pos,s=Qu(e,t);U(this,Gt).writeBox(s);{let o=Ec(!1),l=0;for(let h of t)for(let f of h.currentChunk.samples)l+=f.size;let c=U(this,Gt).measureBox(o)+l;c>=2**32&&(o.largeSize=!0,c=U(this,Gt).measureBox(o)+l),o.size=c,U(this,Gt).writeBox(o)}for(let o of t){o.currentChunk.offset=U(this,Gt).pos,o.currentChunk.moofOffset=i;for(let l of o.currentChunk.samples)U(this,Gt).write(l.data),l.data=null}let r=U(this,Gt).pos;U(this,Gt).seek(U(this,Gt).offsets.get(s));let a=Qu(e,t);U(this,Gt).writeBox(a),U(this,Gt).seek(r);for(let o of t)o.finalizedChunks.push(o.currentChunk),U(this,lr).push(o.currentChunk),o.currentChunk=null;n&&ie(this,_r,ca).call(this)};_r=new WeakSet;ca=function(){U(this,Gt)instanceof lh&&U(this,Gt).flush()};ao=new WeakSet;Ic=function(){if(U(this,Vr))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};const Ld=1080,Dd=1920,os=60,Uy=()=>"VideoEncoder"in window&&"AudioEncoder"in window;async function Ny({canvas:n,draw:t,audio:e,duration:i,onProgress:s,cancelled:r,w:a=Ld,h:o=Dd}){let l=null;const c=w=>{l||=w};let h=null;for(const w of["avc1.64002a","avc1.640033","avc1.4d402a","avc1.42e02a"]){const S={codec:w,width:a,height:o,bitrate:14e6,framerate:os,latencyMode:"quality"};if((await VideoEncoder.isConfigSupported(S)).supported){h=S;break}}if(!h)throw new Error("Браузер не умеет кодировать H.264");const f=e.sampleRate,d=e.numberOfChannels,u={codec:"mp4a.40.2",sampleRate:f,numberOfChannels:d,bitrate:192e3};if(!(await AudioEncoder.isConfigSupported(u)).supported)throw new Error("Браузер не умеет кодировать звук AAC");const g=new yd,_=new Iy({target:g,fastStart:"in-memory",video:{codec:"avc",width:a,height:o,frameRate:os},audio:{codec:"aac",sampleRate:f,numberOfChannels:d}}),m=new VideoEncoder({output:(w,S)=>_.addVideoChunk(w,S),error:c}),p=new AudioEncoder({output:(w,S)=>_.addAudioChunk(w,S),error:c});try{m.configure(h),p.configure(u);const w=Math.round(i*os),S=Math.round(i*f),y=4096;for(let A=0;A<S;A+=y){const T=Math.min(y,S-A),P=new Float32Array(T*d);for(let M=0;M<d;M++)P.set(e.getChannelData(M).subarray(A,A+T),M*T);const L=new AudioData({format:"f32-planar",sampleRate:f,numberOfFrames:T,numberOfChannels:d,timestamp:A/f*1e6,data:P});p.encode(L),L.close()}for(let A=0;A<w;A++){if(l)throw l;if(r())return null;t(A/os);const T=new VideoFrame(n,{timestamp:Math.round(A*1e6/os),duration:Math.round(1e6/os)});for(m.encode(T,{keyFrame:A%(os*2)===0}),T.close();m.encodeQueueSize>4&&!l;)await new Promise(P=>setTimeout(P,2));A%6===0&&(s(A/w),await new Promise(P=>setTimeout(P)))}if(await m.flush(),await p.flush(),l)throw l;return _.finalize(),new Blob([g.buffer],{type:"video/mp4"})}finally{for(const w of[m,p])w.state!=="closed"&&w.close()}}let Ye="home",Wr="home";const Fy=new URLSearchParams(location.search).get("debug")==="1",qt=n=>document.getElementById(n),Ti=new URLSearchParams(location.search),Oy="M7 4.500v15a1 1 0 0 0 1.500.860l12.400-7.500a1 1 0 0 0 0-1.720L8.500 3.640A1 1 0 0 0 7 4.500z",By="M6 4h4v16H6zM14 4h4v16h-4z",zy="M3 9v6h4l5 5V4L7 9zM15 8.500a5 5 0 0 1 0 7v-7zM15 4v2.200a7 7 0 0 1 0 11.600V20a9 9 0 0 0 0-16z",ky="M3 9v6h4l5 5V4L7 9zM15 9.400 16.400 8l2.100 2.100L20.600 8 22 9.400 19.900 11.500 22 13.600 20.600 15l-2.100-2.100L16.400 15 15 13.600l2.100-2.100z",ha=document.createElement("canvas");qt("stage").prepend(ha);const Mr=window.__errors=[];addEventListener("error",n=>Mr.push(n.message));addEventListener("unhandledrejection",n=>Mr.push(String(n.reason)));let Be=null,oo=null,lo=0,pe,an,Id,ji,Xn=null,Uc=0,ln=0,vn=!1,de,Fn=!1,El=!1,Ya=null,tf=0;const si=(n,t)=>n.find(e=>e.id===t);let xe,ze,Ri=0,ef;const Za=new Map,Hy=["song","skin"].flatMap(n=>[n,`${n}Prev`,`${n}Next`]),Gn=new Set;let Ud=[];function nf(n,t){const e=Gn.size;t?Gn.add(n):Gn.delete(n),document.documentElement.classList.toggle("game-paused",Gn.size>0),!(!an||!Be)&&(!e&&Gn.size&&(Ye==="game"?Be.freeze():Ye==="studio"&&To(),Fn||an.suspend()),e&&!Gn.size&&(an.resume(),Ye==="home"&&(cancelAnimationFrame(sa),sa=requestAnimationFrame(mh)),Ud.splice(0).forEach(i=>i())))}const Vy=()=>Gn.size?new Promise(n=>Ud.push(n)):null,yn={n:0,t:0},An=(n,t)=>{const e=qt("boot");if(e){if(qt("bootBar").style.transform=`scaleX(${t||1})`,!n||n===Ft("loading"))return;e.remove()}qt("busy").hidden=!n,n&&(qt("busyText").textContent=n),qt("bar").firstElementChild.style.width=`${(t||0)*100}%`};function Zn(){if(O1(),Fn||!pe)return;const n=qt("stage").getBoundingClientRect(),t=Math.min(devicePixelRatio||1,1.5);if(Ye==="studio"){const i=Math.min(1920,Math.round(n.height*t));pe.setSize(Math.round(i*9/16),i),vn||pe.render(Nd());return}const e=Math.min(t,Math.sqrt([105e4,8e5,6e5][pe.eco]/(n.width*n.height)));pe.setSize(Math.round(n.width*e),Math.round(n.height*e)),Ye==="game"&&!vn&&Be.state==="pause"&&pe.render(Be.at)}const Nd=()=>ln<=0?.55:ln,ph=()=>ln+an.currentTime-Uc-(an.outputLatency||an.baseLatency||0);function On(){qt("playIcon").setAttribute("d",vn?By:Oy),qt("play").lastElementChild.textContent=vn?"Пауза":"Смотреть",qt("sndIcon").setAttribute("d",zt.music&&!de?.mute?zy:ky),qt("ui").hidden=Ye!=="studio",qt("big").hidden=vn||Fn||Ye!=="studio";for(const n of["back","play","again","snd",...Hy])qt(n).disabled=Fn;qt("rec").lastElementChild.textContent=Fn?"Отмена":"Запись",Nc()}function Nc(){qt("ui").classList.remove("quiet"),clearTimeout(tf),tf=setTimeout(()=>vn&&qt("ui").classList.add("quiet"),2200)}function Cs(){Xn&&(Xn.onended=null,Xn.stop(),Xn.disconnect(),Xn=null),vn=!1}async function js(n=ln){Cs(),n>=Ki-.05&&(n=0),await an.resume(),ln=n,Xn=an.createBufferSource(),Xn.buffer=ji,oo=an.createGain(),Xn.connect(oo),oo.connect(Id),lo=0,Uc=an.currentTime+.03,Xn.start(Uc,n),vn=!0,yn.n=0,yn.t=performance.now(),On(),requestAnimationFrame(Od)}function To(){vn&&(ln=Math.min(Ki,Math.max(0,ph())),Cs(),pe.render(Nd()),On())}function Gy(n){const t=Math.max(ln,ph());if(n)return Cs(),t;const e=Xn,i=oo,s=an.currentTime;return Xn=null,vn=!1,e.onended=null,e.playbackRate.setValueAtTime(1,s),e.playbackRate.linearRampToValueAtTime(.35,s+.5),i.gain.setValueAtTime(1,s),i.gain.linearRampToValueAtTime(0,s+.55),e.stop(s+.6),t}function ia(n){const t=pe;t.dispose(),pe=new th(ha,xe,ze,t.r,n),pe.eco=t.eco,pe.choirN=n?or():99,window.__mc={scene:pe,buf:ji,song:xe,skin:ze,ready:!0}}let sa=0;const mh=n=>{Ye!=="home"||Gn.size||(pe.renderMenu(n/1e3),sa=requestAnimationFrame(mh))},Wi=()=>{Wr="home",B1({song:xe,debug:Fy}),de.menu(xe.id)};function Fc(...n){const t=!n.some(e=>zt[e]);for(const e of n)zt[e]=t;t&&(de.mute=!1),ai(),de.apply(),On()}function cr(){Cs(),Be.quit(),ln=0,Ye="home",document.body.className="play",ia(!0),On(),Zn(),Wi(),cancelAnimationFrame(sa),sa=requestAnimationFrame(mh)}function Wy(){Ye="studio",document.body.className="studio",de.hush(),dd(),ln=0,ia(!1),Ao(),On(),Zn()}async function Tl(n=xe){if(Fn)return;const t=++Ri;let e=!0;Cs();const i=setTimeout(()=>t===Ri&&An(Ft("loading"),.5),250);try{const s=await gh(n);if(await Vy(),t!==Ri)return;ji=s,xe=n,zt.song=n.id,ai(),Ye="game",de.hush(),ia(!0),On(),Zn(),Be.start()}catch(s){if(t===Ri){e=!1,Mr.push(String(s)),cr(),qt("busy").hidden=!1,An(Ft("noSong"),0),setTimeout(()=>An(""),2500);return}}finally{clearTimeout(i),t===Ri&&e&&An("")}}const sf={songs:"open",skins:"open",debug:"open",close:"close",song:"",skin:"",all:"",sound:"",music:""};function Xr(n,t,e){if(!(Gn.size||Xr.wait)){if(Ye==="game"&&Be.state==="end"&&["next","again","home"].includes(n)){de.play("tap"),Xr.wait=!0,nn.interstitial().catch(()=>{}).then(()=>{Xr.wait=!1,rf(n)});return}rf(n,t,e)}}function Fd(n){return n==="rewarded"?nn.rewarded():nn.interstitial(!0)}async function Xy(){const n=Be,t=await Fd("rewarded");t===null?nh(Ft("noAd")):t&&n.state==="end"&&!n.over.doubled&&(n.double(),de.play("buy"))}let Oc=[];function rf(n,t,e){if(Ye==="game"&&Be.state==="pause"||sf[n]!==""&&de.play(sf[n]||"tap"),n==="double")Xy();else if(n==="lang")ad(gi==="ru"?"en":"ru"),zt.lang=gi,ai(),Ye==="home"?Wi():eo();else if(n==="adBack")eo();else if(/^ad\d$/.test(n)){const i=Oc[n[2]];i.keepOpen||Be.resume(),Promise.resolve(i.run()).then(s=>{i.keepOpen&&s===null&&nh(Ft("noAd"))})}else if(n==="play")Tl();else if(n==="songs")Wr=n,z1(xe.id);else if(n==="skins")Wr=n,Xu(ze.id);else if(n==="debug")Wr=n,k1();else if(n==="close")Wi();else if(n==="studio")Wy();else if(n==="song")ar(t)?(de.play("tap"),Tl(si(ti,t))):(de.play("nope"),Zu(e));else if(n==="track"){const i=vo.filter(a=>ar(a.id)),s=i[(i.findIndex(a=>a.id===xe.id)+1)%i.length],r=bc(xe.id)!==bc(s.id);xe=s,zt.song=s.id,ai(),r&&(ia(!0),Zn()),Wi()}else if(n==="skin"){const i=zt.owned.includes(t);if(!L1(t)){de.play("nope"),Zu(e);return}de.play(i?"skin":"buy"),ze.id!==t&&(ze=si(ei,t),zt.skin=t,ai(),ia(!0),Zn()),Xu(t)}else if(n==="all")Fc("sound","music"),de.play("tap"),Wi();else if(n==="sound"||n==="music")Fc(n),eo();else if(n==="pause")Be.pause();else if(n==="resume")Be.resume();else if(n==="again")de.hush(),Be.quit(),Be.start();else if(n==="home")cr();else if(n==="next"){const i=Be.next();Be.quit(),i?Tl(i):(cr(),Xr("songs"))}else if(n==="dFish")zt.fish+=500,ai(),Wi();else if(n==="dOpen"){for(const i in ea)zt.stars[i]=3;zt.owned=Object.keys(_o),ai(),pe.choirN=or(),Wi()}else n==="dReset"&&(R1(),xe=si(ti,zt.song),ze=si(ei,zt.skin),cr())}function Od(){if(!vn)return;const n=ph(),t=Ye==="game";if(t){const i=performance.now(),s=lo?Math.min(.1,(i-lo)/1e3):0;if(lo=i,!Be.frame(Math.max(ln,n),s))return}pe.render(Math.max(ln,n)),yn.n++,window.__t=n;const e=performance.now();if(yn.w?++yn.k&&e-yn.w>1e3&&(e-yn.t>2500&&yn.k/(e-yn.w)*1e3<42&&pe.eco<2&&(pe.eco++,t&&Zn()),yn.w=0):(yn.w=e,yn.k=0),n>=Ki){window.__fps=yn.n/(performance.now()-yn.t)*1e3,window.__eco=pe.eco,Cs(),ln=0,window.__ended=!0,pe.render(Ki),On(),t&&(nn.send("gameplay_stopped"),Be.end());return}requestAnimationFrame(Od)}async function qy(){if(Fn){El=!0;return}if(!Uy()){qt("msg").textContent="Запись работает в Chrome или Edge на компьютере.";return}Cs(),ln=0,Fn=!0,El=!1,On(),qt("msg").textContent="Рисую ролик кадр за кадром. Вкладку не закрывай.",pe.eco=0,pe.setSize(Ld,Dd);const n=performance.now();try{const t=await Ny({canvas:ha,draw:e=>pe.render(e),audio:ji,duration:Ki,cancelled:()=>El,onProgress:e=>{const i=(performance.now()-n)/1e3;An(e>.04?`Запись: осталось ${Math.ceil(i/e-i)} с`:"Запись",e)}});if(t){Ya&&URL.revokeObjectURL(Ya),Ya=URL.createObjectURL(t);const e=document.createElement("a");e.href=Ya,e.download=`meow-${xe.id.replaceAll("_","-")}-${ze.id}.mp4`,e.click(),qt("msg").textContent=`Ролик сохранён в «Загрузки»: ${(t.size/1e6).toFixed(0)} МБ.`,window.__rec={size:t.size,sec:(performance.now()-n)/1e3}}else qt("msg").textContent="Запись отменена."}catch(t){Mr.push(String(t)),qt("msg").textContent=`Не получилось записать: ${t.message}`}Fn=!1,An(""),Zn(),On()}const gh=n=>(Za.has(n.id)||Za.set(n.id,fetch(`./songs/${n.id}.mp3`).then(t=>{if(!t.ok)throw new Error("Песня не загрузилась");return t.arrayBuffer()}).then(t=>an.decodeAudioData(t)).catch(t=>{throw Za.delete(n.id),t})),Za.get(n.id));async function nr(n,t){if(Fn||n===xe&&t===ze)return;const e=++Ri,i=n===xe,s=vn||nr.go;nr.go=s,vn&&To();try{const r=setTimeout(()=>e===Ri&&An(Ft("loading"),.5),250);let a;try{a=await gh(n)}finally{clearTimeout(r)}if(e!==Ri)return;const o=pe;ji=a,xe=n,ze=t,o.dispose(),pe=new th(ha,xe,ze,o.r),pe.eco=o.eco,i||(ln=0),nr.go=!1,An(""),qt("msg").textContent="";const l=new URL(location.href);l.searchParams.set("song",xe.id),l.searchParams.set("skin",ze.id),history.replaceState(null,"",l),window.__mc={scene:pe,buf:ji,song:xe,skin:ze,ready:!0},Ao(),Zn(),On(),s&&await js(ln)}catch(r){if(e!==Ri)return;nr.go=!1,Mr.push(String(r)),An(""),qt("msg").textContent=`${r.message}. Попробуй ещё раз.`,Ao(),On()}}function Ao(){qt("song").value=xe.id,qt("skin").value=ze.id}function af(n,t,e,i){for(const r of t)qt(n).add(new Option(r.name,r.id));qt(n).onchange=()=>i(t.find(r=>r.id===qt(n).value));const s=r=>{const a=t.indexOf(t.find(l=>l.id===qt(n).value)||e()),o=t[(a+r+t.length)%t.length];qt(n).value=o.id,i(o)};qt(`${n}Prev`).onclick=()=>s(-1),qt(`${n}Next`).onclick=()=>s(1)}const of=(n,t)=>t.find(e=>e.id===qt(n).value);async function $y(){await nn.init(),C1(await nn.load(),n=>nn.save(n)),ad(Ti.get("lang")||zt.lang||nn.lang||x1()),zt.song||(zt.song=cd(gi)),qt("bootName").textContent=p1,xe=si(ti,Ti.get("song"))||si(ti,zt.song)||ti[0],ze=si(ei,Ti.get("skin"))||si(ei,zt.skin)||ei[0],Ti.get("studio")==="1"&&Ti.get("deco")&&(ze={...ze,deco:Ti.get("deco")}),An(Ft("loading"),.2),an=new AudioContext({sampleRate:44100}),de=new T2(an,Ti.get("mute")==="1"),Id=de.music,window.__audio=de,de.block=!nn.audio,de.apply(),nn.onAudio=n=>{de.block=!n,de.apply()},[ji]=await Promise.all([gh(xe),de.load(),de.track(xe.id),document.fonts.load("900 20px Rubik","Ы"),document.fonts.load('20px "Lilita One"'),...["fish","star","star-empty","sound","mute","music","play","skins","pause","hand"].map(n=>{const t=new Image;return t.src=`./ui/${n}.svg`,t.decode().catch(()=>{})})]),An(Ft("loading"),.7),await new Promise(n=>setTimeout(n,20)),pe=new th(ha,xe,ze),af("song",ti,()=>xe,n=>nr(n,of("skin",ei))),af("skin",ei,()=>ze,n=>nr(of("song",ti),n)),Ao(),ln=Number(Ti.get("t"))||0,Zn(),An(""),qt("big").onclick=()=>js(),qt("play").onclick=()=>vn?To():js(),qt("again").onclick=()=>js(0),qt("snd").onclick=()=>{de.mute&&(de.mute=!1,zt.music=!1),Fc("music")},qt("rec").onclick=qy,qt("back").onclick=()=>{Fn||(xe=si(ti,zt.song)||ti[0],ze=si(ei,zt.skin)||ei[0],cr())},Be=new Y1({scene:()=>pe,song:()=>xe,run:n=>(nn.send("gameplay_started"),js(n)),stop:n=>(nn.send("gameplay_stopped"),Gy(n)),sfx:(...n)=>de.play(...n),sang:n=>{n===3&&ef.positive("perfect")},menu:n=>de.menu(xe.id,n)}),F1(Xr),addEventListener("resize",Zn),addEventListener("pointermove",Nc),addEventListener("pointerdown",Nc),j1(document.getElementById("gui"),".list"),nn.onPause=nf,nf("hidden",document.hidden),ef=s2({platform:nn.name,triggers:["perfect"],bridge:window.bridge,canAsk:()=>!Gn.size&&Be.state==="end"}),$1(()=>{Oc=Q1({showAd:Fd,notify:()=>nh(Ft("adSoon")),lang:gi}),q1(Oc)});for(const n of["pointerdown","pointerup","keydown"])addEventListener(n,()=>{an.state!=="running"&&!Gn.size&&an.resume()},!0);addEventListener("keydown",n=>{n.code==="Escape"&&Ye==="home"&&Wr!=="home"&&(de.play("close"),Wi()),n.code==="Space"&&n.target.tagName!=="BUTTON"&&!Fn&&Ye==="studio"&&(n.preventDefault(),vn?To():js())}),window.__mc={scene:pe,buf:ji,song:xe,skin:ze,ready:!0},Ti.get("studio")==="1"?(Ye="studio",document.body.className="studio",dd(),On(),Zn()):cr(),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n))),qt("boot")?.remove(),nn.send("game_ready")}$y().catch(n=>{Mr.push(String(n)),An(`Ошибка: ${n.message}`)});
