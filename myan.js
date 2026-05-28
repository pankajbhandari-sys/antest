/*
analytics fingerprint Starts
*/  

/**
 * FingerprintJS v3.3.6 - Copyright (c) FingerprintJS, Inc, 2022 (https://fingerprint.com)
 * Licensed under the MIT (http://www.opensource.org/licenses/mit-license.php) license.
 *
 * This software contains code from open-source projects:
 * MurmurHash3 by Karan Lyons (https://github.com/karanlyons/murmurHash3.js)
 */

 var FingerprintJS=function(e){"use strict";var n=function(){return(n=Object.assign||function(e){for(var n,t=1,r=arguments.length;t<r;t++)for(var o in n=arguments[t])Object.prototype.hasOwnProperty.call(n,o)&&(e[o]=n[o]);return e}).apply(this,arguments)};function t(e,n,t,r){return new(t||(t=Promise))((function(o,i){function a(e){try{u(r.next(e))}catch(n){i(n)}}function c(e){try{u(r.throw(e))}catch(n){i(n)}}function u(e){var n;e.done?o(e.value):(n=e.value,n instanceof t?n:new t((function(e){e(n)}))).then(a,c)}u((r=r.apply(e,n||[])).next())}))}function r(e,n){var t,r,o,i,a={label:0,sent:function(){if(1&o[0])throw o[1];return o[1]},trys:[],ops:[]};return i={next:c(0),throw:c(1),return:c(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this}),i;function c(i){return function(c){return function(i){if(t)throw new TypeError("Generator is already executing.");for(;a;)try{if(t=1,r&&(o=2&i[0]?r.return:i[0]?r.throw||((o=r.return)&&o.call(r),0):r.next)&&!(o=o.call(r,i[1])).done)return o;switch(r=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,r=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=a.trys,(o=o.length>0&&o[o.length-1])||6!==i[0]&&2!==i[0])){a=0;continue}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break}o[2]&&a.ops.pop(),a.trys.pop();continue}i=n.call(e,a)}catch(c){i=[6,c],r=0}finally{t=o=0}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0}}([i,c])}}}function o(){for(var e=0,n=0,t=arguments.length;n<t;n++)e+=arguments[n].length;var r=Array(e),o=0;for(n=0;n<t;n++)for(var i=arguments[n],a=0,c=i.length;a<c;a++,o++)r[o]=i[a];return r}var i="3.3.6";function a(e,n){return new Promise((function(t){return setTimeout(t,e,n)}))}function c(e){return e&&"function"==typeof e.then}function u(e,n){try{var t=e();c(t)?t.then((function(e){return n(!0,e)}),(function(e){return n(!1,e)})):n(!0,t)}catch(r){n(!1,r)}}function l(e,n,o){return void 0===o&&(o=16),t(this,void 0,void 0,(function(){var t,i,c;return r(this,(function(r){switch(r.label){case 0:t=Date.now(),i=0,r.label=1;case 1:return i<e.length?(n(e[i],i),(c=Date.now())>=t+o?(t=c,[4,a(0)]):[3,3]):[3,4];case 2:r.sent(),r.label=3;case 3:return++i,[3,1];case 4:return[2]}}))}))}function s(e){e.then(void 0,(function(){}))}function d(e,n){e=[e[0]>>>16,65535&e[0],e[1]>>>16,65535&e[1]],n=[n[0]>>>16,65535&n[0],n[1]>>>16,65535&n[1]];var t=[0,0,0,0];return t[3]+=e[3]+n[3],t[2]+=t[3]>>>16,t[3]&=65535,t[2]+=e[2]+n[2],t[1]+=t[2]>>>16,t[2]&=65535,t[1]+=e[1]+n[1],t[0]+=t[1]>>>16,t[1]&=65535,t[0]+=e[0]+n[0],t[0]&=65535,[t[0]<<16|t[1],t[2]<<16|t[3]]}function m(e,n){e=[e[0]>>>16,65535&e[0],e[1]>>>16,65535&e[1]],n=[n[0]>>>16,65535&n[0],n[1]>>>16,65535&n[1]];var t=[0,0,0,0];return t[3]+=e[3]*n[3],t[2]+=t[3]>>>16,t[3]&=65535,t[2]+=e[2]*n[3],t[1]+=t[2]>>>16,t[2]&=65535,t[2]+=e[3]*n[2],t[1]+=t[2]>>>16,t[2]&=65535,t[1]+=e[1]*n[3],t[0]+=t[1]>>>16,t[1]&=65535,t[1]+=e[2]*n[2],t[0]+=t[1]>>>16,t[1]&=65535,t[1]+=e[3]*n[1],t[0]+=t[1]>>>16,t[1]&=65535,t[0]+=e[0]*n[3]+e[1]*n[2]+e[2]*n[1]+e[3]*n[0],t[0]&=65535,[t[0]<<16|t[1],t[2]<<16|t[3]]}function f(e,n){return 32===(n%=64)?[e[1],e[0]]:n<32?[e[0]<<n|e[1]>>>32-n,e[1]<<n|e[0]>>>32-n]:(n-=32,[e[1]<<n|e[0]>>>32-n,e[0]<<n|e[1]>>>32-n])}function v(e,n){return 0===(n%=64)?e:n<32?[e[0]<<n|e[1]>>>32-n,e[1]<<n]:[e[1]<<n-32,0]}function h(e,n){return[e[0]^n[0],e[1]^n[1]]}function b(e){return e=h(e,[0,e[0]>>>1]),e=h(e=m(e,[4283543511,3981806797]),[0,e[0]>>>1]),e=h(e=m(e,[3301882366,444984403]),[0,e[0]>>>1])}function p(e,n){n=n||0;var t,r=(e=e||"").length%16,o=e.length-r,i=[0,n],a=[0,n],c=[0,0],u=[0,0],l=[2277735313,289559509],s=[1291169091,658871167];for(t=0;t<o;t+=16)c=[255&e.charCodeAt(t+4)|(255&e.charCodeAt(t+5))<<8|(255&e.charCodeAt(t+6))<<16|(255&e.charCodeAt(t+7))<<24,255&e.charCodeAt(t)|(255&e.charCodeAt(t+1))<<8|(255&e.charCodeAt(t+2))<<16|(255&e.charCodeAt(t+3))<<24],u=[255&e.charCodeAt(t+12)|(255&e.charCodeAt(t+13))<<8|(255&e.charCodeAt(t+14))<<16|(255&e.charCodeAt(t+15))<<24,255&e.charCodeAt(t+8)|(255&e.charCodeAt(t+9))<<8|(255&e.charCodeAt(t+10))<<16|(255&e.charCodeAt(t+11))<<24],c=f(c=m(c,l),31),i=d(i=f(i=h(i,c=m(c,s)),27),a),i=d(m(i,[0,5]),[0,1390208809]),u=f(u=m(u,s),33),a=d(a=f(a=h(a,u=m(u,l)),31),i),a=d(m(a,[0,5]),[0,944331445]);switch(c=[0,0],u=[0,0],r){case 15:u=h(u,v([0,e.charCodeAt(t+14)],48));case 14:u=h(u,v([0,e.charCodeAt(t+13)],40));case 13:u=h(u,v([0,e.charCodeAt(t+12)],32));case 12:u=h(u,v([0,e.charCodeAt(t+11)],24));case 11:u=h(u,v([0,e.charCodeAt(t+10)],16));case 10:u=h(u,v([0,e.charCodeAt(t+9)],8));case 9:u=m(u=h(u,[0,e.charCodeAt(t+8)]),s),a=h(a,u=m(u=f(u,33),l));case 8:c=h(c,v([0,e.charCodeAt(t+7)],56));case 7:c=h(c,v([0,e.charCodeAt(t+6)],48));case 6:c=h(c,v([0,e.charCodeAt(t+5)],40));case 5:c=h(c,v([0,e.charCodeAt(t+4)],32));case 4:c=h(c,v([0,e.charCodeAt(t+3)],24));case 3:c=h(c,v([0,e.charCodeAt(t+2)],16));case 2:c=h(c,v([0,e.charCodeAt(t+1)],8));case 1:c=m(c=h(c,[0,e.charCodeAt(t)]),l),i=h(i,c=m(c=f(c,31),s))}return i=d(i=h(i,[0,e.length]),a=h(a,[0,e.length])),a=d(a,i),i=d(i=b(i),a=b(a)),a=d(a,i),("00000000"+(i[0]>>>0).toString(16)).slice(-8)+("00000000"+(i[1]>>>0).toString(16)).slice(-8)+("00000000"+(a[0]>>>0).toString(16)).slice(-8)+("00000000"+(a[1]>>>0).toString(16)).slice(-8)}function y(e){return parseInt(e)}function g(e){return parseFloat(e)}function w(e,n){return"number"==typeof e&&isNaN(e)?n:e}function L(e){return e.reduce((function(e,n){return e+(n?1:0)}),0)}function k(e,n){if(void 0===n&&(n=1),Math.abs(n)>=1)return Math.round(e/n)*n;var t=1/n;return Math.round(e*t)/t}function V(e){return e&&"object"==typeof e&&"message"in e?e:{message:e}}function Z(e){return"function"!=typeof e}function W(e,n,o){var i=Object.keys(e).filter((function(e){return!function(e,n){for(var t=0,r=e.length;t<r;++t)if(e[t]===n)return!0;return!1}(o,e)})),c=Array(i.length);return l(i,(function(t,r){c[r]=function(e,n){var t=new Promise((function(t){var r=Date.now();u(e.bind(null,n),(function(){for(var e=[],n=0;n<arguments.length;n++)e[n]=arguments[n];var o=Date.now()-r;if(!e[0])return t((function(){return{error:V(e[1]),duration:o}}));var i=e[1];if(Z(i))return t((function(){return{value:i,duration:o}}));t((function(){return new Promise((function(e){var n=Date.now();u(i,(function(){for(var t=[],r=0;r<arguments.length;r++)t[r]=arguments[r];var i=o+Date.now()-n;if(!t[0])return e({error:V(t[1]),duration:i});e({value:t[1],duration:i})}))}))}))}))}));return s(t),function(){return t.then((function(e){return e()}))}}(e[t],n)})),function(){return t(this,void 0,void 0,(function(){var e,n,t,o,u,d;return r(this,(function(m){switch(m.label){case 0:for(e={},n=0,t=i;n<t.length;n++)o=t[n],e[o]=void 0;u=Array(i.length),d=function(){var n;return r(this,(function(t){switch(t.label){case 0:return n=!0,[4,l(i,(function(t,r){if(!u[r])if(c[r]){var o=c[r]().then((function(n){return e[t]=n}));s(o),u[r]=o}else n=!1}))];case 1:return t.sent(),n?[2,"break"]:[4,a(1)];case 2:return t.sent(),[2]}}))},m.label=1;case 1:return[5,d()];case 2:if("break"===m.sent())return[3,4];m.label=3;case 3:return[3,1];case 4:return[4,Promise.all(u)];case 5:return m.sent(),[2,e]}}))}))}}function S(){var e=window,n=navigator;return L(["MSCSSMatrix"in e,"msSetImmediate"in e,"msIndexedDB"in e,"msMaxTouchPoints"in n,"msPointerEnabled"in n])>=4}function X(){var e=window,n=navigator;return L(["msWriteProfilerMark"in e,"MSStream"in e,"msLaunchUri"in n,"msSaveBlob"in n])>=3&&!S()}function F(){var e=window,n=navigator;return L(["webkitPersistentStorage"in n,"webkitTemporaryStorage"in n,0===n.vendor.indexOf("Google"),"webkitResolveLocalFileSystemURL"in e,"BatteryManager"in e,"webkitMediaStream"in e,"webkitSpeechGrammar"in e])>=5}function Y(){var e=window,n=navigator;return L(["ApplePayError"in e,"CSSPrimitiveValue"in e,"Counter"in e,0===n.vendor.indexOf("Apple"),"getStorageUpdates"in n,"WebKitMediaKeys"in e])>=4}function C(){var e=window;return L(["safari"in e,!("DeviceMotionEvent"in e),!("ongestureend"in e),!("standalone"in navigator)])>=3}function x(){var e,n,t=window;return L(["buildID"in navigator,"MozAppearance"in(null!==(n=null===(e=document.documentElement)||void 0===e?void 0:e.style)&&void 0!==n?n:{}),"onmozfullscreenchange"in t,"mozInnerScreenX"in t,"CSSMozDocumentRule"in t,"CanvasCaptureMediaStream"in t])>=4}function M(){var e=document;return e.fullscreenElement||e.msFullscreenElement||e.mozFullScreenElement||e.webkitFullscreenElement||null}function G(){var e=F(),n=x();if(!e&&!n)return!1;var t=window;return L(["onorientationchange"in t,"orientation"in t,e&&!("SharedWorker"in t),n&&/android/i.test(navigator.appVersion)])>=2}function R(e){var n=new Error(e);return n.name=e,n}function j(e,n,o){var i,c,u;return void 0===o&&(o=50),t(this,void 0,void 0,(function(){var t,l;return r(this,(function(r){switch(r.label){case 0:t=document,r.label=1;case 1:return t.body?[3,3]:[4,a(o)];case 2:return r.sent(),[3,1];case 3:l=t.createElement("iframe"),r.label=4;case 4:return r.trys.push([4,,10,11]),[4,new Promise((function(e,r){var o=!1,i=function(){o=!0,e()};l.onload=i,l.onerror=function(e){o=!0,r(e)};var a=l.style;a.setProperty("display","block","important"),a.position="absolute",a.top="0",a.left="0",a.visibility="hidden",n&&"srcdoc"in l?l.srcdoc=n:l.src="about:blank",t.body.appendChild(l);var c=function(){var e,n;o||("complete"===(null===(n=null===(e=l.contentWindow)||void 0===e?void 0:e.document)||void 0===n?void 0:n.readyState)?i():setTimeout(c,10))};c()}))];case 5:r.sent(),r.label=6;case 6:return(null===(c=null===(i=l.contentWindow)||void 0===i?void 0:i.document)||void 0===c?void 0:c.body)?[3,8]:[4,a(o)];case 7:return r.sent(),[3,6];case 8:return[4,e(l,l.contentWindow)];case 9:return[2,r.sent()];case 10:return null===(u=l.parentNode)||void 0===u||u.removeChild(l),[7];case 11:return[2]}}))}))}function I(e){for(var n=function(e){for(var n,t,r="Unexpected syntax '"+e+"'",o=/^\s*([a-z-]*)(.*)$/i.exec(e),i=o[1]||void 0,a={},c=/([.:#][\w-]+|\[.+?\])/gi,u=function(e,n){a[e]=a[e]||[],a[e].push(n)};;){var l=c.exec(o[2]);if(!l)break;var s=l[0];switch(s[0]){case".":u("class",s.slice(1));break;case"#":u("id",s.slice(1));break;case"[":var d=/^\[([\w-]+)([~|^$*]?=("(.*?)"|([\w-]+)))?(\s+[is])?\]$/.exec(s);if(!d)throw new Error(r);u(d[1],null!==(t=null!==(n=d[4])&&void 0!==n?n:d[5])&&void 0!==t?t:"");break;default:throw new Error(r)}}return[i,a]}(e),t=n[0],r=n[1],o=document.createElement(null!=t?t:"div"),i=0,a=Object.keys(r);i<a.length;i++){var c=a[i],u=r[c].join(" ");"style"===c?A(o.style,u):o.setAttribute(c,u)}return o}function A(e,n){for(var t=0,r=n.split(";");t<r.length;t++){var o=r[t],i=/^\s*([\w-]+)\s*:\s*(.+?)(\s*!([\w-]+))?\s*$/.exec(o);if(i){var a=i[1],c=i[2],u=i[4];e.setProperty(a,c,u||"")}}}var J=["monospace","sans-serif","serif"],H=["sans-serif-thin","ARNO PRO","Agency FB","Arabic Typesetting","Arial Unicode MS","AvantGarde Bk BT","BankGothic Md BT","Batang","Bitstream Vera Sans Mono","Calibri","Century","Century Gothic","Clarendon","EUROSTILE","Franklin Gothic","Futura Bk BT","Futura Md BT","GOTHAM","Gill Sans","HELV","Haettenschweiler","Helvetica Neue","Humanst521 BT","Leelawadee","Letter Gothic","Levenim MT","Lucida Bright","Lucida Sans","Menlo","MS Mincho","MS Outlook","MS Reference Specialty","MS UI Gothic","MT Extra","MYRIAD PRO","Marlett","Meiryo UI","Microsoft Uighur","Minion Pro","Monotype Corsiva","PMingLiU","Pristina","SCRIPTINA","Segoe UI Light","Serifa","SimHei","Small Fonts","Staccato222 BT","TRAJAN PRO","Univers CE 55 Medium","Vrinda","ZWAdobeF"];function P(e){return e.toDataURL()}var N,z;function D(){var e=this;return function(){if(void 0===z){var e=function(){var n=T();B(n)?z=setTimeout(e,2500):(N=n,z=void 0)};e()}}(),function(){return t(e,void 0,void 0,(function(){var e;return r(this,(function(n){switch(n.label){case 0:return B(e=T())?N?[2,o(N)]:M()?[4,(t=document,(t.exitFullscreen||t.msExitFullscreen||t.mozCancelFullScreen||t.webkitExitFullscreen).call(t))]:[3,2]:[3,2];case 1:n.sent(),e=T(),n.label=2;case 2:return B(e)||(N=e),[2,e]}var t}))}))}}function T(){var e=screen;return[w(g(e.availTop),null),w(g(e.width)-g(e.availWidth)-w(g(e.availLeft),0),null),w(g(e.height)-g(e.availHeight)-w(g(e.availTop),0),null),w(g(e.availLeft),null)]}function B(e){for(var n=0;n<4;++n)if(e[n])return!1;return!0}function E(e){var n;return t(this,void 0,void 0,(function(){var t,o,i,c,u,l,s;return r(this,(function(r){switch(r.label){case 0:for(t=document,o=t.createElement("div"),i=new Array(e.length),c={},O(o),s=0;s<e.length;++s)u=I(e[s]),O(l=t.createElement("div")),l.appendChild(u),o.appendChild(l),i[s]=u;r.label=1;case 1:return t.body?[3,3]:[4,a(50)];case 2:return r.sent(),[3,1];case 3:t.body.appendChild(o);try{for(s=0;s<e.length;++s)i[s].offsetParent||(c[e[s]]=!0)}finally{null===(n=o.parentNode)||void 0===n||n.removeChild(o)}return[2,c]}}))}))}function O(e){e.style.setProperty("display","block","important")}function _(e){return matchMedia("(inverted-colors: "+e+")").matches}function Q(e){return matchMedia("(forced-colors: "+e+")").matches}function U(e){return matchMedia("(prefers-contrast: "+e+")").matches}function K(e){return matchMedia("(prefers-reduced-motion: "+e+")").matches}function q(e){return matchMedia("(dynamic-range: "+e+")").matches}var $=Math,ee=function(){return 0};var ne={default:[],apple:[{font:"-apple-system-body"}],serif:[{fontFamily:"serif"}],sans:[{fontFamily:"sans-serif"}],mono:[{fontFamily:"monospace"}],min:[{fontSize:"1px"}],system:[{fontFamily:"system-ui"}]};var te={fonts:function(){return j((function(e,n){var t=n.document,r=t.body;r.style.fontSize="48px";var o=t.createElement("div"),i={},a={},c=function(e){var n=t.createElement("span"),r=n.style;return r.position="absolute",r.top="0",r.left="0",r.fontFamily=e,n.textContent="mmMwWLliI0O&1",o.appendChild(n),n},u=J.map(c),l=function(){for(var e={},n=function(n){e[n]=J.map((function(e){return function(e,n){return c("'"+e+"',"+n)}(n,e)}))},t=0,r=H;t<r.length;t++){n(r[t])}return e}();r.appendChild(o);for(var s=0;s<J.length;s++)i[J[s]]=u[s].offsetWidth,a[J[s]]=u[s].offsetHeight;return H.filter((function(e){return n=l[e],J.some((function(e,t){return n[t].offsetWidth!==i[e]||n[t].offsetHeight!==a[e]}));var n}))}))},domBlockers:function(e){var n=(void 0===e?{}:e).debug;return t(this,void 0,void 0,(function(){var e,t,o,i,a;return r(this,(function(r){switch(r.label){case 0:return Y()||G()?(c=atob,e={abpIndo:["#Iklan-Melayang","#Kolom-Iklan-728","#SidebarIklan-wrapper",c("YVt0aXRsZT0iN25hZ2EgcG9rZXIiIGld"),'[title="ALIENBOLA" i]'],abpvn:["#quangcaomb",c("Lmlvc0Fkc2lvc0Fkcy1sYXlvdXQ="),".quangcao",c("W2hyZWZePSJodHRwczovL3I4OC52bi8iXQ=="),c("W2hyZWZePSJodHRwczovL3piZXQudm4vIl0=")],adBlockFinland:[".mainostila",c("LnNwb25zb3JpdA=="),".ylamainos",c("YVtocmVmKj0iL2NsaWNrdGhyZ2guYXNwPyJd"),c("YVtocmVmXj0iaHR0cHM6Ly9hcHAucmVhZHBlYWsuY29tL2FkcyJd")],adBlockPersian:["#navbar_notice_50",".kadr",'TABLE[width="140px"]',"#divAgahi",c("I2FkMl9pbmxpbmU=")],adBlockWarningRemoval:["#adblock-honeypot",".adblocker-root",".wp_adblock_detect",c("LmhlYWRlci1ibG9ja2VkLWFk"),c("I2FkX2Jsb2NrZXI=")],adGuardAnnoyances:['amp-embed[type="zen"]',".hs-sosyal","#cookieconsentdiv",'div[class^="app_gdpr"]',".as-oil"],adGuardBase:[".BetterJsPopOverlay",c("I2FkXzMwMFgyNTA="),c("I2Jhbm5lcmZsb2F0MjI="),c("I2FkLWJhbm5lcg=="),c("I2NhbXBhaWduLWJhbm5lcg==")],adGuardChinese:[c("LlppX2FkX2FfSA=="),c("YVtocmVmKj0iL29kMDA1LmNvbSJd"),c("YVtocmVmKj0iLmh0aGJldDM0LmNvbSJd"),".qq_nr_lad","#widget-quan"],adGuardFrench:[c("I2Jsb2NrLXZpZXdzLWFkcy1zaWRlYmFyLWJsb2NrLWJsb2Nr"),"#pavePub",c("LmFkLWRlc2t0b3AtcmVjdGFuZ2xl"),".mobile_adhesion",".widgetadv"],adGuardGerman:[c("LmJhbm5lcml0ZW13ZXJidW5nX2hlYWRfMQ=="),c("LmJveHN0YXJ0d2VyYnVuZw=="),c("LndlcmJ1bmcz"),c("YVtocmVmXj0iaHR0cDovL3d3dy5laXMuZGUvaW5kZXgucGh0bWw/cmVmaWQ9Il0="),c("YVtocmVmXj0iaHR0cHM6Ly93d3cudGlwaWNvLmNvbS8/YWZmaWxpYXRlSWQ9Il0=")],adGuardJapanese:["#kauli_yad_1",c("YVtocmVmXj0iaHR0cDovL2FkMi50cmFmZmljZ2F0ZS5uZXQvIl0="),c("Ll9wb3BJbl9pbmZpbml0ZV9hZA=="),c("LmFkZ29vZ2xl"),c("LmFkX3JlZ3VsYXIz")],adGuardMobile:[c("YW1wLWF1dG8tYWRz"),c("LmFtcF9hZA=="),'amp-embed[type="24smi"]',"#mgid_iframe1",c("I2FkX2ludmlld19hcmVh")],adGuardRussian:[c("YVtocmVmXj0iaHR0cHM6Ly9hZC5sZXRtZWFkcy5jb20vIl0="),c("LnJlY2xhbWE="),'div[id^="smi2adblock"]',c("ZGl2W2lkXj0iQWRGb3hfYmFubmVyXyJd"),c("I2FkX3NxdWFyZQ==")],adGuardSocial:[c("YVtocmVmXj0iLy93d3cuc3R1bWJsZXVwb24uY29tL3N1Ym1pdD91cmw9Il0="),c("YVtocmVmXj0iLy90ZWxlZ3JhbS5tZS9zaGFyZS91cmw/Il0="),".etsy-tweet","#inlineShare",".popup-social"],adGuardSpanishPortuguese:["#barraPublicidade","#Publicidade","#publiEspecial","#queTooltip",c("W2hyZWZePSJodHRwOi8vYWRzLmdsaXNwYS5jb20vIl0=")],adGuardTrackingProtection:["#qoo-counter",c("YVtocmVmXj0iaHR0cDovL2NsaWNrLmhvdGxvZy5ydS8iXQ=="),c("YVtocmVmXj0iaHR0cDovL2hpdGNvdW50ZXIucnUvdG9wL3N0YXQucGhwIl0="),c("YVtocmVmXj0iaHR0cDovL3RvcC5tYWlsLnJ1L2p1bXAiXQ=="),"#top100counter"],adGuardTurkish:["#backkapat",c("I3Jla2xhbWk="),c("YVtocmVmXj0iaHR0cDovL2Fkc2Vydi5vbnRlay5jb20udHIvIl0="),c("YVtocmVmXj0iaHR0cDovL2l6bGVuemkuY29tL2NhbXBhaWduLyJd"),c("YVtocmVmXj0iaHR0cDovL3d3dy5pbnN0YWxsYWRzLm5ldC8iXQ==")],bulgarian:[c("dGQjZnJlZW5ldF90YWJsZV9hZHM="),"#ea_intext_div",".lapni-pop-over","#xenium_hot_offers",c("I25ld0Fk")],easyList:[c("I0FEX0NPTlRST0xfMjg="),c("LnNlY29uZC1wb3N0LWFkcy13cmFwcGVy"),".universalboxADVBOX03",c("LmFkdmVydGlzZW1lbnQtNzI4eDkw"),c("LnNxdWFyZV9hZHM=")],easyListChina:[c("YVtocmVmKj0iLndlbnNpeHVldGFuZy5jb20vIl0="),c("LmFwcGd1aWRlLXdyYXBbb25jbGljayo9ImJjZWJvcy5jb20iXQ=="),c("LmZyb250cGFnZUFkdk0="),"#taotaole","#aafoot.top_box"],easyListCookie:["#AdaCompliance.app-notice",".text-center.rgpd",".panel--cookie",".js-cookies-andromeda",".elxtr-consent"],easyListCzechSlovak:["#onlajny-stickers",c("I3Jla2xhbW5pLWJveA=="),c("LnJla2xhbWEtbWVnYWJvYXJk"),".sklik",c("W2lkXj0ic2tsaWtSZWtsYW1hIl0=")],easyListDutch:[c("I2FkdmVydGVudGll"),c("I3ZpcEFkbWFya3RCYW5uZXJCbG9jaw=="),".adstekst",c("YVtocmVmXj0iaHR0cHM6Ly94bHR1YmUubmwvY2xpY2svIl0="),"#semilo-lrectangle"],easyListGermany:[c("I0FkX1dpbjJkYXk="),c("I3dlcmJ1bmdzYm94MzAw"),c("YVtocmVmXj0iaHR0cDovL3d3dy5yb3RsaWNodGthcnRlaS5jb20vP3NjPSJd"),c("I3dlcmJ1bmdfd2lkZXNreXNjcmFwZXJfc2NyZWVu"),c("YVtocmVmXj0iaHR0cDovL2xhbmRpbmcucGFya3BsYXR6a2FydGVpLmNvbS8/YWc9Il0=")],easyListItaly:[c("LmJveF9hZHZfYW5udW5jaQ=="),".sb-box-pubbliredazionale",c("YVtocmVmXj0iaHR0cDovL2FmZmlsaWF6aW9uaWFkcy5zbmFpLml0LyJd"),c("YVtocmVmXj0iaHR0cHM6Ly9hZHNlcnZlci5odG1sLml0LyJd"),c("YVtocmVmXj0iaHR0cHM6Ly9hZmZpbGlhemlvbmlhZHMuc25haS5pdC8iXQ==")],easyListLithuania:[c("LnJla2xhbW9zX3RhcnBhcw=="),c("LnJla2xhbW9zX251b3JvZG9z"),c("aW1nW2FsdD0iUmVrbGFtaW5pcyBza3lkZWxpcyJd"),c("aW1nW2FsdD0iRGVkaWt1b3RpLmx0IHNlcnZlcmlhaSJd"),c("aW1nW2FsdD0iSG9zdGluZ2FzIFNlcnZlcmlhaS5sdCJd")],estonian:[c("QVtocmVmKj0iaHR0cDovL3BheTRyZXN1bHRzMjQuZXUiXQ==")],fanboyAnnoyances:["#feedback-tab","#taboola-below-article",".feedburnerFeedBlock",".widget-feedburner-counter",'[title="Subscribe to our blog"]'],fanboyAntiFacebook:[".util-bar-module-firefly-visible"],fanboyEnhancedTrackers:[".open.pushModal","#issuem-leaky-paywall-articles-zero-remaining-nag","#sovrn_container",'div[class$="-hide"][zoompage-fontsize][style="display: block;"]',".BlockNag__Card"],fanboySocial:[".td-tags-and-social-wrapper-box",".twitterContainer",".youtube-social",'a[title^="Like us on Facebook"]','img[alt^="Share on Digg"]'],frellwitSwedish:[c("YVtocmVmKj0iY2FzaW5vcHJvLnNlIl1bdGFyZ2V0PSJfYmxhbmsiXQ=="),c("YVtocmVmKj0iZG9rdG9yLXNlLm9uZWxpbmsubWUiXQ=="),"article.category-samarbete",c("ZGl2LmhvbGlkQWRz"),"ul.adsmodern"],greekAdBlock:[c("QVtocmVmKj0iYWRtYW4ub3RlbmV0LmdyL2NsaWNrPyJd"),c("QVtocmVmKj0iaHR0cDovL2F4aWFiYW5uZXJzLmV4b2R1cy5nci8iXQ=="),c("QVtocmVmKj0iaHR0cDovL2ludGVyYWN0aXZlLmZvcnRobmV0LmdyL2NsaWNrPyJd"),"DIV.agores300","TABLE.advright"],hungarian:["#cemp_doboz",".optimonk-iframe-container",c("LmFkX19tYWlu"),c("W2NsYXNzKj0iR29vZ2xlQWRzIl0="),"#hirdetesek_box"],iDontCareAboutCookies:['.alert-info[data-block-track*="CookieNotice"]',".ModuleTemplateCookieIndicator",".o--cookies--container",".cookie-msg-info-container","#cookies-policy-sticky"],icelandicAbp:[c("QVtocmVmXj0iL2ZyYW1ld29yay9yZXNvdXJjZXMvZm9ybXMvYWRzLmFzcHgiXQ==")],latvian:[c("YVtocmVmPSJodHRwOi8vd3d3LnNhbGlkemluaS5sdi8iXVtzdHlsZT0iZGlzcGxheTogYmxvY2s7IHdpZHRoOiAxMjBweDsgaGVpZ2h0OiA0MHB4OyBvdmVyZmxvdzogaGlkZGVuOyBwb3NpdGlvbjogcmVsYXRpdmU7Il0="),c("YVtocmVmPSJodHRwOi8vd3d3LnNhbGlkemluaS5sdi8iXVtzdHlsZT0iZGlzcGxheTogYmxvY2s7IHdpZHRoOiA4OHB4OyBoZWlnaHQ6IDMxcHg7IG92ZXJmbG93OiBoaWRkZW47IHBvc2l0aW9uOiByZWxhdGl2ZTsiXQ==")],listKr:[c("YVtocmVmKj0iLy9hZC5wbGFuYnBsdXMuY28ua3IvIl0="),c("I2xpdmVyZUFkV3JhcHBlcg=="),c("YVtocmVmKj0iLy9hZHYuaW1hZHJlcC5jby5rci8iXQ=="),c("aW5zLmZhc3R2aWV3LWFk"),".revenue_unit_item.dable"],listeAr:[c("LmdlbWluaUxCMUFk"),".right-and-left-sponsers",c("YVtocmVmKj0iLmFmbGFtLmluZm8iXQ=="),c("YVtocmVmKj0iYm9vcmFxLm9yZyJd"),c("YVtocmVmKj0iZHViaXp6bGUuY29tL2FyLz91dG1fc291cmNlPSJd")],listeFr:[c("YVtocmVmXj0iaHR0cDovL3Byb21vLnZhZG9yLmNvbS8iXQ=="),c("I2FkY29udGFpbmVyX3JlY2hlcmNoZQ=="),c("YVtocmVmKj0id2Vib3JhbWEuZnIvZmNnaS1iaW4vIl0="),".site-pub-interstitiel",'div[id^="crt-"][data-criteo-id]'],officialPolish:["#ceneo-placeholder-ceneo-12",c("W2hyZWZePSJodHRwczovL2FmZi5zZW5kaHViLnBsLyJd"),c("YVtocmVmXj0iaHR0cDovL2Fkdm1hbmFnZXIudGVjaGZ1bi5wbC9yZWRpcmVjdC8iXQ=="),c("YVtocmVmXj0iaHR0cDovL3d3dy50cml6ZXIucGwvP3V0bV9zb3VyY2UiXQ=="),c("ZGl2I3NrYXBpZWNfYWQ=")],ro:[c("YVtocmVmXj0iLy9hZmZ0cmsuYWx0ZXgucm8vQ291bnRlci9DbGljayJd"),'a[href^="/magazin/"]',c("YVtocmVmXj0iaHR0cHM6Ly9ibGFja2ZyaWRheXNhbGVzLnJvL3Ryay9zaG9wLyJd"),c("YVtocmVmXj0iaHR0cHM6Ly9ldmVudC4ycGVyZm9ybWFudC5jb20vZXZlbnRzL2NsaWNrIl0="),c("YVtocmVmXj0iaHR0cHM6Ly9sLnByb2ZpdHNoYXJlLnJvLyJd")],ruAd:[c("YVtocmVmKj0iLy9mZWJyYXJlLnJ1LyJd"),c("YVtocmVmKj0iLy91dGltZy5ydS8iXQ=="),c("YVtocmVmKj0iOi8vY2hpa2lkaWtpLnJ1Il0="),"#pgeldiz",".yandex-rtb-block"],thaiAds:["a[href*=macau-uta-popup]",c("I2Fkcy1nb29nbGUtbWlkZGxlX3JlY3RhbmdsZS1ncm91cA=="),c("LmFkczMwMHM="),".bumq",".img-kosana"],webAnnoyancesUltralist:["#mod-social-share-2","#social-tools",c("LmN0cGwtZnVsbGJhbm5lcg=="),".zergnet-recommend",".yt.btn-link.btn-md.btn"]},t=Object.keys(e),[4,E((a=[]).concat.apply(a,t.map((function(n){return e[n]}))))]):[2,void 0];case 1:return o=r.sent(),n&&function(e,n){for(var t="DOM blockers debug:\n```",r=0,o=Object.keys(e);r<o.length;r++){var i=o[r];t+="\n"+i+":";for(var a=0,c=e[i];a<c.length;a++){var u=c[a];t+="\n  "+(n[u]?"ðŸš«":"âž¡ï¸")+" "+u}}console.log(t+"\n```")}(e,o),(i=t.filter((function(n){var t=e[n];return L(t.map((function(e){return o[e]})))>.6*t.length}))).sort(),[2,i]}var c}))}))},fontPreferences:function(){return function(e,n){void 0===n&&(n=4e3);return j((function(t,r){var i=r.document,a=i.body,c=a.style;c.width=n+"px",c.webkitTextSizeAdjust=c.textSizeAdjust="none",F()?a.style.zoom=""+1/r.devicePixelRatio:Y()&&(a.style.zoom="reset");var u=i.createElement("div");return u.textContent=o(Array(n/20<<0)).map((function(){return"word"})).join(" "),a.appendChild(u),e(i,a)}),'<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1">')}((function(e,n){for(var t={},r={},o=0,i=Object.keys(ne);o<i.length;o++){var a=i[o],c=ne[a],u=c[0],l=void 0===u?{}:u,s=c[1],d=void 0===s?"mmMwWLliI0fiflO&1":s,m=e.createElement("span");m.textContent=d,m.style.whiteSpace="nowrap";for(var f=0,v=Object.keys(l);f<v.length;f++){var h=v[f],b=l[h];void 0!==b&&(m.style[h]=b)}t[a]=m,n.appendChild(e.createElement("br")),n.appendChild(m)}for(var p=0,y=Object.keys(ne);p<y.length;p++){r[a=y[p]]=t[a].getBoundingClientRect().width}return r}))},audio:function(){var e=window,n=e.OfflineAudioContext||e.webkitOfflineAudioContext;if(!n)return-2;if(Y()&&!C()&&!function(){var e=window;return L(["DOMRectList"in e,"RTCPeerConnectionIceEvent"in e,"SVGGeometryElement"in e,"ontransitioncancel"in e])>=3}())return-1;var t=new n(1,5e3,44100),r=t.createOscillator();r.type="triangle",r.frequency.value=1e4;var o=t.createDynamicsCompressor();o.threshold.value=-50,o.knee.value=40,o.ratio.value=12,o.attack.value=0,o.release.value=.25,r.connect(o),o.connect(t.destination),r.start(0);var i=function(e){var n=3,t=500,r=500,o=5e3,i=function(){};return[new Promise((function(a,c){var u=!1,l=0,s=0;e.oncomplete=function(e){return a(e.renderedBuffer)};var d=function(){setTimeout((function(){return c(R("timeout"))}),Math.min(r,s+o-Date.now()))},m=function(){try{switch(e.startRendering(),e.state){case"running":s=Date.now(),u&&d();break;case"suspended":document.hidden||l++,u&&l>=n?c(R("suspended")):setTimeout(m,t)}}catch(r){c(r)}};m(),i=function(){u||(u=!0,s>0&&d())}})),i]}(t),a=i[0],c=i[1],u=a.then((function(e){return function(e){for(var n=0,t=0;t<e.length;++t)n+=Math.abs(e[t]);return n}(e.getChannelData(0).subarray(4500))}),(function(e){if("timeout"===e.name||"suspended"===e.name)return-3;throw e}));return s(u),function(){return c(),u}},screenFrame:function(){var e=this,n=D();return function(){return t(e,void 0,void 0,(function(){var e,t;return r(this,(function(r){switch(r.label){case 0:return[4,n()];case 1:return e=r.sent(),[2,[(t=function(e){return null===e?null:k(e,10)})(e[0]),t(e[1]),t(e[2]),t(e[3])]]}}))}))}},osCpu:function(){return navigator.oscpu},languages:function(){var e,n=navigator,t=[],r=n.language||n.userLanguage||n.browserLanguage||n.systemLanguage;if(void 0!==r&&t.push([r]),Array.isArray(n.languages))F()&&L([!("MediaSettingsRange"in(e=window)),"RTCEncodedAudioFrame"in e,""+e.Intl=="[object Intl]",""+e.Reflect=="[object Reflect]"])>=3||t.push(n.languages);else if("string"==typeof n.languages){var o=n.languages;o&&t.push(o.split(","))}return t},colorDepth:function(){return window.screen.colorDepth},deviceMemory:function(){return w(g(navigator.deviceMemory),void 0)},screenResolution:function(){var e=screen,n=function(e){return w(y(e),null)},t=[n(e.width),n(e.height)];return t.sort().reverse(),t},hardwareConcurrency:function(){return w(y(navigator.hardwareConcurrency),void 0)},timezone:function(){var e,n=null===(e=window.Intl)||void 0===e?void 0:e.DateTimeFormat;if(n){var t=(new n).resolvedOptions().timeZone;if(t)return t}var r,o=(r=(new Date).getFullYear(),-Math.max(g(new Date(r,0,1).getTimezoneOffset()),g(new Date(r,6,1).getTimezoneOffset())));return"UTC"+(o>=0?"+":"")+Math.abs(o)},sessionStorage:function(){try{return!!window.sessionStorage}catch(e){return!0}},localStorage:function(){try{return!!window.localStorage}catch(e){return!0}},indexedDB:function(){if(!S()&&!X())try{return!!window.indexedDB}catch(e){return!0}},openDatabase:function(){return!!window.openDatabase},cpuClass:function(){return navigator.cpuClass},platform:function(){var e=navigator.platform;return"MacIntel"===e&&Y()&&!C()?function(){if("iPad"===navigator.platform)return!0;var e=screen,n=e.width/e.height;return L(["MediaSource"in window,!!Element.prototype.webkitRequestFullscreen,n>.65&&n<1.53])>=2}()?"iPad":"iPhone":e},plugins:function(){var e=navigator.plugins;if(e){for(var n=[],t=0;t<e.length;++t){var r=e[t];if(r){for(var o=[],i=0;i<r.length;++i){var a=r[i];o.push({type:a.type,suffixes:a.suffixes})}n.push({name:r.name,description:r.description,mimeTypes:o})}}return n}},canvas:function(){var e,n,t=!1,r=function(){var e=document.createElement("canvas");return e.width=1,e.height=1,[e,e.getContext("2d")]}(),o=r[0],i=r[1];if(function(e,n){return!(!n||!e.toDataURL)}(o,i)){t=function(e){return e.rect(0,0,10,10),e.rect(2,2,6,6),!e.isPointInPath(5,5,"evenodd")}(i),function(e,n){e.width=240,e.height=60,n.textBaseline="alphabetic",n.fillStyle="#f60",n.fillRect(100,1,62,20),n.fillStyle="#069",n.font='11pt "Times New Roman"';var t="Cwm fjordbank gly "+String.fromCharCode(55357,56835);n.fillText(t,2,15),n.fillStyle="rgba(102, 204, 0, 0.2)",n.font="18pt Arial",n.fillText(t,4,45)}(o,i);var a=P(o);a!==P(o)?e=n="unstable":(n=a,function(e,n){e.width=122,e.height=110,n.globalCompositeOperation="multiply";for(var t=0,r=[["#f2f",40,40],["#2ff",80,40],["#ff2",60,80]];t<r.length;t++){var o=r[t],i=o[0],a=o[1],c=o[2];n.fillStyle=i,n.beginPath(),n.arc(a,c,40,0,2*Math.PI,!0),n.closePath(),n.fill()}n.fillStyle="#f9c",n.arc(60,60,60,0,2*Math.PI,!0),n.arc(60,60,20,0,2*Math.PI,!0),n.fill("evenodd")}(o,i),e=P(o))}else e=n="";return{winding:t,geometry:e,text:n}},touchSupport:function(){var e,n=navigator,t=0;void 0!==n.maxTouchPoints?t=y(n.maxTouchPoints):void 0!==n.msMaxTouchPoints&&(t=n.msMaxTouchPoints);try{document.createEvent("TouchEvent"),e=!0}catch(r){e=!1}return{maxTouchPoints:t,touchEvent:e,touchStart:"ontouchstart"in window}},vendor:function(){return navigator.vendor||""},vendorFlavors:function(){for(var e=[],n=0,t=["chrome","safari","__crWeb","__gCrWeb","yandex","__yb","__ybro","__firefox__","__edgeTrackingPreventionStatistics","webkit","oprt","samsungAr","ucweb","UCShellJava","puffinDevice"];n<t.length;n++){var r=t[n],o=window[r];o&&"object"==typeof o&&e.push(r)}return e.sort()},cookiesEnabled:function(){var e=document;try{e.cookie="cookietest=1; SameSite=Strict;";var n=-1!==e.cookie.indexOf("cookietest=");return e.cookie="cookietest=1; SameSite=Strict; expires=Thu, 01-Jan-1970 00:00:01 GMT",n}catch(t){return!1}},colorGamut:function(){for(var e=0,n=["rec2020","p3","srgb"];e<n.length;e++){var t=n[e];if(matchMedia("(color-gamut: "+t+")").matches)return t}},invertedColors:function(){return!!_("inverted")||!_("none")&&void 0},forcedColors:function(){return!!Q("active")||!Q("none")&&void 0},monochrome:function(){if(matchMedia("(min-monochrome: 0)").matches){for(var e=0;e<=100;++e)if(matchMedia("(max-monochrome: "+e+")").matches)return e;throw new Error("Too high value")}},contrast:function(){return U("no-preference")?0:U("high")||U("more")?1:U("low")||U("less")?-1:U("forced")?10:void 0},reducedMotion:function(){return!!K("reduce")||!K("no-preference")&&void 0},hdr:function(){return!!q("high")||!q("standard")&&void 0},math:function(){var e,n=$.acos||ee,t=$.acosh||ee,r=$.asin||ee,o=$.asinh||ee,i=$.atanh||ee,a=$.atan||ee,c=$.sin||ee,u=$.sinh||ee,l=$.cos||ee,s=$.cosh||ee,d=$.tan||ee,m=$.tanh||ee,f=$.exp||ee,v=$.expm1||ee,h=$.log1p||ee;return{acos:n(.12312423423423424),acosh:t(1e308),acoshPf:(e=1e154,$.log(e+$.sqrt(e*e-1))),asin:r(.12312423423423424),asinh:o(1),asinhPf:function(e){return $.log(e+$.sqrt(e*e+1))}(1),atanh:i(.5),atanhPf:function(e){return $.log((1+e)/(1-e))/2}(.5),atan:a(.5),sin:c(-1e300),sinh:u(1),sinhPf:function(e){return $.exp(e)-1/$.exp(e)/2}(1),cos:l(10.000000000123),cosh:s(1),coshPf:function(e){return($.exp(e)+1/$.exp(e))/2}(1),tan:d(-1e300),tanh:m(1),tanhPf:function(e){return($.exp(2*e)-1)/($.exp(2*e)+1)}(1),exp:f(1),expm1:v(1),expm1Pf:function(e){return $.exp(e)-1}(1),log1p:h(10),log1pPf:function(e){return $.log(1+e)}(10),powPI:function(e){return $.pow($.PI,e)}(-100)}}};function re(e){var n=function(e){if(G())return.4;if(Y())return C()?.5:.3;var n=e.platform.value||"";if(/^Win/.test(n))return.6;if(/^Mac/.test(n))return.5;return.7}(e),t=function(e){return k(.99+.01*e,1e-4)}(n);return{score:n,comment:"$ if upgrade to Pro: https://fpjs.dev/pro".replace(/\$/g,""+t)}}function oe(e){return JSON.stringify(e,(function(e,t){return t instanceof Error?n({name:(r=t).name,message:r.message,stack:null===(o=r.stack)||void 0===o?void 0:o.split("\n")},r):t;var r,o}),2)}function ie(e){return p(function(e){for(var n="",t=0,r=Object.keys(e).sort();t<r.length;t++){var o=r[t],i=e[o],a=i.error?"error":JSON.stringify(i.value);n+=(n?"|":"")+o.replace(/([:|\\])/g,"\\$1")+":"+a}return n}(e))}function ae(e){return void 0===e&&(e=50),function(e,n){void 0===n&&(n=1/0);var t=window.requestIdleCallback;return t?new Promise((function(e){return t.call(window,(function(){return e()}),{timeout:n})})):a(Math.min(e,n))}(e,2*e)}function ce(e,n){var o=Date.now();return{get:function(a){return t(this,void 0,void 0,(function(){var t,c,u;return r(this,(function(r){switch(r.label){case 0:return t=Date.now(),[4,e()];case 1:return c=r.sent(),u=function(e){var n;return{get visitorId(){return void 0===n&&(n=ie(this.components)),n},set visitorId(e){n=e},confidence:re(e),components:e,version:i}}(c),(n||(null==a?void 0:a.debug))&&console.log("Copy the text below to get the debug data:\n\n```\nversion: "+u.version+"\nuserAgent: "+navigator.userAgent+"\ntimeBetweenLoadAndGet: "+(t-o)+"\nvisitorId: "+u.visitorId+"\ncomponents: "+oe(c)+"\n```"),[2,u]}}))}))}}}function ue(e){var n=void 0===e?{}:e,o=n.delayFallback,i=n.debug,a=n.monitoring,c=void 0===a||a;return t(this,void 0,void 0,(function(){return r(this,(function(e){switch(e.label){case 0:return c&&function(){if(!(window.__fpjs_d_m||Math.random()>=.001))try{var e=new XMLHttpRequest;e.open("get","https://m1.openfpcdn.io/fingerprintjs/v3.3.6/npm-monitoring",!0),e.send()}catch(n){console.error(n)}}(),[4,ae(o)];case 1:return e.sent(),[2,ce(W(te,{debug:i},[]),i)]}}))}))}var le={load:ue,hashComponents:ie,componentsToDebugString:oe},se=p;return e.componentsToDebugString=oe,e.default=le,e.getFullscreenElement=M,e.getScreenFrame=D,e.hashComponents=ie,e.isAndroid=G,e.isChromium=F,e.isDesktopSafari=C,e.isEdgeHTML=X,e.isGecko=x,e.isTrident=S,e.isWebKit=Y,e.load=ue,e.loadSources=W,e.murmurX64Hash128=se,e.prepareForSources=ae,e.sources=te,e.transformSource=function(e,n){var t=function(e){return Z(e)?n(e):function(){var t=e();return c(t)?t.then(n):n(t)}};return function(n){var r=e(n);return c(r)?r.then(t):t(r)}},Object.defineProperty(e,"__esModule",{value:!0}),e}({});

/**
 * 
analytics fingerprint Ends
 */




var scConfiguration = /* scUpdateStart */{"searchClientTypeId":6,"search":"https://ql192011s.searchunify.com","client_url":"https://d1c0yvp2mnnb9c.cloudfront.net/5fecdc51b3e3d3cb3022e71d24b804c7/search-clients/ef8d9653-5a7f-11f1-bfbc-0242ac120019","uid":"ef8d9653-5a7f-11f1-bfbc-0242ac120019","language":"{\n    \"en\": {\n        \"type\": \"LTR\",\n        \"mapping\": {\n            \"Top Searches\": \"Top Searches\",\n            \"Sources\": \"Sources\",\n            \"Search here\": \"Search here\",\n            \"Advanced Search Options\": \"Advanced Search Options\",\n            \"Advanced Search\": \"Advanced Search\",\n            \"With the exact phrase\": \"With the exact phrase\",\n            \"With one or more words\": \"With one or more words\",\n            \"Without the words\": \"Without the words\",\n            \"Results per page\": \"Results per page\",\n            \"Results\": \"Results\",\n            \"results\": \"results\",\n            \"Refine Search\": \"Refine Search\",\n            \"Save\": \"Save\",\n            \"Oops!\": \"Oops!\",\n            \"Save as Bookmark\": \"Save as Bookmark\",\n            \"Saved Bookmarks\": \"Saved Bookmarks\",\n            \"Title for this search\": \"Title for this search\",\n            \"There is nothing here. Zilch. Return to search and create your first bookmark.\": \"There is nothing here. Zilch. Return to search and create your first bookmark.\",\n            \"The sequence of words you enter here will be in the same order and together in the search results. You may leave this field empty.\": \"The sequence of words you enter here will be in the same order and together in the search results. You may leave this field empty.\",\n            \"Any one, but not necessarily all of the words you enter here will appear in the search results.\": \"Any one, but not necessarily all of the words you enter here will appear in the search results.\",\n            \"All Content\": \"All Content\",\n            \"Search Tips\": \"Search Tips\",\n            \"Enter just a few key words related to your question or problem\": \"Enter just a few key words related to your question or problem\",\n            \"Add Key words to refine your search as necessary\": \"Add Key words to refine your search as necessary\",\n            \"Do not use punctuation\": \"Do not use punctuation\",\n            \"Search is not case sensitive\": \"Search is not case sensitive\",\n            \"\": \"\",\n            \"If you do not find what you are looking for the first time,reduce the number of key words you enter and try searching again.\": \"If you do not find what you are looking for the first time,reduce the number of key words you enter and try searching again.\",\n            \"Minimum supported Internet Explorer version is IE9\": \"Minimum supported Internet Explorer version is IE9\",\n            \"Sort by Relevance\": \"Sort by Relevance\",\n            \"Sort by Created Date\": \"Sort by Created Date\",\n            \"Back to Top\": \"Back to Top\",\n            \"List View\": \"List View\",\n            \"Grid View\": \"Grid View\",\n            \"Next\": \"Next\",\n            \"Previous\": \"Previous\",\n            \"Showing page\": \"Showing page\",\n            \"seconds\": \"seconds\",\n            \"Did you mean\": \"Did you mean\",\n            \"Show more\": \"Show more\",\n            \"We're sorry. We Cannot find any matches for your search term.\": \"We're sorry. We Cannot find any matches for your search term.\",\n            \"Showing results using some of your recent search terms\": \"Showing results using some of your recent search terms\",\n            \"Top keywords searched\": \"Top keywords searched\",\n            \"Ask the Community!\": \"Ask the Community!\",\n            \"Let our amazing customer community help\": \"Let our amazing customer community help\",\n            \"Need More Help?\": \"Need More Help?\",\n            \"Vist the solution finder today\": \"Vist the solution finder today\",\n            \"Post a Question\": \"Post a Question\",\n            \"Contact Support\": \"Contact Support\",\n            \"SOLVED\": \"SOLVED\",\n            \"Show less\": \"Show less\",\n            \"Narrow your search\": \"Narrow your search\",\n            \"Was above result helpful?\": \"Was above result helpful?\",\n            \"Recommended Learning\": \"Recommended Learning\",\n            \"Thank you for your response!\": \"Thank you for your response!\",\n            \"Recommendations\": \"Recommendations\",\n            \"Useful Articles\": \"Useful Articles\",\n            \"Sort by\": \"Sort by\",\n            \"Relevance\": \"Relevance\",\n            \"Created Date\": \"Created Date\",\n            \"All Time\": \"All Time\",\n            \"Past Day\": \"Past Day\",\n            \"Past Week\": \"Past Week\",\n            \"Past Month\": \"Past Month\",\n            \"Past Year\": \"Past Year\",\n            \"Submit\": \"Submit\",\n            \"Retry\": \"Retry\"\n        }\n    },\n    \"de\": {\n        \"type\": \"LTR\",\n        \"mapping\": {\n            \"Top Searches\": \"Top-Suchanfragen\",\n            \"Sources\": \"Quellen\",\n            \"Search here\": \"Suche hier\",\n            \"Advanced Search Options\": \"Erweiterte Suchoptionen\",\n            \"Advanced Search\": \"Erweiterte Suche\",\n            \"With the exact phrase\": \"Mit der exakten Phrase\",\n            \"With one or more words\": \"Mit einem oder mehreren WÃ¶rtern\",\n            \"Without the words\": \"Ohne die Worte\",\n            \"Results per page\": \"Ergebnisse pro Seite\",\n            \"Results\": \"Ergebnisse\",\n            \"results\": \"Ergebnisse\",\n            \"Refine Search\": \"Suche einschrÃ¤nken\",\n            \"Save\": \"speichern\",\n            \"Oops!\": \"Hoppla!\",\n            \"Save as Bookmark\": \"Als Lesezeichen speichern\",\n            \"Saved Bookmarks\": \"Gespeicherte Lesezeichen\",\n            \"Title for this search\": \"Titel fÃ¼r diese Suche\",\n            \"There is nothing here. Zilch. Return to search and create your first bookmark.\": \"Hier ist nichts. Zilch. Kehren Sie zur Suche zurÃ¼ck und erstellen Sie Ihr erstes Lesezeichen.\",\n            \"The sequence of words you enter here will be in the same order and together in the search results. You may leave this field empty.\": \"Die Reihenfolge der WÃ¶rter, die Sie hier eingeben, wird in der gleichen Reihenfolge und in den Suchergebnissen angezeigt. Sie kÃ¶nnen dieses Feld leer lassen.\",\n            \"Any one, but not necessarily all of the words you enter here will appear in the search results.\": \"Alle, aber nicht unbedingt alle hier eingegebenen WÃ¶rter werden in den Suchergebnissen angezeigt.\",\n            \"All Content\": \"Alle Inhalte\",\n            \"Search Tips\": \"Suchtipps\",\n            \"Enter just a few key words related to your question or problem\": \"Geben Sie nur einige SchlÃ¼sselwÃ¶rter ein, die sich auf Ihre Frage oder Ihr Problem beziehen\",\n            \"Add Key words to refine your search as necessary\": \"FÃ¼gen Sie SchlÃ¼sselwÃ¶rter hinzu, um Ihre Suche nach Bedarf zu verfeinern\",\n            \"Do not use punctuation\": \"Verwenden Sie keine Interpunktion\",\n            \"Search is not case sensitive\": \"Die Suche unterscheidet nicht zwischen GroÃŸ- und Kleinschreibung\",\n            \"\": \"\",\n            \"If you do not find what you are looking for the first time,reduce the number of key words you enter and try searching again.\": \"Wenn Sie das, was Sie zum ersten Mal suchen, nicht finden, reduzieren Sie die Anzahl der eingegebenen Suchbegriffe und versuchen Sie es erneut.\",\n            \"Minimum supported Internet Explorer version is IE9\": \"Minimale unterstÃ¼tzte Internet Explorer-Version ist IE9\",\n            \"Sort by Relevance\": \"Sortieren nach Relevanz\",\n            \"Sort by Created Date\": \"Nach Erstellungsdatum sortieren\",\n            \"Back to Top\": \"ZurÃ¼ck nach oben\",\n            \"List View\": \"Listenansicht\",\n            \"Grid View\": \"Rasteransicht\",\n            \"Next\": \"NÃ¤chster\",\n            \"Previous\": \"Bisherige\",\n            \"Showing page\": \"Seite anzeigen\",\n            \"seconds\": \"Sekunden\",\n            \"Did you mean\": \"Meintest du\",\n            \"Show more\": \"Zeig mehr\",\n            \"We're sorry. We Cannot find any matches for your search term.\": \"Es tut uns leid. Wir kÃ¶nnen keine Ãœbereinstimmungen fÃ¼r Ihren Suchbegriff finden.\",\n            \"Showing results using some of your recent search terms\": \"Ergebnisse werden mit einigen Ihrer letzten Suchbegriffe angezeigt\",\n            \"Top keywords searched\": \"Top Suchbegriffe gesucht\",\n            \"Ask the Community!\": \"Fragen Sie die Gemeinde!\",\n            \"Let our amazing customer community help\": \"Lassen Sie sich von unserer groÃŸartigen Kundengemeinschaft helfen\",\n            \"Need More Help?\": \"BenÃ¶tigen Sie weitere Hilfe?\",\n            \"Vist the solution finder today\": \"Besuchen Sie noch heute den LÃ¶sungsfinder\",\n            \"Post a Question\": \"Frage stellen\",\n            \"Contact Support\": \"Kontaktieren Sie Support\",\n            \"SOLVED\": \"GelÃ¶st\",\n            \"Show less\": \"Zeige weniger\",\n            \"Narrow your search\": \"Grenzen Sie Ihre Suche ein\",\n            \"Was above result helpful?\": \"War das Ergebnis hilfreich?\",\n            \"Recommended Learning\": \"Empfohlenes Lernen\",\n            \"Thank you for your response!\": \"Danke fÃ¼r Ihre Antwort!\",\n            \"Recommendations\": \"Empfehlungen\",\n            \"Useful Articles\": \"NÃ¼tzliche Artikel\",\n            \"Sort by\": \"Sortiere nach\",\n            \"Relevance\": \"Relevanz\",\n            \"Created Date\": \"Erstellungsdatum\",\n            \"All Time\": \"Alle Zeit\",\n            \"Past Day\": \"Vergangener Tag\",\n            \"Past Week\": \"Letzte Woche\",\n            \"Past Month\": \"Letzten Monat\",\n            \"Past Year\": \"Vergangenes Jahr\",\n            \"Submit\": \"Einreichen\",\n            \"Retry\": \"Wiederholen\"\n        }\n    },\n    \"fr\": {\n        \"type\": \"LTR\",\n        \"mapping\": {\n            \"Top Searches\": \"Top recherches\",\n            \"Sources\": \"Sources\",\n            \"Search here\": \"Cherche ici\",\n            \"Advanced Search Options\": \"Options de recherche avancÃ©e\",\n            \"Advanced Search\": \"Recherche AvancÃ©e\",\n            \"With the exact phrase\": \"Avec la phrase exacte\",\n            \"With one or more words\": \"Avec un ou plusieurs mots\",\n            \"Without the words\": \"Sans les mots\",\n            \"Results per page\": \"rÃ©sultats par page\",\n            \"Results\": \"RÃ©sultats\",\n            \"results\": \"rÃ©sultats\",\n            \"Refine Search\": \"Affiner votre recherche\",\n            \"Save\": \"sauvegarder\",\n            \"Oops!\": \"Oups!\",\n            \"Save as Bookmark\": \"Enregistrer comme signet\",\n            \"Saved Bookmarks\": \"Signets enregistrÃ©s\",\n            \"Title for this search\": \"Titre de cette recherche\",\n            \"There is nothing here. Zilch. Return to search and create your first bookmark.\": \"Il n&#39;y a rien ici. Rien. Revenez Ã  la recherche et crÃ©ez votre premier signet.\",\n            \"The sequence of words you enter here will be in the same order and together in the search results. You may leave this field empty.\": \"La sÃ©quence de mots que vous entrez ici sera dans le mÃªme ordre et ensemble dans les rÃ©sultats de la recherche. Vous pouvez laisser ce champ vide.\",\n            \"Any one, but not necessarily all of the words you enter here will appear in the search results.\": \"Tous les mots que vous entrez ici, mais pas nÃ©cessairement tous, apparaÃ®tront dans les rÃ©sultats de la recherche.\",\n            \"All Content\": \"Tout le contenu\",\n            \"Search Tips\": \"Astuces de recherche\",\n            \"Enter just a few key words related to your question or problem\": \"Entrez seulement quelques mots clÃ©s liÃ©s Ã  votre question ou Ã  votre problÃ¨me\",\n            \"Add Key words to refine your search as necessary\": \"Ajoutez des mots-clÃ©s pour affiner votre recherche si nÃ©cessaire\",\n            \"Do not use punctuation\": \"Ne pas utiliser la ponctuation\",\n            \"Search is not case sensitive\": \"La recherche n'est pas sensible Ã  la casse\",\n            \"\": \"\",\n            \"If you do not find what you are looking for the first time,reduce the number of key words you enter and try searching again.\": \"Si vous ne trouvez pas ce que vous cherchez pour la premiÃ¨re fois, rÃ©duisez le nombre de mots-clÃ©s que vous avez saisis et relancez la recherche.\",\n            \"Minimum supported Internet Explorer version is IE9\": \"La version minimale prise en charge d'Internet Explorer est IE9.\",\n            \"Sort by Relevance\": \"Trier par pertinence\",\n            \"Sort by Created Date\": \"Trier par date de crÃ©ation\",\n            \"Back to Top\": \"Retour au sommet\",\n            \"List View\": \"Voir la liste\",\n            \"Grid View\": \"Vue grille\",\n            \"Next\": \"Suivant\",\n            \"Previous\": \"PrÃ©cÃ©dent\",\n            \"Showing page\": \"Afficher la page\",\n            \"seconds\": \"seconds\",\n            \"Did you mean\": \"Vouliez-vous dire\",\n            \"Show more\": \"Montre plus\",\n            \"We're sorry. We Cannot find any matches for your search term.\": \"Nous sommes dÃ©solÃ©s. Nous ne trouvons aucune correspondance pour votre terme de recherche.\",\n            \"Showing results using some of your recent search terms\": \"Afficher les rÃ©sultats en utilisant certains de vos termes de recherche rÃ©cents\",\n            \"Top keywords searched\": \"Top mots-clÃ©s recherchÃ©s\",\n            \"Ask the Community!\": \"Demandez Ã  la communautÃ©!\",\n            \"Let our amazing customer community help\": \"Laissez notre incroyable communautÃ© de clients aider\",\n            \"Need More Help?\": \"Besoin d'aide?\",\n            \"Vist the solution finder today\": \"Visitez le solutionneur dÃ¨s aujourd'hui\",\n            \"Post a Question\": \"Publier une question\",\n            \"Contact Support\": \"Contactez le support\",\n            \"SOLVED\": \"RÃ©solu\",\n            \"Show less\": \"Montre moins\",\n            \"Narrow your search\": \"Affinez votre recherche\",\n            \"Was above result helpful?\": \"Le rÃ©sultat ci-dessus a-t-il Ã©tÃ© utile?\",\n            \"Recommended Learning\": \"Apprentissage recommandÃ©\",\n            \"Thank you for your response!\": \"Merci pour votre rÃ©ponse!\",\n            \"Recommendations\": \"Recommandations\",\n            \"Useful Articles\": \"Articles utiles\",\n            \"Sort by\": \"Trier par\",\n            \"Relevance\": \"Pertinence\",\n            \"Created Date\": \"Date de crÃ©ation\",\n            \"All Time\": \"Tout le temps\",\n            \"Past Day\": \"Jour passÃ©\",\n            \"Past Week\": \"La semaine derniÃ¨re\",\n            \"Past Month\": \"Mois passÃ©\",\n            \"Past Year\": \"L&#39;annÃ©e passÃ©e\",\n            \"Submit\": \"Soumettre\",\n            \"Retry\": \"Recommencez\"\n        }\n    },\n    \n    \"zh\": {\n        \"type\": \"LTR\",\n        \"mapping\": {\n            \"Top Searches\": \"çƒ­é—¨æœç´¢\",\n            \"Sources\": \"æ¥æº\",\n            \"Search here\": \"åœ¨è¿™é‡Œæœç´¢\",\n            \"Advanced Search Options\": \"é«˜çº§æœç´¢é€‰é¡¹\",\n            \"Advanced Search\": \"é«˜çº§æœç´¢\",\n            \"With the exact phrase\": \"ç”¨ç¡®åˆ‡çš„çŸ­è¯­\",\n            \"With one or more words\": \"ç”¨ä¸€ä¸ªæˆ–å¤šä¸ªå•è¯\",\n            \"Without the words\": \"æ²¡æœ‰è¯è¯­\",\n            \"Results per page\": \"æ¯é¡µç»“æžœ\",\n            \"Results\": \"ç»“æžœ\",\n            \"results\": \"ç»“æžœ\",\n            \"Refine Search\": \"ä¼˜åŒ–æœç´¢\",\n            \"Save\": \"ä¿å­˜\",\n            \"Oops!\": \"ç³Ÿç³•ï¼\",\n            \"Save as Bookmark\": \"å¦å­˜ä¸ºä¹¦ç­¾\",\n            \"Saved Bookmarks\": \"ä¿å­˜çš„ä¹¦ç­¾\",\n            \"Title for this search\": \" æœç´¢æ ‡é¢˜\",\n            \"There is nothing here. Zilch. Return to search and create your first bookmark.\": \"è¿™é‡Œä»€ä¹ˆéƒ½æ²¡æœ‰ã€‚é½å°”å¥‡è¿”å›žæœç´¢å¹¶åˆ›å»ºæ‚¨çš„ç¬¬ä¸€ä¸ªä¹¦ç­¾ã€‚\",\n            \"The sequence of words you enter here will be in the same order and together in the search results. You may leave this field empty.\": \"æ‚¨åœ¨æ­¤å¤„è¾“å…¥çš„å•è¯åºåˆ—å°†åœ¨æœç´¢ç»“æžœä¸­ä»¥ç›¸åŒçš„é¡ºåºæŽ’åˆ—ã€‚ æ‚¨å¯ä»¥å°†æ­¤å­—æ®µç•™ç©ºã€‚\",\n            \"Any one, but not necessarily all of the words you enter here will appear in the search results.\": \"æ‚¨è¾“å…¥çš„ä»»ä½•ä¸€ä¸ªï¼Œä½†ä¸ä¸€å®šæ˜¯æ‰€æœ‰å•è¯éƒ½å°†å‡ºçŽ°åœ¨æœç´¢ç»“æžœä¸­ã€‚\",\n            \"All Content\": \"æ‰€æœ‰å†…å®¹\",\n            \"Search Tips\": \"æœç´¢æç¤º\",\n            \"Enter just a few key words related to your question or problem\": \"è¾“å…¥ä¸Žæ‚¨çš„é—®é¢˜æˆ–é—®é¢˜ç›¸å…³çš„å‡ ä¸ªå…³é”®è¯\",\n            \"Add Key words to refine your search as necessary\": \"æ·»åŠ å…³é”®å­—ä»¥æ ¹æ®éœ€è¦ä¼˜åŒ–æœç´¢\",\n            \"Do not use punctuation\": \"ä¸è¦ä½¿ç”¨æ ‡ç‚¹ç¬¦å·\",\n            \"Search is not case sensitive\": \"æœç´¢ä¸åŒºåˆ†å¤§å°å†™\",\n            \"\": \"\",\n            \"If you do not find what you are looking for the first time,reduce the number of key words you enter and try searching again.\": \"å¦‚æžœæ‚¨ç¬¬ä¸€æ¬¡æ‰¾ä¸åˆ°æ‰€éœ€å†…å®¹ï¼Œè¯·å‡å°‘æ‚¨è¾“å…¥çš„å…³é”®å­—æ•°é‡ï¼Œç„¶åŽé‡æ–°å°è¯•æœç´¢ã€‚\",\n            \"Minimum supported Internet Explorer version is IE9\": \"æ”¯æŒçš„æœ€ä½ŽInternet Explorerç‰ˆæœ¬æ˜¯IE9\",\n            \"Sort by Relevance\": \"æŒ‰ç›¸å…³æ€§æŽ’åº\",\n            \"Sort by Created Date\": \"æŒ‰åˆ›å»ºæ—¥æœŸæŽ’åº\",\n            \"Back to Top\": \"å›žåˆ°é¡¶éƒ¨\",\n            \"List View\": \"åˆ—è¡¨æ˜¾ç¤º\",\n            \"Grid View\": \"ç½‘æ ¼è§†å›¾\",\n            \"Next\": \"ä¸‹ä¸€ä¸ª\",\n            \"Previous\": \"ä»¥å‰\",\n            \"Showing page\": \"æ˜¾ç¤ºé¡µé¢\",\n            \"seconds\": \"ç§’\",\n            \"Did you mean\": \"ä½ çš„æ„æ€æ˜¯\",\n            \"Show more\": \"æ˜¾ç¤ºæ›´å¤š\",\n            \"We're sorry. We Cannot find any matches for your search term.\": \"æˆ‘ä»¬å¾ˆæŠ±æ­‰ã€‚ æˆ‘ä»¬æ‰¾ä¸åˆ°æ‚¨æœç´¢å­—è¯çš„åŒ¹é…é¡¹ã€‚\",\n            \"Showing results using some of your recent search terms\": \"ä½¿ç”¨æ‚¨æœ€è¿‘çš„ä¸€äº›æœç´¢å­—è¯æ˜¾ç¤ºç»“æžœ\",\n            \"Top keywords searched\": \"æœç´¢çƒ­é—¨å…³é”®è¯\",\n            \"Ask the Community!\": \"é—®ç¤¾åŒºï¼\",\n            \"Let our amazing customer community help\": \"è®©æˆ‘ä»¬æƒŠäººçš„å®¢æˆ·ç¤¾åŒºå¸®åŠ©\",\n            \"Need More Help?\": \"éœ€è¦æ›´å¤šå¸®åŠ©ï¼Ÿ\",\n            \"Vist the solution finder today\": \"ç«‹å³è®¿é—®è§£å†³æ–¹æ¡ˆæŸ¥æ‰¾å™¨\",\n            \"Post a Question\": \"å‘è¡¨ä¸€ä¸ªé—®é¢˜\",\n            \"Contact Support\": \"è”ç³»æ”¯æŒ\",\n            \"SOLVED\": \"è§£å†³äº†\",\n            \"Show less\": \"æ˜¾ç¤ºè¾ƒå°‘\",\n            \"Narrow your search\": \"ç¼©å°æœç´¢èŒƒå›´\",\n            \"Was above result helpful?\": \"ä»¥ä¸Šç»“æžœæœ‰ç”¨å—ï¼Ÿ\",\n            \"Recommended Learning\": \"æŽ¨èå­¦ä¹ \",\n            \"Thank you for your response!\": \"æ„Ÿè°¢æ‚¨çš„ç­”å¤ï¼\",\n            \"Recommendations\": \"å»ºè®®\",\n            \"Useful Articles\": \"æœ‰ç”¨çš„æ–‡ç« \",\n            \"Sort by\": \"æŽ’åºæ–¹å¼\",\n            \"Relevance\": \"å…³è”\",\n            \"Created Date\": \"åˆ›å»ºæ—¥æœŸ\",\n            \"All Time\": \"æ•´å¤©\",\n            \"Past Day\": \"è¿‡åŽ»çš„ä¸€å¤©\",\n            \"Past Week\": \"ä¸Šå‘¨\",\n            \"Past Month\": \"è¿‡åŽ»ä¸€ä¸ªæœˆ\",\n            \"Past Year\": \"è¿‡åŽ»çš„ä¸€å¹´\",\n            \"Submit\": \"æäº¤\",\n            \"Retry\": \"é‡è¯•\"\n        }\n    },\n    \"ar-sa\": {\n        \"type\": \"RTL\",\n        \"mapping\": {\n            \"Top Searches\": \"Ø£Ø¹Ù„Ù‰ Ø¹Ù…Ù„ÙŠØ§Øª Ø§Ù„Ø¨Ø­Ø«\",\n            \"Sources\": \"Ù…ØµØ§Ø¯Ø±\",\n            \"Search here\": \"Ø§Ø¨Ø­Ø« Ù‡Ù†Ø§\",\n            \"Advanced Search Options\": \"Ø®ÙŠØ§Ø±Ø§Øª Ø§Ù„Ø¨Ø­Ø« Ø§Ù„Ù…ØªÙ‚Ø¯Ù…\",\n            \"With the exact phrase\": \"Ù…Ø¹ Ø§Ù„Ø¹Ø¨Ø§Ø±Ø© Ø¨Ø§Ù„Ø¶Ø¨Ø·\",\n            \"With one or more words\": \"Ù…Ø¹ ÙƒÙ„Ù…Ø© ÙˆØ§Ø­Ø¯Ø© Ø£Ùˆ Ø£ÙƒØ«Ø±\",\n            \"Without the words\": \"Ø¯ÙˆÙ† ÙƒÙ„Ø§Ù…\",\n            \"Results per page\": \"Ø§Ù„Ù†ØªØ§Ø¦Ø¬ Ù„ÙƒÙ„ ØµÙØ­Ø©\",\n            \"Results\": \"Ø§Ù„Ù†ØªØ§Ø¦Ø¬\",\n            \"results\": \"Ø§Ù„Ù†ØªØ§Ø¦Ø¬\",\n            \"Refine Search\": \"Ø®ÙŠØ§Ø±Ø§Øª Ø§Ù„Ø¨Ø­Ø«\",\n            \"Save\": \"Ø­ÙØ¸\",\n            \"Oops!\": \"ÙˆØ¬Ù‡ Ø§Ù„ÙØªØ§Ø©!\",\n            \"Save as Bookmark\": \"Ø­ÙØ¸ ÙƒØ¥Ø´Ø§Ø±Ø© Ù…Ø±Ø¬Ø¹ÙŠØ©\",\n            \"Saved Bookmarks\": \"Ø§Ù„Ø¥Ø´Ø§Ø±Ø§Øª Ø§Ù„Ù…Ø­ÙÙˆØ¸Ø©\",\n            \"Title for this search\": \" Ø¹Ù†ÙˆØ§Ù† Ù‡Ø°Ø§ Ø§Ù„Ø¨Ø­Ø«\",\n            \"There is nothing here. Zilch. Return to search and create your first bookmark.\":\"Ù„Ø§ ÙŠÙˆØ¬Ø¯ Ø´ÙŠØ¡ Ù‡Ù†Ø§. Zilch. Ø§Ù„Ø¹ÙˆØ¯Ø© Ø¥Ù„Ù‰ Ø§Ù„Ø¨Ø­Ø« ÙˆØ¥Ù†Ø´Ø§Ø¡ Ø£ÙˆÙ„ Ø¥Ø´Ø§Ø±Ø© Ù…Ø±Ø¬Ø¹ÙŠØ©.\",\n            \"The sequence of words you enter here will be in the same order and together in the search results. You may leave this field empty.\": \"Ø³ÙŠÙƒÙˆÙ† ØªØ³Ù„Ø³Ù„ Ø§Ù„ÙƒÙ„Ù…Ø§Øª Ø§Ù„ØªÙŠ ØªØ¯Ø®Ù„Ù‡Ø§ Ø¨Ù†ÙØ³ Ø§Ù„ØªØ±ØªÙŠØ¨ ÙˆÙ…Ø¹Ø§ÙŠÙ†Ø© Ù†ØªØ§Ø¦Ø¬ Ø§Ù„Ø¨Ø­Ø«. Ø¨Ø£Ù…ÙƒØ§Ù†Ùƒ ØªØ±Ùƒ Ù‡Ø°Ø§ Ø§Ù„Ø­Ù‚Ù„ ÙØ§Ø±ØºØ§.\",\n            \"Any one, but not necessarily all of the words you enter here will appear in the search results.\": \"Ø£ÙŠ ÙˆØ§Ø­Ø¯ ØŒ ÙˆÙ„ÙƒÙ† Ù„ÙŠØ³ Ø¨Ø§Ù„Ø¶Ø±ÙˆØ±Ø© Ø¬Ù…ÙŠØ¹ Ø§Ù„ÙƒÙ„Ù…Ø§Øª Ø§Ù„ØªÙŠ ØªØ¯Ø®Ù„Ù‡Ø§ Ù‡Ù†Ø§ Ø³ÙˆÙ ØªØ¸Ù‡Ø± ÙÙŠ Ù†ØªØ§Ø¦Ø¬ Ø§Ù„Ø¨Ø­Ø«.\",\n            \"All Content\": \"ÙƒÙ„ Ø§Ù„Ù…Ø­ØªÙˆÙ‰\",\n            \"Search Tips\": \"Ù†ØµØ§Ø¦Ø­ Ø§Ù„Ø¨Ø­Ø«\",\n            \"Enter just a few key words related to your question or problem\": \"Ø£Ø¯Ø®Ù„ ÙÙ‚Ø· Ø¨Ø¶Ø¹ ÙƒÙ„Ù…Ø§Øª Ø±Ø¦ÙŠØ³ÙŠØ© Ù…ØªØ¹Ù„Ù‚Ø© Ø¨Ø³Ø¤Ø§Ù„Ùƒ Ø£Ùˆ Ù…Ø´ÙƒÙ„ØªÙƒ\",\n            \"Add Key words to refine your search as necessary\": \"Ø£Ø¶Ù ÙƒÙ„Ù…Ø§Øª Ù…ÙØªØ§Ø­ÙŠØ© Ù„ØªÙ†Ù‚ÙŠØ­ Ø¨Ø­Ø«Ùƒ Ø­Ø³Ø¨ Ø§Ù„Ø¶Ø±ÙˆØ±Ø©\",\n            \"Do not use punctuation\": \"Ù„Ø§ ØªØ³ØªØ®Ø¯Ù… Ø¹Ù„Ø§Ù…Ø§Øª Ø§Ù„ØªØ±Ù‚ÙŠÙ…\",\n            \"Search is not case sensitive\": \"Ø§Ù„Ø¨Ø­Ø« Ù„ÙŠØ³ Ø­Ø³Ø§Ø³Ù‹Ø§ Ù„Ø­Ø§Ù„Ø© Ø§Ù„Ø£Ø­Ø±Ù\",\n            \"\": \"\",\n            \"If you do not find what you are looking for the first time,reduce the number of key words you enter and try searching again.\": \"Ø¥Ø°Ø§ Ù„Ù… ØªØ¬Ø¯ Ù…Ø§ ØªØ¨Ø­Ø« Ø¹Ù†Ù‡ Ù„Ø£ÙˆÙ„ Ù…Ø±Ø© ØŒ ÙÙ‚Ù… Ø¨ØªØ®ÙÙŠØ¶ Ø¹Ø¯Ø¯ Ø§Ù„ÙƒÙ„Ù…Ø§Øª Ø§Ù„Ø±Ø¦ÙŠØ³ÙŠØ© Ø§Ù„ØªÙŠ Ø£Ø¯Ø®Ù„ØªÙ‡Ø§ ÙˆØ­Ø§ÙˆÙ„ Ø§Ù„Ø¨Ø­Ø« Ù…Ø±Ø© Ø£Ø®Ø±Ù‰.\",\n            \"Minimum supported Internet Explorer version is IE9\": \"Ø§Ù„Ø­Ø¯ Ø§Ù„Ø£Ø¯Ù†Ù‰ Ù…Ù† Ø¥ØµØ¯Ø§Ø± Internet Explorer Ø§Ù„Ù…Ø¯Ø¹ÙˆÙ… Ù‡Ùˆ IE9\",\n            \"Sort by Relevance\": \"ÙØ±Ø² Ø­Ø³Ø¨ Ø§Ù„ØµÙ„Ø©\",\n            \"Sort by Created Date\": \"ÙØ±Ø² Ø­Ø³Ø¨ ØªØ§Ø±ÙŠØ® Ø§Ù„Ø¥Ù†Ø´Ø§Ø¡\",\n            \"Back to Top\": \"Ø§Ù„Ø¹ÙˆØ¯Ø© Ø¥Ù„Ù‰ Ø§Ù„Ø£Ø¹Ù„Ù‰\",\n            \"List View\": \"Ø¹Ø±Ø¶ Ø§Ù„Ù‚Ø§Ø¦Ù…Ø©\",\n            \"Grid View\": \"Ø¹Ø±Ø¶ Ø§Ù„Ø´Ø¨ÙƒØ©\",\n            \"Next\": \"Ø§Ù„ØªØ§Ù„Ù‰\",\n            \"Previous\": \"Ø³Ø§Ø¨Ù‚\",\n            \"Showing page\": \"Ø¹Ø±Ø¶ Ø§Ù„ØµÙØ­Ø©\",\n            \"seconds\": \"Ø«ÙˆØ§Ù†ÙŠ\",\n            \"Did you mean\": \"Ù‡Ù„ ØªØ¹Ù†ÙŠ\",\n            \"Show more\": \"Ø£Ø¸Ù‡Ø± Ø§Ù„Ù…Ø²ÙŠØ¯\",\n            \"We're sorry. We Cannot find any matches for your search term.\": \"Ù†Ø­Ù† Ø¢Ø³ÙÙˆÙ†. Ù„Ø§ ÙŠÙ…ÙƒÙ†Ù†Ø§ Ø§Ù„Ø¹Ø«ÙˆØ± Ø¹Ù„Ù‰ Ø£ÙŠ ØªØ·Ø§Ø¨Ù‚Ø§Øª Ù„Ø¹Ø¨Ø§Ø±Ø© Ø§Ù„Ø¨Ø­Ø« Ø§Ù„Ø®Ø§ØµØ© Ø¨Ùƒ.\",\n            \"Showing results using some of your recent search terms\": \"Ø¹Ø±Ø¶ Ø§Ù„Ù†ØªØ§Ø¦Ø¬ Ø¨Ø§Ø³ØªØ®Ø¯Ø§Ù… Ø¨Ø¹Ø¶ Ù…ØµØ·Ù„Ø­Ø§Øª Ø§Ù„Ø¨Ø­Ø« Ø§Ù„Ø£Ø®ÙŠØ±Ø©\",\n            \"Top keywords searched\": \"Ø£Ù‡Ù… Ø§Ù„ÙƒÙ„Ù…Ø§Øª Ø§Ù„Ø±Ø¦ÙŠØ³ÙŠØ© Ø§Ù„ØªÙŠ ØªÙ… Ø§Ù„Ø¨Ø­Ø« Ø¹Ù†Ù‡Ø§\",\n            \"Ask the Community!\": \"Ø§Ø³Ø£Ù„ Ø§Ù„Ù…Ø¬ØªÙ…Ø¹!\",\n            \"Let our amazing customer community help\": \"Ø¯Ø¹ Ù…Ø¬ØªÙ…Ø¹Ù†Ø§ Ø§Ù„Ù…Ø¯Ù‡Ø´ ÙŠØ³Ø§Ø¹Ø¯ Ø§Ù„Ù…Ø¬ØªÙ…Ø¹\",\n            \"Need More Help?\": \"Ù‡Ù„ ØªØ±ÙŠØ¯ Ø§Ù„Ù…Ø²ÙŠØ¯ Ù…Ù† Ø§Ù„Ù…Ø³Ø§Ø¹Ø¯Ø©ØŸ\",\n            \"Vist the solution finder today\": \"Ø²ÙŠØ§Ø±Ø© Ù…ÙƒØªØ´Ù Ø§Ù„Ø­Ù„ÙˆÙ„ Ø§Ù„ÙŠÙˆÙ…\",\n            \"Post a Question\": \"Ø§Ø±Ø³Ù„ Ø³Ø¤Ø§Ù„\",\n            \"Contact Support\": \"Ø§ØªØµÙ„ Ø¨Ø§Ù„Ø¯Ø¹Ù…\",\n            \"SOLVED\": \"ØªÙ… Ø­Ù„Ù‡Ø§\",\n            \"Show less\": \"Ø¹Ø±Ø¶ Ø£Ù‚Ù„\",\n            \"Narrow your search\": \"ØªØ¶ÙŠÙŠÙ‚ Ù†Ø·Ø§Ù‚ Ø§Ù„Ø¨Ø­Ø«\",\n            \"Was above result helpful?\": \"ÙƒØ§Ù†Øª Ø§Ù„Ù†ØªÙŠØ¬Ø© Ø£Ø¹Ù„Ø§Ù‡ Ù…ÙÙŠØ¯Ø©ØŸ\",\n            \"Recommended Learning\": \"Ø§Ù„ØªØ¹Ù„Ù… Ø§Ù„Ù…ÙˆØµÙ‰ Ø¨Ù‡\",\n            \"Thank you for your response!\": \"Ø´ÙƒØ±Ø§ Ù„Ø±Ø¯ÙƒÙ…!\",\n            \"Recommendations\": \"ØªÙˆØµÙŠØ§Øª\",\n            \"Useful Articles\": \"Ù…Ù‚Ø§Ù„Ø§Øª Ù…ÙÙŠØ¯Ø©\",\n            \"Sort by\": \"ØªØ±ØªÙŠØ¨ Ø­Ø³Ø¨\",\n            \"Relevance\": \"Ù…Ù„Ø§Ø¡Ù…Ø©\",\n            \"Created Date\": \"ØªØ§Ø±ÙŠØ® Ø§Ù„Ø¥Ù†Ø´Ø§Ø¡\",\n            \"All Time\": \" ÙƒÙ„ Ø§Ù„ÙˆÙ‚Øª\",\n            \"Past Day\": \"Ø§Ù„ÙŠÙˆÙ… Ø§Ù„Ø³Ø§Ø¨Ù‚\",\n            \"Past Week\": \"Ø§Ù„Ø£Ø³Ø¨ÙˆØ¹ Ø§Ù„Ù…Ø§Ø¶ÙŠ\",\n            \"Past Month\": \"Ø§Ù„Ø´Ù‡Ø± Ø§Ù„Ù…Ø§Ø¶ÙŠ\",\n            \"Past Year\": \"Ø§Ù„Ø³Ù†Ø© Ø§Ù„Ù…Ø§Ø¶ÙŠØ©\",\n            \"Submit\": \"ÙŠÙÙ‚Ø¯Ù‘ÙÙ…\",\n            \"Retry\": \"Ø£Ø¹Ø¯ Ø§Ù„Ù…Ø­Ø§ÙˆÙ„Ø©\"\n        }\n    },\n    \"Spanish\": {\n        \"type\": \"LTR\",\n        \"mapping\": {\n            \"Top Searches\": \"\",\n            \"Sources\": \"\",\n            \"Search here\": \"\",\n            \"Advanced Search Options\": \"\",\n            \"With the exact phrase\": \"\",\n            \"With one or more words\": \"\",\n            \"Without the words\": \"\",\n            \"Results per page\": \"\",\n            \"Results\": \"\",\n            \"results\": \"\",\n            \"Refine Search\": \"\",\n            \"The sequence of words you enter here will be in the same order and together in the search results. You may leave this field empty.\": \"\",\n            \"Any one, but not necessarily all of the words you enter here will appear in the search results.\": \"\",\n            \"All Content\": \"\",\n            \"Search Tips\": \"\",\n            \"Enter just a few key words related to your question or problem\": \"\",\n            \"Add Key words to refine your search as necessary\": \"\",\n            \"Do not use punctuation\": \"\",\n            \"Search is not case sensitive\": \"\",\n            \"\": \"\",\n            \"If you do not find what you are looking for the first time,reduce the number of key words you enter and try searching again.\": \"\",\n            \"Minimum supported Internet Explorer version is IE9\": \"\",\n            \"Sort by Relevance\": \"\",\n            \"Sort by Created Date\": \"\",\n            \"Back to Top\": \"\",\n            \"List View\": \"\",\n            \"Grid View\": \"\",\n            \"Next\": \"\",\n            \"Previous\": \"\",\n            \"Showing page\": \"\",\n            \"seconds\": \"\",\n            \"Did you mean\": \"\",\n            \"Show more\": \"\",\n            \"We're sorry. We Cannot find any matches for your search term.\": \"\",\n            \"Showing results using some of your recent search terms\": \"\",\n            \"Top keywords searched\": \"\",\n            \"Ask the Community!\": \"\",\n            \"Let our amazing customer community help\": \"\",\n            \"Need More Help?\": \"\",\n            \"Vist the solution finder today\": \"\",\n            \"Post a Question\": \"\",\n            \"Contact Support\": \"\",\n            \"SOLVED\": \"\",\n            \"Show less\": \"\",\n            \"Narrow your search\": \"\",\n            \"Was above result helpful?\": \"\",\n            \"Recommended Learning\": \"\",\n            \"Thank you for your response!\": \"\",\n            \"Recommendations\": \"\",\n            \"Useful Articles\": \"\",\n            \"Sort by\": \"\",\n            \"Relevance\": \"\",\n            \"Created Date\": \"\",\n            \"All Time\": \"\",\n            \"Past Day\": \"\",\n            \"Past Week\": \"\",\n            \"Past Month\": \"\",\n            \"Past Year\": \"\",\n            \"Submit\": \"\",\n            \"Retry\": \"\"\n        }\n    },\n    \"Japanese\": {\n        \"type\": \"LTR\",\n        \"mapping\": {\n            \"Top Searches\": \"\",\n            \"Sources\": \"\",\n            \"Search here\": \"\",\n            \"Advanced Search Options\": \"\",\n            \"With the exact phrase\": \"\",\n            \"With one or more words\": \"\",\n            \"Without the words\": \"\",\n            \"Results per page\": \"\",\n            \"Results\": \"\",\n            \"results\": \"\",\n            \"Refine Search\": \"\",\n            \"The sequence of words you enter here will be in the same order and together in the search results. You may leave this field empty.\": \"\",\n            \"Any one, but not necessarily all of the words you enter here will appear in the search results.\": \"\",\n            \"All Content\": \"\",\n            \"Search Tips\": \"\",\n            \"Enter just a few key words related to your question or problem\": \"\",\n            \"Add Key words to refine your search as necessary\": \"\",\n            \"Do not use punctuation\": \"\",\n            \"Search is not case sensitive\": \"\",\n            \"\": \"\",\n            \"If you do not find what you are looking for the first time,reduce the number of key words you enter and try searching again.\": \"\",\n            \"Minimum supported Internet Explorer version is IE9\": \"\",\n            \"Sort by Relevance\": \"\",\n            \"Sort by Created Date\": \"\",\n            \"Back to Top\": \"\",\n            \"List View\": \"\",\n            \"Grid View\": \"\",\n            \"Next\": \"\",\n            \"Previous\": \"\",\n            \"Showing page\": \"\",\n            \"seconds\": \"\",\n            \"Did you mean\": \"\",\n            \"Show more\": \"\",\n            \"We're sorry. We Cannot find any matches for your search term.\": \"\",\n            \"Showing results using some of your recent search terms\": \"\",\n            \"Top keywords searched\": \"\",\n            \"Ask the Community!\": \"\",\n            \"Let our amazing customer community help\": \"\",\n            \"Need More Help?\": \"\",\n            \"Vist the solution finder today\": \"\",\n            \"Post a Question\": \"\",\n            \"Contact Support\": \"\",\n            \"SOLVED\": \"\",\n            \"Show less\": \"\",\n            \"Narrow your search\": \"\",\n            \"Was above result helpful?\": \"\",\n            \"Recommended Learning\": \"\",\n            \"Thank you for your response!\": \"\",\n            \"Recommendations\": \"\",\n            \"Useful Articles\": \"\",\n            \"Sort by\": \"\",\n            \"Relevance\": \"\",\n            \"Created Date\": \"\",\n            \"All Time\": \"\",\n            \"Past Day\": \"\",\n            \"Past Week\": \"\",\n            \"Past Month\": \"\",\n            \"Past Year\": \"\",\n            \"Submit\": \"\",\n            \"Retry\": \"\"\n        }\n    },\n    \"Dutch\": {\n        \"type\": \"LTR\",\n        \"mapping\": {\n            \"Top Searches\": \"\",\n            \"Sources\": \"\",\n            \"Search here\": \"\",\n            \"Advanced Search Options\": \"\",\n            \"With the exact phrase\": \"\",\n            \"With one or more words\": \"\",\n            \"Without the words\": \"\",\n            \"Results per page\": \"\",\n            \"Results\": \"\",\n            \"results\": \"\",\n            \"Refine Search\": \"\",\n            \"The sequence of words you enter here will be in the same order and together in the search results. You may leave this field empty.\": \"\",\n            \"Any one, but not necessarily all of the words you enter here will appear in the search results.\": \"\",\n            \"All Content\": \"\",\n            \"Search Tips\": \"\",\n            \"Enter just a few key words related to your question or problem\": \"\",\n            \"Add Key words to refine your search as necessary\": \"\",\n            \"Do not use punctuation\": \"\",\n            \"Search is not case sensitive\": \"\",\n            \"\": \"ÙˆÙ…Ø§ Ø¥Ù„Ù‰ Ø°Ù„Ùƒ.\",\n            \"If you do not find what you are looking for the first time,reduce the number of key words you enter and try searching again.\": \"\",\n            \"Minimum supported Internet Explorer version is IE9\": \"\",\n            \"Sort by Relevance\": \"\",\n            \"Sort by Created Date\": \"\",\n            \"Back to Top\": \"\",\n            \"List View\": \"\",\n            \"Grid View\": \"\",\n            \"Next\": \"\",\n            \"Previous\": \"\",\n            \"Showing page\": \"\",\n            \"seconds\": \"\",\n            \"Did you mean\": \"\",\n            \"Show more\": \"\",\n            \"We're sorry. We Cannot find any matches for your search term.\": \"\",\n            \"Showing results using some of your recent search terms\": \"\",\n            \"Top keywords searched\": \"\",\n            \"Ask the Community!\": \"\",\n            \"Let our amazing customer community help\": \"\",\n            \"Need More Help?\": \"\",\n            \"Vist the solution finder today\": \"\",\n            \"Post a Question\": \"\",\n            \"Contact Support\": \"\",\n            \"SOLVED\": \"\",\n            \"Show less\": \"\",\n            \"Narrow your search\": \"\",\n            \"Was above result helpful?\": \"\",\n            \"Recommended Learning\": \"\",\n            \"Thank you for your response!\": \"\",\n            \"Recommendations\": \"\",\n            \"Useful Articles\": \"\",\n            \"Sort by\": \"\",\n            \"Relevance\": \"\",\n            \"Created Date\": \"\",\n            \"All Time\": \"\",\n            \"Past Day\": \"\",\n            \"Past Week\": \"\",\n            \"Past Month\": \"\",\n            \"Past Year\": \"\",\n            \"Submit\": \"\",\n            \"Retry\": \"\"\n        }\n    },\n    \"Korean\": {\n        \"type\": \"LTR\",\n        \"mapping\": {\n            \"Top Searches\": \"\",\n            \"Sources\": \"\",\n            \"Search here\": \"\",\n            \"Advanced Search Options\": \"\",\n            \"With the exact phrase\": \"\",\n            \"With one or more words\": \"\",\n            \"Without the words\": \"\",\n            \"Results per page\": \"\",\n            \"Results\": \"\",\n            \"results\": \"\",\n            \"Refine Search\": \"\",\n            \"The sequence of words you enter here will be in the same order and together in the search results. You may leave this field empty.\": \"\",\n            \"Any one, but not necessarily all of the words you enter here will appear in the search results.\": \"\",\n            \"All Content\": \"\",\n            \"Search Tips\": \"\",\n            \"Enter just a few key words related to your question or problem\": \"\",\n            \"Add Key words to refine your search as necessary\": \"\",\n            \"Do not use punctuation\": \"\",\n            \"Search is not case sensitive\": \"\",\n            \"\": \"\",\n            \"If you do not find what you are looking for the first time,reduce the number of key words you enter and try searching again.\": \"\",\n            \"Minimum supported Internet Explorer version is IE9\": \"\",\n            \"Sort by Relevance\": \"\",\n            \"Sort by Created Date\": \"\",\n            \"Back to Top\": \"\",\n            \"List View\": \"\",\n            \"Grid View\": \"\",\n            \"Next\": \"\",\n            \"Previous\": \"\",\n            \"Showing page\": \"\",\n            \"seconds\": \"\",\n            \"Did you mean\": \"\",\n            \"Show more\": \"\",\n            \"We're sorry. We Cannot find any matches for your search term.\": \"\",\n            \"Showing results using some of your recent search terms\": \"\",\n            \"Top keywords searched\": \"\",\n            \"Ask the Community!\": \"\",\n            \"Let our amazing customer community help\": \"\",\n            \"Need More Help?\": \"\",\n            \"Vist the solution finder today\": \"\",\n            \"Post a Question\": \"\",\n            \"Contact Support\": \"\",\n            \"SOLVED\": \"\",\n            \"Show less\": \"\",\n            \"Narrow your search\": \"\",\n            \"Was above result helpful?\": \"\",\n            \"Recommended Learning\": \"\",\n            \"Thank you for your response!\": \"\",\n            \"Recommendations\": \"\",\n            \"Useful Articles\": \"\",\n            \"Sort by\": \"\",\n            \"Relevance\": \"\",\n            \"Created Date\": \"\",\n            \"All Time\": \"\",\n            \"Past Day\": \"\",\n            \"Past Week\": \"\",\n            \"Past Month\": \"\",\n            \"Past Year\": \"\",\n            \"Submit\": \"\",\n            \"Retry\": \"\"\n        }\n    },\n    \"Portuguese\": {\n        \"type\": \"LTR\",\n        \"mapping\": {\n            \"Top Searches\": \"\",\n            \"Sources\": \"\",\n            \"Search here\": \"\",\n            \"Advanced Search Options\": \"\",\n            \"With the exact phrase\": \"\",\n            \"With one or more words\": \"\",\n            \"Without the words\": \"\",\n            \"Results per page\": \"\",\n            \"Results\": \"\",\n            \"results\": \"\",\n            \"Refine Search\": \"\",\n            \"The sequence of words you enter here will be in the same order and together in the search results. You may leave this field empty.\": \"\",\n            \"Any one, but not necessarily all of the words you enter here will appear in the search results.\": \"\",\n            \"All Content\": \"\",\n            \"Search Tips\": \"\",\n            \"Enter just a few key words related to your question or problem\": \"\",\n            \"Add Key words to refine your search as necessary\": \"\",\n            \"Do not use punctuation\": \"\",\n            \"Search is not case sensitive\": \"\",\n            \"\": \"\",\n            \"If you do not find what you are looking for the first time,reduce the number of key words you enter and try searching again.\": \"\",\n            \"Minimum supported Internet Explorer version is IE9\": \"\",\n            \"Sort by Relevance\": \"\",\n            \"Sort by Created Date\": \"\",\n            \"Back to Top\": \"\",\n            \"List View\": \"\",\n            \"Grid View\": \"\",\n            \"Next\": \"\",\n            \"Previous\": \"\",\n            \"Showing page\": \"\",\n            \"seconds\": \"\",\n            \"Did you mean\": \"\",\n            \"Show more\": \"\",\n            \"We're sorry. We Cannot find any matches for your search term.\": \"\",\n            \"Showing results using some of your recent search terms\": \"\",\n            \"Top keywords searched\": \"\",\n            \"Ask the Community!\": \"\",\n            \"Let our amazing customer community help\": \"\",\n            \"Need More Help?\": \"\",\n            \"Vist the solution finder today\": \"\",\n            \"Post a Question\": \"\",\n            \"Contact Support\": \"\",\n            \"SOLVED\": \"\",\n            \"Show less\": \"\",\n            \"Narrow your search\": \"\",\n            \"Was above result helpful?\": \"\",\n            \"Recommended Learning\": \"\",\n            \"Thank you for your response!\": \"\",\n            \"Recommendations\": \"\",\n            \"Useful Articles\": \"\",\n            \"Sort by\": \"\",\n            \"Relevance\": \"\",\n            \"Created Date\": \"\",\n            \"All Time\": \"\",\n            \"Past Day\": \"\",\n            \"Past Week\": \"\",\n            \"Past Month\": \"\",\n            \"Past Year\": \"\",\n            \"Submit\": \"\",\n            \"Retry\": \"\"\n        }\n    },\n    \"Italian\": {\n        \"type\": \"LTR\",\n        \"mapping\": {\n            \"Top Searches\": \"\",\n            \"Sources\": \"\",\n            \"Search here\": \"\",\n            \"Advanced Search Options\": \"\",\n            \"With the exact phrase\": \"\",\n            \"With one or more words\": \"\",\n            \"Without the words\": \"\",\n            \"Results per page\": \"\",\n            \"Results\": \"\",\n            \"results\": \"\",\n            \"Refine Search\": \"\",\n            \"The sequence of words you enter here will be in the same order and together in the search results. You may leave this field empty.\": \"\",\n            \"Any one, but not necessarily all of the words you enter here will appear in the search results.\": \"\",\n            \"All Content\": \"\",\n            \"Search Tips\": \"\",\n            \"Enter just a few key words related to your question or problem\": \"\",\n            \"Add Key words to refine your search as necessary\": \"\",\n            \"Do not use punctuation\": \"\",\n            \"Search is not case sensitive\": \"\",\n            \"\": \"usw.\",\n            \"If you do not find what you are looking for the first time,reduce the number of key words you enter and try searching again.\": \"\",\n            \"Minimum supported Internet Explorer version is IE9\": \"\",\n            \"Sort by Relevance\": \"\",\n            \"Sort by Created Date\": \"\",\n            \"Back to Top\": \"\",\n            \"List View\": \"\",\n            \"Grid View\": \"\",\n            \"Next\": \"\",\n            \"Previous\": \"\",\n            \"Showing page\": \"\",\n            \"seconds\": \"\",\n            \"Did you mean\": \"\",\n            \"Show more\": \"\",\n            \"We're sorry. We Cannot find any matches for your search term.\": \"\",\n            \"Showing results using some of your recent search terms\": \"\",\n            \"Top keywords searched\": \"\",\n            \"Ask the Community!\": \"\",\n            \"Let our amazing customer community help\": \"\",\n            \"Need More Help?\": \"\",\n            \"Vist the solution finder today\": \"\",\n            \"Post a Question\": \"\",\n            \"Contact Support\": \"\",\n            \"SOLVED\": \"\",\n            \"Show less\": \"\",\n            \"Narrow your search\": \"\",\n            \"Was above result helpful?\": \"\",\n            \"Recommended Learning\": \"\",\n            \"Thank you for your response!\": \"\",\n            \"Recommendations\": \"\",\n            \"Useful Articles\": \"\",\n            \"Sort by\": \"\",\n            \"Relevance\": \"\",\n            \"Created Date\": \"\",\n            \"All Time\": \"\",\n            \"Past Day\": \"\",\n            \"Past Week\": \"\",\n            \"Past Month\": \"\",\n            \"Past Year\": \"\",\n            \"Submit\": \"\",\n            \"Retry\": \"\"\n        }\n    },\n    \"Swedish\": {\n        \"type\": \"LTR\",\n        \"mapping\": {\n            \"Top Searches\": \"\",\n            \"Sources\": \"\",\n            \"Search here\": \"\",\n            \"Advanced Search Options\": \"\",\n            \"With the exact phrase\": \"\",\n            \"With one or more words\": \"\",\n            \"Without the words\": \"\",\n            \"Results per page\": \"\",\n            \"Results\": \"\",\n            \"results\": \"\",\n            \"Refine Search\": \"\",\n            \"The sequence of words you enter here will be in the same order and together in the search results. You may leave this field empty.\": \"\",\n            \"Any one, but not necessarily all of the words you enter here will appear in the search results.\": \"\",\n            \"All Content\": \"\",\n            \"Search Tips\": \"\",\n            \"Enter just a few key words related to your question or problem\": \"\",\n            \"Add Key words to refine your search as necessary\": \"\",\n            \"Do not use punctuation\": \"\",\n            \"Search is not case sensitive\": \"\",\n            \"\": \"\",\n            \"If you do not find what you are looking for the first time,reduce the number of key words you enter and try searching again.\": \"\",\n            \"Minimum supported Internet Explorer version is IE9\": \"\",\n            \"Sort by Relevance\": \"\",\n            \"Sort by Created Date\": \"\",\n            \"Back to Top\": \"\",\n            \"List View\": \"\",\n            \"Grid View\": \"\",\n            \"Next\": \"\",\n            \"Previous\": \"\",\n            \"Showing page\": \"\",\n            \"seconds\": \"\",\n            \"Did you mean\": \"\",\n            \"Show more\": \"\",\n            \"We're sorry. We Cannot find any matches for your search term.\": \"\",\n            \"Showing results using some of your recent search terms\": \"\",\n            \"Top keywords searched\": \"\",\n            \"Ask the Community!\": \"\",\n            \"Let our amazing customer community help\": \"\",\n            \"Need More Help?\": \"\",\n            \"Vist the solution finder today\": \"\",\n            \"Post a Question\": \"\",\n            \"Contact Support\": \"\",\n            \"SOLVED\": \"\",\n            \"Show less\": \"\",\n            \"Narrow your search\": \"\",\n            \"Was above result helpful?\": \"\",\n            \"Recommended Learning\": \"\",\n            \"Thank you for your response!\": \"\",\n            \"Recommendations\": \"\",\n            \"Useful Articles\": \"\",\n            \"Sort by\": \"\",\n            \"Relevance\": \"\",\n            \"Created Date\": \"\",\n            \"All Time\": \"\",\n            \"Past Day\": \"\",\n            \"Past Week\": \"\",\n            \"Past Month\": \"\",\n            \"Past Year\": \"\",\n            \"Submit\": \"\",\n            \"Retry\": \"\"\n        }\n    },\n    \"Danish\": {\n        \"type\": \"LTR\",\n        \"mapping\": {\n            \"Top Searches\": \"\",\n            \"Sources\": \"\",\n            \"Search here\": \"\",\n            \"Advanced Search Options\": \"\",\n            \"With the exact phrase\": \"\",\n            \"With one or more words\": \"\",\n            \"Without the words\": \"\",\n            \"Results per page\": \"\",\n            \"Results\": \"\",\n            \"results\": \"\",\n            \"Refine Search\": \"\",\n            \"The sequence of words you enter here will be in the same order and together in the search results. You may leave this field empty.\": \"\",\n            \"Any one, but not necessarily all of the words you enter here will appear in the search results.\": \"\",\n            \"All Content\": \"\",\n            \"Search Tips\": \"\",\n            \"Enter just a few key words related to your question or problem\": \"\",\n            \"Add Key words to refine your search as necessary\": \"\",\n            \"Do not use punctuation\": \"\",\n            \"Search is not case sensitive\": \"\",\n            \"\": \"\",\n            \"If you do not find what you are looking for the first time,reduce the number of key words you enter and try searching again.\": \"\",\n            \"Minimum supported Internet Explorer version is IE9\": \"\",\n            \"Sort by Relevance\": \"\",\n            \"Sort by Created Date\": \"\",\n            \"Back to Top\": \"\",\n            \"List View\": \"\",\n            \"Grid View\": \"\",\n            \"Next\": \"\",\n            \"Previous\": \"\",\n            \"Showing page\": \"\",\n            \"seconds\": \"\",\n            \"Did you mean\": \"\",\n            \"Show more\": \"\",\n            \"We're sorry. We Cannot find any matches for your search term.\": \"\",\n            \"Showing results using some of your recent search terms\": \"\",\n            \"Top keywords searched\": \"\",\n            \"Ask the Community!\": \"\",\n            \"Let our amazing customer community help\": \"\",\n            \"Need More Help?\": \"\",\n            \"Vist the solution finder today\": \"\",\n            \"Post a Question\": \"\",\n            \"Contact Support\": \"\",\n            \"SOLVED\": \"\",\n            \"Show less\": \"\",\n            \"Narrow your search\": \"\",\n            \"Was above result helpful?\": \"\",\n            \"Recommended Learning\": \"\",\n            \"Thank you for your response!\": \"\",\n            \"Recommendations\": \"\",\n            \"Useful Articles\": \"\",\n            \"Sort by\": \"\",\n            \"Relevance\": \"\",\n            \"Created Date\": \"\",\n            \"All Time\": \"\",\n            \"Past Day\": \"\",\n            \"Past Week\": \"\",\n            \"Past Month\": \"\",\n            \"Past Year\": \"\",\n            \"Submit\": \"\",\n            \"Retry\": \"\"\n        }\n    },\n    \n    \"config\": {\n        \"defaultLanguage\": {\n            \"code\": \"en\",\n            \"name\": \"English\",\n            \"label\":\"English\"\n        },\n        \"selectedLanguages\": [\n            {\n                \"code\": \"en\",\n                \"name\": \"English\",\n                \"label\":\"English\"\n            }\n        ]\n    }\n}","agentHelperConfiguration":"","resultSharingOptions":"","jwt_href":"undefined","jwt_expiry":"300000","sessionTimeOut":60,"emailTrackingEnabled":1,"trackingLoggedUsersOnly":false,"externalUserEnabled":1,"accountName":"qlik.com","rec_widget":0,"recommendations_widget_config":{"rec_widget_regex":null,"rec_widget_redirect_url":null},"noOfAutoSuggestions":"10","default_results_sorting":{"sortPreference":{"default":"_score","keyLabelMapping":[{"label":"Popularity","value":"click","Popularity":"Popularity"},{"label":"Relevance","value":"_score","Relevance":"Relevance"},{"label":"Created Date","value":"post_time","Created Date":"Created Date"}]}},"instanceName":"sandbox","user_metrics":{"user_attribute_tracking_enabled":0,"user_attribute_label":"","user_attribute_variable":""},"accessToken":"b72cbbab2728563ec74e93aa3223a7dc","redirection_url":""}/* scUpdateStop */;
window.scConfiguration = scConfiguration;
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
        return extendStatics(d, b);
    }
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
let getScreenObject = function() {
    let keysOfWindows = Object.keys(window.Screen.prototype);
    let screen = {};
    for(var i=0; i<keysOfWindows.length; i++){
        screen[keysOfWindows[i]]=window.screen[keysOfWindows[i]]
    }
    return screen
}
let fingerprintJSfp = function(cb){
    if(scConfiguration.searchClientTypeId == 7) {
        return cb(null, {"fp_device": "", "fp_result":""});
    } else {
        try{
            var fpPromise = FingerprintJS.load()
             fpPromise
                .then(fp => fp.get())
                .then(result => {
                    return  cb(null, {"fp_device": result.visitorId, "fp_result":result})
                })
             
        } catch(e){
            return cb(null, {"fp_device": "", "fp_result":""})
        }
    }
}
if (window.Element && Element.prototype && !Element.prototype.closest) {
    Element.prototype.closest =
        function (s) {
            var matches = (this.document || this.ownerDocument).querySelectorAll(s), i, el = this;
            do {
                i = matches.length;
                while (--i >= 0 && matches.item(i) !== el) { }
                ;
            } while ((i < 0) && (el = el.parentElement));
            return el;
        };
}
var CaptureEvent = /** @class */ (function () {
    function CaptureEvent(endpoint, uid, sessionTimeOut, emailTrackingEnabled, externalUserEnabled, accountName,trackingLoggedUsersOnly, ecoId, fpTracking, userAttributeTrackingEnabled, userAttributeVariable) {
        this.emailTrackingEnabled = false;
        this.externalUserEnabled = false;
        this.userAttributeTrackingEnabled = false;
        this.endpoint = endpoint;
        this.uid = uid;
        this.sessionTimeOut = sessionTimeOut;
        this.convertedUrls = [];
        this.accountName = accountName;
        this.historicalConversion = false;
        this.trackingLoggedUsersOnly = trackingLoggedUsersOnly;
        this.emailFound = false;
        this.internalState = '';
        this.ecoId = ecoId;
        this.fpTracking = fpTracking;
        this.userAttributeVariable = userAttributeVariable;
        if (emailTrackingEnabled === true || emailTrackingEnabled === "true" || emailTrackingEnabled === "1" || emailTrackingEnabled === 1)
            this.emailTrackingEnabled = true;
        if (externalUserEnabled === true || externalUserEnabled === "true" || externalUserEnabled === "1" || externalUserEnabled === 1)
            this.externalUserEnabled = true;
        if (userAttributeTrackingEnabled === true || userAttributeTrackingEnabled === "true" || userAttributeTrackingEnabled === "1" || userAttributeTrackingEnabled === 1)
            this.userAttributeTrackingEnabled = true;
        this.sid_session = this.getsid();
        this.gettaid();
    }
    CaptureEvent.prototype.startClickTracking = function () {
        // extensions regex
        const regex = /.(pdf)$/i;
        var _this = this;
        // this.utilDocReady(function () {
            document.addEventListener("click", function (e) {
                //if (e.target != '' && e.target != undefined && e.target.tagName != '' && e.target.tagName != undefined && e.target.closest != undefined && (e.target.tagName === "A" || e.target.closest('a')))
                if ( e.target && (e.target.tagName === "A" || e.target.closest('a')))
                    if(regex.test(e.target.href || e.target.closest('a').href)) {
                        _this.sendAnalytics("click", {
                            "target": e.target.href || e.target.closest('a').href,
                            "url": e.target.href || e.target.closest('a').href,
                        });
                    }
            });
            document.addEventListener("contextmenu", function (e) {
                if (e.target && (e.target.tagName === "A" || e.target.closest('a')))
                    if(regex.test(e.target.href || e.target.closest('a').href)) {
                        _this.sendAnalytics("click", {
                            "target": e.target.href || e.target.closest('a').href,
                            "url": e.target.href || e.target.closest('a').href
                        });
                    }
            });
        // });
    };
    CaptureEvent.prototype.startTimeTracking = function () {
        var _this = this;
        this.heart = new Beep(function (event, params, cb) { _this.sendAnalytics(event, params, cb); });
        this.utilDocReady(function () {
            document.addEventListener("mousemove", function () { _this.heart.beat(); });
            document.addEventListener("mousedown", function () { _this.heart.beat(); });
            document.addEventListener("mouseup", function () { _this.heart.beat(); });
            document.addEventListener("scroll", function () { _this.heart.beat(); });
            document.addEventListener("wheel", function () { _this.heart.beat(); });
            document.addEventListener("keyup", function () { _this.heart.beat(); });
        });
    };
    CaptureEvent.prototype.getsid = function () {
        // if(!this.sid_session)
        this.sid_session = this.getCookie("_gz_sid");
        if (!this.sid_session){
            window._gza_analytics_id = '';
            this.sid_session = Date.now() + ("000" + Math.floor(Math.random() * 1000)).slice(-3);
	        this.setCookie("_gz_sid", this.sid_session, this.sessionTimeOut, 1);
            this.setCookie("smartFacets", true, this.sessionTimeOut, 1);
	    }else
        	this.setCookie("_gz_sid", this.sid_session, this.sessionTimeOut);
        return this.sid_session;
    };
     /**
     * Gets sid_session from localStorage
     * @returns sid_session
     */
     CaptureEvent.prototype.getLocalStorageSid = function () {
        let sid = window.localStorage.getItem('_gz_sid');
        if (sid) {
            try {
                sid = JSON.parse(sid);
            } catch (e) {
                console.log('Unable to parse sid', e);
            }
            if (sid.expires && ((new Date(sid.expires)).getTime() > (new Date()).getTime())) {
                this.sid_session = sid.value;
                this.setLocalStorageCookie("_gz_sid", this.sid_session, this.sessionTimeOut);
            } else {
                this.sid_session = Date.now() + ("000" + Math.floor(Math.random() * 1000)).slice(-3);
                this.setLocalStorageCookie("_gz_sid", this.sid_session, this.sessionTimeOut, 1);
            }
        } else {
            this.sid_session = Date.now() + ("000" + Math.floor(Math.random() * 1000)).slice(-3);
            this.setLocalStorageCookie("_gz_sid", this.sid_session, this.sessionTimeOut, 1);
        }
        return this.sid_session;
    };
    CaptureEvent.prototype.gettaid = function () {
        var taid_device = this.getCookie("_gz_taid");
        if (!taid_device) {
            taid_device = Date.now() + ("000" + Math.floor(Math.random() * 1000)).slice(-3);
            this.setCookie("_gz_taid", taid_device, 365 * 24 * 60 * 2);
        }
        return taid_device;
    };
    /**
     * Gets taid_device from localStorage
     * @returns taid_device
     */
    CaptureEvent.prototype.getLocalStorageTaid = function () {
        let taid = window.localStorage.getItem('_gz_taid');
        var taid_device;
        if (!taid) {
            taid_device = Date.now() + ("000" + Math.floor(Math.random() * 1000)).slice(-3);
            this.setLocalStorageCookie("_gz_taid", taid_device, 365 * 24 * 60 * 2);
        } else {
            try {
                taid = JSON.parse(taid);
            } catch (e) {
                console.log('Unable to parse taid', e);
            }

            if (taid.expires && ((new Date(taid.expires)).getTime() > (new Date()).getTime())) {
                taid_device = taid.value;
            } else {
                taid_device = Date.now() + ("000" + Math.floor(Math.random() * 1000)).slice(-3);
                this.setLocalStorageCookie("_gz_taid", taid_device, 365 * 24 * 60 * 2);
            }
        }

        return taid_device;
    };
    /**
     * Checks whether the embedded iframe (search client) has access to its first-party storage on safari browser
     */
    CaptureEvent.prototype.hasTrackingAccess = async function () {
        // Detect Chrome
        let chromeAgent = navigator.userAgent.indexOf("Chrome") > -1;

        // Detect Safari
        let safariAgent = navigator.userAgent.indexOf("Safari") > -1;
        
        // Discard Safari since it also matches Chrome
        if ((chromeAgent) && (safariAgent)) safariAgent = false;

        if (safariAgent) {
            let hasAccess;
            try {
                hasAccess = await document.hasStorageAccess();
            } catch (err) {
                console.log(err);
            }

            if (hasAccess) {
                console.log('Access has been provided.');
                return true;
            } else {
                console.log('Access has been denied.');
                return false;
            }
        }

        return true;
    };
    CaptureEvent.prototype.sendAnalytics = async function (event, params, cb) {
        let valuesToArray;
        if(this.trackingLoggedUsersOnly === "1" && !this.emailFound){
            console.log('Skip tacking for enail not found and email mandatory checkin enable');
            return;
        }
        /* Checking if the access for tracking is available or not */
        const hasAccess = await this.hasTrackingAccess();

        if (!event) {
            event = "pageView";
        }
        if (!params)
            params = {};
        if(!params.screen && this.fpTracking){
            params.screen = getScreenObject()
        }
        if (!params.url)
            params.url = window.location.href;
        if (!params.referrer)
            params.referrer = document.referrer;
        if (!params.e)
            params.e = event;
        if (!params.t)
            params.t = document.title;
        if (!params.uid)
            params.uid = this.uid;
        if (!params.r)
            params.r = Math.floor(Math.random() * 100000); // To disable caching
        if (!params.sid_session) {
            if (hasAccess) {
                params.sid_session = this.getsid();
            } else {
                // If first-party storage access is not available, then using localStoarge as an alternative
                params.sid_session = this.getLocalStorageSid();
            }
        }
        if (!params.taid_device) {
            if (hasAccess) {
                params.taid_device = this.gettaid();
            } else {
                // If first-party storage access is not available, then using localStoarge as an alternative
                params.taid_device = this.getLocalStorageTaid();
            }
        }
        if (!params.internal){
            params.internal = this.getCookie("_gza_internal");
        }
        if (this.userAttributeTrackingEnabled) {
            valuesToArray = [window[this.userAttributeVariable]];
            if (window[this.userAttributeVariable]) {
                params.userMetrics = {
                    [this.userAttributeVariable]: valuesToArray
                };
            } else {
                params.userMetrics = {
                    [this.userAttributeVariable]:  ['__su_empty__']
                };
            }
        }
        if (event === "search") {
            this.convertedUrls = [];
            this.searchKeyword = params.searchString;
            this.searchCookie = params.sid_session;
            this.analyticsId = this.generate_uuid();
            this.internalState = params.internal;
            params.analyticsId = this.analyticsId;
            window._gza_analytics_id = this.analyticsId;
            this.responseTime = params.responseTime

            if(params.isFreshSearch || typeof params.isFreshSearch == 'undefined'){
                isFreshConversionStatus = true;
                if (params.conversion && params.conversion.length > 0){
                    params.isFreshConversion = isFreshConversionStatus;
                    isFreshConversionStatus = false;
                }
            }
            if(params.result_count){
                this.historicalConversion = false;
            }else{
                this.historicalConversion = true;
            }
        }
        // TODO: This block of code needs to be moved into main.js in next release as it is search client specific
        if (event === "kcsSupportArticles") {
            if(params.t.indexOf("Salesforce -") !== -1 && params.t.indexOf("Edition") !== -1){
                params.t = params.articleTitle;
            }
        }
        if(event === "caseCreated" && (!params.subject || params.subject.trim() == '')){
            params.subject = this.searchKeyword;
        }
        if (event === "conversion") {
            if (this.historicalConversion)
            return;
            if(!this.searchCookie || this.searchCookie!=params.sid_session)
                return;
            if (!(params.convUrl && params.convSub))
                console.info("incomplete object in gza function. missing convUrl or convSub");
            // params.analyticsID = this.getCookie("analyticsID");
            params.searchString = this.searchKeyword;
            params.analyticsId = this.analyticsId;
            params.isFreshConversion = isFreshConversionStatus;
            params.internal = this.internalState;
            isFreshConversionStatus = false;
            if(this.convertedUrls.indexOf(params.convUrl)===-1)
                this.convertedUrls.push(params.convUrl);
            else
                return;
        }
        if( event === "searchfeedback"){
            params.search_id = this.analyticsId;
        }
        // params.sid_session = params.sid_session + ((params.internal.toString()=="true")?1:0);
        var url = this.endpoint;	
        let bodyValue = {};
        
        fingerprintJSfp((err, fingerPrintData) => {
            params.fp_device = fingerPrintData.fp_device;
            if (this.fpTracking){
                params.fp_result = fingerPrintData.fp_result;
            }
            for (var p in params) {
                if (typeof params[p] === "object") {
                    params[p] = JSON.stringify(params[p]);
                }
                if (encodeURIComponent(p)) {	
                    bodyValue[p] = params[p];	
                }
            }
            var options = {		
                headers: {		
                    "content-type": "application/json; charset=UTF-8"		
                },		
                body: JSON.stringify(bodyValue),	
                method: 'POST', 
                credentials: 'include', 
            }         
            fetch(url,options)		
                .then(data=>{return data})		
                .then(res => {
                    if (event === "caseCreated") {
                        if (typeof cb === 'function') {
                            cb(res.status);
                        } else {
                            console.log("Callback function is not available.");
                        }
                    } else {
                        console.log(res);
                    }
                })		
                .catch(error=>console.log(error))
        });
    };
    CaptureEvent.prototype.setUser = function (email) {
        var obj = {};
        if(email && navigator.cookieEnabled){
            window.su_utm = email; 
            if (this.emailTrackingEnabled && email) {
                obj.utm = email.split("").map(function (c) { return c.charCodeAt() ^ 59; }).join(".");
            }
            if (this.externalUserEnabled && this.accountName) {
                this.accountList = this.accountName.split(',');
                obj.internal = this.accountList.indexOf( (email.split("@")[1])) > -1 ? true : false;
            }
                this.setCookie("_gza_internal", obj.internal,this.sessionTimeOut);

            if(this.trackingLoggedUsersOnly === "1" && !this.emailFound){
                this.emailFound = true; 
                let context = this;
                setTimeout(function(){ context.callPageView(false); }, 1000);
            } 
            if (obj.utm || typeof obj.internal === "boolean")
                this.sendAnalytics("setUtm", obj);
        }
        
    };
    CaptureEvent.prototype.utilDocReady = function (cb) {
        if (document.readyState === 'complete') {
            cb();
        }
        else {
            document.onreadystatechange = function () {
                if (document.readyState === 'complete') {
                    cb();
                }
            };
        }
    };
    CaptureEvent.prototype.utilAjax = function (url, cb) {
        var ele = document.createElement("img");
        if (cb) {
            ele.onload = cb;
            ele.onerror = cb;
        }
        ele.src = url;
        ele.width = 1;
        ele.height = 1;
    }; 
    CaptureEvent.prototype.getCookie = function (cname) {
        var name = cname + "=";
        var ca = document.cookie.split(';');
        for (var i = 0; i < ca.length; i = i + 1) {
            var c = ca[i];
            while (c.charAt(0) === ' ') {
                c = c.substring(1);
            }
            if (c.indexOf(name) === 0) {
                return c.substring(name.length, c.length);
            }
        }
        return "";
    };
    CaptureEvent.prototype.setCookie = function (cname, cvalue, exMins, newSession) {
        var expires = '';
        if (exMins) {
            var d = new Date();
            d.setTime(d.getTime() + (exMins * 60 * 1000));
            expires = "expires=" + d.toUTCString();
        }

        if (window.location.protocol == 'https:') {
            document.cookie = cname + "=" + cvalue + ";" + expires + "; SameSite=None; Secure;" + " path=/";
        }else{
            document.cookie = cname + "=" + cvalue + ";" + expires + ";" + " path=/";
        }

        if(cname == '_gz_sid' && newSession)
		    this.setUser(window.su_utm);
    };
    /**
     * Stores cookies (_gz_sid and _gz_taid) in localStorage
     */
    CaptureEvent.prototype.setLocalStorageCookie = function (cname, cvalue, exMins, newSession) {
        var expires;
        if (exMins) {
            var d = new Date();
            d.setTime(d.getTime() + (exMins * 60 * 1000));
            expires = d.toUTCString();
        }

        window.localStorage.setItem(cname, JSON.stringify({
            value: cvalue,
            expires
        }));

        if(cname == '_gz_sid' && newSession)
		    this.setUser(window.su_utm);
    };
    CaptureEvent.prototype.generate_uuid = function (){
        var dt = new Date().getTime();
        var uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            var r = (dt + Math.random()*16)%16 | 0;
            dt = Math.floor(dt/16);
            return (c=='x' ? r :(r&0x3|0x8)).toString(16);
        });
        return uuid;
    };
    
    CaptureEvent.prototype.callPageView = function(automatedCall){
        if ((!automatedCall || scConfiguration.trackingLoggedUsersOnly != "1") && scConfiguration.searchClientTypeId != '7' && scConfiguration.searchClientTypeId != '9' && scConfiguration.searchClientTypeId != '12' && scConfiguration.searchClientTypeId != '16' && scConfiguration.searchClientTypeId != '21') {
            this.sendAnalytics("pageView", {});   
        }
    }
    return CaptureEvent;
}());
var Beep = /** @class */ (function () {
    function Beep(ping) {
        this.gza = ping;
        this.startTime = Date.now();
        this.lastUsed = this.startTime;
    }
    Beep.prototype.beat = function () {
        var now = Date.now();
        if (document.hasFocus()) {
            if ((now - this.lastUsed >= 5 * 1000) && _gr_utility_functions.getCookie("_gz_sid")) {
                /*this.gza("beep", { 
                    alive: Math.round((now - this.lastUsed) / 1000),
                    sid : GzAnalytics.sid_session
                }); */
                this.lastUsed = now;
            }
        }
        else {
            this.lastUsed = now;
        }
        this.checkActive();
    };
    Beep.prototype.checkActive = function () {
        var _this = this;
        if (this.tmp)
            clearTimeout(this.tmp);
        this.tmp = setTimeout(function () { _this.beat(); }, 5 * 1000);
    };
    return Beep;
}());
var Analytics = /** @class */ (function (_super) {
    __extends(Analytics, _super);
    function Analytics() {
        var _this = _super.call(this, scConfiguration.search+"/analytics/suanlytics.png", scConfiguration.uid, +scConfiguration.sessionTimeOut, scConfiguration.emailTrackingEnabled||false , scConfiguration.externalUserEnabled||false, scConfiguration.accountName||'', scConfiguration.trackingLoggedUsersOnly||false, scConfiguration.ecoId, scConfiguration.fpTracking, (scConfiguration.user_metrics && scConfiguration.user_metrics.user_attribute_tracking_enabled) || false, (scConfiguration.user_metrics && scConfiguration.user_metrics.user_attribute_variable) ) || this;
        // Checking search client type for sending page view event, page view event is disabled for Salesforce Console, Salesforce Internal, Zendesk Support, Service Now
        
        _super.prototype.callPageView.call(_this, true);   
        _super.prototype.startClickTracking.call(_this);
        _super.prototype.startTimeTracking.call(_this);
        return _this;
    }
    return Analytics;
}(CaptureEvent));
var GzAnalytics = GzAnalytics || new Analytics();
// var gza = function (event, params, cb) { GzAnalytics.sendAnalytics(event, params, cb); };
if(scConfiguration.enableSearchInCaseDeflection == 'true'){
    var gza = function (event, params, cb) {                                        
        if(event=='caseCreated'){ 
            let caseCreateParameters = JSON.parse(JSON.stringify(params));                                               
            params.searchString = params.subject;                          
            let parameters = JSON.parse(JSON.stringify(params)); 
            // missing search parameters like result_count
            GzAnalytics.sendAnalytics('search', parameters, function(){
                GzAnalytics.sendAnalytics(event, caseCreateParameters, cb); 
            });                
        }
        else{                                                                       
            GzAnalytics.sendAnalytics(event, params, cb);                           
        }
    };
}
else{
    var gza = function (event, params, cb) { GzAnalytics.sendAnalytics(event, params, cb); };
}
var _gr_utility_functions = {};
_gr_utility_functions.getCookie = GzAnalytics.getCookie;
var isFreshConversionStatus = true;
var su__analytics = setInterval(function() {
    if(GzAnalytics && gza) {
        clearInterval(su__analytics);
        window.gza = gza;
        window._gr_utility_functions = {getCookie:GzAnalytics.getCookie};
        window.GzAnalytics = GzAnalytics;
    }
});
