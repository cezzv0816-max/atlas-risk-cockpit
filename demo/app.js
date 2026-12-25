/*!
 * @license
 * TradingView Lightweight Charts™ v4.2.3
 * Copyright (c) 2025 TradingView, Inc.
 * Licensed under Apache License 2.0 https://www.apache.org/licenses/LICENSE-2.0
 */
!function(){"use strict";const t={upColor:"#26a69a",downColor:"#ef5350",wickVisible:!0,borderVisible:!0,borderColor:"#378658",borderUpColor:"#26a69a",borderDownColor:"#ef5350",wickColor:"#737375",wickUpColor:"#26a69a",wickDownColor:"#ef5350"},i={upColor:"#26a69a",downColor:"#ef5350",openVisible:!0,thinBars:!0},n={color:"#2196f3",lineStyle:0,lineWidth:3,lineType:0,lineVisible:!0,crosshairMarkerVisible:!0,crosshairMarkerRadius:4,crosshairMarkerBorderColor:"",crosshairMarkerBorderWidth:2,crosshairMarkerBackgroundColor:"",lastPriceAnimation:0,pointMarkersVisible:!1},s={topColor:"rgba( 46, 220, 135, 0.4)",bottomColor:"rgba( 40, 221, 100, 0)",invertFilledArea:!1,lineColor:"#33D778",lineStyle:0,lineWidth:3,lineType:0,lineVisible:!0,crosshairMarkerVisible:!0,crosshairMarkerRadius:4,crosshairMarkerBorderColor:"",crosshairMarkerBorderWidth:2,crosshairMarkerBackgroundColor:"",lastPriceAnimation:0,pointMarkersVisible:!1},e={baseValue:{type:"price",price:0},topFillColor1:"rgba(38, 166, 154, 0.28)",topFillColor2:"rgba(38, 166, 154, 0.05)",topLineColor:"rgba(38, 166, 154, 1)",bottomFillColor1:"rgba(239, 83, 80, 0.05)",bottomFillColor2:"rgba(239, 83, 80, 0.28)",bottomLineColor:"rgba(239, 83, 80, 1)",lineWidth:3,lineStyle:0,lineType:0,lineVisible:!0,crosshairMarkerVisible:!0,crosshairMarkerRadius:4,crosshairMarkerBorderColor:"",crosshairMarkerBorderWidth:2,crosshairMarkerBackgroundColor:"",lastPriceAnimation:0,pointMarkersVisible:!1},r={color:"#26a69a",base:0},h={color:"#2196f3"},l={title:"",visible:!0,lastValueVisible:!0,priceLineVisible:!0,priceLineSource:0,priceLineWidth:1,priceLineColor:"",priceLineStyle:2,baseLineVisible:!0,baseLineWidth:1,baseLineColor:"#B2B5BE",baseLineStyle:0,priceFormat:{type:"price",precision:2,minMove:.01}};var a,o;function _(t,i){const n={0:[],1:[t.lineWidth,t.lineWidth],2:[2*t.lineWidth,2*t.lineWidth],3:[6*t.lineWidth,6*t.lineWidth],4:[t.lineWidth,4*t.lineWidth]}[i];t.setLineDash(n)}function u(t,i,n,s){t.beginPath();const e=t.lineWidth%2?.5:0;t.moveTo(n,i+e),t.lineTo(s,i+e),t.stroke()}function c(t,i){if(!t)throw new Error("Assertion failed"+(i?": "+i:""))}function d(t){if(void 0===t)throw new Error("Value is undefined");return t}function f(t){if(null===t)throw new Error("Value is null");return t}function v(t){return f(d(t))}!function(t){t[t.Simple=0]="Simple",t[t.WithSteps=1]="WithSteps",t[t.Curved=2]="Curved"}(a||(a={})),function(t){t[t.Solid=0]="Solid",t[t.Dotted=1]="Dotted",t[t.Dashed=2]="Dashed",t[t.LargeDashed=3]="LargeDashed",t[t.SparseDotted=4]="SparseDotted"}(o||(o={}));const p={khaki:"#f0e68c",azure:"#f0ffff",aliceblue:"#f0f8ff",ghostwhite:"#f8f8ff",gold:"#ffd700",goldenrod:"#daa520",gainsboro:"#dcdcdc",gray:"#808080",green:"#008000",honeydew:"#f0fff0",floralwhite:"#fffaf0",lightblue:"#add8e6",lightcoral:"#f08080",lemonchiffon:"#fffacd",hotpink:"#ff69b4",lightyellow:"#ffffe0",greenyellow:"#adff2f",lightgoldenrodyellow:"#fafad2",limegreen:"#32cd32",linen:"#faf0e6",lightcyan:"#e0ffff",magenta:"#f0f",maroon:"#800000",olive:"#808000",orange:"#ffa500",oldlace:"#fdf5e6",mediumblue:"#0000cd",transparent:"#0000",lime:"#0f0",lightpink:"#ffb6c1",mistyrose:"#ffe4e1",moccasin:"#ffe4b5",midnightblue:"#191970",orchid:"#da70d6",mediumorchid:"#ba55d3",mediumturquoise:"#48d1cc",orangered:"#ff4500",royalblue:"#4169e1",powderblue:"#b0e0e6",red:"#f00",coral:"#ff7f50",turquoise:"#40e0d0",white:"#fff",whitesmoke:"#f5f5f5",wheat:"#f5deb3",teal:"#008080",steelblue:"#4682b4",bisque:"#ffe4c4",aquamarine:"#7fffd4",aqua:"#0ff",sienna:"#a0522d",silver:"#c0c0c0",springgreen:"#00ff7f",antiquewhite:"#faebd7",burlywood:"#deb887",brown:"#a52a2a",beige:"#f5f5dc",chocolate:"#d2691e",chartreuse:"#7fff00",cornflowerblue:"#6495ed",cornsilk:"#fff8dc",crimson:"#dc143c",cadetblue:"#5f9ea0",tomato:"#ff6347",fuchsia:"#f0f",blue:"#00f",salmon:"#fa8072",blanchedalmond:"#ffebcd",slateblue:"#6a5acd",slategray:"#708090",thistle:"#d8bfd8",tan:"#d2b48c",cyan:"#0ff",darkblue:"#00008b",darkcyan:"#008b8b",darkgoldenrod:"#b8860b",darkgray:"#a9a9a9",blueviolet:"#8a2be2",black:"#000",darkmagenta:"#8b008b",darkslateblue:"#483d8b",darkkhaki:"#bdb76b",darkorchid:"#9932cc",darkorange:"#ff8c00",darkgreen:"#006400",darkred:"#8b0000",dodgerblue:"#1e90ff",darkslategray:"#2f4f4f",dimgray:"#696969",deepskyblue:"#00bfff",firebrick:"#b22222",forestgreen:"#228b22",indigo:"#4b0082",ivory:"#fffff0",lavenderblush:"#fff0f5",feldspar:"#d19275",indianred:"#cd5c5c",lightgreen:"#90ee90",lightgrey:"#d3d3d3",lightskyblue:"#87cefa",lightslategray:"#789",lightslateblue:"#8470ff",snow:"#fffafa",lightseagreen:"#20b2aa",lightsalmon:"#ffa07a",darksalmon:"#e9967a",darkviolet:"#9400d3",mediumpurple:"#9370d8",mediumaquamarine:"#66cdaa",skyblue:"#87ceeb",lavender:"#e6e6fa",lightsteelblue:"#b0c4de",mediumvioletred:"#c71585",mintcream:"#f5fffa",navajowhite:"#ffdead",navy:"#000080",olivedrab:"#6b8e23",palevioletred:"#d87093",violetred:"#d02090",yellow:"#ff0",yellowgreen:"#9acd32",lawngreen:"#7cfc00",pink:"#ffc0cb",paleturquoise:"#afeeee",palegoldenrod:"#eee8aa",darkolivegreen:"#556b2f",darkseagreen:"#8fbc8f",darkturquoise:"#00ced1",peachpuff:"#ffdab9",deeppink:"#ff1493",violet:"#ee82ee",palegreen:"#98fb98",mediumseagreen:"#3cb371",peru:"#cd853f",saddlebrown:"#8b4513",sandybrown:"#f4a460",rosybrown:"#bc8f8f",purple:"#800080",seagreen:"#2e8b57",seashell:"#fff5ee",papayawhip:"#ffefd5",mediumslateblue:"#7b68ee",plum:"#dda0dd",mediumspringgreen:"#00fa9a"};function m(t){return t<0?0:t>255?255:Math.round(t)||0}function b(t){return t<=0||t>1?Math.min(Math.max(t,0),1):Math.round(1e4*t)/1e4}const w=/^#([0-9a-f])([0-9a-f])([0-9a-f])([0-9a-f])?$/i,g=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})?$/i,M=/^rgb\(\s*(-?\d{1,10})\s*,\s*(-?\d{1,10})\s*,\s*(-?\d{1,10})\s*\)$/,x=/^rgba\(\s*(-?\d{1,10})\s*,\s*(-?\d{1,10})\s*,\s*(-?\d{1,10})\s*,\s*(-?\d*\.?\d+)\s*\)$/;function S(t){(t=t.toLowerCase())in p&&(t=p[t]);{const i=x.exec(t)||M.exec(t);if(i)return[m(parseInt(i[1],10)),m(parseInt(i[2],10)),m(parseInt(i[3],10)),b(i.length<5?1:parseFloat(i[4]))]}{const i=g.exec(t);if(i)return[m(parseInt(i[1],16)),m(parseInt(i[2],16)),m(parseInt(i[3],16)),1]}{const i=w.exec(t);if(i)return[m(17*parseInt(i[1],16)),m(17*parseInt(i[2],16)),m(17*parseInt(i[3],16)),1]}throw new Error(`Cannot parse color: ${t}`)}function k(t){return.199*t[0]+.687*t[1]+.114*t[2]}function y(t){const i=S(t);return{t:`rgb(${i[0]}, ${i[1]}, ${i[2]})`,i:k(i)>160?"black":"white"}}class C{constructor(){this.h=[]}l(t,i,n){const s={o:t,_:i,u:!0===n};this.h.push(s)}v(t){const i=this.h.findIndex((i=>t===i.o));i>-1&&this.h.splice(i,1)}p(t){this.h=this.h.filter((i=>i._!==t))}m(t,i,n){const s=[...this.h];this.h=this.h.filter((t=>!t.u)),s.forEach((s=>s.o(t,i,n)))}M(){return this.h.length>0}S(){this.h=[]}}function T(t,...i){for(const n of i)for(const i in n)void 0!==n[i]&&Object.prototype.hasOwnProperty.call(n,i)&&!["__proto__","constructor","prototype"].includes(i)&&("object"!=typeof n[i]||void 0===t[i]||Array.isArray(n[i])?t[i]=n[i]:T(t[i],n[i]));return t}function P(t){return"number"==typeof t&&isFinite(t)}function R(t){return"number"==typeof t&&t%1==0}function D(t){return"string"==typeof t}function O(t){return"boolean"==typeof t}function B(t){const i=t;if(!i||"object"!=typeof i)return i;let n,s,e;for(s in n=Array.isArray(i)?[]:{},i)i.hasOwnProperty(s)&&(e=i[s],n[s]=e&&"object"==typeof e?B(e):e);return n}function V(t){return null!==t}function A(t){return null===t?void 0:t}const z="-apple-system, BlinkMacSystemFont, 'Trebuchet MS', Roboto, Ubuntu, sans-serif";function E(t,i,n){return void 0===i&&(i=z),`${n=void 0!==n?`${n} `:""}${t}px ${i}`}class I{constructor(t){this.k={C:1,T:5,P:NaN,R:"",D:"",O:"",B:"",V:0,A:0,I:0,L:0,N:0},this.F=t}W(){const t=this.k,i=this.j(),n=this.H();return t.P===i&&t.D===n||(t.P=i,t.D=n,t.R=E(i,n),t.L=2.5/12*i,t.V=t.L,t.A=i/12*t.T,t.I=i/12*t.T,t.N=0),t.O=this.$(),t.B=this.U(),this.k}$(){return this.F.W().layout.textColor}U(){return this.F.q()}j(){return this.F.W().layout.fontSize}H(){return this.F.W().layout.fontFamily}}class L{constructor(){this.Y=[]}Z(t){this.Y=t}X(t,i,n){this.Y.forEach((s=>{s.X(t,i,n)}))}}class N{X(t,i,n){t.useBitmapCoordinateSpace((t=>this.K(t,i,n)))}}class F extends N{constructor(){super(...arguments),this.G=null}J(t){this.G=t}K({context:t,horizontalPixelRatio:i,verticalPixelRatio:n}){if(null===this.G||null===this.G.tt)return;const s=this.G.tt,e=this.G,r=Math.max(1,Math.floor(i))%2/2,h=h=>{t.beginPath();for(let l=s.to-1;l>=s.from;--l){const s=e.it[l],a=Math.round(s.nt*i)+r,o=s.st*n,_=h*n+r;t.moveTo(a,o),t.arc(a,o,_,0,2*Math.PI)}t.fill()};e.et>0&&(t.fillStyle=e.rt,h(e.ht+e.et)),t.fillStyle=e.lt,h(e.ht)}}function W(){return{it:[{nt:0,st:0,ot:0,_t:0}],lt:"",rt:"",ht:0,et:0,tt:null}}const j={from:0,to:1};class H{constructor(t,i){this.ut=new L,this.ct=[],this.dt=[],this.ft=!0,this.F=t,this.vt=i,this.ut.Z(this.ct)}bt(t){const i=this.F.wt();i.length!==this.ct.length&&(this.dt=i.map(W),this.ct=this.dt.map((t=>{const i=new F;return i.J(t),i})),this.ut.Z(this.ct)),this.ft=!0}gt(){return this.ft&&(this.Mt(),this.ft=!1),this.ut}Mt(){const t=2===this.vt.W().mode,i=this.F.wt(),n=this.vt.xt(),s=this.F.St();i.forEach(((i,e)=>{var r;const h=this.dt[e],l=i.kt(n);if(t||null===l||!i.yt())return void(h.tt=null);const a=f(i.Ct());h.lt=l.Tt,h.ht=l.ht,h.et=l.Pt,h.it[0]._t=l._t,h.it[0].st=i.Dt().Rt(l._t,a.Ot),h.rt=null!==(r=l.Bt)&&void 0!==r?r:this.F.Vt(h.it[0].st/i.Dt().At()),h.it[0].ot=n,h.it[0].nt=s.zt(n),h.tt=j}))}}class $ extends N{constructor(t){super(),this.Et=t}K({context:t,bitmapSize:i,horizontalPixelRatio:n,verticalPixelRatio:s}){if(null===this.Et)return;const e=this.Et.It.yt,r=this.Et.Lt.yt;if(!e&&!r)return;const h=Math.round(this.Et.nt*n),l=Math.round(this.Et.st*s);t.lineCap="butt",e&&h>=0&&(t.lineWidth=Math.floor(this.Et.It.et*n),t.strokeStyle=this.Et.It.O,t.fillStyle=this.Et.It.O,_(t,this.Et.It.Nt),function(t,i,n,s){t.beginPath();const e=t.lineWidth%2?.5:0;t.moveTo(i+e,n),t.lineTo(i+e,s),t.stroke()}(t,h,0,i.height)),r&&l>=0&&(t.lineWidth=Math.floor(this.Et.Lt.et*s),t.strokeStyle=this.Et.Lt.O,t.fillStyle=this.Et.Lt.O,_(t,this.Et.Lt.Nt),u(t,l,0,i.width))}}class U{constructor(t){this.ft=!0,this.Ft={It:{et:1,Nt:0,O:"",yt:!1},Lt:{et:1,Nt:0,O:"",yt:!1},nt:0,st:0},this.Wt=new $(this.Ft),this.jt=t}bt(){this.ft=!0}gt(){return this.ft&&(this.Mt(),this.ft=!1),this.Wt}Mt(){const t=this.jt.yt(),i=f(this.jt.Ht()),n=i.$t().W().crosshair,s=this.Ft;if(2===n.mode)return s.Lt.yt=!1,void(s.It.yt=!1);s.Lt.yt=t&&this.jt.Ut(i),s.It.yt=t&&this.jt.qt(),s.Lt.et=n.horzLine.width,s.Lt.Nt=n.horzLine.style,s.Lt.O=n.horzLine.color,s.It.et=n.vertLine.width,s.It.Nt=n.vertLine.style,s.It.O=n.vertLine.color,s.nt=this.jt.Yt(),s.st=this.jt.Zt()}}function q(t,i,n,s,e,r){t.fillRect(i+r,n,s-2*r,r),t.fillRect(i+r,n+e-r,s-2*r,r),t.fillRect(i,n,r,e),t.fillRect(i+s-r,n,r,e)}function Y(t,i,n,s,e,r){t.save(),t.globalCompositeOperation="copy",t.fillStyle=r,t.fillRect(i,n,s,e),t.restore()}function Z(t,i,n,s,e,r){t.beginPath(),t.roundRect?t.roundRect(i,n,s,e,r):(t.lineTo(i+s-r[1],n),0!==r[1]&&t.arcTo(i+s,n,i+s,n+r[1],r[1]),t.lineTo(i+s,n+e-r[2]),0!==r[2]&&t.arcTo(i+s,n+e,i+s-r[2],n+e,r[2]),t.lineTo(i+r[3],n+e),0!==r[3]&&t.arcTo(i,n+e,i,n+e-r[3],r[3]),t.lineTo(i,n+r[0]),0!==r[0]&&t.arcTo(i,n,i+r[0],n,r[0]))}function X(t,i,n,s,e,r,h=0,l=[0,0,0,0],a=""){if(t.save(),!h||!a||a===r)return Z(t,i,n,s,e,l),t.fillStyle=r,t.fill(),void t.restore();const o=h/2;var _;Z(t,i+o,n+o,s-h,e-h,(_=-o,l.map((t=>0===t?t:t+_)))),"transparent"!==r&&(t.fillStyle=r,t.fill()),"transparent"!==a&&(t.lineWidth=h,t.strokeStyle=a,t.closePath(),t.stroke()),t.restore()}function K(t,i,n,s,e,r,h){t.save(),t.globalCompositeOperation="copy";const l=t.createLinearGradient(0,0,0,e);l.addColorStop(0,r),l.addColorStop(1,h),t.fillStyle=l,t.fillRect(i,n,s,e),t.restore()}class G{constructor(t,i){this.J(t,i)}J(t,i){this.Et=t,this.Xt=i}At(t,i){return this.Et.yt?t.P+t.L+t.V:0}X(t,i,n,s){if(!this.Et.yt||0===this.Et.Kt.length)return;const e=this.Et.O,r=this.Xt.t,h=t.useBitmapCoordinateSpace((t=>{const h=t.context;h.font=i.R;const l=this.Gt(t,i,n,s),a=l.Jt;return l.Qt?X(h,a.ti,a.ii,a.ni,a.si,r,a.ei,[a.ht,0,0,a.ht],r):X(h,a.ri,a.ii,a.ni,a.si,r,a.ei,[0,a.ht,a.ht,0],r),this.Et.hi&&(h.fillStyle=e,h.fillRect(a.ri,a.li,a.ai-a.ri,a.oi)),this.Et._i&&(h.fillStyle=i.B,h.fillRect(l.Qt?a.ui-a.ei:0,a.ii,a.ei,a.ci-a.ii)),l}));t.useMediaCoordinateSpace((({context:t})=>{const n=h.di;t.font=i.R,t.textAlign=h.Qt?"right":"left",t.textBaseline="middle",t.fillStyle=e,t.fillText(this.Et.Kt,n.fi,(n.ii+n.ci)/2+n.pi)}))}Gt(t,i,n,s){var e;const{context:r,bitmapSize:h,mediaSize:l,horizontalPixelRatio:a,verticalPixelRatio:o}=t,_=this.Et.hi||!this.Et.mi?i.T:0,u=this.Et.bi?i.C:0,c=i.L+this.Xt.wi,d=i.V+this.Xt.gi,f=i.A,v=i.I,p=this.Et.Kt,m=i.P,b=n.Mi(r,p),w=Math.ceil(n.xi(r,p)),g=m+c+d,M=i.C+f+v+w+_,x=Math.max(1,Math.floor(o));let S=Math.round(g*o);S%2!=x%2&&(S+=1);const k=u>0?Math.max(1,Math.floor(u*a)):0,y=Math.round(M*a),C=Math.round(_*a),T=null!==(e=this.Xt.Si)&&void 0!==e?e:this.Xt.ki,P=Math.round(T*o)-Math.floor(.5*o),R=Math.floor(P+x/2-S/2),D=R+S,O="right"===s,B=O?l.width-u:u,V=O?h.width-k:k;let A,z,E;return O?(A=V-y,z=V-C,E=B-_-f-u):(A=V+y,z=V+C,E=B+_+f),{Qt:O,Jt:{ii:R,li:P,ci:D,ni:y,si:S,ht:2*a,ei:k,ti:A,ri:V,ai:z,oi:x,ui:h.width},di:{ii:R/o,ci:D/o,fi:E,pi:b}}}}class J{constructor(t){this.yi={ki:0,t:"#000",gi:0,wi:0},this.Ci={Kt:"",yt:!1,hi:!0,mi:!1,Bt:"",O:"#FFF",_i:!1,bi:!1},this.Ti={Kt:"",yt:!1,hi:!1,mi:!0,Bt:"",O:"#FFF",_i:!0,bi:!0},this.ft=!0,this.Pi=new(t||G)(this.Ci,this.yi),this.Ri=new(t||G)(this.Ti,this.yi)}Kt(){return this.Di(),this.Ci.Kt}ki(){return this.Di(),this.yi.ki}bt(){this.ft=!0}At(t,i=!1){return Math.max(this.Pi.At(t,i),this.Ri.At(t,i))}Oi(){return this.yi.Si||0}Bi(t){this.yi.Si=t}Vi(){return this.Di(),this.Ci.yt||this.Ti.yt}Ai(){return this.Di(),this.Ci.yt}gt(t){return this.Di(),this.Ci.hi=this.Ci.hi&&t.W().ticksVisible,this.Ti.hi=this.Ti.hi&&t.W().ticksVisible,this.Pi.J(this.Ci,this.yi),this.Ri.J(this.Ti,this.yi),this.Pi}zi(){return this.Di(),this.Pi.J(this.Ci,this.yi),this.Ri.J(this.Ti,this.yi),this.Ri}Di(){this.ft&&(this.Ci.hi=!0,this.Ti.hi=!1,this.Ei(this.Ci,this.Ti,this.yi))}}class Q extends J{constructor(t,i,n){super(),this.jt=t,this.Ii=i,this.Li=n}Ei(t,i,n){if(t.yt=!1,2===this.jt.W().mode)return;const s=this.jt.W().horzLine;if(!s.labelVisible)return;const e=this.Ii.Ct();if(!this.jt.yt()||this.Ii.Ni()||null===e)return;const r=y(s.labelBackgroundColor);n.t=r.t,t.O=r.i;const h=2/12*this.Ii.P();n.wi=h,n.gi=h;const l=this.Li(this.Ii);n.ki=l.ki,t.Kt=this.Ii.Fi(l._t,e),t.yt=!0}}const tt=/[1-9]/g;class it{constructor(){this.Et=null}J(t){this.Et=t}X(t,i){if(null===this.Et||!1===this.Et.yt||0===this.Et.Kt.length)return;const n=t.useMediaCoordinateSpace((({context:t})=>(t.font=i.R,Math.round(i.Wi.xi(t,f(this.Et).Kt,tt)))));if(n<=0)return;const s=i.ji,e=n+2*s,r=e/2,h=this.Et.Hi;let l=this.Et.ki,a=Math.floor(l-r)+.5;a<0?(l+=Math.abs(0-a),a=Math.floor(l-r)+.5):a+e>h&&(l-=Math.abs(h-(a+e)),a=Math.floor(l-r)+.5);const o=a+e,_=Math.ceil(0+i.C+i.T+i.L+i.P+i.V);t.useBitmapCoordinateSpace((({context:t,horizontalPixelRatio:n,verticalPixelRatio:s})=>{const e=f(this.Et);t.fillStyle=e.t;const r=Math.round(a*n),h=Math.round(0*s),l=Math.round(o*n),u=Math.round(_*s),c=Math.round(2*n);if(t.beginPath(),t.moveTo(r,h),t.lineTo(r,u-c),t.arcTo(r,u,r+c,u,c),t.lineTo(l-c,u),t.arcTo(l,u,l,u-c,c),t.lineTo(l,h),t.fill(),e.hi){const r=Math.round(e.ki*n),l=h,a=Math.round((l+i.T)*s);t.fillStyle=e.O;const o=Math.max(1,Math.floor(n)),_=Math.floor(.5*n);t.fillRect(r-_,l,o,a-l)}})),t.useMediaCoordinateSpace((({context:t})=>{const n=f(this.Et),e=0+i.C+i.T+i.L+i.P/2;t.font=i.R,t.textAlign="left",t.textBaseline="middle",t.fillStyle=n.O;const r=i.Wi.Mi(t,"Apr0");t.translate(a+s,e+r),t.fillText(n.Kt,0,0)}))}}class nt{constructor(t,i,n){this.ft=!0,this.Wt=new it,this.Ft={yt:!1,t:"#4c525e",O:"white",Kt:"",Hi:0,ki:NaN,hi:!0},this.vt=t,this.$i=i,this.Li=n}bt(){this.ft=!0}gt(){return this.ft&&(this.Mt(),this.ft=!1),this.Wt.J(this.Ft),this.Wt}Mt(){const t=this.Ft;if(t.yt=!1,2===this.vt.W().mode)return;const i=this.vt.W().vertLine;if(!i.labelVisible)return;const n=this.$i.St();if(n.Ni())return;t.Hi=n.Hi();const s=this.Li();if(null===s)return;t.ki=s.ki;const e=n.Ui(this.vt.xt());t.Kt=n.qi(f(e)),t.yt=!0;const r=y(i.labelBackgroundColor);t.t=r.t,t.O=r.i,t.hi=n.W().ticksVisible}}class st{constructor(){this.Yi=null,this.Zi=0}Xi(){return this.Zi}Ki(t){this.Zi=t}Dt(){return this.Yi}Gi(t){this.Yi=t}Ji(t){return[]}Qi(){return[]}yt(){return!0}}var et;!function(t){t[t.Normal=0]="Normal",t[t.Magnet=1]="Magnet",t[t.Hidden=2]="Hidden"}(et||(et={}));class rt extends st{constructor(t,i){super(),this.tn=null,this.nn=NaN,this.sn=0,this.en=!0,this.rn=new Map,this.hn=!1,this.ln=NaN,this.an=NaN,this._n=NaN,this.un=NaN,this.$i=t,this.cn=i,this.dn=new H(t,this);this.fn=((t,i)=>n=>{const s=i(),e=t();if(n===f(this.tn).vn())return{_t:e,ki:s};{const t=f(n.Ct());return{_t:n.pn(s,t),ki:s}}})((()=>this.nn),(()=>this.an));const n=((t,i)=>()=>{const n=this.$i.St().mn(t()),s=i();return n&&Number.isFinite(s)?{ot:n,ki:s}:null})((()=>this.sn),(()=>this.Yt()));this.bn=new nt(this,t,n),this.wn=new U(this)}W(){return this.cn}gn(t,i){this._n=t,this.un=i}Mn(){this._n=NaN,this.un=NaN}xn(){return this._n}Sn(){return this.un}kn(t,i,n){this.hn||(this.hn=!0),this.en=!0,this.yn(t,i,n)}xt(){return this.sn}Yt(){return this.ln}Zt(){return this.an}yt(){return this.en}Cn(){this.en=!1,this.Tn(),this.nn=NaN,this.ln=NaN,this.an=NaN,this.tn=null,this.Mn()}Pn(t){return null!==this.tn?[this.wn,this.dn]:[]}Ut(t){return t===this.tn&&this.cn.horzLine.visible}qt(){return this.cn.vertLine.visible}Rn(t,i){this.en&&this.tn===t||this.rn.clear();const n=[];return this.tn===t&&n.push(this.Dn(this.rn,i,this.fn)),n}Qi(){return this.en?[this.bn]:[]}Ht(){return this.tn}On(){this.wn.bt(),this.rn.forEach((t=>t.bt())),this.bn.bt(),this.dn.bt()}Bn(t){return t&&!t.vn().Ni()?t.vn():null}yn(t,i,n){this.Vn(t,i,n)&&this.On()}Vn(t,i,n){const s=this.ln,e=this.an,r=this.nn,h=this.sn,l=this.tn,a=this.Bn(n);this.sn=t,this.ln=isNaN(t)?NaN:this.$i.St().zt(t),this.tn=n;const o=null!==a?a.Ct():null;return null!==a&&null!==o?(this.nn=i,this.an=a.Rt(i,o)):(this.nn=NaN,this.an=NaN),s!==this.ln||e!==this.an||h!==this.sn||r!==this.nn||l!==this.tn}Tn(){const t=this.$i.wt().map((t=>t.zn().An())).filter(V),i=0===t.length?null:Math.max(...t);this.sn=null!==i?i:NaN}Dn(t,i,n){let s=t.get(i);return void 0===s&&(s=new Q(this,i,n),t.set(i,s)),s}}function ht(t){return"left"===t||"right"===t}class lt{constructor(t){this.En=new Map,this.In=[],this.Ln=t}Nn(t,i){const n=function(t,i){return void 0===t?i:{Fn:Math.max(t.Fn,i.Fn),Wn:t.Wn||i.Wn}}(this.En.get(t),i);this.En.set(t,n)}jn(){return this.Ln}Hn(t){const i=this.En.get(t);return void 0===i?{Fn:this.Ln}:{Fn:Math.max(this.Ln,i.Fn),Wn:i.Wn}}$n(){this.Un(),this.In=[{qn:0}]}Yn(t){this.Un(),this.In=[{qn:1,Ot:t}]}Zn(t){this.Xn(),this.In.push({qn:5,Ot:t})}Un(){this.Xn(),this.In.push({qn:6})}Kn(){this.Un(),this.In=[{qn:4}]}Gn(t){this.Un(),this.In.push({qn:2,Ot:t})}Jn(t){this.Un(),this.In.push({qn:3,Ot:t})}Qn(){return this.In}ts(t){for(const i of t.In)this.ns(i);this.Ln=Math.max(this.Ln,t.Ln),t.En.forEach(((t,i)=>{this.Nn(i,t)}))}static ss(){return new lt(2)}static es(){return new lt(3)}ns(t){switch(t.qn){case 0:this.$n();break;case 1:this.Yn(t.Ot);break;case 2:this.Gn(t.Ot);break;case 3:this.Jn(t.Ot);break;case 4:this.Kn();break;case 5:this.Zn(t.Ot);break;case 6:this.Xn()}}Xn(){const t=this.In.findIndex((t=>5===t.qn));-1!==t&&this.In.splice(t,1)}}const at=".";function ot(t,i){if(!P(t))return"n/a";if(!R(i))throw new TypeError("invalid length");if(i<0||i>16)throw new TypeError("invalid length");if(0===i)return t.toString();return("0000000000000000"+t.toString()).slice(-i)}class _t{constructor(t,i){if(i||(i=1),P(t)&&R(t)||(t=100),t<0)throw new TypeError("invalid base");this.Ii=t,this.rs=i,this.hs()}format(t){const i=t<0?"−":"";return t=Math.abs(t),i+this.ls(t)}hs(){if(this._s=0,this.Ii>0&&this.rs>0){let t=this.Ii;for(;t>1;)t/=10,this._s++}}ls(t){const i=this.Ii/this.rs;let n=Math.floor(t),s="";const e=void 0!==this._s?this._s:NaN;if(i>1){let r=+(Math.round(t*i)-n*i).toFixed(this._s);r>=i&&(r-=i,n+=1),s=at+ot(+r.toFixed(this._s)*this.rs,e)}else n=Math.round(n*i)/i,e>0&&(s=at+ot(0,e));return n.toFixed(0)+s}}class ut extends _t{constructor(t=100){super(t)}format(t){return`${super.format(t)}%`}}class ct{constructor(t){this.us=t}format(t){let i="";return t<0&&(i="-",t=-t),t<995?i+this.cs(t):t<999995?i+this.cs(t/1e3)+"K":t<999999995?(t=1e3*Math.round(t/1e3),i+this.cs(t/1e6)+"M"):(t=1e6*Math.round(t/1e6),i+this.cs(t/1e9)+"B")}cs(t){let i;const n=Math.pow(10,this.us);return i=(t=Math.round(t*n)/n)>=1e-15&&t<1?t.toFixed(this.us).replace(/\.?0+$/,""):String(t),i.replace(/(\.[1-9]*)0+$/,((t,i)=>i))}}function dt(t,i,n,s,e,r,h){if(0===i.length||s.from>=i.length||s.to<=0)return;const{context:l,horizontalPixelRatio:a,verticalPixelRatio:o}=t,_=i[s.from];let u=r(t,_),c=_;if(s.to-s.from<2){const i=e/2;l.beginPath();const n={nt:_.nt-i,st:_.st},s={nt:_.nt+i,st:_.st};l.moveTo(n.nt*a,n.st*o),l.lineTo(s.nt*a,s.st*o),h(t,u,n,s)}else{const e=(i,n)=>{h(t,u,c,n),l.beginPath(),u=i,c=n};let d=c;l.beginPath(),l.moveTo(_.nt*a,_.st*o);for(let h=s.from+1;h<s.to;++h){d=i[h];const s=r(t,d);switch(n){case 0:l.lineTo(d.nt*a,d.st*o);break;case 1:l.lineTo(d.nt*a,i[h-1].st*o),s!==u&&(e(s,d),l.lineTo(d.nt*a,i[h-1].st*o)),l.lineTo(d.nt*a,d.st*o);break;case 2:{const[t,n]=mt(i,h-1,h);l.bezierCurveTo(t.nt*a,t.st*o,n.nt*a,n.st*o,d.nt*a,d.st*o);break}}1!==n&&s!==u&&(e(s,d),l.moveTo(d.nt*a,d.st*o))}(c!==d||c===d&&1===n)&&h(t,u,c,d)}}const ft=6;function vt(t,i){return{nt:t.nt-i.nt,st:t.st-i.st}}function pt(t,i){return{nt:t.nt/i,st:t.st/i}}function mt(t,i,n){const s=Math.max(0,i-1),e=Math.min(t.length-1,n+1);var r,h;return[(r=t[i],h=pt(vt(t[n],t[s]),ft),{nt:r.nt+h.nt,st:r.st+h.st}),vt(t[n],pt(vt(t[e],t[i]),ft))]}function bt(t,i,n,s,e){const{context:r,horizontalPixelRatio:h,verticalPixelRatio:l}=i;r.lineTo(e.nt*h,t*l),r.lineTo(s.nt*h,t*l),r.closePath(),r.fillStyle=n,r.fill()}class wt extends N{constructor(){super(...arguments),this.G=null}J(t){this.G=t}K(t){var i;if(null===this.G)return;const{it:n,tt:s,ds:e,et:r,Nt:h,fs:l}=this.G,a=null!==(i=this.G.vs)&&void 0!==i?i:this.G.ps?0:t.mediaSize.height;if(null===s)return;const o=t.context;o.lineCap="butt",o.lineJoin="round",o.lineWidth=r,_(o,h),o.lineWidth=1,dt(t,n,l,s,e,this.bs.bind(this),bt.bind(null,a))}}function gt(t,i,n){return Math.min(Math.max(t,i),n)}function Mt(t,i,n){return i-t<=n}function xt(t){const i=Math.ceil(t);return i%2==0?i-1:i}class St{ws(t,i){const n=this.gs,{Ms:s,xs:e,Ss:r,ks:h,ys:l,vs:a}=i;if(void 0===this.Cs||void 0===n||n.Ms!==s||n.xs!==e||n.Ss!==r||n.ks!==h||n.vs!==a||n.ys!==l){const n=t.context.createLinearGradient(0,0,0,l);if(n.addColorStop(0,s),null!=a){const i=gt(a*t.verticalPixelRatio/l,0,1);n.addColorStop(i,e),n.addColorStop(i,r)}n.addColorStop(1,h),this.Cs=n,this.gs=i}return this.Cs}}class kt extends wt{constructor(){super(...arguments),this.Ts=new St}bs(t,i){return this.Ts.ws(t,{Ms:i.Ps,xs:"",Ss:"",ks:i.Rs,ys:t.bitmapSize.height})}}function yt(t,i){const n=t.context;n.strokeStyle=i,n.stroke()}class Ct extends N{constructor(){super(...arguments),this.G=null}J(t){this.G=t}K(t){if(null===this.G)return;const{it:i,tt:n,ds:s,fs:e,et:r,Nt:h,Ds:l}=this.G;if(null===n)return;const a=t.context;a.lineCap="butt",a.lineWidth=r*t.verticalPixelRatio,_(a,h),a.lineJoin="round";const o=this.Os.bind(this);void 0!==e&&dt(t,i,e,n,s,o,yt),l&&function(t,i,n,s,e){const{horizontalPixelRatio:r,verticalPixelRatio:h,context:l}=t;let a=null;const o=Math.max(1,Math.floor(r))%2/2,_=n*h+o;for(let n=s.to-1;n>=s.from;--n){const s=i[n];if(s){const i=e(t,s);i!==a&&(l.beginPath(),null!==a&&l.fill(),l.fillStyle=i,a=i);const n=Math.round(s.nt*r)+o,u=s.st*h;l.moveTo(n,u),l.arc(n,u,_,0,2*Math.PI)}}l.fill()}(t,i,l,n,o)}}class Tt extends Ct{Os(t,i){return i.lt}}function Pt(t,i,n,s,e=0,r=i.length){let h=r-e;for(;0<h;){const r=h>>1,l=e+r;s(i[l],n)===t?(e=l+1,h-=r+1):h=r}return e}const Rt=Pt.bind(null,!0),Dt=Pt.bind(null,!1);function Ot(t,i){return t.ot<i}function Bt(t,i){return i<t.ot}function Vt(t,i,n){const s=i.Bs(),e=i.ui(),r=Rt(t,s,Ot),h=Dt(t,e,Bt);if(!n)return{from:r,to:h};let l=r,a=h;return r>0&&r<t.length&&t[r].ot>=s&&(l=r-1),h>0&&h<t.length&&t[h-1].ot<=e&&(a=h+1),{from:l,to:a}}class At{constructor(t,i,n){this.Vs=!0,this.As=!0,this.zs=!0,this.Es=[],this.Is=null,this.Ls=t,this.Ns=i,this.Fs=n}bt(t){this.Vs=!0,"data"===t&&(this.As=!0),"options"===t&&(this.zs=!0)}gt(){return this.Ls.yt()?(this.Ws(),null===this.Is?null:this.js):null}Hs(){this.Es=this.Es.map((t=>Object.assign(Object.assign({},t),this.Ls.Us().$s(t.ot))))}qs(){this.Is=null}Ws(){this.As&&(this.Ys(),this.As=!1),this.zs&&(this.Hs(),this.zs=!1),this.Vs&&(this.Zs(),this.Vs=!1)}Zs(){const t=this.Ls.Dt(),i=this.Ns.St();if(this.qs(),i.Ni()||t.Ni())return;const n=i.Xs();if(null===n)return;if(0===this.Ls.zn().Ks())return;const s=this.Ls.Ct();null!==s&&(this.Is=Vt(this.Es,n,this.Fs),this.Gs(t,i,s.Ot),this.Js())}}class zt extends At{constructor(t,i){super(t,i,!0)}Gs(t,i,n){i.Qs(this.Es,A(this.Is)),t.te(this.Es,n,A(this.Is))}ie(t,i){return{ot:t,_t:i,nt:NaN,st:NaN}}Ys(){const t=this.Ls.Us();this.Es=this.Ls.zn().ne().map((i=>{const n=i.Ot[3];return this.se(i.ee,n,t)}))}}class Et extends zt{constructor(t,i){super(t,i),this.js=new L,this.re=new kt,this.he=new Tt,this.js.Z([this.re,this.he])}se(t,i,n){return Object.assign(Object.assign({},this.ie(t,i)),n.$s(t))}Js(){const t=this.Ls.W();this.re.J({fs:t.lineType,it:this.Es,Nt:t.lineStyle,et:t.lineWidth,vs:null,ps:t.invertFilledArea,tt:this.Is,ds:this.Ns.St().le()}),this.he.J({fs:t.lineVisible?t.lineType:void 0,it:this.Es,Nt:t.lineStyle,et:t.lineWidth,tt:this.Is,ds:this.Ns.St().le(),Ds:t.pointMarkersVisible?t.pointMarkersRadius||t.lineWidth/2+2:void 0})}}class It extends N{constructor(){super(...arguments),this.Et=null,this.ae=0,this.oe=0}J(t){this.Et=t}K({context:t,horizontalPixelRatio:i,verticalPixelRatio:n}){if(null===this.Et||0===this.Et.zn.length||null===this.Et.tt)return;if(this.ae=this._e(i),this.ae>=2){Math.max(1,Math.floor(i))%2!=this.ae%2&&this.ae--}this.oe=this.Et.ue?Math.min(this.ae,Math.floor(i)):this.ae;let s=null;const e=this.oe<=this.ae&&this.Et.le>=Math.floor(1.5*i);for(let r=this.Et.tt.from;r<this.Et.tt.to;++r){const h=this.Et.zn[r];s!==h.ce&&(t.fillStyle=h.ce,s=h.ce);const l=Math.floor(.5*this.oe),a=Math.round(h.nt*i),o=a-l,_=this.oe,u=o+_-1,c=Math.min(h.de,h.fe),d=Math.max(h.de,h.fe),f=Math.round(c*n)-l,v=Math.round(d*n)+l,p=Math.max(v-f,this.oe);t.fillRect(o,f,_,p);const m=Math.ceil(1.5*this.ae);if(e){if(this.Et.ve){const i=a-m;let s=Math.max(f,Math.round(h.pe*n)-l),e=s+_-1;e>f+p-1&&(e=f+p-1,s=e-_+1),t.fillRect(i,s,o-i,e-s+1)}const i=a+m;let s=Math.max(f,Math.round(h.me*n)-l),e=s+_-1;e>f+p-1&&(e=f+p-1,s=e-_+1),t.fillRect(u+1,s,i-u,e-s+1)}}}_e(t){const i=Math.floor(t);return Math.max(i,Math.floor(function(t,i){return Math.floor(.3*t*i)}(f(this.Et).le,t)))}}class Lt extends At{constructor(t,i){super(t,i,!1)}Gs(t,i,n){i.Qs(this.Es,A(this.Is)),t.be(this.Es,n,A(this.Is))}we(t,i,n){return{ot:t,ge:i.Ot[0],Me:i.Ot[1],xe:i.Ot[2],Se:i.Ot[3],nt:NaN,pe:NaN,de:NaN,fe:NaN,me:NaN}}Ys(){const t=this.Ls.Us();this.Es=this.Ls.zn().ne().map((i=>this.se(i.ee,i,t)))}}class Nt extends Lt{constructor(){super(...arguments),this.js=new It}se(t,i,n){return Object.assign(Object.assign({},this.we(t,i,n)),n.$s(t))}Js(){const t=this.Ls.W();this.js.J({zn:this.Es,le:this.Ns.St().le(),ve:t.openVisible,ue:t.thinBars,tt:this.Is})}}class Ft extends wt{constructor(){super(...arguments),this.Ts=new St}bs(t,i){const n=this.G;return this.Ts.ws(t,{Ms:i.ke,xs:i.ye,Ss:i.Ce,ks:i.Te,ys:t.bitmapSize.height,vs:n.vs})}}class Wt extends Ct{constructor(){super(...arguments),this.Pe=new St}Os(t,i){const n=this.G;return this.Pe.ws(t,{Ms:i.Re,xs:i.Re,Ss:i.De,ks:i.De,ys:t.bitmapSize.height,vs:n.vs})}}class jt extends zt{constructor(t,i){super(t,i),this.js=new L,this.Oe=new Ft,this.Be=new Wt,this.js.Z([this.Oe,this.Be])}se(t,i,n){return Object.assign(Object.assign({},this.ie(t,i)),n.$s(t))}Js(){const t=this.Ls.Ct();if(null===t)return;const i=this.Ls.W(),n=this.Ls.Dt().Rt(i.baseValue.price,t.Ot),s=this.Ns.St().le();this.Oe.J({it:this.Es,et:i.lineWidth,Nt:i.lineStyle,fs:i.lineType,vs:n,ps:!1,tt:this.Is,ds:s}),this.Be.J({it:this.Es,et:i.lineWidth,Nt:i.lineStyle,fs:i.lineVisible?i.lineType:void 0,Ds:i.pointMarkersVisible?i.pointMarkersRadius||i.lineWidth/2+2:void 0,vs:n,tt:this.Is,ds:s})}}class Ht extends N{constructor(){super(...arguments),this.Et=null,this.ae=0}J(t){this.Et=t}K(t){if(null===this.Et||0===this.Et.zn.length||null===this.Et.tt)return;const{horizontalPixelRatio:i}=t;if(this.ae=function(t,i){if(t>=2.5&&t<=4)return Math.floor(3*i);const n=1-.2*Math.atan(Math.max(4,t)-4)/(.5*Math.PI),s=Math.floor(t*n*i),e=Math.floor(t*i),r=Math.min(s,e);return Math.max(Math.floor(i),r)}(this.Et.le,i),this.ae>=2){Math.floor(i)%2!=this.ae%2&&this.ae--}const n=this.Et.zn;this.Et.Ve&&this.Ae(t,n,this.Et.tt),this.Et._i&&this.ze(t,n,this.Et.tt);const s=this.Ee(i);(!this.Et._i||this.ae>2*s)&&this.Ie(t,n,this.Et.tt)}Ae(t,i,n){if(null===this.Et)return;const{context:s,horizontalPixelRatio:e,verticalPixelRatio:r}=t;let h="",l=Math.min(Math.floor(e),Math.floor(this.Et.le*e));l=Math.max(Math.floor(e),Math.min(l,this.ae));const a=Math.floor(.5*l);let o=null;for(let t=n.from;t<n.to;t++){const n=i[t];n.Le!==h&&(s.fillStyle=n.Le,h=n.Le);const _=Math.round(Math.min(n.pe,n.me)*r),u=Math.round(Math.max(n.pe,n.me)*r),c=Math.round(n.de*r),d=Math.round(n.fe*r);let f=Math.round(e*n.nt)-a;const v=f+l-1;null!==o&&(f=Math.max(o+1,f),f=Math.min(f,v));const p=v-f+1;s.fillRect(f,c,p,_-c),s.fillRect(f,u+1,p,d-u),o=v}}Ee(t){let i=Math.floor(1*t);this.ae<=2*i&&(i=Math.floor(.5*(this.ae-1)));const n=Math.max(Math.floor(t),i);return this.ae<=2*n?Math.max(Math.floor(t),Math.floor(1*t)):n}ze(t,i,n){if(null===this.Et)return;const{context:s,horizontalPixelRatio:e,verticalPixelRatio:r}=t;let h="";const l=this.Ee(e);let a=null;for(let t=n.from;t<n.to;t++){const n=i[t];n.Ne!==h&&(s.fillStyle=n.Ne,h=n.Ne);let o=Math.round(n.nt*e)-Math.floor(.5*this.ae);const _=o+this.ae-1,u=Math.round(Math.min(n.pe,n.me)*r),c=Math.round(Math.max(n.pe,n.me)*r);if(null!==a&&(o=Math.max(a+1,o),o=Math.min(o,_)),this.Et.le*e>2*l)q(s,o,u,_-o+1,c-u+1,l);else{const t=_-o+1;s.fillRect(o,u,t,c-u+1)}a=_}}Ie(t,i,n){if(null===this.Et)return;const{context:s,horizontalPixelRatio:e,verticalPixelRatio:r}=t;let h="";const l=this.Ee(e);for(let t=n.from;t<n.to;t++){const n=i[t];let a=Math.round(Math.min(n.pe,n.me)*r),o=Math.round(Math.max(n.pe,n.me)*r),_=Math.round(n.nt*e)-Math.floor(.5*this.ae),u=_+this.ae-1;if(n.ce!==h){const t=n.ce;s.fillStyle=t,h=t}this.Et._i&&(_+=l,a+=l,u-=l,o-=l),a>o||s.fillRect(_,a,u-_+1,o-a+1)}}}class $t extends Lt{constructor(){super(...arguments),this.js=new Ht}se(t,i,n){return Object.assign(Object.assign({},this.we(t,i,n)),n.$s(t))}Js(){const t=this.Ls.W();this.js.J({zn:this.Es,le:this.Ns.St().le(),Ve:t.wickVisible,_i:t.borderVisible,tt:this.Is})}}class Ut{constructor(t,i){this.Fe=t,this.Ii=i}X(t,i,n){this.Fe.draw(t,this.Ii,i,n)}}class qt extends At{constructor(t,i,n){super(t,i,!1),this.wn=n,this.js=new Ut(this.wn.renderer(),(i=>{const n=t.Ct();return null===n?null:t.Dt().Rt(i,n.Ot)}))}We(t){return this.wn.priceValueBuilder(t)}je(t){return this.wn.isWhitespace(t)}Ys(){const t=this.Ls.Us();this.Es=this.Ls.zn().ne().map((i=>Object.assign(Object.assign({ot:i.ee,nt:NaN},t.$s(i.ee)),{He:i.$e})))}Gs(t,i){i.Qs(this.Es,A(this.Is))}Js(){this.wn.update({bars:this.Es.map(Yt),barSpacing:this.Ns.St().le(),visibleRange:this.Is},this.Ls.W())}}function Yt(t){return{x:t.nt,time:t.ot,originalData:t.He,barColor:t.ce}}class Zt extends N{constructor(){super(...arguments),this.Et=null,this.Ue=[]}J(t){this.Et=t,this.Ue=[]}K({context:t,horizontalPixelRatio:i,verticalPixelRatio:n}){if(null===this.Et||0===this.Et.it.length||null===this.Et.tt)return;this.Ue.length||this.qe(i);const s=Math.max(1,Math.floor(n)),e=Math.round(this.Et.Ye*n)-Math.floor(s/2),r=e+s;for(let i=this.Et.tt.from;i<this.Et.tt.to;i++){const h=this.Et.it[i],l=this.Ue[i-this.Et.tt.from],a=Math.round(h.st*n);let o,_;t.fillStyle=h.ce,a<=e?(o=a,_=r):(o=e,_=a-Math.floor(s/2)+s),t.fillRect(l.Bs,o,l.ui-l.Bs+1,_-o)}}qe(t){if(null===this.Et||0===this.Et.it.length||null===this.Et.tt)return void(this.Ue=[]);const i=Math.ceil(this.Et.le*t)<=1?0:Math.max(1,Math.floor(t)),n=Math.round(this.Et.le*t)-i;this.Ue=new Array(this.Et.tt.to-this.Et.tt.from);for(let i=this.Et.tt.from;i<this.Et.tt.to;i++){const s=this.Et.it[i],e=Math.round(s.nt*t);let r,h;if(n%2){const t=(n-1)/2;r=e-t,h=e+t}else{const t=n/2;r=e-t,h=e+t-1}this.Ue[i-this.Et.tt.from]={Bs:r,ui:h,Ze:e,Xe:s.nt*t,ot:s.ot}}for(let t=this.Et.tt.from+1;t<this.Et.tt.to;t++){const n=this.Ue[t-this.Et.tt.from],s=this.Ue[t-this.Et.tt.from-1];n.ot===s.ot+1&&(n.Bs-s.ui!==i+1&&(s.Ze>s.Xe?s.ui=n.Bs-i-1:n.Bs=s.ui+i+1))}let s=Math.ceil(this.Et.le*t);for(let t=this.Et.tt.from;t<this.Et.tt.to;t++){const i=this.Ue[t-this.Et.tt.from];i.ui<i.Bs&&(i.ui=i.Bs);const n=i.ui-i.Bs+1;s=Math.min(n,s)}if(i>0&&s<4)for(let t=this.Et.tt.from;t<this.Et.tt.to;t++){const i=this.Ue[t-this.Et.tt.from];i.ui-i.Bs+1>s&&(i.Ze>i.Xe?i.ui-=1:i.Bs+=1)}}}class Xt extends zt{constructor(){super(...arguments),this.js=new Zt}se(t,i,n){return Object.assign(Object.assign({},this.ie(t,i)),n.$s(t))}Js(){const t={it:this.Es,le:this.Ns.St().le(),tt:this.Is,Ye:this.Ls.Dt().Rt(this.Ls.W().base,f(this.Ls.Ct()).Ot)};this.js.J(t)}}class Kt extends zt{constructor(){super(...arguments),this.js=new Tt}se(t,i,n){return Object.assign(Object.assign({},this.ie(t,i)),n.$s(t))}Js(){const t=this.Ls.W(),i={it:this.Es,Nt:t.lineStyle,fs:t.lineVisible?t.lineType:void 0,et:t.lineWidth,Ds:t.pointMarkersVisible?t.pointMarkersRadius||t.lineWidth/2+2:void 0,tt:this.Is,ds:this.Ns.St().le()};this.js.J(i)}}const Gt=/[2-9]/g;class Jt{constructor(t=50){this.Ke=0,this.Ge=1,this.Je=1,this.Qe={},this.tr=new Map,this.ir=t}nr(){this.Ke=0,this.tr.clear(),this.Ge=1,this.Je=1,this.Qe={}}xi(t,i,n){return this.sr(t,i,n).width}Mi(t,i,n){const s=this.sr(t,i,n);return((s.actualBoundingBoxAscent||0)-(s.actualBoundingBoxDescent||0))/2}sr(t,i,n){const s=n||Gt,e=String(i).replace(s,"0");if(this.tr.has(e))return d(this.tr.get(e)).er;if(this.Ke===this.ir){const t=this.Qe[this.Je];delete this.Qe[this.Je],this.tr.delete(t),this.Je++,this.Ke--}t.save(),t.textBaseline="middle";const r=t.measureText(e);return t.restore(),0===r.width&&i.length||(this.tr.set(e,{er:r,rr:this.Ge}),this.Qe[this.Ge]=e,this.Ke++,this.Ge++),r}}class Qt{constructor(t){this.hr=null,this.k=null,this.lr="right",this.ar=t}_r(t,i,n){this.hr=t,this.k=i,this.lr=n}X(t){null!==this.k&&null!==this.hr&&this.hr.X(t,this.k,this.ar,this.lr)}}class ti{constructor(t,i,n){this.ur=t,this.ar=new Jt(50),this.cr=i,this.F=n,this.j=-1,this.Wt=new Qt(this.ar)}gt(){const t=this.F.dr(this.cr);if(null===t)return null;const i=t.vr(this.cr)?t.pr():this.cr.Dt();if(null===i)return null;const n=t.mr(i);if("overlay"===n)return null;const s=this.F.br();return s.P!==this.j&&(this.j=s.P,this.ar.nr()),this.Wt._r(this.ur.zi(),s,n),this.Wt}}class ii extends N{constructor(){super(...arguments),this.Et=null}J(t){this.Et=t}wr(t,i){var n;if(!(null===(n=this.Et)||void 0===n?void 0:n.yt))return null;const{st:s,et:e,gr:r}=this.Et;return i>=s-e-7&&i<=s+e+7?{Mr:this.Et,gr:r}:null}K({context:t,bitmapSize:i,horizontalPixelRatio:n,verticalPixelRatio:s}){if(null===this.Et)return;if(!1===this.Et.yt)return;const e=Math.round(this.Et.st*s);e<0||e>i.height||(t.lineCap="butt",t.strokeStyle=this.Et.O,t.lineWidth=Math.floor(this.Et.et*n),_(t,this.Et.Nt),u(t,e,0,i.width))}}class ni{constructor(t){this.Sr={st:0,O:"rgba(0, 0, 0, 0)",et:1,Nt:0,yt:!1},this.kr=new ii,this.ft=!0,this.Ls=t,this.Ns=t.$t(),this.kr.J(this.Sr)}bt(){this.ft=!0}gt(){return this.Ls.yt()?(this.ft&&(this.yr(),this.ft=!1),this.kr):null}}class si extends ni{constructor(t){super(t)}yr(){this.Sr.yt=!1;const t=this.Ls.Dt(),i=t.Cr().Cr;if(2!==i&&3!==i)return;const n=this.Ls.W();if(!n.baseLineVisible||!this.Ls.yt())return;const s=this.Ls.Ct();null!==s&&(this.Sr.yt=!0,this.Sr.st=t.Rt(s.Ot,s.Ot),this.Sr.O=n.baseLineColor,this.Sr.et=n.baseLineWidth,this.Sr.Nt=n.baseLineStyle)}}class ei extends N{constructor(){super(...arguments),this.Et=null}J(t){this.Et=t}$e(){return this.Et}K({context:t,horizontalPixelRatio:i,verticalPixelRatio:n}){const s=this.Et;if(null===s)return;const e=Math.max(1,Math.floor(i)),r=e%2/2,h=Math.round(s.Xe.x*i)+r,l=s.Xe.y*n;t.fillStyle=s.Tr,t.beginPath();const a=Math.max(2,1.5*s.Pr)*i;t.arc(h,l,a,0,2*Math.PI,!1),t.fill(),t.fillStyle=s.Rr,t.beginPath(),t.arc(h,l,s.ht*i,0,2*Math.PI,!1),t.fill(),t.lineWidth=e,t.strokeStyle=s.Dr,t.beginPath(),t.arc(h,l,s.ht*i+e/2,0,2*Math.PI,!1),t.stroke()}}const ri=[{Or:0,Br:.25,Vr:4,Ar:10,zr:.25,Er:0,Ir:.4,Lr:.8},{Or:.25,Br:.525,Vr:10,Ar:14,zr:0,Er:0,Ir:.8,Lr:0},{Or:.525,Br:1,Vr:14,Ar:14,zr:0,Er:0,Ir:0,Lr:0}];function hi(t,i,n,s){return function(t,i){if("transparent"===t)return t;const n=S(t),s=n[3];return`rgba(${n[0]}, ${n[1]}, ${n[2]}, ${i*s})`}(t,n+(s-n)*i)}function li(t,i){const n=t%2600/2600;let s;for(const t of ri)if(n>=t.Or&&n<=t.Br){s=t;break}c(void 0!==s,"Last price animation internal logic error");const e=(n-s.Or)/(s.Br-s.Or);return{Rr:hi(i,e,s.zr,s.Er),Dr:hi(i,e,s.Ir,s.Lr),ht:(r=e,h=s.Vr,l=s.Ar,h+(l-h)*r)};var r,h,l}class ai{constructor(t){this.Wt=new ei,this.ft=!0,this.Nr=!0,this.Fr=performance.now(),this.Wr=this.Fr-1,this.jr=t}Hr(){this.Wr=this.Fr-1,this.bt()}$r(){if(this.bt(),2===this.jr.W().lastPriceAnimation){const t=performance.now(),i=this.Wr-t;if(i>0)return void(i<650&&(this.Wr+=2600));this.Fr=t,this.Wr=t+2600}}bt(){this.ft=!0}Ur(){this.Nr=!0}yt(){return 0!==this.jr.W().lastPriceAnimation}qr(){switch(this.jr.W().lastPriceAnimation){case 0:return!1;case 1:return!0;case 2:return performance.now()<=this.Wr}}gt(){return this.ft?(this.Mt(),this.ft=!1,this.Nr=!1):this.Nr&&(this.Yr(),this.Nr=!1),this.Wt}Mt(){this.Wt.J(null);const t=this.jr.$t().St(),i=t.Xs(),n=this.jr.Ct();if(null===i||null===n)return;const s=this.jr.Zr(!0);if(s.Xr||!i.Kr(s.ee))return;const e={x:t.zt(s.ee),y:this.jr.Dt().Rt(s._t,n.Ot)},r=s.O,h=this.jr.W().lineWidth,l=li(this.Gr(),r);this.Wt.J({Tr:r,Pr:h,Rr:l.Rr,Dr:l.Dr,ht:l.ht,Xe:e})}Yr(){const t=this.Wt.$e();if(null!==t){const i=li(this.Gr(),t.Tr);t.Rr=i.Rr,t.Dr=i.Dr,t.ht=i.ht}}Gr(){return this.qr()?performance.now()-this.Fr:2599}}function oi(t,i){return xt(Math.min(Math.max(t,12),30)*i)}function _i(t,i){switch(t){case"arrowDown":case"arrowUp":return oi(i,1);case"circle":return oi(i,.8);case"square":return oi(i,.7)}}function ui(t){return function(t){const i=Math.ceil(t);return i%2!=0?i-1:i}(oi(t,1))}function ci(t){return Math.max(oi(t,.1),3)}function di(t,i,n){return i?t:n?Math.ceil(t/2):0}function fi(t,i,n,s,e){const r=_i("square",n),h=(r-1)/2,l=t-h,a=i-h;return s>=l&&s<=l+r&&e>=a&&e<=a+r}function vi(t,i,n,s){const e=(_i("arrowUp",s)-1)/2*n.Jr,r=(xt(s/2)-1)/2*n.Jr;i.beginPath(),t?(i.moveTo(n.nt-e,n.st),i.lineTo(n.nt,n.st-e),i.lineTo(n.nt+e,n.st),i.lineTo(n.nt+r,n.st),i.lineTo(n.nt+r,n.st+e),i.lineTo(n.nt-r,n.st+e),i.lineTo(n.nt-r,n.st)):(i.moveTo(n.nt-e,n.st),i.lineTo(n.nt,n.st+e),i.lineTo(n.nt+e,n.st),i.lineTo(n.nt+r,n.st),i.lineTo(n.nt+r,n.st-e),i.lineTo(n.nt-r,n.st-e),i.lineTo(n.nt-r,n.st)),i.fill()}function pi(t,i,n,s,e,r){return fi(i,n,s,e,r)}class mi extends N{constructor(){super(...arguments),this.Et=null,this.ar=new Jt,this.j=-1,this.H="",this.Qr=""}J(t){this.Et=t}_r(t,i){this.j===t&&this.H===i||(this.j=t,this.H=i,this.Qr=E(t,i),this.ar.nr())}wr(t,i){if(null===this.Et||null===this.Et.tt)return null;for(let n=this.Et.tt.from;n<this.Et.tt.to;n++){const s=this.Et.it[n];if(wi(s,t,i))return{Mr:s.th,gr:s.gr}}return null}K({context:t,horizontalPixelRatio:i,verticalPixelRatio:n},s,e){if(null!==this.Et&&null!==this.Et.tt){t.textBaseline="middle",t.font=this.Qr;for(let s=this.Et.tt.from;s<this.Et.tt.to;s++){const e=this.Et.it[s];void 0!==e.Kt&&(e.Kt.Hi=this.ar.xi(t,e.Kt.ih),e.Kt.At=this.j,e.Kt.nt=e.nt-e.Kt.Hi/2),bi(e,t,i,n)}}}}function bi(t,i,n,s){i.fillStyle=t.O,void 0!==t.Kt&&function(t,i,n,s,e,r){t.save(),t.scale(e,r),t.fillText(i,n,s),t.restore()}(i,t.Kt.ih,t.Kt.nt,t.Kt.st,n,s),function(t,i,n){if(0===t.Ks)return;switch(t.nh){case"arrowDown":return void vi(!1,i,n,t.Ks);case"arrowUp":return void vi(!0,i,n,t.Ks);case"circle":return void function(t,i,n){const s=(_i("circle",n)-1)/2;t.beginPath(),t.arc(i.nt,i.st,s*i.Jr,0,2*Math.PI,!1),t.fill()}(i,n,t.Ks);case"square":return void function(t,i,n){const s=_i("square",n),e=(s-1)*i.Jr/2,r=i.nt-e,h=i.st-e;t.fillRect(r,h,s*i.Jr,s*i.Jr)}(i,n,t.Ks)}t.nh}(t,i,function(t,i,n){const s=Math.max(1,Math.floor(i))%2/2;return{nt:Math.round(t.nt*i)+s,st:t.st*n,Jr:i}}(t,n,s))}function wi(t,i,n){return!(void 0===t.Kt||!function(t,i,n,s,e,r){const h=s/2;return e>=t&&e<=t+n&&r>=i-h&&r<=i+h}(t.Kt.nt,t.Kt.st,t.Kt.Hi,t.Kt.At,i,n))||function(t,i,n){if(0===t.Ks)return!1;switch(t.nh){case"arrowDown":case"arrowUp":return pi(0,t.nt,t.st,t.Ks,i,n);case"circle":return function(t,i,n,s,e){const r=2+_i("circle",n)/2,h=t-s,l=i-e;return Math.sqrt(h*h+l*l)<=r}(t.nt,t.st,t.Ks,i,n);case"square":return fi(t.nt,t.st,t.Ks,i,n)}}(t,i,n)}function gi(t,i,n,s,e,r,h,l,a){const o=P(n)?n:n.Se,_=P(n)?n:n.Me,u=P(n)?n:n.xe,c=P(i.size)?Math.max(i.size,0):1,d=ui(l.le())*c,f=d/2;switch(t.Ks=d,i.position){case"inBar":return t.st=h.Rt(o,a),void(void 0!==t.Kt&&(t.Kt.st=t.st+f+r+.6*e));case"aboveBar":return t.st=h.Rt(_,a)-f-s.sh,void 0!==t.Kt&&(t.Kt.st=t.st-f-.6*e,s.sh+=1.2*e),void(s.sh+=d+r);case"belowBar":return t.st=h.Rt(u,a)+f+s.eh,void 0!==t.Kt&&(t.Kt.st=t.st+f+r+.6*e,s.eh+=1.2*e),void(s.eh+=d+r)}i.position}class Mi{constructor(t,i){this.ft=!0,this.rh=!0,this.hh=!0,this.ah=null,this.oh=null,this.Wt=new mi,this.jr=t,this.$i=i,this.Et={it:[],tt:null}}bt(t){this.ft=!0,this.hh=!0,"data"===t&&(this.rh=!0,this.oh=null)}gt(t){if(!this.jr.yt())return null;this.ft&&this._h();const i=this.$i.W().layout;return this.Wt._r(i.fontSize,i.fontFamily),this.Wt.J(this.Et),this.Wt}uh(){if(this.hh){if(this.jr.dh().length>0){const t=this.$i.St().le(),i=ci(t),n=1.5*ui(t)+2*i,s=this.fh();this.ah={above:di(n,s.aboveBar,s.inBar),below:di(n,s.belowBar,s.inBar)}}else this.ah=null;this.hh=!1}return this.ah}fh(){return null===this.oh&&(this.oh=this.jr.dh().reduce(((t,i)=>(t[i.position]||(t[i.position]=!0),t)),{inBar:!1,aboveBar:!1,belowBar:!1})),this.oh}_h(){const t=this.jr.Dt(),i=this.$i.St(),n=this.jr.dh();this.rh&&(this.Et.it=n.map((t=>({ot:t.time,nt:0,st:0,Ks:0,nh:t.shape,O:t.color,th:t.th,gr:t.id,Kt:void 0}))),this.rh=!1);const s=this.$i.W().layout;this.Et.tt=null;const e=i.Xs();if(null===e)return;const r=this.jr.Ct();if(null===r)return;if(0===this.Et.it.length)return;let h=NaN;const l=ci(i.le()),a={sh:l,eh:l};this.Et.tt=Vt(this.Et.it,e,!0);for(let e=this.Et.tt.from;e<this.Et.tt.to;e++){const o=n[e];o.time!==h&&(a.sh=l,a.eh=l,h=o.time);const _=this.Et.it[e];_.nt=i.zt(o.time),void 0!==o.text&&o.text.length>0&&(_.Kt={ih:o.text,nt:0,st:0,Hi:0,At:0});const u=this.jr.ph(o.time);null!==u&&gi(_,o,u,a,s.fontSize,l,t,i,r.Ot)}this.ft=!1}}class xi extends ni{constructor(t){super(t)}yr(){const t=this.Sr;t.yt=!1;const i=this.Ls.W();if(!i.priceLineVisible||!this.Ls.yt())return;const n=this.Ls.Zr(0===i.priceLineSource);n.Xr||(t.yt=!0,t.st=n.ki,t.O=this.Ls.mh(n.O),t.et=i.priceLineWidth,t.Nt=i.priceLineStyle)}}class Si extends J{constructor(t){super(),this.jt=t}Ei(t,i,n){t.yt=!1,i.yt=!1;const s=this.jt;if(!s.yt())return;const e=s.W(),r=e.lastValueVisible,h=""!==s.bh(),l=0===e.seriesLastValueMode,a=s.Zr(!1);if(a.Xr)return;r&&(t.Kt=this.wh(a,r,l),t.yt=0!==t.Kt.length),(h||l)&&(i.Kt=this.gh(a,r,h,l),i.yt=i.Kt.length>0);const o=s.mh(a.O),_=y(o);n.t=_.t,n.ki=a.ki,i.Bt=s.$t().Vt(a.ki/s.Dt().At()),t.Bt=o,t.O=_.i,i.O=_.i}gh(t,i,n,s){let e="";const r=this.jt.bh();return n&&0!==r.length&&(e+=`${r} `),i&&s&&(e+=this.jt.Dt().Mh()?t.xh:t.Sh),e.trim()}wh(t,i,n){return i?n?this.jt.Dt().Mh()?t.Sh:t.xh:t.Kt:""}}function ki(t,i,n,s){const e=Number.isFinite(i),r=Number.isFinite(n);return e&&r?t(i,n):e||r?e?i:n:s}class yi{constructor(t,i){this.kh=t,this.yh=i}Ch(t){return null!==t&&(this.kh===t.kh&&this.yh===t.yh)}Th(){return new yi(this.kh,this.yh)}Ph(){return this.kh}Rh(){return this.yh}Dh(){return this.yh-this.kh}Ni(){return this.yh===this.kh||Number.isNaN(this.yh)||Number.isNaN(this.kh)}ts(t){return null===t?this:new yi(ki(Math.min,this.Ph(),t.Ph(),-1/0),ki(Math.max,this.Rh(),t.Rh(),1/0))}Oh(t){if(!P(t))return;if(0===this.yh-this.kh)return;const i=.5*(this.yh+this.kh);let n=this.yh-i,s=this.kh-i;n*=t,s*=t,this.yh=i+n,this.kh=i+s}Bh(t){P(t)&&(this.yh+=t,this.kh+=t)}Vh(){return{minValue:this.kh,maxValue:this.yh}}static Ah(t){return null===t?null:new yi(t.minValue,t.maxValue)}}class Ci{constructor(t,i){this.zh=t,this.Eh=i||null}Ih(){return this.zh}Lh(){return this.Eh}Vh(){return null===this.zh?null:{priceRange:this.zh.Vh(),margins:this.Eh||void 0}}static Ah(t){return null===t?null:new Ci(yi.Ah(t.priceRange),t.margins)}}class Ti extends ni{constructor(t,i){super(t),this.Nh=i}yr(){const t=this.Sr;t.yt=!1;const i=this.Nh.W();if(!this.Ls.yt()||!i.lineVisible)return;const n=this.Nh.Fh();null!==n&&(t.yt=!0,t.st=n,t.O=i.color,t.et=i.lineWidth,t.Nt=i.lineStyle,t.gr=this.Nh.W().id)}}class Pi extends J{constructor(t,i){super(),this.jr=t,this.Nh=i}Ei(t,i,n){t.yt=!1,i.yt=!1;const s=this.Nh.W(),e=s.axisLabelVisible,r=""!==s.title,h=this.jr;if(!e||!h.yt())return;const l=this.Nh.Fh();if(null===l)return;r&&(i.Kt=s.title,i.yt=!0),i.Bt=h.$t().Vt(l/h.Dt().At()),t.Kt=this.Wh(s.price),t.yt=!0;const a=y(s.axisLabelColor||s.color);n.t=a.t;const o=s.axisLabelTextColor||a.i;t.O=o,i.O=o,n.ki=l}Wh(t){const i=this.jr.Ct();return null===i?"":this.jr.Dt().Fi(t,i.Ot)}}class Ri{constructor(t,i){this.jr=t,this.cn=i,this.jh=new Ti(t,this),this.ur=new Pi(t,this),this.Hh=new ti(this.ur,t,t.$t())}$h(t){T(this.cn,t),this.bt(),this.jr.$t().Uh()}W(){return this.cn}qh(){return this.jh}Yh(){return this.Hh}Zh(){return this.ur}bt(){this.jh.bt(),this.ur.bt()}Fh(){const t=this.jr,i=t.Dt();if(t.$t().St().Ni()||i.Ni())return null;const n=t.Ct();return null===n?null:i.Rt(this.cn.price,n.Ot)}}class Di extends st{constructor(t){super(),this.$i=t}$t(){return this.$i}}const Oi={Bar:(t,i,n,s)=>{var e;const r=i.upColor,h=i.downColor,l=f(t(n,s)),a=v(l.Ot[0])<=v(l.Ot[3]);return{ce:null!==(e=l.O)&&void 0!==e?e:a?r:h}},Candlestick:(t,i,n,s)=>{var e,r,h;const l=i.upColor,a=i.downColor,o=i.borderUpColor,_=i.borderDownColor,u=i.wickUpColor,c=i.wickDownColor,d=f(t(n,s)),p=v(d.Ot[0])<=v(d.Ot[3]);return{ce:null!==(e=d.O)&&void 0!==e?e:p?l:a,Ne:null!==(r=d.Bt)&&void 0!==r?r:p?o:_,Le:null!==(h=d.Xh)&&void 0!==h?h:p?u:c}},Custom:(t,i,n,s)=>{var e;return{ce:null!==(e=f(t(n,s)).O)&&void 0!==e?e:i.color}},Area:(t,i,n,s)=>{var e,r,h,l;const a=f(t(n,s));return{ce:null!==(e=a.lt)&&void 0!==e?e:i.lineColor,lt:null!==(r=a.lt)&&void 0!==r?r:i.lineColor,Ps:null!==(h=a.Ps)&&void 0!==h?h:i.topColor,Rs:null!==(l=a.Rs)&&void 0!==l?l:i.bottomColor}},Baseline:(t,i,n,s)=>{var e,r,h,l,a,o;const _=f(t(n,s));return{ce:_.Ot[3]>=i.baseValue.price?i.topLineColor:i.bottomLineColor,Re:null!==(e=_.Re)&&void 0!==e?e:i.topLineColor,De:null!==(r=_.De)&&void 0!==r?r:i.bottomLineColor,ke:null!==(h=_.ke)&&void 0!==h?h:i.topFillColor1,ye:null!==(l=_.ye)&&void 0!==l?l:i.topFillColor2,Ce:null!==(a=_.Ce)&&void 0!==a?a:i.bottomFillColor1,Te:null!==(o=_.Te)&&void 0!==o?o:i.bottomFillColor2}},Line:(t,i,n,s)=>{var e,r;const h=f(t(n,s));return{ce:null!==(e=h.O)&&void 0!==e?e:i.color,lt:null!==(r=h.O)&&void 0!==r?r:i.color}},Histogram:(t,i,n,s)=>{var e;return{ce:null!==(e=f(t(n,s)).O)&&void 0!==e?e:i.color}}};class Bi{constructor(t){this.Kh=(t,i)=>void 0!==i?i.Ot:this.jr.zn().Gh(t),this.jr=t,this.Jh=Oi[t.Qh()]}$s(t,i){return this.Jh(this.Kh,this.jr.W(),t,i)}}var Vi;!function(t){t[t.NearestLeft=-1]="NearestLeft",t[t.None=0]="None",t[t.NearestRight=1]="NearestRight"}(Vi||(Vi={}));const Ai=30;class zi{constructor(){this.tl=[],this.il=new Map,this.nl=new Map}sl(){return this.Ks()>0?this.tl[this.tl.length-1]:null}el(){return this.Ks()>0?this.rl(0):null}An(){return this.Ks()>0?this.rl(this.tl.length-1):null}Ks(){return this.tl.length}Ni(){return 0===this.Ks()}Kr(t){return null!==this.hl(t,0)}Gh(t){return this.ll(t)}ll(t,i=0){const n=this.hl(t,i);return null===n?null:Object.assign(Object.assign({},this.al(n)),{ee:this.rl(n)})}ne(){return this.tl}ol(t,i,n){if(this.Ni())return null;let s=null;for(const e of n){s=Ei(s,this._l(t,i,e))}return s}J(t){this.nl.clear(),this.il.clear(),this.tl=t}rl(t){return this.tl[t].ee}al(t){return this.tl[t]}hl(t,i){const n=this.ul(t);if(null===n&&0!==i)switch(i){case-1:return this.cl(t);case 1:return this.dl(t);default:throw new TypeError("Unknown search mode")}return n}cl(t){let i=this.fl(t);return i>0&&(i-=1),i!==this.tl.length&&this.rl(i)<t?i:null}dl(t){const i=this.vl(t);return i!==this.tl.length&&t<this.rl(i)?i:null}ul(t){const i=this.fl(t);return i===this.tl.length||t<this.tl[i].ee?null:i}fl(t){return Rt(this.tl,t,((t,i)=>t.ee<i))}vl(t){return Dt(this.tl,t,((t,i)=>t.ee>i))}pl(t,i,n){let s=null;for(let e=t;e<i;e++){const t=this.tl[e].Ot[n];Number.isNaN(t)||(null===s?s={ml:t,bl:t}:(t<s.ml&&(s.ml=t),t>s.bl&&(s.bl=t)))}return s}_l(t,i,n){if(this.Ni())return null;let s=null;const e=f(this.el()),r=f(this.An()),h=Math.max(t,e),l=Math.min(i,r),a=Math.ceil(h/Ai)*Ai,o=Math.max(a,Math.floor(l/Ai)*Ai);{const t=this.fl(h),e=this.vl(Math.min(l,a,i));s=Ei(s,this.pl(t,e,n))}let _=this.il.get(n);void 0===_&&(_=new Map,this.il.set(n,_));for(let t=Math.max(a+1,h);t<o;t+=Ai){const i=Math.floor(t/Ai);let e=_.get(i);if(void 0===e){const t=this.fl(i*Ai),s=this.vl((i+1)*Ai-1);e=this.pl(t,s,n),_.set(i,e)}s=Ei(s,e)}{const t=this.fl(o),i=this.vl(l);s=Ei(s,this.pl(t,i,n))}return s}}function Ei(t,i){if(null===t)return i;if(null===i)return t;return{ml:Math.min(t.ml,i.ml),bl:Math.max(t.bl,i.bl)}}class Ii{constructor(t){this.wl=t}X(t,i,n){this.wl.draw(t)}gl(t,i,n){var s,e;null===(e=(s=this.wl).drawBackground)||void 0===e||e.call(s,t)}}class Li{constructor(t){this.tr=null,this.wn=t}gt(){var t;const i=this.wn.renderer();if(null===i)return null;if((null===(t=this.tr)||void 0===t?void 0:t.Ml)===i)return this.tr.xl;const n=new Ii(i);return this.tr={Ml:i,xl:n},n}Sl(){var t,i,n;return null!==(n=null===(i=(t=this.wn).zOrder)||void 0===i?void 0:i.call(t))&&void 0!==n?n:"normal"}}function Ni(t){var i,n,s,e,r;return{Kt:t.text(),ki:t.coordinate(),Si:null===(i=t.fixedCoordinate)||void 0===i?void 0:i.call(t),O:t.textColor(),t:t.backColor(),yt:null===(s=null===(n=t.visible)||void 0===n?void 0:n.call(t))||void 0===s||s,hi:null===(r=null===(e=t.tickVisible)||void 0===e?void 0:e.call(t))||void 0===r||r}}class Fi{constructor(t,i){this.Wt=new it,this.kl=t,this.yl=i}gt(){return this.Wt.J(Object.assign({Hi:this.yl.Hi()},Ni(this.kl))),this.Wt}}class Wi extends J{constructor(t,i){super(),this.kl=t,this.Ii=i}Ei(t,i,n){const s=Ni(this.kl);n.t=s.t,t.O=s.O;const e=2/12*this.Ii.P();n.wi=e,n.gi=e,n.ki=s.ki,n.Si=s.Si,t.Kt=s.Kt,t.yt=s.yt,t.hi=s.hi}}class ji{constructor(t,i){this.Cl=null,this.Tl=null,this.Pl=null,this.Rl=null,this.Dl=null,this.Ol=t,this.jr=i}Bl(){return this.Ol}On(){var t,i;null===(i=(t=this.Ol).updateAllViews)||void 0===i||i.call(t)}Pn(){var t,i,n,s;const e=null!==(n=null===(i=(t=this.Ol).paneViews)||void 0===i?void 0:i.call(t))&&void 0!==n?n:[];if((null===(s=this.Cl)||void 0===s?void 0:s.Ml)===e)return this.Cl.xl;const r=e.map((t=>new Li(t)));return this.Cl={Ml:e,xl:r},r}Qi(){var t,i,n,s;const e=null!==(n=null===(i=(t=this.Ol).timeAxisViews)||void 0===i?void 0:i.call(t))&&void 0!==n?n:[];if((null===(s=this.Tl)||void 0===s?void 0:s.Ml)===e)return this.Tl.xl;const r=this.jr.$t().St(),h=e.map((t=>new Fi(t,r)));return this.Tl={Ml:e,xl:h},h}Rn(){var t,i,n,s;const e=null!==(n=null===(i=(t=this.Ol).priceAxisViews)||void 0===i?void 0:i.call(t))&&void 0!==n?n:[];if((null===(s=this.Pl)||void 0===s?void 0:s.Ml)===e)return this.Pl.xl;const r=this.jr.Dt(),h=e.map((t=>new Wi(t,r)));return this.Pl={Ml:e,xl:h},h}Vl(){var t,i,n,s;const e=null!==(n=null===(i=(t=this.Ol).priceAxisPaneViews)||void 0===i?void 0:i.call(t))&&void 0!==n?n:[];if((null===(s=this.Rl)||void 0===s?void 0:s.Ml)===e)return this.Rl.xl;const r=e.map((t=>new Li(t)));return this.Rl={Ml:e,xl:r},r}Al(){var t,i,n,s;const e=null!==(n=null===(i=(t=this.Ol).timeAxisPaneViews)||void 0===i?void 0:i.call(t))&&void 0!==n?n:[];if((null===(s=this.Dl)||void 0===s?void 0:s.Ml)===e)return this.Dl.xl;const r=e.map((t=>new Li(t)));return this.Dl={Ml:e,xl:r},r}zl(t,i){var n,s,e;return null!==(e=null===(s=(n=this.Ol).autoscaleInfo)||void 0===s?void 0:s.call(n,t,i))&&void 0!==e?e:null}wr(t,i){var n,s,e;return null!==(e=null===(s=(n=this.Ol).hitTest)||void 0===s?void 0:s.call(n,t,i))&&void 0!==e?e:null}}function Hi(t,i,n,s){t.forEach((t=>{i(t).forEach((t=>{t.Sl()===n&&s.push(t)}))}))}function $i(t){return t.Pn()}function Ui(t){return t.Vl()}function qi(t){return t.Al()}class Yi extends Di{constructor(t,i,n,s,e){super(t),this.Et=new zi,this.jh=new xi(this),this.El=[],this.Il=new si(this),this.Ll=null,this.Nl=null,this.Fl=[],this.Wl=[],this.jl=null,this.Hl=[],this.cn=i,this.$l=n;const r=new Si(this);this.rn=[r],this.Hh=new ti(r,this,t),"Area"!==n&&"Line"!==n&&"Baseline"!==n||(this.Ll=new ai(this)),this.Ul(),this.ql(e)}S(){null!==this.jl&&clearTimeout(this.jl)}mh(t){return this.cn.priceLineColor||t}Zr(t){const i={Xr:!0},n=this.Dt();if(this.$t().St().Ni()||n.Ni()||this.Et.Ni())return i;const s=this.$t().St().Xs(),e=this.Ct();if(null===s||null===e)return i;let r,h;if(t){const t=this.Et.sl();if(null===t)return i;r=t,h=t.ee}else{const t=this.Et.ll(s.ui(),-1);if(null===t)return i;if(r=this.Et.Gh(t.ee),null===r)return i;h=t.ee}const l=r.Ot[3],a=this.Us().$s(h,{Ot:r}),o=n.Rt(l,e.Ot);return{Xr:!1,_t:l,Kt:n.Fi(l,e.Ot),xh:n.Yl(l),Sh:n.Zl(l,e.Ot),O:a.ce,ki:o,ee:h}}Us(){return null!==this.Nl||(this.Nl=new Bi(this)),this.Nl}W(){return this.cn}$h(t){const i=t.priceScaleId;void 0!==i&&i!==this.cn.priceScaleId&&this.$t().Xl(this,i),T(this.cn,t),void 0!==t.priceFormat&&(this.Ul(),this.$t().Kl()),this.$t().Gl(this),this.$t().Jl(),this.wn.bt("options")}J(t,i){this.Et.J(t),this.Ql(),this.wn.bt("data"),this.dn.bt("data"),null!==this.Ll&&(i&&i.ta?this.Ll.$r():0===t.length&&this.Ll.Hr());const n=this.$t().dr(this);this.$t().ia(n),this.$t().Gl(this),this.$t().Jl(),this.$t().Uh()}na(t){this.Fl=t,this.Ql();const i=this.$t().dr(this);this.dn.bt("data"),this.$t().ia(i),this.$t().Gl(this),this.$t().Jl(),this.$t().Uh()}sa(){return this.Fl}dh(){return this.Wl}ea(t){const i=new Ri(this,t);return this.El.push(i),this.$t().Gl(this),i}ra(t){const i=this.El.indexOf(t);-1!==i&&this.El.splice(i,1),this.$t().Gl(this)}Qh(){return this.$l}Ct(){const t=this.ha();return null===t?null:{Ot:t.Ot[3],la:t.ot}}ha(){const t=this.$t().St().Xs();if(null===t)return null;const i=t.Bs();return this.Et.ll(i,1)}zn(){return this.Et}ph(t){const i=this.Et.Gh(t);return null===i?null:"Bar"===this.$l||"Candlestick"===this.$l||"Custom"===this.$l?{ge:i.Ot[0],Me:i.Ot[1],xe:i.Ot[2],Se:i.Ot[3]}:i.Ot[3]}aa(t){const i=[];Hi(this.Hl,$i,"top",i);const n=this.Ll;return null!==n&&n.yt()?(null===this.jl&&n.qr()&&(this.jl=setTimeout((()=>{this.jl=null,this.$t().oa()}),0)),n.Ur(),i.unshift(n),i):i}Pn(){const t=[];this._a()||t.push(this.Il),t.push(this.wn,this.jh,this.dn);const i=this.El.map((t=>t.qh()));return t.push(...i),Hi(this.Hl,$i,"normal",t),t}ua(){return this.ca($i,"bottom")}da(t){return this.ca(Ui,t)}fa(t){return this.ca(qi,t)}va(t,i){return this.Hl.map((n=>n.wr(t,i))).filter((t=>null!==t))}Ji(t){return[this.Hh,...this.El.map((t=>t.Yh()))]}Rn(t,i){if(i!==this.Yi&&!this._a())return[];const n=[...this.rn];for(const t of this.El)n.push(t.Zh());return this.Hl.forEach((t=>{n.push(...t.Rn())})),n}Qi(){const t=[];return this.Hl.forEach((i=>{t.push(...i.Qi())})),t}zl(t,i){if(void 0!==this.cn.autoscaleInfoProvider){const n=this.cn.autoscaleInfoProvider((()=>{const n=this.pa(t,i);return null===n?null:n.Vh()}));return Ci.Ah(n)}return this.pa(t,i)}ma(){return this.cn.priceFormat.minMove}ba(){return this.wa}On(){var t;this.wn.bt(),this.dn.bt();for(const t of this.rn)t.bt();for(const t of this.El)t.bt();this.jh.bt(),this.Il.bt(),null===(t=this.Ll)||void 0===t||t.bt(),this.Hl.forEach((t=>t.On()))}Dt(){return f(super.Dt())}kt(t){if(!(("Line"===this.$l||"Area"===this.$l||"Baseline"===this.$l)&&this.cn.crosshairMarkerVisible))return null;const i=this.Et.Gh(t);if(null===i)return null;return{_t:i.Ot[3],ht:this.ga(),Bt:this.Ma(),Pt:this.xa(),Tt:this.Sa(t)}}bh(){return this.cn.title}yt(){return this.cn.visible}ka(t){this.Hl.push(new ji(t,this))}ya(t){this.Hl=this.Hl.filter((i=>i.Bl()!==t))}Ca(){if(this.wn instanceof qt!=!1)return t=>this.wn.We(t)}Ta(){if(this.wn instanceof qt!=!1)return t=>this.wn.je(t)}_a(){return!ht(this.Dt().Pa())}pa(t,i){if(!R(t)||!R(i)||this.Et.Ni())return null;const n="Line"===this.$l||"Area"===this.$l||"Baseline"===this.$l||"Histogram"===this.$l?[3]:[2,1],s=this.Et.ol(t,i,n);let e=null!==s?new yi(s.ml,s.bl):null;if("Histogram"===this.Qh()){const t=this.cn.base,i=new yi(t,t);e=null!==e?e.ts(i):i}let r=this.dn.uh();return this.Hl.forEach((n=>{const s=n.zl(t,i);if(null==s?void 0:s.priceRange){const t=new yi(s.priceRange.minValue,s.priceRange.maxValue);e=null!==e?e.ts(t):t}var h,l,a,o;(null==s?void 0:s.margins)&&(h=r,l=s.margins,r={above:Math.max(null!==(a=null==h?void 0:h.above)&&void 0!==a?a:0,l.above),below:Math.max(null!==(o=null==h?void 0:h.below)&&void 0!==o?o:0,l.below)})})),new Ci(e,r)}ga(){switch(this.$l){case"Line":case"Area":case"Baseline":return this.cn.crosshairMarkerRadius}return 0}Ma(){switch(this.$l){case"Line":case"Area":case"Baseline":{const t=this.cn.crosshairMarkerBorderColor;if(0!==t.length)return t}}return null}xa(){switch(this.$l){case"Line":case"Area":case"Baseline":return this.cn.crosshairMarkerBorderWidth}return 0}Sa(t){switch(this.$l){case"Line":case"Area":case"Baseline":{const t=this.cn.crosshairMarkerBackgroundColor;if(0!==t.length)return t}}return this.Us().$s(t).ce}Ul(){switch(this.cn.priceFormat.type){case"custom":this.wa={format:this.cn.priceFormat.formatter};break;case"volume":this.wa=new ct(this.cn.priceFormat.precision);break;case"percent":this.wa=new ut(this.cn.priceFormat.precision);break;default:{const t=Math.pow(10,this.cn.priceFormat.precision);this.wa=new _t(t,this.cn.priceFormat.minMove*t)}}null!==this.Yi&&this.Yi.Ra()}Ql(){const t=this.$t().St();if(!t.Da()||this.Et.Ni())return void(this.Wl=[]);const i=f(this.Et.el());this.Wl=this.Fl.map(((n,s)=>{const e=f(t.Oa(n.time,!0)),r=e<i?1:-1;return{time:f(this.Et.ll(e,r)).ee,position:n.position,shape:n.shape,color:n.color,id:n.id,th:s,text:n.text,size:n.size,originalTime:n.originalTime}}))}ql(t){switch(this.dn=new Mi(this,this.$t()),this.$l){case"Bar":this.wn=new Nt(this,this.$t());break;case"Candlestick":this.wn=new $t(this,this.$t());break;case"Line":this.wn=new Kt(this,this.$t());break;case"Custom":this.wn=new qt(this,this.$t(),d(t));break;case"Area":this.wn=new Et(this,this.$t());break;case"Baseline":this.wn=new jt(this,this.$t());break;case"Histogram":this.wn=new Xt(this,this.$t());break;default:throw Error("Unknown chart style assigned: "+this.$l)}}ca(t,i){const n=[];return Hi(this.Hl,t,i,n),n}}class Zi{constructor(t){this.cn=t}Ba(t,i,n){let s=t;if(0===this.cn.mode)return s;const e=n.vn(),r=e.Ct();if(null===r)return s;const h=e.Rt(t,r),l=n.Va().filter((t=>t instanceof Yi)).reduce(((t,s)=>{if(n.vr(s)||!s.yt())return t;const e=s.Dt(),r=s.zn();if(e.Ni()||!r.Kr(i))return t;const h=r.Gh(i);if(null===h)return t;const l=v(s.Ct());return t.concat([e.Rt(h.Ot[3],l.Ot)])}),[]);if(0===l.length)return s;l.sort(((t,i)=>Math.abs(t-h)-Math.abs(i-h)));const a=l[0];return s=e.pn(a,r),s}}class Xi extends N{constructor(){super(...arguments),this.Et=null}J(t){this.Et=t}K({context:t,bitmapSize:i,horizontalPixelRatio:n,verticalPixelRatio:s}){if(null===this.Et)return;const e=Math.max(1,Math.floor(n));t.lineWidth=e,function(t,i){t.save(),t.lineWidth%2&&t.translate(.5,.5),i(),t.restore()}(t,(()=>{const r=f(this.Et);if(r.Aa){t.strokeStyle=r.za,_(t,r.Ea),t.beginPath();for(const s of r.Ia){const r=Math.round(s.La*n);t.moveTo(r,-e),t.lineTo(r,i.height+e)}t.stroke()}if(r.Na){t.strokeStyle=r.Fa,_(t,r.Wa),t.beginPath();for(const n of r.ja){const r=Math.round(n.La*s);t.moveTo(-e,r),t.lineTo(i.width+e,r)}t.stroke()}}))}}class Ki{constructor(t){this.Wt=new Xi,this.ft=!0,this.tn=t}bt(){this.ft=!0}gt(){if(this.ft){const t=this.tn.$t().W().grid,i={Na:t.horzLines.visible,Aa:t.vertLines.visible,Fa:t.horzLines.color,za:t.vertLines.color,Wa:t.horzLines.style,Ea:t.vertLines.style,ja:this.tn.vn().Ha(),Ia:(this.tn.$t().St().Ha()||[]).map((t=>({La:t.coord})))};this.Wt.J(i),this.ft=!1}return this.Wt}}class Gi{constructor(t){this.wn=new Ki(t)}qh(){return this.wn}}const Ji={$a:4,Ua:1e-4};function Qi(t,i){const n=100*(t-i)/i;return i<0?-n:n}function tn(t,i){const n=Qi(t.Ph(),i),s=Qi(t.Rh(),i);return new yi(n,s)}function nn(t,i){const n=100*(t-i)/i+100;return i<0?-n:n}function sn(t,i){const n=nn(t.Ph(),i),s=nn(t.Rh(),i);return new yi(n,s)}function en(t,i){const n=Math.abs(t);if(n<1e-15)return 0;const s=Math.log10(n+i.Ua)+i.$a;return t<0?-s:s}function rn(t,i){const n=Math.abs(t);if(n<1e-15)return 0;const s=Math.pow(10,n-i.$a)-i.Ua;return t<0?-s:s}function hn(t,i){if(null===t)return null;const n=en(t.Ph(),i),s=en(t.Rh(),i);return new yi(n,s)}function ln(t,i){if(null===t)return null;const n=rn(t.Ph(),i),s=rn(t.Rh(),i);return new yi(n,s)}function an(t){if(null===t)return Ji;const i=Math.abs(t.Rh()-t.Ph());if(i>=1||i<1e-15)return Ji;const n=Math.ceil(Math.abs(Math.log10(i))),s=Ji.$a+n;return{$a:s,Ua:1/Math.pow(10,s)}}class on{constructor(t,i){if(this.qa=t,this.Ya=i,function(t){if(t<0)return!1;for(let i=t;i>1;i/=10)if(i%10!=0)return!1;return!0}(this.qa))this.Za=[2,2.5,2];else{this.Za=[];for(let t=this.qa;1!==t;){if(t%2==0)this.Za.push(2),t/=2;else{if(t%5!=0)throw new Error("unexpected base");this.Za.push(2,2.5),t/=5}if(this.Za.length>100)throw new Error("something wrong with base")}}}Xa(t,i,n){const s=0===this.qa?0:1/this.qa;let e=Math.pow(10,Math.max(0,Math.ceil(Math.log10(t-i)))),r=0,h=this.Ya[0];for(;;){const t=Mt(e,s,1e-14)&&e>s+1e-14,i=Mt(e,n*h,1e-14),l=Mt(e,1,1e-14);if(!(t&&i&&l))break;e/=h,h=this.Ya[++r%this.Ya.length]}if(e<=s+1e-14&&(e=s),e=Math.max(1,e),this.Za.length>0&&(l=e,a=1,o=1e-14,Math.abs(l-a)<o))for(r=0,h=this.Za[0];Mt(e,n*h,1e-14)&&e>s+1e-14;)e/=h,h=this.Za[++r%this.Za.length];var l,a,o;return e}}class _n{constructor(t,i,n,s){this.Ka=[],this.Ii=t,this.qa=i,this.Ga=n,this.Ja=s}Xa(t,i){if(t<i)throw new Error("high < low");const n=this.Ii.At(),s=(t-i)*this.Qa()/n,e=new on(this.qa,[2,2.5,2]),r=new on(this.qa,[2,2,2.5]),h=new on(this.qa,[2.5,2,2]),l=[];return l.push(e.Xa(t,i,s),r.Xa(t,i,s),h.Xa(t,i,s)),function(t){if(t.length<1)throw Error("array is empty");let i=t[0];for(let n=1;n<t.length;++n)t[n]<i&&(i=t[n]);return i}(l)}io(){const t=this.Ii,i=t.Ct();if(null===i)return void(this.Ka=[]);const n=t.At(),s=this.Ga(n-1,i),e=this.Ga(0,i),r=this.Ii.W().entireTextOnly?this.no()/2:0,h=r,l=n-1-r,a=Math.max(s,e),o=Math.min(s,e);if(a===o)return void(this.Ka=[]);let _=this.Xa(a,o),u=a%_;u+=u<0?_:0;const c=a>=o?1:-1;let d=null,f=0;for(let n=a-u;n>o;n-=_){const s=this.Ja(n,i,!0);null!==d&&Math.abs(s-d)<this.Qa()||(s<h||s>l||(f<this.Ka.length?(this.Ka[f].La=s,this.Ka[f].so=t.eo(n)):this.Ka.push({La:s,so:t.eo(n)}),f++,d=s,t.ro()&&(_=this.Xa(n*c,o))))}this.Ka.length=f}Ha(){return this.Ka}no(){return this.Ii.P()}Qa(){return Math.ceil(2.5*this.no())}}function un(t){return t.slice().sort(((t,i)=>f(t.Xi())-f(i.Xi())))}var cn;!function(t){t[t.Normal=0]="Normal",t[t.Logarithmic=1]="Logarithmic",t[t.Percentage=2]="Percentage",t[t.IndexedTo100=3]="IndexedTo100"}(cn||(cn={}));const dn=new ut,fn=new _t(100,1);class vn{constructor(t,i,n,s){this.ho=0,this.lo=null,this.zh=null,this.ao=null,this.oo={_o:!1,uo:null},this.co=0,this.do=0,this.fo=new C,this.vo=new C,this.po=[],this.mo=null,this.bo=null,this.wo=null,this.Mo=null,this.wa=fn,this.xo=an(null),this.So=t,this.cn=i,this.ko=n,this.yo=s,this.Co=new _n(this,100,this.To.bind(this),this.Po.bind(this))}Pa(){return this.So}W(){return this.cn}$h(t){if(T(this.cn,t),this.Ra(),void 0!==t.mode&&this.Ro({Cr:t.mode}),void 0!==t.scaleMargins){const i=d(t.scaleMargins.top),n=d(t.scaleMargins.bottom);if(i<0||i>1)throw new Error(`Invalid top margin - expect value between 0 and 1, given=${i}`);if(n<0||n>1)throw new Error(`Invalid bottom margin - expect value between 0 and 1, given=${n}`);if(i+n>1)throw new Error(`Invalid margins - sum of margins must be less than 1, given=${i+n}`);this.Do(),this.bo=null}}Oo(){return this.cn.autoScale}ro(){return 1===this.cn.mode}Mh(){return 2===this.cn.mode}Bo(){return 3===this.cn.mode}Cr(){return{Wn:this.cn.autoScale,Vo:this.cn.invertScale,Cr:this.cn.mode}}Ro(t){const i=this.Cr();let n=null;void 0!==t.Wn&&(this.cn.autoScale=t.Wn),void 0!==t.Cr&&(this.cn.mode=t.Cr,2!==t.Cr&&3!==t.Cr||(this.cn.autoScale=!0),this.oo._o=!1),1===i.Cr&&t.Cr!==i.Cr&&(!function(t,i){if(null===t)return!1;const n=rn(t.Ph(),i),s=rn(t.Rh(),i);return isFinite(n)&&isFinite(s)}(this.zh,this.xo)?this.cn.autoScale=!0:(n=ln(this.zh,this.xo),null!==n&&this.Ao(n))),1===t.Cr&&t.Cr!==i.Cr&&(n=hn(this.zh,this.xo),null!==n&&this.Ao(n));const s=i.Cr!==this.cn.mode;s&&(2===i.Cr||this.Mh())&&this.Ra(),s&&(3===i.Cr||this.Bo())&&this.Ra(),void 0!==t.Vo&&i.Vo!==t.Vo&&(this.cn.invertScale=t.Vo,this.zo()),this.vo.m(i,this.Cr())}Eo(){return this.vo}P(){return this.ko.fontSize}At(){return this.ho}Io(t){this.ho!==t&&(this.ho=t,this.Do(),this.bo=null)}Lo(){if(this.lo)return this.lo;const t=this.At()-this.No()-this.Fo();return this.lo=t,t}Ih(){return this.Wo(),this.zh}Ao(t,i){const n=this.zh;(i||null===n&&null!==t||null!==n&&!n.Ch(t))&&(this.bo=null,this.zh=t)}Ni(){return this.Wo(),0===this.ho||!this.zh||this.zh.Ni()}jo(t){return this.Vo()?t:this.At()-1-t}Rt(t,i){return this.Mh()?t=Qi(t,i):this.Bo()&&(t=nn(t,i)),this.Po(t,i)}te(t,i,n){this.Wo();const s=this.Fo(),e=f(this.Ih()),r=e.Ph(),h=e.Rh(),l=this.Lo()-1,a=this.Vo(),o=l/(h-r),_=void 0===n?0:n.from,u=void 0===n?t.length:n.to,c=this.Ho();for(let n=_;n<u;n++){const e=t[n],h=e._t;if(isNaN(h))continue;let l=h;null!==c&&(l=c(e._t,i));const _=s+o*(l-r),u=a?_:this.ho-1-_;e.st=u}}be(t,i,n){this.Wo();const s=this.Fo(),e=f(this.Ih()),r=e.Ph(),h=e.Rh(),l=this.Lo()-1,a=this.Vo(),o=l/(h-r),_=void 0===n?0:n.from,u=void 0===n?t.length:n.to,c=this.Ho();for(let n=_;n<u;n++){const e=t[n];let h=e.ge,l=e.Me,_=e.xe,u=e.Se;null!==c&&(h=c(e.ge,i),l=c(e.Me,i),_=c(e.xe,i),u=c(e.Se,i));let d=s+o*(h-r),f=a?d:this.ho-1-d;e.pe=f,d=s+o*(l-r),f=a?d:this.ho-1-d,e.de=f,d=s+o*(_-r),f=a?d:this.ho-1-d,e.fe=f,d=s+o*(u-r),f=a?d:this.ho-1-d,e.me=f}}pn(t,i){const n=this.To(t,i);return this.$o(n,i)}$o(t,i){let n=t;return this.Mh()?n=function(t,i){return i<0&&(t=-t),t/100*i+i}(n,i):this.Bo()&&(n=function(t,i){return t-=100,i<0&&(t=-t),t/100*i+i}(n,i)),n}Va(){return this.po}Uo(){if(this.mo)return this.mo;let t=[];for(let i=0;i<this.po.length;i++){const n=this.po[i];null===n.Xi()&&n.Ki(i+1),t.push(n)}return t=un(t),this.mo=t,this.mo}qo(t){-1===this.po.indexOf(t)&&(this.po.push(t),this.Ra(),this.Yo())}Zo(t){const i=this.po.indexOf(t);if(-1===i)throw new Error("source is not attached to scale");this.po.splice(i,1),0===this.po.length&&(this.Ro({Wn:!0}),this.Ao(null)),this.Ra(),this.Yo()}Ct(){let t=null;for(const i of this.po){const n=i.Ct();null!==n&&((null===t||n.la<t.la)&&(t=n))}return null===t?null:t.Ot}Vo(){return this.cn.invertScale}Ha(){const t=null===this.Ct();if(null!==this.bo&&(t||this.bo.Xo===t))return this.bo.Ha;this.Co.io();const i=this.Co.Ha();return this.bo={Ha:i,Xo:t},this.fo.m(),i}Ko(){return this.fo}Go(t){this.Mh()||this.Bo()||null===this.wo&&null===this.ao&&(this.Ni()||(this.wo=this.ho-t,this.ao=f(this.Ih()).Th()))}Jo(t){if(this.Mh()||this.Bo())return;if(null===this.wo)return;this.Ro({Wn:!1}),(t=this.ho-t)<0&&(t=0);let i=(this.wo+.2*(this.ho-1))/(t+.2*(this.ho-1));const n=f(this.ao).Th();i=Math.max(i,.1),n.Oh(i),this.Ao(n)}Qo(){this.Mh()||this.Bo()||(this.wo=null,this.ao=null)}t_(t){this.Oo()||null===this.Mo&&null===this.ao&&(this.Ni()||(this.Mo=t,this.ao=f(this.Ih()).Th()))}i_(t){if(this.Oo())return;if(null===this.Mo)return;const i=f(this.Ih()).Dh()/(this.Lo()-1);let n=t-this.Mo;this.Vo()&&(n*=-1);const s=n*i,e=f(this.ao).Th();e.Bh(s),this.Ao(e,!0),this.bo=null}n_(){this.Oo()||null!==this.Mo&&(this.Mo=null,this.ao=null)}ba(){return this.wa||this.Ra(),this.wa}Fi(t,i){switch(this.cn.mode){case 2:return this.s_(Qi(t,i));case 3:return this.ba().format(nn(t,i));default:return this.Wh(t)}}eo(t){switch(this.cn.mode){case 2:return this.s_(t);case 3:return this.ba().format(t);default:return this.Wh(t)}}Yl(t){return this.Wh(t,f(this.e_()).ba())}Zl(t,i){return t=Qi(t,i),this.s_(t,dn)}r_(){return this.po}h_(t){this.oo={uo:t,_o:!1}}On(){this.po.forEach((t=>t.On()))}Ra(){this.bo=null;const t=this.e_();let i=100;null!==t&&(i=Math.round(1/t.ma())),this.wa=fn,this.Mh()?(this.wa=dn,i=100):this.Bo()?(this.wa=new _t(100,1),i=100):null!==t&&(this.wa=t.ba()),this.Co=new _n(this,i,this.To.bind(this),this.Po.bind(this)),this.Co.io()}Yo(){this.mo=null}e_(){return this.po[0]||null}No(){return this.Vo()?this.cn.scaleMargins.bottom*this.At()+this.do:this.cn.scaleMargins.top*this.At()+this.co}Fo(){return this.Vo()?this.cn.scaleMargins.top*this.At()+this.co:this.cn.scaleMargins.bottom*this.At()+this.do}Wo(){this.oo._o||(this.oo._o=!0,this.l_())}Do(){this.lo=null}Po(t,i){if(this.Wo(),this.Ni())return 0;t=this.ro()&&t?en(t,this.xo):t;const n=f(this.Ih()),s=this.Fo()+(this.Lo()-1)*(t-n.Ph())/n.Dh();return this.jo(s)}To(t,i){if(this.Wo(),this.Ni())return 0;const n=this.jo(t),s=f(this.Ih()),e=s.Ph()+s.Dh()*((n-this.Fo())/(this.Lo()-1));return this.ro()?rn(e,this.xo):e}zo(){this.bo=null,this.Co.io()}l_(){const t=this.oo.uo;if(null===t)return;let i=null;const n=this.r_();let s=0,e=0;for(const r of n){if(!r.yt())continue;const n=r.Ct();if(null===n)continue;const h=r.zl(t.Bs(),t.ui());let l=h&&h.Ih();if(null!==l){switch(this.cn.mode){case 1:l=hn(l,this.xo);break;case 2:l=tn(l,n.Ot);break;case 3:l=sn(l,n.Ot)}if(i=null===i?l:i.ts(f(l)),null!==h){const t=h.Lh();null!==t&&(s=Math.max(s,t.above),e=Math.max(e,t.below))}}}if(s===this.co&&e===this.do||(this.co=s,this.do=e,this.bo=null,this.Do()),null!==i){if(i.Ph()===i.Rh()){const t=this.e_(),n=5*(null===t||this.Mh()||this.Bo()?1:t.ma());this.ro()&&(i=ln(i,this.xo)),i=new yi(i.Ph()-n,i.Rh()+n),this.ro()&&(i=hn(i,this.xo))}if(this.ro()){const t=ln(i,this.xo),n=an(t);if(r=n,h=this.xo,r.$a!==h.$a||r.Ua!==h.Ua){const s=null!==this.ao?ln(this.ao,this.xo):null;this.xo=n,i=hn(t,n),null!==s&&(this.ao=hn(s,n))}}this.Ao(i)}else null===this.zh&&(this.Ao(new yi(-.5,.5)),this.xo=an(null));var r,h;this.oo._o=!0}Ho(){return this.Mh()?Qi:this.Bo()?nn:this.ro()?t=>en(t,this.xo):null}a_(t,i,n){return void 0===i?(void 0===n&&(n=this.ba()),n.format(t)):i(t)}Wh(t,i){return this.a_(t,this.yo.priceFormatter,i)}s_(t,i){return this.a_(t,this.yo.percentageFormatter,i)}}class pn{constructor(t,i){this.po=[],this.o_=new Map,this.ho=0,this.__=0,this.u_=1e3,this.mo=null,this.c_=new C,this.yl=t,this.$i=i,this.d_=new Gi(this);const n=i.W();this.f_=this.v_("left",n.leftPriceScale),this.p_=this.v_("right",n.rightPriceScale),this.f_.Eo().l(this.m_.bind(this,this.f_),this),this.p_.Eo().l(this.m_.bind(this,this.p_),this),this.b_(n)}b_(t){if(t.leftPriceScale&&this.f_.$h(t.leftPriceScale),t.rightPriceScale&&this.p_.$h(t.rightPriceScale),t.localization&&(this.f_.Ra(),this.p_.Ra()),t.overlayPriceScales){const i=Array.from(this.o_.values());for(const n of i){const i=f(n[0].Dt());i.$h(t.overlayPriceScales),t.localization&&i.Ra()}}}w_(t){switch(t){case"left":return this.f_;case"right":return this.p_}return this.o_.has(t)?d(this.o_.get(t))[0].Dt():null}S(){this.$t().g_().p(this),this.f_.Eo().p(this),this.p_.Eo().p(this),this.po.forEach((t=>{t.S&&t.S()})),this.c_.m()}M_(){return this.u_}x_(t){this.u_=t}$t(){return this.$i}Hi(){return this.__}At(){return this.ho}S_(t){this.__=t,this.k_()}Io(t){this.ho=t,this.f_.Io(t),this.p_.Io(t),this.po.forEach((i=>{if(this.vr(i)){const n=i.Dt();null!==n&&n.Io(t)}})),this.k_()}Va(){return this.po}vr(t){const i=t.Dt();return null===i||this.f_!==i&&this.p_!==i}qo(t,i,n){const s=void 0!==n?n:this.C_().y_+1;this.T_(t,i,s)}Zo(t){const i=this.po.indexOf(t);c(-1!==i,"removeDataSource: invalid data source"),this.po.splice(i,1);const n=f(t.Dt()).Pa();if(this.o_.has(n)){const i=d(this.o_.get(n)),s=i.indexOf(t);-1!==s&&(i.splice(s,1),0===i.length&&this.o_.delete(n))}const s=t.Dt();s&&s.Va().indexOf(t)>=0&&s.Zo(t),null!==s&&(s.Yo(),this.P_(s)),this.mo=null}mr(t){return t===this.f_?"left":t===this.p_?"right":"overlay"}R_(){return this.f_}D_(){return this.p_}O_(t,i){t.Go(i)}B_(t,i){t.Jo(i),this.k_()}V_(t){t.Qo()}A_(t,i){t.t_(i)}z_(t,i){t.i_(i),this.k_()}E_(t){t.n_()}k_(){this.po.forEach((t=>{t.On()}))}vn(){let t=null;return this.$i.W().rightPriceScale.visible&&0!==this.p_.Va().length?t=this.p_:this.$i.W().leftPriceScale.visible&&0!==this.f_.Va().length?t=this.f_:0!==this.po.length&&(t=this.po[0].Dt()),null===t&&(t=this.p_),t}pr(){let t=null;return this.$i.W().rightPriceScale.visible?t=this.p_:this.$i.W().leftPriceScale.visible&&(t=this.f_),t}P_(t){null!==t&&t.Oo()&&this.I_(t)}L_(t){const i=this.yl.Xs();t.Ro({Wn:!0}),null!==i&&t.h_(i),this.k_()}N_(){this.I_(this.f_),this.I_(this.p_)}F_(){this.P_(this.f_),this.P_(this.p_),this.po.forEach((t=>{this.vr(t)&&this.P_(t.Dt())})),this.k_(),this.$i.Uh()}Uo(){return null===this.mo&&(this.mo=un(this.po)),this.mo}W_(){return this.c_}j_(){return this.d_}I_(t){const i=t.r_();if(i&&i.length>0&&!this.yl.Ni()){const i=this.yl.Xs();null!==i&&t.h_(i)}t.On()}C_(){const t=this.Uo();if(0===t.length)return{H_:0,y_:0};let i=0,n=0;for(let s=0;s<t.length;s++){const e=t[s].Xi();null!==e&&(e<i&&(i=e),e>n&&(n=e))}return{H_:i,y_:n}}T_(t,i,n){let s=this.w_(i);if(null===s&&(s=this.v_(i,this.$i.W().overlayPriceScales)),this.po.push(t),!ht(i)){const n=this.o_.get(i)||[];n.push(t),this.o_.set(i,n)}s.qo(t),t.Gi(s),t.Ki(n),this.P_(s),this.mo=null}m_(t,i,n){i.Cr!==n.Cr&&this.I_(t)}v_(t,i){const n=Object.assign({visible:!0,autoScale:!0},B(i)),s=new vn(t,n,this.$i.W().layout,this.$i.W().localization);return s.Io(this.At()),s}}class mn{constructor(t,i,n=50){this.Ke=0,this.Ge=1,this.Je=1,this.tr=new Map,this.Qe=new Map,this.U_=t,this.q_=i,this.ir=n}Y_(t){const i=t.time,n=this.q_.cacheKey(i),s=this.tr.get(n);if(void 0!==s)return s.Z_;if(this.Ke===this.ir){const t=this.Qe.get(this.Je);this.Qe.delete(this.Je),this.tr.delete(d(t)),this.Je++,this.Ke--}const e=this.U_(t);return this.tr.set(n,{Z_:e,rr:this.Ge}),this.Qe.set(this.Ge,n),this.Ke++,this.Ge++,e}}class bn{constructor(t,i){c(t<=i,"right should be >= left"),this.X_=t,this.K_=i}Bs(){return this.X_}ui(){return this.K_}G_(){return this.K_-this.X_+1}Kr(t){return this.X_<=t&&t<=this.K_}Ch(t){return this.X_===t.Bs()&&this.K_===t.ui()}}function wn(t,i){return null===t||null===i?t===i:t.Ch(i)}class gn{constructor(){this.J_=new Map,this.tr=null,this.Q_=!1}tu(t){this.Q_=t,this.tr=null}iu(t,i){this.nu(i),this.tr=null;for(let n=i;n<t.length;++n){const i=t[n];let s=this.J_.get(i.timeWeight);void 0===s&&(s=[],this.J_.set(i.timeWeight,s)),s.push({index:n,time:i.time,weight:i.timeWeight,originalTime:i.originalTime})}}su(t,i){const n=Math.ceil(i/t);return null!==this.tr&&this.tr.eu===n||(this.tr={Ha:this.ru(n),eu:n}),this.tr.Ha}nu(t){if(0===t)return void this.J_.clear();const i=[];this.J_.forEach(((n,s)=>{t<=n[0].index?i.push(s):n.splice(Rt(n,t,(i=>i.index<t)),1/0)}));for(const t of i)this.J_.delete(t)}ru(t){let i=[];for(const n of Array.from(this.J_.keys()).sort(((t,i)=>i-t))){if(!this.J_.get(n))continue;const s=i;i=[];const e=s.length;let r=0;const h=d(this.J_.get(n)),l=h.length;let a=1/0,o=-1/0;for(let n=0;n<l;n++){const l=h[n],_=l.index;for(;r<e;){const t=s[r],n=t.index;if(!(n<_)){a=n;break}r++,i.push(t),o=n,a=1/0}if(a-_>=t&&_-o>=t)i.push(l),o=_;else if(this.Q_)return s}for(;r<e;r++)i.push(s[r])}return i}}class Mn{constructor(t){this.hu=t}lu(){return null===this.hu?null:new bn(Math.floor(this.hu.Bs()),Math.ceil(this.hu.ui()))}au(){return this.hu}static ou(){return new Mn(null)}}function xn(t,i){return t.weight>i.weight?t:i}class Sn{constructor(t,i,n,s){this.__=0,this._u=null,this.uu=[],this.Mo=null,this.wo=null,this.cu=new gn,this.du=new Map,this.fu=Mn.ou(),this.vu=!0,this.pu=new C,this.mu=new C,this.bu=new C,this.wu=null,this.gu=null,this.Mu=[],this.cn=i,this.yo=n,this.xu=i.rightOffset,this.Su=i.barSpacing,this.$i=t,this.q_=s,this.ku(),this.cu.tu(i.uniformDistribution)}W(){return this.cn}yu(t){T(this.yo,t),this.Cu(),this.ku()}$h(t,i){var n;T(this.cn,t),this.cn.fixLeftEdge&&this.Tu(),this.cn.fixRightEdge&&this.Pu(),void 0!==t.barSpacing&&this.$i.Gn(t.barSpacing),void 0!==t.rightOffset&&this.$i.Jn(t.rightOffset),void 0!==t.minBarSpacing&&this.$i.Gn(null!==(n=t.barSpacing)&&void 0!==n?n:this.Su),this.Cu(),this.ku(),this.bu.m()}mn(t){var i,n;return null!==(n=null===(i=this.uu[t])||void 0===i?void 0:i.time)&&void 0!==n?n:null}Ui(t){var i;return null!==(i=this.uu[t])&&void 0!==i?i:null}Oa(t,i){if(this.uu.length<1)return null;if(this.q_.key(t)>this.q_.key(this.uu[this.uu.length-1].time))return i?this.uu.length-1:null;const n=Rt(this.uu,this.q_.key(t),((t,i)=>this.q_.key(t.time)<i));return this.q_.key(t)<this.q_.key(this.uu[n].time)?i?n:null:n}Ni(){return 0===this.__||0===this.uu.length||null===this._u}Da(){return this.uu.length>0}Xs(){return this.Ru(),this.fu.lu()}Du(){return this.Ru(),this.fu.au()}Ou(){const t=this.Xs();if(null===t)return null;const i={from:t.Bs(),to:t.ui()};return this.Bu(i)}Bu(t){const i=Math.round(t.from),n=Math.round(t.to),s=f(this.Vu()),e=f(this.Au());return{from:f(this.Ui(Math.max(s,i))),to:f(this.Ui(Math.min(e,n)))}}zu(t){return{from:f(this.Oa(t.from,!0)),to:f(this.Oa(t.to,!0))}}Hi(){return this.__}S_(t){if(!isFinite(t)||t<=0)return;if(this.__===t)return;const i=this.Du(),n=this.__;if(this.__=t,this.vu=!0,this.cn.lockVisibleTimeRangeOnResize&&0!==n){const i=this.Su*t/n;this.Su=i}if(this.cn.fixLeftEdge&&null!==i&&i.Bs()<=0){const i=n-t;this.xu-=Math.round(i/this.Su)+1,this.vu=!0}this.Eu(),this.Iu()}zt(t){if(this.Ni()||!R(t))return 0;const i=this.Lu()+this.xu-t;return this.__-(i+.5)*this.Su-1}Qs(t,i){const n=this.Lu(),s=void 0===i?0:i.from,e=void 0===i?t.length:i.to;for(let i=s;i<e;i++){const s=t[i].ot,e=n+this.xu-s,r=this.__-(e+.5)*this.Su-1;t[i].nt=r}}Nu(t){return Math.ceil(this.Fu(t))}Jn(t){this.vu=!0,this.xu=t,this.Iu(),this.$i.Wu(),this.$i.Uh()}le(){return this.Su}Gn(t){this.ju(t),this.Iu(),this.$i.Wu(),this.$i.Uh()}Hu(){return this.xu}Ha(){if(this.Ni())return null;if(null!==this.gu)return this.gu;const t=this.Su,i=5*(this.$i.W().layout.fontSize+4)/8*(this.cn.tickMarkMaxCharacterLength||8),n=Math.round(i/t),s=f(this.Xs()),e=Math.max(s.Bs(),s.Bs()-n),r=Math.max(s.ui(),s.ui()-n),h=this.cu.su(t,i),l=this.Vu()+n,a=this.Au()-n,o=this.$u(),_=this.cn.fixLeftEdge||o,u=this.cn.fixRightEdge||o;let c=0;for(const t of h){if(!(e<=t.index&&t.index<=r))continue;let n;c<this.Mu.length?(n=this.Mu[c],n.coord=this.zt(t.index),n.label=this.Uu(t),n.weight=t.weight):(n={needAlignCoordinate:!1,coord:this.zt(t.index),label:this.Uu(t),weight:t.weight},this.Mu.push(n)),this.Su>i/2&&!o?n.needAlignCoordinate=!1:n.needAlignCoordinate=_&&t.index<=l||u&&t.index>=a,c++}return this.Mu.length=c,this.gu=this.Mu,this.Mu}qu(){this.vu=!0,this.Gn(this.cn.barSpacing),this.Jn(this.cn.rightOffset)}Yu(t){this.vu=!0,this._u=t,this.Iu(),this.Tu()}Zu(t,i){const n=this.Fu(t),s=this.le(),e=s+i*(s/10);this.Gn(e),this.cn.rightBarStaysOnScroll||this.Jn(this.Hu()+(n-this.Fu(t)))}Go(t){this.Mo&&this.n_(),null===this.wo&&null===this.wu&&(this.Ni()||(this.wo=t,this.Xu()))}Jo(t){if(null===this.wu)return;const i=gt(this.__-t,0,this.__),n=gt(this.__-f(this.wo),0,this.__);0!==i&&0!==n&&this.Gn(this.wu.le*i/n)}Qo(){null!==this.wo&&(this.wo=null,this.Ku())}t_(t){null===this.Mo&&null===this.wu&&(this.Ni()||(this.Mo=t,this.Xu()))}i_(t){if(null===this.Mo)return;const i=(this.Mo-t)/this.le();this.xu=f(this.wu).Hu+i,this.vu=!0,this.Iu()}n_(){null!==this.Mo&&(this.Mo=null,this.Ku())}Gu(){this.Ju(this.cn.rightOffset)}Ju(t,i=400){if(!isFinite(t))throw new RangeError("offset is required and must be finite number");if(!isFinite(i)||i<=0)throw new RangeError("animationDuration (optional) must be finite positive number");const n=this.xu,s=performance.now();this.$i.Zn({Qu:t=>(t-s)/i>=1,tc:e=>{const r=(e-s)/i;return r>=1?t:n+(t-n)*r}})}bt(t,i){this.vu=!0,this.uu=t,this.cu.iu(t,i),this.Iu()}nc(){return this.pu}sc(){return this.mu}ec(){return this.bu}Lu(){return this._u||0}rc(t){const i=t.G_();this.ju(this.__/i),this.xu=t.ui()-this.Lu(),this.Iu(),this.vu=!0,this.$i.Wu(),this.$i.Uh()}hc(){const t=this.Vu(),i=this.Au();null!==t&&null!==i&&this.rc(new bn(t,i+this.cn.rightOffset))}lc(t){const i=new bn(t.from,t.to);this.rc(i)}qi(t){return void 0!==this.yo.timeFormatter?this.yo.timeFormatter(t.originalTime):this.q_.formatHorzItem(t.time)}$u(){const{handleScroll:t,handleScale:i}=this.$i.W();return!(t.horzTouchDrag||t.mouseWheel||t.pressedMouseMove||t.vertTouchDrag||i.axisDoubleClickReset.time||i.axisPressedMouseMove.time||i.mouseWheel||i.pinch)}Vu(){return 0===this.uu.length?null:0}Au(){return 0===this.uu.length?null:this.uu.length-1}ac(t){return(this.__-1-t)/this.Su}Fu(t){const i=this.ac(t),n=this.Lu()+this.xu-i;return Math.round(1e6*n)/1e6}ju(t){const i=this.Su;this.Su=t,this.Eu(),i!==this.Su&&(this.vu=!0,this.oc())}Ru(){if(!this.vu)return;if(this.vu=!1,this.Ni())return void this._c(Mn.ou());const t=this.Lu(),i=this.__/this.Su,n=this.xu+t,s=new bn(n-i+1,n);this._c(new Mn(s))}Eu(){const t=this.uc();if(this.Su<t&&(this.Su=t,this.vu=!0),0!==this.__){const t=.5*this.__;this.Su>t&&(this.Su=t,this.vu=!0)}}uc(){return this.cn.fixLeftEdge&&this.cn.fixRightEdge&&0!==this.uu.length?this.__/this.uu.length:this.cn.minBarSpacing}Iu(){const t=this.cc();null!==t&&this.xu<t&&(this.xu=t,this.vu=!0);const i=this.dc();this.xu>i&&(this.xu=i,this.vu=!0)}cc(){const t=this.Vu(),i=this._u;if(null===t||null===i)return null;return t-i-1+(this.cn.fixLeftEdge?this.__/this.Su:Math.min(2,this.uu.length))}dc(){return this.cn.fixRightEdge?0:this.__/this.Su-Math.min(2,this.uu.length)}Xu(){this.wu={le:this.le(),Hu:this.Hu()}}Ku(){this.wu=null}Uu(t){let i=this.du.get(t.weight);return void 0===i&&(i=new mn((t=>this.fc(t)),this.q_),this.du.set(t.weight,i)),i.Y_(t)}fc(t){return this.q_.formatTickmark(t,this.yo)}_c(t){const i=this.fu;this.fu=t,wn(i.lu(),this.fu.lu())||this.pu.m(),wn(i.au(),this.fu.au())||this.mu.m(),this.oc()}oc(){this.gu=null}Cu(){this.oc(),this.du.clear()}ku(){this.q_.updateFormatter(this.yo)}Tu(){if(!this.cn.fixLeftEdge)return;const t=this.Vu();if(null===t)return;const i=this.Xs();if(null===i)return;const n=i.Bs()-t;if(n<0){const t=this.xu-n-1;this.Jn(t)}this.Eu()}Pu(){this.Iu(),this.Eu()}}class kn{X(t,i,n){t.useMediaCoordinateSpace((t=>this.K(t,i,n)))}gl(t,i,n){t.useMediaCoordinateSpace((t=>this.vc(t,i,n)))}vc(t,i,n){}}class yn extends kn{constructor(t){super(),this.mc=new Map,this.Et=t}K(t){}vc(t){if(!this.Et.yt)return;const{context:i,mediaSize:n}=t;let s=0;for(const t of this.Et.bc){if(0===t.Kt.length)continue;i.font=t.R;const e=this.wc(i,t.Kt);e>n.width?t.Zu=n.width/e:t.Zu=1,s+=t.gc*t.Zu}let e=0;switch(this.Et.Mc){case"top":e=0;break;case"center":e=Math.max((n.height-s)/2,0);break;case"bottom":e=Math.max(n.height-s,0)}i.fillStyle=this.Et.O;for(const t of this.Et.bc){i.save();let s=0;switch(this.Et.xc){case"left":i.textAlign="left",s=t.gc/2;break;case"center":i.textAlign="center",s=n.width/2;break;case"right":i.textAlign="right",s=n.width-1-t.gc/2}i.translate(s,e),i.textBaseline="top",i.font=t.R,i.scale(t.Zu,t.Zu),i.fillText(t.Kt,0,t.Sc),i.restore(),e+=t.gc*t.Zu}}wc(t,i){const n=this.kc(t.font);let s=n.get(i);return void 0===s&&(s=t.measureText(i).width,n.set(i,s)),s}kc(t){let i=this.mc.get(t);return void 0===i&&(i=new Map,this.mc.set(t,i)),i}}class Cn{constructor(t){this.ft=!0,this.Ft={yt:!1,O:"",bc:[],Mc:"center",xc:"center"},this.Wt=new yn(this.Ft),this.jt=t}bt(){this.ft=!0}gt(){return this.ft&&(this.Mt(),this.ft=!1),this.Wt}Mt(){const t=this.jt.W(),i=this.Ft;i.yt=t.visible,i.yt&&(i.O=t.color,i.xc=t.horzAlign,i.Mc=t.vertAlign,i.bc=[{Kt:t.text,R:E(t.fontSize,t.fontFamily,t.fontStyle),gc:1.2*t.fontSize,Sc:0,Zu:0}])}}class Tn extends st{constructor(t,i){super(),this.cn=i,this.wn=new Cn(this)}Rn(){return[]}Pn(){return[this.wn]}W(){return this.cn}On(){this.wn.bt()}}var Pn,Rn,Dn,On,Bn;!function(t){t[t.OnTouchEnd=0]="OnTouchEnd",t[t.OnNextTap=1]="OnNextTap"}(Pn||(Pn={}));class Vn{constructor(t,i,n){this.yc=[],this.Cc=[],this.__=0,this.Tc=null,this.Pc=new C,this.Rc=new C,this.Dc=null,this.Oc=t,this.cn=i,this.q_=n,this.Bc=new I(this),this.yl=new Sn(this,i.timeScale,this.cn.localization,n),this.vt=new rt(this,i.crosshair),this.Vc=new Zi(i.crosshair),this.Ac=new Tn(this,i.watermark),this.zc(),this.yc[0].x_(2e3),this.Ec=this.Ic(0),this.Lc=this.Ic(1)}Kl(){this.Nc(lt.es())}Uh(){this.Nc(lt.ss())}oa(){this.Nc(new lt(1))}Gl(t){const i=this.Fc(t);this.Nc(i)}Wc(){return this.Tc}jc(t){const i=this.Tc;this.Tc=t,null!==i&&this.Gl(i.Hc),null!==t&&this.Gl(t.Hc)}W(){return this.cn}$h(t){T(this.cn,t),this.yc.forEach((i=>i.b_(t))),void 0!==t.timeScale&&this.yl.$h(t.timeScale),void 0!==t.localization&&this.yl.yu(t.localization),(t.leftPriceScale||t.rightPriceScale)&&this.Pc.m(),this.Ec=this.Ic(0),this.Lc=this.Ic(1),this.Kl()}$c(t,i){if("left"===t)return void this.$h({leftPriceScale:i});if("right"===t)return void this.$h({rightPriceScale:i});const n=this.Uc(t);null!==n&&(n.Dt.$h(i),this.Pc.m())}Uc(t){for(const i of this.yc){const n=i.w_(t);if(null!==n)return{Ht:i,Dt:n}}return null}St(){return this.yl}qc(){return this.yc}Yc(){return this.Ac}Zc(){return this.vt}Xc(){return this.Rc}Kc(t,i){t.Io(i),this.Wu()}S_(t){this.__=t,this.yl.S_(this.__),this.yc.forEach((i=>i.S_(t))),this.Wu()}zc(t){const i=new pn(this.yl,this);void 0!==t?this.yc.splice(t,0,i):this.yc.push(i);const n=void 0===t?this.yc.length-1:t,s=lt.es();return s.Nn(n,{Fn:0,Wn:!0}),this.Nc(s),i}O_(t,i,n){t.O_(i,n)}B_(t,i,n){t.B_(i,n),this.Jl(),this.Nc(this.Gc(t,2))}V_(t,i){t.V_(i),this.Nc(this.Gc(t,2))}A_(t,i,n){i.Oo()||t.A_(i,n)}z_(t,i,n){i.Oo()||(t.z_(i,n),this.Jl(),this.Nc(this.Gc(t,2)))}E_(t,i){i.Oo()||(t.E_(i),this.Nc(this.Gc(t,2)))}L_(t,i){t.L_(i),this.Nc(this.Gc(t,2))}Jc(t){this.yl.Go(t)}Qc(t,i){const n=this.St();if(n.Ni()||0===i)return;const s=n.Hi();t=Math.max(1,Math.min(t,s)),n.Zu(t,i),this.Wu()}td(t){this.nd(0),this.sd(t),this.ed()}rd(t){this.yl.Jo(t),this.Wu()}hd(){this.yl.Qo(),this.Uh()}nd(t){this.yl.t_(t)}sd(t){this.yl.i_(t),this.Wu()}ed(){this.yl.n_(),this.Uh()}wt(){return this.Cc}ld(t,i,n,s,e){this.vt.gn(t,i);let r=NaN,h=this.yl.Nu(t);const l=this.yl.Xs();null!==l&&(h=Math.min(Math.max(l.Bs(),h),l.ui()));const a=s.vn(),o=a.Ct();null!==o&&(r=a.pn(i,o)),r=this.Vc.Ba(r,h,s),this.vt.kn(h,r,s),this.oa(),e||this.Rc.m(this.vt.xt(),{x:t,y:i},n)}ad(t,i,n){const s=n.vn(),e=s.Ct(),r=s.Rt(t,f(e)),h=this.yl.Oa(i,!0),l=this.yl.zt(f(h));this.ld(l,r,null,n,!0)}od(t){this.Zc().Cn(),this.oa(),t||this.Rc.m(null,null,null)}Jl(){const t=this.vt.Ht();if(null!==t){const i=this.vt.xn(),n=this.vt.Sn();this.ld(i,n,null,t)}this.vt.On()}_d(t,i,n){const s=this.yl.mn(0);void 0!==i&&void 0!==n&&this.yl.bt(i,n);const e=this.yl.mn(0),r=this.yl.Lu(),h=this.yl.Xs();if(null!==h&&null!==s&&null!==e){const i=h.Kr(r),l=this.q_.key(s)>this.q_.key(e),a=null!==t&&t>r&&!l,o=this.yl.W().allowShiftVisibleRangeOnWhitespaceReplacement,_=i&&(!(void 0===n)||o)&&this.yl.W().shiftVisibleRangeOnNewBar;if(a&&!_){const i=t-r;this.yl.Jn(this.yl.Hu()-i)}}this.yl.Yu(t)}ia(t){null!==t&&t.F_()}dr(t){const i=this.yc.find((i=>i.Uo().includes(t)));return void 0===i?null:i}Wu(){this.Ac.On(),this.yc.forEach((t=>t.F_())),this.Jl()}S(){this.yc.forEach((t=>t.S())),this.yc.length=0,this.cn.localization.priceFormatter=void 0,this.cn.localization.percentageFormatter=void 0,this.cn.localization.timeFormatter=void 0}ud(){return this.Bc}br(){return this.Bc.W()}g_(){return this.Pc}dd(t,i,n){const s=this.yc[0],e=this.fd(i,t,s,n);return this.Cc.push(e),1===this.Cc.length?this.Kl():this.Uh(),e}vd(t){const i=this.dr(t),n=this.Cc.indexOf(t);c(-1!==n,"Series not found"),this.Cc.splice(n,1),f(i).Zo(t),t.S&&t.S()}Xl(t,i){const n=f(this.dr(t));n.Zo(t);const s=this.Uc(i);if(null===s){const s=t.Xi();n.qo(t,i,s)}else{const e=s.Ht===n?t.Xi():void 0;s.Ht.qo(t,i,e)}}hc(){const t=lt.ss();t.$n(),this.Nc(t)}pd(t){const i=lt.ss();i.Yn(t),this.Nc(i)}Kn(){const t=lt.ss();t.Kn(),this.Nc(t)}Gn(t){const i=lt.ss();i.Gn(t),this.Nc(i)}Jn(t){const i=lt.ss();i.Jn(t),this.Nc(i)}Zn(t){const i=lt.ss();i.Zn(t),this.Nc(i)}Un(){const t=lt.ss();t.Un(),this.Nc(t)}md(){return this.cn.rightPriceScale.visible?"right":"left"}bd(){return this.Lc}q(){return this.Ec}Vt(t){const i=this.Lc,n=this.Ec;if(i===n)return i;if(t=Math.max(0,Math.min(100,Math.round(100*t))),null===this.Dc||this.Dc.Ps!==n||this.Dc.Rs!==i)this.Dc={Ps:n,Rs:i,wd:new Map};else{const i=this.Dc.wd.get(t);if(void 0!==i)return i}const s=function(t,i,n){const[s,e,r,h]=S(t),[l,a,o,_]=S(i),u=[m(s+n*(l-s)),m(e+n*(a-e)),m(r+n*(o-r)),b(h+n*(_-h))];return`rgba(${u[0]}, ${u[1]}, ${u[2]}, ${u[3]})`}(n,i,t/100);return this.Dc.wd.set(t,s),s}Gc(t,i){const n=new lt(i);if(null!==t){const s=this.yc.indexOf(t);n.Nn(s,{Fn:i})}return n}Fc(t,i){return void 0===i&&(i=2),this.Gc(this.dr(t),i)}Nc(t){this.Oc&&this.Oc(t),this.yc.forEach((t=>t.j_().qh().bt()))}fd(t,i,n,s){const e=new Yi(this,t,i,n,s),r=void 0!==t.priceScaleId?t.priceScaleId:this.md();return n.qo(e,r),ht(r)||e.$h(t),e}Ic(t){const i=this.cn.layout;return"gradient"===i.background.type?0===t?i.background.topColor:i.background.bottomColor:i.background.color}}function An(t){return!P(t)&&!D(t)}function zn(t){return P(t)}!function(t){t[t.Disabled=0]="Disabled",t[t.Continuous=1]="Continuous",t[t.OnDataUpdate=2]="OnDataUpdate"}(Rn||(Rn={})),function(t){t[t.LastBar=0]="LastBar",t[t.LastVisible=1]="LastVisible"}(Dn||(Dn={})),function(t){t.Solid="solid",t.VerticalGradient="gradient"}(On||(On={})),function(t){t[t.Year=0]="Year",t[t.Month=1]="Month",t[t.DayOfMonth=2]="DayOfMonth",t[t.Time=3]="Time",t[t.TimeWithSeconds=4]="TimeWithSeconds"}(Bn||(Bn={}));const En=t=>t.getUTCFullYear();function In(t,i,n){return i.replace(/yyyy/g,(t=>ot(En(t),4))(t)).replace(/yy/g,(t=>ot(En(t)%100,2))(t)).replace(/MMMM/g,((t,i)=>new Date(t.getUTCFullYear(),t.getUTCMonth(),1).toLocaleString(i,{month:"long"}))(t,n)).replace(/MMM/g,((t,i)=>new Date(t.getUTCFullYear(),t.getUTCMonth(),1).toLocaleString(i,{month:"short"}))(t,n)).replace(/MM/g,(t=>ot((t=>t.getUTCMonth()+1)(t),2))(t)).replace(/dd/g,(t=>ot((t=>t.getUTCDate())(t),2))(t))}class Ln{constructor(t="yyyy-MM-dd",i="default"){this.gd=t,this.Md=i}Y_(t){return In(t,this.gd,this.Md)}}class Nn{constructor(t){this.xd=t||"%h:%m:%s"}Y_(t){return this.xd.replace("%h",ot(t.getUTCHours(),2)).replace("%m",ot(t.getUTCMinutes(),2)).replace("%s",ot(t.getUTCSeconds(),2))}}const Fn={Sd:"yyyy-MM-dd",kd:"%h:%m:%s",yd:" ",Cd:"default"};class Wn{constructor(t={}){const i=Object.assign(Object.assign({},Fn),t);this.Td=new Ln(i.Sd,i.Cd),this.Pd=new Nn(i.kd),this.Rd=i.yd}Y_(t){return`${this.Td.Y_(t)}${this.Rd}${this.Pd.Y_(t)}`}}function jn(t){return 60*t*60*1e3}function Hn(t){return 60*t*1e3}const $n=[{Dd:(Un=1,1e3*Un),Od:10},{Dd:Hn(1),Od:20},{Dd:Hn(5),Od:21},{Dd:Hn(30),Od:22},{Dd:jn(1),Od:30},{Dd:jn(3),Od:31},{Dd:jn(6),Od:32},{Dd:jn(12),Od:33}];var Un;function qn(t,i){if(t.getUTCFullYear()!==i.getUTCFullYear())return 70;if(t.getUTCMonth()!==i.getUTCMonth())return 60;if(t.getUTCDate()!==i.getUTCDate())return 50;for(let n=$n.length-1;n>=0;--n)if(Math.floor(i.getTime()/$n[n].Dd)!==Math.floor(t.getTime()/$n[n].Dd))return $n[n].Od;return 0}function Yn(t){let i=t;if(D(t)&&(i=Xn(t)),!An(i))throw new Error("time must be of type BusinessDay");const n=new Date(Date.UTC(i.year,i.month-1,i.day,0,0,0,0));return{Bd:Math.round(n.getTime()/1e3),Vd:i}}function Zn(t){if(!zn(t))throw new Error("time must be of type isUTCTimestamp");return{Bd:t}}function Xn(t){const i=new Date(t);if(isNaN(i.getTime()))throw new Error(`Invalid date string=${t}, expected format=yyyy-mm-dd`);return{day:i.getUTCDate(),month:i.getUTCMonth()+1,year:i.getUTCFullYear()}}function Kn(t){D(t.time)&&(t.time=Xn(t.time))}class Gn{options(){return this.cn}setOptions(t){this.cn=t,this.updateFormatter(t.localization)}preprocessData(t){Array.isArray(t)?function(t){t.forEach(Kn)}(t):Kn(t)}createConverterToInternalObj(t){return f(function(t){return 0===t.length?null:An(t[0].time)||D(t[0].time)?Yn:Zn}(t))}key(t){return"object"==typeof t&&"Bd"in t?t.Bd:this.key(this.convertHorzItemToInternal(t))}cacheKey(t){const i=t;return void 0===i.Vd?new Date(1e3*i.Bd).getTime():new Date(Date.UTC(i.Vd.year,i.Vd.month-1,i.Vd.day)).getTime()}convertHorzItemToInternal(t){return zn(i=t)?Zn(i):An(i)?Yn(i):Yn(Xn(i));var i}updateFormatter(t){if(!this.cn)return;const i=t.dateFormat;this.cn.timeScale.timeVisible?this.Ad=new Wn({Sd:i,kd:this.cn.timeScale.secondsVisible?"%h:%m:%s":"%h:%m",yd:"   ",Cd:t.locale}):this.Ad=new Ln(i,t.locale)}formatHorzItem(t){const i=t;return this.Ad.Y_(new Date(1e3*i.Bd))}formatTickmark(t,i){const n=function(t,i,n){switch(t){case 0:case 10:return i?n?4:3:2;case 20:case 21:case 22:case 30:case 31:case 32:case 33:return i?3:2;case 50:return 2;case 60:return 1;case 70:return 0}}(t.weight,this.cn.timeScale.timeVisible,this.cn.timeScale.secondsVisible),s=this.cn.timeScale;if(void 0!==s.tickMarkFormatter){const e=s.tickMarkFormatter(t.originalTime,n,i.locale);if(null!==e)return e}return function(t,i,n){const s={};switch(i){case 0:s.year="numeric";break;case 1:s.month="short";break;case 2:s.day="numeric";break;case 3:s.hour12=!1,s.hour="2-digit",s.minute="2-digit";break;case 4:s.hour12=!1,s.hour="2-digit",s.minute="2-digit",s.second="2-digit"}const e=void 0===t.Vd?new Date(1e3*t.Bd):new Date(Date.UTC(t.Vd.year,t.Vd.month-1,t.Vd.day));return new Date(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate(),e.getUTCHours(),e.getUTCMinutes(),e.getUTCSeconds(),e.getUTCMilliseconds()).toLocaleString(n,s)}(t.time,n,i.locale)}maxTickMarkWeight(t){let i=t.reduce(xn,t[0]).weight;return i>30&&i<50&&(i=30),i}fillWeightsForPoints(t,i){!function(t,i=0){if(0===t.length)return;let n=0===i?null:t[i-1].time.Bd,s=null!==n?new Date(1e3*n):null,e=0;for(let r=i;r<t.length;++r){const i=t[r],h=new Date(1e3*i.time.Bd);null!==s&&(i.timeWeight=qn(h,s)),e+=i.time.Bd-(n||i.time.Bd),n=i.time.Bd,s=h}if(0===i&&t.length>1){const i=Math.ceil(e/(t.length-1)),n=new Date(1e3*(t[0].time.Bd-i));t[0].timeWeight=qn(new Date(1e3*t[0].time.Bd),n)}}(t,i)}static zd(t){return T({localization:{dateFormat:"dd MMM 'yy"}},null!=t?t:{})}}function Jn(t){var i=t.width,n=t.height;if(i<0)throw new Error("Negative width is not allowed for Size");if(n<0)throw new Error("Negative height is not allowed for Size");return{width:i,height:n}}function Qn(t,i){return t.width===i.width&&t.height===i.height}var ts=function(){function t(t){var i=this;this._resolutionListener=function(){return i._onResolutionChanged()},this._resolutionMediaQueryList=null,this._observers=[],this._window=t,this._installResolutionListener()}return t.prototype.dispose=function(){this._uninstallResolutionListener(),this._window=null},Object.defineProperty(t.prototype,"value",{get:function(){return this._window.devicePixelRatio},enumerable:!1,configurable:!0}),t.prototype.subscribe=function(t){var i=this,n={next:t};return this._observers.push(n),{unsubscribe:function(){i._observers=i._observers.filter((function(t){return t!==n}))}}},t.prototype._installResolutionListener=function(){if(null!==this._resolutionMediaQueryList)throw new Error("Resolution listener is already installed");var t=this._window.devicePixelRatio;this._resolutionMediaQueryList=this._window.matchMedia("all and (resolution: ".concat(t,"dppx)")),this._resolutionMediaQueryList.addListener(this._resolutionListener)},t.prototype._uninstallResolutionListener=function(){null!==this._resolutionMediaQueryList&&(this._resolutionMediaQueryList.removeListener(this._resolutionListener),this._resolutionMediaQueryList=null)},t.prototype._reinstallResolutionListener=function(){this._uninstallResolutionListener(),this._installResolutionListener()},t.prototype._onResolutionChanged=function(){var t=this;this._observers.forEach((function(i){return i.next(t._window.devicePixelRatio)})),this._reinstallResolutionListener()},t}();var is=function(){function t(t,i,n){var s;this._canvasElement=null,this._bitmapSizeChangedListeners=[],this._suggestedBitmapSize=null,this._suggestedBitmapSizeChangedListeners=[],this._devicePixelRatioObservable=null,this._canvasElementResizeObserver=null,this._canvasElement=t,this._canvasElementClientSize=Jn({width:this._canvasElement.clientWidth,height:this._canvasElement.clientHeight}),this._transformBitmapSize=null!=i?i:function(t){return t},this._allowResizeObserver=null===(s=null==n?void 0:n.allowResizeObserver)||void 0===s||s,this._chooseAndInitObserver()}return t.prototype.dispose=function(){var t,i;if(null===this._canvasElement)throw new Error("Object is disposed");null===(t=this._canvasElementResizeObserver)||void 0===t||t.disconnect(),this._canvasElementResizeObserver=null,null===(i=this._devicePixelRatioObservable)||void 0===i||i.dispose(),this._devicePixelRatioObservable=null,this._suggestedBitmapSizeChangedListeners.length=0,this._bitmapSizeChangedListeners.length=0,this._canvasElement=null},Object.defineProperty(t.prototype,"canvasElement",{get:function(){if(null===this._canvasElement)throw new Error("Object is disposed");return this._canvasElement},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"canvasElementClientSize",{get:function(){return this._canvasElementClientSize},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"bitmapSize",{get:function(){return Jn({width:this.canvasElement.width,height:this.canvasElement.height})},enumerable:!1,configurable:!0}),t.prototype.resizeCanvasElement=function(t){this._canvasElementClientSize=Jn(t),this.canvasElement.style.width="".concat(this._canvasElementClientSize.width,"px"),this.canvasElement.style.height="".concat(this._canvasElementClientSize.height,"px"),this._invalidateBitmapSize()},t.prototype.subscribeBitmapSizeChanged=function(t){this._bitmapSizeChangedListeners.push(t)},t.prototype.unsubscribeBitmapSizeChanged=function(t){this._bitmapSizeChangedListeners=this._bitmapSizeChangedListeners.filter((function(i){return i!==t}))},Object.defineProperty(t.prototype,"suggestedBitmapSize",{get:function(){return this._suggestedBitmapSize},enumerable:!1,configurable:!0}),t.prototype.subscribeSuggestedBitmapSizeChanged=function(t){this._suggestedBitmapSizeChangedListeners.push(t)},t.prototype.unsubscribeSuggestedBitmapSizeChanged=function(t){this._suggestedBitmapSizeChangedListeners=this._suggestedBitmapSizeChangedListeners.filter((function(i){return i!==t}))},t.prototype.applySuggestedBitmapSize=function(){if(null!==this._suggestedBitmapSize){var t=this._suggestedBitmapSize;this._suggestedBitmapSize=null,this._resizeBitmap(t),this._emitSuggestedBitmapSizeChanged(t,this._suggestedBitmapSize)}},t.prototype._resizeBitmap=function(t){var i=this.bitmapSize;Qn(i,t)||(this.canvasElement.width=t.width,this.canvasElement.height=t.height,this._emitBitmapSizeChanged(i,t))},t.prototype._emitBitmapSizeChanged=function(t,i){var n=this;this._bitmapSizeChangedListeners.forEach((function(s){return s.call(n,t,i)}))},t.prototype._suggestNewBitmapSize=function(t){var i=this._suggestedBitmapSize,n=Jn(this._transformBitmapSize(t,this._canvasElementClientSize)),s=Qn(this.bitmapSize,n)?null:n;null===i&&null===s||null!==i&&null!==s&&Qn(i,s)||(this._suggestedBitmapSize=s,this._emitSuggestedBitmapSizeChanged(i,s))},t.prototype._emitSuggestedBitmapSizeChanged=function(t,i){var n=this;this._suggestedBitmapSizeChangedListeners.forEach((function(s){return s.call(n,t,i)}))},t.prototype._chooseAndInitObserver=function(){var t=this;this._allowResizeObserver?new Promise((function(t){var i=new ResizeObserver((function(n){t(n.every((function(t){return"devicePixelContentBoxSize"in t}))),i.disconnect()}));i.observe(document.body,{box:"device-pixel-content-box"})})).catch((function(){return!1})).then((function(i){return i?t._initResizeObserver():t._initDevicePixelRatioObservable()})):this._initDevicePixelRatioObservable()},t.prototype._initDevicePixelRatioObservable=function(){var t=this;if(null!==this._canvasElement){var i=ns(this._canvasElement);if(null===i)throw new Error("No window is associated with the canvas");this._devicePixelRatioObservable=function(t){return new ts(t)}(i),this._devicePixelRatioObservable.subscribe((function(){return t._invalidateBitmapSize()})),this._invalidateBitmapSize()}},t.prototype._invalidateBitmapSize=function(){var t,i;if(null!==this._canvasElement){var n=ns(this._canvasElement);if(null!==n){var s=null!==(i=null===(t=this._devicePixelRatioObservable)||void 0===t?void 0:t.value)&&void 0!==i?i:n.devicePixelRatio,e=this._canvasElement.getClientRects(),r=void 0!==e[0]?function(t,i){return Jn({width:Math.round(t.left*i+t.width*i)-Math.round(t.left*i),height:Math.round(t.top*i+t.height*i)-Math.round(t.top*i)})}(e[0],s):Jn({width:this._canvasElementClientSize.width*s,height:this._canvasElementClientSize.height*s});this._suggestNewBitmapSize(r)}}},t.prototype._initResizeObserver=function(){var t=this;null!==this._canvasElement&&(this._canvasElementResizeObserver=new ResizeObserver((function(i){var n=i.find((function(i){return i.target===t._canvasElement}));if(n&&n.devicePixelContentBoxSize&&n.devicePixelContentBoxSize[0]){var s=n.devicePixelContentBoxSize[0],e=Jn({width:s.inlineSize,height:s.blockSize});t._suggestNewBitmapSize(e)}})),this._canvasElementResizeObserver.observe(this._canvasElement,{box:"device-pixel-content-box"}))},t}();function ns(t){return t.ownerDocument.defaultView}var ss=function(){function t(t,i,n){if(0===i.width||0===i.height)throw new TypeError("Rendering target could only be created on a media with positive width and height");if(this._mediaSize=i,0===n.width||0===n.height)throw new TypeError("Rendering target could only be created using a bitmap with positive integer width and height");this._bitmapSize=n,this._context=t}return t.prototype.useMediaCoordinateSpace=function(t){try{return this._context.save(),this._context.setTransform(1,0,0,1,0,0),this._context.scale(this._horizontalPixelRatio,this._verticalPixelRatio),t({context:this._context,mediaSize:this._mediaSize})}finally{this._context.restore()}},t.prototype.useBitmapCoordinateSpace=function(t){try{return this._context.save(),this._context.setTransform(1,0,0,1,0,0),t({context:this._context,mediaSize:this._mediaSize,bitmapSize:this._bitmapSize,horizontalPixelRatio:this._horizontalPixelRatio,verticalPixelRatio:this._verticalPixelRatio})}finally{this._context.restore()}},Object.defineProperty(t.prototype,"_horizontalPixelRatio",{get:function(){return this._bitmapSize.width/this._mediaSize.width},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"_verticalPixelRatio",{get:function(){return this._bitmapSize.height/this._mediaSize.height},enumerable:!1,configurable:!0}),t}();function es(t,i){var n=t.canvasElementClientSize;if(0===n.width||0===n.height)return null;var s=t.bitmapSize;if(0===s.width||0===s.height)return null;var e=t.canvasElement.getContext("2d",i);return null===e?null:new ss(e,n,s)}const rs="undefined"!=typeof window;function hs(){return!!rs&&window.navigator.userAgent.toLowerCase().indexOf("firefox")>-1}function ls(){return!!rs&&/iPhone|iPad|iPod/.test(window.navigator.platform)}function as(t){return t+t%2}function os(t,i){return t.Ed-i.Ed}function _s(t,i,n){const s=(t.Ed-i.Ed)/(t.ot-i.ot);return Math.sign(s)*Math.min(Math.abs(s),n)}class us{constructor(t,i,n,s){this.Id=null,this.Ld=null,this.Nd=null,this.Fd=null,this.Wd=null,this.jd=0,this.Hd=0,this.$d=t,this.Ud=i,this.qd=n,this.rs=s}Yd(t,i){if(null!==this.Id){if(this.Id.ot===i)return void(this.Id.Ed=t);if(Math.abs(this.Id.Ed-t)<this.rs)return}this.Fd=this.Nd,this.Nd=this.Ld,this.Ld=this.Id,this.Id={ot:i,Ed:t}}Or(t,i){if(null===this.Id||null===this.Ld)return;if(i-this.Id.ot>50)return;let n=0;const s=_s(this.Id,this.Ld,this.Ud),e=os(this.Id,this.Ld),r=[s],h=[e];if(n+=e,null!==this.Nd){const t=_s(this.Ld,this.Nd,this.Ud);if(Math.sign(t)===Math.sign(s)){const i=os(this.Ld,this.Nd);if(r.push(t),h.push(i),n+=i,null!==this.Fd){const t=_s(this.Nd,this.Fd,this.Ud);if(Math.sign(t)===Math.sign(s)){const i=os(this.Nd,this.Fd);r.push(t),h.push(i),n+=i}}}}let l=0;for(let t=0;t<r.length;++t)l+=h[t]/n*r[t];Math.abs(l)<this.$d||(this.Wd={Ed:t,ot:i},this.Hd=l,this.jd=function(t,i){const n=Math.log(i);return Math.log(1*n/-t)/n}(Math.abs(l),this.qd))}tc(t){const i=f(this.Wd),n=t-i.ot;return i.Ed+this.Hd*(Math.pow(this.qd,n)-1)/Math.log(this.qd)}Qu(t){return null===this.Wd||this.Zd(t)===this.jd}Zd(t){const i=t-f(this.Wd).ot;return Math.min(i,this.jd)}}class cs{constructor(t,i){this.Xd=void 0,this.Kd=void 0,this.Gd=void 0,this.en=!1,this.Jd=t,this.Qd=i,this.tf()}bt(){this.tf()}if(){this.Xd&&this.Jd.removeChild(this.Xd),this.Kd&&this.Jd.removeChild(this.Kd),this.Xd=void 0,this.Kd=void 0}nf(){return this.en!==this.sf()||this.Gd!==this.ef()}ef(){return k(S(this.Qd.W().layout.textColor))>160?"dark":"light"}sf(){return this.Qd.W().layout.attributionLogo}rf(){const t=new URL(location.href);return t.hostname?"&utm_source="+t.hostname+t.pathname:""}tf(){this.nf()&&(this.if(),this.en=this.sf(),this.en&&(this.Gd=this.ef(),this.Kd=document.createElement("style"),this.Kd.innerText="a#tv-attr-logo{--fill:#131722;--stroke:#fff;position:absolute;left:10px;bottom:10px;height:19px;width:35px;margin:0;padding:0;border:0;z-index:3;}a#tv-attr-logo[data-dark]{--fill:#D1D4DC;--stroke:#131722;}",this.Xd=document.createElement("a"),this.Xd.href=`https://www.tradingview.com/?utm_medium=lwc-link&utm_campaign=lwc-chart${this.rf()}`,this.Xd.title="Charting by TradingView",this.Xd.id="tv-attr-logo",this.Xd.target="_blank",this.Xd.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 35 19" width="35" height="19" fill="none"><g fill-rule="evenodd" clip-path="url(#a)" clip-rule="evenodd"><path fill="var(--stroke)" d="M2 0H0v10h6v9h21.4l.5-1.3 6-15 1-2.7H23.7l-.5 1.3-.2.6a5 5 0 0 0-7-.9V0H2Zm20 17h4l5.2-13 .8-2h-7l-1 2.5-.2.5-1.5 3.8-.3.7V17Zm-.8-10a3 3 0 0 0 .7-2.7A3 3 0 1 0 16.8 7h4.4ZM14 7V2H2v6h6v9h4V7h2Z"/><path fill="var(--fill)" d="M14 2H2v6h6v9h6V2Zm12 15h-7l6-15h7l-6 15Zm-7-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/></g><defs><clipPath id="a"><path fill="var(--stroke)" d="M0 0h35v19H0z"/></clipPath></defs></svg>',this.Xd.toggleAttribute("data-dark","dark"===this.Gd),this.Jd.appendChild(this.Kd),this.Jd.appendChild(this.Xd)))}}function ds(t,i){const n=f(t.ownerDocument).createElement("canvas");t.appendChild(n);const s=function(t,i){if("device-pixel-content-box"===i.type)return new is(t,i.transform,i.options);throw new Error("Unsupported binding target")}(n,{type:"device-pixel-content-box",options:{allowResizeObserver:!1},transform:(t,i)=>({width:Math.max(t.width,i.width),height:Math.max(t.height,i.height)})});return s.resizeCanvasElement(i),s}function fs(t){var i;t.width=1,t.height=1,null===(i=t.getContext("2d"))||void 0===i||i.clearRect(0,0,1,1)}function vs(t,i,n,s){t.gl&&t.gl(i,n,s)}function ps(t,i,n,s){t.X(i,n,s)}function ms(t,i,n,s){const e=t(n,s);for(const t of e){const n=t.gt();null!==n&&i(n)}}function bs(t){rs&&void 0!==window.chrome&&t.addEventListener("mousedown",(t=>{if(1===t.button)return t.preventDefault(),!1}))}class ws{constructor(t,i,n){this.hf=0,this.lf=null,this.af={nt:Number.NEGATIVE_INFINITY,st:Number.POSITIVE_INFINITY},this._f=0,this.uf=null,this.cf={nt:Number.NEGATIVE_INFINITY,st:Number.POSITIVE_INFINITY},this.df=null,this.ff=!1,this.vf=null,this.pf=null,this.mf=!1,this.bf=!1,this.wf=!1,this.gf=null,this.Mf=null,this.xf=null,this.Sf=null,this.kf=null,this.yf=null,this.Cf=null,this.Tf=0,this.Pf=!1,this.Rf=!1,this.Df=!1,this.Of=0,this.Bf=null,this.Vf=!ls(),this.Af=t=>{this.zf(t)},this.Ef=t=>{if(this.If(t)){const i=this.Lf(t);if(++this._f,this.uf&&this._f>1){const{Nf:n}=this.Ff(xs(t),this.cf);n<30&&!this.wf&&this.Wf(i,this.Hf.jf),this.$f()}}else{const i=this.Lf(t);if(++this.hf,this.lf&&this.hf>1){const{Nf:n}=this.Ff(xs(t),this.af);n<5&&!this.bf&&this.Uf(i,this.Hf.qf),this.Yf()}}},this.Zf=t,this.Hf=i,this.cn=n,this.Xf()}S(){null!==this.gf&&(this.gf(),this.gf=null),null!==this.Mf&&(this.Mf(),this.Mf=null),null!==this.Sf&&(this.Sf(),this.Sf=null),null!==this.kf&&(this.kf(),this.kf=null),null!==this.yf&&(this.yf(),this.yf=null),null!==this.xf&&(this.xf(),this.xf=null),this.Kf(),this.Yf()}Gf(t){this.Sf&&this.Sf();const i=this.Jf.bind(this);if(this.Sf=()=>{this.Zf.removeEventListener("mousemove",i)},this.Zf.addEventListener("mousemove",i),this.If(t))return;const n=this.Lf(t);this.Uf(n,this.Hf.Qf),this.Vf=!0}Yf(){null!==this.lf&&clearTimeout(this.lf),this.hf=0,this.lf=null,this.af={nt:Number.NEGATIVE_INFINITY,st:Number.POSITIVE_INFINITY}}$f(){null!==this.uf&&clearTimeout(this.uf),this._f=0,this.uf=null,this.cf={nt:Number.NEGATIVE_INFINITY,st:Number.POSITIVE_INFINITY}}Jf(t){if(this.Df||null!==this.pf)return;if(this.If(t))return;const i=this.Lf(t);this.Uf(i,this.Hf.tv),this.Vf=!0}iv(t){const i=ks(t.changedTouches,f(this.Bf));if(null===i)return;if(this.Of=Ss(t),null!==this.Cf)return;if(this.Rf)return;this.Pf=!0;const n=this.Ff(xs(i),f(this.pf)),{nv:s,sv:e,Nf:r}=n;if(this.mf||!(r<5)){if(!this.mf){const t=.5*s,i=e>=t&&!this.cn.ev(),n=t>e&&!this.cn.rv();i||n||(this.Rf=!0),this.mf=!0,this.wf=!0,this.Kf(),this.$f()}if(!this.Rf){const n=this.Lf(t,i);this.Wf(n,this.Hf.hv),Ms(t)}}}lv(t){if(0!==t.button)return;const i=this.Ff(xs(t),f(this.vf)),{Nf:n}=i;if(n>=5&&(this.bf=!0,this.Yf()),this.bf){const i=this.Lf(t);this.Uf(i,this.Hf.av)}}Ff(t,i){const n=Math.abs(i.nt-t.nt),s=Math.abs(i.st-t.st);return{nv:n,sv:s,Nf:n+s}}ov(t){let i=ks(t.changedTouches,f(this.Bf));if(null===i&&0===t.touches.length&&(i=t.changedTouches[0]),null===i)return;this.Bf=null,this.Of=Ss(t),this.Kf(),this.pf=null,this.yf&&(this.yf(),this.yf=null);const n=this.Lf(t,i);if(this.Wf(n,this.Hf._v),++this._f,this.uf&&this._f>1){const{Nf:t}=this.Ff(xs(i),this.cf);t<30&&!this.wf&&this.Wf(n,this.Hf.jf),this.$f()}else this.wf||(this.Wf(n,this.Hf.uv),this.Hf.uv&&Ms(t));0===this._f&&Ms(t),0===t.touches.length&&this.ff&&(this.ff=!1,Ms(t))}zf(t){if(0!==t.button)return;const i=this.Lf(t);if(this.vf=null,this.Df=!1,this.kf&&(this.kf(),this.kf=null),hs()){this.Zf.ownerDocument.documentElement.removeEventListener("mouseleave",this.Af)}if(!this.If(t))if(this.Uf(i,this.Hf.cv),++this.hf,this.lf&&this.hf>1){const{Nf:n}=this.Ff(xs(t),this.af);n<5&&!this.bf&&this.Uf(i,this.Hf.qf),this.Yf()}else this.bf||this.Uf(i,this.Hf.dv)}Kf(){null!==this.df&&(clearTimeout(this.df),this.df=null)}fv(t){if(null!==this.Bf)return;const i=t.changedTouches[0];this.Bf=i.identifier,this.Of=Ss(t);const n=this.Zf.ownerDocument.documentElement;this.wf=!1,this.mf=!1,this.Rf=!1,this.pf=xs(i),this.yf&&(this.yf(),this.yf=null);{const i=this.iv.bind(this),s=this.ov.bind(this);this.yf=()=>{n.removeEventListener("touchmove",i),n.removeEventListener("touchend",s)},n.addEventListener("touchmove",i,{passive:!1}),n.addEventListener("touchend",s,{passive:!1}),this.Kf(),this.df=setTimeout(this.vv.bind(this,t),240)}const s=this.Lf(t,i);this.Wf(s,this.Hf.pv),this.uf||(this._f=0,this.uf=setTimeout(this.$f.bind(this),500),this.cf=xs(i))}mv(t){if(0!==t.button)return;const i=this.Zf.ownerDocument.documentElement;hs()&&i.addEventListener("mouseleave",this.Af),this.bf=!1,this.vf=xs(t),this.kf&&(this.kf(),this.kf=null);{const t=this.lv.bind(this),n=this.zf.bind(this);this.kf=()=>{i.removeEventListener("mousemove",t),i.removeEventListener("mouseup",n)},i.addEventListener("mousemove",t),i.addEventListener("mouseup",n)}if(this.Df=!0,this.If(t))return;const n=this.Lf(t);this.Uf(n,this.Hf.bv),this.lf||(this.hf=0,this.lf=setTimeout(this.Yf.bind(this),500),this.af=xs(t))}Xf(){this.Zf.addEventListener("mouseenter",this.Gf.bind(this)),this.Zf.addEventListener("touchcancel",this.Kf.bind(this));{const t=this.Zf.ownerDocument,i=t=>{this.Hf.wv&&(t.composed&&this.Zf.contains(t.composedPath()[0])||t.target&&this.Zf.contains(t.target)||this.Hf.wv())};this.Mf=()=>{t.removeEventListener("touchstart",i)},this.gf=()=>{t.removeEventListener("mousedown",i)},t.addEventListener("mousedown",i),t.addEventListener("touchstart",i,{passive:!0})}ls()&&(this.xf=()=>{this.Zf.removeEventListener("dblclick",this.Ef)},this.Zf.addEventListener("dblclick",this.Ef)),this.Zf.addEventListener("mouseleave",this.gv.bind(this)),this.Zf.addEventListener("touchstart",this.fv.bind(this),{passive:!0}),bs(this.Zf),this.Zf.addEventListener("mousedown",this.mv.bind(this)),this.Mv(),this.Zf.addEventListener("touchmove",(()=>{}),{passive:!1})}Mv(){void 0===this.Hf.xv&&void 0===this.Hf.Sv&&void 0===this.Hf.kv||(this.Zf.addEventListener("touchstart",(t=>this.yv(t.touches)),{passive:!0}),this.Zf.addEventListener("touchmove",(t=>{if(2===t.touches.length&&null!==this.Cf&&void 0!==this.Hf.Sv){const i=gs(t.touches[0],t.touches[1])/this.Tf;this.Hf.Sv(this.Cf,i),Ms(t)}}),{passive:!1}),this.Zf.addEventListener("touchend",(t=>{this.yv(t.touches)})))}yv(t){1===t.length&&(this.Pf=!1),2!==t.length||this.Pf||this.ff?this.Cv():this.Tv(t)}Tv(t){const i=this.Zf.getBoundingClientRect()||{left:0,top:0};this.Cf={nt:(t[0].clientX-i.left+(t[1].clientX-i.left))/2,st:(t[0].clientY-i.top+(t[1].clientY-i.top))/2},this.Tf=gs(t[0],t[1]),void 0!==this.Hf.xv&&this.Hf.xv(),this.Kf()}Cv(){null!==this.Cf&&(this.Cf=null,void 0!==this.Hf.kv&&this.Hf.kv())}gv(t){if(this.Sf&&this.Sf(),this.If(t))return;if(!this.Vf)return;const i=this.Lf(t);this.Uf(i,this.Hf.Pv),this.Vf=!ls()}vv(t){const i=ks(t.touches,f(this.Bf));if(null===i)return;const n=this.Lf(t,i);this.Wf(n,this.Hf.Rv),this.wf=!0,this.ff=!0}If(t){return t.sourceCapabilities&&void 0!==t.sourceCapabilities.firesTouchEvents?t.sourceCapabilities.firesTouchEvents:Ss(t)<this.Of+500}Wf(t,i){i&&i.call(this.Hf,t)}Uf(t,i){i&&i.call(this.Hf,t)}Lf(t,i){const n=i||t,s=this.Zf.getBoundingClientRect()||{left:0,top:0};return{clientX:n.clientX,clientY:n.clientY,pageX:n.pageX,pageY:n.pageY,screenX:n.screenX,screenY:n.screenY,localX:n.clientX-s.left,localY:n.clientY-s.top,ctrlKey:t.ctrlKey,altKey:t.altKey,shiftKey:t.shiftKey,metaKey:t.metaKey,Dv:!t.type.startsWith("mouse")&&"contextmenu"!==t.type&&"click"!==t.type,Ov:t.type,Bv:n.target,Vv:t.view,Av:()=>{"touchstart"!==t.type&&Ms(t)}}}}function gs(t,i){const n=t.clientX-i.clientX,s=t.clientY-i.clientY;return Math.sqrt(n*n+s*s)}function Ms(t){t.cancelable&&t.preventDefault()}function xs(t){return{nt:t.pageX,st:t.pageY}}function Ss(t){return t.timeStamp||performance.now()}function ks(t,i){for(let n=0;n<t.length;++n)if(t[n].identifier===i)return t[n];return null}function ys(t){return{Hc:t.Hc,zv:{gr:t.Ev.externalId},Iv:t.Ev.cursorStyle}}function Cs(t,i,n){for(const s of t){const t=s.gt();if(null!==t&&t.wr){const e=t.wr(i,n);if(null!==e)return{Vv:s,zv:e}}}return null}function Ts(t,i){return n=>{var s,e,r,h;return(null!==(e=null===(s=n.Dt())||void 0===s?void 0:s.Pa())&&void 0!==e?e:"")!==i?[]:null!==(h=null===(r=n.da)||void 0===r?void 0:r.call(n,t))&&void 0!==h?h:[]}}function Ps(t,i,n,s){if(!t.length)return;let e=0;const r=n/2,h=t[0].At(s,!0);let l=1===i?r-(t[0].Oi()-h/2):t[0].Oi()-h/2-r;l=Math.max(0,l);for(let r=1;r<t.length;r++){const h=t[r],a=t[r-1],o=a.At(s,!1),_=h.Oi(),u=a.Oi();if(1===i?_>u-o:_<u+o){const s=u-o*i;h.Bi(s);const r=s-i*o/2;if((1===i?r<0:r>n)&&l>0){const s=1===i?-1-r:r-n,h=Math.min(s,l);for(let n=e;n<t.length;n++)t[n].Bi(t[n].Oi()+i*h);l-=h}}else e=r,l=1===i?u-o-_:_-(u+o)}}class Rs{constructor(t,i,n,s){this.Ii=null,this.Lv=null,this.Nv=!1,this.Fv=new Jt(200),this.Qr=null,this.Wv=0,this.jv=!1,this.Hv=()=>{this.jv||this.tn.$v().$t().Uh()},this.Uv=()=>{this.jv||this.tn.$v().$t().Uh()},this.tn=t,this.cn=i,this.ko=i.layout,this.Bc=n,this.qv="left"===s,this.Yv=Ts("normal",s),this.Zv=Ts("top",s),this.Xv=Ts("bottom",s),this.Kv=document.createElement("div"),this.Kv.style.height="100%",this.Kv.style.overflow="hidden",this.Kv.style.width="25px",this.Kv.style.left="0",this.Kv.style.position="relative",this.Gv=ds(this.Kv,Jn({width:16,height:16})),this.Gv.subscribeSuggestedBitmapSizeChanged(this.Hv);const e=this.Gv.canvasElement;e.style.position="absolute",e.style.zIndex="1",e.style.left="0",e.style.top="0",this.Jv=ds(this.Kv,Jn({width:16,height:16})),this.Jv.subscribeSuggestedBitmapSizeChanged(this.Uv);const r=this.Jv.canvasElement;r.style.position="absolute",r.style.zIndex="2",r.style.left="0",r.style.top="0";const h={bv:this.Qv.bind(this),pv:this.Qv.bind(this),av:this.tp.bind(this),hv:this.tp.bind(this),wv:this.ip.bind(this),cv:this.np.bind(this),_v:this.np.bind(this),qf:this.sp.bind(this),jf:this.sp.bind(this),Qf:this.ep.bind(this),Pv:this.rp.bind(this)};this.hp=new ws(this.Jv.canvasElement,h,{ev:()=>!this.cn.handleScroll.vertTouchDrag,rv:()=>!0})}S(){this.hp.S(),this.Jv.unsubscribeSuggestedBitmapSizeChanged(this.Uv),fs(this.Jv.canvasElement),this.Jv.dispose(),this.Gv.unsubscribeSuggestedBitmapSizeChanged(this.Hv),fs(this.Gv.canvasElement),this.Gv.dispose(),null!==this.Ii&&this.Ii.Ko().p(this),this.Ii=null}lp(){return this.Kv}P(){return this.ko.fontSize}ap(){const t=this.Bc.W();return this.Qr!==t.R&&(this.Fv.nr(),this.Qr=t.R),t}op(){if(null===this.Ii)return 0;let t=0;const i=this.ap(),n=f(this.Gv.canvasElement.getContext("2d"));n.save();const s=this.Ii.Ha();n.font=this._p(),s.length>0&&(t=Math.max(this.Fv.xi(n,s[0].so),this.Fv.xi(n,s[s.length-1].so)));const e=this.up();for(let i=e.length;i--;){const s=this.Fv.xi(n,e[i].Kt());s>t&&(t=s)}const r=this.Ii.Ct();if(null!==r&&null!==this.Lv&&(2!==(h=this.cn.crosshair).mode&&h.horzLine.visible&&h.horzLine.labelVisible)){const i=this.Ii.pn(1,r),s=this.Ii.pn(this.Lv.height-2,r);t=Math.max(t,this.Fv.xi(n,this.Ii.Fi(Math.floor(Math.min(i,s))+.11111111111111,r)),this.Fv.xi(n,this.Ii.Fi(Math.ceil(Math.max(i,s))-.11111111111111,r)))}var h;n.restore();const l=t||34;return as(Math.ceil(i.C+i.T+i.A+i.I+5+l))}cp(t){null!==this.Lv&&Qn(this.Lv,t)||(this.Lv=t,this.jv=!0,this.Gv.resizeCanvasElement(t),this.Jv.resizeCanvasElement(t),this.jv=!1,this.Kv.style.width=`${t.width}px`,this.Kv.style.height=`${t.height}px`)}dp(){return f(this.Lv).width}Gi(t){this.Ii!==t&&(null!==this.Ii&&this.Ii.Ko().p(this),this.Ii=t,t.Ko().l(this.fo.bind(this),this))}Dt(){return this.Ii}nr(){const t=this.tn.fp();this.tn.$v().$t().L_(t,f(this.Dt()))}vp(t){if(null===this.Lv)return;if(1!==t){this.pp(),this.Gv.applySuggestedBitmapSize();const t=es(this.Gv);null!==t&&(t.useBitmapCoordinateSpace((t=>{this.mp(t),this.ze(t)})),this.tn.bp(t,this.Xv),this.wp(t),this.tn.bp(t,this.Yv),this.gp(t))}this.Jv.applySuggestedBitmapSize();const i=es(this.Jv);null!==i&&(i.useBitmapCoordinateSpace((({context:t,bitmapSize:i})=>{t.clearRect(0,0,i.width,i.height)})),this.Mp(i),this.tn.bp(i,this.Zv))}xp(){return this.Gv.bitmapSize}Sp(t,i,n){const s=this.xp();s.width>0&&s.height>0&&t.drawImage(this.Gv.canvasElement,i,n)}bt(){var t;null===(t=this.Ii)||void 0===t||t.Ha()}Qv(t){if(null===this.Ii||this.Ii.Ni()||!this.cn.handleScale.axisPressedMouseMove.price)return;const i=this.tn.$v().$t(),n=this.tn.fp();this.Nv=!0,i.O_(n,this.Ii,t.localY)}tp(t){if(null===this.Ii||!this.cn.handleScale.axisPressedMouseMove.price)return;const i=this.tn.$v().$t(),n=this.tn.fp(),s=this.Ii;i.B_(n,s,t.localY)}ip(){if(null===this.Ii||!this.cn.handleScale.axisPressedMouseMove.price)return;const t=this.tn.$v().$t(),i=this.tn.fp(),n=this.Ii;this.Nv&&(this.Nv=!1,t.V_(i,n))}np(t){if(null===this.Ii||!this.cn.handleScale.axisPressedMouseMove.price)return;const i=this.tn.$v().$t(),n=this.tn.fp();this.Nv=!1,i.V_(n,this.Ii)}sp(t){this.cn.handleScale.axisDoubleClickReset.price&&this.nr()}ep(t){if(null===this.Ii)return;!this.tn.$v().$t().W().handleScale.axisPressedMouseMove.price||this.Ii.Mh()||this.Ii.Bo()||this.kp(1)}rp(t){this.kp(0)}up(){const t=[],i=null===this.Ii?void 0:this.Ii;return(n=>{for(let s=0;s<n.length;++s){const e=n[s].Rn(this.tn.fp(),i);for(let i=0;i<e.length;i++)t.push(e[i])}})(this.tn.fp().Uo()),t}mp({context:t,bitmapSize:i}){const{width:n,height:s}=i,e=this.tn.fp().$t(),r=e.q(),h=e.bd();r===h?Y(t,0,0,n,s,r):K(t,0,0,n,s,r,h)}ze({context:t,bitmapSize:i,horizontalPixelRatio:n}){if(null===this.Lv||null===this.Ii||!this.Ii.W().borderVisible)return;t.fillStyle=this.Ii.W().borderColor;const s=Math.max(1,Math.floor(this.ap().C*n));let e;e=this.qv?i.width-s:0,t.fillRect(e,0,s,i.height)}wp(t){if(null===this.Lv||null===this.Ii)return;const i=this.Ii.Ha(),n=this.Ii.W(),s=this.ap(),e=this.qv?this.Lv.width-s.T:0;n.borderVisible&&n.ticksVisible&&t.useBitmapCoordinateSpace((({context:t,horizontalPixelRatio:r,verticalPixelRatio:h})=>{t.fillStyle=n.borderColor;const l=Math.max(1,Math.floor(h)),a=Math.floor(.5*h),o=Math.round(s.T*r);t.beginPath();for(const n of i)t.rect(Math.floor(e*r),Math.round(n.La*h)-a,o,l);t.fill()})),t.useMediaCoordinateSpace((({context:t})=>{var r;t.font=this._p(),t.fillStyle=null!==(r=n.textColor)&&void 0!==r?r:this.ko.textColor,t.textAlign=this.qv?"right":"left",t.textBaseline="middle";const h=this.qv?Math.round(e-s.A):Math.round(e+s.T+s.A),l=i.map((i=>this.Fv.Mi(t,i.so)));for(let n=i.length;n--;){const s=i[n];t.fillText(s.so,h,s.La+l[n])}}))}pp(){if(null===this.Lv||null===this.Ii)return;const t=[],i=this.Ii.Uo().slice(),n=this.tn.fp(),s=this.ap();this.Ii===n.pr()&&this.tn.fp().Uo().forEach((t=>{n.vr(t)&&i.push(t)}));const e=this.Ii;i.forEach((i=>{i.Rn(n,e).forEach((i=>{i.Bi(null),i.Vi()&&t.push(i)}))})),t.forEach((t=>t.Bi(t.ki())));this.Ii.W().alignLabels&&this.yp(t,s)}yp(t,i){if(null===this.Lv)return;const n=this.Lv.height/2,s=t.filter((t=>t.ki()<=n)),e=t.filter((t=>t.ki()>n));s.sort(((t,i)=>i.ki()-t.ki())),e.sort(((t,i)=>t.ki()-i.ki()));for(const n of t){const t=Math.floor(n.At(i)/2),s=n.ki();s>-t&&s<t&&n.Bi(t),s>this.Lv.height-t&&s<this.Lv.height+t&&n.Bi(this.Lv.height-t)}Ps(s,1,this.Lv.height,i),Ps(e,-1,this.Lv.height,i)}gp(t){if(null===this.Lv)return;const i=this.up(),n=this.ap(),s=this.qv?"right":"left";i.forEach((i=>{if(i.Ai()){i.gt(f(this.Ii)).X(t,n,this.Fv,s)}}))}Mp(t){if(null===this.Lv||null===this.Ii)return;const i=this.tn.$v().$t(),n=[],s=this.tn.fp(),e=i.Zc().Rn(s,this.Ii);e.length&&n.push(e);const r=this.ap(),h=this.qv?"right":"left";n.forEach((i=>{i.forEach((i=>{i.gt(f(this.Ii)).X(t,r,this.Fv,h)}))}))}kp(t){this.Kv.style.cursor=1===t?"ns-resize":"default"}fo(){const t=this.op();this.Wv<t&&this.tn.$v().$t().Kl(),this.Wv=t}_p(){return E(this.ko.fontSize,this.ko.fontFamily)}}function Ds(t,i){var n,s;return null!==(s=null===(n=t.ua)||void 0===n?void 0:n.call(t,i))&&void 0!==s?s:[]}function Os(t,i){var n,s;return null!==(s=null===(n=t.Pn)||void 0===n?void 0:n.call(t,i))&&void 0!==s?s:[]}function Bs(t,i){var n,s;return null!==(s=null===(n=t.Ji)||void 0===n?void 0:n.call(t,i))&&void 0!==s?s:[]}function Vs(t,i){var n,s;return null!==(s=null===(n=t.aa)||void 0===n?void 0:n.call(t,i))&&void 0!==s?s:[]}class As{constructor(t,i){this.Lv=Jn({width:0,height:0}),this.Cp=null,this.Tp=null,this.Pp=null,this.Rp=null,this.Dp=!1,this.Op=new C,this.Bp=new C,this.Vp=0,this.Ap=!1,this.zp=null,this.Ep=!1,this.Ip=null,this.Lp=null,this.jv=!1,this.Hv=()=>{this.jv||null===this.Np||this.$i().Uh()},this.Uv=()=>{this.jv||null===this.Np||this.$i().Uh()},this.Qd=t,this.Np=i,this.Np.W_().l(this.Fp.bind(this),this,!0),this.Wp=document.createElement("td"),this.Wp.style.padding="0",this.Wp.style.position="relative";const n=document.createElement("div");n.style.width="100%",n.style.height="100%",n.style.position="relative",n.style.overflow="hidden",this.jp=document.createElement("td"),this.jp.style.padding="0",this.Hp=document.createElement("td"),this.Hp.style.padding="0",this.Wp.appendChild(n),this.Gv=ds(n,Jn({width:16,height:16})),this.Gv.subscribeSuggestedBitmapSizeChanged(this.Hv);const s=this.Gv.canvasElement;s.style.position="absolute",s.style.zIndex="1",s.style.left="0",s.style.top="0",this.Jv=ds(n,Jn({width:16,height:16})),this.Jv.subscribeSuggestedBitmapSizeChanged(this.Uv);const e=this.Jv.canvasElement;e.style.position="absolute",e.style.zIndex="2",e.style.left="0",e.style.top="0",this.$p=document.createElement("tr"),this.$p.appendChild(this.jp),this.$p.appendChild(this.Wp),this.$p.appendChild(this.Hp),this.Up(),this.hp=new ws(this.Jv.canvasElement,this,{ev:()=>null===this.zp&&!this.Qd.W().handleScroll.vertTouchDrag,rv:()=>null===this.zp&&!this.Qd.W().handleScroll.horzTouchDrag})}S(){null!==this.Cp&&this.Cp.S(),null!==this.Tp&&this.Tp.S(),this.Pp=null,this.Jv.unsubscribeSuggestedBitmapSizeChanged(this.Uv),fs(this.Jv.canvasElement),this.Jv.dispose(),this.Gv.unsubscribeSuggestedBitmapSizeChanged(this.Hv),fs(this.Gv.canvasElement),this.Gv.dispose(),null!==this.Np&&this.Np.W_().p(this),this.hp.S()}fp(){return f(this.Np)}qp(t){var i,n;null!==this.Np&&this.Np.W_().p(this),this.Np=t,null!==this.Np&&this.Np.W_().l(As.prototype.Fp.bind(this),this,!0),this.Up(),this.Qd.Yp().indexOf(this)===this.Qd.Yp().length-1?(this.Pp=null!==(i=this.Pp)&&void 0!==i?i:new cs(this.Wp,this.Qd),this.Pp.bt()):(null===(n=this.Pp)||void 0===n||n.if(),this.Pp=null)}$v(){return this.Qd}lp(){return this.$p}Up(){if(null!==this.Np&&(this.Zp(),0!==this.$i().wt().length)){if(null!==this.Cp){const t=this.Np.R_();this.Cp.Gi(f(t))}if(null!==this.Tp){const t=this.Np.D_();this.Tp.Gi(f(t))}}}Xp(){null!==this.Cp&&this.Cp.bt(),null!==this.Tp&&this.Tp.bt()}M_(){return null!==this.Np?this.Np.M_():0}x_(t){this.Np&&this.Np.x_(t)}Qf(t){if(!this.Np)return;this.Kp();const i=t.localX,n=t.localY;this.Gp(i,n,t)}bv(t){this.Kp(),this.Jp(),this.Gp(t.localX,t.localY,t)}tv(t){var i;if(!this.Np)return;this.Kp();const n=t.localX,s=t.localY;this.Gp(n,s,t);const e=this.wr(n,s);this.Qd.Qp(null!==(i=null==e?void 0:e.Iv)&&void 0!==i?i:null),this.$i().jc(e&&{Hc:e.Hc,zv:e.zv})}dv(t){null!==this.Np&&(this.Kp(),this.tm(t))}qf(t){null!==this.Np&&this.im(this.Bp,t)}jf(t){this.qf(t)}av(t){this.Kp(),this.nm(t),this.Gp(t.localX,t.localY,t)}cv(t){null!==this.Np&&(this.Kp(),this.Ap=!1,this.sm(t))}uv(t){null!==this.Np&&this.tm(t)}Rv(t){if(this.Ap=!0,null===this.zp){const i={x:t.localX,y:t.localY};this.rm(i,i,t)}}Pv(t){null!==this.Np&&(this.Kp(),this.Np.$t().jc(null),this.hm())}lm(){return this.Op}am(){return this.Bp}xv(){this.Vp=1,this.$i().Un()}Sv(t,i){if(!this.Qd.W().handleScale.pinch)return;const n=5*(i-this.Vp);this.Vp=i,this.$i().Qc(t.nt,n)}pv(t){this.Ap=!1,this.Ep=null!==this.zp,this.Jp();const i=this.$i().Zc();null!==this.zp&&i.yt()&&(this.Ip={x:i.Yt(),y:i.Zt()},this.zp={x:t.localX,y:t.localY})}hv(t){if(null===this.Np)return;const i=t.localX,n=t.localY;if(null===this.zp)this.nm(t);else{this.Ep=!1;const s=f(this.Ip),e=s.x+(i-this.zp.x),r=s.y+(n-this.zp.y);this.Gp(e,r,t)}}_v(t){0===this.$v().W().trackingMode.exitMode&&(this.Ep=!0),this.om(),this.sm(t)}wr(t,i){const n=this.Np;return null===n?null:function(t,i,n){const s=t.Uo(),e=function(t,i,n){var s,e;let r,h;for(const o of t){const t=null!==(e=null===(s=o.va)||void 0===s?void 0:s.call(o,i,n))&&void 0!==e?e:[];for(const i of t)l=i.zOrder,(!(a=null==r?void 0:r.zOrder)||"top"===l&&"top"!==a||"normal"===l&&"bottom"===a)&&(r=i,h=o)}var l,a;return r&&h?{Ev:r,Hc:h}:null}(s,i,n);if("top"===(null==e?void 0:e.Ev.zOrder))return ys(e);for(const r of s){if(e&&e.Hc===r&&"bottom"!==e.Ev.zOrder&&!e.Ev.isBackground)return ys(e);const s=Cs(r.Pn(t),i,n);if(null!==s)return{Hc:r,Vv:s.Vv,zv:s.zv};if(e&&e.Hc===r&&"bottom"!==e.Ev.zOrder&&e.Ev.isBackground)return ys(e)}return(null==e?void 0:e.Ev)?ys(e):null}(n,t,i)}_m(t,i){f("left"===i?this.Cp:this.Tp).cp(Jn({width:t,height:this.Lv.height}))}um(){return this.Lv}cp(t){Qn(this.Lv,t)||(this.Lv=t,this.jv=!0,this.Gv.resizeCanvasElement(t),this.Jv.resizeCanvasElement(t),this.jv=!1,this.Wp.style.width=t.width+"px",this.Wp.style.height=t.height+"px")}dm(){const t=f(this.Np);t.P_(t.R_()),t.P_(t.D_());for(const i of t.Va())if(t.vr(i)){const n=i.Dt();null!==n&&t.P_(n),i.On()}}xp(){return this.Gv.bitmapSize}Sp(t,i,n){const s=this.xp();s.width>0&&s.height>0&&t.drawImage(this.Gv.canvasElement,i,n)}vp(t){if(0===t)return;if(null===this.Np)return;if(t>1&&this.dm(),null!==this.Cp&&this.Cp.vp(t),null!==this.Tp&&this.Tp.vp(t),1!==t){this.Gv.applySuggestedBitmapSize();const t=es(this.Gv);null!==t&&(t.useBitmapCoordinateSpace((t=>{this.mp(t)})),this.Np&&(this.fm(t,Ds),this.vm(t),this.pm(t),this.fm(t,Os),this.fm(t,Bs)))}this.Jv.applySuggestedBitmapSize();const i=es(this.Jv);null!==i&&(i.useBitmapCoordinateSpace((({context:t,bitmapSize:i})=>{t.clearRect(0,0,i.width,i.height)})),this.bm(i),this.fm(i,Vs))}wm(){return this.Cp}gm(){return this.Tp}bp(t,i){this.fm(t,i)}Fp(){null!==this.Np&&this.Np.W_().p(this),this.Np=null}tm(t){this.im(this.Op,t)}im(t,i){const n=i.localX,s=i.localY;t.M()&&t.m(this.$i().St().Nu(n),{x:n,y:s},i)}mp({context:t,bitmapSize:i}){const{width:n,height:s}=i,e=this.$i(),r=e.q(),h=e.bd();r===h?Y(t,0,0,n,s,h):K(t,0,0,n,s,r,h)}vm(t){const i=f(this.Np).j_().qh().gt();null!==i&&i.X(t,!1)}pm(t){const i=this.$i().Yc();this.Mm(t,Os,vs,i),this.Mm(t,Os,ps,i)}bm(t){this.Mm(t,Os,ps,this.$i().Zc())}fm(t,i){const n=f(this.Np).Uo();for(const s of n)this.Mm(t,i,vs,s);for(const s of n)this.Mm(t,i,ps,s)}Mm(t,i,n,s){const e=f(this.Np),r=e.$t().Wc(),h=null!==r&&r.Hc===s,l=null!==r&&h&&void 0!==r.zv?r.zv.Mr:void 0;ms(i,(i=>n(i,t,h,l)),s,e)}Zp(){if(null===this.Np)return;const t=this.Qd,i=this.Np.R_().W().visible,n=this.Np.D_().W().visible;i||null===this.Cp||(this.jp.removeChild(this.Cp.lp()),this.Cp.S(),this.Cp=null),n||null===this.Tp||(this.Hp.removeChild(this.Tp.lp()),this.Tp.S(),this.Tp=null);const s=t.$t().ud();i&&null===this.Cp&&(this.Cp=new Rs(this,t.W(),s,"left"),this.jp.appendChild(this.Cp.lp())),n&&null===this.Tp&&(this.Tp=new Rs(this,t.W(),s,"right"),this.Hp.appendChild(this.Tp.lp()))}xm(t){return t.Dv&&this.Ap||null!==this.zp}Sm(t){return Math.max(0,Math.min(t,this.Lv.width-1))}km(t){return Math.max(0,Math.min(t,this.Lv.height-1))}Gp(t,i,n){this.$i().ld(this.Sm(t),this.km(i),n,f(this.Np))}hm(){this.$i().od()}om(){this.Ep&&(this.zp=null,this.hm())}rm(t,i,n){this.zp=t,this.Ep=!1,this.Gp(i.x,i.y,n);const s=this.$i().Zc();this.Ip={x:s.Yt(),y:s.Zt()}}$i(){return this.Qd.$t()}sm(t){if(!this.Dp)return;const i=this.$i(),n=this.fp();if(i.E_(n,n.vn()),this.Rp=null,this.Dp=!1,i.ed(),null!==this.Lp){const t=performance.now(),n=i.St();this.Lp.Or(n.Hu(),t),this.Lp.Qu(t)||i.Zn(this.Lp)}}Kp(){this.zp=null}Jp(){if(!this.Np)return;if(this.$i().Un(),document.activeElement!==document.body&&document.activeElement!==document.documentElement)f(document.activeElement).blur();else{const t=document.getSelection();null!==t&&t.removeAllRanges()}!this.Np.vn().Ni()&&this.$i().St().Ni()}nm(t){if(null===this.Np)return;const i=this.$i(),n=i.St();if(n.Ni())return;const s=this.Qd.W(),e=s.handleScroll,r=s.kineticScroll;if((!e.pressedMouseMove||t.Dv)&&(!e.horzTouchDrag&&!e.vertTouchDrag||!t.Dv))return;const h=this.Np.vn(),l=performance.now();if(null!==this.Rp||this.xm(t)||(this.Rp={x:t.clientX,y:t.clientY,Bd:l,ym:t.localX,Cm:t.localY}),null!==this.Rp&&!this.Dp&&(this.Rp.x!==t.clientX||this.Rp.y!==t.clientY)){if(t.Dv&&r.touch||!t.Dv&&r.mouse){const t=n.le();this.Lp=new us(.2/t,7/t,.997,15/t),this.Lp.Yd(n.Hu(),this.Rp.Bd)}else this.Lp=null;h.Ni()||i.A_(this.Np,h,t.localY),i.nd(t.localX),this.Dp=!0}this.Dp&&(h.Ni()||i.z_(this.Np,h,t.localY),i.sd(t.localX),null!==this.Lp&&this.Lp.Yd(n.Hu(),l))}}class zs{constructor(t,i,n,s,e){this.ft=!0,this.Lv=Jn({width:0,height:0}),this.Hv=()=>this.vp(3),this.qv="left"===t,this.Bc=n.ud,this.cn=i,this.Tm=s,this.Pm=e,this.Kv=document.createElement("div"),this.Kv.style.width="25px",this.Kv.style.height="100%",this.Kv.style.overflow="hidden",this.Gv=ds(this.Kv,Jn({width:16,height:16})),this.Gv.subscribeSuggestedBitmapSizeChanged(this.Hv)}S(){this.Gv.unsubscribeSuggestedBitmapSizeChanged(this.Hv),fs(this.Gv.canvasElement),this.Gv.dispose()}lp(){return this.Kv}um(){return this.Lv}cp(t){Qn(this.Lv,t)||(this.Lv=t,this.Gv.resizeCanvasElement(t),this.Kv.style.width=`${t.width}px`,this.Kv.style.height=`${t.height}px`,this.ft=!0)}vp(t){if(t<3&&!this.ft)return;if(0===this.Lv.width||0===this.Lv.height)return;this.ft=!1,this.Gv.applySuggestedBitmapSize();const i=es(this.Gv);null!==i&&i.useBitmapCoordinateSpace((t=>{this.mp(t),this.ze(t)}))}xp(){return this.Gv.bitmapSize}Sp(t,i,n){const s=this.xp();s.width>0&&s.height>0&&t.drawImage(this.Gv.canvasElement,i,n)}ze({context:t,bitmapSize:i,horizontalPixelRatio:n,verticalPixelRatio:s}){if(!this.Tm())return;t.fillStyle=this.cn.timeScale.borderColor;const e=Math.floor(this.Bc.W().C*n),r=Math.floor(this.Bc.W().C*s),h=this.qv?i.width-e:0;t.fillRect(h,0,e,r)}mp({context:t,bitmapSize:i}){Y(t,0,0,i.width,i.height,this.Pm())}}function Es(t){return i=>{var n,s;return null!==(s=null===(n=i.fa)||void 0===n?void 0:n.call(i,t))&&void 0!==s?s:[]}}const Is=Es("normal"),Ls=Es("top"),Ns=Es("bottom");class Fs{constructor(t,i){this.Rm=null,this.Dm=null,this.k=null,this.Om=!1,this.Lv=Jn({width:0,height:0}),this.Bm=new C,this.Fv=new Jt(5),this.jv=!1,this.Hv=()=>{this.jv||this.Qd.$t().Uh()},this.Uv=()=>{this.jv||this.Qd.$t().Uh()},this.Qd=t,this.q_=i,this.cn=t.W().layout,this.Xd=document.createElement("tr"),this.Vm=document.createElement("td"),this.Vm.style.padding="0",this.Am=document.createElement("td"),this.Am.style.padding="0",this.Kv=document.createElement("td"),this.Kv.style.height="25px",this.Kv.style.padding="0",this.zm=document.createElement("div"),this.zm.style.width="100%",this.zm.style.height="100%",this.zm.style.position="relative",this.zm.style.overflow="hidden",this.Kv.appendChild(this.zm),this.Gv=ds(this.zm,Jn({width:16,height:16})),this.Gv.subscribeSuggestedBitmapSizeChanged(this.Hv);const n=this.Gv.canvasElement;n.style.position="absolute",n.style.zIndex="1",n.style.left="0",n.style.top="0",this.Jv=ds(this.zm,Jn({width:16,height:16})),this.Jv.subscribeSuggestedBitmapSizeChanged(this.Uv);const s=this.Jv.canvasElement;s.style.position="absolute",s.style.zIndex="2",s.style.left="0",s.style.top="0",this.Xd.appendChild(this.Vm),this.Xd.appendChild(this.Kv),this.Xd.appendChild(this.Am),this.Em(),this.Qd.$t().g_().l(this.Em.bind(this),this),this.hp=new ws(this.Jv.canvasElement,this,{ev:()=>!0,rv:()=>!this.Qd.W().handleScroll.horzTouchDrag})}S(){this.hp.S(),null!==this.Rm&&this.Rm.S(),null!==this.Dm&&this.Dm.S(),this.Jv.unsubscribeSuggestedBitmapSizeChanged(this.Uv),fs(this.Jv.canvasElement),this.Jv.dispose(),this.Gv.unsubscribeSuggestedBitmapSizeChanged(this.Hv),fs(this.Gv.canvasElement),this.Gv.dispose()}lp(){return this.Xd}Im(){return this.Rm}Lm(){return this.Dm}bv(t){if(this.Om)return;this.Om=!0;const i=this.Qd.$t();!i.St().Ni()&&this.Qd.W().handleScale.axisPressedMouseMove.time&&i.Jc(t.localX)}pv(t){this.bv(t)}wv(){const t=this.Qd.$t();!t.St().Ni()&&this.Om&&(this.Om=!1,this.Qd.W().handleScale.axisPressedMouseMove.time&&t.hd())}av(t){const i=this.Qd.$t();!i.St().Ni()&&this.Qd.W().handleScale.axisPressedMouseMove.time&&i.rd(t.localX)}hv(t){this.av(t)}cv(){this.Om=!1;const t=this.Qd.$t();t.St().Ni()&&!this.Qd.W().handleScale.axisPressedMouseMove.time||t.hd()}_v(){this.cv()}qf(){this.Qd.W().handleScale.axisDoubleClickReset.time&&this.Qd.$t().Kn()}jf(){this.qf()}Qf(){this.Qd.$t().W().handleScale.axisPressedMouseMove.time&&this.kp(1)}Pv(){this.kp(0)}um(){return this.Lv}Nm(){return this.Bm}Fm(t,i,n){Qn(this.Lv,t)||(this.Lv=t,this.jv=!0,this.Gv.resizeCanvasElement(t),this.Jv.resizeCanvasElement(t),this.jv=!1,this.Kv.style.width=`${t.width}px`,this.Kv.style.height=`${t.height}px`,this.Bm.m(t)),null!==this.Rm&&this.Rm.cp(Jn({width:i,height:t.height})),null!==this.Dm&&this.Dm.cp(Jn({width:n,height:t.height}))}Wm(){const t=this.jm();return Math.ceil(t.C+t.T+t.P+t.L+t.V+t.Hm)}bt(){this.Qd.$t().St().Ha()}xp(){return this.Gv.bitmapSize}Sp(t,i,n){const s=this.xp();s.width>0&&s.height>0&&t.drawImage(this.Gv.canvasElement,i,n)}vp(t){if(0===t)return;if(1!==t){this.Gv.applySuggestedBitmapSize();const i=es(this.Gv);null!==i&&(i.useBitmapCoordinateSpace((t=>{this.mp(t),this.ze(t),this.$m(i,Ns)})),this.wp(i),this.$m(i,Is)),null!==this.Rm&&this.Rm.vp(t),null!==this.Dm&&this.Dm.vp(t)}this.Jv.applySuggestedBitmapSize();const i=es(this.Jv);null!==i&&(i.useBitmapCoordinateSpace((({context:t,bitmapSize:i})=>{t.clearRect(0,0,i.width,i.height)})),this.Um([...this.Qd.$t().wt(),this.Qd.$t().Zc()],i),this.$m(i,Ls))}$m(t,i){const n=this.Qd.$t().wt();for(const s of n)ms(i,(i=>vs(i,t,!1,void 0)),s,void 0);for(const s of n)ms(i,(i=>ps(i,t,!1,void 0)),s,void 0)}mp({context:t,bitmapSize:i}){Y(t,0,0,i.width,i.height,this.Qd.$t().bd())}ze({context:t,bitmapSize:i,verticalPixelRatio:n}){if(this.Qd.W().timeScale.borderVisible){t.fillStyle=this.qm();const s=Math.max(1,Math.floor(this.jm().C*n));t.fillRect(0,0,i.width,s)}}wp(t){const i=this.Qd.$t().St(),n=i.Ha();if(!n||0===n.length)return;const s=this.q_.maxTickMarkWeight(n),e=this.jm(),r=i.W();r.borderVisible&&r.ticksVisible&&t.useBitmapCoordinateSpace((({context:t,horizontalPixelRatio:i,verticalPixelRatio:s})=>{t.strokeStyle=this.qm(),t.fillStyle=this.qm();const r=Math.max(1,Math.floor(i)),h=Math.floor(.5*i);t.beginPath();const l=Math.round(e.T*s);for(let s=n.length;s--;){const e=Math.round(n[s].coord*i);t.rect(e-h,0,r,l)}t.fill()})),t.useMediaCoordinateSpace((({context:t})=>{const i=e.C+e.T+e.L+e.P/2;t.textAlign="center",t.textBaseline="middle",t.fillStyle=this.$(),t.font=this._p();for(const e of n)if(e.weight<s){const n=e.needAlignCoordinate?this.Ym(t,e.coord,e.label):e.coord;t.fillText(e.label,n,i)}this.Qd.W().timeScale.allowBoldLabels&&(t.font=this.Zm());for(const e of n)if(e.weight>=s){const n=e.needAlignCoordinate?this.Ym(t,e.coord,e.label):e.coord;t.fillText(e.label,n,i)}}))}Ym(t,i,n){const s=this.Fv.xi(t,n),e=s/2,r=Math.floor(i-e)+.5;return r<0?i+=Math.abs(0-r):r+s>this.Lv.width&&(i-=Math.abs(this.Lv.width-(r+s))),i}Um(t,i){const n=this.jm();for(const s of t)for(const t of s.Qi())t.gt().X(i,n)}qm(){return this.Qd.W().timeScale.borderColor}$(){return this.cn.textColor}j(){return this.cn.fontSize}_p(){return E(this.j(),this.cn.fontFamily)}Zm(){return E(this.j(),this.cn.fontFamily,"bold")}jm(){null===this.k&&(this.k={C:1,N:NaN,L:NaN,V:NaN,ji:NaN,T:5,P:NaN,R:"",Wi:new Jt,Hm:0});const t=this.k,i=this._p();if(t.R!==i){const n=this.j();t.P=n,t.R=i,t.L=3*n/12,t.V=3*n/12,t.ji=9*n/12,t.N=0,t.Hm=4*n/12,t.Wi.nr()}return this.k}kp(t){this.Kv.style.cursor=1===t?"ew-resize":"default"}Em(){const t=this.Qd.$t(),i=t.W();i.leftPriceScale.visible||null===this.Rm||(this.Vm.removeChild(this.Rm.lp()),this.Rm.S(),this.Rm=null),i.rightPriceScale.visible||null===this.Dm||(this.Am.removeChild(this.Dm.lp()),this.Dm.S(),this.Dm=null);const n={ud:this.Qd.$t().ud()},s=()=>i.leftPriceScale.borderVisible&&t.St().W().borderVisible,e=()=>t.bd();i.leftPriceScale.visible&&null===this.Rm&&(this.Rm=new zs("left",i,n,s,e),this.Vm.appendChild(this.Rm.lp())),i.rightPriceScale.visible&&null===this.Dm&&(this.Dm=new zs("right",i,n,s,e),this.Am.appendChild(this.Dm.lp()))}}const Ws=!!rs&&!!navigator.userAgentData&&navigator.userAgentData.brands.some((t=>t.brand.includes("Chromium")))&&!!rs&&((null===(js=null===navigator||void 0===navigator?void 0:navigator.userAgentData)||void 0===js?void 0:js.platform)?"Windows"===navigator.userAgentData.platform:navigator.userAgent.toLowerCase().indexOf("win")>=0);var js;class Hs{constructor(t,i,n){var s;this.Xm=[],this.Km=0,this.ho=0,this.__=0,this.Gm=0,this.Jm=0,this.Qm=null,this.tb=!1,this.Op=new C,this.Bp=new C,this.Rc=new C,this.ib=null,this.nb=null,this.Jd=t,this.cn=i,this.q_=n,this.Xd=document.createElement("div"),this.Xd.classList.add("tv-lightweight-charts"),this.Xd.style.overflow="hidden",this.Xd.style.direction="ltr",this.Xd.style.width="100%",this.Xd.style.height="100%",(s=this.Xd).style.userSelect="none",s.style.webkitUserSelect="none",s.style.msUserSelect="none",s.style.MozUserSelect="none",s.style.webkitTapHighlightColor="transparent",this.sb=document.createElement("table"),this.sb.setAttribute("cellspacing","0"),this.Xd.appendChild(this.sb),this.eb=this.rb.bind(this),$s(this.cn)&&this.hb(!0),this.$i=new Vn(this.Oc.bind(this),this.cn,n),this.$t().Xc().l(this.lb.bind(this),this),this.ab=new Fs(this,this.q_),this.sb.appendChild(this.ab.lp());const e=i.autoSize&&this.ob();let r=this.cn.width,h=this.cn.height;if(e||0===r||0===h){const i=t.getBoundingClientRect();r=r||i.width,h=h||i.height}this._b(r,h),this.ub(),t.appendChild(this.Xd),this.cb(),this.$i.St().ec().l(this.$i.Kl.bind(this.$i),this),this.$i.g_().l(this.$i.Kl.bind(this.$i),this)}$t(){return this.$i}W(){return this.cn}Yp(){return this.Xm}fb(){return this.ab}S(){this.hb(!1),0!==this.Km&&window.cancelAnimationFrame(this.Km),this.$i.Xc().p(this),this.$i.St().ec().p(this),this.$i.g_().p(this),this.$i.S();for(const t of this.Xm)this.sb.removeChild(t.lp()),t.lm().p(this),t.am().p(this),t.S();this.Xm=[],f(this.ab).S(),null!==this.Xd.parentElement&&this.Xd.parentElement.removeChild(this.Xd),this.Rc.S(),this.Op.S(),this.Bp.S(),this.pb()}_b(t,i,n=!1){if(this.ho===i&&this.__===t)return;const s=function(t){const i=Math.floor(t.width),n=Math.floor(t.height);return Jn({width:i-i%2,height:n-n%2})}(Jn({width:t,height:i}));this.ho=s.height,this.__=s.width;const e=this.ho+"px",r=this.__+"px";f(this.Xd).style.height=e,f(this.Xd).style.width=r,this.sb.style.height=e,this.sb.style.width=r,n?this.mb(lt.es(),performance.now()):this.$i.Kl()}vp(t){void 0===t&&(t=lt.es());for(let i=0;i<this.Xm.length;i++)this.Xm[i].vp(t.Hn(i).Fn);this.cn.timeScale.visible&&this.ab.vp(t.jn())}$h(t){const i=$s(this.cn);this.$i.$h(t);const n=$s(this.cn);n!==i&&this.hb(n),this.cb(),this.bb(t)}lm(){return this.Op}am(){return this.Bp}Xc(){return this.Rc}wb(){null!==this.Qm&&(this.mb(this.Qm,performance.now()),this.Qm=null);const t=this.gb(null),i=document.createElement("canvas");i.width=t.width,i.height=t.height;const n=f(i.getContext("2d"));return this.gb(n),i}Mb(t){if("left"===t&&!this.xb())return 0;if("right"===t&&!this.Sb())return 0;if(0===this.Xm.length)return 0;return f("left"===t?this.Xm[0].wm():this.Xm[0].gm()).dp()}kb(){return this.cn.autoSize&&null!==this.ib}yb(){return this.Xd}Qp(t){this.nb=t,this.nb?this.yb().style.setProperty("cursor",t):this.yb().style.removeProperty("cursor")}Cb(){return this.nb}Tb(){return d(this.Xm[0]).um()}bb(t){(void 0!==t.autoSize||!this.ib||void 0===t.width&&void 0===t.height)&&(t.autoSize&&!this.ib&&this.ob(),!1===t.autoSize&&null!==this.ib&&this.pb(),t.autoSize||void 0===t.width&&void 0===t.height||this._b(t.width||this.__,t.height||this.ho))}gb(t){let i=0,n=0;const s=this.Xm[0],e=(i,n)=>{let s=0;for(let e=0;e<this.Xm.length;e++){const r=this.Xm[e],h=f("left"===i?r.wm():r.gm()),l=h.xp();null!==t&&h.Sp(t,n,s),s+=l.height}};if(this.xb()){e("left",0);i+=f(s.wm()).xp().width}for(let s=0;s<this.Xm.length;s++){const e=this.Xm[s],r=e.xp();null!==t&&e.Sp(t,i,n),n+=r.height}if(i+=s.xp().width,this.Sb()){e("right",i);i+=f(s.gm()).xp().width}const r=(i,n,s)=>{f("left"===i?this.ab.Im():this.ab.Lm()).Sp(f(t),n,s)};if(this.cn.timeScale.visible){const i=this.ab.xp();if(null!==t){let e=0;this.xb()&&(r("left",e,n),e=f(s.wm()).xp().width),this.ab.Sp(t,e,n),e+=i.width,this.Sb()&&r("right",e,n)}n+=i.height}return Jn({width:i,height:n})}Pb(){let t=0,i=0,n=0;for(const s of this.Xm)this.xb()&&(i=Math.max(i,f(s.wm()).op(),this.cn.leftPriceScale.minimumWidth)),this.Sb()&&(n=Math.max(n,f(s.gm()).op(),this.cn.rightPriceScale.minimumWidth)),t+=s.M_();i=as(i),n=as(n);const s=this.__,e=this.ho,r=Math.max(s-i-n,0),h=this.cn.timeScale.visible;let l=h?Math.max(this.ab.Wm(),this.cn.timeScale.minimumHeight):0;var a;l=(a=l)+a%2;const o=0+l,_=e<o?0:e-o,u=_/t;let c=0;for(let t=0;t<this.Xm.length;++t){const s=this.Xm[t];s.qp(this.$i.qc()[t]);let e=0,h=0;h=t===this.Xm.length-1?_-c:Math.round(s.M_()*u),e=Math.max(h,2),c+=e,s.cp(Jn({width:r,height:e})),this.xb()&&s._m(i,"left"),this.Sb()&&s._m(n,"right"),s.fp()&&this.$i.Kc(s.fp(),e)}this.ab.Fm(Jn({width:h?r:0,height:l}),h?i:0,h?n:0),this.$i.S_(r),this.Gm!==i&&(this.Gm=i),this.Jm!==n&&(this.Jm=n)}hb(t){t?this.Xd.addEventListener("wheel",this.eb,{passive:!1}):this.Xd.removeEventListener("wheel",this.eb)}Rb(t){switch(t.deltaMode){case t.DOM_DELTA_PAGE:return 120;case t.DOM_DELTA_LINE:return 32}return Ws?1/window.devicePixelRatio:1}rb(t){if(!(0!==t.deltaX&&this.cn.handleScroll.mouseWheel||0!==t.deltaY&&this.cn.handleScale.mouseWheel))return;const i=this.Rb(t),n=i*t.deltaX/100,s=-i*t.deltaY/100;if(t.cancelable&&t.preventDefault(),0!==s&&this.cn.handleScale.mouseWheel){const i=Math.sign(s)*Math.min(1,Math.abs(s)),n=t.clientX-this.Xd.getBoundingClientRect().left;this.$t().Qc(n,i)}0!==n&&this.cn.handleScroll.mouseWheel&&this.$t().td(-80*n)}mb(t,i){var n;const s=t.jn();3===s&&this.Db(),3!==s&&2!==s||(this.Ob(t),this.Bb(t,i),this.ab.bt(),this.Xm.forEach((t=>{t.Xp()})),3===(null===(n=this.Qm)||void 0===n?void 0:n.jn())&&(this.Qm.ts(t),this.Db(),this.Ob(this.Qm),this.Bb(this.Qm,i),t=this.Qm,this.Qm=null)),this.vp(t)}Bb(t,i){for(const n of t.Qn())this.ns(n,i)}Ob(t){const i=this.$i.qc();for(let n=0;n<i.length;n++)t.Hn(n).Wn&&i[n].N_()}ns(t,i){const n=this.$i.St();switch(t.qn){case 0:n.hc();break;case 1:n.lc(t.Ot);break;case 2:n.Gn(t.Ot);break;case 3:n.Jn(t.Ot);break;case 4:n.qu();break;case 5:t.Ot.Qu(i)||n.Jn(t.Ot.tc(i))}}Oc(t){null!==this.Qm?this.Qm.ts(t):this.Qm=t,this.tb||(this.tb=!0,this.Km=window.requestAnimationFrame((t=>{if(this.tb=!1,this.Km=0,null!==this.Qm){const i=this.Qm;this.Qm=null,this.mb(i,t);for(const n of i.Qn())if(5===n.qn&&!n.Ot.Qu(t)){this.$t().Zn(n.Ot);break}}})))}Db(){this.ub()}ub(){const t=this.$i.qc(),i=t.length,n=this.Xm.length;for(let t=i;t<n;t++){const t=d(this.Xm.pop());this.sb.removeChild(t.lp()),t.lm().p(this),t.am().p(this),t.S()}for(let s=n;s<i;s++){const i=new As(this,t[s]);i.lm().l(this.Vb.bind(this),this),i.am().l(this.Ab.bind(this),this),this.Xm.push(i),this.sb.insertBefore(i.lp(),this.ab.lp())}for(let n=0;n<i;n++){const i=t[n],s=this.Xm[n];s.fp()!==i?s.qp(i):s.Up()}this.cb(),this.Pb()}zb(t,i,n){var s;const e=new Map;if(null!==t){this.$i.wt().forEach((i=>{const n=i.zn().ll(t);null!==n&&e.set(i,n)}))}let r;if(null!==t){const i=null===(s=this.$i.St().Ui(t))||void 0===s?void 0:s.originalTime;void 0!==i&&(r=i)}const h=this.$t().Wc(),l=null!==h&&h.Hc instanceof Yi?h.Hc:void 0,a=null!==h&&void 0!==h.zv?h.zv.gr:void 0;return{Eb:r,ee:null!=t?t:void 0,Ib:null!=i?i:void 0,Lb:l,Nb:e,Fb:a,Wb:null!=n?n:void 0}}Vb(t,i,n){this.Op.m((()=>this.zb(t,i,n)))}Ab(t,i,n){this.Bp.m((()=>this.zb(t,i,n)))}lb(t,i,n){this.Rc.m((()=>this.zb(t,i,n)))}cb(){const t=this.cn.timeScale.visible?"":"none";this.ab.lp().style.display=t}xb(){return this.Xm[0].fp().R_().W().visible}Sb(){return this.Xm[0].fp().D_().W().visible}ob(){return"ResizeObserver"in window&&(this.ib=new ResizeObserver((t=>{const i=t.find((t=>t.target===this.Jd));i&&this._b(i.contentRect.width,i.contentRect.height)})),this.ib.observe(this.Jd,{box:"border-box"}),!0)}pb(){null!==this.ib&&this.ib.disconnect(),this.ib=null}}function $s(t){return Boolean(t.handleScroll.mouseWheel||t.handleScale.mouseWheel)}function Us(t){return function(t){return void 0!==t.open}(t)||function(t){return void 0!==t.value}(t)}function qs(t,i){var n={};for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&i.indexOf(s)<0&&(n[s]=t[s]);if(null!=t&&"function"==typeof Object.getOwnPropertySymbols){var e=0;for(s=Object.getOwnPropertySymbols(t);e<s.length;e++)i.indexOf(s[e])<0&&Object.prototype.propertyIsEnumerable.call(t,s[e])&&(n[s[e]]=t[s[e]])}return n}function Ys(t,i,n,s){const e=n.value,r={ee:i,ot:t,Ot:[e,e,e,e],Eb:s};return void 0!==n.color&&(r.O=n.color),r}function Zs(t,i,n,s){const e=n.value,r={ee:i,ot:t,Ot:[e,e,e,e],Eb:s};return void 0!==n.lineColor&&(r.lt=n.lineColor),void 0!==n.topColor&&(r.Ps=n.topColor),void 0!==n.bottomColor&&(r.Rs=n.bottomColor),r}function Xs(t,i,n,s){const e=n.value,r={ee:i,ot:t,Ot:[e,e,e,e],Eb:s};return void 0!==n.topLineColor&&(r.Re=n.topLineColor),void 0!==n.bottomLineColor&&(r.De=n.bottomLineColor),void 0!==n.topFillColor1&&(r.ke=n.topFillColor1),void 0!==n.topFillColor2&&(r.ye=n.topFillColor2),void 0!==n.bottomFillColor1&&(r.Ce=n.bottomFillColor1),void 0!==n.bottomFillColor2&&(r.Te=n.bottomFillColor2),r}function Ks(t,i,n,s){const e={ee:i,ot:t,Ot:[n.open,n.high,n.low,n.close],Eb:s};return void 0!==n.color&&(e.O=n.color),e}function Gs(t,i,n,s){const e={ee:i,ot:t,Ot:[n.open,n.high,n.low,n.close],Eb:s};return void 0!==n.color&&(e.O=n.color),void 0!==n.borderColor&&(e.Bt=n.borderColor),void 0!==n.wickColor&&(e.Xh=n.wickColor),e}function Js(t,i,n,s,e){const r=d(e)(n),h=Math.max(...r),l=Math.min(...r),a=r[r.length-1],o=[a,h,l,a],_=n,{time:u,color:c}=_;return{ee:i,ot:t,Ot:o,Eb:s,$e:qs(_,["time","color"]),O:c}}function Qs(t){return void 0!==t.Ot}function te(t,i){return void 0!==i.customValues&&(t.jb=i.customValues),t}function ie(t){return(i,n,s,e,r,h)=>function(t,i){return i?i(t):void 0===(n=t).open&&void 0===n.value;var n}(s,h)?te({ot:i,ee:n,Eb:e},s):te(t(i,n,s,e,r),s)}function ne(t){return{Candlestick:ie(Gs),Bar:ie(Ks),Area:ie(Zs),Baseline:ie(Xs),Histogram:ie(Ys),Line:ie(Ys),Custom:ie(Js)}[t]}function se(t){return{ee:0,Hb:new Map,la:t}}function ee(t,i){if(void 0!==t&&0!==t.length)return{$b:i.key(t[0].ot),Ub:i.key(t[t.length-1].ot)}}function re(t){let i;return t.forEach((t=>{void 0===i&&(i=t.Eb)})),d(i)}class he{constructor(t){this.qb=new Map,this.Yb=new Map,this.Zb=new Map,this.Xb=[],this.q_=t}S(){this.qb.clear(),this.Yb.clear(),this.Zb.clear(),this.Xb=[]}Kb(t,i){let n=0!==this.qb.size,s=!1;const e=this.Yb.get(t);if(void 0!==e)if(1===this.Yb.size)n=!1,s=!0,this.qb.clear();else for(const i of this.Xb)i.pointData.Hb.delete(t)&&(s=!0);let r=[];if(0!==i.length){const n=i.map((t=>t.time)),e=this.q_.createConverterToInternalObj(i),h=ne(t.Qh()),l=t.Ca(),a=t.Ta();r=i.map(((i,r)=>{const o=e(i.time),_=this.q_.key(o);let u=this.qb.get(_);void 0===u&&(u=se(o),this.qb.set(_,u),s=!0);const c=h(o,u.ee,i,n[r],l,a);return u.Hb.set(t,c),c}))}n&&this.Gb(),this.Jb(t,r);let h=-1;if(s){const t=[];this.qb.forEach((i=>{t.push({timeWeight:0,time:i.la,pointData:i,originalTime:re(i.Hb)})})),t.sort(((t,i)=>this.q_.key(t.time)-this.q_.key(i.time))),h=this.Qb(t)}return this.tw(t,h,function(t,i,n){const s=ee(t,n),e=ee(i,n);if(void 0!==s&&void 0!==e)return{ta:s.Ub>=e.Ub&&s.$b>=e.$b}}(this.Yb.get(t),e,this.q_))}vd(t){return this.Kb(t,[])}iw(t,i){const n=i;!function(t){void 0===t.Eb&&(t.Eb=t.time)}(n),this.q_.preprocessData(i);const s=this.q_.createConverterToInternalObj([i])(i.time),e=this.Zb.get(t);if(void 0!==e&&this.q_.key(s)<this.q_.key(e))throw new Error(`Cannot update oldest data, last time=${e}, new time=${s}`);let r=this.qb.get(this.q_.key(s));const h=void 0===r;void 0===r&&(r=se(s),this.qb.set(this.q_.key(s),r));const l=ne(t.Qh()),a=t.Ca(),o=t.Ta(),_=l(s,r.ee,i,n.Eb,a,o);r.Hb.set(t,_),this.nw(t,_);const u={ta:Qs(_)};if(!h)return this.tw(t,-1,u);const c={timeWeight:0,time:r.la,pointData:r,originalTime:re(r.Hb)},d=Rt(this.Xb,this.q_.key(c.time),((t,i)=>this.q_.key(t.time)<i));this.Xb.splice(d,0,c);for(let t=d;t<this.Xb.length;++t)le(this.Xb[t].pointData,t);return this.q_.fillWeightsForPoints(this.Xb,d),this.tw(t,d,u)}nw(t,i){let n=this.Yb.get(t);void 0===n&&(n=[],this.Yb.set(t,n));const s=0!==n.length?n[n.length-1]:null;null===s||this.q_.key(i.ot)>this.q_.key(s.ot)?Qs(i)&&n.push(i):Qs(i)?n[n.length-1]=i:n.splice(-1,1),this.Zb.set(t,i.ot)}Jb(t,i){0!==i.length?(this.Yb.set(t,i.filter(Qs)),this.Zb.set(t,i[i.length-1].ot)):(this.Yb.delete(t),this.Zb.delete(t))}Gb(){for(const t of this.Xb)0===t.pointData.Hb.size&&this.qb.delete(this.q_.key(t.time))}Qb(t){let i=-1;for(let n=0;n<this.Xb.length&&n<t.length;++n){const s=this.Xb[n],e=t[n];if(this.q_.key(s.time)!==this.q_.key(e.time)){i=n;break}e.timeWeight=s.timeWeight,le(e.pointData,n)}if(-1===i&&this.Xb.length!==t.length&&(i=Math.min(this.Xb.length,t.length)),-1===i)return-1;for(let n=i;n<t.length;++n)le(t[n].pointData,n);return this.q_.fillWeightsForPoints(t,i),this.Xb=t,i}sw(){if(0===this.Yb.size)return null;let t=0;return this.Yb.forEach((i=>{0!==i.length&&(t=Math.max(t,i[i.length-1].ee))})),t}tw(t,i,n){const s={ew:new Map,St:{Lu:this.sw()}};if(-1!==i)this.Yb.forEach(((i,e)=>{s.ew.set(e,{$e:i,rw:e===t?n:void 0})})),this.Yb.has(t)||s.ew.set(t,{$e:[],rw:n}),s.St.hw=this.Xb,s.St.lw=i;else{const i=this.Yb.get(t);s.ew.set(t,{$e:i||[],rw:n})}return s}}function le(t,i){t.ee=i,t.Hb.forEach((t=>{t.ee=i}))}function ae(t){const i={value:t.Ot[3],time:t.Eb};return void 0!==t.jb&&(i.customValues=t.jb),i}function oe(t){const i=ae(t);return void 0!==t.O&&(i.color=t.O),i}function _e(t){const i=ae(t);return void 0!==t.lt&&(i.lineColor=t.lt),void 0!==t.Ps&&(i.topColor=t.Ps),void 0!==t.Rs&&(i.bottomColor=t.Rs),i}function ue(t){const i=ae(t);return void 0!==t.Re&&(i.topLineColor=t.Re),void 0!==t.De&&(i.bottomLineColor=t.De),void 0!==t.ke&&(i.topFillColor1=t.ke),void 0!==t.ye&&(i.topFillColor2=t.ye),void 0!==t.Ce&&(i.bottomFillColor1=t.Ce),void 0!==t.Te&&(i.bottomFillColor2=t.Te),i}function ce(t){const i={open:t.Ot[0],high:t.Ot[1],low:t.Ot[2],close:t.Ot[3],time:t.Eb};return void 0!==t.jb&&(i.customValues=t.jb),i}function de(t){const i=ce(t);return void 0!==t.O&&(i.color=t.O),i}function fe(t){const i=ce(t),{O:n,Bt:s,Xh:e}=t;return void 0!==n&&(i.color=n),void 0!==s&&(i.borderColor=s),void 0!==e&&(i.wickColor=e),i}function ve(t){return{Area:_e,Line:oe,Baseline:ue,Histogram:oe,Bar:de,Candlestick:fe,Custom:pe}[t]}function pe(t){const i=t.Eb;return Object.assign(Object.assign({},t.$e),{time:i})}const me={vertLine:{color:"#9598A1",width:1,style:3,visible:!0,labelVisible:!0,labelBackgroundColor:"#131722"},horzLine:{color:"#9598A1",width:1,style:3,visible:!0,labelVisible:!0,labelBackgroundColor:"#131722"},mode:1},be={vertLines:{color:"#D6DCDE",style:0,visible:!0},horzLines:{color:"#D6DCDE",style:0,visible:!0}},we={background:{type:"solid",color:"#FFFFFF"},textColor:"#191919",fontSize:12,fontFamily:z,attributionLogo:!0},ge={autoScale:!0,mode:0,invertScale:!1,alignLabels:!0,borderVisible:!0,borderColor:"#2B2B43",entireTextOnly:!1,visible:!1,ticksVisible:!1,scaleMargins:{bottom:.1,top:.2},minimumWidth:0},Me={rightOffset:0,barSpacing:6,minBarSpacing:.5,fixLeftEdge:!1,fixRightEdge:!1,lockVisibleTimeRangeOnResize:!1,rightBarStaysOnScroll:!1,borderVisible:!0,borderColor:"#2B2B43",visible:!0,timeVisible:!1,secondsVisible:!0,shiftVisibleRangeOnNewBar:!0,allowShiftVisibleRangeOnWhitespaceReplacement:!1,ticksVisible:!1,uniformDistribution:!1,minimumHeight:0,allowBoldLabels:!0},xe={color:"rgba(0, 0, 0, 0)",visible:!1,fontSize:48,fontFamily:z,fontStyle:"",text:"",horzAlign:"center",vertAlign:"center"};function Se(){return{width:0,height:0,autoSize:!1,layout:we,crosshair:me,grid:be,overlayPriceScales:Object.assign({},ge),leftPriceScale:Object.assign(Object.assign({},ge),{visible:!1}),rightPriceScale:Object.assign(Object.assign({},ge),{visible:!0}),timeScale:Me,watermark:xe,localization:{locale:rs?navigator.language:"",dateFormat:"dd MMM 'yy"},handleScroll:{mouseWheel:!0,pressedMouseMove:!0,horzTouchDrag:!0,vertTouchDrag:!0},handleScale:{axisPressedMouseMove:{time:!0,price:!0},axisDoubleClickReset:{time:!0,price:!0},mouseWheel:!0,pinch:!0},kineticScroll:{mouse:!1,touch:!0},trackingMode:{exitMode:1}}}class ke{constructor(t,i){this.aw=t,this.ow=i}applyOptions(t){this.aw.$t().$c(this.ow,t)}options(){return this.Ii().W()}width(){return ht(this.ow)?this.aw.Mb(this.ow):0}Ii(){return f(this.aw.$t().Uc(this.ow)).Dt}}function ye(t,i,n){const s=qs(t,["time","originalTime"]),e=Object.assign({time:i},s);return void 0!==n&&(e.originalTime=n),e}const Ce={color:"#FF0000",price:0,lineStyle:2,lineWidth:1,lineVisible:!0,axisLabelVisible:!0,title:"",axisLabelColor:"",axisLabelTextColor:""};class Te{constructor(t){this.Nh=t}applyOptions(t){this.Nh.$h(t)}options(){return this.Nh.W()}_w(){return this.Nh}}class Pe{constructor(t,i,n,s,e){this.uw=new C,this.Ls=t,this.cw=i,this.dw=n,this.q_=e,this.fw=s}S(){this.uw.S()}priceFormatter(){return this.Ls.ba()}priceToCoordinate(t){const i=this.Ls.Ct();return null===i?null:this.Ls.Dt().Rt(t,i.Ot)}coordinateToPrice(t){const i=this.Ls.Ct();return null===i?null:this.Ls.Dt().pn(t,i.Ot)}barsInLogicalRange(t){if(null===t)return null;const i=new Mn(new bn(t.from,t.to)).lu(),n=this.Ls.zn();if(n.Ni())return null;const s=n.ll(i.Bs(),1),e=n.ll(i.ui(),-1),r=f(n.el()),h=f(n.An());if(null!==s&&null!==e&&s.ee>e.ee)return{barsBefore:t.from-r,barsAfter:h-t.to};const l={barsBefore:null===s||s.ee===r?t.from-r:s.ee-r,barsAfter:null===e||e.ee===h?h-t.to:h-e.ee};return null!==s&&null!==e&&(l.from=s.Eb,l.to=e.Eb),l}setData(t){this.q_,this.Ls.Qh(),this.cw.pw(this.Ls,t),this.mw("full")}update(t){this.Ls.Qh(),this.cw.bw(this.Ls,t),this.mw("update")}dataByIndex(t,i){const n=this.Ls.zn().ll(t,i);if(null===n)return null;return ve(this.seriesType())(n)}data(){const t=ve(this.seriesType());return this.Ls.zn().ne().map((i=>t(i)))}subscribeDataChanged(t){this.uw.l(t)}unsubscribeDataChanged(t){this.uw.v(t)}setMarkers(t){this.q_;const i=t.map((t=>ye(t,this.q_.convertHorzItemToInternal(t.time),t.time)));this.Ls.na(i)}markers(){return this.Ls.sa().map((t=>ye(t,t.originalTime,void 0)))}applyOptions(t){this.Ls.$h(t)}options(){return B(this.Ls.W())}priceScale(){return this.dw.priceScale(this.Ls.Dt().Pa())}createPriceLine(t){const i=T(B(Ce),t),n=this.Ls.ea(i);return new Te(n)}removePriceLine(t){this.Ls.ra(t._w())}seriesType(){return this.Ls.Qh()}attachPrimitive(t){this.Ls.ka(t),t.attached&&t.attached({chart:this.fw,series:this,requestUpdate:()=>this.Ls.$t().Kl()})}detachPrimitive(t){this.Ls.ya(t),t.detached&&t.detached()}mw(t){this.uw.M()&&this.uw.m(t)}}class Re{constructor(t,i,n){this.ww=new C,this.mu=new C,this.Bm=new C,this.$i=t,this.yl=t.St(),this.ab=i,this.yl.nc().l(this.gw.bind(this)),this.yl.sc().l(this.Mw.bind(this)),this.ab.Nm().l(this.xw.bind(this)),this.q_=n}S(){this.yl.nc().p(this),this.yl.sc().p(this),this.ab.Nm().p(this),this.ww.S(),this.mu.S(),this.Bm.S()}scrollPosition(){return this.yl.Hu()}scrollToPosition(t,i){i?this.yl.Ju(t,1e3):this.$i.Jn(t)}scrollToRealTime(){this.yl.Gu()}getVisibleRange(){const t=this.yl.Ou();return null===t?null:{from:t.from.originalTime,to:t.to.originalTime}}setVisibleRange(t){const i={from:this.q_.convertHorzItemToInternal(t.from),to:this.q_.convertHorzItemToInternal(t.to)},n=this.yl.zu(i);this.$i.pd(n)}getVisibleLogicalRange(){const t=this.yl.Du();return null===t?null:{from:t.Bs(),to:t.ui()}}setVisibleLogicalRange(t){c(t.from<=t.to,"The from index cannot be after the to index."),this.$i.pd(t)}resetTimeScale(){this.$i.Kn()}fitContent(){this.$i.hc()}logicalToCoordinate(t){const i=this.$i.St();return i.Ni()?null:i.zt(t)}coordinateToLogical(t){return this.yl.Ni()?null:this.yl.Nu(t)}timeToCoordinate(t){const i=this.q_.convertHorzItemToInternal(t),n=this.yl.Oa(i,!1);return null===n?null:this.yl.zt(n)}coordinateToTime(t){const i=this.$i.St(),n=i.Nu(t),s=i.Ui(n);return null===s?null:s.originalTime}width(){return this.ab.um().width}height(){return this.ab.um().height}subscribeVisibleTimeRangeChange(t){this.ww.l(t)}unsubscribeVisibleTimeRangeChange(t){this.ww.v(t)}subscribeVisibleLogicalRangeChange(t){this.mu.l(t)}unsubscribeVisibleLogicalRangeChange(t){this.mu.v(t)}subscribeSizeChange(t){this.Bm.l(t)}unsubscribeSizeChange(t){this.Bm.v(t)}applyOptions(t){this.yl.$h(t)}options(){return Object.assign(Object.assign({},B(this.yl.W())),{barSpacing:this.yl.le()})}gw(){this.ww.M()&&this.ww.m(this.getVisibleRange())}Mw(){this.mu.M()&&this.mu.m(this.getVisibleLogicalRange())}xw(t){this.Bm.m(t.width,t.height)}}function De(t){if(void 0===t||"custom"===t.type)return;const i=t;void 0!==i.minMove&&void 0===i.precision&&(i.precision=function(t){if(t>=1)return 0;let i=0;for(;i<8;i++){const n=Math.round(t);if(Math.abs(n-t)<1e-8)return i;t*=10}return i}(i.minMove))}function Oe(t){return function(t){if(O(t.handleScale)){const i=t.handleScale;t.handleScale={axisDoubleClickReset:{time:i,price:i},axisPressedMouseMove:{time:i,price:i},mouseWheel:i,pinch:i}}else if(void 0!==t.handleScale){const{axisPressedMouseMove:i,axisDoubleClickReset:n}=t.handleScale;O(i)&&(t.handleScale.axisPressedMouseMove={time:i,price:i}),O(n)&&(t.handleScale.axisDoubleClickReset={time:n,price:n})}const i=t.handleScroll;O(i)&&(t.handleScroll={horzTouchDrag:i,vertTouchDrag:i,mouseWheel:i,pressedMouseMove:i})}(t),t}class Be{constructor(t,i,n){this.Sw=new Map,this.kw=new Map,this.yw=new C,this.Cw=new C,this.Tw=new C,this.Pw=new he(i);const s=void 0===n?B(Se()):T(B(Se()),Oe(n));this.q_=i,this.aw=new Hs(t,s,i),this.aw.lm().l((t=>{this.yw.M()&&this.yw.m(this.Rw(t()))}),this),this.aw.am().l((t=>{this.Cw.M()&&this.Cw.m(this.Rw(t()))}),this),this.aw.Xc().l((t=>{this.Tw.M()&&this.Tw.m(this.Rw(t()))}),this);const e=this.aw.$t();this.Dw=new Re(e,this.aw.fb(),this.q_)}remove(){this.aw.lm().p(this),this.aw.am().p(this),this.aw.Xc().p(this),this.Dw.S(),this.aw.S(),this.Sw.clear(),this.kw.clear(),this.yw.S(),this.Cw.S(),this.Tw.S(),this.Pw.S()}resize(t,i,n){this.autoSizeActive()||this.aw._b(t,i,n)}addCustomSeries(t,i){const n=v(t),s=Object.assign(Object.assign({},h),n.defaultOptions());return this.Ow("Custom",s,i,n)}addAreaSeries(t){return this.Ow("Area",s,t)}addBaselineSeries(t){return this.Ow("Baseline",e,t)}addBarSeries(t){return this.Ow("Bar",i,t)}addCandlestickSeries(i={}){return function(t){void 0!==t.borderColor&&(t.borderUpColor=t.borderColor,t.borderDownColor=t.borderColor),void 0!==t.wickColor&&(t.wickUpColor=t.wickColor,t.wickDownColor=t.wickColor)}(i),this.Ow("Candlestick",t,i)}addHistogramSeries(t){return this.Ow("Histogram",r,t)}addLineSeries(t){return this.Ow("Line",n,t)}removeSeries(t){const i=d(this.Sw.get(t)),n=this.Pw.vd(i);this.aw.$t().vd(i),this.Bw(n),this.Sw.delete(t),this.kw.delete(i)}pw(t,i){this.Bw(this.Pw.Kb(t,i))}bw(t,i){this.Bw(this.Pw.iw(t,i))}subscribeClick(t){this.yw.l(t)}unsubscribeClick(t){this.yw.v(t)}subscribeCrosshairMove(t){this.Tw.l(t)}unsubscribeCrosshairMove(t){this.Tw.v(t)}subscribeDblClick(t){this.Cw.l(t)}unsubscribeDblClick(t){this.Cw.v(t)}priceScale(t){return new ke(this.aw,t)}timeScale(){return this.Dw}applyOptions(t){this.aw.$h(Oe(t))}options(){return this.aw.W()}takeScreenshot(){return this.aw.wb()}autoSizeActive(){return this.aw.kb()}chartElement(){return this.aw.yb()}paneSize(){const t=this.aw.Tb();return{height:t.height,width:t.width}}setCrosshairPosition(t,i,n){const s=this.Sw.get(n);if(void 0===s)return;const e=this.aw.$t().dr(s);null!==e&&this.aw.$t().ad(t,i,e)}clearCrosshairPosition(){this.aw.$t().od(!0)}Ow(t,i,n={},s){De(n.priceFormat);const e=T(B(l),B(i),n),r=this.aw.$t().dd(t,e,s),h=new Pe(r,this,this,this,this.q_);return this.Sw.set(h,r),this.kw.set(r,h),h}Bw(t){const i=this.aw.$t();i._d(t.St.Lu,t.St.hw,t.St.lw),t.ew.forEach(((t,i)=>i.J(t.$e,t.rw))),i.Wu()}Vw(t){return d(this.kw.get(t))}Rw(t){const i=new Map;t.Nb.forEach(((t,n)=>{const s=n.Qh(),e=ve(s)(t);if("Custom"!==s)c(Us(e));else{const t=n.Ta();c(!t||!1===t(e))}i.set(this.Vw(n),e)}));const n=void 0!==t.Lb&&this.kw.has(t.Lb)?this.Vw(t.Lb):void 0;return{time:t.Eb,logical:t.ee,point:t.Ib,hoveredSeries:n,hoveredObjectId:t.Fb,seriesData:i,sourceEvent:t.Wb}}}function Ve(t,i,n){let s;if(D(t)){const i=document.getElementById(t);c(null!==i,`Cannot find element in DOM with id=${t}`),s=i}else s=t;const e=new Be(s,i,n);return i.setOptions(e.options()),e}const Ae=Object.assign(Object.assign({},l),h);var ze=Object.freeze({__proto__:null,get ColorType(){return On},get CrosshairMode(){return et},get LastPriceAnimationMode(){return Rn},get LineStyle(){return o},get LineType(){return a},get MismatchDirection(){return Vi},get PriceLineSource(){return Dn},get PriceScaleMode(){return cn},get TickMarkType(){return Bn},get TrackingModeExitMode(){return Pn},createChart:function(t,i){return Ve(t,new Gn,Gn.zd(i))},createChartEx:Ve,customSeriesDefaultOptions:Ae,defaultHorzScaleBehavior:function(){return Gn},isBusinessDay:An,isUTCTimestamp:zn,version:function(){return"4.2.3"}});window.LightweightCharts=ze}();

;
/* ATLAS Console V4 — live binding runtime (CSP-safe, zero mock payloads).
   All dynamic styling goes through element.style / style.setProperty (CSSOM),
   never through inline style attributes or inline event handlers. */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var uiEn = function () {
    var lg = String(document.documentElement.lang || '').toLowerCase();
    if (lg.indexOf('en') === 0) return true;
    if (lg.indexOf('zh') === 0) return false;
    try { return localStorage.getItem('atlas_landing_lang') === 'en'; } catch (e) { return false; }
  };
  var CLAMP = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var esc = function (v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  // Live payloads carry decimal strings ("139.62", "0.72"); coerce before use.
  var nv = function (v) {
    if (typeof v === 'number') return isFinite(v) ? v : null;
    if (typeof v === 'string' && v.trim() !== '') { var x = Number(v); return isFinite(x) ? x : null; }
    return null;
  };
  var isNum = function (v) { return nv(v) != null; };
  var fmt = function (v, d) {
    var x = nv(v);
    if (x == null) return '—';
    return Math.abs(x) >= 1000 ? x.toFixed(0) : x.toFixed(d == null ? 2 : d);
  };
  var money = function (v) {
    var x = nv(v);
    if (x == null) return '—';
    return x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  var pct = function (v, d) { var x = nv(v); return x == null ? '—' : (x > 0 ? '+' : '') + x.toFixed(d == null ? 2 : d) + '%'; };
  var cleanLabel = function (t) {
    if (!t) return '';
    var label = String(t.state_label || '');
    if (label && label.indexOf('\uFFFD') < 0) return label;
    return String(t.state || '');
  };
  var dateOf = function (s) { var t = Date.parse(s || ''); return isFinite(t) ? new Date(t) : null; };
  var pad2 = function (n) { return (n < 10 ? '0' : '') + n; };
  var bjTime = function (d) {
    if (!d) return '—';
    var t = new Date(d.getTime() + 8 * 3600 * 1000);
    return t.getUTCMonth() + 1 + '/' + t.getUTCDate() + ' ' + pad2(t.getUTCHours()) + ':' + pad2(t.getUTCMinutes());
  };
  var rel = function (s) {
    var d = dateOf(s); if (!d) return '—';
    var m = Math.round((Date.now() - d.getTime()) / 60000);
    if (m < 1) return '刚刚';
    if (m < 60) return m + ' 分钟前';
    var h = Math.round(m / 60);
    if (h < 24) return h + ' 小时前';
    return Math.round(h / 24) + ' 天前';
  };
  var daysTo = function (s) {
    var d = dateOf(s); if (!d) return null;
    return Math.round((d.getTime() - Date.now()) / 86400000);
  };

  var ST = { F: 'STANDBY', L: 'WATCH_LONG', S: 'WATCH_SHORT', B: 'EMA200_BLOCKED', H: 'HOLDING', C: 'COOLDOWN' };

  var S = {
    status: null, news: null, ws: {}, barsCache: {},
    selected: null, filter: 'all', tf: '15m', showBand: true, showEma: true, showVol: true,
    bench: 'QQQ', newsScope: 'all', intelTab: 'trail', explainFilter: 'all', showResolved: false, sub: 'main',
    latency: [], hover: null, hoverY: null, idxHover: null, idxHoverY: null, eqHover: null, searchQuery: '',
    errors: [], clockTimer: null, portalTimer: null,
    pm: null, contracts: [], pendingCand: [], loadedAt: 0,
    kZoom: 80, kOffset: 0, idxZoom: 75, idxOffset: 0, wsReq: null, loopers: {},
    mcTrades: [], mcBusy: false, mcSelected: null, branch: null
  };

  /* ---------------- data access helpers ---------------- */
  function delay(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function api(url, ms) {
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, ms || 20000);
    var opt = { cache: 'no-store', headers: { Accept: 'application/json' } };
    if (ctrl) opt.signal = ctrl.signal;
    return fetch(url, opt).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + url);
      return r.json();
    }).finally(function () { clearTimeout(timer); });
  }

  function rowByPair(list, pair) {
    if (!Array.isArray(list)) return null;
    for (var i = 0; i < list.length; i++) if (list[i] && list[i].pair === pair) return list[i];
    return null;
  }
  function srcRow(name, pair) {
    var sh = S.status && S.status.source_health;
    var rows = (sh && sh.rows) || [];
    var cand = rows.filter(function (r) { return r.observer_source === name; });
    var exact = cand.filter(function (r) { return !r.pair && !pair; });
    if (exact.length) return exact[0];
    var hit = cand.filter(function (r) { return r.pair === pair; });
    if (hit.length) return hit[0];
    return cand[0] || null;
  }
  function healthOf(r) {
    if (!r) return 'UNKNOWN';
    var txt = [r.state, r.status, r.decision, r.reason].join(' ') || '';
    if (/FAIL|ERROR|BLOCK|VETO|DEGRAD|CRIT/i.test(txt)) return 'BAD';
    if (/WARN|DEGRAD|PENDING|WAIT/i.test(txt)) return 'WARN';
    if (/OK|FRESH|PASS|HEALTHY|SUCCESS|VALID/i.test(txt)) return 'OK';
    return 'UNKNOWN';
  }

  function routeCtx(a) {
    var sc = a && a.strategy_context;
    var routes = (sc && sc.active_routes) || {};
    return {
      routes: routes,
      stage: routes.primary_stage || '',
      direction: routes.primary_direction || '',
      route: routes.active_primary_route || '',
      dc: routes.donchian_4h || null,
      r: routes.donchian_4h || null,
      stress: routes.us_stress_gate || null,
      short: routes.equity_short_setup || null,
      capit: routes.capitulation_observation || null
    };
  }

  function stageOf(a, m, liveHolding, pend) {
    if (liveHolding) return ST.H;
    var ctx = routeCtx(a);
    var dc = ctx.dc;
    var ps = String(ctx.stage || (dc && dc.stage) || '').toUpperCase();
    if (/SHORT/.test(ps)) return ST.S;
    if (/LONG/.test(ps)) return ST.L;
    if (/BLOCK|REJECT|VETO/.test(ps)) return ST.B;
    if (/COOL|PAUSE/.test(ps)) return ST.C;
    if (!ps && dc && dc.ema200_regime) {
      if (dc.ema200_regime === 'BELOW_EMA200') {
        return String(dc.short_policy || '') === 'LONG_ONLY' ? ST.B : ST.S;
      }
      if (dc.ema200_regime === 'ABOVE_EMA200') return ST.L;
    }
    if (/STAND|IDLE|WAIT/.test(ps)) return benchOnly(a) ? ST.F : ST.C;
    var stress = ctx.stress;
    if (stress && /BLOCK|SHORT/i.test(String(stress.status || stress.decision || ''))) return ST.S;
    var es = ctx.short;
    if (es && /WATCH|ARM|READY/i.test(String(es.status || ''))) return ST.S;
    if (es && /BLOCK/i.test(String(es.status || ''))) return ST.B;
    if (pend.length) return ST.L;
    return benchOnly(a) ? ST.F : ST.C;
  }

  /* 恐慌待命只属于纳指/标普基准合约；其余无信号合约是冷却观察 */
  function benchOnly(a) {
    var sym = String((a && (a.pair || a.symbol)) || '').toUpperCase();
    return /^(QQQ|SPY)[\/-]?/.test(sym);
  }

  /* ---------------- contracts model ---------------- */
  function loadWorkspace(pair, soft) {
    if (!pair) return Promise.resolve(null);
    if (S.ws[pair]) return Promise.resolve(S.ws[pair]);
    /* one in-flight request at a time: a new contract choice cancels the old one,
       but background charts (benchmark) must not cancel the user's selection. */
    if (!soft && S.wsReq && S.wsReq.abort) { try { S.wsReq.abort(); } catch (e) {} }
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var ticket = { pair: pair, abort: ctrl ? function () { ctrl.abort(); } : null };
    if (!soft) S.wsReq = ticket;
    var opt = { cache: 'no-store', headers: { Accept: 'application/json' } };
    if (ctrl) opt.signal = ctrl.signal;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 60000);
    return fetch('/api/status?view=workspace&pair=' + encodeURIComponent(pair), opt)
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) {
        var list = (j && j.market_series && j.market_series.rows) || [];
        var row = null;
        for (var i = 0; i < list.length; i++) {
          if (list[i] && (list[i].pair === pair || list[i].history_loaded)) { row = list[i]; break; }
        }
        if (!row) row = list[0] || null;
        S.ws[pair] = row || null;
        return row;
      })
      .catch(function (err) {
        var msg = String((err && err.message) || '');
        /* 服务刚重启时快照预热会短暂 503：快速重试一次，避免首屏 K 线空白 */
        if (/503|502|504/.test(msg) && (loadWorkspace.retry = (loadWorkspace.retry || 0) + 1) <= 2) {
          return delay(1200).then(function () { return loadWorkspace(pair, soft); });
        }
        if (!(err && err.name === 'AbortError')) S.ws[pair] = S.ws[pair] || null;
        return null;
      })
      .then(function (row) {
        clearTimeout(timer);
        if (S.wsReq === ticket) S.wsReq = null;
        if (row && S.selected === pair && S.status) {
          var sel = S.selected; buildModel(); S.selected = sel;
          if (S.sub === 'main') renderAll();
          var bp = (BENCH[S.bench] || BENCH.QQQ).pair;
          if (!S.ws[bp]) loadWorkspace(bp, true).then(function () { drawIdx(); });
        } else if (row) {
          drawIdxIfBench(pair);
        }
        return row;
      });
  }
  function drawIdxIfBench(pair) {
    var b = BENCH[S.bench] || BENCH.QQQ;
    if (pair === b.pair) drawIdx();
  }
  function firstRow(j) {
    if (!j || typeof j !== 'object') return null;
    var r = j.rows || (j.market_series && j.market_series.rows);
    if (Array.isArray(r) && r.length) return r[0];
    return null;
  }
  function frameBars(pair, tf) {
    var key = pair + '|' + tf;
    if (S.barsCache[key]) return S.barsCache[key];
    var w = S.ws[pair];
    var fr = null;
    if (w && w.frames) fr = w.frames[tf];
    if (!fr) return null;
    var pts = fr.points || [];
    if (!pts.length) return null;
    var bars = pts.map(function (b) {
      if (Array.isArray(b)) {
        return { t: b[0], o: +b[1], h: +b[2], l: +b[3], c: +b[4], v: +b[5] || 0 };
      }
      return { t: b.close_at, o: +b.open, h: +b.high, l: +b.low, c: +b.close, v: +b.volume || 0, e20: +b.ema20, e60: +b.ema60 };
    }).filter(function (b) { return isNum(b.o) && isNum(b.c); });
    if (bars.length < 12) return null;
    S.barsCache[key] = bars;
    return bars;
  }
  function atr14(bars) {
    if (!bars || bars.length < 15) return null;
    var s = 0, n = 14;
    for (var i = bars.length - n; i < bars.length; i++) {
      var p = bars[i - 1], b = bars[i];
      s += Math.max(b.h - b.l, Math.abs(b.h - p.c), Math.abs(b.l - p.c));
    }
    return s / n;
  }
  function isShortContext(dc, fallbackDir) {
    if (typeof fallbackDir === 'number' && fallbackDir !== 0) return fallbackDir < 0;
    var tag = String((dc && (dc.stage || dc.direction || dc.status)) || fallbackDir || '');
    if (/SHORT/i.test(tag)) return true;
    if (/LONG|EMA200_BLOCKED/i.test(tag)) return false;
    if (dc && dc.ema200_regime === 'BELOW_EMA200' && String(dc.short_policy || '') !== 'LONG_ONLY') return true;
    return false;
  }
  function donchian(bars4h, dc, hintShort) {
    if (!bars4h || bars4h.length < 8) return null;
    var entryBars = (dc && (dc.entry_bars || (dc.parameters && dc.parameters.entry_bars))) || 40;
    var lb = Math.max(2, Math.min(entryBars, bars4h.length - 1));
    var seq = bars4h.slice(-lb - 1, -1);
    var hi = -Infinity, lo = Infinity;
    seq.forEach(function (b) { hi = Math.max(hi, b.h); lo = Math.min(lo, b.l); });
    var atr = atr14(bars4h);
    if (!isNum(hi) || !isNum(lo) || !atr) return null;
    var bufCoef = nv(dc && dc.buffer_atr);
    var buf = (isNum(bufCoef) ? bufCoef : 0.05) * atr;
    var last = bars4h[bars4h.length - 1].c;
    var isShort = typeof hintShort === 'boolean' ? hintShort : isShortContext(dc, null);
    var trig = isShort ? lo - buf : hi + buf;
    var stop = isShort ? trig + 3 * atr : trig - 3 * atr;
    return { hi: hi, lo: lo, trig: trig, stop: stop, atr: atr, short: isShort, price: last,
      gap: isNum(last) && trig ? (isNum(trig) ? (isShort ? (last - trig) / last : (trig - last) / last) * 100 : null) : null };
  }

  function normPosPair(r) {
    if (!r) return null;
    var raw = String(r.pair || r.symbol || '').trim().toUpperCase();
    if (!raw) return null;
    if (raw.indexOf('/') > 0) {
      var parts = raw.split('/');
      var base = parts[0].trim();
      var quote = (parts[1] || 'USDT').split(':')[0].trim() || 'USDT';
      return base + '/' + quote + ':' + quote;
    }
    if (/USDT$/.test(raw) && raw.length > 4) return raw.slice(0, -4) + '/USDT:USDT';
    return raw + '/USDT:USDT';
  }

  function buildModel() {
    var st = S.status || {};
    var ms = st.market_series || {};
    var an = st.analysis || {};
    var msRows = ms.rows || [];
    var anRows = an.rows || [];
    var pos = (st.operator_summary && st.operator_summary.position_exposure) || {};
    var posRows = pos.rows || [];
    var openTrades = (st.engine && st.engine.open_trades) || [];
    var trail = (st.engine && st.engine.recent_decision_trail && st.engine.recent_decision_trail.rows) || [];
    var exposureComplete = String(pos.status || '').toUpperCase() === 'COMPLETE';
    var holdingPairs = {};
    var heldDir = {};
    var ledgerDir = {};
    var unreconciled = [];
    var unrecSeen = {};
    openTrades.forEach(function (t) {
      var tPair = normPosPair(t);
      if (t && tPair && nv(t.count) > 0) {
        ledgerDir[tPair] = String(t.side || '').toUpperCase().indexOf('SHORT') === 0 ? -1 : 1;
      }
    });
    if (exposureComplete) {
      /* 交易所账本完整：真实风险敞口即权威持仓集，统一归一化 pair 防止格式差异误报「待核销」 */
      posRows.forEach(function (r) {
        var rPair = normPosPair(r);
        if (!r || !rPair || nv(r.signed_quantity) === 0) return;
        holdingPairs[rPair] = true;
        var sq = nv(r.signed_quantity);
        var dirStr = String(r.direction || '').toUpperCase();
        heldDir[rPair] = (dirStr.indexOf('SHORT') === 0 || (sq != null && sq < 0)) ? -1 : 1;
      });
      openTrades.forEach(function (t) {
        var tPair = normPosPair(t);
        if (t && tPair && nv(t.count) > 0 && !holdingPairs[tPair] && !unrecSeen[tPair]) {
          unrecSeen[tPair] = 1;
          unreconciled.push({
            pair: tPair,
            symbol: String(tPair).split('/')[0],
            direction: ledgerDir[tPair] < 0 ? 'SHORT' : 'LONG',
            count: nv(t.count)
          });
        }
      });
    } else {
      openTrades.forEach(function (t) {
        var tPair = normPosPair(t);
        if (t && tPair && nv(t.count) > 0) {
          holdingPairs[tPair] = true;
          heldDir[tPair] = ledgerDir[tPair] || 1;
        }
      });
    }
    S.heldDir = heldDir;
    S.ledgerDir = ledgerDir;
    S.unreconciledTrades = unreconciled;
    var pairs = [];
    var seen = {};
    msRows.concat(anRows).forEach(function (r) { if (r && r.pair && !seen[r.pair]) { seen[r.pair] = 1; pairs.push(r.pair); } });
    Object.keys(holdingPairs).forEach(function (p) { if (!seen[p]) { seen[p] = 1; pairs.push(p); } });
    var newsCalendar = (S.news && S.news.calendar) || [];
    var earnNext = {};
    newsCalendar.forEach(function (c) {
      if (!c || !c.symbol) return;
      /* V4.6.6：不再按 '.' 是否出现做过滤（美股代码无后缀时会整表被丢弃），统一归一化 */
      var sym = String(c.symbol).split('.')[0].replace(/USDT$/i, '').toUpperCase();
      var ev = String(c.event_type || '');
      if (!/earnings/i.test(ev) && ev !== 'issuer_earnings_event') return;
      var d = dateOf(c.scheduled_at || c.event_date || c.start_date);
      if (!d || d.getTime() < Date.now() - 86400000) return;
      if (!earnNext[sym] || d < earnNext[sym]) earnNext[sym] = d;
    });
    S.contracts = pairs.map(function (pair) {
      var m = rowByPair(msRows, pair) || {};
      var a = rowByPair(anRows, pair) || {};
      var frames = m.frames || {};
      var f15 = frames['15m'] || {};
      var f4 = frames['4h'] || {};
      var pt15 = f15.latest_point || {};
      var pt4 = f4.latest_point || {};
      var price = isNum(pt15.close) ? pt15.close : (isNum(pt4.close) ? pt4.close : null);
      var dc = routeCtx(a);
      var dcRoute = dc.dc;
      var pending = (a.entry_candidates && Array.isArray(a.entry_candidates.pending)) ? a.entry_candidates.pending.filter(function (p) {
        var t = dateOf(p.expires_at); return !t || t.getTime() > Date.now();
      }) : [];
      var stage = stageOf(a, m, !!holdingPairs[pair], pending);
      if (dc.short && stage !== ST.H) {
        var esh = dc.short;
        if ((esh.stage || esh.status) && /WATCH|ARM|READY/i.test(String(esh.stage || esh.status))) stage = ST.S;
      }
      var pairDirHint = stage === ST.H ? (heldDir[pair] || ledgerDir[pair] || 1)
        : (stage === ST.S ? -1 : ((stage === ST.L || stage === ST.B || stage === ST.F) ? 1
          : (isShortContext(dcRoute, dc.direction || a.direction || ledgerDir[pair]) ? -1 : 1)));
      var bars4 = frameBars(pair, '4h');
      var geo = donchian(bars4, dcRoute, pairDirHint < 0);
      var cand = a.candidate || {};
      var tlV = nv(dcRoute && dcRoute.trigger_long), tsV = nv(dcRoute && dcRoute.trigger_short);
      var atrV = nv(a.strategy_context && a.strategy_context.model_context && a.strategy_context.model_context.atr14);
      if (!geo && dcRoute) {
        var tl = tlV, ts = tsV;
        var c4 = nv(dcRoute.close_4h);
        if (!isNum(c4)) c4 = price;
        var atr4 = atrV;
        var isShortRoute = pairDirHint < 0 || isShortContext(dcRoute, dc.direction || a.direction);
        var trigRoute = isShortRoute ? ts : tl;
        if (!isNum(trigRoute) && isNum(tl)) { trigRoute = tl; isShortRoute = false; }
        if (!isNum(trigRoute) && isNum(ts)) { trigRoute = ts; isShortRoute = true; }
        if (isNum(trigRoute)) {
          var stopRoute = isNum(atr4) ? (isShortRoute ? trigRoute + 3 * atr4 : trigRoute - 3 * atr4)
            : (isNum(c4) ? trigRoute * (isShortRoute ? 1.02 : 0.98) : null);
          geo = {
            hi: nv(dcRoute.hi), lo: nv(dcRoute.lo), trig: trigRoute, stop: stopRoute, atr: atr4,
            short: isShortRoute, price: c4,
            gap: isNum(c4) && trigRoute ? (isShortRoute ? (c4 - trigRoute) / c4 : (trigRoute - c4) / c4) * 100 : null
          };
        }
      }
      if (!geo && isNum(cand.entry_price) && isNum(cand.stop_price)) {
        geo = { trig: cand.entry_price, stop: cand.stop_price, price: price,
          gap: price ? (isNum(cand.entry_price) ? (pairDirHint < 0 ? (price - cand.entry_price) / price : (cand.entry_price - price) / price) * 100 : null) : null };
      }
      /* 距触发按方向取正确触发轨：持空/盯空/下行冷却均使用空头触发轨与空头止损 */
      var price4 = isNum(geo && geo.price) ? geo.price : price;
      var wantShort = pairDirHint < 0;
      if (geo && isNum(price4)) {
        var trigBySide = wantShort ? tsV : tlV;
        if (!isNum(trigBySide) && isNum(geo.trig)) trigBySide = geo.trig;
        if (isNum(trigBySide)) {
          geo.trig = trigBySide;
          geo.short = wantShort;
          if (isNum(atrV)) geo.stop = wantShort ? trigBySide + 3 * atrV : trigBySide - 3 * atrV;
          geo.gap = (wantShort ? (price4 - trigBySide) : (trigBySide - price4)) / price4 * 100;
        }
      }
      var ema200 = null;
      if (Array.isArray(a.levels)) {
        a.levels.forEach(function (lv) { if (lv && /ema200/i.test(String(lv.label || '')) && isNum(lv.price)) ema200 = lv.price; });
      }
      if (!isNum(ema200) && isNum(dcRoute && dcRoute.ema200)) ema200 = nv(dcRoute.ema200);
      if (!isNum(ema200) && isNum(pt4.ema60)) ema200 = pt4.ema60;
      var sym = pair.split('/')[0].split('-')[0];
      var isCustom = !!m.custom_watchlist;
      var fam = /^(XAU|XAG)$/i.test(sym) ? 'gold' : (/^(BZ|CL|NATGAS)$/i.test(sym) ? 'oil' : ((isCustom || /^(BTC|ETH|SOL|BNB|XRP|DOGE|SUI|ADA|AVAX|LINK|1000PEPE|PEPE|ARB|OP|LTC|TON|UNI|APT|NEAR|DOT|ATOM|AAVE|FIL|WLD|TAO|HYPE)$/i.test(sym)) ? 'crypto' : 'equity'));
      var cap = fam === 'gold' ? 8 : (fam === 'oil' ? 6 : (fam === 'crypto' ? 8 : 10));
      var volRatio = 1, chg24 = null;
      if (Array.isArray(bars4) && bars4.length >= 6) {
        var lb = bars4[bars4.length - 1];
        var lClose = nv(lb && lb.c);
        var lRng = (lb && isNum(nv(lb.h)) && isNum(nv(lb.l)) && lClose > 0) ? (nv(lb.h) - nv(lb.l)) / lClose * 100 : 0;
        var prevB = bars4.slice(Math.max(0, bars4.length - 15), bars4.length - 1);
        var sumR = 0, cntR = 0;
        prevB.forEach(function (b) {
          var bc = nv(b && b.c);
          if (bc > 0 && isNum(nv(b.h)) && isNum(nv(b.l))) { sumR += (nv(b.h) - nv(b.l)) / bc * 100; cntR++; }
        });
        var avgR = cntR ? (sumR / cntR) : 0;
        if (avgR > 0 && lRng > 0) volRatio = lRng / avgR;
        if (bars4.length >= 7 && lClose > 0) {
          var c24 = nv(bars4[bars4.length - 7] && bars4[bars4.length - 7].c);
          if (c24 > 0) chg24 = (lClose / c24 - 1) * 100;
        }
      }
      var gapVal = geo && isNum(geo.gap) ? geo.gap : null;
      var isHot = (stage === ST.L || stage === ST.S) && gapVal != null && Math.abs(gapVal) <= 1.8;
      var isAnomaly = (volRatio >= 1.85) || (chg24 != null && Math.abs(chg24) >= 4.5);
      var anomScore = Math.max(volRatio, chg24 != null ? Math.abs(chg24) / 2.2 : 0);
      return {
        pair: pair, sym: sym, fam: fam,
        price: price, trigger: geo ? geo.trig : null, stop: geo ? geo.stop : null,
        gap: gapVal,
        stopPct: geo && isNum(geo.trig) && isNum(geo.stop) ? Math.abs(geo.stop - geo.trig) / geo.trig * 100 : null,
        ema200: ema200, hi: geo ? geo.hi : null, lo: geo ? geo.lo : null,
        stage: stage, cap: cap, pending: pending,
        earnDate: earnNext[sym] || null,
        newsState: (m.news && m.news.state) || null,
        dir: pairDirHint,
        bars4: bars4, isCustom: isCustom,
        volRatio: volRatio, chg24: chg24, isHot: isHot, isAnomaly: isAnomaly, anomScore: anomScore
      };
    });
    S.pendingCand = [];
    S.contracts.forEach(function (c) { c.pending.forEach(function (p) { S.pendingCand.push(p); }); });
    var keys = Object.keys(holdingPairs);
    if (!S.selected || S.contracts.every(function (c) { return c.pair !== S.selected; })) {
      S.selected = (keys.length ? keys[0] : (S.contracts[0] && S.contracts[0].pair)) || null;
    }
    var q = new URLSearchParams(location.search).get('pair');
    if (q) {
      var hit = S.contracts.filter(function (c) { return c.pair === q || c.sym === q; })[0];
      if (hit) S.selected = hit.pair;
    }
    S.posRows = posRows; S.trail = trail; S.posTotals = pos.totals_by_settlement || null;
    S.holdingPairs = holdingPairs;
  }

  /* ---------------- KPIs / header ---------------- */
  function svc() { return (S.status && S.status.service) || {}; }
  function engine() { return (S.status && S.status.engine) || {}; }
  function alerts() { return (S.status && (S.status.health_alerts || S.status.alerts)) || {}; }
  function hostMetrics() { return (S.status && S.status.host_metrics) || {}; }
  function releaseLabel() {
    var rel = (S.status && S.status.release) || {};
    return rel.release && rel.release !== 'unknown' ? String(rel.release) : '—';
  }
  function alertEvents() { return alerts().events || []; }
  function alertSummaryText(e) {
    if (!e || typeof e !== 'object') return '';
    return String(e.label || e.message || e.summary || e.detail || e.reason || e.check_id || e.code || '').trim();
  }
  function activeAlerts() {
    return alertEvents().filter(function (e) { return e && String(e.current_state || '').toUpperCase() !== 'RESOLVED'; });
  }
  function resolved24h() {
    var cut = Date.now() - 86400000;
    return alertEvents().filter(function (e) {
      if (String(e.current_state || '').toUpperCase() !== 'RESOLVED') return false;
      var d = dateOf(e.resolved_at || e.last_seen_at); return d && d.getTime() > cut;
    });
  }
  function equity() {
    var ob = (S.status && S.status.operator_summary && S.status.operator_summary.account_balance) || {};
    var assets = ob.assets || [];
    var u = assets.filter(function (a) { return String(a.asset).toUpperCase() === 'USDT'; })[0] || assets[0] || {};
    var v = [u.walletBalance, u.marginBalance, u.availableBalance].map(nv).filter(function (x) { return x != null; })[0];
    if (v == null) v = nv(engine().allocation_cycle && engine().allocation_cycle.fixed_opening_basis);
    if (v == null) v = nv(engine().account_observation && engine().account_observation.total_wallet_balance);
    return isNum(v) ? v : null;
  }
  function positions() {
    var pos = (S.status && S.status.operator_summary && S.status.operator_summary.position_exposure) || {};
    var rows = pos.rows || [];
    /* 仅当交易所账本未完整返回时才用引擎在仓 + 决策轨迹回填 */
    var complete = String(pos.status || '').toUpperCase() === 'COMPLETE';
    if (!rows.length && !complete) {
      var trades = (S.status && S.status.engine && S.status.engine.open_trades) || [];
      rows = trades.filter(function (t) { return t && nv(t.count) > 0; }).map(function (t) {
        var adv = adoptedFor(t.pair);
        var c = (S.contracts || []).filter(function (x) { return x.pair === t.pair; })[0];
        return {
          pair: t.pair, symbol: String(t.pair).split('/')[0], direction: String(t.side || '').toUpperCase(),
          signed_quantity: nv(t.count), mark_price: c ? c.price : (adv ? adv.price : null),
          net_notional: null, quote_currency: 'USDT', settlement_currency: 'USDT',
          exchange_stop_price: adv ? adv.stop : null
        };
      });
    }
    return rows.map(function (p) {
      var pair = normPosPair(p);
      var sym = pair ? pair.split('/')[0] : String(p.symbol || '').replace(/USDT$/i, '');
      var q = nv(p.signed_quantity);
      var mk = nv(p.mark_price);
      var notl = nv(p.net_notional);
      if (notl == null && isNum(q) && isNum(mk)) notl = q * mk;
      return {
        pair: pair, symbol: sym, direction: p.direction,
        quantity: q, mark: mk, notional: notl,
        settlement: p.settlement_currency || p.quote_currency || 'USDT',
        exchange_stop_price: nv(p.exchange_stop_price) != null ? nv(p.exchange_stop_price) : stopFor(pair)
      };
    });
  }
  function entryFor(pair) {
    var ops = (S.analytics && S.analytics.open_positions) || [];
    for (var j = 0; j < ops.length; j++) {
      if (ops[j] && ops[j].pair === pair && isNum(nv(ops[j].open_rate))) return nv(ops[j].open_rate);
    }
    var rows = (engine().recent_decision_trail && engine().recent_decision_trail.rows) || [];
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].pair === pair && nv(rows[i].price) != null && rows[i].state === 'ADOPTED') return nv(rows[i].price);
    }
    return null;
  }
  function adoptedFor(pair) {
    var e = entryFor(pair), s = stopFor(pair);
    if (e != null || s != null) return { price: e, stop: s };
    var rows = (engine().recent_decision_trail && engine().recent_decision_trail.rows) || [];
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].pair === pair && rows[i].state === 'ADOPTED') {
        return { price: nv(rows[i].price), stop: nv(rows[i].stop) };
      }
    }
    return null;
  }
  function stopFor(pair) {
    var po = (alerts().protection_observation && alerts().protection_observation.rows) || [];
    for (var k = 0; k < po.length; k++) {
      var hp = po[k] && po[k].hard_parent;
      if (po[k] && po[k].pair === pair && hp && isNum(nv(hp.trigger_price))) return nv(hp.trigger_price);
    }
    var ops = (S.analytics && S.analytics.open_positions) || [];
    for (var j = 0; j < ops.length; j++) {
      if (ops[j] && ops[j].pair === pair && isNum(nv(ops[j].stop_loss))) return nv(ops[j].stop_loss);
    }
    var rows = (engine().recent_decision_trail && engine().recent_decision_trail.rows) || [];
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].pair === pair && nv(rows[i].stop) != null && rows[i].state === 'ADOPTED') return nv(rows[i].stop);
    }
    return null;
  }
  function stopsCovered() {
    return positions().filter(function (p) { return p.exchange_stop_price || p.stop_price; }).length;
  }

  var HELD_SLOTS = 5;
  function qfmt(v) {
    var x = nv(v);
    if (x == null) return '—';
    var ax = Math.abs(x);
    if (ax >= 100) return x.toFixed(2);
    if (ax >= 1) return Number(x.toFixed(3)).toString();
    return Number(x.toFixed(6)).toString();
  }
  /* 右栏顶部固定列出全部实盘在仓（最多 5 槽）及外部平仓待核销原账单 */
  function renderHeldBar() {
    var host = document.querySelector('.right-panel');
    if (!host) return;
    var rows = positions().filter(function (p) { return nv(p.quantity) !== 0; });
    var unrec = S.unreconciledTrades || [];
    var bar = document.getElementById('held-bar');
    if (!rows.length && !unrec.length) { if (bar) bar.hidden = true; return; }
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'held-bar';
      bar.className = 'held-bar';
      var head = host.firstElementChild;
      if (head && head.nextSibling) host.insertBefore(bar, head.nextSibling);
      else host.insertBefore(bar, host.firstChild);
    }
    bar.hidden = false;
    var maxSlots = (S.risk && nv(S.risk.max_open_positions)) || HELD_SLOTS;
    var slots = rows; /* Show ALL open positions cleanly inside scrollable .hb-list (never drop positions >5) */
    var headExtra = unrec.length ? (' · 待核销 <b>' + unrec.length + '</b>') : '';
    var liveHtml = slots.map(function (p) {
      var sq = nv(p.quantity);
      var isLong = String(p.direction || '').toUpperCase().indexOf('SHORT') < 0 && !(sq != null && sq < 0);
      var sym = String(p.pair).split('/')[0];
      var ent = nv(entryFor(p.pair)), mk = nv(p.mark), stp = nv(p.exchange_stop_price);
      var pnl = (ent && mk) ? ((isLong ? (mk - ent) : (ent - mk)) / ent * 100) : null;
      return '<button type="button" class="held-row' + (p.pair === S.selected ? ' active' : '') + '" data-on="pickSym|' + esc(sym) + '">' +
        '<div class="hr-top">' +
          '<span class="hr-sym">' + esc(sym) + '</span>' +
          '<span class="hr-side ' + (isLong ? 'long' : 'short') + '">' + (isLong ? '多' : '空') + ' ' + esc(qfmt(Math.abs(sq || 0))) + '</span>' +
          '<span class="hr-pnl ' + (pnl == null ? '' : (pnl >= 0 ? 'up' : 'dn')) + '">' + (pnl == null ? '—' : pct(pnl)) + '</span>' +
        '</div>' +
        '<div class="hr-meta">' +
          '<span>入 ' + (ent != null ? fmt(ent, 2) : '—') + '</span>' +
          '<span>现 ' + (mk != null ? fmt(mk, 2) : '—') + '</span>' +
          '<span>止 ' + (stp != null ? fmt(stp, 2) : '—') + '</span>' +
        '</div></button>';
    }).join('');
    var unrecHtml = unrec.map(function (u) {
      var isLong = u.direction !== 'SHORT';
      var ent = nv(entryFor(u.pair));
      return '<button type="button" class="held-row diverged' + (u.pair === S.selected ? ' active' : '') + '" data-on="pickSym|' + esc(u.symbol) + '">' +
        '<div class="hr-top">' +
          '<span class="hr-sym">' + esc(u.symbol) + '</span>' +
          '<span class="hr-side ' + (isLong ? 'long' : 'short') + '">' + (isLong ? '多' : '空') + ' · 已平待核销</span>' +
          '<span class="hr-pnl warn">点此核销</span>' +
        '</div>' +
        '<div class="hr-meta">' +
          '<span>原入 ' + (ent != null ? fmt(ent, 2) : '—') + '</span>' +
          '<span>交易所 0 仓位</span>' +
        '</div></button>';
    }).join('');
    var isDemo = !!(S.branding && S.branding.demo_mode);
    bar.innerHTML =
      '<div class="hb-head"><span class="hb-title">' + (isDemo ? '模拟演示仓 ' : '实盘在仓 ') + '<b>' + rows.length + ' / ' + maxSlots + '</b>' + headExtra + '</span>' +
      '<span class="hb-hint">' + (isDemo ? '演示样例 · 点击切主图' : '点击切主图') + '</span></div>' +
      '<div class="hb-list">' + liveHtml + unrecHtml + '</div>';
  }
  function renderHeader() {
    var s = svc();
    var pid = s.MainPID || '—';
    var nr = isNum(s.NRestarts) ? s.NRestarts : '—';
    var st = String(s.ActiveState || 'UNKNOWN');
    var errs = activeAlerts().length;
    var rel = releaseLabel();
    var en = uiEn();
    $('brand-sub').textContent = (en ? 'Risk Console · ' : '全景观测台 · ') + rel + ' · ' + (errs ? (errs + (en ? ' Active Alerts' : ' 活跃告警')) : (en ? '0 ERROR' : '0 告警'));
    var pill = $('top-health-pill'), dot = $('top-health-dot'), txt = $('top-health-txt');
    pill.className = 'status-tag';
    dot.className = 'pulse-dot long';
    if (errs > 0) { pill.classList.add('coral'); dot.className = 'pulse-dot short'; txt.textContent = errs + (en ? ' Alerts' : ' 活跃告警'); }
    else if (resolved24h().length) { pill.classList.add('teal'); txt.textContent = en ? 'Self-Healed · 0 Alerts' : '已自愈 · 0 告警'; }
    else { pill.classList.add('teal'); txt.textContent = en ? 'LIVE · 0 ERROR' : '实时在线 · 0 告警'; }
    var holding = positions();
    $('live-clock-sub').textContent = (en ? ('MainPID ' + pid + ' · ' + holding.length + ' Open · ' + (engine().stored_unresolved_submission_count || 0) + ' Pending')
      : ('主进程 ' + pid + ' · ' + holding.length + ' 持仓 · ' + (engine().stored_unresolved_submission_count || 0) + ' 未决'));
    var clock = $('live-clock');
    clock.title = 'PID ' + pid + ' / NRestarts ' + nr;
    var now = new Date();
    var stamp = pad2(now.getHours()) + ':' + pad2(now.getMinutes()) + ':' + pad2(now.getSeconds());
    if (!clock.dataset.stamp || clock.dataset.stamp !== stamp) {
      clock.dataset.stamp = stamp;
    }
    $('portal-version').textContent = rel + ' · ' + errs + ' 活跃告警';
    renderPortalLabels();
  }
  function renderPortalLabels() {
    var counts = stageCounts();
    var total = (S.contracts || []).length;
    var hm = hostMetrics();
    var fresh = newsFreshnessInfo();
    var near = nextEarnings(1)[0];
    var eq = equity(), pos = positions();
    var ns = newsStats();
    var errs = activeAlerts().length;
    var topHot = (S.contracts || []).filter(function (c) {
      return c.gap != null && (c.stage === ST.L || c.stage === ST.S);
    }).sort(function (a, b) { return Math.abs(a.gap) - Math.abs(b.gap); }).slice(0, 3);
    var hotPrev = topHot.length
      ? ('近触 ' + topHot.map(function (c) { return c.sym + ' ' + Math.abs(c.gap).toFixed(2) + '%'; }).join(' · '))
      : '全盘顺势监控中';
    var topNewsTxt = (S.pulseFeed && S.pulseFeed[0])
      ? (S.pulseFeed[0].sym + ' · ' + String(S.pulseFeed[0].text || '').slice(0, 22))
      : '催化门禁巡检正常';
    var sets = [
      ['jl-0', '合约星图 · ' + (S.status ? total : '—'), S.status ? ('多 ' + counts.L + ' · 空 ' + counts.S + ' · 持 ' + counts.H) : '读取中', hotPrev],
      ['jl-1', '新闻 & 催化', S.status ? (ns.veto ? ('VETO ' + ns.veto + ' · 观察 ' + ns.watch) : (fresh.staleHours >= 6 ? ('源滞后 ' + Math.round(fresh.staleHours) + 'h') : ('观察 ' + ns.watch + ' · PASS'))) : '读取中', topNewsTxt],
      ['jl-2', '运行态 & 4核', S.status ? ('主核 ' + (isNum(hm.owner_cpu_pct) ? Math.round(hm.owner_cpu_pct) + '%' : '—') + ' · 内存 ' + (isNum(hm.mem_used_pct) ? Math.round(hm.mem_used_pct) + '%' : '—')) : '读取中', errs ? (errs + ' 项待处理告警') : '全链路绿灯 · 0 活跃告警'],
      ['jl-3', '财报 & 日程', S.status ? (near ? (near.sym + ' T-' + Math.max(0, daysTo(near.d) || 0) + 'd') : '宏观日程就绪') : '读取中', near ? ('最近窗口 ' + bjTime(near.d)) : '每日 04:45 收盘清算'],
      ['jl-4', (S.demoBalanceMask || (S.branding && S.branding.demo_mode !== false)) ? (uiEn() ? 'DEMO ACCOUNT' : '演示账户') : ((eq == null ? '—' : '$' + money(eq)) + ' USDT'), S.status ? (pos.length ? (pos.length + ' 笔在仓监控') : '空仓待命') : '读取中', '动态风险平价 · 5 槽独立风控']
    ];
    sets.forEach(function (it) {
      var strong = $(it[0] + '-t'), sub = $(it[0] + '-s'), prev = $(it[0] + '-p');
      if (strong) strong.textContent = it[1];
      if (sub) sub.textContent = it[2];
      if (prev) prev.textContent = S.status ? it[3] : '';
    });
    /* Data-driven ambient auras on the 5 jellyfish actors */
    var j0 = $('jn-0'), j1 = $('jn-1'), j2 = $('jn-2'), j4 = $('jn-4');
    if (j0) j0.classList.toggle('aura-hot', pos.length > 0 || (topHot[0] && Math.abs(topHot[0].gap) <= 0.8));
    if (j1) j1.classList.toggle('aura-veto', ns.veto > 0);
    if (j2) j2.classList.toggle('aura-ok', S.status && errs === 0);
    if (j4) j4.classList.toggle('aura-hold', pos.length > 0);
    /* Portal Floating Command Dock */
    var dTxt = $('pdock-pulse-txt');
    if (dTxt) {
      var relv = (S.status && S.status.release && (S.status.release.release_tag || S.status.release.version)) || 'v1.4.0';
      var balTxt = (S.demoBalanceMask || (S.branding && S.branding.demo_mode !== false)) ? 'DEMO' : (eq != null ? ('$' + money(eq) + ' U') : '—');
      dTxt.textContent = relv + ' · ' + balTxt + ' · ' + pos.length + '/5 仓 · ' + errs + ' 告警';
    }
    var dHot = $('pdock-hot');
    if (dHot) {
      dHot.innerHTML = topHot.map(function (c) {
        var dirCls = c.stage === ST.S ? 'short' : 'long';
        return '<button type="button" class="pdock-chip ' + dirCls + '" data-on="fanEnter|' + esc(c.sym) + '" title="直达 ' + esc(c.sym) + ' 控制页 K 线"><b>' + esc(c.sym) + '</b><span>' + esc(pct(c.gap)) + '</span></button>';
      }).join('');
    }
  }

  function renderProxStrip() {
    /* 只收真正的待触发合约（盯多/盯空）；冷却、恐慌、逆滤一律不进顶栏胶囊 */
    var top = S.contracts.filter(function (c) {
      return c.gap != null && (c.stage === ST.L || c.stage === ST.S);
    }).sort(function (a, b) { return Math.abs(a.gap) - Math.abs(b.gap); }).slice(0, 4);
    var box = $('prox-strip');
    if (!top.length) { box.innerHTML = '<span class="px-pill muted">近触发距离 · 暂无待触发</span>'; return; }
    box.innerHTML = top.map(function (c) {
      var long = c.stage === ST.L;
      var hot = Math.abs(c.gap) <= 1.0 ? (long ? ' hot-long' : ' hot-short') : '';
      return '<button class="px-pill' + hot + '" data-on="pickSym|' + esc(c.sym) + '"><b>' + esc(c.sym) + '</b>' +
        '<span class="' + (long ? 'cyan' : 'coral') + '">' + pct(c.gap) + '</span></button>';
    }).join('');
  }

  function cardFoot(lid, rid, ltxt, rtxt) { var l = $(lid), r = $(rid); if (l) l.textContent = ltxt; if (r) r.textContent = rtxt; }

  function renderKPIs() {
    var s = svc(), en = engine(), al = alerts();
    var actList = activeAlerts();
    var errs = actList.length;
    var isEn = uiEn();
    var pid = s.MainPID || '—';
    var maxSlots = (S.risk && nv(S.risk.max_open_positions)) || HELD_SLOTS;
    var badge = $('kpi-alert-badge');
    badge.className = 'badge ' + (errs ? 'coral' : 'teal');
    badge.textContent = errs ? (isEn ? '⚠ Attention' : '⚠ 需关注') : (isEn ? 'Healthy' : '自愈正常');
    $('kpi-alert-val').textContent = errs
      ? (isEn ? (errs + ' Active Alert' + (errs > 1 ? 's' : '')) : (errs + ' 活跃告警'))
      : (resolved24h().length + (isEn ? ' Self-Healed' : ' 起已自愈'));
    var topAlert = actList[0] || null;
    var topAlertDesc = topAlert ? ((topAlert.code || topAlert.check_id || 'ALERT') + (alertSummaryText(topAlert) && alertSummaryText(topAlert) !== (topAlert.code || topAlert.check_id) ? (' · ' + alertSummaryText(topAlert)) : '')) : '';
    cardFoot(
      'kpi-alert-foot-l', 'kpi-alert-foot-r',
      errs ? topAlertDesc.slice(0, 34) : ('MainPID ' + pid),
      (isEn ? 'Pending ' : '未决提交 ') + (en.stored_unresolved_submission_count || 0)
    );
    var strip = $('active-alert-strip');
    if (strip) {
      if (errs > 0) {
        strip.hidden = false;
        strip.innerHTML =
          '<div class="aas-left">' +
            '<span class="aas-badge">' + esc(isEn ? (errs + ' ACTIVE ALERT') : (errs + ' 项异常未修复')) + '</span>' +
            '<span class="aas-msg" title="' + esc(topAlertDesc) + '">' + esc(topAlertDesc) + (errs > 1 ? (isEn ? (' (+' + (errs - 1) + ' more)') : ('（另有 ' + (errs - 1) + ' 项）')) : '') + '</span>' +
          '</div>' +
          '<button type="button" class="aas-btn" data-on="openAlertsTab">' + (isEn ? 'Inspect Alerts ↓' : '查看异常明细 ↓') + '</button>';
      } else {
        strip.hidden = true;
      }
    }
    var alertTabBtn = document.querySelector('#earn-trail-tabs [data-et="alerts"]');
    if (alertTabBtn) {
      alertTabBtn.classList.toggle('has-alert', errs > 0);
      alertTabBtn.textContent = errs > 0 ? ((isEn ? 'Alerts ' : '告警 ') + errs) : (isEn ? 'Alerts' : '告警');
    }
    if (errs > 0 && !S._userPickedTrail) {
      S.intelTab = 'alerts';
    }

    var eq = equity(), pos = positions();
    var ab = $('kpi-acct-badge');
    ab.className = 'badge ' + (pos.length ? 'gold' : 'ice');
    ab.textContent = isEn ? (pos.length ? (pos.length + ' Open') : 'Flat') : (pos.length ? pos.length + ' 实盘持仓' : '空仓待命');
    $('kpi-acct-val').textContent = eq != null ? ('$' + money(eq) + ' USDT') : '— USDT';
    var slots = { 0: 0, 1: 0 };
    S.contracts.forEach(function (c) { if (c.stage === ST.H) slots[c.dir < 0 ? 1 : 0]++; });
    cardFoot('kpi-acct-foot-l', 'kpi-acct-foot-r',
      isEn ? ('L ' + slots[0] + '/' + maxSlots + ' · S ' + slots[1] + '/' + maxSlots) : ('多 ' + slots[0] + '/' + maxSlots + ' · 空 ' + slots[1] + '/' + maxSlots),
      isEn ? ('Stops ' + stopsCovered() + '/' + pos.length) : ('止损覆盖 ' + stopsCovered() + '/' + pos.length));

    var counts = stageCounts();
    $('kpi-stage-badge').textContent = isEn ? ((counts.H || 0) + ' Open · ' + (counts.L + counts.S) + ' Armed') : ((counts.H || 0) + ' 持仓 · ' + (counts.L + counts.S) + ' 待触发');
    $('kpi-stage-val').innerHTML = isEn
      ? ('L <b class="cyan">' + (counts.L || 0) + '</b> · S <b class="coral">' + (counts.S || 0) + '</b> · Blk <b class="gold">' + (counts.B || 0) + '</b> · Stby <b class="ice">' + (counts.F || 0) + '</b>')
      : ('多 <b class="cyan">' + (counts.L || 0) + '</b> · 空 <b class="coral">' + (counts.S || 0) + '</b> · 逆滤 <b class="gold">' + (counts.B || 0) + '</b> · 恐慌 <b class="ice">' + (counts.F || 0) + '</b>');
    $('kpi-stage-foot-l').textContent = isEn ? ('4h EMA200 Trend · ' + S.contracts.length + ' Pairs') : ('4h EMA200 顺势门禁 · ' + S.contracts.length + ' 合约');

    var nb = $('kpi-news-badge');
    var confirm = newsStats();
    var fresh = newsFreshnessInfo();
    if (confirm.veto) {
      nb.className = 'badge coral';
      nb.textContent = 'VETO ' + confirm.veto;
    } else if (fresh.staleHours >= 6) {
      nb.className = 'badge gold';
      nb.textContent = '源滞后 ' + Math.round(fresh.staleHours) + 'h';
    } else {
      nb.className = 'badge teal';
      nb.textContent = 'PASS';
    }
    $('kpi-news-val').textContent = '观察 ' + confirm.watch + ' · 通过 ' + confirm.pass;
    $('kpi-news-foot-l').textContent = fresh.staleHours >= 6
      ? ('最新新闻 ' + Math.round(fresh.staleHours) + 'h 前 · ' + fresh.reason)
      : ('已核实 ' + confirm.confirmed + ' 条 · 待复核 ' + confirm.partial);

    var near = nextEarnings(2);
    var eb = $('kpi-earn-badge');
    eb.className = 'badge ice';
    var nearest = near[0];
    if (nearest) {
      var d = daysTo(nearest.d);
      eb.textContent = (d != null && d >= 0 ? 'T-' + d + 'd' : '进行中');
      eb.textContent = (d != null && d >= 0) ? 'T-' + d + 'd' : '进行中';
      $('kpi-earn-val').textContent = nearest.sym + ' · ' + (SYM_CN[nearest.sym] || '美股') + ' · ' +
        (d != null && d >= 0 ? 'T-' + d + 'd 倒计时' : '窗口进行中');
      $('kpi-earn-foot-l').textContent = '最近窗口 ' + bjTime(nearest.d);
    } else {
      eb.textContent = '±24h';
      var coveredEq = (S.contracts || []).filter(function (x) { return x.fam === 'equity'; }).length;
      $('kpi-earn-val').textContent = '已覆盖 ' + coveredEq + ' 只美股 · 暂无 ±24h 窗口';
      $('kpi-earn-foot-l').textContent = '财报日程已同步';
    }
    var sc = (S.status && S.status.strategy_catalog) || {};
    var scTxt = String(sc.status || '');
    $('kpi-earn-foot-r').textContent = /UNKNOWN|DRIFT/i.test(scTxt) ? '目录漂移 · 已回退缓存' : '目录 ' + (scTxt || '—');
  }

  var STAGE_KEY = { HOLDING: 'H', WATCH_LONG: 'L', WATCH_SHORT: 'S', EMA200_BLOCKED: 'B', STANDBY: 'F' };
  function stageCounts() {
    var c = { H: 0, L: 0, S: 0, B: 0, F: 0 };
    S.contracts.forEach(function (x) { var k = STAGE_KEY[x.stage]; if (k) c[k]++; });
    return c;
  }
  function nextEarnings(n) {
    var list = [];
    S.contracts.forEach(function (c) {
      if (c.earnDate) list.push({ sym: c.sym, d: c.earnDate });
    });
    list.sort(function (a, b) { return a.d - b.d; });
    var seen = {}, out = [];
    list.forEach(function (x) { if (out.length < (n || 1) && !seen[x.sym]) { seen[x.sym] = 1; out.push(x); } });
    return out;
  }

  function newsFreshnessInfo() {
    var evs = (S.news && S.news.events) || [];
    var latest = 0;
    evs.forEach(function (g) {
      ((g && g.records) || []).forEach(function (r) {
        var d = dateOf(r && (r.published_at || r.available_at || r.received_at));
        if (d && d.getTime() > latest) latest = d.getTime();
      });
    });
    var sh = (S.status && S.status.source_health && S.status.source_health.rows) || [];
    var limited = sh.some(function (r) { return r && /RATE_LIMITED/i.test(String(r.status || '') + ' ' + JSON.stringify(r.reasons || [])); });
    var staleHours = latest ? Math.max(0, (Date.now() - latest) / 3600000) : 0;
    var reason = limited ? 'GDELT 限频' : '上游静默';
    return { latest: latest, staleHours: staleHours, reason: reason };
  }

  function newsStats() {
    var n = S.news || {};
    if (n.counts) {
      var cc = n.counts;
      return {
        pass: nv(cc.pass_) || nv(cc.pass) || 0, watch: nv(cc.watch) || 0, veto: nv(cc.veto) || 0,
        confirmed: nv(cc.confirmed) || 0, partial: nv(cc.partial) || 0
      };
    }
    var ev = n.events || [];
    var pass = 0, watch = 0, veto = 0, confirmed = 0, partial = 0;
    ev.forEach(function (g) {
      var recs = g.records || [];
      recs.forEach(function (r) {
        if (r.status === 'confirmed') confirmed++;
        if (r.status === 'partial') partial++;
      });
      var impacts = g.mappings || [];
      var hasCur = /CURRENT_RESEARCH_CANDIDATE/.test(String(g.use_state || ''));
      if (!hasCur) return;
      var dirs = impacts.map(function (m) { return String((m && m.direction) || ''); }).join(' ');
      if (/VETO|NEGATIVE/i.test(dirs)) veto++;
      else if (impacts.length) watch++;
      else pass++;
    });
    return { pass: pass, watch: watch, veto: veto, confirmed: confirmed, partial: partial };
  }

  /* ---------------- sidebar ---------------- */
  function famLabel(fam) {
    return fam === 'gold' ? '贵金属' : (fam === 'oil' ? '原油' : (fam === 'crypto' ? '加密' : '股票'));
  }
  function gapText(gap) {
    if (gap == null) return '—';
    return '距 ' + Math.abs(gap).toFixed(2) + '%';
  }
  function ensureHoldingPill() {
    var box = $('sb-pills');
    if (!box || box.querySelector('[data-flt="HOLDING"]')) return;
    var btn = document.createElement('button');
    btn.className = 'sb-pill';
    btn.setAttribute('data-flt', 'HOLDING');
    btn.textContent = '持仓 0';
    var all = box.querySelector('[data-flt="all"]');
    if (all && all.nextSibling) box.insertBefore(btn, all.nextSibling); else box.appendChild(btn);
  }
  function ensureRadarBar() {
    var pillsEl = $('sb-pills');
    if (!pillsEl || $('sb-radar-bar')) return;
    var bar = document.createElement('div');
    bar.id = 'sb-radar-bar';
    bar.className = 'sb-radar-bar';
    bar.innerHTML =
      '<button type="button" class="sbr-btn active" data-sbsort="value" title="按持仓与临近触发机会排序（快捷键 ↑/↓ 切换合约）">🎯 操作价值</button>' +
      '<button type="button" class="sbr-btn" data-sbsort="anomaly" title="按 4h 振幅倍数与 24h 涨跌幅揪出异常波动合约">⚡ 异常波动 <em id="sbr-anom-cnt">0</em></button>';
    pillsEl.parentNode.insertBefore(bar, pillsEl.nextSibling);
    if (!$('sb-kbd-hint')) {
      var kh = document.createElement('div');
      kh.id = 'sb-kbd-hint';
      kh.className = 'sb-kbd-hint';
      kh.innerHTML = '<kbd>/</kbd>搜 <kbd>↑↓</kbd>合约 <kbd>1-4</kbd>周期 <kbd>Tab</kbd>情报 <kbd>M</kbd>暗黑';
      pillsEl.parentNode.appendChild(kh);
    }
  }
  function renderSidebar() {
    ensureHoldingPill();
    ensureRadarBar();
    var pills = { all: S.contracts.length, WATCH_LONG: 0, WATCH_SHORT: 0, EMA200_BLOCKED: 0, STANDBY: 0, HOLDING: 0 };
    var anomCnt = 0;
    S.contracts.forEach(function (c) {
      pills[c.stage] = (pills[c.stage] || 0) + 1;
      if (c.isAnomaly) anomCnt++;
    });
    var acEl = $('sbr-anom-cnt'); if (acEl) acEl.textContent = String(anomCnt);
    var sortMode = S.sbSort || 'value';
    $$('#sb-radar-bar .sbr-btn').forEach(function (b) { b.classList.toggle('active', b.dataset.sbsort === sortMode); });
    $$('#sb-pills .sb-pill').forEach(function (b) {
      var f = b.dataset.flt;
      b.classList.toggle('active', f === S.filter);
      b.textContent = ({ all: '全部', WATCH_LONG: '盯多', WATCH_SHORT: '盯空', EMA200_BLOCKED: '逆滤', STANDBY: '恐慌', HOLDING: '持仓' }[f] || f) + ' ' + (pills[f] || 0);
    });
    $('sb-count').textContent = (pills.HOLDING || 0) + ' 持仓 / ' + S.contracts.length;
    var rows = S.contracts.slice().sort(function (a, b) {
      if (sortMode === 'anomaly') {
        var aa = a.isAnomaly ? 0 : 1, ba = b.isAnomaly ? 0 : 1;
        if (aa !== ba) return aa - ba;
        return (b.anomScore || 0) - (a.anomScore || 0);
      }
      var ah = a.stage === ST.H ? 0 : 1, bh = b.stage === ST.H ? 0 : 1;
      if (ah !== bh) return ah - bh;
      var ahot = a.isHot ? 0 : 1, bhot = b.isHot ? 0 : 1;
      if (ahot !== bhot) return ahot - bhot;
      return Math.abs(a.gap == null ? 999 : a.gap) - Math.abs(b.gap == null ? 999 : b.gap);
    });
    if (S.filter !== 'all') rows = rows.filter(function (c) { return c.stage === S.filter; });
    var q = String(S.searchQuery || '').trim().toUpperCase();
    if (q) {
      rows = rows.filter(function (c) {
        var cn = String((typeof SYM_CN !== 'undefined' && SYM_CN[c.sym]) || '').toUpperCase();
        var fm = famLabel(c.fam).toUpperCase();
        return c.sym.toUpperCase().indexOf(q) >= 0 || cn.indexOf(q) >= 0 || fm.indexOf(q) >= 0;
      });
    }
    S.visibleSyms = rows.map(function (c) { return c.sym; });
    $$('#sb-add-chips .sb-chip').forEach(function (ch) {
      var cs = String(ch.dataset.addsym || '').toUpperCase();
      var exists = S.contracts.some(function (c) { return c.sym.toUpperCase() === cs; });
      ch.classList.toggle('is-added', exists);
      ch.disabled = exists;
    });
    var box = $('sb-list');
    if (!rows.length) {
      var cleanQ = q.replace(/[^A-Z0-9]/g, '');
      var addHint = (cleanQ.length >= 2 && cleanQ.length <= 20)
        ? '<button type="button" class="sb-empty-add" data-addsym="' + esc(cleanQ) + '">' + (uiEn() ? ('+ Watch ' + esc(cleanQ) + ' Live') : ('+ 添加 ' + esc(cleanQ) + ' 到观察列表')) + '</button>'
        : '';
      box.innerHTML = '<div class="sb-empty">' + (q ? (uiEn() ? ('No match for "' + esc(q) + '"') : ('未匹配到合约 “' + esc(q) + '”')) : (uiEn() ? 'No contracts in filter' : '该过滤器下无合约')) + addHint + '</div>';
      return;
    }
    box.innerHTML = rows.map(function (c) {
      var st = stageTag(c.stage);
      var er = c.earnDate ? daysTo(c.earnDate) : null;
      var mark = er != null && er >= 0 && er <= 30 ? '<i class="earn-mark" title="财报临近 ±24h 保护">●</i>' : '';
      var isWatch = (c.stage === ST.L || c.stage === ST.S);
      var isImminent = isWatch && c.gap != null && Math.abs(c.gap) <= 1.2;
      var leadIc = '';
      if (isImminent) {
        leadIc = '<span class="sb-lead"><i class="sb-pulse ' + (c.stage === ST.S ? 'short' : 'long') + '" title="即将触发开仓（距触发轨 ' + Math.abs(c.gap).toFixed(2) + '%）"></i></span>';
      } else if (c.isAnomaly) {
        leadIc = '<span class="sb-lead"><i class="sb-ic-anom" title="异常波动 ' + c.volRatio.toFixed(1) + '×">⚡</i></span>';
      } else if (c.isHot) {
        leadIc = '<span class="sb-lead"><i class="sb-ic-hot" title="接近触发轨 ≤ 1.8%">●</i></span>';
      } else if (c.stage === ST.H) {
        leadIc = '<span class="sb-lead"><i class="sb-ic-hold" title="实盘持仓中">◆</i></span>';
      } else {
        leadIc = '<span class="sb-lead"><i class="sb-ic-idle">·</i></span>';
      }
      var subVal;
      if (sortMode === 'anomaly') {
        if (c.isAnomaly && c.volRatio >= 1.5) subVal = '⚡' + c.volRatio.toFixed(1) + '×';
        else if (c.chg24 != null) subVal = (c.chg24 > 0 ? '+' : '') + c.chg24.toFixed(1) + '%';
        else subVal = c.volRatio.toFixed(1) + '×';
      } else {
        subVal = gapText(c.gap);
      }
      var gapCls = isImminent
        ? (c.stage === ST.S ? 'coral' : 'teal')
        : (c.isAnomaly && sortMode === 'anomaly' ? 'coral' : (c.gap == null ? 'muted' : (Math.abs(c.gap) < 1.8 ? 'gold' : '')));
      var tip = esc(c.sym + ' · ' + st.txt + (c.gap != null ? ' · 距触发 ' + Math.abs(c.gap).toFixed(2) + '%' : '') + (c.isAnomaly ? ' · 异常波动 ' + c.volRatio.toFixed(1) + '×' : '') + (c.chg24 != null ? ' · 24h ' + pct(c.chg24) : ''));
      var rowCls = 'sb-item' + (c.pair === S.selected ? ' active' : '') + (c.isCustom ? ' is-custom' : '') + (isImminent ? (' is-imminent ' + (c.stage === ST.S ? 'imm-short' : 'imm-long')) : (c.isHot ? ' is-hot' : '')) + (c.isAnomaly ? ' is-anom' : '');
      var customBadge = c.isCustom ? '<i class="sb-custom-tag">' + (uiEn() ? 'Custom' : '自选') + '</i>' : '';
      var rmBtn = c.isCustom ? '<button type="button" class="sb-rm-btn" data-rmsym="' + esc(c.pair) + '" title="' + (uiEn() ? 'Remove from custom watchlist' : '移除自选观察合约') + '" aria-label="Remove">×</button>' : '';
      return '<div class="' + rowCls + '" data-on="pickSym|' + esc(c.sym) + '" role="button" tabindex="0" title="' + tip + '">' +
        leadIc +
        '<div class="sb-left"><b>' + esc(c.sym) + '</b><span class="sb-name">' + esc(famLabel(c.fam)) + mark + customBadge + '</span></div>' +
        '<span class="sb-tag ' + st.cls + '">' + st.short + '</span>' +
        '<small class="sb-gap ' + gapCls + '">' + esc(subVal) + rmBtn + '</small></div>';
    }).join('');
    var cur = S.contracts.filter(function (c) { return c.pair === S.selected; })[0];
    if (cur) highlightSidebar(cur);
  }
  function highlightSidebar(cur) {
    $$('#sb-list .sb-item').forEach(function (el) { el.classList.toggle('active', el.dataset.on === 'pickSym|' + cur.sym); });
  }

  function stageTag(stage) {
    var map = {
      HOLDING: { txt: '持仓中', short: '持仓', cls: 'st-holding' },
      WATCH_LONG: { txt: '盯多 · 待越带', short: '盯多', cls: 'st-long' },
      WATCH_SHORT: { txt: '盯空 · 待破带', short: '盯空', cls: 'st-short' },
      EMA200_BLOCKED: { txt: '逆势过滤 · 拦截', short: '逆滤', cls: 'st-block' },
      STANDBY: { txt: '恐慌待命', short: '恐慌', cls: 'st-standby' },
      COOLDOWN: { txt: '冷却 · 观察', short: '冷却', cls: 'st-cool' }
    };
    return map[stage] || map.STANDBY;
  }

  /* ---------------- chart card + right panel ---------------- */
  function cur() { return S.contracts.filter(function (c) { return c.pair === S.selected; })[0] || null; }

  function renderChartCard() {
    var c = cur();
    if (!c) return;
    $('c-title').textContent = c.pair;
    var tag = $('c-stage-badge');
    var st = stageTag(c.stage);
    tag.className = 'stage-tag ' + st.cls;
    tag.textContent = st.txt;
    $('c-subtitle').textContent = S.tf + ' K 线 · 触发轨 ' + fmt(c.trigger, 2) + ' · 结构止损 ' + fmt(c.stop, 2) +
      (c.stopPct != null ? '（' + c.stopPct.toFixed(2) + '%）' : ' · 止损未观测') + ' · 4h EMA200 ' + fmt(c.ema200, 2);
    if ($('btn-vol')) $('btn-vol').classList.toggle('active', S.showVol);
    $('btn-band').classList.toggle('active', S.showBand);
    $('btn-ema200').classList.toggle('active', S.showEma);
    drawKline();
  }

  function klineView(bars) {
    var total = bars.length;
    var zoom = CLAMP(Math.round(S.kZoom) || 80, 24, 260);
    zoom = Math.min(zoom, total);
    var maxOff = Math.max(0, total - zoom);
    S.kOffset = CLAMP(Math.round(S.kOffset) || 0, 0, maxOff);
    var end = total - S.kOffset;
    var start = Math.max(0, end - zoom);
    return { view: bars.slice(start, end), start: start, end: end, total: total, zoom: zoom, maxOff: maxOff };
  }
  /* ---------------- V4.9.2 TradingView Lightweight Charts Native Engine ---------------- */
  var TV = { main: null, idx: null };

  function barUnixSec(b) {
    if (!b) return null;
    var raw = b.t != null ? b.t : (b.ts != null ? b.ts : (b.time != null ? b.time : b.close_at));
    if (typeof raw === 'number' && isFinite(raw)) {
      return raw > 1e11 ? Math.floor(raw / 1000) : Math.floor(raw);
    }
    var d = dateOf(raw);
    return d ? Math.floor(d.getTime() / 1000) : null;
  }

  function tvCrosshairTimeFormatter(ts) {
    if (typeof ts !== 'number' || !isFinite(ts)) return '';
    var bj = new Date(ts * 1000 + 8 * 3600000);
    return (bj.getUTCMonth() + 1) + '/' + bj.getUTCDate() + ' ' +
      pad2(bj.getUTCHours()) + ':' + pad2(bj.getUTCMinutes());
  }

  function tvTickFormatter(ts, tickMarkType) {
    if (typeof ts !== 'number' || !isFinite(ts)) return '';
    var bj = new Date(ts * 1000 + 8 * 3600000);
    if (tickMarkType <= 2) {
      return (bj.getUTCMonth() + 1) + '/' + bj.getUTCDate();
    }
    return pad2(bj.getUTCHours()) + ':' + pad2(bj.getUTCMinutes());
  }

  function tvPriceFormatFor(refPrice) {
    var a = Math.abs(nv(refPrice) || 100);
    var prec = a >= 10000 ? 0 : (a >= 1000 ? 1 : (a >= 10 ? 2 : (a >= 1 ? 3 : 4)));
    var minMove = Math.pow(10, -prec);
    return { type: 'price', precision: prec, minMove: minMove };
  }

  function calcEmaSeries(candles, period) {
    var out = [], byTime = {};
    if (!candles || !candles.length) return { data: out, byTime: byTime };
    var k = 2 / (period + 1);
    var ema = candles[0].close;
    for (var i = 0; i < candles.length; i++) {
      var c = candles[i].close;
      ema = i === 0 ? c : (c * k + ema * (1 - k));
      if (i >= Math.min(period - 1, Math.floor(candles.length / 4))) {
        out.push({ time: candles[i].time, value: ema });
        byTime[candles[i].time] = ema;
      }
    }
    return { data: out, byTime: byTime };
  }

  function prepareTvBars(bars) {
    var raw = [];
    for (var i = 0; i < bars.length; i++) {
      var b = bars[i];
      var sec = barUnixSec(b);
      if (sec == null || !isNum(b.o) || !isNum(b.h) || !isNum(b.l) || !isNum(b.c)) continue;
      raw.push({ time: sec, open: b.o, high: b.h, low: b.l, close: b.c, vol: b.v > 0 ? b.v : 0 });
    }
    raw.sort(function (a, b) { return a.time - b.time; });
    var candles = [], byTime = {}, posVols = [];
    for (var j = 0; j < raw.length; j++) {
      var r = raw[j];
      if (candles.length && r.time <= candles[candles.length - 1].time) {
        candles[candles.length - 1] = { time: r.time, open: r.open, high: r.high, low: r.low, close: r.close };
        byTime[r.time] = r;
        continue;
      }
      candles.push({ time: r.time, open: r.open, high: r.high, low: r.low, close: r.close });
      byTime[r.time] = r;
      if (r.vol > 0) posVols.push(r.vol);
    }
    /* P95 volume outlier clamping so 1 extreme candle never flattens normal volume bars */
    var volCap = 0;
    if (posVols.length >= 6) {
      posVols.sort(function (a, b) { return a - b; });
      volCap = posVols[Math.min(posVols.length - 1, Math.floor(posVols.length * 0.95))] * 1.35;
    }
    var volumes = candles.map(function (c) {
      var src = byTime[c.time];
      var rv = src ? src.vol : 0;
      var up = c.close >= c.open;
      var clamped = volCap > 0 && rv > volCap;
      return {
        time: c.time,
        value: clamped ? volCap : rv,
        color: clamped
          ? (up ? 'rgba(141, 201, 186, 0.48)' : 'rgba(232, 121, 103, 0.48)')
          : (up ? 'rgba(141, 201, 186, 0.22)' : 'rgba(232, 121, 103, 0.22)')
      };
    });
    var e20 = calcEmaSeries(candles, 20);
    var e50 = calcEmaSeries(candles, 50);
    return {
      candles: candles, volumes: volumes, byTime: byTime,
      e20: e20.data, e20ByTime: e20.byTime,
      e50: e50.data, e50ByTime: e50.byTime,
      hasVol: posVols.length > 0
    };
  }

  function renderTvLegend(elId, row, e20Val, e50Val, isMain) {
    var el = $(elId); if (!el || !row) return;
    var up = row.close >= row.open;
    var chg = row.open ? ((row.close - row.open) / row.open * 100) : 0;
    var dirCls = up ? 'up' : 'dn';
    var html = '<span class="tvl-time">' + esc(tvCrosshairTimeFormatter(row.time)) + '</span>';
    if (isMain) {
      html +=
        '<span class="tvl-kv"><em>开</em><b>' + esc(pfmt(row.open)) + '</b></span>' +
        '<span class="tvl-kv"><em>高</em><b>' + esc(pfmt(row.high)) + '</b></span>' +
        '<span class="tvl-kv"><em>低</em><b>' + esc(pfmt(row.low)) + '</b></span>' +
        '<span class="tvl-kv ' + dirCls + '"><em>收</em><b>' + esc(pfmt(row.close)) + '</b></span>' +
        '<span class="tvl-chg ' + dirCls + '">' + (chg >= 0 ? '+' : '') + chg.toFixed(2) + '%</span>';
      if (row.vol > 0) html += '<span class="tvl-vol"><em>量</em>' + esc(volFmt(row.vol)) + '</span>';
    } else {
      html +=
        '<span class="tvl-kv ' + dirCls + '"><em>收</em><b>' + esc(pfmt(row.close)) + '</b></span>' +
        '<span class="tvl-chg ' + dirCls + '">' + (chg >= 0 ? '+' : '') + chg.toFixed(2) + '%</span>';
    }
    if (isNum(e20Val)) html += '<span class="tvl-e20">E20 ' + esc(pfmt(e20Val)) + '</span>';
    if (isNum(e50Val)) html += '<span class="tvl-e50">E50 ' + esc(pfmt(e50Val)) + '</span>';
    el.innerHTML = html;
  }

  function tvThemeOptions() {
    var dark = document.body.classList.contains('minimal-dark');
    var LWC = window.LightweightCharts;
    return {
      layout: {
        attributionLogo: false,
        background: { type: LWC.ColorType.Solid, color: dark ? '#06090f' : 'transparent' },
        textColor: dark ? 'rgba(194, 205, 220, 0.78)' : 'rgba(194, 205, 220, 0.68)'
      },
      grid: {
        vertLines: { color: dark ? 'rgba(186, 204, 230, 0.042)' : 'rgba(255, 255, 255, 0.036)' },
        horzLines: { color: dark ? 'rgba(186, 204, 230, 0.052)' : 'rgba(255, 255, 255, 0.044)' }
      }
    };
  }

  function ensureTvChart(slotKey, hostId, legendId, isMain) {
    if (!window.LightweightCharts) return null;
    var host = $(hostId); if (!host) return null;
    if (TV[slotKey] && TV[slotKey].host === host) return TV[slotKey];
    if (TV[slotKey] && TV[slotKey].chart) {
      try { TV[slotKey].chart.remove(); } catch (e) {}
    }
    var LWC = window.LightweightCharts;
    var theme = tvThemeOptions();
    var chart = LWC.createChart(host, {
      width: Math.max(120, host.clientWidth || 500),
      height: Math.max(110, host.clientHeight || (isMain ? 280 : 165)),
      layout: {
        attributionLogo: false,
        background: theme.layout.background,
        textColor: theme.layout.textColor,
        fontSize: 9.5,
        fontFamily: '"Cascadia Mono", "Consolas", "Microsoft YaHei UI", "PingFang SC", system-ui, sans-serif'
      },
      grid: theme.grid,
      crosshair: {
        mode: LWC.CrosshairMode.Normal,
        vertLine: { color: 'rgba(235, 209, 151, 0.30)', width: 1, style: LWC.LineStyle.Dashed, labelBackgroundColor: '#202836' },
        horzLine: { color: 'rgba(235, 209, 151, 0.30)', width: 1, style: LWC.LineStyle.Dashed, labelBackgroundColor: '#202836' }
      },
      rightPriceScale: {
        borderColor: 'rgba(255, 255, 255, 0.07)',
        scaleMargins: isMain ? { top: 0.08, bottom: 0.21 } : { top: 0.10, bottom: 0.08 },
        autoScale: true
      },
      timeScale: {
        borderColor: 'rgba(255, 255, 255, 0.07)',
        rightOffset: isMain ? 10 : 6,
        barSpacing: isMain ? 8 : 7,
        minBarSpacing: 2.5,
        timeVisible: true,
        secondsVisible: false,
        tickMarkFormatter: tvTickFormatter
      },
      localization: {
        locale: 'zh-CN',
        timeFormatter: tvCrosshairTimeFormatter
      },
      handleScroll: { mouseWheel: true, pressedMouseMove: true, horzTouchDrag: true, vertTouchDrag: false },
      handleScale: { axisPressedMouseMove: true, mouseWheel: true, pinch: true }
    });

    var candle = chart.addCandlestickSeries({
      upColor: '#7ec2b1',
      downColor: '#df7463',
      borderVisible: false,
      wickUpColor: '#96d3c4',
      wickDownColor: '#ee8d7d',
      priceLineVisible: true,
      priceLineStyle: LWC.LineStyle.Dashed,
      priceLineWidth: 1,
      lastValueVisible: true
    });

    var volSeries = null;
    if (isMain) {
      volSeries = chart.addHistogramSeries({
        priceFormat: { type: 'volume' },
        priceScaleId: '',
        lastValueVisible: false,
        priceLineVisible: false
      });
      chart.priceScale('').applyOptions({ scaleMargins: { top: 0.81, bottom: 0 } });
    }

    var ema20 = chart.addLineSeries({
      color: 'rgba(154, 208, 220, 0.80)',
      lineWidth: 1.25,
      crosshairMarkerVisible: false,
      priceLineVisible: false,
      lastValueVisible: false
    });
    var ema50 = chart.addLineSeries({
      color: 'rgba(235, 209, 151, 0.68)',
      lineWidth: 1.25,
      crosshairMarkerVisible: false,
      priceLineVisible: false,
      lastValueVisible: false
    });

    var state = {
      host: host, chart: chart, candle: candle, vol: volSeries, ema20: ema20, ema50: ema50,
      priceLines: [], pairKey: '', dataSig: '', meta: null, legendId: legendId, isMain: isMain
    };

    chart.subscribeCrosshairMove(function (param) {
      if (!state.meta || !state.meta.candles.length) return;
      var m = state.meta;
      var lastC = m.candles[m.candles.length - 1];
      if (!param || !param.time || !m.byTime[param.time]) {
        renderTvLegend(state.legendId, m.byTime[lastC.time], m.e20ByTime[lastC.time], m.e50ByTime[lastC.time], state.isMain);
        return;
      }
      var t = param.time;
      renderTvLegend(state.legendId, m.byTime[t], m.e20ByTime[t], m.e50ByTime[t], state.isMain);
    });

    host.addEventListener('dblclick', function () {
      if (!state.meta || !state.meta.candles.length) return;
      var len = state.meta.candles.length;
      var span = state.isMain ? 85 : 75;
      chart.priceScale('right').applyOptions({ autoScale: true });
      chart.timeScale().setVisibleLogicalRange({ from: Math.max(0, len - span), to: len + (state.isMain ? 10 : 6) });
    });

    if (window.ResizeObserver) {
      var ro = new ResizeObserver(function () {
        var w = host.clientWidth, h = host.clientHeight;
        if (w > 40 && h > 40) chart.applyOptions({ width: w, height: h });
      });
      ro.observe(host);
      state.ro = ro;
    }

    TV[slotKey] = state;
    return state;
  }

  function syncTvTheme() {
    if (!window.LightweightCharts) return;
    var opts = tvThemeOptions();
    ['main', 'idx'].forEach(function (k) {
      if (TV[k] && TV[k].chart) TV[k].chart.applyOptions(opts);
    });
  }

  function resizeTvCharts() {
    ['main', 'idx'].forEach(function (k) {
      var st = TV[k];
      if (!st || !st.chart || !st.host) return;
      var w = st.host.clientWidth, h = st.host.clientHeight;
      if (w > 40 && h > 40) st.chart.applyOptions({ width: w, height: h });
    });
  }

  function tvTradeMarkers(pair, candles) {
    var rows = (S.analytics && S.analytics.closed_trades) || [];
    if (!rows.length || !candles.length) return [];
    var minT = candles[0].time, maxT = candles[candles.length - 1].time;
    var snapTime = function (sec) {
      if (sec == null || sec < minT || sec > maxT) return null;
      var best = candles[0].time, bestD = Math.abs(sec - best);
      for (var i = 1; i < candles.length; i++) {
        var d = Math.abs(sec - candles[i].time);
        if (d < bestD) { bestD = d; best = candles[i].time; }
      }
      return best;
    };
    var markers = [];
    rows.forEach(function (r) {
      if (!r || r.pair !== pair) return;
      var isShort = String(r.side || r.direction || '').toUpperCase().indexOf('SHORT') >= 0;
      var od = dateOf(r.open_date), cd = dateOf(r.close_date);
      var ot = od ? snapTime(Math.floor(od.getTime() / 1000)) : null;
      var ct = cd ? snapTime(Math.floor(cd.getTime() / 1000)) : null;
      var tid = r.trade_id || r.id || '';
      if (ot != null) {
        markers.push({
          time: ot,
          position: isShort ? 'aboveBar' : 'belowBar',
          color: isShort ? '#e87967' : '#8dc9ba',
          shape: isShort ? 'arrowDown' : 'arrowUp',
          text: (isShort ? '空' : '多') + (tid ? '#' + tid : '')
        });
      }
      if (ct != null) {
        var p = Number(r.acct_pct) || 0;
        markers.push({
          time: ct,
          position: isShort ? 'belowBar' : 'aboveBar',
          color: p >= 0 ? '#8dc9ba' : '#ebd197',
          shape: 'circle',
          text: '平 ' + (p >= 0 ? '+' : '') + p.toFixed(1) + '%'
        });
      }
    });
    markers.sort(function (a, b) { return a.time - b.time; });
    return markers;
  }

  function renderTvKline(c, bars) {
    var st = ensureTvChart('main', 'kline-tv', 'ohlc-readout', true);
    if (!st) return false;
    var hw = st.host.clientWidth, hh = st.host.clientHeight;
    if (hw > 40 && hh > 40 && (st.lastW !== hw || st.lastH !== hh)) {
      st.lastW = hw; st.lastH = hh;
      st.chart.applyOptions({ width: hw, height: hh });
    }
    var prepData = prepareTvBars(bars);
    if (!prepData.candles.length) return false;

    var LWC = window.LightweightCharts;
    var lastC = prepData.candles[prepData.candles.length - 1];
    var pairKey = c.pair + '|' + S.tf;
    var dataSig = prepData.candles.length + '|' + prepData.candles[0].time + '|' + lastC.time + '|' + lastC.close + '|' + lastC.high + '|' + lastC.low;
    var pairChanged = st.pairKey !== pairKey;
    st.meta = prepData;

    st.candle.applyOptions({
      priceFormat: tvPriceFormatFor(lastC.close),
      priceLineColor: lastC.close >= lastC.open ? 'rgba(141, 201, 186, 0.72)' : 'rgba(232, 121, 103, 0.72)'
    });

    if (pairChanged || st.dataSig !== dataSig) {
      var prevLen = st.barLen || 0;
      st.candle.setData(prepData.candles);
      if (st.vol) st.vol.setData(prepData.volumes);
      st.ema20.setData(prepData.e20);
      st.ema50.setData(prepData.e50);
      st.pairKey = pairKey;
      st.dataSig = dataSig;
      st.barLen = prepData.candles.length;
      if (pairChanged || Math.abs(st.barLen - prevLen) > 15) {
        var len = prepData.candles.length;
        st.chart.priceScale('right').applyOptions({ autoScale: true });
        st.chart.timeScale().setVisibleLogicalRange({ from: Math.max(0, len - 145), to: len + 6 });
      }
    }

    var showVol = !!(S.showVol && prepData.hasVol);
    if (st.vol) st.vol.applyOptions({ visible: showVol });
    st.chart.priceScale('right').applyOptions({ scaleMargins: showVol ? { top: 0.08, bottom: 0.21 } : { top: 0.08, bottom: 0.08 } });
    st.ema20.applyOptions({ visible: !!S.showEma });
    st.ema50.applyOptions({ visible: !!S.showEma });

    /* Refresh strategy price lines cleanly */
    st.priceLines.forEach(function (pl) { try { st.candle.removePriceLine(pl); } catch (e) {} });
    st.priceLines = [];
    var addLine = function (opts) { st.priceLines.push(st.candle.createPriceLine(opts)); };

    var pos = positions().filter(function (p) { return p.pair === c.pair; })[0];
    var isHeld = c.stage === ST.H;
    var liveStop = (isHeld && pos && isNum(pos.exchange_stop_price)) ? nv(pos.exchange_stop_price) : c.stop;
    var liveEntry = isHeld ? nv(entryFor(c.pair)) : null;

    var enLine = uiEn();
    if (S.showEma && isNum(c.ema200)) {
      addLine({ price: nv(c.ema200), color: 'rgba(235, 209, 151, 0.82)', axisLabelColor: '#2c261a', axisLabelTextColor: '#ebd197', lineWidth: 1, lineStyle: LWC.LineStyle.Solid, axisLabelVisible: true, title: 'EMA200' });
    }
    if (S.showBand && isNum(c.trigger)) {
      addLine({ price: nv(c.trigger), color: 'rgba(154, 208, 220, 0.82)', axisLabelColor: '#192a32', axisLabelTextColor: '#9ad0dc', lineWidth: 1, lineStyle: LWC.LineStyle.Dashed, axisLabelVisible: true, title: enLine ? 'Trigger' : '触发' });
    }
    var isDemo = !!(S.branding && S.branding.demo_mode);
    if (isNum(liveStop)) {
      var stopTitle = enLine ? (isHeld ? (isDemo ? 'Demo Stop' : 'Live Stop') : 'Stop') : (isHeld ? (isDemo ? '演示止损' : '实盘止损') : '止损');
      addLine({ price: nv(liveStop), color: 'rgba(232, 121, 103, 0.84)', axisLabelColor: '#331d1b', axisLabelTextColor: '#f2a497', lineWidth: 1, lineStyle: LWC.LineStyle.Dotted, axisLabelVisible: true, title: stopTitle });
    }
    if (S.showBand && isNum(c.hi) && isNum(c.lo)) {
      addLine({ price: nv(c.hi), color: 'rgba(154, 208, 220, 0.22)', lineWidth: 1, lineStyle: LWC.LineStyle.SparseDotted, axisLabelVisible: false, title: '' });
      addLine({ price: nv(c.lo), color: 'rgba(154, 208, 220, 0.22)', lineWidth: 1, lineStyle: LWC.LineStyle.SparseDotted, axisLabelVisible: false, title: '' });
    }
    if (isHeld && isNum(liveEntry)) {
      var sgn = c.dir < 0 ? -1 : 1;
      addLine({ price: liveEntry, color: '#ebd197', axisLabelColor: '#30291c', axisLabelTextColor: '#fff2cf', lineWidth: 1, lineStyle: LWC.LineStyle.Solid, axisLabelVisible: true, title: enLine ? 'Entry' : '入场' });
      [
        [0.04, 'S1 +4%'],
        [0.06, 'S2 +6%'],
        [0.10, 'S3 +10%']
      ].forEach(function (stg) {
        addLine({
          price: liveEntry * (1 + sgn * stg[0]),
          color: 'rgba(141, 201, 186, 0.48)',
          axisLabelColor: '#192b28',
          axisLabelTextColor: '#8dc9ba',
          lineWidth: 1,
          lineStyle: LWC.LineStyle.Dashed,
          axisLabelVisible: true,
          title: stg[1]
        });
      });
    }

    /* Historical closed trade markers */
    try { st.candle.setMarkers(tvTradeMarkers(c.pair, prepData.candles)); } catch (e) {}

    /* Top-right legend key + off-screen strategy level indicators */
    var offEl = $('kline-offscreen');
    if (offEl) {
      var visSlice = prepData.candles.slice(-85);
      var vMin = Infinity, vMax = -Infinity;
      visSlice.forEach(function (b) { if (b.low < vMin) vMin = b.low; if (b.high > vMax) vMax = b.high; });
      var offHtml = '<span class="tv-ema-key"><i class="ek-20"></i>E20 <i class="ek-50"></i>E50 <i class="ek-200"></i>E200</span>';
      [
        { show: S.showEma && isNum(c.ema200), v: nv(c.ema200), lbl: 'EMA200', cls: 'ema' },
        { show: S.showBand && isNum(c.trigger), v: nv(c.trigger), lbl: '触发', cls: 'trig' },
        { show: isNum(liveStop), v: nv(liveStop), lbl: isHeld ? (isDemo ? '演示止损' : '实盘止损') : '止损', cls: 'stop' }
      ].forEach(function (lv) {
        if (!lv.show || !isFinite(vMin)) return;
        if (lv.v > vMax * 1.004) offHtml += '<span class="tv-off-pill ' + lv.cls + '">▲ ' + lv.lbl + ' ' + pfmt(lv.v) + '</span>';
        else if (lv.v < vMin * 0.996) offHtml += '<span class="tv-off-pill ' + lv.cls + '">▼ ' + lv.lbl + ' ' + pfmt(lv.v) + '</span>';
      });
      offEl.innerHTML = offHtml;
    }

    renderTvLegend('ohlc-readout', prepData.byTime[lastC.time], prepData.e20ByTime[lastC.time], prepData.e50ByTime[lastC.time], true);
    return true;
  }

  function renderTvIdx(bars) {
    var st = ensureTvChart('idx', 'idx-tv', 'idx-ohlc', false);
    if (!st) return false;
    var hw = st.host.clientWidth, hh = st.host.clientHeight;
    if (hw > 40 && hh > 40 && (st.lastW !== hw || st.lastH !== hh)) {
      st.lastW = hw; st.lastH = hh;
      st.chart.applyOptions({ width: hw, height: hh });
    }
    var prepData = prepareTvBars(bars);
    if (!prepData.candles.length) return false;
    var lastC = prepData.candles[prepData.candles.length - 1];
    var pairKey = S.bench + '|15m';
    var dataSig = prepData.candles.length + '|' + prepData.candles[0].time + '|' + lastC.time + '|' + lastC.close;
    var pairChanged = st.pairKey !== pairKey;
    st.meta = prepData;

    st.candle.applyOptions({
      priceFormat: tvPriceFormatFor(lastC.close),
      priceLineColor: lastC.close >= lastC.open ? 'rgba(141, 201, 186, 0.72)' : 'rgba(232, 121, 103, 0.72)'
    });

    if (pairChanged || st.dataSig !== dataSig) {
      var prevLenIdx = st.barLen || 0;
      st.candle.setData(prepData.candles);
      st.ema20.setData(prepData.e20);
      st.ema50.setData(prepData.e50);
      st.pairKey = pairKey;
      st.dataSig = dataSig;
      st.barLen = prepData.candles.length;
      if (pairChanged || Math.abs(st.barLen - prevLenIdx) > 15) {
        var len = prepData.candles.length;
        st.chart.priceScale('right').applyOptions({ autoScale: true });
        st.chart.timeScale().setVisibleLogicalRange({ from: Math.max(0, len - 120), to: len + 5 });
      }
    }

    renderTvLegend('idx-ohlc', prepData.byTime[lastC.time], prepData.e20ByTime[lastC.time], prepData.e50ByTime[lastC.time], false);
    return true;
  }

  function drawKline() {
    var cv = $('kline-canvas');
    var c = cur(); if (!c) return;
    var bars = frameBars(c.pair, S.tf) || frameBars(c.pair, '4h');
    var empty = $('kline-empty');
    var loading = $('kline-loading');
    if (!bars && S.status && !S.wsLoading) {
      S.wsLoading = c.pair;
      if (loading) loading.hidden = false;
      loadWorkspace(c.pair).then(function () {
        S.wsLoading = null;
        if ($('kline-loading')) $('kline-loading').hidden = true;
      });
    }
    if (!bars) {
      if (S.wsLoading) {
        if (loading) loading.hidden = false;
        if (empty) empty.hidden = true;
      } else {
        if (loading) loading.hidden = true;
        if (empty) { empty.hidden = false; empty.textContent = '暂无可用 K 线 · 实时序列未观测'; }
      }
      return;
    }
    if (loading) loading.hidden = true;
    if (empty) empty.hidden = true;
    if (window.LightweightCharts && renderTvKline(c, bars)) return;
    if (!cv) return;
    cv.hidden = false;
    var kvw = klineView(bars);
    var ema = S.showEma ? (c.ema200 || sma(kvw.view, 40)) : null;
    plotCandles(cv, kvw.view, {
      ema: ema, trig: c.trigger, stop: c.stop, hi: c.hi, lo: c.lo,
      band: S.showBand, vol: S.showVol, dir: c.dir,
      hover: S.hover, hoverY: S.hoverY, sym: c.sym
    });
  }
  function sma(bars, n) { var s = 0, k = 0; for (var i = Math.max(0, bars.length - n); i < bars.length; i++) { s += bars[i].c; k++; } return k ? s / k : null; }

  var EXIT_POLICY_TEXT = {
    'native-quote-target-v1': '动态目标止盈',
    'net-postfill-structure-v1': '成交后净结构跟踪止损',
    'full-formation-initial-stop-v1': '完整形态结构止损'
  };
  var CLUSTER_ZH = {
    crypto: '加密货币簇',
    energy: '能源期货簇',
    metals: '黄金贵金属',
    ai_semis: 'AI 半导体',
    ai_cloud: 'AI 云算力',
    megacap: '大科技权重',
    high_beta: '高波主攻',
    ai_frontier: 'AI 前沿生态',
    index_bench: '大盘基准'
  };
  function portfolioGov() {
    return (S.status && S.status.portfolio_governance) || null;
  }
  function portfolioSymMeta(c) {
    if (!c) return null;
    var g = portfolioGov();
    var map = (g && g.symbol_betas) || {};
    return map[c.pair] || null;
  }
  function exitPolicyText(pair) {
    var map = (S.status && S.status.holding_exit_policies) || {};
    var id = map[pair];
    if (!id) return '结构止损 · 定时复核';
    return EXIT_POLICY_TEXT[id] || String(id);
  }
  function renderRightPanel() {
    var c = cur();
    if (!c) return;
    var pos = positions().filter(function (p) { return p.pair === c.pair; })[0];
    var gov = portfolioGov();
    var bReg = (gov && gov.benchmark_regime) || null;
    var bm = portfolioSymMeta(c);
    var isIndexBench = (c.sym === 'QQQ' || c.sym === 'SPY');
    var isEqLive = (c.fam === 'equity' && !isIndexBench);
    var riskUnit = bm && isNum(bm.risk_u) ? Number(bm.risk_u) : (isEqLive ? 0.75 : 1.0);
    var isDemo = !!(S.branding && S.branding.demo_mode);
    var badge = $('p-risk-badge');
    if (c.stage === ST.H) {
      badge.textContent = isDemo ? '模拟持仓' : '实盘持仓';
      badge.className = 'badge teal';
    } else if (isIndexBench) {
      badge.textContent = '大盘基准';
      badge.className = 'badge ice';
    } else {
      badge.textContent = riskUnit.toFixed(riskUnit === 1 ? 1 : 2) + 'u · ' + c.cap + '%';
      badge.className = 'badge ' + (bm && bm.beta_over_cap ? 'coral' : 'gold');
    }
    var banner = $('ema-banner');
    var closeBtn = $('btn-close-pos');
    banner.className = 'ema-banner';
    var symUnreconciled = (S.unreconciledTrades || []).some(function (u) { return u && u.pair === c.pair; });
    var needsManualConfirm = c.stage === ST.H || symUnreconciled;
    if (c.stage === ST.H) {
      banner.classList.add('holding');
      var hDirLabel = (pos && pos.direction) ? pos.direction : (c.dir < 0 ? 'SHORT' : 'LONG');
      $('ema-banner-title').textContent = (isDemo ? '模拟演示仓 · ' : '实盘持仓 · ') + hDirLabel + ' ' + (pos && pos.quantity != null ? qfmt(Math.abs(pos.quantity)) : '—');
      var markTxt = fmt(pos && pos.mark != null ? pos.mark : c.price, 2);
      $('ema-banner-sub').textContent = '入场 ' + fmt(entryFor(c.pair), 2) + ' · 标记 ' + markTxt +
        (isDemo ? ' · 演示止损 ' : ' · 交易所止损 ') + fmt(pos && pos.exchange_stop_price, 2);
    } else if (isNum(c.ema200) && isNum(c.price)) {
      var dist = (c.price - c.ema200) / c.ema200 * 100;
      var pass = (c.dir > 0 && c.price > c.ema200) || (c.dir < 0 && c.price < c.ema200);
      banner.classList.add(pass ? 'pass' : 'block');
      $('ema-banner-title').textContent = pass ? '顺势放行 · 符合 4h EMA200' : '逆势过滤 · 偏离 4h EMA200';
      $('ema-banner-sub').textContent = '现价 ' + fmt(c.price, 2) + ' · EMA200 ' + fmt(c.ema200, 2) + ' · 偏离 ' + pct(dist);
    } else {
      $('ema-banner-title').textContent = 'EMA200 未观测';
      $('ema-banner-sub').textContent = '实时序列未返回 4h 指标';
    }
    var allowLiveControls = !(S.branding && S.branding.allow_live_controls === false);
    if (closeBtn) {
      var showClose = allowLiveControls && needsManualConfirm;
      closeBtn.hidden = !showClose;
      closeBtn.disabled = !showClose;
      closeBtn.textContent = c.stage === ST.H ? '手动平仓' : '核销已平仓';
    }
    var stratTxt = entryStrategyLabel(c);
    var stratCls = isIndexBench ? 'ice' : (/反抽|空/.test(stratTxt) && c.dir < 0 ? 'coral' : 'cyan');
    var heroEl = $('rp-hero-grid');
    if (heroEl) {
      var gapAbs = c.gap != null ? Math.abs(c.gap) : 99;
      var gapCls = gapAbs <= 1.2 ? (c.dir < 0 ? 'coral' : 'teal') : (gapAbs < 2.2 ? 'gold' : '');
      var gapAcc = gapAbs <= 1.2 ? (c.dir < 0 ? ' accent-coral' : ' accent-teal') : (gapAbs < 2.2 ? ' accent-gold' : '');
      var stopSub = c.stopPct != null ? (' · ' + c.stopPct.toFixed(2) + '%') : '';
      heroEl.innerHTML =
        '<div class="rp-hero-cell"><span>实时价格</span><b>' + esc(fmt(c.price, 2)) + '</b></div>' +
        '<div class="rp-hero-cell accent-gold"><span>4h 触发轨</span><b class="gold">' + esc(fmt(c.trigger, 2)) + '</b></div>' +
        '<div class="rp-hero-cell"><span>结构止损' + esc(stopSub) + '</span><b class="coral">' + esc(fmt(c.stop, 2)) + '</b></div>' +
        '<div class="rp-hero-cell' + gapAcc + '"><span>距触发 %</span><b class="' + gapCls + '">' + esc(pct(c.gap)) + '</b></div>';

      /* V5.0 CSP-Safe Pure SVG Top-Trader Long/Short Gauge & Derivatives Card */
      var derivStrip = $('rp-deriv-strip');
      if (!derivStrip) {
        derivStrip = document.createElement('div');
        derivStrip.id = 'rp-deriv-strip';
        derivStrip.className = 'rp-deriv-strip';
        heroEl.parentNode.insertBefore(derivStrip, heroEl.nextSibling);
      }
      var dMap = (S.status && S.status.crypto_derivatives) || {};
      var dv = dMap[c.pair] || null;
      if (dv && (isNum(dv.top_position_ratio) || isNum(dv.oi_change_4h_pct) || isNum(dv.funding_rate_pct))) {
        derivStrip.hidden = false;
        var dBlk = dv.short_gate_reason || dv.long_gate_reason;
        var dEnf = !!dv.gate_enforced;
        var dLv = String(dv.anomaly_level || (dBlk ? 'BLOCK' : 'NORMAL')).toUpperCase();
        var dFlags = Array.isArray(dv.flags) ? dv.flags : [];
        var hasF = function (k) { return dFlags.indexOf(k) >= 0; };
        var dReasonMap = {
          CRYPTO_LIQUIDATION_EXHAUSTION_SHORT_BLOCKED: '爆仓洗盘·拦空',
          CRYPTO_LIQUIDATION_EXHAUSTION_LONG_BLOCKED: '爆仓踩踏·拦多',
          CRYPTO_FUNDING_CROWDED_SHORT_BLOCKED: '负费拥挤·拦空',
          CRYPTO_FUNDING_CROWDED_LONG_BLOCKED: '正费过热·拦多',
          CRYPTO_WHALE_SQUEEZE_DIVERGENCE_SHORT_BLOCKED: '大户吸筹·拦空',
          CRYPTO_WHALE_SQUEEZE_DIVERGENCE_LONG_BLOCKED: '大户派发·拦多'
        };
        var dLbl = dBlk ? (dReasonMap[dBlk] || '衍生品拦单') : (dv.anomaly_tag || (dEnf ? '正常放行' : '盘内均衡'));
        var dTone = dLv === 'BLOCK' ? 'block' : (dLv === 'WARN' ? 'warn' : (dLv === 'WATCH' ? 'watch' : 'ok'));
        var pillCls = dLv === 'BLOCK' ? 'dv-block' : (dLv === 'WARN' ? 'wait' : (dLv === 'WATCH' ? 'watch' : 'armed'));
        var posNum = isNum(dv.top_position_ratio) ? Number(dv.top_position_ratio) : null;
        var pos4 = isNum(dv.pos_ratio_change_4h_pct) ? Number(dv.pos_ratio_change_4h_pct) : null;
        var acctNum = isNum(dv.top_account_ratio) ? Number(dv.top_account_ratio) : null;
        var acct4 = isNum(dv.acct_ratio_change_4h_pct) ? Number(dv.acct_ratio_change_4h_pct) : null;
        var oi4 = isNum(dv.oi_change_4h_pct) ? Number(dv.oi_change_4h_pct) : null;
        var frPct = isNum(dv.funding_rate_pct) ? Number(dv.funding_rate_pct) : null;
        var posCls = (hasF('CRYPTO_GATE') || hasF('WHALE_SQUEEZE') || hasF('WHALE_DUMP')) ? 'hot-bad' : ((hasF('CROWD_LONG') || hasF('CROWD_SHORT') || hasF('WATCH_WHALE')) ? 'hot-warn' : '');
        var acctCls = (hasF('CROWD_ACCT') || (acct4 != null && Math.abs(acct4) >= 12)) ? 'hot-warn' : '';
        var oiCls = hasF('OI_FLUSH') ? 'hot-bad' : ((hasF('OI_SURGE') || hasF('WATCH_OI')) ? 'hot-warn' : '');
        var frCls = (hasF('HIGH_FUNDING') || hasF('NEG_FUNDING')) ? 'hot-bad' : (hasF('WATCH_FUNDING') ? 'hot-warn' : '');
        var longPct = posNum != null ? Math.max(4, Math.min(96, Math.round((posNum / (posNum + 1)) * 100))) : null;
        var gaugeHtml = longPct != null
          ? '<div class="dv-gauge-row" title="大户多空资金占比：多 ' + longPct + '% / 空 ' + (100 - longPct) + '%">' +
              '<svg class="dv-gauge-svg" viewBox="0 0 100 4" preserveAspectRatio="none" aria-hidden="true">' +
                '<rect class="dv-gauge-bg" x="0" y="0" width="100" height="4" rx="2"/>' +
                '<rect class="dv-gauge-fill" x="0" y="0" width="' + longPct + '" height="4" rx="2"/>' +
              '</svg>' +
              '<span class="dv-gauge-lbl">多 ' + longPct + '% · 空 ' + (100 - longPct) + '%</span>' +
            '</div>'
          : '';
        var subNote = (dLv === 'BLOCK' || dLv === 'WARN') && dv.anomaly_detail
          ? '<div class="dv-note">' + esc(dv.anomaly_detail) + '</div>'
          : '';
        derivStrip.className = 'rp-deriv-strip dv-' + dTone;
        derivStrip.innerHTML =
          '<div class="rppb-top"><span class="rppb-title">衍生品观测 · ' + (dEnf ? '硬门禁' : '盘内雷达') + '</span>' +
          '<span class="pb-state-pill ' + pillCls + '">' + esc(dLbl) + '</span></div>' +
          gaugeHtml +
          '<div class="dv-grid">' +
            '<div class="dv-cell ' + posCls + '"><span>资金比</span><b>' + (posNum != null ? posNum.toFixed(2) : '—') + '</b><em>' + (pos4 != null ? ((pos4 > 0 ? '+' : '') + pos4.toFixed(1) + '%') : '—') + '</em></div>' +
            '<div class="dv-cell ' + acctCls + '"><span>人数比</span><b>' + (acctNum != null ? acctNum.toFixed(2) : '—') + '</b><em>' + (acct4 != null ? ((acct4 > 0 ? '+' : '') + acct4.toFixed(1) + '%') : '—') + '</em></div>' +
            '<div class="dv-cell ' + oiCls + '"><span>OI 4h</span><b>' + (oi4 != null ? ((oi4 > 0 ? '+' : '') + oi4.toFixed(1) + '%') : '—') + '</b><em>' + (oi4 != null ? (oi4 >= 0 ? '增仓' : '减仓') : '—') + '</em></div>' +
            '<div class="dv-cell ' + frCls + '"><span>8h费率</span><b>' + (frPct != null ? ((frPct > 0 ? '+' : '') + frPct.toFixed(3) + '%') : '—') + '</b><em>' + (isNum(dv.annual_funding_pct) ? ('年' + (dv.annual_funding_pct > 0 ? '+' : '') + Math.round(dv.annual_funding_pct) + '%') : '—') + '</em></div>' +
          '</div>' + subNote;
      } else {
        derivStrip.hidden = true;
      }
    }
    var clusterZh = (bm && bm.cluster && CLUSTER_ZH[bm.cluster]) || (c.fam === 'crypto' ? '加密货币簇' : (c.fam === 'oil' ? '能源期货簇' : (c.fam === 'gold' ? '黄金贵金属' : '股票风险簇')));
    var betaTxt = (bm && isNum(bm.beta))
      ? ('Beta ' + Number(bm.beta).toFixed(2) + ' · ' + Number(bm.beta_single_u || 0).toFixed(2) + '/2.0u')
      : (clusterZh + ' · 风险平价');
    var betaCls = (bm && bm.beta_over_cap) ? 'coral' : (isEqLive ? 'teal' : 'gold');
    var regTxt = '5 槽封顶 · 先到先得';
    var regCls = 'gold';
    if (bReg && bReg.regime && (isEqLive || isIndexBench)) {
      var isBear = bReg.regime === 'BEAR';
      regTxt = esc(bReg.symbol || 'QQQ') + ' ' + (isBear ? '熊市' : '牛市') + ' ' + (bReg.distance_pct > 0 ? '+' : '') + Number(bReg.distance_pct || 0).toFixed(1) + '%';
      regCls = isBear ? 'coral' : 'teal';
    }
    var modeShort = isIndexBench ? '大盘基准' : (c.stage === ST.H ? '在仓护航' : (c.dir < 0 ? '空头观察' : '4h 顺势突破'));
    var kv = [
      ['风险簇 / 模式', clusterZh + ' · ' + modeShort, stratCls],
      ['滚动 Beta 敞口', betaTxt, betaCls],
      ['大盘体制门禁', regTxt, regCls],
      ['4h EMA200', fmt(c.ema200, 2), ''],
      ['出场保护机制', exitPolicyText(c.pair), 'gold']
    ];
    $('p-kv-list').innerHTML = kv.map(function (r) {
      return '<div class="kv-row"><span>' + esc(r[0]) + '</span><b class="' + r[2] + '">' + esc(r[1]) + '</b></div>';
    }).join('');

    var gates = [];
    var ctx = routeCtx((S.status.analysis.rows || []).filter(function (x) { return x.pair === c.pair; })[0] || {});
    var gr = ctx.stress || {};
    gates.push({ short: '箱体', t: '4h 箱体越带', ok: c.trigger != null && c.gap != null, note: c.trigger != null ? '触发轨已观测' : '触发轨未观测' });
    var emaOk = isNum(c.ema200) && isNum(c.price) ? ((c.dir > 0 && c.price > c.ema200) || (c.dir < 0 && c.price < c.ema200)) : false;
    gates.push({ short: 'EMA200', t: '4h EMA200 顺势', ok: emaOk, note: emaOk ? '顺势放行' : '逆势拦截' });
    var supportsPbShort = (c.fam === 'equity' || c.fam === 'crypto') && c.sym !== 'QQQ' && c.sym !== 'SPY';
    var pbShortArmed = supportsPbShort && isNum(c.ema200) && isNum(c.price) && c.price < c.ema200;
    gates.push({
      short: '反抽',
      t: '反抽遇阻空 / 回踩企稳多',
      ok: pbShortArmed ? true : null,
      note: !supportsPbShort ? '仅多/基准 · 免检' : (pbShortArmed ? '就绪 · EMA20/50 压力带' : '待命 · 仅空头趋势启用')
    });
    var usGate = gr.us_stress_gate ? String(gr.us_stress_gate.status || gr.us_stress_gate.decision || '已评估') : '已评估';
    if (c.fam !== 'equity') usGate = '非美股 · 免检';
    gates.push({ short: 'US时段', t: 'US 交易时段风控门', ok: c.fam === 'equity' ? null : true, note: usGate });
    var newsPass = c.newsState ? /CLEAR|PASS|OK/i.test(String(c.newsState)) : null;
    var newsNote;
    if (newsPass === false) newsNote = String(c.newsState);
    else {
      var newsSeen = (S.news && Array.isArray(S.news.items)) ? S.news.items.length : 0;
      newsNote = newsSeen ? '已观测 ' + newsSeen + ' 条 · 放行' : '无催化 · 放行';
      if (newsPass !== true) newsPass = true;
    }
    gates.push({ short: '催化', t: '新闻催化复核', ok: newsPass, note: newsNote });
    var gatesEl = $('p-gates');
    gatesEl.className = 'gate-box gate-strip';
    gatesEl.innerHTML = gates.map(function (g) {
      var cls = g.ok === true ? 'ok' : (g.ok === false ? 'no' : 'unk');
      var stTxt = g.ok === true ? '通过' : (g.ok === false ? '拦截' : '待命');
      return '<div class="gate-lamp ' + cls + '" title="' + esc(g.t + '：' + (g.note || stTxt)) + '">' +
        '<span class="gate-dot ' + cls + '"></span>' +
        '<span class="gate-lamp-lbl">' + esc(g.short) + '</span>' +
        '<b class="gate-lamp-st ' + cls + '">' + esc(stTxt) + '</b>' +
      '</div>';
    }).join('');

    var intel = [];
    var nextE = c.earnDate ? bjTime(c.earnDate) : '';
    if (nextE) intel.push('<div class="ci-row"><span>财报窗口</span><b>' + nextE + ' · ±24h</b></div>');
    if (c.newsState) intel.push('<div class="ci-row"><span>新闻状态</span><b>' + esc(c.newsState) + '</b></div>');
    var stopCeilMap = {
      AAPL: '5.0%', AMZN: '5.5%', GOOGL: '5.5%', META: '5.5%', TENCENT: '5.5%',
      INTC: '6.5%', MRVL: '6.5%', AVGO: '6.5%', TSLA: '6.5%',
      NVDA: '7.5%', AMD: '7.5%', MU: '7.5%', SKHY: '7.5%', SNDK: '7.5%', PLTR: '7.5%', MSTR: '7.5%',
      NBIS: '8.0%', CRWV: '8.0%', ANT: '8.0%', OPENAI: '8.0%', MINIMAX: '8.0%', BTC: '8.0%', ETH: '8.0%', SOL: '8.0%'
    };
    var ceilTxt = stopCeilMap[c.sym] || '6.0%';
    intel.push('<div class="ci-row"><span>持仓 / 挂单</span><b>' + (c.stage === ST.H ? '持仓 1' : '无持仓') + ' · ' + (engine().open_orders || []).filter(function (o) { return o.pair === c.pair && o.count > 0; }).length + ' 挂单</b></div>');
    intel.push('<div class="ci-row"><span>突破止损上限 · 24h</span><b>' + ceilTxt + (c.chg24 != null ? (' · ' + pct(c.chg24)) : '') + '</b></div>');
    if (c.stage === ST.B) {
      var emaGapTxt = (isNum(c.price) && isNum(c.ema200) && c.ema200 > 0)
        ? ('低于 4h EMA200 (' + fmt(c.ema200, c.price < 10 ? 3 : 2) + ') ' + (((c.price - c.ema200) / c.ema200) * 100).toFixed(2) + '%')
        : '处于 4h EMA200 下方';
      intel.push('<div class="ci-explain warn"><b>静默原因</b>：商品仅做多门禁拦截 · 当前' + esc(emaGapTxt) + '，站上均线后恢复盯多</div>');
    }
    var aeMap = {};
    (((S.status && S.status.anomaly_explainer && S.status.anomaly_explainer.items) || [])).forEach(function (it) {
      if (it && it.pair) aeMap[it.pair] = it;
    });
    var aeHit = aeMap[c.pair];
    var isEnCi = uiEn();
    if (aeHit && (aeHit.reason_zh || aeHit.reason_en)) {
      var m24 = isNum(aeHit.move_24h_pct) ? ((aeHit.move_24h_pct > 0 ? '+' : '') + Number(aeHit.move_24h_pct).toFixed(2) + '%') : '';
      var catLbl = isEnCi ? (aeHit.category_en || aeHit.category || 'Move') : (aeHit.category || '异动');
      var rsnLbl = isEnCi ? (aeHit.reason_en || aeHit.reason_zh) : (aeHit.reason_zh || aeHit.reason_en);
      intel.push('<div class="ci-explain ai"><b>' + (isEnCi ? 'AI Attribution · ' : 'AI 涨跌归因 · ') + esc(catLbl) + (m24 ? ' (' + m24 + ')' : '') + '</b>' + (isEnCi ? ': ' : '：') + esc(rsnLbl) + '</div>');
    }
    $('contract-intel').innerHTML = '<div class="ci-title">' + (isEnCi ? 'Contract Telemetry' : '当前合约情报') + '</div>' + intel.join('');
  }

  function renderMomentum() {
    var box = $('mom-grid'); if (!box) return;
    var c = cur(); if (!c) return;
    var rows = (S.status.market_series && S.status.market_series.rows) || [];
    var row = rows.filter(function (r) { return r.pair === c.pair; })[0];
    var io = (row && row.indicator_observation) || null;
    var frames = (io && io.frames) || {};
    var ORDER = ['5m', '15m', '1h', '4h'];
    var any = false;
    var body = ORDER.map(function (tf) {
      var f = frames[tf] || {};
      var v = f.values || {};
      var mb = v.momentum_bias || {};
      var tp = v.two_pole || {};
      var observed = f.status === 'OBSERVED' || mb.status === 'OBSERVED';
      var dir = String(mb.dominant || '').toUpperCase();
      var dirTxt = observed ? ({ UP: '上行', DOWN: '下行', FLAT: '震荡' }[dir] || (dir || '—')) : '未观测';
      var dirCls = observed ? (dir === 'UP' ? 'teal' : (dir === 'DOWN' ? 'coral' : 'muted')) : 'muted';
      var osc = nv(tp.oscillator);
      var oscTxt = isNum(osc) ? osc.toFixed(2) : '—';
      var oscCls = !isNum(osc) ? 'muted' : (osc >= 0.6 ? 'teal' : (osc <= 0.4 ? 'coral' : 'gold'));
      if (observed) any = true;
      return '<div class="mom-row"><span class="mom-tf">' + tf + '</span>' +
        '<span class="mom-dir ' + dirCls + '">' + esc(dirTxt) + '</span>' +
        '<span class="mom-osc ' + oscCls + '">' + esc(oscTxt) + '</span></div>';
    }).join('');
    box.innerHTML = '<div class="mom-col-head"><span>周期</span><span>MBI 方向</span><span>Two-Pole</span></div>' + body;
    var lbl = $('mom-lbl');
    if (lbl) lbl.textContent = any ? rel(io && io.as_of) : '未观测';
  }

  function pressureTone(pct, warn, crit) {
    if (!isNum(pct)) return 'muted';
    if (pct >= crit) return 'coral';
    if (pct >= warn) return 'amber';
    return 'teal';
  }
  /* V4.7.3 · 严格 CSP (style-src 'self') 兼容：通过 CSSOM 设置宽度与点色，绝不写内联 style 属性 */
  function applyDataStyles(root) {
    if (!root) return;
    Array.prototype.forEach.call(root.querySelectorAll('[data-w]'), function (el) {
      el.style.width = el.dataset.w + '%';
    });
    Array.prototype.forEach.call(root.querySelectorAll('[data-dot]'), function (el) {
      el.style.background = el.dataset.dot;
      el.style.boxShadow = '0 0 8px ' + el.dataset.dot;
    });
  }

  function loadCommissionCoverage() {
    fetch('/api/commission-coverage', {cache: 'no-store'})
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (d && d.commission_coverage) { S.commission = d.commission_coverage; renderHostMetrics(); }
      })
      .catch(function () {});
  }

  function renderHostMetrics() {
    var hm = hostMetrics();
    var owner = $('hm-owner');
    if (!owner) return;
    var opct = hm.owner_cpu_pct;
    owner.textContent = isNum(opct) ? opct.toFixed(1) + '%' : '—';
    owner.className = 'host-v ' + pressureTone(opct, 70, 85);
    var ownerCell = owner.closest('.host-cell');
    var ownerTip = hm.owner_pid ? ('PID ' + hm.owner_pid + ' · RSS ' + fmt(hm.owner_rss_mb, 1) + 'M') : '未关联引擎进程';
    if ($('hm-owner-sub')) $('hm-owner-sub').textContent = ownerTip;
    if (ownerCell) ownerCell.title = ownerTip;
    var wpct = hm.worker_cpu_pct;
    var worker = $('hm-worker');
    worker.textContent = hm.worker_pid ? (isNum(wpct) ? wpct.toFixed(1) + '%' : '运行中') : '空闲';
    worker.className = 'host-v ' + (hm.worker_pid ? pressureTone(wpct, 80, 95) : 'muted');
    var workerCell = worker.closest('.host-cell');
    var workerTip = hm.worker_pid ? ('PID ' + hm.worker_pid + ' · RSS ' + fmt(hm.worker_rss_mb, 1) + 'M') : '无 spawn 子进程';
    if ($('hm-worker-sub')) $('hm-worker-sub').textContent = workerTip;
    if (workerCell) workerCell.title = workerTip;
    var mem = $('hm-mem');
    mem.textContent = isNum(hm.mem_used_pct) ? Math.round(hm.mem_used_pct) + '%' : '—';
    mem.className = 'host-v ' + pressureTone(hm.mem_used_pct, 80, 92);
    var memCell = mem.closest('.host-cell');
    var memTip = (isNum(hm.mem_used_gb) ? hm.mem_used_gb.toFixed(1) : '—') + ' / ' + (isNum(hm.mem_total_gb) ? hm.mem_total_gb.toFixed(1) : '—') + ' GB · load ' + (isNum(hm.load_1m) ? hm.load_1m.toFixed(2) : '—');
    if ($('hm-mem-sub')) $('hm-mem-sub').textContent = memTip;
    if (memCell) memCell.title = memTip;
    var per = hm.cpu_per_core_pct || [];
    var totalEl = $('hm-total');
    if (totalEl) {
      totalEl.textContent = isNum(hm.cpu_total_pct) ? Math.round(hm.cpu_total_pct) + '%' : '—';
      totalEl.className = pressureTone(hm.cpu_total_pct, 70, 85);
    }
    var cells = per.map(function (v, i) {
      var w = isNum(v) ? CLAMP(v, 0, 100) : 0;
      var tone = CLAMP(v || 0, 0, 100) >= 85 ? 'coral' : (CLAMP(v || 0, 0, 100) >= 70 ? 'amber' : '');
      return '<span class="core-mini" title="C' + i + ' ' + (isNum(v) ? Math.round(v) + '%' : '—') + '">' +
        '<i>C' + i + '</i><span class="core-mb ' + tone + '"><b data-w="' + Math.round(w) + '"></b></span>' +
        '<em>' + (isNum(v) ? Math.round(v) + '%' : '—') + '</em></span>';
    });
    var box = $('hm-cores');
    if (box) { box.innerHTML = cells.length ? cells.join('') : '<span class="core-empty">采集中…</span>'; applyDataStyles(box); }
    var cov = (S.status && S.status.commission_coverage) || S.commission;
    var cc = $('hm-comm');
    if (cc) {
      if (cov && isNum(cov.covered) && isNum(cov.requested)) {
        cc.textContent = '费率覆盖 ' + cov.covered + '/' + cov.requested;
        cc.className = 'badge ' + (cov.complete ? 'teal' : 'gold');
        cc.title = '币安费率与合约精度配置覆盖 ' + cov.covered + '/' + cov.requested +
          (cov.refresh_failed ? ' · 刷新失败 ' + cov.refresh_failed : '') +
          (cov.completed_at ? ' · 更新 ' + cov.completed_at.slice(11, 16) + 'Z' : '');
      } else {
        cc.textContent = '费率覆盖 —';
        cc.className = 'badge gold';
        cc.title = '等待同步币安合约费率与精度配置';
      }
    }
  }
  function renderRuntime() {
    var counts = stageCounts();
    var total = S.contracts.length;
    var watchCnt = (counts.L || 0) + (counts.S || 0);
    var imminentCnt = S.contracts.filter(function (c) {
      return (c.stage === ST.L || c.stage === ST.S) && c.gap != null && Math.abs(c.gap) <= 1.2;
    }).length;
    var funnel = [
      { t: total + ' 合约逐帧扫描', v: total, p: 100, cls: '' },
      { t: '顺势待触发 (盯多/空)', v: watchCnt, p: 0, cls: 'cyan' },
      { t: '临近触发脉冲 (≤1.2%)', v: imminentCnt, p: 0, cls: 'gold' },
      { t: '实盘在仓 / 5 槽上限', v: (counts.H || 0) + ' / 5', p: (counts.H || 0) / 5 * 100, cls: 'teal' }
    ];
    funnel[1].p = CLAMP(Math.round(watchCnt / (total || 1) * 100), 0, 100);
    funnel[2].p = CLAMP(Math.round(imminentCnt / (total || 1) * 100), 0, 100);
    $('funnel-list').innerHTML = funnel.map(function (f) {
      return '<div class="funnel-row"><div class="funnel-label">' + esc(f.t) + '</div>' +
        '<progress class="funnel-bar ' + f.cls + '" max="100" value="' + Math.round(f.p) + '" aria-label="' + esc(f.t) + '"></progress>' +
        '<b class="funnel-num">' + esc(String(f.v)) + '</b></div>';
    }).join('');
    var act = activeAlerts();
    var rb = $('rt-health-badge');
    rb.className = 'badge ' + (act.length ? 'coral' : 'teal');
    rb.textContent = act.length ? act.length + ' 活跃' : '心跳正常';
    var ct = (S.status && S.status.collection_timing) || {};
    $('rt-latency').textContent = (isNum(ct.total_ms) ? (ct.total_ms / 1000).toFixed(2) + 's' : '—');
    renderHostMetrics();
    drawHeartbeat();
    var proxAll = S.contracts.filter(function (c) { return c.gap != null && (c.stage === ST.L || c.stage === ST.S); });
    var prox = proxAll.slice().sort(function (a, b) { return Math.abs(a.gap) - Math.abs(b.gap); }).slice(0, 6);
    /* V4.6.8：越接近触发条越满，用 0~3.2%（或 worst*1.15）清晰阶梯拉开差距 */
    var scale = 3.2;
    if (prox.length) {
      var worstGap = Math.abs(prox[prox.length - 1].gap || 0);
      scale = CLAMP(Math.max(worstGap * 1.15, 2.2), 2.2, 8);
    }
    $('prox-bars').innerHTML = prox.length ? prox.map(function (c) {
      var g = Math.abs(c.gap == null ? scale : c.gap);
      var w = CLAMP(Math.round((1 - g / scale) * 100), 10, 98);
      var tone = c.stage === ST.S ? 'coral' : 'cyan';
      return '<div class="pxb-row" data-on="jumpSym|' + esc(c.sym) + '"><span class="pxb-sym">' + esc(c.sym) + '</span>' +
        '<div class="pxb-track" role="img" aria-label="' + esc(c.sym) + ' 距触发 ' + esc(String(c.gap == null ? 0 : c.gap.toFixed(2))) + '%">' +
        '<span class="pxb-fill ' + tone + '" data-w="' + w + '"></span></div>' +
        '<b class="pxb-gap ' + tone + '">' + pct(c.gap) + '</b></div>';
    }).join('') : '<div class="pxb-empty muted">暂无可比对的盯多 / 盯空合约</div>';
    applyDataStyles($('prox-bars'));
    var CIRC = 2 * Math.PI * 38;
    var order = [['H', '#ebd197'], ['L', '#9ad0dc'], ['S', '#e87967'], ['B', '#c9a45c'], ['F', '#7fb3c4']];
    var svg = $('donut-svg');
    var html = '<circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="10"/>';
    var off = 0;
    order.forEach(function (o) {
      var v = counts[o[0]] || 0;
      if (!v) return;
      var len = v / (total || 1) * CIRC;
      html += '<circle cx="50" cy="50" r="38" fill="none" stroke="' + o[1] + '" stroke-width="10" stroke-linecap="butt" stroke-dasharray="' + (len - 1.5) + ' ' + (CIRC - len + 1.5) + '" stroke-dashoffset="' + (-off) + '" transform="rotate(-90 50 50)"/>';
      off += len;
    });
    svg.innerHTML = html;
    $('donut-total').textContent = String(total);
    $('donut-foot').textContent = '持仓 ' + (counts.H || 0) + ' · 待触发 ' + ((counts.L || 0) + (counts.S || 0)) + ' · 逆滤 ' + (counts.B || 0) + ' · 恐慌 ' + (counts.F || 0);
  }

  /* ---------------- news ---------------- */
  var NON_NEWS_SOURCES = /^(jin10_cross_market|asian_cross_market_context|jin10_macro_calendar|issuer_earnings_calendar|browser_issuer_earnings_coverage|binance_usdm_|coingecko|alternative_me|fred|us_treasury)/i;
  function newsEventsFor(scope, pair) {
    var ev = (S.news && S.news.events) || [];
    var out = [];
    ev.forEach(function (g) {
      var ok = g.records && g.records.length;
      if (!ok) return;
      var src0 = String((g.records[0] && g.records[0].source) || '');
      if (NON_NEWS_SOURCES.test(src0)) return;
      if (scope === 'sym') {
        var mp = (g.mappings || []).filter(function (m) { return m && (m.pair === pair || m.symbol === pair.split('/')[0]); });
        if (!mp.length) return;
      }
      if (!/CURRENT_RESEARCH_CANDIDATE/.test(String(g.use_state || '')) && scope !== 'sym') {
        /* 放行最新金十快讯/要闻，过滤无标题背景杂项 */
        if (!/^(jin10_flash|jin10_news|yahoo_finance_ticker_rss|nvidia_official_news|us_fed_official_news)$/i.test(src0)) return;
      }
      out.push(g);
    });
    out.sort(function (a, b) {
      var ra = (a.records || [])[0] || {}, rb = (b.records || [])[0] || {};
      var da = dateOf(ra.published_at || ra.available_at || ra.received_at);
      var db = dateOf(rb.published_at || rb.available_at || rb.received_at);
      return (db ? db.getTime() : 0) - (da ? da.getTime() : 0);
    });
    return out;
  }

  /* 重点新闻打分器：过滤合集/整理/速递贴，仅按标题精准匹配高影响突发与核心标的催化 */
  var DIGEST_NOISE_RE = /(整理|速递|汇总|盘点|综述|早报|晚报|日报|周报|一览|合集|市场要闻|每日全球|roundup|recap|digest|wrap-up)/i;
  var PRIORITY_NEWS_RE = /(subpoena|doj|sec|antitrust|fed|fomc|powell|tariff|sanction|opec|earnings|guidance|recall|lawsuit|indictment|downgrade|cpi|payroll|war|strike|突发|重大|紧急|传唤|调查|制裁|关税|降息|加息|央行|美联储|非农|通胀|财报|业绩|暴雷|停牌|召回|欧佩克|战争|突袭|走私)/i;
  /* 符号标准化：剥离 .O / .N / .US / USDT 后缀，避免脉冲栏出现 AMD.O 与 AMD 重复标签 */
  function normSym(raw) {
    var s = String(raw || '').trim().toUpperCase();
    if (!s) return '';
    s = s.split('/')[0].split(':')[0];
    s = s.replace(/USDT$/i, '');
    s = s.replace(/\.(O|N|OQ|NY|US|HK|KS|SS|SZ)$/i, '');
    return s;
  }
  function activeCatalystHeadlines() {
    var cv = (S.status && S.status.catalyst_veto) || null;
    if (!cv || !cv.active || typeof cv.active !== 'object') return [];
    var now = Date.now(), bySym = {}, out = [];
    Object.keys(cv.active).forEach(function (pair) {
      var row = cv.active[pair];
      if (!row || typeof row !== 'object') return;
      var until = dateOf(row.until);
      if (until && until.getTime() <= now) return;
      var sym = normSym(pair);
      if (!sym) return;
      var item = { pair: pair, sym: sym, row: row, until: until };
      var prev = bySym[sym];
      if (!prev) {
        bySym[sym] = item;
        out.push(item);
      } else {
        var prevScore = (prev.row.summary_zh ? 2 : 0) + (prev.until ? prev.until.getTime() / 1e14 : 0);
        var curScore = (row.summary_zh ? 2 : 0) + (until ? until.getTime() / 1e14 : 0);
        if (curScore > prevScore) {
          var idx = out.indexOf(prev);
          if (idx >= 0) out[idx] = item;
          bySym[sym] = item;
        }
      }
    });
    return out;
  }
  function pickPriorityHeadline(groups) {
    if (!groups || !groups.length) return null;
    var heldSet = {};
    positions().forEach(function (p) { if (p && p.pair) heldSet[String(p.pair).split('/')[0]] = 1; });
    var best = null, bestScore = -1;
    groups.forEach(function (g, idx) {
      var rec = (g.records || [])[0] || {};
      var title = recordText(rec);
      if (!title.trim()) return;
      if (DIGEST_NOISE_RE.test(title)) return; /* 屏蔽每日整理/速递/汇总类合集贴 */
      var sc = 0;
      if (/VETO/i.test(JSON.stringify(g.mappings || []))) sc += 120;
      if (PRIORITY_NEWS_RE.test(title)) sc += 65;
      if ((g.mappings || []).some(function (m) { return m && heldSet[String(m.symbol || m.pair || '').replace(/USDT$/i, '').split('/')[0]]; })) sc += 40;
      if ((g.mappings || []).length > 0) sc += 18;
      if (/CURRENT_RESEARCH_CANDIDATE/.test(String(g.use_state || ''))) sc += 15;
      if (rec.status === 'confirmed') sc += 10;
      if (sc < 18) return; /* 无重点特征不进大标题栏 */
      sc += Math.max(0, 12 - idx);
      if (sc > bestScore) { bestScore = sc; best = g; }
    });
    return best;
  }

  function recordText(r) {
    var t = String(r.title || '').trim();
    if (t) return t;
    var ex = String(r.excerpt || '').trim();
    if (ex && !/[\uFFFD]|锟不/.test(ex)) return ex.length > 140 ? ex.slice(0, 140) + '…' : ex;
    return '';
  }

  function buildPulseFeed(groups) {
    var feed = [];
    var seenSym = {};
    var seenTxt = {};
    var isEn = uiEn();
    var catEnMap = {
      '宏观板块联动': 'Macro Sector',
      '个股利好': 'Stock Bullish',
      '个股利空': 'Stock Bearish',
      '财报催化': 'Earnings',
      '实时快讯联动': 'Breaking News',
      '币安实时异动': 'Binance Live',
      '纯技术筹码': 'Technical'
    };
    // 1) Active hard Catalyst VETOs always go first (1 clean pill per normalized symbol)
    activeCatalystHeadlines().forEach(function (v) {
      var sym = normSym(v.sym);
      if (!sym || seenSym[sym] != null) return;
      var r = v.row || {};
      var isBear = /BEARISH/i.test(String(r.verdict || ''));
      var txt = isEn
        ? (r.summary_en || r.headline || (sym + ' Major Catalyst'))
        : ((r.summary_zh ? (r.summary_zh + ' · ') : '') + (r.headline || (sym + ' 重大催化')));
      seenSym[sym] = feed.length;
      feed.push({
        sym: sym,
        tone: isBear ? 'bear' : 'bull',
        badge: isEn ? (isBear ? 'MAJOR BEAR · VETO' : 'MAJOR BULL · VETO') : (isBear ? '重大利空 · VETO' : '重大利多 · VETO'),
        moveTxt: v.until ? ((isEn ? 'Valid until ' : '有效至 ') + bjTime(v.until)) : (isEn ? 'VETO Active' : 'VETO 拦截中'),
        text: txt,
        timeTxt: isEn ? 'Catalyst Gate' : '催化门禁',
        priority: 3
      });
    });
    // 2) Live AI 15m-rolling anomaly attributions (explicit BULL / BEAR / NEUTRAL)
    var aeItems = (S.status && S.status.anomaly_explainer && S.status.anomaly_explainer.items) || [];
    aeItems.forEach(function (it) {
      if (!it || (!it.reason_zh && !it.reason_en)) return;
      var sym = normSym(it.sym || it.pair);
      if (!sym) return;
      var cat = String(it.category || '纯技术筹码');
      var catDisp = isEn ? (it.category_en || catEnMap[cat] || cat) : cat;
      var sent = String(it.sentiment || '').toUpperCase();
      if (!sent) {
        if (cat === '个股利好') sent = 'BULL';
        else if (cat === '个股利空') sent = 'BEAR';
        else if (cat === '财报催化' || cat === '宏观板块联动') sent = (it.direction === 'UP' ? 'BULL' : 'BEAR');
        else sent = 'NEUTRAL';
      }
      var tone = sent === 'BULL' ? 'bull' : (sent === 'BEAR' ? 'bear' : 'tech');
      var badge = isEn
        ? (sent === 'BULL' ? ('BULL · ' + catDisp) : (sent === 'BEAR' ? ('BEAR · ' + catDisp) : 'MOVE · Technical'))
        : (sent === 'BULL' ? ('利多 · ' + cat) : (sent === 'BEAR' ? ('利空 · ' + cat) : '异动 · 技术筹码'));
      var m4 = isNum(it.move_4h_pct) ? Number(it.move_4h_pct) : null;
      var m1 = isNum(it.move_1h_pct) ? Number(it.move_1h_pct) : null;
      var moveParts = [];
      if (m4 != null) moveParts.push('4h ' + (m4 > 0 ? '+' : '') + m4.toFixed(2) + '%');
      if (m1 != null && Math.abs(m1) >= 0.8) moveParts.push('1h ' + (m1 > 0 ? '+' : '') + m1.toFixed(2) + '%');
      if (!moveParts.length && isNum(it.move_24h_pct)) {
        var m24 = Number(it.move_24h_pct);
        moveParts.push('24h ' + (m24 > 0 ? '+' : '') + m24.toFixed(2) + '%');
      }
      if (seenSym[sym] != null) {
        var existing = feed[seenSym[sym]];
        if (existing) {
          if (it.is_held) existing.held = true;
          if (moveParts.length && existing.moveTxt.indexOf('%') < 0) {
            existing.moveTxt = moveParts.join(' · ') + ' · ' + existing.moveTxt;
          }
        }
        return;
      }
      seenSym[sym] = feed.length;
      feed.push({
        sym: sym,
        held: !!it.is_held,
        tone: tone,
        badge: badge,
        moveTxt: moveParts.join(' · ') || (isEn ? 'Move' : '异动'),
        text: isEn ? (it.reason_en || it.reason_zh) : (it.reason_zh || it.reason_en),
        timeTxt: rel(it.updated_at) || (isEn ? 'Live' : '实时'),
        priority: (sent === 'BULL' || sent === 'BEAR') ? (it.is_held ? 2.5 : 2) : (it.is_held ? 1.5 : 1)
      });
    });
    // 3) Fallback breaking news if feed has < 3 entries
    if (feed.length < 3 && Array.isArray(groups)) {
      groups.slice(0, 6).forEach(function (g) {
        if (feed.length >= 6) return;
        var rec = (g.records || [])[0] || {};
        var txt = recordText(rec);
        if (!txt) return;
        var maps = (g.mappings || []).map(function (m) { return m && normSym(m.symbol || m.pair); }).filter(Boolean);
        var sym = maps[0] || 'MACRO';
        var tk = txt.slice(0, 24);
        if ((sym !== 'MACRO' && seenSym[sym] != null) || seenTxt[tk]) return;
        seenTxt[tk] = 1;
        if (sym !== 'MACRO') seenSym[sym] = feed.length;
        var low = txt.toLowerCase();
        var isBear = /跌|崩|罚|管制|减持|停电|利空|下调|slump|fall|drop|fine|control|sell|cut|warn|crash/.test(low);
        var isBull = /涨|大涨|协议|合同|突破|超预期|利好|上调|surge|rally|beat|contract|deal|upgrade|rise/.test(low);
        var tone = isBear && !isBull ? 'bear' : (isBull && !isBear ? 'bull' : 'tech');
        feed.push({
          sym: sym,
          tone: tone,
          badge: tone === 'bear' ? '快讯 · 偏空' : (tone === 'bull' ? '快讯 · 偏多' : '重点快讯'),
          moveTxt: rec.source || 'news',
          text: txt.slice(0, 96),
          timeTxt: rel(rec.published_at || rec.available_at) || '实时',
          priority: 0.5
        });
      });
    }
    return feed.slice(0, 10);
  }

  function updateIntelNavBadge() {
    var nb = $('nav-intel-badge');
    if (!nb) return;
    var errs = activeAlerts().length;
    var aeCnt = ((S.status && S.status.anomaly_explainer && S.status.anomaly_explainer.items) || []).length;
    if (errs > 0) {
      nb.hidden = false;
      nb.className = 'nav-badge coral';
      nb.textContent = String(errs);
    } else if (aeCnt > 0) {
      nb.hidden = false;
      nb.className = 'nav-badge ice';
      nb.textContent = String(aeCnt);
    } else {
      nb.hidden = true;
    }
  }

  var PULSE_DURATION_MS = 10000;
  function renderPulseSlot(it, isSecondary) {
    var tone = it.tone || 'tech';
    var symClick = it.sym && it.sym !== 'MACRO' ? (' data-on="pickSym|' + esc(it.sym) + '"') : '';
    var pillCls = tone === 'bear' ? 'coral' : (tone === 'bull' ? 'teal' : 'gold');
    var isVeto = /VETO/i.test(String(it.badge || ''));
    return '<div class="nh-slot tone-' + tone + (isSecondary ? ' is-secondary' : ' is-primary') + '">' +
      '<div class="nh-pulse-top">' +
        '<span class="nh-beacon ' + tone + (isVeto ? ' is-veto' : '') + '" title="' + (uiEn() ? 'Live bullish/bearish catalyst pulse (hover to pause)' : '全盘实时利多/利空催化（悬停暂停轮播）') + '"></span>' +
        '<span class="nh-sym-btn ' + tone + '"' + symClick + '>' + esc(it.sym) + (it.held ? (uiEn() ? ' · Held' : ' · 持仓') : '') + '</span>' +
        '<span class="chip ' + pillCls + '">' + esc(it.badge) + '</span>' +
        '<span class="nh-move ' + pillCls + '">' + esc(it.moveTxt) + '</span>' +
        '<span class="nh-time">' + esc(it.timeTxt) + '</span>' +
      '</div>' +
      '<div class="nh-title nh-click"' + symClick + '>' + esc(it.text) + '</div>' +
    '</div>';
  }

  function resetPulseProgress(box) {
    S._pulseElapsed = 0;
    var bar = box && box.querySelector('.nh-progress-bar');
    if (!bar) return;
    bar.classList.add('is-reset');
    bar.style.transform = 'scaleX(0)';
    void bar.offsetWidth;
    bar.classList.remove('is-reset');
  }

  function renderPulseBanner() {
    var box = $('news-headline-span');
    if (!box) return;
    var feed = S.pulseFeed || [];
    if (!feed.length) {
      if (box._pulseSig === '__CLEAN__') return;
      box._pulseSig = '__CLEAN__';
      box._pulseFeedSig = '';
      box._pulseShellBuilt = false;
      box.className = 'glass news-headline-span pulse-clean';
      box.innerHTML = '<div class="nh-pulse-left"><span class="nh-beacon tech"></span><div class="nh-title">当前全盘暂无显著利多/利空突发 · 催化门禁正常巡检中</div></div>' +
        '<div class="nh-chips"><span class="chip teal">催化门禁 · CLEAN</span></div>';
      return;
    }
    if (S.pulseIdx == null || S.pulseIdx >= feed.length || S.pulseIdx < 0) S.pulseIdx = 0;
    var idx1 = S.pulseIdx;
    var idx2 = feed.length > 1 ? ((idx1 + 1) % feed.length) : -1;
    var it1 = feed[idx1];
    var it2 = idx2 >= 0 ? feed[idx2] : null;
    var tone = it1.tone || 'tech';
    var sig = idx1 + '|' + idx2 + '|' + feed.length + '|' + (it1.sym || '') + '|' + (it1.text || '') + '|' + (it2 ? ((it2.sym || '') + '|' + (it2.text || '')) : '');
    var feedSig = feed.map(function (f) { return (f.sym || '') + ':' + (f.tone || ''); }).join(',');

    /* Zero-blink guard: clicking contracts or background polls never redraw unchanged slides */
    if (box._pulseShellBuilt && box._pulseSig === sig && box._pulseFeedSig === feedSig) {
      return;
    }

    var pageLabel = it2 ? ((idx1 + 1) + '-' + (idx2 + 1) + '/' + feed.length) : ((idx1 + 1) + '/' + feed.length);
    box.className = 'glass news-headline-span pulse-banner pulse-dual tone-' + tone;

    var slotsHtml = renderPulseSlot(it1, false) + (it2 ? renderPulseSlot(it2, true) : '');
    if (!box._pulseShellBuilt) {
      box._pulseShellBuilt = true;
      box.innerHTML =
        '<div class="nh-progress-track"><span class="nh-progress-bar"></span></div>' +
        '<div class="nh-stage"><div class="nh-dual-slots">' + slotsHtml + '</div></div>' +
        '<div class="nh-dual-foot">' +
          '<div class="nh-ticker-pills"></div>' +
          '<div class="nh-pulse-ctrl">' +
            '<button type="button" class="nh-nav-btn" data-on="pulsePrev" title="上一组">‹</button>' +
            '<span class="nh-counter"></span>' +
            '<button type="button" class="nh-nav-btn" data-on="pulseNext" title="下一组">›</button>' +
            '<button type="button" class="nh-intel-btn" data-on="scrollIntel" title="下滑查看完整归因与快讯（快捷键 Tab）">下滑情报↓</button>' +
          '</div>' +
        '</div>';
    } else if (box._pulseSig !== sig) {
      /* True overlapping crossfade-slide: outgoing stays visible while incoming fades in */
      var stage = box.querySelector('.nh-stage');
      if (stage) {
        var oldLayers = stage.querySelectorAll('.nh-dual-slots.is-leaving');
        for (var li = 0; li < oldLayers.length; li++) {
          if (oldLayers[li].parentNode) oldLayers[li].parentNode.removeChild(oldLayers[li]);
        }
        var currentLayer = stage.querySelector('.nh-dual-slots:not(.is-leaving)');
        if (currentLayer) {
          stage.style.minHeight = Math.max(82, currentLayer.offsetHeight) + 'px';
          currentLayer.classList.add('is-leaving');
          (function (leavingEl) {
            setTimeout(function () {
              if (leavingEl && leavingEl.parentNode) leavingEl.parentNode.removeChild(leavingEl);
            }, 340);
          })(currentLayer);
        }
        var nextLayer = document.createElement('div');
        nextLayer.className = 'nh-dual-slots is-entering';
        nextLayer.innerHTML = slotsHtml;
        stage.appendChild(nextLayer);
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            nextLayer.classList.remove('is-entering');
          });
        });
      }
      resetPulseProgress(box);
    }

    var track = box.querySelector('.nh-progress-track');
    if (track) track.hidden = feed.length <= 2;

    var pillsWrap = box.querySelector('.nh-ticker-pills');
    if (pillsWrap) {
      if (box._pulseFeedSig !== feedSig || !pillsWrap.children.length) {
        pillsWrap.innerHTML = feed.map(function (f, idx) {
          var cls = 'nh-dot-pill ' + f.tone + (idx === idx1 ? ' active' : (idx === idx2 ? ' active-2' : ''));
          var dirArrow = f.tone === 'bear' ? '↓' : (f.tone === 'bull' ? '↑' : '⚡');
          return '<button type="button" class="' + cls + '" data-on="pulseJump|' + idx + '" title="' + esc(f.sym + ' · ' + f.badge + ' · ' + f.text) + '">' +
            '<i class="nh-mini-dot"></i>' + esc(f.sym) + ' ' + dirArrow + '</button>';
        }).join('');
      } else {
        for (var pi = 0; pi < pillsWrap.children.length; pi++) {
          var btn = pillsWrap.children[pi];
          btn.classList.toggle('active', pi === idx1);
          btn.classList.toggle('active-2', pi === idx2);
        }
      }
    }
    var cntEl = box.querySelector('.nh-counter');
    if (cntEl) cntEl.textContent = pageLabel;

    box._pulseSig = sig;
    box._pulseFeedSig = feedSig;

    if (!box._pulseHoverBound) {
      box._pulseHoverBound = true;
      box.addEventListener('mouseenter', function () { S.pulsePaused = true; });
      box.addEventListener('mouseleave', function () { S.pulsePaused = false; });
    }
    if (!S._pulseTimer) {
      S._pulseElapsed = 0;
      S._pulseLastTick = Date.now();
      S._pulseTimer = setInterval(function () {
        var now = Date.now();
        var dt = Math.min(250, Math.max(0, now - (S._pulseLastTick || now)));
        S._pulseLastTick = now;
        if (S.pulsePaused || !S.pulseFeed || S.pulseFeed.length < 3 || document.hidden) return;
        S._pulseElapsed = (S._pulseElapsed || 0) + dt;
        var ratio = CLAMP(S._pulseElapsed / PULSE_DURATION_MS, 0, 1);
        var b = $('news-headline-span');
        var bar = b && b.querySelector('.nh-progress-bar');
        if (bar) bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
        if (S._pulseElapsed >= PULSE_DURATION_MS) {
          S._pulseElapsed = 0;
          S.pulseIdx = (S.pulseIdx + 2) % S.pulseFeed.length;
          renderPulseBanner();
        }
      }, 120);
    }
  }

  function renderNews() {
    var c = cur();
    var pair = c ? c.pair : '';
    var groups = newsEventsFor(S.newsScope, pair);
    $$('#news-scope-tabs .mini-tab').forEach(function (b) { b.classList.toggle('active', b.dataset.ns === S.newsScope); });
    var stats = newsStats();
    var fresh = newsFreshnessInfo();
    var tagEl = $('news-sync-tag');
    if (tagEl) {
      if (fresh.staleHours >= 6) {
        tagEl.className = 'badge gold';
        tagEl.textContent = '最新 ' + Math.round(fresh.staleHours) + 'h 前 · ' + fresh.reason;
      } else {
        tagEl.className = 'badge';
        tagEl.textContent = '已核实 ' + stats.confirmed + ' · 待复核 ' + stats.partial;
      }
    }
    var symBtn = $('news-scope-sym-btn');
    if (symBtn) symBtn.textContent = c ? ('仅看 ' + c.sym) : '仅看当前合约';
    var allGroups = newsEventsFor('all', '');
    S.pulseFeed = buildPulseFeed(allGroups);
    renderPulseBanner();
    updateIntelNavBadge();
    var cut72 = Date.now() - 72 * 3600000;
    groups = groups.filter(function (g) {
      var rec = (g.records || [])[0] || {};
      var d = dateOf(rec.published_at || rec.available_at);
      return !d || d.getTime() >= cut72;
    }).sort(function (a, b) {
      var ra = (a.records || [])[0] || {}, rb = (b.records || [])[0] || {};
      var da = dateOf(ra.published_at || ra.available_at), db = dateOf(rb.published_at || rb.available_at);
      return (db ? db.getTime() : 0) - (da ? da.getTime() : 0);
    });
    var list = $('merged-news-list');
    if (!list) return;
    if (!groups.length) { list.innerHTML = '<div class="intel-empty">近 72h 暂无新快讯（周末/休市低频期，已自动隐藏过期旧闻）</div>'; return; }
    list.innerHTML = groups.slice(0, 18).map(function (g) {
      var rec = (g.records || [])[0] || {};
      var txt = recordText(rec) || '标题缺失（来源 ' + esc(rec.source || '未知') + '）';
      var when = rel(rec.published_at || rec.available_at);
      var maps = (g.mappings || []).map(function (m) { return m && normSym(m.symbol || m.pair); }).filter(Boolean).filter(function (v, i, arr) { return arr.indexOf(v) === i; }).slice(0, 4);
      return '<div class="news-item"><div class="ni-top"><span class="ni-src">' + esc(rec.source || 'unknown') + '</span><span class="ni-time">' + esc(when) + '</span></div>' +
        '<div class="ni-title">' + esc(txt) + '</div>' +
        '<div class="ni-foot">' + maps.map(function (m) { return '<span class="mini-chip" data-on="jumpSym|' + esc(m) + '">' + esc(m) + '</span>'; }).join('') +
        '<span class="ni-state ' + (rec.status === 'confirmed' ? 'ok' : 'warn') + '">' + esc(rec.status || 'unconfirmed') + '</span></div></div>';
    }).join('');
  }

  /* V4.8.18: 控制页直出的 6 大板块仓位与静默概览 */
  /* V5.0: Portfolio Governance Bar + 2x4 Cross-Asset Risk Cluster Slot Matrix */
  function computeSectorBuckets() {
    var BUCKETS = [
      { name: '加密货币簇', cap: 2, longOnly: false, isEq: false, syms: ['BTC', 'ETH', 'SOL', 'MSTR'] },
      { name: '能源期货簇', cap: 1, longOnly: true, isEq: false, syms: ['CL', 'BZ', 'NATGAS'] },
      { name: '黄金贵金属', cap: 1, longOnly: true, isEq: false, syms: ['XAU', 'XAG'] },
      { name: 'AI 半导体', cap: 1, longOnly: false, isEq: true, syms: ['NVDA', 'AVGO', 'AMD', 'MU', 'MRVL', 'INTC', 'SNDK', 'SKHY'] },
      { name: 'AI 云算力', cap: 1, longOnly: false, isEq: true, syms: ['CRWV', 'NBIS', 'ORCL', 'MINIMAX'] },
      { name: '大科技权重', cap: 1, longOnly: false, isEq: true, syms: ['AAPL', 'AMZN', 'META', 'GOOGL'] },
      { name: '高波主攻', cap: 1, longOnly: false, isEq: true, syms: ['TSLA', 'PLTR'] },
      { name: 'AI 前沿生态', cap: 1, longOnly: false, isEq: true, syms: ['ANT', 'OPENAI', 'TEM', 'TENCENT'] }
    ];
    var bySym = {};
    (S.contracts || []).forEach(function (x) { bySym[x.sym] = x; });
    var eqHeldTotal = (S.contracts || []).filter(function (x) {
      return x.stage === ST.H && ['XAU','XAG','CL','BZ','NATGAS','BTC','ETH','SOL','QQQ','SPY'].indexOf(x.sym) < 0;
    }).length;
    var gov = portfolioGov();
    var eqCap = (gov && gov.exposure_caps && gov.exposure_caps.equity_slots_max) || 2;
    return BUCKETS.map(function (bk) {
      var mem = bk.syms.map(function (s) { return bySym[s]; }).filter(Boolean);
      var held = mem.filter(function (x) { return x.stage === ST.H; });
      var blocked = mem.filter(function (x) { return x.stage === ST.B; });
      var watchL = mem.filter(function (x) { return x.stage === ST.L; });
      var watchS = mem.filter(function (x) { return x.stage === ST.S; });
      var cool = mem.filter(function (x) { return x.stage === ST.C; });
      var pick = held[0] || mem.slice().sort(function (a, b) {
        var ga = isNum(a.gap) ? Math.abs(a.gap) : 999, gb = isNum(b.gap) ? Math.abs(b.gap) : 999;
        return ga - gb;
      })[0];
      var nearW = watchL.concat(watchS).filter(function (x) { return isNum(x.gap); }).sort(function (a, b) { return Math.abs(a.gap) - Math.abs(b.gap); })[0];
      var isHotWatch = !!(nearW && Math.abs(nearW.gap) <= 1.0);
      var statusCls = held.length >= bk.cap ? 'ok'
        : (held.length > 0 ? 'ice'
        : (blocked.length === mem.length && mem.length ? 'silent'
        : (isHotWatch ? (nearW.stage === ST.S ? 'hot-short' : 'hot-long') : 'muted')));
      var shortWhy, fullWhy;
      if (held.length >= bk.cap) {
        var hList = held.map(function (x) { return x.sym + (x.dir < 0 ? '空' : '多'); }).join(' / ');
        shortWhy = '满槽 · 持仓 ' + hList;
        fullWhy = '同簇槽位已满 · 当前持仓 ' + hList;
      } else if (mem.length && blocked.length === mem.length) {
        var nearEma = mem.filter(function (x) { return isNum(x.price) && isNum(x.ema200) && x.ema200 > 0; }).sort(function (a, b) {
          return Math.abs((a.ema200 - a.price) / a.price) - Math.abs((b.ema200 - b.price) / b.price);
        })[0];
        var emaGap = nearEma ? ('最近 ' + nearEma.sym + ' +' + Math.abs(((nearEma.ema200 - nearEma.price) / nearEma.price) * 100).toFixed(2) + '%') : '待站上 EMA200';
        shortWhy = '逆势静默 · ' + emaGap;
        fullWhy = '静默原因：全部 ' + mem.length + '/' + mem.length + ' 位于 4h EMA200 下方 · ' + emaGap;
      } else if (!held.length && bk.isEq && eqHeldTotal >= eqCap) {
        shortWhy = '股票槽 ' + eqHeldTotal + '/' + eqCap + ' 已满 · 待腾槽';
        fullWhy = '股票组合槽位已达上限 (' + eqHeldTotal + '/' + eqCap + ')，触发同向相关性风控上限';
      } else {
        var parts = [];
        if (held.length) parts.push('持 ' + held.map(function (x) { return x.sym + (x.dir < 0 ? '空' : '多'); }).join('/'));
        if (watchL.length) parts.push(watchL.length + '多');
        if (watchS.length) parts.push(watchS.length + '空');
        if (blocked.length) parts.push(blocked.length + '逆');
        if (cool.length) parts.push(cool.length + '冷');
        shortWhy = (nearW ? ('近触 ' + nearW.sym + ' ' + Math.abs(nearW.gap).toFixed(2) + '% · ') : '') + (parts.join('/') || '观望中');
        fullWhy = (held.length ? '运行中：' : '待触发：') + parts.join(' · ') + (nearW ? (' · 最近 ' + nearW.sym + ' (' + Math.abs(nearW.gap).toFixed(2) + '%)') : ' · 等待结构确认');
      }
      return { name: bk.name, cap: bk.cap, heldCount: held.length, statusCls: statusCls, pickSym: pick ? pick.sym : '', shortWhy: shortWhy, fullWhy: fullWhy };
    });
  }

  function renderDeskSectors() {
    var govBar = $('portfolio-gov-bar');
    var gov = portfolioGov();
    var eqHeld = (S.contracts || []).filter(function (x) {
      return x.stage === ST.H && ['XAU','XAG','CL','BZ','NATGAS','BTC','ETH','SOL','QQQ','SPY'].indexOf(x.sym) < 0;
    }).length;
    if (govBar) {
      var pills = [];
      var ep = (S.status && S.status.entry_pause) || null;
      if (ep && ep.active) {
        var epTip = (ep.reason || '节假日/薄盘暂停开仓') + (ep.until ? (' · 自动恢复 ' + ep.until) : '');
        pills.push('<span class="pgov-pill warn" title="' + esc(epTip) + '">暂停开仓</span>');
      }
      var pf = (S.status && S.status.preflight_canary) || null;
      if (pf && pf.status === 'FAIL') {
        pills.push('<span class="pgov-pill bad" title="' + esc((pf.failures || []).join(' ; ')) + '">哨兵异常</span>');
      } else if (pf && pf.status === 'PASS') {
        pills.push('<span class="pgov-pill ok" title="盘前只读自检哨兵已通过 (' + esc(String(pf.checked_at || '')) + ')">哨兵 PASS</span>');
      }
      var bReg = (gov && gov.benchmark_regime) || null;
      if (bReg && bReg.regime) {
        var isBear = bReg.regime === 'BEAR';
        pills.push('<span class="pgov-pill ' + (isBear ? 'bear' : 'bull') + '" title="' + esc((bReg.symbol || 'QQQ') + ' 收盘 ' + bReg.close + ' vs SMA100 ' + bReg.sma100 + ' · ' + (bReg.policy_summary || '')) + '">' + esc(bReg.symbol || 'QQQ') + ' ' + (isBear ? '熊市' : '牛市') + ' ' + (bReg.distance_pct > 0 ? '+' : '') + Number(bReg.distance_pct || 0).toFixed(1) + '%</span>');
      }
      var caps = (gov && gov.exposure_caps) || {};
      var eqMax = caps.equity_slots_max || 2;
      var betaCap = caps.beta_cap_u || 2.0;
      var dirCap = caps.directional_cap_u || 3.0;
      pills.push('<span class="pgov-pill ice" title="跨资产组合敞口上限：股票槽位 ' + eqHeld + '/' + eqMax + ' · 滚动 Beta 风险帽 ≤ ' + betaCap.toFixed(1) + 'u · 跨资产同向 ≤ ' + dirCap.toFixed(1) + 'u">股票 ' + eqHeld + '/' + eqMax + '·Beta≤' + betaCap.toFixed(0) + 'u</span>');
      var sw = (gov && gov.stability_watch) || null;
      var lt = String((sw && sw.overall_light) || 'NORMAL').toUpperCase();
      var ltCls = lt === 'RED' ? 'bad' : (lt === 'YELLOW' ? 'warn' : 'ok');
      var passL = sw && isNum(sw.passed_lights) ? sw.passed_lights : 3;
      var totL = sw && isNum(sw.total_lights) ? sw.total_lights : 3;
      var samp = sw && isNum(sw.sample_trades) ? sw.sample_trades : 34;
      var targ = sw && isNum(sw.target_trades) ? sw.target_trades : 50;
      var checksTip = sw && Array.isArray(sw.checks) ? sw.checks.join(' / ') : '胜率 / 回撤 / 滑点三灯监控';
      if (!(ep && ep.active)) {
        pills.push('<span class="pgov-pill ' + ltCls + '" title="组合三灯防退化监控：' + esc(checksTip) + ' · 样本进度 ' + samp + '/' + targ + ' 笔">防退化 ' + passL + '/' + totL + '</span>');
      }
      govBar.innerHTML = pills.join('');
    }
    var box = $('desk-sector-grid');
    if (!box) return;
    var rows = computeSectorBuckets();
    box.innerHTML = rows.map(function (r) {
      return '<button type="button" class="ds-card tone-' + r.statusCls + '" data-on="pickSym|' + esc(r.pickSym) + '" title="' + esc(r.name + ' · ' + r.fullWhy) + '">' +
        '<div class="ds-top"><span class="ds-top-l"><i class="ds-dot ' + r.statusCls + '"></i><b>' + esc(r.name) + '</b></span><span class="sec-cap ' + r.statusCls + '">' + r.heldCount + '/' + r.cap + '仓</span></div>' +
        '<div class="ds-why">' + esc(r.shortWhy) + '</div></button>';
    }).join('');
  }

  /* V4.8.18: 情报与复盘页独立 Col 1 —— AI 异动涨跌归因 */
  function renderIntelExplain() {
    var box = $('intel-explain-list');
    if (!box) return;
    var ae = (S.status && S.status.anomaly_explainer) || {};
    var allItems = ae.items || [];
    var flt = S.explainFilter || 'all';
    $$('#explain-filter-tabs .mini-tab').forEach(function (b) { b.classList.toggle('active', b.dataset.ef === flt); });
    var items = allItems.filter(function (it) {
      if (!it) return false;
      var sent = String(it.sentiment || '').toUpperCase();
      var cat = String(it.category || '');
      if (!sent) {
        if (cat === '个股利好') sent = 'BULL';
        else if (cat === '个股利空') sent = 'BEAR';
        else if (cat === '财报催化' || cat === '宏观板块联动') sent = (it.direction === 'UP' ? 'BULL' : 'BEAR');
        else sent = 'NEUTRAL';
      }
      if (flt === 'bear') return sent === 'BEAR';
      if (flt === 'bull') return sent === 'BULL';
      return true;
    });
    var cntEl = $('intel-explain-cnt');
    if (cntEl) cntEl.textContent = items.length + ' / ' + allItems.length + ' 条';
    if (!items.length) {
      box.innerHTML = '<div class="intel-empty">' + (allItems.length ? '当前利多/利空筛选下暂无归因条目' : '近 24h 暂无显著异动归因（15m 滚动 4h 涨跌幅达阈自动触发 DeepSeek 归因）') + '</div>';
      return;
    }
    box.innerHTML = items.map(function (it) {
      var cat = String(it.category || '纯技术筹码');
      var sent = String(it.sentiment || '').toUpperCase();
      var catCls = sent === 'BULL' ? 'bull' : (sent === 'BEAR' ? 'bear' : (cat === '财报催化' ? 'earn' : (cat === '宏观板块联动' ? 'macro' : 'tech')));
      var sentLabel = sent === 'BULL' ? '利多' : (sent === 'BEAR' ? '利空' : '技术');
      var p1 = isNum(it.move_1h_pct) ? ('1h ' + (it.move_1h_pct > 0 ? '+' : '') + Number(it.move_1h_pct).toFixed(2) + '%') : '';
      var p4 = isNum(it.move_4h_pct) ? ('4h ' + (it.move_4h_pct > 0 ? '+' : '') + Number(it.move_4h_pct).toFixed(2) + '%') : '';
      var p24 = isNum(it.move_24h_pct) ? ('24h ' + (it.move_24h_pct > 0 ? '+' : '') + Number(it.move_24h_pct).toFixed(2) + '%') : '';
      var pctLine = [p4, p1, p24].filter(Boolean).slice(0, 2).join(' · ') || '异动';
      var pCls = (isNum(it.move_4h_pct) ? Number(it.move_4h_pct) : (Number(it.move_24h_pct) || 0)) >= 0 ? 'ok' : 'warn';
      var sym = normSym(it.sym || it.pair);
      return '<div class="exp-item" data-on="jumpSym|' + esc(sym) + '" title="点击回到顶部主图查看 ' + esc(sym) + ' K 线">' +
        '<div class="exp-top"><div class="exp-left"><b>' + esc(sym) + '</b>' + (it.is_held ? '<span class="exp-held">持仓</span>' : '') + '<span class="exp-cat ' + catCls + '">' + esc(sentLabel + ' · ' + cat) + '</span></div>' +
        '<span class="exp-pct ' + pCls + '">' + esc(pctLine) + '</span></div>' +
        '<div class="exp-reason">' + esc(it.reason_zh || '') + '</div>' +
        '<div class="exp-foot"><span>' + esc(bjTime(dateOf(it.updated_at))) + '</span><span>匹配新闻 ' + esc(String(it.matched_news_count || 0)) + ' 条 · 点看 K 线</span></div></div>';
    }).join('');
  }

  function renderIntel() {
    if (S.intelTab !== 'trail' && S.intelTab !== 'alerts') S.intelTab = 'trail';
    $$('#earn-trail-tabs .mini-tab').forEach(function (b) { b.classList.toggle('active', b.dataset.et === S.intelTab); });
    var box = $('merged-earn-list');
    if (!box) return;
    var toggleBtn = $('alert-resolved-toggle');
    if (toggleBtn && S.intelTab !== 'alerts') toggleBtn.hidden = true;
    if (S.intelTab === 'alerts') {
      $('right-intel-title').textContent = '系统告警与自愈轨迹';
      var evs = alertEvents().slice().sort(function (a, b) {
        var aa = String(a.current_state || '').toUpperCase() === 'RESOLVED' ? 1 : 0;
        var bb = String(b.current_state || '').toUpperCase() === 'RESOLVED' ? 1 : 0;
        if (aa !== bb) return aa - bb;
        return (Date.parse(b.last_seen_at || 0) || 0) - (Date.parse(a.last_seen_at || 0) || 0);
      });
      var resolved = evs.filter(function (e) { return String(e.current_state || '').toUpperCase() === 'RESOLVED'; });
      var active = evs.filter(function (e) { return String(e.current_state || '').toUpperCase() !== 'RESOLVED'; });
      var toggle = $('alert-resolved-toggle');
      if (toggle) {
        toggle.hidden = resolved.length === 0;
        toggle.textContent = (S.showResolved ? '收起已恢复' : '显示已恢复') + ' (' + resolved.length + ')';
        toggle.classList.toggle('active', !!S.showResolved);
      }
      var rows = S.showResolved ? active.concat(resolved).slice(0, 24) : active.slice(0, 18);
      var list = rows.map(function (e) {
        var live = String(e.current_state || '').toUpperCase() !== 'RESOLVED';
        var dur = '';
        var a = dateOf(e.first_seen_at), b = dateOf(e.resolved_at);
        if (a && b) dur = Math.max(1, Math.round((b - a) / 60000)) + 'min';
        else if (a && live) dur = Math.max(1, Math.round((Date.now() - a) / 60000)) + 'min 持续';
        var txtLabel = alertSummaryText(e);
        return '<div class="alert-item ' + (live ? 'alarm' : 'healed') + '"><div class="ai-top"><b>' + esc(e.code || e.check_id || 'ALERT') + '</b><span>' + (live ? (uiEn() ? 'ACTIVE' : '未修复') : (uiEn() ? 'RESOLVED' : '已自愈')) + '</span></div>' +
          '<div class="ai-label">' + esc(txtLabel) + '</div>' +
          '<div class="ai-foot"><span>' + esc(bjTime(a)) + ' → ' + (live ? (uiEn() ? 'Ongoing' : '至今') : esc(bjTime(b))) + '</span><span>' + esc(dur) + '</span></div></div>';
      }).join('');
      if (!evs.length) { box.innerHTML = '<div class="intel-empty">暂无告警事件记录</div>'; return; }
      if (!active.length) {
        box.innerHTML = '<div class="intel-empty">当前 0 活跃告警' + (resolved.length ? ' · 历史记录已全部自愈' : '') + '</div>' + list;
        return;
      }
      box.innerHTML = list;
      return;
    }
    if (S.intelTab === 'earnings') {
      $('right-intel-title').textContent = '财报日历与时间窗保护';
      var rows = [];
      S.contracts.forEach(function (x) { if (x.earnDate) rows.push(x); });
      rows.sort(function (a, b) { return a.earnDate - b.earnDate; });
      if (!rows.length) { box.innerHTML = '<div class="intel-empty">暂未观测到财报日程</div>'; return; }
      box.innerHTML = rows.slice(0, 10).map(function (x) {
        var d = daysTo(x.earnDate);
        var inWindow = d != null && Math.abs(d) <= 1;
        return '<div class="earn-item' + (x.pair === (c && c.pair) ? ' focus' : '') + '"><span class="earn-sym">' + esc(x.sym) + '</span>' +
          '<span class="earn-date">' + esc(bjTime(x.earnDate)) + '</span>' +
          '<b class="earn-cd ' + (inWindow ? 'coral' : '') + '">' + (d == null ? '—' : (d > 1 ? 'T-' + d + 'd' : (d >= -1 ? '进行中' : '已过'))) + '</b></div>';
      }).join('');
      return;
    }
    if (S.intelTab === 'sectors') {
      $('right-intel-title').textContent = '全板块仓位与静默原因';
      var BUCKETS = [
        { name: '黄金贵金属', cap: 1, longOnly: true, syms: ['XAU', 'XAG'] },
        { name: '原油与天然气', cap: 1, longOnly: true, syms: ['CL', 'BZ', 'NATGAS'] },
        { name: '加密货币 (24/7)', cap: 1, longOnly: false, syms: ['BTC', 'ETH', 'SOL'] },
        { name: '半导体芯片', cap: 2, longOnly: false, syms: ['NVDA', 'AMD', 'MRVL', 'INTC', 'MU', 'SKHY', 'SNDK', 'AVGO'] },
        { name: '大科技权重', cap: 2, longOnly: false, syms: ['AAPL', 'GOOGL', 'AMZN', 'META', 'TSLA', 'ORCL'] },
        { name: 'AI 软件 / 前沿', cap: 2, longOnly: false, syms: ['PLTR', 'ANT', 'OPENAI', 'CRWV', 'NBIS', 'MINIMAX'] }
      ];
      var bySym = {};
      (S.contracts || []).forEach(function (x) { bySym[x.sym] = x; });
      var eqHeldTotal = (S.contracts || []).filter(function (x) {
        return x.stage === ST.H && ['XAU','XAG','CL','BZ','NATGAS','BTC','ETH','SOL'].indexOf(x.sym) < 0;
      }).length;
      box.innerHTML = BUCKETS.map(function (bk) {
        var mem = bk.syms.map(function (s) { return bySym[s]; }).filter(Boolean);
        var held = mem.filter(function (x) { return x.stage === ST.H; });
        var blocked = mem.filter(function (x) { return x.stage === ST.B; });
        var watchL = mem.filter(function (x) { return x.stage === ST.L; });
        var watchS = mem.filter(function (x) { return x.stage === ST.S; });
        var cool = mem.filter(function (x) { return x.stage === ST.C; });
        var pick = held[0] || mem.slice().sort(function (a, b) {
          var ga = isNum(a.gap) ? Math.abs(a.gap) : 999, gb = isNum(b.gap) ? Math.abs(b.gap) : 999;
          return ga - gb;
        })[0];
        var statusCls = held.length >= bk.cap ? 'ok' : (held.length > 0 ? 'ice' : (blocked.length === mem.length && mem.length ? 'warn' : 'muted'));
        var reason;
        if (held.length >= bk.cap) {
          reason = '槽位已满 · 正在持仓 ' + held.map(function (x) { return x.sym + (x.dir < 0 ? '空' : '多'); }).join(' / ');
        } else if (mem.length && blocked.length === mem.length) {
          var nearEma = mem.filter(function (x) { return isNum(x.price) && isNum(x.ema200) && x.ema200 > 0; }).sort(function (a, b) {
            return Math.abs((a.ema200 - a.price) / a.price) - Math.abs((b.ema200 - b.price) / b.price);
          })[0];
          var emaHint = nearEma ? ('最近重返均线：' + nearEma.sym + ' 仅差 +' + Math.abs(((nearEma.ema200 - nearEma.price) / nearEma.price) * 100).toFixed(2) + '%') : '等待站上 4h EMA200';
          reason = '静默原因：全部 ' + mem.length + '/' + mem.length + ' 处于 4h EMA200 下方（仅做多门禁拦截）· ' + emaHint;
        } else if (!held.length && !bk.longOnly && bk.syms[0] !== 'BTC' && eqHeldTotal >= 3) {
          reason = '静默原因：美股总仓位槽已达上限 (3/3)，新开仓需等现有美股平仓腾槽';
        } else {
          var nearW = watchL.concat(watchS).filter(function (x) { return isNum(x.gap); }).sort(function (a, b) { return Math.abs(a.gap) - Math.abs(b.gap); })[0];
          var parts = [];
          if (held.length) parts.push('持仓 ' + held.map(function (x) { return x.sym; }).join('/'));
          if (watchL.length) parts.push(watchL.length + ' 盯多');
          if (watchS.length) parts.push(watchS.length + ' 盯空');
          if (blocked.length) parts.push(blocked.length + ' 逆滤');
          if (cool.length) parts.push(cool.length + ' 冷却');
          reason = (held.length ? '运行中：' : '暂无仓位：') + parts.join(' · ') + (nearW ? (' · 最近触发 ' + nearW.sym + ' (' + Math.abs(nearW.gap).toFixed(2) + '%)') : ' · 等待突破或回踩确认');
        }
        return '<div class="sector-item" data-on="pickSym|' + esc(pick ? pick.sym : '') + '">' +
          '<div class="sec-top"><b>' + esc(bk.name) + '</b><span class="sec-cap ' + statusCls + '">' + held.length + ' / ' + bk.cap + ' 仓</span></div>' +
          '<div class="sec-why">' + esc(reason) + '</div></div>';
      }).join('');
      return;
    }
    if (S.intelTab === 'explain') {
      var ae = (S.status && S.status.anomaly_explainer) || {};
      var items = ae.items || [];
      $('right-intel-title').textContent = 'AI 异动涨跌归因' + (items.length ? ' · ' + items.length + ' 条' : '');
      if (!items.length) {
        box.innerHTML = '<div class="intel-empty">近 24h 暂无显著异动归因（4h ≥ ±2.5% 或 24h ≥ ±4.5% 自动触发 DeepSeek 归因，每 15 分钟自动更新）</div>';
        return;
      }
      box.innerHTML = items.map(function (it) {
        var cat = String(it.category || '纯技术筹码');
        var catCls = cat === '个股利好' ? 'bull' : (cat === '个股利空' ? 'bear' : (cat === '财报催化' ? 'earn' : (cat === '宏观板块联动' ? 'macro' : 'tech')));
        var p24 = isNum(it.move_24h_pct) ? ((it.move_24h_pct > 0 ? '+' : '') + Number(it.move_24h_pct).toFixed(2) + '%') : '—';
        var p4 = isNum(it.move_4h_pct) ? ((it.move_4h_pct > 0 ? '+' : '') + Number(it.move_4h_pct).toFixed(2) + '%') : '—';
        var pCls = (Number(it.move_24h_pct) || 0) >= 0 ? 'ok' : 'warn';
        var sym = String(it.sym || String(it.pair || '').split('/')[0]);
        return '<div class="exp-item" data-on="pickSym|' + esc(sym) + '">' +
          '<div class="exp-top"><div class="exp-left"><b>' + esc(sym) + '</b>' + (it.is_held ? '<span class="exp-held">持仓</span>' : '') + '<span class="exp-cat ' + catCls + '">' + esc(cat) + '</span></div>' +
          '<span class="exp-pct ' + pCls + '">24h ' + esc(p24) + ' · 4h ' + esc(p4) + '</span></div>' +
          '<div class="exp-reason">' + esc(it.reason_zh || '') + '</div>' +
          '<div class="exp-foot"><span>' + esc(bjTime(dateOf(it.updated_at))) + '</span><span>匹配新闻 ' + esc(String(it.matched_news_count || 0)) + ' 条</span></div></div>';
      }).join('');
      return;
    }
    if (S.intelTab === 'trail') {
      $('right-intel-title').textContent = '决策轨迹（北京时间）';
      var tr = (engine().recent_decision_trail && engine().recent_decision_trail.rows) || [];
      if (!tr.length) { box.innerHTML = '<div class="intel-empty">暂无决策轨迹</div>'; return; }
      box.innerHTML = tr.slice(0, 24).map(function (t) {
        var cls = /ADOPTED/i.test(String(t.state)) ? 'ok' : (/ABORT|BLOCK|SIZING/i.test(String(t.state)) ? 'warn' : 'muted');
        var pSym = normSym(t.pair || '');
        return '<div class="trail-item"' + (pSym ? (' data-on="jumpSym|' + esc(pSym) + '"') : '') + '><div class="ti-top"><b>' + esc(t.pair || '') + '</b><span class="' + cls + '">' + esc(cleanLabel(t) || '') + '</span></div>' +
          '<div class="ti-mid">' + esc(bjTime(dateOf(t.at))) + ' · ' + esc(String(t.reason || t.raw_reason || '').slice(0, 96)) + '</div></div>';
      }).join('');
      return;
    }
    var pnl = (engine().trade_result_evidence) || {};
    var evRows = pnl.rows || [];
    var histRows = (S.analytics && S.analytics.closed_trades) || [];
    var mergedMap = {};
    var merged = [];
    evRows.forEach(function (r) {
      var idKey = r.trade_id != null ? String(r.trade_id) : ('ev_' + merged.length);
      var item = {
        trade_id: r.trade_id,
        pair: r.pair,
        net: nv(r.net_by_currency && r.net_by_currency.USDT),
        gross: nv(r.realized_gross_by_currency && r.realized_gross_by_currency.USDT),
        fee: nv(r.commissions_by_currency && r.commissions_by_currency.USDT),
        dt: dateOf(r.closed_at || r.settled_at || r.as_of || r.native_observed_at),
        is_open: !!r.is_open,
        orig: r.is_open ? '实盘持仓中' : (r.exit_origin === 'manual_external_close' ? '手动平仓' : (r.strategy_automatic_exit ? '策略自动平仓' : '已核销')),
        acct_pct: null,
        price_pct: null,
        side: null
      };
      if (item.net == null) item.net = nv(r.net_pnl != null ? r.net_pnl : r.net);
      if (item.fee == null) item.fee = nv(r.fee);
      mergedMap[idKey] = item;
      merged.push(item);
    });
    histRows.forEach(function (h) {
      var idKey = h.id != null ? String(h.id) : null;
      if (idKey && mergedMap[idKey]) {
        var ex = mergedMap[idKey];
        if (ex.acct_pct == null && isNum(h.acct_pct)) ex.acct_pct = Number(h.acct_pct);
        if (ex.price_pct == null && isNum(h.price_pct)) ex.price_pct = Number(h.price_pct);
        if (!ex.side && h.side) ex.side = h.side;
        if (ex.net == null && isNum(h.pnl_usdt)) ex.net = Number(h.pnl_usdt);
        if (ex.fee == null && isNum(h.fee_usdt)) ex.fee = Number(h.fee_usdt);
        return;
      }
      var item = {
        trade_id: h.id,
        pair: h.pair || h.sym,
        net: isNum(h.pnl_usdt) ? Number(h.pnl_usdt) : null,
        gross: null,
        fee: isNum(h.fee_usdt) ? Number(h.fee_usdt) : null,
        dt: dateOf(h.close_date || h.open_date),
        is_open: false,
        orig: h.exit_label || '已平仓',
        acct_pct: isNum(h.acct_pct) ? Number(h.acct_pct) : null,
        price_pct: isNum(h.price_pct) ? Number(h.price_pct) : null,
        side: h.side || null,
        hold_hours: h.hold_hours
      };
      if (idKey) mergedMap[idKey] = item;
      merged.push(item);
    });
    merged.sort(function (a, b) {
      var ia = nv(a.trade_id), ib = nv(b.trade_id);
      if (ia != null && ib != null && ia !== ib) return ib - ia;
      return (b.dt ? b.dt.getTime() : 0) - (a.dt ? a.dt.getTime() : 0);
    });
    $('right-intel-title').textContent = '实盘盈亏 · 共 ' + merged.length + ' 笔（北京时间）';
    if (!merged.length) { box.innerHTML = '<div class="intel-empty">暂无结算记录</div>'; return; }
    box.innerHTML = merged.map(function (r) {
      var valTxt, cls;
      if (r.is_open) {
        valTxt = '持仓中'; cls = 'muted';
      } else if (r.net != null) {
        valTxt = (r.net > 0 ? '+' : '') + fmt(r.net, 2) + ' USDT';
        cls = r.net >= 0 ? 'ok' : 'warn';
      } else if (r.gross != null) {
        valTxt = (r.gross > 0 ? '+' : '') + fmt(r.gross, 2) + ' USDT';
        cls = r.gross >= 0 ? 'ok' : 'warn';
      } else if (r.acct_pct != null) {
        valTxt = '账户 ' + (r.acct_pct > 0 ? '+' : '') + r.acct_pct.toFixed(2) + '%';
        cls = r.acct_pct >= 0 ? 'ok' : 'warn';
      } else {
        valTxt = '待结算核销'; cls = 'muted';
      }
      var sideTag = r.side ? (' <span class="hr-side ' + (r.side === 'SHORT' ? 'short' : 'long') + '">' + (r.side === 'SHORT' ? '空' : '多') + '</span>') : '';
      var rightMeta = r.fee != null
        ? ('手续费 ' + fmt(r.fee, 3) + 'U')
        : (r.price_pct != null ? ('标的 ' + (r.price_pct > 0 ? '+' : '') + r.price_pct.toFixed(2) + '%') : '手续费 —');
      var holdTxt = r.hold_hours != null ? (' · ' + r.hold_hours + 'h') : '';
      return '<div class="pnl-item"><div class="pi-top"><b>#' + esc(String(r.trade_id || '—')) + ' ' + esc(String(r.pair || '').split('/')[0]) + sideTag + '</b><span class="' + cls + '">' + esc(valTxt) + '</span></div>' +
        '<div class="pi-foot"><span>' + esc(bjTime(r.dt)) + ' · ' + esc(r.orig) + esc(holdTxt) + '</span><span>' + esc(rightMeta) + '</span></div></div>';
    }).join('');
  }

  function renderSchedule() {
    var box = $('sched-list');
    var now = Date.now();
    var items = [{ title: '04:45 收盘清算 / 开盘窗口', date: null, tag: '每交易日', cls: 'teal' }];
    var cal = (S.news && S.news.calendar) || [];
    var macro = [];
    cal.forEach(function (c) {
      if (!c || c.symbol || c.event_type) return;
      var d = dateOf(c.pub_time || c.scheduled_at);
      if (!d || d.getTime() < now - 3600000) return;
      var star = isNum(c.star) ? '★' + c.star : '宏观';
      var realTitle = String(c.title || '').replace(/^【[^】]*】/, '').trim();
      var name = realTitle && realTitle.indexOf('\ufffd') < 0 ? realTitle : '';
      macro.push({ title: name ? name.slice(0, 22) : '宏观数据发布 · ' + star, date: d, tag: '宏观 ' + star, cls: 'ice', star: nv(c.star) || 0 });
    });
    macro.sort(function (a, b) { return a.date - b.date; });
    var earnMap = {};
    cal.forEach(function (c) {
      if (!c || !c.symbol) return;
      var ev = String(c.event_type || '');
      if (!/earnings/i.test(ev) && ev !== 'issuer_earnings_event') return;
      var d = dateOf(c.scheduled_at || c.event_date || c.start_date);
      if (!d || d.getTime() < now - 86400000) return;
      var sym = String(c.symbol).split('.')[0].replace(/USDT$/i, '').toUpperCase();
      if (!earnMap[sym] || d < earnMap[sym].date) earnMap[sym] = { sym: sym, date: d };
    });
    var earn = Object.keys(earnMap).map(function (k) { return earnMap[k]; })
      .sort(function (a, b) { return a.date - b.date; }).slice(0, 5);
    var dated = macro.slice(0, 4).concat(earn.map(function (e) {
      return { title: e.sym + ' 财报窗口 ±24h', date: e.date, tag: '财报', cls: 'gold' };
    }));
    dated.sort(function (a, b) { return a.date - b.date; });
    items = items.concat(dated);
    box.innerHTML = items.slice(0, 9).map(function (it) {
      var when = it.date ? bjTime(it.date) : '';
      var hrs = it.date ? Math.round((it.date - now) / 3600000) : null;
      var cd = it.date ? (it.date - now > 0 ? 'T-' + Math.max(0, hrs) + 'h' : '进行中') : '';
      var urgCls = hrs != null ? (hrs <= 24 ? ' is-soon' : (hrs >= 168 ? ' is-far' : '')) : '';
      return '<div class="sched-item' + urgCls + '"><i class="sched-bar ' + it.cls + '"></i>' +
        '<div class="sched-main"><b class="sched-title">' + esc(it.title) + '</b>' +
        '<span class="sched-meta">' + esc(when || it.tag) + (cd ? ' · ' + cd : '') + '</span></div>' +
        '<span class="sched-tag">' + esc(urgCls === ' is-soon' && cd ? cd : it.tag) + '</span></div>';
    }).join('') || '<div class="intel-empty">暂未观测到临近日程</div>';
  }

  /* ---------------- benchmark chart ---------------- */
  var BENCH = { QQQ: { name: '纳指 100', pair: 'QQQ/USDT:USDT' }, SPY: { name: '标普 500', pair: 'SPY/USDT:USDT' }, BTC: { name: 'BTC 基准', pair: 'BTC/USDT:USDT' } };
  function renderIdx() {
    $$('#idx-tabs .tf-btn').forEach(function (b) { b.classList.toggle('active', b.dataset.idx === S.bench); });
    var b = BENCH[S.bench] || BENCH.QQQ;
    $('idx-title').textContent = b.name + ' · 基准契约';
    var idxSub = $('idx-sub');
    var g = portfolioGov();
    var br = g && g.benchmark_regime;
    if (idxSub && br && br.regime && S.bench === (br.symbol || 'QQQ')) {
      idxSub.textContent = '体制门禁 ' + (br.regime === 'BEAR' ? 'BEAR 熊市' : 'BULL 牛市') + ' · SMA100 偏离 ' + (br.distance_pct > 0 ? '+' : '') + Number(br.distance_pct || 0).toFixed(2) + '%';
    } else if (idxSub) {
      idxSub.textContent = '大盘风向与跨资产体制对照';
    }
    if (!S.ws[b.pair] && S.status) {
      if (S.ws[S.selected] || !S.selected) loadWorkspace(b.pair, true).then(function () { drawIdx(); });
    }
    drawIdx();
  }
  function idxSeries() {
    var b = BENCH[S.bench] || BENCH.QQQ;
    return frameBars(b.pair, '15m') || frameBars(b.pair, '4h');
  }
  function idxView(bars) {
    var total = bars.length;
    var zoom = Math.min(CLAMP(Math.round(S.idxZoom) || 75, 24, 260), total);
    var maxOff = Math.max(0, total - zoom);
    S.idxOffset = CLAMP(Math.round(S.idxOffset) || 0, 0, maxOff);
    var end = total - S.idxOffset;
    var start = Math.max(0, end - zoom);
    return { view: bars.slice(start, end), start: start, end: end, total: total, zoom: zoom, maxOff: maxOff };
  }
  function drawIdx() {
    var cv = $('idx-canvas');
    var bars = idxSeries();
    var empty = $('idx-empty');
    if (!bars || !bars.length) { if (cv) clearCanvas(cv); if (empty) empty.hidden = false; $('idx-chg').textContent = '未观测'; return; }
    if (empty) empty.hidden = true;
    var iv = idxView(bars);
    if (!iv.view.length) { if (cv) clearCanvas(cv); if (empty) empty.hidden = false; return; }
    var first = iv.view[0], last = iv.view[iv.view.length - 1];
    var chg = first ? (last.c - first.c) / first.c * 100 : null;
    var badge = $('idx-chg');
    badge.textContent = chg == null ? '—' : pct(chg);
    badge.className = 'badge ' + (chg == null ? 'ice' : (chg >= 0 ? 'teal' : 'coral'));
    if (window.LightweightCharts && renderTvIdx(bars)) return;
    if (!cv) return;
    cv.hidden = false;
    if (S.idxHover == null) {
      $('idx-ohlc').textContent = '最新 ' + fmt(last.c, 2) + ' · 区间 ' + pct(chg) + ' · 视窗 ' + iv.view.length + ' / ' + iv.total + ' 根' +
        (S.idxOffset ? ' · 偏移 ' + S.idxOffset : '');
    }
    plotCandles(cv, iv.view, {
      ema: isNum(last.ema) ? last.ema : null, vol: false,
      hover: S.idxHover, hoverY: S.idxHoverY, sym: S.bench
    });
  }

  /* ---------------- heartbeat ---------------- */
  function drawHeartbeat() {
    var cv = $('heartbeat-canvas'); if (!cv) return;
    var ct = (S.status && S.status.collection_timing) || {};
    /* V4.6.6：首屏直接用引擎最近 24 轮真实 total_ms 灌满曲线 */
    var hist = Array.isArray(ct.recent_loop_ms) ? ct.recent_loop_ms.filter(function (v) { return isNum(v) && v >= 0; }) : [];
    if (!S.latency.length && hist.length) S.latency = hist.slice(-24);
    var t = isNum(ct.total_ms) ? ct.total_ms : null;
    if (t != null) {
      var last = S.latency[S.latency.length - 1];
      if (last !== t) S.latency.push(t);
    }
    if (S.latency.length > 24) S.latency = S.latency.slice(-24);
    var p = prep(cv), ctx = p.ctx, w = p.w, h = p.h;
    var padL = 34, padR = 34, padT = 14, padB = 16;
    var vals = S.latency;
    var maxV = Math.max(11000, (vals.length ? Math.max.apply(null, vals) : 0) * 1.12);
    var X = function (i) { return vals.length <= 1 ? w - padR : padL + i / (vals.length - 1) * (w - padL - padR); };
    var Y = function (v) { return h - padB - CLAMP(v / maxV, 0, 1) * (h - padT - padB); };
    ctx.font = '9px ui-monospace, monospace';
    ctx.textAlign = 'left';
    [5000, 10000].forEach(function (rv) {
      if (rv > maxV) return;
      var ry = Y(rv);
      ctx.strokeStyle = rv === 5000 ? 'rgba(124,208,220,.36)' : 'rgba(201,164,92,.40)';
      ctx.setLineDash([4, 4]); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(padL, ry); ctx.lineTo(w - padR, ry); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = rv === 5000 ? 'rgba(154,208,220,.85)' : 'rgba(201,164,92,.9)';
      ctx.fillText((rv / 1000) + 's', 2, ry + 3);
    });
    ctx.strokeStyle = 'rgba(255,255,255,.10)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(padL, h - padB); ctx.lineTo(w - padR, h - padB); ctx.stroke();
    ctx.fillStyle = 'rgba(178,192,210,.62)';
    ctx.fillText('0s', 2, h - padB + 3);
    if (!vals.length) {
      ctx.fillText('等待首轮扫描样本', padL + 2, h / 2 + 3);
      return;
    }
    var pts = vals.map(function (v, i) { return { x: X(i), y: Y(v) }; });
    function path() {
      ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
      for (var i = 1; i < pts.length; i++) {
        var x0 = pts[i - 1].x, y0 = pts[i - 1].y, x1 = pts[i].x, y1 = pts[i].y, mx = (x0 + x1) / 2;
        ctx.bezierCurveTo(mx, y0, mx, y1, x1, y1);
      }
    }
    var grad = ctx.createLinearGradient(0, padT, 0, h - padB);
    grad.addColorStop(0, 'rgba(124,208,220,.42)');
    grad.addColorStop(1, 'rgba(124,208,220,0)');
    path();
    ctx.lineTo(pts[pts.length - 1].x, h - padB);
    ctx.lineTo(pts[0].x, h - padB);
    ctx.closePath();
    ctx.fillStyle = grad; ctx.fill();
    path();
    ctx.strokeStyle = 'rgba(154,222,236,.92)'; ctx.lineWidth = 1.5; ctx.stroke();
    var lastP = pts[pts.length - 1];
    ctx.beginPath(); ctx.arc(lastP.x, lastP.y, 3.1, 0, Math.PI * 2);
    ctx.fillStyle = '#9ad0dc';
    ctx.shadowColor = 'rgba(154,208,220,.9)'; ctx.shadowBlur = 9; ctx.fill(); ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(232,240,250,.94)';
    ctx.fillText((vals[vals.length - 1] / 1000).toFixed(1) + 's', Math.min(lastP.x + 5, w - 24), Math.max(lastP.y - 5, padT + 6));
    var avg = vals.reduce(function (a, b) { return a + b; }, 0) / vals.length;
    ctx.fillStyle = 'rgba(178,192,210,.82)';
    ctx.fillText('max ' + (Math.max.apply(null, vals) / 1000).toFixed(1) + 's · avg ' + (avg / 1000).toFixed(1) + 's', padL, h - 4);
    ctx.fillStyle = 'rgba(178,192,210,.55)';
    ctx.textAlign = 'right';
    ctx.fillText('近 ' + vals.length + ' 轮', w - padR, padT - 4);
    ctx.textAlign = 'left';
  }

  function prep(cv) {
    var dpr = window.devicePixelRatio || 1;
    var w = cv.clientWidth || 300, h = cv.clientHeight || 120;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    }
    var ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    return { ctx: ctx, w: w, h: h };
  }
  function clearCanvas(cv) { var p = prep(cv); p.ctx.clearRect(0, 0, p.w, p.h); }
  function plotLine(cv, data, opt) {
    var p = prep(cv), ctx = p.ctx, w = p.w, h = p.h;
    var vals = data.map(function (d) { return +d.c; }).filter(isNum);
    if (vals.length < 2) return;
    var pad = 6, min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
    if (opt && opt.minZero) min = 0;
    if (max === min) { max = min + 1; }
    var X = function (i) { return pad + i / (vals.length - 1) * (w - pad * 2); };
    var Y = function (v) { return h - pad - (v - min) / (max - min) * (h - pad * 2); };
    if (opt && opt.area) {
      ctx.globalAlpha = 0.16; ctx.fillStyle = (opt.color || '#9ad0dc');
      ctx.beginPath(); ctx.moveTo(X(0), h);
      vals.forEach(function (v, i) { ctx.lineTo(X(i), Y(v)); });
      ctx.lineTo(X(vals.length - 1), h); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
    }
    ctx.strokeStyle = opt.color || '#9ad0dc';
    ctx.lineWidth = 1.4; ctx.beginPath();
    vals.forEach(function (v, i) { if (i === 0) ctx.moveTo(X(i), Y(v)); else ctx.lineTo(X(i), Y(v)); });
    ctx.stroke();
    var lx = X(vals.length - 1), ly = Y(vals[vals.length - 1]);
    ctx.fillStyle = opt.color || '#9ad0dc';
    ctx.beginPath(); ctx.arc(lx, ly, 2.6, 0, Math.PI * 2); ctx.fill();
  }
  function pfmt(v) {
    var x = nv(v);
    if (x == null) return '—';
    var a = Math.abs(x);
    if (a >= 10000) return x.toFixed(0);
    if (a >= 1000) return x.toFixed(1);
    if (a >= 10) return x.toFixed(2);
    if (a >= 1) return x.toFixed(3);
    return x.toFixed(4);
  }
  function volFmt(v) {
    var x = nv(v);
    if (x == null || x <= 0) return '—';
    if (x >= 1e9) return (x / 1e9).toFixed(2) + 'B';
    if (x >= 1e6) return (x / 1e6).toFixed(2) + 'M';
    if (x >= 1e3) return (x / 1e3).toFixed(1) + 'K';
    return x.toFixed(1);
  }
  function drawPill(ctx, x, y, text, bg, fg, alignRight) {
    ctx.font = '600 9.2px ui-monospace, SFMono-Regular, monospace';
    var tw = ctx.measureText(text).width;
    var pw = tw + 8, ph = 14, r = 4;
    var rx = alignRight ? (x - pw) : x;
    var ry = y - ph / 2;
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(rx + r, ry);
    ctx.lineTo(rx + pw - r, ry);
    ctx.quadraticCurveTo(rx + pw, ry, rx + pw, ry + r);
    ctx.lineTo(rx + pw, ry + ph - r);
    ctx.quadraticCurveTo(rx + pw, ry + ph, rx + pw - r, ry + ph);
    ctx.lineTo(rx + r, ry + ph);
    ctx.quadraticCurveTo(rx, ry + ph, rx, ry + ph - r);
    ctx.lineTo(rx, ry + r);
    ctx.quadraticCurveTo(rx, ry, rx + r, ry);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = fg;
    ctx.textAlign = 'left';
    ctx.fillText(text, rx + 4, y + 3);
  }
  function updateKlineTooltip(tipEl, bar, prevBar, hx, W, H, sym) {
    if (!tipEl) return;
    if (!bar) { tipEl.hidden = true; return; }
    var chg = bar.o ? ((bar.c - bar.o) / bar.o * 100) : 0;
    var up = bar.c >= bar.o;
    var amp = bar.o ? ((bar.h - bar.l) / bar.o * 100) : 0;
    tipEl.innerHTML =
      '<div class="kt-head"><span>' + esc((sym ? sym + ' · ' : '') + bjTime(dateOf(bar.t))) + '</span>' +
      '<span class="kt-chg ' + (up ? 'up' : 'dn') + '">' + (chg >= 0 ? '+' : '') + chg.toFixed(2) + '%</span></div>' +
      '<div class="kt-grid">' +
        '<span>开</span><b>' + esc(pfmt(bar.o)) + '</b><span>高</span><b>' + esc(pfmt(bar.h)) + '</b>' +
        '<span>低</span><b>' + esc(pfmt(bar.l)) + '</b><span>收</span><b>' + esc(pfmt(bar.c)) + '</b>' +
      '</div>' +
      '<div class="kt-foot"><span>振幅 ' + amp.toFixed(2) + '%</span>' + (bar.v > 0 ? ('<span>量 ' + esc(volFmt(bar.v)) + '</span>') : '') + '</div>';
    tipEl.hidden = false;
    var tw = tipEl.offsetWidth || 168;
    var placeLeft = hx > W * 0.56;
    var leftPx = placeLeft ? Math.max(8, hx - tw - 14) : Math.min(W - tw - 62, hx + 14);
    tipEl.style.left = Math.round(CLAMP(leftPx, 8, Math.max(8, W - tw - 8))) + 'px';
    tipEl.style.top = '8px';
  }
  function plotCandles(cv, bars, opt) {
    opt = opt || {};
    var p = prep(cv), ctx = p.ctx, W = p.w, H = p.h;
    var tipEl = opt.tooltipId ? $(opt.tooltipId) : null;
    var vals = [];
    var maxVol = 0;
    bars.forEach(function (b) {
      vals.push(b.l, b.h);
      if (b.v > maxVol) maxVol = b.v;
    });
    var bMin = Math.min.apply(null, vals), bMax = Math.max.apply(null, vals);
    var bSpan = Math.max(bMax - bMin, Math.abs(bMax) * 0.002, 1e-6);
    function near(v) { return isNum(v) && v > bMin - bSpan * 0.55 && v < bMax + bSpan * 0.55; }
    if (near(opt.trig)) vals.push(opt.trig);
    if (near(opt.stop)) vals.push(opt.stop);
    if (near(opt.ema)) vals.push(opt.ema);
    var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
    if (!(max > min)) return;
    var vPad = (max - min) * 0.06;
    min -= vPad; max += vPad;

    var padT = 14, padB = 20, padL = 6, padR = 58;
    var plotW = Math.max(40, W - padL - padR);
    var totalH = Math.max(40, H - padT - padB);
    var showVol = !!(opt.vol && maxVol > 0 && totalH >= 120);
    var volH = showVol ? Math.round(totalH * 0.17) : 0;
    var plotH = totalH - (showVol ? (volH + 5) : 0);
    var volBottom = padT + totalH;

    var Y = function (v) { return padT + (max - v) / (max - min) * plotH; };
    var PofY = function (y) { return max - CLAMP((y - padT) / plotH, 0, 1) * (max - min); };
    var bw = plotW / bars.length;
    var cw = Math.max(1.5, Math.min(12, bw * 0.64));

    /* Store plot geometry for pointer hover Y mapping */
    cv._plotGeom = { padL: padL, padR: padR, padT: padT, padB: padB, plotW: plotW, plotH: plotH, min: min, max: max };

    /* Subtle horizontal grid + Y ticks */
    ctx.font = '9px ui-monospace, SFMono-Regular, monospace';
    for (var gi = 0; gi < 5; gi++) {
      var gv = min + (max - min) * gi / 4;
      var gy = Math.round(Y(gv)) + 0.5;
      ctx.strokeStyle = 'rgba(255,255,255,.048)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(padL + plotW, gy); ctx.stroke();
      ctx.fillStyle = 'rgba(178,192,210,.52)';
      ctx.textAlign = 'left';
      ctx.fillText(pfmt(gv), padL + plotW + 6, gy + 3);
    }

    /* Right axis separator */
    ctx.strokeStyle = 'rgba(255,255,255,.07)';
    ctx.beginPath(); ctx.moveTo(padL + plotW + 0.5, padT); ctx.lineTo(padL + plotW + 0.5, volBottom); ctx.stroke();

    /* Bottom X axis Beijing time ticks */
    var xCount = Math.min(6, Math.max(2, Math.floor(plotW / 92)));
    var spanMs = 0;
    var dFirst = dateOf(bars[0] && (bars[0].t || bars[0].ts || bars[0].time || bars[0].close_at));
    var dLast = dateOf(bars[bars.length - 1] && (bars[bars.length - 1].t || bars[bars.length - 1].ts || bars[bars.length - 1].time || bars[bars.length - 1].close_at));
    if (dFirst && dLast) spanMs = Math.abs(dLast.getTime() - dFirst.getTime());
    ctx.fillStyle = 'rgba(178,192,210,.54)';
    for (var xi = 0; xi < xCount; xi++) {
      var idx = Math.round(xi * (bars.length - 1) / (xCount - 1));
      var xb = bars[idx];
      var xd = dateOf(xb && (xb.t || xb.ts || xb.time || xb.close_at));
      if (!xd) continue;
      var xx = Math.round(padL + idx * bw + bw / 2) + 0.5;
      ctx.strokeStyle = 'rgba(255,255,255,.038)';
      ctx.beginPath(); ctx.moveTo(xx, padT); ctx.lineTo(xx, volBottom); ctx.stroke();
      var bj = new Date(xd.getTime() + 8 * 3600000);
      var mm = bj.getUTCMonth() + 1, dd = bj.getUTCDate();
      var hh = String(bj.getUTCHours()).padStart(2, '0'), mi = String(bj.getUTCMinutes()).padStart(2, '0');
      var lbl = spanMs > 36 * 3600000 ? (mm + '/' + dd + ' ' + hh + ':' + mi) : (hh + ':' + mi);
      ctx.textAlign = xi === 0 ? 'left' : (xi === xCount - 1 ? 'right' : 'center');
      ctx.fillText(lbl, xi === 0 ? padL + 2 : (xi === xCount - 1 ? padL + plotW - 2 : xx), H - 5);
    }
    ctx.textAlign = 'left';

    /* Donchian channel shading */
    if (opt.band && isNum(opt.hi) && isNum(opt.lo)) {
      var yHi = CLAMP(Y(opt.hi), padT, padT + plotH);
      var yLo = CLAMP(Y(opt.lo), padT, padT + plotH);
      if (yLo > yHi) {
        ctx.fillStyle = 'rgba(120,180,200,.065)';
        ctx.fillRect(padL, yHi, plotW, yLo - yHi);
      }
    }

    /* Volume histogram sub-pane */
    if (showVol) {
      ctx.strokeStyle = 'rgba(255,255,255,.055)';
      ctx.beginPath(); ctx.moveTo(padL, padT + plotH + 2.5); ctx.lineTo(padL + plotW, padT + plotH + 2.5); ctx.stroke();
      bars.forEach(function (b, i) {
        if (!b.v || b.v <= 0) return;
        var up = b.c >= b.o;
        var vh = Math.max(1.5, (b.v / maxVol) * (volH - 2));
        var vx = padL + i * bw + (bw - cw) / 2;
        ctx.fillStyle = (opt.hover === i)
          ? (up ? 'rgba(141,201,186,.58)' : 'rgba(232,121,103,.58)')
          : (up ? 'rgba(141,201,186,.22)' : 'rgba(232,121,103,.22)');
        ctx.fillRect(vx, volBottom - vh, cw, vh);
      });
    }

    /* Reference levels: in-range labeled lines + out-of-range directional pills */
    var refSpecs = [];
    if (isNum(opt.ema)) refSpecs.push({ name: 'EMA200', v: opt.ema, stroke: 'rgba(235,209,151,.78)', dash: [], bg: 'rgba(235,209,151,.20)', fg: '#f6e4b8', lw: 1.25 });
    if (opt.band && isNum(opt.trig)) refSpecs.push({ name: '触发', v: opt.trig, stroke: 'rgba(154,208,220,.88)', dash: [5, 3], bg: 'rgba(154,208,220,.22)', fg: '#d6f4fa', lw: 1.1 });
    if (isNum(opt.stop)) refSpecs.push({ name: '止损', v: opt.stop, stroke: 'rgba(232,121,103,.86)', dash: [3, 3], bg: 'rgba(232,121,103,.22)', fg: '#ffd4cc', lw: 1.1 });

    var inRangeTags = [];
    var outTop = [], outBot = [];
    refSpecs.forEach(function (r) {
      if (r.v >= min && r.v <= max) {
        var ry = Y(r.v);
        ctx.strokeStyle = r.stroke;
        ctx.lineWidth = r.lw;
        ctx.setLineDash(r.dash);
        ctx.beginPath(); ctx.moveTo(padL, ry); ctx.lineTo(padL + plotW, ry); ctx.stroke();
        ctx.setLineDash([]);
        inRangeTags.push({ y: ry, r: r });
      } else if (r.v > max) {
        outTop.push(r);
      } else {
        outBot.push(r);
      }
    });

    /* Candles */
    bars.forEach(function (b, i) {
      var up = b.c >= b.o;
      var x = padL + i * bw + (bw - cw) / 2;
      var isHov = opt.hover === i;
      ctx.strokeStyle = up ? (isHov ? '#a8ead7' : 'rgba(141,201,186,.92)') : (isHov ? '#ff9c8a' : 'rgba(232,121,103,.92)');
      ctx.fillStyle = up ? (isHov ? 'rgba(141,201,186,.88)' : 'rgba(141,201,186,.62)') : (isHov ? 'rgba(232,121,103,.88)' : 'rgba(232,121,103,.62)');
      ctx.lineWidth = isHov ? 1.4 : 1;
      ctx.beginPath(); ctx.moveTo(x + cw / 2, Y(b.h)); ctx.lineTo(x + cw / 2, Y(b.l)); ctx.stroke();
      var y1 = Y(Math.max(b.o, b.c)), y2 = Y(Math.min(b.o, b.c));
      ctx.fillRect(x, y1, cw, Math.max(1.2, y2 - y1));
    });

    /* Live current price horizontal line + solid right-axis price pill */
    var lastBar = bars[bars.length - 1];
    var lastY = null;
    if (lastBar && isNum(lastBar.c)) {
      var lastUp = lastBar.c >= lastBar.o;
      lastY = CLAMP(Y(lastBar.c), padT + 7, padT + plotH - 7);
      ctx.strokeStyle = lastUp ? 'rgba(141,201,186,.50)' : 'rgba(232,121,103,.50)';
      ctx.setLineDash([2, 3]);
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(padL, lastY); ctx.lineTo(padL + plotW, lastY); ctx.stroke();
      ctx.setLineDash([]);
      drawPill(ctx, padL + plotW + 3, lastY, pfmt(lastBar.c), lastUp ? '#2e6b5e' : '#7b352c', '#ffffff', false);
    }

    /* Draw anti-collided inline labels for in-range reference lines */
    inRangeTags.sort(function (a, b) { return a.y - b.y; });
    var prevTagY = -99;
    inRangeTags.forEach(function (it) {
      var ty = CLAMP(it.y, padT + 8, padT + plotH - 8);
      if (ty - prevTagY < 16) ty = Math.min(padT + plotH - 8, prevTagY + 16);
      prevTagY = ty;
      drawPill(ctx, padL + plotW - 4, ty, it.r.name + ' ' + pfmt(it.r.v), it.r.bg, it.r.fg, true);
    });

    /* Out-of-range indicators cleanly pinned inside top/bottom left */
    var ox = padL + 6;
    outTop.forEach(function (r) {
      var txt = '▲ ' + r.name + ' ' + pfmt(r.v);
      drawPill(ctx, ox, padT + 7, txt, r.bg, r.fg, false);
      ox += ctx.measureText(txt).width + 14;
    });
    ox = padL + 6;
    outBot.forEach(function (r) {
      var txt = '▼ ' + r.name + ' ' + pfmt(r.v);
      drawPill(ctx, ox, padT + plotH - 8, txt, r.bg, r.fg, false);
      ox += ctx.measureText(txt).width + 14;
    });

    /* Full Dual-Axis Crosshair + Right-Axis Hover Price Pill + Bottom Time Pill + Floating HUD */
    if (opt.hover != null && bars[opt.hover]) {
      var hb = bars[opt.hover];
      var hx = padL + opt.hover * bw + bw / 2;
      var hy = (opt.hoverY != null && isNum(opt.hoverY))
        ? CLAMP(opt.hoverY, padT, padT + plotH)
        : CLAMP(Y(hb.c), padT, padT + plotH);
      var hoverPrice = PofY(hy);

      ctx.strokeStyle = 'rgba(220,234,250,.32)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(hx, padT); ctx.lineTo(hx, volBottom); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(padL, hy); ctx.lineTo(padL + plotW, hy); ctx.stroke();
      ctx.setLineDash([]);

      /* Snapped close dot */
      var cy = CLAMP(Y(hb.c), padT, padT + plotH);
      ctx.beginPath(); ctx.arc(hx, cy, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = hb.c >= hb.o ? '#8dc9ba' : '#e87967';
      ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.1; ctx.stroke();

      /* Right-axis hover price badge */
      drawPill(ctx, padL + plotW + 3, CLAMP(hy, padT + 7, padT + plotH - 7), pfmt(hoverPrice), '#e6eef8', '#090d16', false);

      /* Bottom X-axis hover time badge */
      var hTime = bjTime(dateOf(hb.t));
      var hTw = ctx.measureText(hTime).width + 8;
      drawPill(ctx, CLAMP(hx - hTw / 2, padL, padL + plotW - hTw), H - 8, hTime, '#1f2b3d', '#f2f6fb', false);

      updateKlineTooltip(tipEl, hb, bars[opt.hover - 1] || null, hx, W, H, opt.sym);
    } else if (tipEl) {
      tipEl.hidden = true;
    }
  }

  /* ---------------- portal physics ---------------- */
  var JELLY_CFG = [
    { id: 0, x: 0.20, y: 0.52, z: 1.26, a: 0.44, b: 0.31, c: 0.21, d: 0.35, ph: 0.0, amp: 44, clam: 28, base: 160, rate: 0.76, off: 0.00, flip: 1 },
    { id: 1, x: 0.73, y: 0.38, z: 0.98, a: 0.35, b: 0.49, c: 0.25, d: 0.29, ph: 1.7, amp: 48, clam: 32, base: 150, rate: 0.96, off: 0.21, flip: -1 },
    { id: 2, x: 0.52, y: 0.72, z: 0.74, a: 0.29, b: 0.39, c: 0.33, d: 0.23, ph: 3.1, amp: 34, clam: 22, base: 138, rate: 1.16, off: 0.43, flip: 1 },
    { id: 3, x: 0.84, y: 0.66, z: 1.14, a: 0.51, b: 0.27, c: 0.19, d: 0.41, ph: 4.6, amp: 46, clam: 30, base: 146, rate: 0.82, off: 0.64, flip: -1 },
    { id: 4, x: 0.31, y: 0.22, z: 0.68, a: 0.37, b: 0.45, c: 0.31, d: 0.21, ph: 5.9, amp: 32, clam: 22, base: 132, rate: 1.08, off: 0.85, flip: 1 }
  ];
  /* V4.7.10：桌面端引导页水母组 —— 错峰独立游动 + Z 轴景深 + 鼠标 3D 视差 + 星轨虚线 */
  var PORTAL_PTR = { tx: 0, ty: 0, x: 0, y: 0, hoverIdx: -1 };
  function bindPortalParallax() {
    var pv = $('view-portal');
    if (!pv || pv.dataset.pxBound) return;
    pv.dataset.pxBound = '1';
    pv.addEventListener('pointermove', function (e) {
      if (isMobileDevice() || (e.pointerType && e.pointerType !== 'mouse')) return;
      var W = window.innerWidth || 1, H = window.innerHeight || 1;
      PORTAL_PTR.tx = (e.clientX / W - 0.5) * 2;
      PORTAL_PTR.ty = (e.clientY / H - 0.5) * 2;
    }, { passive: true });
    pv.addEventListener('pointerleave', function () { PORTAL_PTR.tx = 0; PORTAL_PTR.ty = 0; PORTAL_PTR.hoverIdx = -1; });
    /* V4.9.6: Track touch drag vs genuine tap on portal so scrolling never misfires a branch open/close */
    pv.addEventListener('touchstart', function (e) {
      var t = e.touches && e.touches[0];
      if (!t) return;
      S._touchOrigin = { x: t.clientX, y: t.clientY, moved: false, at: Date.now() };
    }, { passive: true });
    pv.addEventListener('touchmove', function (e) {
      var o = S._touchOrigin, t = e.touches && e.touches[0];
      if (!o || !t) return;
      if (Math.abs(t.clientX - o.x) > 10 || Math.abs(t.clientY - o.y) > 10) o.moved = true;
    }, { passive: true });
    /* V4.9.4: Magnetic hover focus on the 5 jellyfish + labels (desktop mouse only) */
    Array.prototype.forEach.call($$('#view-portal [data-jidx]'), function (el) {
      var jidx = parseInt(el.dataset.jidx, 10);
      el.addEventListener('mouseenter', function () {
        if (isMobileDevice() || S.fan) return;
        PORTAL_PTR.hoverIdx = jidx;
      });
      el.addEventListener('mouseleave', function () {
        if (PORTAL_PTR.hoverIdx === jidx) PORTAL_PTR.hoverIdx = -1;
      });
    });
    /* V4.9.4: Desktop Fan View smooth hover preview (140ms) + dblclick direct jump + wheel arc stepping */
    var fanHost = $('portal-fan-host');
    var fanHoverTimer = null;
    if (fanHost) {
      fanHost.addEventListener('mouseover', function (e) {
        if (isMobileDevice() || !S.fan) return;
        var btn = e.target && e.target.closest ? e.target.closest('.fan-node') : null;
        if (!btn || !btn.dataset.id || btn.dataset.id === S.fanPick) return;
        if (fanHoverTimer) clearTimeout(fanHoverTimer);
        var pid = btn.dataset.id;
        fanHoverTimer = setTimeout(function () {
          if (S.fan && S.fanPick !== pid) fanPick(pid, true);
        }, 140);
      });
      fanHost.addEventListener('mouseout', function (e) {
        if (fanHoverTimer && e.relatedTarget && !fanHost.contains(e.relatedTarget)) {
          clearTimeout(fanHoverTimer); fanHoverTimer = null;
        }
      });
      fanHost.addEventListener('dblclick', function (e) {
        var btn = e.target && e.target.closest ? e.target.closest('.fan-node') : null;
        if (!btn || !btn.dataset.id) return;
        if (fanIsContractMode(S.fan)) fanEnter(btn.dataset.id.split('/')[0]);
        else enterConsole('main');
      });
    }
    var wheelLock = 0;
    pv.addEventListener('wheel', function (e) {
      if (!S.fan || !pv.classList.contains('active')) return;
      var inDetail = e.target && e.target.closest ? e.target.closest('.portal-detail') : null;
      if (inDetail) return;
      e.preventDefault();
      var now = Date.now();
      if (now - wheelLock < 90) return;
      wheelLock = now;
      stepFanSelection(e.deltaY > 0 ? 1 : -1);
    }, { passive: false });
  }
  function stepFanSelection(delta) {
    if (!S.fan) return;
    var rows = fanRows(S.fan);
    if (!rows.length) return;
    var curIdx = -1;
    for (var i = 0; i < rows.length; i++) if (rows[i].id === S.fanPick) { curIdx = i; break; }
    var nextIdx = curIdx < 0 ? 0 : (curIdx + delta + rows.length) % rows.length;
    fanPick(rows[nextIdx].id, true);
  }
  function desyncJellies() {
    JELLY_CFG.forEach(function (j) {
      var el = $('jn-' + j.id);
      if (!el) return;
      var v = el.querySelector('video');
      if (!v) return;
      v.playbackRate = j.rate;
      var applyOffset = function () {
        if (v.duration && isFinite(v.duration) && v.duration > 0.5) {
          try { v.currentTime = (v.duration * j.off) % v.duration; } catch (e) {}
        }
        v.playbackRate = j.rate;
      };
      if (v.readyState >= 1) applyOffset();
      else v.addEventListener('loadedmetadata', applyOffset, { once: true });
    });
  }
  var MOTES = [];
  for (var mi = 0; mi < 34; mi++) {
    MOTES.push({ x: (mi * 0.618033) % 1, y: (mi * 0.371) % 1, r: 0.7 + (mi % 5) * 0.42, sp: 0.0007 + (mi % 7) * 0.00021 });
  }

  var JELLY_SIZE = 0;
  function sizeJellies() {
    var jl = window.innerWidth <= 620 ? 86 : (window.innerWidth <= 900 ? 114 : 160);
    if (jl === JELLY_SIZE) return jl;
    JELLY_SIZE = jl;
    for (var i = 0; i < JELLY_CFG.length; i++) {
      var el = $('jn-' + i);
      if (el) { el.style.width = jl + 'px'; el.style.height = jl + 'px'; }
    }
    return jl;
  }

  function portalTick(t) {
    var pv = $('view-portal');
    if (!pv || !pv.classList.contains('active')) return;
    var W = window.innerWidth, H = window.innerHeight;
    var mobile = isMobileDevice();
    var tourFrozen = document.body.classList.contains('atour-portal-spot');
    if (tourFrozen) {
      if (S._tourFrozenT == null) S._tourFrozenT = t;
      t = S._tourFrozenT;
    } else {
      S._tourFrozenT = null;
    }
    if (!JELLY_SIZE) sizeJellies();
    if (mobile || tourFrozen) {
      /* V4.9.6 / V5.1.9: Freeze parallax drift on mobile or during Portal Spotlight annotations so targets stay rock-steady */
      PORTAL_PTR.tx = 0; PORTAL_PTR.ty = 0; PORTAL_PTR.x = 0; PORTAL_PTR.y = 0; PORTAL_PTR.hoverIdx = -1;
    } else {
      if (PAR && (PAR.x || PAR.y)) { PORTAL_PTR.tx = PAR.x; PORTAL_PTR.ty = PAR.y; }
      PORTAL_PTR.x += (PORTAL_PTR.tx - PORTAL_PTR.x) * 0.10;
      PORTAL_PTR.y += (PORTAL_PTR.ty - PORTAL_PTR.y) * 0.10;
    }
    var ppx = PORTAL_PTR.x, ppy = PORTAL_PTR.y;
    /* 1. 背景壁纸反向微移 + 放大 1.06，形成真实 3D 镜头景深（移动端静止防抖） */
    var bgTf = mobile ? 'scale(1.02)' : ('translate3d(' + (-ppx * 18).toFixed(1) + 'px,' + (-ppy * 12).toFixed(1) + 'px,0) scale(1.06)');
    var wpA = $('wp-vid-a'), wpB = $('wp-vid-b'), wpImg = $('wp-img');
    if (wpA) wpA.style.transform = bgTf;
    if (wpB) wpB.style.transform = bgTf;
    if (wpImg && !wpImg.hidden) wpImg.style.transform = bgTf;
    /* 2. 中央 ATLAS 火核中景立体跟随 */
    var ox = mobile ? 0 : (ppx * 22), oy = mobile ? 0 : (ppy * 16);
    var orbTf = 'translate3d(calc(-50% + ' + ox.toFixed(1) + 'px),calc(-50% + ' + oy.toFixed(1) + 'px),0)';
    var oc = $('orb-core'), ofi = $('orb-fire'), ocap = $('orb-caption');
    if (oc) oc.style.transform = orbTf;
    if (ofi) ofi.style.transform = orbTf;
    if (ocap) ocap.style.transform = 'translate3d(calc(-50% + ' + ox.toFixed(1) + 'px),' + ((mobile ? 70 : 102) + oy).toFixed(1) + 'px,0)';
    var sg = $('portal-svg');
    var jl = JELLY_SIZE || 160;
    var FOCUS = S.fan ? (BRANCH_META[S.fan] ? BRANCH_META[S.fan].idx : 0) : -1;
    var jPos = [];
    var HOV = (mobile || S.fan) ? -1 : PORTAL_PTR.hoverIdx;
    /* Clean non-overlapping 5-node constellation layout on mobile portrait */
    var MOB_ANCHORS = [
      { x: 0.24, y: 0.22 },
      { x: 0.76, y: 0.22 },
      { x: 0.50, y: 0.74 },
      { x: 0.81, y: 0.54 },
      { x: 0.19, y: 0.54 }
    ];
    JELLY_CFG.forEach(function (j, i) {
      var x, y, sc, rot;
      if (mobile) {
        var ma = MOB_ANCHORS[i] || { x: j.x, y: j.y };
        /* Micro gentle breath (<=4px) on mobile: alive visually, rock-steady under the thumb */
        x = ma.x * W + Math.sin(t * 0.6 + j.ph) * 3.5;
        y = ma.y * H + Math.cos(t * 0.55 + j.ph) * 3.5;
        sc = 0.86 + Math.sin(t * 0.5 + j.ph) * 0.03;
        rot = Math.sin(t * 0.45 + j.ph) * 2.5;
      } else {
        var px = ppx * 46 * j.z * j.z;
        var py = ppy * 32 * j.z * j.z;
        var damp = (HOV === i) ? 0.28 : 1;
        x = (j.x + Math.sin(t * j.a + j.ph) * (j.amp / W) * damp + Math.sin(t * j.c + j.ph * 1.7) * (j.amp / W) * 0.55 * damp) * W + px;
        y = (j.y + Math.cos(t * j.b + j.ph * 1.3) * (j.clam / H) * damp + Math.sin(t * j.d + j.ph * 0.8) * (j.clam / H) * 0.45 * damp) * H + py;
        var zBreath = 1 + Math.sin(t * j.c * 1.5 + j.ph) * 0.11;
        sc = j.z * zBreath * (HOV === i ? 1.12 : (HOV >= 0 ? 0.94 : 1));
        rot = Math.sin(t * j.b * 0.9 + j.ph * 1.1) * (HOV === i ? 2.5 : 9.0);
        if (S.fan && i === FOCUS) {
          x = W * 0.245 + Math.sin(t * 0.55) * 4;
          y = H * 0.50 + Math.cos(t * 0.48) * 5;
          sc *= 1.18;
          rot = 0;
        }
      }
      jPos.push({ x: x, y: y, z: j.z });
      var el = $('jn-' + i);
      if (el) {
        el.classList.toggle('focus', !!(S.fan && i === FOCUS));
        el.classList.toggle('dimmed', !!(S.fan && (mobile || i !== FOCUS)));
        el.classList.toggle('is-hovered', HOV === i);
        el.classList.toggle('is-peer-dim', HOV >= 0 && HOV !== i);
        el.style.transform = 'translate3d(' + (x - jl / 2).toFixed(1) + 'px,' + (y - jl / 2).toFixed(1) + 'px,0) rotate(' + rot.toFixed(2) + 'deg) scale(' + (sc * j.flip).toFixed(3) + ',' + sc.toFixed(3) + ')';
        var baseOp = mobile ? 0.92 : Math.min(1, 0.52 + j.z * 0.42);
        el.style.opacity = S.fan ? '' : (HOV === i ? '1' : (HOV >= 0 ? (baseOp * 0.58).toFixed(2) : baseOp.toFixed(2)));
      }
      var lbl = $('jl-' + i);
      if (lbl) {
        lbl.classList.toggle('dimmed', !!S.fan);
        lbl.classList.toggle('is-hovered', HOV === i);
        var lwHalf = mobile ? Math.round((lbl.offsetWidth || 104) / 2) : 62;
        var lx = CLAMP(x - lwHalf, 8, Math.max(8, W - (lbl.offsetWidth || 108) - 8));
        lbl.style.transform = 'translate3d(' + lx.toFixed(1) + 'px,' + (y + (jl * sc) / 2 + (mobile ? 2 : 6)).toFixed(1) + 'px,0)';
      }
    });
    if (!sg) return;
    var ns = 'http://www.w3.org/2000/svg';
    if (sg._lastW !== W || sg._lastH !== H) {
      sg._lastW = W; sg._lastH = H;
      sg.setAttribute('width', W); sg.setAttribute('height', H);
      sg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    }
    if (!sg.dataset.ready) {
      var frag = document.createDocumentFragment();
      var links = document.createElementNS(ns, 'g');
      links.setAttribute('class', 'portal-links');
      JELLY_CFG.forEach(function (j) {
        var ln = document.createElementNS(ns, 'line');
        ln.setAttribute('stroke', 'rgba(215,235,255,' + (0.14 + j.z * 0.14).toFixed(2) + ')');
        ln.setAttribute('stroke-width', (0.8 + j.z * 0.45).toFixed(2));
        ln.setAttribute('stroke-dasharray', '3 5');
        links.appendChild(ln);
      });
      frag.appendChild(links);
      var stars = document.createElementNS(ns, 'g');
      MOTES.forEach(function (m) {
        var c = document.createElementNS(ns, 'circle');
        c.setAttribute('r', m.r); c.setAttribute('fill', 'rgba(230,240,255,.72)');
        c.dataset.mx = m.x; c.dataset.my = m.y; c.dataset.sp = m.sp;
        stars.appendChild(c);
      });
      frag.appendChild(stars);
      sg.appendChild(frag);
      sg.dataset.ready = '1';
    }
    var linksEl = sg.querySelector('.portal-links');
    var lines = sg.querySelectorAll('.portal-links line');
    var cx = W * 0.5 + ox, cy = H * (mobile ? 0.46 : 0.5) + oy;
    if (linksEl) linksEl.style.opacity = S.fan ? '0' : '1';
    for (var li = 0; li < lines.length && li < jPos.length; li++) {
      lines[li].setAttribute('x1', cx.toFixed(1));
      lines[li].setAttribute('y1', cy.toFixed(1));
      lines[li].setAttribute('x2', jPos[li].x.toFixed(1));
      lines[li].setAttribute('y2', jPos[li].y.toFixed(1));
      var isHovLine = HOV === li;
      lines[li].setAttribute('stroke', isHovLine ? 'rgba(235,209,151,0.82)' : (HOV >= 0 ? 'rgba(215,235,255,0.08)' : 'rgba(215,235,255,' + (0.14 + JELLY_CFG[li].z * 0.14).toFixed(2) + ')'));
      lines[li].setAttribute('stroke-width', isHovLine ? '1.75' : (0.8 + JELLY_CFG[li].z * 0.45).toFixed(2));
      lines[li].setAttribute('stroke-dasharray', isHovLine ? 'none' : '3 5');
    }
    var circles = sg.querySelectorAll('circle');
    for (var k = 0; k < circles.length && k < MOTES.length; k++) {
      var m2 = MOTES[k];
      var yy = (m2.y - (t * m2.sp) % 1 + 1) % 1;
      var mDepth = 0.45 + (k % 5) * 0.35;
      circles[k].setAttribute('cx', (m2.x * W + ppx * 28 * mDepth).toFixed(1));
      circles[k].setAttribute('cy', (yy * H + ppy * 20 * mDepth).toFixed(1));
    }
  }

  /* ---------------- seamless wallpaper loopers & custom wallpaper switcher ---------------- */
  S.wpPrefs = null;
  function makeLooper(idA, idB, rate, guard) {
    var A = $(idA), B = $(idB);
    if (!A || !B) return null;
    var st = { a: A, b: B, cur: A, rate: rate, fade: 1.8, t0: 0, timer: null, switching: false, enabled: true };
    function swap() {
      if (!st.enabled || !st.a.duration || !st.b.duration) return;
      var cur = st.cur, nxt = st.cur === st.a ? st.b : st.a;
      st.switching = true;
      cur.style.transition = 'opacity ' + st.fade + 's ease-in-out';
      nxt.style.transition = 'opacity ' + st.fade + 's ease-in-out';
      nxt.currentTime = 0;
      var p = nxt.play(); if (p && p.catch) p.catch(function () {});
      nxt.style.opacity = '1'; cur.style.opacity = '0';
      st.cur = nxt;
      setTimeout(function () { cur.pause(); st.switching = false; }, st.fade * 1000 + 120);
    }
    st.setEnabled = function (on) {
      st.enabled = !!on;
      if (!st.enabled) {
        try { st.a.pause(); st.b.pause(); } catch (e) {}
      } else {
        st.sync();
      }
    };
    st.setSrc = function (url, poster) {
      st.switching = false;
      st.cur = st.a;
      [st.a, st.b].forEach(function (v) {
        try { v.pause(); } catch (e) {}
        if (poster != null) v.poster = poster || '';
        v.src = url;
        v.load();
      });
      st.a.style.transition = 'none';
      st.b.style.transition = 'none';
      st.a.style.opacity = '1';
      st.b.style.opacity = '0';
      st.enabled = true;
      st.sync();
    };
    st.sync = function () {
      if (!st.enabled || (guard && !guard())) { try { st.a.pause(); st.b.pause(); } catch (e) {} return; }
      if (st.cur.paused) { var p = st.cur.play(); if (p && p.catch) p.catch(function () {}); }
    };
    function start() {
      st.b.pause(); st.b.style.opacity = '0';
      st.sync();
      st.timer = setInterval(function () {
        if (!st.enabled || (guard && !guard())) return;
        if (st.cur.paused) { st.cur.play().catch(function () {}); }
        if (!st.a.duration || st.a.duration < 2) return;
        var rem = st.cur.duration - st.cur.currentTime;
        if (rem <= st.fade + 0.35 && !st.switching) swap();
      }, 180);
    }
    start();
    return st;
  }

  function wpLabel(spec) {
    var en = uiEn();
    if (!spec) return en ? 'Default' : '默认壁纸';
    var p = String(spec.preset || 'anime');
    if (p === 'custom') return (en ? 'Custom: ' : '自定义：') + String(spec.name || (spec.kind === 'video' ? 'video' : 'image'));
    if (p === 'anime') return en ? 'Astral Motion' : '星穹动态壁纸';
    if (p === 'seaside') return en ? 'Seaside Motion' : '海风动态壁纸';
    if (p === 'chris') return en ? 'Still Illustration' : '静谧插画壁纸';
    if (p === 'obsidian') return en ? 'Pure Obsidian' : '纯黑极简背景';
    return p;
  }

  function applyWallpaperTarget(target, spec, opts) {
    if (!spec) return;
    var isPortal = target === 'portal';
    var vA = $(isPortal ? 'wp-vid-a' : 'main-vid-a');
    var vB = $(isPortal ? 'wp-vid-b' : 'main-vid-b');
    var img = $(isPortal ? 'wp-img' : 'main-wp-img');
    var looper = S.loopers[isPortal ? 'portal' : 'main'];
    var kind = String(spec.kind || 'video');

    if (isPortal) {
      var pv = $('view-portal');
      if (pv) pv.classList.toggle('portal-obsidian', kind === 'obsidian');
    } else if (!opts || !opts.skipMinimalSync) {
      if (kind === 'obsidian') applyMinimalDark(true, false);
      else if (document.body.classList.contains('minimal-dark') && opts && opts.fromUser) applyMinimalDark(false, true);
    }

    if (kind === 'obsidian') {
      if (looper) looper.setEnabled(false);
      if (vA) { try { vA.pause(); } catch (e) {} vA.hidden = true; }
      if (vB) { try { vB.pause(); } catch (e) {} vB.hidden = true; }
      if (img) img.hidden = true;
    } else if (kind === 'image') {
      if (looper) looper.setEnabled(false);
      if (vA) { try { vA.pause(); } catch (e) {} vA.hidden = true; }
      if (vB) { try { vB.pause(); } catch (e) {} vB.hidden = true; }
      if (img) {
        img.src = spec.url || '';
        img.hidden = false;
      }
    } else {
      if (img) img.hidden = true;
      if (vA) vA.hidden = false;
      if (vB) vB.hidden = isMobileDevice();
      var url = spec.url || (isPortal ? '/media/portal-wallpaper-anime.mp4?v=hd1' : '/media/console-wallpaper-seaside.mp4');
      var poster = spec.poster != null ? spec.poster : '';
      if (looper && looper.setSrc) {
        looper.setSrc(url, poster);
      } else {
        if (vA) { vA.poster = poster; vA.src = url; vA.load(); var pa = vA.play(); if (pa && pa.catch) pa.catch(function () {}); }
        if (vB && !isMobileDevice()) { vB.poster = poster; vB.src = url; vB.load(); }
      }
    }

    $$('[data-wp-target="' + target + '"][data-wp-preset]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-wp-preset') === String(spec.preset || ''));
    });
    var curEl = $(isPortal ? 'wp-cur-portal' : 'wp-cur-console');
    if (curEl) curEl.textContent = (uiEn() ? 'Active: ' : '当前：') + wpLabel(spec);
  }

  function renderWallpaperLabels() {
    if (!S.wpPrefs) return;
    if (S.wpPrefs.portal && $('wp-cur-portal')) {
      $('wp-cur-portal').textContent = (uiEn() ? 'Active: ' : '当前：') + wpLabel(S.wpPrefs.portal);
    }
    if (S.wpPrefs.console && $('wp-cur-console')) {
      $('wp-cur-console').textContent = (uiEn() ? 'Active: ' : '当前：') + wpLabel(S.wpPrefs.console);
    }
  }

  function loadWallpaperPrefs() {
    return api('/api/settings/wallpaper', 6000).then(function (j) {
      if (j && (j.portal || j.console)) {
        S.wpPrefs = j;
        if (j.portal) applyWallpaperTarget('portal', j.portal, { skipMinimalSync: true });
        if (j.console) applyWallpaperTarget('console', j.console, { skipMinimalSync: true });
      }
    }).catch(function () {});
  }

  function bindWallpaperControls() {
    var wpBtn = $('btn-portal-wp'), wpPop = $('portal-wp-pop'), wpClose = $('btn-pwp-close');
    if (wpBtn && wpPop) {
      wpBtn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        wpPop.hidden = !wpPop.hidden;
      });
      if (wpClose) wpClose.addEventListener('click', function () { wpPop.hidden = true; });
      wpPop.addEventListener('click', function (ev) { ev.stopPropagation(); });
      document.addEventListener('click', function () {
        if (!wpPop.hidden) wpPop.hidden = true;
      });
    }

    function setWpMsg(target, text) {
      var el = $(target === 'portal' ? 'wp-msg-portal' : 'wp-msg-console');
      if (el) el.textContent = text;
      if (target === 'portal' && $('pwp-msg-portal')) $('pwp-msg-portal').textContent = text;
    }

    $$('[data-wp-target][data-wp-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-wp-target') === 'console' ? 'console' : 'portal';
        var preset = btn.getAttribute('data-wp-preset') || 'default';
        setWpMsg(target, uiEn() ? 'Switching wallpaper…' : '正在切换壁纸…');
        apiPost('/api/settings/wallpaper', { target: target, preset: preset }).then(function (j) {
          if (j && j.prefs) S.wpPrefs = j.prefs;
          if (j && j.spec) applyWallpaperTarget(target, j.spec, { fromUser: true });
          setWpMsg(target, uiEn() ? ('Applied: ' + wpLabel(j && j.spec)) : ('已切换：' + wpLabel(j && j.spec)));
        }).catch(function (e) {
          setWpMsg(target, (uiEn() ? 'Switch failed: ' : '切换失败：') + e.message);
        });
      });
    });

    function wireWpUpload(inputId, target) {
      var inp = $(inputId);
      if (!inp) return;
      inp.addEventListener('change', function () {
        var file = inp.files && inp.files[0];
        inp.value = '';
        if (!file) return;
        var m = /\.([A-Za-z0-9]+)$/.exec(file.name || '');
        var ext = m ? m[1].toLowerCase() : '';
        if (!/^(jpg|jpeg|png|webp|mp4|webm)$/.test(ext)) {
          setWpMsg(target, uiEn() ? 'Unsupported file. Use JPG, PNG, WebP, MP4, or WebM.' : '仅支持 JPG / PNG / WebP 图片或 MP4 / WebM 视频。');
          return;
        }
        if (file.size > 64 * 1024 * 1024) {
          setWpMsg(target, uiEn() ? 'File too large (max 64 MB).' : '文件过大（上限 64 MB）。');
          return;
        }
        setWpMsg(target, uiEn() ? ('Uploading ' + file.name + '…') : ('正在应用 ' + file.name + '…'));
        var u = '/api/settings/wallpaper/upload?target=' + encodeURIComponent(target) +
          '&ext=' + encodeURIComponent(ext) + '&name=' + encodeURIComponent(file.name);
        fetch(u, { method: 'POST', headers: { 'Content-Type': file.type || 'application/octet-stream' }, body: file })
          .then(function (r) {
            return r.json().then(function (j) {
              if (!r.ok) throw new Error((j && j.error) || ('HTTP ' + r.status));
              return j;
            });
          })
          .then(function (j) {
            if (j && j.prefs) S.wpPrefs = j.prefs;
            if (j && j.spec) applyWallpaperTarget(target, j.spec, { fromUser: true });
            setWpMsg(target, uiEn() ? ('Wallpaper updated: ' + file.name) : ('壁纸已更换：' + file.name));
          })
          .catch(function (e) {
            setWpMsg(target, (uiEn() ? 'Upload failed: ' : '上传失败：') + e.message);
          });
      });
    }
    wireWpUpload('wp-file-portal-quick', 'portal');
    wireWpUpload('wp-file-portal', 'portal');
    wireWpUpload('wp-file-console', 'console');
  }

  function isMobileDevice() {
    try {
      return !!(window.matchMedia && window.matchMedia('(max-width: 900px), (pointer: coarse)').matches);
    } catch (e) { return false; }
  }
  function startWallpapers() {
    if (startWallpapers.done) return;
    startWallpapers.done = true;
    if (isMobileDevice()) {
      /* V4.8.0: 移动端禁用双视频交叉淡入淡出与 180ms 强制 play 轮询，彻底消除壁纸反复切换闪烁 */
      ['wp-vid-b', 'main-vid-b'].forEach(function (id) {
        var v = $(id); if (v) { try { v.pause(); } catch (e) {} v.hidden = true; v.style.opacity = '0'; }
      });
      ['wp-vid-a', 'main-vid-a'].forEach(function (id) {
        var v = $(id); if (v) { v.loop = true; v.style.transition = 'none'; v.style.opacity = '1'; try { v.pause(); } catch (e) {} }
      });
      return;
    }
    S.loopers.portal = makeLooper('wp-vid-a', 'wp-vid-b', 0.45, function () { return !$('view-app').classList.contains('active'); });
    S.loopers.main = makeLooper('main-vid-a', 'main-vid-b', 0.65, function () { return $('view-app').classList.contains('active'); });
    syncVideoFocus();
  }

  function syncVideoFocus() {
    Object.keys(S.loopers).forEach(function (k) { var l = S.loopers[k]; if (l && l.sync) l.sync(); });
    /* V4.6.3：切回引导页时强制续播水母/火核源视频，避免停在纯黑帧后被 mix-blend-mode:screen 融成透明 */
    var pv = $('view-portal');
    if (pv && pv.classList.contains('active')) {
      $$('#view-portal .jelly-actor video, #view-portal .orb-mesh-actor video, #view-portal .orb-fire-actor video').forEach(function (v) {
        try { var p = v.play && v.play(); if (p && p.catch) p.catch(function () {}); } catch (err) {}
      });
      portalTick(Date.now() / 1000);
    }
  }

  /* ---------------- V4.8.19 CSP-safe Minimal Dark Mode & Smooth Scroll ---------------- */
  function applyMinimalDark(on, persist) {
    var enabled = !!on;
    document.body.classList.toggle('minimal-dark', enabled);
    var bm = $('btn-minimal-mode');
    if (bm) {
      bm.innerHTML = '<span class="mode-dot" aria-hidden="true"></span>' + (uiEn() ? (enabled ? 'Wallpaper' : 'Obsidian') : (enabled ? '空间壁纸' : '极简暗黑'));
      bm.classList.toggle('active', enabled);
    }
    ['main-vid-a', 'main-vid-b'].forEach(function (id) {
      var v = $(id);
      if (!v) return;
      try {
        if (enabled) { if (v.pause) v.pause(); }
        else { var p = v.play && v.play(); if (p && p.catch) p.catch(function () {}); }
      } catch (err) {}
    });
    if (persist) {
      try { localStorage.setItem('atlas_minimal_dark', enabled ? '1' : '0'); } catch (e) {}
    }
    syncTvTheme();
  }
  function toggleMinimalDark() {
    applyMinimalDark(!document.body.classList.contains('minimal-dark'), true);
  }
  function scrollAppTo(targetId) {
    var app = $('view-app');
    if (!app) return;
    if (!app.classList.contains('active')) enterConsole('main');
    if (S.sub === 'settings') setSub('main');
    if (!targetId) {
      app.scrollTo({ top: 0, behavior: 'smooth' });
      syncScrollNav(0);
      return;
    }
    var el = $(targetId);
    if (!el) return;
    var top = Math.max(0, el.offsetTop - 68);
    app.scrollTo({ top: top, behavior: 'smooth' });
    syncScrollNav(top);
  }
  function syncScrollNav(scrollTop) {
    var ribbon = document.querySelector('#view-app .top-ribbon');
    if (ribbon) ribbon.classList.toggle('is-scrolled', scrollTop > 14);
    if (S.sub === 'settings') return;
    var intel = $('intel-section');
    var bDesk = $('nav-btn-desk'), bIntel = $('nav-btn-intel');
    if (!intel || !bDesk || !bIntel) return;
    var inIntel = scrollTop >= Math.max(220, intel.offsetTop - 160);
    bDesk.classList.toggle('active', !inIntel);
    bIntel.classList.toggle('active', inIntel);
  }

  /* ---------------- events / actions ---------------- */
  function loadVerifyLedger() {
    var urls = ['../verify/ledger.json', '/verify/ledger.json'];
    function tryNext(idx) {
      if (idx >= urls.length) return Promise.resolve(null);
      return fetch(urls[idx] + '?v=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .catch(function () { return tryNext(idx + 1); });
    }
    tryNext(0).then(function (data) {
      if (!data) return;
      S.verifyLedger = data;
      renderVerifyLedger(data);
    });
  }
  function renderVerifyLedger(data) {
    if (!data) return;
    var tr = data.track || {}, ops = data.ops_health || {};
    var isEn = uiEn();
    var cDone = Number(tr.closed_trades_completed || 0), cTgt = Math.max(1, Number(tr.closed_trades_target || 50));
    var dDone = Number(tr.freeze_days_elapsed || 1), dTgt = Math.max(1, Number(tr.freeze_days_target || 90));
    if ($('vfy-status-badge')) {
      $('vfy-status-badge').textContent = isEn
        ? ('FREEZE ACTIVE · Day ' + dDone + ' / ' + dTgt)
        : ('冻结验证中 · 第 ' + dDone + ' / ' + dTgt + ' 天');
    }
    if ($('vfy-prog-nums')) {
      $('vfy-prog-nums').textContent = isEn
        ? (cDone + ' / ' + cTgt + ' trades · Day ' + dDone + ' / ' + dTgt + ' · Next ' + (tr.next_scheduled_update_utc || '2027-01-07'))
        : (cDone + ' / ' + cTgt + ' 笔 · 第 ' + dDone + ' / ' + dTgt + ' 天 · 下期 ' + (tr.next_scheduled_update_utc || '2027-01-07'));
    }
    if ($('vfy-svg-days')) $('vfy-svg-days').setAttribute('width', String(Math.max(14, Math.min(1000, Math.round((dDone / dTgt) * 1000)))));
    if ($('vfy-svg-trades')) $('vfy-svg-trades').setAttribute('width', String(cDone > 0 ? Math.max(12, Math.min(1000, Math.round((cDone / cTgt) * 1000))) : 0));
    if ($('vfy-k-canary')) $('vfy-k-canary').textContent = Number(ops.preflight_canary_pass_rate_pct || 100).toFixed(1) + '%';
    if ($('vfy-k-canary-sub')) $('vfy-k-canary-sub').textContent = isEn ? (ops.preflight_canary_detail || '4/4 checks · 3/3 tracks') : '4/4 校验 · 3/3 轨道';
    if ($('vfy-k-stop')) $('vfy-k-stop').textContent = Number(ops.stop_loss_coverage_pct || 100).toFixed(1) + '%';
    if ($('vfy-k-chain')) $('vfy-k-chain').textContent = isEn ? (ops.audit_chain_status || 'VERIFIED') : '校验完整';
    if ($('vfy-k-replay')) $('vfy-k-replay').textContent = ops.replay_match_rate_pct == null ? (isEn ? 'Pending #1' : '待首笔') : Number(ops.replay_match_rate_pct).toFixed(1) + '%';
    if ($('vfy-k-ret')) {
      var rv = Number(ops.cumulative_return_pct || 0);
      $('vfy-k-ret').textContent = (rv > 0 ? '+' : '') + rv.toFixed(2) + '%';
      $('vfy-k-ret').className = rv > 0 ? 'teal' : (rv < 0 ? 'coral' : '');
    }
    if ($('vfy-k-dd')) $('vfy-k-dd').textContent = Number(ops.max_drawdown_pct || 0).toFixed(2) + '%';
    if ($('vfy-rule-hash')) $('vfy-rule-hash').textContent = tr.ruleset_sha256 || '—';
    if ($('vfy-abl-hash')) $('vfy-abl-hash').textContent = tr.ablation_result_sha256 || '—';
    if ($('vfy-trades-badge')) $('vfy-trades-badge').textContent = cDone + ' / ' + cTgt + (isEn ? ' TRADES' : ' 笔');

    var mb = $('vfy-manifest-body');
    if (mb && Array.isArray(data.ruleset_manifest)) {
      mb.innerHTML = data.ruleset_manifest.map(function (m) {
        return '<tr><td><code>' + esc(m.path) + '</code></td><td class="vfy-hash-td">' + esc(m.sha256) + '</td></tr>';
      }).join('');
    }
    var rb = $('vfy-reports-box');
    if (rb && Array.isArray(data.biweekly_reports)) {
      rb.innerHTML = data.biweekly_reports.map(function (r) {
        var title = isEn ? r.title_en : r.title_zh;
        var summary = isEn ? r.summary_en : r.summary_zh;
        var chips = (isEn ? r.metrics_en : r.metrics_zh) || [];
        var tagTxt = isEn ? (r.tag || 'BI-WEEKLY') : (String(r.tag || '') === 'PRE-REGISTRATION BASELINE' ? '预注册起跑基线' : (r.tag || '双周报告'));
        return '<div class="vfy-rep-item"><div class="vfy-rep-top"><span class="badge gold">' + esc(r.issue) + '</span><span class="badge teal">' + esc(tagTxt) + '</span><span>' + esc(r.date_utc) + '</span></div>' +
          '<h4>' + esc(title) + '</h4><p>' + esc(summary) + '</p>' +
          '<div class="vfy-rep-chips">' + chips.map(function (c) { return '<span class="vfy-rep-chip">' + esc(c) + '</span>'; }).join('') + '</div></div>';
      }).join('');
    }
    var tb = $('vfy-trades-body'), emp = $('vfy-trades-empty');
    var rows = Array.isArray(data.forward_trades) ? data.forward_trades : [];
    if (tb && emp) {
      if (!rows.length) { tb.innerHTML = ''; emp.hidden = false; }
      else {
        emp.hidden = true;
        tb.innerHTML = rows.map(function (t) {
          var retV = Number(t.return_pct || 0), rV = Number(t.realized_r || 0);
          var cls = retV > 0 ? 'teal' : (retV < 0 ? 'coral' : '');
          return '<tr><td class="mono">#' + esc(t.seq) + '</td><td class="mono">' + esc(t.date_utc) + '</td><td>' + esc(t.asset_class) + '</td>' +
            '<td class="mono">' + Number(t.stop_distance_pct || 0).toFixed(2) + '%</td>' +
            '<td class="mono ' + cls + '">' + (rV > 0 ? '+' : '') + rV.toFixed(2) + 'R</td>' +
            '<td class="mono ' + cls + '">' + (retV > 0 ? '+' : '') + retV.toFixed(2) + '%</td>' +
            '<td class="mono ' + (t.replay_match ? 'teal' : 'coral') + '">' + (t.replay_match ? 'MATCH' : 'DRIFT') + '</td>' +
            '<td><code>' + esc(t.audit_sha256_prefix || '—') + '</code></td></tr>';
        }).join('');
      }
    }
  }
  function setSub(sub) {
    var isSet = sub === 'settings';
    var isVfy = sub === 'verify';
    S.sub = isSet ? 'settings' : (isVfy ? 'verify' : 'main');
    $('view-portal').classList.toggle('view-portal-active', false);
    $('view-app').classList.add('active');
    var targetId = isSet ? 'sub-settings' : (isVfy ? 'sub-verify' : 'sub-main');
    $$('.subpage').forEach(function (p) { p.classList.toggle('active', p.id === targetId); });
    if ($('nav-btn-desk')) $('nav-btn-desk').classList.toggle('active', !isSet && !isVfy);
    if ($('nav-btn-intel')) $('nav-btn-intel').classList.toggle('active', false);
    if ($('nav-btn-settings')) $('nav-btn-settings').classList.toggle('active', isSet);
    if ($('nav-btn-verify')) $('nav-btn-verify').classList.toggle('active', isVfy);
    if (isSet || isVfy) {
      var app = $('view-app'); if (app) app.scrollTo({ top: 0, behavior: 'auto' });
      if (isSet) loadSettingsSuite();
      if (isVfy) loadVerifyLedger();
    } else {
      var redraw = function () {
        resizeTvCharts(); drawKline(); drawIdx(); renderDeskSectors(); renderPulseBanner();
        renderIntelExplain(); renderNews(); renderIntel();
        renderRuntime(); drawHeartbeat(); renderAnalyticsTier();
      };
      requestAnimationFrame(redraw);
      setTimeout(redraw, 65);
      if (sub === 'intel') setTimeout(function () { scrollAppTo('intel-section'); }, 40);
    }
    syncVideoFocus();
  }
  function enterConsole(sub, opts) {
    var app = $('view-app'), veil = $('warp-veil');
    if (app.classList.contains('active')) { setSub(sub || 'main'); return; }
    /* 带控制台 hash 首屏直出：boot 脚本已把 view-portal 隐藏，这里不播放转场，直接落位 */
    if (document.documentElement.classList.contains('boot-console')) {
      document.documentElement.classList.remove('boot-console');
      $('view-portal').classList.remove('active', 'view-portal-active', 'exiting-portal');
      app.classList.add('active');
      app.style.transition = ''; app.style.opacity = ''; app.style.transform = ''; app.style.filter = '';
      setSub(sub || 'main');
      syncVideoFocus();
      if (opts && opts.sym) pickSym(opts.sym);
      return;
    }
    veil.classList.add('flash');
    var portal = $('view-portal');
    portal.classList.add('exiting-portal');
    setTimeout(function () { portal.classList.remove('active', 'exiting-portal'); }, 520);
    app.classList.add('active');
    app.style.transform = 'scale(1.08)';
    app.style.filter = 'blur(12px)';
    app.style.opacity = '0';
    setTimeout(function () {
      app.style.transition = 'transform .62s cubic-bezier(.22,.8,.24,1), filter .62s ease, opacity .5s ease';
      app.style.transform = 'scale(1)';
      app.style.filter = 'blur(0)';
      app.style.opacity = '1';
      veil.classList.remove('flash');
    }, 30);
    setTimeout(function () { app.style.transition = ''; }, 900);
    setSub(sub || 'main');
    setTimeout(syncVideoFocus, 560);
    if (opts && opts.sym) pickSym(opts.sym);
  }
  function backToPortal() {
    var app = $('view-app');
    app.style.transition = 'opacity .45s ease, transform .45s ease';
    app.style.opacity = '0'; app.style.transform = 'scale(1.04)';
    setTimeout(function () {
      app.classList.remove('active');
      app.style.transition = ''; app.style.opacity = ''; app.style.transform = '';
      $('view-portal').classList.add('active', 'view-portal-active');
      syncVideoFocus();
      portalTick(Date.now() / 1000);
    }, 430);
  }
  function pickSym(sym, scrollTop) {
    var key = normSym(sym);
    var c = S.contracts.filter(function (x) { return x.sym === sym || x.pair === sym || x.sym === key || normSym(x.pair) === key; })[0];
    if (!c) return;
    if (S.selected !== c.pair) { S.kOffset = 0; S.hover = null; S.hoverY = null; }
    S.selected = c.pair;
    renderAll();
    drawKline(); drawIdx();
    if (scrollTop) scrollAppTo(null);
    if (!S.ws[c.pair]) loadWorkspace(c.pair);
  }
  function jumpFilter(f) {
    S.filter = f;
    enterConsole('main');
    renderAll();
  }

  /* ---------------- portal jelly branches (V4.6.3) ---------------- */
  var ST_TXT = { STANDBY: '恐慌', WATCH_LONG: '盯多', WATCH_SHORT: '盯空', EMA200_BLOCKED: '逆滤', HOLDING: '持仓', COOLDOWN: '冷却' };
  /* V4.6.6：引导页与主控台共用的中文名表 */
  var SYM_CN = {
    BZ: '布伦特原油', CL: 'WTI 原油', NATGAS: '天然气', XAU: '黄金', XAG: '白银',
    BTC: '比特币', ETH: '以太坊', SOL: 'Solana',
    TSLA: '特斯拉', NVDA: '英伟达', GOOGL: '谷歌', AAPL: '苹果', PLTR: 'Palantir', MU: '美光',
    AMD: '超微', MRVL: '迈威尔', INTC: '英特尔', MSTR: '微策略', AMZN: '亚马逊', META: 'Meta',
    SKHY: 'SK 海力士', HYUNDAI: '现代汽车', TENCENT: '腾讯', MEITUAN: '美团', NAVER: 'Naver', TEM: 'Tempus AI',
    ANT: 'Anthropic', OPENAI: 'OpenAI', CRWV: 'CoreWeave', AVGO: '博通',
    NBIS: 'Nebius AI 云', ORCL: '甲骨文', MINIMAX: 'MiniMax',
    MAVER: 'Maverick', SNDK: '闪迪', SPCX: 'SpaceX 概念', QQQ: '纳指 100', SPY: '标普 500', RIOT: 'Riot'
  };
  var SYM_EN = {
    BZ: 'Brent Oil', CL: 'WTI Oil', NATGAS: 'NatGas', XAU: 'Gold', XAG: 'Silver',
    BTC: 'Bitcoin', ETH: 'Ethereum', SOL: 'Solana', DOGE: 'Dogecoin', BNB: 'BNB', PEPE: 'Pepe',
    TSLA: 'Tesla', NVDA: 'NVIDIA', GOOGL: 'Alphabet', AAPL: 'Apple', PLTR: 'Palantir', MU: 'Micron',
    AMD: 'AMD', MRVL: 'Marvell', INTC: 'Intel', MSTR: 'Strategy', AMZN: 'Amazon', META: 'Meta',
    SKHY: 'SK Hynix', HYUNDAI: 'Hyundai', TENCENT: 'Tencent', MEITUAN: 'Meituan', NAVER: 'Naver', TEM: 'Tempus AI',
    ANT: 'Anthropic', OPENAI: 'OpenAI', CRWV: 'CoreWeave', AVGO: 'Broadcom',
    NBIS: 'Nebius AI', ORCL: 'Oracle', MINIMAX: 'MiniMax',
    MAVER: 'Maverick', SNDK: 'SanDisk', SPCX: 'SpaceX', QQQ: 'Nasdaq 100', SPY: 'S&P 500', RIOT: 'Riot'
  };
  function cnOf(sym) {
    var k = String(sym || '').toUpperCase();
    if (uiEn()) return SYM_EN[k] || (k + ' Perp');
    return SYM_CN[k] || (k + ' 合约');
  }
  function famOf(c) {
    if (!c) return 'equity';
    if (c.fam) return c.fam;
    var s = String(c.sym || c.pair || '').toUpperCase();
    if (s === 'XAU' || s === 'XAG') return 'gold';
    if (s === 'BZ' || s === 'CL' || s === 'NATGAS') return 'oil';
    if (/^(BTC|ETH|SOL)/.test(s)) return 'crypto';
    return 'equity';
  }
  var BRANCH_META = {
    CONTRACTS: { idx: 0, title: '合约星图', titleEn: 'Contract Radar', sub: '全盘合约全息神经弧阵', subEn: '31-Contract Holographic Neural Arc', cls: 'cyan', stage: null },
    ALL: { idx: 0, title: '合约星图', titleEn: 'Contract Radar', sub: '全盘合约全息神经弧阵', subEn: '31-Contract Holographic Neural Arc', cls: 'cyan', stage: null },
    HOLDING: { idx: 0, title: '实盘在仓', titleEn: 'Open Positions', sub: '当前实盘持仓合约', subEn: 'Active Open Positions', cls: 'gold', stage: ST.H },
    WATCH_LONG: { idx: 0, title: '盯多通道', titleEn: 'Watch Long', sub: '4h EMA200 顺势多头', subEn: '4h EMA200 Uptrend Watch', cls: 'cyan', stage: ST.L },
    WATCH_SHORT: { idx: 0, title: '盯空通道', titleEn: 'Watch Short', sub: '4h EMA200 顺势空头', subEn: '4h EMA200 Downtrend Watch', cls: 'coral', stage: ST.S },
    EMA200_BLOCKED: { idx: 0, title: '逆势过滤', titleEn: 'Counter-Trend Blocked', sub: '4h 均线压制拦截', subEn: 'Blocked by 4h EMA200 Gate', cls: 'gold', stage: ST.B },
    STANDBY: { idx: 0, title: '恐慌基准', titleEn: 'Benchmark', sub: '大盘风向对照基准', subEn: 'Macro Index Benchmarks', cls: 'ice', stage: ST.F },
    NEWS: { idx: 1, title: '新闻与催化', titleEn: 'News & Catalysts', sub: '实时快讯与催化门禁', subEn: 'Live Headlines & Catalyst VETO', cls: 'ice', stage: null },
    RUNTIME: { idx: 2, title: '运行态与算力', titleEn: 'Runtime & Load', sub: '4核负载 · 心跳 · 数据源', subEn: '4-Core CPU · Heartbeat · Feeds', cls: 'teal', stage: null },
    SCHEDULE: { idx: 3, title: '财报与日程', titleEn: 'Earnings & Macro', sub: '美股 ±24h 保护与宏观', subEn: 'US ±24h Earnings Guard & Macro', cls: 'gold', stage: null },
    ACCOUNT: { idx: 4, title: '账户与在仓', titleEn: 'Account & Risk', sub: '净值 · 持仓槽 · 战绩', subEn: 'Equity · Slots · PnL Ledger', cls: 'gold', stage: null }
  };
  function gapOf(c) { var g = nv(c && c.gap); return g == null ? null : g; }
  function stageRows(stage, cls) {
    var list = (S.contracts || []).filter(function (c) { return c.stage === stage; });
    list.sort(function (a, b) { var ga = gapOf(a), gb = gapOf(b); return Math.abs(ga == null ? 99 : ga) - Math.abs(gb == null ? 99 : gb); });
    if (!list.length) return '<div class="jb-empty">当前没有该分组的合约</div>';
    return list.map(function (c) {
      var g = gapOf(c);
      return '<button class="jb-row" data-on="pickBranch|' + esc(c.pair) + '">' +
        '<b>' + esc(c.sym) + '</b><em>' + esc(ST_TXT[stage] || '') + '</em>' +
        '<span class="' + cls + '">' + (g == null ? '—' : pct(g)) + '</span></button>';
    }).join('');
  }
  function benchRows() {
    return ['QQQ', 'SPY'].map(function (k) {
      var b = BENCH[k];
      var c = (S.contracts || []).filter(function (x) { return x.pair === b.pair; })[0] || {};
      var g = gapOf(c);
      return '<button class="jb-row" data-on="pickBranch|' + esc(b.pair) + '">' +
        '<b>' + esc(b.name) + '</b><em>' + esc(ST_TXT[c.stage] || '基准') + '</em>' +
        '<span class="ice">' + (c.price == null ? '—' : fmt(c.price, 2)) + (g == null ? '' : ' · ' + pct(g)) + '</span></button>';
    }).join('');
  }
  function accountRows() {
    var eq = equity(), pos = positions(), al = activeAlerts();
    var out = '<div class="jb-kv"><span>账户净值</span><strong>' + (eq == null ? '—' : '$' + money(eq) + ' USDT') + '</strong></div>';
    out += '<div class="jb-kv"><span>实盘持仓</span><strong>' + pos.length + ' 笔</strong></div>';
    if (pos.length) {
      pos.forEach(function (p) {
        var entry = entryFor(p.pair);
        var stop = p.exchange_stop_price != null ? p.exchange_stop_price : stopFor(p.pair);
        out += '<div class="jb-pos"><b>' + esc(p.symbol) + '</b><em class="' + (p.direction === 'SHORT' ? 'coral' : 'cyan') + '">' +
          esc(p.direction === 'SHORT' ? '空' : '多') + ' ' + qfmt(Math.abs(nv(p.quantity) || 0)) + '</em>' +
          '<span>入场 ' + (entry == null ? '—' : fmt(entry, 2)) + ' · 止损 ' + (stop == null ? '—' : fmt(stop, 2)) + '</span></div>';
      });
    } else {
      out += '<div class="jb-empty">当前空仓待命</div>';
    }
    out += '<div class="jb-kv"><span>活跃告警</span><strong>' + (al.length ? al.length + ' 条' : '0') + '</strong></div>';
    al.slice(0, 3).forEach(function (e) {
      out += '<div class="jb-alert">' + esc(e.code || '') + ' · ' + esc(String(e.current_state || '').toUpperCase()) + '</div>';
    });
    return out;
  }
  function renderJellyBranch() {
    var box = $('jelly-branch'), card = $('jb-card'), body = $('jb-body'), foot = $('jb-foot'), title = $('jb-title');
    if (!box || !card) return;
    var kind = S.branch;
    if (!kind) { box.hidden = true; box.classList.remove('on'); return; }
    var meta = BRANCH_META[kind] || BRANCH_META.ACCOUNT;
    if (title) title.textContent = meta.title;
    if (kind === 'ACCOUNT') {
      body.innerHTML = accountRows();
      foot.innerHTML = '<button class="jb-enter" data-on="enterConsoleBranch">进入主控制台 →</button>';
    } else if (kind === 'STANDBY') {
      body.innerHTML = benchRows();
      foot.innerHTML = '<span class="jb-hint">点击基准合约进入主控制台并选中</span>';
    } else {
      body.innerHTML = stageRows(meta.stage, meta.cls);
      foot.innerHTML = '<span class="jb-hint">点击合约进入主控制台并选中该 K 线</span>';
    }
    box.hidden = false;
    var act = $('jn-' + meta.idx);
    var r = act ? act.getBoundingClientRect() : null;
    var vw = window.innerWidth, vh = window.innerHeight;
    var cw = card.offsetWidth || 300, ch = card.offsetHeight || 240;
    var cx = r ? r.left + r.width / 2 : vw * 0.5;
    var cy = r ? r.top + r.height / 2 : vh * 0.5;
    var dist = (r ? r.width : 160) / 2 + 46;
    var right = cx + dist + cw < vw - 16;
    var leftPx = right ? cx + dist : cx - dist - cw;
    leftPx = CLAMP(leftPx, 16, Math.max(16, vw - cw - 16));
    var topPx = CLAMP(cy - ch / 2, 72, Math.max(72, vh - ch - 96));
    card.style.left = Math.round(leftPx) + 'px';
    card.style.top = Math.round(topPx) + 'px';
    var link = $('jb-connector');
    if (link) {
      var toX = right ? leftPx : leftPx + cw;
      var toY = topPx + Math.min(ch / 2, Math.max(20, cy - topPx));
      var dx = toX - cx, dy = toY - cy;
      var len = Math.max(14, Math.sqrt(dx * dx + dy * dy) - 12);
      var ang = Math.atan2(dy, dx) * 180 / Math.PI;
      link.style.left = Math.round(cx) + 'px';
      link.style.top = Math.round(cy) + 'px';
      link.style.width = Math.round(len) + 'px';
      link.style.transform = 'rotate(' + ang.toFixed(1) + 'deg)';
      link.style.opacity = '1';
    }
    void card.offsetWidth;
    box.classList.add('on');
  }
  function _fanDebounced(ms) {
    if (!isMobileDevice()) return false;
    var now = Date.now();
    if (S._touchOrigin && S._touchOrigin.moved && now - S._touchOrigin.at < 700) return true;
    if (S.fanLockUntil && now < S.fanLockUntil) return true;
    S.fanLockUntil = now + (ms || 520);
    return false;
  }
  function toggleJellyBranch(kind) {
    /* V4.9.6：移动端 520ms 强防抖 + 拖动误触拦截，杜绝点开瞬间二次触发或回弹闪退 */
    if (!kind || _fanDebounced(520)) return;
    if (S.fan === kind) { closeFan(); return; }
    openFan(kind);
  }
  function closeJellyBranch() {
    if (isMobileDevice() && S.fan && _fanDebounced(360)) return;
    if (closeFan()) return;
    if (!S.branch) return;
    S.branch = null;
    renderJellyBranch();
  }
  function pickBranch(pair) {
    var c = (S.contracts || []).filter(function (x) { return x.pair === pair; })[0];
    var sym = c ? (c.sym || String(pair).split('/')[0]) : String(pair).split('/')[0];
    S.branch = null;
    renderJellyBranch();
    enterConsole('main', { sym: sym });
  }


  /* ---------------- V4.7.2 5 维全息弧形星图（月光银白零割裂 · 宽舒大弧） ---------------- */
  var FAN_PALETTE = { cyan: '#dde8f4', coral: '#e4beb8', gold: '#eae0c8', ice: '#e6ebf4', teal: '#cfe2dc' };
  function fanIsContractMode(kind) {
    return kind === 'CONTRACTS' || kind === 'ALL' || kind === 'HOLDING' ||
      kind === 'WATCH_LONG' || kind === 'WATCH_SHORT' || kind === 'EMA200_BLOCKED' || kind === 'STANDBY';
  }
  function entryStrategyLabel(c) {
    if (!c) return '唐奇安 4h 突破';
    var sym = String(c.sym || '').toUpperCase();
    if (sym === 'QQQ' || sym === 'SPY') return '美股恐慌均值回归 (us-stress)';
    var fam = famOf(c);
    var isEn = uiEn();
    if (fam === 'gold' || fam === 'oil') return isEn ? 'Donchian 4h Trend Breakout (Long-Only)' : '唐奇安 4h 顺势突破（仅多）';
    var down = (c.stage === ST.S) || (c.dir < 0) || (isNum(c.price) && isNum(c.ema200) && c.price < c.ema200);
    if (isEn) return down ? 'Donchian 4h Breakdown + Rally Short' : 'Donchian 4h Breakout + Pullback Long';
    return down ? '唐奇安 4h 突破 + 反抽遇阻空' : '唐奇安 4h 突破 + 回踩企稳多';
  }
  function exitPolicyLabel(pair) {
    var polMap = (S.status && S.status.holding_exit_policies) || {};
    var rawPol = polMap[pair] || '';
    var isEn = uiEn();
    if (rawPol === 'native-quote-target-v1') return isEn ? 'Dynamic Quote Target' : '动态目标止盈';
    if (rawPol === 'net-postfill-structure-v1') return isEn ? 'Post-Fill Structure Stop' : '成交后净结构止损';
    if (rawPol === 'full-formation-initial-stop-v1') return isEn ? 'Full-Formation Initial Stop' : '完整形态结构止损';
    return isEn ? 'Standard Structure Stop + Audit' : '标准结构止损 + 定时复核';
  }
  function fanRows(kind) {
    var isEn = uiEn();
    if (fanIsContractMode(kind)) {
      var list = (S.contracts || []).slice();
      if (kind !== 'CONTRACTS' && kind !== 'ALL') {
        var meta = BRANCH_META[kind];
        if (meta && meta.stage) list = list.filter(function (c) { return c.stage === meta.stage; });
      }
      list.sort(function (a, b) {
        if (a.stage === ST.H && b.stage !== ST.H) return -1;
        if (b.stage === ST.H && a.stage !== ST.H) return 1;
        return Math.abs(gapOf(a) == null ? 99 : gapOf(a)) - Math.abs(gapOf(b) == null ? 99 : gapOf(b));
      });
      return list.slice(0, 30).map(function (c) {
        var cls = c.stage === ST.H ? 'gold' : (c.stage === ST.S ? 'coral' : (c.stage === ST.B ? 'gold' : (c.stage === ST.F ? 'ice' : 'cyan')));
        return {
          mode: 'contract', id: c.pair, pair: c.pair, sym: c.sym, name: cnOf(c.sym),
          title: c.sym + ' · ' + cnOf(c.sym),
          sub: (isNum(c.price) ? fmt(c.price, 2) + ' U' : '—') + ' · ' + (c.stage === ST.H ? (isEn ? 'Open Position' : '实盘在仓') : ((isEn ? 'To Trigger ' : '距触发 ') + (c.gap == null ? '—' : pct(c.gap)))),
          price: c.price, gap: gapOf(c), cls: cls, raw: c
        };
      });
    }
    if (kind === 'NEWS') {
      var groups = newsEventsFor('all', '');
      if (!groups.length) groups = ((S.news && S.news.events) || []).slice(0, 8);
      return groups.slice(0, 8).map(function (g, i) {
        var rec = (g.records || [])[0] || {};
        var txt = recordText(rec) || '实时新闻记录';
        var vetoed = /VETO/i.test(JSON.stringify(g.mappings || []));
        var when = rel(rec.published_at || rec.available_at || rec.received_at);
        var maps = (g.mappings || []).map(function (m) { return m && (m.symbol || m.pair); }).filter(Boolean);
        return {
          mode: 'news', id: 'news-' + i, cls: vetoed ? 'coral' : 'ice',
          title: txt.length > 34 ? txt.slice(0, 34) + '…' : txt,
          sub: (rec.source || 'news') + ' · ' + (when || '最近') + (vetoed ? ' · VETO' : ' · PASS'),
          fullTitle: txt, excerpt: rec.excerpt || '', source: rec.source || 'unknown',
          when: when || '—', status: rec.status || 'observed', vetoed: vetoed, maps: maps
        };
      });
    }
    if (kind === 'RUNTIME') {
      var hm = hostMetrics(), s = svc(), ct = (S.status && S.status.collection_timing) || {};
      var shRows = (S.status && S.status.source_health && S.status.source_health.rows) || [];
      var badSrc = shRows.filter(function (r) { return r && !/SUCCESS/i.test(String(r.state || '')); }).length;
      var al = activeAlerts();
      var vals = S.latency.length ? S.latency : (Array.isArray(ct.recent_loop_ms) ? ct.recent_loop_ms : []);
      var avgMs = vals.length ? vals.reduce(function (a, b) { return a + b; }, 0) / vals.length : ct.total_ms;
      return [
        { mode: 'runtime', id: 'rt-owner', cls: (hm.owner_cpu_pct || 0) >= 85 ? 'coral' : ((hm.owner_cpu_pct || 0) >= 70 ? 'gold' : 'teal'),
          title: '交易主进程 CPU', sub: (isNum(hm.owner_cpu_pct) ? hm.owner_cpu_pct.toFixed(1) + '%' : '—') + ' · PID ' + (hm.owner_pid || s.MainPID || '—'), metric: 'owner' },
        { mode: 'runtime', id: 'rt-worker', cls: hm.worker_pid ? 'cyan' : 'ice',
          title: '研究 spawn 子进程', sub: hm.worker_pid ? ((isNum(hm.worker_cpu_pct) ? hm.worker_cpu_pct.toFixed(1) + '%' : '运行中') + ' · PID ' + hm.worker_pid) : '独立核待命', metric: 'worker' },
        { mode: 'runtime', id: 'rt-cores', cls: (hm.cpu_total_pct || 0) >= 80 ? 'coral' : 'teal',
          title: '服务器 4 核负载', sub: '总占用 ' + (isNum(hm.cpu_total_pct) ? Math.round(hm.cpu_total_pct) + '%' : '—') + ' · 4 核并行', metric: 'cores' },
        { mode: 'runtime', id: 'rt-loop', cls: (avgMs || 0) > 8000 ? 'gold' : 'cyan',
          title: '决策循环心跳耗时', sub: '最新 ' + (isNum(ct.total_ms) ? (ct.total_ms / 1000).toFixed(2) + 's' : '—') + ' · 均值 ' + (isNum(avgMs) ? (avgMs / 1000).toFixed(1) + 's' : '—'), metric: 'loop' },
        { mode: 'runtime', id: 'rt-mem', cls: (hm.mem_used_pct || 0) >= 85 ? 'coral' : 'ice',
          title: '服务器内存与负载', sub: (isNum(hm.mem_used_pct) ? Math.round(hm.mem_used_pct) + '%' : '—') + ' · load ' + (isNum(hm.load_1m) ? hm.load_1m.toFixed(2) : '—'), metric: 'mem' },
        { mode: 'runtime', id: 'rt-sources', cls: badSrc ? 'gold' : 'teal',
          title: '10 大数据源健康', sub: (shRows.length - badSrc) + '/' + shRows.length + ' 正常' + (badSrc ? ' · ' + badSrc + ' 项降级/限频' : ''), metric: 'sources' },
        { mode: 'runtime', id: 'rt-alerts', cls: al.length ? 'coral' : 'teal',
          title: '系统告警与自愈', sub: al.length ? (al.length + ' 条活跃告警') : ('0 活跃 · ' + resolved24h().length + ' 起已自愈'), metric: 'alerts' }
      ];
    }
    if (kind === 'SCHEDULE') {
      var now = Date.now(), out = [];
      var cal = (S.news && S.news.calendar) || [];
      var earnMap = {};
      cal.forEach(function (c) {
        if (!c || !c.symbol) return;
        var ev = String(c.event_type || '');
        if (!/earnings/i.test(ev) && ev !== 'issuer_earnings_event') return;
        var d = dateOf(c.scheduled_at || c.event_date || c.start_date);
        if (!d || d.getTime() < now - 86400000) return;
        var sym = String(c.symbol).split('.')[0].replace(/USDT$/i, '').toUpperCase();
        if (!earnMap[sym] || d < earnMap[sym]) earnMap[sym] = d;
      });
      Object.keys(earnMap).forEach(function (sym) {
        var d = earnMap[sym];
        var dd = Math.max(0, Math.round((d - now) / 86400000));
        out.push({ mode: 'schedule', id: 'earn-' + sym, cls: dd <= 2 ? 'coral' : 'gold', sym: sym,
          title: sym + ' · ' + cnOf(sym) + ' 财报', sub: bjTime(d) + ' · T-' + dd + 'd (±24h)',
          tag: '美股财报保护', date: d, desc: '财报发布前后 ±24 小时自动开启美股入场保护窗口，防范跳空缺口风险。' });
      });
      out.sort(function (a, b) { return a.date - b.date; });
      var macro = [];
      cal.forEach(function (c) {
        if (!c || c.symbol || c.event_type) return;
        var d = dateOf(c.pub_time || c.scheduled_at);
        if (!d || d.getTime() < now - 3600000) return;
        var t = String(c.title || '').replace(/^【[^】]*】/, '').trim();
        macro.push({ mode: 'schedule', id: 'mac-' + macro.length, cls: 'ice',
          title: (t ? t.slice(0, 22) : '宏观数据发布'), sub: bjTime(d) + (isNum(c.star) ? ' · ★' + c.star : ''),
          tag: '宏观事件', date: d, desc: t || '宏观经济日历事件观测。' });
      });
      macro.sort(function (a, b) { return a.date - b.date; });
      return out.slice(0, 5).concat(macro.slice(0, 4));
    }
    if (kind === 'ACCOUNT') {
      var eq = equity(), pos = positions(), rows = [];
      rows.push({ mode: 'account', id: 'acct-summary', cls: 'gold', kind: 'summary',
        title: '账户净值 $' + (eq == null ? '—' : money(eq)),
        sub: pos.length + ' / 5 实盘在仓 · 止损覆盖 ' + stopsCovered() + '/' + pos.length });
      pos.forEach(function (p) {
        var isLong = String(p.direction || '').toUpperCase().indexOf('SHORT') < 0;
        var sym = String(p.pair).split('/')[0];
        var ent = nv(entryFor(p.pair)), mk = nv(p.mark);
        var pnl = (ent && mk) ? ((isLong ? (mk - ent) : (ent - mk)) / ent * 100) : null;
        rows.push({ mode: 'account', id: 'pos-' + p.pair, cls: isLong ? 'teal' : 'coral', kind: 'pos',
          pair: p.pair, sym: sym, pos: p, pnl: pnl, isLong: isLong,
          title: sym + ' · ' + (isLong ? '多单 ' : '空单 ') + qfmt(Math.abs(nv(p.quantity) || 0)),
          sub: '入 ' + (ent != null ? fmt(ent, 2) : '—') + ' · 现 ' + (mk != null ? fmt(mk, 2) : '—') + (pnl != null ? ' · ' + pct(pnl) : '') });
      });
      var closed = ((engine().trade_result_evidence && engine().trade_result_evidence.rows) || []).slice(0, 4);
      closed.forEach(function (tr) {
        if (tr.is_open) return;
        var sym = String(tr.pair || '').split('/')[0];
        var net = nv(tr.net_by_currency && tr.net_by_currency.USDT);
        var cls = net != null ? (net >= 0 ? 'teal' : 'coral') : 'ice';
        rows.push({ mode: 'account', id: 'tr-' + tr.trade_id, cls: cls, kind: 'closed', trade: tr, sym: sym,
          title: '#' + tr.trade_id + ' ' + sym + (net != null ? (' ' + (net >= 0 ? '+' : '') + fmt(net, 2) + 'U') : ' 已结仓'),
          sub: (tr.exit_origin === 'manual_external_close' ? '手动平仓' : '已核销') + ' · ' + bjTime(dateOf(tr.as_of)) });
      });
      return rows;
    }
    return [];
  }
  function fanAnchor(kind) {
    var pfc = $('portal-focus-card');
    if (pfc && !pfc.hidden) {
      var pr = pfc.getBoundingClientRect();
      if (pr.width > 10) return { x: pr.right + 2, y: pr.top + pr.height / 2 };
    }
    var meta = BRANCH_META[kind] || BRANCH_META.CONTRACTS;
    var el = $('jn-' + meta.idx);
    var r = el ? el.getBoundingClientRect() : null;
    return r ? { x: r.left + r.width * 0.88, y: r.top + r.height / 2 } : { x: window.innerWidth * 0.36, y: window.innerHeight * 0.5 };
  }
  function positionArcNodes() {
    var nodes = $$('#portal-fan-host .fan-node');
    var n = nodes.length;
    if (!n) return;
    /* V4.9.6: On mobile (<=900px), use clean CSS horizontal/flex list inside mobile sheet instead of overlapping desktop arc coords */
    if (window.innerWidth <= 900) {
      Array.prototype.forEach.call(nodes, function (el) {
        el.style.left = '';
        el.style.top = '';
      });
      return;
    }
    var W = window.innerWidth, H = window.innerHeight;
    var isDual = n > 12;
    if (!isDual) {
      /* V4.7.2：宽舒大弧扇面——充分铺展纵向 80% 视口并拉大弧度，彻底消除拥挤 */
      var spanDeg = Math.min(68, Math.max(46, 36 + n * 4.2));
      var baseX = W * 0.415;
      var bulgeX = W * 0.095;
      var ry = Math.min(H * 0.415, Math.max(H * 0.34, n * 52));
      Array.prototype.forEach.call(nodes, function (el, i) {
        var frac = n === 1 ? 0.5 : i / (n - 1);
        var ang = (-spanDeg + frac * spanDeg * 2) * Math.PI / 180;
        var x = baseX + Math.cos(ang) * bulgeX;
        var y = H * 0.50 + Math.sin(ang) * ry;
        el.style.left = Math.round(x) + 'px';
        el.style.top = Math.round(y) + 'px';
      });
    } else {
      /* 双同心宽弧扇面（13~22 合约） */
      var innerN = Math.ceil(n / 2);
      var outerN = n - innerN;
      Array.prototype.forEach.call(nodes, function (el, i) {
        var isInner = i < innerN;
        var idx = isInner ? i : (i - innerN);
        var cnt = isInner ? innerN : outerN;
        var frac = cnt === 1 ? 0.5 : idx / (cnt - 1);
        var maxDeg = isInner ? 62 : 66;
        var ang = (-maxDeg + frac * maxDeg * 2) * Math.PI / 180;
        var x = (isInner ? W * 0.395 : W * 0.545) + Math.cos(ang) * (isInner ? W * 0.055 : W * 0.058);
        var y = H * 0.50 + Math.sin(ang) * (isInner ? H * 0.40 : H * 0.42);
        el.style.left = Math.round(x) + 'px';
        el.style.top = Math.round(y) + 'px';
      });
    }
  }
  var FAN_LIVE = [];
  function drawFanThreads() {
    var svg = $('portal-fan-svg');
    if (!svg) return;
    if (window.innerWidth <= 900) {
      svg.innerHTML = '';
      FAN_LIVE = [];
      return;
    }
    var W = window.innerWidth, H = window.innerHeight;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('width', W); svg.setAttribute('height', H);
    svg.innerHTML = '';
    FAN_LIVE = [];
    var ns = 'http://www.w3.org/2000/svg';
    var orb = $('orb-core');
    var focusIdx = BRANCH_META[S.fan] ? BRANCH_META[S.fan].idx : 0;
    var focusJelly = $('jn-' + focusIdx);
    if (orb && focusJelly) {
      /* V4.8.7：直接使用火核(13.5%W)与聚焦水母(24.5%W)的终态锚点坐标，杜绝 520ms 滑行过渡期间读到旧位置画出穿屏斜线 */
      var jlSize = JELLY_SIZE || 160;
      var ox = W * 0.135 + Math.min(58, W * 0.036);
      var oy = H * 0.50;
      var jx = W * 0.245 - jlSize * 0.36;
      var jy = H * 0.50;
      if (jx > ox + 12) {
        var corePath = 'M' + ox.toFixed(1) + ',' + oy.toFixed(1) + ' L' + jx.toFixed(1) + ',' + jy.toFixed(1);
        var cl = document.createElementNS(ns, 'path');
        cl.setAttribute('d', corePath); cl.setAttribute('class', 'fan-core-line');
        svg.appendChild(cl);
        var cdot = document.createElementNS(ns, 'circle');
        cdot.setAttribute('r', '2.8'); cdot.setAttribute('class', 'fan-core-dot');
        var cmv = document.createElementNS(ns, 'animateMotion');
        cmv.setAttribute('dur', '2.2s'); cmv.setAttribute('repeatCount', 'indefinite'); cmv.setAttribute('path', corePath);
        cdot.appendChild(cmv); svg.appendChild(cdot);
      }
    }
    var a = fanAnchor(S.fan);
    var nodes = $$('#portal-fan-host .fan-node');
    var hot = S.fanPick;
    Array.prototype.forEach.call(nodes, function (n, idx) {
      n.style.transform = 'translateY(-50%)';
      var r = n.getBoundingClientRect();
      if (!r.width) return;
      var tx = r.left + 6, ty = r.top + r.height / 2;
      var spanX = tx - a.x;
      var c1x = a.x + spanX * 0.42, c2x = a.x + spanX * 0.68;
      var d = 'M' + a.x.toFixed(1) + ',' + a.y.toFixed(1) +
        ' C' + c1x.toFixed(1) + ',' + a.y.toFixed(1) + ' ' + c2x.toFixed(1) + ',' + ty.toFixed(1) + ' ' + tx.toFixed(1) + ',' + ty.toFixed(1);
      var cls = n.dataset.cls || 'cyan';
      var isHot = n.dataset.id === hot;
      var stroke = FAN_PALETTE[cls] || FAN_PALETTE.cyan;
      var path = document.createElementNS(ns, 'path');
      path.setAttribute('d', d); path.setAttribute('class', 'fan-thread' + (isHot ? ' hot' : ''));
      path.style.stroke = stroke; svg.appendChild(path);
      var flow = document.createElementNS(ns, 'path');
      flow.setAttribute('d', d); flow.setAttribute('class', 'fan-flow' + (isHot ? ' hot' : ''));
      flow.style.stroke = stroke;
      flow.style.animationDuration = (isHot ? '1.6s' : (2.4 + (idx % 5) * 0.35).toFixed(2) + 's');
      flow.style.animationDelay = (-idx * 0.22).toFixed(2) + 's';
      svg.appendChild(flow);
      var dot = document.createElementNS(ns, 'circle');
      dot.setAttribute('r', isHot ? '2.6' : '1.7'); dot.setAttribute('class', 'fan-dot'); dot.style.fill = stroke;
      var mv = document.createElementNS(ns, 'animateMotion');
      mv.setAttribute('dur', (isHot ? '2.0s' : (2.8 + (idx % 6) * 0.4).toFixed(2) + 's'));
      mv.setAttribute('begin', (-idx * 0.32).toFixed(2) + 's'); mv.setAttribute('repeatCount', 'indefinite'); mv.setAttribute('path', d);
      dot.appendChild(mv); svg.appendChild(dot);
      FAN_LIVE.push({
        el: n, path: path, flow: flow, ax: a.x, ay: a.y, bx: tx, by: ty, cx: r.left + r.width * 0.5, cy: ty,
        px: (idx * 1.73) % (Math.PI * 2), py: (idx * 2.41 + 1.1) % (Math.PI * 2),
        fx: 0.58 + (idx % 7) * 0.09, fy: 0.50 + (idx % 5) * 0.11,
        ampx: 2.8 + (idx % 4) * 0.9, ampy: 2.5 + (idx % 3) * 1.0,
        depth: 0.45 + ((idx * 5) % 9) * 0.16,
        ease: 0.055 + ((idx * 3) % 7) * 0.014,
        dx: 0, dy: 0
      });
    });
  }
  function renderFanCard(row) {
    var card = $('portal-detail');
    if (!card) return;
    if (!row) { card.classList.remove('on'); card.hidden = true; return; }
    var btn = $('pd-enter');
    if (row.mode === 'contract') {
      var isEn = uiEn();
      var c = row.raw || {};
      var fam = famOf(c);
      var gate = fam === 'equity'
        ? (isEn ? 'US Session · Equity Window' : 'US 时段 · 美股交易窗')
        : (isEn ? 'Non-Equity · Exempt' : '非美股 · 免检');
      var newsOk = !/BLOCK|VETO|STALE/i.test(String(c.newsState || ''));
      var price = isNum(row.price) ? fmt(row.price, 2) : '—';
      var trig = isNum(c.trigger) ? fmt(c.trigger, 2) : '—';
      var stop = isNum(c.stop) ? fmt(c.stop, 2) : '—';
      var stopW = isNum(c.stopPct) ? c.stopPct.toFixed(2) + '%' : '—';
      var ema = isNum(c.ema200) ? fmt(c.ema200, 2) : '—';
      var trend = isEn
        ? (c.stage === ST.H ? 'Open Position' : (c.stage === ST.S ? 'Watch Short · 4h Down' : (c.stage === ST.B ? '4h EMA200 Blocked' : (c.stage === ST.F ? 'Benchmark' : 'Watch Long · 4h Up'))))
        : (c.stage === ST.H ? '实盘持仓中' : (c.stage === ST.S ? '盯空 · 4h 下行' : (c.stage === ST.B ? '4h EMA200 压制' : (c.stage === ST.F ? '基准观测' : '盯多 · 4h 上行'))));
      $('pd-sym').textContent = row.sym;
      $('pd-name').textContent = row.name;
      $('pd-body').innerHTML =
        '<div class="pd-hero"><div><span class="pd-h-lbl">' + (isEn ? 'Last Price' : '实时价格') + '</span><b class="pd-h-val">' + price + ' <small>USDT</small></b></div>' +
        '<div class="pd-h-right"><span class="pd-pill ' + row.cls + '">' + esc(trend) + '</span>' +
        '<em class="pd-h-gap ' + (row.gap != null && row.gap < 0 ? 'coral' : 'cyan') + '">' + (isEn ? 'To Trigger ' : '距触发 ') + (row.gap == null ? '—' : pct(row.gap)) + '</em></div></div>' +
        '<div class="pd-grid2">' +
          '<div class="pd-kv"><span>' + (isEn ? '4h Trigger' : '4h 触发轨') + '</span><b>' + trig + '</b></div>' +
          '<div class="pd-kv"><span>' + (isEn ? 'Struct Stop' : '结构止损') + '</span><b>' + stop + '</b></div>' +
          '<div class="pd-kv"><span>' + (isEn ? 'Stop Width' : '止损宽度') + '</span><b>' + stopW + '</b></div>' +
          '<div class="pd-kv"><span>4h EMA200</span><b>' + ema + '</b></div>' +
        '</div>' +
        '<div class="pd-row pd-gate"><span>' + (isEn ? 'Entry Model' : '入场策略模式') + '</span><b class="cyan">' + esc(entryStrategyLabel(c)) + '</b></div>' +
        '<div class="pd-row pd-gate"><span>' + (isEn ? 'Exit / Stop Policy' : '出场 / 止盈机制') + '</span><b class="gold">' + exitPolicyLabel(row.pair) + '</b></div>' +
        '<div class="pd-row"><span>' + (isEn ? 'Earnings Window' : '财报窗口门禁') + '</span><b>' + (c.earnDate ? 'T-' + Math.max(0, Math.round((c.earnDate - Date.now()) / 86400000)) + 'd · ' + bjTime(c.earnDate) : (isEn ? 'No Upcoming' : '无近期财报')) + '</b></div>' +
        '<div class="pd-row"><span>' + (isEn ? 'News Catalyst Gate' : '新闻催化门禁') + '</span><b class="' + (newsOk ? 'teal' : 'coral') + '">' + (newsOk ? (isEn ? 'Observed · PASS' : '已观测 · 放行') : (isEn ? 'Catalyst VETO' : '催化阻断')) + '</b></div>' +
        '<div class="pd-row"><span>' + (isEn ? 'Session Risk Gate' : '交易时段风控') + '</span><b>' + gate + '</b></div>';
      if (btn) { btn.textContent = isEn ? ('Open ' + row.sym + ' Chart in Console →') : ('进入主控制台查看 ' + row.sym + ' K 线 →'); btn.dataset.on = 'fanEnter|' + row.sym; }
    } else if (row.mode === 'news') {
      $('pd-sym').textContent = row.vetoed ? '催化拦截 · VETO' : '新闻观测 · PASS';
      $('pd-name').textContent = row.source + ' · ' + row.when;
      var chips = (row.maps || []).slice(0, 6).map(function (m) {
        var sym = String(m).replace(/USDT$/i, '').split('/')[0];
        return '<button type="button" class="pd-chip" data-on="fanEnter|' + esc(sym) + '">' + esc(sym) + '</button>';
      }).join('');
      $('pd-body').innerHTML =
        '<div class="pd-news-title">' + esc(row.fullTitle) + '</div>' +
        (row.excerpt ? '<p class="pd-news-excerpt">' + esc(String(row.excerpt).slice(0, 260)) + '</p>' : '') +
        '<div class="pd-row pd-gate"><span>来源渠道</span><b>' + esc(row.source) + '</b></div>' +
        '<div class="pd-row"><span>观测时间</span><b>' + esc(row.when) + '</b></div>' +
        '<div class="pd-row"><span>核验状态</span><b>' + esc(row.status) + '</b></div>' +
        (chips ? '<div class="pd-chips-row"><span>关联标的</span><div class="pd-chips">' + chips + '</div></div>' : '');
      if (btn) {
        var firstSym = row.maps && row.maps[0] ? String(row.maps[0]).replace(/USDT$/i, '').split('/')[0] : '';
        btn.textContent = firstSym ? ('查看关联标的 ' + firstSym + ' →') : '进入主控制台查看完整新闻 →';
        btn.dataset.on = firstSym ? ('fanEnter|' + firstSym) : 'enterConsole|main';
      }
    } else if (row.mode === 'runtime') {
      var hm = hostMetrics(), ct = (S.status && S.status.collection_timing) || {};
      var shRows = (S.status && S.status.source_health && S.status.source_health.rows) || [];
      $('pd-sym').textContent = row.title;
      $('pd-name').textContent = '4 核实时运行态遥测';
      var bodyHtml = '';
      if (row.metric === 'cores' || row.metric === 'owner' || row.metric === 'worker') {
        var per = hm.cpu_per_core_pct || [];
        bodyHtml =
          '<div class="pd-hero"><div><span class="pd-h-lbl">交易主进程 CPU</span><b class="pd-h-val">' + (isNum(hm.owner_cpu_pct) ? hm.owner_cpu_pct.toFixed(1) + '%' : '—') + '</b></div>' +
          '<div class="pd-h-right"><span class="pd-pill teal">总负载 ' + (isNum(hm.cpu_total_pct) ? Math.round(hm.cpu_total_pct) + '%' : '—') + '</span>' +
          '<em class="pd-h-gap cyan">子进程 ' + (hm.worker_pid ? (isNum(hm.worker_cpu_pct) ? hm.worker_cpu_pct.toFixed(1) + '%' : '运行中') : '空闲') + '</em></div></div>' +
          '<div class="pd-cores">' + per.map(function (v, i) {
            var w = CLAMP(Math.round(v || 0), 0, 100);
            var tone = w >= 85 ? 'coral' : (w >= 70 ? 'amber' : '');
            return '<div class="pd-core-row"><span>Core ' + i + '</span><div class="pd-core-track"><b class="' + tone + '" data-w="' + w + '"></b></div><em>' + w + '%</em></div>';
          }).join('') + '</div>' +
          '<div class="pd-row pd-gate"><span>主进程 PID / 内存</span><b>PID ' + (hm.owner_pid || '—') + ' · ' + fmt(hm.owner_rss_mb, 0) + ' MB</b></div>' +
          '<div class="pd-row"><span>研究子进程 PID / 内存</span><b>' + (hm.worker_pid ? ('PID ' + hm.worker_pid + ' · ' + fmt(hm.worker_rss_mb, 0) + ' MB') : '空闲待命') + '</b></div>';
      } else if (row.metric === 'sources') {
        bodyHtml = '<div class="pd-src-list">' + shRows.map(function (r) {
          var ok = /SUCCESS/i.test(String(r.state || ''));
          return '<div class="pd-src-row"><b>' + esc(r.observer_source || r.source) + '</b><span class="' + (ok ? 'teal' : 'coral') + '">' + esc(r.status || r.state || '—') + '</span><em>' + esc(bjTime(dateOf(r.completed_at))) + '</em></div>';
        }).join('') + '</div>';
      } else {
        var vals = S.latency.length ? S.latency : (Array.isArray(ct.recent_loop_ms) ? ct.recent_loop_ms : []);
        var avg = vals.length ? vals.reduce(function (a, b) { return a + b; }, 0) / vals.length : ct.total_ms;
        var mx = vals.length ? Math.max.apply(null, vals) : ct.total_ms;
        bodyHtml =
          '<div class="pd-grid2">' +
            '<div class="pd-kv"><span>最新扫描耗时</span><b>' + (isNum(ct.total_ms) ? (ct.total_ms / 1000).toFixed(2) + 's' : '—') + '</b></div>' +
            '<div class="pd-kv"><span>24 轮均值 / 峰值</span><b>' + (isNum(avg) ? (avg / 1000).toFixed(1) + 's' : '—') + ' / ' + (isNum(mx) ? (mx / 1000).toFixed(1) + 's' : '—') + '</b></div>' +
            '<div class="pd-kv"><span>服务器内存</span><b>' + (isNum(hm.mem_used_pct) ? Math.round(hm.mem_used_pct) + '%' : '—') + ' (' + fmt(hm.mem_used_gb, 1) + '/' + fmt(hm.mem_total_gb, 1) + 'G)</b></div>' +
            '<div class="pd-kv"><span>活跃告警 / 自愈</span><b>' + activeAlerts().length + ' 活跃 · ' + resolved24h().length + ' 已自愈</b></div>' +
          '</div>';
      }
      $('pd-body').innerHTML = bodyHtml;
      if (btn) { btn.textContent = '进入主控制台查看运行态 →'; btn.dataset.on = 'enterConsole|main'; }
    } else if (row.mode === 'schedule') {
      $('pd-sym').textContent = row.title;
      $('pd-name').textContent = row.tag;
      $('pd-body').innerHTML =
        '<div class="pd-hero"><div><span class="pd-h-lbl">计划时间（北京时间）</span><b class="pd-h-val">' + esc(bjTime(row.date)) + '</b></div>' +
        '<div class="pd-h-right"><span class="pd-pill ' + row.cls + '">' + esc(row.tag) + '</span></div></div>' +
        '<p class="pd-news-excerpt">' + esc(row.desc || '') + '</p>';
      if (btn) {
        btn.textContent = row.sym ? ('查看 ' + row.sym + ' 合约 K 线 →') : '进入主控制台 →';
        btn.dataset.on = row.sym ? ('fanEnter|' + row.sym) : 'enterConsole|main';
      }
    } else if (row.mode === 'account') {
      var eq = equity(), pos = positions();
      $('pd-sym').textContent = row.title;
      $('pd-name').textContent = row.kind === 'pos' ? '实盘持仓风控详情' : '账户与实盘状态';
      if (row.kind === 'pos' && row.pos) {
        var p = row.pos, ent = nv(entryFor(p.pair)), mk = nv(p.mark), stp = nv(p.exchange_stop_price);
        var stpDist = (mk && stp) ? Math.abs(mk - stp) / mk * 100 : null;
        $('pd-body').innerHTML =
          '<div class="pd-hero"><div><span class="pd-h-lbl">实时浮盈</span><b class="pd-h-val ' + (row.pnl != null && row.pnl >= 0 ? 'teal' : 'coral') + '">' + (row.pnl == null ? '—' : pct(row.pnl)) + '</b></div>' +
          '<div class="pd-h-right"><span class="pd-pill ' + (row.isLong ? 'teal' : 'coral') + '">' + (row.isLong ? '多单 LONG' : '空单 SHORT') + '</span>' +
          '<em class="pd-h-gap">数量 ' + qfmt(Math.abs(nv(p.quantity) || 0)) + '</em></div></div>' +
          '<div class="pd-grid2">' +
            '<div class="pd-kv"><span>入场均价</span><b>' + (ent != null ? fmt(ent, 2) : '—') + '</b></div>' +
            '<div class="pd-kv"><span>当前标记价</span><b>' + (mk != null ? fmt(mk, 2) : '—') + '</b></div>' +
            '<div class="pd-kv"><span>交易所止损价</span><b class="coral">' + (stp != null ? fmt(stp, 2) : '—') + '</b></div>' +
            '<div class="pd-kv"><span>止损距现价</span><b>' + (stpDist != null ? stpDist.toFixed(2) + '%' : '—') + '</b></div>' +
          '</div>' +
          '<div class="pd-row pd-gate"><span>出场 / 止盈机制</span><b class="gold">' + exitPolicyLabel(p.pair) + '</b></div>';
        if (btn) { btn.textContent = '进入主控制台管理 ' + row.sym + ' 仓位 →'; btn.dataset.on = 'fanEnter|' + row.sym; }
      } else {
        $('pd-body').innerHTML =
          '<div class="pd-hero"><div><span class="pd-h-lbl">账户总净值</span><b class="pd-h-val">$' + (eq == null ? '—' : money(eq)) + ' <small>USDT</small></b></div>' +
          '<div class="pd-h-right"><span class="pd-pill gold">' + pos.length + ' / 5 实盘在仓</span></div></div>' +
          '<div class="pd-row pd-gate"><span>交易所止损覆盖</span><b class="teal">' + stopsCovered() + ' / ' + pos.length + '</b></div>' +
          '<div class="pd-row"><span>未决提交订单</span><b>' + (engine().stored_unresolved_submission_count || 0) + '</b></div>' +
          '<div class="pd-row"><span>活跃风控告警</span><b>' + activeAlerts().length + '</b></div>';
        if (btn) { btn.textContent = '进入主控制台 →'; btn.dataset.on = 'enterConsole|main'; }
      }
    }
    applyDataStyles($('pd-body'));
    card.hidden = false;
    void card.offsetWidth;
    card.classList.add('on');
  }
  function renderFanBar() {
    var bar = $('portal-fan-bar');
    if (!bar) return;
    if (!S.fan) { bar.hidden = true; return; }
    var isEn = uiEn();
    var counts = stageCounts(), total = (S.contracts || []).length;
    var tabs = fanIsContractMode(S.fan) ? [
      { k: 'CONTRACTS', t: (isEn ? 'All ' : '全部 ') + total },
      { k: 'HOLDING', t: (isEn ? 'Open ' : '在仓 ') + (counts.H || 0) },
      { k: 'WATCH_LONG', t: (isEn ? 'Long ' : '盯多 ') + (counts.L || 0) },
      { k: 'WATCH_SHORT', t: (isEn ? 'Short ' : '盯空 ') + (counts.S || 0) },
      { k: 'EMA200_BLOCKED', t: (isEn ? 'Blocked ' : '逆滤 ') + (counts.B || 0) },
      { k: 'STANDBY', t: (isEn ? 'Standby ' : '恐慌 ') + (counts.F || 0) }
    ] : [
      { k: 'CONTRACTS', t: isEn ? 'Contracts' : '合约星图' },
      { k: 'ACCOUNT', t: isEn ? 'Account' : '实盘账户' },
      { k: 'NEWS', t: isEn ? 'Catalysts' : '新闻催化' },
      { k: 'RUNTIME', t: isEn ? 'Runtime 4c' : '运行态 4核' },
      { k: 'SCHEDULE', t: isEn ? 'Schedule' : '财报日程' }
    ];
    bar.innerHTML = tabs.map(function (tb) {
      var active = S.fan === tb.k || (tb.k === 'CONTRACTS' && S.fan === 'ALL');
      return '<button type="button" class="pfb-pill' + (active ? ' on' : '') + '" data-on="fanSwitch|' + tb.k + '">' + esc(tb.t) + '</button>';
    }).join('');
    bar.hidden = false;
  }
  function triggerFanTransition(pv) {
    if (!pv) return;
    pv.classList.add('fan-transitioning');
    if (S.fanTransTimer) clearTimeout(S.fanTransTimer);
    S.fanTransTimer = setTimeout(function () { pv.classList.remove('fan-transitioning'); }, 560);
  }
  function renderFan() {
    var pv = $('view-portal'), host = $('portal-fan-host'), card = $('portal-detail'), pfc = $('portal-focus-card');
    if (!pv || !host) return;
    triggerFanTransition(pv);
    if (!S.fan) {
      pv.classList.remove('fan-open');
      host.innerHTML = '';
      if (card) { card.classList.remove('on'); card.hidden = true; }
      if (pfc) pfc.hidden = true;
      var bar0 = $('portal-fan-bar'); if (bar0) bar0.hidden = true;
      var svg0 = $('portal-fan-svg'); if (svg0) svg0.innerHTML = '';
      Array.prototype.forEach.call($$('#view-portal .jelly-actor'), function (el) { el.classList.remove('focus', 'dimmed'); });
      Array.prototype.forEach.call($$('#view-portal .jelly-label'), function (el) { el.classList.remove('dimmed'); });
      portalTick(Date.now() / 1000);
      return;
    }
    var rows = fanRows(S.fan);
    var meta = BRANCH_META[S.fan] || BRANCH_META.CONTRACTS;
    /* V4.8.6：展开时明确分层——聚焦当前水母并平滑滑向左侧锚点，其余 4 只一级水母与全部一级标签彻底隐入景深层 */
    var focusId = 'jn-' + meta.idx;
    Array.prototype.forEach.call($$('#view-portal .jelly-actor'), function (el) {
      var isFocus = el.id === focusId;
      el.classList.toggle('focus', isFocus);
      el.classList.toggle('dimmed', !isFocus);
      el.style.opacity = '';
    });
    Array.prototype.forEach.call($$('#view-portal .jelly-label'), function (el) {
      el.classList.add('dimmed');
    });
    if (pfc) {
      var isEnF = uiEn();
      $('pfc-title').textContent = (isEnF && meta.titleEn) ? meta.titleEn : meta.title;
      $('pfc-sub').textContent = '✦ ' + rows.length + (fanIsContractMode(S.fan) ? (isEnF ? ' Contracts' : ' 合约') : (isEnF ? ' Nodes' : ' 节点'));
      $('pfc-meta').textContent = (isEnF && meta.subEn) ? meta.subEn : (meta.sub || '');
      pfc.hidden = true;
      void pfc.offsetWidth;
      pfc.hidden = false;
    }
    renderFanBar();
    var sel = rows.filter(function (r) { return r.id === S.fanPick; })[0] || rows[0];
    if (sel && !S.fanPick) S.fanPick = sel.id;
    host.className = 'portal-fan-host arc-mode' + (rows.length > 12 ? ' dual-arc' : ' single-arc');
    host.innerHTML = rows.length ? rows.map(function (r) {
      var dotColor = FAN_PALETTE[r.cls] || FAN_PALETTE.cyan;
      return '<button type="button" class="fan-node mode-' + r.mode + ' ' + (r.cls || '') + (r.id === S.fanPick ? ' on' : '') + '" data-on="fanPick|' + esc(r.id) + '" data-id="' + esc(r.id) + '" data-cls="' + esc(r.cls || 'cyan') + '">' +
        '<i class="fn-dot" data-dot="' + dotColor + '"></i>' +
        '<span class="fn-main"><b>' + esc(r.title) + '</b><small>' + esc(r.sub) + '</small></span></button>';
    }).join('') : '<div class="jb-empty">当前分组暂无节点</div>';
    applyDataStyles(host);
    pv.classList.add('fan-open');
    portalTick(Date.now() / 1000);
    positionArcNodes();
    renderFanCard(rows.filter(function (r) { return r.id === S.fanPick; })[0] || null);
    requestAnimationFrame(drawFanThreads);
  }
  function openFan(kind) {
    S.fan = kind;
    S.branch = null;
    renderJellyBranch();
    S.fanPick = null;
    renderFan();
  }
  function fanSwitch(kind) {
    if (!kind || S.fan === kind || _fanDebounced(360)) return;
    S.fan = kind;
    S.fanPick = null;
    renderFan();
  }
  function closeFan() {
    if (!S.fan) return false;
    S.fan = null; S.fanPick = null;
    renderFan();
    return true;
  }
  function fanPick(pair, silent) {
    /* V4.9.6：移动端采用轻量 220ms 去重防抖且不重播进场闪动，桌面端悬停顺滑预览 */
    if (!pair || S.fanPick === pair || (!silent && _fanDebounced(220))) return;
    S.fanPick = pair;
    var host = $('portal-fan-host');
    if (host) {
      Array.prototype.forEach.call(host.querySelectorAll('.fan-node'), function (el) {
        var on = el.dataset.id === pair;
        el.classList.toggle('on', on);
        if (on && isMobileDevice() && el.scrollIntoView) {
          try { el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); } catch (e) {}
        }
      });
    }
    var card = $('portal-detail');
    if (card && !silent && !isMobileDevice()) {
      card.classList.remove('on');
      void card.offsetWidth;
    }
    var rows = fanRows(S.fan);
    var sel = rows.filter(function (r) { return r.id === pair; })[0] || rows[0] || null;
    renderFanCard(sel);
  }
  function fanEnter(sym) {
    if (isMobileDevice() && S.fanLockUntil && Date.now() < S.fanLockUntil) return;
    var pick = sym;
    closeFan();
    enterConsole('main', { sym: pick });
  }

  /* ---- V4.7.9 · 3D 空间纵深视差 + 每个合约节点独立深度/独立弹簧/独立呼吸晃动 ---- */
  var PAR = { x: 0, y: 0, tx: 0, ty: 0, tick: 0 };
  var PFLOAT = { mx: -9999, my: -9999, active: false, raf: 0, last: 0 };
  function pfloatStep(ts) {
    PFLOAT.raf = requestAnimationFrame(pfloatStep);
    if (ts - PFLOAT.last < 26) return; /* ~38fps, silky smooth */
    PFLOAT.last = ts;
    var vp = $('view-portal');
    if (!vp || !vp.classList.contains('active')) return;
    /* V4.9.6: On mobile/touch, keep CSS parallax vars strictly 0 so cards never tilt or shake */
    if (isMobileDevice()) {
      var stMob = $('portal-stage');
      if (stMob) { stMob.style.setProperty('--pfx', '0'); stMob.style.setProperty('--pfy', '0'); }
      return;
    }
    /* 1. 恢复整体 3D 空间纵深感（背景视频 / 星空 / 核心球 / 右侧3D详情卡） */
    PAR.x += (PAR.tx - PAR.x) * 0.10;
    PAR.y += (PAR.ty - PAR.y) * 0.10;
    var st = $('portal-stage');
    if (st) {
      st.style.setProperty('--pfx', PAR.x.toFixed(3));
      st.style.setProperty('--pfy', PAR.y.toFixed(3));
    }
    if (!vp.classList.contains('fan-open') || !FAN_LIVE.length) return;
    /* V4.8.4：触屏设备展开详情扇面时冻结节点微漂移，防止按钮在指尖下移动导致误点 */
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;
    /* 2. 每个节点拥有独立的 3D 景深系数 + 独立滞后弹性 + 独立呼吸波 + 近场微拨动 */
    var t = ts * 0.001;
    var mx = PFLOAT.mx, my = PFLOAT.my, hasMouse = PFLOAT.active;
    var anc = fanAnchor(S.fan);
    for (var i = 0; i < FAN_LIVE.length; i++) {
      var it = FAN_LIVE[i];
      if (!it.el || !it.el.isConnected) continue;
      var ox = PAR.x * 13 * it.depth + Math.sin(t * it.fx + it.px) * it.ampx;
      var oy = PAR.y * 9 * it.depth + Math.cos(t * it.fy + it.py) * it.ampy;
      if (hasMouse) {
        var vx = it.cx - mx, vy = it.cy - my;
        var dist = Math.sqrt(vx * vx + vy * vy);
        if (dist < 170 && dist > 1) {
          var k = (1 - dist / 170);
          k = k * k * 6.0;
          ox += (vx / dist) * k;
          oy += (vy / dist) * k;
        }
      }
      if (it.el.classList.contains('on')) ox += 5;
      it.dx += (ox - it.dx) * it.ease;
      it.dy += (oy - it.dy) * it.ease;
      it.el.style.transform = 'translate3d(' + it.dx.toFixed(2) + 'px, calc(-50% + ' + it.dy.toFixed(2) + 'px), 0)';
      var tx = it.bx + it.dx, ty = it.by + it.dy;
      var spanX = tx - anc.x;
      var c1x = anc.x + spanX * 0.42, c2x = anc.x + spanX * 0.68;
      var d = 'M' + anc.x.toFixed(1) + ',' + anc.y.toFixed(1) +
        ' C' + c1x.toFixed(1) + ',' + anc.y.toFixed(1) + ' ' + c2x.toFixed(1) + ',' + ty.toFixed(1) + ' ' + tx.toFixed(1) + ',' + ty.toFixed(1);
      it.path.setAttribute('d', d);
      it.flow.setAttribute('d', d);
    }
  }
  function bindParallax() {
    window.addEventListener('mousemove', function (e) {
      if (isMobileDevice()) return;
      PFLOAT.mx = e.clientX;
      PFLOAT.my = e.clientY;
      PFLOAT.active = true;
      PAR.tx = CLAMP((e.clientX / window.innerWidth - 0.5) * 2, -1, 1);
      PAR.ty = CLAMP((e.clientY / window.innerHeight - 0.5) * 2, -1, 1);
    }, { passive: true });
    window.addEventListener('mouseleave', function () {
      PFLOAT.active = false;
      PAR.tx = 0; PAR.ty = 0;
    }, { passive: true });
    /* V4.9.6: Disabled mobile deviceorientation jitter so portal stays rock-steady in hand */
    if (!PFLOAT.raf) PFLOAT.raf = requestAnimationFrame(pfloatStep);
  }

  function openAlertsTab() {
    S.intelTab = 'alerts';
    enterConsole('main');
    renderIntel();
    setTimeout(function () { scrollAppTo('intel-section'); }, 40);
  }
  function handleAction(cmd) {
    var parts = String(cmd || '').split('|');
    var fn = parts[0];
    if (fn === 'enterConsole') enterConsole(parts[1], {});
    else if (fn === 'openIntelPage' || fn === 'scrollIntel') scrollAppTo('intel-section');
    else if (fn === 'scrollAnalytics') scrollAppTo('analytics-tier');
    else if (fn === 'scrollRuntime') scrollAppTo('runtime-section');
    else if (fn === 'scrollDeskTop') scrollAppTo(null);
    else if (fn === 'toggleMinimalDark') toggleMinimalDark();
    else if (fn === 'backToPortal') backToPortal();
    else if (fn === 'pickSym') pickSym(parts[1], false);
    else if (fn === 'jumpSym') pickSym(parts[1], true);
    else if (fn === 'jumpFilter') jumpFilter(parts[1]);
    else if (fn === 'toggleBranch') toggleJellyBranch(parts[1]);
    else if (fn === 'pickBranch') pickBranch(parts[1]);
    else if (fn === 'closeBranch') closeJellyBranch();
    else if (fn === 'orbClick') { closeJellyBranch(); }
    else if (fn === 'fanSwitch') fanSwitch(parts[1]);
    else if (fn === 'fanPick') fanPick(parts[1]);
    else if (fn === 'fanEnter') fanEnter(parts[1]);
    else if (fn === 'enterConsoleBranch') { S.branch = null; renderJellyBranch(); enterConsole('main'); }
    else if (fn === 'openAlertsTab') openAlertsTab();
    else if (fn === 'toggleResolved') { S.showResolved = !S.showResolved; renderIntel(); }
    else if (fn === 'openCloseModal') openCloseModal();
    else if (fn === 'closeCloseModal') closeCloseModal();
    else if (fn === 'submitClose') submitClose();
    else if (fn === 'submitCloseAll') submitCloseAll();
    else if (fn === 'pulsePrev') {
      if (S.pulseFeed && S.pulseFeed.length) {
        var stepP = S.pulseFeed.length > 2 ? 2 : 1;
        S.pulseIdx = (S.pulseIdx - stepP + S.pulseFeed.length) % S.pulseFeed.length;
        renderPulseBanner();
      }
    } else if (fn === 'pulseNext') {
      if (S.pulseFeed && S.pulseFeed.length) {
        var stepN = S.pulseFeed.length > 2 ? 2 : 1;
        S.pulseIdx = (S.pulseIdx + stepN) % S.pulseFeed.length;
        renderPulseBanner();
      }
    } else if (fn === 'pulseJump') {
      var idx = parseInt(parts[1], 10);
      if (S.pulseFeed && idx >= 0 && idx < S.pulseFeed.length) {
        S.pulseIdx = idx;
        renderPulseBanner();
        var item = S.pulseFeed[idx];
        if (item && item.sym && item.sym !== 'MACRO') pickSym(item.sym);
      }
    }
  }

  /* ---------------- manual close (authenticated mailbox) ---------------- */
  function closeStatus(msg, cls) {
    var el = $('mc-status'); if (!el) return;
    el.textContent = msg || '';
    el.className = 'mc-status' + (cls ? ' ' + cls : '');
  }

  var MC_STATE_CN = {
    COMPLETED: '已核销',
    BLOCKED: '已拦截',
    UNKNOWN: '需复核',
    WAIT_HISTORY: '拉取历史单…',
    READ_HISTORY: '核对历史单…',
    WAIT_FILLS: '拉取成交明细…',
    READ_FILLS: '核对成交手续费…',
    WAIT_FLAT: '等待空仓确认…'
  };
  function renderMcReceipts(receipts) {
    var list = Array.isArray(receipts) ? receipts.slice(-5).reverse() : [];
    if (!list.length) return '';
    return '<div class="mc-receipts"><div class="mc-rcp-head">最近核销回执</div>' + list.map(function (r) {
      var st = String(r.status || 'UNKNOWN').toUpperCase();
      var cls = st === 'COMPLETED' ? 'ok' : (st === 'BLOCKED' || st === 'UNKNOWN' ? 'warn' : 'ice');
      var label = MC_STATE_CN[st] || st;
      var detail = r.reason ? (' · ' + r.reason) : '';
      return '<div class="mc-rcp-row"><span>#' + esc(String(r.trade_id || '—')) + '</span>' +
        '<b class="' + cls + '">' + esc(label + detail) + '</b></div>';
    }).join('') + '</div>';
  }
  function refreshCloseMailbox(preserveMessage) {
    var mask = $('mc-mask');
    if (!mask || mask.hidden) return Promise.resolve();
    return fetch('/api/manual-close-confirmation', { credentials: 'same-origin', cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || j.status !== 'READY') {
          if (!preserveMessage) closeStatus('确认信箱未就绪：' + ((j && j.status) || 'UNAVAILABLE'), 'warn');
          return;
        }
        var allTrades = (j.trades || []).filter(function (t) { return !!t; });
        var readyTrades = allTrades.filter(function (t) { return t.csrf_token && !t.pending; });
        S.mcTrades = readyTrades;
        var rcpHtml = renderMcReceipts(j.receipts);
        var btnAll = $('mc-confirm-all');
        if (!allTrades.length) {
          $('mc-list').innerHTML = rcpHtml;
          $('mc-confirm').disabled = true;
          if (btnAll) { btnAll.disabled = true; btnAll.textContent = '一键全平核销'; }
          if (!preserveMessage) closeStatus('原持仓账已全部结清，当前无可核销记录。', 'ok');
          return;
        }
        if (btnAll) {
          btnAll.disabled = readyTrades.length < 1;
          btnAll.textContent = readyTrades.length > 0 ? ('一键全平核销 (' + readyTrades.length + ' 笔)') : '一键全平核销';
        }
        S.mcSelected = readyTrades[0] || null;
        var rowsHtml = allTrades.map(function (t) {
          var idx = readyTrades.indexOf(t);
          var selectable = idx >= 0;
          var checked = selectable && idx === 0;
          return '<label class="mc-row' + (checked ? ' active' : '') + (selectable ? '' : ' pending') + '"' +
            (selectable ? (' data-mc="' + idx + '"') : '') + '>' +
            '<input type="radio" name="mc-trade" value="' + idx + '"' + (checked ? ' checked' : '') + (selectable ? '' : ' disabled') + '>' +
            '<span class="mc-pair">' + esc(t.pair || '—') + '</span>' +
            '<span class="mc-side ' + (/short/i.test(t.direction || '') ? 'coral' : 'teal') + '">' + esc(String(t.direction || '').toUpperCase()) + '</span>' +
            '<span class="mc-qty">' + esc(qfmt(t.quantity)) + '</span>' +
            '<span class="mc-id">#' + esc(String(t.trade_id || '')) + (t.pending ? ' 核销中' : '') + '</span></label>';
        }).join('');
        $('mc-list').innerHTML = rowsHtml + rcpHtml;
        $('mc-list').querySelectorAll('[data-mc]').forEach(function (row) {
          row.addEventListener('click', function () {
            var idx = Number(row.dataset.mc);
            S.mcSelected = S.mcTrades[idx] || null;
            $('mc-list').querySelectorAll('[data-mc]').forEach(function (x) { x.classList.remove('active'); });
            row.classList.add('active');
            $('mc-confirm').disabled = !S.mcSelected;
          });
        });
        $('mc-confirm').disabled = !S.mcSelected;
        if (!preserveMessage) {
          if (S.mcSelected) {
            closeStatus('仅核销您已在交易所平掉的对应单品种仓位（不会向交易所下单，不影响其余在仓）。', 'ok');
          } else {
            closeStatus('存在正在核对中的请求，请等待当前单笔回执完成后继续。', 'warn');
          }
        }
      })
      .catch(function () { if (!preserveMessage) closeStatus('确认信箱读取失败，请稍后重试。', 'warn'); });
  }

  function openCloseModal() {
    var mask = $('mc-mask'); if (!mask) return;
    mask.hidden = false;
    S.mcSelected = null;
    $('mc-confirm').disabled = true;
    var btnAll = $('mc-confirm-all'); if (btnAll) { btnAll.disabled = true; btnAll.textContent = '一键全平核销'; }
    closeStatus('读取确认信箱…');
    $('mc-list').innerHTML = '';
    refreshCloseMailbox(false);
  }

  function closeCloseModal() {
    var mask = $('mc-mask'); if (mask) mask.hidden = true;
  }

  function submitClose() {
    var t = S.mcSelected;
    if (!t || S.mcBusy) return;
    S.mcBusy = true;
    $('mc-confirm').disabled = true;
    closeStatus('提交中…');
    fetch('/api/manual-close-confirmation', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', 'X-Atlas-CSRF': t.csrf_token },
      body: '{}'
    }).then(function (r) { return r.json().then(function (j) { return { code: r.status, body: j }; }); })
      .then(function (res) {
        var j = res.body || {};
        if (res.code === 202 && j.status === 'REQUESTED') {
          closeStatus('已提交 #' + String(j.request_id || '').slice(0, 8) + (j.duplicate ? '（重复请求已合并）' : '') + '，正在自动拉取宿主回执…', 'ok');
          setTimeout(function () { refreshCloseMailbox(true); loadStatus(); }, 2500);
          setTimeout(function () { refreshCloseMailbox(false); loadStatus(); }, 6500);
        } else if (res.code === 409) {
          closeStatus('状态已变化，未提交：' + (j.reason || 'REFRESH_AND_CHECK_RECEIPT'), 'warn');
          setTimeout(function () { refreshCloseMailbox(true); }, 800);
        } else if (res.code === 403) {
          closeStatus('认证或同源校验失败：' + (j.reason || 'FORBIDDEN'), 'warn');
        } else {
          closeStatus('未提交：' + (j.reason || j.status || res.code), 'warn');
        }
      })
      .catch(function () { closeStatus('提交失败，请刷新后重试。', 'warn'); })
      .then(function () {
        S.mcBusy = false;
        setTimeout(function () { loadStatus(); }, 1200);
      });
  }

  function submitCloseAll() {
    var initList = (S.mcTrades || []).filter(function (t) { return t && t.csrf_token && !t.pending; });
    if (!initList.length || S.mcBusy) return;
    S.mcBusy = true;
    $('mc-confirm').disabled = true;
    var btnAll = $('mc-confirm-all'); if (btnAll) btnAll.disabled = true;
    var total = initList.length, submitted = {}, failList = [], okCount = 0, polls = 0;

    function finish(msg, cls) {
      S.mcBusy = false;
      closeStatus(msg, cls);
      setTimeout(function () { refreshCloseMailbox(true); loadStatus(); }, 1200);
    }

    function pollAndNext() {
      if (++polls > 60) {
        finish('已提交 ' + okCount + '/' + total + ' 笔，仍有订单在等待币安回执，请稍后刷新查看。', 'warn');
        return;
      }
      fetch('/api/manual-close-confirmation', { credentials: 'same-origin' })
        .then(function (r) { return r.json().then(function (j) { return { code: r.status, body: j }; }); })
        .then(function (res) {
          var j = res.body || {};
          if (res.code !== 200 || j.status !== 'READY') {
            closeStatus('等待宿主刷新确认信箱 (' + okCount + '/' + total + ')…');
            setTimeout(pollAndNext, 3000);
            return;
          }
          var trades = Array.isArray(j.trades) ? j.trades : [];
          S.mcTrades = trades;
          if (!trades.length) {
            finish('已全部串行核销完成 (' + okCount + '/' + total + ' 笔)，当前已清零。', 'ok');
            return;
          }
          var pending = trades.filter(function (t) { return t && t.pending; });
          if (pending.length) {
            var p = pending[0];
            closeStatus('正在等待 ' + (p.pair || '#' + p.trade_id) + ' 核销结清，完成后自动继续下一笔…');
            setTimeout(pollAndNext, 3000);
            return;
          }
          var next = trades.filter(function (t) { return t && t.csrf_token && !t.pending && !submitted[t.trade_id]; })[0];
          if (!next) {
            if (failList.length) finish('完成 ' + okCount + '/' + total + ' 笔，未通过：' + failList.join('；'), 'warn');
            else finish('已提交 ' + okCount + '/' + total + ' 笔，请核对回执列表。', 'ok');
            return;
          }
          submitted[next.trade_id] = true;
          closeStatus('正在串行提交 (' + (okCount + 1) + '/' + total + ') · ' + (next.pair || '#' + next.trade_id) + '…');
          fetch('/api/manual-close-confirmation', {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json', 'X-Atlas-CSRF': next.csrf_token },
            body: '{}'
          }).then(function (r2) { return r2.json().then(function (j2) { return { code: r2.status, body: j2 }; }); })
            .then(function (r2) {
              var b2 = r2.body || {};
              if (r2.code === 202 && b2.status === 'REQUESTED') {
                okCount++;
                closeStatus('已提交 ' + (next.pair || '#' + next.trade_id) + '，等待宿主核销完成后自动提交下一笔…', 'ok');
              } else {
                failList.push((next.pair || '#' + next.trade_id) + ':' + (b2.reason || b2.status || r2.code));
              }
            })
            .catch(function () { failList.push((next.pair || '#' + next.trade_id) + ':NETWORK_ERR'); })
            .then(function () { setTimeout(pollAndNext, 3500); });
        })
        .catch(function () { setTimeout(pollAndNext, 3000); });
    }
    pollAndNext();
  }

  function bindEvents() {
    document.addEventListener('click', function (e) {
      if (S.branch) {
        var pv = $('view-portal');
        var inside = e.target.closest ? e.target.closest('.jelly-branch, .jelly-actor, .jelly-label, .portal-enter, .portal-top-brand, .orb-mesh-actor') : null;
        if (pv && pv.classList.contains('active') && !inside) closeJellyBranch();
      }
      var t = e.target.closest ? e.target.closest('[data-on]') : null;
      if (t) { handleAction(t.dataset.on); return; }
      var b = e.target.closest('[data-flt],[data-sbsort],[data-ns],[data-et],[data-ef],[data-tf],[data-idx],[data-sub]');
      if (b) {
        if (b.dataset.flt) { S.filter = b.dataset.flt; renderAll(); }
        else if (b.dataset.sbsort) { S.sbSort = b.dataset.sbsort; renderSidebar(); }
        else if (b.dataset.ns) { S.newsScope = b.dataset.ns; renderNews(); }
        else if (b.dataset.et) { S.intelTab = b.dataset.et; S._userPickedTrail = (b.dataset.et === 'trail'); renderIntel(); }
        else if (b.dataset.ef) { S.explainFilter = b.dataset.ef; renderIntelExplain(); }
        else if (b.dataset.tf) { S.tf = b.dataset.tf; S.kOffset = 0; S.hover = null; S.hoverY = null; $$('.tf-btn[data-tf]').forEach(function (x) { x.classList.toggle('active', x.dataset.tf === S.tf); }); renderChartCard(); drawIdx(); }
        else if (b.dataset.idx) { S.bench = b.dataset.idx; S.idxOffset = 0; S.idxHover = null; S.idxHoverY = null; renderIdx(); }
        else if (b.dataset.sub) setSub(b.dataset.sub);
      }
    });
    /* V4.9 交易员键盘流快捷键：/ 搜索 · ↑/↓切合约 · 1-4切周期 · Tab切控制页/情报复盘 · M切极简暗黑 · Esc收起 */
    var sbSearch = $('sb-search'), sbClear = $('sb-search-clear');
    if (sbSearch) {
      sbSearch.addEventListener('input', function () {
        S.searchQuery = sbSearch.value || '';
        if (sbClear) sbClear.hidden = !S.searchQuery;
        renderSidebar();
      });
      sbSearch.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') {
          sbSearch.value = '';
          S.searchQuery = '';
          if (sbClear) sbClear.hidden = true;
          sbSearch.blur();
          renderSidebar();
        } else if (ev.key === 'Enter' && S.visibleSyms && S.visibleSyms.length) {
          pickSym(S.visibleSyms[0]);
          sbSearch.blur();
        }
      });
    }
    if (sbClear) {
      sbClear.addEventListener('click', function () {
        if (sbSearch) { sbSearch.value = ''; sbSearch.focus(); }
        S.searchQuery = '';
        sbClear.hidden = true;
        renderSidebar();
      });
    }
    /* Custom Watchlist: add/remove any Binance USDT-M Futures contract right from the sidebar */
    var sbAddBtn = $('btn-sb-add'), sbAddBar = $('sb-add-bar'), sbAddInput = $('sb-add-input'), sbAddGo = $('btn-sb-add-go'), sbAddMsg = $('sb-add-msg');
    function setWlMsg(text, isErr) {
      if (!sbAddMsg) return;
      sbAddMsg.hidden = !text;
      sbAddMsg.textContent = text || '';
      sbAddMsg.classList.toggle('is-err', !!isErr);
    }
    function addCustomContract(rawSym) {
      var cleaned = String(rawSym || '').trim().toUpperCase();
      if (!cleaned) return;
      var en = uiEn();
      if (sbAddBar && sbAddBar.hidden) sbAddBar.hidden = false;
      setWlMsg(en ? ('Checking Binance Futures: ' + cleaned + '…') : ('正在核验币安永续：' + cleaned + '…'), false);
      if (sbAddGo) sbAddGo.disabled = true;
      apiPost('/api/settings/watchlist', { action: 'add', symbol: cleaned }).then(function (res) {
        if (sbAddGo) sbAddGo.disabled = false;
        if (sbAddInput) sbAddInput.value = '';
        if (sbSearch) { sbSearch.value = ''; S.searchQuery = ''; if (sbClear) sbClear.hidden = true; }
        S.filter = 'all';
        if (res && res.added) delete S.ws[res.added];
        setWlMsg(en ? ('Added ' + (res.sym || cleaned) + ' — loading live K-lines') : ('已添加 ' + (res.sym || cleaned) + '，正在载入实时 K 线'), false);
        return loadStatus(1).then(function () {
          if (res && res.sym) pickSym(res.sym);
          setTimeout(function () { setWlMsg('', false); }, 2600);
        });
      }).catch(function (err) {
        if (sbAddGo) sbAddGo.disabled = false;
        var msg = String((err && err.message) || err || '');
        if (/SYMBOL_NOT_FOUND/i.test(msg)) {
          setWlMsg(en ? (cleaned + ' not found on Binance USDT-M Futures') : ('币安 USDT 永续未找到 ' + cleaned + '（请检查合约代码）'), true);
        } else if (/WATCHLIST_LIMIT/i.test(msg)) {
          setWlMsg(en ? 'Custom watchlist limit (30) reached' : '最多可添加 30 个自选观察合约', true);
        } else {
          setWlMsg(en ? ('Add failed: ' + msg) : ('添加失败：' + msg), true);
        }
      });
    }
    function removeCustomContract(pairOrSym) {
      var en = uiEn();
      apiPost('/api/settings/watchlist', { action: 'remove', symbol: pairOrSym }).then(function () {
        delete S.ws[pairOrSym];
        return loadStatus(1);
      }).catch(function (err) {
        setWlMsg(en ? ('Remove failed: ' + (err && err.message || err)) : ('移除失败：' + (err && err.message || err)), true);
      });
    }
    if (sbAddBtn && sbAddBar) {
      sbAddBtn.addEventListener('click', function () {
        sbAddBar.hidden = !sbAddBar.hidden;
        sbAddBtn.classList.toggle('active', !sbAddBar.hidden);
        if (!sbAddBar.hidden && sbAddInput) { setWlMsg('', false); sbAddInput.focus(); }
      });
    }
    if (sbAddGo && sbAddInput) {
      sbAddGo.addEventListener('click', function () { addCustomContract(sbAddInput.value); });
      sbAddInput.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter') { ev.preventDefault(); addCustomContract(sbAddInput.value); }
        else if (ev.key === 'Escape' && sbAddBar) { sbAddBar.hidden = true; if (sbAddBtn) sbAddBtn.classList.remove('active'); sbAddInput.blur(); }
      });
    }
    document.addEventListener('click', function (ev) {
      var rm = ev.target && ev.target.closest ? ev.target.closest('[data-rmsym]') : null;
      if (rm) {
        ev.preventDefault();
        ev.stopPropagation();
        removeCustomContract(rm.dataset.rmsym);
        return;
      }
      var addChip = ev.target && ev.target.closest ? ev.target.closest('[data-addsym]') : null;
      if (addChip && !addChip.disabled) {
        ev.preventDefault();
        ev.stopPropagation();
        addCustomContract(addChip.dataset.addsym);
      }
    }, true);
    document.addEventListener('keydown', function (ev) {
      var tag = ev.target && ev.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      var k = ev.key;
      if (k === 'Escape') {
        if (S.fan || S.branch) { closeJellyBranch(); return; }
        var mm = $('mc-mask'); if (mm && !mm.hidden) { mm.hidden = true; return; }
        return;
      }
      if (k === 'm' || k === 'M') {
        toggleMinimalDark();
        return;
      }
      var appOn = $('view-app') && $('view-app').classList.contains('active');
      if (!appOn) {
        var pvOn = $('view-portal') && $('view-portal').classList.contains('active');
        if (!pvOn) return;
        var pBranches = { '1': 'CONTRACTS', '2': 'NEWS', '3': 'RUNTIME', '4': 'SCHEDULE', '5': 'ACCOUNT' };
        if (pBranches[k]) {
          ev.preventDefault();
          if (S.fan === pBranches[k]) closeFan();
          else openFan(pBranches[k]);
          return;
        }
        if (S.fan && (k === 'ArrowDown' || k === 'ArrowUp')) {
          ev.preventDefault();
          stepFanSelection(k === 'ArrowDown' ? 1 : -1);
          return;
        }
        if (k === 'Enter' || (!S.fan && k === ' ')) {
          ev.preventDefault();
          if (S.fan && S.fanPick && fanIsContractMode(S.fan)) fanEnter(S.fanPick.split('/')[0]);
          else enterConsole('main');
          return;
        }
        return;
      }
      if (k === '/') {
        if (sbSearch) {
          ev.preventDefault();
          sbSearch.focus();
          sbSearch.select();
        }
        return;
      }
      if (k === 'Tab') {
        var mm2 = $('mc-mask');
        if (mm2 && !mm2.hidden) return;
        ev.preventDefault();
        var appEl = $('view-app'), intelEl = $('intel-section');
        var inIntel = appEl && intelEl && appEl.scrollTop >= Math.max(220, intelEl.offsetTop - 160);
        scrollAppTo(inIntel ? null : 'intel-section');
        return;
      }
      var tfMap = { '1': '5m', '2': '15m', '3': '1h', '4': '4h' };
      if (tfMap[k]) {
        S.tf = tfMap[k]; S.kOffset = 0; S.hover = null; S.hoverY = null;
        $$('.tf-btn[data-tf]').forEach(function (x) { x.classList.toggle('active', x.dataset.tf === S.tf); });
        drawKline(); drawIdx();
        return;
      }
      if ((k === 'ArrowDown' || k === 'ArrowUp') && S.visibleSyms && S.visibleSyms.length) {
        ev.preventDefault();
        var curSym = S.selected ? S.selected.split('/')[0] : S.visibleSyms[0];
        var idx = S.visibleSyms.indexOf(curSym);
        var nxt = idx < 0 ? 0 : (idx + (k === 'ArrowDown' ? 1 : -1) + S.visibleSyms.length) % S.visibleSyms.length;
        pickSym(S.visibleSyms[nxt]);
        var activeEl = document.querySelector('#sb-list .sb-item.active');
        if (activeEl && activeEl.scrollIntoView) activeEl.scrollIntoView({ block: 'nearest' });
      }
    });
    if ($('btn-vol')) $('btn-vol').addEventListener('click', function () { S.showVol = !S.showVol; renderChartCard(); });
    $('btn-band').addEventListener('click', function () { S.showBand = !S.showBand; renderChartCard(); });
    $('btn-ema200').addEventListener('click', function () { S.showEma = !S.showEma; renderChartCard(); });
    var kc = $('kline-canvas');
    function chartGeom() {
      var r = kc.getBoundingClientRect();
      return { r: r, padL: 6, plotW: Math.max(40, r.width - 6 - 58) };
    }
    function chartBars() {
      var c = cur(); if (!c) return null;
      return { c: c, bars: frameBars(c.pair, S.tf) || frameBars(c.pair, '4h') };
    }
    function hoverAt(clientX, clientY) {
      var ctx = chartBars(); if (!ctx || !ctx.bars) return;
      var g = chartGeom(), kvw = klineView(ctx.bars);
      var frac = (clientX - g.r.left - g.padL) / g.plotW;
      var idx = CLAMP(Math.floor(frac * kvw.view.length), 0, kvw.view.length - 1);
      var nextY = clientY != null ? Math.round(clientY - g.r.top) : S.hoverY;
      if (S.hover === idx && S.hoverY === nextY) return;
      S.hover = idx;
      S.hoverY = nextY;
      var bar = kvw.view[idx];
      $('ohlc-readout').textContent = bjTime(dateOf(bar.t)) + '  开 ' + pfmt(bar.o) + '  高 ' + pfmt(bar.h) +
        '  低 ' + pfmt(bar.l) + '  收 ' + pfmt(bar.c) + (bar.v > 0 ? ('  量 ' + volFmt(bar.v)) : '') +
        '  ·  ' + kvw.view.length + ' 根';
      drawKline();
    }
    var drag = null;
    kc.addEventListener('pointerdown', function (ev) {
      if (ev.button != null && ev.button !== 0) return;
      drag = { x: ev.clientX, off: S.kOffset };
      kc.classList.add('dragging');
      if (kc.setPointerCapture) { try { kc.setPointerCapture(ev.pointerId); } catch (e) {} }
    });
    kc.addEventListener('pointermove', function (ev) {
      if (!drag) { hoverAt(ev.clientX, ev.clientY); return; }
      var ctx = chartBars(); if (!ctx || !ctx.bars) return;
      var g = chartGeom(), kvw = klineView(ctx.bars);
      var perPx = kvw.view.length / g.plotW;
      var deltaBars = Math.round((ev.clientX - drag.x) * perPx);
      S.kOffset = CLAMP(drag.off + deltaBars, 0, kvw.maxOff);
      S.hover = null; S.hoverY = null;
      drawKline();
    });
    function endDrag() { drag = null; kc.classList.remove('dragging'); }
    kc.addEventListener('pointerup', endDrag);
    kc.addEventListener('pointercancel', endDrag);
    kc.addEventListener('pointerleave', function () {
      endDrag(); S.hover = null; S.hoverY = null;
      $('ohlc-readout').textContent = '悬停查 OHLC · 滚轮缩放 · 拖动平移 · 双击复原';
      drawKline();
    });
    kc.addEventListener('wheel', function (ev) {
      var ctx = chartBars(); if (!ctx || !ctx.bars) return;
      ev.preventDefault();
      var g = chartGeom(), kvw = klineView(ctx.bars);
      var frac = CLAMP((ev.clientX - g.r.left - g.padL) / g.plotW, 0, 1);
      var anchor = kvw.start + frac * kvw.view.length;
      var limit = Math.min(260, kvw.total);
      /* Standard TradingView/Binance wheel: scroll UP (deltaY < 0) = zoom IN (fewer bars), scroll DOWN = zoom OUT */
      var nextZoom = CLAMP(Math.round(kvw.zoom * (ev.deltaY > 0 ? 1.14 : 1 / 1.14)), 24, limit);
      var newEnd = Math.round(anchor - frac * nextZoom + nextZoom);
      S.kZoom = nextZoom;
      S.kOffset = CLAMP(kvw.total - newEnd, 0, Math.max(0, kvw.total - nextZoom));
      S.hover = null; S.hoverY = null;
      drawKline();
    }, { passive: false });
    kc.addEventListener('dblclick', function () {
      S.kZoom = 80; S.kOffset = 0; S.hover = null; S.hoverY = null;
      $('ohlc-readout').textContent = '已回到最新 80 根 K 线';
      drawKline();
    });
    /* 纳指基准 K 线：与主图一致的完整十字线 + 拖动平移 + 标准滚轮缩放 + 双击复原 */
    var ic = $('idx-canvas');
    if (ic) {
      var idrag = null;
      function idxGeom() {
        var r = ic.getBoundingClientRect();
        return { r: r, padL: 6, plotW: Math.max(40, r.width - 6 - 58) };
      }
      ic.addEventListener('pointerdown', function (ev) {
        if (ev.button != null && ev.button !== 0) return;
        idrag = { x: ev.clientX, off: S.idxOffset };
        ic.classList.add('dragging');
        if (ic.setPointerCapture) { try { ic.setPointerCapture(ev.pointerId); } catch (e) {} }
      });
      ic.addEventListener('pointermove', function (ev) {
        var bars = idxSeries(); if (!bars) return;
        var g = idxGeom(), iv = idxView(bars);
        if (!idrag) {
          var frac = (ev.clientX - g.r.left - g.padL) / g.plotW;
          var idx = CLAMP(Math.floor(frac * iv.view.length), 0, iv.view.length - 1);
          var ny = Math.round(ev.clientY - g.r.top);
          if (S.idxHover === idx && S.idxHoverY === ny) return;
          S.idxHover = idx; S.idxHoverY = ny;
          var ib = iv.view[idx];
          if (ib) {
            $('idx-ohlc').textContent = bjTime(dateOf(ib.t)) + '  开 ' + pfmt(ib.o) + '  高 ' + pfmt(ib.h) + '  低 ' + pfmt(ib.l) + '  收 ' + pfmt(ib.c);
          }
          drawIdx();
          return;
        }
        var perPx = iv.view.length / g.plotW;
        S.idxOffset = CLAMP(idrag.off + Math.round((ev.clientX - idrag.x) * perPx), 0, iv.maxOff);
        S.idxHover = null; S.idxHoverY = null;
        drawIdx();
      });
      function idxEndDrag() { idrag = null; ic.classList.remove('dragging'); }
      ic.addEventListener('pointerup', idxEndDrag);
      ic.addEventListener('pointercancel', idxEndDrag);
      ic.addEventListener('pointerleave', function () {
        idxEndDrag(); S.idxHover = null; S.idxHoverY = null;
        drawIdx();
      });
      ic.addEventListener('wheel', function (ev) {
        var bars = idxSeries(); if (!bars) return;
        ev.preventDefault();
        var g = idxGeom(), iv = idxView(bars);
        var frac = CLAMP((ev.clientX - g.r.left - g.padL) / g.plotW, 0, 1);
        var anchor = iv.start + frac * iv.view.length;
        var limit = Math.min(260, iv.total);
        var nextZoom = CLAMP(Math.round(iv.zoom * (ev.deltaY > 0 ? 1.14 : 1 / 1.14)), 24, limit);
        var newEnd = Math.round(anchor - frac * nextZoom + nextZoom);
        S.idxZoom = nextZoom;
        S.idxOffset = CLAMP(iv.total - newEnd, 0, Math.max(0, iv.total - nextZoom));
        S.idxHover = null; S.idxHoverY = null;
        drawIdx();
      }, { passive: false });
      ic.addEventListener('dblclick', function () {
        S.idxZoom = 75; S.idxOffset = 0; S.idxHover = null; S.idxHoverY = null;
        $('idx-ohlc').textContent = '已回到最新 75 根基准 K 线';
        drawIdx();
      });
    }
    /* V4.9 资金曲线 & 单笔点数同步图悬停/触屏点击十字交互 */
    var eqc = $('equity-curve-canvas');
    if (eqc) {
      var pickEqAt = function (clientX) {
        var g = eqc._eqGeom; if (!g || !g.pts || g.pts.length < 2) return;
        var r = eqc.getBoundingClientRect();
        var frac = CLAMP((clientX - r.left - g.padL) / Math.max(1, g.pw), 0, 1);
        var idx = Math.round(frac * (g.pts.length - 1));
        if (S.eqHover === idx) return;
        S.eqHover = idx;
        drawEquityCurve();
      };
      eqc.addEventListener('pointermove', function (ev) { pickEqAt(ev.clientX); });
      eqc.addEventListener('pointerdown', function (ev) { pickEqAt(ev.clientX); });
      eqc.addEventListener('pointerleave', function () {
        if (S.eqHover == null) return;
        S.eqHover = null;
        if (S.analytics && S.analytics.metrics && $('strat-summary-badge')) {
          var m = S.analytics.metrics;
          $('strat-summary-badge').textContent = '已平仓 ' + m.total_closed + ' 笔 · 捕获 ' + m.trend_captured_count + ' 波段 · 止损/试错 ' + m.trial_cost_count + ' 次';
        }
        drawEquityCurve();
      });
    }
    window.addEventListener('resize', function () { resizeTvCharts(); drawKline(); drawIdx(); drawHeartbeat(); drawEquityCurve(); });
    document.addEventListener('mousemove', function (e) {
      document.documentElement.style.setProperty('--mx', (e.clientX / window.innerWidth * 100).toFixed(1) + '%');
      document.documentElement.style.setProperty('--my', (e.clientY / window.innerHeight * 100).toFixed(1) + '%');
    }, { passive: true });
  }

  /* V5.0: All-31-Contract Interactive Derivatives Pulse Bar & CSP-Safe Pure SVG Matrix */
  function renderDerivPulseBar() {
    var anchor = $('news-headline-span');
    if (!anchor || !anchor.parentNode) return;
    var radar = S.status && S.status.derivatives_radar;
    var dMap = (S.status && S.status.crypto_derivatives) || {};
    var bar = $('deriv-pulse-bar');
    var drawer = $('deriv-matrix-drawer');
    var allKeys = Object.keys(dMap);
    if (!radar || !allKeys.length) {
      if (bar) bar.hidden = true;
      if (drawer) drawer.hidden = true;
      return;
    }
    if (!bar) {
      bar = document.createElement('section');
      bar.id = 'deriv-pulse-bar';
      bar.className = 'glass deriv-pulse-bar';
      anchor.parentNode.insertBefore(bar, anchor.nextSibling);
      drawer = document.createElement('section');
      drawer.id = 'deriv-matrix-drawer';
      drawer.className = 'glass deriv-matrix-drawer';
      drawer.hidden = true;
      bar.parentNode.insertBefore(drawer, bar.nextSibling);
      bar.addEventListener('mouseenter', function () { S.derivPaused = true; });
      bar.addEventListener('mouseleave', function () { S.derivPaused = false; });
      bar.addEventListener('touchstart', function () { S.derivPaused = true; }, { passive: true });
      bar.addEventListener('click', function (ev) {
        var fBtn = ev.target && ev.target.closest ? ev.target.closest('[data-dp-flt]') : null;
        if (fBtn) {
          S.derivFilter = fBtn.getAttribute('data-dp-flt') || 'all';
          renderDerivPulseBar();
          return;
        }
        var sBtn = ev.target && ev.target.closest ? ev.target.closest('[data-dp-step]') : null;
        if (sBtn) {
          var rail = bar.querySelector('.dp-rail');
          if (rail) {
            var dir = Number(sBtn.getAttribute('data-dp-step') || 1);
            var step = Math.max(180, Math.round(rail.clientWidth * 0.65));
            var next = rail.scrollLeft + dir * step;
            if (dir > 0 && rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 8) next = 0;
            else if (dir < 0 && rail.scrollLeft <= 4) next = rail.scrollWidth;
            rail.scrollTo({ left: next, behavior: 'smooth' });
          }
          return;
        }
        var mBtn = ev.target && ev.target.closest ? ev.target.closest('[data-dp-matrix]') : null;
        if (mBtn) {
          S.derivMatrixOpen = !S.derivMatrixOpen;
          renderDerivPulseBar();
          return;
        }
      });
      drawer.addEventListener('click', function (ev) {
        var th = ev.target && ev.target.closest ? ev.target.closest('[data-dp-sort]') : null;
        if (th) {
          var col = th.getAttribute('data-dp-sort');
          if (S.derivSort === col) S.derivSortAsc = !S.derivSortAsc;
          else { S.derivSort = col; S.derivSortAsc = false; }
          renderDerivPulseBar();
        }
      });
      if (!S._derivPulseTimer) {
        S._derivPulseTimer = setInterval(function () {
          if (S.derivPaused || S.derivMatrixOpen || document.hidden) return;
          var b = $('deriv-pulse-bar');
          var rail = b && !b.hidden && b.querySelector('.dp-rail');
          if (!rail || rail.scrollWidth <= rail.clientWidth + 16) return;
          var atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 10;
          var step = Math.max(180, Math.round(rail.clientWidth * 0.55));
          rail.scrollTo({ left: atEnd ? 0 : (rail.scrollLeft + step), behavior: 'smooth' });
        }, 9500);
      }
    }
    bar.hidden = false;
    var flt = S.derivFilter || 'all';
    var anomalies = Array.isArray(radar.anomalies) ? radar.anomalies : [];
    var filtered = anomalies.filter(function (a) {
      var fl = Array.isArray(a.flags) ? a.flags : [];
      if (flt === 'gate') return a.anomaly_level === 'BLOCK' || a.gate_enforced;
      if (flt === 'funding') return fl.indexOf('HIGH_FUNDING') >= 0 || fl.indexOf('NEG_FUNDING') >= 0 || fl.indexOf('WATCH_FUNDING') >= 0;
      if (flt === 'whale') return fl.indexOf('WHALE_SQUEEZE') >= 0 || fl.indexOf('WHALE_DUMP') >= 0 || fl.indexOf('OI_FLUSH') >= 0 || fl.indexOf('OI_SURGE') >= 0 || fl.indexOf('CROWD_LONG') >= 0 || fl.indexOf('CROWD_SHORT') >= 0 || fl.indexOf('WATCH_OI') >= 0 || fl.indexOf('WATCH_WHALE') >= 0;
      return true;
    });
    var selPair = S.selected || '';
    var bCnt = radar.block_count || 0;
    var wCnt = radar.warn_count || 0;
    var tone = bCnt > 0 ? 'block' : (wCnt > 0 ? 'warn' : 'ok');
    var sumTxt = bCnt > 0 ? (bCnt + ' 拦 · ' + wCnt + ' 警') : (wCnt > 0 ? (wCnt + ' 警戒') : (allKeys.length + ' 均衡'));
    var sig = [flt, selPair, S.derivMatrixOpen ? '1' : '0', S.derivSort || 'score', S.derivSortAsc ? 'a' : 'd', bCnt, wCnt, filtered.map(function (a) { return a.symbol + ':' + a.anomaly_tag + ':' + a.anomaly_score; }).join(',')].join('|');
    if (bar._dpSig !== sig) {
      bar._dpSig = sig;
      bar.className = 'glass deriv-pulse-bar dp-tone-' + tone;
      var chipsHtml = filtered.length ? filtered.map(function (a) {
        var lv = String(a.anomaly_level || 'WATCH').toLowerCase();
        var isSel = a.pair === selPair;
        var tip = a.symbol + '（' + (a.gate_enforced ? '衍生品硬门禁' : '盘内观测雷达') + '）\n' +
          (a.anomaly_detail || a.anomaly_tag) + '\n' +
          '大户资金比 ' + (isNum(a.top_position_ratio) ? Number(a.top_position_ratio).toFixed(2) : '—') +
          (isNum(a.pos_ratio_change_4h_pct) ? (' (' + (a.pos_ratio_change_4h_pct > 0 ? '+' : '') + Number(a.pos_ratio_change_4h_pct).toFixed(1) + '%)') : '') +
          ' · 人数比 ' + (isNum(a.top_account_ratio) ? Number(a.top_account_ratio).toFixed(2) : '—') +
          ' · OI 4h ' + (isNum(a.oi_change_4h_pct) ? ((a.oi_change_4h_pct > 0 ? '+' : '') + Number(a.oi_change_4h_pct).toFixed(1) + '%') : '—') +
          ' · 8h费率 ' + (isNum(a.funding_rate_pct) ? ((a.funding_rate_pct > 0 ? '+' : '') + Number(a.funding_rate_pct).toFixed(3) + '%') : '—');
        return '<button type="button" class="dp-chip lv-' + lv + (isSel ? ' is-sel' : '') + '" data-on="pickSym|' + esc(a.symbol) + '" title="' + esc(tip) + '">' +
          '<i class="dp-dot"></i><b>' + esc(a.symbol) + '</b><span>' + esc(a.anomaly_tag) + '</span></button>';
      }).join('') : '<span class="dp-empty">当前筛选下全盘 ' + allKeys.length + ' 合约衍生品均衡 · 无显著异动</span>';

      var fBtns = [
        ['all', '异动'],
        ['gate', '门禁'],
        ['funding', '费率'],
        ['whale', '大户/OI']
      ].map(function (it) {
        return '<button type="button" class="dp-fbtn' + (flt === it[0] ? ' active' : '') + '" data-dp-flt="' + it[0] + '">' + it[1] + '</button>';
      }).join('');

      var prevRail = bar.querySelector('.dp-rail');
      var prevScroll = prevRail ? prevRail.scrollLeft : 0;
      bar.innerHTML =
        '<div class="dp-head">' +
          '<span class="dp-beacon ' + tone + '"></span>' +
          '<strong class="dp-title">衍生品脉冲</strong>' +
          '<span class="dp-sum ' + tone + '">' + esc(sumTxt) + '</span>' +
        '</div>' +
        '<div class="dp-flts">' + fBtns + '</div>' +
        '<div class="dp-rail-wrap">' +
          '<button type="button" class="dp-nav" data-dp-step="-1" aria-label="向左滚动">‹</button>' +
          '<div class="dp-rail">' + chipsHtml + '</div>' +
          '<button type="button" class="dp-nav" data-dp-step="1" aria-label="向右滚动">›</button>' +
        '</div>' +
        '<button type="button" class="dp-matrix-btn' + (S.derivMatrixOpen ? ' active' : '') + '" data-dp-matrix="1" title="展开/收起全盘 ' + allKeys.length + ' 合约衍生品全景矩阵">' + allKeys.length + '全景 ' + (S.derivMatrixOpen ? '▴' : '▾') + '</button>';

      var newRail = bar.querySelector('.dp-rail');
      if (newRail) {
        newRail.scrollLeft = prevScroll;
        newRail.addEventListener('wheel', function (we) {
          if (Math.abs(we.deltaY) > Math.abs(we.deltaX) && newRail.scrollWidth > newRail.clientWidth) {
            we.preventDefault();
            newRail.scrollLeft += we.deltaY * 0.8;
          }
        }, { passive: false });
      }
    }

    if (!drawer) return;
    drawer.hidden = !S.derivMatrixOpen;
    if (!S.derivMatrixOpen) return;
    var sortKey = S.derivSort || 'score';
    var asc = !!S.derivSortAsc;
    var rows = allKeys.map(function (k) { return dMap[k]; }).filter(Boolean);
    var metricVal = function (r, k) {
      if (k === 'funding') return isNum(r.funding_rate_pct) ? Math.abs(Number(r.funding_rate_pct)) : -1;
      if (k === 'oi') return isNum(r.oi_change_4h_pct) ? Math.abs(Number(r.oi_change_4h_pct)) : -1;
      if (k === 'pos') return isNum(r.top_position_ratio) ? Number(r.top_position_ratio) : -1;
      if (k === 'acct') return isNum(r.top_account_ratio) ? Number(r.top_account_ratio) : -1;
      return isNum(r.anomaly_score) ? Number(r.anomaly_score) : 0;
    };
    rows.sort(function (a, b) {
      var da = metricVal(a, sortKey), db = metricVal(b, sortKey);
      if (da !== db) return asc ? (da - db) : (db - da);
      return String(a.symbol || '').localeCompare(String(b.symbol || ''));
    });
    var arw = function (k) { return sortKey === k ? (asc ? ' ▴' : ' ▾') : ''; };
    drawer.innerHTML =
      '<div class="dm-head">' +
        '<span>全盘 ' + rows.length + ' 合约 · 衍生品资金费率 / OI / 大户多空全景（CSP 安全纯 SVG）</span>' +
        '<div class="dm-sorts">' +
          '<button type="button" class="dp-fbtn' + (sortKey === 'score' ? ' active' : '') + '" data-dp-sort="score">异常度' + arw('score') + '</button>' +
          '<button type="button" class="dp-fbtn' + (sortKey === 'funding' ? ' active' : '') + '" data-dp-sort="funding">8h费率' + arw('funding') + '</button>' +
          '<button type="button" class="dp-fbtn' + (sortKey === 'oi' ? ' active' : '') + '" data-dp-sort="oi">OI 4h' + arw('oi') + '</button>' +
          '<button type="button" class="dp-fbtn' + (sortKey === 'pos' ? ' active' : '') + '" data-dp-sort="pos">资金比' + arw('pos') + '</button>' +
          '<button type="button" class="dp-fbtn' + (sortKey === 'acct' ? ' active' : '') + '" data-dp-sort="acct">人数比' + arw('acct') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="dm-grid scroll-thin">' + rows.map(function (r) {
        var lv = String(r.anomaly_level || 'NORMAL').toLowerCase();
        var pos = isNum(r.top_position_ratio) ? Number(r.top_position_ratio) : null;
        var pos4 = isNum(r.pos_ratio_change_4h_pct) ? Number(r.pos_ratio_change_4h_pct) : null;
        var acct = isNum(r.top_account_ratio) ? Number(r.top_account_ratio) : null;
        var oi4 = isNum(r.oi_change_4h_pct) ? Number(r.oi_change_4h_pct) : null;
        var fr = isNum(r.funding_rate_pct) ? Number(r.funding_rate_pct) : null;
        var lp = pos != null ? Math.max(5, Math.min(95, Math.round((pos / (pos + 1)) * 100))) : 50;
        return '<button type="button" class="dm-row lv-' + lv + (r.pair === selPair ? ' is-sel' : '') + '" data-on="pickSym|' + esc(r.symbol) + '" title="' + esc(r.anomaly_detail || '') + '">' +
          '<span class="dm-sym"><b>' + esc(r.symbol) + '</b>' + (r.gate_enforced ? '<em class="dm-gate">门禁</em>' : '') + '</span>' +
          '<span class="dm-tag lv-' + lv + '">' + esc(r.anomaly_tag || '均衡') + '</span>' +
          '<svg class="dm-bar-svg" viewBox="0 0 100 4" preserveAspectRatio="none" aria-hidden="true">' +
            '<rect class="dv-gauge-bg" x="0" y="0" width="100" height="4" rx="2"/>' +
            '<rect class="dv-gauge-fill" x="0" y="0" width="' + lp + '" height="4" rx="2"/>' +
          '</svg>' +
          '<span class="dm-num">资 ' + (pos != null ? pos.toFixed(2) : '—') + (pos4 != null ? (' <em>' + (pos4 > 0 ? '+' : '') + pos4.toFixed(1) + '%</em>') : '') + '</span>' +
          '<span class="dm-num">人 ' + (acct != null ? acct.toFixed(2) : '—') + '</span>' +
          '<span class="dm-num">OI ' + (oi4 != null ? ((oi4 > 0 ? '+' : '') + oi4.toFixed(1) + '%') : '—') + '</span>' +
          '<span class="dm-num' + (fr != null && Math.abs(fr) >= 0.03 ? ' hot' : '') + '">费 ' + (fr != null ? ((fr > 0 ? '+' : '') + fr.toFixed(3) + '%') : '—') + '</span>' +
        '</button>';
      }).join('') + '</div>';
  }

  /* ---------------- render orchestration ---------------- */
  function renderAll() {
    if (!S.status) return;
    buildModel();
    renderHeader();
    renderHeldBar();
    renderProxStrip();
    renderKPIs();
    if (S.vault) renderVault();
    renderSidebar();
    renderDerivPulseBar();
    renderChartCard();
    renderDeskSectors();
    renderRightPanel();
    renderRuntime();
    renderNews();
    renderIntelExplain();
    renderIntel();
    renderSchedule();
    renderAnalyticsTier();
    renderIdx();
    renderPortalLabels();
  }

  function redrawCharts() {
    resizeTvCharts();
    drawEquityCurve(); drawPnlReviewBars();
    if (!S.status) return;
    renderChartCard();
    renderIdx();
    renderRuntime();
  }

  /* ---------------- loaders ---------------- */

  /* ---------------- V4.8.0 Market Regime, Strategy Hard Metrics, % Equity Curve & PnL Review ---------------- */
  S.analytics = null;
  S.pnlFilter = 'all';

  function loadAnalytics() {
    return api('/api/analytics', 15000).then(function (j) {
      if (j && j.schema === 'atlas_console_analytics_v1') {
        S.analytics = j;
        renderHeldBar();
        renderRightPanel();
        renderAnalyticsTier();
      }
    }).catch(function () {});
  }

  function renderMarketRegime() {
    var badge = $('regime-mode-badge'), txt = $('regime-summary-text'), chips = $('regime-entangled-chips');
    if (!badge || !txt || !chips) return;
    var list = S.contracts || [];
    if (!list.length) return;
    var entangled = [];
    var filtered = 0;
    list.forEach(function (c) {
      var nearEma = isNum(c.price) && isNum(c.ema200) && c.ema200 > 0 && Math.abs(c.price - c.ema200) / c.ema200 <= 0.025;
      if (nearEma || c.stage === ST.B || c.stage === ST.C) {
        entangled.push({ sym: c.sym, near: nearEma, stage: c.stage });
      }
      if (c.stage === ST.B || c.stage === ST.C) filtered += 1;
    });
    var trailBlocked = ((engine().recent_decision_trail && engine().recent_decision_trail.rows) || []).filter(function (r) {
      return r && /BLOCK|ABORT|SKIP|COOL|REJECT|VETO/i.test(String(r.state || '') + ' ' + String(r.reason || ''));
    }).length;
    var totalFiltered = filtered + trailBlocked;
    var sleepMode = entangled.length >= Math.ceil(list.length * 0.45);
    badge.className = 'regime-badge' + (sleepMode ? ' sleep' : '');
    badge.textContent = sleepMode ? '休眠保护模式 · 横盘缩量震荡' : '趋势捕捉模式 · 方向分化';
    txt.textContent = '当前 ' + list.length + ' 个标的中 ' + entangled.length + ' 个处于 4h EMA200 纠缠/冷却震荡区，系统' +
      (sleepMode ? '已进入休眠保护模式' : '保持顺势筛选') + '，已为你过滤掉 ' + totalFiltered + ' 次无效/逆势突破。';
    chips.innerHTML = entangled.slice(0, 14).map(function (e) {
      return '<button type="button" class="regime-chip" data-on="jumpSym|' + esc(e.sym) + '">' + esc(e.sym) + (e.near ? ' · 贴EMA200' : '') + '</button>';
    }).join('') + (entangled.length > 14 ? '<span class="regime-chip">+' + (entangled.length - 14) + ' 项</span>' : '');
  }

  function renderAnalyticsTier() {
    renderMarketRegime();
    var an = S.analytics;
    if (!an || !an.metrics) return;
    var m = an.metrics;
    var setKpi = function (id, val, cls) {
      var el = $(id); if (!el) return;
      el.textContent = val;
      el.className = cls || '';
    };
    setKpi('sk-cum', (m.cum_return_pct >= 0 ? '+' : '') + Number(m.cum_return_pct).toFixed(2) + '%', m.cum_return_pct >= 0 ? 'up' : 'dn');
    setKpi('sk-dd', Number(m.max_drawdown_pct).toFixed(2) + '%', 'dn');
    setKpi('sk-wr', Number(m.win_rate_pct).toFixed(1) + '%', m.win_rate_pct >= 45 ? 'up' : 'gold');
    setKpi('sk-rr', Number(m.payoff_ratio).toFixed(2) + ' : 1', m.payoff_ratio >= 1.5 ? 'up' : 'gold');
    setKpi('sk-fee', Number(m.fee_cost_pct).toFixed(2) + '%', 'gold');
    setKpi('sk-exp', m.trend_captured_count + ' 捕获 / ' + m.trial_cost_count + ' 试错', 'up');
    if ($('sk-wr-sub')) $('sk-wr-sub').textContent = '共复盘 ' + m.total_closed + ' 笔已平仓';
    if ($('sk-pf-sub')) $('sk-pf-sub').textContent = '盈利因子 PF ' + Number(m.profit_factor).toFixed(2);
    if ($('strat-summary-badge')) $('strat-summary-badge').textContent = '已平仓 ' + m.total_closed + ' 笔 · 捕获 ' + m.trend_captured_count + ' 波段 · 止损/试错 ' + m.trial_cost_count + ' 次';
    drawEquityCurve();
    drawPnlReviewBars();
    renderPnlReviewList();
  }

  function drawEquityCurve() {
    var cv = $('equity-curve-canvas'), empty = $('eq-empty');
    if (!cv) return;
    var pts = (S.analytics && S.analytics.equity_curve) || [];
    var closedRev = ((S.analytics && S.analytics.closed_trades) || []).slice().reverse();
    if (pts.length < 2) { if (empty) empty.hidden = false; return; }
    if (empty) empty.hidden = true;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = cv.clientWidth || 540, h = cv.clientHeight || 228;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    var ctx = cv.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    var padL = 44, padR = 12, padT = 12, padB = 18;
    var splitY = Math.round(h * 0.64);
    var eqH = splitY - padT - 6;
    var barTop = splitY + 8;
    var barH = h - padB - barTop;
    var pw = w - padL - padR;

    var vals = pts.map(function (p) { return Number(p.pct) || 0; });
    var minV = Math.min(0, Math.min.apply(null, vals)), maxV = Math.max(0, Math.max.apply(null, vals));
    var span = Math.max(2, maxV - minV);
    minV -= span * 0.14; maxV += span * 0.14;
    var xAt = function (i) { return padL + (i / Math.max(1, pts.length - 1)) * pw; };
    var yAt = function (v) { return padT + (1 - (v - minV) / (maxV - minV)) * eqH; };

    /* Subtle horizontal grid + Y ticks for top equity pane */
    ctx.font = '10px ui-monospace, SFMono-Regular, monospace';
    [maxV, (maxV + minV) / 2, 0, minV].forEach(function (tv, idx) {
      var gy = yAt(tv);
      ctx.strokeStyle = tv === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.06)';
      ctx.setLineDash(tv === 0 ? [4, 4] : []);
      ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(w - padR, gy); ctx.stroke();
      ctx.setLineDash([]);
      if (idx !== 1) {
        ctx.fillStyle = tv === 0 ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.48)';
        ctx.fillText((tv >= 0 ? '+' : '') + tv.toFixed(1) + '%', 3, gy + 3);
      }
    });

    /* Area gradient fill under curve */
    var lastVal = vals[vals.length - 1];
    var strokeCol = lastVal >= 0 ? '#7ce0c3' : '#ff8484';
    var y0 = yAt(0);
    var grad = ctx.createLinearGradient(0, padT, 0, splitY);
    grad.addColorStop(0, lastVal >= 0 ? 'rgba(124,224,195,0.32)' : 'rgba(255,132,132,0.30)');
    grad.addColorStop(1, 'rgba(124,224,195,0.01)');
    ctx.beginPath();
    ctx.moveTo(xAt(0), y0);
    pts.forEach(function (p, i) { ctx.lineTo(xAt(i), yAt(Number(p.pct) || 0)); });
    ctx.lineTo(xAt(pts.length - 1), y0);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    /* Main equity % line + trade nodes */
    ctx.beginPath();
    pts.forEach(function (p, i) {
      var x = xAt(i), y = yAt(Number(p.pct) || 0);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = 2;
    ctx.stroke();

    /* Peak & current callout dots */
    var peakIdx = 0;
    vals.forEach(function (v, i) { if (v > vals[peakIdx]) peakIdx = i; });
    [[peakIdx, '#f6c872', '峰 '], [pts.length - 1, strokeCol, '现 ']].forEach(function (item) {
      var idx = item[0], col = item[1], pre = item[2];
      var px = xAt(idx), py = yAt(vals[idx]);
      ctx.beginPath(); ctx.arc(px, py, 3.2, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill();
      ctx.fillStyle = col;
      var lbl = pre + (vals[idx] >= 0 ? '+' : '') + vals[idx].toFixed(1) + '%';
      ctx.fillText(lbl, Math.min(w - padR - 54, Math.max(padL + 4, px - 18)), Math.max(padT + 10, py - 7));
    });

    /* Divider line between Equity Curve & Synchronized Per-Trade PnL % Histogram */
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.beginPath(); ctx.moveTo(padL, splitY); ctx.lineTo(w - padR, splitY); ctx.stroke();

    /* Bottom Pane: Per-trade % PnL bars synchronized along same X axis */
    cv._eqGeom = { pts: pts, closedRev: closedRev, padL: padL, padR: padR, padT: padT, splitY: splitY, barTop: barTop, barH: barH, pw: pw };
    var hovIdx = (S.eqHover != null && S.eqHover >= 0 && S.eqHover < pts.length) ? S.eqHover : null;
    var hovBarIdx = (hovIdx != null && closedRev.length)
      ? Math.round((hovIdx / Math.max(1, pts.length - 1)) * (closedRev.length - 1))
      : null;
    if (closedRev.length) {
      var bVals = closedRev.map(function (r) { return Number(r.acct_pct) || 0; });
      var maxAbs = Math.max(1.5, Math.max.apply(null, bVals.map(Math.abs)));
      var midY = barTop + barH / 2;
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.beginPath(); ctx.moveTo(padL, midY); ctx.lineTo(w - padR, midY); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.fillText('单笔%', 4, midY + 3);
      var slotW = pw / Math.max(1, closedRev.length);
      var bw = Math.max(3, Math.min(18, slotW * 0.68));
      closedRev.forEach(function (r, i) {
        var v = Number(r.acct_pct) || 0;
        var cx = padL + (i + 0.5) * slotW;
        var bh = Math.max(2, (Math.abs(v) / maxAbs) * (barH / 2 - 3));
        var by = v >= 0 ? midY - bh : midY;
        var isH = hovBarIdx === i;
        ctx.fillStyle = r.expectation_tag === 'TREND_CAPTURED'
          ? (isH ? '#b6ffea' : '#7ce0c3')
          : (v > 0 ? (isH ? '#b2d8ff' : '#7ab8ff') : (isH ? '#ffb2b2' : '#ff8484'));
        ctx.fillRect(cx - bw / 2, by, bw, bh);
        if (isH) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1;
          ctx.strokeRect(cx - bw / 2 - 0.5, by - 0.5, bw + 1, bh + 1);
        }
      });
    }

    /* Synchronized Crosshair & Callout on Hover */
    if (hovIdx != null) {
      var hx = xAt(hovIdx), hy = yAt(vals[hovIdx]);
      ctx.strokeStyle = 'rgba(235,209,151,0.46)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(hx, padT); ctx.lineTo(hx, h - padB); ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(hx, hy, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(235,209,151,0.24)'; ctx.fill();
      ctx.beginPath(); ctx.arc(hx, hy, 3.1, 0, Math.PI * 2);
      ctx.fillStyle = '#fff5d6'; ctx.fill();

      var tr = (hovBarIdx != null && closedRev[hovBarIdx]) ? closedRev[hovBarIdx] : null;
      var cumTxt = '累计 ' + (vals[hovIdx] >= 0 ? '+' : '') + vals[hovIdx].toFixed(2) + '%';
      var callout = cumTxt;
      if (tr) {
        var symS = String(tr.pair || tr.symbol || '').split('/')[0];
        var sideS = String(tr.side || tr.direction || '').toUpperCase().indexOf('SHORT') >= 0 ? '空' : '多';
        var tp = Number(tr.acct_pct) || 0;
        var tagS = tr.expectation_tag === 'TREND_CAPTURED' ? '单边捕获' : (tp > 0 ? '波段小盈' : '试错成本');
        callout = '#' + (tr.trade_id || tr.id || (hovBarIdx + 1)) + ' ' + symS + ' ' + sideS +
          ' ' + (tp >= 0 ? '+' : '') + tp.toFixed(2) + '% · ' + cumTxt;
        if ($('strat-summary-badge')) {
          $('strat-summary-badge').textContent = callout + ' · ' + tagS;
        }
      } else if ($('strat-summary-badge')) {
        $('strat-summary-badge').textContent = cumTxt;
      }
      ctx.font = '600 9.5px ui-monospace, SFMono-Regular, monospace';
      var cwTxt = ctx.measureText(callout).width + 10;
      var cxPill = CLAMP(hx - cwTxt / 2, padL + 2, w - padR - cwTxt - 2);
      drawPill(ctx, cxPill, padT + 8, callout, 'rgba(13,18,28,0.94)', '#f6e7c1', false);
    }

    if ($('eq-curve-badge')) {
      $('eq-curve-badge').textContent = '累计 ' + (lastVal >= 0 ? '+' : '') + lastVal.toFixed(2) + '% · 仅比例';
    }
  }

  function filteredClosedTrades() {
    var rows = (S.analytics && S.analytics.closed_trades) || [];
    if (S.pnlFilter === 'all') return rows;
    return rows.filter(function (r) { return r.expectation_tag === S.pnlFilter; });
  }

  function drawPnlReviewBars() {
    var cv = $('pnl-review-canvas'), empty = $('pnl-empty');
    if (!cv) return;
    var rows = filteredClosedTrades().slice(0, 36).reverse();
    if (!rows.length) { if (empty) empty.hidden = false; return; }
    if (empty) empty.hidden = true;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = cv.clientWidth || 460, h = cv.clientHeight || 126;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    var ctx = cv.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);
    var vals = rows.map(function (r) { return Number(r.acct_pct) || 0; });
    var maxAbs = Math.max(1.5, Math.max.apply(null, vals.map(Math.abs)));
    var padL = 38, padR = 10, padT = 10, padB = 14;
    var pw = w - padL - padR, ph = h - padT - padB;
    var midY = padT + ph / 2;
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.beginPath(); ctx.moveTo(padL, midY); ctx.lineTo(w - padR, midY); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.font = '10px ui-monospace, SFMono-Regular, monospace';
    ctx.fillText('+' + maxAbs.toFixed(1) + '%', 2, padT + 8);
    ctx.fillText('0%', 14, midY + 3);
    ctx.fillText('-' + maxAbs.toFixed(1) + '%', 2, h - padB);
    var bw = Math.max(3, (pw / rows.length) - 3);
    rows.forEach(function (r, i) {
      var v = Number(r.acct_pct) || 0;
      var x = padL + i * (pw / rows.length) + 1.5;
      var bh = Math.max(2, (Math.abs(v) / maxAbs) * (ph / 2 - 4));
      var y = v >= 0 ? midY - bh : midY;
      ctx.fillStyle = r.expectation_tag === 'TREND_CAPTURED' ? '#7ce0c3' : (v > 0 ? '#7ab8ff' : '#ff8484');
      ctx.fillRect(x, y, bw, bh);
    });
  }

  function renderPnlReviewList() {
    var box = $('pnl-review-list');
    if (!box) return;
    var rows = filteredClosedTrades();
    if (!rows.length) { box.innerHTML = '<div class="intel-empty">当前筛选下暂无平仓复盘记录</div>'; return; }
    box.innerHTML = rows.map(function (r) {
      var tagCls = r.expectation_tag === 'TREND_CAPTURED' ? 'trend' : (r.expectation_tag === 'SMALL_WIN' ? 'small' : 'trial');
      var pctCls = r.acct_pct >= 0 ? 'up' : 'dn';
      var pctTxt = (r.acct_pct >= 0 ? '+' : '') + Number(r.acct_pct).toFixed(2) + '%';
      var usdtTxt = isNum(r.pnl_usdt) ? ((Number(r.pnl_usdt) >= 0 ? '+' : '') + Number(r.pnl_usdt).toFixed(2) + 'U') : '';
      var feeTxt = isNum(r.fee_usdt) ? (' · 费 ' + Number(r.fee_usdt).toFixed(3) + 'U') : '';
      var moveTxt = '标的 ' + (r.price_pct >= 0 ? '+' : '') + Number(r.price_pct).toFixed(2) + '%' + feeTxt;
      var dt = bjTime(dateOf(r.close_date || r.open_date));
      var newsHtml = r.news_hint ? '<div class="pr-news">新闻催化：' + esc(r.news_hint) + '</div>' : '';
      var symClean = normSym(r.sym || r.pair);
      return '<div class="pr-row" data-on="jumpSym|' + esc(symClean) + '" title="点击回到顶部主图查看 ' + esc(symClean) + ' K 线">' +
        '<div class="pr-top"><div class="pr-left"><b>#' + esc(String(r.id)) + ' ' + esc(symClean) + '</b>' +
        '<span class="hr-side ' + (r.side === 'SHORT' ? 'short' : 'long') + '">' + (r.side === 'SHORT' ? '空' : '多') + '</span>' +
        '<span class="pr-tag ' + tagCls + '">' + esc(r.expectation_label) + '</span></div>' +
        '<div class="pr-right">' + (usdtTxt ? ('<span class="pr-usdt ' + pctCls + '">' + esc(usdtTxt) + '</span>') : '') +
        '<span class="pr-pct ' + pctCls + '">' + esc(pctTxt) + '</span></div></div>' +
        '<div class="pr-meta"><span>' + esc(dt) + ' · ' + esc(r.exit_label) + (r.hold_hours != null ? ' · 持仓 ' + r.hold_hours + 'h' : '') + '</span><span>' + esc(moveTxt) + '</span></div>' +
        newsHtml + '</div>';
    }).join('');
  }

  function loadStatus(attempt) {
    attempt = attempt || 1;
    return api('/api/status?view=overview', 30000).then(function (j) {
      if (!j || !j.schema) throw new Error('snapshot warming up');
      S.status = j; S.loadedAt = Date.now();
      S.errors = [];
      renderAll();
      if (!startWallpapers.done) startWallpapers();
    }).catch(function (err) {
      S.errors.push('status: ' + err.message);
      if (!S.status) $('top-health-txt').textContent = attempt < 12 ? '快照预热中 · 正在重试' : '实时数据读取失败';
      /* 服务刚重启时 /api/status 会先返回 503，进行快速退避重试，而不是等 60s 轮询 */
      if (attempt < 12 && /50\d|warming|HTTP 5/i.test(String(err && err.message) + ' HTTP ' + '')) {
        return delay(1200).then(function () { return loadStatus(attempt + 1); });
      }
      if (attempt < 12 && /HTTP 503|warming|HTTP 502|HTTP 504/.test(String(err && err.message))) {
        return delay(1200).then(function () { return loadStatus(attempt + 1); });
      }
    });
  }
  function loadNews(attempt) {
    attempt = attempt || 1;
    return api('/api/news-workbench?limit=40', 30000).then(function (j) {
      if (!j || !j.schema) throw new Error('news warming up');
      S.news = j; renderAll();
    }).catch(function (err) {
      /* 服务重启后的 503/超时不要写死空集，退避重试，避免首屏新闻与日程整块空白 */
      if (attempt < 4) return delay(1500 * attempt).then(function () { return loadNews(attempt + 1); });
      if (!S.news) { S.news = { events: [], calendar: [] }; renderAll(); }
      S.errors.push('news: ' + (err && err.message));
    });
  }

  /* ---------------- Commercial Edition: Settings, Vault, Pre-Trade Gate Tester & Branding ---------------- */
  S.branding = null;
  S.license = null;
  S.vault = null;
  S.risk = null;
  S.demoBalanceMask = true;

  function apiPost(url, body) {
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {})
    }).then(function (r) {
      return r.json().then(function (j) {
        if (!r.ok) throw new Error((j && (j.error || j.message)) || ('HTTP ' + r.status));
        return j;
      });
    });
  }

  function applyBranding() {
    var b = S.branding || {};
    var en = uiEn();
    if (b.brand_badge && $('brand-badge')) $('brand-badge').textContent = b.brand_badge;
    if ($('legal-pill')) $('legal-pill').textContent = en ? 'DISCLAIMER' : '免责声明';
    if ($('legal-disclaimer-text')) {
      $('legal-disclaimer-text').textContent = en
        ? (b.footer_disclaimer || "This tool is for informational, risk-monitoring, and data visualization purposes only. It does not constitute financial advice. All trades are executed by the user's own API. Trade at your own risk.")
        : '本工具仅供风控监测、信息展示与数据可视化参考，不构成任何投资建议。所有交易均由用户自有 API 执行，风险自负。';
    }
    if (b.demo_mode != null && S.vault && S.vault.services && S.vault.services.binance && S.vault.services.binance.status !== 'connected') {
      S.demoBalanceMask = true;
    }
  }

  function loadBranding() {
    return api('/api/branding', 8000).then(function (j) {
      if (j && j.schema === 'atlas_terminal_branding_v1') {
        S.branding = j;
        applyBranding();
      }
    }).catch(function () { applyBranding(); });
  }

  function renderLicense() {
    var l = S.license; if (!l) return;
    var en = uiEn();
    if ($('lic-tier-badge')) {
      $('lic-tier-badge').textContent = l.tier || 'DEMO';
      $('lic-tier-badge').className = 'badge ' + (l.activated ? 'teal' : 'gold');
    }
    if ($('brand-badge') && l.tier) $('brand-badge').textContent = l.tier;
    if ($('lic-machine-id')) $('lic-machine-id').textContent = l.machine_id || '—';
    if ($('lic-status-txt')) {
      $('lic-status-txt').textContent = l.activated
        ? (en ? ('Activated ' + (l.license_mask || '') + ' · Offline grace ' + l.grace_days_left + 'd') : ('已激活 ' + (l.license_mask || '') + ' · 离线宽限 ' + l.grace_days_left + ' 天'))
        : (en ? 'Inactive (Free DEMO Mode)' : '未激活（免费演示模式）');
    }
    if ($('lic-msg')) {
      var m = String(l.message || '');
      if (!en && /^Static public demo mode/i.test(m)) m = '当前为公开只读演示模式（本地自托管可绑定正版授权）。';
      $('lic-msg').textContent = m;
    }
  }

  function renderVault() {
    var v = S.vault && S.vault.services; if (!v) return;
    var en = uiEn();
    ['binance', 'ai', 'news', 'notify'].forEach(function (svc) {
      var s = v[svc] || {};
      var b = $('vb-st-' + svc), m = $('vb-msg-' + svc);
      if (b) {
        b.textContent = s.status === 'connected' ? (en ? 'Connected' : '正常运行') : (s.configured ? (en ? 'Encrypted' : '已加密保存') : (en ? 'Unconfigured' : '未配置'));
        b.className = 'badge ' + (s.status === 'connected' ? 'teal' : (s.configured ? 'gold' : ''));
      }
      if (m) {
        var tail = (s.fields && (s.fields.api_key || s.fields.tg_bot_token || s.fields.endpoint)) || '';
        var rawMsg = String(s.message || (en ? 'Unconfigured' : '未配置'));
        if (!en && /^Public Demo \(read-only\)/i.test(rawMsg)) rawMsg = '公开只读演示模式（本地自托管可加密保存）';
        if (en && /未配置/.test(rawMsg)) rawMsg = 'Unconfigured';
        m.textContent = rawMsg + (tail ? (' · ' + tail) : '');
      }
    });
    var bin = v.binance || {};
    if ($('kpi-acct-val')) {
      if (bin.status === 'connected' && isNum(nv(bin.balance_usdt)) && !S.demoBalanceMask) {
        $('kpi-acct-val').textContent = '$' + fmt(bin.balance_usdt, 2) + ' USDT';
        if ($('kpi-acct-badge')) $('kpi-acct-badge').textContent = en ? 'API Connected' : 'API 已连通';
      } else if (S.branding && S.branding.demo_mode !== false) {
        $('kpi-acct-val').textContent = en ? 'DEMO ACCOUNT' : '演示账户';
        if ($('kpi-acct-badge')) $('kpi-acct-badge').textContent = bin.status === 'connected' ? (en ? 'Connected · Masked' : '已连通 · 隐私遮罩') : (en ? 'Demo Mode' : '演示模式');
      }
    }
  }

  function renderRiskForm() {
    var r = S.risk; if (!r) return;
    if ($('rf-max-loss')) $('rf-max-loss').value = r.max_loss_per_trade_pct;
    if ($('rf-max-lev')) $('rf-max-lev').value = r.max_total_leverage;
    if ($('rf-max-pos')) $('rf-max-pos').value = r.max_open_positions;
    if ($('rf-max-sec')) $('rf-max-sec').value = r.max_sector_positions;
    if ($('rf-stop-eq') && r.max_stop_distance_equity_pct != null) $('rf-stop-eq').value = r.max_stop_distance_equity_pct;
    if ($('rf-stop-cr') && r.max_stop_distance_crypto_pct != null) $('rf-stop-cr').value = r.max_stop_distance_crypto_pct;
    if ($('rf-fomc-h')) $('rf-fomc-h').value = r.fomc_blackout_hours;
    if ($('rf-unprot-fc') && r.fail_closed_on_unprotected != null) $('rf-unprot-fc').checked = !!r.fail_closed_on_unprotected;
    if ($('rf-news-veto')) $('rf-news-veto').checked = !!r.news_veto_enabled;
    if ($('rf-fomc-on')) $('rf-fomc-on').checked = !!r.fomc_blackout_enabled;
    if ($('rf-earn-on')) $('rf-earn-on').checked = !!r.earnings_guard_enabled;
    if ($('rf-demo-mask')) $('rf-demo-mask').checked = !!S.demoBalanceMask;
  }

  function loadSettingsSuite() {
    api('/api/license/status', 8000).then(function (j) { S.license = j; renderLicense(); }).catch(function () {});
    api('/api/settings/vault', 8000).then(function (j) { S.vault = j; renderVault(); }).catch(function () {});
    api('/api/settings/risk', 8000).then(function (j) { S.risk = j; renderRiskForm(); }).catch(function () {});
  }

  function bindSettingsActions() {
    var actBtn = $('btn-lic-activate'), deactBtn = $('btn-lic-deactivate');
    if (actBtn) actBtn.addEventListener('click', function () {
      var k = ($('lic-key-input') && $('lic-key-input').value) || '';
      if ($('lic-msg')) $('lic-msg').textContent = '正在校验机器码与授权…';
      apiPost('/api/license/activate', { license_key: k }).then(function (j) {
        S.license = j; renderLicense();
        if ($('lic-key-input')) $('lic-key-input').value = '';
      }).catch(function (e) { if ($('lic-msg')) $('lic-msg').textContent = '激活失败：' + e.message; });
    });
    if (deactBtn) deactBtn.addEventListener('click', function () {
      var k = ($('lic-key-input') && $('lic-key-input').value) || '';
      apiPost('/api/license/deactivate', { license_key: k }).then(function (j) {
        S.license = j; renderLicense();
      }).catch(function (e) { if ($('lic-msg')) $('lic-msg').textContent = '解绑失败：' + e.message; });
    });

    var riskBtn = $('btn-risk-save');
    if (riskBtn) riskBtn.addEventListener('click', function () {
      S.demoBalanceMask = !!($('rf-demo-mask') && $('rf-demo-mask').checked);
      var body = {
        max_loss_per_trade_pct: Number($('rf-max-loss').value),
        max_total_leverage: Number($('rf-max-lev').value),
        max_open_positions: Number($('rf-max-pos').value),
        max_sector_positions: Number($('rf-max-sec').value),
        max_stop_distance_equity_pct: Number($('rf-stop-eq') ? $('rf-stop-eq').value : 6.0),
        max_stop_distance_crypto_pct: Number($('rf-stop-cr') ? $('rf-stop-cr').value : 8.0),
        fomc_blackout_hours: Number($('rf-fomc-h').value),
        fail_closed_on_unprotected: !!($('rf-unprot-fc') ? $('rf-unprot-fc').checked : true),
        news_veto_enabled: !!$('rf-news-veto').checked,
        fomc_blackout_enabled: !!$('rf-fomc-on').checked,
        earnings_guard_enabled: !!$('rf-earn-on').checked
      };
      apiPost('/api/settings/risk', body).then(function (j) {
        S.risk = j; renderRiskForm(); renderVault();
        if ($('risk-msg')) $('risk-msg').textContent = '风控参数已保存并实时生效';
      }).catch(function (e) { if ($('risk-msg')) $('risk-msg').textContent = '保存失败：' + e.message; });
    });
    if ($('rf-demo-mask')) $('rf-demo-mask').addEventListener('change', function () {
      S.demoBalanceMask = !!$('rf-demo-mask').checked;
      renderVault();
    });

    var ptcBtn = $('btn-ptc-test'), ptcOut = $('ptc-out'), ptcBar = $('ptc-verdict-bar');
    var ptcHuman = $('ptc-human-box'), ptcJsonCap = $('ptc-json-cap');
    var lastPtcState = null;

    function isUiEn() {
      return String(document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
    }

    function fmtFixPx(v) {
      var n = Number(v);
      if (!isFinite(n) || n <= 0) return '';
      if (n >= 1000) return n.toFixed(2);
      if (n >= 10) return n.toFixed(2);
      return n.toFixed(4);
    }

    function explainViolation(v, en, req) {
      var code = String((v && v.code) || '');
      var d = (v && v.details) || {};
      var reason = String((v && v.reason) || '');
      var r = req || {};
      var entryPx = Number(r.entry_price || 0);
      var stopPx = Number(r.stop_price || 0);
      var eq = Number(r.equity_usdt || 0);
      var sideU = String(r.side || '').toUpperCase();
      if (code === 'FINAL_STOP_DISTANCE_INVALID') {
        var sp = isNum(d.stop_pct) ? Number(d.stop_pct).toFixed(2) + '%' : '';
        var mp = isNum(d.max_stop_pct) ? Number(d.max_stop_pct).toFixed(1) + '%' : '';
        var fixStop = '';
        if (entryPx > 0 && isNum(d.max_stop_pct) && (sideU === 'LONG' || sideU === 'SHORT')) {
          var maxFrac = Number(d.max_stop_pct) / 100;
          var boundPx = sideU === 'LONG' ? entryPx * (1 - maxFrac) : entryPx * (1 + maxFrac);
          var opStr = sideU === 'LONG' ? '&gt;= ' : '&lt;= ';
          fixStop = en
            ? ('<br><i>→ Remediation: tighten stop_price to ' + opStr + fmtFixPx(boundPx) + ' (within ' + mp + ' cap) or skip this chase entry.</i>')
            : ('<br><i>→ 合规修复建议：将止损价收紧至 ' + opStr + fmtFixPx(boundPx) + '（不超过 ' + mp + ' 上限），或直接放弃追高单。</i>');
        }
        return (en
          ? ('<b>Stop too wide:</b> planned stop distance ' + (sp ? sp + ' ' : '') + 'exceeds the ' + (mp || 'configured') + ' cap for this asset class — prevents chasing extended moves.')
          : ('<b>止损太宽被拦：</b>计划止损宽度' + (sp ? (' ' + sp + ' ') : '') + '超出了当前板块上限' + (mp ? (' ' + mp) : '') + '，防止追高杀跌扛大单。')) + fixStop;
      }
      if (code === 'TRADE_RISK_EXCEEDS_LIMIT') {
        var lp = isNum(d.projected_loss_pct) ? Number(d.projected_loss_pct).toFixed(2) + '%' : '';
        var lim = isNum(d.limit_pct) ? Number(d.limit_pct).toFixed(2) + '%' : '';
        var fixNotional = '';
        if (eq > 0 && entryPx > 0 && stopPx > 0 && isNum(d.limit_pct)) {
          var sFrac = Math.abs(entryPx - stopPx) / entryPx;
          if (sFrac > 0) {
            var maxNot = (eq * (Number(d.limit_pct) / 100)) / sFrac;
            fixNotional = en
              ? ('<br><i>→ Remediation: reduce notional_usdt to &lt;= ' + maxNot.toFixed(2) + ' (at current stop width) to stay within the ' + lim + ' risk budget.</i>')
              : ('<br><i>→ 合规修复建议：当前止损宽度下，将名义本金降至 &lt;= ' + maxNot.toFixed(2) + ' USDT 即可回到 ' + lim + ' 亏损红线内。</i>');
          }
        }
        return (en
          ? ('<b>Single-trade risk exceeds budget:</b> stopping out would lose ' + (lp || 'too much') + ', above your ' + (lim || '1.00%') + ' per-trade risk ceiling.')
          : ('<b>单笔亏损超红线：</b>按当前仓位和止损宽度测算，一旦扫损将亏损 ' + (lp || '超标') + '，高于你设定的单笔上限 ' + (lim || '1.00%') + '。')) + fixNotional;
      }
      if (code === 'CATALYST_VETO_ACTIVE') {
        var hl = (Array.isArray(d.headlines) && d.headlines[0]) ? d.headlines[0] : reason;
        return en
          ? ('<b>Counter-trend News VETO:</b> a fresh major catalyst (' + esc(hl) + ') contradicts this trade direction — blocks fighting breaking headlines.')
          : ('<b>重大新闻逆向拦截（VETO）：</b>检测到 24h 内反向催化消息（' + esc(hl) + '），禁止顶着重大消息硬开逆势单。');
      }
      if (code === 'ENTRY_PAUSE_ACTIVE') {
        var epR = d.reason || reason || 'Holiday / thin-market pause';
        return en
          ? ('<b>Layer-8 Holiday Entry Pause active:</b> ' + esc(epR) + ' — blocks brand-new entries only; open stops & exits remain unaffected.')
          : ('<b>第 8 层「节假日 / 薄盘禁新开」已开启：</b>' + esc(epR) + '；仅拦截全新开仓，不影响现有持仓止损与平仓。');
      }
      if (code === 'ENTRY_PAUSE_FILE_INVALID') {
        return en
          ? ('<b>Fail-Closed system lock:</b> entry_pause file is corrupted or unreadable, so all new entries are denied by default.')
          : ('<b>系统 Fail-Closed 保护拦截：</b>entry_pause 开关文件损坏或无法读取，门禁默认拒单保护账户。');
      }
      if (code === 'EARNINGS_WINDOW_24H_PROTECTION') {
        var evTxt = (Array.isArray(d.events) && d.events[0]) ? d.events[0] : reason;
        return en
          ? ('<b>US Earnings ±24h Guard:</b> ' + esc(evTxt) + ' — blocks opening new positions right into earnings gap risk.')
          : ('<b>美股财报 ±24h 避险拦截：</b>' + esc(evTxt) + '，避免在财报跳空窗口前开新仓赌财报。');
      }
      if (code === 'FOMC_MACRO_BLACKOUT_ACTIVE') {
        var mTxt = (Array.isArray(d.events) && d.events[0]) ? d.events[0] : reason;
        return en
          ? ('<b>Macro Blackout Window:</b> ' + esc(mTxt) + ' — pauses new entries before high-volatility Fed / CPI / NFP releases.')
          : ('<b>宏观高波黑窗拦截：</b>' + esc(mTxt) + '，在 FOMC / CPI / 非农发布窗口内暂停开新仓。');
      }
      if (code === 'STOP_PRICE_MISSING') {
        return en
          ? ('<b>Missing hard stop-loss:</b> Fail-Closed rule requires both a positive entry price and stop price before any order is allowed.')
          : ('<b>缺少硬止损价：</b>Fail-Closed 规则强制每笔开仓都必须同时给出有效的入场价与止损价，严禁裸奔下单。');
      }
      if (code === 'STOP_DIRECTION_INVALID') {
        var fixDir = entryPx > 0
          ? (en
            ? ('<br><i>→ Remediation: set stop_price below ' + fmtFixPx(entryPx) + ' for LONG or above ' + fmtFixPx(entryPx) + ' for SHORT.</i>')
            : ('<br><i>→ 合规修复建议：做多止损需低于 ' + fmtFixPx(entryPx) + '，做空止损需高于 ' + fmtFixPx(entryPx) + '。</i>'))
          : '';
        return (en
          ? ('<b>Stop price on wrong side:</b> LONG stops must be below entry; SHORT stops must be above entry.')
          : ('<b>止损方向填反了：</b>做多（LONG）止损必须低于入场价，做空（SHORT）止损必须高于入场价。')) + fixDir;
      }
      if (code === 'EXISTING_POSITION_UNPROTECTED') {
        var syms = Array.isArray(d.unprotected_symbols) ? d.unprotected_symbols.join(', ') : '';
        return en
          ? ('<b>Unprotected open position detected:</b> ' + esc(syms || reason) + ' has no exchange stop-loss; new entries are locked until covered.')
          : ('<b>检测到未挂硬止损的裸仓：</b>' + esc(syms || reason) + ' 缺少交易所止损单，补齐保护前禁止再开任何新仓。');
      }
      if (code === 'POSITION_SLOT_FULL') {
        return en
          ? ('<b>Portfolio slot cap reached:</b> open positions (' + esc(String(d.open_count || '')) + '/' + esc(String(d.limit || '')) + ') are already at max capacity.')
          : ('<b>总持仓槽位已满：</b>当前在仓数量（' + esc(String(d.open_count || '')) + '/' + esc(String(d.limit || '')) + '）已达上限，需先平仓腾槽。');
      }
      if (code === 'SECTOR_CORRELATION_CAP') {
        return en
          ? ('<b>Sector correlation cap:</b> cluster ' + esc(String(d.sector || '')) + ' already holds max slots — prevents correlated drawdown.')
          : ('<b>同板块相关性限仓：</b>风险簇 ' + esc(String(d.sector || '')) + ' 持仓已达上限，防止同向波动连环亏损。');
      }
      if (code === 'LEVERAGE_EXCEEDS_LIMIT') {
        var levLim = esc(String(d.limit || ''));
        return en
          ? ('<b>Total leverage cap exceeded:</b> projected account leverage (' + esc(String(d.projected_leverage || '')) + 'x) exceeds your ' + levLim + 'x limit.<br><i>→ Remediation: trim notional_usdt or reduce open exposure so gross leverage stays &lt;= ' + levLim + 'x.</i>')
          : ('<b>账户总杠杆超限：</b>加上这笔订单后总杠杆将达到 ' + esc(String(d.projected_leverage || '')) + 'x，超过上限 ' + levLim + 'x。<br><i>→ 合规修复建议：缩减下单名义本金或先平掉部分旧仓，将总杠杆控制在 &lt;= ' + levLim + 'x 以内。</i>');
      }
      if (code === 'INVALID_SYMBOL_OR_SIDE') {
        return en
          ? ('<b>Incomplete order payload:</b> valid symbol and direction (LONG / SHORT) are required.')
          : ('<b>下单参数不完整：</b>必须提供有效的合约代码与方向（LONG / SHORT）。');
      }
      return '<b>' + esc(code || 'RISK_RULE') + '：</b>' + esc(reason || code);
    }

    function renderPreTradeHuman() {
      if (!ptcHuman || !lastPtcState) return;
      var en = isUiEn();
      if (lastPtcState.kind === 'verify') {
        var vj = lastPtcState.data || {};
        var ok = !!vj.ok;
        var cnt = Number(vj.checked || 0);
        ptcHuman.hidden = false;
        if (ptcJsonCap) ptcJsonCap.hidden = false;
        ptcHuman.className = 'ptc-human-box ' + (ok ? (cnt > 0 ? 'ok' : 'shadow') : 'blocked');
        if (ok && cnt > 0) {
          ptcHuman.innerHTML =
            '<div class="ptc-hm-head">' + (en
              ? ('✓ SHA-256 Audit Chain Verified (' + cnt + ' records intact)')
              : ('✓ 防篡改审计链完整无缺（已逐条核验 ' + cnt + ' 条记录）')) + '</div>' +
            '<div class="ptc-hm-tip">' + (en
              ? ('Every decision from seq #' + vj.first_seq + ' to #' + vj.last_seq + ' chains its SHA-256 hash to the previous line — altering even 1 byte breaks verification.')
              : ('从序号 #' + vj.first_seq + ' 到 #' + vj.last_seq + '，每条放行/拦单回执都把上一条的 SHA-256 指纹锁进下一条；事后哪怕改动 1 个字符都会立刻报红。')) + '</div>';
        } else if (ok) {
          ptcHuman.innerHTML =
            '<div class="ptc-hm-head">' + (en
              ? 'ℹ Audit chain is empty (0 checks recorded yet)'
              : 'ℹ 审计链目前还没有记录（0 条）') + '</div>' +
            '<div class="ptc-hm-tip">' + (en
              ? 'Click any preset button above first to generate a Pre-Trade decision receipt, then verify the SHA-256 hash chain.'
              : '先点击上方任意一个「一键场景」按钮生成风控回执，再点「校验 SHA-256 审计链」即可看到逐条链式验真结果。') + '</div>';
        } else {
          ptcHuman.innerHTML =
            '<div class="ptc-hm-head">' + (en ? '✕ Audit Chain Tamper / Integrity Error' : '✕ 审计链校验失败（检测到异常或篡改）') + '</div>' +
            '<div class="ptc-hm-tip">' + esc(String(vj.error || 'Unknown error')) + '</div>';
        }
        return;
      }

      var j = lastPtcState.data || {};
      var dec = String(j.decision || (j.allow ? 'ALLOW' : 'DENY'));
      var isShadow = dec === 'SHADOW_ALLOW';
      var isOk = dec === 'ALLOW';
      var tone = isShadow ? 'shadow' : (isOk ? 'ok' : 'blocked');
      var symLabel = esc(String(j.symbol || '—')) + ' ' + esc(String(j.side || ''));
      var viols = Array.isArray(j.violations) ? j.violations : [];
      var head = '';
      var tip = '';
      if (isOk) {
        head = en
          ? ('✓ ALLOWED — All 8 risk layers passed for ' + symLabel + '; your bot may submit this order.')
          : ('✓ 合规放行（ALLOW）— ' + symLabel + ' 已通过全部 8 层风控校验，机器人可以正常发单。');
        tip = en
          ? 'Stop width, per-trade risk budget, stop coverage, earnings/macro windows, news veto, and entry_pause are all clear.'
          : '止损宽度、单笔亏损预算、现有持仓止损覆盖、财报/宏观黑窗、新闻催化与第 8 层暂停开关全部通过，并已写入 SHA-256 审计链。';
      } else if (isShadow) {
        head = en
          ? ('◎ SHADOW ALLOW (Dry Run) — ' + symLabel + ' triggered ' + viols.length + ' rule(s), logged to audit & /metrics without blocking your bot.')
          : ('◎ 影子试跑放行（SHADOW_ALLOW）— ' + symLabel + ' 触发了 ' + viols.length + ' 条风控红线；本次不中断机器人发单，但已完整记入审计链与 /metrics。');
        tip = en
          ? 'Use shadow mode for your first 1–2 weeks to verify false positives with zero live impact; switch to enforce when ready to hard-block.'
          : '为什么有影子模式？刚接入自己策略时先开 shadow 零风险试跑几天，确认规则不误杀后再一键切到 enforce 严格拦单。';
      } else {
        head = en
          ? ('✕ BLOCKED (DENY) — ' + symLabel + ' failed ' + viols.length + ' risk rule(s); your bot receives allow: false and will NOT place the order.')
          : ('✕ 严格拦单（DENY）— ' + symLabel + ' 触发了 ' + viols.length + ' 条风控红线，机器人收到 allow: false 后不会向交易所发单：');
        tip = en
          ? 'Tip: Click "SHADOW · NBIS Dry Run" to see audit-only mode, or "ALLOW · BTC Compliant" to see a clean pass. The black box below is the raw JSON your Freqtrade/CCXT bot parses.'
          : '对照体验：点上方「SHADOW · NBIS 影子试跑」可对比仅记录不拦单，点「ALLOW · BTC 合规放行」可看通过态；下方黑框是给 Freqtrade / CCXT 程序读取的原始 JSON。';
      }
      var listHtml = viols.length
        ? ('<ol class="ptc-hm-list">' + viols.map(function (v) { return '<li>' + explainViolation(v, en, lastPtcState.req) + '</li>'; }).join('') + '</ol>')
        : '';
      ptcHuman.hidden = false;
      if (ptcJsonCap) ptcJsonCap.hidden = false;
      ptcHuman.className = 'ptc-human-box ' + tone;
      ptcHuman.innerHTML =
        '<div class="ptc-hm-head">' + head + '</div>' +
        listHtml +
        '<div class="ptc-hm-tip">' + tip + '</div>';
    }

    window.addEventListener('atlas:lang-change', function () {
      if (lastPtcState) setTimeout(renderPreTradeHuman, 20);
    });

    function runPreTradeTest() {
      if (!ptcOut) return;
      ptcOut.textContent = isUiEn() ? 'Calling POST /api/v1/pre-trade-check ...' : '正在调用 POST /api/v1/pre-trade-check …';
      ptcOut.className = 'ptc-out';
      if (ptcBar) ptcBar.hidden = true;
      if (ptcHuman) ptcHuman.hidden = true;
      var payload = {
        mode: ($('ptc-mode') && $('ptc-mode').value) || 'enforce',
        account_id: ($('ptc-acct') && $('ptc-acct').value) || 'desk-main',
        strategy_id: ($('ptc-strat') && $('ptc-strat').value) || 'ai-breakout',
        symbol: ($('ptc-sym') && $('ptc-sym').value) || 'NBIS/USDT:USDT',
        side: ($('ptc-side') && $('ptc-side').value) || 'SHORT',
        entry_price: Number(($('ptc-entry') && $('ptc-entry').value) || 0),
        stop_price: Number(($('ptc-stop') && $('ptc-stop').value) || 0),
        notional_usdt: Number(($('ptc-notional') && $('ptc-notional').value) || 200),
        equity_usdt: 1000
      };
      apiPost('/api/v1/pre-trade-check', payload).then(function (j) {
        var isShadow = String(j.decision || '') === 'SHADOW_ALLOW';
        var tone = isShadow ? 'shadow' : (j.allow ? 'ok' : 'blocked');
        ptcOut.className = 'ptc-out ' + (j.allow ? 'ok' : 'blocked');
        ptcOut.textContent = JSON.stringify(j, null, 2);
        if (ptcBar) {
          var vCnt = Array.isArray(j.violations) ? j.violations.length : (Array.isArray(j.blocked_by) ? j.blocked_by.length : 0);
          var seqTxt = j.audit && j.audit.seq != null ? ('seq #' + j.audit.seq + ' · ' + String(j.audit.entry_sha256 || '').slice(0, 12)) : 'audit logged';
          var latTxt = isNum(j.latency_ms) ? (Number(j.latency_ms).toFixed(2) + 'ms') : '<5ms';
          ptcBar.hidden = false;
          ptcBar.className = 'ptc-verdict-bar ' + tone;
          ptcBar.innerHTML =
            '<span class="ptc-vpill ' + tone + '">' + esc(j.decision || (j.allow ? 'ALLOW' : 'DENY')) + '</span>' +
            '<span class="ptc-vpill">' + esc('mode=' + (j.mode || payload.mode)) + '</span>' +
            '<span class="ptc-vpill">' + esc(j.outcome_type || (j.allow ? 'PASS' : 'BUSINESS_REJECT')) + '</span>' +
            '<span class="ptc-vpill ' + (vCnt > 0 ? 'blocked' : 'ok') + '">violations: ' + vCnt + '</span>' +
            '<span class="ptc-vpill gold">' + esc(latTxt) + '</span>' +
            '<span class="ptc-vpill">' + esc(seqTxt) + '</span>';
        }
        lastPtcState = { kind: 'check', data: j, req: payload };
        renderPreTradeHuman();
      }).catch(function (e) {
        ptcOut.className = 'ptc-out blocked';
        ptcOut.textContent = '调用失败：' + e.message;
      });
    }
    if (ptcBtn && ptcOut) {
      ptcBtn.addEventListener('click', runPreTradeTest);
    }
    var PTC_PRESETS = {
      'nbis-enforce': { mode: 'enforce', sym: 'NBIS/USDT:USDT', side: 'SHORT', entry: '84.88', stop: '91.86', notional: '200', acct: 'desk-main', strat: 'ai-breakout' },
      'nbis-shadow':  { mode: 'shadow',  sym: 'NBIS/USDT:USDT', side: 'SHORT', entry: '84.88', stop: '91.86', notional: '200', acct: 'shadow-trial', strat: 'ai-breakout' },
      'aapl-veto':    { mode: 'enforce', sym: 'AAPL/USDT:USDT', side: 'SHORT', entry: '238.50', stop: '244.00', notional: '200', acct: 'desk-main', strat: 'earnings-guard' },
      'btc-allow':    { mode: 'enforce', sym: 'BTC/USDT:USDT',  side: 'LONG',  entry: '94200', stop: '91800', notional: '300', acct: 'desk-main', strat: 'donchian-4h' }
    };
    $$('[data-ptc-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = PTC_PRESETS[btn.getAttribute('data-ptc-preset')];
        if (!p) return;
        if ($('ptc-mode')) $('ptc-mode').value = p.mode;
        if ($('ptc-sym')) $('ptc-sym').value = p.sym;
        if ($('ptc-side')) $('ptc-side').value = p.side;
        if ($('ptc-entry')) $('ptc-entry').value = p.entry;
        if ($('ptc-stop')) $('ptc-stop').value = p.stop;
        if ($('ptc-notional')) $('ptc-notional').value = p.notional;
        if ($('ptc-acct')) $('ptc-acct').value = p.acct;
        if ($('ptc-strat')) $('ptc-strat').value = p.strat;
        runPreTradeTest();
      });
    });
    var ptcVerifyBtn = $('btn-ptc-verify');
    if (ptcVerifyBtn && ptcOut) {
      ptcVerifyBtn.addEventListener('click', function () {
        ptcOut.textContent = '正在校验 SHA-256 防篡改审计链 (GET /api/v1/pre-trade-check/verify)…';
        ptcOut.className = 'ptc-out';
        api('/api/v1/pre-trade-check/verify', 8000).then(function (j) {
          var ok = !!(j && j.ok);
          ptcOut.className = 'ptc-out ' + (ok ? 'ok' : 'blocked');
          ptcOut.textContent = JSON.stringify(j, null, 2);
          if (ptcBar) {
            ptcBar.hidden = false;
            ptcBar.className = 'ptc-verdict-bar ' + (ok ? 'ok' : 'blocked');
            ptcBar.innerHTML =
              '<span class="ptc-vpill ' + (ok ? 'ok' : 'blocked') + '">' + (ok ? 'SHA-256 哈希链完整' : '审计链校验异常') + '</span>' +
              '<span class="ptc-vpill">checked: ' + esc(String(j.checked || 0)) + '</span>' +
              '<span class="ptc-vpill gold">seq: ' + esc(String(j.first_seq || 0)) + ' → ' + esc(String(j.last_seq || 0)) + '</span>';
          }
          lastPtcState = { kind: 'verify', data: j };
          renderPreTradeHuman();
        }).catch(function (e) {
          ptcOut.className = 'ptc-out blocked';
          ptcOut.textContent = '审计链校验失败：' + e.message;
        });
      });
    }

    function renderOpsGuards(ep, can) {
      var epPill = $('ep-status-pill'), epMsg = $('ep-msg');
      var canPill = $('canary-status-pill'), canMsg = $('canary-msg'), canTracks = $('canary-tracks');
      var topBadge = $('ops-guard-badge');
      var en = uiEn();
      if (ep && epPill) {
        var isAct = !!ep.active;
        epPill.className = 'badge ' + (ep.status === 'INVALID_FAIL_CLOSED' ? 'coral' : (isAct ? 'gold' : 'teal'));
        epPill.textContent = isAct
          ? (en ? 'ACTIVE · Paused' : '已启用 · 暂停新开仓')
          : (en ? 'INACTIVE · Open' : '未开启 · 正常开仓');
        if (epMsg) {
          epMsg.textContent = isAct
            ? (en
                ? ('New entries paused: ' + (ep.reason || 'Holiday pause') + (ep.until ? (' · Auto-resume ' + ep.until.slice(0, 16).replace('T', ' ') + 'Z') : ' · Manual resume'))
                : ('已暂停新开仓：' + (ep.reason || '节假日暂停') + (ep.until ? (' · 自动恢复 ' + ep.until.slice(0, 16).replace('T', ' ') + 'Z') : ' · 需手动恢复')))
            : (en ? 'Entry pause inactive · strategy running under 8-layer risk gate.' : '未启用暂停开关 · 策略按 8 层门禁正常运行。');
        }
      }
      if (can && canPill) {
        var cOk = can.status === 'PASS';
        canPill.className = 'badge ' + (cOk ? 'teal' : 'coral');
        canPill.textContent = cOk
          ? (en ? 'PASS · 3/3 Tracks Ready' : '通过 · 3/3 轨道就绪')
          : (en ? ('FAIL · ' + (can.failure_count || 1) + ' issue(s)') : ('异常 · ' + (can.failure_count || 1) + ' 项'));
        if (canTracks && can.tracks) {
          var tmap = en
            ? [['crypto_4h', 'Crypto 4h'], ['commodities_4h', 'Commodities 4h'], ['equity_1h', 'Equity 1h']]
            : [['crypto_4h', '加密 4h'], ['commodities_4h', '商品 4h'], ['equity_1h', '美股 1h']];
          canTracks.innerHTML = tmap.map(function (kv) {
            var st = String(can.tracks[kv[0]] || 'READY');
            var cls = st === 'DEGRADED' ? 'blocked' : (st === 'PAUSED_INFO' ? 'gold' : 'ok');
            var stDisp = en ? st : (st === 'READY' ? '就绪' : (st === 'PAUSED_INFO' ? '暂停中' : '降级'));
            return '<span class="ptc-vpill ' + cls + '">' + kv[1] + ': ' + esc(stDisp) + '</span>';
          }).join('');
        }
        if (canMsg) {
          canMsg.textContent = cOk
            ? (en
                ? ('Last check PASS (' + String(can.checked_at || '').slice(11, 19) + ' UTC) · Config, SHA-256 chain & 3-track synthetic probes OK.')
                : ('最近自检通过（' + String(can.checked_at || '').slice(11, 19) + ' UTC）· 配置 / 哈希链 / 三轨合成探针全部正常。'))
            : ((en ? 'Canary failed: ' : '自检异常：') + (can.failures || []).join(' ; '));
        }
      }
      if (topBadge) {
        var pausedNow = !!(ep && ep.active);
        var failNow = !!(can && can.status === 'FAIL');
        topBadge.className = 'badge ' + (failNow ? 'coral' : (pausedNow ? 'gold' : 'teal'));
        topBadge.textContent = failNow
          ? (en ? 'Canary FAIL' : '开盘哨兵异常')
          : (pausedNow ? (en ? 'Entries Paused · Canary PASS' : '暂停开仓 · 哨兵正常') : (en ? 'Active · Canary PASS' : '正常运行 · 哨兵正常'));
      }
    }
    S._renderOpsGuards = renderOpsGuards;
    function refreshOpsGuards(forceCanary) {
      Promise.all([
        api('/api/v1/entry-pause', 6000).catch(function () { return null; }),
        api('/api/v1/preflight-canary' + (forceCanary ? '?refresh=1' : ''), 8000).catch(function () { return null; })
      ]).then(function (res) {
        if (S.status) {
          if (res[0]) S.status.entry_pause = res[0];
          if (res[1]) S.status.preflight_canary = res[1];
          renderDeskSectors();
        }
        renderOpsGuards(res[0], res[1]);
      });
    }
    var epPauseBtn = $('btn-ep-pause'), epResumeBtn = $('btn-ep-resume'), canRunBtn = $('btn-canary-run');
    if (epPauseBtn) {
      epPauseBtn.addEventListener('click', function () {
        var reason = ($('ep-reason') && $('ep-reason').value) || 'Holiday / thin-market pause';
        var hrs = $('ep-hours') ? $('ep-hours').value : '24';
        apiPost('/api/v1/entry-pause', { paused: true, reason: reason, hours: hrs ? Number(hrs) : null, operator: 'console' }).then(function (st) {
          if (S.status) { S.status.entry_pause = st; renderDeskSectors(); }
          renderOpsGuards(st, S.status && S.status.preflight_canary);
          refreshOpsGuards(true);
        }).catch(function (e) { if ($('ep-msg')) $('ep-msg').textContent = '切换失败：' + e.message; });
      });
    }
    if (epResumeBtn) {
      epResumeBtn.addEventListener('click', function () {
        apiPost('/api/v1/entry-pause', { paused: false, operator: 'console' }).then(function (st) {
          if (S.status) { S.status.entry_pause = st; renderDeskSectors(); }
          renderOpsGuards(st, S.status && S.status.preflight_canary);
          refreshOpsGuards(true);
        }).catch(function (e) { if ($('ep-msg')) $('ep-msg').textContent = '恢复失败：' + e.message; });
      });
    }
    if (canRunBtn) {
      canRunBtn.addEventListener('click', function () {
        if ($('canary-msg')) $('canary-msg').textContent = '正在执行盘前只读自检探针…';
        refreshOpsGuards(true);
      });
    }
    setTimeout(function () { refreshOpsGuards(false); }, 900);

    $$('[data-vsave]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var svc = btn.dataset.vsave, payload = {};
        if (svc === 'binance') payload = { api_key: $('v-binance-key').value, api_secret: $('v-binance-secret').value };
        else if (svc === 'ai') payload = { base_url: $('v-ai-url').value, api_key: $('v-ai-key').value };
        else if (svc === 'news') payload = { endpoint: $('v-news-ep').value, api_key: $('v-news-key').value };
        else if (svc === 'notify') payload = { tg_bot_token: $('v-notify-tg').value, smtp_host: $('v-notify-smtp').value };
        apiPost('/api/settings/vault', { service: svc, payload: payload }).then(function (j) {
          S.vault = j; renderVault();
          ['v-binance-key','v-binance-secret','v-ai-key','v-news-key','v-notify-tg'].forEach(function (id) { if ($(id)) $(id).value = ''; });
        }).catch(function (e) { if ($('vb-msg-' + svc)) $('vb-msg-' + svc).textContent = '保存失败：' + e.message; });
      });
    });
    $$('[data-vtest]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var svc = btn.dataset.vtest;
        if ($('vb-msg-' + svc)) $('vb-msg-' + svc).textContent = '正在探针检测连通性…';
        apiPost('/api/settings/vault/test', { service: svc }).then(function (j) {
          S.vault = j; renderVault();
        }).catch(function (e) { if ($('vb-msg-' + svc)) $('vb-msg-' + svc).textContent = '检测失败：' + e.message; });
      });
    });
  }

  function initComplianceModal() {
    var mask = $('ack-mask'), cb = $('ack-checkbox'), btn = $('ack-confirm');
    if (!mask || !cb || !btn) return;
    try {
      if (location.search.indexOf('shot=1') >= 0) return;
      if (localStorage.getItem('atlas_terminal_disclaimer_ack_v1') === '1') return;
    } catch (e) {}
    mask.hidden = false;
    cb.addEventListener('change', function () { btn.disabled = !cb.checked; });
    btn.addEventListener('click', function () {
      if (!cb.checked) return;
      try { localStorage.setItem('atlas_terminal_disclaimer_ack_v1', '1'); } catch (e) {}
      mask.hidden = true;
    });
  }

  function boot() {
    try { if (localStorage.getItem('atlas_minimal_dark') === '1') applyMinimalDark(true, false); } catch (e) {}
    bindEvents();
    var appView = $('view-app');
    if (appView) {
      appView.addEventListener('scroll', function () { syncScrollNav(appView.scrollTop); }, { passive: true });
    }
    bindParallax();
    bindPortalParallax();
    desyncJellies();
    window.ATLAS_V4 = {
      state: function () { return { zoom: S.kZoom, offset: S.kOffset, idxZoom: S.idxZoom, idxOffset: S.idxOffset, statusAt: S.loadedAt, sub: S.sub, selected: S.selected, title: ($('c-title') || {}).textContent, wsPairs: Object.keys(S.ws) }; },
      backToPortal: function () { backToPortal(); },
      enterConsole: function (sub) { enterConsole(sub || 'main'); },
      pickSym: function (sym) { pickSym(sym); }
    };
    /* 壁纸视频会在 350KB/s 链路上持续抢占带宽：首屏接口一落盘就启动（loadStatus 成功回调），不再人为延迟 */
    setTimeout(startWallpapers, 4000); /* 兜底：接口连续失败时也不至于永远停在封面 */
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    /* V4.6.3：先定义 portalVisible 再起 RAF —— 旧顺序下首帧读取未定义函数会抛 TypeError，水母永不落位 */
    function portalVisible() {
      var pv = $('view-portal');
      return !!(pv && pv.classList.contains('active'));
    }
    S.portalVisible = portalVisible;
    sizeJellies();
    /* V4.8.6：无论系统是否开启 reduced-motion（如远程桌面/省电模式），都保持轻量的引导页水母动态循环 */
    portalTick(Date.now() / 1000);
    var lastTick = 0;
    var portalFrame = function (now) {
      S.portalRAF = requestAnimationFrame(portalFrame);
      if (!portalVisible()) { lastTick = 0; return; }
      if (now - lastTick < 40) return;
      lastTick = now;
      portalTick(now / 1000);
    };
    S.portalRAF = requestAnimationFrame(portalFrame);
    window.addEventListener('resize', function () {
      sizeJellies(); renderHeader();
      if (S.branch) renderJellyBranch();
      if (S.fan) { positionArcNodes(); drawFanThreads(); }
    });
    loadBranding();
    initComplianceModal();
    bindSettingsActions();
    bindWallpaperControls();
    loadWallpaperPrefs();
    loadSettingsSuite();
    loadCommissionCoverage();
    loadAnalytics();
    window.addEventListener('atlas:lang-change', function () {
      applyBranding();
      applyMinimalDark(document.body.classList.contains('minimal-dark'), false);
      renderAll();
      drawKline();
      drawIdx();
      renderLicense();
      renderVault();
      renderWallpaperLabels();
      if (S.verifyLedger) renderVerifyLedger(S.verifyLedger);
      if (S._renderOpsGuards && S.status) {
        S._renderOpsGuards(S.status.entry_pause, S.status.preflight_canary);
      }
    });
    var pfTabs = $('pnl-filter-tabs');
    if (pfTabs) pfTabs.addEventListener('click', function (ev) {
      var b = ev.target && ev.target.closest && ev.target.closest('.mini-tab[data-pf]');
      if (!b) return;
      S.pnlFilter = b.dataset.pf || 'all';
      $$('#pnl-filter-tabs .mini-tab').forEach(function (x) { x.classList.toggle('active', x === b); });
      drawPnlReviewBars();
      renderPnlReviewList();
    });
    Promise.all([loadStatus(), loadNews()]).then(function () {
      if (!S.status) return;
      var bp = BENCH[S.bench];
      var jobs = [];
      if (S.selected && !S.ws[S.selected]) jobs.push(loadWorkspace(S.selected));
      if (bp && !S.ws[bp.pair]) jobs.push(loadWorkspace(bp.pair, true));
      if (jobs.length) {
        Promise.all(jobs).then(function () { renderAll(); }).catch(function () {});
      }
    });
    setInterval(function () { loadStatus(); }, 60000);
    setInterval(loadCommissionCoverage, 60000);
    setInterval(loadAnalytics, 60000);
    setInterval(function () { loadNews(); }, 300000);
    setInterval(function () { renderHeader(); }, 4000);
    [320, 1400, 3200].forEach(function (ms) {
      setTimeout(function () { renderAll(); }, ms);
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { renderAll(); });
    }
    if (window.ResizeObserver) {
      var shell = document.querySelector('.app-shell');
      if (shell) new ResizeObserver(function () { redrawCharts(); }).observe(shell);
    }
    function wireVfyCopy(btnId, srcId) {
      var b = $(btnId);
      if (!b) return;
      b.addEventListener('click', function () {
        var el = $(srcId);
        var txt = (el ? el.textContent : '').trim();
        if (txt && navigator.clipboard) navigator.clipboard.writeText(txt);
        var prev = b.textContent;
        b.textContent = '已复制 ✓';
        setTimeout(function () { b.textContent = prev; }, 1600);
      });
    }
    wireVfyCopy('btn-vfy-copy-rule', 'vfy-rule-hash');
    wireVfyCopy('btn-vfy-copy-abl', 'vfy-abl-hash');

    function handleHashRoute() {
      if (location.hash === '#console') enterConsole('main');
      else if (location.hash === '#settings') enterConsole('settings');
      else if (location.hash === '#verify') enterConsole('verify');
      else if (location.hash === '') backToPortal();
    }
    handleHashRoute();
    window.addEventListener('hashchange', handleHashRoute);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
